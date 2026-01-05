const express = require("express");
const router = express.Router();

const db = require("../config/db");
const { authGuard } = require("../middleware/authMiddleware"); // ✅ correct import
const authorizeRole = require("../middleware/authorizeRole");
const customerController = require("../controllers/customerController");

// ✅ Apply middleware to all customer routes
router.use(authGuard, authorizeRole("customer"));

/**
 * Book a trip (delegated to controller)
 */
router.post("/book", customerController.bookTrip);

/**
 * Get all bookings for the logged-in customer
 */
router.get("/my-bookings", async (req, res) => {
  try {
    const customerId = req.user.id || req.user.userId;

    const sql = `
      SELECT b.id, b.trip_id, b.customer_id, b.seats, b.status, b.created_at, b.updated_at,
             t.title, t.destination, t.price, t.image_url
      FROM bookings b
      JOIN trips t ON b.trip_id = t.id
      WHERE b.customer_id = ?
      ORDER BY b.created_at DESC
    `;

    const [rows] = await db.query(sql, [customerId]);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("Error fetching customer bookings:", err);
    res.status(500).json({ success: false, message: "Error fetching bookings" });
  }
});

/**
 * Cancel a booking (customer owns it)
 */
router.put("/:id/cancel", async (req, res) => {
  try {
    const bookingId = req.params.id;
    const customerId = req.user.id || req.user.userId;

    const [owned] = await db.query(
      "SELECT id FROM bookings WHERE id = ? AND customer_id = ?",
      [bookingId, customerId]
    );
    if (!owned.length) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    const [result] = await db.query(
      "UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = ?",
      [bookingId]
    );
    if (!result.affectedRows) {
      return res.status(500).json({ success: false, message: "Cancel failed" });
    }

    res.json({ success: true, message: "Booking cancelled" });
  } catch (err) {
    console.error("Cancel booking failed:", err);
    res.status(500).json({ success: false, message: "Cancel failed" });
  }
});

/**
 * Rebook: create a new booking for the same trip
 */
router.post("/:id/rebook", async (req, res) => {
  try {
    const bookingId = req.params.id;
    const customerId = req.user.id || req.user.userId;
    const seats = Number(req.body.seats) > 0 ? Number(req.body.seats) : 1;

    const [original] = await db.query(
      "SELECT trip_id FROM bookings WHERE id = ? AND customer_id = ?",
      [bookingId, customerId]
    );
    if (!original.length) {
      return res.status(404).json({ success: false, message: "Original booking not found" });
    }

    const tripId = original[0].trip_id;
    const [insert] = await db.query(
      "INSERT INTO bookings (trip_id, customer_id, seats, status, created_at, updated_at) VALUES (?, ?, ?, 'confirmed', NOW(), NOW())",
      [tripId, customerId, seats]
    );
    if (!insert.insertId) {
      return res.status(500).json({ success: false, message: "Rebook failed" });
    }

    res.json({ success: true, bookingId: insert.insertId, message: "Rebook successful" });
  } catch (err) {
    console.error("Rebook failed:", err);
    res.status(500).json({ success: false, message: "Rebook failed" });
  }
});

module.exports = router;
