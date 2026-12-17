/* Unit 7's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab). It is loaded
   into the page only by check.js; the built pages do not carry it.
   An entry is either { prep(host, task, j, T) }, which readies the model for task j of a task list before check.js
   enters its answer (units/7/unit.js names the task lists), or a function (host, T) that works the whole activity, with
   T.step(what, ok) for each thing it asserts and T.click(root, label) to press a button by its word. kept(host, ok) says
   what the activity must show again after a reload. Each one presses the activity's own controls only. The case files'
   briefing and recommendation use check.js's UI2CASE. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const segOf = (host, n) => $$('.tsim .seg', host)[n];
  /* press a choice of the model's n-th row of choices, by its index or by its word */
  const choose = async (host, n, which, T) => { const s = segOf(host, n); if (!s) throw new Error(`no row of choices ${n + 1}`);
    const bs = $$('button', s), b = typeof which === 'number' ? bs[which] : bs.find(x => x.textContent.trim() === which);
    if (!b) throw new Error(`no choice "${which}"`); b.click(); await T.tick(); };
  /* the readings a task needs: each one chosen in the model, then Record reading, unless it is recorded already */
  const record = async (host, t, T) => { for (const k of t.need || []) { await choose(host, 0, k, T); const r = T.button(host, 'Record reading'); if (r && !r.disabled) { r.click(); await T.tick(); } } };
  const NB = '\u00a0';
  window.UI2DRIVE = {
    /* 7.1: each observation matched with its postulate (U2.postSort's own key), after one wrong postulate */
    sort: async (host, T) => { const { OBS, POST } = U2.postSort, say = () => $('.u71sort .say', host);
      for (let i = 0; i < OBS.length; i++) { const k = POST.findIndex(p => p.n === OBS[i].a), bs = $$('.u71btns button', host);
        T.step(`observation ${i + 1} is shown`, $('.u71t', host).textContent.trim() === OBS[i].t);
        bs[(k + 1) % bs.length].click(); await T.tick(); T.step(`observation ${i + 1}: a wrong postulate says why`, say().classList.contains('no'));
        bs[k].click(); await T.tick(); T.step(`observation ${i + 1}: postulate ${OBS[i].a} is accepted`, say().classList.contains('ok'));
        await T.click(host, 'Next observation'); } },
    /* 7.3: the plunger set to each volume the task needs, and its reading recorded */
    syr: { prep: (host, t, j, T) => record(host, t, T) },
    /* 7.4: each bath the task needs chosen and recorded */
    bath: { prep: (host, t, j, T) => record(host, t, T) },
    /* 7.6: the temperature and the water levels the task names */
    tube: { prep: async (host, t, j, T) => { await choose(host, 0, t.set[0] + NB + '°C', T); await choose(host, 1, t.set[1] === 'matched' ? 0 : 1, T); } },
    /* the case file: the briefing, then a recommendation its own check accepts (rec7: the claim air, files 2 and 6 among
       three, the three limits the files cannot settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('air', ['cf1', 'cf2', 'cf6'], ['n2', 'time', 'label'])
  };
})();
