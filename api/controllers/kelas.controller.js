
const db = require("../config/database");

// 1. Menampilkan semua kelas milik guru
exports.getKelas = async (req, res) => {
    try {
        const guruId = req.guru.id;

        const [kelas] = await db.query(
            "SELECT * FROM kelas WHERE guru_id = ? ORDER BY id DESC",
            [guruId]
        );

        res.json({
            data: kelas,
            pesan: "Daftar kelas berhasil ditampilkan."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menampilkan kelas.",
            detail: error.message
        });
    }
};

// 2. Menambahkan kelas
exports.createKelas = async (req, res) => {
    try {
        const { nama, tahun_ajaran, kode_gabung } = req.body;
        const guruId = req.guru.id;

        if (!nama || !kode_gabung) {
            return res.status(400).json({
                data: null,
                pesan: "Nama kelas dan kode gabung wajib diisi."
            });
        }

        const [hasil] = await db.query(
            `INSERT INTO kelas
            (guru_id, nama, tahun_ajaran, kode_gabung)
            VALUES (?, ?, ?, ?)`,
            [guruId, nama, tahun_ajaran || null, kode_gabung]
        );

        res.status(201).json({
            data: { id: hasil.insertId },
            pesan: "Kelas berhasil ditambahkan."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menambahkan kelas.",
            detail: error.message
        });
    }
};

// 3. Mengubah kelas
exports.updateKelas = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, tahun_ajaran, kode_gabung } = req.body;
        const guruId = req.guru.id;

        if (!nama || !kode_gabung) {
            return res.status(400).json({
                data: null,
                pesan: "Nama kelas dan kode gabung wajib diisi."
            });
        }

        const [hasil] = await db.query(
            `UPDATE kelas
             SET nama = ?, tahun_ajaran = ?, kode_gabung = ?
             WHERE id = ? AND guru_id = ?`,
            [nama, tahun_ajaran || null, kode_gabung, id, guruId]
        );

        if (hasil.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kelas tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Kelas berhasil diperbarui."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal memperbarui kelas.",
            detail: error.message
        });
    }
};

// 4. Menghapus kelas
exports.deleteKelas = async (req, res) => {
    try {
        const { id } = req.params;
        const guruId = req.guru.id;

        const [hasil] = await db.query(
            "DELETE FROM kelas WHERE id = ? AND guru_id = ?",
            [id, guruId]
        );

        if (hasil.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kelas tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Kelas berhasil dihapus."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menghapus kelas.",
            detail: error.message
        });
    }
};
