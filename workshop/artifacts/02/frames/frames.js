// brief 02 Verify: full-frame JPEGs (1600 x 900, dark theme, reduced motion) of the named frames, plus a picked wrong and a right option.
// DECK=<deck> node frames.js <outdir> <theme>
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib'),fs=require('fs');
(async()=>{const [out,theme='dark']=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const log=[];
  const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:1600,height:900}});
  const info=await page.evaluate(()=>Deck.slides.map(S=>({id:S.el?S.el.id:S.id,n:S.frames.length,frames:S.frames.map(f=>f.stage.map(x=>x.sim+':'+x.s))})));
  const stageAt=(s,f)=>{const st={};for(let i=0;i<=f;i++)info[s].frames[i].forEach(x=>{const k=x.lastIndexOf(':');st[x.slice(0,k)]=x.slice(k+1)});return st};
  const firstWith=(s,sim,stg)=>{for(let f=0;f<info[s].n;f++){if(stageAt(s,f)[sim]===stg)return f}return -1};
  const want=[];[2,3,6,9,12,19].forEach(n=>want.push([n,info[n-1].n-1,'last']));
  [[7,'s07-sim','seven','rows of seven'],[8,'s08-sim','gaps','gaps'],[10,'s10-sim','noble8','noble8'],[11,'s11-sim','allz','allz'],
   [15,'s15-sim','blocks','blocks'],[16,'s16-sim','hydrogen','hydrogen'],[17,'s17-sim','steps','steps'],[18,'s18-sim','pn','pn']].forEach(([n,sim,stg,lab])=>{
     /* the last frame of the slide that still shows this stage (the stage's own frames, its chips all in) */
     let f=firstWith(n-1,sim,stg),g=f;while(g+1<info[n-1].n&&stageAt(n-1,g+1)[sim]===stg)g++;want.push([n,[f,g,sim],lab])});
  want.push([5,info[4].n-1,'legend']);
  /* the last frames of slides 3, 6, 9, 12 and 19 are answer or you-do frames with the picture hidden: also the last frame of each of
     their animations with the picture on top (the eye check of every animation) */
  [[3,'s03-sim'],[6,'s06-sim'],[9,'s09-sim'],[12,'s12-sim'],[12,'s12-mos'],[19,'s19-sim'],[2,'s02-sim']].forEach(([n,sim])=>want.push([n,[0,info[n-1].n-1,sim],'picture of '+sim]));
  /* a stage's frame: the last frame of the stage on which the picture is on top at its centre (not under a check or a card) */
  const onTop=id=>page.evaluate(id=>{const h=document.getElementById(id);if(!h||!h.getClientRects().length)return false;const r=h.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!e&&(e===h||h.contains(e))},id);
  for(const w of want)if(Array.isArray(w[1])){const [f,g,sim]=w[1];let pick=-1;for(let x=f;x<=g;x++){await page.evaluate(([s,f])=>Deck.go(s,f),[w[0]-1,x]);await L.wait(page,400);if(await onTop(sim))pick=x}
    const st=pick>=0?stageAt(w[0]-1,pick)[sim]:'';w[2]=w[2]+' (stage '+(st||'default')+'; frames '+f+' to '+g+' searched; the last with the picture on top taken)';w[1]=pick}
  for(const [n,f,lab] of want){await page.evaluate(([s,f])=>Deck.go(s,f),[n-1,f]);await L.wait(page,700);
    const p=`${out}/s${String(n).padStart(2,'0')}f${f}${/^picture/.test(lab)?'-'+lab.split(' ')[2]:''}.jpg`;await page.screenshot({path:p,type:'jpeg',quality:82});log.push(`${p.split('/').pop()}  slide ${n} frame ${f} (0-based): ${lab}  ${fs.statSync(p).size} B`)}
  /* a picked wrong option and a right option: slide 6's check (A wrong, then B right) */
  const s6=5;let cf=-1;for(let f=0;f<info[s6].n;f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s6,f]);await L.wait(page,300);
    if(await page.evaluate(()=>{const e=document.getElementById('s06-a');return !!(e&&e.offsetParent&&e.getClientRects().length)})){cf=f;break}}
  await page.click('#s06-a');await L.wait(page,600);let p=`${out}/s06f${cf}-picked-wrong.jpg`;await page.screenshot({path:p,type:'jpeg',quality:82});log.push(`${p.split('/').pop()}  slide 6 frame ${cf}: option A clicked (wrong)  ${fs.statSync(p).size} B`);
  await page.click('#s06-b');await L.wait(page,600);p=`${out}/s06f${cf}-picked-right.jpg`;await page.screenshot({path:p,type:'jpeg',quality:82});log.push(`${p.split('/').pop()}  slide 6 frame ${cf}: then option B clicked (right)  ${fs.statSync(p).size} B`);
  log.push('theme '+theme+', viewport '+JSON.stringify(page.viewportSize())+', reduced motion, console errors '+errors.length);
  fs.writeFileSync(out+'/frames.txt',log.join('\n')+'\n');console.log(log.join('\n'));await browser.close()})();
