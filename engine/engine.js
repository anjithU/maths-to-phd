/* ---------- shared helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const riNZ = (a, b) => { let x = 0; while (x === 0) x = ri(a, b); return x; };
const pick = a => a[ri(0, a.length - 1)];
const sample = (pool, k) => { const p = [...pool], o = []; while (o.length < k && p.length) o.push(p.splice(ri(0, p.length - 1), 1)[0]); return o; };
const shuffle = a => sample(a, a.length);
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const nPr = (n, r) => r > n ? 0 : fact(n) / fact(n - r);
const nCr = (n, r) => { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); let c = 1; for (let i = 1; i <= r; i++) c = c * (n - r + i) / i; return Math.round(c); };
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const r2 = x => Math.round(x * 100) / 100;
const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : `${p}/${q}`; };
const sgn = (x, first) => x < 0 ? (first ? '−' : ' − ') + Math.abs(x) : (first ? '' : ' + ') + x;
// polynomial term formatting: coef, power symbol; skips zero, hides 1
const term = (c, v, first) => { if (c === 0) return ''; const a = Math.abs(c), s = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); return s + (a === 1 && v ? '' : a) + v; };
const poly = parts => { let s = '', f = true; for (const [c, v] of parts) { const t = term(c, v, f); if (t) { s += t; f = false; } } return s || '0'; };
const sortS = a => [...a].sort((x, y) => (isNaN(x) || isNaN(y)) ? String(x).localeCompare(String(y)) : x - y);
const fmt = a => a.length ? '{' + sortS(a).join(', ') + '}' : '∅';
const uni = (a, b) => [...new Set([...a, ...b])];
const inter = (a, b) => a.filter(x => b.includes(x));
const diff = (a, b) => a.filter(x => !b.includes(x));
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const deg = Math.PI / 180;
const mm = s => String(s).replace(/(^|[\s(,{\[=:\/])-(?=[\d.(a-zπ√])/gi, '$1−');

/* Safe numeric reader: 3/4, -2.5, √2, 2√3, π/6, 2^10, sqrt(5), 1e3 */
function num(s) {
  s = String(s).trim().toLowerCase().replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '')
    .replace(/pi/g, 'π').replace(/sqrt/g, '√').replace(/°/g, '');
  if (!s || !/^[0-9+\-*/^().π√e]*$/.test(s)) return NaN;
  s = s.replace(/(\d|\))(?=[π√(])/g, '$1*').replace(/π(?=[\d(√π])/g, 'π*')
    .replace(/√(\d+(\.\d+)?|π|\([^()]*\))/g, 'Math.sqrt($1)').replace(/π/g, 'Math.PI').replace(/\^/g, '**');
  try { const v = Function('"use strict";return (' + s + ')')(); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; }
}
const close = (x, a) => Math.abs(x - a) <= Math.max(1e-3 * Math.max(1, Math.abs(a)), 0.0051);
const nums = s => String(s).replace(/[()\[\]{}⟨⟩]/g, ' ').split(/[,;]+|\s+(?=[^\s])/).map(t => t.trim()).filter(Boolean).map(num);
const parseSet = s => { s = s.replace(/−/g, '-').replace(/[{}∅]/g, ' ').trim(); if (!s || /^empty$/i.test(s)) return []; return [...new Set(s.split(/[,;\s]+/).filter(Boolean).map(t => isNaN(t) ? t.toUpperCase() : String(Number(t))))]; };
/* complex like 3+4i, -2i, 5, i */
function cx(s) {
  s = String(s).replace(/\s+/g, '').replace(/−/g, '-').replace(/j/g, 'i');
  if (!s) return null;
  const m = s.match(/^([+-]?[\d.\/√π]*)(i?)([+-][\d.\/√π]*i)?$/);
  if (!m) return null;
  let re = 0, im = 0;
  if (m[2]) { im = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : num(m[1]); } else re = m[1] ? num(m[1]) : 0;
  if (m[3]) { const t = m[3].slice(0, -1); im = t === '+' ? 1 : t === '-' ? -1 : num(t); }
  return [re, im];
}
const cxs = (a, b) => { a = r2(a); b = r2(b); if (!b) return String(a).replace('-', '−'); const bi = (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'i'; return a ? `${String(a).replace('-', '−')} ${b < 0 ? '−' : '+'} ${bi}` : (b < 0 ? '−' : '') + bi; };

/* ---------- SVG graph helper (viewBox 600 x H) ---------- */
function graph(svg, xr, yr, H = 400) {
  const W = 600, P = 30;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.classList.add('plot');
  const X = x => P + (x - xr[0]) / (xr[1] - xr[0]) * (W - 2 * P), Y = y => H - P - (y - yr[0]) / (yr[1] - yr[0]) * (H - 2 * P);
  const IX = px => xr[0] + (px - P) / (W - 2 * P) * (xr[1] - xr[0]), IY = py => yr[0] + (H - P - py) / (H - 2 * P) * (yr[1] - yr[0]);
  let out = '';
  const g = {
    X, Y, IX, IY, W, H,
    clear() { out = ''; return g; },
    grid(step = 1) {
      for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1]; x += step) out += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(yr[0])}" y2="${Y(yr[1])}" stroke="var(--line)"/>`;
      for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1]; y += step) out += `<line y1="${Y(y)}" y2="${Y(y)}" x1="${X(xr[0])}" x2="${X(xr[1])}" stroke="var(--line)"/>`;
      return g;
    },
    axes(label = true, step = 1) {
      if (yr[0] <= 0 && yr[1] >= 0) out += `<line x1="${X(xr[0])}" x2="${X(xr[1])}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)" stroke-width="1.5"/>`;
      if (xr[0] <= 0 && xr[1] >= 0) out += `<line y1="${Y(yr[0])}" y2="${Y(yr[1])}" x1="${X(0)}" x2="${X(0)}" stroke="var(--mute)" stroke-width="1.5"/>`;
      if (label) {
        for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1]; x += step) if (Math.abs(x) > 1e-9) out += `<text x="${X(x)}" y="${Math.min(H - 8, Math.max(14, Y(0) + 16))}" text-anchor="middle" fill="var(--mute)">${mm(r2(x))}</text>`;
        for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1]; y += step) if (Math.abs(y) > 1e-9) out += `<text x="${Math.min(W - 10, Math.max(16, X(0) - 6))}" y="${Y(y) + 4}" text-anchor="end" fill="var(--mute)">${mm(r2(y))}</text>`;
      }
      return g;
    },
    fn(f, color = 'var(--a)', w = 3, a = xr[0], b = xr[1], dash = '') {
      let d = '', pen = false; const n = 400;
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x);
        if (!isFinite(y) || y > yr[1] + (yr[1] - yr[0]) || y < yr[0] - (yr[1] - yr[0])) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true; }
      out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`; return g;
    },
    param(fx, fy, t0, t1, color = 'var(--a)', w = 3) {
      let d = ''; for (let i = 0; i <= 400; i++) { const t = t0 + (t1 - t0) * i / 400; d += (i ? 'L' : 'M') + X(fx(t)).toFixed(1) + ' ' + Y(fy(t)).toFixed(1); }
      out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`; return g;
    },
    line(x1, y1, x2, y2, color = 'var(--ink)', w = 2, dash = '') { out += `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${color}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`; return g; },
    dot(x, y, color = 'var(--ink)', r = 6) { out += `<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${color}"/>`; return g; },
    ring(x, y, color = 'var(--ink)', r = 6) { out += `<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="var(--bg)" stroke="${color}" stroke-width="2.5"/>`; return g; },
    circle(x, y, rad, color = 'var(--ink)', w = 2, fill = 'none') { out += `<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${Math.abs(X(rad) - X(0))}" ry="${Math.abs(Y(rad) - Y(0))}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`; return g; },
    poly(pts, fill = 'var(--aS)', stroke = 'none', op = 1) { out += `<polygon points="${pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" opacity="${op}"/>`; return g; },
    text(x, y, s, color = 'var(--ink)', anchor = 'middle', size = 15) { out += `<text x="${X(x)}" y="${Y(y)}" text-anchor="${anchor}" fill="${color}" style="font-size:${size}px;font-weight:700">${esc(s)}</text>`; return g; },
    raw(s) { out += s; return g; },
    draw() { svg.innerHTML = out; return g; }
  };
  return g;
}
/* drag a point on a graph: onMove(x, y) in graph coords */
function draggable(svg, gget, onMove) {
  let on = false;
  const at = e => { const r = svg.getBoundingClientRect(), g = gget(); const px = (e.clientX - r.left) / r.width * g.W, py = (e.clientY - r.top) / r.height * g.H; return [g.IX(px), g.IY(py)]; };
  svg.addEventListener('pointerdown', e => { on = true; svg.setPointerCapture(e.pointerId); onMove(...at(e)); });
  svg.addEventListener('pointermove', e => { if (on) onMove(...at(e)); });
  svg.addEventListener('pointerup', () => on = false);
}
/* bind range inputs with <output> mirrors; returns getter */
function sliders(ids, cb) {
  const get = () => Object.fromEntries(ids.map(id => [id, +$(id).value]));
  ids.forEach(id => $(id).addEventListener('input', () => { const o = $(id + 'O'); if (o) o.textContent = mm($(id).value); cb(get()); }));
  ids.forEach(id => { const o = $(id + 'O'); if (o) o.textContent = mm($(id).value); });
  return get;
}
const kv = (el, items) => { $(el).innerHTML = items.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join(''); };
const buttons = (el, labels, cb, on = 0) => { $(el).innerHTML = labels.map((l, i) => `<button type="button" data-i="${i}" class="${i === on ? 'on' : ''}">${esc(l)}</button>`).join('');
  $(el).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; [...$(el).children].forEach(c => c.classList.toggle('on', c === b)); cb(+b.dataset.i); }); };

/* ---------- boot: ideas, practice, world cards, code ---------- */
function boot() {
  $('ideaGrid').innerHTML = L.ideas.map(i => `<div class="card"><div class="sym">${esc(i[0])}</div><h3>${esc(i[1])}</h3><p>${esc(i[2])}</p></div>`).join('');
  $('worldGrid').innerHTML = (L.world || []).map(w => `<div class="card"><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join('');
  const T = L.topics;
  let topic = 'all', cur = null, tries = 0, st = {c: 0, n: 0, streak: 0, best: 0, by: {}};
  try { const s = JSON.parse(localStorage.getItem(L.key)); if (s) st = Object.assign(st, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(L.key, JSON.stringify(st)); } catch (e) {} };
  $('topics').innerHTML = [['all', 'All topics'], ...Object.entries(T).map(([k, v]) => [k, v[0]])].map(([k, l]) => `<button type="button" data-t="${k}" class="${k === 'all' ? 'on' : ''}">${esc(l)}</button>`).join('');
  $('topics').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; topic = b.dataset.t; [...$('topics').children].forEach(c => c.classList.toggle('on', c === b)); next(); });
  const stats = () => {
    $('sScore').textContent = `${st.c}/${st.n}`; $('sStreak').textContent = st.streak; $('sBest').textContent = st.best;
    $('bars').innerHTML = Object.entries(T).map(([k, v]) => { const b = st.by[k] || [0, 0], p = b[1] ? Math.round(100 * b[0] / b[1]) : 0; return `<div><span>${esc(v[0])}</span><i><span style="width:${p}%"></span></i><span>${b[1] ? p + '%' : '–'}</span></div>`; }).join('');
  };
  const show = a => cur.show ? cur.show : cur.kind === 'set' ? fmt(a) : cur.kind === 'tf' ? (a ? 'True' : 'False') : cur.kind === 'mc' ? cur.opts[a] : cur.kind === 'cx' ? cxs(a[0], a[1]) : cur.kind === 'tuple' ? '(' + a.map(r2).join(', ') + ')' : String(r2(a)).replace('-', '−');
  function next() {
    const k = topic === 'all' ? pick(Object.keys(T)) : topic;
    cur = T[k][1](); cur.topic = k; tries = 0; window.__q = cur;
    $('qText').textContent = mm(cur.q); $('fb').className = 'fb'; $('ansIn').value = '';
    if (cur.kind === 'tf') { cur.kind = 'mc'; cur.opts = ['True', 'False']; cur.ans = cur.ans ? 0 : 1; }
    const mc = cur.kind === 'mc';
    $('ansForm').style.display = mc ? 'none' : 'flex'; $('mcBox').style.display = mc ? 'block' : 'none';
    if (mc) $('mcOpts').innerHTML = cur.opts.map((o, i) => `<button type="button" data-i="${i}">${esc(o)}</button>`).join('');
    $('ansIn').placeholder = cur.ph || {num: 'A number, e.g. 3/4 or √2', set: 'e.g. {1, 2, 3}', cx: 'e.g. 3 + 4i', tuple: 'e.g. (2, −1)'}[cur.kind] || '';
  }
  function grade(ok) {
    if (tries === 0) { st.n++; const b = st.by[cur.topic] || [0, 0]; b[1]++; if (ok) { st.c++; b[0]++; st.streak++; st.best = Math.max(st.best, st.streak); } else st.streak = 0; st.by[cur.topic] = b; save(); }
    tries++;
    $('fb').className = 'fb ' + (ok ? 'ok' : 'no');
    $('fb').textContent = mm(ok ? `Correct. ${cur.why}` : (tries === 1 && cur.kind !== 'mc' ? 'Not quite. Have another go, or press Next question for a new one.' : `The answer is ${show(cur.ans)}. ${cur.why}`));
    stats(); if (ok) setTimeout(next, 1700);
  }
  $('ansForm').addEventListener('submit', e => {
    e.preventDefault(); const v = $('ansIn').value; if (!v.trim() && cur.kind !== 'set') return; let ok = false;
    if (cur.kind === 'num') { const x = num(v); ok = !isNaN(x) && (Array.isArray(cur.ans) ? cur.ans.some(a => close(x, a)) : close(x, cur.ans)); }
    else if (cur.kind === 'set') ok = same(parseSet(v), cur.ans.map(x => isNaN(x) ? String(x).toUpperCase() : String(Number(x))));
    else if (cur.kind === 'cx') { const z = cx(v); ok = !!z && close(z[0], cur.ans[0]) && close(z[1], cur.ans[1]); }
    else if (cur.kind === 'tuple') { const t = nums(v); ok = t.length === cur.ans.length && t.every((x, i) => close(x, cur.ans[i])); }
    else if (cur.kind === 'text') ok = cur.ok(v);
    grade(ok);
  });
  $('mcOpts').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || tries) return; grade(+b.dataset.i === cur.ans); });
  $('skip').addEventListener('click', next); $('skip2').addEventListener('click', next);
  stats(); next();
  let lang = 0;
  const showCode = () => { $('codeBox').textContent = CODE[L.langs[lang][1]]; $('runCmd').textContent = 'Run it: ' + L.langs[lang][2]; [...$('langTabs').children].forEach((c, i) => c.classList.toggle('on', i === lang)); };
  $('langTabs').innerHTML = L.langs.map((l, i) => `<button type="button" data-i="${i}">${l[0]}</button>`).join('');
  $('langTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; lang = +b.dataset.i; showCode(); });
  $('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(CODE[L.langs[lang][1]]); $('copy').textContent = 'Copied'; } catch (e) { $('copy').textContent = 'Select the code to copy'; } setTimeout(() => $('copy').textContent = 'Copy code', 1800); });
  showCode();
  L.init();
}
/* mc helper: options with the right one shuffled in */
function mcq(q, right, wrongs, why) { const opts = shuffle([...new Set([right, ...wrongs])].slice(0, 4)); return {q, kind: 'mc', opts, ans: opts.indexOf(right), why}; }
