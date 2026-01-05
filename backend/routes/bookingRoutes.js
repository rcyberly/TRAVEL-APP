// const express = require("express");
// const router = express.Router();
// const { authenticateToken } = require("../middleware/auth"); // adjust path if needed
// const Booking = require("../models/Booking"); // your booking model

// // -------------------- Cancel Booking --------------------
// router.delete("/:id", authenticateToken, async (req, res) => {
//   try {
//     const bookingId = req.params.id;
//     const booking = await Booking.findById(bookingId);

//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     // Only allow customer who owns booking OR vendor/admin
//     if (
//       booking.userId.toString() !== req.user.userid &&
//       req.user.role !== "vendor" &&
//       req.user.role !== "admin"
//     ) {
//       return res.status(403).json({ message: "Not authorized to cancel this booking" });
//     }

//     booking.status = "cancelled";
//     await booking.save();

//     res.json({ success: true, message: "Booking cancelled successfully", booking });
//   } catch (err) {
//     res.status(500).json({ message: "Error cancelling booking", error: err.message });
//   }
// });

// // -------------------- Rebook Booking --------------------
// router.post("/:id/rebook", authenticateToken, async (req, res) => {
//   try {
//     const bookingId = req.params.id;
//     const booking = await Booking.findById(bookingId);

//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     if (booking.userId.toString() !== req.user.userid) {
//       return res.status(403).json({ message: "Not authorized to rebook this booking" });
//     }

//     if (booking.status !== "cancelled") {
//       return res.status(400).json({ message: "Only cancelled bookings can be rebooked" });
//     }

//     booking.status = "active";
//     await booking.save();

//     res.json({ success: true, message: "Booking rebooked successfully", booking });
//   } catch (err) {
//     res.status(500).json({ message: "Error rebooking", error: err.message });
//   }
// });

// module.exports = router;


// backend/routes/bookingRoutes.js
const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const { authGuard, authorizeRole } = require("../middleware/authMiddleware");

// ✅ Customer: Create a booking
router.post("/create", authGuard, authorizeRole("customer"), bookingController.createBooking);

// ✅ Customer: Get all bookings
router.get("/my", authGuard, authorizeRole("customer"), bookingController.getCustomerBookings);

// ✅ Customer: Cancel a booking
router.put("/:id/cancel", authGuard, authorizeRole("customer"), bookingController.cancelBooking);

// ✅ Admin: View all bookings
router.get("/admin/all", authGuard, authorizeRole("admin"), bookingController.getAllBookings);

// ✅ Vendor: View bookings for their trips
router.get("/vendor", authGuard, authorizeRole("vendor"), bookingController.getVendorBookings);

module.exports = router;
