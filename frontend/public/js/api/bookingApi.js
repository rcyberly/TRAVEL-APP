// frontend/public/js/api/bookingApi.js
// Booking API functions

import { apiEndpoint, JSON_HEADERS, authHeaders } from "./apiConfig.js";

/**
 * Book a trip (customer only)
 * @param {number|string} tripId - Trip ID
 * @param {number} quantity - number of seats
 * @param {string} token - JWT token
 * @returns {Promise<Object>} created booking
 */
export async function bookTrip(tripId, quantity, token) {
  const res = await fetch(apiEndpoint("bookings/book"), {
    method: "POST",
    headers: { ...JSON_HEADERS, ...authHeaders(token) },
    body: JSON.stringify({ tripId, quantity }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to book trip");
  return data;
}

/**
 * Get all bookings for the logged-in customer
 * @param {string} token - JWT token
 * @returns {Promise<Array>} bookings list
 */
export async function getCustomerBookings(token) {
  const res = await fetch(apiEndpoint("customers/bookings"), {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Failed to fetch customer bookings");
  return res.json();
}

/**
 * Get all bookings for the logged-in vendor
 * @param {string} token - JWT token
 * @returns {Promise<Array>} bookings list
 */
export async function getVendorBookings(token) {
  const res = await fetch(apiEndpoint("vendors/bookings"), {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error("Failed to fetch vendor bookings");
  return res.json();
}

/**
 * (Optional) Cancel a booking by ID
 * Not implemented in backend yet — add route if needed
 * @param {string} token - JWT token
 * @param {number|string} bookingId - Booking ID
 * @returns {Promise<Object>} cancel result
 */
export async function cancelBooking(token, bookingId) {
  const res = await fetch(apiEndpoint(`bookings/${bookingId}`), {
    method: "DELETE",
    headers: authHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to cancel booking");
  return data;
}

/**
 * (Optional) Rebook a cancelled booking
 * Not implemented in backend yet — add route if needed
 * @param {string} token - JWT token
 * @param {number|string} bookingId - Booking ID
 * @returns {Promise<Object>} rebook result
 */
export async function rebookBooking(token, bookingId) {
  const res = await fetch(apiEndpoint(`bookings/${bookingId}/rebook`), {
    method: "POST",
    headers: authHeaders(token),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to rebook");
  return data;
}
