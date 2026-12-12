const EV = [
  ['Sum is 7', (a, b) => a + b === 7], ['Doubles', (a, b) => a === b], ['At least one 6', (a, b) => a === 6 || b === 6], ['Sum is more than 8', (a, b) => a + b > 8],
  ['First die is even', a => a % 2 === 0], ['Sum is even', (a, b) => (a + b) % 2 === 0], ['Product is odd', (a, b) => (a * b) % 2 === 1], ['Sum is prime', (a, b) => isPrime(a + b)],
  ['Both dice ≤ 3', (a, b) => a <= 3 && b <= 3], ['Sum is 12', (a, b) => a + b === 12], ['Difference is 1', (a, b) => Math.abs(a - b) === 1]
];
let rolls = [];
function drawDice() {
  const A = EV[+$('evA').value][1], B = EV[+$('evB').value][1], svg = $('gdice'), c = 76, o = 44;
  svg.setAttribute('viewBox', '0 0 510 510'); svg.classList.add('plot');
  let s = '';
  for (let i = 1; i <= 6; i++) { s += `<text x="${o + (i - 0.5) * c}" y="28" text-anchor="middle" fill="var(--mute)" style="font-size:16px;font-weight:700">${i}</text><text x="22" y="${o + (i - 0.5) * c + 6}" text-anchor="middle" fill="var(--mute)" style="font-size:16px;font-weight:700">${i}</text>`; }
  let nA = 0, nB = 0, nAB = 0, nU = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
    const ia = A(a, b), ib = B(a, b); nA += ia; nB += ib; nAB += ia && ib; nU += ia || ib;
    const x = o + (b - 1) * c, y = o + (a - 1) * c, fill = ia && ib ? '#7a3fb0' : ia ? 'var(--a)' : ib ? 'var(--b)' : 'var(--card)';
    s += `<rect x="${x + 2}" y="${y + 2}" width="${c - 4}" height="${c - 4}" rx="10" fill="${fill}"/><text x="${x + c / 2}" y="${y + c / 2 + 6}" text-anchor="middle" fill="${ia || ib ? '#fff' : 'var(--ink)'}" style="font-size:16px;font-weight:700">${a},${b}</text>`;
  }
  s += `<text x="${o + 3 * c}" y="${508}" text-anchor="middle" fill="var(--mute)" style="font-size:13px">second die →   (rows: first die)</text>`;
  svg.innerHTML = s;
  const p = n => `${fr(n, 36)}${n && n !== 36 ? ' ≈ ' + r2(n / 36) : ''}`;
  kv('pKv', [['P(A)', p(nA)], ['P(B)', p(nB)], ['P(A and B)', p(nAB)], ['P(A or B)', p(nU)], ['P(not A)', p(36 - nA)], ['P(A) + P(B) − P(A and B)', p(nA + nB - nAB)]]);
  $('pNote').textContent = nAB === 0 ? 'A and B never happen together: they are mutually exclusive, so P(A or B) = P(A) + P(B).' : `A and B overlap in ${nAB} outcome${nAB > 1 ? 's' : ''} (purple), so the overlap is subtracted once in the addition rule.`;
  if (rolls.length) { const hA = rolls.filter(([a, b]) => A(a, b)).length; $('rInfo').textContent = `${rolls.length.toLocaleString()} rolls: A happened ${r2(hA / rolls.length)} of the time, against a theoretical ${r2(nA / 36)}.`; } else $('rInfo').textContent = 'Roll the dice to compare real frequencies with the theory.';
}
const L = {
  key: 'mtp-l14',
  langs: [['Python', 'py', 'python3 probability.py'], ['JavaScript', 'js', 'node probability.js'], ['Rust', 'rs', 'rustc -O probability.rs && ./probability']],
  ideas: [
    ['S', 'Sample space', 'The set of all possible outcomes of an experiment. Two dice: 36 outcomes.'],
    ['E ⊆ S', 'Event', 'Any subset of the sample space. It "occurs" if the outcome is in it.'],
    ['∅, S', 'Impossible and sure', 'The empty event never happens; S always does.'],
    ['A′', 'Complement', '"Not A": the outcomes in S but not in A.'],
    ['A ∩ B = ∅', 'Mutually exclusive', 'Events that can\'t happen together, like "sum 7" and "doubles".'],
    ['∪ = S', 'Exhaustive', 'Events that together cover the whole sample space.'],
    ['0 ≤ P ≤ 1', 'Axioms', 'P(E) ≥ 0, P(S) = 1, and P adds up over mutually exclusive events.'],
    ['n(E)/n(S)', 'Equally likely outcomes', 'When every outcome is equally likely, P(E) = favourable outcomes ÷ all outcomes.'],
    ['∪', 'Addition rule', 'P(A or B) = P(A) + P(B) − P(A and B).'],
    ['1 − P', 'Complement rule', 'P(not A) = 1 − P(A). Use it for "at least one" questions.']
  ],
  topics: {
    basic: ['Coins, dice, cards', () => pick([
      () => { const t = pick([['a number greater than 4', 2], ['an even number', 3], ['a prime number', 3], ['a multiple of 3', 2], ['a number less than 7', 6], ['a 7', 0]]); return {q: `A fair die is rolled. Find P(${t[0]}).`, kind: 'num', ans: t[1] / 6, show: fr(t[1], 6), why: `${t[1]} of the 6 outcomes are favourable.`}; },
      () => { const t = pick([['a king', 4], ['a heart', 13], ['a red card', 26], ['a face card (J, Q, K)', 12], ['the ace of spades', 1], ['a king or a heart', 16], ['a black ace', 2], ['not a diamond', 39]]); return {q: `One card is drawn from a well-shuffled deck of 52. Find P(${t[0]}).`, kind: 'num', ans: t[1] / 52, show: fr(t[1], 52), why: `${t[1]} favourable cards out of 52.${t[0].includes('or') ? ' The king of hearts is counted once: 4 + 13 − 1.' : ''}`}; },
      () => { const n = ri(2, 4), k = ri(0, n); return {q: `${n} fair coins are tossed. Find P(exactly ${k} head${k === 1 ? "" : "s"}).`, kind: 'num', ans: nCr(n, k) / 2 ** n, show: fr(nCr(n, k), 2 ** n), why: `${nCr(n, k)} of the ${2 ** n} equally likely outcomes have ${k} heads.`}; }
    ])()],
    two: ['Two dice', () => { const e = pick(EV); let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) n += e[1](a, b);
      return {q: `Two fair dice are rolled. Find P(${e[0].toLowerCase()}).`, kind: 'num', ans: n / 36, show: fr(n, 36), why: `${n} of the 36 outcomes are favourable.`}; }],
    comp: ['Complements', () => pick([
      () => { const n = ri(2, 4); return {q: `A fair coin is tossed ${n} times. Find P(at least one head).`, kind: 'num', ans: 1 - 1 / 2 ** n, show: fr(2 ** n - 1, 2 ** n), why: `1 − P(no heads) = 1 − 1/${2 ** n}.`}; },
      () => { const p = ri(1, 99) / 100; return {q: `The probability that it rains tomorrow is ${p}. What is the probability it doesn't?`, kind: 'num', ans: 1 - p, why: 'P(not A) = 1 − P(A).'}; },
      () => ({q: 'Two dice are rolled. Find P(no six appears).', kind: 'num', ans: 25 / 36, show: '25/36', why: 'Each die avoids 6 in 5 ways: 5 × 5 = 25 of 36. Or 1 − 11/36.'})
    ])()],
    add: ['Addition rule', () => { const pa = ri(2, 5) / 10, pb = ri(1, 4) / 10, pab = ri(0, Math.round(Math.min(pa, pb) * 10)) / 10, ask = pick(['A or B', 'A and B', 'neither A nor B']);
      if (ask === 'A and B') { const u = r2(pa + pb - pab); return {q: `P(A) = ${pa}, P(B) = ${pb} and P(A or B) = ${u}. Find P(A and B).`, kind: 'num', ans: pab, why: `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${pa} + ${pb} − ${u}.`}; }
      return {q: `P(A) = ${pa}, P(B) = ${pb} and P(A and B) = ${pab}. Find P(${ask}).`, kind: 'num', ans: ask === 'A or B' ? pa + pb - pab : 1 - (pa + pb - pab), why: ask === 'A or B' ? `${pa} + ${pb} − ${pab}.` : `P(A ∪ B) = ${r2(pa + pb - pab)}, so P(neither) = 1 − ${r2(pa + pb - pab)}.`}; }],
    excl: ['Types of events', () => { const t = pick([['"Sum is 7" and "doubles" when rolling two dice', 'Mutually exclusive', 'No double adds to 7.'], ['"Even number" and "prime number" on one die', 'Not mutually exclusive', '2 is both even and prime.'], ['"Head" and "tail" on one coin toss', 'Mutually exclusive', 'One toss can\'t be both.'], ['"Less than 4" and "more than 2" on one die', 'Not mutually exclusive', '3 is in both.'], ['"A king" and "a queen" for one card', 'Mutually exclusive', 'A single card can\'t be both.'], ['"A king" and "a heart" for one card', 'Not mutually exclusive', 'The king of hearts is both.']]);
      return mcq(`Are these mutually exclusive? ${t[0]}.`, t[1], ['Mutually exclusive', 'Not mutually exclusive'], t[2]); }],
    sel: ['Selections', () => pick([
      () => { const r = ri(3, 7), b = ri(2, 6), k = 2, c = pick(['red', 'blue']); const fav = c === 'red' ? nCr(r, k) : nCr(b, k); return {q: `A bag holds ${r} red and ${b} blue balls. Two are drawn at random. Find P(both ${c}).`, kind: 'num', ans: fav / nCr(r + b, k), show: fr(fav, nCr(r + b, k)), why: `${c === 'red' ? r : b}C2 / ${r + b}C2 = ${fav}/${nCr(r + b, k)}.`}; },
      () => { const n = ri(5, 9), k = ri(2, 3); return {q: `A committee of ${k} is chosen at random from ${n} people, including Asha. Find P(Asha is chosen).`, kind: 'num', ans: k / n, show: fr(k, n), why: `${n - 1}C${k - 1} / ${n}C${k} = ${k}/${n}.`}; },
      () => ({q: 'Two cards are drawn from a deck of 52 without replacement. Find P(both are aces).', kind: 'num', ans: 6 / 1326, show: '1/221', why: '4C2 / 52C2 = 6/1326 = 1/221.'})
    ])()]
  },
  world: [
    ['Medicine', 'A test that is 99% accurate can still give mostly false alarms for a rare disease. You\'ll see why with conditional probability in Class 12.'],
    ['Insurance', 'Premiums are set from the probabilities of accidents, illness and floods, calculated from millions of past records.'],
    ['Games and sport', 'Cricket win predictors, poker odds and game loot drops are all probability models updated as play goes on.'],
    ['Cryptography', 'Secure keys rely on probability: guessing a 128-bit key has a chance of 1 in 2¹²⁸, about 3 × 10³⁸.']
  ],
  init() {
    const opts = EV.map((e, i) => `<option value="${i}">${esc(e[0])}</option>`).join('');
    $('evA').innerHTML = opts; $('evB').innerHTML = opts; $('evA').value = 0; $('evB').value = 2;
    ['evA', 'evB'].forEach(id => $(id).addEventListener('change', drawDice));
    $('roll').addEventListener('click', () => { for (let i = 0; i < 1000; i++) rolls.push([ri(1, 6), ri(1, 6)]); drawDice(); });
    $('rclr').addEventListener('click', () => { rolls = []; drawDice(); });
    drawDice();
    const bd = () => { const n = +$('bdn').value, p = k => { let q = 1; for (let i = 0; i < k; i++) q *= (365 - i) / 365; return 1 - q; };
      const g = graph($('gbd'), [0, 80], [0, 1.05], 360); g.grid(10).axes(false).line(0, 0.5, 80, 0.5, 'var(--mute)', 1.5, '6 5').fn(x => p(Math.round(x)), 'var(--a)', 3.5, 1, 80).dot(n, p(n), 'var(--b)', 9);
      [0.25, 0.5, 0.75, 1].forEach(y => g.text(1, y + 0.02, y, 'var(--mute)', 'start', 13)); [20, 40, 60, 80].forEach(x => g.text(x, 0.02, x, 'var(--mute)', 'end', 13)); g.draw();
      $('bdOut').textContent = `P(two share a birthday) = ${(100 * p(n)).toFixed(1)}%`;
      $('bdHow').textContent = `1 − (365 × 364 × … × ${366 - n}) / 365^${n}. Ignores 29 February and assumes birthdays are spread evenly.`; };
    sliders(['bdn'], bd); bd();
  }
};
