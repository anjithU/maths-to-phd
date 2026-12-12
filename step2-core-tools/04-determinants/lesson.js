let TRI = [[-3, -2], [4, -1], [1, 4]], G4, drag = 0;
const det2 = (a, b, c, d) => a * d - b * c;
const det3 = m => m[0][0] * det2(m[1][1], m[1][2], m[2][1], m[2][2]) - m[0][1] * det2(m[1][0], m[1][2], m[2][0], m[2][2]) + m[0][2] * det2(m[1][0], m[1][1], m[2][0], m[2][1]);
const fm3 = m => '[' + m.map(r => '[' + r.join(', ') + ']').join(', ') + ']';
const fm2 = m => `[[${m[0]}, ${m[1]}], [${m[2]}, ${m[3]}]]`;
const fr2 = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; };
const DPRE = [['Right triangle', [[0, 0], [4, 0], [0, 3]]], ['Clockwise', [[0, 0], [0, 3], [4, 0]]], ['In a line', [[-4, -2], [0, 0], [4, 2]]], ['Big triangle', [[-5, -4], [5, -4], [0, 4]]]];
function drawD() {
  const g = G4 = graph($('gd4'), [-6, 6], [-5, 5], 500), m = TRI.map(p => [p[0], p[1], 1]), D = det3(m);
  g.grid().axes(true, 2).poly(TRI, D ? 'var(--hit)' : 'var(--mute)', 'var(--ink)', 0.35);
  TRI.forEach((p, i) => g.dot(p[0], p[1], ['var(--a)', 'var(--b)', 'var(--ink)'][i], 9).text(p[0] + 0.3, p[1] + 0.35, mm('PQR'[i] + `(${p[0]}, ${p[1]})`), 'var(--ink)', 'start', 15));
  if (!D) g.line(TRI[0][0], TRI[0][1], TRI[2][0], TRI[2][1], 'var(--hit)', 3);
  g.draw();
  $('dMat').innerHTML = mm(`Δ = | ${m.map(r => r.join('  ')).join(' ; ')} |`);
  const [[x1, y1], [x2, y2], [x3, y3]] = TRI;
  $('dMat').innerHTML += `<div class="mute" style="font-size:15px">${mm(`Expand row 1: ${x1}(${y2} − (${y3})) − (${y1})(${x2} − (${x3})) + 1(${x2}·${y3} − (${x3})·${y2})`)}</div>`;
  kv('dKv', [['Δ', String(D)], ['Area = ½|Δ|', D ? `${Math.abs(D) / 2} square units` : '0, the points are collinear'], ['Turn', D > 0 ? 'Anticlockwise' : D < 0 ? 'Clockwise' : 'No turn']].map(([k, v]) => [k, mm(v)]));
}
function drawCr(v) {
  const {ca1: a1, cb1: b1, cc1: c1, ca2: a2, cb2: b2, cc2: c2} = v, g = graph($('gcr'), [-8, 8], [-8, 8], 500);
  g.grid(2).axes(true, 4);
  const ln = (a, b, c, col) => { if (b) g.fn(x => (c - a * x) / b, col, 3.5); else if (a) g.line(c / a, -8, c / a, 8, col, 3.5); };
  ln(a1, b1, c1, 'var(--a)'); ln(a2, b2, c2, 'var(--b)');
  const D = det2(a1, b1, a2, b2), Dx = det2(c1, b1, c2, b2), Dy = det2(a1, c1, a2, c2);
  let res;
  if (D) { const x = Dx / D, y = Dy / D; g.dot(x, y, 'var(--hit)', 9); res = `One solution: x = ${fr2(Dx, D)}, y = ${fr2(Dy, D)}`; }
  else if (!Dx && !Dy && (a1 || b1) && (a2 || b2)) res = 'D = 0 and Dₓ = D_y = 0: the same road, infinitely many solutions';
  else res = 'D = 0: parallel roads, no solution (inconsistent)';
  g.draw();
  kv('crKv', [['Road 1', `${a1}x + ${b1}y = ${c1}`], ['Road 2', `${a2}x + ${b2}y = ${c2}`], ['D = |a b; a b|', String(D)], ['Dₓ, D_y', `${Dx}, ${Dy}`], ['Result', res]].map(([k, v]) => [k, mm(v.replace(/\+ -/g, '− '))]));
}
const r3 = () => range(0, 2).map(() => range(0, 2).map(() => ri(-3, 4)));
const L = {
  key: 'mtp-s2-l4',
  langs: [['Python', 'py', 'python3 determinants.py'], ['JavaScript', 'js', 'node determinants.js'], ['Rust', 'rs', 'rustc determinants.rs && ./determinants']],
  ideas: [
    ['ad − bc', '2 × 2 determinant', '|a b; c d| = ad − bc. It is the area scale of the matrix as a transformation.'],
    ['expand', '3 × 3 determinant', 'Expand along any row or column: each entry times its cofactor, with signs + − + .'],
    ['|Aᵀ| = |A|', 'Properties', 'Swapping two rows flips the sign; two equal rows give 0; |kA| = kⁿ|A|; |AB| = |A||B|.'],
    ['½|Δ|', 'Area of a triangle', 'Put the points in a 3 × 3 determinant with a column of 1s. Area = ½|Δ|; Δ = 0 means collinear.'],
    ['Mᵢⱼ, Aᵢⱼ', 'Minors and cofactors', 'Minor Mᵢⱼ: delete row i and column j. Cofactor Aᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ.'],
    ['adj A', 'Adjoint', 'The transpose of the matrix of cofactors. A(adj A) = |A| I.'],
    ['A⁻¹', 'Inverse', 'A⁻¹ = adj A / |A|, which exists exactly when |A| ≠ 0 (A is non-singular).'],
    ['X = A⁻¹B', 'Solving systems', 'Write the equations as AX = B. If |A| ≠ 0, X = A⁻¹B is the unique solution.'],
    ['(adj A)B', 'Consistency', 'If |A| = 0: (adj A)B ≠ O means no solution; (adj A)B = O means none or infinitely many.']
  ],
  topics: {
    d2: ['2 × 2 determinants', () => pick([
      () => { const [a, b, c, d] = [ri(-6, 9), ri(-6, 9), ri(-6, 9), ri(-6, 9)]; return {q: `Find |${a} ${b}; ${c} ${d}|.`, kind: 'num', ans: a * d - b * c, why: `${a}×${d} − ${b}×${c} = ${a * d - b * c}.`}; },
      () => { const a = ri(2, 5), b = ri(1, 9), x = ri(-6, 6), c = ri(1, 4); return {q: `Find x if |x ${b}; ${c} ${a}| = ${a * x - b * c}.`, kind: 'num', ans: x, why: `${a}x − ${b * c} = ${a * x - b * c}, so x = ${x}.`}; },
      () => { const k = pick([2, 3]), x = k * ri(1, 3), c = x * x / k; return {q: `Find the positive x with |x ${k}; ${c} x| = 0.`, kind: 'num', ans: x, why: `x² − ${k} × ${c} = 0, so x² = ${x * x}.`}; }
    ])()],
    d3: ['3 × 3 determinants', () => pick([
      () => { const m = r3(); return {q: `Find the determinant of ${mm(fm3(m))} (rows).`, kind: 'num', ans: det3(m), why: `Expand along row 1: ${m[0][0]}×(${det2(m[1][1], m[1][2], m[2][1], m[2][2])}) − ${m[0][1]}×(${det2(m[1][0], m[1][2], m[2][0], m[2][2])}) + ${m[0][2]}×(${det2(m[1][0], m[1][1], m[2][0], m[2][1])}).`}; },
      () => { const a = ri(-4, 6), b = ri(-4, 6), c = riNZ(-4, 6), d = ri(-5, 5), e = ri(-5, 5), f = ri(-5, 5); return {q: `Find the determinant of the upper triangular matrix ${mm(fm3([[a, d, e], [0, b, f], [0, 0, c]]))}.`, kind: 'num', ans: a * b * c, why: 'For a triangular matrix the determinant is the product of the diagonal.'}; }
    ])()],
    props: ['Properties', () => pick([
      () => { const D = riNZ(-6, 9), k = pick([2, 3, -1, -2]), n = pick([2, 3]); return {q: `A is ${n} × ${n} with |A| = ${D}. Find |${k}A|.`, kind: 'num', ans: k ** n * D, why: `Each of the ${n} rows is multiplied by ${k}, so |kA| = kⁿ|A| = ${k ** n} × ${D}.`}; },
      () => { const D = riNZ(-6, 9), E = riNZ(-5, 6); return {q: `|A| = ${D} and |B| = ${E} (both 3 × 3). Find |AB|.`, kind: 'num', ans: D * E, why: '|AB| = |A||B|.'}; },
      () => { const D = riNZ(-9, 9); return {q: `|A| = ${D}. Two rows of A are swapped. What is the new determinant?`, kind: 'num', ans: -D, why: 'A swap changes the sign.'}; },
      () => { const D = riNZ(-6, 9); return {q: `A is 3 × 3 with |A| = ${D}. Find |adj A|.`, kind: 'num', ans: D * D, why: '|adj A| = |A|ⁿ⁻¹ = |A|² for n = 3.'}; },
      () => mcq('A 3 × 3 matrix has two identical columns. Its determinant is', '0', ['1', 'Twice the diagonal product', 'Cannot tell'], 'Swapping the equal columns changes nothing yet flips the sign, so Δ = −Δ = 0.'),
      () => { const m = r3(), k = riNZ(-3, 3); const n = m.map(r => r.slice()); n[1] = n[1].map((x, j) => x + k * m[0][j]); return {q: `|A| = ${det3(m)}. Add ${k} times row 1 to row 2. What is the new determinant?`, kind: 'num', ans: det3(n), why: 'Adding a multiple of one row to another does not change the determinant.'}; }
    ])()],
    area: ['Area of a triangle', () => pick([
      () => { let P; do { P = range(0, 2).map(() => [ri(-6, 6), ri(-6, 6)]); } while (!det3(P.map(p => [...p, 1]))); const D = det3(P.map(p => [...p, 1])); return {q: `Find the area of the triangle with vertices (${P[0]}), (${P[1]}), (${P[2]}).`, kind: 'num', ans: Math.abs(D) / 2, why: `Δ = ${D}, and area = ½|Δ| = ${fr2(Math.abs(D), 2)}.`}; },
      () => { const a = riNZ(-3, 3), b = ri(-3, 3), x1 = ri(-4, 0), x2 = ri(1, 4), x3 = ri(-5, 6); return {q: `Find k so that (${x1}, ${a * x1 + b}), (${x2}, ${a * x2 + b}) and (${x3}, k) are collinear.`, kind: 'num', ans: a * x3 + b, why: `The line through the first two points is y = ${a}x + ${b}; collinear means Δ = 0, so k = ${a * x3 + b}.`}; }
    ])()],
    cof: ['Minors and cofactors', () => { const m = r3(), i = ri(0, 2), j = ri(0, 2), sub = m.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j)), M = det2(sub[0][0], sub[0][1], sub[1][0], sub[1][1]), C = (-1) ** (i + j) * M, w = Math.random() < 0.5;
      return {q: `For ${mm(fm3(m))}, find the ${w ? 'minor' : 'cofactor'} of the entry in row ${i + 1}, column ${j + 1} (it is ${m[i][j]}).`, kind: 'num', ans: w ? M : C, why: `Delete row ${i + 1} and column ${j + 1}: |${sub[0].join(' ')}; ${sub[1].join(' ')}| = ${M}.${w ? '' : ` The sign is (−1)^${i + j + 2}, so the cofactor is ${C}.`}`}; }],
    inv: ['Adjoint and inverse', () => pick([
      () => { const [a, b, c, d] = [ri(-5, 6), ri(-5, 6), ri(-5, 6), ri(-5, 6)]; return {q: `A = ${mm(fm2([a, b, c, d]))}. Find adj A, entries row by row.`, kind: 'tuple', ans: [d, -b, -c, a], why: 'For 2 × 2: swap the diagonal, change the signs of the other two.'}; },
      () => { let a, b, c, d, D; do { [a, b, c, d] = [ri(-4, 6), ri(-4, 6), ri(-4, 6), ri(-4, 6)]; D = a * d - b * c; } while (Math.abs(D) !== 1 && Math.abs(D) !== 2); return {q: `A = ${mm(fm2([a, b, c, d]))}. Find A⁻¹, entries row by row (fractions allowed).`, kind: 'tuple', ans: [d / D, -b / D, -c / D, a / D], why: `|A| = ${D}, so A⁻¹ = adj A / ${D} = ${mm(fm2([d, -b, -c, a]))} / ${D}.`}; },
      () => { const a = ri(1, 4), b = ri(1, 4); return {q: `For which k is ${mm(fm2(['k', a * 2, b, 2]))} singular (no inverse)?`, kind: 'num', ans: a * b, why: `|A| = 2k − ${2 * a * b} = 0 gives k = ${a * b}.`}; }
    ])()],
    sys: ['Solving systems', () => pick([
      () => { const x = ri(-5, 5), y = ri(-5, 5); let a, b, c, d; do { [a, b, c, d] = [riNZ(-4, 5), riNZ(-4, 5), riNZ(-4, 5), riNZ(-4, 5)]; } while (!det2(a, b, c, d)); const e = (p, q, r) => mm(`${p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)}y = ${r}`);
        return {q: `Solve ${e(a, b, a * x + b * y)} and ${e(c, d, c * x + d * y)}. Give (x, y).`, kind: 'tuple', ans: [x, y], why: `D = ${det2(a, b, c, d)}, so there is one solution; x = Dₓ/D = ${x}, y = D_y/D = ${y}.`}; },
      () => { const a = riNZ(-4, 4), b = riNZ(-4, 4), k = pick([2, 3, -2]), c = ri(-6, 6), same = Math.random() < 0.5; const c2 = same ? k * c : k * c + riNZ(-3, 3);
        return mcq(mm(`How many solutions: ${a}x + ${b}y = ${c} and ${k * a}x + ${k * b}y = ${c2}?`), same ? 'Infinitely many' : 'None', ['Exactly one', 'None', 'Infinitely many'], `D = 0, since the second left side is ${k} times the first. ${same ? 'The right sides match too, so it is the same line.' : 'The right sides do not match, so the lines are parallel: inconsistent.'}`); }
    ])()]
  },
  world: [
    ['Surveying and GIS', 'Map software finds the area of any field, lake or country from its boundary coordinates with the shoelace formula: a sum of 2 × 2 determinants.'],
    ['Computer graphics', 'The sign of a 2 × 2 determinant tells a renderer whether a triangle faces the camera or away from it, so the hidden half is skipped.'],
    ['Engineering', 'Circuit currents (Kirchhoff\'s laws) and forces in a bridge truss are systems AX = B; |A| ≠ 0 means the structure has one definite answer.'],
    ['Robotics', 'When the determinant of a robot arm\'s Jacobian matrix hits zero, the arm is at a singularity and loses the ability to move in some direction.']
  ],
  init() {
    const svg = $('gd4');
    svg.addEventListener('pointerdown', e => { if (!G4) return; const r = svg.getBoundingClientRect(), x = G4.IX((e.clientX - r.left) / r.width * 600), y = G4.IY((e.clientY - r.top) / r.height * 500); let best = 1e9; TRI.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < best) { best = d; drag = i; } }); });
    draggable(svg, () => G4, (x, y) => { TRI[drag] = [Math.max(-6, Math.min(6, Math.round(x))), Math.max(-5, Math.min(5, Math.round(y)))]; drawD(); });
    buttons('dPre', DPRE.map(p => p[0]), i => { TRI = DPRE[i][1].map(p => p.slice()); drawD(); }, -1);
    drawD();
    const g = sliders(['ca1', 'cb1', 'cc1', 'ca2', 'cb2', 'cc2'], drawCr); drawCr(g());
  }
};
