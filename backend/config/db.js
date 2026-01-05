const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "", 
  database: process.env.DB_NAME || "acme_oct25",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Immediate connection test
(async () => {
  try {
    const connection = await db.getConnection();
    console.log("Database connection pool established successfully");
    connection.release();
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
})();

module.exports = db;