// Lesson 1: Sets, in JavaScript (Node 22+ or any modern browser)
// JS has a built-in Set, and since 2024 it has union, intersection and more.
// Run: node sets.js

const U = new Set(Array.from({ length: 12 }, (_, i) => i + 1));
const A = new Set([...U].filter(x => x % 2 === 0)); // even numbers
const B = new Set([...U].filter(x => x % 3 === 0)); // multiples of 3

const show = s => `{${[...s].sort((a, b) => a - b).join(", ")}}`;

console.log("A ∪ B =", show(A.union(B)));
console.log("A ∩ B =", show(A.intersection(B)));
console.log("A − B =", show(A.difference(B)));
console.log("A′    =", show(U.difference(A)));
console.log("A ⊆ U ?", A.isSubsetOf(U));

// De Morgan's law: (A ∪ B)′ = A′ ∩ B′
const left = U.difference(A.union(B));
const right = U.difference(A).intersection(U.difference(B));
console.log("De Morgan holds:", show(left) === show(right));

// Power set with bitmasks: bit i of the mask says "is item i in?"
function powerSet(s) {
  const items = [...s], out = [];
  for (let mask = 0; mask < 1 << items.length; mask++)
    out.push(items.filter((_, i) => mask >> i & 1));
  return out;
}
console.log(powerSet(["a", "b", "c"]).length, "subsets of {a, b, c}");
