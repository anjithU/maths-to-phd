// Lesson 7: Binomial theorem, in JavaScript. Run: node binomial.js
// BigInt lets us compute huge binomial coefficients exactly.

function pascalRow(n) {
  let row = [1n];
  for (let i = 0; i < n; i++) row = [1n, ...row.slice(1).map((x, j) => x + row[j]), 1n];
  return row;
}
const r100 = pascalRow(100);
console.log("100C50 =", r100[50].toString());
console.log("Sum of row 100 = 2^100?", r100.reduce((s, x) => s + x, 0n) === 2n ** 100n);

// Compound interest is a binomial expansion: (1 + r)^n ≈ 1 + nr + nC2 r² + ...
const P = 10000, rate = 0.08, years = 5;
const exact = P * (1 + rate) ** years;
const twoTerms = P * (1 + years * rate);
const threeTerms = P * (1 + years * rate + (years * (years - 1) / 2) * rate ** 2);
console.log(`exact ₹${exact.toFixed(2)} | 2 terms ₹${twoTerms} (simple interest) | 3 terms ₹${threeTerms.toFixed(2)}`);
