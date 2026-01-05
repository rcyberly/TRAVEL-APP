// backend/routes/cartRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { authGuard, authorizeRole } = require("../middleware/authMiddleware");
const bookingService = require("../services/bookingService");

// ✅ Add to cart (customer only)
router.post("/add", authGuard, authorizeRole("customer"), async (req, res) => {
  try {
    const { trip_id, quantity } = req.body;
    if (!trip_id) return res.status(400).json({ success: false, message: "trip_id required" });

    const [customers] = await db.query("SELECT id FROM customers WHERE user_id = ?", [req.user.id]);
    if (!customers.length) return res.status(400).json({ success: false, message: "Customer profile not found" });
    const customerId = customers[0].id;

    const qty = Number(quantity) > 0 ? Number(quantity) : 1;

    const [existing] = await db.query(
      "SELECT id FROM cart_items WHERE customer_id = ? AND trip_id = ?",
      [customerId, trip_id]
    );

    if (existing.length) {
      await db.query("UPDATE cart_items SET quantity = quantity + ? WHERE id = ?", [qty, existing[0].id]);
    } else {
      await db.query(
        "INSERT INTO cart_items (customer_id, trip_id, quantity, added_at) VALUES (?, ?, ?, NOW())",
        [customerId, trip_id, qty]
      );
    }

    res.json({ success: true, message: "Added to cart" });
  } catch (err) {
    console.error("❌ Add to cart error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Get cart with totals
router.get("/", authGuard, authorizeRole("customer"), async (req, res) => {
  try {
    const [customers] = await db.query("SELECT id FROM customers WHERE user_id = ?", [req.user.id]);
    if (!customers.length) return res.status(400).json({ success: false, message: "Customer profile not found" });
    const customerId = customers[0].id;

    const [items] = await db.query(
      `SELECT ci.id, ci.quantity, t.id AS trip_id, t.title, t.price, t.image_url
       FROM cart_items ci
       JOIN trips t ON t.id = ci.trip_id
       WHERE ci.customer_id = ?`,
      [customerId]
    );

    const total = items.reduce((sum, i) => sum + Number(i.price) * Number(i.quantity), 0);
    res.json({ success: true, data: items, total });
  } catch (err) {
    console.error("❌ Get cart error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Checkout: create bookings via bookingService, clear cart
router.post("/checkout", authGuard, authorizeRole("customer"), async (req, res) => {
  const conn = await db.getConnection();
  try {
    const [customers] = await conn.query("SELECT id FROM customers WHERE user_id = ?", [req.user.id]);
    if (!customers.length) return res.status(400).json({ success: false, message: "Customer profile not found" });
    const customerId = customers[0].id;

    const [items] = await conn.query(
      `SELECT ci.quantity, t.id AS trip_id
       FROM cart_items ci
       JOIN trips t ON t.id = ci.trip_id
       WHERE ci.customer_id = ?`,
      [customerId]
    );

    if (!items.length) return res.status(400).json({ success: false, message: "Cart is empty" });

    await conn.beginTransaction();

    for (const item of items) {
      // ✅ Use bookingService for consistency
      await bookingService.createBooking(customerId, {
        trip_id: item.trip_id,
        quantity: item.quantity
      });
    }

    await conn.query("DELETE FROM cart_items WHERE customer_id = ?", [customerId]);
    await conn.commit();

    res.json({ success: true, message: "Checkout successful. Bookings created." });
  } catch (err) {
    console.error("❌ Checkout error:", err);
    await conn.rollback();
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    conn.release();
  }
});

module.exports = router;
