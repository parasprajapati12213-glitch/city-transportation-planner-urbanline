// ============================================================
// graph.js — Gwalior City Transport Graph
// Nodes = locations, Edges = roads with distance in KM
// Coordinates are accurate lat/long from OpenStreetMap
// ============================================================

const LOCATIONS = {
  "Gwalior Fort":           { lat: 26.2351, lng: 78.1706, area: "Heritage" },
  "Gwalior Railway Station":{ lat: 26.2189, lng: 78.1728, area: "Padav" },
  "Padav Bus Stop":         { lat: 26.2124, lng: 78.1772, area: "Padav" },
  "Phool Bagh":             { lat: 26.2175, lng: 78.1841, area: "Central" },
  "City Centre":            { lat: 26.2086, lng: 78.1886, area: "Central" },
  "Lashkar":                { lat: 26.2005, lng: 78.1692, area: "Lashkar" },
  "Maharaj Bada":           { lat: 26.2132, lng: 78.1839, area: "Central" },
  "Morar":                  { lat: 26.2273, lng: 78.2208, area: "Morar" },
  "Thatipur":               { lat: 26.2237, lng: 78.2012, area: "East" },
  "Gole Ka Mandir":         { lat: 26.2319, lng: 78.2118, area: "North-East" },
  "University Road":        { lat: 26.2260, lng: 78.1950, area: "North" },
  "ITM University":         { lat: 26.2356, lng: 78.1990, area: "North" },
  "Roop Singh Stadium":     { lat: 26.2041, lng: 78.1906, area: "Central" },
  "Hazira":                 { lat: 26.2285, lng: 78.1769, area: "Heritage" },
  "Gwalior Bus Stand":      { lat: 26.2150, lng: 78.1861, area: "Central" },
  "Tansen Tomb":            { lat: 26.2202, lng: 78.1739, area: "Heritage" },
  "Gandhi Road":            { lat: 26.2095, lng: 78.1801, area: "Central" },
  "Kampu":                  { lat: 26.2020, lng: 78.2010, area: "East" },
  "Murar Cantt":            { lat: 26.2340, lng: 78.2175, area: "Morar" },
  "Janak Ganj":             { lat: 26.2066, lng: 78.1925, area: "Central" },
  "Jai Vilas Palace":       { lat: 26.2131, lng: 78.1868, area: "Heritage" },
  "Dabra Road":             { lat: 26.2000, lng: 78.2100, area: "South-East" },
  "Basoda Stand":           { lat: 26.2210, lng: 78.1815, area: "Central" },
  "Gwaltoli":               { lat: 26.2170, lng: 78.1764, area: "Padav" },
  "Cancer Hospital":        { lat: 26.1950, lng: 78.1980, area: "Hospital" },
  "ABV-IIITM":              { lat: 26.2500, lng: 78.1740, area: "North" },
  "Scindia School":         { lat: 26.2320, lng: 78.1660, area: "Heritage" },
  "High Court":             { lat: 26.2100, lng: 78.1820, area: "Central" },
  "DD Mall":                { lat: 26.2150, lng: 78.1800, area: "Central" },
  "Gwalior Airport":        { lat: 26.2934, lng: 78.2278, area: "Maharajpura" }
};

// Adjacency list: [to, distanceKM]
const GRAPH = {
  "Gwalior Fort": [
    ["Scindia School", 0.77], ["Hazira", 1.3], ["ABV-IIITM", 2.28], ["Gwalior Railway Station", 2.45]
  ],
  "Gwalior Railway Station": [
    ["Tansen Tomb", 0.25], ["Gwaltoli", 0.56], ["Gwalior Fort", 2.45], ["Phool Bagh", 1.54], ["Maharaj Bada", 1.72], ["Gole Ka Mandir", 5.6], ["Roop Singh Stadium", 3.27], ["Murar Cantt", 6.43], ["Dabra Road", 5.76], ["Cancer Hospital", 4.94], ["High Court", 1.82]
  ],
  "Padav Bus Stop": [
    ["DD Mall", 0.54], ["Gandhi Road", 0.58], ["Lashkar", 2.09]
  ],
  "Phool Bagh": [
    ["Gwalior Bus Stand", 0.46], ["Basoda Stand", 0.63], ["Gwalior Railway Station", 1.54]
  ],
  "City Centre": [
    ["Janak Ganj", 0.61], ["Jai Vilas Palace", 0.72], ["Roop Singh Stadium", 0.73]
  ],
  "Lashkar": [
    ["Gandhi Road", 2.0], ["Padav Bus Stop", 2.09]
  ],
  "Maharaj Bada": [
    ["Jai Vilas Palace", 0.39], ["Gwalior Bus Stand", 0.4], ["High Court", 0.54], ["Gwalior Railway Station", 1.72]
  ],
  "Morar": [
    ["Murar Cantt", 1.1], ["Gole Ka Mandir", 1.39]
  ],
  "Thatipur": [
    ["University Road", 0.9], ["ITM University", 1.81]
  ],
  "Gole Ka Mandir": [
    ["Morar", 1.39], ["Murar Cantt", 0.83], ["Gwalior Airport", 9.48], ["Gwalior Railway Station", 5.6]
  ],
  "University Road": [
    ["Thatipur", 0.9], ["ITM University", 1.54]
  ],
  "ITM University": [
    ["Thatipur", 1.81], ["University Road", 1.54]
  ],
  "Roop Singh Stadium": [
    ["Janak Ganj", 0.45], ["City Centre", 0.73], ["Cancer Hospital", 1.69], ["Gwalior Railway Station", 3.27]
  ],
  "Hazira": [
    ["Gwalior Fort", 1.3], ["Basoda Stand", 1.29], ["Scindia School", 1.56]
  ],
  "Gwalior Bus Stand": [
    ["Phool Bagh", 0.46], ["Maharaj Bada", 0.4], ["Jai Vilas Palace", 0.3]
  ],
  "Tansen Tomb": [
    ["Gwalior Railway Station", 0.25], ["Gwaltoli", 0.59]
  ],
  "Gandhi Road": [
    ["Padav Bus Stop", 0.58], ["Lashkar", 2.0], ["High Court", 0.27]
  ],
  "Kampu": [
    ["Cancer Hospital", 1.13], ["Dabra Road", 1.25]
  ],
  "Murar Cantt": [
    ["Morar", 1.1], ["Gole Ka Mandir", 0.83], ["Gwalior Airport", 9.02], ["Gwalior Railway Station", 6.43]
  ],
  "Janak Ganj": [
    ["City Centre", 0.61], ["Roop Singh Stadium", 0.45]
  ],
  "Jai Vilas Palace": [
    ["City Centre", 0.72], ["Maharaj Bada", 0.39], ["Gwalior Bus Stand", 0.3]
  ],
  "Dabra Road": [
    ["Kampu", 1.25], ["Cancer Hospital", 1.78], ["Gwalior Railway Station", 5.76]
  ],
  "Basoda Stand": [
    ["Phool Bagh", 0.63], ["Hazira", 1.29], ["Gwaltoli", 0.91]
  ],
  "Gwaltoli": [
    ["Gwalior Railway Station", 0.56], ["Tansen Tomb", 0.59], ["Basoda Stand", 0.91], ["DD Mall", 0.57]
  ],
  "Cancer Hospital": [
    ["Kampu", 1.13], ["Dabra Road", 1.78], ["Roop Singh Stadium", 1.69], ["Gwalior Railway Station", 4.94]
  ],
  "ABV-IIITM": [
    ["Gwalior Fort", 2.28], ["Scindia School", 2.91]
  ],
  "Scindia School": [
    ["Gwalior Fort", 0.77], ["ABV-IIITM", 2.91], ["Hazira", 1.56]
  ],
  "High Court": [
    ["Gandhi Road", 0.27], ["Maharaj Bada", 0.54], ["Gwalior Railway Station", 1.82]
  ],
  "DD Mall": [
    ["Padav Bus Stop", 0.54], ["Gwaltoli", 0.57]
  ],
  "Gwalior Airport": [
    ["Murar Cantt", 9.02], ["Gole Ka Mandir", 9.48]
  ],
};

// Get all location names for dropdowns
function getLocationNames() {
  return Object.keys(LOCATIONS).sort();
}

// Get coordinates for a location
function getCoords(name) {
  return LOCATIONS[name] || null;
}

// Client-Side Algorithm (Fallback / Main)
class PriorityQueue {
  constructor() { this.items = []; }
  enqueue(element, priority) {
    let qElement = { element, priority };
    let added = false;
    for (let i = 0; i < this.items.length; i++) {
      if (qElement.priority < this.items[i].priority) {
        this.items.splice(i, 0, qElement); added = true; break;
      }
    }
    if (!added) { this.items.push(qElement); }
  }
  dequeue() { return this.items.shift(); }
  isEmpty() { return this.items.length === 0; }
}

function runDijkstra(start, end) {
  let distances = {};
  let prev = {};
  let pq = new PriorityQueue();
  
  for (let vertex in GRAPH) {
    distances[vertex] = Infinity;
    prev[vertex] = null;
  }
  distances[start] = 0;
  pq.enqueue(start, 0);

  while (!pq.isEmpty()) {
    let currNode = pq.dequeue().element;
    if (currNode === end) break;
    if (!GRAPH[currNode]) continue;

    for (let neighbor of GRAPH[currNode]) {
      let neighborName = neighbor[0];
      let weight = neighbor[1];
      let alt = distances[currNode] + weight;
      if (distances[neighborName] === undefined) distances[neighborName] = Infinity;
      if (alt < distances[neighborName]) {
        distances[neighborName] = alt;
        prev[neighborName] = currNode;
        pq.enqueue(neighborName, alt);
      }
    }
  }

  let pathNames = [];
  let curr = end;
  while (curr) {
    pathNames.unshift(curr);
    curr = prev[curr];
  }
  
  if (distances[end] === Infinity || pathNames[0] !== start) {
    return { error: "No path" };
  }

  let pathCoords = pathNames.map(name => {
    return { lat: LOCATIONS[name].lat, lng: LOCATIONS[name].lng };
  });

  const traffic_levels = ["Light", "Moderate", "Heavy"];
  const multipliers = [1.0, 1.3, 1.8];
  const t = Math.floor(Math.random() * 3);

  return { 
    distance: distances[end], 
    path_names: pathNames, 
    path_coords: pathCoords,
    traffic_level: traffic_levels[t],
    traffic_multiplier: multipliers[t]
  };
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { LOCATIONS, GRAPH, getLocationNames, getCoords, runDijkstra };
}
