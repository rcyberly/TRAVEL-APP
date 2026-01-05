// backend/middleware/roleGuard.js

function roleGuard(roles) {
  return (req, res, next) => {
    if (req.user && roles.includes(req.user.role.toLowerCase())) {
      next();
    } else {
      res.status(403).json({ error: true, message: "Access denied" });
    }
  };
}

module.exports = roleGuard;
