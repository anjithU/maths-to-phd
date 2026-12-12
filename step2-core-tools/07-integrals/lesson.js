const IF = [['x²', x => x * x, x => x ** 3 / 3], ['sin x', Math.sin, x => -Math.cos(x)], ['eˣ', Math.exp, Math.exp], ['x³ − 3x', x => x ** 3 - 3 * x, x => x ** 4 / 4 - 1.5 * x * x], ['1/(1 + x²)', x => 1 / (1 + x * x), Math.atan]];
const RULES = ['Left', 'Right', 'Midpoint', 'Trapezium'];
let ifn = 0, rule = 2, IV = {in: 6, ia: 0, ib: 2};
function drawI() {
  const [, f, F] = IF[ifn], {in: n} = IV; let a = IV.ia, b = IV.ib; if (a === b) b = a + 0.5;
  const lo = Math.min(a, b), hi = Math.max(a, b), ys = range(0, 60).map(i => f(-3 + i / 10));
  const g = graph($('gi7'), [-3.2, 3.2], [Math.min(-1, ...ys), Math.min(Math.max(1.5, ...ys), 12)], 480); g.grid().axes(true, 1);
  const h = (hi - lo) / n; let S = 0;
  for (let i = 0; i < n; i++) {
    const x0 = lo + i * h, x1 = x0 + h;
    if (rule === 3) { const y0 = f(x0), y1 = f(x1); S += (y0 + y1) / 2 * h; g.poly([[x0, 0], [x0, y0], [x1, y1], [x1, 0]], (y0 + y1) >= 0 ? 'var(--a)' : 'var(--b)', 'var(--ink)', 0.35); }
    else { const y = f(rule === 0 ? x0 : rule === 1 ? x1 : x0 + h / 2); S += y * h; g.poly([[x0, 0], [x0, y], [x1, y], [x1, 0]], y >= 0 ? 'var(--a)' : 'var(--b)', 'var(--ink)', 0.35); }
  }
  g.fn(f, 'var(--ink)', 3.5).line(lo, -100, lo, 100, 'var(--mute)', 1).line(hi, -100, hi, 100, 'var(--mute)', 1).draw();
  const exact = F(hi) - F(lo), sign = a <= b ? 1 : -1;
  kv('iKv', [['Rule', `${RULES[rule]}, ${n} strip${n > 1 ? 's' : ''} of width ${r2(h)}`], ['Sum of strips', String(r2(sign * S))], [`Exact ∫ from ${a} to ${b}`, `${r2(sign * exact)}  (F(b) − F(a))`], ['Error', Math.abs(S - exact) < 5e-5 ? 'under 0.0001' : String(Math.abs(S - exact).toPrecision(2))]].map(([k, v]) => [mm(k), mm(v)]));
}
const LOG7 = [0, 18, 34, 47, 55, 60, 62, 60, 52, 40, 30, 30, 32, 20, 6, 0];
function drawW7(v) {
  const t = v.wt7, k = t / 10, g = graph($('gw7'), [0, 150], [0, 70], 380); g.grid(10).axes(false);
  for (let i = 0; i < k; i++) g.poly([[i * 10, 0], [i * 10, LOG7[i]], [i * 10 + 10, LOG7[i + 1]], [i * 10 + 10, 0]], 'var(--a)', 'var(--ink)', 0.35);
  for (let i = 0; i < 15; i++) g.line(i * 10, LOG7[i], i * 10 + 10, LOG7[i + 1], 'var(--ink)', 3);
  LOG7.forEach((s, i) => g.dot(i * 10, s, 'var(--ink)', 4));
  for (let x = 30; x <= 150; x += 30) g.text(x, -3, x + ' s', 'var(--mute)', 'middle', 13);
  g.line(t, 0, t, 70, 'var(--hit)', 2).draw();
  let d = 0; for (let i = 0; i < k; i++) d += (LOG7[i] + LOG7[i + 1]) / 2 * 10 / 3.6;
  kv('w7Kv', [['Speed now', `${LOG7[k]} km/h`], ['Distance so far (shaded area)', `${Math.round(d)} m`], ['Average speed so far', t ? `${r2(d / t * 3.6)} km/h` : '—']]);
}
const fx = v => mm(v === Math.PI ? 'π' : v === Math.PI / 2 ? 'π/2' : v === Math.PI / 4 ? 'π/4' : String(v));
const L = {
  key: 'mtp-s2-l7',
  langs: [['Python', 'py', 'python3 integrals.py'], ['JavaScript', 'js', 'node integrals.js'], ['C++', 'cpp', 'g++ -std=c++17 integrals.cpp -o integrals && ./integrals']],
  ideas: [
    ['∫ f dx = F + C', 'Antiderivative', 'F is an antiderivative of f if F′ = f. All of them differ by a constant C.'],
    ['xⁿ⁺¹/(n+1)', 'Standard integrals', '∫xⁿ dx = xⁿ⁺¹/(n + 1) (n ≠ −1), ∫1/x dx = log|x|, ∫eˣ dx = eˣ, ∫cos x dx = sin x, ∫sin x dx = −cos x.'],
    ['u = g(x)', 'Substitution', 'If the integrand is f(g(x))·g′(x), put u = g(x) to get ∫f(u) du. The chain rule backwards.'],
    ['sin²x', 'Trig identities', 'Rewrite with sin²x = (1 − cos 2x)/2, products to sums, and so on, before integrating.'],
    ['1/(x² + a²)', 'Particular functions', '∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), and their relatives.'],
    ['A/(x−a) + B/(x−b)', 'Partial fractions', 'Split a rational function into simple fractions, then integrate each to a log.'],
    ['∫u dv', 'By parts', '∫u v′ dx = u v − ∫u′ v dx. The product rule backwards. Choose u with the ILATE order.'],
    ['lim Σ', 'Definite integral', '∫ₐᵇ f(x) dx is the limit of the sum of strip areas as the strips get thin.'],
    ['F(b) − F(a)', 'Fundamental theorem', 'If F′ = f, then ∫ₐᵇ f dx = F(b) − F(a). Also d/dx ∫ₐˣ f(t) dt = f(x).'],
    ['∫₋ₐᵃ', 'Properties', 'Odd functions integrate to 0 on [−a, a]; even ones give twice [0, a]; and ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.']
  ],
  topics: {
    basic: ['Standard integrals', () => pick([
      () => { const n = ri(1, 4), c = ri(1, 4), a = ri(0, 1), b = ri(2, 3); return {q: `Evaluate ∫ from ${a} to ${b} of ${c === 1 ? '' : c}x^${n} dx.`, kind: 'num', ans: c * (b ** (n + 1) - a ** (n + 1)) / (n + 1), why: `${c}x^${n + 1}/${n + 1} from ${a} to ${b}.`}; },
      () => { const b = pick([[Math.PI, 2], [Math.PI / 2, 1]]); return {q: `Evaluate ∫ from 0 to ${fx(b[0])} of sin x dx.`, kind: 'num', ans: b[1], why: `[−cos x] = −cos(${fx(b[0])}) + cos 0 = ${b[1]}.`}; },
      () => { const k = ri(2, 5); return {q: `Evaluate ∫ from 1 to ${k} of 1/x dx (2 decimal places).`, kind: 'num', ans: Math.log(k), why: `[log x] from 1 to ${k} = log ${k}.`}; },
      () => mcq('∫(2x + 3) dx equals', 'x² + 3x + C', ['2 + C', 'x² + C', '2x² + 3x + C'], 'Integrate each term: 2 × x²/2 + 3x.'),
      () => mcq('∫ sec²x dx equals', 'tan x + C', ['sec x tan x + C', 'sec³x/3 + C', '−cot x + C'], 'Because (tan x)′ = sec²x.')
    ])()],
    subst: ['Substitution', () => pick([
      () => { const n = ri(2, 4); return {q: `Evaluate ∫ from 0 to 1 of 2x(x² + 1)^${n} dx (u = x² + 1).`, kind: 'num', ans: (2 ** (n + 1) - 1) / (n + 1), why: `∫ from u = 1 to 2 of u^${n} du = (2^${n + 1} − 1)/${n + 1}.`}; },
      () => { const k = ri(2, 4); return {q: `Evaluate ∫ from 0 to 1 of ${k}x^${k - 1} e^(x^${k}) dx.`, kind: 'num', ans: Math.E - 1, why: `u = x^${k}, du = ${k}x^${k - 1} dx, so it is ∫₀¹ eᵘ du = e − 1.`}; },
      () => ({q: 'Evaluate ∫ from 0 to π/2 of sin x cos x dx.', kind: 'num', ans: 0.5, why: 'u = sin x, du = cos x dx: ∫₀¹ u du = 1/2.'}),
      () => mcq('∫ (2x)/(x² + 1) dx equals', 'log(x² + 1) + C', ['tan⁻¹x + C', '2 log x + C', '1/(x² + 1) + C'], 'The top is the derivative of the bottom: ∫f′/f = log|f|.')
    ])()],
    trig: ['Trig identities', () => pick([
      () => ({q: 'Evaluate ∫ from 0 to π of sin²x dx (π is fine).', kind: 'num', ans: Math.PI / 2, why: 'sin²x = (1 − cos 2x)/2, so the integral is π/2 − 0.'}),
      () => ({q: 'Evaluate ∫ from 0 to π/2 of cos²x dx (π is fine).', kind: 'num', ans: Math.PI / 4, why: 'cos²x = (1 + cos 2x)/2 gives π/4.'}),
      () => { const k = ri(2, 4); return {q: `Evaluate ∫ from 0 to π of sin(${k}x) sin x dx.`, kind: 'num', ans: 0, why: `2 sin(${k}x) sin x = cos(${k - 1}x) − cos(${k + 1}x), and each integrates to 0 over [0, π].`}; },
      () => mcq('∫ tan²x dx equals', 'tan x − x + C', ['tan³x/3 + C', 'sec²x + C', 'tan x + x + C'], 'tan²x = sec²x − 1.')
    ])()],
    special: ['Particular functions', () => pick([
      () => { const a = ri(1, 4); return {q: `Evaluate ∫ from 0 to ${a} of 1/(x² + ${a * a}) dx (π is fine).`, kind: 'num', ans: Math.PI / (4 * a), why: `(1/${a}) tan⁻¹(x/${a}) from 0 to ${a} = (1/${a})(π/4).`}; },
      () => { const a = ri(1, 4); return {q: `Evaluate ∫ from 0 to ${a} of 1/√(${a * a} − x²) dx (π is fine).`, kind: 'num', ans: Math.PI / 2, why: `sin⁻¹(x/${a}) from 0 to ${a} = π/2.`}; },
      () => mcq('∫ dx/(x² − a²) equals', '(1/2a) log|(x − a)/(x + a)| + C', ['(1/a) tan⁻¹(x/a) + C', 'sin⁻¹(x/a) + C', 'log|x² − a²| + C'], 'Split into partial fractions: 1/(2a) [1/(x − a) − 1/(x + a)].')
    ])()],
    partial: ['Partial fractions', () => pick([
      () => { const a = ri(1, 3), b = a + ri(1, 3); return {q: `1/((x + ${a})(x + ${b})) = A/(x + ${a}) + B/(x + ${b}). Find A.`, kind: 'num', ans: 1 / (b - a), why: `Cover up x + ${a} and put x = −${a}: A = 1/(−${a} + ${b}).`}; },
      () => { const a = ri(1, 3), b = a + ri(1, 2); return {q: `Evaluate ∫ from 0 to 1 of 1/((x + ${a})(x + ${b})) dx (2 decimal places).`, kind: 'num', ans: (Math.log((1 + a) / (1 + b)) - Math.log(a / b)) / (b - a), why: `Split as (1/${b - a})[1/(x + ${a}) − 1/(x + ${b})], then integrate to logs.`}; },
      () => { const a = ri(1, 4); return {q: `x/((x − ${a})(x + ${a})) = A/(x − ${a}) + B/(x + ${a}). Find A.`, kind: 'num', ans: 0.5, why: `At x = ${a}: A = ${a}/(2 × ${a}) = 1/2.`}; }
    ])()],
    parts: ['By parts', () => pick([
      () => ({q: 'Evaluate ∫ from 0 to 1 of x eˣ dx.', kind: 'num', ans: 1, why: 'u = x, dv = eˣ dx: [x eˣ − eˣ] from 0 to 1 = 0 − (−1) = 1.'}),
      () => ({q: 'Evaluate ∫ from 0 to π of x sin x dx (π is fine).', kind: 'num', ans: Math.PI, why: 'u = x: [−x cos x + sin x] from 0 to π = π.'}),
      () => ({q: 'Evaluate ∫ from 1 to e of log x dx.', kind: 'num', ans: 1, why: 'u = log x, dv = dx: [x log x − x] from 1 to e = 0 − (−1) = 1.'}),
      () => ({q: 'Evaluate ∫ from 0 to π/2 of x cos x dx (2 decimal places).', kind: 'num', ans: Math.PI / 2 - 1, why: '[x sin x + cos x] from 0 to π/2 = π/2 − 1.'}),
      () => mcq('In ∫ x² log x dx, which should be u (by ILATE)?', 'log x', ['x²', 'Either works equally', 'Neither'], 'ILATE: Inverse trig, Log, Algebraic, Trig, Exponential. L comes before A.')
    ])()],
    defn: ['Definite integrals and properties', () => pick([
      () => { const a = ri(1, 3), k = ri(3, 5); return {q: `Evaluate ∫ from −${a} to ${a} of x^${k * 2 - 1} cos x dx.`, kind: 'num', ans: 0, why: 'The integrand is odd, so the two halves cancel.'}; },
      () => { const a = ri(1, 3); return {q: `Evaluate ∫ from −${a} to ${a} of |x| dx.`, kind: 'num', ans: a * a, why: `Even function: 2 × ∫₀^${a} x dx = ${a * a}.`}; },
      () => ({q: 'Evaluate ∫ from 0 to π/2 of sin x/(sin x + cos x) dx (π is fine).', kind: 'num', ans: Math.PI / 4, why: 'Replace x by π/2 − x to get the same integral with cos on top. Adding, 2I = π/2.'}),
      () => { const c = ri(1, 5), a = ri(0, 2), b = ri(3, 5); return {q: `Given ∫ from ${a} to ${b} of f = ${c}, find ∫ from ${b} to ${a} of f.`, kind: 'num', ans: -c, why: 'Swapping the limits changes the sign.'}; },
      () => { const k = ri(2, 4), x = ri(1, 3); return {q: `F(x) = ∫ from 0 to x of t^${k} dt. Find F′(${x}).`, kind: 'num', ans: x ** k, why: `By the fundamental theorem F′(x) = x^${k}.`}; }
    ])()]
  },
  world: [
    ['Physics', 'Distance is the integral of speed, work is the integral of force over distance, and charge is the integral of current over time.'],
    ['Medicine', 'Doctors measure how much of a drug the body absorbed as the area under the blood-concentration curve (AUC).'],
    ['Economics', 'Consumer surplus is the area between the demand curve and the price line: the total value buyers get beyond what they pay.'],
    ['Statistics', 'Every probability for a continuous measurement, like height or exam score, is an area under its probability density curve.']
  ],
  init() {
    buttons('iFn', IF.map(f => f[0]), i => { ifn = i; drawI(); }, ifn);
    buttons('iRule', RULES, i => { rule = i; drawI(); }, rule);
    const g = sliders(['in', 'ia', 'ib'], v => { IV = v; drawI(); }); IV = g(); drawI();
    const w = sliders(['wt7'], drawW7); drawW7(w());
  }
};
