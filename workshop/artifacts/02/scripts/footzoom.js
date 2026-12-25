// Footer lines in every zoom state (and at rest) of every frame: the left footer #sec must stay on one line.
// usage: DECK=<html> node footzoom.js <theme> <W> <H>
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const theme=process.argv[2]||'light',W=+(process.argv[3]||1920),H=+(process.argv[4]||1080);
  const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:W,height:H}});
  await L.wait(page,300);
  const meas=()=>page.evaluate(()=>{const q=id=>document.getElementById(id);
    const lines=el=>{const r=document.createRange();r.selectNodeContents(el);const tops=new Set();for(const b of r.getClientRects())if(b.width>0)tops.add(Math.round(b.top));return tops.size};
    const sec=q('sec'),cue=q('cue'),cnt=q('count'),k=sec.getBoundingClientRect(),c=cue.getBoundingClientRect(),n=cnt.getBoundingClientRect();
    const t=document.createElement('span');t.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-size:26px';t.textContent=sec.textContent;sec.appendChild(t);
    const kk=k.width/sec.offsetWidth,need=t.getBoundingClientRect().width/kk;t.remove();
    return {sec:sec.textContent,cue:cue.textContent,secLines:lines(sec),cueLines:lines(cue),slack:Math.round(sec.offsetWidth-need),
      gapL:Math.round(c.left-k.right),gapR:Math.round(n.left-c.right)}});
  const nS=await page.evaluate(()=>Deck.slides.length);
  let states=0,bad=[],secs=new Map();
  for(let s=0;s<nS;s++){const nF=await page.evaluate(s=>Deck.slides[s].frames.length,s);
    for(let f=0;f<nF;f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,250);
      let m=await meas();states++;{const o=secs.get(m.sec)||[0,1e9];secs.set(m.sec,[Math.max(o[0],m.secLines),Math.min(o[1],m.slack)])};
      if(m.secLines>1||m.cueLines>1)bad.push(`s${s+1}f${f} rest: sec ${m.secLines} lines, cue ${m.cueLines} ("${m.sec}" | "${m.cue}")`);
      const nU=await page.evaluate(()=>Deck.zoomUnits().length);
      for(let i=0;i<nU;i++){await page.keyboard.press('.');await L.wait(page,i===0?350:260);m=await meas();states++;
        {const o=secs.get(m.sec)||[0,1e9];secs.set(m.sec,[Math.max(o[0],m.secLines),Math.min(o[1],m.slack)])};
        if(m.secLines>1||m.cueLines>1)bad.push(`s${s+1}f${f} z${i+1}: sec ${m.secLines} lines, cue ${m.cueLines} ("${m.sec}" | "${m.cue}")`)}
      if(nU){await page.keyboard.press('Escape');await L.wait(page,150)}}}
  console.log(`footzoom ${theme} ${W}x${H}: ${states} states, ${bad.length} with a footer on two lines`);
  for(const b of bad)console.log('  '+b);
  console.log('left footers (most lines seen; least slack: the column width less the text on one line, canvas px):');for(const [t,n] of secs)console.log(`  ${n[0]} line(s), slack ${n[1]} px  ${t}`);
  console.log('errors:',errors.length?errors.join('\n'):'none');await browser.close();process.exit(0)})();
