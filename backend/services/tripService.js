// const db = require("../config/db");

// class TripService {
//   // Create a new trip
//   // Parameters: vendorId (from controller), tripData (from req.body)
//   async createTrip(vendorId, { title, description, price, destination, image_url }) {
//     try {
//       // Changed 'location' to 'destination' to match your DB schema
//       // Added 'image_url' so images actually save
//       const sql = `
//         INSERT INTO trips (title, description, price, destination, image_url, vendor_id, created_at, updated_at)
//         VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
//       `;
      
//       const [result] = await db.execute(sql, [
//         title, 
//         description, 
//         price, 
//         destination, 
//         image_url || null, 
//         vendorId
//       ]);
      
//       return { 
//         id: result.insertId, 
//         title, 
//         destination, 
//         price, 
//         image_url,
//         vendorId 
//       };
//     } catch (err) {
//       // If you see a Foreign Key error here, it means the vendorId 
//       // does not exist in your 'vendors' table.
//       throw new Error("Database Error: " + err.message);
//     }
//   }

//   // Get all trips
//   async getAllTrips() {
//     try {
//       const sql = "SELECT * FROM trips ORDER BY created_at DESC";
//       const [rows] = await db.execute(sql);
//       return rows;
//     } catch (err) {
//       throw new Error("Error fetching trips: " + err.message);
//     }
//   }

//   // Get a single trip by ID
//   async getTripById(id) {
//     try {
//       const sql = "SELECT * FROM trips WHERE id = ?";
//       const [rows] = await db.execute(sql, [id]);
//       if (rows.length === 0) return null;
//       return rows[0];
//     } catch (err) {
//       throw new Error("Error fetching trip: " + err.message);
//     }
//   }

//   // Update a trip
//   async updateTrip(id, vendorId, { title, description, price, destination, image_url }) {
//     try {
//       // Logic: Ensure the trip exists AND belongs to this vendor before updating
//       const sql = `
//         UPDATE trips
//         SET title = ?, description = ?, price = ?, destination = ?, image_url = ?, updated_at = NOW()
//         WHERE id = ? AND vendor_id = ?
//       `;
//       const [result] = await db.execute(sql, [
//         title, 
//         description, 
//         price, 
//         destination, 
//         image_url, 
//         id, 
//         vendorId
//       ]);
      
//       if (result.affectedRows === 0) return null;
//       return { id, title, destination, price };
//     } catch (err) {
//       throw new Error("Error updating trip: " + err.message);
//     }
//   }

//   // Delete a trip
//   async deleteTrip(id, vendorId) {
//     try {
//       const sql = "DELETE FROM trips WHERE id = ? AND vendor_id = ?";
//       const [result] = await db.execute(sql, [id, vendorId]);
      
//       return result.affectedRows > 0;
//     } catch (err) {
//       throw new Error("Error deleting trip: " + err.message);
//     }
//   }
// }

// module.exports = new TripService();

const db = require("../config/db");

class TripService {
  /**
   * Creates a new trip and links it to a vendor (user).
   * Ensures no 'undefined' values are passed to the database.
   */
  async createTrip(vendorId, { title, description, price, destination, image_url }) {
    try {
      // The destination column now matches the SQL ALTER command we ran
      const sql = `
        INSERT INTO trips (title, description, price, destination, image_url, vendor_id, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
      `;
      
      const [result] = await db.execute(sql, [
        title || "Untitled Trip",
        description || "",
        Number(price) || 0,
        destination || "TBD", // Corrected column name to match DB
        image_url || null,     // Prevents 'undefined' error for Google Images
        vendorId               // Must match a 'userid' in your 'users' table
      ]);
      
      return { 
        id: result.insertId, 
        title, 
        destination, 
        price, 
        image_url 
      };
    } catch (err) {
      // Detailed error handling for the Foreign Key issue
      if (err.code === 'ER_NO_REFERENCED_ROW_2') {
        throw new Error("Invalid Vendor ID: This user does not exist in the users table.");
      }
      // Handles missing column errors if the SQL script wasn't run correctly
      if (err.code === 'ER_BAD_FIELD_ERROR') {
        throw new Error("Database Schema Mismatch: Please ensure the 'destination' column exists.");
      }
      throw new Error("Database Error: " + err.message);
    }
  }

  /**
   * Fetches all trips for the customer dashboard.
   */
  async getAllTrips() {
    try {
      const [rows] = await db.execute("SELECT * FROM trips ORDER BY created_at DESC");
      return rows;
    } catch (err) {
      throw new Error("Error fetching trips: " + err.message);
    }
  }

  /**
   * Deletes a trip, but only if it belongs to the logged-in vendor.
   */
  async deleteTrip(id, vendorId) {
    try {
      const [result] = await db.execute("DELETE FROM trips WHERE id = ? AND vendor_id = ?", [id, vendorId]);
      return result.affectedRows > 0;
    } catch (err) {
      throw new Error("Error deleting trip: " + err.message);
    }
  }
}

module.exports = new TripService();