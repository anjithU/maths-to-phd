const FAM = [
  ['Identity', x => x, 'f(x) = x', 'R', 'R', 'Every input comes straight back out.'],
  ['Constant', x => 2, 'f(x) = 2', 'R', '{2}', 'Same output for every input.'],
  ['Square', x => x * x, 'f(x) = x²', 'R', '[0, ∞)', 'A polynomial function. Not one-one, since f(2) = f(−2).'],
  ['Reciprocal', x => 1 / x, 'f(x) = 1/x', 'R − {0}', 'R − {0}', 'A rational function. You can never divide by zero, so 0 is out of the domain.'],
  ['Modulus', x => Math.abs(x), 'f(x) = |x|', 'R', '[0, ∞)', 'Distance from zero: negative inputs flip to positive.'],
  ['Signum', x => Math.sign(x), 'f(x) = sgn x', 'R', '{−1, 0, 1}', 'Only the sign survives: −1, 0 or 1.'],
  ['Greatest integer', x => Math.floor(x), 'f(x) = [x]', 'R', 'Z', 'The largest integer not more than x. [2.7] = 2 and [−2.3] = −3.']
];
let fi = 2, cx0 = 1.5, P = {pa: 1, ph: 0, pk: 0};
const G2 = () => graph($('g2'), [-6, 6], [-5, 7], 420);
function drawF() {
  const [name, f0, label, dom, ran, note] = FAM[fi], {pa: a, ph: h, pk: k} = P;
  const f = x => a * f0(x - h) + k, g = G2();
  g.grid().axes(true, 2);
  if (fi === 5 || fi === 6) {
    // draw step pieces with open/closed ends
    if (fi === 6) for (let n = -7; n <= 6; n++) { const y = a * n + k; g.line(n + h, y, n + 1 + h, y, 'var(--a)', 3.5).dot(n + h, y, 'var(--a)', 5).ring(n + 1 + h, y, 'var(--a)', 5); }
    else { g.line(-7, -a + k, h, -a + k, 'var(--a)', 3.5).line(h, a + k, 7, a + k, 'var(--a)', 3.5).ring(h, -a + k, 'var(--a)', 5).ring(h, a + k, 'var(--a)', 5).dot(h, k, 'var(--a)', 5); }
  } else if (fi === 3) { g.fn(f, 'var(--a)', 3.5, -6, h - 0.01).fn(f, 'var(--a)', 3.5, h + 0.01, 6).line(h, -5, h, 7, 'var(--mute)', 1, '5 5'); }
  else g.fn(f, 'var(--a)', 3.5);
  const y = f(cx0);
  g.line(cx0, -5, cx0, 7, 'var(--b)', 2.5);
  if (isFinite(y) && y > -5 && y < 7) g.dot(cx0, y, 'var(--hit)', 8);
  g.draw();
  const lab = (a === 1 ? '' : a === -1 ? '−' : a) + label.replace('f(x) = ', '').replace(/x/g, h ? `(x ${h > 0 ? '−' : '+'} ${Math.abs(h)})` : 'x') + (k ? ` ${k > 0 ? '+' : '−'} ${Math.abs(k)}` : '');
  $('fName').textContent = mm(`f(x) = ${lab}`);
  $('fNote').textContent = note + (a !== 1 || h || k ? ' The sliders change the graph, so the domain and range below are for the plain version.' : '');
  kv('fKv', [['Domain', dom], ['Range', ran], [`f(${r2(cx0)})`, isFinite(y) ? r2(y) : 'undefined']]);
}
const L = {
  key: 'mtp-l2',
  langs: [['Python', 'py', 'python3 relations.py'], ['JavaScript', 'js', 'node relations.js'], ['Rust', 'rs', 'rustc relations.rs && ./relations']],
  ideas: [
    ['(a, b)', 'Ordered pair', 'Order matters: (1, 2) ≠ (2, 1). Two pairs are equal only when both parts match.'],
    ['A × B', 'Cartesian product', 'All pairs (a, b) with a from A and b from B. n(A × B) = n(A) · n(B).'],
    ['R ⊆ A×B', 'Relation', 'Any subset of A × B. With n(A) = p and n(B) = q there are 2^(pq) relations.'],
    ['dom, ran', 'Domain and range', 'Domain: the first elements used. Range: the second elements produced. Codomain: all of B.'],
    ['f: A→B', 'Function', 'A relation where every element of A has exactly one image in B.'],
    ['|', 'Vertical line test', 'A graph is a function exactly when no vertical line crosses it twice.'],
    ['|x|', 'Modulus', '|x| = x when x ≥ 0 and −x when x < 0. The range is [0, ∞).'],
    ['[x]', 'Greatest integer', 'The largest integer ≤ x. Watch negatives: [−1.5] = −2.'],
    ['f ± g', 'Algebra of functions', '(f + g)(x) = f(x) + g(x), and the same for −, × and ÷, provided g(x) ≠ 0.'],
    ['1/x', 'Domain restrictions', 'Remove inputs that divide by zero or take square roots of negatives.']
  ],
  topics: {
    cart: ['Cartesian products', () => pick([
      () => { const p = ri(2, 6), q = ri(2, 6); return {q: `n(A) = ${p} and n(B) = ${q}. How many elements does A × B have?`, kind: 'num', ans: p * q, why: `n(A × B) = n(A) × n(B) = ${p} × ${q}.`}; },
      () => { const p = ri(1, 3), q = ri(1, 3); return {q: `n(A) = ${p} and n(B) = ${q}. How many relations are there from A to B?`, kind: 'num', ans: 2 ** (p * q), why: `A × B has ${p * q} pairs, and each relation is a subset of it: 2^${p * q}.`}; },
      () => { const n = ri(2, 4); return {q: `If A × A has ${n * n} elements, how many elements does A have?`, kind: 'num', ans: n, why: `n(A)² = ${n * n}, so n(A) = ${n}.`}; },
      () => { const A = sample(range(1, 6), 3), B = sample(['p', 'q', 'r', 's'], 2), a = pick(A), b = pick(B), wa = pick(B), wb = pick(A);
        return mcq(`A = ${fmt(A)}, B = ${fmt(B)}. Which pair is in A × B?`, `(${a}, ${b})`, [`(${b}, ${a})`, `(${wa}, ${wb})`, `(${ri(7, 9)}, ${b})`], 'The first entry must come from A and the second from B. Order matters.'); }
    ])()],
    pairs: ['Ordered pairs', () => { const x = ri(-5, 8), y = ri(-5, 8), b = riNZ(-5, 5), c = riNZ(-4, 4);
      return {q: `If (x ${b < 0 ? '−' : '+'} ${Math.abs(b)}, ${c === 1 ? '' : c === -1 ? '−' : c}y) = (${x + b}, ${c * y}), find (x, y).`, kind: 'tuple', ans: [x, y], why: 'Equal ordered pairs have equal first parts and equal second parts. Solve each separately.'}; }],
    rel: ['Domain and range', () => { const xs = sample(range(1, 9), ri(3, 5)), k = ri(1, 4), t = pick([[x => x + k, `x + ${k}`], [x => x * x, 'x²'], [x => k * x, `${k}x`]]), which = pick(['domain', 'range']);
      const R = xs.map(x => `(${x}, ${t[0](x)})`).join(', ');
      return {q: `R = {${R}}. Find the ${which} of R.`, kind: 'set', ans: which === 'domain' ? xs.map(String) : xs.map(x => String(t[0](x))), why: `The ${which} is the set of all ${which === 'domain' ? 'first' : 'second'} elements.`}; }],
    func: ['Is it a function?', () => { const xs = sample(range(1, 7), 4), ys = xs.map(() => ri(1, 9)), bad = Math.random() < 0.5;
      const pairs = xs.map((x, i) => [x, ys[i]]); if (bad) pairs.push([xs[0], ys[0] + ri(1, 3)]);
      return {q: `Is {${shuffle(pairs).map(p => `(${p[0]}, ${p[1]})`).join(', ')}} a function?`, kind: 'tf', ans: !bad, why: bad ? `${xs[0]} is paired with two different values, so it isn't a function.` : 'Every first element appears once, so each input has exactly one output.'}; }],
    eval: ['Evaluating', () => pick([
      () => { const a = riNZ(-3, 3), b = ri(-5, 5), c = ri(-6, 6), x = ri(-4, 4); return {q: `f(x) = ${poly([[a, 'x²'], [b, 'x'], [c, '']])}. Find f(${x}).`, kind: 'num', ans: a * x * x + b * x + c, why: `Substitute x = ${x}: ${a}(${x})² + ${b}(${x}) + ${c}.`}; },
      () => { const a = ri(1, 4), b = ri(-5, 5), c = ri(1, 3), d = ri(-4, 4), x = ri(-3, 4), f = a * x + b, g = c * x + d, op = pick(['+', '−', '×']);
        return {q: `f(x) = ${poly([[a, 'x'], [b, '']])} and g(x) = ${poly([[c, 'x'], [d, '']])}. Find (f ${op} g)(${x}).`, kind: 'num', ans: op === '+' ? f + g : op === '−' ? f - g : f * g, why: `f(${x}) = ${f} and g(${x}) = ${g}, then combine them.`}; },
      () => { const a = ri(1, 3), b = ri(-3, 3), x = ri(-3, 3); const f = t => a * t + b; return {q: `f(x) = ${poly([[a, 'x'], [b, '']])}. Find f(f(${x})).`, kind: 'num', ans: f(f(x)), why: `First f(${x}) = ${f(x)}, then f(${f(x)}) = ${f(f(x))}.`}; }
    ])()],
    special: ['Special functions', () => { const x = r2(ri(-90, 90) / 10 + (Math.random() < 0.5 ? 0 : 0.5)), t = pick([['[' + x + ']', Math.floor(x), 'The greatest integer not more than the number. For negatives, go down.'], ['|' + x + '|', Math.abs(x), 'Distance from zero is never negative.'], ['sgn(' + x + ')', Math.sign(x), 'Signum gives 1 for positive, −1 for negative and 0 for zero.']]);
      return {q: `Find ${t[0].replace('-', '−')}.`, kind: 'num', ans: t[1], why: t[2]}; }],
    domain: ['Domain and range rules', () => pick([
      () => { const a = riNZ(-6, 6); return mcq(`What is the domain of f(x) = 1/(x ${a < 0 ? '+' : '−'} ${Math.abs(a)})?`, `R − {${a}}`.replace('-', '−'), [`R − {${-a}}`.replace('-', '−'), 'R', `[${a}, ∞)`.replace('-', '−')], `The denominator is zero at x = ${a}, so remove it.`); },
      () => { const a = ri(1, 9); return mcq(`What is the domain of f(x) = √(x − ${a})?`, `[${a}, ∞)`, [`(${a}, ∞)`, `R − {${a}}`, `(−∞, ${a}]`], `You need x − ${a} ≥ 0, so x ≥ ${a}. The endpoint is allowed since √0 = 0.`); },
      () => { const t = pick([['f(x) = x²', '[0, ∞)'], ['f(x) = |x|', '[0, ∞)'], ['f(x) = sgn x', '{−1, 0, 1}'], ['f(x) = [x]', 'Z'], ['f(x) = 3', '{3}'], ['f(x) = 1/x', 'R − {0}']]);
        return mcq(`What is the range of ${t[0]} on R?`, t[1], ['[0, ∞)', 'R', '{−1, 0, 1}', 'Z', 'R − {0}', '{3}'].filter(o => o !== t[1]).slice(0, 3), 'Look at every output the function can produce.'); }
    ])()]
  },
  world: [
    ['Code', 'Every function in a program is a mathematical function when it has no side effects: same input, same output. That makes it easy to test.'],
    ['Databases', 'An SQL table is a relation, a set of tuples. A primary key makes it a function: each key maps to exactly one row.'],
    ['Dictionaries', 'A Python dict or a JS Map stores a function as a table: each key has exactly one value.'],
    ['Pricing', 'Tax slabs, postage and data plans are step functions, built from the greatest integer function.']
  ],
  init() {
    buttons('fam', FAM.map(f => f[0]), i => { fi = i; drawF(); }, fi);
    const get = sliders(['pa', 'ph', 'pk'], v => { P = v; drawF(); }); P = get();
    draggable($('g2'), G2, x => { cx0 = Math.max(-6, Math.min(6, Math.round(x * 10) / 10)); drawF(); });
    drawF();
    const taxi = v => { const fare = km => v.tb + v.tp * Math.ceil(Math.max(km - 2, 0) - 1e-9);
      const g = graph($('gTaxi'), [0, 12], [0, 520], 380); g.grid(100).axes(false);
      for (let n = 0; n < 12; n++) { const a = n === 0 ? 0 : n + 1, b = n === 0 ? 2 : n + 2; if (a >= 12) break; const y = fare((a + b) / 2); g.line(a, y, Math.min(b, 12), y, 'var(--a)', 3.5); if (n) g.ring(a, y, 'var(--a)', 4); g.dot(Math.min(b, 12), y, 'var(--a)', 4); }
      for (let x = 2; x <= 12; x += 2) g.text(x, -12, x + ' km', 'var(--mute)', 'middle', 13);
      for (let y = 100; y <= 500; y += 100) g.text(0.15, y + 6, '₹' + y, 'var(--mute)', 'start', 13);
      g.line(v.tk, 0, v.tk, 520, 'var(--b)', 2).dot(v.tk, fare(v.tk), 'var(--hit)', 8).draw();
      $('tOut').textContent = `${v.tk} km costs ₹${fare(v.tk)}`; };
    const gt = sliders(['tb', 'tp', 'tk'], taxi); taxi(gt());
  }
};
