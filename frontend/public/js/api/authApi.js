// frontend/public/js/api/authApi.js
// Authentication API functions

import { apiEndpoint, JSON_HEADERS, authHeaders } from "./apiConfig.js";

/**
 * Register a new user
 * @param {string} email - user email
 * @param {string} password - user password
 * @param {string} role - user role (vendor, customer, admin)
 * @returns {Promise<Object>} response JSON
 */
export async function registerUser(email, password, role) {
  const res = await fetch(apiEndpoint("register"), {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password, role }),
  });
  if (!res.ok) {
    throw new Error(`Register failed: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Login user
 * @param {string} email - user email
 * @param {string} password - user password
 * @returns {Promise<Object>} response JSON with token
 */
export async function loginUser(email, password) {
  const res = await fetch(apiEndpoint("login"), {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error(`Login failed: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Get current user details
 * @param {string} token - JWT token
 * @returns {Promise<Object>} { userid, role, username }
 */
export async function getCurrentUser(token) {
  const res = await fetch(apiEndpoint("me"), {
    headers: authHeaders(token),
  });
  if (!res.ok) {
    throw new Error(`Fetching current user failed: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Verify token and role
 * @param {string} token - JWT token
 * @returns {Promise<Object>} { success, role, userid, username }
 */
export async function verifyToken(token) {
  const res = await fetch(apiEndpoint("verify"), {
    headers: authHeaders(token),
  });
  if (!res.ok) {
    throw new Error(`Token verification failed: ${res.statusText}`);
  }
  return res.json();
}
