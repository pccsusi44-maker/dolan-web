const db = require("../config/database");

exports.getLaporanKelas = async (req, res) => {
    try {
        const kelasId = req.params.id;
        const [kelas] = await db.query("SELECT id, nama, tahun_ajaran FROM kelas WHERE id=? AND guru_id=?", [kelasId, req.guru.id]);
        if (!kelas.length) return res.status(404).json({ data: null, pesan: "Kelas tidak ditemukan." });
        const [ringkasan] = await db.query(
            `SELECT COUNT(DISTINCT s.id) AS jumlah_siswa,
                    COUNT(DISTINCT l.id) AS jumlah_percobaan,
                    COALESCE(ROUND(AVG(l.skor), 2), 0) AS rata_rata_skor
             FROM siswa s LEFT JOIN latihan l ON l.siswa_id=s.id WHERE s.kelas_id=?`, [kelasId]
        );
        const [siswa] = await db.query(
            `SELECT s.id, s.nama, s.nis, COUNT(l.id) AS jumlah_latihan,
                    COALESCE(ROUND(AVG(l.skor), 2), 0) AS rata_rata_skor,
                    MAX(l.selesai_at) AS terakhir_latihan
             FROM siswa s LEFT JOIN latihan l ON l.siswa_id=s.id
             WHERE s.kelas_id=? GROUP BY s.id, s.nama, s.nis ORDER BY s.nama`, [kelasId]
        );
        res.json({ data: { kelas: kelas[0], ringkasan: ringkasan[0], siswa }, pesan: "Laporan kelas berhasil ditampilkan." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal membuat laporan kelas.", detail: error.message });
    }
};
