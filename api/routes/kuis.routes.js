
const express = require("express");
const router = express.Router();

const authGuru = require("../middleware/authGuru");

const {
    getKuis,
    createKuis,
    getKuisById,
    updateKuis,
    deleteKuis
} = require("../controllers/kuis.controller");

// Semua endpoint kuis wajib login
router.use(authGuru);

// Menampilkan semua kuis
router.get("/", getKuis);

// Menambahkan kuis
router.post("/", createKuis);

// Melihat detail kuis
router.get("/:id", getKuisById);

// Mengubah kuis
router.put("/:id", updateKuis);

// Menghapus kuis
router.delete("/:id", deleteKuis);

module.exports = router;
