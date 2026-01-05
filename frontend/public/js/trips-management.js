// frontend/public/js/trips-management.js

import { verifyRole } from "../../API/roleApi.js";

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
}

// -------------------- Role Check --------------------
// Allow ANY logged-in user by default
verifyRole(token)
  .then((data) => {
    // 👉 To restrict to admin-only, uncomment:
    // if (data.role !== "admin") {
    //   alert("Access denied. Only admins can manage trips.");
    //   window.location.href = "trips.html";
    // }
    loadTrips();
  })
  .catch((err) => {
    console.error("Role verification failed:", err);
    window.location.href = "login.html";
  });

// -------------------- Load Trips --------------------
async function loadTrips() {
  try {
    const res = await fetch("http://localhost:3000/api/trips", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const trips = await res.json();
    renderTrips(trips);
  } catch (err) {
    console.error("Error loading trips:", err);
    document.getElementById("tripsList").innerHTML =
      "<p class='text-gray-600 text-center'>Failed to load trips.</p>";
  }
}

// -------------------- Render Trips --------------------
function renderTrips(trips) {
  const list = document.getElementById("tripsList");
  list.innerHTML = "";

  if (!trips || trips.length === 0) {
    list.innerHTML = "<p class='text-gray-600 text-center'>No trips available.</p>";
    return;
  }

  trips.forEach((trip) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded p-4 flex justify-between items-center";

    card.innerHTML = `
      <div>
        <h3 class="text-lg font-bold">${trip.name}</h3>
        <p class="text-gray-600">Destination: ${trip.destination}</p>
        <p class="text-gray-600">Price: $${trip.price}</p>
        <p class="text-gray-600">Seats: ${trip.seats}</p>
      </div>
      <div class="space-x-2">
        <button class="edit-btn bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                data-trip='${JSON.stringify(trip)}'>
          Edit
        </button>
        <button class="delete-btn bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                data-id="${trip.id}">
          Delete
        </button>
      </div>
    `;

    list.appendChild(card);
  });

  attachEditHandlers();
  attachDeleteHandlers();
}

// -------------------- Save Trip (Create/Update) --------------------
const form = document.getElementById("tripForm");
const message = document.getElementById("tripMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const tripId = document.getElementById("tripId").value;
  const tripData = {
    name: document.getElementById("name").value.trim(),
    destination: document.getElementById("destination").value.trim(),
    price: parseFloat(document.getElementById("price").value),
    seats: parseInt(document.getElementById("seats").value),
  };

  try {
    const url = tripId
      ? `http://localhost:3000/api/trips/${tripId}`
      : "http://localhost:3000/api/trips";
    const method = tripId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(tripData),
    });

    const data = await res.json();
    if (res.ok) {
      message.textContent = tripId
        ? "✅ Trip updated successfully!"
        : "✅ Trip created successfully!";
      message.className = "text-green-600 text-center font-semibold";
      form.reset();
      document.getElementById("tripId").value = "";
      loadTrips();
    } else {
      message.textContent = "❌ Failed: " + data.message;
      message.className = "text-red-600 text-center font-semibold";
    }
  } catch (err) {
    console.error("Error saving trip:", err);
    message.textContent = "❌ Something went wrong.";
    message.className = "text-red-600 text-center font-semibold";
  }
});

// -------------------- Edit Trip --------------------
function attachEditHandlers() {
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const trip = JSON.parse(btn.getAttribute("data-trip"));
      document.getElementById("tripId").value = trip.id;
      document.getElementById("name").value = trip.name;
      document.getElementById("destination").value = trip.destination;
      document.getElementById("price").value = trip.price;
      document.getElementById("seats").value = trip.seats;
      message.textContent = "✏️ Editing trip...";
      message.className = "text-blue-600 text-center font-semibold";
    });
  });
}

// -------------------- Delete Trip --------------------
function attachDeleteHandlers() {
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      if (!confirm("Are you sure you want to delete this trip?")) return;

      try {
        const res = await fetch(`http://localhost:3000/api/trips/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          alert("✅ Trip deleted successfully.");
          loadTrips();
        } else {
          alert("❌ Failed to delete trip.");
        }
      } catch (err) {
        console.error("Delete error:", err);
        alert("❌ Something went wrong.");
      }
    });
  });
}
