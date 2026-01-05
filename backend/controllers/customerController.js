const customerService = require("../services/customerService");

// ✅ Create customer profile
exports.createCustomer = async (req, res) => {
  try {
    const customer = await customerService.createCustomer(req.body);
    res.status(201).json({ success: true, data: customer });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Get customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

// ✅ Update customer profile
exports.updateCustomer = async (req, res) => {
  try {
    const updatedCustomer = await customerService.updateCustomer(req.params.id, req.body);
    res.json({ success: true, data: updatedCustomer });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Book a trip
exports.bookTrip = async (req, res) => {
  try {
    const customerId = req.user.id || req.user.userId;
    const booking = await customerService.bookTrip(customerId, req.body);
    res.status(201).json({ success: true, data: booking, message: "Trip booked successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Get all bookings for the logged-in customer
exports.getCustomerBookings = async (req, res) => {
  try {
    const customerId = req.user.id || req.user.userId;
    const bookings = await customerService.getCustomerBookings(customerId);
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Cancel a booking by ID
exports.cancelBooking = async (req, res) => {
  try {
    const customerId = req.user.id || req.user.userId;
    const result = await customerService.cancelBooking(req.params.id, customerId);
    if (!result || result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Booking not found or not owned by user" });
    }
    res.json({ success: true, message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get trip details for a specific booking
exports.getTripDetails = async (req, res) => {
  try {
    const trip = await customerService.getTripDetails(req.params.bookingId);
    if (!trip) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }
    res.json({ success: true, data: trip });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

// ✅ Get payment status for a booking
exports.getPaymentStatus = async (req, res) => {
  try {
    const status = await customerService.getPaymentStatus(req.params.bookingId);
    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
