const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

// LOGIN
router.post("/login", (req, res) => {

    const { username, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE username=?",
        [username],
        async (err, result) => {

            if (err) return res.status(500).json(err);

            if (result.length === 0) {
                return res.json({ message: "User tidak ditemukan" });
            }

            const user = result[0];

            const valid = await bcrypt.compare(password, user.password);

            if (!valid) {
                return res.json({ message: "Password salah" });
            }

            const token = jwt.sign({ id: user.id }, "secretkey");

            res.json({ token });

        });

});

module.exports = router;