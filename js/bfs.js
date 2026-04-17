// ============================================================
// bfs.js — BFS & Dijkstra routing algorithms
// BFS: shortest path by hops (fewest stops)
// Dijkstra: shortest path by distance (KM)
// ============================================================

/**
 * BFS — finds shortest path by number of stops
 * Returns { path: [...], totalDistance: float }
 */
function bfsShortestPath(graph, start, end) {
  if (start === end) return { path: [start], totalDistance: 0 };

  const visited = new Set([start]);
  // Each queue item: [currentNode, pathSoFar, distanceSoFar]
  const queue = [[start, [start], 0]];

  while (queue.length > 0) {
    const [current, path, dist] = queue.shift();

    const neighbors = graph[current] || [];
    for (const [neighbor, edgeDist] of neighbors) {
      if (!visited.has(neighbor)) {
        const newPath = [...path, neighbor];
        const newDist = dist + edgeDist;

        if (neighbor === end) {
          return { path: newPath, totalDistance: parseFloat(newDist.toFixed(2)) };
        }

        visited.add(neighbor);
        queue.push([neighbor, newPath, newDist]);
      }
    }
  }

  return null; // No path found
}

/**
 * Dijkstra — finds shortest path by total distance (KM)
 * Returns { path: [...], totalDistance: float }
 */
function dijkstraShortestPath(graph, start, end) {
  if (start === end) return { path: [start], totalDistance: 0 };

  // Priority queue simulation using sorted array: [dist, node, path]
  const pq = [[0, start, [start]]];
  const visited = new Set();
  const distances = {};
  distances[start] = 0;

  while (pq.length > 0) {
    // Sort by distance (min first)
    pq.sort((a, b) => a[0] - b[0]);
    const [dist, current, path] = pq.shift();

    if (visited.has(current)) continue;
    visited.add(current);

    if (current === end) {
      return { path, totalDistance: parseFloat(dist.toFixed(2)) };
    }

    const neighbors = graph[current] || [];
    for (const [neighbor, edgeDist] of neighbors) {
      if (!visited.has(neighbor)) {
        const newDist = dist + edgeDist;
        if (distances[neighbor] === undefined || newDist < distances[neighbor]) {
          distances[neighbor] = newDist;
          pq.push([newDist, neighbor, [...path, neighbor]]);
        }
      }
    }
  }

  return null; // No path found
}

/**
 * Get route details including all node coordinates
 */
function getRouteWithCoords(path, locations) {
  return path.map(name => ({
    name,
    lat: locations[name]?.lat,
    lng: locations[name]?.lng
  }));
}

/**
 * Estimate travel time in minutes based on mode
 */
function estimateTravelTime(distanceKm, mode) {
  const SPEED_KMH = {
    "Bus":         22,
    "Auto":        28,
    "Bike":        35,
    "Cab":         38,
    "Premium Cab": 42,
    "SUV":         40
  };
  const speed = SPEED_KMH[mode] || 30;
  const minutes = (distanceKm / speed) * 60;
  return Math.ceil(minutes);
}
