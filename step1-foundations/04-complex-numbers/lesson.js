let Z = [2, 1], Wv = [1, 2], cop = 2;
const GA = () => graph($('ga'), [-6, 6], [-6, 6], 600);
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const COPS = [
  ['z + w', (z, w) => [z[0] + w[0], z[1] + w[1]], 'Add the parts separately, like moving along one arrow then the other.'],
  ['z − w', (z, w) => [z[0] - w[0], z[1] - w[1]], 'Subtract real parts and imaginary parts.'],
  ['z × w', cmul, 'Lengths multiply and angles add. That is why multiplying spins the point.'],
  ['z ÷ w', (z, w) => { const d = w[0] ** 2 + w[1] ** 2; if (!d) return [NaN, NaN]; const n = cmul(z, [w[0], -w[1]]); return [n[0] / d, n[1] / d]; }, 'Multiply top and bottom by the conjugate of w, so the bottom becomes real.'],
  ['i × z', (z) => [-z[1], z[0]], 'Multiplying by i turns z a quarter turn anticlockwise.'],
  ['z̄', (z) => [z[0], -z[1]], 'The conjugate reflects z in the real axis.'],
  ['z²', (z) => cmul(z, z), 'Squaring doubles the angle and squares the length.'],
  ['1/z', (z) => { const d = z[0] ** 2 + z[1] ** 2; return d ? [z[0] / d, -z[1] / d] : [NaN, NaN]; }, 'The inverse has length 1/|z| and the opposite angle.']
];
const argD = z => r2(Math.atan2(z[1], z[0]) / deg);
function drawC() {
  const g = GA(), R = COPS[cop][1](Z, Wv);
  g.grid().axes(true, 2).text(5.8, 0.3, 'Re', 'var(--mute)', 'end').text(0.2, 5.6, 'Im', 'var(--mute)', 'start');
  const arrow = (p, col, w = 3) => g.line(0, 0, p[0], p[1], col, w);
  const usesW = [0, 1, 2, 3].includes(cop);
  arrow(Z, 'var(--a)'); if (usesW) arrow(Wv, 'var(--b)');
  if (isFinite(R[0])) { if (Math.abs(R[0]) < 6.5 && Math.abs(R[1]) < 6.5) { arrow(R, 'var(--hit)', 4); g.dot(R[0], R[1], 'var(--hit)', 9); } }
  g.circle(0, 0, Math.hypot(...Z), 'var(--a)', 1, 'none');
  g.dot(Z[0], Z[1], 'var(--a)', 9).text(Z[0] + 0.3, Z[1] + 0.3, 'z', 'var(--a)', 'start', 18);
  if (usesW) g.dot(Wv[0], Wv[1], 'var(--b)', 9).text(Wv[0] + 0.3, Wv[1] + 0.3, 'w', 'var(--b)', 'start', 18);
  g.draw();
  $('cRes').textContent = isFinite(R[0]) ? mm(`${COPS[cop][0]} = ${cxs(R[0], R[1])}`) : 'Undefined: you can\'t divide by 0';
  $('cNote').textContent = COPS[cop][2] + (isFinite(R[0]) && (Math.abs(R[0]) > 6 || Math.abs(R[1]) > 6) ? ' The result is off the edge of the plane.' : '');
  kv('cKv', [['z', mm(cxs(...Z))], ['w', mm(cxs(...Wv))], ['|z|', r2(Math.hypot(...Z))], ['arg z', argD(Z) + '°']]);
}
let view = [-2.2, 0.8, -1.05, 1.05], depth = 0;
function mandel() {
  const cv = $('mand'), ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  const W = cv.width, H = cv.height, img = ctx.createImageData(W, H), it = 80 + depth * 40;
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const cr = view[0] + (view[1] - view[0]) * px / W, ci = view[3] - (view[3] - view[2]) * py / H;
    let x = 0, y = 0, n = 0; while (x * x + y * y <= 4 && n < it) { const t = x * x - y * y + cr; y = 2 * x * y + ci; x = t; n++; }
    const k = (py * W + px) * 4, f = n / it;
    if (n === it) { img.data[k] = 14; img.data[k + 1] = 17; img.data[k + 2] = 22; }
    else { img.data[k] = 10 + 245 * f ** 0.4; img.data[k + 1] = 92 + 108 * f ** 0.5; img.data[k + 2] = 255 * (1 - f ** 0.8); }
    img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  $('mInfo').textContent = `Zoom ×${2 ** depth}, ${it} iterations per point.`;
}
const L = {
  key: 'mtp-l4',
  langs: [['Python', 'py', 'python3 complex.py'], ['JavaScript', 'js', 'node complex.js'], ['Rust', 'rs', 'rustc complex.rs && ./complex']],
  ideas: [
    ['i', 'Imaginary unit', 'i² = −1. Then √−4 = 2i, and every negative number has square roots.'],
    ['a + bi', 'Complex number', 'Real part a, imaginary part b. Two complex numbers are equal only if both parts match.'],
    ['iⁿ', 'Powers of i', 'i, −1, −i, 1, then it repeats. Divide n by 4 and use the remainder.'],
    ['×', 'Multiplying', '(a + bi)(c + di) = (ac − bd) + (ad + bc)i, using i² = −1.'],
    ['z̄', 'Conjugate', 'a − bi. z · z̄ = a² + b², always a real number.'],
    ['÷', 'Dividing', 'Multiply top and bottom by the conjugate of the bottom to make it real.'],
    ['|z|', 'Modulus', '|a + bi| = √(a² + b²), the distance from 0 on the Argand plane.'],
    ['arg', 'Argument', 'The angle from the positive real axis. Its principal value lies in (−π, π].'],
    ['r(cos θ + i sin θ)', 'Polar form', 'Write z by length and angle. Products multiply lengths and add angles.'],
    ['D < 0', 'Complex roots', 'If b² − 4ac < 0, ax² + bx + c = 0 has roots (−b ± i√(4ac − b²)) / 2a, a conjugate pair.']
  ],
  topics: {
    arith: ['Adding and multiplying', () => { const a = [ri(-6, 6), riNZ(-6, 6)], b = [ri(-6, 6), riNZ(-6, 6)], op = pick(['+', '−', '×']);
      const ans = op === '+' ? [a[0] + b[0], a[1] + b[1]] : op === '−' ? [a[0] - b[0], a[1] - b[1]] : cmul(a, b);
      return {q: `Simplify (${cxs(...a)}) ${op} (${cxs(...b)}).`, kind: 'cx', ans, why: op === '×' ? 'Expand like brackets, then replace i² with −1 and collect real and imaginary parts.' : 'Combine real parts and imaginary parts separately.'}; }],
    powers: ['Powers of i', () => { const n = ri(5, 120), r = n % 4, ans = [[1, 0], [0, 1], [-1, 0], [0, -1]][r], neg = Math.random() < 0.3;
      return neg ? {q: `Simplify i^(−${n % 12 + 1}).`, kind: 'cx', ans: [[1, 0], [0, -1], [-1, 0], [0, 1]][(n % 12 + 1) % 4], why: 'i⁻¹ = 1/i = −i. Use the cycle backwards: i⁻¹ = −i, i⁻² = −1, i⁻³ = i, i⁻⁴ = 1.'}
                 : {q: `Simplify i^${n}.`, kind: 'cx', ans, why: `${n} = 4 × ${Math.floor(n / 4)} + ${r}, so i^${n} = i^${r} = ${['1', 'i', '−1', '−i'][r]}.`}; }],
    conj: ['Conjugate, modulus, inverse', () => pick([
      () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [1, 1, Math.SQRT2], [2, 2, 2 * Math.SQRT2]]), s1 = pick([1, -1]), s2 = pick([1, -1]); return {q: `Find |${cxs(s1 * a, s2 * b)}|.`, kind: 'num', ans: c, why: `√(${a}² + ${b}²) = ${r2(c)}.`}; },
      () => { const z = [ri(-8, 8), riNZ(-8, 8)]; return {q: `Write the conjugate of ${cxs(...z)}.`, kind: 'cx', ans: [z[0], -z[1]], why: 'Flip the sign of the imaginary part only.'}; },
      () => { const z = [riNZ(-5, 5), riNZ(-5, 5)], d = z[0] ** 2 + z[1] ** 2; return {q: `Find the multiplicative inverse of ${cxs(...z)}.`, kind: 'cx', ans: [z[0] / d, -z[1] / d], show: `${fr(z[0], d)} ${z[1] > 0 ? '−' : '+'} ${fr(Math.abs(z[1]), d)}i`, why: `1/z = z̄ / |z|² = (${cxs(z[0], -z[1])}) / ${d}.`}; }
    ])()],
    div: ['Dividing', () => { const q = [ri(-4, 4), riNZ(-4, 4)], w = [riNZ(-4, 4), riNZ(-4, 4)], z = cmul(q, w);
      return {q: `Simplify (${cxs(...z)}) ÷ (${cxs(...w)}).`, kind: 'cx', ans: q, why: `Multiply top and bottom by ${cxs(w[0], -w[1])}; the bottom becomes ${w[0] ** 2 + w[1] ** 2}.`}; }],
    quad: ['Quadratic equations', () => pick([
      () => { const p = ri(-5, 5), q = ri(1, 5); return {q: `Solve x² ${p ? (p > 0 ? '− ' + 2 * p + 'x' : '+ ' + (-2 * p) + 'x') : ''} + ${p * p + q * q} = 0. Give the root with positive imaginary part.`.replace('  ', ' '), kind: 'cx', ans: [p, q], why: `D = ${4 * p * p} − ${4 * (p * p + q * q)} = ${-4 * q * q}, so x = ${p} ± ${q}i.`}; },
      () => { const k = ri(1, 10); return {q: `Solve x² + ${k * k} = 0. Give the root with positive imaginary part.`, kind: 'cx', ans: [0, k], why: `x² = −${k * k}, so x = ±${k}i.`}; },
      () => { const a = ri(1, 3), b = ri(-8, 8), c = ri(-6, 9), D = b * b - 4 * a * c; return mcq(`What kind of roots does ${poly([[a, 'x²'], [b, 'x'], [c, '']])} = 0 have?`, D > 0 ? 'Two different real roots' : D === 0 ? 'One repeated real root' : 'Two complex conjugate roots', ['Two different real roots', 'One repeated real root', 'Two complex conjugate roots'], `D = b² − 4ac = ${D}.`); }
    ])()],
    polar: ['Argument and polar form', () => { const t = pick([[[1, 1], 45], [[-1, 1], 135], [[1, -1], -45], [[-1, -1], -135], [[Math.sqrt(3), 1], 30], [[1, Math.sqrt(3)], 60], [[-1, Math.sqrt(3)], 120], [[-Math.sqrt(3), -1], -150], [[0, 2], 90], [[-3, 0], 180]]);
      const lab = z => z.map(v => Math.abs(Math.abs(v) - Math.sqrt(3)) < 1e-9 ? (v < 0 ? '−√3' : '√3') : String(v)); const [a, b] = lab(t[0]);
      const z = `${a === '0' ? '' : a}${b.startsWith('−') ? ' − ' + (b.slice(1) === '1' ? '' : b.slice(1)) : (a === '0' ? '' : ' + ') + (b === '1' ? '' : b === '0' ? '' : b)}${b === '0' ? '' : 'i'}`;
      return pick([{q: `Find the principal argument of ${z}, in radians.`, kind: 'num', ans: t[1] * deg, why: `It lies in quadrant ${t[1] > 90 ? 'II' : t[1] > 0 ? 'I' : t[1] > -90 ? 'IV' : 'III'} at ${t[1]}°. Principal values are between −π and π.`, ph: 'e.g. 3π/4'}, {q: `Find the modulus of ${z}.`, kind: 'num', ans: Math.hypot(...t[0]), why: `√(a² + b²) = ${r2(Math.hypot(...t[0]))}.`}]); }]
  },
  world: [
    ['Electrical engineering', 'Engineers write impedance as Z = R + iX: resistance plus reactance. AC circuit maths becomes simple complex arithmetic.'],
    ['Signals and music', 'The Fourier transform, behind MP3, JPEG and Wi-Fi, splits any signal into rotating complex numbers.'],
    ['Quantum physics', 'The state of a quantum particle is a list of complex numbers. Quantum computers are built on them.'],
    ['Rotations', 'Multiplying by cos θ + i sin θ rotates a point by θ. Game engines and robots use the 4D version, quaternions.']
  ],
  init() {
    buttons('cop', COPS.map(c => c[0]), i => { cop = i; drawC(); }, cop);
    draggable($('ga'), GA, (x, y) => { const p = [Math.round(x * 2) / 2, Math.round(y * 2) / 2].map(v => Math.max(-5.5, Math.min(5.5, v))); const dz = Math.hypot(x - Z[0], y - Z[1]), dw = Math.hypot(x - Wv[0], y - Wv[1]);
      if (dz <= dw || ![0, 1, 2, 3].includes(cop)) Z = p; else Wv = p; drawC(); });
    drawC();
    const quad = v => { const {qa: a, qb: b, qc: c} = v, g = graph($('gq'), [-6, 6], [-6, 10], 420), D = b * b - 4 * a * c;
      g.grid().axes(true, 2); if (a) g.fn(x => a * x * x + b * x + c, 'var(--a)', 3.5); else g.fn(x => b * x + c, 'var(--a)', 3.5);
      let roots = '';
      if (!a) roots = b ? `x = ${r2(-c / b)} (a straight line, not a quadratic)` : 'No x term at all';
      else if (D >= 0) { const r1 = (-b + Math.sqrt(D)) / (2 * a), r2_ = (-b - Math.sqrt(D)) / (2 * a); g.dot(r1, 0, 'var(--hit)', 8).dot(r2_, 0, 'var(--hit)', 8); roots = D ? `${r2(r1)} and ${r2(r2_)}` : `${r2(r1)}, repeated`; }
      else { const p = -b / (2 * a), q = Math.sqrt(-D) / (2 * Math.abs(a)); roots = `${cxs(p, q)} and ${cxs(p, -q)}`; }
      g.draw(); kv('qKv', [['D = b² − 4ac', mm(r2(D))], ['Roots', mm(roots)]]); };
    const gq = sliders(['qa', 'qb', 'qc'], quad); quad(gq());
    $('mand').addEventListener('click', e => { const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const cr = view[0] + (view[1] - view[0]) * fx, ci = view[3] - (view[3] - view[2]) * fy, w = (view[1] - view[0]) / 4, h = (view[3] - view[2]) / 4;
      view = [cr - w, cr + w, ci - h, ci + h]; depth++; mandel(); });
    $('mReset').addEventListener('click', () => { view = [-2.2, 0.8, -1.05, 1.05]; depth = 0; mandel(); });
    mandel();
  }
};
