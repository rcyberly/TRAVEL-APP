// app.post("/api/register", async (req, res) => {
//   const { email, password, role } = req.body;

//   // ✅ Validate required fields
//   if (!validate({ email, password, role }, res)) return;

//   // ✅ Validate role
//   const allowedRoles = ["vendor", "customer", "admin"];
//   if (!allowedRoles.includes(role.toLowerCase())) {
//     return res.status(400).json({ error: true, message: "Invalid role selected" });
//   }

//   try {
//     const hashPassword = await bcrypt.hash(password, 10);
//     const dbQuery = `
//       INSERT INTO users(username, password, role, is_active, created_date)
//       VALUES (?, ?, ?, ?, NOW())
//     `;
//     const dbValues = [email, hashPassword, role.toLowerCase(), 1];

//     connection.query(dbQuery, dbValues, (err) => {
//       if (err) {
//         if (err.code === "ER_DUP_ENTRY") {
//           return res.status(409).json({ error: true, message: "Email already exists" });
//         }
//         console.error("❌ Signup DB Error:", err);
//         return res.status(500).json({ error: true, message: "Something went wrong" });
//       }
//       res.status(201).json({ success: true, message: "User registered successfully" });
//     });
//   } catch (err) {
//     console.error("❌ Hashing Error:", err);
//     res.status(500).json({ error: true, message: "Error hashing password" });
//   }
// });

// frontend/public/js/register.js

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const role = document.getElementById("role").value.trim().toLowerCase();
  const statusEl = document.getElementById("registerStatus");

  // Reset status
  statusEl.textContent = "";
  statusEl.className = "";

  // ✅ Basic validation
  if (!email || !password || !confirmPassword || !role) {
    statusEl.textContent = "⚠️ Please fill out all fields.";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
    return;
  }

  if (password !== confirmPassword) {
    statusEl.textContent = "❌ Passwords do not match.";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
    return;
  }

  const allowedRoles = ["vendor", "customer", "admin"];
  if (!allowedRoles.includes(role)) {
    statusEl.textContent = "❌ Invalid role selected.";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
    return;
  }

  try {
    // ✅ Call backend (correct endpoint)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      // ✅ Save token and user info
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.data.email);
      localStorage.setItem("userId", data.data.id);
      localStorage.setItem("role", data.data.role);

      statusEl.textContent = "✅ Registration successful! Redirecting…";
      statusEl.className = "text-green-600 text-sm mt-2 text-center";

      // ✅ Redirect immediately based on role
      setTimeout(() => {
        if (data.data.role === "vendor") {
          window.location.href = "/view/vendor-dashboard.html";
        } else if (data.data.role === "customer") {
          window.location.href = "/view/customer-dashboard.html";
        } else if (data.data.role === "admin") {
          window.location.href = "/view/admin-dashboard.html";
        } else {
          window.location.href = "/view/login.html";
        }
      }, 1000);
    } else {
      statusEl.textContent = data.message || "❌ Registration failed.";
      statusEl.className = "text-red-600 text-sm mt-2 text-center";
    }
  } catch (err) {
    console.error("Register error:", err);
    statusEl.textContent = "❌ Server error during registration";
    statusEl.className = "text-red-600 text-sm mt-2 text-center";
  }
});

