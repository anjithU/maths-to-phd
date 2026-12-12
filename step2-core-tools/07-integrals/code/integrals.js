// Step 2, Lesson 7: distance from a speedometer log.
// A car logs its speed (km/h) every 10 seconds. Distance = ∫ v dt,
// estimated with the trapezium rule on the readings.

const log = [0, 18, 34, 47, 55, 60, 62, 60, 52, 40, 30, 30, 32, 20, 6, 0]; // every 10 s
const dt = 10 / 3600; // hours
let dist = 0;
const running = [0];
for (let i = 1; i < log.length; i++) {
  dist += (log[i - 1] + log[i]) / 2 * dt;
  running.push(dist);
}
log.forEach((v, i) => console.log(`t = ${String(i * 10).padStart(3)} s  speed ${String(v).padStart(2)} km/h  ${'█'.repeat(Math.round(v / 3)).padEnd(21)} distance so far ${(running[i] * 1000).toFixed(0)} m`));
console.log(`Total: ${(dist * 1000).toFixed(0)} m in ${(log.length - 1) * 10} s, average ${(dist / ((log.length - 1) * dt)).toFixed(1)} km/h`);

// The fundamental theorem backwards: the derivative of the distance is the speed.
const i = 5;
console.log(`Speed from distance at t = ${i * 10} s ≈ ${(((running[i + 1] - running[i - 1]) / (2 * dt))).toFixed(1)} km/h (logged ${log[i]})`);
