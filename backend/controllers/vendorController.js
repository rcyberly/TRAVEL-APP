const vendorService = require("../services/vendorService");

// ✅ Admin: Create a vendor
async function createVendor(req, res) {
  try {
    const vendor = await vendorService.createVendor(req.body);
    res.status(201).json({ success: true, data: vendor, message: "Vendor created successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Get own profile
async function getVendorById(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const vendor = await vendorService.getVendorById(vendorId);
    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }
    res.json({ success: true, data: vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ Admin: Get all vendors
async function getAllVendors(req, res) {
  try {
    const vendors = await vendorService.getAllVendors();
    res.json({ success: true, data: vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Update own profile
async function updateVendor(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const updatedVendor = await vendorService.updateVendor(vendorId, req.body);
    res.json({ success: true, data: updatedVendor, message: "Vendor updated successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Get trips
async function getVendorTrips(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const trips = await vendorService.getVendorTrips(vendorId);
    res.json({ success: true, data: trips });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Create trip
async function createTrip(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const trip = await vendorService.createTrip(vendorId, req.body);
    res.status(201).json({ success: true, data: trip, message: "Trip created successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Update trip
async function updateTrip(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const trip = await vendorService.updateTrip(vendorId, req.params.tripId, req.body);
    res.json({ success: true, data: trip, message: "Trip updated successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Delete trip
async function deleteTrip(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    await vendorService.deleteTrip(vendorId, req.params.tripId);
    res.json({ success: true, message: "Trip deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// ✅ Vendor: Get bookings
async function getVendorBookings(req, res) {
  try {
    const vendorId = req.user?.id || req.params.id;
    const bookings = await vendorService.getVendorBookings(vendorId);
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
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
