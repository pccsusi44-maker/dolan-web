
const db = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// DAFTAR AKUN GURU
exports.register = async (req, res) => {
    try {
        const { nama, email, password, mapel, sekolah } = req.body;

        if (!nama || !email || !password) {
            return res.status(400).json({
                data: null,
                pesan: "Nama, email, dan password wajib diisi."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                data: null,
                pesan: "Password minimal 6 karakter."
            });
        }

        const [guruAda] = await db.query(
            "SELECT id FROM guru WHERE email = ?",
            [email]
        );

        if (guruAda.length > 0) {
            return res.status(409).json({
                data: null,
                pesan: "Email sudah terdaftar."
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const [hasil] = await db.query(
            `INSERT INTO guru
            (nama, email, password_hash, mapel, sekolah)
            VALUES (?, ?, ?, ?, ?)`,
            [nama, email, passwordHash, mapel || null, sekolah || null]
        );

        res.status(201).json({
            data: {
                id: hasil.insertId,
                nama,
                email,
                mapel,
                sekolah
            },
            pesan: "Akun guru berhasil dibuat."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Gagal membuat akun guru.",
            detail: error.message
        });
    }
};

// LOGIN GURU
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                data: null,
                pesan: "Email dan password wajib diisi."
            });
        }

        const [hasil] = await db.query(
            "SELECT * FROM guru WHERE email = ?",
            [email]
        );

        if (hasil.length === 0) {
            return res.status(401).json({
                data: null,
                pesan: "Email atau password salah."
            });
        }

        const guru = hasil[0];

        const cocok = await bcrypt.compare(
            password,
            guru.password_hash
        );

        if (!cocok) {
            return res.status(401).json({
                data: null,
                pesan: "Email atau password salah."
            });
        }

        const token = jwt.sign(
            {
                id: guru.id,
                email: guru.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            data: {
                token,
                guru: {
                    id: guru.id,
                    nama: guru.nama,
                    email: guru.email,
                    mapel: guru.mapel,
                    sekolah: guru.sekolah
                }
            },
            pesan: "Login berhasil."
        });

    } catch (error) {
        res.status(500).json({
            data: null,
            pesan: "Login gagal.",
            detail: error.message
        });
    }
};
