// Lesson 1.1 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 1 1 --scratch), visits every stage of the nine
// animations (36 stages: phone 3, aquarium 3, studies 3, jarTest 10, lawTheory 3, safetyLab 3, sds 4, ghs 3, plan 4) in every room the
// deck gives it, and asserts every meta() fact of plan section 4, recomputed independently in facts.js from the reading's own data:
// the readings per stage equal DAYS, the log and the jar test (none on setup to days), bars and the beam ∝ the readings; the control
// the 0-pinch jar, only jar 4 moving on sun, the controlled chips SORTS.jar's; the spots SPOTS', the names GHSN and the meanings MEANS,
// the rings per stage, the SDS lines and names per stage; the atom map and tally (no atom on law, none made or lost, no two discs
// overlapping); every caption; no role label or role colour on setup, no ring or meaning on nine, no definition on studies; the
// painter's smallest label (36 px) and shape (60 px), a zoom sub-unit per stage, no canvas text cut at an edge, the 12 px panel margin,
// the layout fitting its room; every stage change the deck makes with motion on at five moments of its length by the layout audit's
// own overlap check (the stage order, and the deck's other forward changes); the five plays at their lengths, their moving points at
// 400 px/s or less (sampled each paint); every start stage and moving stage opening at rest (its canvas at 150 ms, 1100 ms and 3 s
// after the press that enters it the same picture, the stage's own); a press during a play ending it at its end state; reduced motion
// showing every play's end state at once; the contrast of the canvas texts, chips, readouts, signs and marks in both themes; the fixed
// colours identical in both themes; no ellipsis on any canvas; no console errors. No live stage and no 3D in 1.1.
// Pattern copied from parts/lessons/6-6/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/1-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL11);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id];const U=(m.units&&m.units()||[]);
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel11(id)}},[x.i,x.host,f]);
  const at=async(sim,stage)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,0)};
  /* every stage in every room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,m.fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the canvas texts: no ellipsis, no "prove", no definition on studies (its kinds, "every morning" and the pinch counts only) */
  const badT=allTexts.filter(x=>/…|\.\.\.|prove/i.test(x.t));
  ok(`no canvas text holds an ellipsis or "prove" (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  const stT=[...new Set(allTexts.filter(x=>x.sim==='studies').map(x=>x.t))].sort();
  ok(`studies draws its kinds, "every morning" and the pinch counts only, no definition (${stT.join(', ')})`,eq(stT,['0','1','2','4','Comparative','Descriptive','Experimental','every morning']),stT);
  const st0=[...new Set(allTexts.filter(x=>x.sim==='jarTest'&&/setup/.test(x.at)).map(x=>x.t))];
  ok(`jarTest setup draws no role label (${st0.join(', ')})`,!st0.some(t=>/variable|control|=|measure|change/.test(t)),st0);
  /* the contrast of the canvas texts, chips, readouts, signs and marks: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const T=['ink','muted','iv','dv','e','accent','line','card2','water','cloud','plant','gravel','film','beam','glass','batt','atomA','atomB','metal','safe','warnY','ghsred'];const o={card,slide,panel};T.forEach(n=>o[n]=hex(v(n)));
      o.chip={};['iv','dv','muted','ink'].forEach(n=>o.chip[n]=hex(Deck.mix(o[n],card,.86)));o.shut=hex(Deck.mix(o.ink,card,.7));o.bar=hex(Deck.mix(o.ink,card,.6));
      o.cloudy=hex(Deck.mix(Deck.mix(o.water,o.cloud,1),o.cloud,.45));o.wline=hex(Deck.mix(o.water,o.ink,.6));o.tcloud=hex(Deck.mix(o.water,o.cloud,.45));return o},th);
    const P=c.panel;
    const T=CT[th]={'labels and readouts --ink on the panel':contrast(c.ink,P),'label lines and captions --muted on the panel':contrast(c.muted,P),
      '--iv on --card':contrast(c.iv,c.card),'--iv on --card2':contrast(c.iv,c.card2),'--iv on --slide':contrast(c.iv,c.slide),'--iv label line on the panel':contrast(c.iv,P),
      '--dv on --card':contrast(c.dv,c.card),'--dv on --card2':contrast(c.dv,c.card2),'--dv on --slide':contrast(c.dv,c.slide),'--dv label line on the panel':contrast(c.dv,P),
      '--e on --card':contrast(c.e,c.card),'--e on --card2':contrast(c.e,c.card2),'--e on --slide':contrast(c.e,c.slide),'--accent on --card':contrast(c.accent,c.card),'--accent on --card2':contrast(c.accent,c.card2),'--accent on --slide':contrast(c.accent,c.slide),
      'an --iv chip on its fill':contrast(c.iv,c.chip.iv),'a --dv chip on its fill':contrast(c.dv,c.chip.dv),'an "=" chip --muted on its fill':contrast(c.muted,c.chip.muted),'an --ink chip on its fill':contrast(c.ink,c.chip.ink),
      'a neutral chip and the SDS panel --ink on --card2':contrast(c.ink,c.card2),'the phone\'s "Battery" --muted on --card2':contrast(c.muted,c.card2),'a readout slot --ink on --card':contrast(c.ink,c.card),
      'a lit SDS chip --card on --ink':contrast(c.card,c.ink),'a scene marker --ink on --card':contrast(c.ink,c.card),'the thermometer strip #10201c on #ffffff':contrast('#10201c','#ffffff'),
      'an equipment sign #ffffff on --safe':contrast('#ffffff',c.safe),'a hazard sign #000000 on --warnY':contrast('#000000',c.warnY),
      '"10 cm" and "500 mL" --ink in clear water':contrast(c.ink,c.water),'"10 cm" and "500 mL" --ink in the clouded water':contrast(c.ink,c.cloudy)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips, readouts and signs 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={'outlines --ink on the panel':contrast(c.ink,P),'--ink edge on --water':contrast(c.ink,c.water),'--ink edge on --cloud':contrast(c.ink,c.cloud),'--ink edge on --beam':contrast(c.ink,c.beam),
      'the film edge #10201c on --film':contrast('#10201c',c.film),'the water line on --water':contrast(c.wline,c.water),'plants --plant in --water':contrast(c.plant,c.water),'the front plant --plant in the clouded tank water':contrast(c.plant,c.tcloud),'--ink edge in the clouded tank water':contrast(c.ink,c.tcloud),'--ink edge on --glass':contrast(c.ink,c.glass),'--ink edge on --atomA':contrast(c.ink,c.atomA),'--ink ring on --atomB':contrast(c.ink,c.atomB),'--ink edge on --batt':contrast(c.ink,c.batt),
      '--ink edge on --metal':contrast(c.ink,c.metal),'--ink edge on a closed box':contrast(c.ink,c.shut),'--ink edge on a bar':contrast(c.ink,c.bar),'the --dv leader on the panel':contrast(c.dv,P),'the dashed ring --ink on the panel':contrast(c.ink,P)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: marks 3:1 or more against the tints they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fixed']={safe:c.safe,warnY:c.warnY,ghsred:c.ghsred}}
  ok(`the fixed colours are the same in both themes (--safe ${CT.light.fixed||CT['light fixed'].safe}, --warnY ${CT['light fixed'].warnY}, --ghsred ${CT['light fixed'].ghsred})`,
    eq(CT['light fixed'],CT['dark fixed'])&&eq(CT['light fixed'],{safe:'#1f7a4d',warnY:'#f7c600',ghsred:'#d8231f'}),[CT['light fixed'],CT['dark fixed']]);
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change the deck makes forward with motion on: the stage order of each animation and the deck's other forward changes;
     a first run measures the change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and
     90% of that length and applies the layout audit's own overlap check there, with the 12 px margin, labels 36 px and no text cut */
  const EXTRA=[['jarTest','control','setup'],['jarTest','setup','control'],['jarTest','control','days'],['sds','s4','grid'],['sds','grid','s2'],['ghs','ethanol','nine'],['ghs','nine','ethanol']];
  const PLAYS={'phone:noon':2400,'aquarium:day5':3000,'jarTest:sun':1700,'jarTest:days':2500,'lawTheory:theory':2000},FROM={'phone:noon':'am','aquarium:day5':'day1','jarTest:sun':'window','jarTest:days':'control','lawTheory:theory':'inside'};
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL11);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))],pairs=[];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);for(let n=1;n<order.length;n++)pairs.push([sim,order[n-1],order[n]])}
  pairs.push(...EXTRA);
  const startOf=([sim,prev,st])=>{const x=list.find(r=>r.sim===sim&&r.stage===st);return mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
    return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st])};
  for(const pr of pairs){const [sim,prev,st]=pr,x=list.find(r=>r.sim===sim&&r.stage===st);
    await startOf(pr);
    const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
      let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
    const g={sim,from:prev,to:st,ms:total,moments:[],play:FROM[sim+':'+st]===prev};
    if(g.play){const mt=await mo.page.evaluate(id=>Deck.sims[id].meta().motion,x.host);g.peak=F.peak(mt)}
    if(total>=100){await startOf(pr);
      for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel11(id),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
    glides.push(g)}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const into=g=>PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!into(g)),pl=glides.filter(g=>g.play);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length}; the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint: 450 to 1000); into a playing stage ${moving.filter(into).map(g=>g.from+' → '+g.to+' '+g.ms+' ms').join(', ')}`,
    moving.length===glides.length&&tw.every(g=>g.ms>=450&&g.ms<=1000)&&moving.filter(into).every(g=>g.ms>=into(g)-60&&g.ms<=into(g)+250),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  pl.forEach(g=>ok(`the play ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms (about ${PLAYS[g.sim+':'+g.to]} ms), its moving points sampled each paint (${g.peak.n} paints): peak ${g.peak.peak} px/s (400 or less)`,
    g.peak.peak!=null&&g.peak.peak<=400&&g.ms>=PLAYS[g.sim+':'+g.to]-60&&g.ms<=PLAYS[g.sim+':'+g.to]+250,g.peak));
  ok(`the five plays are measured (${pl.map(g=>g.to).join(', ')})`,pl.length===5,pl.map(g=>g.to));
  /* a press during a play (the runtime sets the stage at once) ends it at its end state */
  for(const k of Object.keys(PLAYS)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);await startOf([sim,FROM[k],st]);await L.wait(mo.page,Math.round(PLAYS[k]*.4));
    const r=await mo.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(st,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=cv.toDataURL();m.set(m.stages.find(s=>s!==st),true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),stage:m.get()})))}))}),[x.host,st]);
    ok(`${k}: a press during the play (at 40%) ends it at once at its end state`,r.same&&r.stage===st,r)}
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: every play's end state at once */
  for(const k of Object.keys(PLAYS)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>{m.set(st);requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res(a===cv.toDataURL())))}))})}),[x.i,x.host,FROM[k],st]);
    ok(`${k} with reduced motion: the end state on the first paint after the press`,r)}
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it, with motion on (1920 × 1080,
     F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the picture the stage gives when it is set at once */
  const STARTS=['phone:am','phone:noon','aquarium:day1','aquarium:day5','jarTest:window','jarTest:sun','jarTest:control','jarTest:days','lawTheory:inside','lawTheory:theory'];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id];return {at:Deck.state().s,stage:m.get(),pic:document.getElementById(id).querySelector('canvas').toDataURL()}},x.host))}
    const ref=await so.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],o=m.stages.find(s=>s!==st);m.set(o,true);m.set(st,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>res(document.getElementById(id).querySelector('canvas').toDataURL())))}),[x.host,st]);
    const bad=[];S.forEach((s,n)=>{const when=[150,1100,3000][n]+' ms';if(s.stage!==st||s.at!==x.i)bad.push(when+': stage '+s.stage);if(s.pic!==S[2].pic)bad.push(when+': the picture differs from 3 s');if(s.pic!==ref)bad.push(when+': not the stage set at once')});
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): the same picture at 150 ms, 1100 ms and 3 s, the stage's own`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (36 stages: phone 3, aquarium 3, studies 3, jarTest 10, lawTheory 3, safetyLab 3, sds 4, ghs 3, plan 4; ${list.length} slides)`,stages.length===36&&F.STAGES.length===36&&new Set(list.map(r=>r.sim+':'+r.stage)).size===36,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-11.json',{res,glides,floors,contrast:CT,starts:SR});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.peak?', peak '+g.peak.peak+' px/s':''}${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 1.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
