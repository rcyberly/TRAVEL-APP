/**
 * index.js - Homepage Logic for Rajinder's Travel App
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to Rajinder's Travel App!");

    // 1. Highlight active nav link
    const path = window.location.pathname;
    document.querySelectorAll("nav a").forEach(link => {
        if (link.getAttribute("href") === path) {
            link.classList.add("underline", "font-bold");
        }
    });

    // 2. Load the featured trips
    loadFeaturedTrips();
});

async function loadFeaturedTrips() {
    // Select or create the container for trips
    let grid = document.getElementById("featuredTrips");
    
    if (!grid) {
        const section = document.createElement("section");
        section.className = "max-w-6xl mx-auto px-4 py-10";
        section.innerHTML = `
            <h2 class="text-2xl font-bold mb-6 text-center text-blue-700">Featured Trips</h2>
            <div id="featuredTrips" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"></div>
        `;
        document.body.appendChild(section);
        grid = document.getElementById("featuredTrips");
    }

    try {
        // Corrected Port to 5000 and URL to match backend routes [cite: 19, 38]
        const res = await fetch("http://localhost:5000/api/trips"); 
        const result = await res.json();

        // Check for unified response format { success, data } 
        if (result.success && Array.isArray(result.data)) {
            grid.innerHTML = ""; // Clear loader if any

            result.data.forEach((trip) => {
                const card = document.createElement("div");
                card.className = "bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow";
                
                // Using absolute path for images served by static asset middleware 
                const tripImage = trip.image || '/images/default.jpg';

                card.innerHTML = `
                    <img src="${tripImage}" alt="${trip.title}" class="w-full h-48 object-cover" />
                    <div class="p-4">
                        <h3 class="text-lg font-semibold text-blue-700">${trip.title}</h3>
                        <p class="text-gray-600">${trip.destination}</p>
                        <div class="flex justify-between items-center mt-4">
                            <p class="text-green-600 font-bold text-xl">₹${trip.price}</p>
                            <a href="/view/trips.html" class="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700 transition">Details</a>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        } else {
            grid.innerHTML = `<p class="text-center text-gray-500 col-span-full">No trips available right now.</p>`;
        }
    } catch (err) {
        console.error("Failed to load trips:", err);
        grid.innerHTML = `<p class="text-center text-red-500 col-span-full">Failed to connect to the server. Please check if the backend is running.</p>`;
    }
}