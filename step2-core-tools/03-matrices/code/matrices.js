// Step 2, Lesson 3: Matrices, in JavaScript. Run: node matrices.js
// An adjacency matrix records which cities have direct trains.
// Its powers count routes: (A²)[i][j] = number of 2-stop routes from i to j.
const cities = ["Delhi", "Jaipur", "Agra", "Lucknow"];
const A = [
  [0, 1, 1, 1],
  [1, 0, 1, 0],
  [1, 1, 0, 1],
  [1, 0, 1, 0],
];
const mul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, x, k) => s + x * Y[k][j], 0)));
const A2 = mul(A, A), A3 = mul(A2, A);
const show = (M, title) => {
  console.log(title);
  console.log("         " + cities.map(c => c.slice(0, 7).padStart(8)).join(""));
  M.forEach((r, i) => console.log(cities[i].padEnd(9) + r.map(x => String(x).padStart(8)).join("")));
};
show(A, "direct trains (A)");
show(A2, "routes with exactly 2 legs (A²)");
console.log(`3-leg routes from Delhi back to Delhi: ${A3[0][0]}`);
