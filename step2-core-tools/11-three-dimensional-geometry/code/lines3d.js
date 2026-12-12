// Step 2, Lesson 11: air traffic control. Two planes fly straight lines.
// How close do their paths come, and do the planes themselves come close?

const sub = (a, b) => a.map((x, i) => x - b[i]);
const add = (a, b) => a.map((x, i) => x + b[i]);
const mul = (a, k) => a.map(x => x * k);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => Math.hypot(...a);

// positions in km at t = 0 (east, north, height) and velocities in km per minute
const p1 = [0, 0, 10], v1 = [8, 6, 0];
const p2 = [60, -10, 11], v2 = [-2, 9, -0.05];

// Distance between the two path lines (not caring about timing)
const c = cross(v1, v2);
console.log(`Closest approach of the paths: ${(Math.abs(dot(sub(p2, p1), c)) / norm(c)).toFixed(3)} km`);

// Closest approach of the planes themselves: minimise |w + t u| with w = p2 − p1, u = v2 − v1
const w = sub(p2, p1), u = sub(v2, v1);
const t = Math.max(0, -dot(w, u) / dot(u, u));
const gap = norm(add(w, mul(u, t)));
console.log(`Closest approach of the planes: ${gap.toFixed(3)} km at t = ${t.toFixed(2)} minutes`);
console.log(gap < 9.26 ? 'Warning: closer than 5 nautical miles. Change course.' : 'Safe separation.');
const ang = Math.acos(Math.abs(dot(v1, v2)) / (norm(v1) * norm(v2))) * 180 / Math.PI;
console.log(`Angle between the flight paths: ${ang.toFixed(1)}°`);
