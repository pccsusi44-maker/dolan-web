const express = require("express");
const router = express.Router();
const authGuru = require("../middleware/authGuru");
const { getLaporanKelas } = require("../controllers/laporan.controller");
router.use(authGuru);
router.get("/kelas/:id", getLaporanKelas);
module.exports = router;
