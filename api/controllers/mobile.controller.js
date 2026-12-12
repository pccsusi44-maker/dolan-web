const db = require("../config/database");
const jwt = require("jsonwebtoken");

const buatToken = (siswa) => jwt.sign({ id: siswa.id, kelas_id: siswa.kelas_id, role: "siswa" }, process.env.JWT_SECRET, { expiresIn: "7d" });

exports.masuk = async (req, res) => {
    try {
        const { nis, kode_gabung } = req.body;
        if (!nis || !kode_gabung) return res.status(400).json({ data: null, pesan: "NIS dan kode gabung kelas wajib diisi." });
        const [rows] = await db.query(
            `SELECT s.id, s.kelas_id, s.nama, s.nis, s.tim_default, k.nama AS nama_kelas, k.guru_id
             FROM siswa s JOIN kelas k ON k.id=s.kelas_id WHERE s.nis=? AND k.kode_gabung=?`, [nis, kode_gabung]
        );
        if (!rows.length) return res.status(401).json({ data: null, pesan: "NIS atau kode gabung tidak sesuai." });
        await db.query("UPDATE siswa SET login_terakhir=NOW() WHERE id=?", [rows[0].id]);
        const siswa = rows[0];
        res.json({ data: { token: buatToken(siswa), siswa: { id: siswa.id, nama: siswa.nama, nis: siswa.nis, kelas_id: siswa.kelas_id, nama_kelas: siswa.nama_kelas, tim_default: siswa.tim_default } }, pesan: "Siswa berhasil masuk." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal masuk sebagai siswa.", detail: error.message });
    }
};

exports.beranda = async (req, res) => {
    try {
        const [siswaRows] = await db.query(
            `SELECT s.id, s.nama, s.nis, s.tim_default, s.kelas_id, k.nama AS nama_kelas
             FROM siswa s JOIN kelas k ON k.id=s.kelas_id WHERE s.id=?`, [req.siswa.id]
        );
        if (!siswaRows.length) return res.status(404).json({ data: null, pesan: "Data siswa tidak ditemukan." });
        const [sesi] = await db.query(
            `SELECT id, nama, template, mode, kode_room, status, jadwal FROM sesi
             WHERE kelas_id=? AND status IN ('terjadwal','berlangsung') ORDER BY jadwal IS NULL, jadwal ASC`, [req.siswa.kelas_id]
        );
        const [latihan] = await db.query(
            `SELECT k.id, k.judul, k.mapel, k.bab, COUNT(DISTINCT so.id) AS jumlah_soal
             FROM kuis k JOIN kelas kl ON kl.guru_id=k.guru_id
             LEFT JOIN soal so ON so.kuis_id=k.id
             WHERE kl.id=? AND k.status='siap'
             GROUP BY k.id, k.judul, k.mapel, k.bab ORDER BY k.id DESC`, [req.siswa.kelas_id]
        );
        res.json({ data: { siswa: siswaRows[0], sesi_aktif: sesi, daftar_latihan: latihan }, pesan: "Beranda siswa berhasil ditampilkan." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal menampilkan beranda.", detail: error.message });
    }
};

exports.gabungSesi = async (req, res) => {
    const conn = await db.getConnection();
    try {
        const { kode_room } = req.body;
        if (!kode_room) return res.status(400).json({ data: null, pesan: "Kode room wajib diisi." });
        const [rows] = await conn.query("SELECT id, kelas_id, status FROM sesi WHERE kode_room=?", [kode_room.toUpperCase()]);
        if (!rows.length || rows[0].kelas_id !== Number(req.siswa.kelas_id)) return res.status(404).json({ data: null, pesan: "Sesi tidak ditemukan untuk kelas Anda." });
        if (!["terjadwal", "berlangsung"].includes(rows[0].status)) return res.status(409).json({ data: null, pesan: "Sesi belum dibuka atau sudah selesai." });
        const [student] = await conn.query("SELECT tim_default FROM siswa WHERE id=?", [req.siswa.id]);
        const tim = student[0]?.tim_default || "A";
        await conn.query("INSERT INTO peserta_sesi (sesi_id, siswa_id, tim) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE tim=VALUES(tim)", [rows[0].id, req.siswa.id, tim]);
        res.json({ data: { sesi_id: rows[0].id, kode_room: kode_room.toUpperCase() }, pesan: "Berhasil bergabung ke sesi." });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Gagal bergabung ke sesi.", detail: error.message });
    } finally { conn.release(); }
};

exports.daftarLatihan = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT k.id, k.judul, k.mapel, k.bab, COUNT(so.id) AS jumlah_soal
             FROM kuis k JOIN kelas kl ON kl.guru_id=k.guru_id LEFT JOIN soal so ON so.kuis_id=k.id
             WHERE kl.id=? AND k.status='siap' GROUP BY k.id, k.judul, k.mapel, k.bab ORDER BY k.id DESC`, [req.siswa.kelas_id]
        );
        res.json({ data: rows, pesan: "Daftar latihan berhasil ditampilkan." });
    } catch (error) { res.status(500).json({ data: null, pesan: "Gagal menampilkan latihan.", detail: error.message }); }
};

exports.mulaiLatihan = async (req, res) => {
    try {
        const kuisId = req.params.kuisId;
        const [allowed] = await db.query(
            `SELECT k.id FROM kuis k JOIN kelas kl ON kl.guru_id=k.guru_id
             WHERE k.id=? AND kl.id=? AND k.status='siap'`, [kuisId, req.siswa.kelas_id]
        );
        if (!allowed.length) return res.status(404).json({ data: null, pesan: "Kuis tidak tersedia untuk kelas Anda." });
        const [result] = await db.query("INSERT INTO latihan (siswa_id, kuis_id) VALUES (?, ?)", [req.siswa.id, kuisId]);
        const [soal] = await db.query(
            `SELECT so.id, so.tipe, so.teks, so.bloom, so.kesulitan, so.durasi_detik,
                    (SELECT JSON_ARRAYAGG(JSON_OBJECT('id', op.id, 'huruf', op.huruf, 'teks', op.teks)) FROM opsi op WHERE op.soal_id=so.id) AS opsi
             FROM soal so WHERE so.kuis_id=? ORDER BY so.id`, [kuisId]
        );
        res.status(201).json({ data: { latihan_id: result.insertId, kuis_id: Number(kuisId), soal }, pesan: "Latihan dimulai. Selamat mengerjakan!" });
    } catch (error) { res.status(500).json({ data: null, pesan: "Gagal memulai latihan.", detail: error.message }); }
};

exports.jawabLatihan = async (req, res) => {
    const conn = await db.getConnection();
    try {
        const latihanId = req.params.id;
        const { soal_id, opsi_id = null, isian = null, waktu_ms = null, yakin = null } = req.body;
        if (!soal_id) return res.status(400).json({ data: null, pesan: "soal_id wajib diisi." });
        const [attempt] = await conn.query("SELECT id, kuis_id FROM latihan WHERE id=? AND siswa_id=? AND selesai_at IS NULL", [latihanId, req.siswa.id]);
        if (!attempt.length) return res.status(404).json({ data: null, pesan: "Percobaan latihan tidak ditemukan atau sudah selesai." });
        const [question] = await conn.query("SELECT id, tipe FROM soal WHERE id=? AND kuis_id=?", [soal_id, attempt[0].kuis_id]);
        if (!question.length) return res.status(404).json({ data: null, pesan: "Soal tidak ditemukan pada kuis ini." });
        if (question[0].tipe === "isian") return res.status(422).json({ data: null, pesan: "Soal isian belum dapat dinilai otomatis karena tabel soal belum memiliki kolom kunci jawaban isian." });
        if (!opsi_id) return res.status(400).json({ data: null, pesan: "opsi_id wajib diisi untuk soal pilihan." });
        const [option] = await conn.query("SELECT id, is_kunci FROM opsi WHERE id=? AND soal_id=?", [opsi_id, soal_id]);
        if (!option.length) return res.status(400).json({ data: null, pesan: "Opsi jawaban tidak sesuai dengan soal." });
        const [already] = await conn.query("SELECT id FROM jawaban WHERE latihan_id=? AND soal_id=?", [latihanId, soal_id]);
        if (already.length) return res.status(409).json({ data: null, pesan: "Jawaban untuk soal ini sudah pernah dikirim." });
        const benar = Number(option[0].is_kunci) === 1 ? 1 : 0;
        await conn.query("INSERT INTO jawaban (siswa_id, soal_id, opsi_id, latihan_id, benar, waktu_ms, yakin) VALUES (?, ?, ?, ?, ?, ?, ?)", [req.siswa.id, soal_id, opsi_id, latihanId, benar, waktu_ms, yakin]);
        const [[totalRow]] = await conn.query("SELECT COUNT(*) AS total FROM soal WHERE kuis_id=?", [attempt[0].kuis_id]);
        const [[answerRow]] = await conn.query("SELECT COUNT(*) AS dijawab, COALESCE(SUM(benar=1),0) AS benar FROM jawaban WHERE latihan_id=?", [latihanId]);
        const selesai = Number(totalRow.total) > 0 && Number(answerRow.dijawab) >= Number(totalRow.total);
        if (selesai) {
            const skor = Math.round((Number(answerRow.benar) / Number(totalRow.total)) * 100);
            await conn.query("UPDATE latihan SET skor=?, selesai_at=NOW() WHERE id=?", [skor, latihanId]);
        }
        res.status(201).json({ data: { benar: Boolean(benar), selesai, jumlah_dijawab: Number(answerRow.dijawab), jumlah_soal: Number(totalRow.total) }, pesan: selesai ? "Jawaban berhasil disimpan. Latihan selesai." : "Jawaban berhasil disimpan." });
    } catch (error) { res.status(500).json({ data: null, pesan: "Gagal menyimpan jawaban.", detail: error.message }); }
    finally { conn.release(); }
};

exports.hasilLatihan = async (req, res) => {
    try {
        const [attempt] = await db.query(
            `SELECT l.id, l.kuis_id, k.judul, l.skor, l.mulai_at, l.selesai_at
             FROM latihan l JOIN kuis k ON k.id=l.kuis_id WHERE l.id=? AND l.siswa_id=?`, [req.params.id, req.siswa.id]
        );
        if (!attempt.length) return res.status(404).json({ data: null, pesan: "Hasil latihan tidak ditemukan." });
        const [summary] = await db.query("SELECT COUNT(*) AS total_dijawab, SUM(benar=1) AS jumlah_benar FROM jawaban WHERE latihan_id=?", [req.params.id]);
        res.json({ data: { latihan: attempt[0], ringkasan: summary[0] }, pesan: "Hasil latihan berhasil ditampilkan." });
    } catch (error) { res.status(500).json({ data: null, pesan: "Gagal menampilkan hasil latihan.", detail: error.message }); }
};

exports.peringkat = async (req, res) => {
    try {
        const periode = req.query.periode || "minggu";
        if (!["minggu", "bulan", "semua"].includes(periode)) return res.status(400).json({ data: null, pesan: "Periode harus minggu, bulan, atau semua." });
        let dateFilter = "";
        if (periode === "minggu") dateFilter = " AND l.selesai_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
        if (periode === "bulan") dateFilter = " AND l.selesai_at >= DATE_SUB(NOW(), INTERVAL 1 MONTH)";
        const [rows] = await db.query(
            `SELECT s.id AS siswa_id, s.nama, COALESCE(SUM(l.skor),0) AS total_poin
             FROM siswa s LEFT JOIN latihan l ON l.siswa_id=s.id AND l.selesai_at IS NOT NULL ${dateFilter}
             WHERE s.kelas_id=? GROUP BY s.id, s.nama ORDER BY total_poin DESC, s.nama ASC`, [req.siswa.kelas_id]
        );
        res.json({ data: rows.map((row, index) => ({ peringkat: index + 1, ...row })), pesan: "Peringkat berhasil ditampilkan." });
    } catch (error) { res.status(500).json({ data: null, pesan: "Gagal menampilkan peringkat.", detail: error.message }); }
};
