// Step 2, Lesson 4: land surveying with determinants.
// A surveyor walks round a plot and records the corners. The shoelace formula
// adds the 2 × 2 determinants of consecutive corners; half of it is the area.

const det2 = ([x1, y1], [x2, y2]) => x1 * y2 - x2 * y1;

function shoelace(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) s += det2(pts[i], pts[(i + 1) % pts.length]);
  return s / 2; // positive when the corners go anticlockwise
}

// Triangle area with the 3 × 3 determinant from the textbook
function det3(m) {
  return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
       - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
       + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
}
const tri = (p, q, r) => Math.abs(det3([[...p, 1], [...q, 1], [...r, 1]])) / 2;

const plot = [[0, 0], [40, 0], [55, 30], [20, 45], [-5, 25]]; // metres
const a = shoelace(plot);
console.log(`Plot corners: ${plot.map(p => `(${p})`).join(' ')}`);
console.log(`Signed area: ${a} m² (${a > 0 ? 'anticlockwise' : 'clockwise'} walk)`);
console.log(`Area: ${Math.abs(a)} m² = ${(Math.abs(a) / 4046.86).toFixed(3)} acres`);

// Split into triangles from the first corner and check they add up
let total = 0;
for (let i = 1; i < plot.length - 1; i++) total += tri(plot[0], plot[i], plot[i + 1]);
console.log(`Sum of fan triangles: ${total} m²`);

// Are three fence posts in a straight line? Area zero means yes.
for (const [p, q, r] of [[[0, 0], [10, 4], [25, 10]], [[0, 0], [10, 4], [25, 11]]])
  console.log(`Posts (${p}) (${q}) (${r}): ${tri(p, q, r) === 0 ? 'in line' : `off line, triangle area ${tri(p, q, r)}`}`);

// Cramer's rule for 2 equations: where do two straight roads cross?
// 2x + 3y = 120 and x - y = 10
const [a1, b1, c1, a2, b2, c2] = [2, 3, 120, 1, -1, 10];
const D = det2([a1, b1], [a2, b2]);
console.log(`Roads cross at x = ${det2([c1, b1], [c2, b2]) / D}, y = ${det2([a1, c1], [a2, c2]) / D}`);
