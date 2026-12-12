
const db = require("../config/database");

// 1. Menampilkan semua kuis milik guru
exports.getKuis = async (req, res) => {
    try {
        const guruId = req.guru.id;

        const [rows] = await db.query(
            "SELECT * FROM kuis WHERE guru_id = ? ORDER BY id DESC",
            [guruId]
        );

        res.json({
            data: rows,
            pesan: "Daftar kuis berhasil ditampilkan."
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: error.message
        });
    }
};

// 2. Menambahkan kuis
exports.createKuis = async (req, res) => {
    try {
        const guruId = req.guru.id;
        const { judul, mapel, bab, kelas_sasaran, status } = req.body;

        if (!judul) {
            return res.status(400).json({
                data: null,
                pesan: "Judul kuis wajib diisi."
            });
        }

        const [result] = await db.query(
            `INSERT INTO kuis
            (guru_id, judul, mapel, bab, kelas_sasaran, status)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                guruId,
                judul,
                mapel || null,
                bab || null,
                kelas_sasaran || null,
                status || "draf"
            ]
        );

        res.status(201).json({
            data: { id: result.insertId },
            pesan: "Kuis berhasil ditambahkan."
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: error.message
        });
    }
};

// 3. Melihat detail kuis
exports.getKuisById = async (req, res) => {
    try {
        const guruId = req.guru.id;
        const { id } = req.params;

        const [rows] = await db.query(
            "SELECT * FROM kuis WHERE id = ? AND guru_id = ?",
            [id, guruId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kuis tidak ditemukan."
            });
        }

        res.json({
            data: rows[0],
            pesan: "Detail kuis berhasil ditampilkan."
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: error.message
        });
    }
};

// 4. Mengubah kuis
exports.updateKuis = async (req, res) => {
    try {
        const guruId = req.guru.id;
        const { id } = req.params;
        const { judul, mapel, bab, kelas_sasaran, status } = req.body;

        const [result] = await db.query(
            `UPDATE kuis SET
            judul = ?, mapel = ?, bab = ?,
            kelas_sasaran = ?, status = ?
            WHERE id = ? AND guru_id = ?`,
            [
                judul,
                mapel || null,
                bab || null,
                kelas_sasaran || null,
                status || "draf",
                id,
                guruId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kuis tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Kuis berhasil diperbarui."
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: error.message
        });
    }
};

// 5. Menghapus kuis
exports.deleteKuis = async (req, res) => {
    try {
        const guruId = req.guru.id;
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM kuis WHERE id = ? AND guru_id = ?",
            [id, guruId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                data: null,
                pesan: "Kuis tidak ditemukan."
            });
        }

        res.json({
            data: null,
            pesan: "Kuis berhasil dihapus."
        });
    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: error.message
        });
    }
};
