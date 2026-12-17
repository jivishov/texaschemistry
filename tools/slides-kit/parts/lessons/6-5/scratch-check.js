// Lesson 6.5 bench check (brief 01, A4): opens the scratch deck (build.py 6 5 --scratch), visits every stage of the five animations
// (57 stages, plan section 4: sandwich 4, flasks 6, batches 8, limitBars 17, stoichMap 22) and asserts every meta() fact of section 4,
// recomputed independently in facts.js: every molar mass from the reading's atomic masses by its display rule (and against the reading's
// own U2.chem.mmText, run in the reading's page); every amount, batch count (amount ÷ coefficient) and limiting reactant (and every
// case against the reading's own U2.rxn.limitingMass: its four EQS cases, flasks 1 to 4, the fuel cell, the trap and the burner); the
// shorter bar the one marked "runs out first"; the four flasks' moles, hydrogen and volumes, the balloons' radii ∝ cube roots, the
// ribbons ∝ the Mg left, who is used up; the particle model (every batch 1 Mg + 2 HCl → 1 MgCl₂ + 1 H₂, the atom map, the tally, the
// counts of f4, r3 and s7, the disc sizes, 12 px between particles at every key, no disc over another's symbol by the symbols' measured
// widths, the motion sampled at 60 Hz: segments 1.0 s or more, 400 px/s or less, eased at the keys, 0.3 s rests, presses during a
// play, Back, reduced motion, entering a key); every mole ratio the two coefficients with the known substance on the bottom, every
// struck unit one that cancels at that press and the result's unit the one left, ringed; every result as the lesson sheet prints it,
// the wrong path's 0.243 g from its setup; every 24.5 L/mol with "25 °C and 1 atm"; the hook's counts and its empty pile; no answer on
// a check subject; no amount in moles on a flask stage; the painter's smallest label (36 px) and shape (60 px) per stage, the 12 px
// panel margin, a zoom sub-unit per stage, no canvas text cut at an edge, the layout fitting its room; every stage change with motion
// on at five moments of its length by the layout audit's own overlap check; every start stage and every moving stage opening at rest
// (its picture at 150 ms, 1100 ms and 3 s after the press that enters it the same, at its key); the contrast of the canvas texts,
// chips, stations, bars, discs, symbols, tokens and outlines in both themes; the captions and the badge in the band of every batches
// and flasks stage; no ellipsis, STP, 22.4 or charge mark on any canvas; no console errors. No live stage in 6.5.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-5/scratch-check.js
const path=require('path'),L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
const SANS="'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
const MODEL='A model: real reactions involve vastly more particles. The motion is schematic.',ROUND='Each particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol.',
  REAL='In a real flask, particles are not lined up and do not react one batch at a time.',FLASKCAP='A simulation: balloon sizes are calculated for 25 °C and 1 atm.',
  MGBADGE='Teacher demonstration: eye protection on, no flames near the hydrogen.';
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL65);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el;
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel65(id),
        dom:[...S.querySelectorAll('.sbadge,.simcap')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the bench gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    const fits=m.fits!=null?m.fits:(m.facts||{}).fits;
    /* a stage with no shape: a table before its bars, or a setup line with no map (a side room) */
    const textOnly=(r.sim==='limitBars'&&!((m.facts||{}).bars||[]).some(b=>b.on))||(r.sim==='stoichMap'&&!(m.facts||{}).mapFits);
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (${m.minShape==null?'no shape: text only':'smallest '+m.minShape})`,m.minShape==null?textOnly:m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    if(r.sim==='batches'){const want=[MODEL].concat(r.stage.startsWith('f4/')?[ROUND]:[],[REAL]);
      ok(`${key}: the band holds the model's captions (${want.length}) and the four-flasks badge, nothing else`,eq(v.dom,want.concat([MGBADGE])),v.dom)}
    if(r.sim==='flasks')ok(`${key}: the band holds the simulation caption and the four-flasks badge`,eq(v.dom,[FLASKCAP,MGBADGE]),v.dom);
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* no disc over another disc's symbol, by the symbols' widths measured in the page (700 36px, the painter's sans) */
  const SW=await page.evaluate(f=>{const c=document.createElement('canvas').getContext('2d');c.font='700 36px '+f;return {Mg:c.measureText('Mg').width,Cl:c.measureText('Cl').width,H:c.measureText('H').width}},SANS);
  const particles=[];
  for(const st of Object.keys(F.PSTAGE)){const m=metas['batches:'+st],sc=F.symCover(m,SW),gp=F.pGap(m,F.PSTAGE[st][1]);particles.push({stage:st,gap:gp,symbol:sc,sizes:m.sizes,bonds:m.bonds});
    ok(`batches ${st}: no disc covers another disc's symbol (symbols ${Object.entries(SW).map(([k,w])=>k+' '+w.toFixed(1)).join(', ')} px wide, 36 px tall; closest ${sc.min} px, ${sc.who})`,sc.min>=0,sc)}
  /* the molar masses and the limiting reactants against the reading's own engine, run in its page */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit6/reading-6-5.html'));
  await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.limitingMass,null,{timeout:20000});
  const FORMS=['Mg','HCl','MgCl2','H2','O2','H2O','CH4','CO2','MgO'];
  const CASES=[...F.EQS.map((e,i)=>({k:'EQS '+(i+1),eq:e.eq,g:e.g})),...F.FL.map((f,i)=>({k:'flask '+(i+1),eq:F.MGEQ,g:{Mg:+f.g,HCl:+F.HCLG}})),
    ...['fc','trap','burn','meth','mgo'].map(k=>({k,eq:F.GIV[k].eq,g:Object.fromEntries(Object.entries(F.GIV[k].g).map(([a,b])=>[a,+b]))}))];
  const RE=await rp.evaluate(([forms,cases])=>({mm:forms.map(f=>[f,U2.chem.mmText(f)]),lim:cases.map(c=>{const r=U2.rxn.limitingMass(c.eq,c.g);return {k:c.k,lim:r.limiting,tie:r.tie,mol:r.mol,per:r.per,made:r.made,left:r.left}})}),[FORMS,CASES]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:F.mmText(f),same:t===F.mmText(f)}));
  ok(`the molar masses of facts.js equal the reading's own U2.chem.mmText (${MMD.map(d=>d.f+' '+d.facts).join(', ')}): ${MMD.filter(d=>!d.same).length} disagreements`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  const rel=(a,b)=>Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));
  const LD=RE.lim.map(r=>{const c=CASES.find(x=>x.k===r.k),q=F.limitMass(c.eq,c.g);
    return {k:r.k,reading:r.lim.join('+'),facts:q.lim.join('+'),same:eq(r.lim,q.lim)&&r.tie===q.tie&&Object.keys(q.per).every(f=>rel(r.per[f],q.per[f]))&&Object.keys(q.made).every(f=>rel(r.made[f],q.made[f]))&&Object.keys(q.left).every(f=>rel(r.left[f],q.left[f]))}});
  ok(`every limiting reactant, batch count, product and leftover of facts.js equals the reading's own U2.rxn.limitingMass (${LD.map(d=>d.k+' '+d.facts).join('; ')}): ${LD.filter(d=>!d.same).length} disagreements`,LD.every(d=>d.same)&&LD.length===13,LD.filter(d=>!d.same));
  /* no ellipsis, STP, 22.4, molar volume or charge mark on any canvas */
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis, STP, 22.4, "molar volume" or a charge mark (${allTexts.length} texts)`,!badT.length&&allTexts.length>300,badT);
  /* the contrast of the canvas texts, chips, stations, bars, discs, symbols, tokens and outlines: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const tint=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),warm:hex(v('warm')),accent:hex(v('accent')),bad:hex(v('bad')),line:hex(v('line')),metal:hex(v('metal')),
        chips:{e:tint('e',.86),tag:tint('muted',.9)},stations:{warm:tint('warm',.86),accent:tint('accent',.86)},bars:{accent:hex(Deck.mix(hex(v('accent')),card,.78)),warm:hex(Deck.mix(hex(v('warm')),card,.78))},
        tokens:{bread:hex(v('bread')),cheese:hex(v('cheese')),acid:hex(v('acid')),balloon:hex(v('balloon'))}}},th);
    const CPK={Mg:'#86b81e',Cl:'#35c635',H:'#f4f4f4'},SYM='#10201c';
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions and bridges --muted on the panel':contrast(c.muted,c.panel),'coefficients and counts --e on the panel':contrast(c.e,c.panel),
      'masses --warm on the panel':contrast(c.warm,c.panel),'amounts --accent on the panel':contrast(c.accent,c.panel),'the mistake\'s word --bad on the panel':contrast(c.bad,c.panel),
      'a gram station\'s text --warm on its fill':contrast(c.stations.warm.ink,c.stations.warm.fill),'a mole station\'s text --accent on its fill':contrast(c.stations.accent.ink,c.stations.accent.fill),
      'the volume station\'s text --ink on --card2':contrast(c.ink,c.card2),'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'status chip --ink on --card2':contrast(c.ink,c.card2),
      'status badge --muted on its fill':contrast(c.chips.tag.ink,c.chips.tag.fill)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, stations, chips and the status badge 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={'struck unit --bad on the panel':contrast(c.bad,c.panel),'disc and token outlines --ink on the panel':contrast(c.ink,c.panel),'the H disc\'s --ink outline on the panel (brief A2: 3:1 against the panel)':contrast(c.ink,c.panel),
      'batch bar edge --accent on the panel':contrast(c.accent,c.panel),'mass bar edge --warm on the panel':contrast(c.warm,c.panel),'the limiting bar\'s 4 px --ink on the panel':contrast(c.ink,c.panel),
      'bread --ink outline on its tint':contrast(c.ink,c.tokens.bread),'cheese --ink outline on its tint':contrast(c.ink,c.tokens.cheese),'acid --ink outline on its tint':contrast(c.ink,c.tokens.acid),
      'balloon --ink outline on its tint':contrast(c.ink,c.tokens.balloon),'ribbon --ink edge on the acid':contrast(c.ink,c.tokens.acid),'ribbon --metal on the acid':contrast(c.metal,c.tokens.acid),'ring --ink on the panel':contrast(c.ink,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: the strikes, outlines, edges and rings 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    const S=CT[th+' disc symbols']={'Mg symbol on #86b81e':contrast(SYM,CPK.Mg),'Cl symbol on #35c635':contrast(SYM,CPK.Cl),'H symbol on #f4f4f4':contrast(SYM,CPK.H)};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: disc symbols (36 px bold, fixed ${SYM}) 3:1 or more against their element's color (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    const H=CT[th+' discs on the panel']={'H disc #f4f4f4 on the panel (its --ink outline carries it)':contrast(CPK.H,c.panel),'Mg disc on the panel':contrast(CPK.Mg,c.panel),'Cl disc on the panel':contrast(CPK.Cl,c.panel)};
    CT[th+' tokens on the panel (reported)']=Object.fromEntries(Object.entries(c.tokens).map(([k,col])=>['--'+k+' on the panel',contrast(col,c.panel)]))}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: a first run measures the change's length (the time of the canvas's last paint); a second run
     stops it at 20%, 40%, 60%, 75% and 90% of that length and applies the layout audit's own overlap check there, with the 12 px
     margin, labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL65);const glides=[];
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
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel65(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const plays=new Set(Object.keys(F.PPLAY).map(s=>F.PPLAY[s]+'>'+s)),tw=moving.filter(g=>!plays.has(g.from+'>'+g.to)),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} stage changes (at once: ${atOnce.map(g=>g.from+' → '+g.to).join(', ')||'none'}, each a change of particle scene); the tweens outside the particle plays ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint); the plays ${moving.filter(g=>plays.has(g.from+'>'+g.to)).map(g=>g.from+' → '+g.to+' '+g.ms+' ms').join(', ')}`,
    glides.length===52&&atOnce.every(g=>g.sim==='batches'&&g.to.split('/')[0]!==g.from.split('/')[0])&&atOnce.length===2&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  /* the particle plays sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock) */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().plan'});
  const PL=Object.entries(F.PPLAY).map(([st,from])=>[st,from]);
  const PRESS=[['f4/start → f4/b1, a press at 0.5 s (to f4/b6)','f4/b1','f4/start',`window.__m.set('f4/b1');setTimeout(()=>window.__m.set('f4/b6'),500)`,24],
    ['f4/start → f4/b1, a press at 1.25 s, in the rest after the first segment (to f4/b6)','f4/b1','f4/start',`window.__m.set('f4/b1');setTimeout(()=>window.__m.set('f4/b6'),1250)`,24],
    ['r3/start → r3/end, a double press (r3/end again at 0.4 s)','r3/end','r3/start',`window.__m.set('r3/end');setTimeout(()=>window.__m.set('r3/end',true),400)`,20],
    ['f4/b1 → f4/b6, a press at 2.0 s to the next frame (f4/tally): the play goes on to its end, then the ring','f4/b6','f4/b1',`window.__m.set('f4/b6');setTimeout(()=>window.__m.set('f4/tally'),2000)`,20]];
  const ENTRY=[['f4/b6','f4/tally','Back from the tally'],['f4/b1','f4/b6','Back from f4/b6'],['r3/end','s7/ask','Back from the next scene'],['s7/end','f4/start','a jump from another scene']];
  const MR=await F.motionRun(browser,process.env.DECK,PL.map(([st,from])=>J(st,from,50000)).concat(
    [J('f4/b1','f4/start',3000,`window.__m.set('f4/b1');setTimeout(()=>window.__m.set('f4/start',true),700)`)],
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,50000,press),{name:n})),
    ENTRY.map(([st,from,how])=>Object.assign(J(st,from,1500),{name:st+' entered by '+how+' ('+from+')',keep:true,meta:null}))));
  const RR=await F.motionRun(browser,process.env.DECK,PL.map(([st,from])=>J(st,from,1500)),{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[];
  MR.out.slice(0,PL.length).forEach((o,n)=>{const M=o.meta,b=F.motionCheck(o,M),sb=F.scheduleCheck(M,M?M.segs.length:0);
    const want=4*(F.PSTAGE[PL[n][0]][1]-F.PSTAGE[PL[n][1]][1]);if(!M||M.segs.length!==want)b.push((M?M.segs.length:0)+' segments, not '+want+' (4 per batch)');
    (M&&M.segs||[]).forEach((g,i)=>motion.push({stage:PL[n][1]+' → '+PL[n][0],segment:g.k0+' → '+g.k1,atom:g.atom,path:g.path,ms:g.ms,measuredMs:o.runs[i]&&o.runs[i].ms,peak:o.runs[i]&&o.runs[i].peak,key:o.runs[i]&&[o.runs[i].first,o.runs[i].last]}));
    ok(`${PL[n][1]} → ${PL[n][0]} with motion on, sampled every ${o.dt} ms: ${o.runs.length} eased segments of ${Math.min(...o.runs.map(r=>r.ms))} to ${Math.max(...o.runs.map(r=>r.ms))} ms (scheduled ${M?M.segs.length:'?'}, total ${M?M.total:'?'} ms), rests ${o.rests.length?Math.min(...o.rests)+' to '+Math.max(...o.rests)+' ms':'none'}; peak ${o.peak} px/s (400 or less); at the keys ${Math.max(...o.runs.map(r=>Math.max(r.first,r.last)))} px/s or less; the overlap rule worst excess ${o.overlap.worst} px`,!b.length&&!sb.length,b.concat(sb))});
  const bk=MR.out[PL.length],presses=[];
  ok(`f4/b1, Back during the play (at 0.7 s): the scene is at the f4/start key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  MR.out.slice(PL.length+1,PL.length+1+PRESS.length).forEach((o,n)=>{const b=F.pressCheck(o),P=o.meta;
    if(o.runs.length!==PRESS[n][4])b.push(o.runs.length+' runs of motion, not '+PRESS[n][4]);if(P&&!P.segs.every(g=>g.ms>=1000&&g.peak<=400))b.push('plan '+JSON.stringify(P.segs.slice(0,3)));
    presses.push({name:o.name,runs:o.runs.length,ms:[Math.min(...o.runs.map(r=>r.ms)),Math.max(...o.runs.map(r=>r.ms))],rests:o.rests.length?[Math.min(...o.rests),Math.max(...o.rests)]:[],peak:o.peak,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name}: the running segment goes on and rests at its key, then the next: ${o.runs.length} eased runs of ${Math.min(...o.runs.map(r=>r.ms))} to ${Math.max(...o.runs.map(r=>r.ms))} ms, at rest ${o.rests.length?Math.min(...o.rests)+' ms or more':'-'} between; peak ${o.peak} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps; overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs.length)});
  const entries=[];MR.out.slice(PL.length+1+PRESS.length).forEach(o=>{const e=F.entryCheck(o);entries.push({name:o.name,samples:e.samples});
    ok(`${o.name}: the key from the first paint, held (${e.samples.map(s=>s.t+' ms '+s.dev+' px').join(', ')}), no motion`,!e.bad.length,e.bad)});
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no glide (${o.runs.length} runs)`,o.jumps.length===1&&!o.runs.length,{jumps:o.jumps,runs:o.runs}));
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it, with motion on (1920 ×
     1080, F5); at 150 ms, 1100 ms and 3 s its picture is the same and at its key (the sandwich and the flasks: their drawn pieces and
     balloons at the stage's own clock; the particles: every disc where it rests at the stage's key) */
  const STARTS=['sandwich:start','sandwich:one','sandwich:five','flasks:start','flasks:b2','flasks:b4','flasks:b6','batches:f4/start','batches:f4/b1','batches:f4/b6','batches:r3/start','batches:r3/end','batches:s7/ask','batches:s7/end'];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  await so.page.evaluate(()=>{window.__bp=new Map();window.__bpaint=(host,D2)=>window.__bp.set(host.id,D2.map(q=>[q[0],q[1]]))});
  const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id],me=m.meta();return {at:Deck.state().s,stage:m.get(),drawn:me.drawn||null,P:window.__bp.get(id)||null}},x.host))}
    const sig=s=>JSON.stringify(s.drawn),bad=[];
    S.forEach((s,n)=>{if(s.stage!==st||s.at!==x.i)bad.push([150,1100,3000][n]+' ms: stage '+s.stage);if(sig(s)!==sig(S[2]))bad.push([150,1100,3000][n]+' ms: the picture differs from 3 s');
      if(s.P&&S[2].P&&(s.P.length!==S[2].P.length||s.P.some((p,i)=>Math.hypot(p[0]-S[2].P[i][0],p[1]-S[2].P[i][1])>.5)))bad.push([150,1100,3000][n]+' ms: a disc off its rest place')});
    const z=S[2].drawn||{};
    if(sim==='sandwich'&&!(z.k===1&&z.sandwiches===F.SWMADE[st]))bad.push('not at rest: '+JSON.stringify({k:z.k,sandwiches:z.sandwiches}));
    if(sim==='flasks'&&!(Math.abs(z.p-F.FCLOCK[st])<1e-4&&z.flasks.every(f=>!f.bubbles)))bad.push('clock '+z.p);
    if(sim==='batches'&&!(z.key===4*F.PSTAGE[st][1]&&S[2].P))bad.push('key '+z.key);
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): its picture at its key at 150 ms, 1100 ms and 3 s`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (57 stages: sandwich 4, flasks 6, batches 8, limitBars 17, stoichMap 22; ${list.length} slides)`,stages.length===57&&F.STAGES.length===57&&new Set(list.map(r=>r.sim+':'+r.stage)).size===57,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-65.json',{res,glides,floors,particles,symbolWidths:SW,contrast:CT,motion,presses,entries,starts:SR,molarMasses:MMD,limits:LD});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  particles.forEach(p=>console.log(`  particles ${p.stage}: discs ${p.sizes.Mg} / ${p.sizes.Cl} / ${p.sizes.H} px, bonds ${JSON.stringify(p.bonds)}, smallest gap ${p.gap.min} px (${p.gap.who}), closest symbol ${p.symbol.min} px (${p.symbol.who})`));
  motion.forEach(q=>console.log(`  motion ${q.stage} ${q.segment}: ${q.atom} ${q.path} px, ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s, at the keys ${q.key&&q.key.join(' / ')} px/s`));
  presses.forEach(q=>console.log(`  press ${q.name}: ${q.runs} runs ${q.ms.join(' to ')} ms, rests ${q.rests.join(' to ')} ms, peak ${q.peak} px/s, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  MMD.forEach(d=>console.log(`  molar mass ${d.f}: facts ${d.facts}, reading ${d.reading}${d.same?'':' DIFFER'}`));
  LD.forEach(d=>console.log(`  limiting ${d.k}: facts ${d.facts}, reading ${d.reading}${d.same?'':' DIFFER'}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.5: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
