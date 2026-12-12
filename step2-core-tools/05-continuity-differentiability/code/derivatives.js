// Step 2, Lesson 5: where e comes from, and why (eˣ)' = eˣ.
// A bank pays 100% interest a year, compounded n times.

for (const n of [1, 2, 4, 12, 365, 8760, 1e6]) {
  console.log(`compounded ${String(n).padStart(7)} times: ₹1 grows to ₹${((1 + 1 / n) ** n).toFixed(6)}`);
}
console.log(`e = ${Math.E}`);

// The slope of aˣ at 0 is (aʰ − 1)/h for tiny h. Only for a = e is it exactly 1,
// which makes eˣ its own derivative.
const h = 1e-8;
for (const a of [2, 2.5, Math.E, 3]) {
  console.log(`a = ${a.toFixed(4)}: slope of aˣ at 0 ≈ ${((a ** h - 1) / h).toFixed(5)}  (ln a = ${Math.log(a).toFixed(5)})`);
}

// Continuous growth: money grows at rate r, so dA/dt = rA and A = P e^(rt).
const P = 50000, r = 0.07;
const A = t => P * Math.exp(r * t);
const dA = t => (A(t + 1e-6) - A(t - 1e-6)) / 2e-6;
for (const t of [0, 5, 10]) {
  console.log(`year ${t}: ₹${A(t).toFixed(0)}, growing at ₹${dA(t).toFixed(0)}/year = r × A = ₹${(r * A(t)).toFixed(0)}`);
}
console.log(`Doubling time = ln 2 / r = ${(Math.log(2) / r).toFixed(2)} years (the "rule of 70")`);
