const N6 = range(1, 6);
const RPRE = [['a − b divisible by 3', (a, b) => (a - b) % 3 === 0], ['a ≤ b', (a, b) => a <= b], ['a < b', (a, b) => a < b], ['a divides b', (a, b) => b % a === 0], ['Same parity', (a, b) => (a - b) % 2 === 0], ['a + b = 7', (a, b) => a + b === 7], ['|a − b| ≤ 1', (a, b) => Math.abs(a - b) <= 1], ['Equality', (a, b) => a === b], ['Empty', () => false]];
let REL = new Set(), rname = '';
const key = (a, b) => a + ',' + b;
function setPre(i) { REL = new Set(); for (const a of N6) for (const b of N6) if (RPRE[i][1](a, b)) REL.add(key(a, b)); rname = RPRE[i][0]; drawR(); }
function analyse(rel = REL) {
  const has = (a, b) => rel.has(key(a, b)); let refl = null, sym = null, tr = null;
  for (const a of N6) if (!has(a, a)) { refl = `(${a}, ${a}) is missing`; break; }
  outer: for (const a of N6) for (const b of N6) if (has(a, b) && !has(b, a)) { sym = `${a} R ${b} but not ${b} R ${a}`; break outer; }
  outer2: for (const a of N6) for (const b of N6) for (const c of N6) if (has(a, b) && has(b, c) && !has(a, c)) { tr = `${a} R ${b} and ${b} R ${c} but not ${a} R ${c}`; break outer2; }
  return [refl, sym, tr];
}
function drawR() {
  const svg = $('gr'), c = 74, o = 50; svg.setAttribute('viewBox', '0 0 510 510'); svg.classList.add('plot');
  let s = N6.map(i => `<text x="${o + (i - 0.5) * c}" y="34" text-anchor="middle" fill="var(--mute)" style="font-size:17px;font-weight:700">${i}</text><text x="26" y="${o + (i - 0.5) * c + 6}" text-anchor="middle" fill="var(--mute)" style="font-size:17px;font-weight:700">${i}</text>`).join('');
  for (const a of N6) for (const b of N6) { const on = REL.has(key(a, b)), x = o + (b - 1) * c, y = o + (a - 1) * c;
    s += `<rect data-a="${a}" data-b="${b}" x="${x + 3}" y="${y + 3}" width="${c - 6}" height="${c - 6}" rx="10" fill="${on ? 'var(--a)' : 'var(--card)'}" stroke="${a === b ? 'var(--hit)' : 'none'}" stroke-width="3" style="cursor:pointer"/>`; }
  svg.innerHTML = s;
  const [r, sy, t] = analyse(), eq = !r && !sy && !t;
  $('rName').textContent = rname || 'Your own relation';
  kv('rKv', [['Reflexive', r ? 'No' : 'Yes'], ['Symmetric', sy ? 'No' : 'Yes'], ['Transitive', t ? 'No' : 'Yes'], ['Equivalence', eq ? 'Yes' : 'No'], ['Pairs', REL.size]]);
  let why = [r && `Not reflexive: ${r}.`, sy && `Not symmetric: ${sy}.`, t && `Not transitive: ${t}.`].filter(Boolean).join(' ');
  if (eq) { const cl = []; for (const a of N6) { const k = N6.filter(b => REL.has(key(a, b))); if (!cl.some(x => x[0] === k[0])) cl.push(k); } why = `It's an equivalence relation, so it splits {1, …, 6} into classes: ${cl.map(k => '{' + k.join(', ') + '}').join(', ')}.`; }
  $('rWhy').textContent = why;
}
const FR = [['f(x) = 2x + 3', true, true], ['f(x) = x²', false, false], ['f(x) = x³', true, true], ['f(x) = |x|', false, false], ['f(x) = 5', false, false], ['f(x) = sin x', false, false], ['f(x) = x³ − x', false, true], ['f(x) = eˣ', true, false]];
const L = {
  key: 'mtp-s2-l1',
  langs: [['Python', 'py', 'python3 relations.py'], ['JavaScript', 'js', 'node relations.js'], ['C++', 'cpp', 'g++ -std=c++17 relations.cpp -o relations && ./relations']],
  ideas: [
    ['∅, A×A', 'Empty and universal', 'The empty relation relates nothing; the universal relation A × A relates everything.'],
    ['a R a', 'Reflexive', 'Every element is related to itself.'],
    ['a R b ⇒ b R a', 'Symmetric', 'Whenever a is related to b, b is related to a.'],
    ['a R b, b R c ⇒ a R c', 'Transitive', 'Relations chain together.'],
    ['≡', 'Equivalence relation', 'Reflexive, symmetric and transitive at once, like "same remainder mod 3".'],
    ['[a]', 'Equivalence classes', 'An equivalence relation splits the set into disjoint classes of related elements.'],
    ['1–1', 'One-one (injective)', 'Different inputs give different outputs: f(x₁) = f(x₂) ⇒ x₁ = x₂.'],
    ['onto', 'Onto (surjective)', 'Every element of the codomain is hit by some input.'],
    ['g∘f', 'Composition', '(g∘f)(x) = g(f(x)): do f first, then g.'],
    ['f⁻¹', 'Invertible', 'f has an inverse exactly when it is one-one and onto, a bijection.']
  ],
  topics: {
    props: ['Properties of relations', () => { const i = ri(0, RPRE.length - 2), f = RPRE[i][1], has = (a, b) => f(a, b), p = pick(['reflexive', 'symmetric', 'transitive']);
      const v = p === 'reflexive' ? N6.every(a => has(a, a)) : p === 'symmetric' ? N6.every(a => N6.every(b => !has(a, b) || has(b, a))) : N6.every(a => N6.every(b => N6.every(c => !(has(a, b) && has(b, c)) || has(a, c))));
      return {q: `On A = {1, 2, 3, 4, 5, 6}, R is defined by a R b if ${RPRE[i][0]}. Is R ${p}?`, kind: 'tf', ans: v, why: v ? `It holds for every pair you can check.` : `Counterexample: ${analyse(new Set(N6.flatMap(a => N6.filter(b => f(a, b)).map(b => key(a, b)))))[['reflexive', 'symmetric', 'transitive'].indexOf(p)]}.`}; }],
    count: ['Counting relations', () => { const n = ri(2, 4), t = pick([['relations on A', 2 ** (n * n), `A × A has ${n * n} pairs; any subset is a relation: 2^${n * n}.`], ['reflexive relations on A', 2 ** (n * n - n), `The ${n} diagonal pairs must be in; the other ${n * n - n} are free: 2^${n * n - n}.`], ['symmetric relations on A', 2 ** (n * (n + 1) / 2), `Choose the diagonal and each unordered pair {a, b} freely: 2^${n * (n + 1) / 2}.`]]);
      return {q: `A set A has ${n} elements. How many ${t[0]} are there?`, kind: 'num', ans: t[1], why: t[2]}; }],
    cls: ['Equivalence classes', () => { const k = ri(2, 5), n = ri(8, 15), a = ri(0, n);
      return pick([{q: `R on {0, 1, …, ${n}} is a R b if a − b is divisible by ${k}. How many equivalence classes are there?`, kind: 'num', ans: k, why: `One class for each remainder 0 to ${k - 1}.`},
        {q: `R on {0, 1, …, ${n}} is a R b if a − b is divisible by ${k}. List the class of ${a}.`, kind: 'set', ans: range(0, n).filter(x => (x - a) % k === 0).map(String), why: `Everything with the same remainder as ${a} when divided by ${k}.`}]); }],
    fn: ['One-one and onto', () => { const f = pick(FR), w = pick(['one-one', 'onto']);
      return {q: `Is ${f[0]}, from R to R, ${w}?`, kind: 'tf', ans: w === 'one-one' ? f[1] : f[2], why: w === 'one-one' ? (f[1] ? 'Different inputs always give different outputs.' : 'Two different inputs share an output.') : (f[2] ? 'Every real number is an output.' : 'Some real numbers are never outputs.')}; }],
    countf: ['Counting functions', () => { const m = ri(2, 4), n = ri(2, 5), t = pick([['functions', n ** m, `Each of ${m} elements has ${n} choices: ${n}^${m}.`], ['one-one functions', nPr(n, m), m > n ? `There are more inputs than outputs, so none.` : `${n} × ${n - 1} × … (${m} factors) = ${n}P${m}.`]]);
      if (Math.random() < 0.25) { const k = ri(2, 5); return {q: `How many bijections are there from a set of ${k} elements to itself?`, kind: 'num', ans: fact(k), why: `${k}! orderings.`}; }
      return {q: `How many ${t[0]} are there from a set with ${m} elements to a set with ${n} elements?`, kind: 'num', ans: t[1], why: t[2]}; }],
    comp: ['Composition and inverse', () => pick([
      () => { const a = riNZ(-3, 3), b = ri(-5, 5), c = ri(1, 3), x = ri(-3, 3), f = t => a * t + b, g = t => c * t * t; return {q: `f(x) = ${poly([[a, 'x'], [b, '']])} and g(x) = ${c === 1 ? '' : c}x². Find (g∘f)(${x}).`, kind: 'num', ans: g(f(x)), why: `f(${x}) = ${f(x)}, then g(${f(x)}) = ${g(f(x))}.`}; },
      () => { const a = riNZ(-3, 3), b = ri(-5, 5), c = ri(1, 3), x = ri(-3, 3), f = t => a * t + b, g = t => c * t * t; return {q: `f(x) = ${poly([[a, 'x'], [b, '']])} and g(x) = ${c === 1 ? '' : c}x². Find (f∘g)(${x}).`, kind: 'num', ans: f(g(x)), why: `g(${x}) = ${g(x)}, then f(${g(x)}) = ${f(g(x))}. Usually f∘g ≠ g∘f.`}; },
      () => { const a = riNZ(-4, 4), b = ri(-6, 6), y = ri(-8, 8); return {q: `f(x) = ${poly([[a, 'x'], [b, '']])}. Find f⁻¹(${y}).`, kind: 'num', ans: (y - b) / a, why: `Solve ${a}x + ${b} = ${y}: x = (${y} − ${b})/${a}.`}; }
    ])()]
  },
  world: [
    ['Encryption', 'A cipher must be a bijection, or two messages would encrypt to the same text and decryption would be impossible.'],
    ['Passwords', 'Websites store a hash of your password, a function chosen so that it is easy to compute and practically impossible to invert.'],
    ['Databases', 'A primary key is a one-one function from rows to IDs. Grouping rows by a column is an equivalence relation.'],
    ['Clocks', 'Hours on a clock are classes mod 12: 15:00 and 3 o\'clock are equivalent. Days of the week work mod 7.']
  ],
  init() {
    buttons('rPre', RPRE.map(r => r[0]), setPre, 0); setPre(0);
    $('gr').addEventListener('click', e => { const r = e.target.closest('rect[data-a]'); if (!r) return; const k = key(r.dataset.a, r.dataset.b); REL.has(k) ? REL.delete(k) : REL.add(k); rname = ''; [...$('rPre').children].forEach(c => c.classList.remove('on')); drawR(); });
    const hs = () => { const m = +$('hm').value, ws = $('hw').value.split(',').map(w => w.trim()).filter(Boolean), B = Array.from({length: m}, () => []);
      ws.forEach(w => { let h = 0; for (const ch of w) h = (h * 31 + ch.codePointAt(0)) % m; B[h].push(w); });
      $('hBuckets').innerHTML = B.map((b, i) => `<div class="card" style="padding:10px;${b.length > 1 ? 'background:var(--bS)' : ''}"><b>Bucket ${i}</b><br><span style="font-size:15px">${b.map(esc).join(', ') || '—'}</span></div>`).join('');
      const col = B.filter(b => b.length > 1).length; $('hOut').textContent = `${ws.length} words, ${m} buckets: ${col} bucket${col === 1 ? '' : 's'} with a collision${ws.length > m ? ' (guaranteed, since words outnumber buckets)' : ''}.`; };
    $('hw').addEventListener('input', hs); sliders(['hm'], hs); hs();
  }
};
