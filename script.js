const locations = {
  // --- KENYAN CITIES (Fixed & Verified Visuals) ---
  nairobi: {
    city: "Nairobi, KE",
    temp: 28,
    desc: "Mostly Sunny",
    humidity: "45%",
    wind: "12 km/h",
    icon: "fas fa-sun",
    // Verified Nairobi Skyline
    bg: "https://images.unsplash.com/photo-1542156822-6924d1a71927?auto=format&fit=crop&q=80&w=1200",
    hi: 31,
    lo: 19,
  },
  mombasa: {
    city: "Mombasa, KE",
    temp: 32,
    desc: "Tropical Heat",
    humidity: "80%",
    wind: "15 km/h",
    icon: "fas fa-sun",
    // Verified Mombasa Coast / Old Town
    bg: "https://images.unsplash.com/photo-1621217088922-a988d871790c?auto=format&fit=crop&q=80&w=1200",
    hi: 34,
    lo: 26,
  },
  kisumu: {
    city: "Kisumu, KE",
    temp: 30,
    desc: "Lake Breeze",
    humidity: "75%",
    wind: "10 km/h",
    icon: "fas fa-sun-plant-wilt",
    // Verified Lake Victoria Scene
    bg: "https://images.unsplash.com/photo-1518398183204-58547462d7c0?auto=format&fit=crop&q=80&w=1200",
    hi: 32,
    lo: 22,
  },
  nakuru: {
    city: "Nakuru, KE",
    temp: 24,
    desc: "Few Clouds",
    humidity: "50%",
    wind: "18 km/h",
    icon: "fas fa-cloud-sun",
    // Verified Lake Nakuru Flamingos
    bg: "https://images.unsplash.com/photo-1535941323137-1deae9926cd9?auto=format&fit=crop&q=80&w=1200",
    hi: 26,
    lo: 14,
  },
  eldoret: {
    city: "Eldoret, KE",
    temp: 20,
    desc: "Cool & Cloudy",
    humidity: "60%",
    wind: "22 km/h",
    icon: "fas fa-cloud",
    bg: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200",
    hi: 22,
    lo: 10,
  },
  lamu: {
    city: "Lamu, KE",
    temp: 31,
    desc: "Swahili Coast",
    humidity: "85%",
    wind: "12 km/h",
    icon: "fas fa-umbrella-beach",
    bg: "https://images.unsplash.com/photo-1524338198850-8a2ff63aaceb?auto=format&fit=crop&q=80&w=1200",
    hi: 33,
    lo: 25,
  },
  malindi: {
    city: "Malindi, KE",
    temp: 33,
    desc: "Bright Sun",
    humidity: "70%",
    wind: "14 km/h",
    icon: "fas fa-sun",
    bg: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?auto=format&fit=crop&q=80&w=1200",
    hi: 35,
    lo: 27,
  },
  nyeri: {
    city: "Nyeri, KE",
    temp: 19,
    desc: "Mist & Cold",
    humidity: "65%",
    wind: "10 km/h",
    icon: "fas fa-smog",
    bg: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200",
    hi: 21,
    lo: 9,
  },

  // --- GLOBAL CITIES ---
  tokyo: {
    city: "Tokyo, JP",
    temp: 12,
    desc: "Modern Glow",
    humidity: "40%",
    wind: "15 km/h",
    icon: "fas fa-sun",
    bg: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1200",
    hi: 14,
    lo: 4,
  },
  paris: {
    city: "Paris, FR",
    temp: 9,
    desc: "Winter Chill",
    humidity: "90%",
    wind: "20 km/h",
    icon: "fas fa-thermometer-empty",
    bg: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200",
    hi: 11,
    lo: 6,
  },
  dubai: {
    city: "Dubai, AE",
    temp: 35,
    desc: "Desert Sky",
    humidity: "20%",
    wind: "25 km/h",
    icon: "fas fa-sun",
    bg: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
    hi: 38,
    lo: 28,
  },
  london: {
    city: "London, UK",
    temp: 14,
    desc: "Drizzle",
    humidity: "82%",
    wind: "25 km/h",
    icon: "fas fa-cloud-showers-heavy",
    bg: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1200",
    hi: 16,
    lo: 11,
  },
  "new york": {
    city: "New York, US",
    temp: 18,
    desc: "Manhattan Sky",
    humidity: "55%",
    wind: "18 km/h",
    icon: "fas fa-cloud-sun",
    bg: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=1200",
    hi: 21,
    lo: 12,
  },
  sydney: {
    city: "Sydney, AU",
    temp: 26,
    desc: "Ocean View",
    humidity: "60%",
    wind: "20 km/h",
    icon: "fas fa-sun",
    bg: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=1200",
    hi: 28,
    lo: 20,
  },
  cairo: {
    city: "Cairo, EG",
    temp: 22,
    desc: "Ancient Dust",
    humidity: "35%",
    wind: "15 km/h",
    icon: "fas fa-sun",
    bg: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80&w=1200",
    hi: 25,
    lo: 14,
  },
  "cape town": {
    city: "Cape Town, ZA",
    temp: 25,
    desc: "Table Mountain",
    humidity: "50%",
    wind: "30 km/h",
    icon: "fas fa-wind",
    bg: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=1200",
    hi: 27,
    lo: 18,
  },
  moscow: {
    city: "Moscow, RU",
    temp: -5,
    desc: "Icy Cold",
    humidity: "85%",
    wind: "15 km/h",
    icon: "fas fa-snowflake",
    bg: "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&q=80&w=1200",
    hi: -2,
    lo: -10,
  },
};

// --- DOM ELEMENTS ---
const searchInput = document.getElementById("city-search");
const searchBtn = document.getElementById("search-btn");
const cityDisplay = document.getElementById("current-city");
const tempDisplay = document.getElementById("main-temp");
const descDisplay = document.getElementById("weather-description");
const humDisplay = document.getElementById("stat-humidity");
const windDisplay = document.getElementById("stat-wind");
const weatherIcon = document.getElementById("main-weather-icon");
const body = document.body;

// --- FALLBACK BACKGROUND ---
const DEFAULT_BG =
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200";

// --- FUNCTIONS ---

function updateWeather(locationKey) {
  const data = locations[locationKey.toLowerCase()];

  if (data) {
    // 1. Update text content
    cityDisplay.innerText = data.city;
    tempDisplay.innerText = data.temp;
    descDisplay.innerText = data.desc;
    humDisplay.innerText = data.humidity;
    windDisplay.innerText = data.wind;

    // 2. Update FontAwesome Icon
    weatherIcon.className = data.icon;

    // 3. Robust Background Update with Fallback
    const newBg = `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.3)), url('${data.bg}')`;

    // Create a temporary image to check if the new background exists
    const imgTester = new Image();
    imgTester.src = data.bg;

    imgTester.onload = () => {
      body.style.backgroundImage = newBg;
    };

    imgTester.onerror = () => {
      console.warn(
        `Background for ${data.city} failed to load. Using fallback.`,
      );
      body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url('${DEFAULT_BG}')`;
    };

    // Clear search
    searchInput.value = "";
  } else {
    alert("City not found! Try: Nairobi, Mombasa, Lamu, Paris, or Sydney");
  }
}

// --- INTERACTION ---

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) updateWeather(city);
});

// Allow "Enter" key to search
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    if (city) updateWeather(city);
  }
});

// Initialize with Nairobi
updateWeather("nairobi");
