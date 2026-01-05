This is my project structure : 
TRAVEL-APP is route directory 

travelproject/
│
├── 📂 backend/
│   ├── 📂 config/
│   │   └── db.js                  # Database connection (MySQL)
│   │
│   ├── 📂 controllers/
│   │   ├── authController.js      # Login/Register, JWT
│   │   ├── tripController.js      # Trip CRUD
│   │   ├── bookingController.js   # Booking CRUD
│   │   ├── vendorController.js    # Vendor management (add trips, manage listings)
│   │   ├── customerController.js  # Customer management (bookings, profile)
│   │   └── userController.js      # Admin/User management (CRUD users, assign roles)
│   │
│   ├── 📂 models/
│   │   ├── User.js                # Includes role field
│   │   ├── Role.js                # Role definitions
│   │   ├── Vendor.js              # Vendor schema (business info, trips)
│   │   ├── Customer.js            # Customer schema (preferences, bookings)
│   │   └── Trip.js                # Trip schema
│   │
│   ├── 📂 routes/
│   │   ├── authRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── vendorRoutes.js        # /api/vendors
│   │   ├── customerRoutes.js      # /api/customers
│   │   └── userRoutes.js          # /api/users
│   │
│   ├── 📂 middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   └── roleMiddleware.js      # Restrict access by role
│   │
│   ├── server.js                  # Express app entry point
│   └── package.json
│
├── 📂 frontend/
│   ├── 📂 api/
│   │   ├── authApi.js             # Login/Register API calls
│   │   ├── tripApi.js             # Trips CRUD API calls
│   │   ├── bookingApi.js          # Booking/cart API calls
│   │   ├── vendorApi.js           # Vendor management API calls
│   │   ├── customerApi.js         # Customer management API calls
│   │   └── userApi.js             # User management API calls
│   │
│   ├── 📂 public/
│   │   ├── css/                   # Stylesheets
│   │   ├── js/                    # Client-side scripts
│   │   └── images/                # Images
│   │
│   ├── 📂 views/
│   │   ├── index.html
│   │   ├── register.html          # Role selection during signup
│   │   ├── login.html
│   │   ├── trips.html
│   │   ├── cart.html
│   │   ├── about.html
│   │   ├── vendor-dashboard.html  # Vendor management UI
│   │   ├── customer-dashboard.html# Customer management UI
│   │   └── admin-dashboard.html   # User management UI
│   │
│   └── package.json
│
└── README.md


commands: 

npm init -y
npm install express mysql jsonwebtoken dotenv
npm install --save-dev nodemon


Databases : 
created database in mysql / .envfile created / 

in controller file i created trips and in database where in i created crud and trips business logic

Now i changed the project structure to this and this is my new and updated project structure now  :

my project structure : TravelProject/
├── frontend/                         # Client-side (UI)
│   ├── public/
│   │   ├── css/                      # Page-specific + shared styles
│   │   │   ├── index.css
│   │   │   ├── login.css
│   │   │   ├── register.css
│   │   │   ├── trips.css
│   │   │   ├── cart.css
│   │   │   ├── customer-dashboard.css
│   │   │   ├── vendor-dashboard.css
│   │   │   ├── admin-dashboard.css
│   │   │   ├── payment.css
│   │   │   ├── my-bookings.css
│   │   │   ├── trips-management.css
│   │   │   ├── places.css
│   │   │   ├── thankyou.css
│   │   │   └── shared.css            # Global styles (buttons, inputs, cards)
│   │   ├── js/                       # Page logic + reusable modules
│   │   │   ├── index.js
│   │   │   ├── login.js
│   │   │   ├── register.js
│   │   │   ├── trips.js
│   │   │   ├── cart.js
│   │   │   ├── customer.js
│   │   │   ├── vendor.js
│   │   │   ├── admin.js
│   │   │   ├── payment.js
│   │   │   ├── my-bookings.js
│   │   │   ├── trips-management.js
│   │   │   ├── places.js
│   │   │   ├── navbar.js             # Loads navbar/footer partials
│   │   │   └── api/                  # API wrappers for clean fetch calls
│   │   │       ├── authApi.js
│   │   │       ├── tripApi.js
│   │   │       ├── bookingApi.js
│   │   │       └── roleApi.js
│   │   └── images/
│   │       └── default.jpg
│   ├── views/                        # HTML pages
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── trips.html
│   │   ├── cart.html
│   │   ├── customer-dashboard.html
│   │   ├── vendor-dashboard.html
│   │   ├── admin-dashboard.html
│   │   ├── payment.html
│   │   ├── my-bookings.html
│   │   ├── create-trip.html
│   │   ├── trips-management.html
│   │   ├── places.html
│   │   ├── thankyou.html
│   │   └── partials/                 # Reusable HTML snippets
│   │       ├── navbar.html
│   │       └── footer.html
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js                     # Express server serving views + static assets
│   └── README.md

├── backend/                          # Server-side (API + DB)
│   ├── config/
│   │   └── db.js                     # MySQL connection setup
│   ├── controllers/                  # Request handling logic
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── customerController.js
│   │   ├── tripController.js
│   │   ├── userController.js
│   │   └── vendorController.js
│   ├── middleware/                   # Auth & role guards
│   │   ├── authMiddleware.js
│   │   ├── authorizeRole.js
│   │   └── roleGuard.js
│   ├── models/                       # Database models
│   │   ├── Customer.js
│   │   ├── Role.js
│   │   ├── Trip.js
│   │   ├── User.js
│   │   └── Vendor.js
│   ├── routes/                       # API endpoints
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── customerRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── userRoutes.js
│   │   └── vendorRoutes.js
│   ├── services/                     # Business logic layer
│   │   ├── bookingService.js
│   │   ├── customerService.js
│   │   ├── tripService.js
│   │   └── vendorService.js
│   ├── views/                        # Server-rendered HTML (optional)
│   │   └── partials/
│   ├── server.js                     # Entry point, mounts routes + middleware
│   ├── .env                          # Environment variables (DB creds, JWT secret)
│   ├── package.json
│   ├── package-lock.json
│   └── README.md

└── README.md                         # Root project documentation


1. Admin Analytics (business insights)
2.  Customer Dashboard (cart, bookings, cancel/rebook)
3.  Trip Filtering (destination, price, vendor)
4.  Vendor Dashboard (trip creation with image upload)
5.  Authentication & Role Guards (JWT, role‑based access)

OLD  role‑based landing pages (admin → analytics, vendor → dashboard, customer → trips).


-- USERS TABLE
CREATE TABLE users (
  userid INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','vendor','customer') NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- VENDORS TABLE
CREATE TABLE vendors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  businessinfo TEXT,
  user_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(userid) ON DELETE CASCADE
);

-- CUSTOMERS TABLE
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(userid) ON DELETE CASCADE
);

-- TRIPS TABLE
CREATE TABLE trips (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  vendor_id INT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255),
  destination VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
);

-- BOOKINGS TABLE
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT NOT NULL,
  customer_id INT NOT NULL,
  quantity INT DEFAULT 1,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  payment_status ENUM('unpaid','paid','refunded') DEFAULT 'unpaid',
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);


-- USERS
INSERT INTO users (username, password, role, is_active, created_date)
VALUES
  ('admin@example.com', '$2b$10$<hash-for-admin123>', 'admin', 1, NOW()),
  ('vendor@example.com', '$2b$10$<hash-for-vendor123>', 'vendor', 1, NOW()),
  ('customer@example.com', '$2b$10$<hash-for-customer123>', 'customer', 1, NOW());

-- VENDORS
INSERT INTO vendors (name, businessinfo, user_id)
VALUES ('Rajinder Tours', 'Luxury travel packages', 2);

-- CUSTOMERS
INSERT INTO customers (name, email, user_id)
VALUES ('John Doe', 'customer@example.com', 3);

-- TRIPS
INSERT INTO trips (title, vendor_id, description, price, image_url, destination, created_at, updated_at)
VALUES
  ('Dubai Adventure', 1, '5-day luxury trip to Dubai', 1200.00, 'https://example.com/dubai.jpg', 'Dubai', NOW(), NOW()),
  ('Goa Beach Escape', 1, '3-day trip to Goa beaches', 1000.00, 'https://example.com/goa.jpg', 'Goa', NOW(), NOW()),
  ('Kerala Backwaters', 1, '4-day houseboat experience', 800.00, 'https://example.com/kerala.jpg', 'Kerala', NOW(), NOW());

-- BOOKINGS
INSERT INTO bookings (trip_id, customer_id, quantity, status, booking_date, payment_status)
VALUES
  (1, 1, 2, 'confirmed', NOW(), 'paid'),
  (2, 1, 1, 'pending', NOW(), 'unpaid');


after missing reinstallation of MYSQL PHP-ADMIN :

-- Vendors
ALTER TABLE vendors
  ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Customers
ALTER TABLE customers
  ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Bookings
ALTER TABLE bookings
  ADD COLUMN total_price DECIMAL(10,2) AFTER quantity;

-- Cart Items (if missing)
CREATE TABLE cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  trip_id INT NOT NULL,
  quantity INT DEFAULT 1,
  added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (trip_id) REFERENCES trips(id)
);


Here my Databse stopped working and i have installed and reinstalled Xampp again and run PHP MySQL Again 

So this is my new MASTER FILE :

✅ master.sql — Schema + Seed Combined

-- 🚨 DROP existing tables (safe reset)
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS trips;
DROP TABLE IF EXISTS vendors;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS users;

-- 👤 USERS
CREATE TABLE users (
  userid INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','vendor','customer') NOT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 🧳 VENDORS
CREATE TABLE vendors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  businessinfo VARCHAR(255),
  user_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(userid) ON DELETE CASCADE
);

-- 🧍 CUSTOMERS
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(userid) ON DELETE CASCADE
);

-- 🌍 TRIPS
CREATE TABLE trips (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  vendor_id INT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255),
  destination VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
);

-- 🛒 CART ITEMS
CREATE TABLE cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  trip_id INT NOT NULL,
  quantity INT DEFAULT 1,
  added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
);

-- 📦 BOOKINGS
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT NOT NULL,
  customer_id INT NOT NULL,
  quantity INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  payment_status ENUM('unpaid','paid') DEFAULT 'unpaid',
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

later on i update this and now every thing is fine :

-- 1. Remove the old, broken foreign key

ALTER TABLE trips DROP FOREIGN KEY trips_ibfk_1;



-- 2. Create a new link that points to your actual users table

-- We use 'userid' because that is the primary key in your users table

ALTER TABLE trips ADD CONSTRAINT trips_user_fk 

FOREIGN KEY (vendor_id) REFERENCES users(userid) ON DELETE CASCADE;

-- 🌱 SEED DATA

-- USERS
INSERT INTO users (username, password, role, is_active, created_date)
VALUES
  ('admin@example.com', '$2b$10$admin123hash', 'admin', 1, NOW()),
  ('vendor@example.com', '$2b$10$vendor123hash', 'vendor', 1, NOW()),
  ('customer@example.com', '$2b$10$customer123hash', 'customer', 1, NOW());

-- VENDORS
INSERT INTO vendors (name, businessinfo, user_id)
VALUES ('Rajinder Tours', 'Luxury travel packages', 2);

-- CUSTOMERS
INSERT INTO customers (name, email, user_id)
VALUES ('John Doe', 'customer@example.com', 3);

-- TRIPS
INSERT INTO trips (title, vendor_id, description, price, image_url, destination)
VALUES
  ('Dubai Adventure', 1, '5-day luxury trip to Dubai', 1200.00, 'https://example.com/dubai.jpg', 'Dubai'),
  ('Goa Beach Escape', 1, '3-day trip to Goa beaches', 1000.00, 'https://example.com/goa.jpg', 'Goa'),
  ('Kerala Backwaters', 1, '4-day houseboat experience', 800.00, 'https://example.com/kerala.jpg', 'Kerala');

-- BOOKINGS
INSERT INTO bookings (trip_id, customer_id, quantity, total_price, status, payment_status)
VALUES
  (1, 1, 2, 2400.00, 'confirmed', 'paid'),
  (2, 1, 1, 1000.00, 'pending', 'unpaid');

  so this was issues i faced 

_______________________________________________________________________________________________________________________________


TravelProject Admin and Trips Management
This project provides a comprehensive dashboard for administrators and a public interface for customers to browse and book travel packages.

Project Overview
The application is built using a decoupled architecture where the frontend communicates with a backend API using JSON. It includes security gates for role-based access control and local storage management for shopping cart functionality.

Component Breakdown
1. Admin Dashboard
The admin interface allows for full management of the platform's resources:

Security Gate: Verifies the presence of a JWT token and validates the admin role through a specialized API before granting access.

User Management: Allows administrators to view all registered users, filter them by email or role, and delete accounts directly from the dashboard.

Tour Management: Provides tools to monitor active trips and remove outdated or unavailable tour packages.

Booking Oversight: Features a real-time tracking system for customer bookings where admins can update statuses between pending, confirmed, or cancelled.

Analytics Snapshot: Displays a high-level summary of total trips and bookings to provide immediate business insights.

2. Trips Interface
The public-facing trips page is designed for high conversion and ease of use:

Dynamic Loading: Trips are fetched from a public API endpoint and rendered as interactive cards.

Search and Filter: Includes a search bar that filters destinations by name or price category (low, mid, high) without requiring a page reload.

Cart System: Utilizes browser local storage to maintain a persistent shopping cart, allowing users to add multiple quantities of different trips.

Authentication Logic: Before proceeding to checkout, the system verifies if the user is logged in. Unauthenticated users are redirected to the registration page to ensure all bookings are tied to a valid account.

Installation and Setup
Frontend Structure
view/: Contains the HTML templates for the dashboard and trip listings.

public/js/: Contains the functional logic, including admin.js for management tasks and inline scripts for cart handling.

public/css/: Stores the styling files, utilizing Tailwind CSS for a responsive layout.

Execution
Ensure the backend server is running on the expected port (default 3000).

Open admin-dashboard.html or trips.html through a local web server.

Log in with an administrator account to access management features or browse as a guest to use the trips interface.

-------------------------------------------------------------------------------------------------------------------
Installation and Setup
Frontend Structure
view/: Contains the HTML templates for the dashboard and trip listings.

public/js/: Contains the functional logic, including admin management tasks and inline scripts for cart handling.

public/css/: Stores the styling files, utilizing Tailwind CSS for a responsive layout.

Execution
Ensure the backend server is running on the expected port (default 3000).

Open admin-dashboard.html or trips.html through a local web server.

Log in with an administrator account to access management features or browse as a guest to use the trips interface.

-------------------------------------------------------------------------------------------------------------------
Endpoint,Method,Description
/api/admin/snapshot,GET,Returns an object with trips and bookings counts.
/api/admin/users,GET,Returns a list of all user objects.
/api/admin/users/:id,DELETE,Removes a user from the database.
/api/trips/public,GET,Returns an object containing an array of all available trips.
/api/admin/bookings,GET,Returns a list of all customer bookings.
/api/admin/bookings/:id/status,PATCH,Updates the status of a specific booking.

-------------------------------------------------------------------------------------------------------------------
Backend Implementation: Express.js Routes

const express = require('express');
const router = express.Router();
const { verifyAdmin } = require('../middleware/authMiddleware'); // Assume this middleware checks JWT and Role

// 1. Dashboard Snapshot (Counts)
router.get('/admin/snapshot', verifyAdmin, async (req, res) => {
    try {
        // Replace with your DB queries
        const tripCount = await Trip.countDocuments(); 
        const bookingCount = await Booking.countDocuments();
        
        res.json({
            success: true,
            trips: tripCount,
            bookings: bookingCount
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// 2. User Management
router.get('/admin/users', verifyAdmin, async (req, res) => {
    const users = await User.find({}, '-password'); // Exclude passwords for security
    res.json(users);
});

router.delete('/admin/users/:id', verifyAdmin, async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "User deleted" });
});

// 3. Public Trips (Used by trips.html)
router.get('/trips/public', async (req, res) => {
    const trips = await Trip.find();
    res.json({ trips }); // Wraps in object as expected by frontend
});

// 4. Booking Management
router.get('/admin/bookings', verifyAdmin, async (req, res) => {
    const bookings = await Booking.find().populate('customer_id', 'email');
    res.json(bookings);
});

router.patch('/admin/bookings/:id/status', verifyAdmin, async (req, res) => {
    const { status } = req.body;
    await Booking.findByIdAndUpdate(req.params.id, { status });
    res.json({ success: true });
});

module.exports = router;

Technical Summary of Integration
The backend routes are designed to provide the specific data structures your frontend expects:

Authentication: The verifyAdmin middleware acts as a gate, rejecting any request that does not have a valid JWT token where the role is "Admin".

Data Wrapping: The /api/trips/public route wraps the array in a trips object to match the result.trips reference in your trips.html script.

Snapshot Logic: The snapshot endpoint combines multiple database counts into a single response to reduce network requests during dashboard initialization.

State Updates: PATCH and DELETE requests return a success: true flag, which triggers the automatic UI refreshes built into your admin.js file.

-------------------------------------------------------------------------------------------------------------------

The Admin Verification Middleware
This middleware should be placed in a file like middleware/authMiddleware.js.

const jwt = require('jsonwebtoken');

const verifyAdmin = (req, res, next) => {
    // 1. Get token from the Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

    if (!token) {
        return res.status(401).json({ success: false, message: "No token provided. Access denied." });
    }

    try {
        // 2. Verify the token using your secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Check for the admin role
        // Ensure your JWT payload includes the role (e.g., { id: 1, role: 'admin' })
        if (String(decoded.role).toLowerCase() !== 'admin') {
            return res.status(403).json({ success: false, message: "Forbidden: Admin access only." });
        }

        // 4. Attach user data to request and proceed
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired token." });
    }
};

module.exports = { verifyAdmin };


Integration into the Main App
In your main server file (e.g., server.js or app.js), ensure you are using the routes and handling the public vs. private access correctly.
const express = require('express');
const app = express();
const adminRoutes = require('./routes/adminRoutes');

app.use(express.json());

// Apply routes
// Public routes inside adminRoutes (like /trips/public) will handle their own auth
app.use('/api', adminRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

Security Flow Summary
Authentication: The middleware extracts the token from the header and verifies it against your server's secret.

Authorization: Even with a valid token, the middleware blocks the request if the role is not "admin," returning a 403 Forbidden status.

Frontend Reaction: If the middleware returns a 401 or 403, your admin.js helper function fetchWithAuth is already configured to catch that status and redirect the user back to the login page.


-------------------------------------------------------------------------------------------------------------------
Database Seed Script (seed.js)
This script uses Mongoose (assuming you are using MongoDB). You can run this once using node seed.js.

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User'); // Adjust paths to your models
const Trip = require('./models/Trip'); 
require('dotenv').config();

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to database for seeding...");

        // 1. Clear existing data
        await User.deleteMany({});
        await Trip.deleteMany({});

        // 2. Create Admin User
        const adminPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'admin_user',
            email: 'admin@travelapp.com',
            password: adminPassword,
            role: 'admin'
        });
        console.log("Admin user created: admin@travelapp.com / admin123");

        // 3. Create Sample Trips
        const sampleTrips = [
            {
                title: 'Goa Beach Escape',
                destination: 'Goa',
                description: 'A 3-day relaxing trip to the sunny beaches of South Goa.',
                price: 4500,
                image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800'
            },
            {
                title: 'Himalayan Trek',
                destination: 'Manali',
                description: 'Adventure-filled trekking through the snow-capped peaks of Himachal.',
                price: 12000,
                image: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800'
            },
            {
                title: 'Royal Rajasthan Tour',
                destination: 'Jaipur',
                description: 'Explore the palaces and forts of the Pink City.',
                price: 8500,
                image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800'
            }
        ];

        await Trip.insertMany(sampleTrips);
        console.log("Sample trips seeded successfully.");

        process.exit();
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};
-------------------------------------------------------------------------------------------------------------------
TravelProject: Full-Stack Management SystemA modern, responsive travel management platform designed to connect travelers with curated holiday packages. This project features a robust Admin Dashboard for resource oversight and an intuitive Public Trip Portal with real-time cart functionality.Project OverviewThe TravelProject is built on a decoupled architecture, separating a dynamic frontend from a secure, token-authorized backend. It handles everything from user registration and secure login to trip management and order processing. The system architecture emphasizes security, scalability, and a seamless user experience.Tech StackLayerTechnologyPurposeFrontendHTML5, Tailwind CSSResponsive UI, modern styling, and layout management.LogicJavaScript (ES6+ Modules)Dynamic DOM manipulation, state management, and API handling.BackendNode.js, Express.jsRESTful API development and server-side business logic.DatabaseMySQLRelational data storage for users, trips, and bookings.SecurityJWT (JSON Web Tokens)Secure authentication and Role-Based Access Control (RBAC).Key Modules1. Admin Dashboard (/view/admin-dashboard.html)The command center for platform administrators to oversee operations.Role-Based Access: Uses a Security Gate to verify Admin credentials via JWT before rendering data.Dashboard Snapshots: Real-time counters showing total active trips and customer bookings.User Management: Full CRUD operations to search, filter, and delete users from the database.Tour Management: Interface to monitor published trips and remove outdated listings.Booking Oversight: Ability to update booking statuses (Pending, Confirmed, Cancelled) via a dynamic UI.


2. Public Trips Portal (/view/trips.html)A customer-facing catalog for browsing and selecting travel packages.Live Search: Real-time filtering by destination name or price range (Low, Mid, High).Persistent Cart: Utilizes browser localStorage to maintain items in the cart across sessions.Smart Checkout: Automatically verifies user authentication status. Unauthenticated users are redirected to the registration page before a booking can be finalized.Dynamic Rendering: Fetches and displays trips directly from the MySQL database through the REST API.


3. Backend API and SecurityJWT Middleware: Intercepts protected requests to ensure tokens are valid and roles are authorized.MySQL Integration: Implements ACID-compliant transactions for booking checkouts to ensure data integrity.Centralized Error Handling: Standardized JSON responses for all API interactions to facilitate frontend debugging.Database Schema (MySQL)The system utilizes a relational database structure to ensure data consistency and referential integrity.Users Table: Stores user credentials, email addresses, hashed passwords, and roles (Admin, Customer, Vendor).Trips Table: Stores holiday titles, descriptions, destinations, prices, and image URLs.Bookings Table: An associative table linking user_id and trip_id with status tracking and timestamps.Installation and Setup1. Database ConfigurationExecute the provided SQL schema scripts to initialize the users, trips, and bookings tables in your MySQL environment.2. Environment VariablesCreate a .env file in the root directory with the following variables:DB_HOST: Your MySQL host address.DB_USER: Your MySQL username.DB_PASS: Your MySQL password.DB_NAME: Your database name.JWT_SECRET: A secure string for token encryption.3. DependenciesInstall the required Node.js packages:Bashnpm install


4. Data SeedingRun the seed script to populate the database with an initial admin user and sample travel packages:Bashnode seed.js
   
5. ExecutionStart the server:Bashnpm start
Access the application at http://localhost:3000/view/trips.html.Security FeaturesPassword Hashing: Bcrypt is utilized to salt and hash passwords before storage, ensuring user data protection.Protected Routes: Admin-specific endpoints are strictly unreachable without a valid Admin role claim within the JWT.Token Expiry: The frontend is configured to detect expired tokens and automatically redirect users to the login page.CORS and Protection: The API includes headers to prevent unauthorized cross-origin resource sharing.

-------------------------------------------------------------------------------------------------------------------