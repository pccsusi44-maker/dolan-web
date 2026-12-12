
const express = require("express");
const router = express.Router();

const authGuru = require("../middleware/authGuru");

const {
    getKelas,
    createKelas,
    updateKelas,
    deleteKelas
} = require("../controllers/kelas.controller");

// Semua route kelas wajib login sebagai guru
router.use(authGuru);

// GET: Menampilkan daftar kelas
router.get("/", getKelas);

// POST: Menambahkan kelas
router.post("/", createKelas);

// PUT: Mengubah kelas
router.put("/:id", updateKelas);

// DELETE: Menghapus kelas
router.delete("/:id", deleteKelas);

module.exports = router;
