// [label, slope f(x, y), exact solution through (x0, y0) or null]
const EQS = [
  ['dy/dx = y', (x, y) => y, (x0, y0) => x => y0 * Math.exp(x - x0)],
  ['dy/dx = x', (x, y) => x, (x0, y0) => x => y0 + (x * x - x0 * x0) / 2],
  ['dy/dx = −x/y', (x, y) => -x / y, (x0, y0) => { const r2_ = x0 * x0 + y0 * y0, s = Math.sign(y0) || 1; return x => x * x > r2_ ? NaN : s * Math.sqrt(r2_ - x * x); }],
  ['dy/dx = x − y', (x, y) => x - y, (x0, y0) => x => x - 1 + (y0 - x0 + 1) * Math.exp(x0 - x)],
  ['dy/dx = y(2 − y)/2', (x, y) => y * (2 - y) / 2, (x0, y0) => x => { if (y0 === 0) return 0; const c = (2 - y0) / y0; return 2 / (1 + c * Math.exp(-(x - x0))); }]
];
let ei = 0, P9 = [-2, 0.5], G9, H9 = 0.5;
function drawS() {
  const [, f, ex] = EQS[ei], g = G9 = graph($('gs9'), [-4, 4], [-3.5, 3.5], 520);
  g.grid().axes(true, 1);
  for (let x = -3.75; x <= 3.8; x += 0.5) for (let y = -3.25; y <= 3.3; y += 0.5) { const m = f(x, y); if (!isFinite(m)) continue; const dx = 0.18 / Math.sqrt(1 + m * m), dy = m * dx; g.line(x - dx, y - dy, x + dx, y + dy, 'var(--mute)', 1.5); }
  const [x0, y0] = P9, sol = ex(x0, y0);
  g.fn(x => { const v = sol(x); return Math.abs(v) > 50 ? NaN : v; }, 'var(--a)', 3.5);
  let x = x0, y = y0, pts = [[x, y]];
  for (let i = 0; i < 80 && x < 4; i++) { const m = f(x, y); if (!isFinite(m)) break; y += H9 * m; x += H9; pts.push([x, y]); if (Math.abs(y) > 50) break; }
  for (let i = 1; i < pts.length; i++) g.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 'var(--b)', 2.5);
  pts.forEach(p => g.dot(p[0], p[1], 'var(--b)', 3.5));
  g.dot(x0, y0, 'var(--hit)', 8).draw();
  const xe = Math.min(x0 + 2, 4), ne = Math.round((xe - x0) / H9); let ye = y0, xx = x0; for (let i = 0; i < ne; i++) { ye += H9 * f(xx, ye); xx += H9; }
  kv('sKv', [['Start point', `(${r2(x0)}, ${r2(y0)})`], ['Slope there', String(r2(f(x0, y0)))], [`Exact y at x = ${r2(x0 + ne * H9)}`, String(r2(sol(x0 + ne * H9)))], [`Euler y after ${ne} steps`, String(r2(ye))]].map(([k, v]) => [mm(k), mm(v)]));
}
function drawCool(v) {
  const {c0, ca, ck} = v, T = t => ca + (c0 - ca) * Math.exp(-ck * t), g = graph($('gc9'), [0, 40], [0, 100], 420);
  g.grid(10).axes(false).fn(T, 'var(--hit)', 3.5).line(0, ca, 40, ca, 'var(--b)', 2).line(0, 60, 40, 60, 'var(--a)', 1.5);
  g.text(39, ca + 3, 'room', 'var(--b)', 'end', 13).text(39, 63, 'drinkable 60 °C', 'var(--a)', 'end', 13);
  for (let t = 10; t <= 40; t += 10) g.text(t, -4, t + ' min', 'var(--mute)', 'middle', 13);
  const when = c0 > 60 && ca < 60 ? Math.log((c0 - ca) / (60 - ca)) / ck : null;
  if (when !== null && when <= 40) g.dot(when, 60, 'var(--a)', 7);
  g.draw();
  kv('cKv9', [['T(t)', `${ca} + ${c0 - ca}e^(−${ck}t)`], ['After 5 minutes', `${r2(T(5))} °C`], ['Drinkable (60 °C) at', when === null ? 'never: the room is too warm' : `${r2(when)} minutes`], ['Half the excess heat gone', `${r2(Math.log(2) / ck)} minutes`]]);
}
const L = {
  key: 'mtp-s2-l9',
  langs: [['Python', 'py', 'python3 diffeq.py'], ['JavaScript', 'js', 'node diffeq.js'], ['Rust', 'rs', 'rustc diffeq.rs && ./diffeq']],
  ideas: [
    ['dy/dx = f', 'Differential equation', 'An equation involving a function and its derivatives. Solving means finding the function.'],
    ['order, degree', 'Order and degree', 'Order: the highest derivative. Degree: the power of that derivative, when the equation is a polynomial in the derivatives.'],
    ['+ C', 'General and particular', 'The general solution has as many arbitrary constants as the order. A starting condition picks a particular one.'],
    ['g(y) dy = f(x) dx', 'Variables separable', 'Put all the y on one side and all the x on the other, then integrate both sides.'],
    ['y = vx', 'Homogeneous', 'If dy/dx = F(y/x), substitute y = vx. Then dy/dx = v + x dv/dx and the variables separate.'],
    ['e^∫P dx', 'Linear', 'dy/dx + Py = Q: multiply by the integrating factor e^∫P dx so the left side becomes (y·IF)′.'],
    ['kN', 'Growth and decay', 'dN/dt = kN gives N = N₀e^(kt): population, compound interest, radioactive decay.']
  ],
  topics: {
    order: ['Order and degree', () => pick([
      () => { const o = ri(1, 3), d = ri(1, 3), extra = pick(['+ y = 0', '+ sin x = 0', '− 3y′ + 2 = 0']); const D = ['y′', 'y″', 'y‴'][o - 1]; return mcq(`What are the order and degree of (${D})${d > 1 ? '^' + d : ''} ${extra}?`.replace(/\((y.)\) /, '$1 '), `Order ${o}, degree ${d}`, [`Order ${d}, degree ${o}`, `Order ${o}, degree ${d + 1}`, `Order ${o + 1}, degree ${d}`], `The highest derivative is ${D} (order ${o}), raised to the power ${d}.`); },
      () => mcq('What is the degree of y″ + sin(y′) = 0?', 'Not defined', ['1', '2', '0'], 'It is not a polynomial in y′ (sin y′), so the degree is not defined.'),
      () => { const n = ri(1, 4); return {q: `How many arbitrary constants are in the general solution of a differential equation of order ${n}?`, kind: 'num', ans: n, why: 'As many as the order.'}; }
    ])()],
    verify: ['Verifying solutions', () => pick([
      () => { const k = ri(2, 5); return mcq(`Which function satisfies y″ + ${k * k}y = 0?`, `y = sin ${k}x`, [`y = e^${k}x`, `y = x^${k}`, `y = cos x`], `y″ = −${k * k} sin ${k}x, so y″ + ${k * k}y = 0.`); },
      () => { const k = riNZ(-3, 3); return mcq(mm(`Which function satisfies dy/dx = ${k}y?`), mm(`y = 5e^(${term(k, 'x', true)})`), [mm(`y = ${k}x²`), mm(`y = e^x + ${k}`), mm(`y = ${k}e^x`)], `Differentiating e^(kx) brings down k.`); },
      () => mcq('Which differential equation has y = Ae^x + Be^(−x) as its general solution?', 'y″ − y = 0', ['y″ + y = 0', 'y′ − y = 0', 'y″ = 0'], 'Two constants means order 2, and y″ = Ae^x + Be^(−x) = y.')
    ])()],
    sep: ['Variables separable', () => pick([
      () => { const k = riNZ(-2, 2), y0 = ri(1, 5), x = ri(1, 2); return {q: mm(`dy/dx = ${k}y and y(0) = ${y0}. Find y(${x}) (2 decimal places).`), kind: 'num', ans: y0 * Math.exp(k * x), why: mm(`dy/y = ${k} dx, so log y = ${k}x + C and y = ${y0}e^(${k * x}).`)}; },
      () => { const a = ri(1, 3), c = ri(-3, 3), x = ri(1, 3); return {q: mm(`dy/dx = ${2 * a}x and y(0) = ${c}. Find y(${x}).`), kind: 'num', ans: a * x * x + c, why: `y = ${a === 1 ? '' : a}x² + C, with C = ${mm(String(c))}.`}; },
      () => { const y0 = ri(1, 3), x = ri(1, 3); return {q: `dy/dx = x/y, y(0) = ${y0}, y > 0. Find y(${x}) (2 decimal places).`, kind: 'num', ans: Math.sqrt(x * x + y0 * y0), why: `y dy = x dx, so y² = x² + ${y0 * y0}.`}; },
      () => { return {q: `dy/dx = 1 + y², y(0) = 0. Find y(π/4).`, kind: 'num', ans: 1, why: 'dy/(1 + y²) = dx, so tan⁻¹y = x and y = tan x.'}; }
    ])()],
    homog: ['Homogeneous equations', () => pick([
      () => { const t = pick([['(x² + y²)/(xy)', 'Yes'], ['(x + y)/x', 'Yes'], ['(y + x²)/x', 'No'], ['(x − y)/(x + y)', 'Yes'], ['y + 1', 'No'], ['(x³ + y³)/(x²y)', 'Yes']]); return mcq(`Is dy/dx = ${t[0]} homogeneous?`, t[1], ['Yes', 'No'], t[1] === 'Yes' ? 'Putting x → λx, y → λy leaves it unchanged: it is a function of y/x.' : 'The terms have different degrees, so it is not a function of y/x alone.'); },
      () => mcq('For a homogeneous equation dy/dx = F(y/x), which substitution is used?', 'y = vx', ['y = v + x', 'y = e^v', 'x = vy²'], 'Then dy/dx = v + x dv/dx and the variables separate.'),
      () => { const x = pick([2, 3, Math.E]); return {q: `Solve dy/dx = (x + y)/x with y(1) = 0. Find y(${x === Math.E ? 'e' : x}) (2 decimal places).`, kind: 'num', ans: x * Math.log(x), why: 'y = vx gives x dv/dx = 1, so v = log x and y = x log x.'}; }
    ])()],
    linear: ['Linear equations', () => pick([
      () => { const P = pick([['2', x => Math.exp(2 * x), 'e^(2x)'], ['1/x', x => x, 'x'], ['−1', x => Math.exp(-x), 'e^(−x)'], ['2x', x => Math.exp(x * x), 'e^(x²)'], ['tan x', x => 1 / Math.cos(x), 'sec x']]); return mcq(`What is the integrating factor of dy/dx + (${P[0]})y = Q?`, P[2], ['e^(2x)', 'x', 'e^(−x)', 'e^(x²)', 'sec x', 'log x'].filter(o => o !== P[2]).slice(0, 3), `IF = e^∫P dx = ${P[2]}.`); },
      () => { const x = pick([1, 2, 3]); return {q: `Solve dy/dx + y = x with y(0) = 0. Find y(${x}) (2 decimal places).`, kind: 'num', ans: x - 1 + Math.exp(-x), why: 'IF = eˣ: (yeˣ)′ = xeˣ, so yeˣ = (x − 1)eˣ + C, C = 1. y = x − 1 + e^(−x).'}; },
      () => { const a = ri(1, 4), x = ri(1, 3); return {q: `Solve dy/dx + y/x = ${2 * a} with y(1) = ${a}. Find y(${x}).`, kind: 'num', ans: a * x, why: `IF = x: (xy)′ = ${2 * a}x, so xy = ${a}x² + C, C = 0. y = ${a}x.`}; }
    ])()],
    growth: ['Growth and decay', () => pick([
      () => { const d = pick([2, 3, 5, 10]), t = d * ri(1, 4), N = 100 * ri(1, 5); return {q: `A bacteria culture doubles every ${d} hours. Starting with ${N}, how many are there after ${t} hours?`, kind: 'num', ans: N * 2 ** (t / d), why: `N = ${N}e^(kt) with e^(${d}k) = 2, so N = ${N} × 2^${t / d}.`}; },
      () => { const h = pick([5, 10, 20, 30]), m = 8 * ri(1, 10), n = ri(1, 3); return {q: `A radioactive sample has a half-life of ${h} years. ${m} g remain now. How much remains after ${h * n} years?`, kind: 'num', ans: m / 2 ** n, why: `${n} half-lives: ${m} ÷ 2^${n}.`}; },
      () => { const r = pick([5, 7, 10]), P = 1000 * ri(1, 9); return {q: `₹${P} grows continuously at ${r}% a year (dA/dt = ${r / 100}A). How much after 10 years (to the nearest rupee)?`, kind: 'num', ans: Math.round(P * Math.exp(r / 10)), why: `A = ${P}e^(${r / 100} × 10) = ${P}e^${r / 10}.`}; }
    ])()]
  },
  world: [
    ['Medicine', 'How fast a drug leaves the bloodstream follows dC/dt = −kC, which sets how often a patient takes a tablet.'],
    ['Epidemiology', 'The SIR equations predicted how COVID-19 waves would grow and shrink, and how much distancing would flatten the peak.'],
    ['Archaeology', 'Carbon dating solves dN/dt = −λN backwards: the fraction of carbon-14 left gives the age of bones, wood and cloth.'],
    ['Engineering', 'Circuits, car suspensions and bridges are all modelled with differential equations, so engineers can see how they respond before they build.']
  ],
  init() {
    const svg = $('gs9');
    buttons('sEq', EQS.map(e => e[0]), i => { ei = i; if (i === 2 && Math.abs(P9[1]) < 0.3) P9 = [-1, 2]; drawS(); }, ei);
    svg.addEventListener('click', e => { if (!G9) return; const r = svg.getBoundingClientRect(); const x = G9.IX((e.clientX - r.left) / r.width * 600), y = G9.IY((e.clientY - r.top) / r.height * 520); P9 = [Math.round(x * 4) / 4, Math.round(y * 4) / 4]; if (ei === 2 && P9[1] === 0) P9[1] = 0.25; drawS(); });
    buttons('sClr', ['Reset start point'], () => { P9 = [-2, 0.5]; drawS(); }, -1);
    const g = sliders(['sh'], v => { H9 = v.sh; drawS(); }); H9 = g().sh; drawS();
    const c = sliders(['c0', 'ca', 'ck'], drawCool); drawCool(c());
  }
};
