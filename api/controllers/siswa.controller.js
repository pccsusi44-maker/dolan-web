
const db = require("../config/database");

// 1. Menampilkan siswa berdasarkan kelas
exports.getSiswa = async (req, res) => {
    try {
        const kelas_id = req.params.kelasId || req.query.kelas_id;
        const guruId = req.guru.id;

        let sql = `
            SELECT s.id, s.kelas_id, s.nama, s.nis,
                   s.tim_default, s.login_terakhir
            FROM siswa s
            JOIN kelas k ON s.kelas_id = k.id
            WHERE k.guru_id = ?
        `;

        const params = [guruId];

        if (kelas_id) {
            sql += " AND s.kelas_id = ?";
            params.push(kelas_id);
        }

        sql += " ORDER BY s.nama ASC";

        const [siswa] = await db.query(sql, params);

        res.json({
            data: siswa,
            pesan: "Daftar siswa berhasil ditampilkan."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menampilkan siswa.",
            detail: error.message
        });
    }
};

// 2. Menambahkan siswa
exports.createSiswa = async (req, res) => {
    try {
        const kelas_id = req.params.kelasId || req.body.kelas_id;
        const { nama, nis, tim_default } = req.body;
        const guruId = req.guru.id;

        if (!kelas_id || !nama || !nis) {
            return res.status(400).json({
                data: null,
                pesan: "Kelas, nama, dan NIS wajib diisi."
            });
        }

        const [kelas] = await db.query(
            "SELECT id FROM kelas WHERE id = ? AND guru_id = ?",
            [kelas_id, guruId]
        );

        if (kelas.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kelas tidak ditemukan atau bukan milik Anda."
            });
        }

        const [hasil] = await db.query(
            `INSERT INTO siswa
             (kelas_id, nama, nis, tim_default)
             VALUES (?, ?, ?, ?)`,
            [kelas_id, nama, nis, tim_default || "A"]
        );

        res.status(201).json({
            data: { id: hasil.insertId },
            pesan: "Siswa berhasil ditambahkan."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menambahkan siswa.",
            detail: error.message
        });
    }
};

// 3. Mengubah data siswa
exports.updateSiswa = async (req, res) => {
    try {
        const { id } = req.params;
        const kelas_id = req.params.kelasId || req.body.kelas_id;
        const { nama, nis, tim_default } = req.body;
        const guruId = req.guru.id;

        if (!kelas_id || !nama || !nis) {
            return res.status(400).json({
                data: null,
                pesan: "Kelas, nama, dan NIS wajib diisi."
            });
        }

        const [kelas] = await db.query(
            "SELECT id FROM kelas WHERE id = ? AND guru_id = ?",
            [kelas_id, guruId]
        );

        if (kelas.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kelas tidak ditemukan atau bukan milik Anda."
            });
        }

        const [hasil] = await db.query(
            `UPDATE siswa
             SET kelas_id = ?, nama = ?, nis = ?, tim_default = ?
             WHERE id = ? AND kelas_id IN (
                 SELECT id FROM (
                     SELECT id FROM kelas WHERE guru_id = ?
                 ) AS kelas_guru
             )`,
            [kelas_id, nama, nis, tim_default || "A", id, guruId]
        );

        if (hasil.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Siswa tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Data siswa berhasil diperbarui."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal memperbarui siswa.",
            detail: error.message
        });
    }
};

// 4. Menghapus siswa
exports.deleteSiswa = async (req, res) => {
    try {
        const { id } = req.params;
        const guruId = req.guru.id;
       const [cek] = await db.query(
    `SELECT s.id, s.kelas_id, k.guru_id
     FROM siswa s
     JOIN kelas k ON s.kelas_id = k.id
     WHERE s.id = ? AND k.guru_id = ?`,
    [id, guruId]
);

console.log("HASIL CEK SISWA:", cek); 
        console.log("ID SISWA:", id);
        console.log("ID GURU:", guruId);

        const [hasil] = await db.query(
            `DELETE FROM siswa
             WHERE id = ?
             AND kelas_id IN (
                 SELECT id FROM (
                     SELECT id FROM kelas WHERE guru_id = ?
                 ) AS kelas_guru
             )`,
            [id, guruId]
        );

        if (hasil.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Siswa tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Siswa berhasil dihapus."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal menghapus siswa.",
            detail: error.message
        });
    }
};
