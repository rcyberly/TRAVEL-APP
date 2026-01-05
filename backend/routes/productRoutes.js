// backend/routes/productRoutes.js
const express = require("express");
const router = express.Router();

// Sample route
router.get("/", (req, res) => {
  res.json({ message: "Product route working!" });
});

module.exports = router;
