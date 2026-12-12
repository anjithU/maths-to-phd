let th = 60;
const GC = () => graph($('gc'), [-1.45, 1.45], [-1.45, 1.45], 600);
const piFrac = d => { if (d === 0) return '0'; const n = Math.abs(d), g = gcd(n, 180), p = n / g, q = 180 / g; return `${d < 0 ? '−' : ''}${p === 1 ? '' : p}π${q === 1 ? '' : '/' + q}`; };
const EXACT = {0: ['0', '1', '0'], 30: ['1/2', '√3/2', '1/√3'], 45: ['1/√2', '1/√2', '1'], 60: ['√3/2', '1/2', '√3'], 90: ['1', '0', 'undefined']};
function exact(d) {
  const r = ((d % 360) + 360) % 360, q = Math.floor(r / 90), ref = [r, 180 - r, r - 180, 360 - r][q === 4 ? 0 : q];
  const e = EXACT[ref]; if (!e) return null;
  const s = Math.sin(d * deg), c = Math.cos(d * deg), fix = (v, x) => v === '0' || v === 'undefined' ? v : (x < -1e-9 ? '−' : '') + v;
  return [fix(e[0], s), fix(e[1], c), Math.abs(c) < 1e-9 ? 'undefined' : fix(e[2], s * c)];
}
function drawT() {
  const t = th * deg, c = Math.cos(t), s = Math.sin(t), g = GC();
  g.axes(false).circle(0, 0, 1, 'var(--mute)', 2);
  const a = Math.min(th, 359.9), large = a > 180 ? 1 : 0;
  g.raw(`<path d="M${g.X(0.25)} ${g.Y(0)} A ${g.X(0.25) - g.X(0)} ${g.X(0.25) - g.X(0)} 0 ${large} 0 ${g.X(0.25 * Math.cos(a * deg))} ${g.Y(0.25 * Math.sin(a * deg))}" fill="none" stroke="var(--hit)" stroke-width="4"/>`);
  g.line(0, 0, c, s, 'var(--ink)', 2.5).line(0, 0, c, 0, 'var(--a)', 6).line(c, 0, c, s, 'var(--b)', 6);
  if (Math.abs(c) > 0.05) { const tn = s / c; if (Math.abs(tn) < 1.4) g.line(1, 0, 1, tn, 'var(--hit)', 3, '6 4').line(0, 0, 1, tn, 'var(--hit)', 1.5, '6 4'); }
  g.dot(c, s, 'var(--ink)', 10);
  [['Q1', .75, .75], ['Q2', -.75, .75], ['Q3', -.75, -.75], ['Q4', .75, -.75]].forEach(q => g.text(q[1], q[2], q[0] + ' ' + ['all +', 'sin +', 'tan +', 'cos +'][+q[0][1] - 1], 'var(--mute)', 'middle', 15));
  g.text(c / 2, -0.12 * Math.sign(s || 1) - 0.02, 'cos', 'var(--a)', 'middle', 15).text(c + 0.12 * Math.sign(c || 1), s / 2, 'sin', 'var(--b)', c < 0 ? 'end' : 'start', 15).draw();
  const ex = th % 15 === 0 ? exact(th) : null;
  $('tAng').textContent = `θ = ${th}° = ${th % 15 === 0 ? piFrac(th) : r2(t)} rad`;
  kv('tKv', [['sin θ', ex ? ex[0] : r2(s)], ['cos θ', ex ? ex[1] : r2(c)], ['tan θ', ex ? ex[2] : Math.abs(c) < 1e-9 ? 'undefined' : r2(s / c)], ['Quadrant', th % 90 === 0 ? 'on an axis' : 'Q' + (Math.floor(th / 90) + 1)]]);
  const w = graph($('gw'), [0, 2 * Math.PI], [-1.3, 1.3], 260);
  w.axes(false).fn(Math.sin, 'var(--b)', 1.5, 0, 2 * Math.PI, '4 5').fn(Math.cos, 'var(--a)', 1.5, 0, 2 * Math.PI, '4 5');
  if (t > 0) w.fn(Math.sin, 'var(--b)', 4, 0, t).fn(Math.cos, 'var(--a)', 4, 0, t);
  ['π/2', 'π', '3π/2', '2π'].forEach((l, i) => w.text((i + 1) * Math.PI / 2, -0.1, l, 'var(--mute)', 'middle', 13));
  w.dot(t, s, 'var(--b)', 6).dot(t, c, 'var(--a)', 6).draw();
}
const STD = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
const L = {
  key: 'mtp-l3',
  langs: [['Python', 'py', 'python3 trig.py'], ['JavaScript', 'js', 'node trig.js'], ['C++', 'cpp', 'g++ -std=c++17 trig.cpp -o trig && ./trig']],
  ideas: [
    ['rad', 'Radian', 'The angle where the arc equals the radius. π radians = 180°, so 1 rad ≈ 57.3°.'],
    ['l = rθ', 'Arc length', 'With θ in radians, the arc is radius × angle. This is why radians exist.'],
    ['(cos, sin)', 'Unit circle', 'The point at angle θ on a circle of radius 1 has coordinates (cos θ, sin θ).'],
    ['tan', 'Tangent', 'tan θ = sin θ / cos θ, undefined where cos θ = 0, at 90°, 270° and so on.'],
    ['ASTC', 'Signs by quadrant', 'All positive in Q1, sine in Q2, tangent in Q3, cosine in Q4.'],
    ['2π', 'Periodic', 'sin(x + 2π) = sin x. Tan repeats every π. The graphs are waves.'],
    ['s²+c²', 'Pythagorean identity', 'sin²x + cos²x = 1, and so 1 + tan²x = sec²x and 1 + cot²x = cosec²x.'],
    ['−x', 'Even and odd', 'cos(−x) = cos x, while sin(−x) = −sin x and tan(−x) = −tan x.'],
    ['A ± B', 'Compound angles', 'sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B.'],
    ['2x', 'Double angles', 'sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x = 1 − 2 sin²x.']
  ],
  topics: {
    conv: ['Degrees and radians', () => { const d = pick(STD.filter(x => x).concat([15, 75, 105, 18, 36, 72, 400, 520, -45])), toR = Math.random() < 0.5;
      return toR ? {q: `Convert ${d}° to radians.`, kind: 'num', ans: d * deg, why: `Multiply by π/180: ${d} × π/180 = ${piFrac(d)}.`, ph: 'e.g. 5π/6'}
                 : {q: `Convert ${piFrac(d)} radians to degrees.`, kind: 'num', ans: d, why: `Multiply by 180/π: ${piFrac(d)} × 180/π = ${d}°.`}; }],
    arc: ['Arc length', () => pick([
      () => { const r = ri(2, 30), d = pick([30, 45, 60, 72, 90, 120, 150]); return {q: `A circle has radius ${r} cm. Find the arc length cut off by a central angle of ${d}°.`, kind: 'num', ans: r * d * deg, why: `l = rθ with θ in radians: ${r} × ${piFrac(d)} = ${r2(r * d * deg)} cm.`, ph: 'e.g. 5π or 15.71'}; },
      () => { const r = ri(5, 40), l = ri(5, 40); return {q: `An arc of length ${l} cm is on a circle of radius ${r} cm. Find the angle it subtends in radians.`, kind: 'num', ans: l / r, why: `θ = l / r = ${l}/${r}.`}; },
      () => { const len = ri(10, 60), d = pick([15, 18, 20, 30, 36]); return {q: `A clock pendulum ${len} cm long swings through ${d}°. How far does its tip travel along the arc, in cm?`, kind: 'num', ans: len * d * deg, why: `l = rθ = ${len} × ${piFrac(d)}.`}; }
    ])()],
    vals: ['Exact values', () => { const d = pick(STD), f = pick(['sin', 'cos', 'tan']), e = exact(d), i = ['sin', 'cos', 'tan'].indexOf(f);
      if (e[i] === 'undefined') return {q: `Find cos ${d}°.`, kind: 'num', ans: Math.cos(d * deg), why: `${d}° has reference angle ${d % 180 === 90 ? 90 : d % 90}°, so look up its value and fix the sign by quadrant.`};
      return {q: `Find the exact value of ${f} ${d}°.`, kind: 'num', ans: [Math.sin, Math.cos, Math.tan][i](d * deg), show: e[i], why: `Use the reference angle and the quadrant sign (All, Sin, Tan, Cos).`}; }],
    signs: ['Signs and quadrants', () => pick([
      () => { const d = pick([100, 140, 200, 250, 290, 340, 160, 220, 310]), f = pick(['sin', 'cos', 'tan']), v = [Math.sin, Math.cos, Math.tan][['sin', 'cos', 'tan'].indexOf(f)](d * deg);
        return mcq(`Is ${f} ${d}° positive or negative?`, v > 0 ? 'Positive' : 'Negative', [v > 0 ? 'Negative' : 'Positive'], `${d}° is in Q${Math.floor(d / 90) + 1}, where ${['all are', 'only sin is', 'only tan is', 'only cos is'][Math.floor(d / 90)]} positive.`); },
      () => { const t = pick([['sin θ > 0 and cos θ < 0', 'Q2'], ['sin θ < 0 and cos θ > 0', 'Q4'], ['tan θ > 0 and sin θ < 0', 'Q3'], ['cos θ > 0 and tan θ > 0', 'Q1'], ['tan θ < 0 and cos θ < 0', 'Q2']]);
        return mcq(`In which quadrant does θ lie if ${t[0]}?`, t[1], ['Q1', 'Q2', 'Q3', 'Q4'].filter(x => x !== t[1]), 'Remember All Sin Tan Cos going anticlockwise from Q1.'); }
    ])()],
    ident: ['Using identities', () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), q = pick([2, 3, 4]), sinNeg = q >= 3, cosNeg = q === 2 || q === 3;
      const s = (sinNeg ? -1 : 1) * a / c, co = (cosNeg ? -1 : 1) * b / c, ask = pick(['cos', 'tan']);
      return {q: `sin x = ${fr(sinNeg ? -a : a, c)} and x lies in quadrant ${['', 'I', 'II', 'III', 'IV'][q]}. Find ${ask} x.`, kind: 'num', ans: ask === 'cos' ? co : s / co, why: `cos²x = 1 − sin²x = ${fr(b * b, c * c)}, so cos x = ±${fr(b, c)}. In quadrant ${['', 'I', 'II', 'III', 'IV'][q]} cos is ${cosNeg ? 'negative' : 'positive'}.`}; }],
    comp: ['Compound angles', () => pick([
      () => { const [d, A, B, op] = pick([[75, 45, 30, '+'], [15, 45, 30, '−'], [105, 60, 45, '+'], [15, 60, 45, '−'], [165, 120, 45, '+']]), f = pick(['sin', 'cos']);
        return {q: `Find ${f} ${d}° using ${f}(${A}° ${op} ${B}°).`, kind: 'num', ans: f === 'sin' ? Math.sin(d * deg) : Math.cos(d * deg), why: f === 'sin' ? `sin(A ${op} B) = sin A cos B ${op} cos A sin B. Decimals are fine: ${r2(Math.sin(d * deg))}.` : `cos(A ${op} B) = cos A cos B ${op === '+' ? '−' : '+'} sin A sin B. Decimals are fine: ${r2(Math.cos(d * deg))}.`}; },
      () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), f = pick(['sin 2x', 'cos 2x']);
        return {q: `sin x = ${fr(a, c)} with x acute. Find ${f}.`, kind: 'num', ans: f === 'sin 2x' ? 2 * a * b / (c * c) : (b * b - a * a) / (c * c), why: f === 'sin 2x' ? `cos x = ${fr(b, c)}, so sin 2x = 2 sin x cos x = ${fr(2 * a * b, c * c)}.` : `cos 2x = 1 − 2 sin²x = ${fr(c * c - 2 * a * a, c * c)}.`}; },
      () => mcq('Which of these equals cos 2x?', '1 − 2 sin²x', ['2 sin x cos x', '1 + 2 sin²x', 'cos²x + sin²x'], 'cos 2x = cos²x − sin²x, and replacing cos²x with 1 − sin²x gives 1 − 2 sin²x.')
    ])()],
    eqn: ['Equations', () => { const t = pick([['sin x = 1/2', 'π/6 and 5π/6'], ['sin x = √3/2', 'π/3 and 2π/3'], ['cos x = 1/2', 'π/3 and 5π/3'], ['tan x = 1', 'π/4 and 5π/4'], ['cos x = −1/2', '2π/3 and 4π/3'], ['sin x = −1/2', '7π/6 and 11π/6'], ['tan x = −√3', '2π/3 and 5π/3']]);
      return mcq(`Find the principal solutions (0 ≤ x < 2π) of ${t[0]}.`, t[1], ['π/6 and 5π/6', 'π/3 and 2π/3', 'π/3 and 5π/3', 'π/4 and 5π/4', '2π/3 and 4π/3', '7π/6 and 11π/6', '2π/3 and 5π/3'].filter(o => o !== t[1]).sort(() => Math.random() - .5).slice(0, 3), 'Find the reference angle, then use the quadrant signs to pick the two angles in one turn.'); }]
  },
  world: [
    ['Surveying', 'Measure a distance and an angle of elevation, and the height is distance × tan θ. Surveyors and GPS satellites triangulate this way.'],
    ['Electricity', 'Mains power is a sine wave: 230 V at 50 Hz in India and Europe. Engineers describe it with amplitude, frequency and phase.'],
    ['Graphics and games', 'Rotating anything on screen uses (x cos θ − y sin θ, x sin θ + y cos θ). Every 3D game runs this millions of times a second.'],
    ['Tides and seasons', 'Day length and tide height rise and fall like sine curves, so they are forecast with sums of sine waves.']
  ],
  init() {
    buttons('spec', STD.map(d => d + '°'), i => { th = STD[i]; drawT(); }, 3);
    draggable($('gc'), GC, (x, y) => { let a = Math.atan2(y, x) / deg; if (a < 0) a += 360; th = Math.round(a); drawT(); });
    drawT();
    const mix = v => { const g = graph($('gMix'), [0, 2], [-2.4, 2.4], 360), f1 = t => Math.sin(2 * Math.PI * v.w1 * t), f2 = t => Math.sin(2 * Math.PI * v.w2 * t + v.wp * deg);
      g.axes(false).fn(f1, 'var(--a)', 1.8).fn(f2, 'var(--b)', 1.8).fn(t => f1(t) + f2(t), 'var(--ink)', 4).draw();
      let mx = 0; for (let i = 0; i <= 400; i++) mx = Math.max(mx, Math.abs(f1(i / 200) + f2(i / 200)));
      $('wOut').textContent = mx < 0.01 ? 'Silence: the waves cancel out completely' : `Loudest point of the sum: ${r2(mx)} (each wave alone is 1)`; };
    const gm = sliders(['w1', 'w2', 'wp'], mix); mix(gm());
    const D = [225, 224, 222, 219, 215, 210, 205, 199, 191, 183, 174, 164, 154, 143, 131, 119, 106, 93, 79, 65, 51, 37, 22, 7]; let s = 0;
    $('arya').innerHTML = D.map((d, i) => { s += d; return [i + 1, s]; }).filter(p => p[0] % 4 === 0).map(([i, v]) => `<div><span>${3.75 * i}°</span><i style="background:var(--line)"><span style="width:${100 * v / 3438}%;background:var(--a)"></span></i><span>${(v / 3438).toFixed(4)}</span></div><div><span class="mute">true sin</span><i style="background:var(--line)"><span style="width:${100 * Math.sin(3.75 * i * deg)}%;background:var(--hit)"></span></i><span>${Math.sin(3.75 * i * deg).toFixed(4)}</span></div>`).join('');
  }
};
