/* Canvas labels: how large the text a model draws on its canvas appears on screen, on the published page and on the new
   page at the same screen size. Every fillText and strokeText is recorded with its font size and the canvas's display
   scale (its width on screen over its width in pixels), and the smallest size each model shows is reported.
     node labels.js OLD_READING.html NEW_LESSON.html [WIDTH HEIGHT]
   A model whose smallest label is under 11 px on the new page is listed, with its size on the published page. Exit code 0;
   the list is for the report. */
const { chromium } = require('playwright');
const path = require('path');
const [oldFile, newFile, W = '1366', H = '900'] = process.argv.slice(2);
const HOOK = `(()=>{const C=CanvasRenderingContext2D.prototype;window.__lab=[];
  const rec=function(f){return function(t,x,y){try{const cv=this.canvas,r=cv.getBoundingClientRect(),k=r.width&&cv.width?r.width/cv.width:0,m=/(\\d+(?:\\.\\d+)?)px/.exec(this.font||'');
    if(m&&k&&String(t).trim()){const host=cv.closest('[data-sim]');const T=this.getTransform?this.getTransform():null,sc=T?Math.sqrt(Math.abs(T.a*T.d-T.b*T.c))||1:1;window.__lab.push([host?host.dataset.sim:(cv.closest('.sim')||{}).className||'?',+m[1]*k*sc,String(t).slice(0,24)])}}catch(e){}return f.apply(this,arguments)}};
  C.fillText=rec(C.fillText);C.strokeText=rec(C.strokeText)})();`;
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const run = async (file, isNew) => { const ctx = await b.newContext({ viewport: { width: +W, height: +H } }); await ctx.addInitScript(HOOK);
    await ctx.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
    const p = await ctx.newPage(); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(900);
    /* every model on screen once: the new page in one-page layout, the published book in scroll mode */
    await p.evaluate(async isNew => { const w = ms => new Promise(r => setTimeout(r, ms));
      if (isNew) { const b = document.querySelector('#segLayout [data-l=all]'); b && b.click(); }
      else { const m = document.querySelector('#mode [data-m="scroll"]') || [...document.querySelectorAll('#mode button')].find(x => /scroll/i.test(x.textContent)); m && m.click(); }
      await w(500); document.querySelectorAll('details').forEach(d => d.open = true);
      for (const d of document.querySelectorAll('[data-sim]')) { d.scrollIntoView(); await w(400); window.U2 && U2.kickAll && U2.kickAll(); await w(200);
        /* a model that draws its labels once a control is used: its first choice pressed */
        const b = d.querySelector('.seg button:not([aria-pressed=true]), .ctl .btn'); if (b) { b.click(); await w(250); } } }, isNew);
    await p.waitForTimeout(800);
    const lab = await p.evaluate(() => window.__lab); await ctx.close();
    const min = {}; lab.forEach(([s, px, t]) => { if (!min[s] || px < min[s][0]) min[s] = [Math.round(px * 10) / 10, t]; }); return min; };
  const o = await run(oldFile, false), n = await run(newFile, true);
  await b.close();
  const names = [...new Set([...Object.keys(o), ...Object.keys(n)])].sort();
  const small = names.filter(s => n[s] && n[s][0] < 11);
  console.log(`canvas labels at ${W}x${H}: ${names.length} models draw text; smallest on the new page under 11 px: ${small.length ? small.map(s => `${s} ${n[s][0]} px ("${n[s][1]}"; published ${o[s] ? o[s][0] + ' px' : 'not drawn'})`).join(', ') : 'none'}`);
  names.forEach(s => console.log(`  ${s}: new ${n[s] ? n[s][0] + ' px' : '-'}, published ${o[s] ? o[s][0] + ' px' : '-'}`));
})().catch(e => { console.error('FAILED', e.stack.slice(0, 600)); process.exit(1); });
