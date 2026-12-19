/* Each model guard of a unit (units/<N>/guards.json), tried the way a student meets it, with fresh storage:
     node guards-test.js UNITDIR PAGE.html ... [--size WxH] [--dark] [--shots DIR]
   For each guard of the page's lesson: the model of the reading is driven to the state that shows the guarded answer (the
   guard's "show" steps: click:TEXT, select:TEXT, range:I=V, type:I=V on the I-th visible number box); the readouts the
   guard names that hold the answer must be masked (class ui2mask, not visible, the note in their place), and no other
   text of the model may show it: its text, svg text, number boxes and the text it draws into a canvas (redrawn first).
   With --shots, a picture of the model in that state, and one once the task is solved. Then the task is solved in the
   missions, as a student solves it (a case's number tasks answered in order; an activity's task list answered in order,
   with the unit's driver where its tasks need the model set first, units/<N>/drive.js loaded as check.js loads it), and the
   same readouts must show the answer again, in the canvas too. A guard whose answer is only drawn into the canvas (11.3's
   time axis) must draw "?" in its place. A readout that also shows another unsolved guard's answer stays masked; a place
   the unit's answers-shown.json lists as a coincidence for the task (a source note's "IAPWS-95") is not counted.
   A preset (guards.json "presets") is checked as written into the page. Exit code 1 on any failure. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const argv = process.argv.slice(2), opt = k => { const i = argv.indexOf(k); return i < 0 ? null : argv.splice(i, 2)[1]; };
const size = (opt('--size') || '1366x657').split('x').map(Number), shots = opt('--shots'), dark = argv.includes('--dark');
const [dir, ...pages] = argv.filter(a => a !== '--dark');
if (!dir || !pages.length) { console.error('usage: node guards-test.js UNITDIR PAGE.html ... [--size WxH] [--dark] [--shots DIR]'); process.exit(2); }
const guards = JSON.parse(fs.readFileSync(path.join(dir, 'guards.json'), 'utf8'));
/* the places the unit's list classifies as a coincidence for a guard's task (a source note's "IAPWS-95"): not a leak */
const listed = fs.existsSync(path.join(dir, 'answers-shown.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'answers-shown.json'), 'utf8')).matches : [];
const skipFor = g => listed.filter(m => m.lesson === g.lesson && m.task === g.closes && m.model === g.model && m.class === 'coincidence' && /^[a-z0-9]+(\.[\w-]+)?$/.test(m.readout)).map(m => m.readout);
/* the unit's activity drivers, as check.js loads them (the built pages do not carry them) */
const DRIVE = path.join(dir, 'drive.js'), driveJS = fs.existsSync(DRIVE) ? fs.readFileSync(DRIVE, 'utf8') : null;
const lessonOf = f => { const m = /lesson-(\d+)-(\d+)\.html$/.exec(f); return m && m[1] + '.' + m[2]; };

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const fails = []; let n = 0, nShots = 0;
  for (const file of pages) {
    const L = lessonOf(file), mine = (guards.models || []).filter(g => g.lesson === L);
    for (const p of (guards.presets || []).filter(p => p.lesson === L)) {
      const html = fs.readFileSync(file, 'utf8'), want = `<div data-sim="${p.model}"` + Object.entries(p.attrs).map(([k, v]) => ` ${k}="${v}"`).join('') + '>';
      if (!html.includes(want)) fails.push(`${L} preset ${p.model}: the page does not have ${want}`); else console.log(`${L} preset ${p.model}: written (${want})`); }
    for (const g of mine) {
      n++;
      const ctx = await b.newContext({ viewport: { width: size[0], height: size[1] }, colorScheme: dark ? 'dark' : 'light', deviceScaleFactor: 1 });
      /* the text each model draws into its canvas, as leaks.js records it (after the guard's own masking) */
      await ctx.addInitScript(`window.__drawn=[];(()=>{const P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!P)return;['fillText','strokeText'].forEach(f=>{const o=P[f];P[f]=function(t,...r){try{const d=this.canvas&&this.canvas.closest&&this.canvas.closest('[data-sim]');if(d){__drawn.push([d,String(t)]);if(__drawn.length>20000)__drawn.splice(0,10000)}}catch(e){}return o.call(this,t,...r)}})})();`);
      const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
      await pg.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
      /* fresh storage; the dark theme as check.js sets it, through the page's own saved preference */
      await pg.goto('file://' + path.resolve(file)); await pg.evaluate(d => { localStorage.clear(); if (d) localStorage.setItem('ui2:pref:theme', JSON.stringify('dark')); }, dark); await pg.goto('file://' + path.resolve(file)); await pg.waitForTimeout(600);
      if (driveJS) { await pg.evaluate(() => { window.UI2CASE = window.UI2CASE || { brief: null, plan: () => null }; }); await pg.addScriptTag({ content: driveJS }); }
      /* 1. the leaking state, masked */
      const r1 = await pg.evaluate(async (g) => {
        const $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms)), G = window.UI2GUARD;
        const go = document.querySelector('.tabs [data-go=read]'); if (go) go.click(); await wait(150);
        const A = G.fold(g.answer, g.tol, g.unit), hit = s => G.numbers(s || '').some(([v, w]) => G.match(v, w, A));
        const outs = (d) => [].concat(...g.readouts.map(r => r.ro ? $$('.ro', d).filter(x => { const l = x.querySelector(':scope > small'); return l && l.textContent.trim().startsWith(r.ro); }).map(x => x.querySelector(':scope > span')).filter(Boolean) : $$(r.sel, d)));
        const ds = $$('#s-read [data-sim="' + g.model + '"]'); const log = [];
        for (const [di, d] of ds.entries()) {
          /* its section shown as a student opens it, from the rail (a model drawn while hidden redraws once on screen) */
          const sec = d.closest('#s-read article > section'), a = sec && (document.querySelector(`.read-rail a[data-sec="${sec.id}"]`) || document.querySelector(`a[data-sec="${sec.id}"]`));
          if (a) { a.click(); await wait(500); }
          const det = d.closest('details'); if (det) det.open = true; d.scrollIntoView({ block: 'center' }); await wait(300);
          let ok = true;
          for (const a of g.show) { const k = a.slice(0, a.indexOf(':')), v = a.slice(a.indexOf(':') + 1);
            if (k === 'click') { const bt = $$('button', d).find(x => !x.disabled && (x.textContent.replace(/\s+/g, ' ').trim().startsWith(v) || (x.getAttribute('aria-label') || '') === v)); if (!bt) { ok = false; break; } bt.click(); }
            if (k === 'select') { let f = 0; for (const s of $$('select', d)) for (const o of s.options) if (!f && o.textContent.trim().startsWith(v)) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); f = 1; } if (!f) { ok = false; break; } }
            if (k === 'range' || k === 'type') { const [i, val] = v.split('='); const box = (k === 'range' ? $$('input[type=range]', d) : $$('input[type=number], input[type=text]', d).filter(x => x.offsetParent && !x.disabled))[+i];
              if (!box) { ok = false; break; } box.value = val; box.dispatchEvent(new Event('input', { bubbles: true })); box.dispatchEvent(new Event('change', { bubbles: true })); }
            await wait(120); }
          if (!ok) { log.push(`instance ${di}: a step does not apply`); continue; }
          await wait(200);
          const holds = outs(d).filter(e => hit(e.textContent));
          window.__drawn = []; if (window.U2 && U2.kickAll) U2.kickAll(); await wait(400);
          const drawn = [...new Set(window.__drawn.filter(x => x[0] === d).map(x => x[1]))], qs = drawn.filter(t => /\?/.test(t));
          /* a guard whose answer is only drawn into the canvas (11.3's time axis): its labels drawn with "?" */
          if (!holds.length && !qs.length) { log.push(`instance ${di}: no guarded readout holds the answer, no canvas label masked`); continue; }
          const masked = holds.filter(e => e.classList.contains('ui2mask') && getComputedStyle(e).visibility === 'hidden' && getComputedStyle(e, '::after').content.includes(e.dataset.ui2note));
          /* what the student sees of the model: its visible text, its drawing's text and its number boxes; the boxes a
             student typed the values into are their own */
          const typed = new Set(g.show.filter(a => a.startsWith('type:')).map(a => a.split('=')[1]));
          let inner = d.innerText; for (const e of g.skip.flatMap(sel => $$(sel, d))) inner = inner.split(e.innerText).join(' ');
          const seen = [inner, ...drawn, ...$$('svg text', d).filter(x => !x.closest('.ui2mask')).map(x => x.textContent), ...$$('input[type=number], input[type=text]', d).filter(x => x.offsetParent && !typed.has(x.value)).map(x => x.value)].join(' ');
          d.dataset.gtest = '1';
          /* the note names the task where that fits on one line of the readout, else it is short and the name is its tooltip */
          const fit = e => { const box = e.closest('.ro') || e.parentElement, c = getComputedStyle(box), pr = document.createElement('span');
            pr.style.cssText = 'position:absolute;left:-9999px;top:0;white-space:nowrap;font:600 13px/1.35 var(--display,system-ui,sans-serif)'; pr.textContent = e.title; document.body.appendChild(pr);
            const w = pr.getBoundingClientRect().width; pr.remove(); return w <= box.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
          const tip = holds.length ? holds[0].title || '' : '', fits = holds.length ? fit(holds[0]) : false;
          return { di, holds: holds.length, masked: masked.length, note: holds.length ? holds[0].dataset.ui2note || '' : '', tip, fits, qs: qs.slice(0, 3), visible: hit(seen), drawn: drawn.length, drawnHit: drawn.filter(t => hit(t)), texts: holds.map(e => e.textContent.trim().slice(0, 40)), log };
        }
        return { log };
      }, { ...g, skip: skipFor(g) });
      if (r1.di == null) { fails.push(`${L} ${g.id}: the leaking state was not reached (${r1.log.join('; ')})`); await ctx.close(); continue; }
      if (r1.masked !== r1.holds) fails.push(`${L} ${g.id}: ${r1.holds - r1.masked} of ${r1.holds} readouts holding the answer are not masked`);
      /* the note names the task (guard.js): its tooltip names it, and the note is that name where it fits, else the short note */
      if (r1.holds && !/^Solve .+, (task|case) \d+ first$/.test(r1.tip)) fails.push(`${L} ${g.id}: the note's tooltip "${r1.tip}" does not name the task`);
      else if (r1.holds && g.note) { if (r1.note !== g.note) fails.push(`${L} ${g.id}: the note "${r1.note}" is not the guard's own note "${g.note}"`); }
      else if (r1.holds && (r1.fits ? r1.note !== r1.tip : r1.note !== 'Solve the mission first')) fails.push(`${L} ${g.id}: the note "${r1.note}" ${r1.fits ? 'is not the name, which fits' : 'is not the short note, the name does not fit'}`);
      if (r1.visible) fails.push(`${L} ${g.id}: the model still shows the answer elsewhere${r1.drawnHit.length ? ' (drawn: ' + r1.drawnHit.join(', ') + ')' : ''}`);
      if (shots) { const el = await pg.$('[data-gtest="1"]'); await el.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300);
        fs.mkdirSync(shots, { recursive: true }); await el.screenshot({ path: path.join(shots, `${g.id}${dark ? '-dark' : ''}-${size.join('x')}.png`) }); nShots++; }
      /* 2. solve the task as a student does, then the readouts show again */
      const r2 = await pg.evaluate(async (g) => {
        const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms)), G = window.UI2GUARD;
        const go = $('.tabs [data-go=mission]'); if (go) go.click(); await wait(150);
        const M = LIVE.missions; let k = null, ci = -1;
        if (g.task.case) for (const t of M.order) { const j = (M.tabs[t].cases || []).findIndex(c => c.id === g.task.case); if (j >= 0) { k = t; ci = j; break; } }
        if (g.task.case) {
          if (!k) return 'no case ' + g.task.case;
          $(`#mPick [data-m="${k}"]`).click(); await wait(100); $(`.cpath [data-case="${ci}"]`).click(); await wait(150);
          const c = M.tabs[k].cases[ci], host = $('#cTasks');
          for (let j = 0; j <= g.task.num; j++) { const t = c.nums[j], f = $('form.ans', host); if (!f) return 'no answer box for task ' + (j + 1);
            if (t.sci) { $('.sc-c', host).value = Number(t.ans).toExponential(); $('.sc-e', host).value = ''; } else $('.field input', host).value = String(t.sig && t.stext ? t.stext : t.ans);
            f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); await wait(120);
            if (!$('.fb.ok', host) && !$('.partdone', host)) return 'task ' + (j + 1) + ' of ' + c.id + ' was not accepted';
            if (j < g.task.num) { const nx = $('[data-next]', host); if (nx) nx.click(); await wait(120); } }
        } else {
          /* the activity whose task list keeps its solved tasks under g.task.act */
          let host = null;
          for (const t of M.order.filter(t => M.tabs[t].act)) { $(`#mPick [data-m="${t}"]`).click(); await wait(250); const h = $('#mCases .acthost');
            if (h && (window.MISSIONS || {})[t] && h.innerHTML.length) { const before = JSON.stringify(U2.store.get(g.task.act, null)); k = t; host = h;
              const A = (window.UI2ACT || {}).tasks, D = (window.UI2DRIVE || {})[t], ts = window.MISSIONS[t].tasks;
              const T = { tick: (ms = 60) => wait(ms), host, k: t, done: () => 0, fail: () => {}, step: () => {},
                button: (root, label) => $$('button', root).find(b => b.textContent.trim() === label || b.getAttribute('aria-label') === label),
                click: async (root, label) => { const b = T.button(root, label); if (b && !b.disabled) b.click(); await wait(60); return !!b; } };
              if (!A || !Array.isArray(ts)) continue;
              for (let j = 0; j < ts.length; j++) { const el = $$(A.tasks, host)[j]; if (!el) break;
                if (D && D.prep) await D.prep(host, ts[j], j, T);
                const i = $(A.input, el); if (!i) break; i.value = String(+(+ts[j].ans).toPrecision(6)); i.dispatchEvent(new Event('input', { bubbles: true }));
                const bt = [...el.querySelectorAll('button')].find(x => /^Check/.test(x.textContent.trim())); if (bt) bt.click(); await wait(150);
                const s = U2.store.get(g.task.act, []); if (Array.isArray(s) && s.includes(g.task.i)) break; }
              if (JSON.stringify(U2.store.get(g.task.act, null)) !== before) break; } }
          const s = U2.store.get(g.task.act, []); if (!(Array.isArray(s) && s.includes(g.task.i))) return 'activity task ' + (g.task.i + 1) + ' (' + g.task.act + ') was not solved';
        }
        const rd = $('.tabs [data-go=read]'); if (rd) rd.click(); await wait(250);
        const d = $('[data-gtest="1"]'), sec = d.closest('#s-read article > section'), a = sec && (document.querySelector(`.read-rail a[data-sec="${sec.id}"]`) || document.querySelector(`a[data-sec="${sec.id}"]`));
        if (a) { a.click(); await wait(500); } d.scrollIntoView({ block: 'center' }); await wait(300);
        const A = G.fold(g.answer, g.tol, g.unit), hit = s => G.numbers(s || '').some(([v, w]) => G.match(v, w, A));
        /* the readouts holding this answer are not masked (another guard of the same model may still mask its own) */
        const outs = [].concat(...g.readouts.map(r => r.ro ? $$('.ro', d).filter(x => { const l = x.querySelector(':scope > small'); return l && l.textContent.trim().startsWith(r.ro); }).map(x => x.querySelector(':scope > span')).filter(Boolean) : $$(r.sel, d)));
        /* a readout that also shows the answer of another guard of this model, whose task is not solved yet, stays masked */
        const other = e => g.others.some(o => { const B = G.fold(o.answer, o.tol, o.unit); return G.numbers(e.textContent).some(([v, w]) => G.match(v, w, B)); });
        const still = outs.filter(e => e.classList.contains('ui2mask') && hit(e.textContent)), masked = still.filter(e => !other(e)).length;
        window.__drawn = []; if (window.U2 && U2.kickAll) U2.kickAll(); await wait(400);
        const drawn = [...new Set(window.__drawn.filter(x => x[0] === d).map(x => x[1]))].join(' ');
        return { masked, kept: still.length - masked, others: $$('.ui2mask', d).length - still.length, shown: hit(d.innerText + ' ' + drawn + ' ' + $$('input[type=number], input[type=text]', d).map(x => x.value).join(' ')) };
      }, { ...g, others: mine.filter(o => o.model === g.model && o.closes !== g.closes && !(o.task.case && o.task.case === g.task.case && o.task.num <= g.task.num)) });
      if (shots && typeof r2 !== 'string') { const el = await pg.$('[data-gtest="1"]'); await el.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300);
        await el.screenshot({ path: path.join(shots, `${g.id}${dark ? '-dark' : ''}-${size.join('x')}-solved.png`) }); nShots++; }
      if (typeof r2 === 'string') fails.push(`${L} ${g.id}: ${r2}`);
      else { if (r2.masked) fails.push(`${L} ${g.id}: ${r2.masked} readouts are still masked after the task is solved`); if (!r2.shown) fails.push(`${L} ${g.id}: the answer is not shown again after the task is solved`); }
      if (errs.length) fails.push(`${L} ${g.id}: script errors: ${errs.slice(0, 2).join(' | ')}`);
      console.log(`${L} ${g.id} (${g.model}, instance ${r1.di}): ${r1.masked} of ${r1.holds} masked ("${r1.note}"${r1.tip && r1.tip !== r1.note ? `, tooltip "${r1.tip}"` : ''})${r1.qs.length ? ', canvas labels masked: ' + r1.qs.join(' | ') : ''}, elsewhere ${r1.visible ? 'SHOWN' : 'not shown'} (text, svg, boxes, ${r1.drawn} canvas labels); after solving: ${typeof r2 === 'string' ? r2 : (r2.masked ? r2.masked + ' still masked' : 'its masks gone') + (r2.kept ? ` (${r2.kept} also shows the answer of another unsolved task, still masked)` : '') + (r2.others ? ` (${r2.others} other readouts masked by another unsolved guard)` : '') + ', answer ' + (r2.shown ? 'shown' : 'NOT shown')}`);
      await ctx.close();
    }
  }
  await b.close();
  console.log(`guards test at ${size.join('x')}${dark ? ' dark' : ''}: ${n} guards, ${nShots} pictures, ${fails.length} failures`);
  fails.forEach(f => console.log('  FAIL ' + f));
  if (fails.length) process.exit(1);
})().catch(e => { console.error('FAILED', e.stack.slice(0, 800)); process.exit(1); });
