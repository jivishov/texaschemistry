// In-between pictures of a play: for each time t, Deck.go to the frame before, wait, PageDown, wait t ms, screenshot the host.
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const {browser,page}=await L.open({theme:process.env.THEME||'light'});await page.keyboard.press('F5');await L.wait(page,500);
  const [s,f]=process.argv[2].split(':').map(Number),ts=process.argv[3].split(',').map(Number);
  for(const t of ts){await page.evaluate(([s,f])=>Deck.go(s-1,f-1),[s,f]);await L.wait(page,1600);
    const t0=await page.evaluate(()=>performance.now());await page.keyboard.press('PageDown');
    const t1=await page.evaluate(()=>performance.now());await L.wait(page,Math.max(0,t-(t1-t0)));
    const h=await page.$('.slide.current .sim[data-sim]');const at=await page.evaluate(t0=>Math.round(performance.now()-t0),t0);
    await h.screenshot({path:`${process.env.OUT}/s${s}f${f}-${String(t).padStart(4,'0')}.png`});console.log(t,'ms requested, at',at)}
  await browser.close()})();
