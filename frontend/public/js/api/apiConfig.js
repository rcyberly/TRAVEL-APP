// frontend/public/js/api/apiConfig.js
// Centralized API configuration for all frontend API modules

/**
 * Base URL for backend API calls.
 * - In development: "http://localhost:3000/api"
 * - In production: replace with your deployed backend domain, e.g. "https://yourapp.com/api"
 */
export const BASE_URL = "http://localhost:3000/api";

/**
 * Helper to build full endpoint URLs consistently.
 * @param {string} path - relative path after /api, e.g. "trips/public"
 * @returns {string} full URL string
 */
export function apiEndpoint(path) {
  return `${BASE_URL}/${path}`;
}

/**
 * Default headers for JSON requests.
 * Use this when sending POST/PUT requests with JSON bodies.
 */
export const JSON_HEADERS = {
  "Content-Type": "application/json",
};

/**
 * Helper to attach Authorization header with Bearer token.
 * @param {string} token - JWT token
 * @returns {Object} headers object with Authorization
 */
export function authHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
  };
}
