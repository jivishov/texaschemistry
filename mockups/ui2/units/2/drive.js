/* Unit 2's activities worked as a student would, for check.js and compare.js (window.UI2DRIVE, keyed by the activity's
   tab); loaded into the page only by those checks. Entries as in units/7/drive.js. */
(function () {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  /* a button of the activity that may sit in the published page's docked header (the lamps' Next, a .cnav button) */
  const own = (host, sel) => $(sel, host) || document.querySelector(sel);
  window.UI2DRIVE = {
    /* 2.1: the five models in order, each row's choice as the model has it (U2.TARGETS); a wrong model first gives its
       message; after each model from Thomson on, a wrong evidence choice, then the right one; the last model ends the
       builder (its button to the next mission is left unpressed: the published page's opens the tab itself) */
    build: async (host, T) => {
      const order = ['dalton', 'thomson', 'rutherford', 'bohr', 'quantum'], why = { thomson: 1, rutherford: 2, bohr: 3, quantum: 4 };
      for (const [n, k] of order.entries()) {
        const t = U2.TARGETS[k], rows = () => $$('.mbchoices', host), pick = (r, i) => rows()[r].children[i].click();
        if (n === 0) { pick(0, 1); pick(1, 1); pick(2, 1); await T.click(host, 'Check my model'); T.step('a wrong model gets a message', /not match/.test($('.mbuild', host).innerText)); }
        pick(0, t.pos); pick(1, t.e); pick(2, t.m); await T.click(host, 'Check my model');
        T.step(`${k}: the model is accepted`, /That is/.test($('.mbuild', host).innerText));
        if (why[k] !== undefined) {
          const s = $('.evq select', host), go = v => { s.value = String(v); s.dispatchEvent(new Event('change', { bubbles: true })); };
          go((why[k] + 1) % 5); await T.click($('.evq', host), 'Check'); T.step(`${k}: a wrong piece of evidence gets a message`, $('.evq .fbx', host).classList.contains('no'));
          go(why[k]); await T.click($('.evq', host), 'Check'); T.step(`${k}: the evidence is accepted`, $('.evq .fbx', host).classList.contains('ok'));
        }
        if (n < order.length - 1) await T.click(host, 'Next model →');
      }
      T.step('all five models are built', !!T.button(host, 'All five built. Go to Models at work →'));
    },
    /* 2.2: each target built from hydrogen-1 with the builder's own buttons (protons, neutrons, then electrons), then on */
    atoms: async (host, T) => {
      const TG = [[2, 1, 0], [14, 6, 0], [23, 11, 1], [35, 17, -1], [40, 20, 2], [4, 2, 2]];
      for (const [n, [A, Z, q]] of TG.entries()) {
        const press = async (label, k) => { for (let j = 0; j < k; j++) { const b = T.button(host, label); if (!b) { T.fail(`no button "${label}"`); return; } b.click(); } await T.tick(); };
        await press('Add a proton', Z - 1); await press('Add a neutron', A - Z);
        const e = Z - q; if (e > 1) await press('Add a electron', e - 1); else if (e < 1) await press('Remove a electron', 1 - e);   /* the builder's own labels */
        T.step(`target ${n + 1} is built`, !!$('.abfb.ok', host));
        await T.click(host, n < TG.length - 1 ? 'Next target →' : 'All six built. Go to Atoms at work →');
      }
    },
    /* 2.3: each jar moved from 50 : 50 to the natural mix one atom at a time, then on */
    mix: async (host, T) => {
      const NAT = [20, 76, 69, 51];
      for (const [n, a] of NAT.entries()) {
        const g = $('.mixsim .grp[data-i="0"]', host), bs = $$('button', g), b = a < 50 ? bs[0] : bs[1];
        for (let j = 0; j < Math.abs(a - 50) && !$('.mixafter .fbx.ok', host); j++) { b.click(); await T.tick(10); }
        await T.tick(); T.step(`jar ${n + 1} matches its average`, !!$('.mixafter .fbx.ok', host));
        await T.click(host, n < NAT.length - 1 ? 'Next target →' : 'All four matched. Go to the case file →');
      }
    },
    /* 2.4: each lamp compared with a wrong reference first, then the right one, then the next lamp; Finish moves on.
       The published page's own defect: its docked header (with the score line, #mscore) sits inside the activity, so the
       lamp's redraw after "Next lamp" wipes it, and a lamp solved then throws before it is marked solved. Pressing the
       mission's tab again draws the header back; the driver does that there, when the header is gone, as a student would
       have to. The new page keeps its score line outside the activity and needs no such step. */
    mystery: async (host, T) => {
      const K = ['Hg', 'Na', 'Ne', 'He', 'H'];
      for (const [n, k] of K.entries()) {
        if (!document.querySelector('#mscore') && document.querySelector('#mtabs')) { document.querySelector('#mtabs button[aria-current="true"]').click(); await T.tick(200); }
        const wrong = K[(n + 1) % K.length];
        $(`.guess [data-k="${wrong}"]`, host).click(); await T.tick(); T.step(`lamp ${n + 1}: a wrong reference gets a message`, !$('#mt', host).classList.contains('ok'));
        $(`.guess [data-k="${k}"]`, host).click(); await T.tick(); T.step(`lamp ${n + 1} is identified`, $('#mt', host).classList.contains('ok'));
        own(host, '#mnext').click(); await T.tick(200);
      }
    },
    /* 2.5: each element chosen from the lab's list and drawn one dot per side before pairing (helium as a pair); the
       first one with a dot too few first */
    lewis: async (host, T) => {
      const LIST = [[8, 6], [11, 1], [12, 2], [13, 3], [15, 5], [17, 7], [2, 2], [20, 2]], S = ['top', 'right', 'bottom', 'left'];
      for (const [n, [z, v]] of LIST.entries()) {
        $(`#lwlist [data-z="${z}"]`, host).click(); await T.tick();
        const seats = z === 2 ? ['top side, dot 1', 'top side, dot 2'] : [...Array(v).keys()].map(i => `${S[i % 4]} side, dot ${i < 4 ? 1 : 2}`);
        if (n === 0) { for (const s of seats.slice(1)) T.button(host, s).click(); await T.click(host, 'Check'); T.step('a dot too few gets a message', !$('.lwboard', host).classList.contains('ok')); await T.click(host, 'Clear'); }
        for (const s of seats) T.button(host, s).click();
        await T.click(host, 'Check'); T.step(`element ${z} is drawn`, $('.lwboard', host).classList.contains('ok'));
      }
    },
    /* the case file: the briefing, then a recommendation its own check accepts (a claim, files 3, 5 and 6, and 40 words of
       reasoning), after an empty one gets its message */
    brief: UI2CASE.brief,
    rec: async (host, T) => {
      await T.click(host, 'Check my recommendation'); T.step('an empty recommendation gets a message', $('#cfb', host).classList.contains('no'));
      $('[data-c="fund"]', host).click();
      for (const v of ['cf3', 'cf5', 'cf6']) { const c = $(`.evs input[value="${v}"]`, host); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }
      const t = $('#rt', host); t.value = 'I recommend that the hospitals fund the recovery system. Helium cannot be made by any chemical reaction, and its full outer level means it forms no compounds that hold it. It forms only slowly from alpha particles in rock, and its atoms are light, so released helium escapes. Recycling it protects a limited supply.';
      t.dispatchEvent(new Event('input', { bubbles: true }));
      await T.click(host, 'Check my recommendation'); T.step('the recommendation is accepted', $('#cfb', host).classList.contains('ok'));
    }
  };
})();
