// frontend/public/js/customer.js
import { getCurrentUser } from "/public/js/api/authApi.js";

let cart = []; // holds trips added by customer

document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/view/login.html";
    return;
  }

  try {
    // ✅ Verify role using /api/me
    const user = await getCurrentUser(token);

    if (user.error || user.role?.toLowerCase() !== "customer") {
      setCartStatus("❌ Access Denied: Customers only", "text-red-600");
      localStorage.clear();
      window.location.href = "/view/login.html";
      return;
    }

    // ✅ Show greeting
    const welcomeEl = document.getElementById("welcomeMessage");
    if (welcomeEl) {
      welcomeEl.textContent = `👋 Welcome back, ${localStorage.getItem("username")} (${user.role})`;
    }

    const userIdEl = document.getElementById("userId");
    if (userIdEl) {
      userIdEl.textContent = `Your User ID: ${user.userid}`;
    }

    // ✅ Load trips and bookings
    await loadTrips(token);
    await loadBookings(token);

    // ✅ Checkout handler
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => checkout(token));
    }
  } catch (err) {
    console.error("Role verification failed:", err);
    localStorage.clear();
    window.location.href = "/view/login.html";
  }
});

// -------------------- Load available trips --------------------
async function loadTrips(token) {
  try {
    const res = await fetch("/api/trips/public");
    const data = await res.json();
    const trips = data.trips || [];

    const container = document.getElementById("availableTrips");
    container.innerHTML = "";

    if (!trips.length) {
      container.innerHTML = "<p class='text-gray-600'>No trips available.</p>";
      return;
    }

    trips.forEach((trip) => {
      const card = document.createElement("div");
      card.className = "bg-white shadow-md rounded p-4";
      card.innerHTML = `
        <h3 class="text-lg font-bold text-blue-700">${trip.title}</h3>
        <p class="text-gray-600">Destination: ${trip.destination}</p>
        <p class="text-gray-600">Price: ₹${trip.price}</p>
        <p class="text-gray-600">${trip.description || ""}</p>
        <button class="add-btn bg-green-600 text-white px-3 py-1 rounded mt-2 hover:bg-green-700"
                data-id="${trip.id}" data-title="${trip.title}" data-price="${trip.price}">
          ➕ Add to Cart
        </button>
      `;
      container.appendChild(card);
    });

    attachAddHandlers();
  } catch (err) {
    console.error("Error loading trips:", err);
    document.getElementById("availableTrips").innerHTML =
      "<p class='text-red-600'>❌ Failed to load trips.</p>";
  }
}

// -------------------- Cart logic --------------------
function attachAddHandlers() {
  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const title = btn.getAttribute("data-title");
      const price = Number(btn.getAttribute("data-price"));

      // ✅ Prevent duplicates
      const existing = cart.find((item) => item.tripId === id);
      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ tripId: id, title, price, quantity: 1 });
      }

      setCartStatus("✅ Trip added to cart!", "text-green-600");
      renderCart();
    });
  });
}

function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  if (!cart.length) {
    container.innerHTML = "<p class='text-gray-600'>No trips added yet.</p>";
    document.getElementById("cartTotal").textContent = "Total: ₹0";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    const card = document.createElement("div");
    card.className = "flex justify-between items-center border p-2 rounded";
    card.innerHTML = `
      <div>
        <h4 class="font-bold">${item.title}</h4>
        <p>₹${item.price} x ${item.quantity}</p>
      </div>
      <div class="space-x-2">
        <button class="inc-btn bg-blue-500 text-white px-2 rounded" data-index="${index}">+</button>
        <button class="dec-btn bg-yellow-500 text-white px-2 rounded" data-index="${index}">-</button>
        <button class="remove-btn bg-red-600 text-white px-2 rounded" data-index="${index}">Remove</button>
      </div>
    `;
    container.appendChild(card);
  });

  document.getElementById("cartTotal").textContent = `Total: ₹${total}`;
  attachCartHandlers();
}

function attachCartHandlers() {
  document.querySelectorAll(".inc-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      cart[index].quantity++;
      renderCart();
    })
  );

  document.querySelectorAll(".dec-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      if (cart[index].quantity > 1) cart[index].quantity--;
      renderCart();
    })
  );

  document.querySelectorAll(".remove-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      cart.splice(index, 1);
      renderCart();
    })
  );
}

// -------------------- Checkout --------------------
async function checkout(token) {
  if (!cart.length) {
    setCartStatus("❌ Cart is empty", "text-red-600");
    return;
  }

  try {
    for (const item of cart) {
      const res = await fetch("/api/bookings/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ tripId: item.tripId, seats: item.quantity })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Booking failed");
      }
    }

    setCartStatus("✅ Booking successful!", "text-green-600");
    cart = [];
    renderCart();
    loadBookings(token);
  } catch (err) {
    console.error("Checkout error:", err);
    setCartStatus("❌ Error during checkout", "text-red-600");
  }
}

function setCartStatus(text, cls) {
  const el = document.getElementById("cartStatus");
  if (el) {
    el.textContent = text;
    el.className = `mt-2 text-sm text-center ${cls}`;
  } else {
    alert(text);
  }
}

// -------------------- Trip Filtering --------------------
document.getElementById("filterForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const destination = document.getElementById("filterDestination").value.trim();
  const maxPrice = document.getElementById("filterPrice").value.trim();
  const vendorId = document.getElementById("filterVendor").value.trim();

  const query = new URLSearchParams();
  if (destination) query.append("destination", destination);
  if (maxPrice) query.append("maxPrice", maxPrice);
  if (vendorId) query.append("vendorId", vendorId);

  try {
    const res = await fetch(`/api/trips/filter?${query.toString()}`);
    const data = await res.json();

    const container = document.getElementById("availableTrips");
    container.innerHTML = "";

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to filter trips");
    }

    if (!data.trips.length) {
      container.innerHTML = "<p class='text-gray-600'>No trips match your filters.</p>";
      return;
    }

    data.trips.forEach((trip) => {
      const card = document.createElement("div");
      card.className = "bg-white shadow-md rounded p-4";
      card.innerHTML = `
        <h3 class="text-lg font-bold text-blue-700">${trip.title}</h3>
        <p class="text-gray-600">Destination: ${trip.destination}</p>
        <p class="text-gray-600">Price: ₹${trip.price}</p>
        <p class="text-gray-600">${trip.description || ""}</p>
        
        <button class="add-btn bg-green-600 text-white px-3 py-1 rounded mt-2 hover:bg-green-700" data-id="${trip.id}" data-title="${trip.title}" data-price="${trip.price}">
          ➕ Add to Cart
        </button>
      `;
      container.appendChild(card);
    });

    attachAddHandlers();
  } catch (err) {
    console.error("Filter error:", err);
    setCartStatus("❌ Failed to apply filters", "text-red-600");
  }
});

// -------------------- Load customer bookings --------------------
async function loadBookings(token) {
  try {
    const res = await fetch("/api/bookings/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    const bookings = data.bookings || [];

    document.getElementById("upcomingBookings").innerHTML = "";
    document.getElementById("tripHistory").innerHTML = "";
    document.getElementById("cancelledBookings").innerHTML = "";

    if (!bookings.length) {
      document.getElementById("upcomingBookings").innerHTML =
        "<p class='empty-message'>No bookings found.</p>";
      return;
    }

    bookings.forEach((b) => {
      const card = document.createElement("div");
      card.className = "booking-card bg-gray-50 p-4 rounded shadow";

      card.innerHTML = `
        <h3 class="text-xl font-bold">${b.title}</h3>
        <p class="text-gray-600">Destination: ${b.destination}</p>
        <p class="text-gray-600">Price: ₹${b.price}</p>
        <p class="text-gray-600">Seats: ${b.seats}</p>
        <p class="text-gray-600">Status: ${b.status}</p>
        <p class="text-gray-600">Date: ${new Date(b.created_at).toLocaleDateString()}</p>
        ${b.status !== "cancelled" ? 
          `<button class="cancel-btn bg-red-600 text-white px-3 py-1 rounded mt-2" data-id="${b.id}">Cancel</button>` : ""}
        ${b.status !== "cancelled" ? 
          `<button class="rebook-btn bg-green-600 text-white px-3 py-1 rounded mt-2" data-id="${b.id}">Rebook</button>` : ""}
      `;

      if (b.status === "pending" || b.status === "confirmed") {
        document.getElementById("upcomingBookings").appendChild(card);
      } else if (b.status === "cancelled") {
        document.getElementById("cancelledBookings").appendChild(card);
      } else {
        document.getElementById("tripHistory").appendChild(card);
      }
    });

    attachBookingHandlers(token);
  } catch (err) {
    console.error("Error loading bookings:", err);
    setCartStatus("❌ Failed to load bookings", "text-red-600");
  }
}

// -------------------- Cancel & Rebook handlers --------------------
function attachBookingHandlers(token) {
  document.querySelectorAll(".cancel-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const bookingId = button.getAttribute("data-id");
      try {
        const res = await fetch(`/api/bookings/${bookingId}/cancel`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setCartStatus("✅ Booking cancelled successfully!", "text-green-600");
          loadBookings(token);
        } else {
          setCartStatus(data.message || "❌ Failed to cancel booking", "text-red-600");
        }
      } catch (err) {
        console.error("Cancel error:", err);
        setCartStatus("❌ Server error while cancelling booking", "text-red-600");
      }
    });
  });

  document.querySelectorAll(".rebook-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const bookingId = button.getAttribute("data-id");
      const seats = prompt("Seats to rebook?", "1");
      try {
        const res = await fetch(`/api/bookings/${bookingId}/rebook`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ seats: Number(seats) > 0 ? Number(seats) : 1 })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setCartStatus("✅ Rebooked successfully!", "text-green-600");
          loadBookings(token);
        } else {
          setCartStatus(data.message || "❌ Failed to rebook", "text-red-600");
        }
      } catch (err) {
        console.error("Rebook error:", err);
        setCartStatus("❌ Server error while rebooking", "text-red-600");
      }
    });
  });
}
