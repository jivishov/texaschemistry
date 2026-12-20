/* Unit 4's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab); loaded into
   the page only by check.js. Entries as in units/7/drive.js. Where an activity keeps its answers out of reach, the answers
   below are copies of its data (4.2's compounds) or the chemistry itself (4.3's Lewis structures); if an activity changes,
   its driver fails and says where. 4.4 and 4.5 put the answer of the puzzle on show on their host (el.__wd, el.__rk). */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const fbOk = box => { const f = $('.fbx', box); return f && f.classList.contains('ok'); }, fbNo = box => { const f = $('.fbx', box); return f && !f.hidden && f.classList.contains('no'); };
  /* 4.2: the cation and anion of each compound (the activity's SETS) */
  const BUILD = [['magnesium', 'fluoride'], ['sodium', 'carbonate'], ['ammonium', 'nitrate'], ['calcium', 'phosphate'], ['iron(II)', 'sulfate'], ['copper(II)', 'hydroxide']];
  /* 4.3: each molecule's Lewis structure on the builder: the order of each bond (its button pressed that many times) and the
     lone-pair places filled (atom index and side), as the builder offers them: CH4, NH3, Cl2, CO2, N2, CH2O */
  const LEWIS = [{ b: [1, 1, 1, 1], lp: [] }, { b: [1, 1, 1], lp: ['1N'] }, { b: [1], lp: ['0N', '0S', '0W', '1N', '1E', '1S'] },
    { b: [2, 2], lp: ['0N', '0S', '2N', '2S'] }, { b: [3], lp: ['0W', '1E'] }, { b: [2, 1, 1], lp: ['0E', '0W'] }];
  const lewis = async (host, T) => { const dots = $$('#ldots button', host);
    for (let i = 0; i < dots.length; i++) { $$('#ldots button', host)[i].click(); await T.tick(200); const box = $('#ltask, .task', host), A = LEWIS[i];
      if (!A) { T.step(`molecule ${i + 1}: no structure known to the driver`, false); continue; }
      if (i === 0) { await T.click(box, 'Check my structure'); T.step('molecule 1: Check on bare atoms says what is missing', fbNo(box)); }
      for (let j = 0; j < A.b.length; j++) for (let c = 0; c < A.b[j]; c++) { $(`button[data-b="${j}"]`, host).click(); await T.tick(15); }
      for (const s of A.lp) { $(`button[data-a="${s[0]}"][data-s="${s.slice(1)}"]`, host).click(); await T.tick(15); }
      await T.tick(100); if (!fbOk(box)) await T.click(box, 'Check my structure');
      T.step(`molecule ${i + 1}: the structure is accepted`, fbOk(box)); } };
  /* 4.4: each bond drawn with the type the 3D model shows (the host's __wd), after Check with no bonds set */
  const wedges = async (host, T) => { const dots = $$('#wdots button', host);
    for (let i = 0; i < dots.length; i++) { $$('#wdots button', host)[i].click(); await T.tick(200); const box = $('#wtask', host), K = host.__wd && host.__wd.T;
      if (!K) { T.step(`molecule ${i + 1}: the drawing's answer is not on the host`, false); continue; }
      if (i === 0) { await T.click(box, 'Check my drawing'); T.step('molecule 1: Check with no bond types says what is missing', fbNo(box)); }
      for (let q = 0; q < K.length; q++) { $(`.wtools [data-t="${K[q]}"]`, box).click(); $(`.wdraw .bond[data-i="${q}"]`, box).dispatchEvent(new MouseEvent('click', { bubbles: true })); await T.tick(15); }
      T.step(`molecule ${i + 1}: the drawing is accepted`, fbOk(box) && box.classList.contains('ok')); } };
  window.UI2DRIVE = {
    /* 4.1: for each puzzle, partners chosen on the table in turn and checked until one makes the bond asked for; the first
       wrong pair must say why */
    partner: async (host, T) => { const dots = $$('#fdots button', host);
      for (let i = 0; i < dots.length; i++) { $$('#fdots button', host)[i].click(); await T.tick(150); const box = $('.task', host); let got = false, said = false;
        const opener = () => $$('button', host).find(b => /^Choose (a partner|from the table)/.test(b.textContent.trim()));
        if (opener()) { opener().click(); await T.tick(20); } const n = $$('button[aria-label*="atomic number"]', host).length; const cancel = T.button(host, 'Cancel'); if (cancel && cancel.offsetParent) cancel.click();
        T.step(`puzzle ${i + 1}: the table of partners opens`, n > 0);
        for (let k = 0; k < n && !got; k++) { const open = opener(); if (open) { open.click(); await T.tick(10); }
          const el = $$('button[aria-label*="atomic number"]', host)[k]; if (!el || el.disabled) continue; el.click(); await T.tick(10);
          await T.click(box, 'Check this pair'); if (fbOk(box)) got = true; else if (!said) { said = true; T.step(`puzzle ${i + 1}: a wrong partner says why`, fbNo(box)); } }
        T.step(`puzzle ${i + 1}: a partner is accepted`, got); } },
    /* 4.2: each compound's two ions chosen, then tiles added until the charges balance in the lowest ratio, checked each time */
    build: async (host, T) => { const dots = $$('#bdots button', host);
      for (let i = 0; i < dots.length; i++) { $$('#bdots button', host)[i].click(); await T.tick(150); const box = $('.task', host), [ca, an] = BUILD[i]; let got = false;
        const sc = $('select[aria-label="Cation"]', host), sa = $('select[aria-label="Anion"]', host);
        for (let nc = 1; nc <= 3 && !got; nc++) for (let na = 1; na <= 3 && !got; na++) {
          sc.value = ca; sc.dispatchEvent(new Event('change', { bubbles: true })); sa.value = an; sa.dispatchEvent(new Event('change', { bubbles: true })); await T.tick(10);
          for (let c = 1; c < nc; c++) $('button[aria-label="Add a cation tile"]', host).click(); for (let c = 1; c < na; c++) $('button[aria-label="Add an anion tile"]', host).click(); await T.tick(10);
          await T.click(box, 'Check my compound'); if (fbOk(box)) got = true; else if (i === 0 && nc === 1 && na === 1) T.step('compound 1: an unbalanced compound says why', fbNo(box)); }
        T.step(`compound ${i + 1} (${ca} ${an}) is built`, got); } },
    /* 4.3 and 4.4 share the tab key: the Lewis builder or the wedge drawing, by what the activity shows */
    draw: async (host, T) => $('#ldots', host) ? lewis(host, T) : wedges(host, T),
    /* 4.5: for each set, the tiles clicked from the lowest boiling point to the highest (the host's __rk), after Check with no
       tiles */
    rank: async (host, T) => { const dots = $$('#rkdots button', host);
      for (let i = 0; i < dots.length; i++) { $$('#rkdots button', host)[i].click(); await T.tick(200); const box = $('#rktask', host), K = host.__rk && host.__rk.ans;
        if (i === 0) { $('[data-a="chk"]', box).click(); await T.tick(); T.step('set 1: Check with no tiles asks for them', fbNo(box)); }
        for (const k of K) { $(`.rk45tiles [data-k="${k}"]`, box).click(); await T.tick(10); }
        $('[data-a="chk"]', box).click(); await T.tick(); T.step(`set ${i + 1} is accepted`, fbOk(box)); } },
    /* the case file: the briefing, then a recommendation its own check accepts (the claim plan, files 3 and 6 among three,
       the three limits only the district's own buildings can settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('plan', ['cf1', 'cf3', 'cf6'], ['cold', 'amount', 'power'])
  };
})();
