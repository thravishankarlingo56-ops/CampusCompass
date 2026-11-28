
// CAMPUSCOMPASS - CAMPUS LOCATION DIRECTORY

// 1. CAMPUS LOCATION DATA
const locations = [
  {
    name: "MPSTEP Building",
    icon: "🏫",
    category: "Academic",
    description: "Academic building for first-year classes."
},
{
    name: "NTB (New Teaching Block)",
    icon: "🏛️",
    category: "Academic",
    description: "Academic building for second-year onward classes."
},
    {
        name: "Central Library",
        icon: "📚",
        category: "Academic",
        description: "A place for reading and studying."
    },
    {
        name: "Computer Labs",
        icon: "💻",
        category: "Academic",
        description: "Computer laboratory facilities."
    },
    {
        name: "Administrative Office",
        icon: "🗂️",
        category: "Facilities",
        description: "Administrative and student support."
    },
    {
        name: "Canteen",
        icon: "☕",
        category: "Facilities",
        description: "Food and refreshments."
    },
    {
        name: "Hostel (P&T)",
        icon: "🏠",
        category: "Student Life",
        description: "Student accommodation."
    },
    {
        name: "Sports Area",
        icon: "⚽",
        category: "Student Life",
        description: "Sports and recreation facilities."
    },
    {
        name: "Auditorium",
        icon: "🎤",
        category: "Facilities",
        description: "Events and college gatherings."
    }
];


// 2. SELECT HTML ELEMENTS
const locationGrid =
    document.getElementById("locationGrid");

const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const noResults =
    document.getElementById("noResults");
let selectedCategory = "All";

const filterButtons =
    document.querySelectorAll(".filter-btn");

// 3. DISPLAY LOCATION CARDS
function displayLocations(locationList) {

    locationGrid.innerHTML = "";

    noResults.textContent = "";

    if (locationList.length === 0) {
        noResults.textContent =
            "No matching locations found.";

        return;
    }

    locationList.forEach(function(location) {

        const card = document.createElement("div");

        card.className = "location-card";

        card.innerHTML = `
            <div class="emoji">${location.icon}</div>

            <h3>${location.name}</h3>

            <p>${location.description}</p>

            <button class="select-button">
                Select Location →
            </button>
        `;

        const selectButton =
            card.querySelector(".select-button");

       selectButton.addEventListener("click", function() {

    // Remove previous selection
    document.querySelectorAll(".location-card")
        .forEach(function(card) {
            card.classList.remove("selected");
        });

    // Highlight selected card
    card.classList.add("selected");

    // Display selection message
    showSelectionMessage(location.name);
    selectButton.addEventListener("click", function() {

    // Remove previous selection
    document.querySelectorAll(".location-card")
        .forEach(function(card) {
            card.classList.remove("selected");
        });

    // Highlight selected card
    card.classList.add("selected");

    // Display selection message
    showSelectionMessage(location.name);
    });


    // Set the selected location as destination
    const destinationSelect =
        document.getElementById("destinationLocation");

    if (destinationSelect) {

        destinationSelect.value = location.name;

    }

    // Scroll to navigation section
    document.getElementById("navigation")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

});
        

        locationGrid.appendChild(card);

    });

}

//
function searchLocations() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredLocations = locations.filter(
        function(location) {

            const matchesSearch =
                location.name.toLowerCase().includes(searchText) ||
                location.category.toLowerCase().includes(searchText) ||
                location.description.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                location.category === selectedCategory;

            return matchesSearch && matchesCategory;
        }
    );

    displayLocations(filteredLocations);
}

// 5. SEARCH BUTTON EVENT
searchButton.addEventListener(
    "click",
    searchLocations
);


// 6. LIVE SEARCH
searchInput.addEventListener(
    "input",
    searchLocations
);

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        searchLocations();

    });

});
// 7. DISPLAY ALL LOCATIONS INITIALLY
displayLocations(locations);

console.log("CampusCompass is running!");
function showSelectionMessage(locationName) {
    const message = document.getElementById("selectionMessage");

    message.innerHTML = `
        <strong>✓ Location Selected</strong>
        You selected: ${locationName}
    `;

    message.hidden = false;

    message.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
// 8. CAMPUS NAVIGATION

const startLocation =
    document.getElementById("startLocation");

const destinationLocation =
    document.getElementById("destinationLocation");

const findRouteButton =
    document.getElementById("findRouteButton");

const routeResult =
    document.getElementById("routeResult");


// Add campus locations to dropdowns

locations.forEach(function(location) {

    const startOption = document.createElement("option");
    startOption.value = location.name;
    startOption.textContent = location.name;
    startLocation.appendChild(startOption);

    const destinationOption = document.createElement("option");
    destinationOption.value = location.name;
    destinationOption.textContent = location.name;
    destinationLocation.appendChild(destinationOption);

});


// Find selected route


findRouteButton.addEventListener("click", function() {

    const start = startLocation.value;
    const destination = destinationLocation.value;

    if (start === "" || destination === "") {
        routeResult.textContent =
            "Please select both starting point and destination.";

        routeResult.hidden = false;
        return;
    }

    if (start === destination) {
        routeResult.textContent =
            "Starting point and destination cannot be the same.";

        routeResult.hidden = false;
        return;
    }

    const origin = start + ", MANIT Bhopal, Bhopal, India";
    const destinationPlace =
        destination + ", MANIT Bhopal, Bhopal, India";

    const mapURL =
        "https://www.google.com/maps/dir/?api=1" +
        "&origin=" + encodeURIComponent(origin) +
        "&destination=" + encodeURIComponent(destinationPlace) +
        "&travelmode=walking";

    routeResult.innerHTML = `
        <h3>Your Selected Route</h3>

        <p>📍 Start: ${start}</p>

        <p>🏁 Destination: ${destination}</p>

        <a href="${mapURL}" target="_blank"
           rel="noopener noreferrer"
           class="real-route-button">
           Open Walking Directions in Google Maps →
        </a>
    `;

    routeResult.hidden = false;

});

// 9. INTERACTIVE CAMPUS MAP

const campusMap = L.map("campusMap").setView(
    [23.212, 77.408],
    15
);

// Load OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(campusMap);

// Real campus coordinates
let startMarker = null;
let destinationMarker = null;
const campusLocations = {
  "MPSTEP Building": [
    23.206711460245746,
    77.4072086479434
  ],
  "NTB (New Teaching Block)": [
    23.217413294180755,
    77.40857504131964
  ],
  "Central Library": [
    23.217132698948227,
    77.40779891340287
  ],
  "Computer Labs": [
    23.206819143552707,
    77.40717050785153
  ],
  "Sports Area":[23.211648806089126, 77.40645568915839],
  "Canteen":[23.217439318509367, 77.40534221340289],
"Administrative Office":[23.21778171852675, 77.40863119620954]
};
// Add MPSTEP marker
const mpstepMarker = L.marker(
    campusLocations["MPSTEP Building"]
).addTo(campusMap);

mpstepMarker.bindPopup("<b>MPSTEP Building</b><br>First-year classes");

// Add NTB marker
const ntbMarker = L.marker(
    campusLocations["NTB (New Teaching Block)"]
).addTo(campusMap);

ntbMarker.bindPopup("<b>NTB</b><br>Second-year onward classes");

// Fit map to show both buildings
const campusBounds = L.latLngBounds([
    campusLocations["MPSTEP Building"],
    campusLocations["NTB (New Teaching Block)"]
]);

campusMap.fitBounds(campusBounds, {
    padding: [40, 40]
});

// 10. CONNECT NAVIGATION WITH MAP

function updateCampusMap() {

    const start = startLocation.value;
    const destination = destinationLocation.value;

    // Remove previous selection markers
    if (startMarker) {
        campusMap.removeLayer(startMarker);
    }

    if (destinationMarker) {
        campusMap.removeLayer(destinationMarker);
    }

    const selectedPoints = [];

    if (campusLocations[start]) {

        startMarker = L.marker(
            campusLocations[start]
        ).addTo(campusMap);

        startMarker.bindPopup("Starting Point: " + start);

        selectedPoints.push(campusLocations[start]);
    }

    if (campusLocations[destination]) {

        destinationMarker = L.marker(
            campusLocations[destination]
        ).addTo(campusMap);

        destinationMarker.bindPopup("Destination: " + destination);

        selectedPoints.push(campusLocations[destination]);
    }

    if (selectedPoints.length > 0) {

        campusMap.fitBounds(
            L.latLngBounds(selectedPoints),
            { padding: [50, 50] }
        );
    }
}

// Update map when starting point changes
startLocation.addEventListener(
    "change",
    updateCampusMap
);

// Update map when destination changes
destinationLocation.addEventListener(
    "change",
    updateCampusMap
);

// 11. REAL WALKING ROUTE

let walkingRouteLayer = null;

async function drawWalkingRoute() {

    const start = startLocation.value;
    const destination = destinationLocation.value;

    // Check whether both locations have coordinates
    if (!campusLocations[start] ||
        !campusLocations[destination]) {

        routeResult.insertAdjacentHTML(
            "beforeend",
            "<p>Route coordinates are not available for these locations yet.</p>"
        );

        return;
    }

    const startPoint = campusLocations[start];
    const endPoint = campusLocations[destination];

    // OSRM expects longitude first, then latitude
    const coordinates =
        `${startPoint[1]},${startPoint[0]};` +
        `${endPoint[1]},${endPoint[0]}`;

    const routeURL =
        "https://routing.openstreetmap.de/routed-foot/route/v1/driving/" +
        coordinates +
        "?overview=full&geometries=geojson&steps=true";

    try {

        findRouteButton.disabled = true;
        findRouteButton.textContent = "Finding Route...";

        const response = await fetch(routeURL);

        if (!response.ok) {
            throw new Error("Routing service unavailable");
        }

        const data = await response.json();

        if (data.code !== "Ok" || !data.routes.length) {
            throw new Error("No walking route found");
        }

        const route = data.routes[0];

        // Remove previous route
        if (walkingRouteLayer) {
            campusMap.removeLayer(walkingRouteLayer);
        }

     
       // Draw the actual walking route with a purple tech effect
walkingRouteLayer = L.geoJSON(
    route.geometry,
    {
        style: {
            color: "#a855f7",
            weight: 6,
            opacity: 0.95,
            className: "walking-route-line"
        }
    }
).addTo(campusMap);

        // Zoom to show the complete route
        campusMap.fitBounds(
            walkingRouteLayer.getBounds(),
            { padding: [40, 40] }
        );

        // Convert metres into kilometres
        const distance =
            (route.distance / 1000).toFixed(2);

        // Convert seconds into minutes
        const duration =
            Math.ceil(route.duration / 60);

        routeResult.insertAdjacentHTML(
            "beforeend",
            `
            <div class="walking-route-info">
                <h3>Walking Route Found!</h3>
                <p>📍 From: ${start}</p>
                <p>🏁 To: ${destination}</p>
                <p>Distance: ${distance} km</p>
                <p>Estimated walking time: ${duration} minutes</p>
            </div>
            `
        );

    } catch (error) {

        alert(
            "Could not calculate the walking route. " +
            "Please try again or use Google Maps."
        );

        console.error(error);

    } finally {

        findRouteButton.disabled = false;
        findRouteButton.textContent = "Find Route →";

    }
}

// Calculate route when Find Route is clicked
findRouteButton.addEventListener(
    "click",
    drawWalkingRoute
);
