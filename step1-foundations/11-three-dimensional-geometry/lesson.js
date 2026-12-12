let yaw = -0.6, pitch = 0.45;
const OCT = {'1,1,1': 'I', '-1,1,1': 'II', '-1,-1,1': 'III', '1,-1,1': 'IV', '1,1,-1': 'V', '-1,1,-1': 'VI', '-1,-1,-1': 'VII', '1,-1,-1': 'VIII'};
const octant = p => { const z = p.filter(v => v === 0).length; if (z === 3) return 'the origin'; if (z === 2) return 'on the ' + 'xyz'[p.findIndex(v => v !== 0)] + '-axis'; if (z === 1) return 'on the ' + ['yz', 'xz', 'xy'][p.indexOf(0)] + '-plane'; return 'Octant ' + OCT[p.map(Math.sign).join(',')]; };
const G3 = () => graph($('g3'), [-9, 9], [-9, 9], 600);
const pr = ([x, y, z]) => { const xr = x * Math.cos(yaw) - y * Math.sin(yaw), yr = x * Math.sin(yaw) + y * Math.cos(yaw); return [xr, z * Math.cos(pitch) + yr * Math.sin(pitch)]; };
function draw3() {
  const P = [+$('px').value, +$('py').value, +$('pz').value], Q = [+$('qx').value, +$('qy').value, +$('qz').value], g = G3();
  const L3 = (a, b, c, w, d) => { const A = pr(a), B = pr(b); g.line(A[0], A[1], B[0], B[1], c, w, d); };
  for (let k = -5; k <= 5; k++) { L3([k, -5, 0], [k, 5, 0], 'var(--line)', 1); L3([-5, k, 0], [5, k, 0], 'var(--line)', 1); }
  [['x', [7, 0, 0], 'var(--b)'], ['y', [0, 7, 0], 'var(--ok)'], ['z', [0, 0, 7], 'var(--a)']].forEach(([n, e, c]) => { L3(e.map(v => -v), e, c, 2.5); const t = pr(e.map(v => v * 1.1)); g.text(t[0], t[1], n, c, 'middle', 18); });
  const drop = (p, c) => { L3(p, [p[0], p[1], 0], c, 1.8, '5 4'); L3([p[0], p[1], 0], [p[0], 0, 0], c, 1.2, '3 4'); L3([p[0], p[1], 0], [0, p[1], 0], c, 1.2, '3 4'); };
  drop(P, 'var(--a)'); drop(Q, 'var(--b)'); L3(P, Q, 'var(--hit)', 3.5);
  [[P, 'P', 'var(--a)'], [Q, 'Q', 'var(--b)']].forEach(([p, n, c]) => { const s = pr(p); g.dot(s[0], s[1], c, 9).text(s[0] + 0.45, s[1] + 0.45, `${n}(${p.join(', ')})`.replace(/-/g, '−'), c, 'start', 15); });
  g.draw();
  const d = Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]), sq = (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2 + (P[2] - Q[2]) ** 2;
  kv('dKv', [['P is in', octant(P)], ['Q is in', octant(Q)], ['|OP|', `√${P.reduce((s, v) => s + v * v, 0)} ≈ ${r2(Math.hypot(...P))}`], ['|PQ|', `√${sq} ≈ ${r2(d)}`], ['Midpoint of PQ', mm(`(${r2((P[0] + Q[0]) / 2)}, ${r2((P[1] + Q[1]) / 2)}, ${r2((P[2] + Q[2]) / 2)})`)], ['Foot of P on xy-plane', mm(`(${P[0]}, ${P[1]}, 0)`)]]);
}
const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [2, 10, 11, 15], [3, 4, 12, 13], [2, 2, 1, 3]];
const L = {
  key: 'mtp-l11',
  langs: [['Python', 'py', 'python3 space.py'], ['JavaScript', 'js', 'node space.js'], ['C++', 'cpp', 'g++ -std=c++17 space.cpp -o space && ./space']],
  ideas: [
    ['x y z', 'Three axes', 'Three mutually perpendicular lines through the origin O.'],
    ['xy, yz, zx', 'Coordinate planes', 'Each pair of axes makes a plane. On the xy-plane z = 0, on the yz-plane x = 0, on the zx-plane y = 0.'],
    ['I–VIII', 'Octants', 'The planes split space into 8 octants by the signs of x, y, z. Octant I is (+, +, +).'],
    ['(x, y, z)', 'Coordinates', 'The signed distances of a point from the yz-, zx- and xy-planes, in that order.'],
    ['(x, 0, 0)', 'Points on axes', 'On the x-axis y = z = 0, and similarly for the other axes.'],
    ['√', 'Distance formula', 'PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).'],
    ['|OP|', 'From the origin', 'The distance of (x, y, z) from O is √(x² + y² + z²).'],
    ['√(y²+z²)', 'Distance to an axis', 'The distance of (x, y, z) from the x-axis is √(y² + z²).'],
    ['|z|', 'Distance to a plane', 'The distance of (x, y, z) from the xy-plane is |z|.'],
    ['AB + BC = AC', 'Collinear points', 'Three points are on one line exactly when the two shorter distances add up to the longest.']
  ],
  topics: {
    oct: ['Octants and planes', () => { const p = [riNZ(-6, 6), riNZ(-6, 6), riNZ(-6, 6)];
      if (Math.random() < 0.3) { const i = ri(0, 2); p[i] = 0; const ans = 'the ' + ['yz', 'xz', 'xy'][i] + '-plane'; return mcq(`Where does the point (${p.join(', ')}) lie?`, ans, ['the xy-plane', 'the yz-plane', 'the xz-plane', 'Octant I'], `Its ${'xyz'[i]}-coordinate is 0, so it lies on the plane where ${'xyz'[i]} = 0.`); }
      const ans = OCT[p.map(Math.sign).join(',')]; return mcq(`In which octant is (${p.join(', ')})?`, ans, shuffle(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].filter(o => o !== ans)).slice(0, 3), `Signs (${p.map(v => v > 0 ? '+' : '−').join(', ')}). Octants I–IV have z > 0 and V–VIII have z < 0, going round like the quadrants.`); }],
    dist: ['Distance between points', () => { const q = pick(QUADS), s = q.slice(0, 3).map(v => v * pick([1, -1])), P = [ri(-5, 5), ri(-5, 5), ri(-5, 5)], o = shuffle([0, 1, 2]), Q = P.map((v, i) => v + s[o[i]]);
      return {q: `Find the distance between (${P.join(', ')}) and (${Q.join(', ')}).`, kind: 'num', ans: q[3], why: `√(${s.map(v => v * v).join(' + ')}) = √${q[3] ** 2} = ${q[3]}.`}; }],
    orig: ['Distances to O, axes, planes', () => { const p = [ri(-6, 6), ri(-6, 6), ri(-6, 6)];
      return pick([{q: `Find the distance of (${p.join(', ')}) from the origin.`, kind: 'num', ans: Math.hypot(...p), why: `√(${p.map(v => v * v).join(' + ')}) = √${p.reduce((s, v) => s + v * v, 0)}.`},
        {q: `Find the distance of (${p.join(', ')}) from the ${pick(['x'])}-axis.`, kind: 'num', ans: Math.hypot(p[1], p[2]), why: `Ignore x: √(y² + z²) = √(${p[1] ** 2} + ${p[2] ** 2}).`},
        {q: `Find the distance of (${p.join(', ')}) from the xy-plane.`, kind: 'num', ans: Math.abs(p[2]), why: 'It is |z|, how far above or below the floor the point is.'},
        {q: `Find the foot of the perpendicular from (${p.join(', ')}) to the yz-plane.`, kind: 'tuple', ans: [0, p[1], p[2]], why: 'Drop straight onto the plane x = 0: set x to 0 and keep y and z.'}]); }],
    col: ['Collinear and triangles', () => pick([
      () => { const A = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], d = [riNZ(-3, 3), ri(-3, 3), ri(-3, 3)], k = ri(2, 3), off = Math.random() < 0.5; const B = A.map((v, i) => v + d[i]), C = A.map((v, i) => v + k * d[i] + (off && i === 2 ? 1 : 0));
        return {q: `Are (${A.join(', ')}), (${B.join(', ')}) and (${C.join(', ')}) collinear?`, kind: 'tf', ans: !off, why: off ? 'AB + BC is more than AC, so they make a triangle.' : `AC = AB + BC, since C = A + ${k}(B − A).`}; },
      () => { const a = ri(1, 5), b = ri(1, 5), c = ri(1, 5); return {q: `Find the perimeter of the triangle with vertices (${a}, 0, 0), (0, ${b}, 0) and (0, 0, ${c}). Round to 2 decimal places.`, kind: 'num', ans: Math.hypot(a, b) + Math.hypot(b, c) + Math.hypot(a, c), why: `The sides are √(${a * a}+${b * b}), √(${b * b}+${c * c}) and √(${a * a}+${c * c}).`}; }
    ])()],
    find: ['Find the coordinate', () => { const [a, b, c, d] = pick(QUADS), x0 = ri(-3, 3); return {q: `The distance between (${x0}, ${b}, ${c}) and (k, 0, 0) is ${d}, and k > ${x0}. Find k.`, kind: 'num', ans: x0 + a, why: `(k − ${x0})² + ${b * b} + ${c * c} = ${d * d}, so (k − ${x0})² = ${a * a} and k = ${x0} + ${a}.`}; }]
  },
  world: [
    ['GPS', 'Your phone measures its distance to four or more satellites and solves the 3D distance equations to find where you are.'],
    ['3D printing and CNC', 'Printers and milling machines move a tool to (x, y, z) coordinates line by line from a file called G-code.'],
    ['Medical scans', 'A CT or MRI scan is a grid of tiny cubes called voxels, each with (x, y, z) coordinates and a density.'],
    ['Air traffic', 'Controllers keep planes separated in 3D: so many kilometres apart horizontally, or so many hundred metres vertically.']
  ],
  init() {
    sliders(['px', 'py', 'pz', 'qx', 'qy', 'qz'], draw3);
    let last = null; const svg = $('g3');
    svg.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', e => { if (!last) return; yaw += (e.clientX - last[0]) * 0.01; pitch = Math.max(-1.4, Math.min(1.4, pitch + (e.clientY - last[1]) * 0.01)); last = [e.clientX, e.clientY]; draw3(); });
    svg.addEventListener('pointerup', () => last = null);
    draw3();
    const col = () => { const a = ['c1r', 'c1g', 'c1b'].map(id => +$(id).value), b = ['c2r', 'c2g', 'c2b'].map(id => +$(id).value), d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      $('sw1').style.background = `rgb(${a})`; $('sw2').style.background = `rgb(${b})`;
      $('cOut').textContent = `Distance ${r2(d)} out of a maximum of ${r2(255 * Math.sqrt(3))}`;
      $('cNote').textContent = d < 30 ? 'Very close: most people would call these the same colour.' : d < 100 ? 'Similar colours, clearly different side by side.' : 'Very different colours.'; };
    sliders(['c1r', 'c1g', 'c1b', 'c2r', 'c2g', 'c2b'], col); col();
  }
};
