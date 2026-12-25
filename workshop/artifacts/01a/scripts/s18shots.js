// Full-size shots (1920 x 1080) of chosen frames, unzoomed and at every zoom unit.
// usage: DECK=<html> OUT=<dir> node s18shots.js <theme> <tag> <slide.frame> ...   (slide 1-based, frame 0-based)
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const theme=process.argv[2]||'light',tag=process.argv[3]||'x',want=process.argv.slice(4);
  const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:1920,height:1080}});
  await L.wait(page,300);
  for(const w of want){const [a,b]=w.split('.'),s=+a-1,f=+b;
    await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,600);
    const nm=`${process.env.OUT}/${tag}-${theme}-s${a}f${f}`;await page.screenshot({path:nm+'.png'});
    const units=await page.evaluate(()=>Deck.zoomUnits());
    for(let i=0;i<units.length;i++){await page.keyboard.press('.');await L.wait(page,700);
      await page.screenshot({path:`${nm}-z${i+1}.png`});console.log(w,'z'+(i+1),units[i].kind,units[i].id||'',units[i].label||'')}
    if(units.length){await page.keyboard.press('.');await L.wait(page,200)}}
  console.log('errors:',errors.length?errors.join('\n'):'none');await browser.close();process.exit(0)})();
