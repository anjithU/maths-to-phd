// Lesson 12: Limits and derivatives, in JavaScript. Run: node calculus.js
// Gradient descent: walk downhill using the derivative. This is how neural networks learn.
const f = x => (x - 3) ** 2 + 1;          // a valley with its lowest point at x = 3
const df = x => 2 * (x - 3);              // derivative: the slope at x

let x = -4, rate = 0.1;
for (let step = 0; step <= 30; step++) {
  if (step % 5 === 0) console.log(`step ${String(step).padStart(2)}: x = ${x.toFixed(5)}, f(x) = ${f(x).toFixed(5)}, slope = ${df(x).toFixed(5)}`);
  x -= rate * df(x);                      // move against the slope
}

// Numerical derivative of any function, checked against the rules
const d = (g, a, h = 1e-6) => (g(a + h) - g(a - h)) / (2 * h);
console.log("d/dx x⁵ at 2:", d(t => t ** 5, 2).toFixed(4), "(power rule: 5·2⁴ = 80)");
console.log("d/dx (x² sin x) at 1:", d(t => t * t * Math.sin(t), 1).toFixed(4),
            "(product rule:", (2 * Math.sin(1) + Math.cos(1)).toFixed(4) + ")");
