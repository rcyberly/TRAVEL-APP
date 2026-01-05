// backend/routes/vendorRoutes.js
const express = require("express");
const router = express.Router();

const vendorController = require("../controllers/vendorController");
const { authGuard, authorizeRole } = require("../middleware/authMiddleware");

// ✅ Vendor Profile Routes
router.post("/", authGuard, authorizeRole("admin"), vendorController.createVendor);
router.get("/:id", authGuard, authorizeRole("vendor"), vendorController.getVendorById);
router.put("/:id", authGuard, authorizeRole("vendor"), vendorController.updateVendor);
router.get("/", authGuard, authorizeRole("admin"), vendorController.getAllVendors);

// ✅ Vendor Trips Routes
router.get("/:id/trips", authGuard, authorizeRole("vendor"), vendorController.getVendorTrips);
router.post("/:id/trips", authGuard, authorizeRole("vendor"), vendorController.createTrip);
router.put("/:id/trips/:tripId", authGuard, authorizeRole("vendor"), vendorController.updateTrip);
router.delete("/:id/trips/:tripId", authGuard, authorizeRole("vendor"), vendorController.deleteTrip);

// ✅ Vendor Bookings Routes
router.get("/:id/bookings", authGuard, authorizeRole("vendor"), vendorController.getVendorBookings);

module.exports = router;

