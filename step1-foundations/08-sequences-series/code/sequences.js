// Lesson 8: Sequences and series, in JavaScript. Run: node sequences.js
// JS generators work just like Python's.
function* gp(a, r) { for (;;) { yield a; a *= r; } }
function* take(gen, n) { for (const x of gen) { if (n-- <= 0) return; yield x; } }

console.log([...take(gp(1, 3), 10)].join(", "));

// A bouncing ball dropped from 10 m rebounds to 3/5 of its height each time.
// Total distance = 10 + 2(6 + 3.6 + 2.16 + …) = 10 + 2 × 6/(1 − 3/5)
let h = 10, total = 10;
for (let b = 0; b < 50; b++) { h *= 0.6; total += 2 * h; }
console.log("ball travels about", total.toFixed(4), "m; formula gives", 10 + 2 * 6 / (1 - 0.6));

// Loan EMI: the payments form a GP. EMI = P·i(1+i)ⁿ / ((1+i)ⁿ − 1)
const P = 500000, i = 0.09 / 12, n = 60;
const emi = P * i * (1 + i) ** n / ((1 + i) ** n - 1);
console.log(`₹5 lakh at 9% for 5 years: EMI ₹${emi.toFixed(0)}, total interest ₹${(emi * n - P).toFixed(0)}`);
