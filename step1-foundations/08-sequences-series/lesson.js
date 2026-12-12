let sT = 1;
const TYPES = ['Arithmetic (AP)', 'Geometric (GP)', 'Fibonacci', 'Squares'];
const ord = n => n + (['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');
function terms(t, a, d, n) {
  if (t === 0) return range(0, n - 1).map(k => a + k * d);
  if (t === 1) return range(0, n - 1).map(k => a * d ** k);
  if (t === 2) { const f = [1, 1]; while (f.length < n) f.push(f.at(-1) + f.at(-2)); return f.slice(0, n); }
  return range(1, n).map(k => k * k);
}
function drawS(v) {
  const {sa: a, sd: d, sn: n} = v, T = terms(sT, a, d, n), S = []; T.reduce((s, x, i) => (S[i] = s + x), 0);
  $('sdL').firstChild.textContent = sT === 0 ? 'Common difference d ' : sT === 1 ? 'Common ratio r ' : 'Not used for this sequence ';
  $('sa').disabled = $('sd').disabled = sT > 1;
  const all = [...T, ...S, 0], lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * 0.1 || 1;
  const g = graph($('gs'), [0.3, n + 0.7], [lo - pad, hi + pad], 420); g.axes(false);
  T.forEach((x, i) => g.poly([[i + 0.7, 0], [i + 1.3, 0], [i + 1.3, x], [i + 0.7, x]], 'var(--a)'));
  S.forEach((x, i) => { if (i) g.line(i, S[i - 1], i + 1, x, 'var(--b)', 2); });
  S.forEach((x, i) => g.dot(i + 1, x, 'var(--b)', 5));
  if (sT === 1 && Math.abs(d) < 1) { const inf = a / (1 - d); g.line(0.3, inf, n + 0.7, inf, 'var(--b)', 1.5, '6 5'); }
  g.text(0.4, hi + pad * 0.5, mm(String(r2(hi))), 'var(--mute)', 'start', 13).text(0.4, lo - pad * 0.3, mm(String(r2(lo))), 'var(--mute)', 'start', 13).draw();
  $('sSeq').textContent = mm(T.slice(0, 8).map(r2).join(', ') + (n > 8 ? ', …' : ''));
  const items = [[`${ord(n)} term`, mm(String(r2(T[n - 1])))], [`Sum of ${n} terms`, mm(String(r2(S[n - 1])))]];
  if (sT === 0) items.unshift(['Rule', mm(`aₙ = ${a} + (n − 1)·${d}`)]);
  if (sT === 1) { items.unshift(['Rule', mm(`aₙ = ${a}·(${d})ⁿ⁻¹`)]); items.push(['Sum to infinity', Math.abs(d) < 1 ? mm(String(r2(a / (1 - d)))) : 'none, since |r| ≥ 1']); }
  if (sT === 2) items.unshift(['Rule', 'aₙ = aₙ₋₁ + aₙ₋₂'], ['Ratio of last two', n > 1 ? r2(T[n - 1] / T[n - 2]) : '—']);
  if (sT === 3) items.unshift(['Rule', 'aₙ = n²'], ['Formula for the sum', `n(n+1)(2n+1)/6 = ${n * (n + 1) * (2 * n + 1) / 6}`]);
  kv('sKv', items);
}
const L = {
  key: 'mtp-l8',
  langs: [['Python', 'py', 'python3 sequences.py'], ['JavaScript', 'js', 'node sequences.js'], ['C++', 'cpp', 'g++ -std=c++17 sequences.cpp -o seq && ./seq']],
  ideas: [
    ['aₙ', 'Sequence', 'A function from the natural numbers: a₁, a₂, a₃, … Each term follows a rule.'],
    ['Σ', 'Series', 'The sum of the terms: a₁ + a₂ + … + aₙ, written Sₙ.'],
    ['+d', 'Arithmetic progression', 'Add d each time: aₙ = a + (n − 1)d and Sₙ = n/2 (2a + (n − 1)d).'],
    ['×r', 'Geometric progression', 'Multiply by r each time: aₙ = arⁿ⁻¹.'],
    ['Sₙ', 'Sum of a GP', 'Sₙ = a(rⁿ − 1)/(r − 1) when r ≠ 1. If r = 1, Sₙ = na.'],
    ['S∞', 'Infinite GP', 'If |r| < 1, the sum approaches a/(1 − r). Otherwise it has no finite sum.'],
    ['(a+b)/2', 'Arithmetic mean', 'The middle of an AP: A = (a + b)/2.'],
    ['√ab', 'Geometric mean', 'The middle of a GP: G = √(ab) for positive a, b.'],
    ['A ≥ G', 'AM–GM inequality', 'For positive numbers, AM ≥ GM, with equality only when a = b.'],
    ['Σk²', 'Special sums', 'Σk = n(n+1)/2, Σk² = n(n+1)(2n+1)/6, Σk³ = (n(n+1)/2)².']
  ],
  topics: {
    ap: ['Arithmetic progressions', () => pick([
      () => { const a = ri(-10, 20), d = riNZ(-5, 8), n = ri(8, 40); return {q: `Find the ${ord(n)} term of the AP ${a}, ${a + d}, ${a + 2 * d}, …`, kind: 'num', ans: a + (n - 1) * d, why: `a + (n − 1)d = ${a} + ${n - 1} × ${d}.`}; },
      () => { const a = ri(-10, 20), d = riNZ(-4, 6), n = ri(6, 30); return {q: `Find the sum of the first ${n} terms of the AP ${a}, ${a + d}, ${a + 2 * d}, …`, kind: 'num', ans: n * (2 * a + (n - 1) * d) / 2, why: `n/2 (2a + (n − 1)d) = ${n}/2 × (${2 * a} + ${(n - 1) * d}).`}; }
    ])()],
    gp: ['Geometric progressions', () => pick([
      () => { const a = riNZ(-5, 6), r = pick([2, 3, -2, 1 / 2, -3]), n = ri(4, 9); return {q: `Find the ${ord(n)} term of the GP ${[0, 1, 2].map(k => fr(a * r ** k * 8, 8)).join(', ')}, …`, kind: 'num', ans: a * r ** (n - 1), why: `arⁿ⁻¹ = ${a} × (${fr(r * 2, 2)})^${n - 1}.`}; },
      () => { const a = ri(1, 6), r = pick([2, 3, 4, -2]), n = ri(4, 9); return {q: `Find the sum of the first ${n} terms of the GP ${a}, ${a * r}, ${a * r * r}, …`, kind: 'num', ans: a * (r ** n - 1) / (r - 1), why: `a(rⁿ − 1)/(r − 1) = ${a}((${r})^${n} − 1)/(${r} − 1).`}; },
      () => { const a = ri(1, 5), r = pick([2, 3, -2]), p = ri(2, 3), q = p + ri(2, 3); return {q: `The ${ord(p)} term of a GP is ${a * r ** (p - 1)} and the ${ord(q)} term is ${a * r ** (q - 1)}. Find the common ratio r.`, kind: 'num', ans: r, why: `Divide: r^${q - p} = ${a * r ** (q - 1)}/${a * r ** (p - 1)} = ${r ** (q - p)}, so r = ${r}.`}; },
      () => { const a = ri(1, 4), r = pick([2, 3]), t = a * r ** ri(4, 8); let n = 1; while (a * r ** (n - 1) !== t) n++; return {q: `Which term of the GP ${a}, ${a * r}, ${a * r * r}, … is ${t}?`, kind: 'num', ans: n, why: `${a} × ${r}ⁿ⁻¹ = ${t} gives ${r}ⁿ⁻¹ = ${t / a}, so n − 1 = ${n - 1}.`}; }
    ])()],
    inf: ['Infinite series', () => pick([
      () => { const a = ri(1, 12), [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3]]); return {q: `Find the sum to infinity of the GP with first term ${a} and common ratio ${fr(p, q)}.`, kind: 'num', ans: a / (1 - p / q), why: `a/(1 − r) = ${a}/(1 − ${fr(p, q)}) = ${fr(a * q, q - p)}.`}; },
      () => { const h = ri(5, 20), [p, q] = pick([[1, 2], [3, 5], [2, 3], [3, 4]]); return {q: `A ball dropped from ${h} m bounces back to ${fr(p, q)} of its height each time. What total distance does it travel before stopping?`, kind: 'num', ans: h + 2 * (h * p / q) / (1 - p / q), why: `${h} down, then each bounce goes up and down: ${h} + 2 × (${fr(h * p, q)})/(1 − ${fr(p, q)}).`}; },
      () => { const d = ri(1, 9); return {q: `Write 0.${d}${d}${d}… (recurring) as a fraction.`, kind: 'num', ans: d / 9, why: `${d}/10 + ${d}/100 + … = (${d}/10)/(1 − 1/10) = ${fr(d, 9)}.`}; }
    ])()],
    means: ['AM and GM', () => pick([
      () => { const x = ri(1, 9) ** 2, y = ri(1, 9) ** 2, w = pick(['AM', 'GM']); return {q: `Find the ${w} of ${x} and ${y}.`, kind: 'num', ans: w === 'AM' ? (x + y) / 2 : Math.sqrt(x * y), why: w === 'AM' ? `(${x} + ${y})/2.` : `√(${x} × ${y}) = √${x * y}.`}; },
      () => { const a = ri(1, 4), r = pick([2, 3]), k = ri(1, 3); const b = a * r ** (k + 1); return {q: `Insert ${k} geometric mean${k > 1 ? 's' : ''} between ${a} and ${b}. What is the ${k > 1 ? 'first' : ''} mean?`.replace('  ', ' ').replace('the  mean', 'the mean'), kind: 'num', ans: a * r, why: `There are ${k + 2} terms, so r^${k + 1} = ${b}/${a} = ${r ** (k + 1)} and r = ${r}.`}; },
      () => { const s = 2 * ri(2, 12); return {q: `Two positive numbers add up to ${s}. What is the largest their product can be?`, kind: 'num', ans: (s / 2) ** 2, why: `AM ≥ GM: √(xy) ≤ ${s}/2, so xy ≤ ${(s / 2) ** 2}, reached when both are ${s / 2}.`}; }
    ])()],
    sums: ['Special sums', () => { const n = ri(5, 30), t = pick([['1 + 2 + 3 + … + ' + n, n * (n + 1) / 2, 'n(n + 1)/2'], [`1² + 2² + … + ${n}²`, n * (n + 1) * (2 * n + 1) / 6, 'n(n + 1)(2n + 1)/6'], [`1³ + 2³ + … + ${n}³`, (n * (n + 1) / 2) ** 2, '(n(n + 1)/2)²'], [`1 + 3 + 5 + … (the first ${n} odd numbers)`, n * n, 'n²']]);
      return {q: `Find ${t[0]}.`, kind: 'num', ans: t[1], why: `Use ${t[2]} with n = ${n}.`}; }]
  },
  world: [
    ['Loans', 'Every EMI is a geometric series in disguise. Banks set the payment so the present values of all instalments add up to the loan.'],
    ['Epidemics', 'If each infected person infects R others, cases grow like a GP with ratio R. Getting R below 1 makes the total finite.'],
    ['Depreciation', 'A car losing 15% of its value a year is worth P(0.85)ⁿ after n years, a GP heading towards zero.'],
    ['Computer science', 'Doubling an array when it fills up costs 1 + 2 + 4 + … + n < 2n copies in total, so adding items stays fast on average.']
  ],
  init() {
    const get = sliders(['sa', 'sd', 'sn'], drawS);
    buttons('sType', TYPES, i => { sT = i; if (i === 0) { $('sd').min = -5; $('sd').max = 5; $('sd').step = 1; $('sd').value = 3; } if (i === 1) { $('sd').min = -3; $('sd').max = 3; $('sd').step = 0.25; $('sd').value = 0.5; } $('sdO').textContent = mm($('sd').value); drawS(get()); }, sT);
    drawS(get());
    const sav = v => { const {mP: P, mR: R, mY: Y} = v, i = R / 1200, n = Y * 12, fv = k => i ? P * ((1 + i) ** k - 1) / i : P * k, F = fv(n);
      const g = graph($('gm'), [0, Y], [0, F * 1.1], 380); g.axes(false);
      g.poly([[0, 0], ...range(0, n).map(k => [k / 12, fv(k)]), [Y, 0]], 'var(--hit)').poly([[0, 0], [Y, P * n], [Y, 0]], 'var(--a)');
      g.text(Y * 0.04, F * 1.03, `₹${Math.round(F).toLocaleString('en-IN')}`, 'var(--ink)', 'start', 15).text(Y * 0.98, P * n * 0.45, 'what you paid in', '#fff', 'end', 14).draw();
      kv('mKv', [['You pay in', '₹' + (P * n).toLocaleString('en-IN')], ['Interest earned', '₹' + Math.round(F - P * n).toLocaleString('en-IN')], ['Final amount', '₹' + Math.round(F).toLocaleString('en-IN')]]); };
    const gm = sliders(['mP', 'mR', 'mY'], sav); sav(gm());
    let s = 0; $('arch').innerHTML = range(0, 5).map(k => { s += 0.25 ** k; return `<div><span>${k + 1} term${k ? 's' : ''}</span><i style="background:var(--line)"><span style="width:${100 * s / (4 / 3)}%;background:var(--a)"></span></i><span>${s.toFixed(4)}</span></div>`; }).join('') + `<div><span><b>Limit</b></span><i style="background:var(--line)"><span style="width:100%;background:var(--hit)"></span></i><span><b>4/3</b></span></div>`;
  }
};
