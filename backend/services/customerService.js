// backend/services/customerService.js
const db = require("../config/db");

class CustomerService {
  // Create a new customer profile
  async createCustomer(data) {
    const { name, email, userId } = data;
    if (!name || !email || !userId) {
      throw new Error("Missing required fields");
    }

    return new Promise((resolve, reject) => {
      const query = "INSERT INTO customers (name, email, user_id) VALUES (?, ?, ?)";
      db.query(query, [name, email, userId], (err, result) => {
        if (err) return reject(new Error("Error creating customer: " + err.message));
        resolve({ id: result.insertId, ...data });
      });
    });
  }

  // Get customer by ID
  async getCustomerById(id) {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM customers WHERE id = ?", [id], (err, results) => {
        if (err) return reject(new Error("Error fetching customer: " + err.message));
        if (results.length === 0) return reject(new Error("Customer not found"));
        resolve(results[0]);
      });
    });
  }

  // Update customer profile
  async updateCustomer(id, data) {
    const { name, email } = data;
    return new Promise((resolve, reject) => {
      const query = "UPDATE customers SET name = ?, email = ? WHERE id = ?";
      db.query(query, [name, email, id], (err, result) => {
        if (err) return reject(new Error("Error updating customer: " + err.message));
        if (result.affectedRows === 0) return reject(new Error("Customer not found"));
        resolve({ id, ...data });
      });
    });
  }

  // Get all bookings for a customer
  async getCustomerBookings(customerId) {
    return new Promise((resolve, reject) => {
      const query = "SELECT * FROM bookings WHERE customer_id = ?";
      db.query(query, [customerId], (err, results) => {
        if (err) return reject(new Error("Error fetching customer bookings: " + err.message));
        resolve(results);
      });
    });
  }

  // Get trip details for a specific booking
  async getTripDetails(bookingId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT t.* 
        FROM trips t 
        JOIN bookings b ON t.id = b.trip_id 
        WHERE b.id = ?
      `;
      db.query(query, [bookingId], (err, results) => {
        if (err) return reject(new Error("Error fetching trip details: " + err.message));
        if (results.length === 0) return reject(new Error("Trip not found"));
        resolve(results[0]);
      });
    });
  }

  // Get payment status for a booking
  async getPaymentStatus(bookingId) {
    return new Promise((resolve, reject) => {
      const query = "SELECT payment_status FROM bookings WHERE id = ?";
      db.query(query, [bookingId], (err, results) => {
        if (err) return reject(new Error("Error fetching payment status: " + err.message));
        if (results.length === 0) return reject(new Error("Booking not found"));
        resolve({ bookingId, paymentStatus: results[0].payment_status });
      });
    });
  }
}

module.exports = new CustomerService();
