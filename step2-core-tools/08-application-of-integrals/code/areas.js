// Step 2, Lesson 8: the Gini coefficient, an area that measures inequality.
// The Lorenz curve L(p) is the share of all income earned by the poorest
// fraction p of people. Perfect equality is the line L(p) = p.
// Gini = (area between the line and the curve) / (area under the line) = 1 − 2∫₀¹ L(p) dp.

const simpson = (f, a, b, n = 1000) => {
  const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return s * h / 3;
};

const countries = [
  ['Very equal (L = p^1.3)', p => p ** 1.3],
  ['Moderate (L = p^2)', p => p ** 2],
  ['Very unequal (L = p^4)', p => p ** 4],
];
for (const [name, Lc] of countries) {
  const g = 1 - 2 * simpson(Lc, 0, 1);
  console.log(`${name.padEnd(26)} Gini = ${g.toFixed(3)}  poorest half earns ${(100 * Lc(0.5)).toFixed(1)}%`);
}

// From real-style data: income shares by fifths of the population (poorest first)
const shares = [0.06, 0.10, 0.15, 0.22, 0.47];
let cum = 0, area = 0, prev = 0;
for (const s of shares) { cum += s; area += (prev + cum) / 2 * 0.2; prev = cum; } // trapezium rule
console.log(`Quintile data ${shares.join(', ')}: Gini ≈ ${(1 - 2 * area).toFixed(3)}`);
