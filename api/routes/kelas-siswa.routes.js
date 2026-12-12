const express = require("express");
const router = express.Router({ mergeParams: true });
const authGuru = require("../middleware/authGuru");
const { getSiswa, createSiswa } = require("../controllers/siswa.controller");
router.use(authGuru);
router.get("/", getSiswa);
router.post("/", createSiswa);
module.exports = router;
