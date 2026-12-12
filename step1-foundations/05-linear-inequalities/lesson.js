const OPS5 = ['<', '≤', '>', '≥'], FLIP = {'<': '>', '≤': '≥', '>': '<', '≥': '≤'};
let iop = 0;
const intv = (op, k) => ({'<': `(−∞, ${k})`, '≤': `(−∞, ${k}]`, '>': `(${k}, ∞)`, '≥': `[${k}, ∞)`})[op];
const lhs = (a, b) => poly([[a, 'x'], [b, '']]);
function drawI(v) {
  const {ia: a, ib: b, ic: c} = v, op = OPS5[iop];
  $('iEq').textContent = mm(`${lhs(a, b)} ${op} ${c}`);
  const steps = [];
  const g = graph($('gn'), [-12, 12], [-1, 1], 130); g.line(-12, 0, 12, 0, 'var(--mute)', 2);
  for (let x = -12; x <= 12; x += 2) { g.line(x, -0.15, x, 0.15, 'var(--mute)', 1.5); g.text(x, -0.6, mm(String(x)), 'var(--mute)', 'middle', 13); }
  if (a === 0) {
    const ok = {'<': b < c, '≤': b <= c, '>': b > c, '≥': b >= c}[op];
    steps.push(mm(`There is no x left: the statement ${b} ${op} ${c} is ${ok ? 'true' : 'false'}.`), ok ? 'So every real number is a solution.' : 'So there is no solution at all.');
    if (ok) g.line(-12, 0, 12, 0, 'var(--a)', 8);
    kv('iKv', [['Solution', ok ? 'All real x' : 'None'], ['Interval', ok ? '(−∞, ∞)' : '∅']]);
  } else {
    steps.push(mm(b ? `${b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to'} both sides: ${poly([[a, 'x']])} ${op} ${c - b}` : `There is no constant to move: ${poly([[a, 'x']])} ${op} ${c}`));
    const nop = a < 0 ? FLIP[op] : op, k = (c - b) / a, ks = fr(c - b, a);
    steps.push(mm(a === 1 ? `Already x on its own: x ${nop} ${ks}` : a < 0 ? `Divide by ${a}. It's negative, so the sign flips: x ${nop} ${ks}` : `Divide by ${a}: x ${nop} ${ks}`));
    steps.push(mm(`In interval notation: ${intv(nop, ks)}`));
    const kk = Math.max(-12, Math.min(12, k)), right = nop === '>' || nop === '≥';
    g.line(kk, 0, right ? 12 : -12, 0, 'var(--a)', 8);
    g.raw(`<polygon points="${right ? `${g.X(12) + 12},${g.Y(0)} ${g.X(12)},${g.Y(0) - 9} ${g.X(12)},${g.Y(0) + 9}` : `${g.X(-12) - 12},${g.Y(0)} ${g.X(-12)},${g.Y(0) - 9} ${g.X(-12)},${g.Y(0) + 9}`}" fill="var(--a)"/>`);
    if (nop.length && (nop === '≤' || nop === '≥')) g.dot(kk, 0, 'var(--b)', 10); else g.ring(kk, 0, 'var(--b)', 10);
    g.text(kk, 0.45, mm(ks), 'var(--b)', 'middle', 16);
    const ints = range(-12, 12).filter(x => ({'<': x < k, '≤': x <= k + 1e-9, '>': x > k, '≥': x >= k - 1e-9})[nop]);
    kv('iKv', [['Solution', mm(`x ${nop} ${ks}`)], ['Check x = 0', ({'<': b < c, '≤': b <= c, '>': b > c, '≥': b >= c})[op] ? 'works' : 'fails'], ['Integers from −12 to 12', ints.length]]);
  }
  g.draw();
  $('iSteps').innerHTML = steps.map(s => `<li>${esc(s)}</li>`).join('');
}
const opts = (op, k) => { const ks = mm(String(k)); if (k === 0) return [`x ${op} 0`, `x ${FLIP[op]} 0`, `x ${op} 1`, `x ${FLIP[op]} −1`]; return [`x ${op} ${ks}`, `x ${FLIP[op]} ${ks}`, `x ${op} ${mm(String(-k))}`, `x ${FLIP[op]} ${mm(String(-k))}`]; };
const L = {
  key: 'mtp-l5',
  langs: [['Python', 'py', 'python3 inequalities.py'], ['JavaScript', 'js', 'node inequalities.js'], ['C++', 'cpp', 'g++ -std=c++17 inequalities.cpp -o ineq && ./ineq']],
  ideas: [
    ['< ≤', 'Strict and slack', '< and > leave the endpoint out; ≤ and ≥ include it.'],
    ['±', 'Add or subtract freely', 'Adding the same number to both sides keeps the inequality true.'],
    ['× +', 'Multiply by a positive', 'Multiplying or dividing both sides by a positive number keeps the sign.'],
    ['× −', 'Multiply by a negative: flip', '2 < 3 but −2 > −3. Dividing by a negative reverses the sign.'],
    ['( ]', 'Interval notation', 'x ≥ 3 is [3, ∞) and x < 5 is (−∞, 5). Infinity always gets a round bracket.'],
    ['●○', 'Number line', 'Filled dot: endpoint included. Open ring: endpoint excluded.'],
    ['a<x<b', 'Compound inequalities', 'Do the same thing to all three parts at once: −3 ≤ 2x + 1 < 9 gives −2 ≤ x < 4.'],
    ['ℤ', 'Integer solutions', 'When x must be a whole number, list the integers inside the interval.'],
    ['∅', 'No solution, or all x', 'If x cancels, a true statement means every x works; a false one means none does.'],
    ['ax+by', 'Two variables', 'In two variables the solutions fill a half-plane, the start of linear programming.']
  ],
  topics: {
    solve: ['Solving', () => { const a = ri(2, 7), x = ri(-6, 8), b = ri(-9, 9), c = a * x + b, op = pick(OPS5.map(o => o));
      return mcq(mm(`Solve ${lhs(a, b)} ${op} ${c}.`), opts(op, x)[0], opts(op, x).slice(1), mm(`Subtract ${b}, then divide by ${a}. ${a} is positive, so the sign stays ${op}.`)); }],
    flip: ['Dividing by negatives', () => { const a = -ri(2, 7), x = ri(-6, 8), b = ri(-9, 9), c = a * x + b, op = pick(OPS5);
      return mcq(mm(`Solve ${lhs(a, b)} ${op} ${c}.`), opts(FLIP[op], x)[0], [opts(FLIP[op], x)[1], opts(FLIP[op], x)[2], opts(FLIP[op], x)[3]], mm(`Subtract ${b}, then divide by ${a}. It's negative, so ${op} flips to ${FLIP[op]}.`)); }],
    both: ['x on both sides', () => { const a = ri(2, 9), c = ri(1, 9), x = ri(-5, 6); if (a === c) return L.topics.solve[1](); const b = ri(-9, 9), d = (a - c) * x + b, op = pick(OPS5), nop = a - c < 0 ? FLIP[op] : op;
      return mcq(mm(`Solve ${lhs(a, b)} ${op} ${c}x + ${d}`.replace('+ -', '− ')), opts(nop, x)[0], opts(nop, x).slice(1), mm(`Collect x terms: ${a - c}x ${op} ${d - b}. ${a - c < 0 ? 'Dividing by a negative flips the sign.' : 'The coefficient is positive, so the sign stays.'}`)); }],
    intv: ['Interval notation', () => { const k = ri(-9, 9), op = pick(OPS5), right = intv(op, mm(String(k)));
      return mcq(mm(`Write x ${op} ${k} in interval notation.`), right, OPS5.filter(o => o !== op).map(o => intv(o, mm(String(k)))), 'Square bracket for an included endpoint, round for excluded, and always round next to ∞.'); }],
    ints: ['Integer solutions', () => { const lo = ri(-8, 2), hi = lo + ri(2, 7), a = ri(1, 3), b = ri(-5, 5), sl = pick(['≤', '<']), sh = pick(['≤', '<']);
      const xs = range(-40, 40).filter(x => (sl === '≤' ? lo <= a * x + b : lo < a * x + b) && (sh === '≤' ? a * x + b <= hi : a * x + b < hi));
      return Math.random() < 0.5 ? {q: mm(`How many integers x satisfy ${lo} ${sl} ${lhs(a, b)} ${sh} ${hi}?`), kind: 'num', ans: xs.length, why: `Solve all three parts: ${fr(lo - b, a)} ${sl} x ${sh} ${fr(hi - b, a)}, then count the integers: ${fmt(xs.map(String))}.`}
                                 : {q: mm(`List the integers x with ${lo} ${sl} ${lhs(a, b)} ${sh} ${hi}.`), kind: 'set', ans: xs.map(String), why: `Solve all three parts: ${fr(lo - b, a)} ${sl} x ${sh} ${fr(hi - b, a)}.`}; }],
    word: ['Word problems', () => pick([
      () => { const n = ri(2, 4), avg = pick([50, 60, 65, 70, 75]), sc = range(1, n).map(() => ri(avg - 25, avg + 20)), need = avg * (n + 1) - sc.reduce((s, x) => s + x, 0);
        if (need < 0 || need > 100) return L.topics.word[1](); return {q: `You scored ${sc.join(', ')} in ${n} tests. What is the lowest score in the next test that gives an average of at least ${avg}?`, kind: 'num', ans: need, why: `(${sc.join(' + ')} + x) / ${n + 1} ≥ ${avg}, so x ≥ ${avg * (n + 1)} − ${sc.reduce((s, x) => s + x, 0)} = ${need}.`}; },
      () => { const p = ri(8, 60), fixed = ri(20, 200), B = fixed + p * ri(3, 30) + ri(0, p - 1); return {q: `A taxi charges ₹${fixed} plus ₹${p} per km. You have ₹${B}. What is the most whole kilometres you can travel?`, kind: 'num', ans: Math.floor((B - fixed) / p), why: `${fixed} + ${p}x ≤ ${B} gives x ≤ ${fr(B - fixed, p)}, so the largest whole number is ${Math.floor((B - fixed) / p)}.`}; },
      () => { const s = ri(3, 9), lo = ri(10, 30), hi = lo + ri(5, 20); return {q: `The longest side of a triangle is ${s} cm longer than the shortest, and the third side is 2 cm shorter than the longest. The perimeter is at least ${3 * lo} cm. What is the least possible length of the shortest side?`, kind: 'num', ans: (3 * lo - 2 * s + 2) / 3, why: `x + (x + ${s}) + (x + ${s - 2}) ≥ ${3 * lo}, so 3x ≥ ${3 * lo - 2 * s + 2}.`}; }
    ])()]
  },
  world: [
    ['Speed limits and doses', 'Rules are inequalities: speed ≤ 50 km/h, dose ≤ 4 g per day, age ≥ 18. Software enforces them as if-statements.'],
    ['Business planning', 'Factories maximise profit subject to limits on materials, labour and machine time. That is linear programming.'],
    ['Machine learning', 'A support vector machine separates two classes of data with inequalities: w·x + b ≥ 1 for one side and ≤ −1 for the other.'],
    ['Error margins', 'A measurement 20 ± 0.5 cm means 19.5 ≤ x ≤ 20.5. Engineers call these tolerances.']
  ],
  init() {
    const get = sliders(['ia', 'ib', 'ic'], drawI);
    buttons('iop', OPS5, i => { iop = i; drawI(get()); }, 0);
    drawI(get());
    const bud = v => { const {bp: p, bn: n, bB: B} = v, mx = Math.max(B / p, 4), my = Math.max(B / n, 4), g = graph($('gb'), [-mx * 0.06, mx * 1.08], [-my * 0.08, my * 1.1], 400);
      g.axes(false).poly([[0, 0], [B / p, 0], [0, B / n]], 'var(--aS)', 'var(--a)');
      let cnt = 0, best = [0, 0];
      for (let x = 0; x <= B / p; x++) for (let y = 0; p * x + n * y <= B; y++) { cnt++; if (cnt < 1500) g.dot(x, y, 'var(--a)', 3); if (x + y > best[0] + best[1]) best = [x, y]; }
      g.text(B / p, -my * 0.06, `${Math.floor(B / p)} pens`, 'var(--ink)', 'middle', 14).text(mx * 0.02, B / n + my * 0.04, `${Math.floor(B / n)} notebooks`, 'var(--ink)', 'start', 14).draw();
      $('bOut').textContent = `${p}x + ${n}y ≤ ${B}: ${cnt} whole-number choices`; };
    const gb = sliders(['bp', 'bn', 'bB'], bud); bud(gb());
  }
};
