// Lesson 9: Straight lines, in JavaScript. Run: node lines.js
// Do two line segments cross? Games and maps ask this constantly.
const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

function segmentsIntersect(p1, p2, p3, p4) {
  const d1 = cross(p3, p4, p1), d2 = cross(p3, p4, p2), d3 = cross(p1, p2, p3), d4 = cross(p1, p2, p4);
  return d1 * d2 < 0 && d3 * d4 < 0;   // each segment's ends lie on opposite sides of the other
}
console.log("cross?", segmentsIntersect([0, 0], [4, 4], [0, 4], [4, 0]));
console.log("cross?", segmentsIntersect([0, 0], [1, 1], [2, 0], [3, 1]));

// Where do two lines a1x + b1y = c1 and a2x + b2y = c2 meet? (Cramer's rule)
function meet([a1, b1, c1], [a2, b2, c2]) {
  const det = a1 * b2 - a2 * b1;
  if (det === 0) return "parallel (or the same line)";
  return [(c1 * b2 - c2 * b1) / det, (a1 * c2 - a2 * c1) / det];
}
console.log("x + y = 5 and 2x − y = 1 meet at", meet([1, 1, 5], [2, -1, 1]));

// Real world: a phone plan of ₹199 + ₹2/GB versus ₹99 + ₹4/GB. Break-even point?
const [gb, cost] = meet([-2, 1, 199], [-4, 1, 99]);
console.log(`plans cost the same (₹${cost}) at ${gb} GB`);
