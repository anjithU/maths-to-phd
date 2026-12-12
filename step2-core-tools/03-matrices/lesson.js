const MPRE = [['Identity', [1, 0, 0, 1]], ['Rotate 90°', [0, -1, 1, 0]], ['Reflect in y = x', [0, 1, 1, 0]], ['Reflect in x-axis', [1, 0, 0, -1]], ['Shear', [1, 1, 0, 1]], ['Stretch', [2, 0, 0, 0.5]], ['Squash to a line', [1, 2, 0.5, 1]], ['Rotate 45°', [0.71, -0.71, 0.71, 0.71]]];
const SHAPE = [[0, 0], [0, 2], [1.4, 2], [1.4, 1.65], [0.4, 1.65], [0.4, 1.15], [1.1, 1.15], [1.1, 0.8], [0.4, 0.8], [0.4, 0]];
const getM = () => ['m00', 'm01', 'm10', 'm11'].map(id => { const v = num($(id).value); return isFinite(v) ? v : 0; });
const mul2 = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
const ap = (m, [x, y]) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];
const fm = m => `[[${r2(m[0])}, ${r2(m[1])}], [${r2(m[2])}, ${r2(m[3])}]]`;
function drawM() {
  const m = getM(), g = graph($('gm3'), [-4, 4], [-4, 4], 600);
  for (let k = -6; k <= 6; k++) { const a = ap(m, [k, -6]), b = ap(m, [k, 6]), c = ap(m, [-6, k]), d = ap(m, [6, k]); g.line(a[0], a[1], b[0], b[1], 'var(--line)', k ? 1 : 2).line(c[0], c[1], d[0], d[1], 'var(--line)', k ? 1 : 2); }
  g.poly(SHAPE, 'var(--mute)', 'none', 0.18).poly(SHAPE.map(p => ap(m, p)), 'var(--hit)', 'var(--ink)', 0.9);
  const i = ap(m, [1, 0]), j = ap(m, [0, 1]);
  g.line(0, 0, i[0], i[1], 'var(--b)', 5).line(0, 0, j[0], j[1], 'var(--a)', 5).dot(i[0], i[1], 'var(--b)', 7).dot(j[0], j[1], 'var(--a)', 7).draw();
  const det = m[0] * m[3] - m[1] * m[2], sym = m[1] === m[2], skew = m[0] === 0 && m[3] === 0 && m[1] === -m[2];
  kv('mKv', [['Transpose Mᵀ', fm([m[0], m[2], m[1], m[3]])], ['Symmetric?', sym ? 'Yes, M = Mᵀ' : 'No'], ['Skew-symmetric?', skew ? 'Yes, M = −Mᵀ' : 'No'], ['Area scale (determinant)', r2(det)], ['M²', fm(mul2(m, m))]].map(([k, v]) => [k, mm(String(v))]));
  const R = [0, -1, 1, 0], MR = mul2(m, R), RM = mul2(R, m), same = MR.every((v, k) => Math.abs(v - RM[k]) < 1e-9);
  kv('cKv3', [['M R', mm(fm(MR))], ['R M', mm(fm(RM))], ['Same?', same ? 'Yes, they commute' : 'No: order matters']]);
}
const CITIES = [['Delhi', 1, 3.2], ['Jaipur', -2.6, 0.8], ['Agra', 2.4, 0.4], ['Lucknow', 0.4, -2.6]];
let ADJ = [[0, 1, 1, 1], [1, 0, 1, 0], [1, 1, 0, 1], [1, 0, 1, 0]], pwr = 1;
const matMul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, x, k) => s + x * Y[k][j], 0)));
function drawNet() {
  const g = graph($('gnet'), [-4, 4], [-4, 4.2], 420);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const a = CITIES[i], b = CITIES[j]; g.raw(`<line data-e="${i},${j}" x1="${g.X(a[1])}" y1="${g.Y(a[2])}" x2="${g.X(b[1])}" y2="${g.Y(b[2])}" stroke="${ADJ[i][j] ? 'var(--a)' : 'var(--line)'}" stroke-width="${ADJ[i][j] ? 7 : 5}" stroke-dasharray="${ADJ[i][j] ? '' : '6 6'}" style="cursor:pointer"/>`); }
  CITIES.forEach(c => g.dot(c[1], c[2], 'var(--ink)', 12).text(c[1], c[2] + 0.55, c[0], 'var(--ink)', 'middle', 16));
  g.draw();
  let P = ADJ; for (let k = 1; k < pwr; k++) P = matMul(P, ADJ);
  $('adj').innerHTML = `<table style="border-collapse:collapse;font-size:16px;margin-top:10px"><tr><th></th>${CITIES.map(c => `<th style="padding:6px 10px">${c[0]}</th>`).join('')}</tr>${P.map((r, i) => `<tr><th style="text-align:left;padding:6px 10px">${CITIES[i][0]}</th>${r.map(x => `<td style="text-align:center;padding:6px 10px;border-top:1px solid var(--line);${x ? 'font-weight:800;color:var(--a)' : 'color:var(--mute)'}">${x}</td>`).join('')}</tr>`).join('')}</table><p class="mute" style="font-size:14px">Entry (i, j) of A${pwr > 1 ? '<sup>' + pwr + '</sup>' : ''} = routes from city i to city j with exactly ${pwr} leg${pwr > 1 ? 's' : ''}.</p>`;
}
const rm = () => range(0, 3).map(() => ri(-4, 5));
const L = {
  key: 'mtp-s2-l3',
  langs: [['Python', 'py', 'python3 matrices.py'], ['JavaScript', 'js', 'node matrices.js'], ['C++', 'cpp', 'g++ -std=c++17 matrices.cpp -o matrices && ./matrices']],
  ideas: [
    ['m × n', 'Order', 'm rows and n columns, so mn entries. aᵢⱼ sits in row i, column j.'],
    ['I, O', 'Special matrices', 'Square, diagonal, scalar, identity I (1s on the diagonal) and zero O.'],
    ['A = B', 'Equality', 'Same order and every corresponding entry equal.'],
    ['A + B, kA', 'Add and scale', 'Add entry by entry (same order only); kA multiplies every entry by k.'],
    ['row · column', 'Multiplication', '(AB)ᵢⱼ = row i of A times column j of B. Needs columns of A = rows of B.'],
    ['AB ≠ BA', 'Not commutative', 'Usually AB ≠ BA, and AB = O can happen with A, B ≠ O.'],
    ['(AB)C', 'Associative and distributive', 'A(BC) = (AB)C and A(B + C) = AB + AC.'],
    ['Aᵀ', 'Transpose', 'Swap rows and columns. (AB)ᵀ = BᵀAᵀ, with the order reversed.'],
    ['A = Aᵀ', 'Symmetric and skew', 'Symmetric if Aᵀ = A; skew-symmetric if Aᵀ = −A, which forces a zero diagonal.'],
    ['½(A ± Aᵀ)', 'Every square matrix splits', 'A = ½(A + Aᵀ) + ½(A − Aᵀ): symmetric plus skew-symmetric.']
  ],
  topics: {
    order: ['Order and entries', () => pick([
      () => { const n = pick([6, 8, 12, 18, 24, 7, 13]); const ds = range(1, n).filter(d => n % d === 0); return {q: `How many different orders can a matrix with ${n} entries have?`, kind: 'num', ans: ds.length, why: `Each factor pair m × n = ${n}: ${ds.map(d => `${d}×${n / d}`).join(', ')}.`}; },
      () => { const m = ri(2, 3), n = ri(2, 3), f = pick([['i + j', (i, j) => i + j], ['2i − j', (i, j) => 2 * i - j], ['i × j', (i, j) => i * j], ['(i + 2j)²/2', (i, j) => (i + 2 * j) ** 2 / 2]]), i = ri(1, m), j = ri(1, n); return {q: `A ${m} × ${n} matrix has aᵢⱼ = ${f[0]}. Find a${'₀₁₂₃'[i]}${'₀₁₂₃'[j]}.`, kind: 'num', ans: f[1](i, j), why: `Put i = ${i} and j = ${j}.`}; }
    ])()],
    addsc: ['Add and scale', () => { const A = rm(), B = rm(), k = riNZ(-3, 3), l = riNZ(-2, 3);
      return {q: `A = ${fm(A)} and B = ${fm(B)}. Find ${k === 1 ? '' : k}A ${l < 0 ? '−' : '+'} ${Math.abs(l) === 1 ? '' : Math.abs(l)}B, entries row by row.`, kind: 'tuple', ans: A.map((a, i) => k * a + l * B[i]), why: 'Scale each matrix, then add entry by entry.'}; }],
    mult: ['Multiplication', () => pick([
      () => { const A = rm(), B = rm(); return {q: `A = ${fm(A)} and B = ${fm(B)}. Find AB, entries row by row.`, kind: 'tuple', ans: mul2(A, B), why: `Top left = ${A[0]}×${B[0]} + ${A[1]}×${B[2]}, and so on: row of A times column of B.`}; },
      () => { const A = rm(); return {q: `A = ${fm(A)}. Find A², entries row by row.`, kind: 'tuple', ans: mul2(A, A), why: 'Multiply A by itself, row times column.'}; },
      () => { const a = [ri(-3, 4), ri(-3, 4), ri(-3, 4)], b = [ri(-3, 4), ri(-3, 4), ri(-3, 4)]; return {q: `Find the 1 × 1 product [${a.join(' ')}] × [${b.join(' ')}]ᵀ (a row times a column).`, kind: 'num', ans: a.reduce((s, x, i) => s + x * b[i], 0), why: `${a.map((x, i) => `${x}×${b[i]}`).join(' + ')}.`}; }
    ])()],
    defined: ['When is AB defined?', () => { const m = ri(1, 4), n = ri(1, 4), p = ri(1, 4), q = Math.random() < 0.5 ? n : ri(1, 4); const ok = n === q;
      return mcq(`A is ${m} × ${n} and B is ${q} × ${p}. What is the order of AB?`, ok ? `${m} × ${p}` : 'Not defined', ok ? ['Not defined', `${n} × ${q}`, `${p} × ${m}`] : [`${m} × ${p}`, `${n} × ${q}`, `${q} × ${n}`], ok ? `The inner numbers match (${n}), and the outer ones give the order.` : `The columns of A (${n}) must equal the rows of B (${q}).`); }],
    trans: ['Transpose and symmetry', () => pick([
      () => { const a = ri(-5, 5), b = ri(-5, 5), c = ri(-5, 5), t = pick(['sym', 'skew', 'neither']); const M = t === 'sym' ? [[a, b, c], [b, ri(-5, 5), a], [c, a, ri(-5, 5)]] : t === 'skew' ? [[0, a || 1, b], [-(a || 1), 0, c], [-b, -c, 0]] : [[a, b || 1, c], [(b || 1) + 1, a, c], [c, b, a]];
        return mcq(`Is [${M.map(r => '[' + r.join(', ') + ']').join(', ')}] symmetric, skew-symmetric or neither?`, t === 'sym' ? 'Symmetric' : t === 'skew' ? 'Skew-symmetric' : 'Neither', ['Symmetric', 'Skew-symmetric', 'Neither'], t === 'sym' ? 'aᵢⱼ = aⱼᵢ everywhere.' : t === 'skew' ? 'aᵢⱼ = −aⱼᵢ, with zeros on the diagonal.' : 'Some entry breaks both rules.'); },
      () => { const A = rm(); return {q: `A = ${fm(A)}. Find the symmetric part ½(A + Aᵀ), entries row by row.`, kind: 'tuple', ans: [A[0], (A[1] + A[2]) / 2, (A[1] + A[2]) / 2, A[3]], why: 'The diagonal stays; each off-diagonal pair is averaged.'}; },
      () => mcq('Which equals (AB)ᵀ?', 'BᵀAᵀ', ['AᵀBᵀ', 'AB', 'BA'], 'Transposing a product reverses the order.')
    ])()]
  },
  world: [
    ['Computer graphics', 'Every 3D game moves, rotates and projects millions of points a second by multiplying them by 4 × 4 matrices on the graphics card.'],
    ['Machine learning', 'A neural network layer is a matrix multiplication followed by a simple function. Training them is mostly matrix arithmetic.'],
    ['Search engines', 'PageRank stored the web\'s links as an enormous matrix and found the importance of each page from it.'],
    ['Business', 'Sales tables times price columns give revenue, and production plans combine material and cost matrices.']
  ],
  init() {
    const set = v => { ['m00', 'm01', 'm10', 'm11'].forEach((id, k) => $(id).value = v[k]); drawM(); };
    buttons('mPre', MPRE.map(p => p[0]), i => set(MPRE[i][1]), 4);
    ['m00', 'm01', 'm10', 'm11'].forEach(id => { $(id).addEventListener('input', drawM); $(id).style.fontSize = '20px'; $(id).style.textAlign = 'center'; });
    set(MPRE[4][1]);
    buttons('pw', ['A', 'A²', 'A³'], i => { pwr = i + 1; drawNet(); }, 0);
    $('gnet').addEventListener('click', e => { const l = e.target.closest('line[data-e]'); if (!l) return; const [i, j] = l.dataset.e.split(',').map(Number); ADJ[i][j] = ADJ[j][i] = 1 - ADJ[i][j]; drawNet(); });
    drawNet();
  }
};
