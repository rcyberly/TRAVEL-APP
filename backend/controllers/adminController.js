// backend/controllers/adminController.js
const db = require("../config/db");

// ---------------- DASHBOARD ----------------
exports.adminDashboard = async (req, res) => {
  try {
    const [users] = await db.query("SELECT COUNT(*) AS totalUsers FROM users");
    const [trips] = await db.query("SELECT COUNT(*) AS totalTrips FROM trips");
    const [bookings] = await db.query("SELECT COUNT(*) AS totalBookings FROM bookings");

    res.json({
      success: true,
      dashboard: {
        totalUsers: users[0].totalUsers,
        totalTrips: trips[0].totalTrips,
        totalBookings: bookings[0].totalBookings,
      },
    });
  } catch (err) {
    console.error("Dashboard fetch failed:", err);
    res.status(500).json({ success: false, message: "Error fetching dashboard data" });
  }
};

// ---------------- SYSTEM STATS ----------------
exports.getSystemStats = async (req, res) => {
  try {
    const [users] = await db.query("SELECT role, COUNT(*) AS count FROM users GROUP BY role");
    const [trips] = await db.query("SELECT destination, COUNT(*) AS count FROM trips GROUP BY destination");
    const [bookings] = await db.query("SELECT status, COUNT(*) AS count FROM bookings GROUP BY status");

    res.json({
      success: true,
      stats: {
        usersByRole: users,
        tripsByDestination: trips,
        bookingsByStatus: bookings,
      },
    });
  } catch (err) {
    console.error("System stats fetch failed:", err);
    res.status(500).json({ success: false, message: "Error fetching system stats" });
  }
};

// ---------------- VENDOR MANAGEMENT ----------------
exports.manageVendors = async (req, res) => {
  try {
    const [vendors] = await db.query("SELECT id, email, company_name FROM users WHERE role = 'vendor'");
    res.json({ success: true, vendors });
  } catch (err) {
    console.error("Vendor management fetch failed:", err);
    res.status(500).json({ success: false, message: "Error fetching vendors" });
  }
};

// ---------------- ANALYTICS ----------------
exports.getAnalytics = async (req, res) => {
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
      analytics: {
        totalTrips: trips[0].totalTrips,
        totalBookings: bookings[0].totalBookings,
        revenueByVendor: revenue,
      },
    });
  } catch (err) {
    console.error("Analytics fetch failed:", err);
    res.status(500).json({ success: false, message: "Error fetching analytics" });
  }
};
