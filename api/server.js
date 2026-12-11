
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/database");
const authRoutes = require("./routes/auth.routes");
const app = express();

app.use(cors());
app.use(express.json());

// Tes backend
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        pesan: "Backend DOLAN berhasil berjalan!"
    });
});

// Tes koneksi MySQL
app.get("/api/db-test", async (req, res) => {
    try {
        const [hasil] = await db.query("SELECT DATABASE() AS nama_database");

        res.json({
            status: "success",
            pesan: "Backend berhasil terhubung ke MySQL!",
            database: hasil[0].nama_database
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            pesan: "Koneksi database gagal.",
            detail: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server DOLAN berjalan di http://localhost:${PORT}`);
});
app.use("/api/auth", authRoutes);