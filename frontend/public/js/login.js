// // frontend/public/js/login.js

// document.getElementById("loginForm").addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value.trim();
//   const statusEl = document.getElementById("loginStatus");

//   statusEl.textContent = "";
//   statusEl.className = "";

//   if (!email || !password) {
//     statusEl.textContent = "⚠️ Please enter both email and password.";
//     statusEl.className = "text-red-600 text-sm mt-2 text-center";
//     return;
//   }

//   try {
//     // ✅ Always call backend with full URL
//     const res = await fetch("http://localhost:3000/api/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await res.json();

//     if (res.ok && data.success && data.token && data.user?.role) {
//       // ✅ Save token and user info
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("username", data.user.username);
//       localStorage.setItem("userId", data.user.id);
//       localStorage.setItem("role", data.user.role.toLowerCase());

//       // ✅ Redirect based on role
//       const role = data.user.role.toLowerCase();
//       if (role === "vendor") {
//         window.location.href = "/views/vendor-dashboard.html";
//       } else if (role === "customer") {
//         window.location.href = "/views/customer-dashboard.html";
//       } else if (role === "admin") {
//         window.location.href = "/views/admin-dashboard.html";
//       } else {
//         statusEl.textContent = "❌ Unknown role. Cannot redirect.";
//         statusEl.className = "text-red-600 text-sm mt-2 text-center";
//       }
//     } else {
//       statusEl.textContent = data.message || "❌ Invalid credentials";
//       statusEl.className = "text-red-600 text-sm mt-2 text-center";
//     }
//   } catch (err) {
//     console.error("login error:", err);
//     statusEl.textContent = "❌ Server error during login";
//     statusEl.className = "text-red-600 text-sm mt-2 text-center";
//   }
// });


// frontend/public/js/login.js

// Attach submit handler to login form
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const statusEl = document.getElementById("loginStatus");

  // Reset status message
  statusEl.textContent = "";
  statusEl.className = "";

  // ✅ Basic validation
  if (!email || !password) {
    statusEl.textContent = "⚠️ Please enter both email and password.";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
    return;
  }

  try {
    // ✅ Call backend directly (no wrapper needed unless you prefer one)
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    // ✅ Handle success
    if (res.ok && data.success && data.token && data.data?.role) {
      // Save token and user info
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.data.email);
      localStorage.setItem("userId", data.data.id);
      localStorage.setItem("role", data.data.role.toLowerCase());

      const role = data.data.role.toLowerCase();

      // ✅ Redirect based on role
      if (role === "vendor") {
        window.location.href = "/view/vendor-dashboard.html";
      } else if (role === "customer") {
        window.location.href = "/view/customer-dashboard.html";
      } else if (role === "admin") {
        window.location.href = "/view/admin-dashboard.html";
      } else {
        statusEl.textContent = "❌ Unknown role. Cannot redirect.";
        statusEl.className = "text-red-600 text-sm mt-2 text-center";
      }
    } else {
      // Handle invalid credentials
      statusEl.textContent = data.message || "❌ Invalid credentials";
      statusEl.className = "text-red-600 text-sm mt-2 text-center";
    }
  } catch (err) {
    console.error("Login error:", err);
    statusEl.textContent = "❌ Server error during login";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
  }
});

