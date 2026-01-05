const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();
const db = require("../config/db");

const secretKey = process.env.JWT_SECRET || "dev_secret";

// Registration Logic
router.post("/register", async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        const normalizedRole = role.toLowerCase();
        const [existing] = await db.execute("SELECT userid FROM users WHERE username = ?", [email]);
        
        if (existing.length > 0) {
            return res.status(409).json({ success: false, message: "User already exists" });
        }

        const hash = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            "INSERT INTO users (username, password, role, is_active, created_date) VALUES (?, ?, ?, 1, NOW())",
            [email, hash, normalizedRole]
        );

        const userId = result.insertId;

        if (normalizedRole === "customer") {
            await db.execute("INSERT INTO customers (name, email, user_id) VALUES (?, ?, ?)", [email.split("@")[0], email, userId]);
        } else if (normalizedRole === "vendor") {
            await db.execute("INSERT INTO vendors (name, businessinfo, user_id) VALUES (?, ?, ?)", [email.split("@")[0], "New Vendor", userId]);
        }

        const token = jwt.sign({ id: userId, role: normalizedRole }, secretKey, { expiresIn: "2h" });
        res.status(201).json({ success: true, message: "Registered successfully", token, user: { id: userId, email, role: normalizedRole } });
    } catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ success: false, message: "Registration failed" });
    }
});

// Login Logic
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const [rows] = await db.execute("SELECT userid, username, password, role FROM users WHERE username = ?", [email]);

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user.userid, role: user.role }, secretKey, { expiresIn: "2h" });
        res.json({ success: true, message: "Login successful", token, user: { id: user.userid, email: user.username, role: user.role.toLowerCase() } });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ success: false, message: "Login failed" });
    }
});

module.exports = router;