let fk = 0, showDer = false;
const FN = [
  ['x²', x => x * x, x => 2 * x, "f′(x) = 2x"],
  ['x³ − 2x', x => x ** 3 - 2 * x, x => 3 * x * x - 2, "f′(x) = 3x² − 2"],
  ['sin x', Math.sin, Math.cos, "f′(x) = cos x"],
  ['cos x', Math.cos, x => -Math.sin(x), "f′(x) = −sin x"],
  ['1/x', x => 1 / x, x => -1 / (x * x), "f′(x) = −1/x²"],
  ['|x|', Math.abs, x => Math.sign(x), "f′(x) = sign of x, undefined at 0"]
];
function drawD12() {
  const [name, f, df, rule] = FN[fk], a = +$('da').value, h = +$('dh').value, g = graph($('gd12'), [-3.5, 3.5], [-4, 6], 520);
  g.grid().axes(true, 1);
  if (fk === 4) g.fn(f, 'var(--a)', 3.5, -3.5, -0.02).fn(f, 'var(--a)', 3.5, 0.02, 3.5); else g.fn(f, 'var(--a)', 3.5);
  if (showDer) { if (fk === 5) { g.line(-3.5, -1, 0, -1, 'var(--ok)', 2.5).line(0, 1, 3.5, 1, 'var(--ok)', 2.5); } else if (fk === 4) g.fn(df, 'var(--ok)', 2.5, -3.5, -0.3).fn(df, 'var(--ok)', 2.5, 0.3, 3.5); else g.fn(df, 'var(--ok)', 2.5); }
  const okA = !(fk === 4 && Math.abs(a) < 0.05), fa = f(a);
  if (okA) {
    const m = df(a); if (!(fk === 5 && a === 0)) g.fn(x => fa + m * (x - a), 'var(--ink)', 1.8, -3.5, 3.5, '7 5');
    if (h !== 0 && !(fk === 4 && (a + h) * a <= 0)) { const fb = f(a + h), s = (fb - fa) / h; g.fn(x => fa + s * (x - a), 'var(--b)', 2.5).dot(a + h, fb, 'var(--b)', 7); }
    g.dot(a, fa, 'var(--ink)', 8);
  }
  g.draw();
  const sl = h !== 0 && okA ? (f(a + h) - fa) / h : NaN;
  $('dRes').innerHTML = esc(`f(x) = ${name}`) + `<br><span style="font-size:17px;font-weight:600">Secant slope: ${isFinite(sl) ? mm(String(r2(sl))) : '—'} · Tangent slope f′(${mm(String(a))}) = ${okA && !(fk === 5 && a === 0) ? mm(String(r2(df(a)))) : 'undefined'}</span><br><span class="mute" style="font-size:15px;font-weight:400">${esc(rule)}</span>`;
  const hs = [1, 0.1, 0.01, 0.001, -0.001, -0.01];
  $('dTab').innerHTML = `<tr><th style="text-align:left;padding:4px">h</th><th style="text-align:left;padding:4px">(f(a + h) − f(a)) / h</th></tr>` + hs.map(x => { const v = okA ? (f(a + x) - fa) / x : NaN; return `<tr><td style="padding:4px;border-top:1px solid var(--line)">${mm(String(x))}</td><td style="padding:4px;border-top:1px solid var(--line)">${isFinite(v) ? mm(v.toFixed(5)) : '—'}</td></tr>`; }).join('');
}
const L = {
  key: 'mtp-l12',
  langs: [['Python', 'py', 'python3 calculus.py'], ['JavaScript', 'js', 'node calculus.js'], ['Rust', 'rs', 'rustc calculus.rs && ./calculus']],
  ideas: [
    ['lim', 'Limit', 'lim x→a f(x) = L means f(x) gets as close to L as you like when x is close enough to a, without needing x = a.'],
    ['L⁻ L⁺', 'Left and right limits', 'The limit exists only if the left-hand and right-hand limits agree.'],
    ['±×÷', 'Algebra of limits', 'Limits of sums, products and quotients are the sums, products and quotients of limits, if the bottom isn\'t 0.'],
    ['0/0', 'Cancel first', 'If substituting gives 0/0, factor and cancel, like (x² − 4)/(x − 2) = x + 2.'],
    ['n aⁿ⁻¹', 'A key limit', 'lim x→a (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.'],
    ['sin x / x', 'Trig limit', 'lim x→0 sin x / x = 1, with x in radians. Also (1 − cos x)/x → 0.'],
    ["f′(a)", 'Derivative', 'f′(a) = lim h→0 (f(a + h) − f(a))/h: the slope of the tangent at a.'],
    ['n xⁿ⁻¹', 'Power rule', 'd/dx xⁿ = n xⁿ⁻¹. Constants differentiate to 0.'],
    ['u′v + uv′', 'Product rule', '(uv)′ = u′v + uv′. And the quotient rule: (u/v)′ = (u′v − uv′)/v².'],
    ['sin → cos', 'Trig derivatives', 'd/dx sin x = cos x and d/dx cos x = −sin x.']
  ],
  topics: {
    lim: ['Algebraic limits', () => pick([
      () => { const a = riNZ(-5, 5); return {q: `Find lim x→${a} (x² − ${a * a})/(x ${a < 0 ? '+' : '−'} ${Math.abs(a)}).`, kind: 'num', ans: 2 * a, why: `Factor: (x − ${a})(x + ${a})/(x − ${a}) = x + ${a}, which tends to ${2 * a}.`}; },
      () => { const n = ri(2, 6), a = ri(1, 3); return {q: `Find lim x→${a} (x${'⁰¹²³⁴⁵⁶'[n]} − ${a ** n})/(x − ${a}).`, kind: 'num', ans: n * a ** (n - 1), why: `Use n aⁿ⁻¹ = ${n} × ${a}^${n - 1}.`}; },
      () => { const a = ri(-3, 3), p = [ri(-3, 3), ri(-4, 4), ri(-5, 5)]; return {q: `Find lim x→${a} (${poly([[p[0] || 1, 'x²'], [p[1], 'x'], [p[2], '']])}).`, kind: 'num', ans: (p[0] || 1) * a * a + p[1] * a + p[2], why: 'A polynomial is continuous, so just substitute.'}; },
      () => { const a = ri(1, 9); return {q: `Find lim x→0 (√(${a * a} + x) − ${a})/x.`, kind: 'num', ans: 1 / (2 * a), why: `Multiply top and bottom by √(${a * a} + x) + ${a}: the limit is 1/(2 × ${a}).`}; }
    ])()],
    trig: ['Trigonometric limits', () => pick([
      () => { const k = ri(2, 9); return {q: `Find lim x→0 sin(${k}x)/x.`, kind: 'num', ans: k, why: `Write it as ${k} × sin(${k}x)/(${k}x) → ${k} × 1.`}; },
      () => { const p = ri(1, 9), q = ri(2, 9); return {q: `Find lim x→0 sin(${p}x)/sin(${q}x).`, kind: 'num', ans: p / q, why: `Each sin(kx) behaves like kx near 0, so the limit is ${fr(p, q)}.`}; },
      () => { const k = ri(2, 6); return {q: `Find lim x→0 tan(${k}x)/x.`, kind: 'num', ans: k, why: `tan(${k}x) = sin(${k}x)/cos(${k}x), and cos → 1, so the limit is ${k}.`}; },
      () => ({q: 'Find lim x→0 (1 − cos x)/x.', kind: 'num', ans: 0, why: '(1 − cos x)/x = 2 sin²(x/2)/x = sin(x/2) × sin(x/2)/(x/2) → 0 × 1.'})
    ])()],
    power: ['Power rule', () => { const c = [ri(-6, 6), ri(-6, 6), ri(-4, 4), riNZ(-3, 3)], x = ri(-3, 3), d = c[1] + 2 * c[2] * x + 3 * c[3] * x * x;
      return {q: `f(x) = ${poly([[c[3], 'x³'], [c[2], 'x²'], [c[1], 'x'], [c[0], '']])}. Find f′(${x}).`, kind: 'num', ans: d, why: `f′(x) = ${poly([[3 * c[3], 'x²'], [2 * c[2], 'x'], [c[1], '']])}, then substitute x = ${x}.`}; }],
    rules: ['Product and quotient rules', () => pick([
      () => { const a = ri(-4, 4), b = ri(-4, 4), x = ri(-3, 3); return {q: `Find the derivative of (x ${a < 0 ? '−' : '+'} ${Math.abs(a)})(x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}) at x = ${x}.`, kind: 'num', ans: (x * x + b) + (x + a) * 2 * x, why: `Product rule: 1·(x² + ${b}) + (x + ${a})·2x at x = ${x}.`}; },
      () => { const a = ri(1, 5), x = ri(0, 4); return {q: `Find the derivative of x/(x + ${a}) at x = ${x}.`, kind: 'num', ans: a / (x + a) ** 2, why: `Quotient rule: ((x + ${a}) − x)/(x + ${a})² = ${a}/(${x + a})².`}; },
      () => { const n = ri(2, 5), x = ri(1, 3); return {q: `Find the derivative of 1/x${'⁰¹²³⁴⁵'[n]} at x = ${x}.`, kind: 'num', ans: -n / x ** (n + 1), why: `x^(−${n}) differentiates to −${n}x^(−${n + 1}).`}; }
    ])()],
    trigd: ['Trig derivatives', () => { const t = pick([['sin x', 'π/6', Math.cos(Math.PI / 6), 'cos(π/6) = √3/2'], ['sin x', 'π/3', 0.5, 'cos(π/3) = 1/2'], ['cos x', 'π/2', -1, '−sin(π/2) = −1'], ['cos x', 'π/6', -0.5, '−sin(π/6) = −1/2'], ['sin x + cos x', '0', 1, 'cos 0 − sin 0 = 1'], ['x sin x', 'π/2', 1, 'sin(π/2) + (π/2)cos(π/2) = 1'], ['sin x cos x', '0', 1, 'cos²x − sin²x = cos 2x, which is 1 at 0'], ['tan x', '0', 1, 'sec²(0) = 1'], ['x cos x', '0', 1, 'cos 0 − 0·sin 0 = 1']]);
      return {q: `Find the derivative of ${t[0]} at x = ${t[1]}.`, kind: 'num', ans: t[2], why: `It's ${t[3]}.`}; }],
    tan: ['Tangents and slopes', () => pick([
      () => { const a = riNZ(-3, 3), b = ri(-6, 6), c = ri(-5, 5), x = ri(-3, 3); return {q: `Find the slope of the tangent to y = ${poly([[a, 'x²'], [b, 'x'], [c, '']])} at x = ${x}.`, kind: 'num', ans: 2 * a * x + b, why: `dy/dx = ${2 * a}x + ${b}.`}; },
      () => { const a = riNZ(-3, 3), x0 = ri(-4, 4), b = -2 * a * x0, c = ri(-5, 5); return {q: `At what x is the tangent to y = ${poly([[a, 'x²'], [b, 'x'], [c, '']])} horizontal?`, kind: 'num', ans: x0, why: `Set dy/dx = ${2 * a}x + ${b} = 0.`}; },
      () => { const v = ri(10, 40), t = ri(1, 3); return {q: `A ball's height is h(t) = ${v}t − 5t² metres. Find its velocity at t = ${t} s.`, kind: 'num', ans: v - 10 * t, why: `v = h′(t) = ${v} − 10t.`}; }
    ])()]
  },
  world: [
    ['Physics', 'Velocity is the derivative of position and acceleration is the derivative of velocity. Newton invented calculus to describe motion.'],
    ['Machine learning', 'Training a neural network means computing derivatives of the error with respect to millions of weights and stepping downhill.'],
    ['Economics', 'Marginal cost, the cost of making one more item, is the derivative of total cost. Profit is highest where marginal revenue equals marginal cost.'],
    ['Medicine', 'Doctors look at how fast a tumour or a viral load is changing, its derivative, not only its size.']
  ],
  init() {
    buttons('fPick', FN.map(f => f[0]), i => { fk = i; drawD12(); }, 0);
    sliders(['da', 'dh'], drawD12);
    $('dDer').addEventListener('click', () => { showDer = !showDer; $('dDer').classList.toggle('on', showDer); $('dDer').textContent = showDer ? 'Hide the derivative curve' : 'Show the derivative curve'; drawD12(); });
    drawD12();
    const ball = v => { const {bu: u, bt: t0} = v, T = u / 4.9, H = u * u / 19.6, t = Math.min(t0, T), h = x => u * x - 4.9 * x * x, vel = u - 9.8 * t;
      const g = graph($('gball'), [0, Math.max(T, 1) * 1.05], [-H * 0.05, H * 1.2], 380); g.axes(false).fn(h, 'var(--a)', 3.5, 0, T).fn(x => h(t) + vel * (x - t), 'var(--b)', 2, Math.max(0, t - T / 5), Math.min(T, t + T / 5)).dot(t, h(t), 'var(--hit)', 9).draw();
      kv('bKv', [['Height h(t)', r2(h(t)) + ' m'], ['Velocity h′(t)', mm(String(r2(vel))) + ' m/s'], ['Top reached at', r2(u / 9.8) + ' s'], ['Lands at', r2(T) + ' s']]); };
    const gb = sliders(['bu', 'bt'], ball); ball(gb());
  }
};
