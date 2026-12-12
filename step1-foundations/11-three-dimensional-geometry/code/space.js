// Lesson 11: 3D geometry, in JavaScript. Run: node space.js
// How does a 3D game draw a point on a flat screen? Rotate, then project.
const rotY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rotX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const project = ([x, y, z], d = 5) => [x * d / (z + d), y * d / (z + d)];   // perspective: far things shrink

// The 8 corners of a cube centred at the origin
const cube = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) cube.push([x, y, z]);

const W = 41, H = 21, screen = Array.from({ length: H }, () => Array(W).fill(" "));
for (const p of cube) {
  const [sx, sy] = project(rotX(rotY(p, 0.6), 0.4));
  const col = Math.round(W / 2 + sx * 12), row = Math.round(H / 2 - sy * 6);
  screen[row][col] = "●";
}
console.log(screen.map(r => r.join("")).join("\n"));

// Distance in 3D: nearest drone to a delivery point
const drones = { A: [2, 5, 1], B: [-3, 1, 4], C: [6, -2, 2] }, target = [1, 0, 0];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
for (const [k, p] of Object.entries(drones)) console.log(`drone ${k}: ${dist(p, target).toFixed(2)} km`);
