function drawB(v) {
  const {bp, bs, bf} = v, N = 1000, ill = bp, tp = Math.round(ill * bs / 100), fn_ = ill - tp, fp = Math.round((N - ill) * bf / 100), tn = N - ill - fp;
  const cols = 40, sz = 14, cells = [];
  for (let i = 0; i < tp; i++) cells.push('var(--hit)');
  for (let i = 0; i < fn_; i++) cells.push('var(--a)');
  for (let i = 0; i < fp; i++) cells.push('var(--b)');
  for (let i = 0; i < tn; i++) cells.push('var(--line)');
  const svg = $('gb13'); svg.setAttribute('viewBox', `0 0 ${cols * sz} ${Math.ceil(N / cols) * sz}`);
  svg.innerHTML = cells.map((c, i) => `<rect x="${(i % cols) * sz + 1}" y="${Math.floor(i / cols) * sz + 1}" width="${sz - 2}" height="${sz - 2}" rx="2" fill="${c}"/>`).join('');
  const P = bp / 1000, se = bs / 100, f = bf / 100, ppos = P * se + (1 - P) * f, post = ppos ? P * se / ppos : 0;
  kv('bKv13', [['Ill and positive', `${tp}`], ['Healthy but positive', `${fp}`], ['P(+) by total probability', `${P}×${se} + ${+(1 - P).toFixed(3)}×${f} = ${(ppos).toFixed(4)}`], ['P(ill | +) by Bayes', `${(100 * post).toFixed(1)}%`], ['P(healthy | −)', `${(100 * (1 - P) * (1 - f) / (1 - ppos)).toFixed(2)}%`]]);
}
let MH = {car: 0, pick: -1, open: -1, done: false, res: ''}, MS = {stay: [0, 0], swap: [0, 0]};
function newRound() { MH = {car: ri(0, 2), pick: -1, open: -1, done: false, res: ''}; drawMH(); }
function choose(d) {
  if (MH.done) return;
  if (MH.pick < 0) { MH.pick = d; const opts = [0, 1, 2].filter(k => k !== d && k !== MH.car); MH.open = pick(opts); drawMH(); return; }
  if (d === MH.open) return;
  const switched = d !== MH.pick, win = d === MH.car, k = switched ? 'swap' : 'stay';
  MS[k][1]++; if (win) MS[k][0]++;
  MH.pick = d; MH.done = true; MH.res = `${win ? 'You win the car!' : 'A goat.'} You ${switched ? 'switched' : 'stayed'}.`; drawMH();
}
function drawMH() {
  const g = graph($('gmh'), [0, 9], [0, 6], 360);
  for (let d = 0; d < 3; d++) {
    const x = 0.5 + d * 3, shown = MH.done || d === MH.open, col = d === MH.pick ? 'var(--a)' : 'var(--ink)';
    g.raw(`<rect data-d="${d}" x="${g.X(x)}" y="${g.Y(5.2)}" width="${g.X(x + 2.2) - g.X(x)}" height="${g.Y(0.6) - g.Y(5.2)}" rx="8" fill="${shown ? 'var(--bg)' : 'var(--line)'}" stroke="${col}" stroke-width="${d === MH.pick ? 6 : 2.5}" style="cursor:pointer"/>`);
    g.text(x + 1.1, 2.6, shown ? (d === MH.car ? '🚗' : '🐐') : String(d + 1), 'var(--ink)', 'middle', 44);
  }
  g.draw();
  $('mhMsg').textContent = MH.pick < 0 ? 'Pick a door.' : !MH.done ? `The host opens door ${MH.open + 1}: a goat. Click your door ${MH.pick + 1} to stay, or the other closed door to switch.` : MH.res;
  const rate = ([w, n]) => n ? `${w}/${n} = ${(100 * w / n).toFixed(1)}%` : '—';
  kv('mhKv', [['Stayed, won', rate(MS.stay)], ['Switched, won', rate(MS.swap)]]);
}
const fr2 = (p, q) => { const g = gcd(p, q) || 1; return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; };
const L = {
  key: 'mtp-s2-l13',
  langs: [['Python', 'py', 'python3 bayes.py'], ['JavaScript', 'js', 'node bayes.js'], ['C++', 'cpp', 'g++ -std=c++17 bayes.cpp -o bayes && ./bayes']],
  ideas: [
    ['P(A | B)', 'Conditional probability', 'P(A | B) = P(A ∩ B) / P(B), for P(B) ≠ 0. Restrict the sample space to B.'],
    ['P(S | F) = 1', 'Properties', 'P(S | F) = P(F | F) = 1, P(A′ | F) = 1 − P(A | F), and P(A ∪ B | F) = P(A | F) + P(B | F) − P(A ∩ B | F).'],
    ['P(A)P(B | A)', 'Multiplication theorem', 'P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B). Extends to three or more events.'],
    ['P(A ∩ B) = P(A)P(B)', 'Independent events', 'Knowing one does not change the other: P(A | B) = P(A). Not the same as mutually exclusive.'],
    ['E₁, …, Eₙ', 'Partition', 'Events that do not overlap and together cover the whole sample space.'],
    ['Σ P(Eᵢ)P(A | Eᵢ)', 'Total probability', 'P(A) = P(E₁)P(A | E₁) + … + P(Eₙ)P(A | Eₙ) for a partition E₁, …, Eₙ.'],
    ['P(Eᵢ | A)', "Bayes' theorem", 'P(Eᵢ | A) = P(Eᵢ)P(A | Eᵢ) / Σⱼ P(Eⱼ)P(A | Eⱼ). Updates a prior belief with evidence.']
  ],
  topics: {
    cond: ['Conditional probability', () => pick([
      () => { const s = ri(4, 10); const B = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) B.push([a, b]); const k = pick([...new Set(B.flat())]); const A = B.filter(w => w.includes(k)); return {q: `Two dice are thrown. Given that the sum is ${s}, find the probability that at least one die shows ${k}.`, kind: 'num', ans: A.length / B.length, why: `Of the ${B.length} outcomes with sum ${s}, ${A.length} include a ${k}: ${fr2(A.length, B.length)}.`}; },
      () => { const ab = ri(1, 4) / 10, b = ab + ri(1, 5) / 10; return {q: `P(A ∩ B) = ${r2(ab)} and P(B) = ${r2(b)}. Find P(A | B).`, kind: 'num', ans: ab / b, why: `${r2(ab)} / ${r2(b)}.`}; },
      () => ({q: 'A family has two children. Given that at least one is a girl, find the probability that both are girls.', kind: 'num', ans: 1 / 3, why: 'Given set {GG, GB, BG}: one of three.'}),
      () => { const a = ri(2, 6) / 10, b = ri(2, 6) / 10; return {q: `P(A | B) = ${r2(a)}. Find P(A′ | B).`, kind: 'num', ans: 1 - a, why: 'Complements still add to 1 inside B.'}; }
    ])()],
    mult: ['Multiplication theorem', () => pick([
      () => { const r = ri(3, 8), b = ri(3, 8); return {q: `A bag has ${r} red and ${b} black balls. Two are drawn without replacement. Find the probability both are red.`, kind: 'num', ans: r * (r - 1) / ((r + b) * (r + b - 1)), why: `${r}/${r + b} × ${r - 1}/${r + b - 1}.`}; },
      () => ({q: 'Three cards are drawn without replacement from a pack of 52. Find the probability all three are kings.', kind: 'num', ans: 4 / 52 * 3 / 51 * 2 / 50, why: '4/52 × 3/51 × 2/50 = 1/5525.'}),
      () => { const a = ri(1, 9) / 10, ba = ri(1, 9) / 10; return {q: `P(A) = ${a} and P(B | A) = ${ba}. Find P(A ∩ B).`, kind: 'num', ans: a * ba, why: `${a} × ${ba}.`}; }
    ])()],
    indep: ['Independent events', () => pick([
      () => { const a = ri(1, 9) / 10, b = ri(1, 9) / 10; return {q: `A and B are independent with P(A) = ${a} and P(B) = ${b}. Find P(A ∪ B).`, kind: 'num', ans: a + b - a * b, why: `P(A) + P(B) − P(A)P(B) = ${a} + ${b} − ${r2(a * b)}.`}; },
      () => { const a = ri(1, 9) / 10, b = ri(1, 9) / 10; return {q: `A and B are independent with P(A) = ${a} and P(B) = ${b}. Find P(neither A nor B).`, kind: 'num', ans: (1 - a) * (1 - b), why: `A′ and B′ are independent too: ${r2(1 - a)} × ${r2(1 - b)}.`}; },
      () => { const p = pick([[0.3, 0.4, 0.12, 'Yes'], [0.5, 0.4, 0.2, 'Yes'], [0.3, 0.4, 0.1, 'No'], [0.6, 0.5, 0.35, 'No']]); return mcq(`P(A) = ${p[0]}, P(B) = ${p[1]}, P(A ∩ B) = ${p[2]}. Are A and B independent?`, p[3], ['Yes', 'No'], `P(A)P(B) = ${r2(p[0] * p[1])}, which ${p[3] === 'Yes' ? 'equals' : 'does not equal'} P(A ∩ B).`); },
      () => mcq('A and B are mutually exclusive with P(A), P(B) > 0. Are they independent?', 'No', ['Yes', 'No', 'Cannot tell'], 'P(A ∩ B) = 0 but P(A)P(B) > 0. If one happens, the other cannot.'),
      () => { const n = ri(2, 5); return {q: `A fair coin is tossed ${n} times. Find the probability of all heads.`, kind: 'num', ans: 0.5 ** n, why: `Independent tosses: (1/2)^${n}.`}; }
    ])()],
    total: ['Total probability', () => pick([
      () => { const p1 = ri(2, 8) / 10, d1 = ri(1, 5) / 100, d2 = ri(1, 5) / 100; return {q: `Machine A makes ${Math.round(p1 * 100)}% of the bolts and B the rest. ${Math.round(d1 * 100)}% of A's and ${Math.round(d2 * 100)}% of B's are faulty. Find P(a random bolt is faulty).`, kind: 'num', ans: p1 * d1 + (1 - p1) * d2, why: `${p1}×${d1} + ${r2(1 - p1)}×${d2}.`}; },
      () => { const r1 = ri(1, 5), b1 = ri(1, 5), r2_ = ri(1, 5), b2 = ri(1, 5); return {q: `Bag I has ${r1} red and ${b1} black balls; bag II has ${r2_} red and ${b2} black. A bag is chosen at random and a ball drawn. Find P(red).`, kind: 'num', ans: 0.5 * r1 / (r1 + b1) + 0.5 * r2_ / (r2_ + b2), why: `½ × ${r1}/${r1 + b1} + ½ × ${r2_}/${r2_ + b2}.`}; }
    ])()],
    bayes: ["Bayes' theorem", () => pick([
      () => { const r1 = ri(1, 5), b1 = ri(1, 5), r2_ = ri(1, 5), b2 = ri(1, 5), x = r1 / (r1 + b1), y = r2_ / (r2_ + b2); return {q: `Bag I has ${r1} red and ${b1} black balls; bag II has ${r2_} red and ${b2} black. A bag is chosen at random and a red ball is drawn. Find P(it came from bag I).`, kind: 'num', ans: x / (x + y), why: `(½ × ${fr2(r1, r1 + b1)}) / (½ × ${fr2(r1, r1 + b1)} + ½ × ${fr2(r2_, r2_ + b2)}).`}; },
      () => { const p = pick([1, 2, 5, 10]) / 100, s = pick([90, 95, 99]) / 100, f = pick([2, 5, 10]) / 100; return {q: `A disease affects ${p * 100}% of people. A test is positive for ${s * 100}% of ill people and ${f * 100}% of healthy people. Find P(ill | positive).`, kind: 'num', ans: p * s / (p * s + (1 - p) * f), why: `${p}×${s} / (${p}×${s} + ${r2(1 - p)}×${f}).`}; },
      () => { const p1 = ri(2, 8) / 10, d1 = ri(1, 5) / 100, d2 = ri(1, 5) / 100; return {q: `Machine A makes ${Math.round(p1 * 100)}% of the bolts and B the rest. ${Math.round(d1 * 100)}% of A's and ${Math.round(d2 * 100)}% of B's are faulty. A bolt is faulty. Find P(it came from A).`, kind: 'num', ans: p1 * d1 / (p1 * d1 + (1 - p1) * d2), why: `${p1}×${d1} / (${p1}×${d1} + ${r2(1 - p1)}×${d2}).`}; },
      () => { const t = pick([3, 4, 5]); return {q: `A person tells the truth ${t} times out of ${t + 1}. They throw a die and say it is a six. Find the probability it really is a six.`, kind: 'num', ans: (1 / 6 * t / (t + 1)) / (1 / 6 * t / (t + 1) + 5 / 6 / (t + 1)), why: `(1/6 × ${t}/${t + 1}) / (1/6 × ${t}/${t + 1} + 5/6 × 1/${t + 1}) = ${fr2(t, t + 5)}.`}; }
    ])()]
  },
  world: [
    ['Medicine', 'Doctors combine how common a disease is with how accurate a test is, by Bayes, before trusting a positive screening result.'],
    ['Email and AI', 'Spam filters and many machine learning models update the probability of a label as each word or feature is seen.'],
    ['Law', 'Courts misuse conditional probability as the "prosecutor\'s fallacy": confusing P(evidence | innocent) with P(innocent | evidence).'],
    ['Search and rescue', 'The US Coast Guard finds lost ships and planes by updating a probability map with Bayes after each area is searched.']
  ],
  init() {
    const g = sliders(['bp', 'bs', 'bf'], drawB); drawB(g());
    $('gmh').addEventListener('click', e => { const r = e.target.closest('rect[data-d]'); if (r) choose(+r.dataset.d); });
    buttons('mhAct', ['New round'], newRound, -1);
    buttons('mhAuto', ['Play 100 rounds staying', 'Play 100 rounds switching'], i => { for (let k = 0; k < 100; k++) { const car = ri(0, 2), p = ri(0, 2), key = i ? 'swap' : 'stay'; MS[key][1]++; if (i ? p !== car : p === car) MS[key][0]++; } drawMH(); }, -1);
    newRound();
  }
};
