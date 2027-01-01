// Deck 1.2's crop probe (its review 02), copied for deck 10.1 (fix round 02a) and from 10.1 for deck 10.2 (brief 01 V4); build.py does not read it.
// Every zoomed state whose unit is clipped (a sub-unit: clip-path inset on the zoomed element).
// Saves a screenshot of the clip rect (plus 6 px) per distinct clip, and a JSON line with the clip rect inside that image,
// so cropprobe.py can find ink that touches the clip edge (a crop that cuts a drawing).
// From tools/slides-kit: DECK=<deck> OUT=<dir> node parts/lessons/10-2/cropprobe.js [theme] [waitMs]
const L=require('../../../audits/lib');
const fs=require('fs');
(async()=>{const theme=process.argv[2]||'light',Z=+(process.argv[3]||520),out=process.env.OUT;fs.mkdirSync(out,{recursive:true});
  const {browser,page}=await L.open({reduced:true,theme});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));let states=0,clipped=0;const rows=[];
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s];f++){
    await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,200);
    const nu=(await page.evaluate(()=>Deck.zoomUnits())).length;
    for(let i=0;i<nu;i++){await page.keyboard.press('.');await L.wait(page,Z);states++;
      const c=await page.evaluate(()=>{const el=document.querySelector('.zoomed');if(!el||!el.style.clipPath)return null;
        const m=/inset\(([\d.]+)px ([\d.]+)px ([\d.]+)px ([\d.]+)px/.exec(el.style.clipPath);if(!m)return null;
        const r=el.getBoundingClientRect(),k=r.width/el.offsetWidth,[T,R,B,Lf]=m.slice(1).map(Number);
        const S=Deck.state();
        return {x:r.left+Lf*k,y:r.top+T*k,w:r.width-(Lf+R)*k,h:r.height-(T+B)*k,k,kind:S.zoomKind,z:S.zoomScale,vw:innerWidth,vh:innerHeight,
          lab:(document.querySelector('#foot .zlab,.zlabel')||{}).textContent||''}});
      if(!c)continue;clipped++;
      const id=`s${String(s+1).padStart(2,'0')}f${f}u${i+1}`,M=6;
      const cx=Math.max(0,Math.floor(c.x-M)),cy=Math.max(0,Math.floor(c.y-M));
      const cw=Math.min(c.vw-cx,Math.ceil(c.w+2*M)),ch=Math.min(c.vh-cy,Math.ceil(c.h+2*M));
      await page.screenshot({path:`${out}/${id}.png`,clip:{x:cx,y:cy,width:cw,height:ch}});
      rows.push({id,kind:c.kind,z:c.z,k:c.k,clip:[c.x-cx,c.y-cy,c.w,c.h],img:[cw,ch]})}
    await page.keyboard.press('Escape');await L.wait(page,150)}
  fs.writeFileSync(`${out}/clips.json`,JSON.stringify(rows));
  console.log(`zcrop02 ${theme}: ${states} zoomed states, ${clipped} clipped`);await browser.close()})();
