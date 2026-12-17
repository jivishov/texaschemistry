/* Feedback comparison: the same input on the published page and on the new page must give the same verdict and the
   same message.
     node compare.js UNIT LESSON OLD_DIR NEW_DIR [OUT.json]
       OLD_DIR   the folder with the published (or kit-built) reading-N-L.html and missions-N-L.html
       NEW_DIR   the folder with lesson-N-L.html
   What is entered, on both pages:
     worked examples   every answer field: each value of its named wrong paths, each wrong value the lesson's tests list, a
                       stray value no path explains, then the answer (with two or more fields, one field at a time, the
                       others right); every option of a choice field
     checks            every option of every check of the reading
     missions          every number task of every case (wrong paths, listed wrong values, a stray value, the answer),
                       every option of the "name the idea" task, every option of the Decide task
     activities        the text the activity draws at first; a stray value in each of its answer boxes; the answers its
                       own data names; for an activity without answer boxes, its buttons pressed one after another, with
                       the text it draws after each press
   Math.random is seeded the same way on both pages, so an activity that shuffles shuffles alike.
   A message is compared as text, without the verdict word in front ("Not yet.", "Correct.", a check mark), which each
   design writes its own way; the verdict itself (right or not) is compared separately. Known differences of the new
   design, not counted: a hint is shown on request or after a second wrong try (the published reading shows it after
   any wrong try); the new answer boxes accept thousands separators.
   Exit code 1 on any difference. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [unit, lesson, oldDir, newDir, outFile] = process.argv.slice(2);
if (!newDir) { console.error('usage: node compare.js UNIT LESSON OLD_DIR NEW_DIR [OUT.json]'); process.exit(2); }
/* LESSON "case": the case file, published casefile.html against the new casefile.html (no reading) */
const CASE = lesson === 'case';
const OLD_R = 'file://' + path.resolve(oldDir, `reading-${unit}-${lesson}.html`), OLD_M = 'file://' + path.resolve(oldDir, CASE ? 'casefile.html' : `missions-${unit}-${lesson}.html`);
const NEW = 'file://' + path.resolve(newDir, CASE ? 'casefile.html' : `lesson-${unit}-${lesson}.html`);
const SEED = `(()=>{let s=20261217;Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}})();`;

/* in both pages: plain text of an element, without the verdict word and without labels the new design adds */
const HELP = `window.__norm=t=>String(t||'').replace(/\\u00a0/g,' ').replace(/\\s+/g,' ').trim().replace(/^[✓✗]\\s*/,'').replace(/^(Correct\\.|Not yet\\.)\\s*/,'').replace(/^[✓✗]\\s*/,'').trim();
window.__txt=(e,drop)=>{if(!e)return '';const c=e.cloneNode(true);
  /* an icon button (adapter.js, .icb) reads as its word, as its own textContent does; a copy would read only its icon */
  const ob=[...e.querySelectorAll('button.icb')],cb=[...c.querySelectorAll('button.icb')];cb.forEach((x,i)=>{x.textContent=ob[i].textContent});
  (drop||[]).forEach(s=>c.querySelectorAll(s).forEach(x=>x.remove()));return __norm(c.textContent)};
window.__set=(inp,v)=>{inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
window.__wait=ms=>new Promise(r=>setTimeout(r,ms));`;

const out = { lesson: `${unit}.${lesson}`, compared: { we: 0, checks: 0, nums: 0, picks: 0, decide: 0, acts: 0, actSteps: 0 }, diffs: [] };
const diff = (where, a, b) => out.diffs.push({ where, old: a, new: b });
const same = (where, o, n) => { if (!o || !n) { diff(where, o, n); return; } if (o.ok !== n.ok || o.msg !== n.msg) diff(where, o, n); };

/* the values to enter in a number field: named wrong paths, listed wrong values, a stray value, the answer last */
function values(f, slipOf) {
  const vs = [], tol = f.tol != null ? f.tol : Math.abs(f.ans) * (f.rel || .005);
  for (const [v] of f.wrong || []) vs.push(['wrong path', v]);
  for (const v of f.vals || []) vs.push(['listed wrong value', v]);
  for (const k of [1.37, 2.9, .31, 7.3]) { const v = +(f.ans * k + (f.sci ? 0 : .777)).toPrecision(6); if (Math.abs(v - f.ans) > tol * 2 && !vs.some(x => x[1] === v)) { vs.push(['stray value', v]); break; } }
  vs.push(['answer', f.ans]);
  /* Unit 1: an answer that must have f.sig significant figures. The value with all its digits (above) is right in value and
     wrong in figures; then one figure too many, and the rounded answer the example gives, entered as written */
  if (f.sig && f.stext) { const t = f.stext; vs.push(['one figure too many', { raw: t.includes('.') ? t + '0' : t + '.0' }], ['rounded answer', { raw: t }]); }
  return vs;
}
const fmt = (v, sci) => v && v.raw != null ? v.raw : sci ? Number(v).toExponential() : String(+Number(v).toPrecision(12));

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctxOld = await b.newContext({ viewport: { width: 1366, height: 900 } }), ctxNew = await b.newContext({ viewport: { width: 1366, height: 900 } });
  for (const c of [ctxOld, ctxNew]) { await c.addInitScript(SEED); await c.addInitScript(HELP); await c.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' })); }
  const errs = [];
  const open = async (ctx, url, tag) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(tag + ': ' + e.message.slice(0, 160))); await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.goto(url); await p.waitForTimeout(800); return p; };
  const nw = await open(ctxNew, NEW, 'new');
  const LIVE = await nw.evaluate(() => window.LIVE);

  /* activity text leaves out a 3D view's scale bar (.v3scale, hidden from screen readers): it picks its length from the size
     the model is drawn at, which differs between the two layouts */
  /* ---------------- worked examples ---------------- */
  const orR = CASE ? null : await open(ctxOld, OLD_R, 'old reading');
  for (const [id, w] of CASE ? [] : Object.entries(LIVE.we)) {
    if (w.kind !== 'practice') continue;
    const parts = w.type === 'multi' ? w.parts : [w];
    /* the steps: for part j, its values with the other fields right; on the new page parts are entered in turn */
    for (let j = 0; j < parts.length; j++) {
      const p = parts[j];
      const tries = p.type === 'sel' ? [...p.opts.filter(o => o[0] !== 'ok').map(o => ['option', o[0]]), ['answer', 'ok']] : values(p);
      for (const [kind, v] of tries) {
        const where = `worked example ${id}${parts.length > 1 ? ' part ' + (j + 1) : ''} ${kind} ${v}`;
        const o = await orR.evaluate(async ([id, parts, j, v, fmtSrc]) => {
          const fmt = eval(fmtSrc), we = document.getElementById(id), fs = [...we.querySelectorAll('input.wein, select.wesel')];
          fs.forEach((f, k) => { const p = parts[k], val = k === j ? v : (p.type === 'sel' ? 'ok' : p.sig && p.stext ? { raw: p.stext } : p.ans);
            if (f.tagName === 'SELECT') { f.value = p.type === 'sel' && val !== 'ok' ? [...f.options].find(op => (op.getAttribute('value') ?? op.textContent.trim()) === val).value : 'ok'; return; }
            const box = f.previousElementSibling && f.previousElementSibling.classList.contains('sci') ? f.previousElementSibling : null;
            if (box) { __set(box.querySelector('.sc-c'), fmt(val, true)); __set(box.querySelector('.sc-e'), ''); } else __set(f, fmt(val, false)); });
          /* each input from the state of a fresh page: the message the page wrote at load (Unit 9's kit hook leaves an earlier
             wrong path's message in place when a later wrong answer matches none) */
          const m0 = we.querySelector('.wemsg'); if (m0) { if (m0.__base == null) m0.__base = m0.textContent; m0.textContent = m0.__base; }
          we.querySelector('.wechk').click(); await __wait(40);
          /* the message shown: the kit's own, or one a unit's code adds after it (Unit 1's significant-figure check hides the
             kit's and shows its own) */
          const m = [...we.querySelectorAll('.wemsg')].find(x => !x.hidden);
          if (m) return { ok: false, msg: __norm(m.textContent) };
          return { ok: true, msg: __norm([...we.querySelectorAll('.wex:not(.wemsg)')].filter(x => !x.hidden).map(x => x.textContent).join(' ')) };
        }, [id, parts, j, v, fmt.toString()]);
        const n = await nw.evaluate(async ([id, j, v, isSel, sci, fmtSrc]) => {
          const fmt = eval(fmtSrc), root = [...document.querySelectorAll('[data-we]')].find(r => r.dataset.we.split(',').includes(id));
          const sec = root.closest('section'); if (sec.hidden) { const a = document.querySelector(`a[data-sec="${sec.id}"]`); a && a.click(); await __wait(30); }
          const k = root.dataset.we.split(',').indexOf(id), tab = root.querySelectorAll('[role=tab]')[k]; if (tab) tab.click();
          const host = root.querySelectorAll('.tasksin')[k];
          if (isSel) { const opts = [...host.querySelectorAll('.opt')], b = opts.find(x => x.dataset.k == v); if (!b) return null; b.click(); await __wait(30);
            const ok = host.querySelector('.opt.ok') || (v === -1); const shown = host.querySelectorAll('.opt')[+v];
            if (shown && shown.classList.contains('ok')) return { ok: true, msg: __txt(shown.querySelector('small'), ['.akey']) };
            if (shown && shown.classList.contains('bad')) return { ok: false, msg: __txt(shown.querySelector('small')) };
            return { ok: true, msg: '' }; }
          const form = host.querySelector('form.ans'); if (!form) return null;
          if (sci) { __set(host.querySelector('.sc-c'), fmt(v, true)); __set(host.querySelector('.sc-e'), ''); } else __set(host.querySelector('.field input'), fmt(v, false));
          form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); await __wait(30);
          const fb = host.querySelector('.fb'); if (fb) return { ok: fb.classList.contains('ok'), msg: __txt(fb, ['.akey']) };
          return { ok: !!host.querySelector('.partdone'), msg: '' };
        }, [id, j, p.type === 'sel' ? p.opts.findIndex(o => o[0] === v) : v, p.type === 'sel', !!p.sci, fmt.toString()]);
        out.compared.we++;
        /* a right answer to a part before the last: the published page, with every field right, shows the worked answer;
           the new page opens the next part, whose right answer shows it. Only the verdict is compared here */
        if (kind === 'answer' && j < parts.length - 1) { if (!o || !n || o.ok !== n.ok) diff(where, o, n); }
        else same(where, o, n);
      }
    }
  }

  /* ---------------- worked examples whose task is a model of the lesson's own (6.2's coefficient boxes) ----------------
     the same entries in its boxes on both pages, then its own Check: the verdict class and the model's whole text compared.
     The entries: all blank, all 1, all 2, a 0, a letter; where the published page has a judge (U2.rxn.compare) its answer,
     found by trying 1 to 9 in each box, then the answer doubled and the answer with its first box one more */
  for (const [id, w] of CASE ? [] : Object.entries(LIVE.we)) {
    if (w.kind !== 'model') continue;
    const nb = await orR.evaluate(id => document.getElementById(id).querySelectorAll('[data-sim] input').length, id);
    const ans = await orR.evaluate(([eq, n]) => { if (!eq || !window.U2 || !U2.rxn || n > 5) return null; const v = Array(n).fill(1);
      for (let t = 0; t < 9 ** n; t++) { let x = t; for (let k = 0; k < n; k++) { v[k] = x % 9 + 1; x = Math.floor(x / 9); }
        if (U2.rxn.compare(eq, v.map(String)).kind === 'ok') return v.map(String); } return null; }, [w.sim['data-eq'], nb]);
    const sets = [Array(nb).fill(''), Array(nb).fill('1'), Array(nb).fill('2'), ['0', ...Array(nb - 1).fill('1')], Array(nb).fill('x')];
    if (ans) sets.push(ans.map(a => String(2 * a)), ans.map((a, k) => k ? a : String(+a + 1)), ans);
    else diff(`worked example ${id}: no answer found by the published page's judge`, null, null);
    for (const vs of sets) {
      const run = (page, isNew) => page.evaluate(async ([id, vs, isNew]) => {
        let root;
        if (isNew) { const r = [...document.querySelectorAll('[data-we]')].find(r => r.dataset.we.split(',').includes(id));
          const sec = r.closest('section'); if (sec.hidden) { const a = document.querySelector(`a[data-sec="${sec.id}"]`); a && a.click(); await __wait(30); }
          const k = r.dataset.we.split(',').indexOf(id), tab = r.querySelectorAll('[role=tab]')[k]; if (tab) tab.click();
          root = r.querySelectorAll('.tasksin')[k].querySelector('[data-sim]'); }
        else root = document.getElementById(id).querySelector('[data-sim]');
        if (!root) return null;
        const ins = [...root.querySelectorAll('input')]; if (ins.length !== vs.length) return { ok: false, msg: ins.length + ' boxes' };
        ins.forEach((f, k) => __set(f, vs[k]));
        const b = [...root.querySelectorAll('button')].find(x => /check/i.test(x.textContent)); if (!b) return null; b.click(); await __wait(30);
        const say = root.querySelector('.say');
        return { ok: !!(say && say.classList.contains('ok')), msg: say ? say.className + ' | ' + __norm(say.textContent) : '', all: __norm(root.textContent) };
      }, [id, vs, isNew]);
      const o = await run(orR, false), n = await run(nw, true);
      out.compared.we++;
      if (!o || !n || o.ok !== n.ok || o.msg !== n.msg || o.all !== n.all) diff(`worked example ${id} model, boxes ${JSON.stringify(vs)}`, o, n);
    }
  }

  /* ---------------- checks of the reading ---------------- */
  for (const [id, it] of CASE ? [] : Object.entries(LIVE.items)) {
    const order = (len, k) => [...Array(len).keys()].map(i => (i + k) % len), sh = order(it.opts.length, +id.split('-r')[1]);
    const wrongFirst = [...it.opts.keys()].sort((a, b) => it.opts[a][1] - it.opts[b][1]);
    for (const i of wrongFirst) {
      const o = await orR.evaluate(async ([id, i]) => { const box = document.querySelector(`[data-item="${id}"]`); const b = box && box.querySelector(`.opts [data-i="${i}"]`); if (!b) return null; b.click(); await __wait(20);
        const fb = box.querySelector('.fb'); return { ok: fb.classList.contains('ok'), msg: __norm(fb.textContent) }; }, [id, i]);
      const n = await nw.evaluate(async ([id, k]) => { const el = document.querySelector(`[data-check="${id}"]`); const sec = el.closest('section'); if (sec.hidden) { const a = document.querySelector(`a[data-sec="${sec.id}"]`); a && a.click(); await __wait(20); }
        const b = el.querySelector(`.opt[data-k="${k}"]`); if (!b) return null; b.click(); await __wait(20); const s = el.querySelector(`.opt[data-k="${k}"]`);
        return { ok: s.classList.contains('ok'), msg: __txt(s.querySelector('small')) }; }, [id, sh.indexOf(i)]);
      out.compared.checks++; same(`check ${id} option ${i}`, o, n);
    }
  }
  if (orR) await orR.close();

  /* ---------------- missions ---------------- */
  const om = await open(ctxOld, OLD_M, 'old missions');
  const order = LIVE.missions.order;
  for (let ti = 0; ti < order.length; ti++) {
    const k = order[ti], m = LIVE.missions.tabs[k];
    await om.evaluate(ti => document.querySelectorAll('#mtabs button')[ti].click(), ti); await om.waitForTimeout(200);
    await nw.evaluate(k => { const t = document.querySelector('.tabs [data-go=mission]'); if (t) t.click(); document.querySelector(`#mPick [data-m="${k}"]`).click(); }, k); await nw.waitForTimeout(200);
    if (m.act) { await activity(k, m); continue; }
    for (let ci = 0; ci < m.cases.length; ci++) {
      const c = m.cases[ci];
      await om.evaluate(ci => document.querySelectorAll('#dots button')[ci].click(), ci); await om.waitForTimeout(100);
      await nw.evaluate(ci => document.querySelector(`.cpath [data-case="${ci}"]`).click(), ci); await nw.waitForTimeout(100);
      /* the case's evidence draws the same pictures: models mounted by the lesson's own code (a canvas or an svg each) */
      await om.waitForTimeout(250); await nw.waitForTimeout(250);
      const drawn = await Promise.all([om.evaluate(() => { const e = document.querySelector('#mbody .ev'); return e ? e.querySelectorAll('canvas, svg').length : -1; }),
        nw.evaluate(() => { const e = document.querySelector('#mCases .casecard'); return e ? [...e.querySelectorAll('canvas, svg')].filter(x => !x.closest('.kick, details.how, .ic')).length : -1; })]);
      out.compared.drawn = (out.compared.drawn || 0) + Math.max(drawn[0], 0);
      if (drawn[0] !== drawn[1]) diff(`mission ${k} case ${c.id}: drawings in the evidence (canvas and svg)`, drawn[0], drawn[1]);
      const next = () => nw.evaluate(() => { const b = document.querySelector('#cTasks [data-next]'); b && b.click(); });
      for (let ni = 0; ni < c.nums.length; ni++) {
        for (const [kind, v] of values(c.nums[ni])) {
          const where = `mission ${k} case ${c.id} number task ${ni + 1} ${kind} ${v}`;
          const o = await om.evaluate(async ([ni, v, sci, fmtSrc]) => { const fmt = eval(fmtSrc), t = [...document.querySelectorAll('#tasks .task')].filter(t => t.querySelector('.numrow'))[ni];
            const box = t.querySelector('.sci'); if (box) { __set(box.querySelector('.sc-c'), fmt(v, true)); __set(box.querySelector('.sc-e'), ''); } else __set(t.querySelector('.numrow input'), fmt(v, false));
            t.querySelector('.numrow button').click(); await __wait(40); const fb = t.querySelector('.fbx'); return { ok: fb.classList.contains('ok'), msg: __norm(fb.textContent) }; }, [ni, v, !!c.nums[ni].sci, fmt.toString()]);
          const n = await nw.evaluate(async ([v, sci, fmtSrc]) => { const fmt = eval(fmtSrc), host = document.querySelector('#cTasks'), form = host.querySelector('form.ans'); if (!form) return null;
            if (sci) { __set(host.querySelector('.sc-c'), fmt(v, true)); __set(host.querySelector('.sc-e'), ''); } else __set(host.querySelector('.field input'), fmt(v, false));
            form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); await __wait(30); const fb = host.querySelector('.fb'); return fb ? { ok: fb.classList.contains('ok'), msg: __txt(fb) } : null; }, [v, !!c.nums[ni].sci, fmt.toString()]);
          out.compared.nums++; same(where, o, n);
        }
        await next();
      }
      if (c.pick) {
        const os = c.pick.opts || m.picks, idx = [...os.keys()].sort((a, b) => (os[a][0] === c.pick.ans) - (os[b][0] === c.pick.ans));
        for (const i of idx) {
          const o = await om.evaluate(async i => { const t = [...document.querySelectorAll('#tasks .task')].find(t => t.querySelector('.mbtns')); const b = t.querySelectorAll('.mbtns .btn')[i]; b.click(); await __wait(30);
            const fb = t.querySelector('.fbx'); return { ok: fb.classList.contains('ok'), msg: __norm(fb.textContent) }; }, i);
          const n = await nw.evaluate(async i => { const b = document.querySelector(`#cTasks .opt[data-k="${i}"]`); if (!b) return null; b.click(); await __wait(20); const s = document.querySelector(`#cTasks .opt[data-k="${i}"]`);
            return { ok: s.classList.contains('ok'), msg: __txt(s.querySelector('small')) }; }, i);
          out.compared.picks++; same(`mission ${k} case ${c.id} pick option ${os[i][0]}`, o, n);
        }
        await next();
      }
      const sh = [...Array(c.opts.length).keys()].map(i => (i + ci + 1) % c.opts.length), idx = [...c.opts.keys()].sort((a, b) => c.opts[a][1] - c.opts[b][1]);
      for (const i of idx) {
        const o = await om.evaluate(async i => { const t = [...document.querySelectorAll('#tasks .task')].find(t => t.querySelector('.ck')); const b = t.querySelector(`.opts [data-i="${i}"]`); if (!b) return null; b.click(); await __wait(20);
          const fb = t.querySelector('.fb'); return { ok: fb.classList.contains('ok'), msg: __norm(fb.textContent) }; }, i);
        const n = await nw.evaluate(async k => { const b = document.querySelector(`#cTasks .opt[data-k="${k}"]`); if (!b) return null; b.click(); await __wait(20); const s = document.querySelector(`#cTasks .opt[data-k="${k}"]`);
          return { ok: s.classList.contains('ok'), msg: __txt(s.querySelector('small')) }; }, sh.indexOf(i));
        out.compared.decide++; same(`mission ${k} case ${c.id} decide option ${i}`, o, n);
      }
    }
  }

  /* ---------------- activities: the same code on both pages, driven the same way ---------------- */
  async function activity(k, m) {
    out.compared.acts++;
    const ROOT_OLD = '#mbody', ROOT_NEW = '#mCases .acthost';
    /* the published page docks the mission's header into #mbody (dock()); it is the page's frame, not the activity */
    /* ... and moves the activity's own buttons in .cnav into that header's pager (dock(), as button.pg): their text is
       compared on its own, wherever they sit */
    const text = async (p, r) => p.evaluate(r => { const e = document.querySelector(r); return e ? __txt(e, ['.mhead', '.cnav', '.v3scale']) + ' | ' + [...document.querySelectorAll('.cnav button, .mhead button.pg')].map(x => __norm(x.textContent)).filter(Boolean).join(' | ') : null; }, r);
    const t0 = [await text(om, ROOT_OLD), await text(nw, ROOT_NEW)];
    if (t0[0] !== t0[1]) diff(`activity ${k}: the text it draws at first`, t0[0], t0[1]);
    /* answer boxes: a stray value, then the answers its own data names */
    /* visible by the markup (not by either page's styles): not hidden, not inside something hidden */
    const boxes = (r) => `(()=>{const h=document.querySelector('${r}');return [...h.querySelectorAll('input[type=number],input[type=text],input:not([type])')].filter(i=>!i.hidden&&!i.closest('[hidden]')&&i.type!=='hidden')})()`;
    const nb = [await om.evaluate(boxes(ROOT_OLD) + '.length'), await nw.evaluate(boxes(ROOT_NEW) + '.length')];
    if (nb[0] !== nb[1]) diff(`activity ${k}: answer boxes`, nb[0], nb[1]);
    const enter = (r, j, v) => `(async()=>{const i=${boxes(r)}[${j}];if(!i)return null;let n=i.parentElement,b=null;for(let d=0;n&&d<5&&!b;d++,n=n.parentElement)b=[...n.querySelectorAll('button')].find(x=>/^Check/.test(x.textContent.trim()));
      if(!b)return null;__set(i,'${v}');b.click();await __wait(60);const t=i.closest('.task')||n;return __norm(t.textContent)})()`;
    const tasks = await nw.evaluate(k => { const t = (window.MISSIONS || {})[k]; return t && Array.isArray(t.tasks) ? t.tasks.map(x => x.ans) : null; }, k);
    for (let j = 0; j < Math.min(nb[0], nb[1]); j++) {
      const vs = [['stray value', '123456.7']].concat(tasks && tasks[j] != null ? [['answer', String(+(+tasks[j]).toPrecision(6))]] : []);
      for (const [kind, v] of vs) {
        const o = await om.evaluate(enter(ROOT_OLD, j, v)), n = await nw.evaluate(enter(ROOT_NEW, j, v));
        out.compared.actSteps++; if (o !== n) diff(`activity ${k} answer box ${j + 1} ${kind} ${v}`, o, n);
      }
    }
    /* an activity without answer boxes: its buttons in turn, the first one still open each time (not the ones that leave
       the activity: its own Next to the next mission, Start over) */
    if (!nb[0]) {
      const press = (r) => `(async()=>{const h=document.querySelector('${r}');const bs=[...h.querySelectorAll('button')].filter(b=>!b.disabled&&!b.hidden&&!b.closest('[hidden]')&&!b.closest('.cnav')&&!/next$/.test(b.id)&&!/^(Finish|Start over|Reset)/.test(b.textContent.trim())&&!b.classList.contains('correct')&&!b.classList.contains('wrong')&&b.getAttribute('aria-pressed')!=='true');
        const b=bs[(window.__pk=(window.__pk||0)+1)%bs.length];if(!b)return null;b.click();await __wait(60);return __txt(h,['.mhead','.cnav','.v3scale'])})()`;
      for (let j = 0; j < 40; j++) {
        const o = await om.evaluate(press(ROOT_OLD)), n = await nw.evaluate(press(ROOT_NEW));
        if (o === null && n === null) break;
        out.compared.actSteps++; if (o !== n) { diff(`activity ${k} button ${j + 1}`, o, n); break; }
      }
    }
    const t1 = [await text(om, ROOT_OLD), await text(nw, ROOT_NEW)];
    if (t1[0] !== t1[1]) diff(`activity ${k}: the text it draws at the end`, t1[0], t1[1]);
  }

  await b.close();
  if (errs.length) out.errors = errs;
  const c = out.compared;
  console.log(`compare ${out.lesson}: ${c.we} worked-example inputs, ${c.checks} check options, ${c.nums} number-task inputs, ${c.picks} pick options, ${c.decide} decide options, ${c.drawn || 0} drawings in evidence, ${c.acts} activities (${c.actSteps} steps); `
    + `${out.diffs.length} differences${errs.length ? `; script errors: ${errs.length}` : ''}`);
  out.diffs.slice(0, 30).forEach(d => console.log(`  - ${d.where}\n      old: ${JSON.stringify(d.old).slice(0, 260)}\n      new: ${JSON.stringify(d.new).slice(0, 260)}`));
  errs.slice(0, 10).forEach(e => console.log('  ! ' + e));
  if (outFile) fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
  process.exit(out.diffs.length || errs.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.stack.slice(0, 900)); process.exit(1); });
