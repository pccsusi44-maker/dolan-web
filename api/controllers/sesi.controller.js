const crypto = require("crypto");
const db = require("../config/database");

const kodeRoom = () => crypto.randomBytes(3).toString("hex").toUpperCase();

exports.getSesi = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT s.*, k.judul AS judul_kuis, kl.nama AS nama_kelas,
                    (SELECT COUNT(*) FROM peserta_sesi ps WHERE ps.sesi_id=s.id) AS jumlah_peserta
             FROM sesi s JOIN kuis k ON k.id=s.kuis_id JOIN kelas kl ON kl.id=s.kelas_id
             WHERE s.guru_id=? ORDER BY s.id DESC`, [req.guru.id]
        );
        res.json({ data: rows, pesan: "Daftar sesi berhasil ditampilkan." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal menampilkan sesi.", detail: error.message });
    }
};

exports.getSesiById = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT s.*, k.judul AS judul_kuis, kl.nama AS nama_kelas
             FROM sesi s JOIN kuis k ON k.id=s.kuis_id JOIN kelas kl ON kl.id=s.kelas_id
             WHERE s.id=? AND s.guru_id=?`, [req.params.id, req.guru.id]
        );
        if (!rows.length) return res.status(404).json({ data: null, pesan: "Sesi tidak ditemukan." });
        res.json({ data: rows[0], pesan: "Detail sesi berhasil ditampilkan." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal menampilkan detail sesi.", detail: error.message });
    }
};

exports.createSesi = async (req, res) => {
    try {
        const { kuis_id, kelas_id, nama, template, mode = "arena", status = "draf", jadwal } = req.body;
        const templates = ["speed_clash", "rebut_sawah"];
        const modes = ["latihan", "arena"];
        const statuses = ["draf", "terjadwal", "berlangsung", "selesai"];
        if (!kuis_id || !kelas_id || !nama || !template) return res.status(400).json({ data: null, pesan: "kuis_id, kelas_id, nama, dan template wajib diisi." });
        if (!templates.includes(template) || !modes.includes(mode) || !statuses.includes(status)) return res.status(400).json({ data: null, pesan: "Template, mode, atau status tidak valid." });
        const [kuis] = await db.query("SELECT id FROM kuis WHERE id=? AND guru_id=?", [kuis_id, req.guru.id]);
        const [kelas] = await db.query("SELECT id FROM kelas WHERE id=? AND guru_id=?", [kelas_id, req.guru.id]);
        if (!kuis.length || !kelas.length) return res.status(404).json({ data: null, pesan: "Kuis atau kelas tidak ditemukan atau bukan milik Anda." });
        let room;
        for (let i = 0; i < 5; i++) {
            room = kodeRoom();
            const [exists] = await db.query("SELECT id FROM sesi WHERE kode_room=?", [room]);
            if (!exists.length) break;
        }
        const [result] = await db.query(
            `INSERT INTO sesi (guru_id, kuis_id, kelas_id, nama, template, mode, kode_room, status, jadwal)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [req.guru.id, kuis_id, kelas_id, nama, template, mode, room, status, jadwal || null]
        );
        res.status(201).json({ data: { id: result.insertId, kode_room: room }, pesan: "Sesi berhasil dibuat." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal membuat sesi.", detail: error.message });
    }
};

exports.updateSesi = async (req, res) => {
    try {
        const { kuis_id, kelas_id, nama, template, mode, status, jadwal } = req.body;
        const [old] = await db.query("SELECT * FROM sesi WHERE id=? AND guru_id=?", [req.params.id, req.guru.id]);
        if (!old.length) return res.status(404).json({ data: null, pesan: "Sesi tidak ditemukan." });
        const current = old[0];
        const next = {
            kuis_id: kuis_id ?? current.kuis_id, kelas_id: kelas_id ?? current.kelas_id,
            nama: nama ?? current.nama, template: template ?? current.template,
            mode: mode ?? current.mode, status: status ?? current.status, jadwal: jadwal === undefined ? current.jadwal : (jadwal || null)
        };
        if (!next.nama || !["speed_clash", "rebut_sawah"].includes(next.template) || !["latihan", "arena"].includes(next.mode) || !["draf", "terjadwal", "berlangsung", "selesai"].includes(next.status)) return res.status(400).json({ data: null, pesan: "Data sesi tidak valid." });
        const [k] = await db.query("SELECT id FROM kuis WHERE id=? AND guru_id=?", [next.kuis_id, req.guru.id]);
        const [c] = await db.query("SELECT id FROM kelas WHERE id=? AND guru_id=?", [next.kelas_id, req.guru.id]);
        if (!k.length || !c.length) return res.status(404).json({ data: null, pesan: "Kuis atau kelas tidak ditemukan atau bukan milik Anda." });
        await db.query(`UPDATE sesi SET kuis_id=?, kelas_id=?, nama=?, template=?, mode=?, status=?, jadwal=? WHERE id=? AND guru_id=?`, [next.kuis_id, next.kelas_id, next.nama, next.template, next.mode, next.status, next.jadwal, req.params.id, req.guru.id]);
        res.json({ data: null, pesan: "Sesi berhasil diperbarui." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal memperbarui sesi.", detail: error.message });
    }
};

exports.deleteSesi = async (req, res) => {
    try {
        const [result] = await db.query("DELETE FROM sesi WHERE id=? AND guru_id=?", [req.params.id, req.guru.id]);
        if (!result.affectedRows) return res.status(404).json({ data: null, pesan: "Sesi tidak ditemukan." });
        res.json({ data: null, pesan: "Sesi berhasil dihapus." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal menghapus sesi.", detail: error.message });
    }
};
