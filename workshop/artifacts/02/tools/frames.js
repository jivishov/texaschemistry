// Step 02 Verify: full frames at 1600 x 900, JPEG (scratch tool, not part of the kit).
// usage: node frames.js <deck.html> <outdir>
// Each frame is reached with Deck.go (a jump draws the scene's key at once), motion on, then 3.5 s to settle; slide and frame numbers
// as the brief and chem.js write them (slide 1-based, frame 0-based). "last" is the slide's last frame; "stage:<name>" the first frame
// whose shown animation is at that stage. Checks: the check frame, a click on a wrong option (or the right one), 1.2 s.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [deck,out,extra]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const LIST=[['light',15,5],['light',15,6],['light',17,4],['light',17,5],
  ['dark',2,'last'],['dark',3,'last'],['dark',5,'last'],['dark',7,'stage:silver/form'],['dark',9,'stage:vinegar/form'],['dark',10,'last'],['dark',15,6],
  ['dark',16,'stage:halogen/form'],['dark',17,5],['dark',18,'last'],['dark',19,10],['dark',6,'pick:wrong'],['dark',6,'pick:right']];
const RUN=extra?JSON.parse(extra):LIST;   // an optional third argument: a JSON list of [theme, slide, frame] to shoot instead
(async()=>{const b=await chromium.launch();const log=[];
  for(const [th,s,f] of RUN){const ctx=await b.newContext({viewport:{width:1600,height:900},deviceScaleFactor:1});const p=await ctx.newPage();
    await p.goto('file://'+deck+'?theme='+th);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(400);
    const fi=await p.evaluate(([s,f])=>{const S=Deck.slides[s-1],vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
      if(f==='last')return S.frames.length-1;if(typeof f==='number')return f;
      if(f.startsWith('stage:')){const want=f.slice(6);for(let i=0;i<S.frames.length;i++){Deck.go(s-1,i);const h=[...S.el.querySelectorAll('.sim[data-sim]')].filter(vis);if(h.some(x=>Deck.sims[x.id].get()===want))return i}return -1}
      if(f.startsWith('pick:')){const ck=document.getElementById(S.id+'-check'),ans=document.getElementById(S.id+'-ans');for(let i=0;i<S.frames.length;i++){Deck.go(s-1,i);if(vis(ck)&&!vis(ans))return i}return -1}},[s,f]);
    await p.evaluate(([s,i])=>Deck.go(s-1,i),[s,fi]);await p.waitForTimeout(3500);let tag='';
    if(typeof f==='string'&&f.startsWith('pick:')){const w=f.slice(5);const id=await p.evaluate(([s,w])=>{const o=[...document.getElementById(Deck.slides[s-1].id+'-check').querySelectorAll('.opt')];return '#'+(w==='right'?o.find(x=>x.dataset.ok==='1'):o.find(x=>x.dataset.ok==='0')).id},[s,w]);
      await p.click(id);await p.waitForTimeout(1200);tag='-'+w+'-picked'}
    const st=await p.evaluate(()=>{const S=document.querySelector('.slide.current'),vis=e=>!!e&&e.getClientRects().length>0;return [...S.querySelectorAll('.sim[data-sim]')].filter(vis).map(h=>h.id+' '+Deck.sims[h.id].get()).join(', ')+' | cue: '+document.getElementById('cue').textContent});
    const name=`${th}-s${String(s).padStart(2,'0')}-f${fi}${tag}.jpg`;await p.screenshot({path:path.join(out,name),type:'jpeg',quality:82});log.push(`${name}: slide ${s} frame ${fi} (${f}), ${st}`);await ctx.close()}
  fs.appendFileSync(path.join(out,'frames.txt'),log.join('\n')+'\n');console.log(log.join('\n'));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
