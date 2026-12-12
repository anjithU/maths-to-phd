// constraints a x + b y <= c
const LPC = [[2, 1, 40], [1, 2, 50], [-1, 0, 0], [0, -1, 0]];
function cornersOf(C) {
  const pts = [];
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
    const [a1, b1, c1] = C[i], [a2, b2, c2] = C[j], d = a1 * b2 - a2 * b1; if (!d) continue;
    const x = (c1 * b2 - c2 * b1) / d, y = (a1 * c2 - a2 * c1) / d;
    if (C.every(([a, b, c]) => a * x + b * y <= c + 1e-9) && !pts.some(p => Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9)) pts.push([x + 0, y + 0]);
  }
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
}
function drawLP(v) {
  const {pt: a, pc: b, pz} = v, P = cornersOf(LPC), g = graph($('glp'), [-2, 45], [-2, 45], 520);
  g.grid(5).axes(false);
  g.poly(P, 'var(--a)', 'var(--ink)', 0.25).line(0, 40, 22.5, -5, 'var(--mute)', 1.5).line(-2, 26, 45, 2.5, 'var(--mute)', 1.5);
  g.text(3, 41, '2x + y = 40', 'var(--mute)', 'start', 13).text(30, 12, 'x + 2y = 50', 'var(--mute)', 'start', 13);
  const vals = P.map(p => a * p[0] + b * p[1]), zmax = Math.max(...vals), Z = zmax * pz / 80;
  if (a || b) { if (b) g.fn(x => (Z - a * x) / b, 'var(--hit)', 3); else g.line(Z / a, -2, Z / a, 45, 'var(--hit)', 3); }
  P.forEach((p, i) => { const best = Math.abs(vals[i] - zmax) < 1e-9; g.dot(p[0], p[1], best ? 'var(--hit)' : 'var(--ink)', best ? 9 : 6).text(p[0] + 0.8, p[1] + 1.2, `(${r2(p[0])}, ${r2(p[1])})`, 'var(--ink)', 'start', 13); });
  g.draw();
  const inside = P.length && (a || b) && Z <= zmax + 1e-9;
  kv('lpKv', [['Objective', `Maximise Z = ${a}x + ${b}y`], ['Profit line now', `${a}x + ${b}y = ${r2(Z)}`], ['Does it touch the region?', inside ? (Math.abs(Z - zmax) < 1e-6 ? 'Only at the best corner' : 'Yes, these plans all earn ₹' + r2(Z)) : 'No: no plan earns this much'], ['Maximum', `₹${r2(zmax)}`]]);
  $('lpTab').innerHTML = `<table style="border-collapse:collapse;font-size:15px;margin-top:8px"><tr><th style="text-align:left;padding:4px 10px">Corner</th><th style="padding:4px 10px">Z</th></tr>${P.map((p, i) => `<tr style="${Math.abs(vals[i] - zmax) < 1e-9 ? 'font-weight:800;color:var(--hit)' : ''}"><td style="padding:4px 10px;border-top:1px solid var(--line)">(${r2(p[0])}, ${r2(p[1])})</td><td style="padding:4px 10px;border-top:1px solid var(--line);text-align:right">${r2(vals[i])}</td></tr>`).join('')}</table><p class="mute" style="font-size:14px">If two corners tie, every point on the edge between them is optimal too.</p>`;
}
function drawDiet(v) {
  const {dv, dm} = v, C = [[-3, -6, -dv], [-4, -2, -dm], [-1, 0, 0], [0, -1, 0], [1, 0, 30], [0, 1, 30]], P = cornersOf(C), g = graph($('gdiet'), [-1, 16], [-1, 16], 480);
  g.grid(2).axes(false).poly(P, 'var(--b)', 'none', 0.22).line(dv / 3, 0, 0, dv / 6, 'var(--mute)', 1.5).line(dm / 4, 0, 0, dm / 2, 'var(--mute)', 1.5);
  const real = P.filter(p => p[0] < 29 && p[1] < 29), costs = real.map(p => 6 * p[0] + 10 * p[1]), m = Math.min(...costs), k = costs.indexOf(m);
  g.fn(x => (m - 6 * x) / 10, 'var(--hit)', 3);
  real.forEach((p, i) => g.dot(p[0], p[1], i === k ? 'var(--hit)' : 'var(--ink)', i === k ? 9 : 6).text(p[0] + 0.3, p[1] + 0.5, `(${r2(p[0])}, ${r2(p[1])})`, 'var(--ink)', 'start', 13));
  g.text(15, 15, 'region continues', 'var(--mute)', 'end', 13).draw();
  kv('dKv12', [['Constraints', `3x + 6y ≥ ${dv}, 4x + 2y ≥ ${dm}`], ['Corners and cost', real.map((p, i) => `(${r2(p[0])}, ${r2(p[1])}): ₹${r2(costs[i])}`).join(' · ')], ['Cheapest', `${r2(real[k][0])} kg of P and ${r2(real[k][1])} kg of Q for ₹${r2(m)}`], ['Check', `6x + 10y < ${r2(m)} lies entirely below the region, so this is the true minimum`]]);
}
const L = {
  key: 'mtp-s2-l12',
  langs: [['Python', 'py', 'python3 lp.py'], ['JavaScript', 'js', 'node lp.js'], ['C++', 'cpp', 'g++ -std=c++17 lp.cpp -o lp && ./lp']],
  ideas: [
    ['x, y', 'Decision variables', 'The quantities you choose, like how many tables and chairs. Usually x, y ≥ 0.'],
    ['Z = ax + by', 'Objective function', 'The linear quantity to maximise (profit) or minimise (cost).'],
    ['ax + by ≤ c', 'Constraints', 'Linear inequalities for each limited resource or requirement.'],
    ['region', 'Feasible region', 'The set of points that satisfy every constraint: a convex polygon, possibly unbounded.'],
    ['corner', 'Corner point theorem', 'If an optimum exists, it occurs at a corner of the feasible region.'],
    ['evaluate', 'Corner point method', 'Find all corners, work out Z at each, and pick the largest or smallest.'],
    ['Z < m?', 'Unbounded regions', 'If the region is unbounded, check that the open half-plane ax + by < m (or > M) has no point in the region.'],
    ['tie', 'Multiple optima', 'If two adjacent corners give the same best value, every point on the edge between them is optimal.']
  ],
  topics: {
    form: ['Formulating', () => pick([
      () => mcq('A factory makes x chairs (2 hours each) and y tables (3 hours each) with 60 hours available. Which constraint is right?', '2x + 3y ≤ 60', ['2x + 3y ≥ 60', '3x + 2y ≤ 60', 'x + y ≤ 60'], 'Total hours used must not exceed 60.'),
      () => mcq('A diet must give at least 20 units of protein. Food A has 4 units per kg and food B has 5. Which constraint is right?', '4x + 5y ≥ 20', ['4x + 5y ≤ 20', '5x + 4y ≥ 20', 'x + y ≥ 20'], '"At least" gives ≥.'),
      () => mcq('Why are x ≥ 0 and y ≥ 0 usually included?', 'You cannot make a negative number of items', ['They make the region bounded', 'They are the objective', 'They are never needed'], 'These are the non-negativity constraints.'),
      () => { const p = ri(2, 9) * 50, q = ri(2, 9) * 50, x = ri(1, 20), y = ri(1, 20); return {q: `Profit is ₹${p} per table (x) and ₹${q} per chair (y). Find Z for x = ${x}, y = ${y}.`, kind: 'num', ans: p * x + q * y, why: `Z = ${p}×${x} + ${q}×${y}.`}; }
    ])()],
    corner: ['Corner points', () => pick([
      () => { const a = ri(1, 3), b = ri(1, 3), c = a * b * ri(2, 6); return {q: `Find the corner where the line ${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c} meets the x-axis, as (x, y).`, kind: 'tuple', ans: [c / a, 0], why: `Put y = 0: x = ${c}/${a}.`}; },
      () => { let x, y, a1, b1, a2, b2; do { x = ri(1, 8); y = ri(1, 8); [a1, b1, a2, b2] = [ri(1, 3), ri(1, 3), ri(1, 3), ri(1, 3)]; } while (a1 * b2 === a2 * b1); const t = (a, b) => `${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y`; return {q: `Find the corner where ${t(a1, b1)} = ${a1 * x + b1 * y} meets ${t(a2, b2)} = ${a2 * x + b2 * y}, as (x, y).`, kind: 'tuple', ans: [x, y], why: 'Solve the two equations together.'}; },
      () => mcq('Is (5, 5) in the region x + y ≤ 8, x, y ≥ 0?', 'No', ['Yes', 'No'], '5 + 5 = 10 > 8.'),
      () => { const c = ri(4, 12); return {q: `How many corners has the region x + y ≤ ${c}, x ≥ 0, y ≥ 0?`, kind: 'num', ans: 3, why: `(0, 0), (${c}, 0) and (0, ${c}): a triangle.`}; }
    ])()],
    solve: ['Corner point method', () => pick([
      () => { const a = ri(1, 6), b = ri(1, 6), c = ri(4, 12), w = Math.random() < 0.5; return {q: `${w ? 'Maximise' : 'Minimise'} Z = ${a}x + ${b}y subject to x + y ≤ ${c}, x, y ≥ 0. Find the ${w ? 'maximum' : 'minimum'} value of Z.`, kind: 'num', ans: w ? Math.max(a, b) * c : 0, why: w ? `Corners (0, 0), (${c}, 0), (0, ${c}) give 0, ${a * c}, ${b * c}.` : 'The corner (0, 0) gives Z = 0.'}; },
      () => ({q: 'Maximise Z = 300x + 200y subject to 2x + y ≤ 40, x + 2y ≤ 50, x, y ≥ 0. Find the maximum.', kind: 'num', ans: 7000, why: 'Corners (0, 0), (20, 0), (10, 20), (0, 25) give 0, 6000, 7000, 5000.'}),
      () => { const p = ri(1, 5), q = ri(1, 5); const C = [[0, 0], [20, 0], [10, 20], [0, 25]], v = C.map(([x, y]) => p * x + q * y), m = Math.max(...v); return {q: `On the region with corners (0, 0), (20, 0), (10, 20), (0, 25), find the maximum of Z = ${p}x + ${q}y.`, kind: 'num', ans: m, why: `Values: ${v.join(', ')}.`}; },
      () => ({q: 'Minimise Z = 6x + 10y subject to 3x + 6y ≥ 18, 4x + 2y ≥ 12, x, y ≥ 0. Find the minimum.', kind: 'num', ans: 32, why: 'Corners (6, 0), (2, 2), (0, 6) give 36, 32, 60; and 6x + 10y < 32 misses the region.'})
    ])()],
    special: ['Unbounded and multiple optima', () => pick([
      () => mcq('Maximise Z = x + y subject to x + y ≥ 4, x, y ≥ 0.', 'No maximum: Z can be as large as you like', ['4', '0', '8'], 'The region is unbounded upward, and x + y grows without limit there.'),
      () => mcq('Maximise Z = x + 2y. Two corners, (2, 4) and (6, 2), both give Z = 10, the largest value. The optimal solutions are', 'Every point on the edge joining them', ['Only (2, 4)', 'Only (6, 2)', 'None'], 'The objective line is parallel to that edge.'),
      () => mcq('The constraints x + y ≤ 2 and x + y ≥ 5 (with x, y ≥ 0) give', 'No feasible region', ['A bounded region', 'An unbounded region', 'A single point'], 'No point can satisfy both.'),
      () => mcq('For a minimum on an unbounded region with best corner value m, what must you check?', 'The half-plane Z < m has no point in the region', ['Z > m has no point in the region', 'The region is a triangle', 'Nothing'], 'Otherwise a far-away point could be cheaper.')
    ])()]
  },
  world: [
    ['Airlines', 'Airlines use linear programming to assign crews and planes to thousands of flights at the least cost while meeting rest rules.'],
    ['Food and farming', 'Animal feed is mixed by LP to meet nutrition requirements at the lowest price, re-solved whenever grain prices change.'],
    ['Logistics', 'Delivery companies choose which warehouse supplies which shop, the classic transportation problem, by LP.'],
    ['Energy', 'Power grid operators decide every few minutes how much each power station should generate to meet demand at least cost.']
  ],
  init() {
    const g = sliders(['pt', 'pc', 'pz'], drawLP); drawLP(g());
    const d = sliders(['dv', 'dm'], drawDiet); drawDiet(d());
  }
};
