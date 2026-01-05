const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ CORRECTED Folder paths to match your structure
const frontendViews = path.join(__dirname, "view"); // Changed 'view' to 'views'
const frontendPublic = path.join(__dirname, "public");

// ✅ Serve static assets WITHOUT the "/public" prefix
// This allows <link href="/css/style.css"> to work correctly
app.use(express.static(frontendPublic));

// ✅ Serve /views/*.html files
app.use("/view", express.static(frontendViews));

// ✅ Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendViews, "index.html"));
});

// ✅ 404 fallback
app.use((req, res) => {
  const fallbackPath = path.join(frontendViews, "404.html");
  res.status(404).sendFile(fallbackPath, (err) => {
    if (err) res.status(404).send("❌ Page not found");
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Frontend server running at http://localhost:${PORT}`);
});