/* Loads pages the way the Claude app's file preview shows them, and from file://, and fails on any script error.
     node frames.js [PAGE.html ...]       default: every lesson page, each unit page, the hub and lesson-ui-mock.html
   Three ways in:
     file     the page opened from disk
     srcdoc   the page's text set as an iframe's srcdoc, in a parent page served from https://www.claudeusercontent.com
              (the frame keeps the parent's origin and has the URL about:srcdoc: history.replaceState with a URL throws)
     sandbox  the same with sandbox="allow-scripts" (an opaque origin: localStorage and sessionStorage throw too)
   In each, a lesson page is switched to Missions and back to Read with its tabs, then to Missions with a link in its text
   (#mission), and must show the screen asked for each time, at its top, without leaving the page.
   A unit page must show its tiles as the unit pages of Units 1 to 8 do: each with a picture band that has loaded and is
   marked decorative (alt=""), the badge (number and symbol), the lesson line, a title; a lesson tile with its footer of
   Reading, Slides and Missions, in that order, each with its icon, no link inside another, none under 40 px; a planned
   tile with its note in place of the footer; the blueprint's and the case file's tile (.part) one link with its icon. The
   footers of the tiles in one row line up. From disk this is checked at 768x1024, 1024x768, 1366x657 and 1920x950, and a
   lesson tile's Reading and Missions must open the lesson at those parts.
   A case file page (casefile.html) opens on its parts, each part reachable from its step, and leads back to the lessons.
   Exit code 1 on any failure. Requests to other hosts (the web fonts) are answered empty. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const MOCK = path.resolve(__dirname, '..', '..');   // the site's root, where the unit folders are
const ORIGIN = 'https://www.claudeusercontent.com';
const all = () => { const out = [];
  for (const d of fs.readdirSync(MOCK).filter(d => /^unit\d+$/.test(d)).sort((a, b) => a.slice(4) - b.slice(4))) {
    const dir = path.join(MOCK, d), fl = fs.readdirSync(dir);
    if (fl.includes('index.html')) out.push(path.join(dir, 'index.html'));
    if (!fl.some(f => /^lesson-[\d-]+\.html$/.test(f))) continue;
    fl.filter(f => /^lesson-[\d-]+\.html$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).forEach(f => out.push(path.join(dir, f)));
    if (fl.includes('casefile.html')) out.push(path.join(dir, 'casefile.html'));
  }
  ['index.html'].forEach(f => fs.existsSync(path.join(MOCK, f)) && out.push(path.join(MOCK, f)));
  return out; };
const files = process.argv.slice(2).map(f => path.resolve(f));

/* runs in the frame: switch screens the way a student does, and say what is on screen */
async function probe(kind) {
  const tick = () => new Promise(res => setTimeout(res, 80));
  const $ = s => document.querySelector(s), on = id => { const s = $('#s-' + id); return !!(s && s.classList.contains('on')); };
  const r = { kind, steps: [] };
  if (kind === 'lesson') {
    r.steps.push(['load', on('read')]);
    const m = $('.tabs [data-go=mission]'), rd = $('.tabs [data-go=read]'), prog = $('#prog');
    document.documentElement.style.scrollBehavior = 'auto';
    /* a switch runs to its end: the reading's progress bar is cleared, and the new screen opens at its top. A switch
       cut short by an error leaves both as they were */
    if (m) { scrollTo(0, 1e5); await tick(); m.click(); r.steps.push(['to missions', on('mission') && !on('read')]);
      if (prog) r.steps.push(['clear the progress bar', parseFloat(prog.style.width || '0') === 0]); }
    if (rd) { scrollTo(0, 1e5); await tick(); const down = scrollY > 0; rd.click(); r.steps.push(['to read', on('read') && !on('mission')]);
      if (down) r.steps.push(['open the reading at its top', scrollY === 0]); }
    /* a link in the text to a part of the page: in a srcdoc frame the browser would take it to the parent's address */
    const a = $('a[href="#mission"]'); if (a) { a.click(); await tick(); r.steps.push(['follow a #mission link in the text', !!$('#s-read') && on('mission')]); }
  } else if (kind === 'case') {
    r.steps.push(['load on the case file', on('mission')]);
    const chips = [...document.querySelectorAll('#mPick [data-m]')];
    r.steps.push(['show its parts as steps', chips.length > 0]);
    for (const k of chips.map(c => c.dataset.m)) { document.querySelector(`#mPick [data-m="${k}"]`).click(); await tick(); r.steps.push(['open the part ' + k, !!document.querySelector(`#mPick [data-m="${k}"][aria-pressed=true]`)]); }
    const back = document.querySelector('.bar a.back');
    r.steps.push(['lead back to the lessons', !!back && back.getAttribute('href') === 'index.html']);
  } else if (kind === 'unit') {
    const tiles = [...document.querySelectorAll('.lgrid > .ltile')], lessons = tiles.filter(t => !t.classList.contains('planned') && !t.classList.contains('part')), say = [];
    r.steps.push(['show lesson tiles', lessons.length > 0]);
    tiles.forEach((t, i) => { const w = 'tile ' + (i + 1), img = t.firstElementChild, l = [...t.querySelectorAll('.links a')], h = l.map(x => x.getAttribute('href') || '');
      if (t.matches('a') || t.querySelector('a a')) say.push(w + ': a link inside a link');
      if (!img || !img.matches('img.photo') || img.getAttribute('alt') !== '' || !img.complete || !img.naturalWidth) say.push(w + ': no picture band, or one not loaded or not marked decorative');
      const no = t.querySelector('.tile .no'), sym = t.querySelector('.tile .sym');
      if (!no || !no.textContent.trim() || !sym || !/^[A-Z][a-z]{0,2}$/.test(sym.textContent)) say.push(w + ': no badge');
      if (!t.querySelector('.over') || !t.querySelector('h2')) say.push(w + ': no lesson line or title');
      if (t.classList.contains('planned')) { if (!t.querySelector('p.soon') || l.length) say.push(w + ': a planned tile needs its note and no links'); return; }
      /* the blueprint's and the case file's tile: one way in, with its icon, somewhere to go, 40 px or more */
      if (t.classList.contains('part')) { if (l.length !== 1 || l[0].querySelectorAll('svg.ic').length !== 1 || !h[0]) say.push(w + ': a part tile needs one link with its icon');
        l.forEach(x => { const q = x.getBoundingClientRect(); if (q.height < 40 || q.width < 40) say.push(w + ': ' + x.textContent.trim() + ' is ' + Math.round(q.width) + ' x ' + Math.round(q.height) + ' px'); }); return; }
      if (l.map(x => x.textContent.trim()).join() !== 'Reading,Slides,Missions' || l.some(x => x.querySelectorAll('svg.ic').length !== 1)) say.push(w + ': the footer is not Reading, Slides, Missions, each with its icon');
      if (!/\.html#read$/.test(h[0] || '') || !/\.html#mission$/.test(h[2] || '') || !(h[1] || (l[1] && l[1].getAttribute('aria-disabled') === 'true' && l[1].title === 'Slides unavailable'))) say.push(w + ': a footer link goes to the wrong place');
      l.forEach(x => { const q = x.getBoundingClientRect(); if (q.height < 40 || q.width < 40) say.push(w + ': ' + x.textContent.trim() + ' is ' + Math.round(q.width) + ' x ' + Math.round(q.height) + ' px'); }); });
    /* tiles side by side: the same top, the same bottom, and their footers at the same height */
    const rows = {}; tiles.forEach(t => { const k = Math.round(t.getBoundingClientRect().top); (rows[k] = rows[k] || []).push(t); });
    Object.values(rows).forEach(row => { const f = row.map(t => (t.querySelector('.links,p.soon') || t).getBoundingClientRect()), b = row.map(t => t.getBoundingClientRect().bottom);
      if (Math.max(...f.map(x => x.top)) - Math.min(...f.map(x => x.top)) > 1 || Math.max(...b) - Math.min(...b) > 1 || Math.max(...f.map(x => x.height)) - Math.min(...f.map(x => x.height)) > 1) say.push('the footers of a row of tiles do not line up'); });
    r.steps.push(['keep the tile rules' + (say.length ? ' (' + [...new Set(say)].slice(0, 6).join('; ') + ')' : ''), !say.length]);
    r.tiles = lessons.map(t => [...t.querySelectorAll('.links a')].map(x => x.getAttribute('href')));
  } else r.steps.push(['show unit cards', document.querySelectorAll('a.ltile[data-unit]').length > 0]);
  return r;
}

(async () => {
  const list = files.length ? files : all();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1366, height: 657 } });
  await ctx.route(/^https?:\/\//, r => r.request().url().startsWith(ORIGIN) ? r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>preview</title><body style="margin:0"></body>' }) : r.fulfill({ status: 200, body: '' }));
  let bad = 0;
  for (const f of list) {
    const text = fs.readFileSync(f, 'utf8'), name = path.relative(MOCK, f), line = [];
    /* the kind of page, from the page itself (any folder): a case file page, a unit page with its lesson tiles, the hub with
       its unit cards, else a lesson page */
    const kind = /<body class="casepage"/.test(text) ? 'case' : /<main class="unitpage hub"/.test(text) ? 'hub' : /class="card ltile/.test(text) ? 'unit' : /class="card lcard"/.test(text) ? 'hub' : 'lesson';
    for (const how of ['file', 'srcdoc', 'sandbox']) {
      const p = await ctx.newPage(), errs = [];
      p.on('pageerror', e => errs.push(String(e.message).split('\n')[0].slice(0, 150)));
      p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 220)); });
      let fr;
      if (how === 'file') { await p.goto('file://' + f); fr = p.mainFrame(); }
      else {
        await p.goto(ORIGIN + '/?preview=1');
        await p.evaluate(([t, sb]) => new Promise(res => { const i = document.createElement('iframe'); if (sb) i.setAttribute('sandbox', 'allow-scripts');
          i.style.cssText = 'border:0;width:100vw;height:100vh;display:block'; i.onload = () => res(); i.srcdoc = t; document.body.append(i); }), [text, how === 'sandbox']);
        fr = p.frames().find(x => x !== p.mainFrame());
      }
      await p.waitForTimeout(700);
      let r;
      try { r = await fr.evaluate(probe, kind); } catch (e) { r = { kind: '?', steps: [['probe', false]] }; errs.push('probe: ' + e.message.slice(0, 160)); }
      await p.waitForTimeout(200);
      /* from disk, the tile rules at the other screen sizes, then a tile's Reading and Missions open the lesson at that part */
      if (how === 'file' && kind === 'unit') for (const [w, h] of [[768, 1024], [1024, 768], [1920, 950]]) {
        await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150);
        const q = await fr.evaluate(probe, kind); q.steps.filter(x => !x[1]).forEach(x => r.steps.push([x[0] + ` at ${w}x${h}`, false])); }
      if (how === 'file' && kind === 'unit' && r.tiles && r.tiles.length && r.tiles[0].length === 3) for (const [i, part] of [[0, 'read'], [2, 'mission']]) {
        await p.goto('file://' + path.join(path.dirname(f), r.tiles[0][i])); await p.waitForTimeout(500);
        r.steps.push([`open ${r.tiles[0][i]} at ${part}`, await p.evaluate(id => { const s = document.querySelector('#s-' + id); return !!(s && s.classList.contains('on')); }, part)]); }
      const failed = r.steps.filter(s => !s[1]).map(s => s[0]);
      if (errs.length || failed.length) bad++;
      line.push(`${how} ${errs.length || failed.length ? 'FAILED' : 'ok'}` + (failed.length ? ` (did not ${failed.join(', ')})` : '') + (errs.length ? ': ' + [...new Set(errs)].join(' | ') : ''));
      await p.close();
    }
    console.log(name + ': ' + line.join('; '));
  }
  await b.close();
  console.log(bad ? `FAILED ${bad} page loads` : `all ${list.length} pages load without a script error in all three ways`);
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error('FAILED', e.message.slice(0, 600)); process.exit(1); });
