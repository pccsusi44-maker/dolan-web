const jwt = require("jsonwebtoken");

function authSiswa(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ data: null, pesan: "Token siswa tidak ditemukan. Silakan masuk kembali." });
    }
    try {
        const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
        if (decoded.role !== "siswa" || !decoded.id) {
            return res.status(403).json({ data: null, pesan: "Token bukan milik akun siswa." });
        }
        req.siswa = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ data: null, pesan: "Token siswa tidak valid atau kedaluwarsa." });
    }
}

module.exports = authSiswa;
