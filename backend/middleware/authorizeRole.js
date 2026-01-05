// backend/middleware/authorizeRole.js
module.exports = function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    const userRole = req.user?.role;

    // ✅ If no role or not allowed
    if (!userRole || !allowedRoles.includes(userRole.toLowerCase())) {
      return res.status(403).json({
        success: false,
        message: "Access denied: insufficient role permissions"
      });
    }

    // ✅ Role is allowed → continue
    next();
  };
};

