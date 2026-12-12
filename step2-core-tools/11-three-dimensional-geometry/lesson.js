const sub3 = (a, b) => a.map((x, i) => x - b[i]), add3 = (a, b) => a.map((x, i) => x + b[i]), mul3 = (a, k) => a.map(x => x * k);
const dt3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nm3 = a => Math.sqrt(dt3(a, a));
const LPRE = [['Skew', [1, 1, 0], [0, 0, 0], [0, 1, 0]], ['Parallel', [1, 0, 0], [0, 0, 0], [1, 0, 0]], ['Intersecting', [1, 0, 0], [0, 0, 0], [1, 1, 0]], ['Perpendicular skew', [1, 0, 0], [0, 0, 0], [0, 1, 0]]];
let lp = 0, yaw = -0.7, pitch = 0.45, LV = {lc: 2, lt: 0};
function proj([x, y, z]) { const cx = Math.cos(yaw), sx = Math.sin(yaw), X1 = x * cx - y * sx, Y1 = x * sx + y * cx, cp = Math.cos(pitch), sp = Math.sin(pitch); return [X1, z * cp - Y1 * sp]; }
function drawL() {
  const [, b1, a1, b2o] = LPRE[lp], b2 = [b2o[0], b2o[1], LV.lt], a2 = [0, 0, LV.lc];
  const g = graph($('g3d'), [-5, 5], [-4, 4], 500), seg = (p, q, c, w) => { const [x1, y1] = proj(p), [x2, y2] = proj(q); g.line(x1, y1, x2, y2, c, w); };
  for (let k = -3; k <= 3; k++) { seg([k, -3, 0], [k, 3, 0], 'var(--line)', 1); seg([-3, k, 0], [3, k, 0], 'var(--line)', 1); }
  seg([0, 0, 0], [3.5, 0, 0], 'var(--mute)', 2); seg([0, 0, 0], [0, 3.5, 0], 'var(--mute)', 2); seg([0, 0, 0], [0, 0, 3.5], 'var(--mute)', 2);
  [['x', [3.8, 0, 0]], ['y', [0, 3.8, 0]], ['z', [0, 0, 3.8]]].forEach(([t, p]) => { const [x, y] = proj(p); g.text(x, y, t, 'var(--mute)', 'middle', 15); });
  const T = 4 / Math.max(nm3(b1), 1e-9), U = 4 / Math.max(nm3(b2), 1e-9);
  seg(add3(a1, mul3(b1, -T)), add3(a1, mul3(b1, T)), 'var(--b)', 4); seg(add3(a2, mul3(b2, -U)), add3(a2, mul3(b2, U)), 'var(--a)', 4);
  const c = cr3(b1, b2), w = sub3(a2, a1); let d, P, Q, kind;
  if (nm3(c) < 1e-9) { d = nm3(cr3(b1, w)) / nm3(b1); const t = dt3(w, b1) / dt3(b1, b1); P = add3(a1, mul3(b1, t)); Q = a2; kind = d < 1e-9 ? 'Same line' : 'Parallel'; }
  else { const A = dt3(b1, b1), B = dt3(b1, b2), C = dt3(b2, b2), D = dt3(b1, w), E = dt3(b2, w), den = A * C - B * B, s = (D * C - B * E) / den, t = (B * D - A * E) / den; P = add3(a1, mul3(b1, s)); Q = add3(a2, mul3(b2, t)); d = Math.abs(dt3(w, c)) / nm3(c); kind = d < 1e-9 ? 'Intersecting' : 'Skew'; }
  seg(P, Q, 'var(--hit)', 4); const [px, py] = proj(P), [qx, qy] = proj(Q); g.dot(px, py, 'var(--hit)', 6).dot(qx, qy, 'var(--hit)', 6).draw();
  const ang = Math.acos(Math.min(1, Math.abs(dt3(b1, b2)) / (nm3(b1) * nm3(b2)))) / deg, f = v => `(${v.map(r2).join(', ')})`;
  kv('lKv11', [['Line 1', `r = ${f(a1)} + λ${f(b1)}`], ['Line 2', `r = ${f(a2)} + μ${f(b2)}`], ['Direction cosines of line 2', f(mul3(b2, 1 / nm3(b2)))], ['Angle between the lines', `${r2(ang)}°`], ['Type', kind], ['Shortest distance', String(r2(d))]].map(([k, v]) => [k, mm(v)]));
}
const PA = [[0, 0, 10], [8, 6, 0]], PB = [[60, -10, 11], [-2, 9, -0.05]];
function drawAt(v) {
  const t = v.at, g = graph($('gat'), [-5, 105], [-15, 110], 480), pos = ([p, u], s) => add3(p, mul3(u, s));
  g.grid(20).axes(false);
  [[PA, 'var(--b)'], [PB, 'var(--a)']].forEach(([P, col]) => { const s = pos(P, 0), e = pos(P, 12), n = pos(P, t); g.line(s[0], s[1], e[0], e[1], col, 2).dot(n[0], n[1], col, 9).ring(n[0], n[1], col, 9 + 9.26 / 110 * 450 / 2); });
  const A = pos(PA, t), B = pos(PB, t), d = nm3(sub3(A, B));
  const u = sub3(PB[1], PA[1]), w = sub3(PB[0], PA[0]), tm = -dt3(w, u) / dt3(u, u), dm = nm3(add3(w, mul3(u, tm)));
  if (d < 9.26) g.line(A[0], A[1], B[0], B[1], 'var(--hit)', 3);
  g.draw();
  kv('aKv11', [['Plane A', `(${A.map(r2).join(', ')}) km`], ['Plane B', `(${B.map(r2).join(', ')}) km`], ['Distance now', `${r2(d)} km ${d < 9.26 ? '(too close!)' : ''}`], ['Closest approach', `${r2(dm)} km at t = ${r2(tm)} min`]].map(([k, v]) => [k, mm(v)]));
}
const v3i = () => [ri(-4, 5), ri(-4, 5), ri(-4, 5)];
const L = {
  key: 'mtp-s2-l11',
  langs: [['Python', 'py', 'python3 lines3d.py'], ['JavaScript', 'js', 'node lines3d.js'], ['Rust', 'rs', 'rustc lines3d.rs && ./lines3d']],
  ideas: [
    ['l, m, n', 'Direction cosines', 'The cosines of the angles a line makes with the x, y and z axes. l² + m² + n² = 1.'],
    ['a, b, c', 'Direction ratios', 'Any numbers proportional to l, m, n. Through P and Q they are x₂ − x₁, y₂ − y₁, z₂ − z₁.'],
    ['r = a + λb', 'Vector equation', 'A line through the point with position vector a, in the direction of b.'],
    ['(x − x₁)/a = …', 'Cartesian equation', '(x − x₁)/a = (y − y₁)/b = (z − z₁)/c for a line through (x₁, y₁, z₁) with direction ratios a, b, c.'],
    ['cos θ', 'Angle between lines', 'cos θ = |b₁ · b₂| / (|b₁||b₂|). Perpendicular when b₁ · b₂ = 0, parallel when b₁ = kb₂.'],
    ['skew', 'Skew lines', 'Lines in space that are neither parallel nor intersecting. They lie in parallel planes.'],
    ['|(a₂ − a₁)·(b₁ × b₂)|/|b₁ × b₂|', 'Shortest distance', 'Between skew lines, along the common perpendicular. Zero means they intersect.'],
    ['|b × (a₂ − a₁)|/|b|', 'Parallel lines', 'For r = a₁ + λb and r = a₂ + μb, the distance is |b × (a₂ − a₁)| / |b|.']
  ],
  topics: {
    dc: ['Direction cosines and ratios', () => pick([
      () => { const P = v3i(), Q = v3i(); return {q: mm(`Find the direction ratios of the line through (${P.join(', ')}) and (${Q.join(', ')}) as (a, b, c).`), kind: 'tuple', ans: sub3(Q, P), why: 'Subtract the coordinates: Q − P.'}; },
      () => { const [d, n] = pick([[[2, 3, 6], 7], [[1, 2, 2], 3], [[2, -1, -2], 3], [[6, 2, -3], 7], [[1, 4, 8], 9]]), w = ri(0, 2); return {q: mm(`A line has direction ratios ${d.join(', ')}. Find its direction cosine ${'lmn'[w]}.`), kind: 'num', ans: d[w] / n, why: mm(`√(${d.map(x => x * x).join(' + ')}) = ${n}, so ${'lmn'[w]} = ${d[w]}/${n}.`)}; },
      () => { const [a, b] = pick([[90, 60], [60, 60], [45, 60], [90, 45], [45, 90]]); const c2 = 1 - Math.cos(a * deg) ** 2 - Math.cos(b * deg) ** 2; return {q: `A line makes angles ${a}° and ${b}° with the x and y axes. Find cos²γ, where γ is its angle with the z-axis.`, kind: 'num', ans: Math.round(c2 * 1e9) / 1e9, why: 'l² + m² + n² = 1.'}; },
      () => mcq('What are the direction cosines of the y-axis?', '0, 1, 0', ['1, 0, 0', '0, 0, 1', '1, 1, 1'], 'It makes 90° with x and z, and 0° with y.')
    ])()],
    eqn: ['Equation of a line', () => pick([
      () => { const a = v3i(), b = [riNZ(-3, 3), riNZ(-3, 3), riNZ(-3, 3)], l = ri(-2, 3); return {q: mm(`The line r = (${a.join(', ')}) + λ(${b.join(', ')}). Find the point with λ = ${l} as (x, y, z).`), kind: 'tuple', ans: add3(a, mul3(b, l)), why: mm(`(${a.join(', ')}) + ${l}(${b.join(', ')}).`)}; },
      () => { const p = v3i(), b = [riNZ(-3, 4), riNZ(-3, 4), riNZ(-3, 4)], w = ri(0, 2), den = v => v < 0 ? `(${v})` : v, sym = (c, v) => v === 0 ? c : v > 0 ? `(${c} − ${v})` : `(${c} + ${-v})`; return {q: mm(`The line ${sym('x', p[0])}/${den(b[0])} = ${sym('y', p[1])}/${den(b[1])} = ${sym('z', p[2])}/${den(b[2])}. Which point does it pass through? Give (x, y, z).`), kind: 'tuple', ans: p, why: 'Read the point off the numerators: each is (coordinate − value).'}; },
      () => { const P = v3i(); let Q; do { Q = v3i(); } while (!nm3(sub3(Q, P))); const d = sub3(Q, P); let R = add3(P, mul3(d, 2)); if (Math.random() < 0.5) R = add3(R, [0, 1, 0]); const on = nm3(cr3(sub3(R, P), d)) < 1e-9; return mcq(mm(`Is the point (${R.join(', ')}) on the line through (${P.join(', ')}) and (${Q.join(', ')})?`), on ? 'Yes' : 'No', ['Yes', 'No'], on ? 'R − P is a multiple of Q − P (λ = 2), so R is on the line.' : 'R − P is not a multiple of Q − P, so R is off the line.'); }
    ])()],
    angle: ['Angle between lines', () => pick([
      () => { const [b1, b2, th] = pick([[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [0, 1, 1], 60], [[1, 2, 2], [2, -2, 1], 90], [[1, 1, 1], [2, 2, 2], 0], [[3, 5, 4], [1, 1, 2], 22.52], [[2, 2, 1], [4, 1, 8], 45]]); return {q: mm(`Find the acute angle between lines with directions (${b1.join(', ')}) and (${b2.join(', ')}), in degrees.`), kind: 'num', ans: Math.acos(Math.min(1, Math.abs(dt3(b1, b2)) / (nm3(b1) * nm3(b2)))) / deg, why: `cos θ = |b₁·b₂|/(|b₁||b₂|) = ${Math.abs(dt3(b1, b2))}/${r2(nm3(b1) * nm3(b2))}.`}; },
      () => { const b1 = [ri(1, 4), ri(-3, 3), riNZ(-3, 3)], b2 = [ri(-3, 3), ri(-3, 3)]; const s = b1[0] * b2[0] + b1[1] * b2[1]; return {q: mm(`Find p so that the lines with directions (${b1.join(', ')}) and (${b2.join(', ')}, p) are perpendicular.`), kind: 'num', ans: -s / b1[2], why: `Dot product 0: ${s} + ${b1[2]}p = 0.`}; },
      () => { const b = [riNZ(-3, 3), riNZ(-3, 3), riNZ(-3, 3)], k = pick([2, 3, -2]), w = ri(0, 2); const q = mul3(b, k); const shown = q.map((x, i) => i === w ? 'p' : x); return {q: mm(`Find p so that the lines with directions (${b.join(', ')}) and (${shown.join(', ')}) are parallel.`), kind: 'num', ans: q[w], why: `Parallel means proportional: the second is ${k} times the first.`}; }
    ])()],
    dist: ['Shortest distance', () => pick([
      () => { const d = ri(1, 6), b1 = [1, 0, 0], b2 = [0, 1, 0], a1 = [ri(-3, 3), 0, 0], a2 = [0, ri(-3, 3), d]; return {q: mm(`Find the shortest distance between r = (${a1.join(', ')}) + λ(1, 0, 0) and r = (${a2.join(', ')}) + μ(0, 1, 0).`), kind: 'num', ans: d, why: `b₁ × b₂ = (0, 0, 1), and (a₂ − a₁)·(0, 0, 1) = ${d}.`}; },
      () => ({q: 'Find the shortest distance between r = (1, 1, 0) + λ(2, −1, 1) and r = (2, 1, −1) + μ(3, −5, 2) (2 decimal places).', kind: 'num', ans: 10 / Math.sqrt(59), why: 'b₁ × b₂ = (3, −1, −7), |b₁ × b₂| = √59, and (a₂ − a₁)·(b₁ × b₂) = 10.'}),
      () => { const d = pick([[3, 4], [5, 12], [6, 8]]); return {q: `Find the distance between the parallel lines r = λ(0, 0, 1) and r = (${d[0]}, ${d[1]}, 0) + μ(0, 0, 1).`, kind: 'num', ans: Math.hypot(...d), why: `|b × (a₂ − a₁)|/|b| = |(${-d[1]}, ${d[0]}, 0)| = ${Math.hypot(...d)}.`.replace(/\(-/g, '(−')}; },
      () => mcq('The shortest distance between two lines is 0. The lines are', 'Intersecting (or the same line)', ['Skew', 'Parallel and distinct', 'Perpendicular and skew'], 'Distance 0 means they share a point.')
    ])()]
  },
  world: [
    ['Aviation', 'Air traffic systems check every pair of flight paths in 3D for the closest approach, minutes ahead, to keep planes separated.'],
    ['Robotics', 'Robot arms and surgical robots compute distances between their links, modelled as line segments, to avoid collisions.'],
    ['Engineering', 'Pipes, cables and beams in buildings are lines in space. Designers check the clearance between skew pipes before anything is built.'],
    ['Games and film', 'Ray tracing sends a line from the camera through each pixel and finds what it hits first: the core of realistic 3D rendering.']
  ],
  init() {
    const svg = $('g3d'); let drag = null;
    svg.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', e => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) / 120; pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) / 120)); drawL(); });
    svg.addEventListener('pointerup', () => drag = null);
    buttons('lPre', LPRE.map(p => p[0]), i => { lp = i; drawL(); }, lp);
    const g = sliders(['lc', 'lt'], v => { LV = v; drawL(); }); LV = g(); drawL();
    const a = sliders(['at'], drawAt); drawAt(a());
  }
};
