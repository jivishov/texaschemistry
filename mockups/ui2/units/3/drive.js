/* Unit 3's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab); loaded into
   the page only by check.js. Entries as in units/7/drive.js. The answers below are copies of the activities' own data (their
   code keeps it out of reach): if an activity changes, its driver fails and says where. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  /* a set of puzzles chosen by its dots (U2.M3.sets) whose answer is one of a row of buttons: for each puzzle, the choices in
     turn until one is accepted; each wrong one must say why */
  const sets = (dots, opts) => async (host, T) => { const n = $$(`${dots} button`, host).length;
    for (let i = 0; i < n; i++) { $$(`${dots} button`, host)[i].click(); await T.tick(150); let got = false;
      for (let k = 0; k < $$(opts, host).length && !got; k++) { const b = $$(opts, host)[k]; b.click(); await T.tick(20); const fb = $('.task .fbx', host);
        if (fb && fb.classList.contains('ok')) got = true; else T.step(`puzzle ${i + 1}: a wrong choice says why`, fb && !fb.hidden && fb.classList.contains('no')); }
      T.step(`puzzle ${i + 1} is solved`, got); } };
  const NAV = [14, 29, 10, 1, 17, 19, 52, 32, 43, 92];                    /* 3.1 Table navigator, NAV's ok(z) */
  const RANK = [[11, 15, 17], [53, 17, 9], [37, 19, 20], [3, 11, 19], [18, 12, 11], [10, 9, 11], [38, 20, 12, 4], [38, 56, 55]];   /* 3.2 Rank it, SETS' zs */
  window.UI2DRIVE = {
    /* 3.1: a wrong element first (it must say where that element is), then each clue's element clicked on the table */
    nav: async (host, T) => { const tile = z => $$('.ptgrid button.pc', host).find(b => $('small', b) && $('small', b).textContent === String(z)), say = () => $('#nside .say, #nth .say', host);
      for (let i = 0; i < NAV.length; i++) {
        if (i === 0) { tile(NAV[0] === 2 ? 3 : 2).click(); await T.tick(); T.step('clue 1: a wrong element says where it is', say() && say().classList.contains('no')); }
        tile(NAV[i]).click(); await T.tick(60); T.step(`clue ${i + 1}: element ${NAV[i]} is accepted`, say() && say().classList.contains('ok')); } },
    /* 3.2: for each set, Check with no tiles must ask for them; then the tiles clicked in the right order and checked */
    rank: async (host, T) => { const E = U2.E3.E;
      for (let i = 0; i < RANK.length; i++) { $$('#rdots button', host)[i].click(); await T.tick(150); const box = $('#rtask', host), fb = () => $('.fbx', box);
        if (i === 0) { $('[data-a="chk"]', box).click(); await T.tick(); T.step('set 1: Check with no tiles asks for them', !fb().hidden && fb().classList.contains('no')); }
        for (const z of RANK[i]) { const b = $$('.rtiles button', box).find(x => x.getAttribute('aria-label').startsWith(E(z).name + ',')); b.click(); await T.tick(10); }
        $('[data-a="chk"]', box).click(); await T.tick(); T.step(`set ${i + 1}: ${RANK[i].map(z => E(z).s).join(', ')} is accepted`, fb().classList.contains('ok')); } },
    /* 3.3 and 3.4: puzzles of choices */
    halogens: sets('#hdots', '.task .hopts .btn'),
    family: sets('#fdots', '.task .fopts .btn'),
    /* the case file: the briefing, then a recommendation its own check accepts (the claim pilot, file 2 and a file of how
       sodium differs among three, the three limits only a battery test can settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('pilot', ['cf1', 'cf2', 'cf4'], ['energy', 'life', 'heat'])
  };
  /* parts of an activity the new page moves on purpose, keyed by its tab: compare.js reads each one's text on its own on
     both pages and the rest of the activity without it. 3.1's navigator: units/3/unit.js moves the feedback box (#nside)
     from the brief to beside the clue (polish item 2), so the same sentences come at another place in the activity's text */
  window.UI2MOVED = { nav: [{ box: '#nside', why: "units/3/unit.js moves the navigator's feedback box beside the clue" }] };
})();
