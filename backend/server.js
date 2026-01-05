// const path = require("path");
// const express = require("express");
// const mysql = require("mysql2/promise");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;
// const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
// const adminRoutes = require("./routes/admin");
// const authRoutes = require("./routes/auth"); 
// // const customerRoutes = require("./routes/customerRoutes");


// const authRoutes = require("./routes/authRoutes"); 
// const adminRoutes = require("./routes/adminRoutes"); 
// const customerRoutes = require("./routes/customerRoutes"); 
// const vendorRoutes = require("./routes/vendorRoutes"); 
// const tripRoutes = require("./routes/tripRoutes"); 
// const bookingRoutes = require("./routes/bookingRoutes");

// app.use("/api/admin", adminRoutes);
// app.use("/api/customer", customerRoutes);
// app.use("/api", authRoutes);
// app.use(bodyParser.json());
// // ✅ Routes 
// app.use("/api/auth", authRoutes); 
// app.use("/api/admin", adminRoutes); 
// app.use("/api/customer", customerRoutes); 
// app.use("/api/vendor", vendorRoutes); 
// app.use("/api/trips", tripRoutes); 
// app.use("/api/bookings", bookingRoutes);


// app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use("/uploads", express.static("uploads"));
// app.use("/public", express.static(path.join(__dirname, "../frontend/public"))); // ✅ static assets


// const pool = mysql.createPool({
//   host: process.env.DB_HOST || "localhost",
//   user: process.env.DB_USER || "root",
//   password: process.env.DB_PASSWORD || "",
//   database: process.env.DB_NAME || "acme_oct25",
//   port: Number(process.env.DB_PORT) || 3306,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });

// (async () => {
//   try {
//     const conn = await pool.getConnection();
//     await conn.query("SELECT 1");
//     conn.release();
//     console.log("✅ Database pool ready");
//   } catch (err) {
//     console.error("❌ DB pool init failed:", err.message);
//   }
// })();

// const secretKey = process.env.JWT_SECRET || "defaultSecretKey";

// function validate(dataObj, res) {
//   const missing = Object.keys(dataObj).filter((k) => !dataObj[k]);
//   if (missing.length) {
//     res.status(400).json({ error: true, message: `Missing required fields: ${missing.join(", ")}` });
//     return false;
//   }
//   return true;
// }

// function authGuard(req, res, next) {
//   const token = req.headers.authorization;
//   if (!token || !token.startsWith("Bearer ")) {
//     return res.status(403).json({ error: true, message: "Token not found or malformed" });
//   }
//   jwt.verify(token.split(" ")[1], secretKey, (err, payload) => {
//     if (err) return res.status(403).json({ error: true, message: "Invalid token" });
//     req.user = payload;
//     next();
//   });
// }

// function roleGuard(roles) {
//   return (req, res, next) => {
//     if (req.user && roles.includes(String(req.user.role).toLowerCase())) return next();
//     return res.status(403).json({ error: true, message: "Access denied" });
//   };
// }


// // ✅ Serve frontend pages from /views (not /view)
// const frontendViews = path.join(__dirname, "..", "frontend", "view"); // ✅ folder is named "view"
// app.use("/view", express.static(frontendViews)); // ✅ enables /views/index.html

// // ✅ Optional: redirect root to homepage
// app.get("/", (req, res) =>
//   res.sendFile(path.join(frontendViews, "index.html"))
// );


// const pages = [
//   "index",
//   "aboutus",
//   "contactus",
//   "login",
//   "register",
//   "trips",
//   "places",
//   "customer-dashboard",
//   "admin-dashboard",
//   "vendor-dashboard",
//   "cart",
//   "payment",
//   "my-bookings",
//   "thankyou",
//   "create-trip",
//   "trips-management",
// ];

// pages.forEach((page) => {
//   app.get(`/${page}`, (req, res) =>
//     res.sendFile(path.join(frontendViews, `${page}.html`))
//   );
// });


// app.all(/^\/api\/.*/, (req, res) => {
//   res.status(404).json({ error: true, message: "Route not found" });
// });

// app.use((req, res) => {
//   res.status(404).sendFile(path.join(frontendViews, "404.html")); // ✅ optional custom 404 page
// });

// app.use((err, req, res, next) => {
//   console.error("Unhandled Error:", err);
// res.status(500).json({ error: true, message: "Internal Server Error" });
// });

// app.listen(PORT, () => {
// console.log(`🚀 Backend + Frontend server running at http://localhost:${PORT}`);
// });


const path = require("path");
const fs = require("fs");
const express = require("express");
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
// Setting to 3000 to match your previous successful screenshots
const PORT = process.env.PORT || 3000;

// 1. BASIC MIDDLEWARE
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. DATABASE POOL 
// Moved up so it can be exported/used by routes if needed
const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "acme_oct25",
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// 3. STATIC ASSETS (CSS, JS, Images)
// This maps the 'public' folder to the root path
const publicPath = path.join(__dirname, "..", "frontend", "public");
app.use(express.static(publicPath)); 
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 4. MOUNT API ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/trips", require("./routes/tripRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/vendor", require("./routes/vendorRoutes"));
app.use("/api/customer", require("./routes/customerRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// 5. SERVE HTML PAGES
// Using 'view' (singular) as per your directory structure
const frontendViews = path.join(__dirname, "..", "frontend", "view");

// Allows access to other pages via /view/filename.html
app.use("/view", express.static(frontendViews));

// Root route - Homepage
app.get("/", (req, res) => {
    const indexPath = path.join(frontendViews, "index.html");
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        console.error("Critical Error: index.html not found at", indexPath);
        res.status(500).json({ success: false, message: "Frontend files missing" });
    }
});

// 6. ERROR HANDLING AND 404 FALLBACK
// Specific handler for missing API routes to prevent regex crashes
app.use("/api", (req, res) => {
    res.status(404).json({ success: false, message: "API endpoint not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Server Error:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
});

// Final catch-all for frontend 404
app.use((req, res) => {
    const frontend404 = path.join(frontendViews, "404.html");
    if (fs.existsSync(frontend404)) {
        res.status(404).sendFile(frontend404);
    } else {
        res.status(404).send("404 - Page Not Found");
    }
});

// 7. START SERVER
app.listen(PORT, async () => {
    try {
        const conn = await pool.getConnection();
        await conn.query("SELECT 1");
        conn.release();
        console.log("Database Connected Successfully");
        console.log(`Server running at http://localhost:${PORT}`);
    } catch (err) {
        console.error("DB connection error:", err.message);
    }
});

module.exports = { app, pool };




