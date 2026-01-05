// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET || "dev_secret";

// Verify JWT and attach user
function authGuard(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, secretKey);

    // Ensure decoded payload has id and role
    if (!decoded.id || !decoded.role) {
      return res.status(403).json({ success: false, message: "Invalid token payload" });
    }

    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Invalid or expired token" });
  }
}

//  Role-based guard
function authorizeRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }
    const userRole = String(req.user.role).toLowerCase();
    if (!roles.map(r => r.toLowerCase()).includes(userRole)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    next();
  };
}

module.exports = { authGuard, authorizeRole };
