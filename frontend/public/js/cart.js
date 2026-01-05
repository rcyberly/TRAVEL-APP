// frontend/public/js/cart.js
import { verifyRole } from "../../API/roleApi.js";

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html"; // ✅ simplified path
}

let cartItems = [];

// Verify role before showing cart
verifyRole(token)
  .then((data) => {
    if (data.role !== "customer") {
      alert("Access denied. Customers only.");
      window.location.href = "login.html";
    } else {
      loadCart();
    }
  })
  .catch((err) => {
    console.error("Role verification failed:", err);
    window.location.href = "login.html";
  });

// -------------------- Load Cart --------------------
async function loadCart() {
  try {
    const res = await fetch("http://localhost:3000/api/cart", {
      headers: { Authorization: `Bearer ${token}` },
    });
    cartItems = await res.json();
    renderCart(cartItems);
  } catch (err) {
    console.error("Error loading cart:", err);
    document.getElementById("cartList").innerHTML =
      "<p class='text-gray-600 text-center'>❌ Failed to load cart.</p>";
  }
}

// -------------------- Render Cart --------------------
function renderCart(items) {
  const list = document.getElementById("cartList");
  const summary = document.getElementById("cartSummary");
  const totalPriceEl = document.getElementById("totalPrice");

  list.innerHTML = "";

  if (!items || items.length === 0) {
    list.innerHTML = "<p class='text-gray-600 text-center'>🛒 Your cart is empty.</p>";
    summary?.classList.add("hidden");
    return;
  }

  let total = 0;

  items.forEach((item) => {
    total += item.price * item.seats;

    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded p-4 flex justify-between items-center";

    card.innerHTML = `
      <div>
        <h3 class="text-lg font-bold">${item.trip_name}</h3>
        <p class="text-gray-600">Destination: ${item.destination}</p>
        <p class="text-gray-600">Price: $${item.price}</p>
        <p class="text-gray-600">Seats: ${item.seats}</p>
      </div>
      <div class="space-x-2">
        <button class="update-btn bg-yellow-500 text-white px-3 py-1 rounded" data-id="${item.id}">
          Update
        </button>
        <button class="remove-btn bg-red-600 text-white px-3 py-1 rounded" data-id="${item.id}">
          Remove
        </button>
      </div>
    `;

    list.appendChild(card);
  });

  if (totalPriceEl) totalPriceEl.textContent = `Total: $${total}`;
  summary?.classList.remove("hidden");

  attachCartHandlers();
}

// -------------------- Attach Handlers --------------------
function attachCartHandlers() {
  // Remove item
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      try {
        const res = await fetch(`http://localhost:3000/api/cart/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          loadCart();
        } else {
          alert("❌ Failed to remove item");
        }
      } catch (err) {
        console.error("Remove error:", err);
      }
    });
  });

  // Update seats
  document.querySelectorAll(".update-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const newSeats = prompt("Enter new number of seats:");
      if (!newSeats || newSeats <= 0) return;

      try {
        const res = await fetch(`http://localhost:3000/api/cart/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ seats: newSeats }),
        });
        if (res.ok) {
          loadCart();
        } else {
          alert("❌ Failed to update item");
        }
      } catch (err) {
        console.error("Update error:", err);
      }
    });
  });

  // Checkout → redirect to payment
  document.getElementById("checkoutBtn")?.addEventListener("click", async () => {
    try {
      const res = await fetch("http://localhost:3000/api/cart/checkout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ Checkout successful!");
        // 👉 Redirect to payment page
        window.location.href = "payment.html";
      } else {
        alert(data.message || "❌ Checkout failed");
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
  });
}


// ✅ Init (optional)
// Since role verification already calls loadCart(), you don’t strictly need this.
// But if you want to ensure the cart loads when the DOM is ready regardless:

async function bookTrips() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const token = localStorage.getItem("token");

  for (const item of cart) {
    await fetch("/api/booking/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ tripId: item.tripId, quantity: 1 }),
    });
  }

  localStorage.removeItem("cart");
  alert("Trips booked successfully!");
}


document.addEventListener("DOMContentLoaded", () => {
  loadCart();
});
