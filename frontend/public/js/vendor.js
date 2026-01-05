// frontend/public/js/vendor.js

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

// ✅ Redirect to login if no token
if (!token) {
  window.location.href = "/view/login.html";
}

// ✅ Verify role before showing vendor dashboard
if (role !== "vendor") {
  setStatus("Access denied. Vendors only.", "text-red-600");
  window.location.href = "/view/login.html";
} else {
  loadTrips();
}

let trips = [];

// -------------------- Load vendor trips --------------------
async function loadTrips() {
  try {
    const vendorId = localStorage.getItem("userId");
    const res = await fetch(`/api/trips/vendor/${vendorId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    if (res.ok && data.success) {
      trips = data.data || [];
      renderTrips(trips);
    } else {
      setStatus(data.message || "Failed to load trips.", "text-red-600");
      document.getElementById("vendorTripsBody").innerHTML =
        "<tr><td colspan='6' class='text-center text-gray-600'>Failed to load trips.</td></tr>";
    }
  } catch (err) {
    console.error("Error loading trips:", err);
    document.getElementById("vendorTripsBody").innerHTML =
      "<tr><td colspan='6' class='text-center text-gray-600'>Server error while loading trips.</td></tr>";
  }
}

// -------------------- Render trips --------------------
function renderTrips(items) {
  const tbody = document.getElementById("vendorTripsBody");
  tbody.innerHTML = "";

  if (!items || items.length === 0) {
    tbody.innerHTML =
      "<tr><td colspan='6' class='text-center text-gray-600'>No trips added yet.</td></tr>";
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="border px-4 py-2">${item.title}</td>
      <td class="border px-4 py-2">${item.destination || "-"}</td>
      <td class="border px-4 py-2">${item.description || "-"}</td>
      <td class="border px-4 py-2">₹${item.price}</td>
      <td class="border px-4 py-2">
        ${item.image_url ? `<img src="${item.image_url}" class="w-24 h-16 object-cover rounded"/>` : "-"}
      </td>
      <td class="border px-4 py-2 space-x-2">
        <button class="edit-btn bg-yellow-500 text-white px-3 py-1 rounded" data-id="${item.id}">Edit</button>
        <button class="delete-btn bg-red-600 text-white px-3 py-1 rounded" data-id="${item.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  attachTripHandlers();
}

// -------------------- Attach edit/delete handlers --------------------
function attachTripHandlers() {
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      try {
        const res = await fetch(`/api/trips/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus("Trip deleted successfully!", "text-green-600");
          loadTrips();
        } else {
          setStatus(data.message || "Failed to delete trip", "text-red-600");
        }
      } catch (err) {
        console.error("Delete error:", err);
        setStatus("Server error while deleting trip.", "text-red-600");
      }
    });
  });

  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const newPrice = prompt("Enter new price:");
      if (!newPrice || newPrice <= 0) return;

      try {
        const res = await fetch(`/api/trips/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ price: newPrice })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus("Trip updated successfully!", "text-green-600");
          loadTrips();
        } else {
          setStatus(data.message || "Failed to update trip", "text-red-600");
        }
      } catch (err) {
        console.error("Update error:", err);
        setStatus("Server error while updating trip.", "text-red-600");
      }
    });
  });
}

// -------------------- Add new trip (with file upload) --------------------
document.getElementById("addTripForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;

  const formData = new FormData();
  formData.append("title", form.tripTitle.value.trim());
  formData.append("destination", form.tripDestination.value.trim());
  formData.append("description", form.tripDescription.value.trim());
  formData.append("price", Number(form.tripPrice.value));
  if (form.tripImage.files[0]) {
    formData.append("image", form.tripImage.files[0]); // file upload
  }

  try {
    const res = await fetch("/api/trips/create", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setStatus("Trip added successfully!", "text-green-600");
      form.reset();
      loadTrips();
    } else {
      setStatus(data.message || "Failed to add trip", "text-red-600");
    }
  } catch (err) {
    console.error("Add trip error:", err);
    setStatus("Server error while adding trip.", "text-red-600");
  }
});

// -------------------- Utility to show status messages --------------------
function setStatus(text, cls) {
  const el = document.getElementById("messageBox");
  if (el) {
    el.textContent = text;
    el.className = `mt-2 text-sm text-center ${cls}`;
  } else {
    alert(text);
  }
}
