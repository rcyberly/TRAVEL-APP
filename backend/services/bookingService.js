const db = require("../config/db");

// Customer: Create bookings from a cart
exports.createBooking = async (userId, { cart }) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        if (!cart || !Array.isArray(cart) || cart.length === 0) {
            throw new Error("Cart is empty or invalid");
        }

        const results = [];

        for (const item of cart) {
            const { tripId, quantity, price } = item;
            
            // Calculate total for this specific item
            const total_price = Number(price) * Number(quantity);

            const sql = `
                INSERT INTO bookings (trip_id, customer_id, quantity, total_price, status, booking_date, payment_status)
                VALUES (?, ?, ?, ?, 'pending', NOW(), 'unpaid')
            `;
            
            const [result] = await connection.execute(sql, [tripId, userId, quantity, total_price]);
            
            results.push({
                bookingId: result.insertId,
                tripId,
                total_price
            });
        }

        await connection.commit();
        return {
            success: true,
            message: "All bookings created successfully",
            bookings: results
        };
    } catch (err) {
        await connection.rollback();
        throw new Error("Failed to create booking: " + err.message);
    } finally {
        connection.release();
    }
};

// Get bookings by customer
exports.getCustomerBookings = async (customerId) => {
    try {
        const sql = `
            SELECT b.id, b.trip_id, b.customer_id, b.quantity, b.total_price, b.status, b.booking_date, b.payment_status,
                   t.title, t.destination, t.price
            FROM bookings b
            JOIN trips t ON b.trip_id = t.id
            WHERE b.customer_id = ?
            ORDER BY b.booking_date DESC
        `;
        const [rows] = await db.execute(sql, [customerId]);
        return rows;
    } catch (err) {
        throw new Error("Failed to fetch bookings: " + err.message);
    }
};

// Cancel a booking
exports.cancelBooking = async (bookingId, customerId) => {
    try {
        const sql = `
            UPDATE bookings
            SET status = 'cancelled'
            WHERE id = ? AND customer_id = ?
        `;
        const [result] = await db.execute(sql, [bookingId, customerId]);
        return result.affectedRows > 0;
    } catch (err) {
        throw new Error("Failed to cancel booking: " + err.message);
    }
};

// Admin: Get all bookings
exports.getAllBookings = async () => {
    try {
        const sql = `
            SELECT b.id, b.trip_id, b.customer_id, b.quantity, b.total_price, b.status, b.booking_date, b.payment_status,
                   t.title, t.destination, t.price, u.username AS customer_name
            FROM bookings b
            JOIN trips t ON b.trip_id = t.id
            JOIN users u ON b.customer_id = u.userid
            ORDER BY b.booking_date DESC
        `;
        const [rows] = await db.execute(sql);
        return rows;
    } catch (err) {
        throw new Error("Failed to fetch all bookings: " + err.message);
    }
};

// Vendor: Get bookings for their trips
exports.getVendorBookings = async (vendorId) => {
    try {
        const sql = `
            SELECT b.id, b.trip_id, b.customer_id, b.quantity, b.total_price, b.status, b.booking_date, b.payment_status,
                   t.title, t.destination, t.price, u.username AS customer_name
            FROM bookings b
            JOIN trips t ON b.trip_id = t.id
            JOIN users u ON b.customer_id = u.userid
            WHERE t.vendor_id = ?
            ORDER BY b.booking_date DESC
        `;
        const [rows] = await db.execute(sql, [vendorId]);
        return rows;
    } catch (err) {
        throw new Error("Failed to fetch vendor bookings: " + err.message);
    }
};