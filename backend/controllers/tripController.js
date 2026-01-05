// const tripService = require("../services/tripService");

// // Create a new trip
// exports.createTrip = async (req, res) => {
//   try {
//     const trip = await tripService.createTrip(req.body);
//     res.status(201).json(trip);
//   } catch (error) {
//     res.status(400).json({ error: true, message: error.message });
//   }
// };

// // Get all trips
// exports.getAllTrips = async (req, res) => {
//   try {
//     const trips = await tripService.getAllTrips();
//     res.json(trips);
//   } catch (error) {
//     res.status(500).json({ error: true, message: error.message });
//   }
// };

// // Get a single trip by ID
// exports.getTripById = async (req, res) => {
//   try {
//     const trip = await tripService.getTripById(req.params.id);
//     res.json(trip);
//   } catch (error) {
//     res.status(404).json({ error: true, message: error.message });
//   }
// };

// // Update a trip
// exports.updateTrip = async (req, res) => {
//   try {
//     const updatedTrip = await tripService.updateTrip(req.params.id, req.body);
//     res.json(updatedTrip);
//   } catch (error) {
//     res.status(400).json({ error: true, message: error.message });
//   }
// };

// // Delete a trip
// exports.deleteTrip = async (req, res) => {
//   try {
//     const result = await tripService.deleteTrip(req.params.id);
//     res.json(result);
//   } catch (error) {
//     res.status(404).json({ error: true, message: error.message });
//   }
// };


const tripService = require("../services/tripService");

// Get all trips
exports.getAllTrips = async (req, res) => {
    try {
        const trips = await tripService.getAllTrips();
        // Fixed: Sending both 'trips' and 'data' to ensure frontend compatibility
        res.json({ 
            success: true, 
            trips: trips, 
            data: trips 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get trip by ID
exports.getTripById = async (req, res) => {
    try {
        const trip = await tripService.getTripById(req.params.id);
        if (!trip) {
            return res.status(404).json({ success: false, message: "Trip not found" });
        }
        res.json({ success: true, data: trip });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Vendor: Create a trip
exports.createTrip = async (req, res) => {
    try {
        // Ensuring we extract the vendor ID correctly from the auth token
        const vendorId = req.user.id || req.user.userId || req.user.userid;
        const trip = await tripService.createTrip(vendorId, req.body);
        res.status(201).json({ 
            success: true, 
            data: trip, 
            message: "Trip created successfully" 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Vendor: Update a trip
exports.updateTrip = async (req, res) => {
    try {
        const vendorId = req.user.id || req.user.userId || req.user.userid;
        const updatedTrip = await tripService.updateTrip(req.params.id, vendorId, req.body);
        if (!updatedTrip) {
            return res.status(404).json({ 
                success: false, 
                message: "Trip not found or not owned by vendor" 
            });
        }
        res.json({ 
            success: true, 
            data: updatedTrip, 
            message: "Trip updated successfully" 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Vendor: Delete a trip
exports.deleteTrip = async (req, res) => {
    try {
        const vendorId = req.user.id || req.user.userId || req.user.userid;
        const result = await tripService.deleteTrip(req.params.id, vendorId);
        if (!result) {
            return res.status(404).json({ 
                success: false, 
                message: "Trip not found or not owned by vendor" 
            });
        }
        res.json({ success: true, message: "Trip deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};