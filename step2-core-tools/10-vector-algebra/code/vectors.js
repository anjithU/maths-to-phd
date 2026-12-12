// Step 2, Lesson 10: flying in a crosswind. Ground velocity = air velocity + wind.
// Pilots solve this with vectors to choose a heading.

const deg = Math.PI / 180;
const fromBearing = (speed, bearing) => [speed * Math.sin(bearing * deg), speed * Math.cos(bearing * deg)]; // [east, north]
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const len = v => Math.hypot(...v);
const bearingOf = v => (Math.atan2(v[0], v[1]) / deg + 360) % 360;

const airspeed = 450, wind = fromBearing(60, 90); // 60 km/h wind blowing towards the east
console.log('Point the nose due north (bearing 0°):');
const g = add(fromBearing(airspeed, 0), wind);
console.log(`  ground speed ${len(g).toFixed(1)} km/h on bearing ${bearingOf(g).toFixed(2)}°, drifting east`);

// To actually travel due north the east components must cancel: 450 sin θ + 60 = 0
const theta = Math.asin(-60 / airspeed) / deg;
const g2 = add(fromBearing(airspeed, theta), wind);
console.log(`Head ${(-theta).toFixed(2)}° west of north (bearing ${(360 + theta).toFixed(2)}°):`);
console.log(`  ground velocity (${g2.map(v => v.toFixed(2)).join(', ')}), so due north at ${len(g2).toFixed(1)} km/h`);
console.log(`Delhi to Chandigarh (about 240 km due north) takes ${(240 / len(g2) * 60).toFixed(1)} minutes`);

// Work done = F · d: pulling a suitcase 50 m with 40 N at 30° to the ground
const F = [40 * Math.cos(30 * deg), 40 * Math.sin(30 * deg)], d = [50, 0];
console.log(`Work pulling the suitcase: F·d = ${(F[0] * d[0] + F[1] * d[1]).toFixed(1)} J`);
