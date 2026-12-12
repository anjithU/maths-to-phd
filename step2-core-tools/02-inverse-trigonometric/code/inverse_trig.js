// Step 2, Lesson 2: Inverse trig, in JavaScript. Run: node inverse_trig.js
// Inverse kinematics: a robot arm with two segments must reach a target point.
// Which angles should its joints turn to? Inverse trig answers it.
function reach(x, y, l1, l2) {
  const d2 = x * x + y * y, d = Math.sqrt(d2);
  if (d > l1 + l2 || d < Math.abs(l1 - l2)) return null;           // out of reach
  // law of cosines gives the elbow angle; acos turns a cosine back into an angle
  const elbow = Math.acos((d2 - l1 * l1 - l2 * l2) / (2 * l1 * l2));
  const shoulder = Math.atan2(y, x) - Math.atan2(l2 * Math.sin(elbow), l1 + l2 * Math.cos(elbow));
  return [shoulder, elbow];
}
const deg = r => (r * 180 / Math.PI).toFixed(1) + "°";
for (const [x, y] of [[1.5, 0.5], [0, 1.8], [-1, 1], [3, 3]]) {
  const r = reach(x, y, 1, 1);
  if (!r) { console.log(`(${x}, ${y}) is out of reach`); continue; }
  const [s, e] = r;
  // check by moving the arm forward with those angles
  const ex = Math.cos(s) + Math.cos(s + e), ey = Math.sin(s) + Math.sin(s + e);
  console.log(`(${x}, ${y}): shoulder ${deg(s)}, elbow ${deg(e)} -> hand at (${ex.toFixed(3)}, ${ey.toFixed(3)})`);
}
