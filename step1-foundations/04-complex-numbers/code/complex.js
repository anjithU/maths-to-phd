// Lesson 4: Complex numbers, in JavaScript. Run: node complex.js
// JS has no complex type, so we build one. This is a great way to understand the rules.
class C {
  constructor(re, im = 0) { this.re = re; this.im = im; }
  add(w) { return new C(this.re + w.re, this.im + w.im); }
  sub(w) { return new C(this.re - w.re, this.im - w.im); }
  // (a + bi)(c + di) = (ac − bd) + (ad + bc)i, because i² = −1
  mul(w) { return new C(this.re * w.re - this.im * w.im, this.re * w.im + this.im * w.re); }
  conj() { return new C(this.re, -this.im); }
  abs() { return Math.hypot(this.re, this.im); }
  arg() { return Math.atan2(this.im, this.re); }
  // divide by multiplying top and bottom by the conjugate
  div(w) { const d = w.re ** 2 + w.im ** 2, n = this.mul(w.conj()); return new C(n.re / d, n.im / d); }
  toString() { const r = x => Math.round(x * 1000) / 1000; return `${r(this.re)} ${this.im < 0 ? "−" : "+"} ${r(Math.abs(this.im))}i`; }
}

const z = new C(3, 4), w = new C(1, -2), i = new C(0, 1);
console.log("z + w =", `${z.add(w)}`, "| z·w =", `${z.mul(w)}`, "| z/w =", `${z.div(w)}`);
console.log("|z| =", z.abs(), "| arg z =", (z.arg() * 180 / Math.PI).toFixed(2) + "°");

// Powers of i cycle with period 4
let p = new C(1);
for (let n = 1; n <= 8; n++) { p = p.mul(i); process.stdout.write(`i^${n} = ${p}   `); }
console.log();

// Quadratic with complex roots: x² + 2x + 5 = 0
const [a, b, c] = [1, 2, 5], D = b * b - 4 * a * c;
const roots = D >= 0 ? [new C((-b + Math.sqrt(D)) / (2 * a)), new C((-b - Math.sqrt(D)) / (2 * a))]
                     : [new C(-b / (2 * a), Math.sqrt(-D) / (2 * a)), new C(-b / (2 * a), -Math.sqrt(-D) / (2 * a))];
console.log("D =", D, "roots:", roots.map(String).join(" and "));
