/* Unit 5's activities worked as a student would, for check.js (window.UI2DRIVE, keyed by the activity's tab); loaded into
   the page only by check.js. Entries as in units/7/drive.js. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const num = t => parseFloat(String(t).replace(/[^0-9.]/g, ''));
  window.UI2DRIVE = {
    /* 5.1's jar puzzles: for each jar, the scale reading and the sample of 100 cents read off the model, the average mass of a
       cent and then the count worked out and entered; the last puzzle's explanation chosen after one wrong choice */
    jars: async (host, T) => { const dots = () => $$('#jdots button', host), say = () => $('#jtask .say', host);
      for (let i = 0; i < 5; i++) { dots()[i].click(); await T.tick(300);
        const v = $$('#jtask .ros .ro', host).map(x => x.querySelector('small').nextElementSibling.textContent), scale = num(v[0]), sample = num(v[1]);
        const est = Math.round(scale / (sample / 100)), inp = $('#jtask .ans input', host);
        inp.value = String(est); inp.dispatchEvent(new Event('input', { bubbles: true })); await T.click($('#jtask .ans', host), 'Check');
        T.step(`jar puzzle ${i + 1}: ${scale} g ÷ (${sample} g ÷ 100) = ${est} cents is accepted`, say() && say().classList.contains('ok') && $('#jtask', host).classList.contains('ok')); }
      dots()[5].click(); await T.tick(200); const ob = () => $$('#jtask .hopts .btn', host), fb = () => $('#jtask .fbx', host);
      ob()[1].click(); await T.tick(); T.step('the explanation: a wrong choice says why', !fb().hidden && fb().classList.contains('no'));
      ob()[0].click(); await T.tick(); T.step('the explanation: the right choice is accepted', fb().classList.contains('ok')); },
    /* 5.3's calculator trainer: a wrong keying first, then each task keyed as its own key sequence says (TASKS[i].how) */
    calc: async (host, T) => { const TS = U2.calcTrainer.TASKS, say = () => $('.u5ct .say', host);
      const press = async ks => { for (const k of ks) { const b = $(`.u5ct .keys [data-k="${k}"]`, host); if (!b) throw new Error(`no key ${k}`); b.click(); } await T.tick(); };
      const keys = how => { const out = []; how.split(/\s+/).forEach(t => { if (/^[0-9.]+$/.test(t)) out.push(...t); else out.push(t); }); if (out[out.length - 1] !== '=') out.push('='); return out; };
      for (let i = 0; i < TS.length; i++) { await T.click($('.u5ct .ctl', host), `Task ${i + 1}`);
        if (i === 0) { await press(['C', '1', '=']); T.step('task 1: a wrong result gets a message', say().classList.contains('no')); await press(['C']); }
        await press(keys(TS[i].how)); T.step(`task ${i + 1}: ${TS[i].how} is accepted`, say().classList.contains('ok')); } },
    /* the case file: the briefing, then a recommendation its own check accepts (the claim split, file 6 and a formula file
       among three, the four limits the tests cannot settle) */
    brief: UI2CASE.brief,
    rec: UI2CASE.plan('split', ['cf1', 'cf3', 'cf6'], ['other', 'ureabag', 'close', 'release'])
  };
})();
