// Step 2, Lesson 1: Relations and functions, in JavaScript. Run: node relations.js
// A hash function maps many strings into a few buckets. It can't be one-one:
// with more keys than buckets, two must share (the pigeonhole principle).
function hash(s, m) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.codePointAt(0)) % m;
  return h;
}
const words = ["apple", "mango", "guava", "papaya", "banana", "cherry", "grape", "lemon", "lime", "kiwi", "fig", "date"];
const m = 8, buckets = Array.from({ length: m }, () => []);
for (const w of words) buckets[hash(w, m)].push(w);
buckets.forEach((b, i) => console.log(`bucket ${i}: ${b.join(", ") || "—"}`));
console.log("collisions:", buckets.filter(b => b.length > 1).length, "buckets hold more than one word");

// Invertible functions: Caesar cipher shift by k is a bijection on letters; its inverse shifts by −k
const shift = (s, k) => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 97 + k + 26) % 26 + 97));
const secret = shift("meet at noon", 3);
console.log(secret, "->", shift(secret, -3));
