let ifn = 0, elbowUp = true, target = [1.2, 1.1];
const IF = [
  ['sin⁻¹', Math.sin, Math.asin, [-Math.PI / 2, Math.PI / 2], [-1, 1], '[−1, 1]', '[−π/2, π/2]'],
  ['cos⁻¹', Math.cos, Math.acos, [0, Math.PI], [-1, 1], '[−1, 1]', '[0, π]'],
  ['tan⁻¹', Math.tan, Math.atan, [-Math.PI / 2 + 0.02, Math.PI / 2 - 0.02], [-4, 4], 'R', '(−π/2, π/2)']
];
const piName = r => { for (const [p, q] of [[0, 1], [1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1]]) for (const s of [1, -1]) if (Math.abs(r - s * p * Math.PI / q) < 1e-3) return p === 0 ? '0' : `${s < 0 ? '−' : ''}${p === 1 ? '' : p}π${q === 1 ? '' : '/' + q}`; return null; };
function drawI() {
  const [n, f, inv, br, dom, dS, rS] = IF[ifn], x = +$('ix').value * (ifn === 2 ? 4 : 1), g = graph($('gi'), [-4.2, 4.2], [-4.2, 4.2], 600);
  g.grid().axes(true, 1).fn(t => t, 'var(--mute)', 1.5, -4.2, 4.2, '6 5');
  if (ifn === 2) for (let k = -2; k <= 2; k++) { if (k) g.fn(f, 'var(--line)', 2, k * Math.PI - Math.PI / 2 + 0.05, k * Math.PI + Math.PI / 2 - 0.05); }
  else g.fn(f, 'var(--line)', 2.5, -4.2, 4.2);
  g.fn(f, 'var(--b)', 3.5, br[0], br[1]);
  g.fn(inv, 'var(--a)', 3.5, dom[0], dom[1]);
  const y = inv(x); g.dot(x, y, 'var(--a)', 9).dot(y, x, 'var(--b)', 9).line(x, y, y, x, 'var(--hit)', 2, '4 4').draw();
  const nm = piName(y); $('ixO').textContent = mm(String(r2(x)));
  $('iRes').textContent = mm(`${n}(${r2(x)}) = ${nm ? nm + ' = ' : ''}${r2(y)} rad = ${r2(y / deg)}°`);
  kv('iKv', [['Domain', dS], ['Principal range', rS], [mm(`Check: ${n.slice(0, 3)}(${nm || r2(y)})`), mm(String(r2(f(y))))]]);
}
function drawArm() {
  const l1 = 1.4, l2 = 1.1, [x, y] = target, g = graph($('garm'), [-2.7, 2.7], [-1.2, 2.8], 400), d2 = x * x + y * y, d = Math.sqrt(d2);
  g.grid(0.5).circle(0, 0, l1 + l2, 'var(--line)', 1.5).poly([[-0.35, -0.2], [0.35, -0.2], [0.25, 0], [-0.25, 0]], 'var(--mute)');
  g.dot(x, y, 'var(--b)', 10).text(x, y + 0.2, 'target', 'var(--b)', 'middle', 13);
  if (d > l1 + l2 - 1e-9 || d < Math.abs(l1 - l2)) { g.draw(); kv('aKv', [['Status', 'Out of reach']]); return; }
  const e = (elbowUp ? -1 : 1) * Math.acos((d2 - l1 * l1 - l2 * l2) / (2 * l1 * l2)), s = Math.atan2(y, x) - Math.atan2(l2 * Math.sin(e), l1 + l2 * Math.cos(e));
  const ex = l1 * Math.cos(s), ey = l1 * Math.sin(s);
  g.line(0, 0, ex, ey, 'var(--a)', 14).line(ex, ey, x, y, 'var(--a)', 10).dot(0, 0, 'var(--ink)', 9).dot(ex, ey, 'var(--hit)', 9).dot(x, y, 'var(--ink)', 6).draw();
  kv('aKv', [['Shoulder angle', r2(s / deg) + '°'], ['Elbow bend', r2(e / deg) + '°'], ['Distance to target', r2(d)]].map(([k, v]) => [k, mm(String(v))]));
}
const PV = [
  ['sin⁻¹(1/2)', Math.PI / 6], ['sin⁻¹(−1/2)', -Math.PI / 6], ['sin⁻¹(√3/2)', Math.PI / 3], ['sin⁻¹(−1)', -Math.PI / 2], ['sin⁻¹(1/√2)', Math.PI / 4],
  ['cos⁻¹(1/2)', Math.PI / 3], ['cos⁻¹(−1/2)', 2 * Math.PI / 3], ['cos⁻¹(−√3/2)', 5 * Math.PI / 6], ['cos⁻¹(0)', Math.PI / 2], ['cos⁻¹(−1)', Math.PI], ['cos⁻¹(−1/√2)', 3 * Math.PI / 4],
  ['tan⁻¹(1)', Math.PI / 4], ['tan⁻¹(−√3)', -Math.PI / 3], ['tan⁻¹(1/√3)', Math.PI / 6], ['cot⁻¹(−1)', 3 * Math.PI / 4], ['cot⁻¹(√3)', Math.PI / 6],
  ['sec⁻¹(2)', Math.PI / 3], ['sec⁻¹(−2)', 2 * Math.PI / 3], ['cosec⁻¹(2)', Math.PI / 6], ['cosec⁻¹(−√2)', -Math.PI / 4]
];
const L = {
  key: 'mtp-s2-l2',
  langs: [['Python', 'py', 'python3 inverse_trig.py'], ['JavaScript', 'js', 'node inverse_trig.js'], ['Rust', 'rs', 'rustc inverse_trig.rs && ./inverse_trig']],
  ideas: [
    ['1–1', 'Restrict to invert', 'Trig functions repeat, so they aren\'t one-one. Restrict each to a branch where it is, then invert.'],
    ['sin⁻¹', 'Arcsine', 'Domain [−1, 1], principal range [−π/2, π/2].'],
    ['cos⁻¹', 'Arccosine', 'Domain [−1, 1], principal range [0, π].'],
    ['tan⁻¹', 'Arctangent', 'Domain R, principal range (−π/2, π/2).'],
    ['cot⁻¹', 'Arccotangent', 'Domain R, principal range (0, π).'],
    ['sec⁻¹ cosec⁻¹', 'Arcsecant and arccosecant', 'Domain R − (−1, 1). Ranges [0, π] − {π/2} and [−π/2, π/2] − {0}.'],
    ['y = x', 'Mirror graphs', 'The graph of an inverse is the reflection of the restricted graph in the line y = x.'],
    ['≠ 1/sin', 'Not a reciprocal', 'sin⁻¹x is an angle, not 1/sin x. That one is cosec x.'],
    ['sin⁻¹(sin x)', 'Careful with compositions', 'sin(sin⁻¹x) = x always, but sin⁻¹(sin x) = x only when x is in [−π/2, π/2].'],
    ['π/2', 'Complementary pairs', 'sin⁻¹x + cos⁻¹x = π/2 and tan⁻¹x + cot⁻¹x = π/2.']
  ],
  topics: {
    pv: ['Principal values', () => { const t = pick(PV); return {q: `Find the principal value of ${t[0]}.`, kind: 'num', ans: t[1], show: piName(t[1]), why: `It must lie in the principal range of ${t[0].split('(')[0]}. ${t[0].includes('−') ? 'For a negative input, use the identity for −x: sin⁻¹ and tan⁻¹ turn negative, cos⁻¹ and cot⁻¹ become π minus the positive value.' : ''}`.trim()}; }],
    dr: ['Domains and ranges', () => { const t = pick([['domain of sin⁻¹x', '[−1, 1]'], ['range of sin⁻¹x', '[−π/2, π/2]'], ['range of cos⁻¹x', '[0, π]'], ['domain of tan⁻¹x', 'R'], ['range of tan⁻¹x', '(−π/2, π/2)'], ['range of cot⁻¹x', '(0, π)'], ['domain of cos⁻¹x', '[−1, 1]']]);
      return mcq(`What is the ${t[0]}?`, t[1], ['[−1, 1]', '[−π/2, π/2]', '[0, π]', 'R', '(−π/2, π/2)', '(0, π)'].filter(o => o !== t[1]).sort(() => Math.random() - 0.5).slice(0, 3), 'Each inverse uses the branch where the original function is one-one and covers all its values.'); }],
    comp: ['Compositions', () => pick([
      () => { const t = pick([['sin⁻¹(sin(2π/3))', Math.PI / 3, '2π/3 is outside [−π/2, π/2]; sin(2π/3) = sin(π/3), so the answer is π/3.'], ['cos⁻¹(cos(7π/6))', 5 * Math.PI / 6, '7π/6 is outside [0, π]; cos(7π/6) = cos(5π/6).'], ['tan⁻¹(tan(3π/4))', -Math.PI / 4, '3π/4 is outside (−π/2, π/2); tan(3π/4) = tan(−π/4).'], ['sin⁻¹(sin(π/5))', Math.PI / 5, 'π/5 is already in the principal range.'], ['cos⁻¹(cos(−π/3))', Math.PI / 3, 'cos(−π/3) = 1/2, and cos⁻¹(1/2) = π/3.']]);
        return {q: `Find ${t[0]}.`, kind: 'num', ans: t[1], show: piName(t[1]), why: t[2]}; },
      () => { const x = pick(['1/2', '0.3', '−0.8', '2/3']); return {q: `Find sin(sin⁻¹(${x})).`, kind: 'num', ans: num(x.replace('−', '-')), why: 'sin undoes sin⁻¹ for every x in [−1, 1].'}; },
      () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), f = pick(['cos', 'tan']); return {q: `Find ${f}(sin⁻¹(${a}/${c})).`, kind: 'num', ans: f === 'cos' ? b / c : a / b, show: f === 'cos' ? `${b}/${c}` : `${a}/${b}`, why: `Draw a right triangle with opposite ${a} and hypotenuse ${c}; the adjacent side is ${b}.`}; }
    ])()],
    ids: ['Identities', () => pick([
      () => { const x = pick(['1/3', '0.4', '−0.7', '2/5']); return {q: `Find sin⁻¹(${x}) + cos⁻¹(${x}).`, kind: 'num', ans: Math.PI / 2, show: 'π/2', why: 'sin⁻¹x + cos⁻¹x = π/2 for every x in [−1, 1].'}; },
      () => { const t = pick([['tan⁻¹(1) + tan⁻¹(1/√3)', 5 * Math.PI / 12], ['tan⁻¹(√3) − sec⁻¹(−2)', -Math.PI / 3], ['cos⁻¹(1/2) + 2 sin⁻¹(1/2)', 2 * Math.PI / 3], ['tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2)', 3 * Math.PI / 4]]);
        return {q: `Evaluate ${t[0]}.`, kind: 'num', ans: t[1], show: piName(t[1]) || `${r2(t[1])}`, why: 'Find each principal value, then add.'}; },
      () => mcq('Which is true for all x in [−1, 1]?', 'sin⁻¹(−x) = −sin⁻¹x', ['cos⁻¹(−x) = −cos⁻¹x', 'sin⁻¹x = 1/sin x', 'sin⁻¹x · cos⁻¹x = 1'], 'sin⁻¹ is odd. But cos⁻¹(−x) = π − cos⁻¹x.')
    ])()]
  },
  world: [
    ['Navigation', 'A pilot or app turns a north and east distance into a bearing with tan⁻¹, or better atan2, which also knows the quadrant.'],
    ['Engineering', 'Ramp, roof and road gradients are given as ratios; tan⁻¹ turns a 1 in 12 ramp into an angle of about 4.8°.'],
    ['Phones and games', 'Tilt sensors measure acceleration along each axis; atan2 turns those into the angle the phone is held at.'],
    ['Optics', 'Snell\'s law gives the sine of a refracted angle; sin⁻¹ turns it back into the angle, and fails exactly when light is totally reflected.']
  ],
  init() {
    buttons('iFn', IF.map(f => f[0] + 'x'), i => { ifn = i; drawI(); }, 0);
    sliders(['ix'], drawI); drawI();
    draggable($('garm'), () => graph($('garm'), [-2.7, 2.7], [-1.2, 2.8], 400), (x, y) => { target = [x, y]; drawArm(); });
    $('aFlip').addEventListener('click', () => { elbowUp = !elbowUp; drawArm(); });
    drawArm();
  }
};
