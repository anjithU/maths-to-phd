// Step 2, Lesson 12: the simplex method, which walks from corner to corner
// uphill, for problems with more than two variables.
// Maximise c·x subject to Ax <= b, x >= 0 (with b >= 0).

function simplex(c, A, b) {
  const m = A.length, n = c.length;
  // tableau rows: [A | I | b], last row: [−c | 0 | 0]
  const T = A.map((row, i) => [...row, ...Array.from({length: m}, (_, j) => +(i === j)), b[i]]);
  T.push([...c.map(v => -v), ...Array(m).fill(0), 0]);
  const basis = Array.from({length: m}, (_, i) => n + i);
  for (let step = 1; step < 50; step++) {
    const z = T[m];
    let col = z.slice(0, -1).reduce((best, v, j) => (v < z[best] ? j : best), 0);
    if (z[col] >= -1e-12) break; // no improving direction: optimal
    let row = -1, ratio = Infinity;
    for (let i = 0; i < m; i++) if (T[i][col] > 1e-12 && T[i].at(-1) / T[i][col] < ratio) { ratio = T[i].at(-1) / T[i][col]; row = i; }
    if (row < 0) return {unbounded: true};
    const p = T[row][col];
    T[row] = T[row].map(v => v / p);
    for (let i = 0; i <= m; i++) if (i !== row) { const f = T[i][col]; T[i] = T[i].map((v, j) => v - f * T[row][j]); }
    basis[row] = col;
    console.log(`  step ${step}: bring in x${col + 1}, objective now ${T[m].at(-1).toFixed(2)}`);
  }
  const x = Array(n).fill(0);
  basis.forEach((v, i) => { if (v < n) x[v] = T[i].at(-1); });
  return {x, z: T[m].at(-1)};
}

// A bakery makes bread, cakes and cookies (batches).
// Flour: 2B + 3C + 1K <= 100 kg; oven hours: 1B + 2C + 1K <= 60; decorating: 0B + 2C + 1K <= 40
// Profit per batch: ₹500, ₹900, ₹400
console.log('Bakery: maximise 500B + 900C + 400K');
const r = simplex([500, 900, 400], [[2, 3, 1], [1, 2, 1], [0, 2, 1]], [100, 60, 40]);
console.log(`  best: bread ${r.x[0].toFixed(2)}, cake ${r.x[1].toFixed(2)}, cookies ${r.x[2].toFixed(2)} batches, profit ₹${r.z.toFixed(2)}`);

console.log('\nThe furniture problem from the Python file, for comparison:');
const f = simplex([300, 200], [[2, 1], [1, 2]], [40, 50]);
console.log(`  tables ${f.x[0]}, chairs ${f.x[1]}, profit ₹${f.z}`);
