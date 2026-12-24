// 1. Walk: 1920x1080, F5 (no reload), then PageDown to the end; screenshot every press.
// Per press: no console error, cue present, nothing past the slide or out of its container by > 1 px, frame or slide advanced.
// Capture time (gap A): the shot is taken once the slide is at rest, not at a fixed delay. After each press the walk waits the floor
// (FLOOR_MS, the old fixed 1,100 ms), then until no animation of the slide plays (idleProbe below: no canvas tween under way on a
// visible host, no lesson play controller running or waiting, no finite CSS animation or transition running on the slide outside a
// running timer, whose bar moves every second), up to the ceiling (CEIL_MS after the press). A frame still playing at the ceiling is shot as it is and named ("not at rest"). A frame that
// is busy at the floor is measured twice: at the floor (the old capture, whose verdict is unchanged) and at rest; a check that fails at
// rest only, and every ceiling hit, is a gap warning, or a failure with STRICT_GAPS=1 (suite.py --strict-gaps). A live stage (a
// continuous motion with no end) counts as at rest once its tween has ended.
const L=require('./lib');
const EMAX=process.env.EMPTY_MAX?+process.env.EMPTY_MAX:1/3; // teacher round: at most one third of the slide body empty
const FLOOR_MS=1100,CEIL_MS=6000,POLL_MS=50,STRICT=process.env.STRICT_GAPS==='1';
/* Runs in the page before the deck's scripts (page.addInitScript), as layout's instrument() does: a setter on window.Deck wraps
   Deck.canvasSim, whose spec.draw then records on its host the tween progress of every on-screen paint (host.__walkK = info.k, 1 at
   rest) and the stage it painted. Off-screen renders (bounds(), units()) are not recorded. The runtime is not changed. */
function idleProbe(){
  let deck=null;
  const wrap=cs=>function(host,spec){
    if(host&&spec&&typeof spec.draw==='function'){const draw=spec.draw;host.__walkWrapped=1;
      spec.draw=function(g,p,info){const ctx=g&&g.ctx;
        if(ctx&&ctx.canvas&&ctx.canvas.parentNode===host&&info){host.__walkK=info.k==null?1:info.k;host.__walkStage=info.stage}
        return draw.apply(this,arguments)}}
    return cs.call(this,host,spec)};
  const hook=(v,name,w)=>{let f=typeof v[name]==='function'?w(v[name]):v[name];
    Object.defineProperty(v,name,{configurable:true,enumerable:true,get:()=>f,set(x){f=typeof x==='function'?w(x):x}})};
  Object.defineProperty(window,'Deck',{configurable:true,enumerable:true,get:()=>deck,set(v){deck=v;if(v&&typeof v==='object')hook(v,'canvasSim',wrap)}});
}
// What still plays on the current slide: [] when it is at rest.
const busy=page=>page.evaluate(()=>{
  const S=document.querySelector('.slide.current'),st=Deck.state(),out=[];
  const shown=h=>{if(!h.getClientRects().length)return false;const r=h.getBoundingClientRect(),cs=getComputedStyle(h);return r.width>0&&r.height>0&&cs.visibility!=='hidden'};
  (Deck.slides[st.s].sims||[]).forEach(x=>{const h=x.host;if(!h)return;
    if(h.__walkK!=null&&h.__walkK<1&&shown(h))out.push(`#${h.id} ${h.__walkStage||x.get()} at ${Math.round(h.__walkK*100)}%`);
    if(typeof x.playing==='function'){const p=x.playing()||{};if(p.run!=null)out.push(`#${h.id} play ${p.run}`);if(p.pending!=null)out.push(`#${h.id} play ${p.pending} waiting`)}});
  if(S&&S.getAnimations)S.getAnimations({subtree:true}).forEach(a=>{if(a.playState!=='running')return;
    const t=a.effect&&a.effect.getComputedTiming&&a.effect.getComputedTiming();if(!t||!isFinite(t.endTime))return; // an endless animation never settles
    const e=a.effect.target,nm=a.animationName||a.transitionProperty||'animation';
    if(e&&e.closest&&e.closest('.timer'))return; // a running timer's bar moves every second, as long as the timer runs
    out.push(`css ${nm} on ${e?(e.id?'#'+e.id:'<'+e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).join('.'):'')+'>'):'?'}`)});
  return out});
// the per-press checks of the walk (cue, overflow, emptiness), as text lines
async function measure(page,i){
  const st=await L.state(page),ov=await L.overflow(page),em=await L.emptiness(page),f=[];
  if(!/^(Next ▶ .+|End of the deck)$/.test(st.cue))f.push(`press ${i}: cue missing ("${st.cue}")`);
  if(ov.length)f.push(`press ${i} (s${st.s+1}f${st.f}): ${ov.length} overflow: `+ov.map(o=>o.el+' '+o.why+' '+o.px+'px').join('; '));
  if(em>EMAX)f.push(`press ${i} (s${st.s+1}f${st.f}): ${Math.round(em*100)}% of the slide body is empty (gate ${Math.round(EMAX*100)}%)`);
  return {st,ov,em,f}}
(async()=>{
  const theme=process.argv[2]||'light',dir=L.ensure(L.OUT+'/shots-'+theme);
  require('fs').readdirSync(dir).forEach(f=>require('fs').unlinkSync(dir+'/'+f));
  const {browser,page,errors}=await L.open({theme,init:idleProbe});
  await page.evaluate(()=>{window.__noReload=1});
  await page.keyboard.press('F5');await L.wait(page,500);
  const reloaded=!(await page.evaluate(()=>window.__noReload===1));
  let t0=Date.now(); // the first frame is captured as before: the floor after the F5 check
  const rec=[],fails=[],warns=[];let i=0,prev=null,lastFile=null;
  const gap=m=>(STRICT?fails:warns).push(m+' [gap A]');
  if(reloaded)fails.push('F5 reloaded the page');
  while(true){
    const left=FLOOR_MS-(Date.now()-t0);if(left>0)await L.wait(page,left);
    let why=await busy(page),m=null;
    if(why.length){m=await measure(page,i); // the old capture (1,100 ms after the press): its verdict stands as before
      while(why.length&&Date.now()-t0<CEIL_MS){await L.wait(page,POLL_MS);why=await busy(page)}}
    const settle=Date.now()-t0;
    const fs=await L.frameState(page),r=await measure(page,i),st=r.st;
    const file=`${String(i).padStart(3,'0')}-s${st.s+1}f${st.f}.png`;lastFile=file;
    await page.screenshot({path:dir+'/'+file});
    const row={press:i,s:st.s+1,f:st.f,empty:r.em,cue:st.cue,sims:st.sims,on:fs.on,cls:fs.cls,overflow:r.ov,errors:errors.splice(0),file,settle,busy:why.length?why:undefined};
    if(m){fails.push(...m.f);r.f.filter(x=>!m.f.includes(x)).forEach(x=>gap(x+' (at rest only, '+settle+' ms after the press)'))}else fails.push(...r.f);
    if(why.length)gap(`press ${i} (s${st.s+1}f${st.f}): not at rest ${Math.round(CEIL_MS/100)/10} s after the press (the ceiling), shot as it is: ${why.join('; ')}`);
    if(row.errors.length)fails.push(`press ${i}: console errors: `+row.errors.join(' | '));
    if(prev&&prev.s===st.s&&prev.f===st.f)break;
    if(prev&&!((st.s===prev.s&&st.f===prev.f+1)||(st.s===prev.s+1&&st.f===0)))fails.push(`press ${i}: did not advance by one frame (from s${prev.s+1}f${prev.f} to s${st.s+1}f${st.f})`);
    rec.push(row);prev=st;i++;
    await page.keyboard.press('PageDown');t0=Date.now();
  }
  require('fs').unlinkSync(dir+'/'+lastFile); // the extra shot taken after the last press
  const wr=await page.evaluate(()=>{const h=[...document.querySelectorAll('.sim[data-sim]')];return {n:h.length,miss:h.filter(x=>x.querySelector('canvas')&&!x.__walkWrapped).map(x=>x.id)}});
  if(wr.miss.length)fails.push(`walk: the idle probe missed ${wr.miss.length} of ${wr.n} canvas animations (${wr.miss.join(', ')})`);
  const late=rec.filter(r=>r.settle>FLOOR_MS+150),ceil=rec.filter(r=>r.busy);
  L.save('walk-'+theme+'.json',{theme,presses:rec.length,floor:FLOOR_MS,ceiling:CEIL_MS,strict:STRICT,fails,warns,rec});
  const worst=rec.reduce((a,r)=>r.empty>a.empty?r:a,rec[0]),slow=rec.reduce((a,r)=>r.settle>a.settle?r:a,rec[0]);
  console.log(`walk ${theme}: ${rec.length} states, max empty ${Math.round(worst.empty*100)}% (s${worst.s}f${worst.f}), at rest: ${rec.length-ceil.length} of ${rec.length} (${late.length} waited past the ${FLOOR_MS} ms floor, longest ${slow.settle} ms at s${slow.s}f${slow.f}; ${ceil.length} at the ${CEIL_MS} ms ceiling), ${fails.length?'FAIL':'PASS'}${warns.length?` (${warns.length} gap warnings)`:''}`);
  fails.forEach(f=>console.log('  - '+f));warns.forEach(f=>console.log('  WARN '+f));
  await browser.close();process.exitCode=fails.length?1:0;
})();
