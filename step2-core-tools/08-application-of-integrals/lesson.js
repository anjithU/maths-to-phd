const PAIRS = [
  ['x and x²', x => x, x => x * x, [0, 1]],
  ['4 − x² and x-axis', x => 4 - x * x, x => 0, [-2, 2]],
  ['x³ − 4x and x-axis', x => x ** 3 - 4 * x, x => 0, [-2, 2]],
  ['2 − x² and x²', x => 2 - x * x, x => x * x, [-1, 1]],
  ['√x and x', x => Math.sqrt(Math.max(x, 0)), x => x, [0, 1]],
  ['Circle radius 2 (top and bottom)', x => Math.sqrt(Math.max(4 - x * x, 0)), x => -Math.sqrt(Math.max(4 - x * x, 0)), [-2, 2]]
];
let pi8 = 0, AV = {aa: 0, ab: 1};
const simp = (f, a, b, n = 600) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
function drawA() {
  const [, f, g0] = PAIRS[pi8], a = Math.min(AV.aa, AV.ab), b = Math.max(AV.aa, AV.ab), G = graph($('ga8'), [-3.2, 3.2], [-4.5, 4.5], 500);
  G.grid().axes(true, 1);
  const n = 60, h = (b - a) / n;
  for (let i = 0; i < n && b > a; i++) { const x = a + (i + 0.5) * h, d = f(x) - g0(x); G.poly([[a + i * h, g0(x)], [a + i * h, f(x)], [a + (i + 1) * h, f(x)], [a + (i + 1) * h, g0(x)]], d >= 0 ? 'var(--a)' : 'var(--b)', 'none', 0.4); }
  G.fn(f, 'var(--a)', 3.5).fn(g0, 'var(--b)', 3.5).draw();
  const I = b > a ? simp(x => f(x) - g0(x), a, b) : 0, A = b > a ? simp(x => Math.abs(f(x) - g0(x)), a, b, 3000) : 0;
  kv('aKv', [['Interval', `[${r2(a)}, ${r2(b)}]`], ['∫ (first − second) dx', String(r2(I))], ['Area of the region', String(r2(A))], ['Do they differ?', Math.abs(A - Math.abs(I)) > 0.01 ? 'Yes: the curves swap order inside the interval' : 'No: one curve stays on top']].map(([k, v]) => [k, mm(v)]));
}
function drawG(v) {
  const k = v.gk, G = graph($('gg8'), [0, 1], [0, 1], 440); G.grid(0.2).axes(false);
  const pts = range(0, 50).map(i => [i / 50, (i / 50) ** k]);
  G.poly(pts.concat([[1, 1]]).reverse().concat([[0, 0]]), 'var(--hit)', 'none', 0.35).poly([[0, 0], [1, 0], [1, 1]], 'none', 'var(--line)', 0).line(0, 0, 1, 1, 'var(--ink)', 2.5).fn(p => p ** k, 'var(--a)', 3.5, 0, 1);
  G.text(0.55, 0.62, 'equality L = p', 'var(--ink)', 'start', 13).text(0.5, -0.06, 'fraction of people, poorest first', 'var(--mute)', 'middle', 13).draw();
  kv('gKv', [['∫₀¹ pᵏ dp = 1/(k + 1)', String(r2(1 / (k + 1)))], ['Gini G = (k − 1)/(k + 1)', String(r2((k - 1) / (k + 1)))], ['Poorest half earns', `${r2(100 * 0.5 ** k)}% of income`], ['Richest 10% earn', `${r2(100 * (1 - 0.9 ** k))}%`]]);
}
const L = {
  key: 'mtp-s2-l8',
  langs: [['Python', 'py', 'python3 areas.py'], ['JavaScript', 'js', 'node areas.js'], ['C++', 'cpp', 'g++ -std=c++17 areas.cpp -o areas && ./areas']],
  ideas: [
    ['∫ y dx', 'Under a curve', 'The area between y = f(x) ≥ 0, the x-axis and x = a, x = b is ∫ₐᵇ f(x) dx.'],
    ['∫ x dy', 'Against the y-axis', 'Use horizontal strips: area between x = g(y), the y-axis and y = c, y = d is ∫꜀ᵈ g(y) dy.'],
    ['|∫|', 'Below the axis', 'If the curve is below the x-axis the integral is negative. Area is its absolute value.'],
    ['split', 'Crossing the axis', 'If the curve crosses the axis, integrate each piece separately and add the absolute values.'],
    ['πa², πab', 'Circle and ellipse', 'Four times the quarter area: ∫₀ᵃ √(a² − x²) dx = πa²/4. The ellipse gives πab.'],
    ['∫ (top − bottom)', 'Between two curves', 'Find where they meet, then integrate (top curve − bottom curve) between the meeting points.'],
    ['symmetry', 'Use symmetry', 'If the region is symmetric, find one part and multiply. It saves work and errors.']
  ],
  topics: {
    under: ['Area under a curve', () => pick([
      () => { const k = ri(1, 3), b = ri(1, 3); return {q: `Find the area under y = ${k === 1 ? '' : k}x² from x = 0 to x = ${b}.`, kind: 'num', ans: k * b ** 3 / 3, why: `${k}x³/3 from 0 to ${b} = ${fr(k * b ** 3, 3)}.`}; },
      () => { const a = ri(1, 4); return {q: `Find the area between y = ${a * a} − x² and the x-axis.`, kind: 'num', ans: 4 * a ** 3 / 3, why: `It meets the axis at ±${a}: ∫ (${a * a} − x²) dx from −${a} to ${a} = ${fr(4 * a ** 3, 3)}.`}; },
      () => { const b = ri(1, 4); return {q: `Find the area under y = √x from x = 0 to x = ${b * b}.`, kind: 'num', ans: 2 * b ** 3 / 3, why: `(2/3)x^(3/2) from 0 to ${b * b} = (2/3) × ${b ** 3}.`}; },
      () => ({q: 'Find the area under y = sin x from 0 to π.', kind: 'num', ans: 2, why: '[−cos x] from 0 to π = 1 + 1.'})
    ])()],
    yaxis: ['Area against the y-axis', () => pick([
      () => { const d = ri(1, 4); return {q: `Find the area between y = x², the y-axis and the lines y = 0 and y = ${d * d}, for x ≥ 0.`, kind: 'num', ans: 2 * d ** 3 / 3, why: `x = √y, so ∫ from 0 to ${d * d} of √y dy = (2/3) × ${d ** 3}.`}; },
      () => { const a = ri(1, 3), d = ri(2, 4); return {q: `Find the area between x = ${a}y², the y-axis and y = 0 to y = ${d}.`, kind: 'num', ans: a * d ** 3 / 3, why: `∫ from 0 to ${d} of ${a}y² dy = ${fr(a * d ** 3, 3)}.`}; }
    ])()],
    below: ['Curves below the axis', () => pick([
      () => { const a = ri(1, 3); return {q: `Find the area between y = x³ and the x-axis from x = −${a} to x = ${a}.`, kind: 'num', ans: a ** 4 / 2, why: `∫ would be 0 by symmetry, but the area is 2 × ${a}⁴/4.`}; },
      () => { const a = ri(1, 3); return {q: `Evaluate ∫ from −${a} to ${a} of x³ dx.`, kind: 'num', ans: 0, why: 'The positive and negative parts cancel. (The area is not 0.)'}; },
      () => ({q: 'Find the total area between y = sin x and the x-axis from 0 to 2π.', kind: 'num', ans: 4, why: 'Each arch has area 2: one above the axis and one below.'}),
      () => { const b = ri(1, 3); return {q: `Find the area between y = x² − ${b * b} and the x-axis.`, kind: 'num', ans: 4 * b ** 3 / 3, why: `The region is below the axis between ±${b}; |∫| = ${fr(4 * b ** 3, 3)}.`}; }
    ])()],
    circle: ['Circles and ellipses', () => pick([
      () => { const a = ri(1, 6); return {q: `Find the area of the circle x² + y² = ${a * a} (π is fine).`, kind: 'num', ans: Math.PI * a * a, why: `4 ∫₀^${a} √(${a * a} − x²) dx = π × ${a * a}.`}; },
      () => { const a = ri(2, 6), b = ri(1, 5); return {q: `Find the area of the ellipse x²/${a * a} + y²/${b * b} = 1 (π is fine).`, kind: 'num', ans: Math.PI * a * b, why: `πab = π × ${a} × ${b}.`}; },
      () => { const a = ri(2, 6); return {q: `Find the area of the quarter of x² + y² = ${a * a} in the first quadrant (π is fine).`, kind: 'num', ans: Math.PI * a * a / 4, why: `π × ${a * a} / 4.`}; }
    ])()],
    between: ['Between two curves', () => pick([
      () => { const k = ri(1, 4); return {q: `Find the area between y = ${k === 1 ? '' : k}x and y = x².`, kind: 'num', ans: k ** 3 / 6, why: `They meet at 0 and ${k}; ∫ (${k}x − x²) dx from 0 to ${k} = ${fr(k ** 3, 6)}.`}; },
      () => { const a = ri(1, 3); return {q: `Find the area between y = x² and y = ${2 * a * a} − x².`, kind: 'num', ans: 8 * a ** 3 / 3, why: `They meet at ±${a}; ∫ (${2 * a * a} − 2x²) dx from −${a} to ${a} = ${fr(8 * a ** 3, 3)}.`}; },
      () => { const a = pick([1, 4, 9]); return {q: `Find the area between y = √x and y = x${a === 1 ? '' : '/' + Math.sqrt(a)}.`.replace('y = x/', 'y = x/'), kind: 'num', ans: a * Math.sqrt(a) / 6, why: `They meet at 0 and ${a}; ∫ (√x − x${a === 1 ? '' : '/' + Math.sqrt(a)}) dx = ${r2(a * Math.sqrt(a) / 6)}.`}; }
    ])()]
  },
  world: [
    ['Economics', 'The Gini coefficient of income inequality is an area, and consumer and producer surplus are areas between supply, demand and price lines.'],
    ['Engineering', 'Cross-sectional areas of beams, dams and aircraft wings come from integrating their profile curves, and set how strong they are.'],
    ['Medicine', 'The area under a drug\'s concentration curve tells doctors the total exposure, and is used to compare generic drugs with originals.'],
    ['Energy', 'The area under a power-against-time curve is the energy used. Your electricity bill is an integral in kilowatt-hours.']
  ],
  init() {
    const setAB = ([a, b]) => { $('aa').value = a; $('ab').value = b; $('aa').dispatchEvent(new Event('input')); $('ab').dispatchEvent(new Event('input')); };
    buttons('aPair', PAIRS.map(p => p[0]), i => { pi8 = i; setAB(PAIRS[i][3]); }, pi8);
    buttons('aSnap', ['Snap to meeting points'], () => setAB(PAIRS[pi8][3]), -1);
    const g = sliders(['aa', 'ab'], v => { AV = v; drawA(); }); AV = g(); drawA();
    const w = sliders(['gk'], drawG); drawG(w());
  }
};
