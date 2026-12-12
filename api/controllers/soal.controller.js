
const db = require("../config/database");

// Memeriksa format pilihan jawaban
function validasiOpsi(tipe, opsi) {
    if (tipe === "isian") {
        return { valid: true };
    }

    if (!Array.isArray(opsi) || opsi.length < 2) {
        return {
            valid: false,
            pesan: "Soal harus memiliki minimal 2 pilihan jawaban."
        };
    }

    const huruf = opsi.map(item => item.huruf);
    const jumlahKunci = opsi.filter(item => Number(item.is_kunci) === 1).length;

    if (opsi.some(item => !item.huruf || !item.teks)) {
        return {
            valid: false,
            pesan: "Setiap pilihan harus memiliki huruf dan teks."
        };
    }

    if (new Set(huruf).size !== huruf.length) {
        return {
            valid: false,
            pesan: "Huruf pilihan jawaban tidak boleh sama."
        };
    }

    if (jumlahKunci !== 1) {
        return {
            valid: false,
            pesan: "Harus ada tepat satu jawaban yang benar."
        };
    }

    return { valid: true };
}

// Menyimpan pilihan jawaban
async function simpanOpsi(connection, soalId, opsi) {
    for (const item of opsi) {
        await connection.query(
            `INSERT INTO opsi (soal_id, huruf, teks, is_kunci)
             VALUES (?, ?, ?, ?)`,
            [
                soalId,
                item.huruf,
                item.teks,
                Number(item.is_kunci) === 1 ? 1 : 0
            ]
        );
    }
}

// 1. Menambahkan soal
exports.createSoal = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const {
            kuis_id,
            tipe = "pilihan_ganda",
            teks,
            bloom,
            kesulitan = "sedang",
            durasi_detik = 30,
            pembahasan,
            opsi = []
        } = req.body;

        const guruId = req.guru.id;

        if (!kuis_id || !teks || !bloom) {
            return res.status(400).json({
                data: null,
                pesan: "Kuis, teks soal, dan bloom wajib diisi."
            });
        }

        const hasilValidasi = validasiOpsi(tipe, opsi);

        if (!hasilValidasi.valid) {
            return res.status(400).json({
                data: null,
                pesan: hasilValidasi.pesan
            });
        }

        const [kuis] = await db.query(
            "SELECT id FROM kuis WHERE id = ? AND guru_id = ?",
            [kuis_id, guruId]
        );

        if (kuis.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kuis tidak ditemukan atau bukan milik Anda."
            });
        }

        await connection.beginTransaction();

        const [hasilSoal] = await connection.query(
            `INSERT INTO soal
            (kuis_id, tipe, teks, bloom, kesulitan, durasi_detik, pembahasan)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                kuis_id,
                tipe,
                teks,
                bloom,
                kesulitan,
                durasi_detik,
                pembahasan || null
            ]
        );

        const soalId = hasilSoal.insertId;

        if (tipe !== "isian") {
            await simpanOpsi(connection, soalId, opsi);
        }

        await connection.commit();

        res.status(201).json({
            data: { id: soalId },
            pesan: "Soal berhasil ditambahkan."
        });

    } catch (error) {
        await connection.rollback();

        res.status(500).json({
            data: null,
            pesan: "Gagal menambahkan soal.",
            detail: error.message
        });

    } finally {
        connection.release();
    }
};

// 2. Mengubah soal
exports.updateSoal = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const { id } = req.params;
        const {
            tipe,
            teks,
            bloom,
            kesulitan,
            durasi_detik,
            pembahasan,
            opsi
        } = req.body;

        const guruId = req.guru.id;

        const [soal] = await db.query(
            `SELECT soal.id, soal.tipe
             FROM soal
             JOIN kuis ON soal.kuis_id = kuis.id
             WHERE soal.id = ? AND kuis.guru_id = ?`,
            [id, guruId]
        );

        if (soal.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Soal tidak ditemukan atau bukan milik Anda."
            });
        }

        const tipeBaru = tipe || soal[0].tipe;

        if (tipeBaru !== "pilihan_ganda" &&
            tipeBaru !== "benar_salah" &&
            tipeBaru !== "isian") {
            return res.status(400).json({
                data: null,
                pesan: "Tipe soal tidak valid."
            });
        }

        if (opsi !== undefined) {
            const hasilValidasi = validasiOpsi(tipeBaru, opsi);

            if (!hasilValidasi.valid) {
                return res.status(400).json({
                    data: null,
                    pesan: hasilValidasi.pesan
                });
            }
        } else if (tipeBaru !== "isian" && tipeBaru !== soal[0].tipe) {
            return res.status(400).json({
                data: null,
                pesan: "Kirim pilihan jawaban untuk tipe soal yang baru."
            });
        }

        await connection.beginTransaction();

        await connection.query(
            `UPDATE soal SET
                tipe = COALESCE(?, tipe),
                teks = COALESCE(?, teks),
                bloom = COALESCE(?, bloom),
                kesulitan = COALESCE(?, kesulitan),
                durasi_detik = COALESCE(?, durasi_detik),
                pembahasan = ?
             WHERE id = ?`,
            [
                tipe || null,
                teks || null,
                bloom || null,
                kesulitan || null,
                durasi_detik ?? null,
                pembahasan ?? null,
                id
            ]
        );

        if (opsi !== undefined || tipeBaru === "isian") {
            await connection.query(
                "DELETE FROM opsi WHERE soal_id = ?",
                [id]
            );

            if (tipeBaru !== "isian" && opsi) {
                await simpanOpsi(connection, id, opsi);
            }
        }

        await connection.commit();

        res.json({
            data: null,
            pesan: "Soal berhasil diperbarui."
        });

    } catch (error) {
        await connection.rollback();

        res.status(500).json({
            data: null,
            pesan: "Gagal memperbarui soal.",
            detail: error.message
        });

    } finally {
        connection.release();
    }
};

// 3. Menghapus soal
exports.deleteSoal = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const { id } = req.params;
        const guruId = req.guru.id;

        const [soal] = await db.query(
            `SELECT soal.id
             FROM soal
             JOIN kuis ON soal.kuis_id = kuis.id
             WHERE soal.id = ? AND kuis.guru_id = ?`,
            [id, guruId]
        );

        if (soal.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Soal tidak ditemukan atau bukan milik Anda."
            });
        }

        await connection.beginTransaction();

        await connection.query(
            "DELETE FROM opsi WHERE soal_id = ?",
            [id]
        );

        await connection.query(
            "DELETE FROM soal WHERE id = ?",
            [id]
        );

        await connection.commit();

        res.json({
            data: null,
            pesan: "Soal dan pilihan jawabannya berhasil dihapus."
        });

    } catch (error) {
        await connection.rollback();

        res.status(500).json({
            data: null,
            pesan: "Gagal menghapus soal.",
            detail: error.message
        });

    } finally {
        connection.release();
    }
};
// 4. Menampilkan daftar soal berdasarkan ID kuis
exports.getSoalByKuis = async (req, res) => {
    try {
        const { kuisId } = req.params;
        const guruId = req.guru.id;

        // Memastikan kuis milik guru yang sedang login
        const [kuis] = await db.query(
            "SELECT id FROM kuis WHERE id = ? AND guru_id = ?",
            [kuisId, guruId]
        );

        if (kuis.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kuis tidak ditemukan atau bukan milik Anda."
            });
        }

        // Mengambil soal beserta pilihan jawabannya
        const [soal] = await db.query(
            `SELECT
                soal.id,
                soal.kuis_id,
                soal.tipe,
                soal.teks,
                soal.bloom,
                soal.kesulitan,
                soal.durasi_detik,
                soal.pembahasan
             FROM soal
             WHERE soal.kuis_id = ?
             ORDER BY soal.id ASC`,
            [kuisId]
        );

        for (const item of soal) {
            const [opsi] = await db.query(
                `SELECT id, huruf, teks, is_kunci
                 FROM opsi
                 WHERE soal_id = ?
                 ORDER BY huruf ASC`,
                [item.id]
            );

            item.opsi = opsi;
        }

        res.json({
            data: soal,
            pesan: "Daftar soal berhasil ditampilkan."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menampilkan daftar soal.",
            detail: error.message
        });
    }
};