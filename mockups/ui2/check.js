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
  /* a step button (a model's plain triangle with a name of its own) shows the step sign, a triangle against a bar, not
     Play's triangle: one drawn sign, the model's name kept, the triangle still its text */
  const STEPS = ['\u25c0', '\u25b6'];
  /* a named triangle still plain is looked at again once this script has returned: a model that makes its scene again
     on a press names its new buttons in that press, and the adapter draws their sign right after it (a microtask, which
     runs before the next paint for a student's click, but only after this script returns here). It fails if it is still
     on the page as a plain triangle then */
  const lateSteps = new Map();
  const stepsLate = () => { lateSteps.forEach((where, b) => { if (b.isConnected && b.offsetParent && STEPS.includes(b.innerText.trim()) && !b.classList.contains('icstep')) fail(where, `the step button "${b.getAttribute('aria-label')}" shows a plain triangle, not the step sign`); }); lateSteps.clear(); };
  /* one control row (the nearest .grp, .ctl, .a3ctl or .seg around a button) never shows the same sign on two buttons
     with different names: an icon button's sign is its icon (Reset and Start over share one), a text button's is its one
     symbol when it has no letter or digit, and a plain right-pointing triangle is Play's sign */
  const signOf = b => { const d = b.dataset.icon; if (d && (b.classList.contains('icb') || b.classList.contains('icstep'))) return d === 'start-over' ? 'reset' : d;
    const t = b.innerText.trim(); return [...t].length === 1 && !/[\p{L}\p{N}]/u.test(t) ? (t === '\u25b6' ? 'play' : t) : null; };
  const sameSign = (root, where) => { const rows = new Map();
    $$('button', root).forEach(b => { if (!b.offsetParent) return; const k = signOf(b), row = b.closest('.grp, .ctl, .a3ctl, .seg'); if (!k || !row) return;
      const m = rows.get(row) || new Map(); rows.set(row, m); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(b.getAttribute('aria-label') || b.innerText.trim()); });
    rows.forEach(m => m.forEach((names, k) => { if (names.size > 1) fail(where, `one control row shows the same sign (${k}) for ${[...names].map(x => '"' + x + '"').join(' and ')}`); })); };
  const stepBtn = (b, where) => { const t = b.innerText.trim(), k = b.getAttribute('aria-label'), r = b.getBoundingClientRect();
    if (STEPS.includes(t) && k) lateSteps.set(b, where);
    if (!b.classList.contains('icstep')) return;
    if (!k || !STEPS.includes(b.textContent) || $$('svg', b).length !== 1 || !$$('svg rect', b).length || b.dataset.icon !== (b.textContent === STEPS[0] ? 'step-back' : 'step-forward')) fail(where, `the step button "${k}" does not show its step sign and name`); else n.steps = (n.steps || 0) + 1;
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
    if (held.length) { const c = el.cloneNode(true); $$('.ui2held', c).forEach(x => x.remove()); a = plain(c.textContent);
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
        api.measure(card, sim, '', new Set()); api.collide(sim, 'model ' + card.id); } },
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
          if (!card.getBoundingClientRect().width) break; api.measure(card, sim, what, seen); api.collide(sim, 'model ' + card.id + what); } } },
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
  await p.evaluate(driver);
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
  for (const k of order) { if (await p.evaluate(k => !!LIVE.missions.tabs[k].act, k)) { acts.push(await p.evaluate(k => __t.activity(k), k)); await p.waitForTimeout(300); await p.evaluate(k => __t.collide(document.querySelector('#mCases'), 'activity ' + k), k); (await p.evaluate(() => __t.targets())).forEach(t => small.add(t));
      if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, `${path.basename(file, '.html')}-${W}x${H}-mission-${k}-done.png`), fullPage: true }); continue; }
    mis.push(await p.evaluate(k => __t.mission(k), k)); await p.waitForTimeout(150); await p.evaluate(k => __t.collide(document.querySelector('#mCases'), 'mission ' + k), k); await p.evaluate(k => __t.iso('mission ' + k, '#s-mission'), k); (await p.evaluate(() => __t.targets())).forEach(t => small.add(t));
    if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, `${path.basename(file, '.html')}-${W}x${H}-mission-${k}-done.png`) }); }
  /* models that sit in a case's evidence: placed there as data-sim, or made there by the lesson's own code (a .sim) */
  for (const k of order) { const n = await p.evaluate(k => LIVE.missions.tabs[k].cases.length, k);
    for (let ci = 0; ci < n; ci++) { await p.evaluate(([k, ci]) => { document.querySelector(`#mPick [data-m="${k}"]`).click(); document.querySelector(`.cpath [data-case="${ci}"]`).click(); }, [k, ci]); await p.waitForTimeout(250);
      if (!await p.evaluate(() => !!document.querySelector('#mCases .casecard [data-sim], #mCases .casecard .sim'))) continue;
      msims.push(...await p.evaluate(() => __t.sims('#mCases', '#mCases .casecard [data-sim], #mCases .casecard .sim:not([data-sim] .sim):not([data-sim])'))); await p.waitForTimeout(300); over = Math.max(over, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth))); } }
  const s2 = await take(); over = Math.max(over, s2.overflow);
  /* saved answers survive a reload */
  await p.reload(); await p.waitForTimeout(600);
  await p.evaluate(driver); await drive(); let keptRuns = 0;
  for (const a of acts) { const r = await p.evaluate(k => __t.kept(k), a.tab); if (r !== null) keptRuns++; }
  fails.push(...(await p.evaluate(() => __t.state())).fails);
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
    + ` | messages matched: ${n.slips} wrong paths, ${n.misses} stray values, ${n.right} worked answers, ${n.choices} choices${n.figs ? `, ${n.figs} answers with too many figures` : ''}${n.held ? `, ${n.held} held sentences (guards.json)` : ''}${n.iso ? ` | ${n.iso} nuclide symbols drawn` : ''} | ${n.icons} icon buttons checked${n.steps ? `, ${n.steps} step buttons` : ''}${n.edges ? `, ${n.edges} reading models measured for their card edge` : ''}${n.pressed ? `, again after ${n.pressed} presses in ${n.pressModels} models` : ''}${n.collideChecks ? `, ${n.collideChecks} models and missions checked against the lesson UI's own rules (${n.uiRules || 0} ui.css selectors on the page, their ::before and ::after included)` : ''} | models ${[...rsims, ...msims].map(s => s.sim + ' ' + s.presses + (s.icons ? ` (${s.icons} icons${s.pauses ? ', Pause shown' : ''})` : '')).join(', ')} | slides ${slides}`
    + ` | after reload: ${after.tabM}, ${after.solved} choices kept | overflow ${over} | targets under 40 px: ${small.size ? [...small].join('; ') : 'none'}`
    + (knownSeen.length ? ` | ${knownSeen.length} script errors the published page raises too (known-errors.json)` : ''));
  if (fails.length) { console.log('FAILED ' + fails.length); fails.slice(0, 40).forEach(f => console.log('  - ' + f)); }
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.message.slice(0, 800)); process.exit(1); });
