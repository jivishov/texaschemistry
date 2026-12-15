// Every frame's text: the current slide's visible DOM text (innerText) and each canvas sim's drawn texts (meta().texts) and labels.
// DECK=<deck> OUT=<dir> node frametext.js <out.txt>
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');const fs=require('fs');
(async()=>{const {browser,page,errors}=await L.open({reduced:true,theme:'light',viewport:{width:1600,height:900}});
 const lines=await page.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));const out=[];
  for(let s=0;s<Deck.slides.length;s++){const S=Deck.slides[s];for(let f=0;f<S.frames.length;f++){Deck.go(s,f);await W(60);
   const t=S.el.innerText.replace(/\s+/g,' ').trim();out.push(`s${s+1}f${f} DOM: ${t}`);
   Object.entries(Deck.sims).forEach(([id,m])=>{if(!S.el.contains(m.host))return;let mt=null;try{const st=Deck.state().sims&&Deck.state().sims[id];mt=m.meta?m.meta(st):null}catch(e){mt={err:String(e)}}
     if(mt)out.push(`s${s+1}f${f} ${id}: texts ${JSON.stringify(mt.texts||null)} labels ${JSON.stringify(mt.labels||null)}`)})}}
  return out});
 fs.writeFileSync(process.argv[2],lines.join('\n')+'\n');console.log(lines.length,'lines; console errors',errors.length);await browser.close()})();
