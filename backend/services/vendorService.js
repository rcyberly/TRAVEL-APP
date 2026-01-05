// backend/services/vendorService.js
const db = require("../config/db");

// ✅ Create vendor (admin only)
async function createVendor({ user_id, vendor_name, email, phone }) {
  const query = `
    INSERT INTO vendors (user_id, vendor_name, email, phone)
    VALUES (?, ?, ?, ?)
  `;
  const [result] = await db.query(query, [user_id, vendor_name, email, phone]);
  return { id: result.insertId, user_id, vendor_name, email, phone };
}

// ✅ Get vendor by ID
async function getVendorById(id) {
  const [rows] = await db.query(`SELECT * FROM vendors WHERE id = ?`, [id]);
  if (!rows.length) throw new Error("Vendor not found");
  return rows[0];
}

// ✅ Get all vendors
async function getAllVendors() {
  const [rows] = await db.query(`SELECT * FROM vendors`);
  return rows;
}

// ✅ Update vendor
async function updateVendor(id, { vendor_name, email, phone }) {
  const query = `
    UPDATE vendors SET vendor_name = ?, email = ?, phone = ?
    WHERE id = ?
  `;
  const [result] = await db.query(query, [vendor_name, email, phone, id]);
  if (result.affectedRows === 0) throw new Error("Vendor not found");
  return { id, vendor_name, email, phone };
}

// ✅ Get vendor trips
async function getVendorTrips(vendorId) {
  const [rows] = await db.query(`SELECT * FROM trips WHERE vendor_id = ?`, [vendorId]);
  return rows;
}

// ✅ Create trip
async function createTrip(vendorId, { title, description, destination, price, image_url }) {
  const query = `
    INSERT INTO trips (vendor_id, title, description, destination, price, image_url, created_at)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
  `;
  const [result] = await db.query(query, [vendorId, title, description, destination, price, image_url]);
  return { id: result.insertId, vendor_id: vendorId, title, description, destination, price, image_url };
}

// ✅ Update trip
async function updateTrip(vendorId, tripId, { title, description, destination, price, image_url }) {
  const query = `
    UPDATE trips SET title = ?, description = ?, destination = ?, price = ?, image_url = ?, updated_at = NOW()
    WHERE id = ? AND vendor_id = ?
  `;
  const [result] = await db.query(query, [title, description, destination, price, image_url, tripId, vendorId]);
  if (result.affectedRows === 0) throw new Error("Trip not found or not owned by vendor");
  return { id: tripId, vendor_id: vendorId, title, description, destination, price, image_url };
}

// ✅ Delete trip
async function deleteTrip(vendorId, tripId) {
  const query = `DELETE FROM trips WHERE id = ? AND vendor_id = ?`;
  const [result] = await db.query(query, [tripId, vendorId]);
  if (result.affectedRows === 0) throw new Error("Trip not found or not owned by vendor");
  return true;
}

// ✅ Get vendor bookings
async function getVendorBookings(vendorId) {
  const query = `
    SELECT b.id, b.trip_id, b.customer_id, b.quantity, b.total_price, b.status, b.booking_date, b.payment_status,
           t.title, t.destination, t.price
    FROM bookings b
    JOIN trips t ON b.trip_id = t.id
    WHERE t.vendor_id = ?
    ORDER BY b.booking_date DESC
  `;
  const [rows] = await db.query(query, [vendorId]);
  return rows;
}

module.exports = {
  createVendor,
  getVendorById,
  getAllVendors,
  updateVendor,
  getVendorTrips,
  createTrip,
  updateTrip,
  deleteTrip,
  getVendorBookings,
};
