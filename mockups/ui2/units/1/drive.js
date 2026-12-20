/* Unit 1's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab); loaded into
   the page only by check.js. Entries as in units/7/drive.js. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  /* the question tasks of an activity (the kit's check, U2.renderCheck, in a .task): the choices in turn until the task is
     marked solved; the first question's wrong choices must each give a message */
  const questions = async (host, T, from = 0) => { const ts = $$('.tasks .task', host).filter(t => $('.ck', t)).slice(from);
    for (const [n, t] of ts.entries()) { const bs = $$('.ck .opts button', t);
      for (const b of bs) { if (t.classList.contains('ok')) break; b.click(); await T.tick(20);
        if (n === 0 && !t.classList.contains('ok')) T.step(`question 1: a wrong choice gives a message`, /\S/.test($('.ck', t).innerText)); }
      T.step(`question ${n + 1} is answered right`, t.classList.contains('ok')); } };
  window.UI2DRIVE = {
    /* 1.1: the six questions on the sample Safety Data Sheet */
    sds: questions,
    /* 1.2: the separation in the order the lesson teaches (magnet, filter, distill) with the separator's own buttons, then
       the three questions */
    lab: async (host, T) => {
      if ($('.u12sep', host)) { const t0 = $('.tasks .task', host);
        for (const m of ['Magnet', 'Filter', 'Distill']) await T.click($('.u12sep .acts', host), m), await T.tick(400);
        T.step('the separation recovers all four parts pure', t0.classList.contains('ok')); return questions(host, T); }
      /* 1.3: the conversion built in the factor chain: each factor of its tray tried, undone when it does not cancel lbf,
         until the chain is accepted; then the three questions */
      if ($('.u13fc', host)) { const t0 = $('.tasks .task', host), say = () => $('.u13fc .say', host);
        for (let tries = 0; tries < 20 && !t0.classList.contains('ok'); tries++) { const bs = $$('.u13fc .rel button', host).filter(b => !b.disabled);
          if (!bs.length) break; bs[tries % bs.length].click(); await T.tick(80);
          if (!t0.classList.contains('ok') && say() && say().classList.contains('no')) await T.click($('.u13fc', host), 'Undo last factor'); }
        T.step('the conversion of 25.0 lbf·s to N·s is built', t0.classList.contains('ok')); return questions(host, T); }
      /* 1.4: the bench notebook's questions */
      return questions(host, T); },
    /* 1.5: the graph lab's four questions */
    graph: questions,
    /* the case file: the briefing, then a recommendation its own check accepts (the claim test, files 4 and 6 among three,
       the two limits the files cannot settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('test', ['cf4', 'cf5', 'cf6'], ['core', 'small'])
  };
})();
