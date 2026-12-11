
const jwt = require("jsonwebtoken");

function authGuru(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            data: null,
            pesan: "Token tidak ditemukan. Silakan login."
        });
    }

    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.guru = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            data: null,
            pesan: "Token tidak valid atau sudah kedaluwarsa."
        });
    }
}

module.exports = authGuru;
