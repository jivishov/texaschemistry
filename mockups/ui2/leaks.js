/* Answers shown by models (decision D5): which mission answers of a lesson a model of its reading shows.
     node leaks.js PAGE.html [OUT.json]
   Every model of the reading is driven the way a student can: each choice and button pressed, each list set to each of its
   options, each slider moved to its ends, its middle and four steps between. After each step the numbers the model shows
   (its readouts, labels and drawn text) are collected. Each number task of the lesson's missions (cases and activities
   whose own data names its answers) is then matched: a model "shows" an answer when one of its numbers equals it within
   the task's tolerance (at least 0.5 %). Whole numbers under 10 are left out, as in the plan.
   Each match is classified for the teacher's review:
     read off the model   the task's prompt sends the student to the model (use, read, choose ... in the model)
     give-away            a task whose prompt does not send the student to the model, its answer shown by a model to 3 or
                          more significant digits
     coincidence          the rest (a match of 2 significant digits)
   A number matches when it equals the answer to the digits the model shows (2.40 does not match 2.392) and the answer
   would be accepted.
   The classification is a first sort; the teacher decides each case. Numbers drawn into a canvas are not seen. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [file, outFile] = process.argv.slice(2);
if (!file) { console.error('usage: node leaks.js PAGE.html [OUT.json]'); process.exit(2); }
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
  await p.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
  await p.goto('file://' + path.resolve(file)); await p.evaluate(() => localStorage.clear()); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
  const res = await p.evaluate(async () => {
    const $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', num = s => { s = s.replace(/[⁻−–]/g, '-').replace(/,/g, '');
      const m = /^(-?\d*\.?\d+)\s*(?:×\s*10\s*(-?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹-]+))?$/.exec(s.trim()); if (!m) return NaN;
      const e = m[2] ? +m[2].split('').map(c => SUP.includes(c) ? SUP.indexOf(c) : c).join('') : 0; return +m[1] * Math.pow(10, e); };
    const grab = d => { const t = d.innerText + ' ' + $$('svg text', d).map(x => x.textContent).join(' ');
      return (t.match(/[−–-]?\d[\d,]*\.?\d*(?:\s*×\s*10[⁻−-]?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g) || []).map(x => [num(x), x.trim()]).filter(x => isFinite(x[0])); };
    document.querySelector('#segLayout [data-l=all]') && document.querySelector('#segLayout [data-l=all]').click(); await wait(300);
    const shown = [];
    for (const d of $$('#s-read [data-sim]')) { const det = d.closest('details'); if (det) det.open = true; await wait(50);
      const name = d.dataset.sim, seen = new Map(), note = (how) => grab(d).forEach(([v, s]) => { const k = v + ''; if (!seen.has(k)) seen.set(k, [v, s, how]); });
      note('as it opens');
      for (const bt of $$('.seg button, .ctl .btn, .ctl button', d)) { if (!bt.isConnected || bt.disabled) continue; bt.click(); await wait(30); note('after ' + bt.textContent.trim().slice(0, 30)); }
      for (const s of $$('select', d)) for (const o of [...s.options]) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(30); note('with ' + o.textContent.trim().slice(0, 30)); }
      for (const r of $$('input[type=range]', d)) { const lo = +r.min, hi = +r.max, st = +r.step || (hi - lo) / 100;
        const vals = [lo, hi, (lo + hi) / 2, lo + (hi - lo) / 4, lo + 3 * (hi - lo) / 4, lo + st, hi - st];
        for (const v of vals) { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); await wait(30); note('slider at ' + r.value); } }
      for (const bt of $$('button', d)) { if (!bt.isConnected || bt.disabled || bt.closest('.ctl, .seg')) continue; bt.click(); await wait(30); note('after ' + bt.textContent.trim().slice(0, 30)); }
      shown.push({ sim: name, values: [...seen.values()] }); }
    /* the lesson's number answers: missions cases, and activities whose own data names their answers */
    const tasks = []; const M = LIVE.missions;
    for (const k of M.order) { const t = M.tabs[k];
      (t.cases || []).forEach(c => c.nums.forEach((n, j) => tasks.push({ where: `${t.title} · ${c.id}${c.nums.length > 1 ? ' task ' + (j + 1) : ''}`, kind: 'case', ans: n.ans, tol: n.tol, unit: n.unit, q: n.q.replace(/<[^>]+>/g, ''), ev: c.ev.replace(/<[^>]+>/g, ' ') })));
      const own = (window.MISSIONS || {})[k]; if (t.act && own && Array.isArray(own.tasks)) own.tasks.forEach((x, j) => tasks.push({ where: `${t.title} · activity task ${j + 1}`, kind: 'activity', ans: x.ans, tol: x.tol, unit: x.unit, q: String(x.q || '').replace(/<[^>]+>/g, '') })); }
    const text = document.querySelector('#s-read article').innerText;
    return { shown, tasks, text };
  });
  await b.close();
  const sig = a => { const s = Math.abs(a).toPrecision(6).replace(/e.*$/, '').replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };
  const out = [];
  for (const t of res.tasks) {
    if (!isFinite(t.ans) || (Math.abs(t.ans) < 10 && Number.isInteger(t.ans))) continue;
    const tol = Math.max(t.tol || 0, Math.abs(t.ans) * .005);
    const hits = [];
    /* shown: the model's number is the answer to the digits it shows (2.40 is not 2.392), and the answer would be accepted */
    const half = s => { const m = /\.(\d+)/.exec(s.replace(/×.*$/, '')); return 0.5 * Math.pow(10, -(m ? m[1].length : 0)); };
    for (const m of res.shown) for (const [v, s, how] of m.values) if (Math.abs(v - t.ans) <= tol && Math.abs(v - t.ans) <= half(s) * (s.includes('×') ? Math.abs(v) : 1)) hits.push({ sim: m.sim, shown: s, how });
    if (!hits.length) continue;
    const toModel = /\bmodel\b|\bread\b|\bchoose\b.*\bin the\b|\buse the\b.*\b(model|table|chart|graph|curve)\b/i.test(t.q);
    const digits = Math.max(...hits.map(h => sig(+h.shown.replace(/[^\d.]/g, '') || 0)));
    const cls = toModel ? 'read off the model' : digits >= 3 ? 'give-away' : 'coincidence';
    out.push({ task: t.where, answer: t.ans, unit: t.unit, prompt: t.q.slice(0, 220), class: cls, shownBy: [...new Map(hits.map(h => [h.sim + h.shown, h])).values()].slice(0, 4) });
  }
  const n = { 'read off the model': 0, 'give-away': 0, 'coincidence': 0 }; out.forEach(o => n[o.class]++);
  const answers = res.tasks.filter(t => isFinite(t.ans) && !(Math.abs(t.ans) < 10 && Number.isInteger(t.ans))).length;
  console.log(`${path.basename(file)}: ${res.shown.length} models driven, ${res.shown.reduce((a, m) => a + m.values.length, 0)} distinct numbers shown; ${answers} number answers checked; ${out.length} shown by a model: `
    + `${n['read off the model']} read off the model, ${n['give-away']} give-away, ${n['coincidence']} coincidence`);
  out.forEach(o => console.log(`  ${o.class.padEnd(18)} ${o.task}: ${o.answer} ${o.unit} | shown by ${o.shownBy.map(h => `${h.sim} "${h.shown}" ${h.how}`).join('; ')}\n      ${o.prompt}`));
  if (outFile) fs.writeFileSync(outFile, JSON.stringify({ page: path.basename(file), models: res.shown.length, answers, found: out }, null, 1));
})().catch(e => { console.error('FAILED', e.stack.slice(0, 600)); process.exit(1); });
