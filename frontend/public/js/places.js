// frontend/public/js/places.js
import { verifyRole } from "../../API/roleApi.js";

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "/views/login.html";
}

// Verify role before showing places
verifyRole(token)
  .then((data) => {
    if (data.role !== "customer") {
      alert("Access denied. Customers only.");
      window.location.href = "/views/login.html";
    } else {
      loadPlaces();
    }
  })
  .catch((err) => {
    console.error("Role verification failed:", err);
    window.location.href = "/views/login.html";
  });

let allPlaces = [];

// -------------------- Load Places --------------------
async function loadPlaces() {
  try {
    const res = await fetch("http://localhost:3000/api/places", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Failed to fetch places");

    allPlaces = await res.json();
  } catch (err) {
    console.error("Error loading places from API, using demo data:", err);

    // Fallback demo data
    allPlaces = [
      { name: "Paris", country: "France", region: "Europe", description: "The city of lights and romance.", image: "../public/images/paris.jpg" },
      { name: "Tokyo", country: "Japan", region: "Asia", description: "A vibrant mix of tradition and technology.", image: "../public/images/tokyo.jpg" },
      { name: "New York", country: "USA", region: "America", description: "The city that never sleeps.", image: "../public/images/nyc.jpg" },
      { name: "Goa", country: "India", region: "Asia", description: "Beaches, nightlife, and relaxation in India.", image: "../public/images/goa.jpg" }
    ];
  }

  renderPlaces(allPlaces);
  setupPlaceFilters();
}

// -------------------- Render Places --------------------
function renderPlaces(places) {
  const list = document.getElementById("placeList") || document.getElementById("placesList");
  if (!list) return;

  list.innerHTML = "";

  if (!places || places.length === 0) {
    list.innerHTML = "<p class='text-gray-600 text-center'>No places found.</p>";
    return;
  }

  places.forEach((place) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded overflow-hidden";

    card.innerHTML = `
      <img src="${place.image || "../public/images/default.jpg"}" alt="${place.name}" class="w-full h-48 object-cover">
      <div class="p-4">
        <h2 class="text-xl font-bold">${place.name}</h2>
        <p class="text-gray-600">Country: ${place.country || "N/A"}</p>
        <p class="text-gray-600">Region: ${place.region || "N/A"}</p>
        <p class="text-gray-600">${place.description || ""}</p>
        <button class="bg-blue-600 text-white px-3 py-1 rounded mt-3">Explore</button>
      </div>
    `;

    list.appendChild(card);
  });
}

// -------------------- Setup Filters --------------------
function setupPlaceFilters() {
  const search = document.getElementById("placeSearch");
  const regionFilter = document.getElementById("regionFilter");

  if (search) search.addEventListener("input", applyPlaceFilters);
  if (regionFilter) regionFilter.addEventListener("change", applyPlaceFilters);
}

function applyPlaceFilters() {
  const query = (document.getElementById("placeSearch")?.value || "").toLowerCase();
  const region = document.getElementById("regionFilter")?.value || "";

  const filtered = allPlaces.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(query) ||
      (p.country && p.country.toLowerCase().includes(query)) ||
      (p.description && p.description.toLowerCase().includes(query));

    const matchesRegion = region ? (p.region || "").toLowerCase() === region : true;

    return matchesQuery && matchesRegion;
  });

  renderPlaces(filtered);
}
