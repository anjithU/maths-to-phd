// Lesson 10: Conic sections, in JavaScript. Run: node conics.js
// Simulate a planet pulled by the Sun (gravity ∝ 1/r²). The orbit comes out as an ellipse,
// which is exactly what Newton proved from Kepler's laws.
let [x, y, vx, vy] = [1, 0, 0, 1.2];        // position and velocity (units where GM = 1)
const dt = 0.0005;
let minR = Infinity, maxR = 0;
for (let step = 0; step < 40000; step++) {
  const r = Math.hypot(x, y), a = -1 / (r * r * r);
  vx += a * x * dt; vy += a * y * dt;          // update velocity from gravity
  x += vx * dt; y += vy * dt;                  // then position
  minR = Math.min(minR, r); maxR = Math.max(maxR, r);
}
const semiMajor = (minR + maxR) / 2, e = (maxR - minR) / (maxR + minR);
console.log(`perihelion ${minR.toFixed(4)}, aphelion ${maxR.toFixed(4)}`);
console.log(`semi-major axis ${semiMajor.toFixed(4)}, eccentricity ${e.toFixed(4)}`);
// Theory for this start: e = v²r/GM − 1 = 1.44 − 1 = 0.44
console.log("theory says e = 0.44");
