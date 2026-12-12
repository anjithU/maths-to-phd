let odd = false, BN = 5, BR = 2, counts = [];
const SUP = s => String(s).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const pw = (v, k) => k === 0 ? '' : k === 1 ? v : v + SUP(k);
function drawPT() {
  const rows = odd ? 32 : 13, W = 600, H = odd ? 520 : 470, cw = W / (rows + 1), ch = (H - 20) / rows;
  let s = '';
  for (let n = 0; n < rows; n++) for (let r = 0; r <= n; r++) {
    const x = W / 2 + (r - n / 2) * cw, y = 14 + n * ch, v = nCr(n, r);
    if (odd) { if ((r & ~n) === 0) s += `<polygon points="${x},${y} ${x - cw / 2},${y + ch} ${x + cw / 2},${y + ch}" fill="var(--a)"/>`; continue; }
    const sel = n === BN, cell = sel && r === BR, par = n === BN - 1 && (r === BR || r === BR - 1);
    s += `<g data-n="${n}" style="cursor:pointer"><rect x="${x - cw / 2 + 1}" y="${y}" width="${cw - 2}" height="${ch - 3}" rx="6" fill="${cell ? 'var(--b)' : par ? 'var(--hit)' : sel ? 'var(--a)' : 'var(--card)'}"/>`
      + `<text x="${x}" y="${y + ch / 2 + 3}" text-anchor="middle" fill="${cell || sel ? '#fff' : 'var(--ink)'}" style="font-size:${v > 99 ? 11 : 14}px;font-weight:700">${v}</text></g>`;
  }
  const svg = $('pt'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.classList.add('plot'); svg.innerHTML = s;
}
function drawB() {
  const n = BN, r = Math.min(BR, n);
  $('bExp').innerHTML = `(a + b)${SUP(n)} = ` + range(0, n).map(k => { const c = nCr(n, k), t = (c === 1 && k > 0 && k < n ? '' : c === 1 ? '' : c) + pw('a', n - k) + pw('b', k); return k === r ? `<span style="color:var(--b);font-weight:800">${t || '1'}</span>` : (t || '1'); }).join(' + ');
  kv('bKv', [[`General term T${r + 1}`, `${n}C${r} a${SUP(n - r)} b${SUP(r)}`], [`${n}C${r}`, nCr(n, r)], ['Number of terms', n + 1], ['Sum of coefficients', `2${SUP(n)} = ${2 ** n}`]]);
  drawPT();
}
function drawC7() {
  const n = +$('cn').value, g = graph($('gc7'), [-0.7, n + 0.7], [0, 0.55], 380), tot = counts.reduce((s, x) => s + x, 0);
  let mx = 0; for (let k = 0; k <= n; k++) mx = Math.max(mx, nCr(n, k) / 2 ** n);
  const top = Math.max(0.12, mx * 1.2), g2 = graph($('gc7'), [-0.7, n + 0.7], [0, top], 380);
  for (let k = 0; k <= n; k++) { const p = nCr(n, k) / 2 ** n; g2.poly([[k - 0.38, 0], [k + 0.38, 0], [k + 0.38, p], [k - 0.38, p]], 'var(--aS)', 'var(--a)'); g2.text(k, -top * 0.05, k, 'var(--mute)', 'middle', 13);
    if (tot) g2.dot(k, (counts[k] || 0) / tot, 'var(--b)', 6); }
  g2.draw();
  $('cInfo').textContent = tot ? `${tot} trials so far. Red dots are the share of trials with that many heads.` : 'No trials yet.';
}
const L = {
  key: 'mtp-l7',
  langs: [['Python', 'py', 'python3 binomial.py'], ['JavaScript', 'js', 'node binomial.js'], ['Rust', 'rs', 'rustc binomial.rs && ./binomial']],
  ideas: [
    ['△', "Pascal's triangle", 'Each entry is the sum of the two above it. Row n lists nC0, nC1, …, nCn.'],
    ['(a+b)ⁿ', 'Binomial theorem', '(a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ for r = 0 to n.'],
    ['n + 1', 'Number of terms', 'The expansion of (a + b)ⁿ has n + 1 terms.'],
    ['Tᵣ₊₁', 'General term', 'The (r + 1)th term is nCr aⁿ⁻ʳ bʳ. Counting starts at r = 0.'],
    ['n/2', 'Middle term', 'If n is even, the single middle term is T(n/2 + 1). If n is odd, there are two.'],
    ['2ⁿ', 'Sum of coefficients', 'Put a = b = 1: nC0 + nC1 + … + nCn = 2ⁿ.'],
    ['(a−b)ⁿ', 'Alternating signs', 'Replace b with −b: the signs go +, −, +, −, …'],
    ['x⁰', 'Term independent of x', 'Write the general term, collect the power of x, and set it to 0 to find r.'],
    ['(1+x)ⁿ', 'Approximation', 'For small x, (1 + x)ⁿ ≈ 1 + nx. Good for quick estimates like 1.01⁵.'],
    ['99⁴', 'Mental arithmetic', '(100 − 1)⁴ is easy to expand, so 99⁴ needs no long multiplication.']
  ],
  topics: {
    pascal: ['Pascal\'s triangle', () => pick([
      () => { const n = ri(3, 12), r = ri(1, n - 1); return {q: `What is entry r = ${r} in row n = ${n} of Pascal's triangle (counting from 0)?`, kind: 'num', ans: nCr(n, r), why: `That's ${n}C${r} = ${nCr(n, r)}.`}; },
      () => { const n = ri(3, 15); return {q: `What is the sum of all the numbers in row ${n} of Pascal's triangle?`, kind: 'num', ans: 2 ** n, why: `Put a = b = 1 in (a + b)^${n}: the sum is 2^${n}.`}; },
      () => { const n = ri(4, 10), r = ri(1, n - 2); return {q: `${n}C${r} = ${nCr(n, r)} and ${n}C${r + 1} = ${nCr(n, r + 1)}. What is ${n + 1}C${r + 1}?`, kind: 'num', ans: nCr(n + 1, r + 1), why: `Pascal's rule: add the two above it.`}; }
    ])()],
    coef: ['Coefficients', () => { const a = riNZ(-3, 3), b = riNZ(-4, 4), n = ri(3, 7), k = ri(0, n), r = n - k;
      return {q: `Find ${k === 0 ? 'the constant term' : k === 1 ? 'the coefficient of x' : 'the coefficient of x' + SUP(k)} in (${a === 1 ? '' : a === -1 ? '−' : a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)})${SUP(n)}.`, kind: 'num', ans: nCr(n, r) * a ** k * b ** r, why: `The term with x${SUP(k)} has r = ${r}: ${n}C${r} × (${a})^${k} × (${b})^${r}.`}; }],
    term: ['General and middle terms', () => pick([
      () => { const n = ri(4, 9), r = ri(1, n), a = ri(1, 3), b = ri(1, 3); return {q: `In (${a === 1 ? '' : a}x + ${b})${SUP(n)}, find the coefficient of the ${r + 1}${['st', 'nd', 'rd'][r] || 'th'} term.`, kind: 'num', ans: nCr(n, r) * a ** (n - r) * b ** r, why: `T${r + 1} uses r = ${r}: ${n}C${r} × ${a}^${n - r} × ${b}^${r}.`}; },
      () => { const m = ri(2, 6), n = 2 * m; return {q: `Find the coefficient of the middle term of (x + 1)${SUP(n)}.`, kind: 'num', ans: nCr(n, m), why: `n = ${n} is even, so the middle term is T${m + 1}, with coefficient ${n}C${m}.`}; },
      () => { const n = ri(3, 12); return {q: `How many terms are there in the expansion of (2x − 3y)${SUP(n)}?`, kind: 'num', ans: n + 1, why: `Always n + 1 terms.`}; }
    ])()],
    indep: ['Independent of x', () => pick([
      () => { const m = ri(2, 6), n = 2 * m; return {q: `Find the term independent of x in (x + 1/x)${SUP(n)}.`, kind: 'num', ans: nCr(n, m), why: `T(r+1) has x^(${n} − 2r); set ${n} − 2r = 0 so r = ${m}, giving ${n}C${m}.`}; },
      () => { const m = ri(1, 4), n = 3 * m; return {q: `Find the term independent of x in (x² + 1/x)${SUP(n)}.`, kind: 'num', ans: nCr(n, 2 * m), why: `x^(2(${n} − r) − r) = x^(${2 * n} − 3r), so r = ${2 * m}: ${n}C${2 * m}.`}; }
    ])()],
    approx: ['Approximations', () => pick([
      () => { const base = pick([99, 101, 98, 102, 999, 1001]), n = ri(2, 4), big = Math.round(base / 100) * 100 || 1000, d = base - big; return {q: `Use the binomial theorem to evaluate ${base}${SUP(n)}.`, kind: 'num', ans: base ** n, why: `Write it as (${big} ${d < 0 ? '−' : '+'} ${Math.abs(d)})${SUP(n)} and expand.`}; },
      () => { const x = pick([0.01, 0.02, 0.03, 0.05]), n = ri(3, 8); return {q: `Using (1 + x)ⁿ ≈ 1 + nx + nC2 x², estimate (${1 + x})${SUP(n)} to 4 decimal places.`, kind: 'num', ans: Math.round((1 + n * x + nCr(n, 2) * x * x) * 1e4) / 1e4, why: `1 + ${n}(${x}) + ${nCr(n, 2)}(${x})² = ${r2(1 + n * x + nCr(n, 2) * x * x)}. The exact value is ${(1 + x) ** n}.`}; },
      () => mcq('Which is larger: 1.01¹⁰⁰⁰⁰⁰⁰ or 10,000?', '1.01¹⁰⁰⁰⁰⁰⁰', ['10,000'], 'By the binomial theorem 1.01ⁿ > 1 + n(0.01) = 1 + 10,000.')
    ])()]
  },
  world: [
    ['Finance', 'Compound interest P(1 + r)ⁿ is a binomial. The first two terms give simple interest; the rest are the "interest on interest".'],
    ['Genetics', 'With 4 children and a 1/4 chance each of inheriting a trait, the chance that exactly k inherit it is 4Ck (1/4)ᵏ (3/4)⁴⁻ᵏ.'],
    ['Quality control', 'If 2% of chips are faulty, the chance a box of 50 has no faulty chip is (0.98)⁵⁰ ≈ 36%. Factories plan inspections with this.'],
    ['Physics', 'Einstein\'s energy formula expands with the binomial approximation to give the everyday kinetic energy ½mv² plus tiny corrections.']
  ],
  init() {
    const get = sliders(['bn', 'br'], v => { BN = v.bn; BR = Math.min(v.br, v.bn); if (v.br > v.bn) { $('br').value = BR; $('brO').textContent = BR; } drawB(); });
    $('pt').addEventListener('click', e => { const gEl = e.target.closest('g[data-n]'); if (!gEl) return; BN = +gEl.dataset.n; BR = Math.min(BR, BN); $('bn').value = BN; $('bnO').textContent = BN; $('br').value = BR; $('brO').textContent = BR; drawB(); });
    $('oddBtn').addEventListener('click', () => { odd = !odd; $('oddBtn').textContent = odd ? 'Show the numbers' : 'Colour the odd numbers'; $('oddBtn').classList.toggle('on', odd); drawPT(); });
    drawB();
    sliders(['cn'], () => { counts = []; drawC7(); });
    $('drop').addEventListener('click', () => { const n = +$('cn').value; for (let t = 0; t < 500; t++) { let h = 0; for (let i = 0; i < n; i++) h += Math.random() < 0.5; counts[h] = (counts[h] || 0) + 1; } drawC7(); });
    $('clr').addEventListener('click', () => { counts = []; drawC7(); });
    drawC7();
  }
};
