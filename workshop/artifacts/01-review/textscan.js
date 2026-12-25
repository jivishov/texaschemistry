// node textscan.js <deck>
// Walks every frame (Next from the first) at 1600x900 and reports, for each visible text block:
//   ONEWORD  a block of two or more lines whose last line holds one word
//   SUPHIT   a sup/sub glyph box that overlaps a glyph box of an adjacent line in the same block
// Each hit prints once, at the first frame where it shows, as s<slide>f<frame> (slide 1-based, frame 0-based). Canvas text is not scanned.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const deck = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(deck) + '#1');
  await p.waitForTimeout(1500);
  const seen = new Map();
  for (let press = 0; press < 400; press++) {
    const res = await p.evaluate(() => {
      const out = [];
      const sec = [...document.querySelectorAll('section')].find(s => s.offsetParent !== null && getComputedStyle(s).visibility !== 'hidden' && s.getBoundingClientRect().width > 100);
      if (!sec) return { id: null, out };
      const vis = el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && (() => { for (let e = el; e && e !== document.body; e = e.parentElement) { if (+getComputedStyle(e).opacity < 0.5) return false; } return true; })();
      const blocks = [...sec.querySelectorAll('p,li,td,th,h1,h2,h3,figcaption,.cap,.big,label,dd,dt,span.chip')].filter(el => {
        if (!vis(el)) return false;
        const d = getComputedStyle(el).display;
        if (el.tagName === 'SPAN' && d === 'inline') return false;
        return el.textContent.trim().length > 0 && ![...el.children].some(c => ['block', 'list-item', 'flex', 'grid', 'table'].includes(getComputedStyle(c).display) && c.textContent.trim());
      });
      for (const el of blocks) {
        const words = [];
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n, cur = null;
        while ((n = tw.nextNode())) {
          const s = n.data;
          for (let i = 0; i < s.length; i++) {
            if (/\s/.test(s[i])) { if (cur) { words.push(cur); cur = null; } continue; }
            if (!cur) cur = { sn: n, so: i, en: n, eo: i + 1, txt: '' };
            cur.en = n; cur.eo = i + 1; cur.txt += s[i];
          }
        }
        if (cur) words.push(cur);
        if (words.length < 2) continue;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        const lines = [];
        for (const w of words) {
          const r = document.createRange(); r.setStart(w.sn, w.so); r.setEnd(w.en, w.eo);
          const rects = [...r.getClientRects()].filter(x => x.width > 0);
          if (!rects.length) continue;
          const bot = Math.max(...rects.map(x => x.bottom));
          let L = lines.find(l => Math.abs(l.bot - bot) < fs * 0.5);
          if (!L) { L = { bot, words: [] }; lines.push(L); }
          L.words.push(w.txt);
        }
        lines.sort((a, b) => a.bot - b.bot);
        if (lines.length >= 2 && lines[lines.length - 1].words.length === 1) {
          const last = lines[lines.length - 1].words[0];
          if (last.replace(/[^\p{L}\p{N}]/gu, '').length > 0 || last.length > 1) out.push(['ONEWORD', el.id || el.className || el.tagName, last, el.textContent.trim().slice(0, 70)]);
        }
        // sup/sub collisions with the neighbouring line
        if (lines.length >= 2) {
          const glyphs = [];
          const tw2 = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          while ((n = tw2.nextNode())) {
            const supsub = n.parentElement.closest('sup,sub') ? 1 : 0;
            for (let i = 0; i < n.data.length; i++) {
              if (/\s/.test(n.data[i])) continue;
              const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
              const rc = r.getBoundingClientRect(); if (!rc.width) continue;
              glyphs.push({ c: n.data[i], s: supsub, l: rc.left, r: rc.right, t: rc.top, b: rc.bottom });
            }
          }
          // ink-ish box: shrink normal glyph boxes to cap height (font box includes line gap)
          const ink = g => g.s ? { l: g.l, r: g.r, t: g.t + (g.b - g.t) * 0.2, b: g.b - (g.b - g.t) * 0.25 } : { l: g.l, r: g.r, t: g.t + (g.b - g.t) * 0.22, b: g.b - (g.b - g.t) * 0.22 };
          let hit = null;
          for (const g of glyphs) if (g.s) {
            const a = ink(g);
            for (const h of glyphs) if (!h.s && Math.abs((h.t + h.b) / 2 - (g.t + g.b) / 2) > fs * 0.6) {
              const c = ink(h);
              if (a.l < c.r - 1 && c.l < a.r - 1 && a.t < c.b - 1 && c.t < a.b - 1) { hit = g.c + ' over ' + h.c; break; }
            }
            if (hit) break;
          }
          if (hit) out.push(['SUPHIT', el.id || el.className || el.tagName, hit, el.textContent.trim().slice(0, 70)]);
        }
      }
      return { id: sec.id, out };
    });
    const fr = await p.evaluate(() => { if (window.Deck && Deck.state) { const s = Deck.state(); return 's' + String(s.s + 1).padStart(2, '0') + 'f' + s.f; } return location.hash; });
    for (const o of res.out) {
      const k = o.join('|');
      if (!seen.has(k)) { seen.set(k, 1); console.log(`${fr} ${o[0]} [${o[1]}] last/hit="${o[2]}" :: ${o[3]}`); }
    }
    const before = await p.evaluate(() => location.hash + '|' + document.querySelector('.foot, footer, [class*=foot]')?.textContent);
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(450);
    const after = await p.evaluate(() => location.hash + '|' + document.querySelector('.foot, footer, [class*=foot]')?.textContent);
    if (before === after) { const more = await p.evaluate(() => location.hash); if (press > 10 && /^#26/.test(more)) break; }
  }
  await b.close();
})();
