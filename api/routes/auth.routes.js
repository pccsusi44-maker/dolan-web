const express = require("express");
const router = express.Router();
const { register, login, pairing } = require("../controllers/auth.controller");
router.post("/register", register);
router.post("/login", login);
router.post("/pairing", pairing);
module.exports = router;
