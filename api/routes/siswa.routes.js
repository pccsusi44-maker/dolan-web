
const express = require("express");
const router = express.Router();

const authGuru = require("../middleware/authGuru");

const {
    getSiswa,
    createSiswa,
    updateSiswa,
    deleteSiswa
} = require("../controllers/siswa.controller");

// Semua route wajib menggunakan autentikasi guru
router.use(authGuru);

// GET: Menampilkan semua siswa atau berdasarkan kelas
router.get("/", getSiswa);

// POST: Menambahkan siswa
router.post("/", createSiswa);

// PUT: Mengubah data siswa
router.put("/:id", updateSiswa);

// DELETE: Menghapus siswa
router.delete("/:id", deleteSiswa);

module.exports = router;
