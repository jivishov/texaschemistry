/* End-to-end check of a generated lesson page, driven by the page's own data.
   Every worked example, check and mission task is answered wrong first (a known wrong path where the lesson names one,
   then a value no path explains) and the message on screen is compared with the lesson's text; then it is answered right.
   Every control of every simulation is pressed; after each press its icon buttons (Play, Pause, Reset) must show the icon
   of the model's own word, with that word as name and tooltip, at 40 px or more, and every button must have a name. The
   top bar must have the Read and Missions tabs and Slides, each with its icon. Width overflow and small tap targets are measured on every screen.
   Every reading model, as its section first shows it and again after each press of its buttons (up to 10; env PRESS sets
   the number), must keep its parts inside its card's content box (measure below). No element inside a model or an
   activity may show a ::before or ::after that a rule of the lesson UI's own components (ui.css) gives it (collide below),
   or match any other of its rules but those of the kit model components it restyles on purpose (match below).
   Inside a reading model, an activity, a mission case and its tasks, two stacked blocks show at most 24 px between them
   (gaps below; GAPS lists the room a model keeps on purpose, GAPS=0 drops the list). A model's choices sit above its
   stage, its playback and view controls in one bar under it, in house sizes and styles (controls below).
   Loading in a srcdoc or sandboxed frame is checked by frames.js.
     node check.js PAGE.html [WIDTH HEIGHT] [dark]      exit code 1 on any failure
   "dark" runs the page in the dark theme. A case file page (casefile.html) has no reading: its three parts are checked as
   missions, and its top bar must lead back to the unit's lessons. Models in a case's evidence count whether the page
   mounts them (data-sim) or the lesson's own code does (a .sim it makes in the case card). */
const { chromium } = require('playwright');
const path = require('path');
const [file, W = '1366', H = '657', THEME = 'light'] = process.argv.slice(2);
if (!file) { console.error('usage: node check.js PAGE.html [WIDTH HEIGHT]'); process.exit(2); }

/* runs in the page */
function driver() {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const plain = s => String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/⁺/g, '+').replace(/⁻/g, '−').replace(/\s+/g, ' ').trim();
  const text = h => { const d = document.createElement('div'); d.innerHTML = h; return plain(d.textContent); };
  const shown = e => e ? plain(e.textContent) : '';
  const noYet = t => String(t || '').replace(/^Not yet\. /, '');
  const UM = window.UI2, fails = [], n = { slips: 0, misses: 0, right: 0, choices: 0, iso: 0, icons: 0, figs: 0 };
  const fail = (where, what) => fails.push(where + ': ' + what);
  /* Play, Pause, Reset and Start over are icons (adapter.js) wherever a model or an activity has them: the icon of the
     model's own word, that word as name and tooltip. A button that holds both of its words (Play and Pause, .icpair) shows
     the icon of the word it shows; its text keeps both words, as the model wrote them */
  const WORDS = ['Play', 'Pause', 'Reset', 'Start over'];
  const icon = b => { const k = b.getAttribute('aria-label'); if (!k || b.title !== k || b.dataset.icon !== k.toLowerCase().replace(/\s+/g, '-')) return false;
    if (b.classList.contains('icpair')) return $$('svg', b).filter(v => getComputedStyle(v.parentElement).visibility === 'visible').length === 1;
    return b.textContent === k && $$('svg', b).length === 1; };
  /* a step button (a model's plain triangle with a name of its own, or a word: "Step", "Next step") shows the step sign,
     a triangle against a bar, not Play's triangle: one drawn sign, the model's name kept, the triangle or the word still
     its text */
  const STEPS = ['\u25c0', '\u25b6'];
  /* a named triangle still plain is looked at again once this script has returned: a model that makes its scene again
     on a press names its new buttons in that press, and the adapter draws their sign right after it (a microtask, which
     runs before the next paint for a student's click, but only after this script returns here). It fails if it is still
     on the page as a plain triangle then */
  const lateSteps = new Map();
  const stepsLate = () => { lateSteps.forEach((where, b) => { if (b.isConnected && b.offsetParent && STEPS.includes(b.innerText.trim()) && !b.classList.contains('icstep')) fail(where, `the step button "${b.getAttribute('aria-label')}" shows a plain triangle, not the step sign`); }); lateSteps.clear(); };
  /* one control row (the nearest .grp, .ctl, .a3ctl or .seg around a button) never shows the same sign on two buttons
     with different names: an icon button's sign is its icon (Reset, Start over, Start again, Start and Restart share one), a text button's is its one
     symbol when it has no letter or digit, and a plain right-pointing triangle is Play's sign */
  const signOf = b => { const d = b.dataset.icon; if (d && (b.classList.contains('icb') || b.classList.contains('icstep'))) return /^(start-over|start-again|start|restart)$/.test(d) ? 'reset' : d;
    const t = b.innerText.trim(); return [...t].length === 1 && !/[\p{L}\p{N}]/u.test(t) ? (t === '\u25b6' ? 'play' : t) : null; };
  const sameSign = (root, where) => { const rows = new Map();
    $$('button', root).forEach(b => { if (!b.offsetParent) return; const k = signOf(b), row = b.closest('.grp, .ctl, .a3ctl, .seg'); if (!k || !row) return;
      const m = rows.get(row) || new Map(); rows.set(row, m); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(b.getAttribute('aria-label') || b.innerText.trim()); });
    rows.forEach(m => m.forEach((names, k) => { if (names.size > 1) fail(where, `one control row shows the same sign (${k}) for ${[...names].map(x => '"' + x + '"').join(' and ')}`); })); };
  const stepBtn = (b, where) => { const t = b.innerText.trim(), k = b.getAttribute('aria-label'), r = b.getBoundingClientRect();
    if (STEPS.includes(t) && k) lateSteps.set(b, where);
    if (!b.classList.contains('icstep')) return;
    if (!k || $$('svg', b).length !== 1 || !$$('svg rect', b).length || (STEPS.includes(b.textContent) ? b.dataset.icon !== (b.textContent === STEPS[0] ? 'step-back' : 'step-forward') : b.textContent !== k || !/^step-(back|forward)$/.test(b.dataset.icon || ''))) fail(where, `the step button "${k}" does not show its step sign and name`); else n.steps = (n.steps || 0) + 1;
    if (r.width < 40 || r.height < 40) fail(where, `the step button "${k}" is ${Math.round(r.width)} x ${Math.round(r.height)} px`); };
  const words = (root, where) => { sameSign(root, where); words1(root, where); };
  const words1 = (root, where) => $$('button', root).forEach(b => { if (!b.offsetParent) return; const t = b.innerText.trim(), k = b.getAttribute('aria-label'), r = b.getBoundingClientRect();
    stepBtn(b, where);
    if (WORDS.includes(t) && !b.classList.contains('icb')) fail(where, `"${t}" is a text button, not an icon`);
    if (b.classList.contains('icb')) { if (!icon(b)) fail(where, `the icon button "${k}" does not show its own icon, name and tooltip`); else n.icons++;
      if (r.width < 40 || r.height < 40) fail(where, `the icon button "${k}" is ${Math.round(r.width)} x ${Math.round(r.height)} px`); } });
  /* a sentence held back by the unit's guards (guard.js, span.ui2held) is not on screen: it must be a sentence of the
     lesson's message, and the rest of the message must be shown */
  const expect = (where, el, html) => { if (window.UI2GUARD && UI2GUARD.refresh) UI2GUARD.refresh();   /* what its observer does before the next paint */
    let a = shown(el), b = text(html);
    const held = el ? $$('.ui2held', el).map(x => plain(x.textContent)).filter(Boolean) : [];
    if (held.length) { const c = el.cloneNode(true); $$('.ui2held, .ui2stand', c).forEach(x => x.remove()); a = plain(c.textContent);
      /* a message the hold leaves as a bare "Not yet." takes the page's line for a wrong number, and only then (guard.js) */
      const st = $('.ui2stand', el), line = window.UI2KIT ? plain(String(UI2KIT.num).replace(/^Not yet\. /, '')) : '';
      if (st) { if (plain(st.textContent) !== line) fail(where, `the stand-in line "${plain(st.textContent).slice(0, 60)}" is not the page's line for a wrong number`);
        if (!/^Not yet\.?$/.test(a)) fail(where, `a stand-in line beside "${a.slice(0, 60)}", which is more than a bare "Not yet."`); n.stand = (n.stand || 0) + 1; }
      /* a hold that leaves a bare "Not yet." with no stand-in (not a number task): listed, not failed */
      else if (/^Not yet\.?$/.test(a)) (n.bare = n.bare || []).push(where);
      for (const h of held) { if (!b.includes(h)) fail(where, `the held sentence "${h.slice(0, 60)}" is not in the lesson's message`); b = plain(b.replace(h, '')); } n.held = (n.held || 0) + held.length; }
    if ((!b && !held.length) || !a.includes(b)) fail(where, `expected "${b.slice(0, 90)}" but the page shows "${a.slice(0, 90)}"`); };
  const submit = (host, v, sci) => { const f = $('form.ans', host); if (!f) return false;
    if (sci) { $('.sc-c', host).value = Number(v).toExponential(); $('.sc-e', host).value = ''; } else $('.field input', host).value = String(v);
    f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); return true; };
  /* a wrong value that no named wrong path explains */
  const stray = t => { const tol = t.sci ? Math.abs(t.ans) * (t.rel || .005) : t.tol;
    for (const k of [1.37, 2.9, .31, 7.3]) { const v = +(t.ans * k + (t.sci ? 0 : .777)).toPrecision(6);
      if (Math.abs(v - t.ans) <= tol * 2 || UM.slipOf(v, t.wrong || [], tol, t.ans)) continue;
      if (t.sci && ['x10', 'exp'].includes(U2.sci.judge(v, t.ans, t.rel || .005).kind)) continue; return v; } return null; };
  /* one number task: wrong by each named path, wrong by a stray value, then right */
  function number(where, host, t, miss) {
    for (const [v, kind] of t.wrong || []) { if (!UM.SLIP[kind]) { fail(where, 'no message for the wrong path ' + kind); continue; }
      const tol = t.sci ? Math.abs(t.ans) * (t.rel || .005) : t.tol; if (UM.slipOf(v, t.wrong, tol, t.ans) !== kind) continue;   /* shadowed by an earlier path */
      submit(host, v, t.sci); expect(where + ' wrong path ' + kind, $('.fb.no', host), UM.SLIP[kind]); n.slips++; }
    const s = stray(t); if (s != null) { submit(host, s, t.sci); expect(where + ' stray value', $('.fb.no', host), noYet(miss)); n.misses++; }
    /* Unit 1: the value with all its digits must be refused with the unit's significant-figure message; the right answer is
       the rounded one the example gives */
    if (t.sig && U2.meas) { const j = U2.meas.judge(String(t.ans), { ans: t.ans, sig: t.sig, text: t.stext, alt: t.alt, altKind: t.altkind, early: t.early, rel: .5 });
      if (!j.ok) { const m = U2.meas.SLIP[j.kind] || U2.meas.SLIP.none; submit(host, t.ans, t.sci); expect(where + ' figures', $('.fb.no', host), /^Not yet\./.test(m) ? m : 'Not yet. ' + m); n.figs++; } }
    const right = t.sig && t.stext ? t.stext : t.ans;
    submit(host, right, t.sci); const ok = $('.fb.ok', host);
    if (!t.why) { if (!ok && !$('.partdone', host) && !$('.field input:disabled', host)) return fail(where, 'the right answer ' + right + ' was not accepted'); n.right++; return; }
    if (!ok) return fail(where, 'the right answer ' + right + ' was not accepted');
    expect(where + ' worked answer', ok, t.why); n.right++;
  }
  /* one choice task. order[k] is the index, in the lesson's data, of the option shown k-th */
  function choice(where, host, opts, order) {
    const wrong = order.findIndex(i => !opts[i][1]), right = order.findIndex(i => opts[i][1]);
    $(`.opt[data-k="${wrong}"]`, host).click(); expect(where + ' wrong option', $(`.opt[data-k="${wrong}"] small`, host), opts[order[wrong]][2]);
    $(`.opt[data-k="${right}"]`, host).click(); const ok = $('.opt.ok', host);
    if (!ok && !opts[order[right]][2] && $('.partdone', host)) { n.choices++; return; }    /* a part of a worked example: the next part follows */
    if (!ok) return fail(where, 'the right option was not accepted');
    if (opts[order[right]][2]) expect(where + ' right option', $('small', ok), opts[order[right]][2]); n.choices++;
  }
  const turn = (len, k) => [...Array(len).keys()].map(i => (i + k) % len);
  const ename = e => e.tagName.toLowerCase() + [...e.classList].map(c => '.' + c).join('');
  /* room a model keeps on purpose (gaps): [the block above, the block under it, why] */
  const GAPS = [
    ['.u1sort .one>.ot', '.u1sort .one>.seg', '1.1 card sorter: every card keeps the height of the longest statement'],
    ['.u5ct :is(p.task,.calc)', '.u5ct :is(.ros,.say)', '5.3 calculation trainer: the task line keeps the height of the longest task, the key strip two lines'],
    ['.u5ef .tbl', '.u5ef .say', '5.5 measuring: the result line under the table stays empty until a run'],
    ['.u6ts .types', '.u6ts .acts', '6.2 and 6.3 type sorter: the pattern line stays empty until a pick'],
    ['.u6ox .oxs', '.u6ox .acts', '6.3 oxidation numbers: its panels share one place, the tallest sets its height'],
    ['.u8sim .u8why', '.u8sim .simnote', '8.6: the reason line keeps two lines'],
    ['#wtask .wtools', '#wtask .bfgo', '4.4 drawing task: Check sits at the foot of the drawing'],
    ['.jarc .u5cnt>.cv', '.jarc .u5cnt>.ctl', '5.1 jar puzzles: the published grid puts the view row under the other column (readouts, message); no bar holds view controls alone (D35)'],
  ];
  const api = {
    /* a reading model's parts sit inside its card's content box: the card less the inset of its prompt (.sim-top, 16 px),
       within 2 px on either side. A part is what a student sees: text, a control, a drawing, a box with a fill or a border.
       A stage that spans the card from edge to edge (a drawing, or a box whose drawing is at least half its width) is the
       frame's own; what is in it is measured. So is the element picker a model lays over itself (.sim > .pt, absolute: 4.1's
       bond explorer after "Choose from the table"), a panel that covers the whole model by design. A part in a box that
       scrolls or clips is measured where that box shows it. Measured as each section first shows its models (edges), and
       again after each press of a model's buttons (pressEdges). */
    measure(card, sim, after, seen) { const DRAW = /^(CANVAS|svg|IMG|VIDEO)$/, CTRL = /^(CANVAS|svg|IMG|VIDEO|INPUT|SELECT|BUTTON|TEXTAREA)$/;
      const shows = e => { for (let x = e; x; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0) return false; } return true; };
      const clear = c => /^rgba\(.*, 0\)$|^transparent$/.test(c);
      const cr = card.getBoundingClientRect(), cs = getComputedStyle(card), top = $('.sim-top', card), inset = top ? parseFloat(getComputedStyle(top).paddingLeft) : 16;
      const L = cr.left + inset, R = cr.right - inset, IL = cr.left + parseFloat(cs.borderLeftWidth), IR = cr.right - parseFloat(cs.borderRightWidth);
      const stage = (e, r) => r.left <= IL + 2 && r.right >= IR - 2 && (DRAW.test(e.tagName) || (e.matches('.sim > .pt') && getComputedStyle(e).position === 'absolute') || $$('canvas,svg,img,video', e).some(d => !d.parentElement.closest('svg') && d.getBoundingClientRect().width >= r.width / 2));
      const clip = (e, r) => { let a = r.left, b = r.right; for (let x = e.parentElement; x && x !== sim; x = x.parentElement) if (getComputedStyle(x).overflowX !== 'visible') { const q = x.getBoundingClientRect(); a = Math.max(a, q.left); b = Math.min(b, q.right); } return { left: a, right: b, width: Math.max(0, b - a), height: r.height }; };
      const out = (e, r0) => { const r = clip(e, r0), d = Math.round(Math.max(L - r.left, r.right - R)); if (!r.width || !r.height || d <= 2) return;
        let k = e; while (k.parentElement !== sim) k = k.parentElement; const t = ename(e) + (k === e ? '' : ' in ' + ename(k));
        if (!seen.has(t)) { seen.add(t); n.edgeParts = (n.edgeParts || 0) + 1; fail('model ' + card.id + after, `${t} sits ${d} px outside the card's content box, on the ${L - r.left > 2 && r.right - R > 2 ? 'left and the right' : L - r.left > r.right - R ? 'left' : 'right'}`); } };
      $$('*', sim).forEach(e => { if ((e.closest('svg') && e.tagName !== 'svg') || !shows(e)) return; const c = getComputedStyle(e);
        const ink = CTRL.test(e.tagName) || !clear(c.backgroundColor) || c.backgroundImage !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].some(s => parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none' && !clear(c['border' + s + 'Color']));
        if (ink) { const r = e.getBoundingClientRect(); if (!stage(e, r)) out(e, r); }
        e.childNodes.forEach(t => { if (t.nodeType === 3 && t.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(t); [...g.getClientRects()].forEach(r => out(e, r)); } }); }); },
    async edges(scope) { const wait = ms => new Promise(r => setTimeout(r, ms));
      for (const card of $$(scope + ' .card.model')) { const sim = $('[data-sim]', card); if (!sim || !card.getBoundingClientRect().width) continue;
        card.scrollIntoView({ block: 'center' }); await wait(80); window.U2 && U2.kickAll && U2.kickAll(); await wait(40); n.edges = (n.edges || 0) + 1;
        api.measure(card, sim, '', new Set()); api.collide(sim, 'model ' + card.id); api.gaps(card, 'model ' + card.id); api.controls(sim, 'model ' + card.id); } },
    /* each reading model again, its buttons pressed one at a time (at most `cap`, in the order they come, the buttons read
       again after each press: a press can open a panel or redraw the controls; a button is pressed once, told apart by its
       name and its place among buttons of the same name), and after each press its parts measured (measure) and the
       lesson UI's drawings looked for (collide). Failures name the press. */
    async pressEdges(scope, cap) { const wait = ms => new Promise(r => setTimeout(r, ms));
      const nm = b => (b.getAttribute('aria-label') || b.textContent).replace(/\s+/g, ' ').trim().slice(0, 40);
      for (const card of $$(scope + ' .card.model')) { const sim = $('[data-sim]', card); if (!sim || !card.getBoundingClientRect().width) continue;
        const seen = new Set(), done = new Set(); card.scrollIntoView({ block: 'center' }); await wait(60); n.pressModels = (n.pressModels || 0) + 1;
        for (let k = 0; k < cap; k++) { const bs = $$('button', sim).filter(b => b.offsetParent && !b.disabled), key = b => nm(b) + '#' + bs.filter(x => nm(x) === nm(b)).indexOf(b);
          const b = bs.find(x => !done.has(key(x))); if (!b) break; done.add(key(b)); const what = ` after "${nm(b) || ename(b)}"`;
          b.click(); await wait(120); window.U2 && U2.kickAll && U2.kickAll(); await wait(40); n.pressed = (n.pressed || 0) + 1;
          if (!card.getBoundingClientRect().width) break; api.measure(card, sim, what, seen); api.collide(sim, 'model ' + card.id + what); api.controls(sim, 'model ' + card.id + what); } } },
    /* the lesson UI's components (ui.css) draw some of their parts with ::before and ::after: the worked example's path card
       its arrow, the switch its knob, a summary its Show. A model or an activity that uses one of the same class names must
       not get that drawing (4.1's element picker showed the path card's arrow in every tile). ui.css is read from its file
       (window.__uicss); each of its rules that gives a ::before or ::after a content is matched against the elements of a
       model or an activity host, and an element fails when its pseudo-element shows that rule's content. Rules that set no
       content are covered by their pair that does. */
    collide(root, where) { if (!root || !window.__uicss) return; n.collideChecks = (n.collideChecks || 0) + 1;
      if (!api.ui) { const sh = new CSSStyleSheet(); sh.replaceSync(window.__uicss); const R = [], walk = l => [...l].forEach(r => r.selectorText != null ? R.push(r) : r.cssRules && walk(r.cssRules));
        const split = s => { const o = []; let d = 0, c = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { o.push(c.trim()); c = ''; } else c += ch; } o.push(c.trim()); return o; };
        walk(sh.cssRules); api.ui = R.flatMap(r => { const c = r.style.getPropertyValue('content'); if (!c) return [];
          return split(r.selectorText).filter(s => /::?(before|after)\b/.test(s)).map(s => ({ sel: s, base: s.replace(/::?(before|after)\b/, '') || '*', pe: s.match(/::?(before|after)\b/)[1], content: c })); });
        api.hit = new Set(); }
      for (const u of api.ui) { let els; try { els = $$(u.base, root); } catch (e) { continue; }
        const e = els.find(x => x.closest('[data-sim], .acthost') && getComputedStyle(x, '::' + u.pe).content === u.content); if (!e) continue;
        const k = where.replace(/ after ".*$/, '') + '|' + u.sel; if (api.hit.has(k)) continue; api.hit.add(k); n.collisions = (n.collisions || 0) + 1;
        fail(where, `${ename(e)} takes the ::${u.pe} of the lesson UI's rule "${u.sel}" (ui.css), meant for its own component`); }
      api.match(root, where); },
    /* vertical rhythm (8, 12, 16, 24 px): inside a reading model's card, an activity host and the models in it, a mission
       case card and its tasks, a block stacked under another shows at most 24 px between what is seen of the two (their
       ink: a box with a fill, a border or a shadow, a control or a drawing, else its text and its children's ink), so the
       padding of one block and the margin of the next are never both spent. The block above is the sibling that ends nearest
       above it and overlaps it across, wherever it comes in the page's order (a grid can place a later part above). Not a stack: a row (flex row), a table (a grid of three or more columns),
       inline items that share a line. A model that keeps room on purpose for a line still to come is listed in GAPS, each
       pair with its reason; `GAPS=0` (env) drops the list. */
    gaps(root, where) { if (!root || !root.getBoundingClientRect().height) return; n.gapRoots = (n.gapRoots || 0) + 1;
      const CTRL = /^(CANVAS|svg|IMG|VIDEO|INPUT|SELECT|BUTTON|TEXTAREA|IFRAME)$/, REP = /^(svg|CANVAS|IMG|VIDEO|IFRAME)$/, memo = new Map();
      const clear = c => /^rgba\(.*, 0\)$|^transparent$/.test(c), R = e => e.getBoundingClientRect();
      const vis = e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity !== 0 && !['absolute', 'fixed'].includes(c.position); };
      const own = e => { const c = getComputedStyle(e); return CTRL.test(e.tagName) || !clear(c.backgroundColor) || c.backgroundImage !== 'none' || c.boxShadow !== 'none' || ['Top', 'Bottom'].some(s => parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none' && !clear(c['border' + s + 'Color'])); };
      const ink = e => { if (memo.has(e)) return memo.get(e); let v = null; const r = R(e);
        if (r.width && r.height && vis(e) && own(e)) v = [r.top, r.bottom];
        else if (vis(e) || getComputedStyle(e).display === 'contents') { let a = Infinity, b = -Infinity;
          e.childNodes.forEach(t => { if (t.nodeType === 3 && t.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(t); [...g.getClientRects()].forEach(q => { if (q.height) { a = Math.min(a, q.top); b = Math.max(b, q.bottom); } }); }
            else if (t.nodeType === 1 && !(t.closest('svg') && t.tagName !== 'svg')) { const k = ink(t); if (k) { a = Math.min(a, k[0]); b = Math.max(b, k[1]); } } });
          if (a < b) v = [a, b]; }
        memo.set(e, v); return v; };
      const walk = e => { if (CTRL.test(e.tagName)) return; const ce = getComputedStyle(e);
        const row = ce.display.includes('flex') && ce.flexDirection.startsWith('row'), table = ce.display.includes('grid') && ce.gridTemplateColumns.split(' ').length >= 3;
        const prose = [...e.childNodes].some(t => t.nodeType === 3 && t.textContent.trim());
        const kids = [...e.children].filter(c => { const d = getComputedStyle(c).display; return R(c).height > 0 && vis(c) && (d !== 'inline' || !prose || REP.test(c.tagName)) && d !== 'table-cell'; });
        const inl = kids.filter(c => getComputedStyle(c).display === 'inline' && !REP.test(c.tagName));
        if (inl.some((a, i) => inl.some((b, j) => j > i && R(a).top < R(b).bottom - 1 && R(b).top < R(a).bottom - 1))) inl.forEach(c => kids.splice(kids.indexOf(c), 1));
        if (!row && !table) kids.forEach((B, i) => { const rb = R(B), kb = ink(B); if (!kb) return; let A = null, ka = null;
          for (let j = 0; j < kids.length; j++) { if (j === i) continue; const r = R(kids[j]), k = ink(kids[j]); if (!k || r.bottom > rb.top + 1 || r.right <= rb.left || r.left >= rb.right) continue; if (!ka || k[1] > ka[1]) { A = kids[j]; ka = k; } }
          const d = A && Math.round(kb[0] - ka[1]); if (!A || d <= 24) return;
          const ok = !window.__nogaps && GAPS.find(([a, b]) => A.matches(a) && B.matches(b)); if (ok) { n.gapKept = (n.gapKept || 0) + 1; return; }
          const k = where + '|' + ename(e) + '|' + ename(A) + '|' + ename(B); if ((api.gapSeen = api.gapSeen || new Set()).has(k)) return; api.gapSeen.add(k); n.gapFails = (n.gapFails || 0) + 1;
          fail(where, `${d} px between ${ename(A)} and ${ename(B)} in ${ename(e)} (24 at most)`); });
        kids.forEach(walk); if (row || table) [...e.children].forEach(c => { if (!kids.includes(c) && vis(c)) walk(c); }); };
      walk(root); },
    /* a mission tab as it first shows: an activity's host and the models in it; a mission's first case card and its tasks */
    /* a model's controls in two zones (adapter.js, part 3): Play or Pause is 44 px square (48 on a touch screen), filled,
       its icon centred; a step, restart or zoom button is the same size, quiet, and shows the house sign (an icon, or the
       minus or plus sign); the model's source note and its message take the house style (font, size, fill, left rule,
       inset: those of a note and a message in a reading model with no style of its own; 2.1's model builder's caption under
       its picture, "Your model", stays a caption, units/2/unit.css). Stepping is one control: step buttons beside the
       model's step segments (a segmented group labelled Step, or numbered segments: 4.4's "1 · Count") sit in that row,
       right after the segments, back, Play and forward side by side on one line, and no bar. A bar under the stage holds
       playback or a step button (never view controls, undo or restart alone: no row spent on them); where there is one,
       the model's playback, undo and view controls sit in it, 6 to 10 px under the stage, from its left edge, in the order
       of media players (previous, Play, next, the step count; restart, zoom out, zoom in, Reset view), on one line on a
       screen 768 px wide or more, and no other row of controls sits under the stage (a row with an answer box is an answer,
       not a control row). Playback with no bar and no step segments is playback the adapter's height trial kept in place
       at this window size (a bar there would make the model more than 8 px taller); view controls, undo and restart with
       no bar keep their places. In the setup zone a
       label is on the line of its control (or set over it, at its left edge: 2.5's predictor heads each choice so), never
       left at the end of a line with its control on the next. The stage is found as the adapter finds it (the largest drawing, 100 px tall
       or more, not in a control row). Measured on each reading model as it first shows and after each press, on each
       activity's models as it opens, once it is worked and after each press of their own buttons, and on each case's
       models before and after they are pressed. U2.BARS, when the page sets it, limits the models the bar is for, and
       the measure to them. A failure is reported once per model and kind. */
    controls(root, where) { if (!root || !root.getBoundingClientRect().width) return;
      if (window.U2 && U2.bars && !api.noLay) U2.bars();   /* the layout pass the next paint would run, so a press measured soon after it is not read half done (not in the negative test: the pass would mend its faults) */
      if (window.U2 && U2.BARS && !U2.BARS.some(k => root.dataset.sim === k || root.classList.contains(k))) return; n.ctlViews = (n.ctlViews || 0) + 1;
      const R = e => e.getBoundingClientRect(), shown = e => { const r = R(e); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); };
      api.ctlSeen = api.ctlSeen || new Set();
      const say = (k, m) => { const key = where.replace(/ after ".*$/, '') + '|' + k; if (api.ctlSeen.has(key)) return; api.ctlSeen.add(key); n.ctlFails = (n.ctlFails || 0) + 1; fail(where, m); };
      if (!api.house) { const card = $('.card.model') || document.body, d = document.createElement('div'); d.className = 'sim'; d.style.cssText = 'position:absolute;left:-9999px;top:0;width:600px';
        d.innerHTML = '<p class="simnote">x</p><p class="say">x</p><span style="background:var(--accent)">x</span>'; card.appendChild(d);
        const pick = (e, ks) => { const c = getComputedStyle(e); return Object.fromEntries(ks.map(k => [k, c[k]])); };
        api.house = { note: pick(d.children[0], ['fontFamily', 'fontSize', 'backgroundColor', 'borderLeftWidth', 'borderLeftStyle', 'borderLeftColor', 'paddingLeft']), say: pick(d.children[1], ['fontFamily', 'fontSize', 'paddingLeft', 'borderRadius']), accent: getComputedStyle(d.children[2]).backgroundColor };
        d.remove(); }
      const word = b => (b.getAttribute('aria-label') || b.textContent).replace(/\s+/g, ' ').trim();
      const role = b => { const k = b.dataset.icon || '', w = word(b);
        if (/^(play|pause)$/.test(k) || b.classList.contains('icpair')) return 'play';
        if (k === 'step-back' || /^(Previous step|Step back|Back|\u2190 Back)$/.test(w)) return 'back';
        if (k === 'step-forward' || /^(Next step|Step forward|Step|Next|Next \u2192|Next step \u2192|Next step \u25b6)$/.test(w)) return 'fwd';
        if (/^Undo\b/.test(w)) return 'undo';
        if (/^(reset|start-over|start-again|start|restart)$/.test(k) || /^(Reset|Start over|Start again|Start|Restart)$/.test(w)) return 'reset';
        if (/^(Zoom out|\u2212)$/.test(w)) return 'zout'; if (/^(Zoom in|\+)$/.test(w)) return 'zin'; if (w === 'Reset view') return 'view'; return null; };
      const S = matchMedia('(pointer:coarse)').matches ? 48 : 44, mid = r => [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
      const inAns = e => { const c = e.closest('.ans,.ask,.pick,.tasks,.task'); return !!c && c !== root && root.contains(c); };   /* the model's own answer parts (an activity's models sit in its task list) */
      /* a word the text names (the gate's own reading, not the adapter's): the model's text and that of the section, task or
         case around it, buttons left out; the model's script strings, where the word has another word beside it in the same
         string; a one-word label after press, click, tap, use or choose, or in quotes */
      /* the model's own code: from its U2.<name>=function to the next one (the page's scripts for a model made otherwise);
         string literals only, comments out; a button's label in a markup string is that button */
      if (api.js == null) { api.js = $$('script').map(x => x.text).join('\n').replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[\s;{}(),])\/\/[^\n]*/g, '$1'); api.srcText = {};
        const d = /\bU2\.(\w+)\s*=\s*function\b/g; let x; api.jsAt = []; while ((x = d.exec(api.js))) api.jsAt.push([x[1], x.index]); }
      const simName = root.dataset.sim || ($('[data-sim]', root) || { dataset: {} }).dataset.sim || '';
      if (api.srcText[simName] == null) { const i = simName ? api.jsAt.findIndex(a => a[0] === simName) : -1, t = i < 0 ? api.js : api.js.slice(api.jsAt[i][1], i + 1 < api.jsAt.length ? api.jsAt[i + 1][1] : api.js.length), o = []; let m;
        const re = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g;
        while ((m = re.exec(t))) o.push(m[0].slice(1, -1).replace(/<button\b[^>]*>[\s\S]*?<\/button>/g, ' | ').replace(/<\/?(?:b|i|em|strong|span|code|kbd|q|mark|sub|sup)\b[^>]*>/g, '').replace(/<[^>]*>/g, ' | ').replace(/\n/g, ' '));
        api.srcText[simName] = o.join('\n|\n'); }
      const textOf = e => { const t = []; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let x; while ((x = w.nextNode())) if (!x.parentElement.closest('button,script,style')) t.push(x.data); return t.join(' ').replace(/\s+/g, ' '); };
      const named = w => { const c = w.replace(/[\u2190\u2192\u25b6\u25c0\u25ba]/g, '').replace(/\s+/g, ' ').trim(); if (!c) return false; const one = !c.includes(' '), e = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const cue = '(?:press|click|tap|hit|use|choose|select|pick)\\s+[\'"\u2018\u201c]?', ctx = root.closest('section,.task,.casecard,.acthost,article') || root;
        if (new RegExp(one ? `(?:\\b${cue}${e}\\b|['"\u2018\u201c]${e}['"\u2019\u201d])` : `(?<![\\w-])${e}(?![\\w-])`, one ? 'i' : '').test(textOf(ctx))) return true;
        return new RegExp(one ? `\\b${cue}${e}\\b` : `(?:[A-Za-z][,.;:!?]?[ \\t]+${e}(?![\\w-])|(?<![\\w-])${e}[ \\t]+[a-z])`, one ? 'i' : '').test(api.srcText[simName]); };
      const showsWord = b => /\p{L}{2}/u.test(b.innerText || '') || (!/^(none|normal)$/.test(getComputedStyle(b, '::after').content) && R(b).width >= S + 24);
      const noPlay = !$$('button', root).some(b => !inAns(b) && role(b) === 'play');
      const tr = []; $$('button', root).filter(b => shown(b) && !inAns(b)).forEach(b => { const r = role(b); if (!r) return; tr.push([b, r]);
        const q = R(b), c = getComputedStyle(b), nm = `${r === 'play' ? 'Play' : r} "${word(b)}"`, filled = c.backgroundColor === api.house.accent;
        if (r === 'view') return;
        /* words: an undo; the forward step of a model with no Play (filled, the main action); a step or restart button whose
           word the text names (one that showed a word; a triangle's name is not shown unless it is that forward step) */
        const pri = r === 'fwd' && noPlay, wb = b.dataset.ui2wd != null ? b.dataset.ui2wd : (b.dataset.ui2wd = (!b.querySelector('svg') || b.getAttribute('aria-label') === b.title) && !b.classList.contains('icpair') && named(word(b)) ? '1' : '');
        if (r === 'undo' || pri || (wb && r !== 'play')) { if (wb && r !== 'undo' && !pri) { const key = where.replace(/ after ".*$/, '') + ' ' + word(b); n.ctlWords = n.ctlWords || []; if (!n.ctlWords.includes(key)) n.ctlWords.push(key); }
          if (!showsWord(b)) say(nm + 'word', `${nm} shows ${pri ? 'the sign, not its word (the forward step of a model with no Play)' : 'the sign, not its word, which the text names'}`);
          if (Math.abs(q.height - S) > 1 || q.width < S - 1) say(nm + 'size', `${nm} is ${Math.round(q.width)} x ${Math.round(q.height)} px, not ${S} px tall`);
          if (pri && !filled) say(nm + 'fill', `${nm} is not the filled primary (the forward step of a model with no Play)`); else if (!pri && filled) say(nm + 'fill', `${nm} is filled, not quiet`);
          return; }
        if (Math.abs(q.width - S) > 1 || Math.abs(q.height - S) > 1) say(nm + 'size', `${nm} is ${Math.round(q.width)} x ${Math.round(q.height)} px, not ${S} x ${S}`);
        if (r === 'play') { if (!filled) say(nm + 'fill', `${nm} is not the filled button`);
          const i = [...b.querySelectorAll('svg')].find(shown); if (!i) say(nm + 'icon', `${nm} shows no icon`); else { const a = mid(R(i)), m = mid(q); if (Math.abs(a[0] - m[0]) > 1.5 || Math.abs(a[1] - m[1]) > 1.5) say(nm + 'mid', `${nm}: its icon is ${Math.round(a[0] - m[0])}, ${Math.round(a[1] - m[1])} px off the centre`); } }
        else { if (filled) say(nm + 'fill', `${nm} is filled, not quiet`); if (!b.querySelector('svg') && !/^[\u2212+]$/.test(b.textContent.trim())) say(nm + 'sign', `${nm} shows a word, not the house sign`); }
        /* the house's line icon (restart) is drawn in line, not filled: a page's scoped rules can leave it a black shape */
        const li = b.querySelector('svg.ic.icr'); if (li && shown(li)) { const lc = getComputedStyle(li); if (lc.fill !== 'none' || lc.stroke === 'none') say(nm + 'line', `${nm}: its line icon is drawn filled (fill ${lc.fill}, stroke ${lc.stroke})`); } });
      $$('.simnote,.a3cap', root).filter(e => shown(e) && !e.closest('.mbprev')).forEach(e => { const c = getComputedStyle(e), d = Object.keys(api.house.note).filter(k => c[k] !== api.house.note[k]);
        if (d.length) say('note' + e.className, `the note ${ename(e)} differs from the house note in ${d.map(k => `${k} (${c[k]}, not ${api.house.note[k]})`).join(', ')}`); });
      $$('.say', root).filter(shown).forEach(e => { const c = getComputedStyle(e), d = Object.keys(api.house.say).filter(k => c[k] !== api.house.say[k]);
        if (d.length) say('say' + e.className, `the message ${ename(e)} differs from the house message in ${d.map(k => `${k} (${c[k]}, not ${api.house.say[k]})`).join(', ')}`); });
      const big = q => { let best = null, ba = 0; $$('canvas,svg,img', q).forEach(d => { if (d.closest('button,.ctl,.ui2bar') || (d.parentElement && d.parentElement.closest('svg'))) return; const r = R(d), a = r.width * r.height; if (r.height >= 100 && a > ba) { best = d; ba = a; } }); return best; };
      let best = big(root);
      /* the drawing the view controls act on (the nearest box around the row they came from, read at their mark, that holds a
         drawing) is the stage when it is not the largest (7.1's gas box beside its speed graph) */
      const vb = tr.find(([b, r]) => ['zout', 'zin', 'view'].includes(r));
      if (best && vb) { const b = vb[0]; let h = b.parentElement; if (b.dataset.ui2from) { const w = document.createTreeWalker(root, NodeFilter.SHOW_COMMENT); let c; while ((c = w.nextNode())) if (c.data === 'ui2:' + b.dataset.ui2from) { h = c.parentNode; break; } }
        for (; h && h !== root; h = h.parentElement) { const d = big(h); if (d) { best = d; break; } } }
      const stepSeg = g => { const bs = $$('button', g); if (bs.length < 2 || bs.some(x => role(x))) return false; const l = g.closest('.grp'), lab = l && $('.lab', l);
        return (!!lab && /^steps?\b/i.test(lab.textContent.trim())) || bs.every(x => /^\d+\s*(?:\u00b7|[.:)]\s+\D)/.test(word(x))); };
      const sseg = $$('.seg', root).find(g => shown(g) && !inAns(g) && stepSeg(g)), stepping = ['back', 'play', 'fwd'].map(x => (tr.find(([b, r]) => r === x) || [])[0]).filter(Boolean);
      if (sseg && stepping.length) { const row = sseg.closest('.ctl,.acts,.a3ctl,.steps'), kids = row ? [...row.children].flatMap(k => k.classList.contains('ui2tri') ? [...k.children] : [k]).filter(shown) : [], i0 = kids.findIndex(k => k === sseg || k.contains(sseg));
        if (!row || i0 < 0 || stepping.some((b, i) => kids[i0 + 1 + i] !== b) || stepping.some(b => Math.abs(R(b).top - R(stepping[0]).top) > 3))
          say('stepone', `stepping is split: ${stepping.map(b => role(b) + ' "' + word(b) + '"').join(', ')} not side by side right after its step segments, in the order back, Play, forward, on one line`); }
      if (best) { let s = best; const flow = e => { const c = getComputedStyle(e); return c.display !== 'none' && !['absolute', 'fixed'].includes(c.position) && R(e).height > 0; };
        while (s.parentElement && s.parentElement !== root && ![...s.parentElement.children].some(c => c !== s && flow(c))) s = s.parentElement;
        const st = R(s), play = tr.filter(([b, r]) => r !== 'reset'), bar = $('.ui2bar', root), hasBar = !!bar && shown(bar);
        /* the stepping row (step segments, then back, Play, forward) goes right under the stage, 8 px down and as wide as the
           stage's drawing, when it fits that width on one line and the height trial kept it there; else it stays where the
           model put it (above the stage). Never in a bar. Step segments with no back, Play or forward (5.1's silicon sphere) are
           a choice like any other and stay where the model put them. */
        if (sseg && stepping.length) { const row = sseg.closest('.ctl,.acts,.a3ctl,.steps'), key = innerWidth + 'x' + innerHeight;
          if (row && !row.closest('.ui2bar')) { const e = U2.stageEdges(s, root), rc = getComputedStyle(row), k = [...row.children].filter(x => { const c = getComputedStyle(x); return c.display !== 'none' && !['absolute', 'fixed'].includes(c.position); }),
              need = k.reduce((a, x) => { const xc = getComputedStyle(x); return a + R(x).width + (parseFloat(xc.marginLeft) || 0) + (parseFloat(xc.marginRight) || 0); }, 0) + (parseFloat(rc.columnGap) || 0) * Math.max(0, k.length - 1) + parseFloat(rc.paddingLeft) + parseFloat(rc.paddingRight);
            if (row.classList.contains('ui2steps')) { const q = R(row), d = Math.round(q.top - st.bottom);
              if (d < 6 || d > 10) say('steps8', `the stepping row is ${d} px under the stage, not 8`);
              if (Math.abs(q.left - e.l) > 2) say('stepsedge', `the stepping row starts ${Math.round(q.left - e.l)} px off the stage's left edge`); }
            else if (need <= e.w + .5 && root._ui2snb !== key) say('stepsfit', `the stepping row fits the stage's width on one line (${Math.round(need)} of ${Math.round(e.w)} px) but is not right under the stage`); } }
        if (hasBar && ![...bar.children].some(k => ['back', 'play', 'fwd'].includes(k.dataset.ui2))) say('baronly', `the bar holds no playback or step button (${[...bar.children].map(k => k.dataset.ui2 || ename(k)).join(', ')}): a row spent on it`);
        if (!hasBar && !sseg && play.some(([b, r]) => r === 'play' || r === 'fwd') && root._ui2nb !== innerWidth + 'x' + innerHeight) say('nobar', 'its playback is neither in a bar under the stage nor kept in place by the height trial');
        if (hasBar) { const out = play.filter(([b]) => !b.closest('.ui2bar')); if (out.length) say('bar', `${out.map(([b, r]) => r + ' "' + word(b) + '"').join(', ')} not in the bar under the stage`);
          { const q = R(bar), d = Math.round(q.top - st.bottom); if (d < 6 || d > 10) say('bar8', `the bar is ${d} px under the stage, not 8`);
            const kids = [...bar.children].filter(shown); if (innerWidth >= 768 && kids.some(k => Math.abs(R(k).top + R(k).height / 2 - (q.top + q.height / 2)) > 3)) say('bar1', 'the bar takes more than one line');
            const ord = ['back', 'play', 'fwd', 'count', 'undo', 'reset', 'zout', 'zin', 'view'], seq = kids.map(k => ord.indexOf(k.dataset.ui2));
            if (seq.some((x, i) => x < 0 || (i && x < seq[i - 1]))) say('order', `the bar's order is ${kids.map(k => k.dataset.ui2 || ename(k)).join(', ')}`);
            /* the bar's parts keep its gap (6 px or more apart); from undo or restart on (zoom and Reset view when there is
               neither) they sit at its right end */
            kids.forEach((k, i) => { if (i && R(k).left < R(kids[i - 1]).right + 5.5) say('touch', `the bar's ${kids[i - 1].dataset.ui2 || ename(kids[i - 1])} and ${k.dataset.ui2 || ename(k)} are ${Math.round(R(k).left - R(kids[i - 1]).right)} px apart, not 8`); });
            const e0 = kids.findIndex(k => ['undo', 'reset', 'zout', 'zin', 'view'].includes(k.dataset.ui2));
            if (e0 > 0) { const bc = getComputedStyle(bar), br = q.right - parseFloat(bc.paddingRight) - parseFloat(bc.borderRightWidth), gap = br - R(kids[kids.length - 1]).right;
              if (gap > 2) say('bend', `the bar's ${kids[e0].dataset.ui2} and the parts after it are not at its right end (${Math.round(gap)} px short)`); }
            /* the stage's left edge: the drawing's, as it shows (the drawing and the boxes around it as wide as it); a drawing
               from edge to edge of the model: the frame's 16 px inset */
            let x = best; while (x !== s && x.parentElement && x.parentElement !== s && Math.abs(R(x.parentElement).width - R(x).width) <= 2) x = x.parentElement;
            const rr = R(root); let sl = R(x).left; if (sl <= rr.left + 2 && R(x).right >= rr.right - 2) sl += 16;
            if (Math.abs(q.left - sl) > 2) say('edge', `the bar starts ${Math.round(q.left - sl)} px off the stage's left edge`); } }
        /* a row in a slot it shares with another part (one grid cell, the model shows one of them at a time: 2.4's mystery
           pick over its readouts) stays in the slot */
        const slot = c => { const p = c.parentElement; if (!p || !/grid/.test(getComputedStyle(p).display)) return false; const a = R(c);
          return [...p.children].some(x => x !== c && getComputedStyle(x).display !== 'none' && (b => Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4)(R(x))); };
        if (hasBar) $$('.ctl,.acts,.a3ctl', root).filter(c => !c.classList.contains('ui2bar') && !c.closest('.ui2bar') && !inAns(c) && shown(c) && c.querySelector('button,select,input') && !c.querySelector('input[type=text],input[type=number],input:not([type])') && R(c).top >= st.bottom - 1 && !slot(c))
          .forEach(c => say('under' + c.className, `a control row (${ename(c)}) sits under the stage`)); }
      $$('.grp>.lab,.ctl>.lab', root).filter(shown).forEach(l => { const c = l.nextElementSibling; if (!c || !shown(c)) return; const a = R(l), b = R(c);
        const line = b.top < a.bottom - 2 && b.left >= a.right - 1, over = Math.abs(b.left - a.left) <= 2 && b.top >= a.bottom - 2 && b.top - a.bottom <= 12;
        if (!line && !over) say('lab' + l.textContent, `the label "${l.textContent.trim()}" is not on the line of its control`); });
      /* a label whose controls all went into the bar is not left on its own (a mark of a moved part where they were) */
      $$('.grp>.lab,.ctl>.lab,.grp>label,.ctl>label', root).filter(l => shown(l) && !l.closest('.ui2bar') && !inAns(l)).forEach(l => { const g = l.parentElement;
        if ([...g.childNodes].some(x => x.nodeType === 8 && /^ui2:\d+$/.test(x.data)) && ![...g.children].some(x => x !== l && shown(x) && !x.matches('.lab,label')))
          say('alone' + l.textContent, `the label "${l.textContent.trim()}" is left without its control`); });
      /* restart at the right end of its row: outside the bar, the restart (or the group that holds it) is the last part of the
         row that holds the model's other controls beside it, at that row's right edge (a restart alone in its row: at the
         right edge of that row) */
      const isRow = p => { const c = getComputedStyle(p); return (c.display.includes('flex') && c.flexDirection.startsWith('row')) || (c.display.includes('grid') && c.gridTemplateColumns.trim().split(/\s+/).length > 1); };
      tr.filter(([b, r]) => r === 'reset' && !b.closest('.ui2bar')).forEach(([b]) => { let it = b, row = null;
        for (let p = b.parentElement; p && p !== root; it = p, p = p.parentElement) if (isRow(p) && $$('button,select,input', p).some(c => !it.contains(c) && shown(c))) { row = p; break; }
        if (!row) { it = b; for (let p = b.parentElement; p && p !== root; it = p, p = p.parentElement) if (isRow(p)) { row = p; break; } }
        if (!row) return; const rc = getComputedStyle(row), right = R(row).right - parseFloat(rc.paddingRight) - parseFloat(rc.borderRightWidth), q = R(it);
        const after = [...row.children].filter(k => k !== it && shown(k) && Math.abs(R(k).top - q.top) < q.height && R(k).left >= q.right - 1);
        if (after.length || right - q.right > 2) say('rend' + word(b), `the restart "${word(b)}" is not at the right end of its row (${Math.round(right - q.right)} px short${after.length ? ', ' + after.length + ' part(s) after it' : ''})`); });
      /* the setup zone is one wrapping row: no control row holds one button only right after another control row, and a
         wrapping row (flex) does not end with a lone button while the line above it holds two parts or more (a grid of
         buttons is the model's own) */
      const RWs = '.ctl,.acts,.a3ctl', fl = e => { const c = getComputedStyle(e); return c.display !== 'none' && !['absolute', 'fixed'].includes(c.position) && R(e).height > 0; };
      $$(RWs, root).filter(c => !c.closest('.ui2bar') && !inAns(c) && fl(c)).forEach(c => { const k = [...c.children].filter(fl);
        if (k.length === 1 && k[0].matches('button')) { let p = c.previousElementSibling; while (p && !fl(p)) p = p.previousElementSibling;
          if (p && p.matches(RWs) && !p.closest('.ui2bar') && !inAns(p) && isRow(p)) say('one' + word(k[0]), `the button "${word(k[0])}" stands alone in its own row under another control row`); }
        const cs = getComputedStyle(c); if (k.length >= 3 && cs.display.includes('flex') && cs.flexWrap !== 'nowrap') { const L = []; k.forEach(x => { const q = R(x), l = L.find(l => Math.abs(l.t - q.top) < q.height / 2); if (l) l.k.push(x); else L.push({ t: q.top, k: [x] }); });
          const a = L.length > 1 && L[L.length - 1].k, z = L.length > 1 && L[L.length - 2].k;
          /* a fault only where the line before could give it company: the button and the last part of that line fit on one
             line of the row (a narrow column, 6's case 3 at 1024 x 768 with its two 3D views side by side, leaves no choice) */
          const room = c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), g = parseFloat(cs.columnGap) || 0;
          const pair = a && z && R(z[z.length - 1]).width + g + R(a[0]).width + parseFloat(getComputedStyle(a[0]).marginLeft || 0) <= room + 1;
          if (a && a.length === 1 && a[0].matches('button') && z.length >= 2 && pair) say('last' + word(a[0]), `the button "${word(a[0])}" stands alone on the last line of its row`); } }); },
    /* the controls of the models in the activity of mission tab k, and again after each press of their own buttons (at
       most cap each, the answer's buttons left alone): run once the page's other checks are done, a press may change what
       an activity keeps */
    /* the negative test of the controls gate (env CTLNEG): on the first model with a bar, each rule is broken in turn and the
       gate must fail it: the bar's order, its distance from the stage, its one line, its left edge, a control row under
       the stage, Play's size and fill, a step button's sign, the note's and the message's style, a label left at a line's
       end. Each fault is made and measured before the page draws again (the adapter would set the bar right again) and
       undone after. */
    async ctlNeg() { const wait = ms => new Promise(r => setTimeout(r, ms)); const lay = $('#segLayout [data-l=all]'); if (lay) lay.click(); await wait(600);
      window.U2 && U2.kickAll && U2.kickAll(); await wait(300);
      const r = $$('[data-sim],.sim').find(e => !e.parentElement.closest('[data-sim],.sim') && $('.ui2bar [data-ui2=play]', e) && $('.ui2bar', e).children.length >= 3);
      if (!r) return [{ name: 'a model with Play and two more parts in its bar', caught: false }];
      r.scrollIntoView({ block: 'center' }); await wait(300);
      const bar = () => $('.ui2bar', r), st = (e, k, v) => e.style.setProperty(k, v, 'important');
      const F = [
        ['bar order', /bar's order/, () => { const b = bar(); b.insertBefore(b.children[1], b.children[0]); }],
        ['bar 30 px under the stage', /px under the stage, not 8/, () => st(bar(), 'margin-top', '30px')],
        ['bar on two lines', /more than one line/, () => { st(bar(), 'flex-wrap', 'wrap'); st(bar(), 'width', '60px'); st(bar(), 'min-width', '0'); }],
        ['bar off the left edge', /off the stage's left edge/, () => st(bar(), 'margin-left', '40px')],
        ['a control row under the stage', /sits under the stage/, () => { const d = document.createElement('div'); d.className = 'ctl ui2negrow'; d.innerHTML = '<button class="btn">x</button>'; bar().after(d);
          /* a bar in a tall picture's grid cell: the row goes in that cell too, under the bar (beside the picture it is a setup row) */
          const bs = bar().style; if (bs.gridColumn) { d.style.cssText = `grid-column:${bs.gridColumn};grid-row:${bs.gridRow};align-self:start;margin-top:${parseFloat(bs.marginTop) + bar().offsetHeight + 8}px`; } }],
        ['Play 60 px wide', /Play .* px, not/, () => { const b = $('[data-ui2=play]', r); st(b, 'width', '60px'); st(b, 'min-width', '60px'); st(b, 'max-width', 'none'); }],
        ['Play not filled', /not the filled button/, () => st($('[data-ui2=play]', r), 'background-color', 'rgb(255, 255, 255)')],
        ['a step button with a word', /shows a word/, () => { const b = $('.ui2bar .icstep', r) || $('.ui2bar [data-ui2=reset]', r); const v = b && b.querySelector('svg'); if (!v) return false; { const t = document.createTextNode('Step'); v.replaceWith(t); undo.push(() => t.replaceWith(v)); } }],
        ['a line icon filled', /line icon is drawn filled/, () => { const v = $('svg.ic.icr', r); if (!v) return false; st(v, 'fill', 'rgb(0, 0, 0)'); st(v, 'stroke', 'none'); }],
        ['the note in another size', /differs from the house note/, () => { const e = $('.simnote,.a3cap', r); if (!e) return false; st(e, 'font-size', '12px'); }],
        ['the message in another font', /differs from the house message/, () => { let e = $('.say', r); if (!e) { e = document.createElement('p'); e.className = 'say ui2negsay'; e.textContent = 'x'; r.appendChild(e); } st(e, 'font-family', 'serif'); }],
        ['two parts of the bar touching', /px apart, not 8/, () => { const k = bar().children[1]; if (!k) return false; st(k, 'margin-left', '-10px'); }],
        ["the bar's right end group pulled in", /not at its right end/, () => { const e = $('.ui2bar>.ui2end', r); if (!e || e === bar().children[0]) return false;
          /* only where the bar has room to give: a bar its parts fill has its end group at its right end already */
          const pv = e.previousElementSibling; if (e.getBoundingClientRect().left - pv.getBoundingClientRect().right <= 12) return false; st(e, 'margin-left', '8px'); }],
        ['a button the text names showing the sign', /not its word, which the text names/, () => { const g = document.createElement('div'); g.className = 'ctl ui2negrow';
          g.innerHTML = '<p class="ui2negsay">Press Start again to clear the model.</p><button class="btn icb" data-icon="start-again" aria-label="Start again" title="Start again"><svg class="ic icr" viewBox="0 0 24 24"><path d="M4.6 14.6a7.9 7.9 0 1 0 1.9-8.3L3.2 9.4"/></svg></button>'; r.prepend(g); }],
        ['the forward step of a model with no Play quiet', /not the filled primary/, () => { const m = $$('[data-sim],.sim').find(e => !e.parentElement.closest('[data-sim],.sim') && e.getBoundingClientRect().width && $('.ui2bar [data-ui2=fwd]', e) && !$$('button', e).some(b => /^(play|pause)$/.test(b.dataset.icon || '') || b.classList.contains('icpair')));
          if (!m) return false; m.scrollIntoView({ block: 'center' }); st($('.ui2bar [data-ui2=fwd]', m), 'background-color', 'rgb(255, 255, 255)'); return m; }],
        ['a restart not at the right end of its row', /not at the right end of its row/, () => { const g = document.createElement('div'); g.className = 'ctl ui2negrow'; g.style.cssText = 'display:flex;gap:8px';
          g.innerHTML = '<button class="btn">Go</button><button class="btn icb" data-icon="start-again" aria-label="Start again" title="Start again"><svg class="ic icr" viewBox="0 0 24 24"><path d="M4.6 14.6a7.9 7.9 0 1 0 1.9-8.3L3.2 9.4"/></svg></button><button class="btn">Mix</button>'; r.prepend(g); }],
        ['stepping split from its step segments', /stepping is split/, () => { const m = $$('[data-sim],.sim').find(e => !e.parentElement.closest('[data-sim],.sim') && e.getBoundingClientRect().width && $$('.seg', e).some(g => { const bs = $$('button', g), l = g.closest('.grp'), lab = l && $('.lab', l); return bs.length >= 2 && ((!!lab && /^steps?\b/i.test(lab.textContent.trim())) || bs.every(x => /^\d+\s*(?:\u00b7|[.:)]\s+\D)/.test((x.getAttribute('aria-label') || x.textContent).trim()))); }) && $$('button', e).some(b => /^(play|pause)$/.test(b.dataset.icon || '')) && !$('.ui2bar', e));
          if (!m) return false; const p = $$('button', m).find(b => /^(play|pause)$/.test(b.dataset.icon || '')), row = p.closest('.ctl,.acts,.a3ctl,.steps'); if (!row || !row.querySelector('.seg')) return false;
          const g = document.createElement('div'); g.className = 'ctl ui2negrow'; const mk = document.createComment('neg'); p.before(mk); g.appendChild(p); row.after(g); undo.push(() => mk.replaceWith(p)); m.scrollIntoView({ block: 'center' }); return m; }],
        ['a bar with view controls only', /holds no playback or step button/, () => { const m = $$('[data-sim],.sim').find(e => !e.parentElement.closest('[data-sim],.sim') && e.getBoundingClientRect().width && !$('.ui2bar', e) && $$('canvas,svg', e).some(d => d.getBoundingClientRect().height >= 100));
          if (!m) return false; const g = document.createElement('div'); g.className = 'ctl ui2bar ui2negrow'; g.innerHTML = '<button class="btn" data-ui2="view">Reset view</button>'; m.appendChild(g); m.scrollIntoView({ block: 'center' }); return m; }],
        ['playback kept out of a bar with no height trial', /neither in a bar under the stage nor kept in place/, () => { const k = innerWidth + 'x' + innerHeight, m = $$('[data-sim],.sim').find(e => !e.parentElement.closest('[data-sim],.sim') && e.getBoundingClientRect().width && e._ui2nb === k);
          if (!m) return false; m._ui2nb = 'none'; undo.push(() => { m._ui2nb = k; }); m.scrollIntoView({ block: 'center' }); return m; }],
        ['a stepping row that fits kept above the stage', /fits the stage's width on one line/, () => { const s0 = $('.ui2steps'); if (!s0) return false; const m = s0.closest('[data-sim],.sim'); let top = m; while (top.parentElement && top.parentElement.closest('[data-sim],.sim')) top = top.parentElement.closest('[data-sim],.sim');
          const mk = document.createComment('neg'); s0.before(mk); s0.classList.remove('ui2steps'); top.prepend(s0); undo.push(() => { mk.replaceWith(s0); s0.classList.add('ui2steps'); }); top.scrollIntoView({ block: 'center' }); return top; }],
        ['a stepping row 20 px off the stage', /stepping row is \d+ px under the stage/, () => { const s0 = $('.ui2steps'); if (!s0) return false; const m = s0.closest('[data-sim],.sim'), was = s0.style.marginTop;
          s0.style.marginTop = ((parseFloat(getComputedStyle(s0).marginTop) || 0) + 20) + 'px'; undo.push(() => { s0.style.marginTop = was; }); m.scrollIntoView({ block: 'center' }); return m; }],
        ['an undo out of the bar', /undo .* not in the bar under the stage/, () => { const g = document.createElement('div'); g.className = 'ctl ui2negrow'; g.innerHTML = '<button class="btn">Undo last step</button>'; r.prepend(g); }],
        ['a one-button row under a control row', /stands alone in its own row/, () => { const g = document.createElement('div'); g.className = 'ctl ui2negrow'; g.style.cssText = 'display:flex;gap:8px';
          g.innerHTML = '<button class="btn">One</button><button class="btn">Two</button>'; const h = document.createElement('div'); h.className = 'ctl ui2negrow'; h.style.cssText = 'display:flex'; h.innerHTML = '<button class="btn">Three</button>'; r.prepend(g, h); }],
        ["a lone button on a wrapped row's last line", /alone on the last line of its row/, () => { const g = document.createElement('div'); g.className = 'ctl ui2negrow'; g.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;width:300px';
          g.innerHTML = '<span style="display:inline-block;width:130px;height:30px"></span><span style="display:inline-block;width:130px;height:30px"></span><button class="btn">Show</button>'; r.prepend(g); }],
        ['a label left without its control', /left without its control/, () => { const g = document.createElement('div'); g.className = 'grp ui2negrow';
          g.innerHTML = '<span class="lab">Step</span><!--ui2:0-->'; const c = $$('.ctl:not(.ui2bar)', r).find(x => x.offsetParent && x.getBoundingClientRect().height && !x.closest('.ans,.ask,.pick,.tasks,.task')) || r; c.appendChild(g); }],
        ['a label left at a line end', /is not on the line of its control/, () => { const l = $('.grp>.lab,.ctl>.lab', r); if (!l) return false; const g = l.parentElement, sp = document.createElement('span'); sp.className = 'ui2negsp'; sp.style.cssText = 'display:inline-block;width:40px;height:4px;flex:none';
          l.before(sp); st(g, 'display', 'flex'); st(g, 'flex-wrap', 'wrap'); st(g, 'width', (l.getBoundingClientRect().width + 70) + 'px'); }],
      ];
      const out = [], undo = [];
      for (const [name, rx, f] of F) { const html = r.innerHTML.length, k0 = fails.length; api.ctlSeen = new Set(); const styles = $$('*', r).concat([r], $$('.ui2bar, .ui2bar *')).map(e => [e, e.getAttribute('style')]);
        const got0 = f(); if (got0 === false) { out.push({ name, caught: null }); continue; } api.noLay = 1; api.controls(got0 && got0.nodeType ? got0 : r, 'negative test: ' + name); api.noLay = 0; const got = fails.splice(k0); out.push({ name, caught: got.some(m => rx.test(m.split(': ').slice(1).join(': ').replace(/^negative test: [^:]*: /, ''))) || got.some(m => rx.test(m)), got: got.slice(0, 2) });
        $$('.ui2negrow,.ui2negsay,.ui2negsp', r).forEach(e => e.remove()); undo.splice(0).forEach(u => u()); styles.forEach(([e, v]) => { if (!e.isConnected) return; if (v == null) e.removeAttribute('style'); else e.setAttribute('style', v); });
        window.U2 && U2.bars && U2.bars(); await wait(120); }
      api.ctlSeen = new Set(); return out; },
    async actControls(k, cap) { const wait = ms => new Promise(r => setTimeout(r, ms)); const g = $('.tabs [data-go=mission]'); if (g) g.click(); $(`#mPick [data-m="${k}"]`).click(); await wait(500); window.U2 && U2.kickAll && U2.kickAll(); await wait(80);
      const nm = b => (b.getAttribute('aria-label') || b.textContent).replace(/\s+/g, ' ').trim().slice(0, 40);
      const roots = () => $$('#mCases .acthost [data-sim], #mCases .acthost .sim').filter(s => !s.parentElement.closest('[data-sim],.sim'));
      for (let i = 0; i < roots().length; i++) { let s = roots()[i]; s.scrollIntoView({ block: 'center' }); await wait(80); api.controls(s, `activity ${k} model ${ename(s)}`);
        const done = new Set(); for (let j = 0; j < cap; j++) { s = roots()[i]; if (!s) break; const b = $$('button', s).find(x => x.offsetParent && !x.disabled && !(x.closest('.ans,.ask,.pick,.tasks,.task') && s.contains(x.closest('.ans,.ask,.pick,.tasks,.task')) && x.closest('.ans,.ask,.pick,.tasks,.task') !== s) && !done.has(nm(x))); if (!b) break; done.add(nm(b));
          b.click(); await wait(150); window.U2 && U2.kickAll && U2.kickAll(); await wait(60); s = roots()[i]; if (!s) break; n.actPressed = (n.actPressed || 0) + 1;
          api.controls(s, `activity ${k} model ${ename(s)} after "${nm(b)}"`); api.collide(s, `activity ${k} model ${ename(s)} after "${nm(b)}"`); } } },
    ctlIn(scope, where) { $$(`${scope} [data-sim], ${scope} .sim`).filter(s => !s.parentElement.closest('[data-sim],.sim')).forEach(s => api.controls(s, where + ' model ' + ename(s))); },
    async gapTab(k) { $(`#mPick [data-m="${k}"]`).click(); await new Promise(r => setTimeout(r, 500)); window.U2 && U2.kickAll && U2.kickAll(); await new Promise(r => setTimeout(r, 60));
      const where = (LIVE.missions.tabs[k].act ? 'activity ' : 'mission ') + k + ' first view';
      $$('#mCases .acthost, #mCases .acthost .card.model, #mCases .acthost .sim, #mCases .casecard, #mCases #cTasks').forEach(e => { if (!e.parentElement.closest('.acthost .sim')) api.gaps(e, where); }); },
    /* no element inside a model or an activity host may match a rule of the lesson UI's own components (ui.css) as the page
       applies it (fenced out of models and activities, cssscope.py). The page's rules that are ui.css's are found by their
       selector with the fences taken off (a fence on "*" is printed without the "*") and by their declarations; :hover, :focus and :active are dropped, so a rule that
       would match on a touch counts. A rule may match there only when its subject (or, for a subject with no class or id, the
       nearest compound on its left that names one) is a kit model component the lesson UI restyles on purpose (convert.py
       MODEL_KEEP, window.__keep), and none of its other classes is matched by an element inside the model (".ans .btn").
       Rules on bare elements (p, button, h3) are the page's base styles and are not checked. */
    match(root, where) { if (!root || !window.__uicss) return;
      const nm = c => c.replace(/\([^()]*\)|\[[^\]]*\]/g, '').match(/[.#][\w-]+/g) || [];
      if (!api.mr) { const G = /:where\(:not\((\[data-sim\]|\.acthost)(, ?(\[data-sim\]|\.acthost) \*)?( \*)?\)\)/g, R = [], key = r => r.selectorText.replace(/(^|[\s>+~(,])(?=:where\(:not\((\[data-sim\]|\.acthost))/g, '$1*').replace(G, '') + '{' + r.style.cssText + '}';
        const walk = (l, f) => [...l].forEach(r => r.selectorText != null ? f(r) : r.cssRules && walk(r.cssRules, f)); const own = new Set(), sh = new CSSStyleSheet(); sh.replaceSync(window.__uicss); walk(sh.cssRules, r => own.add(key(r)));
        const split = s => { const o = []; let d = 0, c = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { o.push(c.trim()); c = ''; } else c += ch; } o.push(c.trim()); return o; };
        const comps = s => { const o = []; let d = 0, c = ''; for (const ch of s) { if ('(['.includes(ch)) d++; if (')]'.includes(ch)) d--; if (!d && ' >+~'.includes(ch)) { if (c) o.push(c); c = ''; } else c += ch; } if (c) o.push(c); return o; };
        const bare = s => s.replace(/::?(before|after|placeholder|marker|selection|-webkit-[\w-]+)\b/g, '').replace(/:(hover|focus-visible|focus|active)\b/g, '');
        [...document.styleSheets].forEach(ss => { try { walk(ss.cssRules, r => { if (!own.has(key(r))) return;
          split(r.selectorText).forEach(s => { const cs = comps(bare(s)), ni = cs.map((c, i) => nm(c).length ? i : -1).filter(i => i >= 0); if (!ni.length) return;
            const kept = i => nm(cs[i]).some(x => window.__keep.includes(x.slice(1))); const subj = kept(ni[ni.length - 1]);
            R.push({ sel: s.replace(G, ''), base: bare(s) || '*', subj, left: subj ? ni.filter(i => !kept(i)).map(i => cs[i]) : [] }); }); }); } catch (e) {} });
        api.mr = R; api.mhit = new Set(); n.uiRules = R.length; }
      n.matchChecks = (n.matchChecks || 0) + 1;
      for (const u of api.mr) { let els; try { els = [root, ...$$(u.base, root)].filter(x => x.matches(u.base)); } catch (e) { continue; }
        const e = els.find(x => { const h = x.closest('[data-sim], .acthost'); if (!h || x.matches('.acthost')) return false; if (!u.subj) return true;
          return u.left.some(c => { for (let a = x.parentElement; a && a.closest('[data-sim]'); a = a.parentElement) { try { if (a.matches(c)) return true; } catch (err) { return false; } } return false; }); });
        if (!e) continue; const k = where.replace(/ after ".*$/, '') + '|' + u.sel; if (api.mhit.has(k)) continue; api.mhit.add(k); n.matched = (n.matched || 0) + 1;
        fail(where, `${ename(e)} matches the lesson UI's rule "${u.sel}" (ui.css), meant for its own parts`); } },
    section(i) { const secs = $$('#s-read article > section'); const b = $('#pager [data-sec-go="' + i + '"]'); if (i && b) b.click(); const s = secs[i]; if (s.hidden) fail('section ' + i, 'the pager did not show it');
      const out = { id: s.id, title: s.dataset.title, watch: 0, practice: 0, checks: 0 };
      /* every block of the section is drawn, including block types a unit adds */
      [...s.children].filter(e => !e.hidden && !e.getBoundingClientRect().height).forEach(e => fail('section ' + s.id, 'a block is not drawn: <' + e.tagName.toLowerCase() + ' class="' + e.className + '">'));
      $$('[data-we]', s).forEach(root => { const ws = root.dataset.we.split(',').map(k => LIVE.we[k]);
        if (ws[0].kind === 'watch') { let g = 0; while ($('[data-n]', root) && g++ < 20) $('[data-n]', root).click(); if ($$('dd.hid', root).length) fail('worked example ' + ws[0].id, 'lines stay hidden'); out.watch++; return; }
        ws.forEach((w, k) => { const tab = $$('[role=tab]', root)[k]; if (tab) tab.click(); const host = $$('.tasksin', root)[k], where = 'worked example ' + w.id;
          if (host.hidden) return fail(where, 'its tab did not open');
          /* 6.2: the example's task is a model of the lesson's own (coefficient boxes, its own Check and message): empty boxes
             must get a message that is not a right answer; the answer, found by the page's own judge (U2.rxn.compare, 1 to 9
             in each box), must be accepted */
          if (w.kind === 'model') { const d = $('[data-sim]', host); if (!d) return fail(where, 'its model is not on the page');
            const ins = $$('input', d), b = $$('button', d).find(x => /check/i.test(x.textContent)), say = () => $('.say', d);
            if (!ins.length || !b) return fail(where, 'its model has no boxes or no Check button');
            const put = vs => { ins.forEach((x, j) => { x.value = vs[j]; x.dispatchEvent(new Event('input', { bubbles: true })); }); b.click(); };
            put(ins.map(() => ''));
            if (!say() || say().hidden || !say().textContent.trim() || say().classList.contains('ok')) fail(where, 'empty boxes got no message'); else n.misses++;
            let ans = null; const eq = d.dataset.eq, v = ins.map(() => 1);
            if (eq && U2.rxn && ins.length <= 5) for (let t = 0; t < 9 ** ins.length && !ans; t++) { let x = t; for (let j = 0; j < ins.length; j++) { v[j] = x % 9 + 1; x = Math.floor(x / 9); } if (U2.rxn.compare(eq, v.map(String)).kind === 'ok') ans = v.map(String); }
            if (!ans) return fail(where, 'no answer found by the page\'s own judge');
            put(ans); if (!say() || !say().classList.contains('ok')) fail(where, 'the right coefficients were not accepted'); else n.right++;
            out.practice++; return; }
          /* one task per answer field; with two or more, each part in turn, and only the last one's answer shows the worked answer */
          const parts = w.type === 'multi' ? w.parts : [w];
          parts.forEach((pw, j) => { const why = j === parts.length - 1 ? w.wex : '', at = where + (parts.length > 1 ? ' part ' + (j + 1) : '');
            if (pw.type === 'sel') choice(at, host, pw.opts.map(o => [o[1], o[0] === 'ok' ? 1 : 0, o[0] === 'ok' ? why : noYet(w.msg)]), pw.opts.map((o, j2) => j2));
            else number(at, host, { ...pw, why }, w.msg); });
          out.practice++; }); });
      $$('[data-check]', s).forEach(el => { const id = el.dataset.check, it = LIVE.items[id]; choice('check ' + id, el, it.opts, turn(it.opts.length, parseInt(id.slice(id.lastIndexOf('-r')+2)))); out.checks++; });
      out.overflow = document.documentElement.scrollWidth - innerWidth; return out; },
    agree() { $$('#agRows .ag').forEach(r => $('button', r).click()); return $$('#agRows [aria-pressed=true]').length; },
    reveal() { LIVE.ag.forEach((a, i) => $(`#agEnd .seg button[data-i="${i}"][data-v="${a[1]}"]`).click()); const b = $('#agShow'); if (!b || b.disabled) return fail('agree or disagree', 'cannot reveal'), 0; b.click();
      LIVE.ag.forEach((a, i) => expect('agree or disagree ' + (i + 1), $$('#agEnd .verdict')[i], a[2].replace(/^(Agree|Disagree)\. /, ''))); return $$('#agEnd .verdict').length; },
    sims(scope, sel) { const out = [];
      $$(sel || scope + ' [data-sim]').forEach(d => { const det = d.closest('details'); if (det) det.open = true;
        /* a model in a worked example's tab (6.2): its tab first */
        const th = d.closest('.tasksin'); if (th && th.hidden) { const k = [...th.parentElement.querySelectorAll(':scope > .tasksin')].indexOf(th), tab = th.parentElement.querySelectorAll('[role=tab]')[k]; if (tab) tab.click(); }
        let presses = 0, pauses = 0; const where = 'simulation ' + (d.dataset.sim || d.className.split(' ').slice(-1)[0]);
        /* Play, Pause and Reset are icons (adapter.js): each shows the icon of the model's own word for it, has that word as
           its name and tooltip, and is at least 40 px square. Every other button has a name too */
        const named = () => $$('button', d).forEach(b => { if (!b.offsetParent) return; const k = b.getAttribute('aria-label'), r = b.getBoundingClientRect();
          if (!(k || b.textContent).trim()) fail(where, 'a button has no name');
          stepBtn(b, where);
          if (WORDS.includes(b.innerText.trim()) && !b.classList.contains('icb')) fail(where, `"${b.innerText.trim()}" is a text button, not an icon`);
          if (!b.classList.contains('icb')) return;
          if (!icon(b)) fail(where, `the icon button "${k}" does not show its own icon, name and tooltip`); else n.icons++;
          if (r.width < 40 || r.height < 40) fail(where, `the icon button "${k}" is ${Math.round(r.width)} x ${Math.round(r.height)} px`); });
        const press = () => { $$('.seg button, .ctl .btn', d).forEach(b => { if (b.isConnected && !b.disabled) { b.click(); presses++; if (b.dataset.icon === 'pause') pauses++; named(); } }); };
        named(); sameSign(d, where);
        press(); $$('select', d).forEach(s => [...s.options].forEach(o => { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); presses++; }));
        $$('input[type=range]', d).forEach(r => [r.min, r.max, (+r.min + +r.max) / 2].forEach(v => { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); presses++; }));
        /* a picture that takes the keyboard is a control too (a model chosen by tapping its rows) */
        $$('canvas[tabindex]', d).forEach(cv => ['ArrowDown', 'ArrowDown', 'ArrowUp'].forEach(key => { cv.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); presses++; }));
        /* a model with its own buttons outside a control row (7.1's postulate sorter): those are pressed too */
        if (!presses) $$('button', d).forEach(b => { if (b.isConnected && !b.disabled && b.offsetParent) { b.click(); presses++; named(); } });
        press(); const c = $('canvas', d);
        /* a model with no control at all (7.6's table of vapor pressures) is static: reported, not failed */
        const still = !$$('button, select, input, canvas[tabindex], [tabindex="0"]', d).length;
        out.push({ sim: d.dataset.sim || d.className.split(' ').slice(-1)[0], presses, pauses, still, icons:$$('.btn.icb', d).length, canvas: c ? c.width + 'x' + c.height : 'none', readouts: $$('.ro', d).length, flat: $$('.ro > span', d).filter(v => /[A-Za-z)]\d/.test(v.textContent) && !$('sub', v) && /^(H|N|C|O|Na|K|Ca|Ba|Mg|Li|S|P|Cl|Br|F|I|\(|\d)+$/.test(v.textContent.split(/[ ,:;/·]/)[0])).length }); });
      return out; },
    /* an activity (the lesson's own code in the host): it draws, its controls respond, a stray answer in each of its
       answer boxes gets a message, and it is worked to the end as a student would, until it reports all of its total done
       and its mission is marked done. How: the unit's driver for it (units/<N>/drive.js, window.UI2DRIVE[k]) when there is
       one, a function that works the whole activity or { prep } that readies the model for each task of a task list; a
       task list is named by the unit's settings (UI2ACT.tasks) and answered from the activity's own data (its tasks' ans).
       In a task list each task must appear once the one before is solved and be accepted, the first one sent with Enter
       (it must reach the task's own Check), and a solved task must fold once the next is solved and open again from its
       title. Play, Pause, Reset and Start over must be icons */
    async activity(k) { const m = LIVE.missions.tabs[k], own = (window.MISSIONS || {})[k], where = 'activity ' + k; $(`#mPick [data-m="${k}"]`).click();
      const host = $('#mCases .acthost'); const out = { tab: k, act: true, total: m.total, inputs: 0, strays: 0, answered: 0, presses: 0, steps: 0, how: 'none' };
      if (!host || !host.children.length) { fail(where, 'nothing drawn'); return out; }
      const tick = (ms = 60) => new Promise(r => setTimeout(r, ms));
      const ndone = () => ((U2.store.get('cdone', {}) || {})[k]) || 0;
      const D = (window.UI2DRIVE || {})[k], A = (window.UI2ACT || {}).tasks, list = A && own && Array.isArray(own.tasks) && $(A.tasks, host);
      words(host, where);
      /* the model's own controls, pressed once each, before the run: not for a task list whose driver sets its model */
      if (!(D && D.prep)) { $$('.sim .seg button, .sim select, .sim input[type=range]', host).forEach(e => { if (e.tagName === 'BUTTON') { if (!e.disabled) e.click(); } else if (e.tagName === 'SELECT') { e.value = e.options[e.options.length - 1].value; e.dispatchEvent(new Event('change', { bubbles: true })); } else { e.value = e.max; e.dispatchEvent(new Event('input', { bubbles: true })); } out.presses++; });
        await tick(); }
      const boxes = () => $$('input[type=number], input[type=text], input:not([type])', host).filter(i => i.offsetParent && !i.disabled);
      const checkOf = i => { let n = i.parentElement; for (let d = 0; n && n !== host && d < 4; d++, n = n.parentElement) { const b = [...n.querySelectorAll('button')].find(b => /^Check/.test(b.textContent.trim())); if (b) return b; } return null; };
      for (const i of boxes()) { const b = checkOf(i); out.inputs++; if (!b) continue; const t = i.closest('.task') || i.parentElement.parentElement, before = t.innerText;
        i.value = '123456.7'; i.dispatchEvent(new Event('input', { bubbles: true })); b.click(); await tick();
        if (t.innerText === before) fail(where, 'a stray answer got no message: ' + plain(t.innerText).slice(0, 60)); else out.strays++; }
      const T = { tick, host, k, done: ndone, fail: what => fail(where, what), step: (what, ok) => { out.steps++; if (!ok) fail(where, what); },
        button: (root, label) => $$('button', root).find(b => b.textContent.trim() === label || b.getAttribute('aria-label') === label),
        click: async (root, label) => { const b = T.button(root, label); if (!b) { fail(where, `no button "${label}"`); return false; } if (!b.disabled) b.click(); await tick(); return true; } };
      if (typeof D === 'function') { out.how = 'driver'; try { await D(host, T); } catch (e) { fail(where, 'its driver stopped: ' + e.message); } }
      else if (list) { out.how = D && D.prep ? 'task list, driver' : 'task list';
        const ts = own.tasks, all = () => $$(A.tasks, host);
        for (let j = 0; j < ts.length; j++) { const el = all()[j];
          if (!el || !el.offsetParent) { fail(where, `task ${j + 1} does not appear after task ${j} is solved`); break; }
          if (D && D.prep) try { await D.prep(host, ts[j], j, T); } catch (e) { fail(where, `task ${j + 1}: its driver stopped: ${e.message}`); break; }
          const i = $(A.input, el); if (!i) { fail(where, `task ${j + 1} has no answer box`); break; }
          i.value = String(+(+ts[j].ans).toPrecision(6)); i.dispatchEvent(new Event('input', { bubbles: true }));
          if (j === 0) i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); else { const b = checkOf(i); if (b) b.click(); }
          await tick(120);
          if (!el.classList.contains(A.ok)) { fail(where, `task ${j + 1}: its answer ${i.value} was not accepted${j ? '' : ' (sent with Enter)'}`); break; }
          out.answered++;
          if (j > 0 && !all()[j - 1].classList.contains('ui2fold')) fail(where, `task ${j} did not fold when task ${j + 1} was solved`); }
        const f = all().find(t => t.classList.contains('ui2fold'));
        if (f) { $(A.head, f).click(); await tick(); if (f.classList.contains('ui2fold') || !$(A.input, f).offsetParent) fail(where, 'a folded task did not open from its title'); $(A.head, f).click(); await tick(); } }
      else if (own && Array.isArray(own.tasks)) { out.how = 'known answers';     /* a unit with no settings for its task lists: the j-th box is the j-th task */
        for (let j = 0; j < own.tasks.length; j++) { const i = boxes()[j]; if (!i) break; const b = checkOf(i); if (!b) break; const n0 = ndone();
          i.value = String(+own.tasks[j].ans.toPrecision(6)); i.dispatchEvent(new Event('input', { bubbles: true })); b.click(); await tick(); out.answered++; if (ndone() <= n0) break; } }
      await tick(); words(host, where);
      if (out.how !== 'none' && ndone() < m.total) fail(where, `worked to its end, it reports ${ndone()} of ${m.total} done`);
      if (ndone() >= m.total && !$(`#mPick [data-m="${k}"]`).classList.contains('done')) fail(where, 'the activity is solved but its mission is not marked done');
      out.done = ndone(); out.overflow = document.documentElement.scrollWidth - innerWidth; return out; },
    /* after a reload: what a driver says the activity keeps (its own saved state), on screen again */
    async kept(k) { const D = (window.UI2DRIVE || {})[k]; if (!D || !D.kept) return null; const g = $('.tabs [data-go=mission]'); if (g) g.click(); $(`#mPick [data-m="${k}"]`).click(); await new Promise(r => setTimeout(r, 200));
      const host = $('#mCases .acthost'), bad = []; try { D.kept(host, (what, ok) => { if (!ok) bad.push(what); }); } catch (e) { bad.push('its check stopped: ' + e.message); }
      bad.forEach(b => fail('activity ' + k + ' after a reload', b)); return bad.length; },
    async mission(k) { const m = LIVE.missions.tabs[k]; $(`#mPick [data-m="${k}"]`).click(); let solved = 0;
      for (const [ci, c] of m.cases.entries()) { $(`.cpath [data-case="${ci}"]`).click(); const host = $('#cTasks'), where = `mission ${k} case ${c.id}`;
        if (!shown($('.casecard h2')).includes(text(c.title))) fail(where, 'the case card shows another case');
        const next = () => { const b = $('[data-next]', host); if (b) b.click(); else fail(where, 'no button to go on'); };
        /* a task without a hint of its own: the line the page gives (app.js, KIT.num, the kit's missions controller's default; 2.1) */
        c.nums.forEach(nm => { number(where, host, nm, nm.hint || 'Not yet. Check which quantities to compare, then try again.'); next(); });
        /* the "name the idea" task: the case's options or the tab's set; the wrong message as the kit's controller gives it */
        if (c.pick) { const P = c.pick, os = P.opts || m.picks, no = o => P.no || m.pickNo || `Not ${o[1]}. Ask which model first had the idea this evidence needs. Earlier models lacked it; later ones inherited it.`;
          choice(where + ' ' + (m.pickLabel || 'Model'), host, os.map(o => [(o[2] || '') + o[1], o[0] === P.ans ? 1 : 0, o[0] === P.ans ? (/^Correct\b/.test(P.why) ? '' : 'Correct. ') + P.why : no(o)]), os.map((o, j) => j)); next(); }
        choice(where + ' Decide', host, c.opts, turn(c.opts.length, ci + 1));
        /* the page's pending microtasks run first (no timer does): a unit's observer labels the symbols a case draws (Unit 2), before the browser paints */
        await Promise.resolve(); api.iso(where, '#mCases', true); next();
        if (shown($('.fin h3', host)) !== 'Case solved') fail(where, 'the case did not finish'); else solved++; }
      if (m.next) expect(`mission ${k} closing line`, $('.fin .finnote', $('#cTasks')), m.next);
      return { tab: k, cases: m.cases.length, solved, chip: $(`#mPick [data-m="${k}"]`).classList.contains('done'), score: shown($('#mScore')), cta: shown($('.fin .cta')) }; },
    /* nuclide symbols (Unit 11): every one on screen is drawn and has its screen-reader label. labelsOnly skips symbols still
       waiting to be drawn, for a check made in the same task as the click that put them there */
    iso(where, scope, labelsOnly) { const r = $(scope); let k = 0; if (!labelsOnly) $$('details', r).forEach(d => d.open = true);
      if (!labelsOnly) $$('[data-iso]', r).forEach(e => { if (e.offsetParent && !$('.isn[role=img][aria-label]', e)) fail(where, 'nuclide symbol ' + e.dataset.iso + ' is not drawn'); });
      $$('.isn', r).forEach(e => { if (!e.offsetParent) return; k++; if (e.getAttribute('role') !== 'img' || !e.getAttribute('aria-label')) fail(where, 'a nuclide symbol has no screen-reader label'); });
      n.iso += k; return k; },
    /* a checkbox or radio button inside its label is tapped by its label: the label is measured. Both sides count, each
       unrounded (39.6 px is under 40), and the report gives width x height cut to a tenth of a pixel */
    targets() { return $$('button, a, input, select, summary').filter(e => e.offsetParent && !e.closest('.term, p, li, dd, td, .fb, .hintbox, figcaption') && !e.matches('.term'))
      .map(e => [e, (e.matches('input[type=checkbox], input[type=radio]') && e.closest('label') ? e.closest('label') : e).getBoundingClientRect()]).filter(([e, r]) => r.width && (r.height < 40 || r.width < 40))
      .map(([e, r]) => (e.className || e.tagName).toString().slice(0, 24) + ' "' + plain(e.getAttribute('aria-label') || e.textContent || e.value || '').slice(0, 18) + '" ' + (Math.floor(r.width * 10) / 10) + 'x' + (Math.floor(r.height * 10) / 10)); },
    /* the top bar leads to the lesson's three parts: the Read and Missions tabs, and Slides, a link out to the deck or,
       with no deck, a link marked unavailable */
    bar() { if (LIVE.page === 'case') { const a = $('.bar a.back'); if (!a || a.getAttribute('href') !== 'index.html' || $$('svg.ic', a).length !== 1) fail('top bar', 'the case file has no way back to the lessons, with its icon'); return 'case file'; }
      const t = $$('.bar .tabs [role=tab]').map(b => b.dataset.go).join(' '), s = $('.bar .slides');
      if (t !== 'read mission') fail('top bar', 'the tabs are ' + t);
      if (!s) fail('top bar', 'no Slides link'); else if (!s.getAttribute('href') && !(s.getAttribute('aria-disabled') === 'true' && s.title === 'Slides unavailable')) fail('top bar', 'Slides has no deck and is not marked unavailable');
      /* each with its icon, the same three as on the unit page's tiles */
      [...$$('.bar .tabs [role=tab]'), s].filter(Boolean).forEach(e => { if ($$('svg.ic', e).length !== 1) fail('top bar', '"' + plain(e.textContent) + '" has no icon'); });
      return s ? (s.getAttribute('href') || 'unavailable') : 'none'; },
    state() { stepsLate(); return { tabM: $('#tabM') ? shown($('#tabM')) : $$('#mPick .chip.done').length + '/' + LIVE.missions.order.length, overflow: document.documentElement.scrollWidth - innerWidth, fails: fails.splice(0), n }; },
  };
  window.__t = api;
  /* the case files' two activities of Units 6 to 8 (their own code, one shape): the briefing ends with a button to the first
     evidence file; the recommendation takes a claim, at least three evidence files and what the files cannot show, and its
     Check my plan says what is missing until the plan is one the case's own check accepts. A unit's drive.js names its
     accepted claim and choices: UI2CASE.plan(claim, evidence, limits) */
  const q = (s, r) => r.querySelector(s);
  const tick = (box, host, vals) => vals.forEach(v => { const c = q(`${box} input[value="${v}"]`, host); if (!c) throw new Error(`no choice ${v} in ${box}`); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); });
  window.UI2CASE = {
    brief: async (host, T) => { const go = q('#go', host); T.step('the briefing has its button to the first evidence file', !!go); if (go) { go.click(); await T.tick(200); } },
    plan: (claim, ev, lim) => Object.assign(async (host, T) => {
      await T.click(host, 'Check my plan'); const fb = () => q('#cfb', host);
      T.step('an empty plan gets a message', !fb().hidden && fb().classList.contains('no'));
      q(`[data-c="${claim}"]`, host).click(); await T.tick(); tick('#evs', host, ev); tick('#lims', host, lim);
      await T.click(host, 'Check my plan'); T.step('the plan is accepted', fb().classList.contains('ok')); },
      { kept: (host, ok) => { ok('the claim is still chosen', q(`[data-c="${claim}"]`, host).getAttribute('aria-pressed') === 'true');
          ok('the evidence is still chosen', ev.every(v => q(`#evs input[value="${v}"]`, host).checked));
          ok('what the files cannot show is still chosen', lim.every(v => q(`#lims input[value="${v}"]`, host).checked)); } }) };
}

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +W, height: +H } });
  const errs = [], fails = [];
  p.on('pageerror', e => errs.push((e.stack || e.message).split('\n').slice(0, 4).join(' ').slice(0, 420)));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); });
  const url = 'file://' + path.resolve(file);
  await p.goto(url); await p.evaluate(t => { localStorage.clear(); if (t === 'dark') localStorage.setItem('ui2:pref:theme', JSON.stringify('dark')); }, THEME); await p.goto(url); await p.waitForTimeout(700);
  if (THEME === 'dark' && await p.evaluate(() => document.documentElement.dataset.theme) !== 'dark') fails.push('the dark theme did not take');
  const CASE = await p.evaluate(() => LIVE.page === 'case');
  await p.evaluate(driver); await p.evaluate(g => { window.__nogaps = g; }, process.env.GAPS === '0');
  /* CTLNEG: the controls gate's negative test only (ctlNeg), then exit: 0 when every broken rule was caught */
  if (process.env.CTLNEG) { const r = await p.evaluate(() => __t.ctlNeg()); r.forEach(x => console.log(`${x.caught ? 'caught' : x.caught === null ? 'not applicable (no such part)' : 'MISSED'}: ${x.name}${x.caught === false ? ' ' + JSON.stringify(x.got) : ''}`));
    console.log(`controls gate negative test on ${path.basename(file)}: ${r.filter(x => x.caught).length} of ${r.filter(x => x.caught !== null).length} broken rules caught`); await b.close(); process.exit(r.every(x => x.caught !== false) ? 0 : 1); }
  /* the unit's activity drivers (units/<N>/drive.js), if it has any */
  const unitNo = await p.evaluate(() => (String(LIVE.id || '').match(/^u(\d+)/) || [])[1]);
  const DRIVE = unitNo && path.join(__dirname, 'units', unitNo, 'drive.js');
  const drive = async () => { if (DRIVE && require('fs').existsSync(DRIVE)) await p.addScriptTag({ content: require('fs').readFileSync(DRIVE, 'utf8') }); };
  await drive();
  /* the lesson UI's stylesheet the page was built with (collide); UICSS names another, to check a page built before a change */
  await p.evaluate(([t, k]) => { window.__uicss = t; window.__keep = k; }, [require('fs').readFileSync(process.env.UICSS || path.join(__dirname, 'ui.css'), 'utf8'),
    require('fs').readFileSync(path.join(__dirname, 'convert.py'), 'utf8').match(/^MODEL_KEEP = \(([^)]*)\)/m)[1].match(/[\w-]+/g)]);
  const slides = await p.evaluate(() => __t.bar());
  const take = async () => { const s = await p.evaluate(() => __t.state()); fails.push(...s.fails); return s; };
  const nsec = await p.evaluate(() => document.querySelectorAll('#s-read article > section').length);
  const tot = { watch: 0, practice: 0, checks: 0 }; let small = new Set(), over = 0;
  if (!CASE && await p.evaluate(() => __t.agree()) !== await p.evaluate(() => LIVE.ag.length)) fails.push('agree or disagree: not every statement took an answer');
  for (let i = 0; i < nsec; i++) {
    const r = await p.evaluate(i => __t.section(i), i); await p.waitForTimeout(120);
    await p.evaluate(i => __t.edges('#' + document.querySelectorAll('#s-read article > section')[i].id), i);
    tot.watch += r.watch; tot.practice += r.practice; tot.checks += r.checks; over = Math.max(over, r.overflow);
    await p.evaluate(i => __t.iso('section ' + i, '#s-read'), i);
    (await p.evaluate(() => __t.targets())).forEach(t => small.add(t));
  }
  const verdicts = CASE ? 0 : await p.evaluate(() => __t.reveal());
  if (!CASE) { await p.evaluate(() => document.querySelector('#segLayout [data-l=all]').click()); await p.waitForTimeout(300); }
  if (!CASE) await p.evaluate(c => __t.pressEdges('#s-read', c), +(process.env.PRESS || 10));
  const rsims = CASE ? [] : await p.evaluate(() => __t.sims('#s-read')); await p.waitForTimeout(500);
  const s1 = await take();
  if (!CASE) { await p.click('.tabs [data-go=mission]'); await p.waitForTimeout(300); }
  const order = await p.evaluate(() => LIVE.missions.order), mis = [], msims = [];
  const acts = [];
  for (const k of order) { await p.evaluate(k => __t.gapTab(k), k); await p.evaluate(k => __t.ctlIn('#mCases .acthost', 'activity ' + k), k);
    if (await p.evaluate(k => !!LIVE.missions.tabs[k].act, k)) { acts.push(await p.evaluate(k => __t.activity(k), k)); await p.waitForTimeout(300); await p.evaluate(k => __t.ctlIn('#mCases .acthost', 'activity ' + k + ' worked'), k); await p.evaluate(k => __t.collide(document.querySelector('#mCases'), 'activity ' + k), k); (await p.evaluate(() => __t.targets())).forEach(t => small.add(t));
      if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, `${path.basename(file, '.html')}-${W}x${H}-mission-${k}-done.png`), fullPage: true }); continue; }
    mis.push(await p.evaluate(k => __t.mission(k), k)); await p.waitForTimeout(150); await p.evaluate(k => __t.collide(document.querySelector('#mCases'), 'mission ' + k), k); await p.evaluate(k => __t.iso('mission ' + k, '#s-mission'), k); (await p.evaluate(() => __t.targets())).forEach(t => small.add(t));
    if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, `${path.basename(file, '.html')}-${W}x${H}-mission-${k}-done.png`) }); }
  /* models that sit in a case's evidence: placed there as data-sim, or made there by the lesson's own code (a .sim) */
  for (const k of order) { const n = await p.evaluate(k => LIVE.missions.tabs[k].cases.length, k);
    for (let ci = 0; ci < n; ci++) { await p.evaluate(([k, ci]) => { document.querySelector(`#mPick [data-m="${k}"]`).click(); document.querySelector(`.cpath [data-case="${ci}"]`).click(); }, [k, ci]); await p.waitForTimeout(250);
      await p.evaluate(w => __t.gaps(document.querySelector('#mCases .casecard'), w), `mission ${k} case ${ci}`);
      if (!await p.evaluate(() => !!document.querySelector('#mCases .casecard [data-sim], #mCases .casecard .sim'))) continue;
      await p.evaluate(w => __t.ctlIn('#mCases .casecard', w), `mission ${k} case ${ci}`);
      msims.push(...await p.evaluate(() => __t.sims('#mCases', '#mCases .casecard [data-sim], #mCases .casecard .sim:not([data-sim] .sim):not([data-sim])'))); await p.waitForTimeout(300); await p.evaluate(w => __t.ctlIn('#mCases .casecard', w), `mission ${k} case ${ci} pressed`); over = Math.max(over, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth))); } }
  const s2 = await take(); over = Math.max(over, s2.overflow);
  /* saved answers survive a reload */
  await p.reload(); await p.waitForTimeout(600);
  await p.evaluate(driver); await drive(); let keptRuns = 0;
  for (const a of acts) { const r = await p.evaluate(k => __t.kept(k), a.tab); if (r !== null) keptRuns++; }
  for (const a of acts) await p.evaluate(([k, c]) => __t.actControls(k, c), [a.tab, +(process.env.PRESS || 10)]);
  const s3 = await p.evaluate(() => __t.state()); fails.push(...s3.fails);
  const after = await p.evaluate(() => ({ tabM: document.querySelector('#tabM') ? document.querySelector('#tabM').textContent : document.querySelectorAll('#mPick .chip.done').length + '/' + LIVE.missions.order.length, solved: document.querySelectorAll('#s-read .opt.ok').length, we: document.querySelectorAll('#s-read .fb.ok, #s-read .tasksin input:disabled').length }));
  mis.forEach(m => { if (m.solved !== m.cases || !m.chip) fails.push(`mission ${m.tab}: ${m.solved} of ${m.cases} cases solved, chip done: ${m.chip}`); });
  const unsolved = acts.filter(a => a.done < a.total).length;   /* an activity with no answer data in its own code is not solved by this check */
  if (s2.tabM !== (order.length - unsolved) + '/' + order.length || after.tabM !== s2.tabM) fails.push(`missions counter: ${s2.tabM} before reload, ${after.tabM} after`);
  acts.forEach(a => { over = Math.max(over, a.overflow); });
  if (!CASE && verdicts !== (await p.evaluate(() => LIVE.ag.length))) fails.push('agree or disagree: verdicts missing');
  [...rsims, ...msims].forEach(s => { if (!s.presses && !s.still) fails.push('simulation ' + s.sim + ': no control found'); if (s.flat) fails.push('simulation ' + s.sim + ': a readout shows a formula without subscripts'); });
  if (over > 0) fails.push('the page is wider than the screen by ' + over + ' px');
  /* a script error the unit lists as one the published page raises the same way (units/<N>/known-errors.json, with its
     evidence) is reported, not failed; every other script error fails */
  const KNOWN = unitNo && path.join(__dirname, 'units', unitNo, 'known-errors.json');
  const known = KNOWN && require('fs').existsSync(KNOWN) ? JSON.parse(require('fs').readFileSync(KNOWN, 'utf8')).filter(k => k.page === path.basename(file)) : [];
  const knownSeen = errs.filter(e => known.some(k => e.includes(k.match)));
  fails.push(...errs.filter(e => !knownSeen.includes(e)).map(e => 'script error: ' + e));
  const n = s2.n;
  console.log(`${path.basename(file)} at ${W}x${H}${THEME === 'dark' ? ' dark' : ''}: ${nsec} sections | worked examples ${tot.watch} watched, ${tot.practice} solved | ${tot.checks} checks | missions ${mis.map(m => m.solved + '/' + m.cases).join(' ')} (${s2.tabM})`
    + (acts.length ? ` | activities ${acts.map(a => `${a.tab} ${a.done}/${a.total} (${a.how}: ${a.answered} tasks answered, ${a.steps} steps, ${a.inputs} answer boxes, ${a.strays} stray messages, ${a.presses} model controls)`).join(', ')}${keptRuns ? `, ${keptRuns} kept after a reload` : ''}` : '')
    + ` | messages matched: ${n.slips} wrong paths, ${n.misses} stray values, ${n.right} worked answers, ${n.choices} choices${n.figs ? `, ${n.figs} answers with too many figures` : ''}${n.held ? `, ${n.held} held sentences (guards.json)` : ''}${n.stand ? `, ${n.stand} bare "Not yet." given the page's line` : ''}${n.bare ? `, bare "Not yet." left at: ${[...new Set(n.bare)].join('; ')}` : ''}${n.iso ? ` | ${n.iso} nuclide symbols drawn` : ''} | ${n.icons} icon buttons checked${n.steps ? `, ${n.steps} step buttons` : ''}${n.edges ? `, ${n.edges} reading models measured for their card edge` : ''}${n.pressed ? `, again after ${n.pressed} presses in ${n.pressModels} models` : ''}${n.collideChecks ? `, ${n.collideChecks} models and missions checked against the lesson UI's own rules (${n.uiRules || 0} ui.css selectors on the page, their ::before and ::after included)` : ''}${n.gapRoots ? ` | ${n.gapRoots} models, activities and cases measured for gaps over 24 px${n.gapKept ? ` (${n.gapKept} kept on purpose, GAPS)` : ''}` : ''}${n.ctlViews || s3.n.ctlViews ? ` | controls (two zones) checked on ${(n.ctlViews || 0) + (s3.n.ctlViews || 0)} model views${s3.n.actPressed ? `, ${s3.n.actPressed} of them after a press in an activity's model` : ''}${((w) => w.size ? `, ${w.size} step or restart buttons keep the word the text names (${[...w].join('; ')})` : '')(new Set([...(n.ctlWords || []), ...(s3.n.ctlWords || [])]))}` : ''} | models ${[...rsims, ...msims].map(s => s.sim + ' ' + s.presses + (s.icons ? ` (${s.icons} icons${s.pauses ? ', Pause shown' : ''})` : '')).join(', ')} | slides ${slides}`
    + ` | after reload: ${after.tabM}, ${after.solved} choices kept | overflow ${over} | targets under 40 px: ${small.size ? [...small].join('; ') : 'none'}`
    + (knownSeen.length ? ` | ${knownSeen.length} script errors the published page raises too (known-errors.json)` : ''));
  if (fails.length) { console.log('FAILED ' + fails.length); fails.slice(0, 40).forEach(f => console.log('  - ' + f)); }
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.message.slice(0, 800)); process.exit(1); });
