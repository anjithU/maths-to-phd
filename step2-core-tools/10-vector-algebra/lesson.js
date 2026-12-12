let VA = [3, 1], VB = [1, 3], vop = 0, G10, vdrag = 0;
const VOPS = ['a + b', 'a − b', 'Projection of a on b', 'Cross product area', '2a and −b'];
function drawV() {
  const g = G10 = graph($('gv10'), [-6, 6], [-5, 5], 500), [ax, ay] = VA, [bx, by] = VB;
  g.grid().axes(true, 2);
  if (vop === 0) g.poly([[0, 0], [ax, ay], [ax + bx, ay + by], [bx, by]], 'var(--line)', 'none', 0.5).line(ax, ay, ax + bx, ay + by, 'var(--a)', 2).line(bx, by, ax + bx, ay + by, 'var(--b)', 2).line(0, 0, ax + bx, ay + by, 'var(--hit)', 4.5).dot(ax + bx, ay + by, 'var(--hit)', 6);
  if (vop === 1) g.line(bx, by, ax, ay, 'var(--hit)', 4.5).dot(ax, ay, 'var(--hit)', 6).line(0, 0, ax - bx, ay - by, 'var(--hit)', 2);
  const dot = ax * bx + ay * by, lb = Math.hypot(bx, by), la = Math.hypot(ax, ay);
  if (vop === 2 && lb) { const k = dot / (lb * lb); g.line(0, 0, k * bx, k * by, 'var(--hit)', 6).line(ax, ay, k * bx, k * by, 'var(--mute)', 1.5); }
  if (vop === 3) g.poly([[0, 0], [ax, ay], [ax + bx, ay + by], [bx, by]], ax * by - ay * bx >= 0 ? 'var(--hit)' : 'var(--b)', 'var(--ink)', 0.35);
  if (vop === 4) g.line(0, 0, 2 * ax, 2 * ay, 'var(--b)', 2).line(0, 0, -bx, -by, 'var(--a)', 2).dot(2 * ax, 2 * ay, 'var(--b)', 4).dot(-bx, -by, 'var(--a)', 4);
  g.line(0, 0, ax, ay, 'var(--b)', 4).line(0, 0, bx, by, 'var(--a)', 4).dot(ax, ay, 'var(--b)', 9).dot(bx, by, 'var(--a)', 9).text(ax + 0.25, ay + 0.3, 'a', 'var(--b)', 'start', 18).text(bx + 0.25, by + 0.3, 'b', 'var(--a)', 'start', 18).draw();
  const ang = la && lb ? Math.acos(Math.max(-1, Math.min(1, dot / (la * lb)))) / deg : NaN, cr = ax * by - ay * bx, vs = (x, y) => poly([[x, 'i'], [y, 'j']]);
  kv('vKv', [['a', vs(ax, ay)], ['b', vs(bx, by)], ['|a|, |b|', `${r2(la)}, ${r2(lb)}`], ['a + b', vs(ax + bx, ay + by)], ['a − b', vs(ax - bx, ay - by)], ['a · b = |a||b| cos θ', String(dot)], ['Angle θ', isNaN(ang) ? '—' : `${r2(ang)}°${Math.abs(ang - 90) < 1e-9 ? ' (perpendicular)' : ''}`], ['Projection of a on b = a·b / |b|', lb ? String(r2(dot / lb)) : '—'], ['a × b', `${cr === 0 ? '0 (parallel)' : poly([[cr, 'k']])}, area ${Math.abs(cr)}`]].map(([k, v]) => [k, mm(v)]));
}
function drawPlane(v) {
  const {ph10: h, pv10: s, wv10: w, wd10: wd} = v, A = [s * Math.sin(h * deg), s * Math.cos(h * deg)], W = [w * Math.sin(wd * deg), w * Math.cos(wd * deg)], G = [A[0] + W[0], A[1] + W[1]];
  const R = Math.max(s + w, 300) * 1.05, g = graph($('gp10'), [-R, R], [-R, R], 520);
  g.grid(R / 4).axes(false).text(0, R * 0.93, 'N', 'var(--mute)', 'middle', 16);
  g.line(0, 0, A[0], A[1], 'var(--b)', 4).dot(A[0], A[1], 'var(--b)', 6).line(A[0], A[1], G[0], G[1], 'var(--a)', 4).dot(G[0], G[1], 'var(--a)', 6).line(0, 0, G[0], G[1], 'var(--hit)', 5).dot(G[0], G[1], 'var(--hit)', 8).draw();
  const gs = Math.hypot(...G), gb = (Math.atan2(G[0], G[1]) / deg + 360) % 360;
  kv('pKv10', [['Air velocity', `${r2(A[0])}i + ${r2(A[1])}j`], ['Wind', `${r2(W[0])}i + ${r2(W[1])}j`], ['Ground velocity', `${r2(G[0])}i + ${r2(G[1])}j`], ['Ground speed and track', `${r2(gs)} km/h on bearing ${r2(gb)}°`], ['Drift from heading', `${r2(((gb - h + 540) % 360) - 180)}°`]].map(([k, v]) => [k, mm(v.replace(/\+ -/g, '− '))]));
}
const v3 = () => [ri(-4, 5), ri(-4, 5), ri(-4, 5)];
const fv = v => mm(poly([[v[0], 'i'], [v[1], 'j'], [v[2], 'k']]));
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const L = {
  key: 'mtp-s2-l10',
  langs: [['Python', 'py', 'python3 vectors.py'], ['JavaScript', 'js', 'node vectors.js'], ['C++', 'cpp', 'g++ -std=c++17 vectors.cpp -o vectors && ./vectors']],
  ideas: [
    ['AB→', 'Vector', 'A quantity with magnitude and direction, drawn as an arrow. Position vector OP→ goes from the origin to P.'],
    ['0, unit, −a', 'Types', 'Zero vector, unit vector (length 1), equal vectors (same length and direction), negative, collinear, coinitial.'],
    ['tip to tail', 'Addition', 'Triangle law: put b\'s tail on a\'s tip; a + b runs from start to end. The parallelogram law says the same.'],
    ['xi + yj + zk', 'Components', 'Every vector is xi + yj + zk, with |r| = √(x² + y² + z²).'],
    ['l, m, n', 'Direction cosines', 'l = x/|r|, m = y/|r|, n = z/|r|, the cosines of the angles with the axes. l² + m² + n² = 1.'],
    ['(mb + na)/(m + n)', 'Section formula', 'The point dividing AB in the ratio m : n internally has position vector (mb + na)/(m + n).'],
    ['a·b', 'Dot product', 'a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃. Zero exactly when a ⊥ b.'],
    ['a·b/|b|', 'Projection', 'The length of a\'s shadow on b is a·b / |b|.'],
    ['a × b', 'Cross product', 'A vector perpendicular to both, of length |a||b| sin θ: the area of the parallelogram. b × a = −(a × b).']
  ],
  topics: {
    mag: ['Magnitude and direction', () => pick([
      () => { const v = v3(); return {q: `Find |${fv(v)}| (2 decimal places or a root).`, kind: 'num', ans: Math.hypot(...v), why: `√(${v.map(x => x * x).join(' + ')}) = √${dot3(v, v)}.`}; },
      () => { const [a, b, c, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11]]); return {q: `Find the unit vector in the direction of ${fv([a, b, c])}.`, kind: 'tuple', ans: [a / n, b / n, c / n], why: `|v| = ${n}, so divide each component by ${n}.`}; },
      () => { const [a, b, c, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [6, 2, 3, 7]]), w = ri(0, 2); return {q: `Find the direction cosine ${'lmn'[w]} of ${fv([a, b, c])}.`, kind: 'num', ans: [a, b, c][w] / n, why: `${'lmn'[w]} = ${[a, b, c][w]}/|v| = ${[a, b, c][w]}/${n}.`}; },
      () => mcq('Which can be the direction cosines of a line?', '1/√3, 1/√3, 1/√3', ['1/2, 1/2, 1/2', '1, 1, 0', '1/3, 1/3, 1/3'], 'l² + m² + n² must be 1: here 1/3 + 1/3 + 1/3 = 1.')
    ])()],
    add: ['Adding and scaling', () => pick([
      () => { const a = v3(), b = v3(), k = riNZ(-3, 3), l = riNZ(-2, 3); return {q: `a = ${fv(a)}, b = ${fv(b)}. Find ${k === 1 ? '' : k === -1 ? '−' : k}a ${l < 0 ? '−' : '+'} ${Math.abs(l) === 1 ? '' : Math.abs(l)}b as (x, y, z).`, kind: 'tuple', ans: a.map((x, i) => k * x + l * b[i]), why: 'Scale each, then add component by component.'}; },
      () => { const A = v3(), B = v3(); return {q: `A = (${A.join(', ')}) and B = (${B.join(', ')}). Find AB→ as (x, y, z).`.replace(/-/g, '−'), kind: 'tuple', ans: B.map((x, i) => x - A[i]), why: 'AB→ = (position of B) − (position of A).'}; },
      () => mcq('In a triangle ABC, what is AB→ + BC→ + CA→?', 'The zero vector', ['2AC→', 'AC→', 'Cannot tell'], 'Going round the triangle brings you back to the start.')
    ])()],
    section: ['Section formula', () => pick([
      () => { const A = v3(), B = v3(), m = ri(1, 3), n = ri(1, 3); return {q: mm(`Find the point dividing A(${A.join(', ')}) and B(${B.join(', ')}) internally in the ratio ${m} : ${n}, as (x, y, z).`), kind: 'tuple', ans: A.map((a, i) => (m * B[i] + n * a) / (m + n)), why: `(${m}B + ${n}A)/${m + n}.`}; },
      () => { const A = v3(), B = v3(); return {q: mm(`Find the midpoint of A(${A.join(', ')}) and B(${B.join(', ')}), as (x, y, z).`), kind: 'tuple', ans: A.map((a, i) => (a + B[i]) / 2), why: '(A + B)/2.'}; },
      () => { const A = v3(), B = v3(), m = ri(2, 3), n = 1; return {q: mm(`Find the point dividing A(${A.join(', ')}) and B(${B.join(', ')}) externally in the ratio ${m} : ${n}, as (x, y, z).`), kind: 'tuple', ans: A.map((a, i) => (m * B[i] - n * a) / (m - n)), why: `External: (${m}B − A)/(${m} − 1).`}; }
    ])()],
    dot: ['Dot product and angle', () => pick([
      () => { const a = v3(), b = v3(); return {q: `Find (${fv(a)}) · (${fv(b)}).`, kind: 'num', ans: dot3(a, b), why: `${a.map((x, i) => `${x}×${b[i]}`).join(' + ')}.`.replace(/\+ -/g, '+ −')}; },
      () => { const a = [ri(1, 4), ri(-3, 3), riNZ(-3, 3)], b = [ri(-3, 3), ri(-3, 3), 0]; const s = a[0] * b[0] + a[1] * b[1]; const bij = poly([[b[0], 'i'], [b[1], 'j']]); return {q: mm(`Find λ so that ${fv(a)} and ${bij === '0' ? '' : bij + ' + '}λk are perpendicular.`), kind: 'num', ans: -s / a[2], why: `The dot product must be 0: ${s} + ${a[2]}λ = 0.`}; },
      () => { const [a, b, th] = pick([[[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [0, 1, 1], 60], [[1, 0, 0], [0, 0, 3], 90], [[1, 1, 1], [-1, -1, -1], 180], [[1, 0, 0], [-1, 1, 0], 135], [[3, 0, 0], [2, 0, 0], 0]]); return {q: `Find the angle between ${fv(a)} and ${fv(b)} in degrees.`, kind: 'num', ans: th, why: `cos θ = a·b/(|a||b|) = ${r2(Math.cos(th * deg))}.`}; },
      () => { const l = ri(1, 6), m = ri(1, 6), t = pick([60, 90, 120, 180, 0]); return {q: `|a| = ${l}, |b| = ${m} and the angle between them is ${t}°. Find a · b.`, kind: 'num', ans: Math.round(l * m * Math.cos(t * deg) * 1e9) / 1e9, why: `${l} × ${m} × cos ${t}°.`}; }
    ])()],
    proj: ['Projection', () => pick([
      () => { const a = v3(), [b0, b1, b2, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [0, 3, 4, 5], [2, 1, 2, 3]]); return {q: `Find the projection of ${fv(a)} on ${fv([b0, b1, b2])}.`, kind: 'num', ans: dot3(a, [b0, b1, b2]) / n, why: `a·b = ${dot3(a, [b0, b1, b2])} and |b| = ${n}.`}; },
      () => { const k = ri(2, 6), a = v3(); return {q: `Find the projection of ${fv(a)} on the vector ${k}j.`, kind: 'num', ans: a[1], why: 'Projecting on any vector along j just keeps the j component.'}; }
    ])()],
    cross: ['Cross product and area', () => pick([
      () => { const a = v3(), b = v3(); return {q: `Find (${fv(a)}) × (${fv(b)}) as (x, y, z).`, kind: 'tuple', ans: cross3(a, b), why: 'Expand the determinant |i j k; a₁ a₂ a₃; b₁ b₂ b₃|.'}; },
      () => { const a = [ri(1, 4), 0, 0], b = [ri(-3, 3), ri(1, 4), 0]; return {q: `Find the area of the parallelogram with sides ${fv(a)} and ${fv(b)}.`, kind: 'num', ans: Math.abs(cross3(a, b)[2]), why: `a × b = ${fv(cross3(a, b))}, whose length is the area.`}; },
      () => { const A = [0, 0, 0], B = [ri(1, 4), 0, 0], C = [0, ri(1, 4), ri(0, 3)]; const c = cross3(B, C); return {q: `Find the area of the triangle with vertices (0, 0, 0), (${B.join(', ')}) and (${C.join(', ')}) (2 decimal places).`, kind: 'num', ans: Math.hypot(...c) / 2, why: `½|AB→ × AC→| = ½|${fv(c)}|.`}; },
      () => mcq('If a × b = 0 for non-zero a and b, then a and b are', 'Parallel', ['Perpendicular', 'Unit vectors', 'Equal'], 'sin θ = 0, so θ = 0° or 180°.'),
      () => mcq('Which is i × j?', 'k', ['−k', '0', '1'], 'i, j, k form a right-handed system: i × j = k, j × k = i, k × i = j.')
    ])()]
  },
  world: [
    ['Navigation', 'Pilots and ship captains add their own velocity to the wind or current as vectors to choose a heading.'],
    ['Physics', 'Force, velocity and electric field are vectors. Work = F · d (a dot product) and torque = r × F (a cross product).'],
    ['Computer graphics', 'Every lit surface in a 3D game uses a cross product to find its normal and a dot product with the light to set its brightness.'],
    ['Machine learning', 'Words, images and songs are turned into vectors, and the cosine of the angle between two vectors measures how similar they are.']
  ],
  init() {
    const svg = $('gv10');
    svg.addEventListener('pointerdown', e => { if (!G10) return; const r = svg.getBoundingClientRect(), x = G10.IX((e.clientX - r.left) / r.width * 600), y = G10.IY((e.clientY - r.top) / r.height * 500); vdrag = Math.hypot(x - VA[0], y - VA[1]) <= Math.hypot(x - VB[0], y - VB[1]) ? 0 : 1; });
    draggable(svg, () => G10, (x, y) => { const p = [Math.max(-6, Math.min(6, Math.round(x))), Math.max(-5, Math.min(5, Math.round(y)))]; if (vdrag) VB = p; else VA = p; drawV(); });
    buttons('vOp', VOPS, i => { vop = i; drawV(); }, vop);
    drawV();
    const g = sliders(['ph10', 'pv10', 'wv10', 'wd10'], drawPlane); drawPlane(g());
    buttons('pFix', ['Find the heading to fly due north'], () => { const v = g(), w = v.wv10, wd = v.wd10, s = v.pv10, e = w * Math.sin(wd * deg); if (Math.abs(e) > s) return; const h = Math.round((Math.asin(-e / s) / deg + 360) % 360); $('ph10').value = h; $('ph10').dispatchEvent(new Event('input')); }, -1);
  }
};
