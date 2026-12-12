let BV = {bs: 18, bx: 1.5};
function drawBox() {
  const s = BV.bs, x = Math.min(BV.bx, s / 2 - 0.05), V = t => t * (s - 2 * t) ** 2, dV = t => (s - 2 * t) * (s - 6 * t), best = s / 6;
  const g = graph($('gbox'), [-1, s + 1 + s * 0.9], [-1, s + 1], Math.round(540 * (s + 2) / (1.9 * s + 2)) + 60);
  g.poly([[0, 0], [s, 0], [s, s], [0, s]], 'var(--line)', 'var(--ink)', 0.5);
  [[0, 0], [s - x, 0], [0, s - x], [s - x, s - x]].forEach(([a, b]) => g.poly([[a, b], [a + x, b], [a + x, b + x], [a, b + x]], 'var(--bg)', 'var(--hit)', 1));
  const ox = s + 2, w = (s - 2 * x) * 0.55, hgt = x * 0.9, dx = w * 0.45, dy = w * 0.3, y0 = s * 0.15;
  g.poly([[ox, y0], [ox + w, y0], [ox + w + dx, y0 + dy], [ox + dx, y0 + dy]], 'var(--line)', 'var(--ink)', 0.4).poly([[ox, y0], [ox + w, y0], [ox + w, y0 + hgt], [ox, y0 + hgt]], 'var(--a)', 'var(--ink)', 0.35).poly([[ox + w, y0], [ox + w + dx, y0 + dy], [ox + w + dx, y0 + dy + hgt], [ox + w, y0 + hgt]], 'var(--b)', 'var(--ink)', 0.35).draw();
  const vmax = V(best), gv = graph($('gv6'), [0, s / 2], [0, vmax * 1.15], 300);
  gv.axes(false); const n = 120;
  for (let i = 0; i < n; i++) { const a = i / n * s / 2, b = (i + 1) / n * s / 2; gv.line(a, V(a), b, V(b), dV((a + b) / 2) > 0 ? 'var(--a)' : 'var(--b)', 4); }
  const m = dV(x), span = s / 12;
  gv.line(x - span, V(x) - m * span, x + span, V(x) + m * span, 'var(--ink)', 2).dot(best, vmax, 'var(--hit)', 6).dot(x, V(x), 'var(--ink)', 8).text(best, vmax * 1.08, 'max', 'var(--hit)', 'middle', 14).draw();
  kv('bKv', [['Base, height', `${r2(s - 2 * x)} × ${r2(s - 2 * x)} cm, ${r2(x)} cm tall`], ['Volume V(x)', `${r2(V(x))} cm³`], ['V′(x) = (s − 2x)(s − 6x)', `${r2(m)}: ${Math.abs(m) < 0.5 ? 'flat, at a critical point' : m > 0 ? 'rising, cut more' : 'falling, cut less'}`], ['Best cut s/6', `${r2(best)} cm gives ${r2(vmax)} cm³`]].map(([k, v]) => [k, mm(v)]));
}
function drawLad(v) {
  const x = v.lx, y = Math.sqrt(25 - x * x), dxdt = 0.5, dydt = -x / y * dxdt, g = graph($('glad'), [-0.6, 5.6], [-0.4, 5.4], 460);
  g.line(0, 0, 0, 5.3, 'var(--ink)', 5).line(0, 0, 5.5, 0, 'var(--ink)', 5).line(x, 0, 0, y, 'var(--hit)', 6).dot(x, 0, 'var(--a)', 8).dot(0, y, 'var(--b)', 8);
  g.line(x, 0.25, x + 0.8, 0.25, 'var(--a)', 3).line(0.25, y, 0.25, Math.max(0, y + dydt * 0.8), 'var(--b)', 3).text(x / 2 + 0.2, y / 2 + 0.2, '5 m', 'var(--ink)', 'start', 15).draw();
  const ang = Math.atan2(y, x) / deg;
  kv('lKv', [['Top height y = √(25 − x²)', `${r2(y)} m`], ['Foot speed dx/dt', '0.5 m/s'], ['Top speed dy/dt = −(x/y)(0.5)', `${r2(dydt)} m/s`], ['Angle with floor', `${r2(ang)}°`]].map(([k, v]) => [k, mm(v)]));
}
const fac = a => a === 0 ? 'x' : `(x ${a < 0 ? '+' : '−'} ${Math.abs(a)})`;
const cubic = () => { let a, b; do { a = ri(-4, 3); b = ri(-3, 5); } while (a >= b); return [a, b]; };
const L = {
  key: 'mtp-s2-l6',
  langs: [['Python', 'py', 'python3 optimise.py'], ['JavaScript', 'js', 'node optimise.js'], ['Rust', 'rs', 'rustc optimise.rs && ./optimise']],
  ideas: [
    ['dy/dx', 'Rate of change', 'dy/dx is how fast y changes per unit of x. With time t: velocity, growth rate, marginal cost.'],
    ['chain in t', 'Related rates', 'If two quantities are linked, differentiate the link with respect to time to connect their rates.'],
    ['f′ > 0', 'Increasing and decreasing', 'f′ > 0 on an interval means increasing there; f′ < 0 means decreasing; f′ = 0 throughout means constant.'],
    ['f′(c) = 0', 'Critical points', 'Points where f′(c) = 0 or f′ does not exist. Every local max or min of a nice function is one.'],
    ['+ to −', 'First derivative test', 'f′ changes from + to − at c: local max. From − to +: local min. No change: point of inflection.'],
    ['f″(c)', 'Second derivative test', 'f′(c) = 0 and f″(c) < 0: local max. f″(c) > 0: local min. f″(c) = 0: the test fails.'],
    ['[a, b]', 'Absolute extremes', 'On a closed interval, compare f at every critical point and at both ends. The biggest and smallest win.'],
    ['model', 'Optimisation', 'Write the quantity as a function of one variable, find where its derivative is zero, and check it is a max or min.']
  ],
  topics: {
    rate: ['Rate of change', () => pick([
      () => { const r = ri(2, 10), k = ri(1, 4); return {q: `A circle's radius grows at ${k} cm/s. How fast is its area growing when r = ${r} cm? (Answer in cm²/s; π is fine.)`, kind: 'num', ans: 2 * Math.PI * r * k, why: `dA/dt = 2πr dr/dt = 2π × ${r} × ${k} = ${2 * r * k}π.`}; },
      () => { const a = ri(2, 9), k = ri(1, 5); return {q: `A cube's edge grows at ${k} cm/s. How fast is its volume growing when the edge is ${a} cm (cm³/s)?`, kind: 'num', ans: 3 * a * a * k, why: `dV/dt = 3a² da/dt = 3 × ${a * a} × ${k}.`}; },
      () => { const c = ri(2, 6), b = ri(5, 30), x = ri(2, 12); return {q: `The cost of making x items is C(x) = ${c}x² + ${b}x + 500. Find the marginal cost when x = ${x}.`, kind: 'num', ans: 2 * c * x + b, why: `C′(x) = ${2 * c}x + ${b}.`}; },
      () => { const [x, y, L] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), k = pick([1, 2, 0.5]); return {q: `A ${L} m ladder slides: its foot moves away at ${k} m/s. How fast does the top move when the foot is ${x} m from the wall (m/s, negative = down)?`, kind: 'num', ans: -x / y * k, why: `x dx/dt + y dy/dt = 0 with y = ${y}, so dy/dt = −(${x}/${y}) × ${k}.`}; }
    ])()],
    incdec: ['Increasing and decreasing', () => pick([
      () => { const [a, b] = cubic(), dec = Math.random() < 0.5; return mcq(`f′(x) = ${fac(a)}${fac(b)}. On which interval${dec ? ' is f decreasing' : 's is f increasing'}?`, mm(dec ? `(${a}, ${b})` : `(−∞, ${a}) and (${b}, ∞)`), (dec ? [`(−∞, ${a}) and (${b}, ∞)`, `(${a}, ∞)`, `(−∞, ${b})`] : [`(${a}, ${b})`, `(${b}, ∞) only`, `(−∞, ${a}) only`]).map(mm), 'The product is negative between the roots and positive outside them.'); },
      () => { const m = riNZ(-4, 4), b = ri(-5, 5); return mcq(mm(`Is f(x) = ${poly([[m, 'x'], [b, '']])} increasing or decreasing on ℝ?`), m > 0 ? 'Strictly increasing' : 'Strictly decreasing', ['Strictly increasing', 'Strictly decreasing', 'Neither'], mm(`f′(x) = ${m}, which is ${m > 0 ? 'positive' : 'negative'} everywhere.`)); },
      () => mcq('Is f(x) = eˣ increasing on ℝ?', 'Yes, strictly', ['No', 'Only for x > 0', 'Only for x < 0'], 'f′(x) = eˣ > 0 for every x.'),
      () => { const c = ri(-4, 4); return {q: `f(x) = ${poly([[1, 'x²'], [-2 * c, 'x'], [7, '']])} decreases on (−∞, k) and increases on (k, ∞). Find k.`, kind: 'num', ans: c, why: `f′(x) = ${poly([[2, 'x'], [-2 * c, '']])} = 0 at x = ${mm(String(c))}.`}; },
    ])()],
    crit: ['Critical points', () => pick([
      () => { const [a, b] = cubic(), w = Math.random() < 0.5; return {q: `f′(x) = 3${fac(a)}${fac(b)}. At which x does f have a local ${w ? 'maximum' : 'minimum'}?`, kind: 'num', ans: w ? a : b, why: mm(`f′ goes + → − at the smaller root ${a} (max) and − → + at the larger root ${b} (min).`)}; },
      () => { const a = riNZ(-4, 4), b = ri(-8, 8); return {q: `f(x) = ${poly([[1, 'x²'], [-2 * a, 'x'], [b, '']])}. Find its minimum value.`, kind: 'num', ans: b - a * a, why: mm(`f′(x) = 0 at x = ${a}, and f(${a}) = ${b - a * a}.`)}; },
      () => { const k = ri(1, 4); return {q: `f(x) = x³ − ${3 * k * k}x. Find the x of its local maximum.`, kind: 'num', ans: -k, why: `f′(x) = 3x² − ${3 * k * k} = 0 at ±${k}; f″(−${k}) = −${6 * k} < 0.`}; }
    ])()],
    second: ['Second derivative test', () => pick([
      () => { const c = riNZ(-4, 4), v = riNZ(-6, 6); return mcq(mm(`f′(${c}) = 0 and f″(${c}) = ${v}. What is x = ${c}?`), v < 0 ? 'A local maximum' : 'A local minimum', ['A local maximum', 'A local minimum', 'Cannot tell'], v < 0 ? 'f″ < 0: concave down, a peak.' : 'f″ > 0: concave up, a valley.'); },
      () => mcq('f(x) = x⁴ at x = 0: f′(0) = 0 and f″(0) = 0. What can the second derivative test say?', 'Nothing: the test fails', ['A local maximum', 'A point of inflection', 'Nothing: the test fails'], 'f″(0) = 0 is inconclusive. (The first derivative test shows it is a minimum.)'),
      () => mcq('f(x) = x³ at x = 0 is a', 'Point of inflection', ['Local maximum', 'Local minimum', 'Point of inflection'], 'f′ = 3x² ≥ 0 does not change sign, so 0 is neither a max nor a min.')
    ])()],
    absolute: ['Absolute max and min', () => pick([
      () => { const k = ri(1, 3), a = -k - ri(0, 2), b = k + ri(0, 2), f = x => x ** 3 - 3 * k * k * x, w = Math.random() < 0.5, vals = [a, b, k, -k].map(f); return {q: `Find the absolute ${w ? 'maximum' : 'minimum'} of f(x) = x³ − ${3 * k * k}x on [${mm(String(a))}, ${b}].`, kind: 'num', ans: w ? Math.max(...vals) : Math.min(...vals), why: mm(`Compare f at the ends and the critical points ±${k}: ${[a, -k, k, b].map(x => `f(${x}) = ${f(x)}`).join(', ')}.`)}; },
      () => { const a = ri(0, 2), b = ri(3, 6); return {q: `Find the absolute maximum of f(x) = sin x + cos x on [0, π] (2 decimal places).`, kind: 'num', ans: Math.SQRT2, why: 'f′ = cos x − sin x = 0 at π/4, where f = √2; the ends give 1 and −1.'}; }
    ])()],
    optim: ['Optimisation problems', () => pick([
      () => { const s = 6 * ri(1, 5); return {q: `Squares of side x are cut from the corners of a ${s} cm square sheet to fold an open box. Which x gives the largest volume (cm)?`, kind: 'num', ans: s / 6, why: `V = x(${s} − 2x)², V′ = (${s} − 2x)(${s} − 6x) = 0 at x = ${s / 6}.`}; },
      () => { const n = 2 * ri(3, 20); return {q: `Two positive numbers add to ${n}. What is the largest possible product?`, kind: 'num', ans: n * n / 4, why: `P = x(${n} − x), P′ = ${n} − 2x = 0 at x = ${n / 2}.`}; },
      () => { const p = 4 * ri(3, 15); return {q: `A rectangle has perimeter ${p} m. What is the largest area it can have (m²)?`, kind: 'num', ans: p * p / 16, why: `A = x(${p / 2} − x) is largest at x = ${p / 4}: a square.`}; },
      () => { const a = 2 * ri(2, 10); return {q: `Find the minimum of x + ${a * a / 4}/x for x > 0.`, kind: 'num', ans: a, why: `f′ = 1 − ${a * a / 4}/x² = 0 at x = ${a / 2}; f = ${a / 2} + ${a / 2}.`}; }
    ])()]
  },
  world: [
    ['Business', 'Marginal cost and marginal revenue are derivatives. Profit is largest where they are equal, which is where the derivative of profit is zero.'],
    ['Packaging', 'Can makers choose the height and radius that use the least metal for a given volume. The calculus answer is height = diameter.'],
    ['Medicine', 'Drug doses are timed using the rate at which the concentration in blood rises and falls, so the peak stays below a toxic level.'],
    ['Machine learning', 'Gradient descent finds the bottom of an error surface by stepping against the derivative, thousands of times.']
  ],
  init() {
    const g = sliders(['bs', 'bx'], v => { BV = v; drawBox(); }); BV = g(); drawBox();
    buttons('bBest', ['Jump to the best cut'], () => { $('bx').value = BV.bs / 6; $('bx').dispatchEvent(new Event('input')); }, -1);
    const l = sliders(['lx'], drawLad); drawLad(l());
  }
};
