const express = require("express");
const router = express.Router();

const db = require("../config/db");
const { authGuard, authorizeRole } = require("../middleware/authMiddleware"); // ✅ FIXED
const adminController = require("../controllers/adminController");

// ✅ All admin routes require authentication + admin role
router.use(authGuard, authorizeRole("admin"));

// ---------------- DASHBOARD ----------------
router.get("/admin-dashboard", adminController.adminDashboard);
router.get("/admin-stats", adminController.getSystemStats);
router.get("/manage-vendors", adminController.manageVendors);

// ---------------- USERS ----------------
router.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, name, email, role FROM users");
    res.json({ success: true, users: rows });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ success: false, message: "Error fetching users" });
  }
});

router.delete("/users/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ success: false, message: "Error deleting user" });
  }
});

// ---------------- TRIPS ----------------
router.get("/trips", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, title, destination, price FROM trips");
    res.json({ success: true, trips: rows });
  } catch (err) {
    console.error("Error fetching trips:", err);
    res.status(500).json({ success: false, message: "Error fetching trips" });
  }
});

router.delete("/trips/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM trips WHERE id = ?", [req.params.id]);
    res.json({ success: true, message: "Trip deleted" });
  } catch (err) {
    console.error("Error deleting trip:", err);
    res.status(500).json({ success: false, message: "Error deleting trip" });
  }
});

// ---------------- BOOKINGS ----------------
router.get("/bookings", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT b.id, b.status, u.email AS customerEmail, t.title AS tripTitle
      FROM bookings b
      JOIN users u ON b.customer_id = u.id
      JOIN trips t ON b.trip_id = t.id
    `);
    res.json({ success: true, bookings: rows });
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ success: false, message: "Error fetching bookings" });
  }
});

router.put("/bookings/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }
    await db.query("UPDATE bookings SET status = ? WHERE id = ?", [status, req.params.id]);
    res.json({ success: true, message: "Booking updated" });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ success: false, message: "Error updating booking" });
  }
});

// ---------------- ANALYTICS ----------------
router.get("/analytics", async (req, res) => {
  try {
    const [trips] = await db.query("SELECT COUNT(*) AS totalTrips FROM trips");
    const [bookings] = await db.query("SELECT COUNT(*) AS totalBookings FROM bookings");
    const [revenue] = await db.query(`
      SELECT t.vendor_id, SUM(t.price * b.seats) AS revenue
      FROM bookings b
      JOIN trips t ON b.trip_id = t.id
      GROUP BY t.vendor_id
    `);

    res.json({
      success: true,
      totalTrips: trips[0].totalTrips,
      totalBookings: bookings[0].totalBookings,
      revenueByVendor: revenue,
    });
  } catch (err) {
    console.error("Error fetching analytics:", err);
    res.status(500).json({ success: false, message: "Error fetching analytics" });
  }
});

module.exports = router;
