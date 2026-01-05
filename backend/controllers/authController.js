// backend/controllers/authController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db"); // mysql2/promise pool

const secretKey = process.env.JWT_SECRET || "defaultSecretKey";

// ✅ Register a new user
exports.register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: "Email, password, and role are required" });
    }

    const normalizedRole = role.toLowerCase();

    // Check if user already exists
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await db.query(
      "INSERT INTO users (email, password, role, created_at) VALUES (?, ?, ?, NOW())",
      [email, hashedPassword, normalizedRole]
    );

    const userId = result.insertId;

    // Create JWT
    const token = jwt.sign({ id: userId, role: normalizedRole }, secretKey, { expiresIn: "2h" });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: { id: userId, email, role: normalizedRole }
    });
  } catch (error) {
    console.error("❌ Register error:", error);
    return res.status(500).json({ success: false, message: "Registration failed. Please try again." });
  }
};

// ✅ Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    // Find user
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const user = users[0];

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const normalizedRole = user.role.toLowerCase();

    // Create JWT
    const token = jwt.sign({ id: user.id, role: normalizedRole }, secretKey, { expiresIn: "2h" });

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: { id: user.id, email: user.email, role: normalizedRole }
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    return res.status(500).json({ success: false, message: "Login failed. Please try again." });
  }
};
