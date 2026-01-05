// frontend/public/js/trips.js

const token = localStorage.getItem("token");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allTrips = [];

// -------------------- Load Trips --------------------
async function loadTrips() {
  try {
    const res = await fetch("http://localhost:3000/api/trips", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    allTrips = data.trips || data; // backend returns { success, trips }
    renderTrips(allTrips);
  } catch (err) {
    console.error("Error loading trips:", err);
    document.getElementById("tripsList").innerHTML =
      "<p class='text-gray-600 text-center'>Failed to load trips.</p>";
  }
}

// -------------------- Render Trips --------------------
// -------------------- Render Trips --------------------
function renderTrips(trips) {
  const list = document.getElementById("tripsList");
  list.innerHTML = "";

  trips.forEach((trip) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded p-4 mb-4";

    card.innerHTML = `
      <img src="${trip.image_url || '/public/images/default.jpg'}" 
           alt="${trip.title}" class="w-32 h-24 object-cover rounded mb-2" />
      <h3 class="text-lg font-bold">${trip.title}</h3>
      <p class="text-gray-600">Destination: ${trip.destination}</p>
      <p class="text-gray-600">Price: ₹${trip.price}</p>
      <button class="add-to-cart bg-blue-600 text-white px-4 py-2 rounded mt-2"
              data-id="${trip.id}" data-price="${trip.price}">
        Add to Cart
      </button>
    `;

    list.appendChild(card);
  });

  // ✅ Attach handlers after rendering
  attachCartHandlers();
}

// -------------------- Cart Handlers --------------------
function attachCartHandlers() {
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tripId = btn.getAttribute("data-id");
      const price = Number(btn.getAttribute("data-price"));

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({ tripId, price });
      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Trip added to cart!");
    });
  });
}

// -------------------- Booking Handlers --------------------
function attachBookingHandlers() {
  document.querySelectorAll(".book-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const tripId = button.getAttribute("data-trip-id");
      const seatInput = document.querySelector(`#qty-${tripId}`);
      const seats = parseInt(seatInput.value);

      if (!seats || seats <= 0) {
        alert("Please enter valid number of seats");
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/api/booking/book", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ tripId, quantity: seats }),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          alert("✅ Booking successful!");

          // Add trip to cart
          const trip = allTrips.find((t) => t.id == tripId);
          if (trip) {
            addToCart({
              title: trip.title,
              destination: trip.destination,
              price: trip.price,
              quantity: seats,
            });
            localStorage.setItem("cart", JSON.stringify(cart));
          }

          // 👉 Redirect to cart page
          window.location.href = "cart.html";
        } else {
          alert("❌ Booking failed: " + data.message);
        }
      } catch (err) {
        console.error("Booking error:", err);
        alert("❌ Something went wrong");
      }
    });
  });
}

// -------------------- Cart Logic --------------------
function addToCart(item) {
  const existing = cart.find((i) => i.title === item.title);
  if (existing) {
    existing.quantity = parseInt(existing.quantity) + parseInt(item.quantity);
  } else {
    cart.push(item);
  }
  renderCart();
}

function updateQuantity(title, change) {
  const item = cart.find((i) => i.title === title);
  if (item) {
    item.quantity = parseInt(item.quantity) + change;
    if (item.quantity <= 0) {
      cart = cart.filter((i) => i.title !== title);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

function removeItem(title) {
  cart = cart.filter((i) => i.title !== title);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems || !cartTotal) return; // avoid errors if not on cart page

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.className = "flex justify-between items-center border-b pb-2";
    div.innerHTML = `
      <div>
        <h3 class="font-bold">${item.title}</h3>
        <p class="text-gray-600">${item.destination}</p>
        <p class="text-gray-600">₹${item.price} x ${item.quantity}</p>
      </div>
      <div class="space-x-2">
        <button class="bg-blue-500 text-white px-2 py-1 rounded inc-btn" data-title="${item.title}">➕</button>
        <button class="bg-yellow-500 text-white px-2 py-1 rounded dec-btn" data-title="${item.title}">➖</button>
        <button class="bg-red-600 text-white px-2 py-1 rounded del-btn" data-title="${item.title}">🗑️</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total.toFixed(2);

  // Bind buttons
  document.querySelectorAll(".inc-btn").forEach(btn => {
    btn.addEventListener("click", () => updateQuantity(btn.dataset.title, 1));
  });
  document.querySelectorAll(".dec-btn").forEach(btn => {
    btn.addEventListener("click", () => updateQuantity(btn.dataset.title, -1));
  });
  document.querySelectorAll(".del-btn").forEach(btn => {
    btn.addEventListener("click", () => removeItem(btn.dataset.title));
  });
}

// -------------------- Checkout Handler --------------------
document.getElementById("checkoutBtn")?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("❌ Your cart is empty. Please add a trip before proceeding.");
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "payment.html";
});

// -------------------- Search Bar --------------------
document.getElementById("searchBar")?.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  let filtered = allTrips;

  if (value === "low") {
    filtered = allTrips.filter((t) => t.price < 100);
  } else if (value === "mid") {
    filtered = allTrips.filter((t) => t.price >= 100 && t.price <= 500);
  } else if (value === "high") {
    filtered = allTrips.filter((t) => t.price > 500);
  }

  renderTrips(filtered);
});

// -------------------- Init --------------------
document.addEventListener("DOMContentLoaded", loadTrips);
