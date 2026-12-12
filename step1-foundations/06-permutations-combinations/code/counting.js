// Lesson 6: Permutations and combinations, in JavaScript. Run: node counting.js
// Generating arrangements yourself is the classic "backtracking" algorithm.

function permutations(items, r = items.length) {
  const out = [], used = new Array(items.length).fill(false), cur = [];
  (function go() {
    if (cur.length === r) { out.push(cur.join("")); return; }
    for (let i = 0; i < items.length; i++) {
      if (used[i]) continue;
      used[i] = true; cur.push(items[i]);
      go();                          // choose the next position
      cur.pop(); used[i] = false;    // undo, and try another
    }
  })();
  return out;
}

function combinations(items, r, start = 0, cur = [], out = []) {
  if (cur.length === r) { out.push(cur.join("")); return out; }
  for (let i = start; i < items.length; i++) combinations(items, r, i + 1, [...cur, items[i]], out);
  return out;
}

console.log("3P2:", permutations(["A", "B", "C"], 2).join(" "));
console.log("4C3:", combinations(["A", "B", "C", "D"], 3).join(" "));

// Pascal's rule checks itself: nCr = (n−1)C(r−1) + (n−1)Cr
const C = (n, r) => (r < 0 || r > n) ? 0 : r === 0 || r === n ? 1 : C(n - 1, r - 1) + C(n - 1, r);
console.log("10C3 =", C(10, 3), "| 52C5 poker hands =", C(52, 5).toLocaleString());
