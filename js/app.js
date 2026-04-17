// ============================================================
// app.js — UrbanLine Shared State & Utilities
// ============================================================

// ── Session State ──────────────────────────────────────────
const App = {
  // Persisted via sessionStorage
  get user()      { return JSON.parse(sessionStorage.getItem('ul_user') || 'null'); },
  set user(v)     { sessionStorage.setItem('ul_user', JSON.stringify(v)); },
  get booking()   { return JSON.parse(sessionStorage.getItem('ul_booking') || 'null'); },
  set booking(v)  { sessionStorage.setItem('ul_booking', JSON.stringify(v)); },
  get trip()      { return JSON.parse(sessionStorage.getItem('ul_trip') || 'null'); },
  set trip(v)     { sessionStorage.setItem('ul_trip', JSON.stringify(v)); },

  clearSession() {
    sessionStorage.removeItem('ul_booking');
    sessionStorage.removeItem('ul_trip');
  }
};

// ── Guard — redirect to landing page if not logged in ───────
function requireAuth() {
  if (!App.user) {
    window.location.href = 'landing.html';
  }
}

// ── Mock Driver Database ───────────────────────────────────
const DRIVERS = [
  { id: 1, name: "Rajesh Kumar",    phone: "9826XXXXXX", rating: 4.8, rides: 1240,
    avatar: "👨‍✈️", vehicle: "Maruti Swift Dzire", plate: "MP07 CA 4521", color: "White" },
  { id: 2, name: "Anita Sharma",    phone: "9753XXXXXX", rating: 4.9, rides: 876,
    avatar: "👩‍✈️", vehicle: "Tata Indica",        plate: "MP07 AB 8832", color: "Silver" },
  { id: 3, name: "Suresh Yadav",    phone: "9981XXXXXX", rating: 4.6, rides: 2051,
    avatar: "👨‍✈️", vehicle: "Hero Splendor Pro",  plate: "MP07 BK 1190", color: "Black" },
  { id: 4, name: "Priya Tiwari",    phone: "9630XXXXXX", rating: 4.7, rides: 654,
    avatar: "👩‍✈️", vehicle: "Bajaj RE Auto",     plate: "MP07 TR 3341", color: "Yellow" },
  { id: 5, name: "Mohit Jain",      phone: "9425XXXXXX", rating: 4.9, rides: 3102,
    avatar: "👨‍✈️", vehicle: "Toyota Innova",     plate: "MP07 JK 7723", color: "White" },
  { id: 6, name: "Kavita Dubey",    phone: "7880XXXXXX", rating: 4.8, rides: 920,
    avatar: "👩‍✈️", vehicle: "Honda City",        plate: "MP07 HC 5554", color: "Blue" }
];

const MODE_DRIVER_MAP = {
  "Bus":         null,   // Public bus — no driver assignment
  "Bike":        DRIVERS[2],
  "Auto":        DRIVERS[3],
  "Cab":         DRIVERS[0],
  "Premium Cab": DRIVERS[5],
  "SUV":         DRIVERS[4]
};

function getDriverForMode(mode) {
  return MODE_DRIVER_MAP[mode] || DRIVERS[Math.floor(Math.random() * DRIVERS.length)];
}

// ── Offers ─────────────────────────────────────────────────
const OFFERS = [
  { code: "FIRST50", title: "🎉 50% OFF your First Ride!", desc: "New users get flat 50% off. Use code FIRST50", color: "#6C3BFF" },
  { code: "URBAN20", title: "🏙️ UrbanLine Special — 20% OFF", desc: "Every Monday & Wednesday. Code: URBAN20", color: "#FF6B35" },
  { code: "RIDE10",  title: "🔥 Weekend Saver — ₹10 OFF",   desc: "Valid Sat & Sun on all rides. Code: RIDE10", color: "#00B894" },
  { code: "REFER25", title: "👫 Refer a Friend — ₹25 Credit", desc: "Earn credits for every friend you refer!", color: "#A29BFE" }
];

// ── Utility Functions ──────────────────────────────────────
function formatTime(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

function formatCurrency(amount) {
  return `₹${amount}`;
}

function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `ul-toast ul-toast--${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('ul-toast--show'));
  setTimeout(() => {
    el.classList.remove('ul-toast--show');
    setTimeout(() => el.remove(), 400);
  }, 3000);
}

function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// ── Date/Time helpers ──────────────────────────────────────
function getNowIST() {
  return new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
}

function setMinDateToday(inputEl) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth() + 1).padStart(2, '0');
  const dd   = String(today.getDate()).padStart(2, '0');
  inputEl.min = `${yyyy}-${mm}-${dd}`;
  inputEl.value= `${yyyy}-${mm}-${dd}`;
}
