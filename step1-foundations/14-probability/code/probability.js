// Lesson 14: Probability, in JavaScript. Run: node probability.js
// The birthday problem: how many people before two probably share a birthday?
// Exact: P(all different) = 365/365 × 364/365 × … ; P(shared) = 1 − that.
function exact(n) {
  let allDiff = 1;
  for (let k = 0; k < n; k++) allDiff *= (365 - k) / 365;
  return 1 - allDiff;
}
function simulate(n, trials = 20000) {
  let hits = 0;
  for (let t = 0; t < trials; t++) {
    const seen = new Set();
    for (let i = 0; i < n; i++) {
      const b = Math.floor(Math.random() * 365);
      if (seen.has(b)) { hits++; break; }
      seen.add(b);
    }
  }
  return hits / trials;
}
for (const n of [5, 10, 23, 30, 50, 70]) {
  console.log(`${String(n).padStart(2)} people: exact ${exact(n).toFixed(4)}, simulated ${simulate(n).toFixed(4)}`);
}
