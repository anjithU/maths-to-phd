let pMode = 0;
const LET = 'ABCDEFGH'.split('');
function perms(items, r) { const out = [], used = [], cur = []; (function go() { if (out.length > 400) return; if (cur.length === r) { out.push(cur.join('')); return; } for (let i = 0; i < items.length; i++) { if (used[i]) continue; used[i] = 1; cur.push(items[i]); go(); cur.pop(); used[i] = 0; } })(); return out; }
function combs(items, r, s = 0, cur = [], out = []) { if (out.length > 400) return out; if (cur.length === r) { out.push(cur.join('')); return out; } for (let i = s; i < items.length; i++) combs(items, r, i + 1, [...cur, items[i]], out); return out; }
function reps(items, r) { let out = ['']; for (let k = 0; k < r; k++) { out = out.flatMap(p => items.map(x => p + x)); if (out.length > 400) break; } return out.slice(0, 401); }
function drawP(v) {
  let {pn: n, pr: r} = v; if (pMode !== 2 && r > n) { r = n; $('pr').value = r; $('prO').textContent = r; }
  const items = LET.slice(0, n);
  const [cnt, form, list] = pMode === 0 ? [nPr(n, r), `${n}P${r} = ${n}! / ${n - r}! = ${nPr(n, r)}`, perms(items, r)]
    : pMode === 1 ? [nCr(n, r), `${n}C${r} = ${n}! / (${r}! × ${n - r}!) = ${nCr(n, r)}`, combs(items, r)]
    : [n ** r, `${n}^${r} = ${n ** r}`.replace('^', '<sup>').replace(' =', '</sup> ='), reps(items, r)];
  $('pCount').textContent = `${cnt.toLocaleString()} ${pMode === 1 ? 'combination' : 'arrangement'}${cnt === 1 ? '' : 's'}`;
  $('pForm').innerHTML = (pMode === 2 ? form : esc(form)) + (pMode === 1 && r > 1 ? `<br><span class="mute" style="font-size:16px">That's ${n}P${r} = ${nPr(n, r)} divided by ${r}! = ${fact(r)}, because each team of ${r} can be ordered in ${r}! ways.</span>` : '');
  const shown = list.slice(0, 360);
  $('pList').innerHTML = (r === 0 ? '<span class="mute">Choosing nothing: exactly one way, the empty choice.</span>' : shown.map(s => `<code style="background:var(--card);border-radius:8px;padding:6px 9px;font-size:15px">${s}</code>`).join('')) + (cnt > shown.length ? `<span class="mute" style="align-self:center">… and ${(cnt - shown.length).toLocaleString()} more</span>` : '');
}
const WORDS = ['APPLE', 'BANANA', 'LETTER', 'ALGEBRA', 'MISSISSIPPI', 'ASSASSINATION', 'COMMITTEE', 'INDIA', 'ORANGE', 'MATHS', 'EQUATION', 'ARRANGE'];
const wordCount = w => { const c = {}; for (const ch of w) c[ch] = (c[ch] || 0) + 1; return [fact(w.length) / Object.values(c).reduce((p, k) => p * fact(k), 1), c]; };
const L = {
  key: 'mtp-l6',
  langs: [['Python', 'py', 'python3 counting.py'], ['JavaScript', 'js', 'node counting.js'], ['C++', 'cpp', 'g++ -std=c++17 counting.cpp -o counting && ./counting']],
  ideas: [
    ['m × n', 'Fundamental principle', 'If one thing can happen in m ways and then another in n ways, both happen in m × n ways.'],
    ['n!', 'Factorial', 'n! = n × (n − 1) × … × 1. And 0! = 1, so the formulas work at the edges.'],
    ['nPr', 'Permutations', 'Ordered arrangements of r out of n: n! / (n − r)!.'],
    ['nʳ', 'With repetition', 'If items can repeat, each of the r places has n choices: nʳ.'],
    ['n!/p!q!', 'Repeated objects', 'Arrangements of n things where p are alike and q are alike: n! / (p! q!).'],
    ['nCr', 'Combinations', 'Selections where order doesn\'t matter: n! / (r! (n − r)!) = nPr / r!.'],
    ['C(n,r) = C(n,n−r)', 'Symmetry', 'Choosing r to take is the same as choosing n − r to leave behind.'],
    ['+', "Pascal's rule", 'nCr = (n−1)C(r−1) + (n−1)Cr: either a given item is chosen or it isn\'t.'],
    ['AND ×, OR +', 'Combining cases', 'Multiply for "and then", add for separate "or" cases that don\'t overlap.'],
    ['1 − not', 'Count the complement', 'For "at least one", count everything and subtract the cases with none.']
  ],
  topics: {
    fpc: ['Counting principle', () => pick([
      () => { const a = ri(2, 8), b = ri(2, 8), c = ri(2, 6); return {q: `You have ${a} shirts, ${b} trousers and ${c} pairs of shoes. How many different outfits can you make?`, kind: 'num', ans: a * b * c, why: `${a} × ${b} × ${c}: each choice multiplies the options.`}; },
      () => { const d = sample(range(1, 9), ri(4, 6)), k = 3, rep = Math.random() < 0.5; return {q: `How many 3-digit numbers can be made from the digits ${d.join(', ')} if digits ${rep ? 'may' : 'may not'} repeat?`, kind: 'num', ans: rep ? d.length ** k : nPr(d.length, k), why: rep ? `Each of the 3 places has ${d.length} choices: ${d.length}³.` : `${d.length} × ${d.length - 1} × ${d.length - 2}, one fewer choice each time.`}; },
      () => { const n = ri(2, 5); return {q: `How many ${n}-letter codes can be made using the 26 letters if letters may repeat?`, kind: 'num', ans: 26 ** n, why: `26 choices for each of ${n} places: 26^${n}.`}; },
      () => { const f = ri(3, 6); return {q: `${f} flags of different colours are available. How many different signals can be made by hoisting 2 flags, one above the other?`, kind: 'num', ans: f * (f - 1), why: `${f} choices for the top flag, then ${f - 1} for the bottom.`}; }
    ])()],
    fact: ['Factorials', () => pick([
      () => { const n = ri(5, 12), r = ri(1, 3); return {q: `Evaluate ${n}! / ${n - r}!.`, kind: 'num', ans: fact(n) / fact(n - r), why: `Most of it cancels: ${range(n - r + 1, n).reverse().join(' × ')}.`}; },
      () => { const n = ri(4, 9), r = ri(1, n - 1); return {q: `Evaluate ${n}! / (${r}! × ${n - r}!).`, kind: 'num', ans: nCr(n, r), why: `That's ${n}C${r} = ${nCr(n, r)}.`}; },
      () => { const n = ri(3, 7); return {q: `Evaluate ${n}! − ${n - 1}!.`, kind: 'num', ans: fact(n) - fact(n - 1), why: `${fact(n)} − ${fact(n - 1)}. Or factor: ${n - 1}! × (${n} − 1).`}; }
    ])()],
    perm: ['Permutations', () => pick([
      () => { const n = ri(4, 10), r = ri(2, Math.min(5, n)); return {q: `How many ways can ${r} prizes (1st, 2nd, …) go to ${n} contestants, one prize each?`, kind: 'num', ans: nPr(n, r), why: `Order matters: ${n}P${r} = ${nPr(n, r)}.`}; },
      () => { const w = pick(WORDS), [c, m] = wordCount(w), rep = Object.entries(m).filter(e => e[1] > 1); return {q: `How many distinct arrangements are there of the letters of ${w}?`, kind: 'num', ans: c, why: `${w.length}!${rep.length ? ' / (' + rep.map(e => `${e[1]}!`).join(' × ') + ')' : ''}, dividing out ${rep.length ? 'repeats of ' + rep.map(e => e[0]).join(', ') : 'nothing since all letters differ'}.`}; },
      () => { const n = ri(4, 8); return {q: `In how many ways can ${n} people sit in a row if two particular people must sit together?`, kind: 'num', ans: 2 * fact(n - 1), why: `Glue the pair into one block: ${n - 1}! arrangements, times 2 for the order inside the block.`}; },
      () => { const n = ri(3, 8); return {q: `nP2 = ${nPr(n + 3, 2)}. Find n.`, kind: 'num', ans: n + 3, why: `n(n − 1) = ${nPr(n + 3, 2)}, so n = ${n + 3}.`}; }
    ])()],
    comb: ['Combinations', () => pick([
      () => { const n = ri(5, 15), r = ri(2, 5); return {q: `How many ways can a committee of ${r} be chosen from ${n} people?`, kind: 'num', ans: nCr(n, r), why: `Order doesn't matter: ${n}C${r} = ${nCr(n, r)}.`}; },
      () => { const b = ri(4, 8), g = ri(3, 7), k = ri(1, 3), m = ri(1, 3); return {q: `From ${b} boys and ${g} girls, how many teams have exactly ${k} boy${k > 1 ? 's' : ''} and ${m} girl${m > 1 ? 's' : ''}?`, kind: 'num', ans: nCr(b, k) * nCr(g, m), why: `${b}C${k} × ${g}C${m} = ${nCr(b, k)} × ${nCr(g, m)}.`}; },
      () => { const n = ri(4, 12); return {q: `How many straight lines can be drawn through ${n} points, no three of which are on a line?`, kind: 'num', ans: nCr(n, 2), why: `Each line is a choice of 2 points: ${n}C2.`}; },
      () => { const n = ri(5, 10); return {q: `How many diagonals does a polygon with ${n} sides have?`, kind: 'num', ans: nCr(n, 2) - n, why: `${n}C2 lines join pairs of vertices, minus the ${n} sides.`}; },
      () => { return {q: `How many 5-card hands can be dealt from a 52-card deck?`, kind: 'num', ans: nCr(52, 5), why: '52C5 = 2,598,960.'}; }
    ])()],
    ident: ['Using the formulas', () => pick([
      () => { const a = ri(2, 8), b = ri(2, 8); return {q: `If nC${a} = nC${b + (a === b ? 1 : 0)}, find n.`, kind: 'num', ans: a + b + (a === b ? 1 : 0), why: 'nCr = nCs with r ≠ s means r + s = n.'}; },
      () => { const n = ri(5, 20); return {q: `nC2 = ${nCr(n, 2)}. Find n.`, kind: 'num', ans: n, why: `n(n − 1)/2 = ${nCr(n, 2)}, so n(n − 1) = ${2 * nCr(n, 2)} = ${n} × ${n - 1}.`}; },
      () => { const n = ri(5, 12), r = ri(1, n - 1); return {q: `Using Pascal's rule, ${n - 1}C${r - 1} + ${n - 1}C${r} = ?`, kind: 'num', ans: nCr(n, r), why: `It equals ${n}C${r} = ${nCr(n, r)}.`}; }
    ])()],
    which: ['Order or not?', () => { const t = pick([['Choosing 3 toppings for a pizza', 'Combination'], ['Awarding gold, silver and bronze', 'Permutation'], ['Setting a 4-digit PIN', 'Permutation'], ['Picking 11 players for a squad', 'Combination'], ['Seating guests in a row', 'Permutation'], ['Choosing 2 books to borrow', 'Combination'], ['Electing a president and a secretary', 'Permutation'], ['Drawing 5 cards from a deck', 'Combination']]);
      return mcq(`${t[0]}: permutation or combination?`, t[1], ['Permutation', 'Combination'], t[1] === 'Permutation' ? 'Swapping two choices gives a different outcome, so order matters.' : 'Swapping two choices gives the same outcome, so order doesn\'t matter.'); }]
  },
  world: [
    ['Lotteries', 'Choosing 6 numbers out of 49 has 49C6 = 13,983,816 outcomes. You are far more likely to be struck by lightning than to win.'],
    ['DNA', 'Each codon is 3 letters from {A, C, G, T}: 4³ = 64 codons code for 20 amino acids, so the code has built-in redundancy.'],
    ['Network design', 'Connecting every pair of n computers needs nC2 cables. That\'s 4,950 for 100 machines, which is why networks use hubs.'],
    ['Drug trials', 'Testing every combination of 10 candidate drugs in pairs means 45 trials; in threes, 120. Counting decides what is affordable.']
  ],
  init() {
    const get = sliders(['pn', 'pr'], drawP);
    buttons('pMode', ['Order matters: permutations', "Order doesn't matter: combinations", 'With repeats: nʳ'], i => { pMode = i; drawP(get()); }, 0);
    drawP(get());
    const SETS = [['Digits', 10], ['Lowercase', 26], ['Uppercase', 26], ['Symbols', 32]], on = [true, true, false, false];
    const pw = () => { const N = SETS.reduce((s, x, i) => s + (on[i] ? x[1] : 0), 0), Lg = +$('pwL').value, n = N ** Lg, secs = n / 1e10;
      const t = secs < 1 ? 'instantly' : secs < 3600 ? `${r2(secs / 60)} minutes` : secs < 86400 * 365 ? `${r2(secs / 86400)} days` : secs < 86400 * 365 * 1e9 ? `${Math.round(secs / 86400 / 365).toLocaleString()} years` : 'longer than the age of the universe';
      kv('pwKv', [['Symbols N', N], ['Possibilities', N ? n.toExponential(2).replace('e+', ' × 10^') : '0'], ['Worst-case time to crack', N ? t : '—']]); };
    $('pwSets').innerHTML = SETS.map((s, i) => `<button type="button" data-i="${i}" class="${on[i] ? 'on' : ''}">${s[0]} (${s[1]})</button>`).join('');
    $('pwSets').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; on[i] = !on[i]; b.classList.toggle('on', on[i]); pw(); });
    sliders(['pwL'], pw); pw();
    $('taste').innerHTML = range(1, 6).map(r => `<div><span>${r} at a time</span><i style="background:var(--line)"><span style="width:${100 * nCr(6, r) / 20}%;background:var(--a)"></span></i><span>${nCr(6, r)}</span></div>`).join('') + `<div><span><b>Total</b></span><i style="background:transparent"></i><span><b>63</b></span></div>`;
  }
};
