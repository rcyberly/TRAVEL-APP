// import express from "express";
// import db from "../config/db.js";
// import authGuard from "../middleware/authMiddleware.js";
// import roleGuard from "../middleware/roleGuard.js";
// import multer from "multer";
// import path from "path";

// const router = express.Router();

// // -------------------- Multer setup --------------------
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // folder where images will be stored
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });
// const upload = multer({ storage });

// /**
//  * Create a new trip (Vendor only, with image upload)
//  */
// router.post("/", authGuard, roleGuard(["vendor"]), upload.single("image"), (req, res) => {
//   const { title, destination, description, price } = req.body;
//   const vendorId = req.user.userId;
//   const image_url = req.file ? `/uploads/${req.file.filename}` : null;

//   if (!title || !destination || !price) {
//     return res.status(400).json({ success: false, message: "Missing required fields" });
//   }

//   const sql = `
//     INSERT INTO trips (vendor_id, title, destination, description, price, image_url)
//     VALUES (?, ?, ?, ?, ?, ?)
//   `;
//   db.query(sql, [vendorId, title, destination, description, price, image_url], (err, result) => {
//     if (err) {
//       console.error("DB insert failed:", err);
//       return res.status(500).json({ success: false, message: "DB insert failed" });
//     }
//     res.json({ success: true, tripId: result.insertId, image_url });
//   });
// });

// /**
//  * Get all trips (Public endpoint for homepage/trips page)
//  */
// router.get("/public", (req, res) => {
//   const sql = "SELECT * FROM trips ORDER BY id DESC";
//   db.query(sql, (err, rows) => {
//     if (err) {
//       console.error("DB fetch failed:", err);
//       return res.status(500).json({ success: false, message: "DB fetch failed" });
//     }
//     res.json({ success: true, trips: rows });
//   });
// });

// /**
//  * Get all trips (Authenticated users)
//  */
// router.get("/", authGuard, (req, res) => {
//   const sql = "SELECT * FROM trips ORDER BY id DESC";
//   db.query(sql, (err, rows) => {
//     if (err) {
//       console.error("DB fetch failed:", err);
//       return res.status(500).json({ success: false, message: "DB fetch failed" });
//     }
//     res.json({ success: true, trips: rows });
//   });
// });

// /**
//  * Get trip by ID (Public)
//  */
// router.get("/:id", (req, res) => {
//   const sql = "SELECT * FROM trips WHERE id = ?";
//   db.query(sql, [req.params.id], (err, rows) => {
//     if (err) {
//       console.error("DB fetch failed:", err);
//       return res.status(500).json({ success: false, message: "DB fetch failed" });
//     }
//     if (rows.length === 0) {
//       return res.status(404).json({ success: false, message: "Trip not found" });
//     }
//     res.json({ success: true, trip: rows[0] });
//   });
// });

// /**
//  * Get all trips for a vendor (Vendor dashboard)
//  */
// router.get("/vendor/:vendorId", authGuard, roleGuard(["vendor", "admin"]), (req, res) => {
//   const sql = "SELECT * FROM trips WHERE vendor_id = ?";
//   db.query(sql, [req.params.vendorId], (err, rows) => {
//     if (err) {
//       console.error("DB fetch failed:", err);
//       return res.status(500).json({ success: false, message: "Error fetching vendor trips" });
//     }
//     res.json({ success: true, trips: rows });
//   });
// });

// /**
//  * Update trip (Vendor only, with optional image upload)
//  */
// router.put("/:id", authGuard, roleGuard(["vendor"]), upload.single("image"), (req, res) => {
//   const { price } = req.body;
//   const image_url = req.file ? `/uploads/${req.file.filename}` : req.body.image_url || null;

//   const sql = "UPDATE trips SET price = ?, image_url = ? WHERE id = ? AND vendor_id = ?";
//   db.query(sql, [price, image_url, req.params.id, req.user.userId], (err, result) => {
//     if (err) {
//       console.error("DB update failed:", err);
//       return res.status(500).json({ success: false, message: "DB update failed" });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ success: false, message: "Trip not found or not owned by vendor" });
//     }
//     res.json({ success: true, image_url });
//   });
// });

// /**
//  * Delete trip (Vendor only)
//  */
// router.delete("/:id", authGuard, roleGuard(["vendor"]), (req, res) => {
//   const sql = "DELETE FROM trips WHERE id = ? AND vendor_id = ?";
//   db.query(sql, [req.params.id, req.user.userId], (err, result) => {
//     if (err) {
//       console.error("DB delete failed:", err);
//       return res.status(500).json({ success: false, message: "DB delete failed" });
//     }
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ success: false, message: "Trip not found or not owned by vendor" });
//     }
//     res.json({ success: true });
//   });
// });

// /**
//  * Filter trips (Public)
//  * Example: /api/trips/filter?destination=Goa&maxPrice=1000
//  */
// router.get("/filter", (req, res) => {
//   const { destination, maxPrice, vendorId } = req.query;

//   let sql = "SELECT * FROM trips WHERE 1=1";
//   const params = [];

//   if (destination) {
//     sql += " AND destination LIKE ?";
//     params.push(`%${destination}%`);
//   }
//   if (maxPrice) {
//     sql += " AND price <= ?";
//     params.push(Number(maxPrice));
//   }
//   if (vendorId) {
//     sql += " AND vendor_id = ?";
//     params.push(Number(vendorId));
//   }

//   sql += " ORDER BY id DESC";

//   db.query(sql, params, (err, rows) => {
//     if (err) {
//       console.error("DB filter failed:", err);
//       return res.status(500).json({ success: false, message: "Error filtering trips" });
//     }
//     res.json({ success: true, trips: rows });
//   });
// });


// export default router;



// backend/routes/tripRoutes.js
// backend/routes/tripRoutes.js
const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");
const { authGuard, authorizeRole } = require("../middleware/authMiddleware");

// Public: Get all trips (Used by the Dashboard and Homepage)
router.get("/", tripController.getAllTrips);

// Public: Get trip by ID
router.get("/:id", tripController.getTripById);

// Vendor Only: Create a new travel package
router.post("/create", authGuard, authorizeRole("vendor"), tripController.createTrip);

// Vendor Only: Update existing trip details
router.put("/update/:id", authGuard, authorizeRole("vendor"), tripController.updateTrip);

// Vendor Only: Delete a trip package
router.delete("/delete/:id", authGuard, authorizeRole("vendor"), tripController.deleteTrip);

// Public: Search and Filter Trips (Required for your Dashboard filter form)
// This ensures that when a user searches for 'Goa', the backend can respond
router.get("/search/filter", tripController.getAllTrips); 

module.exports = router;
