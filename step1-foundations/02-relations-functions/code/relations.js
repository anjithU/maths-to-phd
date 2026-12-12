// Lesson 2: Relations and functions, in JavaScript. Run: node relations.js
const A = [1, 2, 3], B = ["a", "b"];
const AxB = A.flatMap(x => B.map(y => [x, y]));          // Cartesian product
console.log("n(A × B) =", AxB.length, AxB.map(p => `(${p})`).join(" "));

// A relation as an array of pairs; a function as a Map (one output per input)
const R = [[1, 1], [2, 4], [3, 9], [4, 16]];
const isFunction = rel => new Set(rel.map(p => p[0])).size === rel.length;
const isOneOne = rel => isFunction(rel) && new Set(rel.map(p => p[1])).size === rel.length;
console.log("function?", isFunction(R), "| one-one?", isOneOne(R));

// Functions are values in JS, so composing them is natural.
const f = x => x * x, g = x => 2 * x + 1;
const compose = (p, q) => x => p(q(x));
console.log("f(g(2)) =", compose(f, g)(2), "| g(f(2)) =", compose(g, f)(2));

// Textbook special functions
const signum = x => Math.sign(x), greatest = x => Math.floor(x), modulus = Math.abs;
console.log([-2.5, 0, 3.7].map(x => `x=${x}: |x|=${modulus(x)} [x]=${greatest(x)} sgn=${signum(x)}`).join("\n"));

// A table of values, the first step to any graph
for (let x = -3; x <= 3; x++) console.log(x.toString().padStart(3), "→", f(x));
