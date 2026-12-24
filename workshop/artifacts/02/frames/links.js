// F4: open unit2/index.html and unit2/lesson-2-2.html, follow the 2.2 Slides link on each, confirm slides-2-2.html opens and its first slide renders.
const {chromium}=require('playwright');const OUT=process.argv[2];const R='file:///home/user/texaschemistry/unit2/';
(async()=>{const b=await chromium.launch();const res=[];
  for(const [page0,sel,shot] of [['index.html','a.go-slides[href="slides-2-2.html"]','unit2-index-slides-link'],['lesson-2-2.html','a.slides[href="slides-2-2.html"]','lesson-2-2-slides-link']]){
    const p=await b.newPage({viewport:{width:1440,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto(R+page0);await p.waitForTimeout(800);
    const a=await p.$(sel);if(!a){res.push(page0+': no link '+sel);await p.close();continue}
    await a.scrollIntoViewIfNeeded();
    const info=await a.evaluate(e=>({href:e.getAttribute('href'),title:e.getAttribute('title'),text:e.textContent.trim(),dis:e.getAttribute('aria-disabled'),box:(r=>[r.x,r.y,r.width,r.height].map(Math.round))(e.getBoundingClientRect())}));
    await p.evaluate(e=>{e.style.outline='4px solid #d00';e.style.outlineOffset='3px'},a);await p.waitForTimeout(200);
    await p.screenshot({path:OUT+'/'+shot+'.png'});
    await p.evaluate(e=>{e.style.outline='';e.style.outlineOffset=''},a);
    await Promise.all([p.waitForNavigation(),a.click()]);await p.waitForTimeout(1500);
    const st=await p.evaluate(()=>({url:location.pathname.split('/').pop(),deck:typeof Deck,slide:Deck&&Deck.slides?Deck.slides.length:null,cur:(document.querySelector('.slide.current')||{}).id,title:(document.querySelector('.slide.current h1, .slide.current h2')||{}).textContent,count:(document.querySelector('.slide.current .pg, .pageno, .count')||{}).textContent}));
    await p.setViewportSize({width:1920,height:1080});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/'+shot+'-opened.png'});
    res.push(page0+': link '+JSON.stringify(info)+' -> '+JSON.stringify(st)+' errors '+errs.length);await p.close()}
  console.log(res.join('\n'));await b.close()})();
