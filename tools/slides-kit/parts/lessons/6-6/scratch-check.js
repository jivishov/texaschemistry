// Lesson 6.6 bench check (brief 01, A4): opens the scratch deck (build.py 6 6 --scratch), visits every stage of the six animations
// (53 stages, plan section 4 and brief A1: pump 4, hofmann 5, rxnScenes 4, gasBoxes 10, stoichMap 19, yieldLab 11; the brief and the
// plan say 51, and their tables list these 53) and asserts every meta() fact of section 4, recomputed independently in facts.js: every
// molar mass from the reading's atomic masses by its display rule (and against the reading's own U2.chem.mmText, run in the reading's
// page); every volume ratio its coefficient ratio, the tubes 2 : 1 at every stage at equal px per mL; the molecules per box equal on
// avo/water and the box heights ∝ volume on mol/cold; every molar volume with its own conditions, the pair one of the reading's
// three; every path's factors, struck units and results as printed (and the yield lab's theoretical yield, runs and percents against
// the reading's own U2.rxn.massToMass and percentYield); bars ∝ mass with the 100% mark at the theoretical bar's end; the chips by
// direction; the 3D atom map, tally, sphere sizes, gaps and visibility at every key, the regroup sampled at 60 Hz (segments 1.0 s or
// more, 400 px/s or less, eased at the keys, 0.3 s rests, presses during the play, Back, reduced motion, entering a key); the hook's
// equal radii; no answer on a check subject, no coefficient on hcl/start, no drop, label or chip on wet/weigh and wet/bars; the
// painter's smallest label (36 px) and shape (60 px) per stage, the 12 px panel margin, a zoom sub-unit per stage, no canvas text cut
// at an edge, the layout fitting its room; every stage change with motion on at five moments of its length by the layout audit's own
// overlap check; every start stage and every moving stage opening at rest (its canvas at 150 ms, 1100 ms and 3 s after the press that
// enters it the same picture, and the picture of the stage set at once); the contrast of the canvas texts, chips, stations, boxes, bars,
// badges, discs, symbols, tokens, the balance readout and the strikes in both themes; the Hofmann captions and badge in the band of every
// hofmann stage; no ellipsis, STP, 22.4 alone or charge mark on any canvas; no console errors. No live stage in 6.6.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-6/scratch-check.js
const path=require('path'),L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL66);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el;
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel66(id),
        dom:[...S.querySelectorAll('.sbadge,.simcap')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the bench gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    const fits=m.fits!=null?m.fits:(m.facts||{}).fits;
    /* a stage with no shape: a setup line whose map the side or example room drops */
    const textOnly=r.sim==='stoichMap'&&!!(m.facts||{}).mapDropped;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (${m.minShape==null?'no shape: text only':'smallest '+m.minShape})`,m.minShape==null?textOnly:m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    if(r.sim==='hofmann')ok(`${key}: the band holds the Hofmann simulation caption and the splitting-water badge, nothing else`,eq(v.dom,[F.HCAP,F.BADGE.demo]),v.dom);
    else ok(`${key}: no caption or badge in the band (the canvas draws them)`,!v.dom.length,v.dom);
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the arithmetic of the lesson sheet's printed values, recomputed in facts.js */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')}; the peroxide amounts 0.1000 and 0.05000 to three figures)`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* the molar masses, the yield lab and the gas volumes against the reading's own engine, run in its page */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit6/reading-6-6.html'));
  await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.massToMass&&U2.rxn.percentYield&&U2.rxn.gasVolume,null,{timeout:20000});
  const FORMS=['H2','O2','Cl2','HCl','N2','H2O','H2O2','CaCl2','CaCO3','C3H8','CO2'];
  const RE=await rp.evaluate(([forms,yeq,mass,runs,act])=>{const th=U2.rxn.massToMass(yeq,'CaCl2',mass,'CaCO3').g;
      return {mm:forms.map(f=>[f,U2.chem.mmText(f)]),th,acts:runs.map(r=>+(th*r.f).toFixed(2)),pct:[act].concat(runs.slice(1).map(r=>+(th*r.f).toFixed(2))).map(a=>U2.rxn.percentYield(a,th)),
        vols:[[0.0601,24.5],[2.00,22.71]].map(([n,v])=>U2.rxn.gasVolume(n,v))}},[FORMS,F.YEQ,F.MASSES[1],F.RUNS,+F.GIVEN.act]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:F.mmText(f),same:t===F.mmText(f)}));
  ok(`the molar masses of facts.js equal the reading's own U2.chem.mmText (${MMD.map(d=>d.f+' '+d.facts).join(', ')}): ${MMD.filter(d=>!d.same).length} disagreements`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  const rel=(a,b)=>Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));
  const YD={reading:{th:RE.th,acts:RE.acts,pct:RE.pct},facts:{th:F.W.th,acts:F.W.runs.map(r=>+r.act),pct:F.W.runs.map(r=>r.pct)}};
  ok(`the theoretical yield, the runs' actual yields and the percents of facts.js equal the reading's own U2.rxn.massToMass and percentYield (theoretical ${RE.th}; runs 2 and 3 ${RE.acts.slice(1).join(', ')} g, the reading's run 1 ${RE.acts[0]} g replaced by the Watch's given ${F.GIVEN.act} g; percents ${RE.pct.map(p=>p.toFixed(1)).join(', ')})`,
    rel(RE.th,F.W.th)&&RE.acts.slice(1).every((a,i)=>a===+F.W.runs[i+1].act)&&RE.pct.every((p,i)=>rel(p,F.W.runs[i].pct)),YD);
  ok(`the gas volumes of facts.js equal the reading's own U2.rxn.gasVolume (${RE.vols.join(', ')} L)`,rel(RE.vols[0],F.W.mv)&&rel(RE.vols[1],F.W.n2),RE.vols);
  /* no ellipsis, STP, 22.4 alone or charge mark on any canvas */
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis, STP, 22.4 alone or a charge mark (${allTexts.length} texts)`,!badT.length&&allTexts.length>300,badT);
  /* the contrast of the canvas texts, chips, stations, boxes, bars, badges, discs, symbols, tokens and strikes: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const tint=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),warm:hex(v('warm')),accent:hex(v('accent')),bad:hex(v('bad')),line:hex(v('line')),
        chips:{e:tint('e',.86),tag:tint('muted',.9),warm:tint('warm',.86)},stations:{warm:tint('warm',.86),accent:tint('accent',.86)},bars:{fill:hex(Deck.mix(hex(v('warm')),card,th==='dark'?.6:.55)),edge:hex(Deck.mix(hex(v('warm')),'#000000',.15))},
        tokens:{sol:hex(v('sol')),h2gas:hex(v('h2gas')),o2gas:hex(v('o2gas')),ppt:hex(v('ppt')),paper2:hex(v('paper2')),balloon:hex(v('balloon')),metal:hex(v('metal'))}}},th);
    const CPK={H:'#f4f4f4',O:'#e3332a',Cl:'#35c635'};
    function lum(h){const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]}
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions, bridges and the solution label --muted on the panel':contrast(c.muted,c.panel),'coefficients and counts --e on the panel':contrast(c.e,c.panel),
      'masses --warm on the panel':contrast(c.warm,c.panel),'amounts --accent on the panel':contrast(c.accent,c.panel),
      'a gram station\'s text --warm on its fill':contrast(c.stations.warm.ink,c.stations.warm.fill),'a mole station\'s text --accent on its fill':contrast(c.stations.accent.ink,c.stations.accent.fill),
      'the liters station and a box\'s text --ink on --card2':contrast(c.ink,c.card2),'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'mass chip --warm on its fill':contrast(c.chips.warm.ink,c.chips.warm.fill),
      'word chip ("too high", "too low") --ink on --card2':contrast(c.ink,c.card2),'status badge --muted on its fill':contrast(c.chips.tag.ink,c.chips.tag.fill),'the supply "6 V DC" --ink on --card':contrast(c.ink,c.card),
      'bar labels --ink on the panel':contrast(c.ink,c.panel),'the percent --ink on the panel':contrast(c.ink,c.panel),'balance digits #7cf29a on #1d2a22':contrast('#7cf29a','#1d2a22')};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, stations, boxes, chips, the badge and the balance digits 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={'struck unit --bad on the panel':contrast(c.bad,c.panel),'struck unit --bad on a station\'s fill (warm)':contrast(c.bad,c.stations.warm.fill),'struck unit --bad on a station\'s fill (accent)':contrast(c.bad,c.stations.accent.fill),
      'box and glass outlines --ink on the panel':contrast(c.ink,c.panel),'box outline --ink on --card2':contrast(c.ink,c.card2),'the H₂ level edge --ink on --h2gas':contrast(c.ink,c.tokens.h2gas),'the O₂ level edge --ink on --o2gas':contrast(c.ink,c.tokens.o2gas),
      'the solution --ink edge on --sol':contrast(c.ink,c.tokens.sol),'precipitate --ink outline on --ppt':contrast(c.ink,c.tokens.ppt),'filter paper --ink outline on --paper2':contrast(c.ink,c.tokens.paper2),
      'balloon --ink outline on --balloon':contrast(c.ink,c.tokens.balloon),'pump --ink outline on the panel':contrast(c.ink,c.panel),'bar edge (--warm, 15% darker) on the panel':contrast(c.bars.edge,c.panel),
      'the 100% mark --ink on the panel':contrast(c.ink,c.panel),'the 100% mark --ink on the bar tint':contrast(c.ink,c.bars.fill),'ring --accent on the panel':contrast(c.accent,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: the strikes, outlines, level edges, rings and the 100% mark 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    const sym=col=>lum(col)>.3?'#10201c':'#ffffff';
    const S=CT[th+' disc symbols']={['H symbol '+sym(CPK.H)+' on #f4f4f4']:contrast(sym(CPK.H),CPK.H),['O symbol '+sym(CPK.O)+' on #e3332a']:contrast(sym(CPK.O),CPK.O),['Cl symbol '+sym(CPK.Cl)+' on #35c635']:contrast(sym(CPK.Cl),CPK.Cl)};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: disc symbols (36 px bold, a fixed ink by the fill's luminance) 3:1 or more against their element's color (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    CT[th+' discs and tokens on the panel (reported)']=Object.assign({'H disc #f4f4f4 on the panel (its --ink outline carries it)':contrast(CPK.H,c.panel),'O disc on the panel':contrast(CPK.O,c.panel),'Cl disc on the panel':contrast(CPK.Cl,c.panel)},
      Object.fromEntries(Object.entries(c.tokens).map(([k,col])=>['--'+k+' on the panel',contrast(col,c.panel)])))}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: a first run measures the change's length (the time of the canvas's last paint); a second run
     stops it at 20%, 40%, 60%, 75% and 90% of that length and applies the layout audit's own overlap check there, with the 12 px
     margin, labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL66);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st)||x0;
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel66(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  /* the plays: the pump's strokes (one, three), the tube fills (h10, h20, h40), the regroup (split/end) and the pour; every other change a
     tween of 500 to 900 ms (measured to the last paint: 450 to 1000) */
  const PLAYS={'pump:one':[800,1000],'pump:three':[800,1000],'hofmann:h10':[1300,1500],'hofmann:h20':[1300,1500],'hofmann:h40':[1300,1500],'rxnScenes:split/end':[3500,3700],'yieldLab:pour':[1500,1700]};
  const isPlay=g=>!!PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!isPlay(g)),pl=moving.filter(isPlay),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} stage changes (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint); the plays ${pl.map(g=>g.to+' '+g.ms+' ms').join(', ')}`,
    glides.length===47&&atOnce.every(g=>g.sim==='rxnScenes'&&g.to==='mols')&&tw.every(g=>g.ms>=450&&g.ms<=1000)&&pl.length===Object.keys(PLAYS).length&&pl.every(g=>g.ms>=PLAYS[g.sim+':'+g.to][0]&&g.ms<=PLAYS[g.sim+':'+g.to][1]),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  /* the regroup sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock) */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().motion'});
  const PRESS=[['split/start → split/end, a press at 0.5 s (to split/count): the play goes on to its end','split/end','split/start',`window.__m.set('split/end');setTimeout(()=>window.__m.set('split/count'),500)`,3],
    ['split/start → split/end, a press at 1.15 s, in the rest after the first segment (to split/count)','split/end','split/start',`window.__m.set('split/end');setTimeout(()=>window.__m.set('split/count'),1150)`,3],
    ['split/start → split/end, a double press (split/end again at 0.4 s)','split/end','split/start',`window.__m.set('split/end');setTimeout(()=>window.__m.set('split/end',true),400)`,3]];
  const ENTRY=[['split/start','split/end','a jump back'],['split/end','split/count','Back from split/count'],['split/count','split/end','the press to count: no sphere moves'],['split/end','mols','Back from mols']];
  const MR=await F.motionRun(browser,process.env.DECK,[J('split/end','split/start',5000),J('split/end','split/start',2000,`window.__m.set('split/end');setTimeout(()=>window.__m.set('split/start',true),700)`)].concat(
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,7000,press),{name:n})),
    ENTRY.map(([st,from,how])=>Object.assign(J(st,from,1500),{name:st+' entered by '+how+' ('+from+')',keep:true,meta:null}))));
  const RR=await F.motionRun(browser,process.env.DECK,[J('split/end','split/start',1500)],{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[],o0=MR.out[0],b0=F.motionCheck(o0,o0.meta),s0=F.scheduleCheck(o0.meta,3);
  (o0.meta&&o0.meta.segs||[]).forEach((g,i)=>motion.push({segment:g.from+' → '+g.to,atom:g.atom,path:g.path,ms:g.ms,measuredMs:o0.runs[i]&&o0.runs[i].ms,peak:o0.runs[i]&&o0.runs[i].peak,key:o0.runs[i]&&[o0.runs[i].first,o0.runs[i].last],curved:g.curved}));
  ok(`split/start → split/end with motion on, sampled every ${o0.dt} ms: ${o0.runs.length} eased segments of ${o0.runs.map(r=>r.ms).join(', ')} ms (scheduled ${o0.meta?o0.meta.segs.map(g=>g.ms).join(', '):'?'}, total ${o0.meta?o0.meta.total:'?'} ms), rests ${o0.rests.join(', ')||'none'} ms; peak ${o0.peak} px/s (400 or less); at each key ${o0.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; the overlap rule worst excess ${o0.overlap.worst} px`,!b0.length&&!s0.length,b0.concat(s0));
  const bk=MR.out[1];
  ok(`split/end, Back during the play (at 0.7 s): the scene is at the start key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  const presses=[];
  MR.out.slice(2,2+PRESS.length).forEach((o,n)=>{const b=F.pressCheck(o);if(o.runs.length!==PRESS[n][4])b.push(o.runs.length+' runs of motion, not '+PRESS[n][4]);
    presses.push({name:o.name,runs:o.runs.map(r=>r.ms),rests:o.rests,peak:o.peak,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name}: the running segment goes on and rests at its key, then the next: ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps; overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  const entries=[];MR.out.slice(2+PRESS.length).forEach(o=>{const e=F.entryCheck(o);entries.push({name:o.name,samples:e.samples});
    ok(`${o.name}: the key from the first paint, held (${e.samples.map(s=>s.t+' ms '+s.dev+' px').join(', ')}), no motion`,!e.bad.length,e.bad)});
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no glide (${o.runs.length} runs)`,o.jumps.length===1&&!o.runs.length,{jumps:o.jumps,runs:o.runs}));
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it (PageUp from the slide
     after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the
     picture the stage gives when it is set at once from another stage */
  const STARTS=['pump:start','pump:one','pump:three','hofmann:start','hofmann:h10','hofmann:h20','hofmann:h40','rxnScenes:split/start','rxnScenes:split/end',
    'gasBoxes:hcl/start','gasBoxes:hcl/end','gasBoxes:prop/given','gasBoxes:prop/o2','gasBoxes:prop/co2','yieldLab:mix','yieldLab:pour'];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  const SR=[];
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
  ok(`every stage of section 4 has a scratch slide (53 stages: pump 4, hofmann 5, rxnScenes 4, gasBoxes 10, stoichMap 19, yieldLab 11; the brief's "51" counts its tables short; ${list.length} slides)`,stages.length===53&&F.STAGES.length===53&&new Set(list.map(r=>r.sim+':'+r.stage)).size===53,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-66.json',{res,glides,floors,contrast:CT,motion,presses,entries,starts:SR,molarMasses:MMD,yields:YD,arithmetic:AR});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  motion.forEach(q=>console.log(`  motion ${q.segment}: ${q.atom} ${q.path} px, ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s, at the keys ${q.key&&q.key.join(' / ')} px/s`));
  presses.forEach(q=>console.log(`  press ${q.name}: runs ${q.runs.join(', ')} ms, rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  MMD.forEach(d=>console.log(`  molar mass ${d.f}: facts ${d.facts}, reading ${d.reading}${d.same?'':' DIFFER'}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.6: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
