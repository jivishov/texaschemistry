/* Unit 6's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab); loaded into
   the page only by check.js. Entries as in units/7/drive.js. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  /* the balancing bench (U2.balBench, 6.1 and 6.2): for each equation in its list, Check before balancing must say what
     is off; then each coefficient raised with + to the smallest whole numbers that the page's own judge (U2.rxn.compare)
     accepts, for the equation the bench shows (read from its terms), and Check must accept them */
  const bench = async (host, T) => { const pick = $('.u6bb select', host), n = pick ? pick.options.length : 1;
    for (let e = 0; e < n; e++) {
      if (pick) { pick.value = String(e); pick.dispatchEvent(new Event('change', { bubbles: true })); await T.tick(); }
      const terms = () => $$('.u6bb .terms .term', host), parts = [...$('.u6bb .terms', host).children];
      const f = t => $('.f', t).textContent.replace(/\s+/g, ''), k = parts.findIndex(x => x.classList.contains('op') && x.textContent.trim() === '→');
      const left = parts.slice(0, k).filter(x => x.classList.contains('term')).map(f), right = parts.slice(k + 1).filter(x => x.classList.contains('term')).map(f);
      const eq = left.join(' + ') + ' -> ' + right.join(' + '), N = left.length + right.length, v = Array(N).fill(1); let ans = null;
      for (let t = 0; t < 9 ** N && !ans; t++) { let x = t; for (let j = 0; j < N; j++) { v[j] = x % 9 + 1; x = Math.floor(x / 9); } if (U2.rxn.compare(eq, v).kind === 'ok') ans = [...v]; }
      if (!ans) { T.step(`equation ${e + 1} (${eq}): no answer found by the page's judge`, false); continue; }
      const say = () => $('.u6bb .say', host);
      if (ans.some(a => a > 1)) { await T.click(host, 'Check'); T.step(`equation ${e + 1}: Check before balancing says what is off`, !say().hidden && !say().classList.contains('ok')); }
      for (let j = 0; j < N; j++) for (let c = 1; c < ans[j]; c++) { const plus = $$('button', terms()[j]).find(b => b.textContent.trim() === '+'); plus.click(); await T.tick(10); }
      await T.click(host, 'Check'); T.step(`equation ${e + 1} (${eq}) balanced as ${ans.join(', ')}`, say().classList.contains('ok')); } };
  window.UI2DRIVE = {
    bench, balance: bench,
    /* 6.3's sorter (U2.classSorter): for each equation, the bins tried in turn until one is accepted, then on to the next */
    sort: async (host, T) => { const items = U2.classSorter.SORT, bins = () => $$('.u63cs .types .btn', host), say = () => $('.u63cs .say', host);
      for (let i = 0; i < items.length; i++) { let got = false;
        for (const b of bins()) { if (b.disabled) continue; b.click(); await T.tick(10);
          if (b.classList.contains('good')) { got = true; break; } T.step(`equation ${i + 1}: a wrong bin says why`, say().classList.contains('no')); }
        T.step(`equation ${i + 1} sorted`, got);
        await T.click(host, i === items.length - 1 ? 'Finish' : 'Next equation →'); } },
    /* the case file: the briefing, then a recommendation its own check accepts (the claim margin, files 3 and 6 among
       three, the three limits the files cannot settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('margin', ['cf1', 'cf3', 'cf6'], ['crew', 'flight', 'fit'])
  };
})();
