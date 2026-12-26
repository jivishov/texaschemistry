// Brief 03 item 3: the 3.3 Slides links. Chromium 1366 x 768. Screenshots the unit page's 3.3 tile and the lesson page's top bar,
// clicks each link and checks that it opens unit3/slides-3-3.html with the deck running (title, slide count, first slide).
// node links.js <outdir>
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const U='/home/user/texaschemistry/unit3/',OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch(),res=[];
  async function one(page,sel,shotSel,shotName,landName){
    const ctx=await b.newContext({viewport:{width:1366,height:768}}),p=await ctx.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    await p.goto('file://'+U+page);await p.waitForTimeout(800);
    const links=await p.$$(sel),el=links[0];
    const href=el?await el.getAttribute('href'):null,dis=el?await el.getAttribute('aria-disabled'):null,vis=el?await el.isVisible():false;
    if(el)await el.scrollIntoViewIfNeeded();await p.waitForTimeout(300);
    const box=await p.locator(shotSel).first().boundingBox();
    await p.screenshot({path:path.join(OUT,shotName),type:'jpeg',quality:80,clip:{x:Math.max(0,box.x-8),y:Math.max(0,box.y-8),width:Math.min(1366,box.width+16),height:Math.min(900,box.height+16)}});
    let url=null,info=null;
    if(el){await Promise.all([p.waitForNavigation(),el.click()]);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(800);
      url=p.url();info=await p.evaluate(()=>({title:document.title,hash:location.hash,slides:Deck.slides.length,active:document.querySelector('.slide.current')&&document.querySelector('.slide.current').dataset.title,h1:(document.querySelector('.slide.current h1')||{}).textContent}));
      await p.screenshot({path:path.join(OUT,landName),type:'jpeg',quality:80})}
    const good=links.length===1&&href==='slides-3-3.html'&&!dis&&vis&&/\/unit3\/slides-3-3\.html/.test(url||'')&&info&&info.slides===25&&!errors.length;
    res.push({page,selector:sel,links:links.length,href,ariaDisabled:dis,visible:vis,url,info,errors,good});await ctx.close()}
  await one('index.html','a.go-slides[href="slides-3-3.html"]','.ltile:has(#t-3-3)','unit-page-tile-3-3.jpg','unit-page-slides.jpg');
  await one('lesson-3-3.html','a.slides','header.bar','lesson-page-topbar.jpg','lesson-page-slides.jpg');
  /* the 3.3 tile has no muted Slides label left; the 3.4 tile still has its own */
  const ctx=await b.newContext({viewport:{width:1366,height:768}}),p=await ctx.newPage();await p.goto('file://'+U+'index.html');
  const muted=await p.evaluate(()=>[...document.querySelectorAll('.links')].map(l=>({t:(l.getAttribute('aria-labelledby')||''),slides:(l.querySelector('.go-slides')||{}).outerHTML||''})).map(x=>({tile:x.t,disabled:/aria-disabled/.test(x.slides),href:(/href="([^"]*)"/.exec(x.slides)||[])[1]||null})));
  res.push({tiles:muted});await ctx.close();
  res.forEach(r=>console.log(JSON.stringify(r)));console.log(res.filter(r=>'good' in r).every(r=>r.good)?'PASS':'FAIL');await b.close()})();
