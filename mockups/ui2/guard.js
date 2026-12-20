/* Guards: a mission answer that a model of the reading would show is masked until the student has solved that task, and a
   wrong-answer message that would give away a later step of a case holds that sentence back until that step is solved.
   Data, per unit: units/<N>/guards.json, {"models": [...], "holds": [...]}. convert.py puts this file and the lesson's
   own entries into a lesson page only where the lesson has any, so every other page is unchanged.

   A model guard: {"id", "lesson", "model": the data-sim name, "readouts": [{"ro": "label"} | {"sel": "css"}], "closes": the
   task it guards, as leaks.js names it, "task": {"case": id, "num": j} or {"act": the activity's store key, "i": task index},
   "answer", "tol" and "unit" as the task has them, "note"}. While the task
   is unsolved in the student's saved work, a readout of that model in the reading (a kit readout whose label starts with
   "label", or the elements "css" selects) that shows the answer, by the match rule below, is masked with a short note.
   The note names the task when it fits on one line of the readout: "Solve Launch day, task 3 first" (an activity's task),
   "Solve Compare the fuels, case 4 first" (the case's number on the mission's path; convert.py writes it as "name" from
   the guard's "closes" and the lesson's missions, and stops the build when the missions have no such task);
   otherwise it reads "Solve the mission first" and the full name is its tooltip. The
   model's code, its text and its other readouts are untouched; once the task is solved the readout shows again. The mask is
   applied when the model writes the readout (a MutationObserver, before the next paint), after any click, input or
   change on the page, and on a storage change from another tab. Text the model draws into a canvas is masked as it is
   drawn: a matching number is drawn as "?" (fillText and strokeText of a canvas in the reading's model); the models draw
   again (U2.kickAll) when a guard is lifted.

   A hold: {"lesson", "case", "step": "n1" (number task 1), "pick", "sentence", "reveals": "pick" | "decide" | "n2"}.
   While the case's step "step" is shown and the step it reveals is unsolved, that exact sentence of its wrong-answer
   message, hint or option feedback is hidden (span.ui2held). A hint box left empty by it is hidden too, and so is the
   "Need a hint?" link when the whole hint is held. A number task's wrong-answer message that a hold leaves as a bare
   "Not yet." takes the page's own line for a wrong number with no hint of its own (app.js, "Check which quantities to
   compare, then try again."), which says nothing about the answer (span.ui2stand).

   The match rule is the one leaks.js uses (leaks.js loads this file): a shown number matches an answer when the answer
   would be accepted (within the task's tolerance, at least 0.5 %) and the two are one number to the coarser of their
   precisions. A number is read as leaks.js reads it; a hyphen between a letter and a number is a name's hyphen
   (polonium-218 shows 218), not a minus sign. */
(function (G) {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const RX = /[−–-]?\d[\d,]*\.?\d*(?:\s*×\s*10[⁻−-]?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g;
  G.num = s => { s = s.replace(/[⁻−–]/g, '-').replace(/,/g, '');
    const m = /^(-?\d*\.?\d+)\s*(?:×\s*10\s*(-?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹-]+))?$/.exec(s.trim()); if (!m) return NaN;
    const e = m[2] ? +m[2].split('').map(c => SUP.includes(c) ? SUP.indexOf(c) : c).join('') : 0; return +m[1] * Math.pow(10, e); };
  /* every number a text shows: [value, as written] */
  G.numbers = t => { const out = []; let m; RX.lastIndex = 0;
    while ((m = RX.exec(t))) { let s = m[0]; if (/^[−–-]/.test(s) && m.index > 0 && /\p{L}/u.test(t[m.index - 1])) s = s.slice(1);
      const v = G.num(s); if (isFinite(v)) out.push([v, s.trim()]); }
    return out; };
  /* half a unit in the last place a number is written to (2.40: 0.005; 39: 0.5) */
  G.half = s => { const m = /\.(\d+)/.exec(String(s).replace(/×.*$/, '')); return 0.5 * Math.pow(10, -(m ? m[1].length : 0)); };
  /* a task's answer as a model would show it: an answer whose unit carries the power of ten ("× 10⁻⁷ M", Unit 9) is that
     number times the power; tol is the task's tolerance in the same scale, at least 0.5 % of the answer */
  G.fold = (ans, tol, unit) => { const m = /^\s*×\s*10([⁻−-]?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(unit || ''); let k = 1;
    if (m) k = Math.pow(10, +m[1].replace(/[⁻−]/g, '-').split('').map(c => SUP.includes(c) ? SUP.indexOf(c) : c).join(''));
    return { ans: ans * k, tol: Math.max(tol || 0, Math.abs(ans) * .005) * k, own: /e/i.test(String(ans)) ? 0 : G.half(String(ans)) * k }; };
  /* the match rule: the answer would be accepted, and the two are one number to the coarser of their precisions */
  G.match = (v, s, A) => Math.abs(v - A.ans) <= A.tol && Math.abs(v - A.ans) <= Math.max(G.half(s) * (s.includes('×') ? Math.abs(v) : 1), A.own);
  /* a text with each number that matches one of the answers As written as "?" */
  G.mask = (t, As) => { let m, out = '', at = 0; RX.lastIndex = 0;
    while ((m = RX.exec(t))) { let s = m[0], i = m.index; if (/^[−–-]/.test(s) && i > 0 && /\p{L}/u.test(t[i - 1])) { s = s.slice(1); i++; }
      const v = G.num(s); if (isFinite(v) && As.some(A => G.match(v, s.trim(), A))) { out += t.slice(at, i) + '?'; at = i + s.length; } }
    return at ? out + t.slice(at) : t; };
})(typeof module !== 'undefined' && module.exports ? module.exports : (window.UI2GUARD = window.UI2GUARD || {}));

(function () {
  if (typeof window === 'undefined' || !window.UI2GUARDS || window.UI2GUARD_OFF) return;
  const G = window.UI2GUARD, D = window.UI2GUARDS, LIVE = window.LIVE || {}, U2 = window.U2 || {};
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOTE = 'Solve the mission first';
  /* the task a guard closes, by the names a student sees ("Solve Launch day, task 3 first"), written by convert.py */
  const named = g => g.name || '';
  /* a note fits when it takes one line of the readout's box: measured in a probe outside the reading, in the note's font */
  const fits = (e, s) => { const box = e.closest('.ro') || e.parentElement; if (!box || !box.clientWidth) return false;
    const p = document.createElement('span'); p.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font:600 13px/1.35 var(--display,system-ui,sans-serif)';
    p.textContent = s; document.body.appendChild(p); const w = p.getBoundingClientRect().width; p.remove();
    const c = getComputedStyle(box); return w <= box.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
  const own = k => { try { const v = localStorage.getItem('ui2:' + LIVE.id + ':' + k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } };
  const solved = t => { if (t.act) { const s = U2.store ? U2.store.get(t.act, []) : []; return Array.isArray(s) && s.includes(t.i || 0); }
    const s = own('mc:' + t.case); return !!(s && s.st && s.st[t.num || 0] && s.st[t.num || 0].done); };

  /* ---------- model guards ---------- */
  const MODELS = (D.models || []).map(g => Object.assign({}, g, { A: G.fold(g.answer, g.tol, g.unit) }));
  const readouts = (g, d) => [].concat(...g.readouts.map(r => r.ro
    ? $$('.ro', d).filter(x => { const l = x.querySelector(':scope > small'); return l && l.textContent.trim().startsWith(r.ro); }).map(x => x.querySelector(':scope > span')).filter(Boolean)
    : $$(r.sel, d)));
  let busy = false, OPEN = new Map(), sig = '';
  function guard() {
    if (busy) return; busy = true;
    try {
      const want = new Map(), open = new Map();
      for (const g of MODELS) { if (solved(g.task)) continue;
        open.set(g.model, (open.get(g.model) || []).concat([g.A]));
        for (const d of $$('#s-read [data-sim="' + g.model + '"]')) for (const e of readouts(g, d)) {
          if (G.numbers(e.textContent).some(([v, s]) => G.match(v, s, g.A))) { const full = named(g);
            want.set(e, [g.note || (full && fits(e, full) ? full : NOTE), full || NOTE]); } } }
      for (const e of $$('#s-read .ui2mask')) if (!want.has(e)) { e.classList.remove('ui2mask'); e.removeAttribute('data-ui2note'); if (e.dataset.ui2tip) { e.removeAttribute('title'); delete e.dataset.ui2tip; } }
      for (const [e, [note, tip]] of want) { if (!e.classList.contains('ui2mask')) e.classList.add('ui2mask'); if (e.dataset.ui2note !== note) e.dataset.ui2note = note;
        if (e.dataset.ui2tip || !e.title) { if (e.title !== tip) e.title = tip; e.dataset.ui2tip = '1'; } }
      OPEN = open; const now = [...open.keys()].map(k => k + open.get(k).length).join();
      if (now !== sig) { sig = now; if (U2.kickAll) requestAnimationFrame(() => U2.kickAll()); }
    } finally { busy = false; }
  }
  /* text a model draws into its canvas: a number that is the answer of an open guard on that model is drawn as "?" (the
     model's code is unchanged; only the text it hands the canvas is). A canvas outside the reading is not touched. */
  const CP = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (CP) ['fillText', 'strokeText'].forEach(fn => { const orig = CP[fn];
    CP[fn] = function (text, ...rest) {
      if (OPEN.size && this.canvas && this.canvas.closest) { const d = this.canvas.closest('#s-read [data-sim]'), As = d && OPEN.get(d.dataset.sim);
        if (As) { const t = G.mask(String(text), As); if (t !== String(text)) text = t; } }
      return orig.call(this, text, ...rest); }; });

  /* ---------- holds ---------- */
  const HOLDS = D.holds || [];
  const stepIndex = (c, name) => name === 'pick' ? c.nums.length : name === 'decide' ? c.nums.length + (c.pick ? 1 : 0) : (+name.slice(1) - 1);
  function wrapIn(el, sentence) { let hit = false;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) { if (n.parentElement.closest('.ui2held')) continue; const i = n.data.indexOf(sentence); if (i < 0) continue;
      const rest = n.splitText(i), after = rest.splitText(sentence.length), s = document.createElement('span');
      s.className = 'ui2held'; s.textContent = rest.data; rest.replaceWith(s); hit = true; }
    return hit; }
  function hold() {
    const host = document.getElementById('cTasks'); if (!host || !HOLDS.length) return;
    const tab = (document.querySelector('#mPick [aria-pressed="true"]') || {}).dataset, M = LIVE.missions; if (!tab || !M || !M.tabs[tab.m]) return;
    const cs = M.tabs[tab.m].cases || [], ci = $$('#mCases .cpath [data-case]').findIndex(b => b.getAttribute('aria-current') === 'step'), c = cs[ci]; if (!c) return;
    const cur = $$('.path li', host).findIndex(li => li.classList.contains('cur')); if (cur < 0) return;
    const S = own('mc:' + c.id), done = j => !!(S && S.st && S.st[j] && S.st[j].done);
    for (const h of HOLDS) { if (h.case !== c.id || stepIndex(c, h.step) !== cur || done(stepIndex(c, h.reveals))) continue;
      for (const el of $$('.fb, .hintbox, .opt small', host)) wrapIn(el, h.sentence);
      /* a hint that is all held: the box and the link that asks for it go too */
      const n = h.step[0] === 'n' ? c.nums[+h.step.slice(1) - 1] : null, hint = n && String(n.hint || '').replace(/^Not yet\. /, '').trim();
      if (hint && hint === h.sentence) { $$('.hintbox', host).forEach(b => b.classList.add('ui2held')); $$('[data-hint]', host).forEach(b => b.classList.add('ui2held')); } }
    /* a number task's message left as a bare "Not yet." takes the page's line for a wrong number (ui2stand) */
    const line = String((window.UI2KIT || {}).num || '').replace(/^Not yet\. /, '');
    for (const fb of $$('.fb', host)) { const k = fb.cloneNode(true); $$('.ui2held, .ui2stand', k).forEach(x => x.remove()); const st = fb.querySelector('.ui2stand');
      const bare = cur < c.nums.length && line && /^Not yet\.?$/.test(k.textContent.replace(/\s+/g, ' ').trim()) && fb.querySelector('.ui2held');
      if (bare && !st) { const sp = document.createElement('span'); sp.className = 'ui2stand'; sp.textContent = ' ' + line; fb.appendChild(sp); } else if (!bare && st) st.remove(); }
  }

  /* ---------- the look: the masked value takes no room and the note stands in its place; a held sentence is not shown ---------- */
  const css = document.createElement('style');
  css.textContent = '.ui2mask{visibility:hidden!important;font-size:0!important;line-height:0!important;letter-spacing:0!important}'
    + '.ui2mask::after{content:attr(data-ui2note);visibility:visible;display:inline-block;font:600 13px/1.35 var(--display,system-ui,sans-serif);color:var(--muted,#5b6472);white-space:normal;text-align:left}'
    + '.ui2held{display:none!important}';
  document.head.appendChild(css);

  /* ---------- when to look again ---------- */
  let q = false; const soon = () => { if (q) return; q = true; setTimeout(() => { q = false; guard(); hold(); }, 0); };
  const mo = new MutationObserver(() => { guard(); hold(); });
  const read = document.getElementById('s-read'), mis = document.getElementById('mCases');
  if (read && MODELS.length) mo.observe(read, { childList: true, characterData: true, subtree: true });
  if (mis && HOLDS.length) mo.observe(mis, { childList: true, subtree: true });
  ['click', 'input', 'change', 'submit'].forEach(t => document.addEventListener(t, soon, true));
  window.addEventListener('storage', soon);
  guard(); hold();
  window.UI2GUARD.refresh = () => { guard(); hold(); };
})();
