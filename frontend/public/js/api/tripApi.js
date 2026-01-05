// frontend/public/js/api/tripApi.js
// Trip API functions

import { apiEndpoint, JSON_HEADERS, authHeaders } from "./apiConfig.js";

/**
 * Get all public trips (no auth required)
 * @returns {Promise<Object>} { success, trips }
 */
export async function getPublicTrips() {
  const res = await fetch(apiEndpoint("trips/public"));
  if (!res.ok) {
    throw new Error("Failed to fetch public trips");
  }
  return res.json();
}

/**
 * Get all trips (auth required)
 * @param {string} token - JWT token
 * @returns {Promise<Object>} { success, trips }
 */
export async function getTrips(token) {
  const res = await fetch(apiEndpoint("trips"), {
    headers: authHeaders(token),
  });
  if (!res.ok) {
    throw new Error("Failed to fetch trips");
  }
  return res.json();
}

/**
 * Create a new trip (vendor only)
 * @param {string} token - JWT token
 * @param {Object} tripData - { title, destination, description, price, image_url }
 * @returns {Promise<Object>} created trip
 */
export async function createTrip(token, tripData) {
  const res = await fetch(apiEndpoint("trips"), {
    method: "POST",
    headers: { ...JSON_HEADERS, ...authHeaders(token) },
    body: JSON.stringify(tripData),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to create trip");
  }
  return data;
}

/**
 * Get a single trip by ID (public)
 * @param {number} id - Trip ID
 * @returns {Promise<Object>} { success, trip }
 */
export async function getTripById(id) {
  const res = await fetch(apiEndpoint(`trips/${id}`));
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch trip");
  }
  return data;
}

/**
 * Get all trips for a specific vendor (vendor dashboard)
 * @param {string} token - JWT token
 * @param {number} vendorId - Vendor ID
 * @returns {Promise<Object>} { success, trips }
 */
export async function getVendorTrips(token, vendorId) {
  const res = await fetch(apiEndpoint(`trips/vendor/${vendorId}`), {
    headers: authHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch vendor trips");
  }
  return data;
}

/**
 * Update an existing trip (vendor only)
 * @param {string} token - JWT token
 * @param {number} id - Trip ID
 * @param {Object} tripData - fields to update
 * @returns {Promise<Object>} { success, message }
 */
export async function updateTrip(token, id, tripData) {
  const res = await fetch(apiEndpoint(`trips/${id}`), {
    method: "PUT",
    headers: { ...JSON_HEADERS, ...authHeaders(token) },
    body: JSON.stringify(tripData),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to update trip");
  }
  return data;
}

/**
 * Delete a trip (vendor only)
 * @param {string} token - JWT token
 * @param {number} id - Trip ID
 * @returns {Promise<Object>} { success, message }
 */
export async function deleteTrip(token, id) {
  const res = await fetch(apiEndpoint(`trips/${id}`), {
    method: "DELETE",
    headers: authHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to delete trip");
  }
  return data;
}
