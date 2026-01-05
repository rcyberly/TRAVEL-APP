// frontend/public/js/create-trip.js

import { verifyRole } from "../../API/roleApi.js";

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html"; // must be logged in
}

const form = document.getElementById("tripForm");
const message = document.getElementById("tripMessage");

// -------------------- Role Check --------------------
// Version 1: Allow ANY logged-in user
verifyRole(token)
  .then((data) => {
    // 👉 If you want admin-only restriction, replace with:
    // if (data.role !== "admin") { alert("Access denied."); window.location.href = "trips.html"; }
    console.log("Role verified:", data.role);
  })
  .catch((err) => {
    console.error("Role verification failed:", err);
    window.location.href = "login.html";
  });

// -------------------- Trip Creation --------------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const tripData = {
    name: document.getElementById("name").value.trim(),
    destination: document.getElementById("destination").value.trim(),
    price: parseFloat(document.getElementById("price").value),
    seats: parseInt(document.getElementById("seats").value),
  };

  try {
    const res = await fetch("http://localhost:3000/api/trips", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(tripData),
    });

    const data = await res.json();
    if (res.ok) {
      message.textContent = "✅ Trip created successfully!";
      message.className = "text-green-600 text-center font-semibold";
      form.reset();
    } else {
      message.textContent = "❌ Failed to create trip: " + data.message;
      message.className = "text-red-600 text-center font-semibold";
    }
  } catch (err) {
    console.error("Error creating trip:", err);
    message.textContent = "❌ Something went wrong.";
    message.className = "text-red-600 text-center font-semibold";
  }
});
