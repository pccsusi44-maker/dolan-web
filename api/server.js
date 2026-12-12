require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/database");

const authRoutes = require("./routes/auth.routes");
const kuisRoutes = require("./routes/kuis.routes");
const soalRoutes = require("./routes/soal.routes");
const kelasRoutes = require("./routes/kelas.routes");
const siswaRoutes = require("./routes/siswa.routes");
const kelasSiswaRoutes = require("./routes/kelas-siswa.routes");
const sesiRoutes = require("./routes/sesi.routes");
const laporanRoutes = require("./routes/laporan.routes");
const mobileRoutes = require("./routes/mobile.routes");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({ data: { status: "success" }, pesan: "Backend DOLAN berhasil berjalan!" }));
app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT DATABASE() AS nama_database");
        res.json({ data: rows[0], pesan: "Backend berhasil terhubung ke MySQL!" });
    } catch (error) {
        res.status(500).json({ data: null, pesan: "Koneksi database gagal.", detail: error.message });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/kuis", kuisRoutes);
app.use("/api/soal", soalRoutes);
app.use("/api/kelas", kelasRoutes);
app.use("/api/siswa", siswaRoutes);
app.use("/api/kelas/:kelasId/siswa", kelasSiswaRoutes);
app.use("/api/sesi", sesiRoutes);
app.use("/api/laporan", laporanRoutes);
app.use("/api/mobile", mobileRoutes);

app.use((req, res) => res.status(404).json({ data: null, pesan: "Endpoint tidak ditemukan." }));
app.use((error, req, res, next) => {
    res.status(500).json({ data: null, pesan: "Terjadi kesalahan pada server." });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
    app.listen(PORT, () => console.log(`Server DOLAN berjalan di http://localhost:${PORT}`));
}
module.exports = app;
