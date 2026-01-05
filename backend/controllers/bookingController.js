// const bookingService = require("../services/bookingService");

// // -------------------- Customer Booking --------------------

// // Place a booking (Customer only)
// exports.createBooking = async (req, res) => {
//   try {
//     const { tripId, quantity } = req.body;

//     if (!tripId || !quantity) {
//       return res.status(400).json({ success: false, message: "Missing tripId or quantity" });
//     }

//     // Ensure logged-in customer ID is passed correctly
//     const booking = await bookingService.createBooking({
//       tripId,
//       quantity,
//       customerId: req.user.id,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Trip booked successfully",
//       booking,
//     });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// // -------------------- Admin/Vendor & Shared --------------------

// // Get all bookings (Admin/Vendor)
// exports.getAllBookings = async (req, res) => {
//   try {
//     const bookings = await bookingService.getAllBookings();
//     res.json({ success: true, bookings });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get bookings for logged-in customer
// exports.getUserBookings = async (req, res) => {
//   try {
//     const bookings = await bookingService.getBookingsByCustomer(req.user.id);
//     res.json({ success: true, bookings });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get bookings by specific customerId
// exports.getBookingsByCustomer = async (req, res) => {
//   try {
//     const bookings = await bookingService.getBookingsByCustomer(req.params.customerId);
//     res.json({ success: true, bookings });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Cancel booking
// exports.cancelBooking = async (req, res) => {
//   try {
//     const result = await bookingService.cancelBooking(req.params.id);
//     res.json({ success: true, result });
//   } catch (error) {
//     res.status(404).json({ success: false, message: error.message });
//   }
// };

// // Confirm booking
// exports.confirmBooking = async (req, res) => {
//   try {
//     const result = await bookingService.confirmBooking(req.params.id);
//     res.json({ success: true, result });
//   } catch (error) {
//     res.status(404).json({ success: false, message: error.message });
//   }
// };

// // Update booking status
// exports.updateBookingStatus = async (req, res) => {
//   try {
//     const { status } = req.body;
//     const result = await bookingService.updateStatus(req.params.id, status);
//     res.json({ success: true, result });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };


const bookingService = require("../services/bookingService");

// Customer: Create a booking (handles cart data)
exports.createBooking = async (req, res) => {
    try {
        // Checking all possible ID variations from the decoded token
        const customerId = req.user.userid || req.user.id || req.user.userId;
        
        // req.body contains the 'cart' array sent from the frontend
        const booking = await bookingService.createBooking(customerId, req.body);
        
        res.status(201).json({ 
            success: true, 
            data: booking, 
            message: "Booking created successfully" 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Customer: Get all bookings for the logged-in user
exports.getCustomerBookings = async (req, res) => {
    try {
        const customerId = req.user.userid || req.user.id || req.user.userId;
        const bookings = await bookingService.getCustomerBookings(customerId);
        
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Customer: Cancel a booking
exports.cancelBooking = async (req, res) => {
    try {
        const customerId = req.user.userid || req.user.id || req.user.userId;
        const result = await bookingService.cancelBooking(req.params.id, customerId);
        
        if (!result) {
            return res.status(404).json({ 
                success: false, 
                message: "Booking not found or not authorized" 
            });
        }
        res.json({ success: true, message: "Booking cancelled successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: View all bookings across the system
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await bookingService.getAllBookings();
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Vendor: View bookings for trips owned by this vendor
exports.getVendorBookings = async (req, res) => {
    try {
        const vendorId = req.user.userid || req.user.id || req.user.userId;
        const bookings = await bookingService.getVendorBookings(vendorId);
        
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};