/* Answers shown by models: which mission answers of a lesson a model of its reading shows.
     node leaks.js PAGE.html [OUT.json]                 the list for one lesson page
     node leaks.js --gate UNITDIR PAGE.html ...          the gate: every match must be classified, every guard must hold
   Every model of the reading is driven the way a student can: each choice and button pressed, each list set to each of its
   options, each slider moved to its ends, its middle and four steps between, then set to each number the lesson's missions
   give (a case's evidence and question, an activity task's prompt) that lies in its range, as a student who dials a
   mission's givens into the model would. After each step the numbers the model shows (its readouts, labels and drawn text)
   are collected. Each number task of the lesson's missions (cases and activities whose own data names its answers) is then
   matched: a model "shows" an answer when one of its numbers equals it by the match rule of guard.js (the answer would be
   accepted, and the two are one number to the coarser of their precisions: 2.40 does not match 2.392, but 39.098 matches an
   answer written 39.1). An answer whose unit carries a power of ten ("× 10⁻⁷ M") is compared as that number times the
   power. Whole numbers under 10 are left out, as in the plan.
   Each match is given a first sort for the teacher's review:
     read off the model   the task's prompt sends the student to the model (use, read, choose ... in the model)
     give-away            a task whose prompt does not send the student to the model, its answer shown by a model to 3 or
                          more significant digits (the digits the shown number and the answer share)
     coincidence          the rest (a match of 2 significant digits)
   The first sort is the scanner's; the classified list is units/<N>/answers-shown.json (and .md), read by the gate.
   Text a model draws into a canvas is seen as it is drawn (fillText, strokeText): "canvas text".

   The gate (build.sh runs it on every lesson page) scans each page twice, with fresh storage: once with the guards off
   (window.UI2GUARD_OFF) and once as a student first sees the page, guards on. It fails when
     - a match of the first scan is not in the unit's answers-shown.json (a new match must be classified first),
     - a match the list closes with a guard is still shown in the second scan (the guard is missing or does not hold),
     - a guard of guards.json names a task that does not exist or an answer that is not that task's answer,
     - an entry the list says the scan finds is no longer found (the list is out of date). */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const G = require('./guard.js');
const GUARDJS = fs.readFileSync(path.join(__dirname, 'guard.js'), 'utf8');
const args = process.argv.slice(2);
if (!args.length) { console.error('usage: node leaks.js PAGE.html [OUT.json] | node leaks.js --gate UNITDIR PAGE.html ...'); process.exit(2); }

/* one scan of one page: the models driven, the numbers they show, the lesson's number answers matched */
async function scan(b, file, off) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  /* the matcher of guard.js in every page (a page with guards has it already; this copy only defines the matcher) */
  /* the text the models draw into a canvas, as it reaches the canvas (recorded under guard.js's own masking, which wraps it) */
  await ctx.addInitScript(`window.__drawn=[];(()=>{const P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!P)return;['fillText','strokeText'].forEach(f=>{const o=P[f];P[f]=function(t,...r){try{const d=this.canvas&&this.canvas.closest&&this.canvas.closest('[data-sim]');if(d){__drawn.push([d,String(t)]);if(__drawn.length>20000)__drawn.splice(0,10000)}}catch(e){}return o.call(this,t,...r)}})})();`);
  await ctx.addInitScript((off ? 'window.UI2GUARD_OFF=1;' : '') + GUARDJS);
  const p = await ctx.newPage();
  await p.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
  await p.goto('file://' + path.resolve(file)); await p.evaluate(() => localStorage.clear()); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
  const res = await p.evaluate(async () => {
    const $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms)), G = window.UI2GUARD;
    /* each number with where it is shown: the label of the kit readout that shows it; else the smallest block that holds
       it, named by its tag and first class ("p.say", "td"); a number field's value ("input"); a drawing's text ("svg
       text"); or "other". A masked readout (guard.js) shows no number. */
    const BLK = '.ro, p, li, td, th, caption, figcaption, label, button, option, h1, h2, h3, h4, h5, h6, dt, dd';
    const grab = d => { const at = [];
      $$(BLK, d).filter(e => !e.closest('.ro') || e.matches('.ro')).filter(e => !e.querySelector(BLK)).forEach(e => {
        const l = e.matches('.ro') && e.querySelector(':scope > small'), v = l && e.querySelector(':scope > span');
        const name = l ? l.textContent.replace(/\s+/g, ' ').trim() : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
        G.numbers((v || e).innerText || '').forEach(([n, s]) => at.push([n, s, name])); });
      const svg = $$('svg text', d).filter(x => !x.closest('.ui2mask')).map(x => x.textContent).join(' ');
      const inp = $$('input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=hidden])', d).filter(x => x.offsetParent && !x.closest('.ui2mask')).map(x => x.value).join(' ');
      const cv = [...new Set(window.__drawn.filter(x => x[0] === d).map(x => x[1]))].join(' '); window.__drawn = window.__drawn.filter(x => x[0] !== d);
      return [...G.numbers(d.innerText).map(([n, s]) => { const i = at.findIndex(x => x[1] === s); return [n, s, i < 0 ? 'other' : at.splice(i, 1)[0][2]]; }),
        ...G.numbers(svg).map(([n, s]) => [n, s, 'svg text']), ...G.numbers(inp).map(([n, s]) => [n, s, 'input']), ...G.numbers(cv).map(([n, s]) => [n, s, 'canvas text'])]; };
    document.querySelector('#segLayout [data-l=all]') && document.querySelector('#segLayout [data-l=all]').click(); await wait(300);
    /* the lesson's number answers: missions cases, and activities whose own data names their answers; and the numbers the
       missions give, which a student may dial into a model */
    const tasks = [], givens = new Set(), M = LIVE.missions, plain = h => String(h || '').replace(/<[^>]+>/g, ' ');
    for (const k of M.order) { const t = M.tabs[k];
      (t.cases || []).forEach(c => { G.numbers(plain(c.ev)).forEach(([v]) => givens.add(v));
        c.nums.forEach((n, j) => { G.numbers(plain(n.q)).forEach(([v]) => givens.add(v));
          tasks.push({ where: `${t.title} · ${c.id}${c.nums.length > 1 ? ' task ' + (j + 1) : ''}`, kind: 'case', ans: n.ans, tol: n.tol, unit: n.unit, q: plain(n.q).replace(/\s+/g, ' ').trim() }); }); });
      const own = (window.MISSIONS || {})[k]; if (t.act && own && Array.isArray(own.tasks)) own.tasks.forEach((x, j) => { G.numbers(plain(x.q)).forEach(([v]) => givens.add(v));
        tasks.push({ where: `${t.title} · activity task ${j + 1}`, kind: 'activity', ans: x.ans, tol: x.tol, unit: x.unit, q: plain(x.q).replace(/\s+/g, ' ').trim() }); }); }
    const shown = [];
    for (const d of $$('#s-read [data-sim]')) { const det = d.closest('details'); if (det) det.open = true;
      /* on screen, so a canvas draws (a model's draw loop runs only while its canvas is visible) */
      d.scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(250);
      const name = d.dataset.sim, seen = new Map(), note = (how) => grab(d).forEach(([v, s, at]) => { const k = v + '|' + s + '|' + at; if (!seen.has(k)) seen.set(k, [v, s, how, at]); });
      note('as it opens');
      /* the model's own order and rows, as its code laid them out: a part the layout moved (adapter.js part 3, a bar under
         the stage, a row above it) is taken at the mark it left (<!--ui2:N-->), so what the scan reaches does not depend
         on the layout */
      /* read again before each list, as a model can draw its controls again after a press */
      const model = () => { const marks = new Map(); { const tw = document.createTreeWalker(d, NodeFilter.SHOW_COMMENT); while (tw.nextNode()) { const c = tw.currentNode; if (/^ui2:\d+$/.test(c.data)) marks.set(c.data.slice(4), c); } }
        const up = e => e.dataset && e.dataset.ui2from && marks.has(e.dataset.ui2from) ? marks.get(e.dataset.ui2from).parentElement : e.parentElement;
        const within = (e, sel) => { for (let x = up(e); x; x = up(x)) if (x.matches(sel)) return true; return false; };
        const mo = []; { const go = n => { for (const c of n.childNodes) { if (c.nodeType === 8 && marks.get(c.data.slice(4)) === c) { const x = d.querySelector('[data-ui2from="' + c.data.slice(4) + '"]'); if (x) { mo.push(x); go(x); } }
          else if (c.nodeType === 1 && !(c.dataset && c.dataset.ui2from && marks.has(c.dataset.ui2from))) { mo.push(c); go(c); } } }; go(d); }
        const at = new Map(mo.map((e, i) => [e, i]));
        return { within, list: (sel, keep) => $$(sel, d).filter(keep || (() => true)).sort((x, y) => at.get(x) - at.get(y)) }; };
      const rowBtn = (M, e) => e.tagName === 'BUTTON' ? M.within(e, '.seg, .ctl') : M.within(e, '.ctl');
      { const M = model(); var rowList = M.list('button, .btn', e => rowBtn(M, e)); }
      for (const bt of rowList) { if (!bt.isConnected || bt.disabled) continue; bt.click(); await wait(30); note('after ' + bt.textContent.trim().slice(0, 30)); }
      for (const s of model().list('select')) for (const o of [...s.options]) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(30); note('with ' + o.textContent.trim().slice(0, 30)); }
      const set = (r, v) => { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); };
      for (const r of model().list('input[type=range]')) { const lo = +r.min, hi = +r.max, st = +r.step || (hi - lo) / 100;
        const vals = [lo, hi, (lo + hi) / 2, lo + (hi - lo) / 4, lo + 3 * (hi - lo) / 4, lo + st, hi - st];
        for (const v of vals) { set(r, v); await wait(30); note('slider at ' + r.value); } }
      { const M = model(); var other = M.list('button', e => !M.within(e, '.ctl, .seg')); }
      for (const bt of other) { if (!bt.isConnected || bt.disabled) continue; bt.click(); await wait(30); note('after ' + bt.textContent.trim().slice(0, 30)); }
      /* the missions' givens dialed in, one slider at a time */
      for (const r of model().list('input[type=range]')) { if (!r.isConnected || r.disabled) continue; const lo = +r.min, hi = +r.max, done = new Set();
        for (const g of [...givens].sort((a, b) => a - b)) { if (g < lo || g > hi) continue; set(r, g); if (done.has(r.value)) continue; done.add(r.value); await wait(30); note('slider set to ' + r.value); } }
      shown.push({ sim: name, values: [...seen.values()] }); }
    return { shown, tasks, lesson: LIVE.id };
  });
  await ctx.close();
  const sig = a => { const s = Math.abs(a).toPrecision(6).replace(/e.*$/, '').replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };
  const out = [];
  for (const t of res.tasks) {
    if (!isFinite(t.ans) || (Math.abs(t.ans) < 10 && Number.isInteger(t.ans))) continue;
    const A = G.fold(t.ans, t.tol, t.unit), hits = [];
    for (const m of res.shown) for (const [v, s, how, at] of m.values) if (G.match(v, s, A)) hits.push({ sim: m.sim, shown: s, how, at });
    if (!hits.length) continue;
    const toModel = /\bmodel\b|\bread\b|\bchoose\b.*\bin the\b|\buse the\b.*\b(model|table|chart|graph|curve)\b/i.test(t.q);
    /* the digits the two share: 39.098 against 39.1 is a 3-digit match, 32.06 against 32 a 2-digit one */
    const digits = Math.max(...hits.map(h => Math.min(sig(+h.shown.replace(/[^\d.]/g, '') || 0), sig(t.ans))));
    const cls = toModel ? 'read off the model' : digits >= 3 ? 'give-away' : 'coincidence';
    /* one entry per model and place it shows the number (a readout's label, or "other") */
    for (const w of [...new Set(hits.map(h => h.sim + '\u0000' + h.at))]) { const [sim, at] = w.split('\u0000');
      out.push({ task: t.where, answer: t.ans, unit: t.unit, prompt: t.q.slice(0, 220), class: cls, model: sim, readout: at, shownBy: [...new Map(hits.filter(h => h.sim === sim && h.at === at).map(h => [h.shown, h])).values()].slice(0, 4).map(({ sim, at, ...h }) => h) }); }
  }
  const answers = res.tasks.filter(t => isFinite(t.ans) && !(Math.abs(t.ans) < 10 && Number.isInteger(t.ans))).length;
  return { page: path.basename(file), lesson: lessonOf(file), models: res.shown.length, numbers: res.shown.reduce((a, m) => a + m.values.length, 0), answers, tasks: res.tasks, found: out };
}
const lessonOf = f => { const m = /lesson-(\d+)-(\d+)\.html$/.exec(f); return m ? m[1] + '.' + m[2] : path.basename(f); };
const launch = () => chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

(async () => {
  if (args[0] !== '--gate') {
    const [file, outFile] = args, b = await launch(), r = await scan(b, file, true); await b.close();
    const n = { 'read off the model': 0, 'give-away': 0, 'coincidence': 0 }; r.found.forEach(o => n[o.class]++);
    console.log(`${r.page}: ${r.models} models driven, ${r.numbers} distinct numbers shown; ${r.answers} number answers checked; ${r.found.length} shown by a model: `
      + `${n['read off the model']} read off the model, ${n['give-away']} give-away, ${n['coincidence']} coincidence (guards off)`);
    r.found.forEach(o => console.log(`  ${o.class.padEnd(18)} ${o.task}: ${o.answer} ${o.unit} | shown by ${o.model} [${o.readout}] ${o.shownBy.map(h => `"${h.shown}" ${h.how}`).join('; ')}\n      ${o.prompt}`));
    if (outFile) fs.writeFileSync(outFile, JSON.stringify({ page: r.page, lesson: r.lesson, models: r.models, numbers: r.numbers, answers: r.answers, tasks: r.tasks.map(({ q, ...t }) => t), found: r.found.map(({ prompt, ...x }) => x) }, null, 1));
    return;
  }
  /* the gate */
  const [, dir, ...pages] = args;
  const read = f => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
  const list = (read('answers-shown.json') || { matches: [] }).matches, guards = Object.assign({ models: [], presets: [], holds: [] }, read('guards.json') || {});
  const key = (l, task, model, at) => l + ' | ' + task + ' | ' + model + ' | ' + at;
  const byKey = new Map(list.map(e => [key(e.lesson, e.task, e.model, e.readout), e]));
  /* an entry found sometimes may name the whole model (readout "*"): a model in motion shows a number in whichever readout */
  const look = (l, task, model, at) => byKey.get(key(l, task, model, at)) || byKey.get(key(l, task, model, '*'));
  const shut = e => e && (e.closed === 'guard' || e.closed === 'preset');
  const fails = [], b = await launch(); let nOff = 0, nOn = 0, nGuards = 0, nShut = 0;
  for (const file of pages) {
    const L = lessonOf(file), off = await scan(b, file, true), on = await scan(b, file, false);
    nOff += off.found.length; nOn += on.found.length;
    const seen = new Set();
    for (const f of off.found) { const k = key(L, f.task, f.model, f.readout), e = look(L, f.task, f.model, f.readout); seen.add(k);
      if (!e) fails.push(`${L} ${f.task}: ${f.answer} is shown by ${f.model}, readout "${f.readout}" ("${f.shownBy[0].shown}" ${f.shownBy[0].how}) and is not classified in answers-shown.json (scanner's first sort: ${f.class})`); }
    /* a match the list closes is not on screen as a student first sees the page */
    for (const f of on.found) { const e = look(L, f.task, f.model, f.readout);
      if (shut(e)) fails.push(`${L} ${f.task}: the ${e.closed} on ${f.model} does not hold, ${f.answer} is shown by "${f.readout}" ("${f.shownBy[0].shown}" ${f.shownBy[0].how})`); }
    for (const e of list.filter(e => e.lesson === L)) { if (shut(e)) nShut++;
      /* found by hand: a state the sweep does not reach (two settings at once); found sometimes: a model in motion (moving
         particles, an animation) shows it on some runs only; closed by a preset: the page no longer opens on it */
      if (!seen.has(key(L, e.task, e.model, e.readout)) && e.found !== 'by hand' && e.found !== 'sometimes' && e.closed !== 'preset') fails.push(`${L} ${e.task}: listed as shown by ${e.model}, "${e.readout}", but the scan no longer finds it (update answers-shown.json)`);
      if (e.closed === 'guard' && !guards.models.some(g => g.lesson === L && g.model === e.model && g.closes === e.task)) fails.push(`${L} ${e.task}: listed as closed by a guard on ${e.model}, and guards.json has none`);
      if (e.closed === 'preset' && !guards.presets.some(g => g.lesson === L && g.model === e.model)) fails.push(`${L} ${e.task}: listed as closed by a preset of ${e.model}, and guards.json has none`); }
    /* each guard names a task of the lesson, with that task's own answer, tolerance and unit, and the case step it closes */
    for (const g of guards.models.filter(g => g.lesson === L)) { nGuards++;
      const t = off.tasks.find(t => t.where === g.closes);
      if (!t) { fails.push(`${L} guard ${g.id}: the task "${g.closes}" is not in the lesson`); continue; }
      const A = G.fold(t.ans, t.tol, t.unit), B = G.fold(g.answer, g.tol, g.unit);
      if (Math.abs(A.ans - B.ans) > 1e-9 * Math.max(1e-300, Math.abs(A.ans)) || Math.abs(A.tol - B.tol) > 1e-9 * Math.max(1e-300, Math.abs(A.tol))) fails.push(`${L} guard ${g.id}: answer ${g.answer} ± ${g.tol} ${g.unit || ''} is not the task's ${t.ans} ± ${t.tol} ${t.unit || ''}`);
      const m = / · ([^ ]+)(?: task (\d+))?$/.exec(g.closes);
      if (t.kind === 'case' && !(g.task.case === m[1] && (g.task.num || 0) === (m[2] ? m[2] - 1 : 0))) fails.push(`${L} guard ${g.id}: it is lifted by case ${g.task.case} task ${(g.task.num || 0) + 1}, not by the task it closes`);
      if (t.kind === 'activity' && !(g.task.act && g.task.i === +/activity task (\d+)$/.exec(g.closes)[1] - 1)) fails.push(`${L} guard ${g.id}: it is lifted by activity task ${(g.task.i || 0) + 1}, not by the task it closes`); }
    console.log(`leaks gate ${off.page}: ${off.found.length} matches with the guards off, ${on.found.length} as a student first sees the page`);
  }
  await b.close();
  console.log(`leaks gate: ${pages.length} pages, ${nOff} matches with guards off, ${nOn} as a student first sees them, ${nShut} closed (guard or preset) checked, ${nGuards} guards checked, ${fails.length} failures`);
  fails.forEach(f => console.log('  FAIL ' + f));
  if (fails.length) process.exit(1);
})().catch(e => { console.error('FAILED', e.stack.slice(0, 600)); process.exit(1); });
