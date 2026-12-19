/* Source column in view (Lesson UI 2): in every missions activity laid out as a source column beside a task column, the
   source must still be on screen when the student works the last task. The last task is fully on screen from the page
   scrolled so that the end of the task column is just above the window's bottom edge, to the page scrolled so that the
   last task's top is just under the top bars. At the best of those positions (seven tried, evenly spread, both ends
   included, and the two that bring the source's top just under the bars and its bottom just above the window's edge,
   where they fall between) at least half of the source column's content, or the whole space under the top bars when the content is
   taller than that, must be visible. The report gives that best position's numbers, and the first position's (the end
   of the tasks at the bottom of the window) after "at the end".

     node mockups/ui2/inview.js mockups/unit1/lesson-1-1.html                  # 1366 x 657
     node mockups/ui2/inview.js mockups/unit1/lesson-1-1.html 1024 768
     node mockups/ui2/inview.js WORK/site/unit1/missions-1-1.html 1366 657 old mockups/unit1/lesson-1-1.html
                                                                               # the published page, for reference

   The columns: the unit's own (window.UI2ACT.cols: model, list) where it names them, else the activity's case card
   (.case > .ev beside .case > .tasks), the published layout. A column's content height is read from its content (side by
   side in a grid both columns stretch to the taller one); a column that scrolls in its own frame counts its frame. The
   space under the top bar is the window's height less the sticky bars above the activity (the new page's top bar; on the
   published page its bar and the mission header docked under it) and 24 px. An activity whose two columns are not side
   by side (a briefing, a recommendation, a list) is reported and not measured. Exit 1 if any activity fails.
   A table hunt (3.1's navigator) is also tried on the new page: with its feedback showing and the table's last row at the
   window's bottom edge, its clue and its feedback must be on screen and cover no cell of the table (HUNT below). */
const { chromium } = require('playwright');
const path = require('path');
const [file, W = '1366', H = '657', mode, newFile] = process.argv.slice(2);
if (!file) { console.error('usage: node inview.js PAGE.html [W H] [old NEW_PAGE.html]'); process.exit(2); }
const OLD = mode === 'old';

const MEASURE = `(async ([host, model, list, bars]) => {
  const h = document.querySelector(host); if (!h) return { na: 'no activity' };
  const m = h.querySelector(model), l = h.querySelector(list);
  if (!m || !l || !m.offsetParent || !l.offsetParent) return { na: 'no source column beside a task column' };
  const side = (a, c) => a.width > 0 && c.width > 0 && (a.left >= c.right - 2 || c.left >= a.right - 2);
  if (!side(m.getBoundingClientRect(), l.getBoundingClientRect())) return { na: 'columns not side by side' };
  const tall = c => { const k = [...c.children].filter(x => x.offsetParent); if (!k.length) return c.offsetHeight;
    return Math.max(...k.map(x => x.getBoundingClientRect().bottom)) - c.getBoundingClientRect().top + (parseFloat(getComputedStyle(c).paddingBottom) || 0); };
  const kids = () => [...l.children].filter(x => x.offsetParent);
  const end = () => { const k = kids(); return k.length ? Math.max(...k.map(x => x.getBoundingClientRect().bottom)) : l.getBoundingClientRect().bottom; };
  const last = () => { const k = kids(); return k.length ? k[k.length - 1] : l; };
  const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))));
  /* instant scrolls: the new page scrolls smoothly */
  const go = async y => { window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); await frame(); };
  const bar = () => Math.max(0, ...bars.split(',').map(s => [...document.querySelectorAll(s)].filter(x => x.offsetParent && /sticky|fixed/.test(getComputedStyle(x).position))
    .map(x => x.getBoundingClientRect().bottom)).flat());
  const read = () => { const top = bar(), room = innerHeight - top - 24, r = m.getBoundingClientRect(), cs = getComputedStyle(m);
    const own = /auto|scroll/.test(cs.overflowY) && m.scrollHeight > m.clientHeight + 1;
    const content = own ? m.scrollHeight : tall(m);
    const box = own ? [r.top, r.bottom] : [r.top, r.top + content];
    const vis = Math.max(0, Math.min(box[1], innerHeight) - Math.max(box[0], top));
    return { vis, content, need: Math.min(content / 2, room), own, lastOn: last().getBoundingClientRect().top >= top - 1 && end() <= innerHeight + 1 }; };
  /* the first position: the end of the task column 12 px above the window's bottom edge (as far as the page scrolls) */
  for (let i = 0; i < 3; i++) await go(scrollY + end() - innerHeight + 12);
  const y0 = scrollY, first = read();
  /* the last position: the last task's top 12 px under the top bars, if it is not past the first */
  const y1 = Math.max(y0, scrollY + last().getBoundingClientRect().top - bar() - 12);
  /* and the two positions that bring the whole source into view where it fits: its top just under the top bars, its bottom
     just above the window's bottom edge (read at the first position; a sticky column is tried there all the same) */
  const r0 = m.getBoundingClientRect(), b0 = bar();
  const ys = [1, 2, 3, 4, 5, 6].map(i => y0 + (y1 - y0) * i / 6).concat([y0 + r0.top - b0 - 12, y0 + r0.bottom - innerHeight + 12].filter(y => y > y0 && y < y1));
  let best = first;
  for (const y of ys) { await go(y); const q = read(); if (q.lastOn && q.vis > best.vis) best = q; }
  const R = Math.round;
  return { vis: R(best.vis), content: R(best.content), need: R(best.need), ok: best.vis + 0.5 >= best.need, frame: best.own, atEnd: R(first.vis), endOnScreen: first.lastOn };
})`;

/* A table hunt (3.1's navigator: a clickable table, .ptgrid, with its clue, .ptask, and its feedback, .say): an element is
   clicked so the feedback shows, and the page is scrolled so that the table's last row is just above the window's bottom
   edge. The clue and the feedback must then be fully on screen under the top bars, and neither may cover a cell of the table. */
const HUNT = `(async ([host, bars]) => {
  const h = document.querySelector(host), g = h && h.querySelector('.ptx.hunt .ptgrid'); if (!g) return null;
  const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))));
  const cells = [...g.querySelectorAll('.pc')].filter(x => x.offsetParent); if (!cells.length) return null;
  cells[0].click(); await frame();
  const clue = h.querySelector('.ptask'), say = [...h.querySelectorAll('.say')].find(x => x.offsetParent);
  const bar = () => Math.max(0, ...bars.split(',').map(s => [...document.querySelectorAll(s)].filter(x => x.offsetParent && /sticky|fixed/.test(getComputedStyle(x).position))
    .map(x => x.getBoundingClientRect().bottom)).flat());
  const bottom = () => Math.max(...cells.map(x => x.getBoundingClientRect().bottom));
  for (let i = 0; i < 3; i++) { window.scrollTo({ top: Math.max(0, scrollY + bottom() - innerHeight + 4), behavior: 'instant' }); await frame(); }
  const top = bar(), on = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.top >= top - 1 && r.bottom <= innerHeight + 1; };
  const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const covers = e => e ? cells.filter(c => hit(e.getBoundingClientRect(), c.getBoundingClientRect())).length : 0;
  const rows = [...new Set(cells.map(c => Math.round(c.getBoundingClientRect().top)))], seen = rows.filter(y => y >= top - 1).length;
  const t = (say && say.textContent.trim()) || '';
  return { clue: on(clue), say: on(say), text: t.slice(0, 50), covered: covers(clue) + covers(say), rows: rows.length, seen,
    ok: on(clue) && on(say) && !!t && !covers(clue) && !covers(say) };
})`;

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H } });
  const url = 'file://' + path.resolve(file);
  const p = await ctx.newPage();
  await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.goto(url); await p.waitForTimeout(900);
  /* the activities, from the new page's own data (on the published page their tabs are in the same order) */
  let acts;
  if (OLD) { const q = await ctx.newPage(); await q.goto('file://' + path.resolve(newFile)); await q.waitForTimeout(600);
    acts = await q.evaluate(() => LIVE.missions.order.map((k, i) => [k, i]).filter(([k]) => LIVE.missions.tabs[k].act)); await q.close(); }
  else acts = await p.evaluate(() => LIVE.missions.order.map((k, i) => [k, i]).filter(([k]) => LIVE.missions.tabs[k].act));
  const res = [];
  for (const [k, i] of acts) {
    if (OLD) await p.evaluate(i => document.querySelectorAll('#mtabs button')[i].click(), i);
    else await p.evaluate(k => { const t = document.querySelector('.tabs [data-go=mission]'); if (t) t.click(); document.querySelector(`#mPick [data-m="${k}"]`).click(); }, k);
    await p.waitForTimeout(700);
    const cols = OLD ? null : await p.evaluate(() => (window.UI2ACT || {}).cols || null);
    const r = await p.evaluate(eval(MEASURE), OLD ? ['#mbody', ':scope>.case>.ev', ':scope>.case>.tasks', 'header.bar,.docked .mhead']
      : ['#mCases .acthost', cols ? cols.model : ':scope>.case>.ev', cols ? cols.list : ':scope>.case>.tasks', 'header.bar']);
    res.push([k, r]);
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    if (!OLD) { const t = await p.evaluate(eval(HUNT), ['#mCases .acthost', 'header.bar']);
      if (t) res.push([k + ' hunt', { ...t, hunt: 1 }]);
      await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); }
  }
  await b.close();
  const fails = res.filter(([, r]) => !r.na && !r.ok);
  console.log(`${path.basename(file)}${OLD ? ' (published)' : ''} at ${W}x${H}: ` + (res.map(([k, r]) => r.na ? `${k} n/a (${r.na})`
    : r.hunt ? `${k}: with the table's last row at the bottom edge, clue ${r.clue ? 'on screen' : 'OFF screen'}, feedback ${r.say ? 'on screen' : 'OFF screen'}${r.text ? '' : ' (none shown)'}, ${r.covered} table cells covered, ${r.seen} of ${r.rows} rows on screen${r.ok ? '' : ' FAIL'}`
    : `${k} ${r.vis} of ${r.content} px visible, need ${r.need} (at the end ${r.atEnd})${r.frame ? ', own frame' : ''}${r.endOnScreen ? '' : ', last task not on screen'}${r.ok ? '' : ' FAIL'}`).join('; ') || 'no activity'));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FAILED', e.message.slice(0, 600)); process.exit(1); });
