import { verifyRole } from "./api/roleApi.js";

const token = localStorage.getItem("token");

// 1. Security Gate: Verify Token and Admin Role
if (!token) {
    window.location.href = "/view/login.html";
} else {
    verifyRole(token)
        .then((data) => {
            // Ensure role comparison is robust
            if (!data.role || String(data.role).toLowerCase() !== "admin") {
                alert("Access Denied: Admins only");
                window.location.href = "/view/login.html";
            } else {
                initAdmin();
            }
        })
        .catch((err) => {
            console.error("Role verification failed:", err);
            window.location.href = "/view/login.html";
        });
}

// 2. Initialize Dashboard
function initAdmin() {
    // Initial data load
    refreshAllData();
    
    // Wire up refresh buttons
    document.getElementById("refreshUsers")?.addEventListener("click", loadUsers);
    document.getElementById("refreshTours")?.addEventListener("click", loadTours);
    document.getElementById("refreshBookings")?.addEventListener("click", loadBookings);
    
    // Wire up search functionality
    document.getElementById("userSearch")?.addEventListener("input", filterUsers);

    // Wire up Logout functionality
    document.getElementById("logoutBtn")?.addEventListener("click", handleLogout);
}

/* -------------------- Helper Functions -------------------- */

// Combined refresh to update counts and lists
async function refreshAllData() {
    loadDashboardSnapshot();
    loadUsers();
    loadTours();
    loadBookings();
}

async function handleLogout() {
    if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        window.location.href = "/view/login.html";
    }
}

async function fetchWithAuth(url, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
    const res = await fetch(url, { ...options, headers });
    
    // Auto-logout if token is expired or invalid
    if (res.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/view/login.html";
        return;
    }
    
    return res.json();
}

function showSpinner(containerId, message = "Loading...") {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `<p class="text-center p-4 text-gray-500 italic">⏳ ${message}</p>`;
    }
}

/* -------------------- Dashboard Snapshot -------------------- */
async function loadDashboardSnapshot() {
    try {
        const data = await fetchWithAuth("/api/admin/snapshot");
        if (data && data.success) {
            if (document.getElementById("tripCount")) 
                document.getElementById("tripCount").textContent = data.trips;
            if (document.getElementById("bookingCount")) 
                document.getElementById("bookingCount").textContent = data.bookings;
        }
    } catch (err) {
        console.error("Snapshot Load Error:", err);
    }
}

/* -------------------- User Management -------------------- */
async function loadUsers() {
    showSpinner("userList", "Fetching users...");
    try {
        const data = await fetchWithAuth("/api/admin/users");
        const list = document.getElementById("userList");
        if (!list) return;
        list.innerHTML = "";

        if (data && data.length > 0) {
            data.forEach(user => {
                const item = document.createElement("div");
                item.className = "border-b py-3 flex justify-between items-center bg-gray-50 p-3 rounded-xl mb-2 shadow-sm";
                item.innerHTML = `
                    <div>
                        <p class="font-bold text-gray-800">${user.username || user.email}</p>
                        <p class="text-xs font-bold text-purple-600 uppercase">${user.role}</p>
                    </div>
                    <button onclick="deleteUser(${user.userid || user.id})" class="text-red-500 hover:text-red-700 text-sm font-bold transition">Delete</button>
                `;
                list.appendChild(item);
            });
        } else {
            list.innerHTML = "<p class='text-gray-500 text-center py-4'>No users found.</p>";
        }
    } catch (err) {
        console.error("User Load Error:", err);
    }
}

window.deleteUser = async (userId) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
        const data = await fetchWithAuth(`/api/admin/users/${userId}`, { method: "DELETE" });
        if (data.success) {
            alert("User deleted!");
            loadUsers();
            loadDashboardSnapshot(); // Update counts
        }
    } catch (err) {
        alert("Error deleting user.");
    }
};

/* -------------------- Tour Management -------------------- */
async function loadTours() {
    showSpinner("adminTours", "Fetching tours...");
    try {
        const data = await fetchWithAuth("/api/trips"); 
        const container = document.getElementById("adminTours");
        if (!container) return;
        container.innerHTML = "";

        if (data && data.length > 0) {
            data.forEach(tour => {
                const card = document.createElement("div");
                card.className = "border border-gray-100 rounded-xl p-4 shadow-sm flex justify-between items-center bg-white mb-2 hover:shadow-md transition";
                card.innerHTML = `
                    <div>
                        <h3 class="font-bold text-purple-700">${tour.title}</h3>
                        <p class="text-sm text-gray-600">${tour.destination} — <span class="font-bold text-gray-800">INR ${tour.price}</span></p>
                    </div>
                    <button onclick="deleteTour(${tour.id})" class="text-red-400 hover:text-red-600 transition text-lg">🗑️</button>
                `;
                container.appendChild(card);
            });
        } else {
            container.innerHTML = "<p class='text-gray-500 text-center py-4'>No active tours.</p>";
        }
    } catch (err) {
        console.error("Tour Load Error:", err);
    }
}

window.deleteTour = async (id) => {
    if (!confirm("Delete this trip?")) return;
    const data = await fetchWithAuth(`/api/trips/${id}`, { method: "DELETE" });
    if (data.success) {
        loadTours();
        loadDashboardSnapshot();
    }
};

/* -------------------- Booking Management -------------------- */
async function loadBookings() {
    showSpinner("bookingList", "Fetching bookings...");
    try {
        const data = await fetchWithAuth("/api/admin/bookings");
        const list = document.getElementById("bookingList");
        if (!list) return;
        list.innerHTML = "";

        if (data && data.length > 0) {
            data.forEach(b => {
                const card = document.createElement("div");
                // Dynamic border color based on status
                const borderColor = b.status === 'confirmed' ? 'border-green-500' : (b.status === 'cancelled' ? 'border-red-500' : 'border-yellow-500');
                
                card.className = `p-4 border rounded-xl bg-white shadow-sm mb-3 border-l-4 ${borderColor}`;
                card.innerHTML = `
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="font-bold text-gray-800">Booking #${b.id}</p>
                            <p class="text-xs text-gray-500 italic">User: ${b.email || 'ID ' + b.customer_id}</p>
                            <p class="text-sm mt-1 font-semibold capitalize">Status: ${b.status}</p>
                        </div>
                        <select onchange="updateBookingStatus(${b.id}, this.value)" class="text-xs border border-gray-200 p-2 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-500 outline-none">
                            <option value="pending" ${b.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="cancelled" ${b.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                `;
                list.appendChild(card);
            });
        } else {
            list.innerHTML = "<p class='text-gray-500 text-center py-4'>No bookings found.</p>";
        }
    } catch (err) {
        console.error("Booking Load Error:", err);
    }
}

window.updateBookingStatus = async (id, status) => {
    await fetchWithAuth(`/api/admin/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
    });
    loadBookings();
    loadDashboardSnapshot();
};

function filterUsers() {
    const q = document.getElementById("userSearch").value.toLowerCase();
    const items = document.querySelectorAll("#userList > div");
    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(q) ? "flex" : "none";
    });
}