// Smoke test a built lesson in jsdom: node engine/test.js path/index.html
const {JSDOM} = require('/tmp/jt/node_modules/jsdom');
const html = require('fs').readFileSync(process.argv[2], 'utf8');
const errs = [];
const vc = new (require('/tmp/jt/node_modules/jsdom').VirtualConsole)();
vc.on('jsdomError', e => errs.push(e.message)); vc.on('error', e => errs.push(String(e)));
const dom = new JSDOM(html, {runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc});
const w = dom.window, d = w.document;
w.SVGElement.prototype.setPointerCapture = () => {};
setTimeout(() => {
  const qs = new Set();
  for (const t of d.querySelectorAll('#topics button')) {
    t.click();
    for (let i = 0; i < 25; i++) { d.getElementById('skip').click(); qs.add(t.textContent + ' | ' + d.getElementById('qText').textContent); }
  }
  // answer-check test: feed the right answer to 60 questions
  d.querySelector('#topics button').click(); let bad = 0;
  for (let i = 0; i < 80; i++) {
    d.getElementById('skip').click(); const c = w.__q; let v;
    if (c.kind === 'mc') { d.querySelectorAll('#mcOpts button')[c.ans].click(); }
    else if (c.kind === 'text') { continue; }
    else { v = c.kind === 'num' ? String(Array.isArray(c.ans) ? c.ans[0] : c.ans) : c.kind === 'set' ? c.ans.join(',') : c.kind === 'cx' ? `${c.ans[0]}+${c.ans[1]}i`.replace('+-', '-') : c.ans.join(',');
      d.getElementById('ansIn').value = v; d.getElementById('ansForm').dispatchEvent(new w.Event('submit', {cancelable: true})); }
    if (!d.getElementById('fb').className.includes('ok')) { bad++; console.log('  CHECK FAIL:', c.kind, c.q, '->', v ?? c.ans); }
  }
  console.log('answer checks failed:', bad);
  // click every button in hero to exercise explorer
  for (const b of d.querySelectorAll('#play button')) b.click();
  for (const r of d.querySelectorAll('#play input[type=range], #world input[type=range]')) { r.value = r.max; r.dispatchEvent(new w.Event('input')); r.value = r.min; r.dispatchEvent(new w.Event('input')); }
  const arr = [...qs]; console.log('questions sampled:', arr.length);
  if (process.argv[3]) arr.filter(q => q.includes(process.argv[3])).forEach(q => console.log('    ' + q));
  for (const t of d.querySelectorAll('#topics button')) { const ex = arr.filter(q => q.startsWith(t.textContent + ' |')); if (ex.length) console.log(' ', ex[0].slice(0, 160)); }
  console.log('hero text:', d.getElementById('play').textContent.replace(/\s+/g, ' ').slice(0, 200));
  console.log('code langs:', d.getElementById('langTabs').textContent);
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'NO ERRORS');
}, 300);
