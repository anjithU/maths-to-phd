// Lesson 5: Linear inequalities, in JavaScript. Run: node inequalities.js
const flip = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };

function solve(a, b, op, c) {             // a·x + b op c
  if (a === 0) return Function(`return ${b} ${op} ${c}`)() ? "all real x" : "no solution";
  return `x ${a < 0 ? flip[op] : op} ${(c - b) / a}`;
}
console.log(solve(5, -3, ">=", 12), "|", solve(-4, 1, ">", 9));

// Draw the solution on a number line in the terminal
function numberLine(op, k, from = -10, to = 10) {
  const holds = { "<": x => x < k, "<=": x => x <= k, ">": x => x > k, ">=": x => x >= k }[op];
  let line = "";
  for (let x = from; x <= to; x++) line += x === k ? (op.includes("=") ? "●" : "○") : holds(x) ? "━" : "·";
  return line + `   x ${op} ${k}`;
}
console.log(numberLine("<", 3));
console.log(numberLine(">=", -2));

// Real world: a phone plan costs ₹199 plus ₹2 per GB. Budget ₹300. How many GB?
const gb = Math.floor((300 - 199) / 2);
console.log(`199 + 2x ≤ 300  ->  x ≤ ${gb} GB`);
