/* Loads pages the way the Claude app's file preview shows them, and from file://, and fails on any script error.
     node frames.js [PAGE.html ...]       default: every lesson page, each unit page, the hub and lesson-ui-mock.html
   Three ways in:
     file     the page opened from disk
     srcdoc   the page's text set as an iframe's srcdoc, in a parent page served from https://www.claudeusercontent.com
              (the frame keeps the parent's origin and has the URL about:srcdoc: history.replaceState with a URL throws)
     sandbox  the same with sandbox="allow-scripts" (an opaque origin: localStorage and sessionStorage throw too)
   In each, a lesson page is switched to Missions and back to Read with its tabs, then to Missions with a link in its text
   (#mission), and must show the screen asked for each time, at its top, without leaving the page. A unit page must show
   its lesson tiles, each with the links Reading, Slides and Missions and no link inside another; from disk, a tile's
   Reading and Missions links must open the lesson at its reading and at its missions. Exit code 1 on any failure.
   Requests to other hosts (the web fonts) are answered empty. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const MOCK = path.resolve(__dirname, '..');
const ORIGIN = 'https://www.claudeusercontent.com';
const all = () => { const out = [];
  for (const d of fs.readdirSync(MOCK).filter(d => /^unit\d+$/.test(d)).sort((a, b) => a.slice(4) - b.slice(4))) {
    const dir = path.join(MOCK, d), fl = fs.readdirSync(dir);
    if (fl.includes('index.html')) out.push(path.join(dir, 'index.html'));
    fl.filter(f => /^lesson-[\d-]+\.html$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).forEach(f => out.push(path.join(dir, f)));
  }
  ['index.html', 'lesson-ui-mock.html'].forEach(f => fs.existsSync(path.join(MOCK, f)) && out.push(path.join(MOCK, f)));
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
  } else if (kind === 'unit') {
    const tiles = [...document.querySelectorAll('.lgrid > .lcard:not(.off)')];
    r.steps.push(['show lesson tiles', tiles.length > 0]);
    const bad = tiles.filter(t => { const l = [...t.querySelectorAll('.links a')], h = l.map(x => x.getAttribute('href') || '');
      return t.matches('a') || t.querySelector('a a') || l.map(x => x.textContent).join() !== 'Reading,Slides,Missions' || !/\.html#read$/.test(h[0]) || !/\.html#mission$/.test(h[2])
        || !(h[1] || (l[1].getAttribute('aria-disabled') === 'true' && l[1].title === 'Slides unavailable')); });
    r.steps.push(['give each lesson tile Reading, Slides and Missions', !bad.length]);
    r.tiles = tiles.map(t => [...t.querySelectorAll('.links a')].map(x => x.getAttribute('href')));
  } else r.steps.push(['show unit cards', document.querySelectorAll('.lgrid > .lcard').length > 0]);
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
    const kind = /unit\d+[\\/]index\.html$/.test(f) ? 'unit' : /index\.html$/.test(f) ? 'hub' : 'lesson';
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
      /* from disk, a tile's Reading and Missions open the lesson at that part */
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
