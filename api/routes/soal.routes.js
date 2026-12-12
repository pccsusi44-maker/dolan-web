
const express = require("express");
const router = express.Router();

const authGuru = require("../middleware/authGuru");

const {
    createSoal,
    updateSoal,
    deleteSoal,
    getSoalByKuis
} = require("../controllers/soal.controller");

// Semua endpoint soal wajib login
router.use(authGuru);
router.get("/kuis/:kuisId", getSoalByKuis);
router.post("/", createSoal);
router.put("/:id", updateSoal);
router.delete("/:id", deleteSoal);

module.exports = router;
