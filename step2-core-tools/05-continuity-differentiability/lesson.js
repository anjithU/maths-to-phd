const FNS = [
  ['x²', x => x * x],
  ['|x − 1|', x => Math.abs(x - 1)],
  ['⌊x⌋ (jump)', x => Math.floor(x + 1e-12)],
  ['∛x (vertical)', x => Math.cbrt(x)],
  ['(x² − 1)/(x − 1) (hole)', x => Math.abs(x - 1) < 1e-12 ? NaN : (x * x - 1) / (x - 1)],
  ['sin x', Math.sin]
];
let fi = 1, HV = {pa: 1, ph: 1};
function drawC() {
  const f = FNS[fi][1], a = HV.pa, h = HV.ph, g = graph($('gc5'), [-3.5, 3.5], [-3, 4], 480);
  g.grid().axes(true, 1).fn(f, 'var(--ink)', 3.5);
  const fa = f(a), L = f(a - h), R = f(a + h), ok = isFinite(fa);
  const y0 = ok ? fa : (f(a - 1e-6) + f(a + 1e-6)) / 2;
  g.line(a - h, L, a, y0, 'var(--b)', 3).line(a, y0, a + h, R, 'var(--a)', 3).dot(a - h, L, 'var(--b)', 6).dot(a + h, R, 'var(--a)', 6);
  if (ok) g.dot(a, fa, 'var(--hit)', 8); else g.ring(a, y0, 'var(--hit)', 8);
  g.draw();
  const lL = f(a - 1e-7), lR = f(a + 1e-7), cont = ok && Math.abs(lL - fa) < 1e-3 && Math.abs(lR - fa) < 1e-3;
  const e = 1e-6, sL = ok ? (fa - f(a - e)) / e : NaN, sR = ok ? (f(a + e) - fa) / e : NaN;
  const diff = cont && Math.abs(sL - sR) < 1e-2 && Math.abs(sL) < 1e3;
  const s = v => !isFinite(v) ? 'undefined' : Math.abs(v) > 1e3 ? 'huge (→ ∞)' : String(r2(v));
  kv('cKv', [['f(a)', ok ? String(r2(fa)) : 'not defined'], ['Left limit, right limit', `${r2(lL)}, ${r2(lR)}`], ['Continuous at a?', cont ? 'Yes' : !ok ? 'No: f(a) is not defined' : 'No: there is a jump'], ['Left chord slope', s((y0 - L) / h)], ['Right chord slope', s((R - y0) / h)], ['Differentiable at a?', diff ? `Yes, f′(a) = ${r2((sL + sR) / 2)}` : !cont ? 'No: not even continuous' : Math.abs(sL) >= 1e3 ? 'No: vertical tangent' : 'No: a corner (left ≠ right)']].map(([k, v]) => [k, mm(v)]));
}
function drawW(v) {
  const t = v.wt, r = 1, g = graph($('gw5'), [-0.5, 13.2], [-0.3, 3], 300);
  g.line(-0.5, 0, 13.2, 0, 'var(--ink)', 2).param(s => r * (s - Math.sin(s)), s => r * (1 - Math.cos(s)), 0, 4 * Math.PI, 'var(--line)', 2);
  if (t > 0.05) g.param(s => r * (s - Math.sin(s)), s => r * (1 - Math.cos(s)), 0, t, 'var(--a)', 3.5);
  g.circle(r * t, r, r, 'var(--b)', 2.5);
  const px = r * (t - Math.sin(t)), py = r * (1 - Math.cos(t)), dx = r * (1 - Math.cos(t)), dy = r * Math.sin(t);
  g.line(r * t, r, px, py, 'var(--b)', 2).line(px, py, px + dx * 0.8, py + dy * 0.8, 'var(--hit)', 3.5).dot(px, py, 'var(--hit)', 8).draw();
  kv('wKv', [['dx/dt = r(1 − cos t)', String(r2(dx))], ['dy/dt = r sin t', String(r2(dy))], ['dy/dx', dx < 1e-6 ? 'undefined (cusp)' : String(r2(dy / dx))], ['Speed', `${r2(Math.hypot(dx, dy))} × bike speed`]].map(([k, v]) => [k, mm(v)]));
}
const xs = () => pick([0.5, 1, 2, 3, -1, -2]);
const L = {
  key: 'mtp-s2-l5',
  langs: [['Python', 'py', 'python3 derivatives.py'], ['JavaScript', 'js', 'node derivatives.js'], ['C++', 'cpp', 'g++ -std=c++17 derivatives.cpp -o derivatives && ./derivatives']],
  ideas: [
    ['lim = f(c)', 'Continuity', 'f is continuous at c if the left limit, right limit and f(c) all exist and are equal.'],
    ['f ± g, fg, f/g', 'Algebra of continuity', 'Sums, products and quotients (where the bottom is not 0) of continuous functions are continuous, and so are compositions.'],
    ['diff ⇒ cont', 'Differentiable means continuous', 'Every differentiable function is continuous, but not the other way: |x| is continuous with a corner at 0.'],
    ['f′(g(x))·g′(x)', 'Chain rule', 'Differentiate the outside, keep the inside, then multiply by the derivative of the inside.'],
    ['1/√(1 − x²)', 'Inverse trig', '(sin⁻¹x)′ = 1/√(1 − x²), (cos⁻¹x)′ = −1/√(1 − x²), (tan⁻¹x)′ = 1/(1 + x²).'],
    ['dy/dx', 'Implicit differentiation', 'Differentiate both sides of an equation in x and y, treating y as a function of x, and solve for dy/dx.'],
    ['eˣ, 1/x', 'Exponential and log', '(eˣ)′ = eˣ and (log x)′ = 1/x. Also (aˣ)′ = aˣ log a.'],
    ['log y', 'Logarithmic differentiation', 'For y = f(x)^g(x) or big products, take log of both sides first, then differentiate.'],
    ['(dy/dt)/(dx/dt)', 'Parametric', 'If x and y both depend on t, dy/dx = (dy/dt) ÷ (dx/dt).'],
    ['d²y/dx²', 'Second derivative', 'Differentiate twice. It measures how fast the slope itself changes.']
  ],
  topics: {
    cont: ['Continuity', () => pick([
      () => { const c = ri(-2, 3), m = riNZ(-3, 4), b = ri(-4, 4), n = riNZ(-3, 3); return {q: mm(`f(x) = ${poly([[m, 'x'], [b, '']])} for x ≤ ${c}, and f(x) = ${term(n, 'x', true)} + k for x > ${c}. Find k so that f is continuous.`), kind: 'num', ans: m * c + b - n * c, why: mm(`Both pieces must agree at x = ${c}: ${m * c + b} = ${n * c} + k.`)}; },
      () => { const a = ri(1, 5); return {q: mm(`f(x) = (x² − ${a * a})/(x − ${a}) for x ≠ ${a}, and f(${a}) = k. Find k so that f is continuous.`), kind: 'num', ans: 2 * a, why: `The top factors as (x − ${a})(x + ${a}), so the limit is ${a} + ${a}.`}; },
      () => { const k = ri(2, 6); return {q: `f(x) = sin(${k}x)/x for x ≠ 0, and f(0) = c. Find c so that f is continuous at 0.`, kind: 'num', ans: k, why: `sin(${k}x)/x = ${k} × sin(${k}x)/(${k}x) → ${k} × 1.`}; },
      () => pick([['|x| at x = 0', 'Continuous, not differentiable'], ['⌊x⌋ at x = 2', 'Neither'], ['x² at x = 1', 'Both'], ['|x − 3| at x = 3', 'Continuous, not differentiable'], ['x|x| at x = 0', 'Both']].map(([f, r]) => () => mcq(`Is ${f} continuous? Differentiable?`, r, ['Both', 'Continuous, not differentiable', 'Neither', 'Differentiable, not continuous'], r === 'Both' ? 'Smooth there: left and right slopes agree.' : r === 'Neither' ? 'It jumps there.' : 'No jump, but the left and right slopes differ.')))()
    ])()],
    chain: ['Chain rule', () => pick([
      () => { const a = riNZ(-3, 4), b = ri(-3, 3), n = ri(2, 4), x = pick([0, 1, -1, 2]); return {q: mm(`y = (${poly([[a, 'x'], [b, '']])})^${n}. Find dy/dx at x = ${x}.`), kind: 'num', ans: n * (a * x + b) ** (n - 1) * a, why: mm(`dy/dx = ${n}(${poly([[a, 'x'], [b, '']])})^${n - 1} × ${a}.`)}; },
      () => { const k = ri(2, 4); return {q: `y = sin(x^${k}). Find dy/dx at x = 1 (2 decimal places).`, kind: 'num', ans: k * Math.cos(1), why: `dy/dx = cos(x^${k}) × ${k}x^${k - 1}; at 1 it is ${k} cos 1.`}; },
      () => { const a = ri(2, 5); return {q: `y = √(x² + ${a * a - 1}). Find dy/dx at x = 1.`, kind: 'num', ans: 1 / a, why: `dy/dx = x/√(x² + ${a * a - 1}) = 1/${a}.`}; }
    ])()],
    invtrig: ['Inverse trig derivatives', () => pick([
      () => { const x = pick([0, 0.5, -0.5, 0.6, 0.8]); return {q: `Find the derivative of sin⁻¹x at x = ${mm(String(x))}.`, kind: 'num', ans: 1 / Math.sqrt(1 - x * x), why: `1/√(1 − ${x}²) = 1/${r2(Math.sqrt(1 - x * x))}.`}; },
      () => { const x = ri(-3, 3); return {q: `Find the derivative of tan⁻¹x at x = ${mm(String(x))}.`, kind: 'num', ans: 1 / (1 + x * x), why: `1/(1 + ${x * x}).`}; },
      () => { const k = ri(2, 4); return {q: `y = tan⁻¹(${k}x). Find dy/dx at x = 0.`, kind: 'num', ans: k, why: `dy/dx = ${k}/(1 + ${k * k}x²) = ${k} at 0.`}; }
    ])()],
    implicit: ['Implicit differentiation', () => pick([
      () => { const [x, y] = pick([[3, 4], [4, 3], [-3, 4], [5, 12], [6, 8], [-8, 6]]); return {q: `On the circle x² + y² = ${x * x + y * y}, find dy/dx at (${mm(x + ', ' + y)}).`, kind: 'num', ans: -x / y, why: `2x + 2y dy/dx = 0, so dy/dx = −x/y = ${fr(-x, y)}.`}; },
      () => { const x = riNZ(-3, 3), y = riNZ(-3, 3), c = x * y; return {q: `xy = ${mm(String(c))}. Find dy/dx at (${mm(x + ', ' + y)}).`, kind: 'num', ans: -y / x, why: `y + x dy/dx = 0, so dy/dx = −y/x = ${fr(-y, x)}.`}; },
      () => { const x = ri(1, 3), y = ri(1, 3), c = x * x + x * y + y * y; return {q: `x² + xy + y² = ${c}. Find dy/dx at (${x}, ${y}).`, kind: 'num', ans: -(2 * x + y) / (x + 2 * y), why: `2x + y + x y′ + 2y y′ = 0, so y′ = −(2x + y)/(x + 2y) = ${fr(-(2 * x + y), x + 2 * y)}.`}; }
    ])()],
    explog: ['Exponentials and logs', () => pick([
      () => { const k = riNZ(-3, 3); return {q: mm(`y = e^(${term(k, 'x', true)}). Find dy/dx at x = 0.`), kind: 'num', ans: k, why: mm(`dy/dx = ${k}e^(${term(k, 'x', true)}), which is ${k} at 0.`)}; },
      () => { const a = ri(2, 5), x = ri(1, 4); return {q: `y = log(x² + ${a}) (natural log). Find dy/dx at x = ${x}.`, kind: 'num', ans: 2 * x / (x * x + a), why: `dy/dx = 2x/(x² + ${a}) = ${fr(2 * x, x * x + a)}.`}; },
      () => { const x = pick([1, 2]); return {q: `y = x·eˣ. Find dy/dx at x = ${x} (2 decimal places).`, kind: 'num', ans: (1 + x) * Math.exp(x), why: `Product rule: eˣ + x eˣ = (1 + x)eˣ = ${1 + x}e^${x}.`}; },
      () => { const x = pick([1, 2, Math.E]); return {q: `y = xˣ. Find dy/dx at x = ${x === Math.E ? 'e' : x} (2 decimal places).`, kind: 'num', ans: x ** x * (1 + Math.log(x)), why: 'log y = x log x, so y′/y = log x + 1 and y′ = xˣ(1 + log x).'}; },
      () => { const a = pick([2, 3, 10]); return {q: `y = ${a}ˣ. Find dy/dx at x = 0 (2 decimal places).`, kind: 'num', ans: Math.log(a), why: `(aˣ)′ = aˣ log a, so at 0 it is log ${a}.`}; }
    ])()],
    param: ['Parametric', () => pick([
      () => { const a = ri(2, 4), t = ri(-3, 3); return {q: `x = ${a}t², y = ${2 * a}t (a parabola). Find dy/dx at t = ${mm(String(t || 1))}.`, kind: 'num', ans: 1 / (t || 1), why: `dy/dt = ${2 * a}, dx/dt = ${2 * a}t, so dy/dx = 1/t.`}; },
      () => { const t = pick([30, 45, 60, 120, 135]); return {q: `x = cos θ, y = sin θ. Find dy/dx at θ = ${t}° (2 decimal places).`, kind: 'num', ans: -1 / Math.tan(t * deg), why: `dy/dx = cos θ/(−sin θ) = −cot θ.`}; },
      () => { const t = ri(1, 3); return {q: `x = t + 1/t, y = t − 1/t. Find dy/dx at t = ${t + 1}.`, kind: 'num', ans: (1 + 1 / (t + 1) ** 2) / (1 - 1 / (t + 1) ** 2), why: '(1 + 1/t²)/(1 − 1/t²) = (t² + 1)/(t² − 1).'}; }
    ])()],
    second: ['Second derivatives', () => pick([
      () => { const a = ri(1, 4), b = ri(-5, 5), n = ri(3, 5), x = ri(-2, 2); return {q: mm(`y = ${poly([[a, 'x^' + n], [b, 'x']])}. Find d²y/dx² at x = ${x}.`), kind: 'num', ans: a * n * (n - 1) * x ** (n - 2), why: `y″ = ${a * n * (n - 1)}x^${n - 2}.`}; },
      () => { const k = ri(2, 4); return {q: `y = sin(${k}x). Find d²y/dx² + ${k * k}y.`, kind: 'num', ans: 0, why: `y″ = −${k * k} sin(${k}x) = −${k * k}y, so the sum is 0.`}; },
      () => { const k = ri(2, 4); return {q: `y = e^(${k}x). Find d²y/dx² at x = 0.`, kind: 'num', ans: k * k, why: `y″ = ${k * k}e^(${k}x).`}; }
    ])()]
  },
  world: [
    ['Physics', 'Velocity is the derivative of position and acceleration is the second derivative. Newton\'s laws are statements about second derivatives.'],
    ['Finance', 'Continuous compounding uses eˣ: money growing at rate r satisfies dA/dt = rA, so A = Pe^(rt).'],
    ['Machine learning', 'Training a neural network uses the chain rule millions of times a second, under the name backpropagation.'],
    ['Engineering', 'Roads and rail tracks are designed so curvature (built from the second derivative) changes smoothly, so you are not jolted on a bend.']
  ],
  init() {
    buttons('fPick', FNS.map(f => f[0]), i => { fi = i; drawC(); }, fi);
    const g = sliders(['pa', 'ph'], v => { HV = v; drawC(); }); HV = g(); drawC();
    const w = sliders(['wt'], drawW); drawW(w());
  }
};
