let LP = {P: [-3, -2], Q: [4, 3], R: [-2, 4]}, lshow = [true, true];
const GL = () => graph($('gl'), [-7, 7], [-7, 7], 600);
const fmtLine = (A, B, C) => { const g = gcd(gcd(A, B), C) || 1, s = (A < 0 || (A === 0 && B < 0)) ? -g : g; A /= s; B /= s; C /= s; return mm(poly([[A, 'x'], [B, 'y'], [C, '']]) + ' = 0'); };
function drawL() {
  const {P, Q, R} = LP, g = GL(); g.grid().axes(true, 2);
  const A = Q[1] - P[1], B = P[0] - Q[0], C = -(A * P[0] + B * P[1]), same = !A && !B;
  if (!same) {
    if (B !== 0) g.fn(x => (-C - A * x) / B, 'var(--a)', 3.5); else g.line(P[0], -7, P[0], 7, 'var(--a)', 3.5);
    if (lshow[0]) { // perpendicular from R
      const d = (A * R[0] + B * R[1] + C) / (A * A + B * B), F = [R[0] - A * d, R[1] - B * d];
      g.line(R[0], R[1], F[0], F[1], 'var(--b)', 2.5, '6 5').dot(F[0], F[1], 'var(--b)', 4);
    }
    if (lshow[1] && B !== 0 && A !== 0) g.line(P[0], P[1], Q[0], P[1], 'var(--hit)', 3).line(Q[0], P[1], Q[0], Q[1], 'var(--hit)', 3).text((P[0] + Q[0]) / 2, P[1] - 0.5, `run ${Q[0] - P[0]}`, 'var(--ink)', 'middle', 13).text(Q[0] + 0.25, (P[1] + Q[1]) / 2, `rise ${Q[1] - P[1]}`, 'var(--ink)', 'start', 13);
  }
  [['P', 'var(--a)'], ['Q', 'var(--a)'], ['R', 'var(--b)']].forEach(([k, c]) => g.dot(LP[k][0], LP[k][1], c, 9).text(LP[k][0] + 0.35, LP[k][1] + 0.35, k, c, 'start', 17));
  g.draw();
  if (same) { $('lEq').textContent = 'P and Q are the same point: no unique line'; kv('lKv', []); return; }
  const m = B ? fr(-A, B) : 'undefined', ang = B ? r2(Math.atan(-A / B) / deg) : 90, dist = Math.abs(A * R[0] + B * R[1] + C) / Math.hypot(A, B);
  $('lEq').textContent = B === 0 ? `x = ${mm(String(P[0]))}` : mm(`y = ${A === 0 ? '' : (fr(-A, B) === '1' ? '' : fr(-A, B) === '-1' ? '−' : fr(-A, B)) + 'x'}${C === 0 ? (A === 0 ? '0' : '') : (A === 0 ? fr(-C, B) : (-C / B < 0 ? ' − ' : ' + ') + fr(Math.abs(C), Math.abs(B)))}`);
  kv('lKv', [['Slope m', mm(m)], ['Angle θ', mm(ang + '°')], ['General form', fmtLine(A, B, C)], ['x-intercept', A ? mm(fr(-C, A)) : 'none'], ['y-intercept', B ? mm(fr(-C, B)) : 'none'], ['|PQ|', r2(Math.hypot(Q[0] - P[0], Q[1] - P[1]))], ['Midpoint of PQ', mm(`(${r2((P[0] + Q[0]) / 2)}, ${r2((P[1] + Q[1]) / 2)})`)], ['Distance R to line', r2(dist)]]);
}
let pts = [];
const SAMPLE = [[1, 35], [2, 42], [2.5, 40], [3, 50], [4, 55], [4.5, 61], [5, 63], [6, 68], [7, 72], [8, 83], [6.5, 64], [3.5, 47]];
const GF = () => graph($('gfit'), [0, 10], [0, 100], 420);
function drawFit() {
  const g = GF(); g.grid(10).axes(false);
  for (let x = 2; x <= 10; x += 2) g.text(x, 2, x + ' h', 'var(--mute)', 'middle', 13);
  for (let y = 20; y <= 100; y += 20) g.text(0.15, y - 1.5, y, 'var(--mute)', 'start', 13);
  const n = pts.length; let items = [['Students', n]];
  if (n >= 2) { const mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n, sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
    if (sxx > 0) { const m = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / sxx, c = my - m * mx;
      pts.forEach(p => g.line(p[0], p[1], p[0], m * p[0] + c, 'var(--b)', 1.5, '3 4'));
      g.fn(x => m * x + c, 'var(--a)', 3.5);
      const sse = pts.reduce((s, p) => s + (p[1] - m * p[0] - c) ** 2, 0), sst = pts.reduce((s, p) => s + (p[1] - my) ** 2, 0);
      items = items.concat([['Best fit', mm(`y = ${r2(m)}x ${c < 0 ? '−' : '+'} ${r2(Math.abs(c))}`)], ['Marks per extra hour', r2(m)], ['Fit quality R²', sst ? r2(1 - sse / sst) : '—']]); } }
  pts.forEach(p => g.dot(p[0], p[1], 'var(--ink)', 6));
  g.draw(); kv('fitKv', items);
}
const L = {
  key: 'mtp-l9',
  langs: [['Python', 'py', 'python3 lines.py'], ['JavaScript', 'js', 'node lines.js'], ['Rust', 'rs', 'rustc lines.rs && ./lines']],
  ideas: [
    ['m', 'Slope', 'm = (y₂ − y₁)/(x₂ − x₁) = tan θ: rise over run. Vertical lines have no slope.'],
    ['∥', 'Parallel lines', 'Parallel lines have equal slopes: m₁ = m₂.'],
    ['⊥', 'Perpendicular lines', 'Slopes multiply to −1: m₁ m₂ = −1, unless one line is vertical.'],
    ['tan θ', 'Angle between lines', 'tan θ = |(m₂ − m₁)/(1 + m₁m₂)| gives the acute angle.'],
    ['y − y₁', 'Point-slope form', 'y − y₁ = m(x − x₁) for the line through (x₁, y₁) with slope m.'],
    ['y = mx + c', 'Slope-intercept form', 'm is the slope and c is where the line crosses the y-axis.'],
    ['x/a + y/b', 'Intercept form', 'x/a + y/b = 1 cuts the axes at (a, 0) and (0, b).'],
    ['Ax+By+C', 'General form', 'Every line is Ax + By + C = 0, with slope −A/B and y-intercept −C/B.'],
    ['d', 'Point to line distance', 'd = |Ax₁ + By₁ + C| / √(A² + B²).'],
    ['∥ d', 'Between parallel lines', 'For Ax + By + C₁ = 0 and Ax + By + C₂ = 0: d = |C₁ − C₂| / √(A² + B²).']
  ],
  topics: {
    slope: ['Slope', () => pick([
      () => { const P = [ri(-6, 6), ri(-6, 6)], Q = [ri(-6, 6), ri(-6, 6)]; if (P[0] === Q[0]) Q[0]++; return {q: `Find the slope of the line through (${P}) and (${Q}).`.replace(/,/g, ', '), kind: 'num', ans: (Q[1] - P[1]) / (Q[0] - P[0]), show: fr(Q[1] - P[1], Q[0] - P[0]), why: `(${Q[1]} − ${P[1]}) / (${Q[0]} − ${P[0]}).`}; },
      () => { const t = pick([[30, '1/√3'], [45, '1'], [60, '√3'], [120, '−√3'], [135, '−1'], [150, '−1/√3']]); return {q: `A line makes an angle of ${t[0]}° with the positive x-axis. Find its slope.`, kind: 'num', ans: Math.tan(t[0] * deg), show: t[1], why: `m = tan ${t[0]}°.`}; }
    ])()],
    form: ['Equations of lines', () => pick([
      () => { const m = riNZ(-4, 4), x1 = ri(-5, 5), y1 = ri(-5, 5); return {q: `A line has slope ${m} and passes through (${x1}, ${y1}). Find its y-intercept.`, kind: 'num', ans: y1 - m * x1, why: `y − ${y1} = ${m}(x − ${x1}), so c = ${y1} − ${m}×${x1}.`}; },
      () => { const P = [ri(-5, 5), ri(-5, 5)], Q = [ri(-5, 5), ri(-5, 5)]; if (P[0] === Q[0]) Q[0] += 2; const m = (Q[1] - P[1]) / (Q[0] - P[0]); return {q: `Find the y-intercept of the line through (${P[0]}, ${P[1]}) and (${Q[0]}, ${Q[1]}).`, kind: 'num', ans: P[1] - m * P[0], show: fr((P[1] * (Q[0] - P[0]) - (Q[1] - P[1]) * P[0]), Q[0] - P[0]), why: `Slope ${fr(Q[1] - P[1], Q[0] - P[0])}, then c = y₁ − m x₁.`}; },
      () => { const a = riNZ(-6, 6), b = riNZ(-6, 6); return {q: `A line cuts the x-axis at ${a} and the y-axis at ${b}. What is the area of the triangle it makes with the axes?`, kind: 'num', ans: Math.abs(a * b) / 2, why: `A right triangle with legs |${a}| and |${b}|: area = ½ × ${Math.abs(a)} × ${Math.abs(b)}.`}; },
      () => { const A = riNZ(-6, 6), B = riNZ(-6, 6), C = ri(-9, 9); return mcq(`What is the slope of ${poly([[A, 'x'], [B, 'y'], [C, '']])} = 0?`, fr(-A, B), [fr(A, B), fr(-B, A), fr(B, A)], `Rearrange to y = (${fr(-A, B)})x + …; the slope is −A/B.`); }
    ])()],
    pp: ['Parallel and perpendicular', () => { const A = riNZ(-6, 6), B = riNZ(-6, 6), C = ri(-9, 9), perp = Math.random() < 0.5;
      return {q: `Find the slope of a line ${perp ? 'perpendicular' : 'parallel'} to ${poly([[A, 'x'], [B, 'y'], [C, '']])} = 0.`, kind: 'num', ans: perp ? B / A : -A / B, show: perp ? fr(B, A) : fr(-A, B), why: perp ? `The line's slope is ${fr(-A, B)}; a perpendicular slope is the negative reciprocal, ${fr(B, A)}.` : `Parallel lines share the slope −A/B = ${fr(-A, B)}.`}; }],
    angle: ['Angle between lines', () => { const [m1, m2] = pick([[1, 0], [2, 3], [1, -1], [3, 1 / 2], [Math.sqrt(3), 1 / Math.sqrt(3)], [2, -1 / 3], [1, 2], [-2, 1]]); const t = Math.atan(Math.abs((m2 - m1) / (1 + m1 * m2))) / deg;
      const lab = x => Math.abs(x - Math.sqrt(3)) < 1e-9 ? '√3' : Math.abs(x - 1 / Math.sqrt(3)) < 1e-9 ? '1/√3' : fr(Math.round(x * 6), 6);
      return {q: `Find the acute angle between lines with slopes ${lab(m1)} and ${lab(m2)}, in degrees.`, kind: 'num', ans: 1 + m1 * m2 === 0 ? 90 : t, why: 1 + m1 * m2 === 0 ? 'm₁m₂ = −1, so they are perpendicular.' : `tan θ = |(${lab(m2)} − ${lab(m1)}) / (1 + ${lab(m1)}·${lab(m2)})| = ${r2(Math.tan(t * deg))}, so θ ≈ ${r2(t)}°.`}; }],
    dist: ['Distances', () => pick([
      () => { const [A, B] = pick([[3, 4], [4, 3], [5, 12], [12, 5], [6, 8], [8, -6], [3, -4]]), C = ri(-20, 20), x = ri(-5, 5), y = ri(-5, 5); return {q: `Find the distance from (${x}, ${y}) to the line ${poly([[A, 'x'], [B, 'y'], [C, '']])} = 0.`, kind: 'num', ans: Math.abs(A * x + B * y + C) / Math.hypot(A, B), why: `|${A}(${x}) + ${B}(${y}) + ${C}| / √(${A}² + ${B}²) = ${Math.abs(A * x + B * y + C)}/${Math.hypot(A, B)}.`}; },
      () => { const [A, B] = pick([[3, 4], [5, 12], [6, 8], [1, 1]]), c1 = ri(-15, 15), c2 = ri(-15, 15); if (c1 === c2) return L.topics.dist[1](); return {q: `Find the distance between the parallel lines ${poly([[A, 'x'], [B, 'y'], [c1, '']])} = 0 and ${poly([[A, 'x'], [B, 'y'], [c2, '']])} = 0.`, kind: 'num', ans: Math.abs(c1 - c2) / Math.hypot(A, B), why: `|C₁ − C₂| / √(A² + B²) = ${Math.abs(c1 - c2)}/${r2(Math.hypot(A, B))}.`}; },
      () => { const [dx, dy, d] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [1, 1, Math.SQRT2]]), x = ri(-5, 5), y = ri(-5, 5), s = pick([1, -1]); return {q: `Find the distance between (${x}, ${y}) and (${x + s * dx}, ${y + dy}).`, kind: 'num', ans: d, why: `√(${dx}² + ${dy}²).`}; }
    ])()],
    col: ['Collinear points', () => { const x1 = ri(-4, 4), y1 = ri(-4, 4), dx = riNZ(-3, 3), dy = ri(-3, 3), k = ri(2, 3), off = Math.random() < 0.5 ? 0 : pick([1, -1]);
      const P = [[x1, y1], [x1 + dx, y1 + dy], [x1 + k * dx, y1 + k * dy + off]]; return {q: `Are (${P[0].join(', ')}), (${P[1].join(', ')}) and (${P[2].join(', ')}) collinear?`, kind: 'tf', ans: off === 0, why: off === 0 ? 'The slopes between each pair are equal, so they lie on one line.' : 'The slope from the first to the second point differs from the slope to the third.'}; }]
  },
  world: [
    ['Machine learning', 'Linear regression, fitting the best line to data, is the first model in every machine learning course, and still widely used.'],
    ['Economics', 'Supply and demand lines cross at the market price. Break-even analysis finds where cost and revenue lines meet.'],
    ['Computer graphics', 'Ray tracing and collision detection test where lines meet planes and other lines, millions of times per frame.'],
    ['Navigation', 'A ship or plane on a constant heading moves along a straight line on a chart, and the shortest distance to a hazard is a perpendicular.']
  ],
  init() {
    draggable($('gl'), GL, (x, y) => { const p = [Math.round(x), Math.round(y)].map(v => Math.max(-6, Math.min(6, v))); let best = 'P', bd = 1e9; for (const k of ['P', 'Q', 'R']) { const d = Math.hypot(x - LP[k][0], y - LP[k][1]); if (d < bd) { bd = d; best = k; } } LP[best] = p; drawL(); });
    $('lShow').innerHTML = '<button type="button" class="on" data-i="0">Show distance from R</button><button type="button" class="on" data-i="1">Show rise and run</button>';
    $('lShow').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; lshow[i] = !lshow[i]; b.classList.toggle('on', lshow[i]); drawL(); });
    drawL();
    pts = SAMPLE.map(p => [...p]);
    $('gfit').addEventListener('click', e => { const r = $('gfit').getBoundingClientRect(), g = GF(), x = g.IX((e.clientX - r.left) / r.width * g.W), y = g.IY((e.clientY - r.top) / r.height * g.H);
      const i = pts.findIndex(p => Math.hypot((p[0] - x) * 10, p[1] - y) < 3); if (i >= 0) pts.splice(i, 1); else if (x > 0 && x < 10 && y > 0 && y < 100) pts.push([r2(x), r2(y)]); drawFit(); });
    $('fitReset').addEventListener('click', () => { pts = SAMPLE.map(p => [...p]); drawFit(); });
    drawFit();
  }
};
