let kT = 2;
const KT = ['Circle', 'Parabola', 'Ellipse', 'Hyperbola', 'Eccentricity e'];
function drawK() {
  const a = +$('ka').value, b = +$('kb').value, t = +$('kt').value * deg, g = graph($('gk'), [-9, 9], [-9, 9], 600);
  g.grid().axes(true, 2);
  const lab = (k, s) => { $(k).firstChild.textContent = s + ' '; };
  let P, items = [], eq = '', note = '';
  $('kb').disabled = kT === 0 || kT === 1;
  if (kT === 0) { lab('kaL', 'Radius r'); lab('kbL', 'Not used'); g.circle(0, 0, a, 'var(--a)', 3.5); P = [a * Math.cos(t), a * Math.sin(t)]; g.line(0, 0, P[0], P[1], 'var(--b)', 2.5).dot(0, 0, 'var(--ink)', 6);
    eq = `x² + y² = ${r2(a * a)}`; note = 'Every point is the same distance r from the centre.'; items = [['Centre', '(0, 0)'], ['Radius', a], ['Eccentricity', 0], ['|OP|', r2(Math.hypot(...P))]]; }
  if (kT === 1) { lab('kaL', 'Focal distance a'); lab('kbL', 'Not used'); const s = Math.tan((t / 2) - Math.PI / 2) * 0 + (t / Math.PI - 1) * 4; // parameter along curve
    g.param(u => a * u * u, u => 2 * a * u, -4, 4, 'var(--a)', 3.5).line(-a, -9, -a, 9, 'var(--mute)', 2, '7 5').dot(a, 0, 'var(--b)', 8);
    const u = Math.max(-9 / (2 * a), Math.min(9 / (2 * a), s)); P = [a * u * u, 2 * a * u];
    g.line(P[0], P[1], a, 0, 'var(--b)', 2.5).line(P[0], P[1], -a, P[1], 'var(--hit)', 2.5);
    eq = `y² = ${r2(4 * a)}x`; note = 'Every point is as far from the focus as from the directrix (dashed).';
    items = [['Focus', `(${a}, 0)`], ['Directrix', `x = −${a}`], ['Latus rectum', r2(4 * a)], ['PF', r2(Math.hypot(P[0] - a, P[1]))], ['P to directrix', r2(P[0] + a)]]; }
  if (kT === 2) { lab('kaL', 'Semi-major a'); lab('kbL', 'Semi-minor b'); const A = Math.max(a, b), B = Math.min(a, b), c = Math.sqrt(A * A - B * B);
    g.param(u => A * Math.cos(u), u => B * Math.sin(u), 0, 2 * Math.PI, 'var(--a)', 3.5).dot(c, 0, 'var(--b)', 8).dot(-c, 0, 'var(--b)', 8);
    P = [A * Math.cos(t), B * Math.sin(t)]; const d1 = Math.hypot(P[0] - c, P[1]), d2 = Math.hypot(P[0] + c, P[1]);
    g.line(P[0], P[1], c, 0, 'var(--b)', 2.5).line(P[0], P[1], -c, 0, 'var(--hit)', 2.5);
    eq = `x²/${r2(A * A)} + y²/${r2(B * B)} = 1`; note = 'The two distances to the foci always add up to 2a, the length of the major axis.';
    items = [['Foci', `(±${r2(c)}, 0)`], ['c = √(a² − b²)', r2(c)], ['Eccentricity c/a', r2(c / A)], ['Latus rectum 2b²/a', r2(2 * B * B / A)], ['PF₁ + PF₂', `${r2(d1)} + ${r2(d2)} = ${r2(d1 + d2)}`]]; }
  if (kT === 3) { lab('kaL', 'a'); lab('kbL', 'b'); const c = Math.hypot(a, b);
    g.param(u => a * Math.cosh(u), u => b * Math.sinh(u), -3, 3, 'var(--a)', 3.5).param(u => -a * Math.cosh(u), u => b * Math.sinh(u), -3, 3, 'var(--a)', 3.5);
    g.fn(x => b / a * x, 'var(--mute)', 1.5, -9, 9, '6 5').fn(x => -b / a * x, 'var(--mute)', 1.5, -9, 9, '6 5').dot(c, 0, 'var(--b)', 8).dot(-c, 0, 'var(--b)', 8);
    const u = (t / Math.PI - 1) * 2; P = [a * Math.cosh(u), b * Math.sinh(u)]; const d1 = Math.hypot(P[0] - c, P[1]), d2 = Math.hypot(P[0] + c, P[1]);
    g.line(P[0], P[1], c, 0, 'var(--b)', 2.5).line(P[0], P[1], -c, 0, 'var(--hit)', 2.5);
    eq = `x²/${r2(a * a)} − y²/${r2(b * b)} = 1`; note = 'The difference of the distances to the foci is always 2a. The dashed lines are asymptotes.';
    items = [['Foci', `(±${r2(c)}, 0)`], ['c = √(a² + b²)', r2(c)], ['Eccentricity c/a', r2(c / a)], ['Asymptotes', `y = ±${r2(b / a)}x`], ['|PF₂ − PF₁|', `${r2(Math.abs(d2 - d1))}`]]; }
  if (kT === 4) { lab('kaL', 'Eccentricity e'); lab('kbL', 'Not used'); const e = a, d = 3;
    $('kb').disabled = true; // r = ed / (1 + e cos θ), focus at origin, directrix x = d
    const pts = []; for (let i = 0; i <= 720; i++) { const th = -Math.PI + 2 * Math.PI * i / 720, den = 1 + e * Math.cos(th); if (den > 0.02) pts.push([e * d / den * Math.cos(th) * -1, e * d / den * Math.sin(th)]); else pts.push(null); }
    let path = '', pen = false; pts.forEach(p => { if (!p || Math.abs(p[0]) > 30 || Math.abs(p[1]) > 30) { pen = false; return; } path += (pen ? 'L' : 'M') + g.X(p[0]).toFixed(1) + ' ' + g.Y(p[1]).toFixed(1); pen = true; });
    if (e === 0) g.circle(0, 0, 3, 'var(--a)', 3.5); else g.raw(`<path d="${path}" fill="none" stroke="var(--a)" stroke-width="3.5"/>`).line(-d, -9, -d, 9, 'var(--mute)', 2, '7 5');
    g.dot(0, 0, 'var(--b)', 8);
    P = null; const kind = e === 0 ? 'circle' : e < 1 ? 'ellipse' : e === 1 ? 'parabola' : 'hyperbola';
    eq = `e = ${r2(e)}: ${kind}`; note = 'Every conic is the set of points whose distance to the focus is e times the distance to the directrix.';
    items = [['e', r2(e)], ['Shape', kind]]; }
  if (P) g.dot(P[0], P[1], 'var(--ink)', 9).text(P[0] + 0.4, P[1] + 0.4, 'P', 'var(--ink)', 'start', 17);
  g.draw(); $('kEq').textContent = eq; $('kNote').textContent = note; kv('kKv', items.map(([k, v]) => [k, mm(String(v))]));
  $('kt').disabled = kT === 4;
}
const ORB = [['Earth', 1, 0.0167], ['Mars', 1.524, 0.0934], ['Mercury', 0.387, 0.2056], ['Pluto', 39.5, 0.2488], ["Halley's comet", 17.8, 0.967]];
function drawO(i) {
  const [name, A, e] = ORB[i], c = A * e, B = A * Math.sqrt(1 - e * e), s = 1 / (A * (1 + e)), g = graph($('go'), [-1.15, 1.15], [-0.75, 0.75], 380);
  g.param(u => (A * Math.cos(u) - c) * s, u => B * Math.sin(u) * s, 0, 2 * Math.PI, 'var(--a)', 3).dot(0, 0, 'var(--hit)', 12).dot(-2 * c * s, 0, 'var(--mute)', 4).dot((A - c) * s, 0, 'var(--b)', 6).draw();
  kv('oKv', [['Eccentricity', e], ['Closest to Sun', r2(A * (1 - e)) + ' AU'], ['Farthest', r2(A * (1 + e)) + ' AU']]);
}
function drawD() {
  const a = +$('df').value, g = graph($('gd'), [-5, 5], [-0.5, 7], 380);
  g.fn(x => x * x / (4 * a), 'var(--a)', 4).dot(0, a, 'var(--b)', 9).text(0.3, a + 0.3, 'focus', 'var(--b)', 'start', 14);
  for (let x = -4.5; x <= 4.5; x += 0.75) { if (Math.abs(x) < 0.1) continue; const y = x * x / (4 * a); if (y > 7) continue; g.line(x, 7, x, y, 'var(--hit)', 1.8).line(x, y, 0, a, 'var(--hit)', 1.8); }
  g.draw();
}
const L = {
  key: 'mtp-l10',
  langs: [['Python', 'py', 'python3 conics.py'], ['JavaScript', 'js', 'node conics.js'], ['C++', 'cpp', 'g++ -std=c++17 conics.cpp -o conics && ./conics']],
  ideas: [
    ['◯', 'Circle', '(x − h)² + (y − k)² = r²: every point at distance r from the centre (h, k).'],
    ['x²+y²+Dx…', 'General circle', 'Complete the square: centre (−D/2, −E/2), radius √(D²/4 + E²/4 − F).'],
    ['y² = 4ax', 'Parabola', 'Points equidistant from the focus (a, 0) and the directrix x = −a.'],
    ['4a', 'Latus rectum', 'The chord through the focus perpendicular to the axis. For y² = 4ax it has length 4a.'],
    ['x²/a² + y²/b²', 'Ellipse', 'PF₁ + PF₂ = 2a. Foci at (±c, 0) with c² = a² − b².'],
    ['x²/a² − y²/b²', 'Hyperbola', '|PF₁ − PF₂| = 2a. Foci at (±c, 0) with c² = a² + b².'],
    ['e', 'Eccentricity', 'e = c/a. Circle 0, ellipse between 0 and 1, parabola 1, hyperbola above 1.'],
    ['2b²/a', 'Latus rectum of ellipse and hyperbola', 'Both have latus rectum of length 2b²/a.'],
    ['y = ±(b/a)x', 'Asymptotes', 'A hyperbola approaches these lines but never touches them.'],
    ['⌒', 'Reflection property', 'Rays parallel to a parabola\'s axis reflect through its focus; an ellipse reflects from one focus to the other.']
  ],
  topics: {
    circ: ['Circles', () => pick([
      () => { const h = ri(-6, 6), k = ri(-6, 6), r = ri(1, 9), D = -2 * h, E = -2 * k, F = h * h + k * k - r * r; return {q: `Find the radius of the circle ${poly([[1, 'x²'], [1, 'y²'], [D, 'x'], [E, 'y'], [F, '']])} = 0.`, kind: 'num', ans: r, why: `Centre (${h}, ${k}), and r² = ${h}² + ${k}² − (${F}) = ${r * r}.`}; },
      () => { const h = ri(-6, 6), k = ri(-6, 6), r = ri(1, 9), D = -2 * h, E = -2 * k, F = h * h + k * k - r * r; return {q: `Find the centre of the circle ${poly([[1, 'x²'], [1, 'y²'], [D, 'x'], [E, 'y'], [F, '']])} = 0.`, kind: 'tuple', ans: [h, k], why: `Centre (−D/2, −E/2) = (${h}, ${k}).`}; },
      () => { const [dx, dy, r] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [0, 7, 7]]), h = ri(-4, 4), k = ri(-4, 4); return {q: `A circle has centre (${h}, ${k}) and passes through (${h + dx}, ${k + dy}). Find its radius.`, kind: 'num', ans: r, why: `The radius is the distance from the centre: √(${dx}² + ${dy}²).`}; }
    ])()],
    para: ['Parabolas', () => { const a = pick([1, 2, 3, 4, 5, 1.5, 0.5]) * pick([1, -1]), ax = pick(['x', 'y']), lhs = ax === 'x' ? 'y²' : 'x²', four = 4 * a, eq = `${lhs} = ${four < 0 ? '−' : ''}${Math.abs(four)}${ax}`;
      return pick([{q: `Find the length of the latus rectum of ${eq}.`, kind: 'num', ans: Math.abs(four), why: `Compare with ${lhs} = 4a${ax}: 4a = ${four}, and the latus rectum is |4a|.`},
        {q: `Find the focus of ${eq}.`, kind: 'tuple', ans: ax === 'x' ? [a, 0] : [0, a], why: `4a = ${four} so a = ${a}. The focus is on the ${ax}-axis at distance a.`},
        mcq(`Find the directrix of ${eq}.`, `${ax} = ${mm(String(-a))}`, [`${ax} = ${mm(String(a))}`, `${ax === 'x' ? 'y' : 'x'} = ${mm(String(-a))}`, `${ax} = ${mm(String(-four))}`], `a = ${a}, and the directrix is ${ax} = −a.`)]); }],
    ell: ['Ellipses', () => { const [b, c, a] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]), eq = `x²/${a * a} + y²/${b * b} = 1`;
      return pick([{q: `Find the eccentricity of the ellipse ${eq}.`, kind: 'num', ans: c / a, why: `c = √(${a * a} − ${b * b}) = ${c}, so e = c/a = ${fr(c, a)}.`},
        {q: `Find the positive x-coordinate of a focus of ${eq}.`, kind: 'num', ans: c, why: `c² = a² − b² = ${a * a} − ${b * b} = ${c * c}.`},
        {q: `Find the length of the latus rectum of ${eq}.`, kind: 'num', ans: 2 * b * b / a, why: `2b²/a = ${2 * b * b}/${a}.`},
        {q: `Find the length of the major axis of ${eq}.`, kind: 'num', ans: 2 * a, why: `2a = 2 × ${a}.`}]); }],
    hyp: ['Hyperbolas', () => { const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 15, 17]]), eq = `x²/${a * a} − y²/${b * b} = 1`;
      return pick([{q: `Find the eccentricity of the hyperbola ${eq}.`, kind: 'num', ans: c / a, why: `c = √(${a * a} + ${b * b}) = ${c}, so e = ${fr(c, a)}.`},
        {q: `Find the positive x-coordinate of a focus of ${eq}.`, kind: 'num', ans: c, why: `c² = a² + b² = ${c * c}.`},
        {q: `Find the slope of the asymptote with positive slope for ${eq}.`, kind: 'num', ans: b / a, why: `Asymptotes are y = ±(b/a)x = ±(${fr(b, a)})x.`}]); }],
    which: ['Identify the conic', () => { const t = pick([['x² + y² = 25', 'Circle'], ['y² = 12x', 'Parabola'], ['x²/9 + y²/4 = 1', 'Ellipse'], ['x²/9 − y²/16 = 1', 'Hyperbola'], ['4x² + 9y² = 36', 'Ellipse'], ['x² = −8y', 'Parabola'], ['y² − x² = 1', 'Hyperbola'], ['x² + y² − 6x + 4y = 3', 'Circle'], ['3x² + 3y² = 12', 'Circle'], ['16x² − 9y² = 144', 'Hyperbola']]);
      return mcq(`Which conic is ${t[0]}?`, t[1], ['Circle', 'Parabola', 'Ellipse', 'Hyperbola'], 'Only one squared term: parabola. Both squared with the same sign: ellipse, or a circle if the coefficients are equal. Opposite signs: hyperbola.'); }]
  },
  world: [
    ['Bridges and arches', 'A cable hanging under a uniform load, like a suspension bridge deck, takes the shape of a parabola.'],
    ['Whispering galleries', 'In an elliptical room, a whisper at one focus is heard clearly at the other. St Paul\'s Cathedral and the US Capitol have famous examples.'],
    ['Navigation', 'Before GPS, the LORAN system found ships by timing signals from two stations, putting the ship on a hyperbola.'],
    ['Medicine', 'Lithotripsy machines break kidney stones with shock waves fired from one focus of an ellipse to the stone at the other.']
  ],
  init() {
    buttons('kType', KT, i => { kT = i; if (i === 4) { $('ka').min = 0; $('ka').max = 2; $('ka').step = 0.05; $('ka').value = 0.5; } else { $('ka').min = 1; $('ka').max = 6; $('ka').step = 0.5; $('ka').value = Math.max(1, Math.min(6, +$('ka').value)); } $('kaO').textContent = $('ka').value; drawK(); }, kT);
    sliders(['ka', 'kb', 'kt'], drawK); drawK();
    buttons('orb', ORB.map(o => o[0]), drawO, 0); drawO(0);
    sliders(['df'], drawD); drawD();
  }
};
