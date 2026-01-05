// frontend/public/js/api/roleApi.js
// Role and identity API functions

import { apiEndpoint, authHeaders } from "./apiConfig.js";

/**
 * Get current user details
 * @param {string} token - JWT token
 * @returns {Promise<Object>} { userid, role, username }
 */
export async function getMe(token) {
  const res = await fetch(apiEndpoint("me"), {
    headers: authHeaders(token),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch current user: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Verify token and role
 * @param {string} token - JWT token
 * @returns {Promise<Object>} { success, role, userid, username }
 */
export async function verifyRole(token) {
  const res = await fetch(apiEndpoint("verify"), {
    headers: authHeaders(token),
  });
  if (!res.ok) {
    throw new Error(`Failed to verify role: ${res.statusText}`);
  }
  return res.json();
}
