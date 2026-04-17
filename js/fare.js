// ============================================================
// fare.js — Fare Calculator for UrbanLine
// Pricing based on Ola/Uber/Rapido standards for MP cities
// ============================================================

const FARE_CONFIG = {
  "Bus": {
    icon: "🚌",
    label: "City Bus",
    color: "#00B894",
    baseFare: 10,
    perKm: 5,
    minFare: 10,
    maxFare: null,
    description: "Affordable city bus — stops at major hubs",
    tag: "Cheapest",
    tagColor: "#00B894",
    capacity: "Seat available",
    eta_multiplier: 1.3  // buses slower due to stops
  },
  "Auto": {
    icon: "🛺",
    label: "Auto Rickshaw",
    color: "#FDCB6E",
    baseFare: 25,
    perKm: 12,
    minFare: 25,
    maxFare: null,
    description: "Classic auto ride — flexible stops",
    tag: "Popular",
    tagColor: "#FDCB6E",
    capacity: "3 seats",
    eta_multiplier: 1.0
  },
  "Bike": {
    icon: "🏍️",
    label: "Bike Taxi",
    color: "#A29BFE",
    baseFare: 20,
    perKm: 8,
    minFare: 20,
    maxFare: null,
    description: "Fastest in traffic — 1 passenger only",
    tag: "Fastest",
    tagColor: "#A29BFE",
    capacity: "1 passenger",
    eta_multiplier: 0.7  // bikes beat traffic
  },
  "Cab": {
    icon: "🚕",
    label: "Economy Cab",
    color: "#74B9FF",
    baseFare: 40,
    perKm: 15,
    minFare: 40,
    maxFare: null,
    description: "AC cab — comfortable everyday ride",
    tag: "Balanced",
    tagColor: "#74B9FF",
    capacity: "4 seats",
    eta_multiplier: 0.85
  },
  "Premium Cab": {
    icon: "🚗",
    label: "Premium Cab",
    color: "#FD79A8",
    baseFare: 70,
    perKm: 22,
    minFare: 70,
    maxFare: null,
    description: "Sedan/Executive — leather seats, AC",
    tag: "Premium",
    tagColor: "#FD79A8",
    capacity: "4 seats",
    eta_multiplier: 0.8
  },
  "SUV": {
    icon: "🚙",
    label: "SUV / XL",
    color: "#E17055",
    baseFare: 100,
    perKm: 28,
    minFare: 100,
    maxFare: null,
    description: "Large SUV — perfect for groups or luggage",
    tag: "Group Ride",
    tagColor: "#E17055",
    capacity: "6 seats",
    eta_multiplier: 0.82
  },
  "Connect": {
    icon: "📦", label: "Package Delivery", color: "#000",
    baseFare: 30, perKm: 12, minFare: 30, maxFare: null,
    description: "Send packages door-to-door (max 5kg)",
    tag: "Same Day", tagColor: "#000", capacity: "1 Package", eta_multiplier: 0.9
  },
  "Intercity Cab": {
    icon: "🚗", label: "Intercity Cab", color: "#000",
    baseFare: 500, perKm: 11, minFare: 1000, maxFare: null,
    description: "Outstation AC Cab",
    tag: "Outstation", tagColor: "#000", capacity: "4 seats", eta_multiplier: 1.0
  },
  "Intercity Premium": {
    icon: "🚙", label: "Intercity Premium", color: "#000",
    baseFare: 700, perKm: 15, minFare: 1500, maxFare: null,
    description: "Spacious Sedan for outstation",
    tag: "Comfort", tagColor: "#000", capacity: "4 seats", eta_multiplier: 0.85
  },
  "Intercity SUV": {
    icon: "🚐", label: "Intercity SUV", color: "#000",
    baseFare: 1000, perKm: 20, minFare: 2000, maxFare: null,
    description: "Large SUV for families outstation",
    tag: "Group", tagColor: "#000", capacity: "6 seats", eta_multiplier: 0.9
  },
  "Rent Bike": {
    icon: "🏍️", label: "Rental Bike", color: "#000",
    baseFare: 150, perKm: 0, minFare: 150, maxFare: null,
    description: "Hourly rented bike",
    tag: "Flexible", tagColor: "#000", capacity: "1 passenger", eta_multiplier: 1.0
  },
  "Rent Cab": {
    icon: "🚕", label: "Rental Cab", color: "#000",
    baseFare: 300, perKm: 0, minFare: 300, maxFare: null,
    description: "Hourly rented cab with driver",
    tag: "Flexible", tagColor: "#000", capacity: "4 seats", eta_multiplier: 1.0
  }
};

/**
 * Calculate fare for a specific mode and distance
 * @param {string} mode - Transport mode key
 * @param {number} distanceKm - Distance in kilometers
 * @returns {number} - Fare in INR
 */
function calculateFare(mode, distanceKm) {
  const config = FARE_CONFIG[mode];
  if (!config) return 0;
  const fare = config.baseFare + (distanceKm * config.perKm);
  return Math.max(config.minFare, Math.ceil(fare));
}

/**
 * Get fare breakdown for all modes
 * @param {number} distanceKm
 * @param {number} baseTimeMin — base BFS travel time in minutes
 * @returns {Array} sorted array of fare options
 */
function getAllFares(distanceKm, baseTimeMin) {
  return Object.entries(FARE_CONFIG).map(([mode, config]) => {
    const fare = calculateFare(mode, distanceKm);
    const eta = Math.ceil(baseTimeMin * config.eta_multiplier);
    return {
      mode,
      ...config,
      fare,
      eta,
      distanceKm: parseFloat(distanceKm.toFixed(1))
    };
  });
}

/**
 * Get cheapest mode
 */
function getCheapestMode(distanceKm) {
  const fares = getAllFares(distanceKm, 30);
  return fares.reduce((min, cur) => cur.fare < min.fare ? cur : min);
}

/**
 * Get fastest mode
 */
function getFastestMode(distanceKm) {
  const fares = getAllFares(distanceKm, 30);
  return fares.reduce((min, cur) => cur.eta < min.eta ? cur : min);
}

/**
 * Apply offer discount
 */
function applyDiscount(fare, code) {
  const OFFERS = {
    "FIRST50": 0.50,
    "URBAN20": 0.20,
    "RIDE10":  0.10
  };
  const discount = OFFERS[code.toUpperCase()];
  if (discount) return Math.ceil(fare * (1 - discount));
  return fare;
}
