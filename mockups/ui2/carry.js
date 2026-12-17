/* Saved work carries over: answers given on the published pages show on the new page, and the old keys stay.
     node carry.js UNIT LESSON OLD_DIR NEW_DIR        LESSON "case" for the case file
   On the published pages (same browser storage as the new page): the agree-or-disagree rows before and after, three
   checks (the first right, the second wrong then right, the third wrong), a theme choice, the first case of the first
   mission with cases solved in full, the second case's Decide answered wrong, and the second missions tab opened last.
   Then the new page is opened and must show each of them; every old key must still be there, unchanged.
   Exit code 1 on any failure. */
const { chromium } = require('playwright');
const path = require('path');
const [unit, lesson, oldDir, newDir] = process.argv.slice(2);
if (!newDir) { console.error('usage: node carry.js UNIT LESSON OLD_DIR NEW_DIR'); process.exit(2); }
const CASE = lesson === 'case';
const OLD_R = 'file://' + path.resolve(oldDir, `reading-${unit}-${lesson}.html`), OLD_M = 'file://' + path.resolve(oldDir, CASE ? 'casefile.html' : `missions-${unit}-${lesson}.html`);
const NEW = 'file://' + path.resolve(newDir, CASE ? 'casefile.html' : `lesson-${unit}-${lesson}.html`);
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  await ctx.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
  const fails = [], done = [];
  const page = async url => { const p = await ctx.newPage(); await p.goto(url); await p.waitForTimeout(800); return p; };
  /* the lesson's data, from the new page */
  let p = await page(NEW); await p.evaluate(() => localStorage.clear());
  const LIVE = await p.evaluate(() => window.LIVE); await p.close();
  const items = Object.keys(LIVE.items).slice(0, 3), ag = LIVE.ag || [];
  /* ---- the published reading ---- */
  if (!CASE) {
    p = await page(OLD_R);
    await p.evaluate(([items, LIVEitems, nAg]) => {
      /* the book layout may split a box of rows across pages: a row is found by its statement, the first for before, the last
         for after */
      /* the statement's whole text, its markup read as HTML (entities), must begin the row's text; the kit's markup draws the
         statement's Unicode subscripts and superscripts (CaCl₂) as sub and sup elements, so those characters are read as plain */
      const SS = '₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', PL = '01234567890123456789+-';
      const T = h => { const d = document.createElement('div'); d.innerHTML = h; return [...d.textContent].map(c => { const k = SS.indexOf(c); return k < 0 ? c : PL[k]; }).join('').replace(/\u2212/g, '-').replace(/\s+/g, ' ').trim(); };
      const rows = i => [...document.querySelectorAll('.row')].filter(r => r.querySelector('.seg') && r.querySelector('p') && T(r.querySelector('p').innerHTML).startsWith(T(window.LESSON.ag[i][0])));
      const seg = (r, v) => { if (!r) return; const bs = r.querySelectorAll('.seg button'); (v ? bs[0] : bs[1]).click(); };
      for (let i = 0; i < nAg; i++) { const rs = rows(i); seg(rs[0], i % 2 === 0); seg(rs[rs.length - 1], i % 2 === 1); }
      items.forEach((id, k) => { const box = document.querySelector(`[data-item="${id}"]`), it = LIVEitems[id], ok = it.opts.findIndex(o => o[1]), no = it.opts.findIndex(o => !o[1]);
        const click = i => box.querySelector(`.opts [data-i="${i}"]`).click();
        if (k === 0) click(ok); else if (k === 1) { click(no); click(ok); } else click(no); });
      document.querySelector('#theme') && document.querySelector('#theme').click();
    }, [items, LIVE.items, ag.length]);
    await p.close();
  }
  /* ---- the published missions ---- */
  const order = LIVE.missions.order, ti = order.findIndex(k => !LIVE.missions.tabs[k].act), k = order[ti], cs = ti >= 0 ? LIVE.missions.tabs[k].cases : [];
  p = await page(OLD_M);
  if (ti >= 0) await p.evaluate(async ([ti, k, c0, c1, picks]) => {
    const w = ms => new Promise(r => setTimeout(r, ms));
    document.querySelectorAll('#mtabs button')[ti].click(); await w(150);
    document.querySelectorAll('#dots button')[0].click(); await w(150);
    const tasks = () => [...document.querySelectorAll('#tasks .task')];
    tasks().filter(t => t.querySelector('.numrow')).forEach((t, j) => { const box = t.querySelector('.sci'); const v = c0.nums[j].ans;
      if (box) { const c = box.querySelector('.sc-c'); c.value = Number(v).toExponential(); c.dispatchEvent(new Event('input', { bubbles: true })); } else t.querySelector('.numrow input').value = String(v);
      t.querySelector('.numrow button').click(); });
    await w(50);
    if (c0.pick) { const os = c0.pick.opts || picks; tasks().find(t => t.querySelector('.mbtns')).querySelectorAll('.mbtns .btn')[os.findIndex(o => o[0] === c0.pick.ans)].click(); }
    const ck = tasks().find(t => t.querySelector('.ck')); ck.querySelector(`.opts [data-i="${c0.opts.findIndex(o => o[1])}"]`).click();
    await w(50);
    if (c1) { document.querySelectorAll('#dots button')[1].click(); await w(150); const ck2 = tasks().find(t => t.querySelector('.ck')); ck2.querySelector(`.opts [data-i="${c1.opts.findIndex(o => !o[1])}"]`).click(); }
    const tabs = document.querySelectorAll('#mtabs button'); (tabs[ti + 1] || tabs[0]).click(); await w(100);
  }, [ti, k, cs[0], cs[1], LIVE.missions.tabs[k] && LIVE.missions.tabs[k].picks]);
  if (CASE) await p.evaluate(() => { const t = document.querySelector('#theme'); t && t.click(); });
  await p.close();
  const before = await (async () => { const q = await page(OLD_M); const r = await q.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('u2:')).map(k => [k, localStorage.getItem(k)]))); await q.close(); return r; })();
  /* ---- the new page ---- */
  p = await page(NEW);
  const got = await p.evaluate(([items, k, c0, c1]) => {
    const S = k => { try { return JSON.parse(localStorage.getItem('ui2:' + LIVE.id + ':' + k)); } catch (e) { return null; } };
    const chk = items.map(id => { const s = S('chk:' + id); return !!(s && s.st && s.st[0] && s.st[0].done); });
    const m0 = c0 ? S('mc:' + c0.id) : null, m1 = c1 ? S('mc:' + c1.id) : null;
    return { chk, agree: S('agree'), agree2: S('agree2'), shown: S('agShown'), m0: m0 && m0.st.map(x => x.done), m1: m1 && m1.st.map(x => [x.done, x.tries]), mk: S('mk'),
      theme: document.documentElement.dataset.theme, onPage: items.map(id => { const e = document.querySelector(`[data-check="${id}"]`); return !!(e && e.querySelector('.opt.ok')); }) };
  }, [items, k, cs[0], cs[1]]);
  const after = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('u2:')).map(k => [k, localStorage.getItem(k)])));
  await p.close(); await b.close();
  const want = (what, ok, detail) => { (ok ? done : fails).push(what + (ok ? '' : ': ' + JSON.stringify(detail).slice(0, 200))); };
  if (!CASE) {
    want('checks: the first two answered right show as solved, the third does not', JSON.stringify(got.chk) === '[true,true,false]' && JSON.stringify(got.onPage) === '[true,true,false]', got);
    want('agree or disagree before', JSON.stringify(got.agree) === JSON.stringify(ag.map((x, i) => i % 2 === 0 ? 1 : 0)), got.agree);
    want('agree or disagree after, revealed', JSON.stringify(got.agree2) === JSON.stringify(ag.map((x, i) => i % 2 === 1 ? 1 : 0)) && got.shown === true, [got.agree2, got.shown]);
  }
  if (ti >= 0) {
    want(`case ${cs[0].id}: every task solved`, Array.isArray(got.m0) && got.m0.every(Boolean), got.m0);
    if (cs[1]) want(`case ${cs[1].id}: Decide tried once, not solved`, Array.isArray(got.m1) && got.m1[got.m1.length - 1][0] === false && got.m1[got.m1.length - 1][1] === 1, got.m1);
    want('the mission last open', got.mk === (order[ti + 1] || order[0]), got.mk);
  }
  want('the theme', got.theme === 'dark', got.theme);
  want('every old key is still there, unchanged', Object.keys(before).length > 0 && Object.entries(before).every(([k, v]) => after[k] === v), Object.keys(before).filter(k => after[k] !== before[k]));
  console.log(`carry ${unit}.${lesson}: ${done.length} of ${done.length + fails.length} carried (${Object.keys(before).length} old keys)` + (fails.length ? '' : ': ' + done.join('; ')));
  fails.forEach(f => console.log('  - ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.stack.slice(0, 800)); process.exit(1); });
