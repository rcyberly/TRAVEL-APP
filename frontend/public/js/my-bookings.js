// backend/public/js/my-bookings.js

const token = localStorage.getItem("token");
const bookingsList = document.getElementById("bookingsList");
const statusMessage = document.getElementById("bookingStatus");

// Book a trip (called from trip listing page)
export async function bookTrip(tripId, quantity = 1) {
  try {
    const res = await fetch("/api/booking/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ tripId, quantity }),
    });

    const data = await res.json();
    if (data.success) {
      setStatus("✅ Trip booked successfully!", "text-green-600");
      loadBookings();
    } else {
      setStatus("❌ " + (data.message || "Failed to book trip"), "text-red-600");
    }
  } catch (err) {
    console.error("Booking error:", err);
    setStatus("❌ Error booking trip", "text-red-600");
  }
}

// Load customer bookings
async function loadBookings() {
  try {
    const res = await fetch("/api/booking/my", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    const bookings = data.bookings || [];

    // Clear list
    bookingsList.innerHTML = "";

    if (!bookings.length) {
      bookingsList.innerHTML = `<p class="text-gray-600 text-center">No bookings found.</p>`;
      return;
    }

    // Render each booking
    bookings.forEach((b) => {
      const bookingCard = document.createElement("div");
      bookingCard.className =
        "bg-white shadow-md rounded p-4 mb-4 flex justify-between items-center";

      bookingCard.innerHTML = `
        <div>
          <h3 class="font-bold text-blue-700">Trip #${b.trip_id}</h3>
          <p class="text-sm text-gray-600">Quantity: ${b.quantity}</p>
          <p class="text-sm text-gray-600">Status: <span class="font-semibold">${b.status || "active"}</span></p>
          <p class="text-xs text-gray-500">Booked on: ${new Date(b.booking_date).toLocaleDateString()}</p>
        </div>
        <div>
          ${
            b.status === "active"
              ? `<button class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                   data-id="${b.id}">Cancel</button>`
              : `<span class="text-gray-500 italic">Cancelled</span>`
          }
        </div>
      `;

      bookingsList.appendChild(bookingCard);
    });

    // Attach cancel handlers
    document.querySelectorAll("button[data-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        await cancelBooking(id);
      });
    });
  } catch (err) {
    console.error("Error loading bookings:", err);
    setStatus("❌ Failed to load bookings", "text-red-600");
  }
}

// Cancel booking
async function cancelBooking(id) {
  try {
    const res = await fetch(`/api/booking/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      setStatus("✅ Booking cancelled", "text-green-600");
      loadBookings();
    } else {
      setStatus("❌ " + (data.message || "Failed to cancel booking"), "text-red-600");
    }
  } catch (err) {
    console.error("Cancel error:", err);
    setStatus("❌ Error cancelling booking", "text-red-600");
  }
}

// Utility to show status messages
function setStatus(text, cls) {
  if (statusMessage) {
    statusMessage.textContent = text;
    statusMessage.className = `mt-2 text-sm text-center ${cls}`;
  } else {
    alert(text);
  }
}

// Initial load
loadBookings();
