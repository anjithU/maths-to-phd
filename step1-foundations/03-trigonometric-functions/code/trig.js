// Lesson 3: Trigonometric functions, in JavaScript. Run: node trig.js
// JS Math works in radians, so convert first.
const rad = d => d * Math.PI / 180;

// Unit circle: the point at angle θ is (cos θ, sin θ)
for (const d of [0, 30, 45, 60, 90, 135, 210, 300]) {
  const [x, y] = [Math.cos(rad(d)), Math.sin(rad(d))];
  const q = d % 90 === 0 ? "axis" : `Q${Math.floor(d / 90) + 1}`;
  console.log(`${String(d).padStart(3)}°  (${x.toFixed(3)}, ${y.toFixed(3)})  ${q}`);
}

// Draw a sine wave in the terminal: y = A sin(2πft)
const A = 8, rows = [];
for (let t = 0; t <= 40; t++) {
  const y = Math.round(A * Math.sin(2 * Math.PI * t / 40));
  rows.push(" ".repeat(y + A) + "•");
}
console.log(rows.join("\n"));

// Noise cancelling: a wave plus its 180° shifted copy is silence
const wave = (t, phase) => Math.sin(2 * Math.PI * 440 * t + phase);
const t = 0.00123;
console.log("sum of opposite waves:", (wave(t, 0) + wave(t, Math.PI)).toFixed(12));
