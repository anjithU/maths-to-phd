const PRE = [['Class A', [8, 9, 9, 10, 10, 10, 11, 11, 12]], ['Class B', [2, 4, 5, 9, 10, 11, 15, 16, 18]], ['With an outlier', [6, 7, 7, 8, 8, 9, 9, 10, 20]], ['Textbook example', [6, 7, 10, 12, 13, 4, 8, 12]]];
let data = [...PRE[0][1]];
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const median = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const varP = a => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length; };
const GST = () => graph($('gst'), [-0.5, 20.5], [-1.2, 10], 420);
function drawSt() {
  const g = GST(); g.line(0, 0, 20, 0, 'var(--mute)', 2);
  for (let x = 0; x <= 20; x += 2) g.text(x, -0.9, x, 'var(--mute)', 'middle', 13);
  const st = {}; const sorted = [...data].sort((a, b) => a - b);
  if (data.length) {
    const m = mean(data), md = median(data), sd = Math.sqrt(varP(data));
    g.poly([[m - sd, 0], [m + sd, 0], [m + sd, 9.6], [m - sd, 9.6]], 'var(--aS)', 'none', 0.8);
    sorted.forEach(x => { st[x] = (st[x] || 0) + 1; const y = st[x] * 0.9; g.line(x, y, m, y, 'var(--b)', 2, '').dot(x, y, 'var(--ink)', 9); });
    g.line(m, 0, m, 9.6, 'var(--a)', 3).text(m, 9.8, `mean ${r2(m)}`, 'var(--a)', 'middle', 14).line(md, 0, md, 8.6, 'var(--hit)', 3, '6 4').text(md, 8.9, `median ${r2(md)}`, 'var(--ink)', md > m ? 'start' : 'end', 13);
    const mdm = data.reduce((s, x) => s + Math.abs(x - m), 0) / data.length, mdmed = data.reduce((s, x) => s + Math.abs(x - md), 0) / data.length;
    kv('stKv', [['n', data.length], ['Mean x̄', r2(m)], ['Median', r2(md)], ['Range', sorted.at(-1) - sorted[0]], ['Mean deviation about mean', r2(mdm)], ['Mean deviation about median', r2(mdmed)], ['Variance σ²', r2(varP(data))], ['Standard deviation σ', r2(sd)]]);
    $('stNote').textContent = `The blue band is one standard deviation either side of the mean: ${r2(m - sd)} to ${r2(m + sd)}. It holds ${data.filter(x => Math.abs(x - m) <= sd).length} of ${data.length} values.`;
  } else { kv('stKv', [['n', 0]]); $('stNote').textContent = 'Add some data.'; }
  g.draw(); $('stData').textContent = sorted.length ? sorted.join(', ') : 'No data yet';
}
const parseNums = s => s.split(/[,\s]+/).map(Number).filter(x => isFinite(x) && x >= 0);
function drawBv() {
  const A = parseNums($('bA').value), B = parseNums($('bB').value); if (!A.length || !B.length) return;
  const st = a => { const m = mean(a), s = Math.sqrt(varP(a)); return [m, s, 100 * s / m]; }, [ma, sa, ca] = st(A), [mb, sb, cb] = st(B), mx = Math.max(...A, ...B, 10) * 1.1;
  const g = graph($('gbv'), [-0.1 * mx, mx], [0, 3], 300);
  [[A, ma, sa, 2, 'var(--a)', 'A'], [B, mb, sb, 1, 'var(--b)', 'B']].forEach(([d, m, s, y, c, n]) => { g.poly([[m - s, y - 0.3], [m + s, y - 0.3], [m + s, y + 0.3], [m - s, y + 0.3]], c, 'none', 0.18).line(m, y - 0.38, m, y + 0.38, c, 3); d.forEach(x => g.dot(x, y, c, 7)); g.text(-0.05 * mx, y - 0.08, n, c, 'middle', 18); });
  g.draw();
  kv('bvKv', [['A: mean, SD', `${r2(ma)}, ${r2(sa)}`], ['A: CV', r2(ca) + '%'], ['B: mean, SD', `${r2(mb)}, ${r2(sb)}`], ['B: CV', r2(cb) + '%']]);
  $('bvOut').textContent = `Batter ${ca < cb ? 'A' : 'B'} is more consistent; batter ${ma > mb ? 'A' : 'B'} scores more on average.`;
}
const smallSet = () => { for (;;) { const n = ri(4, 7), a = range(1, n).map(() => ri(1, 15)); const m = mean(a); if (Number.isInteger(m)) return a; } };
const L = {
  key: 'mtp-l13',
  langs: [['Python', 'py', 'python3 stats.py'], ['JavaScript', 'js', 'node stats.js'], ['C++', 'cpp', 'g++ -std=c++17 stats.cpp -o stats && ./stats']],
  ideas: [
    ['x̄', 'Mean', 'Add the values and divide by how many: x̄ = Σx / n.'],
    ['M', 'Median', 'The middle value of the sorted data, or the average of the two middle values.'],
    ['max − min', 'Range', 'The simplest spread, but it only looks at two values, so one outlier distorts it.'],
    ['Σ|x − a|/n', 'Mean deviation', 'The average distance of the values from a centre a, the mean or the median.'],
    ['min', 'About the median', 'Mean deviation is smallest when taken about the median.'],
    ['σ²', 'Variance', 'σ² = Σ(x − x̄)² / n, the average squared deviation.'],
    ['σ', 'Standard deviation', 'σ = √variance, back in the original units. Shortcut: σ² = Σx²/n − x̄².'],
    ['Σf', 'Frequency tables', 'Weight each value by its frequency: x̄ = Σfx / Σf and σ² = Σf(x − x̄)² / Σf.'],
    ['+c, ×k', 'Shifting and scaling', 'Adding c to every value moves the mean by c but leaves σ alone. Multiplying by k multiplies σ by |k|.'],
    ['CV', 'Coefficient of variation', 'CV = σ / x̄ × 100. Use it to compare spreads of data with different means.']
  ],
  topics: {
    centre: ['Mean, median, range', () => { const a = smallSet(), t = pick([['mean', mean(a), `Sum ${a.reduce((s, x) => s + x, 0)} divided by ${a.length}.`], ['median', median(a), `Sort: ${[...a].sort((x, y) => x - y).join(', ')}, and take the middle.`], ['range', Math.max(...a) - Math.min(...a), `${Math.max(...a)} − ${Math.min(...a)}.`]]);
      return {q: `Find the ${t[0]} of ${a.join(', ')}.`, kind: 'num', ans: t[1], why: t[2]}; }],
    md: ['Mean deviation', () => { const a = smallSet(), about = pick(['mean', 'median']), c = about === 'mean' ? mean(a) : median(a);
      return {q: `Find the mean deviation about the ${about} of ${a.join(', ')}.`, kind: 'num', ans: a.reduce((s, x) => s + Math.abs(x - c), 0) / a.length, why: `The ${about} is ${r2(c)}. The distances are ${a.map(x => r2(Math.abs(x - c))).join(', ')}; average them.`}; }],
    sd: ['Variance and SD', () => { const a = smallSet(), m = mean(a), v = varP(a), w = pick(['variance', 'standard deviation']);
      return {q: `Find the ${w} of ${a.join(', ')}.`, kind: 'num', ans: w === 'variance' ? v : Math.sqrt(v), why: `Mean ${m}. Squared deviations: ${a.map(x => (x - m) ** 2).join(', ')}. Variance = ${r2(v)}${w === 'variance' ? '' : `, SD = √${r2(v)} ≈ ${r2(Math.sqrt(v))}`}.`}; }],
    freq: ['Frequency tables', () => { const xs = pick([[2, 4, 6, 8, 10], [10, 20, 30, 40], [1, 2, 3, 4, 5, 6], [5, 15, 25, 35]]), fs = xs.map(() => ri(1, 8)), N = fs.reduce((s, x) => s + x, 0), m = xs.reduce((s, x, i) => s + x * fs[i], 0) / N, w = pick(['mean', 'variance']);
      const v = xs.reduce((s, x, i) => s + fs[i] * (x - m) ** 2, 0) / N;
      return {q: `Values ${xs.join(', ')} have frequencies ${fs.join(', ')}. Find the ${w}.`, kind: 'num', ans: w === 'mean' ? m : v, why: w === 'mean' ? `Σfx = ${xs.reduce((s, x, i) => s + x * fs[i], 0)} and Σf = ${N}.` : `Mean ${r2(m)}; variance = Σf(x − x̄)²/Σf ≈ ${r2(v)}.`}; }],
    prop: ['Properties of spread', () => pick([
      () => { const s = ri(2, 9), c = ri(2, 20); return {q: `A data set has SD ${s}. If ${c} is added to every value, what is the new SD?`, kind: 'num', ans: s, why: 'Shifting every value moves them all together, so the spread is unchanged.'}; },
      () => { const s = ri(2, 9), k = ri(2, 5); return {q: `A data set has SD ${s}. If every value is multiplied by ${k}, what is the new SD?`, kind: 'num', ans: s * k, why: `Spread scales by ${k} too.`}; },
      () => { const s = ri(2, 6), k = ri(2, 4); return {q: `A data set has variance ${s * s}. If every value is multiplied by ${k}, what is the new variance?`, kind: 'num', ans: s * s * k * k, why: `Variance scales by ${k}² = ${k * k}.`}; },
      () => { const m1 = ri(40, 60), s1 = ri(5, 15), m2 = ri(40, 60), s2 = ri(5, 15); if (s1 / m1 === s2 / m2) return L.topics.prop[1](); return mcq(`Group X has mean ${m1} and SD ${s1}. Group Y has mean ${m2} and SD ${s2}. Which is more consistent?`, s1 / m1 < s2 / m2 ? 'Group X' : 'Group Y', ['Group X', 'Group Y'], `Compare CVs: ${r2(100 * s1 / m1)}% and ${r2(100 * s2 / m2)}%. Smaller is more consistent.`); },
      () => { const n = ri(5, 20), m = ri(10, 40), sxx = ri(5, 30); return {q: `For ${n} values, x̄ = ${m} and Σx² = ${n * (m * m + sxx)}. Find the variance.`, kind: 'num', ans: sxx, why: `σ² = Σx²/n − x̄² = ${m * m + sxx} − ${m * m}.`}; }
    ])()]
  },
  world: [
    ['Manufacturing', 'A factory filling 500 ml bottles watches the SD. "Six sigma" quality means defects are 6 standard deviations from the target: about 3 per million.'],
    ['Finance', 'Investors call the SD of returns "volatility". Two funds with the same average return can carry very different risk.'],
    ['Exams', 'Exam boards standardise marks with z-scores, (x − x̄)/σ, so a 70 in a hard paper and an 85 in an easy one can be compared.'],
    ['Weather', '"Unusually hot" means more than a couple of SDs above the average for that date. Climate science tracks how the whole distribution shifts.']
  ],
  init() {
    buttons('stPre', PRE.map(p => p[0]).concat(['Clear']), i => { data = i < PRE.length ? [...PRE[i][1]] : []; drawSt(); }, 0);
    $('gst').addEventListener('click', e => { const r = $('gst').getBoundingClientRect(), g = GST(), x = Math.round(g.IX((e.clientX - r.left) / r.width * g.W)), y = g.IY((e.clientY - r.top) / r.height * g.H);
      if (x < 0 || x > 20) return; const cnt = data.filter(v => v === x).length; if (cnt && y > 0.3 && y < cnt * 0.9 + 0.5) data.splice(data.indexOf(x), 1); else if (cnt < 10) data.push(x); drawSt(); });
    drawSt();
    ['bA', 'bB'].forEach(id => $(id).addEventListener('input', drawBv)); drawBv();
  }
};
