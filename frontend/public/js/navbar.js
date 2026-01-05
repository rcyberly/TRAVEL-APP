// frontend/public/js/auth.js

function checkAuth() {
    const token = localStorage.getItem("token");
    if (!token) {
        alert("Session expired. Please login again.");
        window.location.href = "/view/login.html";
    }
}

function getAuthToken() {
    return localStorage.getItem("token");
}

// Check role-based access
function authorize(requiredRole) {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.role !== requiredRole) {
        alert("Unauthorized access.");
        window.location.href = "/";
    }
}

// Automatically check if token exists when this script loads
if (window.location.pathname.includes("dashboard") || window.location.pathname.includes("admin")) {
    checkAuth();
}