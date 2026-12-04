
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

// 3. DISPLAY LOCATION CARDS
function displayLocations(locationList) {
    locationGrid.innerHTML = "";
    noResults.textContent = "";

    if (locationList.length === 0) {
        noResults.textContent = "No matching locations found.";
        return;
    }

    locationList.forEach(function(location) {
        const card = document.createElement("div");
        card.className = "location-card";

        card.innerHTML = `
            <div class="emoji">${location.icon}</div>
            <h3>${location.name}</h3>
            <p>${location.description}</p>
            <button class="select-button">Select Location →</button>
        `;

        const selectButton = card.querySelector(".select-button");

        selectButton.addEventListener("click", function() {
            document.querySelectorAll(".location-card").forEach(function(existingCard) {
                existingCard.classList.remove("selected");
            });

            card.classList.add("selected");
            showSelectionMessage(location.name);

            const destinationSelect =
                document.getElementById("destinationLocation");

            if (destinationSelect) {
                destinationSelect.value = location.name;
                destinationSelect.dispatchEvent(new Event("change"));
            }

            document.getElementById("navigation").scrollIntoView({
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
findRouteButton.addEventListener(
    "click",
    drawWalkingRoute
);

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
"Administrative Office":[23.21778171852675, 77.40863119620954],
"Hostel":[23.226329084004107, 77.39147721155288],
"Auditorium":[23.215837141456497, 77.40626796552338]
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
let originalRouteDistance = 0;
let originalRouteDuration = 0;
let travelledDistance = 0;

const liveNavigationPanel =
    document.getElementById("liveNavigationPanel");

const remainingDistance =
    document.getElementById("remainingDistance");

const remainingTime =
    document.getElementById("remainingTime");

const progressText =
    document.getElementById("progressText");

const progressBar =
    document.getElementById("progressBar");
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
originalRouteDuration = route.duration;
originalRouteDistance = route.distance;
travelledDistance = 0;

liveNavigationPanel.hidden = false;

remainingDistance.textContent =
    (originalRouteDistance / 1000).toFixed(2) + " km";

remainingTime.textContent =
    Math.ceil(route.duration / 60) + " min";

progressText.textContent = "0% completed";
progressBar.style.width = "0%";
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



// 12. LIVE GPS LOCATION AND AUTOMATIC REROUTING

const liveStartButton = document.getElementById("startLiveLocation");
const liveStopButton = document.getElementById("stopLiveLocation");
const gpsStatus = document.getElementById("gpsStatus");

let liveWatchId = null;
let liveMarker = null;
let liveRoutePoints = [];
let lastRerouteTime = 0;
let liveRouteRequestRunning = false;

const OFF_ROUTE_DISTANCE = 35; // metres
const REROUTE_INTERVAL = 15000; // 15 seconds

// Find the distance from the user's position
// to the nearest point on the current route.
function distanceFromRoute(userPosition) {
    if (liveRoutePoints.length === 0) {
        return Infinity;
    }

    let nearestDistance = Infinity;

    liveRoutePoints.forEach(function(point) {
        const distance = userPosition.distanceTo(point);

        if (distance < nearestDistance) {
            nearestDistance = distance;
        }
    });

    return nearestDistance;
}

// Calculate a route from the live position
// to the selected destination.
async function updateLiveRoute(userPosition) {
    const destination = destinationLocation.value;
    const destinationPoint = campusLocations[destination];

    if (!destinationPoint || liveRouteRequestRunning) {
        return;
    }

    liveRouteRequestRunning = true;
    gpsStatus.textContent = "Updating your walking route...";

    const coordinates =
        `${userPosition.lng},${userPosition.lat};` +
        `${destinationPoint[1]},${destinationPoint[0]}`;

    const routeURL =
        "https://routing.openstreetmap.de/routed-foot/route/v1/driving/" +
        coordinates +
        "?overview=full&geometries=geojson";

    try {
        const response = await fetch(routeURL);

        if (!response.ok) {
            throw new Error("Routing service unavailable");
        }

        const data = await response.json();

        if (data.code !== "Ok" || !data.routes.length) {
            throw new Error("No route found");
        }

        const route = data.routes[0];
originalRouteDistance = route.distance;
originalRouteDuration = route.duration;
travelledDistance = 0;
        // Remove the previous route.
        if (walkingRouteLayer) {
            campusMap.removeLayer(walkingRouteLayer);
        }

        // Draw the newly calculated route.
        walkingRouteLayer = L.geoJSON(route.geometry, {
            style: {
                color: "#a855f7",
                weight: 6,
                opacity: 0.95
            }
        }).addTo(campusMap);

        // Save route points for off-route detection.
        liveRoutePoints = route.geometry.coordinates.map(
            function(coordinate) {
                return L.latLng(coordinate[1], coordinate[0]);
            }
        );

        const distance = (route.distance / 1000).toFixed(2);
        const duration = Math.ceil(route.duration / 60);

        routeResult.innerHTML = `
            <div class="walking-route-info">
                <h3>Live Walking Route Updated!</h3>
                <p>🏁 Destination: ${destination}</p>
                <p>Distance remaining: ${distance} km</p>
                <p>Estimated time remaining: ${duration} minutes</p>
            </div>
        `;

        routeResult.hidden = false;

        gpsStatus.textContent =
            "Live location active. Your route is updated.";

        lastRerouteTime = Date.now();

    } catch (error) {
        console.error("Live routing error:", error);
        gpsStatus.textContent =
            "Could not update the route. Please try again.";
    } finally {
        liveRouteRequestRunning = false;
    }
}

// Start tracking the user's live position.
liveStartButton.addEventListener("click", function() {

    if (!navigator.geolocation) {
        gpsStatus.textContent =
            "Your browser does not support GPS location.";
        return;
    }

    if (!destinationLocation.value ||
        !campusLocations[destinationLocation.value]) {
        gpsStatus.textContent =
            "Please select a destination first.";
        return;
    }

    if (liveWatchId !== null) {
        return;
    }

    gpsStatus.textContent =
        "Waiting for GPS permission and location...";

    liveWatchId = navigator.geolocation.watchPosition(
        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const userPosition = L.latLng(latitude, longitude);

// AUTOMATIC ARRIVAL DETECTION

const selectedDestination = destinationLocation.value;
const destinationCoordinates =
    campusLocations[selectedDestination];

if (destinationCoordinates) {

    const destinationPoint = L.latLng(
        destinationCoordinates[0],
        destinationCoordinates[1]
    );

    const distanceToDestination =
        userPosition.distanceTo(destinationPoint);

    if (distanceToDestination <= 25) {

        gpsStatus.textContent =
            "🎉 Destination Reached!";

        routeResult.innerHTML = `
            <div class="arrival-message">
                <h3>🎉 Destination Reached!</h3>
                <p>You have arrived at ${selectedDestination}.</p>
            </div>
        `;

        routeResult.hidden = false;

        if (liveWatchId !== null) {
            navigator.geolocation.clearWatch(liveWatchId);
            liveWatchId = null;
        }

        liveStartButton.disabled = false;
        liveStopButton.disabled = true;

        return;
    }
}

            // Create or move the live location marker.
            if (!liveMarker) {
                liveMarker = L.circleMarker(userPosition, {
                    radius: 9,
                    color: "#ffffff",
                    weight: 3,
                    fillColor: "#2563eb",
                    fillOpacity: 1
                }).addTo(campusMap);

                liveMarker.bindPopup("Your live location");
            } 

const progressData = calculateRouteProgress(userPosition);

if (progressData && originalRouteDistance > 0) {
    const remaining = Math.max(0, progressData.remaining);

    const percentage = Math.min(
        100,
        Math.max(0, Math.round(progressData.progress))
    );

    remainingDistance.textContent =
        (remaining / 1000).toFixed(2) + " km";

    remainingTime.textContent =
        Math.ceil(
            (remaining / originalRouteDistance) *
            originalRouteDuration / 60
        ) + " min";

    progressText.textContent =
        percentage + "% completed";

    progressBar.style.width = percentage + "%";

    liveNavigationPanel.hidden = false;
}

            else {
                liveMarker.setLatLng(userPosition);
}

           

            campusMap.panTo(userPosition);

            liveStopButton.disabled = false;
            liveStartButton.disabled = true;

            // Calculate the first route.
            if (liveRoutePoints.length === 0) {
                updateLiveRoute(userPosition);
                return;
            }

            // Check whether the user has moved away
            // from the planned route.
            const distance = distanceFromRoute(userPosition);

            const enoughTimePassed =
                Date.now() - lastRerouteTime >= REROUTE_INTERVAL;

            if (distance > OFF_ROUTE_DISTANCE &&
                enoughTimePassed &&
                !liveRouteRequestRunning) {

                gpsStatus.textContent =
                    "You are away from the route. Finding a new route...";

                updateLiveRoute(userPosition);
            } else {
                gpsStatus.textContent =
                    "Live location active. Keep following your route.";
            }

        },

        function(error) {

            const messages = {
                1: "Location permission was denied. Allow location access in your browser.",
                2: "Your current location is unavailable.",
                3: "GPS request timed out. Please try again."
            };

            gpsStatus.textContent =
                messages[error.code] || "Unable to access your location.";

            if (liveWatchId !== null) {
                navigator.geolocation.clearWatch(liveWatchId);
                liveWatchId = null;
            }

            liveStartButton.disabled = false;
            liveStopButton.disabled = true;
        },

        {
            enableHighAccuracy: true,
            maximumAge: 3000,
            timeout: 15000
        }
    );
});

// Stop GPS tracking.
liveStopButton.addEventListener("click", function() {

    if (liveWatchId !== null) {
        navigator.geolocation.clearWatch(liveWatchId);
        liveWatchId = null;
    }

    liveStartButton.disabled = false;
    liveStopButton.disabled = true;

    gpsStatus.textContent = "Live location tracking stopped.";
});

function calculateRouteProgress(userPosition) {

    if (!liveRoutePoints || liveRoutePoints.length < 2) {
        return null;
    }

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    liveRoutePoints.forEach(function(point, index) {

        const distance = userPosition.distanceTo(point);

        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
        }

    });

    let remainingMetres = 0;

    for (
        let i = nearestIndex;
        i < liveRoutePoints.length - 1;
        i++
    ) {
        remainingMetres +=
            liveRoutePoints[i].distanceTo(
                liveRoutePoints[i + 1]
            );
    }

    const progress = Math.max(
        0,
        Math.min(
            100,
            ((originalRouteDistance - remainingMetres) /
                originalRouteDistance) * 100
        )
    );

    return {
        remaining: remainingMetres,
        progress: progress
    };
}

