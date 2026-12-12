// Step 2, Lesson 6: business decisions with derivatives.
// A cafe's daily profit at price p (₹) when demand is q(p) = 400 − 2p cups
// and each cup costs ₹40 to make.

const q = p => Math.max(0, 400 - 2 * p);
const profit = p => (p - 40) * q(p);
const d = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);

// Marginal profit: how much one more rupee of price changes profit
for (const p of [60, 100, 120, 140]) {
  console.log(`price ₹${p}: profit ₹${profit(p)}, marginal profit ${d(profit, p).toFixed(1)} per ₹1`);
}

// Find the best price by walking uphill (gradient ascent)
let p = 50;
for (let i = 0; i < 200; i++) p += 0.1 * d(profit, p);
console.log(`Best price ≈ ₹${p.toFixed(2)} for profit ₹${profit(p).toFixed(0)} (exact: p = 120 where 480 − 4p = 0)`);

// Approximation by the tangent line (a use of dy/dx from older NCERT editions):
// √x near 25: √(25 + Δ) ≈ 5 + Δ/(2·5)
for (const x of [25.5, 26, 30]) {
  const approx = 5 + (x - 25) / 10;
  console.log(`√${x} ≈ ${approx.toFixed(4)}  true ${Math.sqrt(x).toFixed(4)}`);
}
