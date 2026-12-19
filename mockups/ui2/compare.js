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
window.__txt=(e,drop)=>{if(!e)return '';if(window.UI2GUARD&&UI2GUARD.refresh)UI2GUARD.refresh();const c=e.cloneNode(true);
  /* an icon button (adapter.js, .icb) reads as its word, and a step button (.icstep) as its triangle, as their own
     textContent does; a copy would read only the icon */
  const ob=[...e.querySelectorAll('button.icb,button.icstep')],cb=[...c.querySelectorAll('button.icb,button.icstep')];cb.forEach((x,i)=>{x.textContent=ob[i].textContent});
  /* a model's controls that adapter.js moved (into the bar under the stage, or a row above it) read where the model put
     them: each at the comment that marks its place (ui2:N, the part data-ui2from=N) */
  const tw=document.createTreeWalker(c,NodeFilter.SHOW_COMMENT),ms=[];while(tw.nextNode())if(/^ui2:\\d+$/.test(tw.currentNode.data))ms.push(tw.currentNode);
  ms.forEach(m=>{const x=c.querySelector('[data-ui2from="'+m.data.slice(4)+'"]');if(x)m.replaceWith(x)});
  (drop||[]).concat(['.ui2held','.ui2stand']).forEach(s=>c.querySelectorAll(s).forEach(x=>x.remove()));return __norm(c.textContent)};
window.__set=(inp,v)=>{inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
window.__wait=ms=>new Promise(r=>setTimeout(r,ms));
/* an activity's text: without the parts the new page moves on purpose (window.UI2MOVED of the unit's driver data, keyed by
   the activity's tab, each part with its reason: units/3/drive.js), then each moved part's own text, read where it is */
/* the elements of h in the model's own order: a part adapter.js moved (data-ui2from=N) is read at the comment that
   marks its place (ui2:N) */
window.__morder=h=>{const out=[],ids=new Set(),tw=document.createTreeWalker(h,NodeFilter.SHOW_COMMENT);while(tw.nextNode())if(/^ui2:\\d+$/.test(tw.currentNode.data))ids.add(tw.currentNode.data.slice(4));
  const go=n=>{for(const c of n.childNodes){if(c.nodeType===8&&/^ui2:\\d+$/.test(c.data)){const x=h.querySelector('[data-ui2from="'+c.data.slice(4)+'"]');if(x){out.push(x);go(x)}}else if(c.nodeType===1&&!(c.dataset.ui2from&&ids.has(c.dataset.ui2from))){out.push(c);go(c)}}};go(h);return out};
window.__act=(h,k)=>{const mv=((window.UI2MOVED||{})[k]||[]).map(m=>m.box);return __txt(h,['.mhead','.cnav','.v3scale'].concat(mv))+mv.map(s=>' | '+s+': '+__txt(h.querySelector(s))).join('')};
/* an activity has settled when, over three reads 80 ms apart, its text and its buttons (each one's name and whether it is
   enabled) stay the same and nothing in it plays: no control shows Pause, and no 3D scene (U2.anim3d, root._a3) is between
   two steps. A step of a 3D scene is a 1.5 s move, and the scene repaints its Play label and its step buttons only when the
   move ends, so the text alone stays still for most of it. At most cap ms, then it is read as it is and counted as not
   settled */
window.__settle=async(h,cap)=>{cap=cap||30000;if(!h)return true;const nm=b=>(b.getAttribute('aria-label')||b.innerText||'').trim();
  const read=()=>__txt(h,['.mhead','.cnav','.v3scale'])+' #'+[...h.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>nm(b)+(b.disabled?'-':'+')).join(',');
  const playing=()=>[...h.querySelectorAll('button')].some(b=>b.offsetParent&&nm(b)==='Pause')||[h,...h.querySelectorAll('.a3')].some(e=>e._a3&&e._a3.busy);
  let last=read(),same=0;const t0=Date.now();while(Date.now()-t0<cap){await __wait(80);const now=read();if(now===last&&!playing()){if(++same>=3)return true}else{same=0;last=now}}
  window.__unsettled=(window.__unsettled||0)+1;return false};`;
/* the case files' briefing and recommendation helpers of the units' drivers, as check.js defines them; on the published
   page the briefing's button to the first evidence file is docked into the header's pager (dock(), as button.pg), so it is
   looked for there when it is not in the activity */
const CASEJS = `(()=>{const q=(s,r)=>r.querySelector(s);
  const tick=(box,host,vals)=>vals.forEach(v=>{const c=q(box+' input[value="'+v+'"]',host);if(!c)throw new Error('no choice '+v+' in '+box);c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});
  window.UI2CASE={brief:async(host,T)=>{const go=q('#go',host)||document.querySelector('.mhead .pager #go.pg');T.step('the briefing has its button to the first evidence file',!!go);if(go){go.click();await T.tick(200)}},
    plan:(claim,ev,lim)=>Object.assign(async(host,T)=>{await T.click(host,'Check my plan');const fb=()=>q('#cfb',host);
      T.step('an empty plan gets a message',!fb().hidden&&fb().classList.contains('no'));
      q('[data-c="'+claim+'"]',host).click();await T.tick();tick('#evs',host,ev);tick('#lims',host,lim);
      await T.click(host,'Check my plan');T.step('the plan is accepted',fb().classList.contains('ok'))},{kept:()=>{}})}})()`;
/* UI2_FLAT=1: no WebGL on either page, so every 3D view shows its flat drawing (the fallback path) */
const FLAT = process.env.UI2_FLAT === '1';

const out = { lesson: `${unit}.${lesson}`, flat: FLAT, compared: { we: 0, checks: 0, nums: 0, picks: 0, decide: 0, acts: 0, actSteps: 0, driven: 0, v3: 0, v3flatOld: 0, v3flatNew: 0 }, activities: [], diffs: [] };
const diff = (where, a, b) => out.diffs.push({ where, old: a, new: b });
const same = (where, o, n) => { if (!o || !n) { diff(where, o, n); return; } if (o.ok !== n.ok || o.msg !== n.msg) diff(where, o, n); };
/* a sentence the unit holds back (units/<N>/guards.json, guard.js) while the later step it gives away is unsolved: the new
   page does not show it (span.ui2held, left out of the text read), so it is taken out of the published page's message too,
   and counted */
const HOLDS = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'units', unit, 'guards.json'), 'utf8')).holds || []; } catch (e) { return []; } })()
  .filter(h => h.lesson === `${unit}.${lesson}`);
const held = (o, cid, step) => { if (!o) return o; let m = o.msg;
  for (const h of HOLDS) if (h.case === cid && h.step === step && m.includes(h.sentence)) { m = m.replace(h.sentence, '').replace(/\s+/g, ' ').trim(); out.compared.held = (out.compared.held || 0) + 1; }
  return Object.assign({}, o, { msg: m }); };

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
  const b = await chromium.launch({ args: FLAT ? ['--disable-webgl', '--disable-webgl2', '--disable-3d-apis'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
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
        return { ok: !!(say && say.classList.contains('ok')), msg: say ? say.className + ' | ' + __norm(say.textContent) : '', all: __txt(root) };
      }, [id, vs, isNew]);
      const o = await run(orR, false), n = await run(nw, true);
      out.compared.we++;
      if (!o || !n || o.ok !== n.ok || o.msg !== n.msg || o.all !== n.all) diff(`worked example ${id} model, boxes ${JSON.stringify(vs)}`, o, n);
    }
  }

  /* ---------------- checks of the reading ---------------- */
  for (const [id, it] of CASE ? [] : Object.entries(LIVE.items)) {
    const order = (len, k) => [...Array(len).keys()].map(i => (i + k) % len), sh = order(it.opts.length, parseInt(id.slice(id.lastIndexOf('-r')+2)));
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
  const ROOT_OLD = '#mbody', ROOT_NEW = '#mCases .acthost';
  const DRIVE = path.join(__dirname, 'units', String(unit), 'drive.js'), UNITJS = path.join(__dirname, 'units', String(unit), 'unit.js');
  const inject = async () => {
    for (const p of [om, nw]) { await p.evaluate(CASEJS); if (fs.existsSync(DRIVE)) await p.addScriptTag({ content: fs.readFileSync(DRIVE, 'utf8') }); }
    if (fs.existsSync(UNITJS)) await om.addScriptTag({ content: fs.readFileSync(UNITJS, 'utf8') });   /* the new page has it already */ };
  /* the activity's own call to move on (the host's next(): the published page opens its next tab, the new page its next
     mission or its end card) is counted on both pages: mount is wrapped so that the host's api reports each call */
  const wrap = (p, k) => p.evaluate(k => { const M = (window.MISSIONS || {})[k]; if (!M || typeof M.mount !== 'function' || M.__ui2w) return;
    const o = M.mount; M.mount = function (el, api) { window.__mounts = (window.__mounts || 0) + 1; const a = Object.assign({}, api);
      a.next = function () { window.__nexts = (window.__nexts || 0) + 1; return api.next.apply(api, arguments); }; return o.call(this, el, a); }; M.__ui2w = 1; }, k);
  const reopen = async (k, ti) => {
    for (const p of [om, nw]) { await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800); }
    await inject(); await wrap(om, k); await wrap(nw, k);
    await om.evaluate(ti => document.querySelectorAll('#mtabs button')[ti].click(), ti);
    await nw.evaluate(k => { const t = document.querySelector('.tabs [data-go=mission]'); if (t) t.click(); document.querySelector(`#mPick [data-m="${k}"]`).click(); }, k);
    await om.waitForTimeout(400); await nw.waitForTimeout(400); };
  /* 3D views in an activity: how many, and how many show their flat drawing instead (.v3note shown) */
  const v3 = (p, r) => p.evaluate(r => { const h = document.querySelector(r); if (!h) return [0, 0]; const ns = [...h.querySelectorAll('.v3note')]; return [ns.length, ns.filter(n => !n.hidden && n.offsetParent).length]; }, r);
  await inject();
  out.moved = await nw.evaluate(() => Object.entries(window.UI2MOVED || {}).flatMap(([k, v]) => v.map(m => k + ' ' + m.box)));
  const order = LIVE.missions.order;
  for (let ti = 0; ti < order.length; ti++) {
    const k = order[ti], m = LIVE.missions.tabs[k];
    await om.evaluate(ti => document.querySelectorAll('#mtabs button')[ti].click(), ti); await om.waitForTimeout(200);
    await nw.evaluate(k => { const t = document.querySelector('.tabs [data-go=mission]'); if (t) t.click(); document.querySelector(`#mPick [data-m="${k}"]`).click(); }, k); await nw.waitForTimeout(200);
    if (m.act) { await activity(k, m, ti); continue; }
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
          out.compared.nums++; same(where, held(o, c.id, 'n' + (ni + 1)), n);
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
          out.compared.picks++; same(`mission ${k} case ${c.id} pick option ${os[i][0]}`, held(o, c.id, 'pick'), n);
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

  /* ---------------- activities: the same code on both pages, driven the same way ----------------
     Every read waits until the activity has settled (__settle): a scene that plays is read when it has stopped, on both
     pages alike. Then, for an activity with a driver (units/<N>/drive.js, as check.js uses it), both pages are reloaded
     with nothing saved and the driver works the activity to its end on each, the text compared at every step. */
  async function activity(k, m, ti) {
    out.compared.acts++;
    /* the published page docks the mission's header into #mbody (dock()); it is the page's frame, not the activity */
    /* ... and moves the activity's own buttons in .cnav into that header's pager (dock(), as button.pg): their text is
       compared on its own, wherever they sit */
    const text = async (p, r) => p.evaluate(async ([r, k]) => { const e = document.querySelector(r); if (!e) return null; await __settle(e); return __act(e, k) + ' | ' + [...document.querySelectorAll('.cnav button, .mhead button.pg')].map(x => __norm(x.textContent)).filter(Boolean).join(' | '); }, [r, k]);
    const t0 = [await text(om, ROOT_OLD), await text(nw, ROOT_NEW)];
    if (t0[0] !== t0[1]) diff(`activity ${k}: the text it draws at first`, t0[0], t0[1]);
    const g = [await v3(om, ROOT_OLD), await v3(nw, ROOT_NEW)];
    out.compared.v3 += g[1][0]; out.compared.v3flatOld += g[0][1]; out.compared.v3flatNew += g[1][1];
    const how = await nw.evaluate(k => { const D = (window.UI2DRIVE || {})[k], A = (window.UI2ACT || {}).tasks, own = (window.MISSIONS || {})[k];
      return typeof D === 'function' ? 'driver' : D && D.prep && A && own && Array.isArray(own.tasks) ? 'task list' : 'generic'; }, k);
    const run = { tab: k, how, steps: 0, notOk: 0, left: false, boxes: 0, presses: 0 };
    out.activities.push(run);
    /* answer boxes: a stray value, then the answers its own data names */
    /* visible by the markup (not by either page's styles): not hidden, not inside something hidden */
    const boxes = (r) => `(()=>{const h=document.querySelector('${r}');return [...h.querySelectorAll('input[type=number],input[type=text],input:not([type])')].filter(i=>!i.hidden&&!i.closest('[hidden]')&&i.type!=='hidden')})()`;
    const nb = [await om.evaluate(boxes(ROOT_OLD) + '.length'), await nw.evaluate(boxes(ROOT_NEW) + '.length')];
    if (nb[0] !== nb[1]) diff(`activity ${k}: answer boxes`, nb[0], nb[1]);
    run.boxes = Math.min(nb[0], nb[1]);
    const enter = (r, j, v) => `(async()=>{const i=${boxes(r)}[${j}];if(!i)return null;let n=i.parentElement,b=null;for(let d=0;n&&d<5&&!b;d++,n=n.parentElement)b=[...n.querySelectorAll('button')].find(x=>/^Check/.test(x.textContent.trim()));
      if(!b)return null;__set(i,'${v}');b.click();await __wait(60);await __settle(document.querySelector('${r}'));const t=i.closest('.task')||n;return __txt(t)})()`;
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
        const mo=__morder(h);bs.sort((x,y)=>mo.indexOf(x)-mo.indexOf(y));const b=bs[(window.__pk=(window.__pk||0)+1)%bs.length];if(!b)return null;const nm=x=>(x.getAttribute('aria-label')||x.textContent).trim(),was=bs.map(nm).join(', '),it=nm(b);
        b.click();await __wait(60);await __settle(h);return 'pressed '+it+' of ['+was+'] | '+__act(h,'${k}')})()`;
      for (let j = 0; j < 40; j++) {
        const o = await om.evaluate(press(ROOT_OLD)), n = await nw.evaluate(press(ROOT_NEW));
        if (o === null && n === null) break;
        out.compared.actSteps++; run.presses++; if (o !== n) { diff(`activity ${k} button ${j + 1}`, o, n); break; }
      }
    }
    let t1 = [await text(om, ROOT_OLD), await text(nw, ROOT_NEW)];
    if (t1[0] !== t1[1]) diff(`activity ${k}: the text it draws at the end`, t1[0], t1[1]);
    if (how === 'generic') return;
    /* the unit's driver, from a fresh start on both pages: each step's verdict and the activity's text at that step */
    await reopen(k, ti);
    const drive = (p, r) => p.evaluate(async ([r, k, how]) => {
      const host = document.querySelector(r), steps = [], at = host && host.firstElementChild;
      const read = () => __act(host, k);
      const T = { host, k, tick: async (ms = 60) => { await __wait(ms); await __settle(host, 4000); },
        done: () => ((window.U2 && U2.store && U2.store.get('cdone', {})) || {})[k] || 0,
        fail: what => steps.push([what, false, '']), step: (what, ok) => steps.push([what, !!ok, read()]),
        /* not in the published page's docked mission header (.mhead, the page's frame, left out of every read too): in 6.3 it
           sits before the activity in #mbody with a Finish of its own, the mission's, which moves on to the next tab */
        button: (root, label) => [...root.querySelectorAll('button')].filter(b => !b.closest('.mhead')).find(b => b.textContent.trim() === label || b.getAttribute('aria-label') === label),
        click: async (root, label) => { const b = T.button(root, label); if (!b) { steps.push([`no button "${label}"`, false, '']); return false; } if (!b.disabled) b.click(); await T.tick(); return true; } };
      const D = (window.UI2DRIVE || {})[k];
      try {
        if (how === 'driver') await D(host, T);
        else { /* a task list: as check.js works it, the driver setting the model for each task, then the task's own answer */
          const A = window.UI2ACT.tasks, ts = window.MISSIONS[k].tasks, all = () => [...host.querySelectorAll(A.tasks)];
          for (let j = 0; j < ts.length; j++) { const el = all()[j]; if (!el) { T.fail(`task ${j + 1} is not there`); break; }
            await D.prep(host, ts[j], j, T); const i = el.querySelector(A.input); if (!i) { T.fail(`task ${j + 1} has no answer box`); break; }
            __set(i, String(+(+ts[j].ans).toPrecision(6)));
            let n = i.parentElement, b = null; for (let d = 0; n && n !== host && d < 4 && !b; d++, n = n.parentElement) b = [...n.querySelectorAll('button')].find(x => /^Check/.test(x.textContent.trim()));
            if (b) b.click(); await T.tick(120); T.step(`task ${j + 1} answered`, el.classList.contains(A.ok)); } }
      } catch (e) { steps.push(['the driver stopped: ' + e.message, false, '']); }
      await __settle(host);
      /* a driver may end by leaving the activity: the activity calls the host's next() (the briefing's button to the first
         evidence file, a sorter's Finish), or its drawing is gone */
      const nexts = window.__nexts || 0, left = nexts > 0 || !at || !document.contains(at) || !host.offsetParent;
      /* 2.1's model builder has no mount on the published page: its controller draws it (buildView, #mbody > .build) */
      return { steps, left, nexts, mounts: window.__mounts || (document.querySelector('#mbody > .build') ? 1 : 0), end: left ? null : read() };
    }, [r, k, how]);
    const so = await drive(om, ROOT_OLD), sn = await drive(nw, ROOT_NEW);
    run.steps = sn.steps.length; run.notOk = sn.steps.filter(s => !s[1]).length; run.left = so.left || sn.left; run.nexts = [so.nexts, sn.nexts];
    if (!so.mounts || !sn.mounts) diff(`activity ${k} (${how}): the activity was not mounted again after the reload`, so.mounts, sn.mounts);
    if (so.nexts !== sn.nexts) diff(`activity ${k} (${how}): calls to move on (the host's next())`, so.nexts, sn.nexts);
    if (so.steps.length !== sn.steps.length) diff(`activity ${k} (${how}): the steps`, so.steps.map(s => s[0]), sn.steps.map(s => s[0]));
    for (let i = 0; i < Math.min(so.steps.length, sn.steps.length); i++) {
      const [a, z] = [so.steps[i], sn.steps[i]]; out.compared.actSteps++; out.compared.driven++;
      if (a[0] !== z[0] || a[1] !== z[1] || a[2] !== z[2]) diff(`activity ${k} (${how}) step ${i + 1}: ${z[0]}`, { ok: a[1], text: a[2] }, { ok: z[1], text: z[2] });
    }
    if (so.left !== sn.left) diff(`activity ${k} (${how}): one page left the activity at the end, the other did not`, so.left, sn.left);
    else if (!so.left && so.end !== sn.end) diff(`activity ${k} (${how}): the text it draws at the end of the driver`, so.end, sn.end);
  }

  out.unsettled = [await om.evaluate(() => window.__unsettled || 0), await nw.evaluate(() => window.__unsettled || 0)];
  await b.close();
  /* a script error the unit lists as one the published page raises the same way (units/<N>/known-errors.json, the list
     check.js reads) is reported, not failed, wherever it comes from */
  const KNOWN = path.join(__dirname, 'units', String(unit), 'known-errors.json'), page = CASE ? 'casefile.html' : `lesson-${unit}-${lesson}.html`;
  const known = fs.existsSync(KNOWN) ? JSON.parse(fs.readFileSync(KNOWN, 'utf8')).filter(k => k.page === page) : [];
  const knownSeen = errs.filter(e => known.some(k => e.includes(k.match)));
  out.knownErrors = { old: knownSeen.filter(e => e.startsWith('old')).length, new: knownSeen.filter(e => e.startsWith('new')).length };
  errs.splice(0, errs.length, ...errs.filter(e => !knownSeen.includes(e)));
  if (errs.length) out.errors = errs;
  const c = out.compared;
  console.log(`compare ${out.lesson}: ${c.we} worked-example inputs, ${c.checks} check options, ${c.nums} number-task inputs, ${c.picks} pick options, ${c.decide} decide options, ${c.drawn || 0} drawings in evidence, ${c.acts} activities (${c.actSteps} steps); `
    + `${out.diffs.length} differences${errs.length ? `; script errors: ${errs.length}` : ''}${c.held ? `; ${c.held} messages with a held sentence (guards.json), compared without it` : ''}`
    + ` | ${FLAT ? 'flat (no WebGL)' : 'WebGL'}: ${c.v3} 3D views in activities, flat drawing shown on the published page ${c.v3flatOld}, on the new page ${c.v3flatNew}`
    + ` | activities: ${out.activities.map(a => `${a.tab} ${a.how}${a.how === 'generic' ? '' : ` ${a.steps} steps${a.notOk ? `, ${a.notOk} not ok on both` : ''}${a.left ? `, ends by moving on (next() ${a.nexts.join('/')})` : ''}`}`).join(', ') || 'none'}`
    + ` | reads that did not settle: published ${out.unsettled[0]}, new ${out.unsettled[1]}`
    + (out.moved && out.moved.length ? ` | read on their own, moved on purpose (driver data): ${out.moved.join(', ')}` : '')
    + (knownSeen.length ? ` | script errors listed in known-errors.json: published ${out.knownErrors.old}, new ${out.knownErrors.new}` : ''));
  /* each difference shown from a little before the first character where the two differ */
  const near = (a, b) => { a = JSON.stringify(a); b = JSON.stringify(b); let k = 0; while (k < a.length && a[k] === b[k]) k++; const s = Math.max(0, k - 80);
    return [a, b].map(x => (s ? '…' : '') + x.slice(s, s + 260)); };
  out.diffs.slice(0, 30).forEach(d => { const [o, n] = near(d.old, d.new); console.log(`  - ${d.where}\n      old: ${o}\n      new: ${n}`); });
  errs.slice(0, 10).forEach(e => console.log('  ! ' + e));
  if (outFile) fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
  process.exit(out.diffs.length || errs.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.stack.slice(0, 900)); process.exit(1); });
