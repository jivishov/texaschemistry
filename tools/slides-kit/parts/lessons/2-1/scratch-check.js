// Lesson 2.1 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 2 1 --scratch), visits every stage of the nine
// animations (47 stages, brief A1: sealedBox 5, atomRow 2, daltonPair 6, atomModels 10, cathodeTube 5, goldFoil 6, bohrLadder 6,
// uncertainty 2, cloud 5) and asserts every meta() fact of plan section 4, recomputed independently in facts.js from the rules and the
// reading (unit2/reading-2-1.html): the sealed box's fits after 3 and 5 probes and every probe that rules a shape out; bars ∝ mass, the
// quotients and ratios, no formula, no 2.66 g on c/one, no quotient or chip on s/given; the models' parts against U2.TARGETS and the
// captions per stage; the tube's bend direction, its equality for every metal and gas, the balance's zero; the gold-foil counters, the
// bins, Thomson's 1°, the bounce-back angle, the captions and the badge per stage, no "nucleus" in the atoms view; the levels, ΔE, λ, the
// color words and the spacing; Δx·Δp; the cloud's dot counts, its histogram peak at a₀ within 10% and its inside share; the cloud's one
// measurement on `one` (fix 01a: its clearance, its distance in a₀, the marker's size and contrast, no canvas line repeating the caption,
// the statistics unchanged); the gold atoms of atoms/real (step 02, R1: the count of Rutherford's model, 0.6 of the dashed radius or more,
// clear of every alpha path and head by an electron's radius, no two discs overlapping, the three atoms the same, the turns kept, the
// drawn discs where the meta puts them); the drawn-atom convention on every drawing of Rutherford's model (step 02a: facts.js
// ruthConvention, 2 electrons, 16 px or more clear of the nucleus, at most 1 px across the dashed circle). Also: the
// painter's smallest label (36 px) and shape (60 px) per stage and room, a zoom sub-unit per stage, the 12 px panel margin, no canvas
// text cut at an edge, the layout fitting its room; no ellipsis, eV, E = hf, proton, neutron or isotope mark on any canvas; every stage
// change with motion on at five moments of its length by the layout audit's own overlap check; the tweens 500 to 900 ms (measured to
// the last paint: 450 to 1000) and the plays at their lengths; every start stage and every moving stage opening at rest (its canvas at
// 150 ms, 1100 ms and 3 s after the press that enters it the same picture, the stage's own); reduced motion (a play is one jump to its
// end); a press during a play (the play goes on to its end, rests 0.3 s, then the next stage), a double press, Back during a play; the
// contrast of the canvas texts, chips, badge, discs, symbols, marks and lines in both themes; no live stage; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/2-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
const PLAYS_FIN={fit3:0,drop62:1,thousand:1,'atoms/thomson':1,p5:1};
const PLAYS={'sealedBox:p3':2400,'sealedBox:p5':1800,'cathodeTube:on':1400,'cathodeTube:plates':1800,'cathodeTube:balance':1800,'cathodeTube:swap':4200,
  'goldFoil:thomson':3000,'goldFoil:real100':2400,'goldFoil:real20k':4500,'goldFoil:atoms/thomson':2600,'goldFoil:atoms/real':3200,'bohrLadder:drop32':2400,'bohrLadder:drop62':3400,
  'uncertainty:pin':2000,'cloud:hundred':2400,'cloud:thousand':6200};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL21);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title||S.id}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el;
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel21(id),dom:[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.sim+' '+r.stage+(f?' (frame '+f+', room '+m.room+')':' (room '+m.room+')');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.R?m.R.join(' × '):''})`,m.fits===true,m.room);
    ok(`${key}: no status badge in the DOM (the canvas draws it)`,!v.dom.length,v.dom);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* fix 01a: the cloud's one measurement on `one` (the band room, as slide 18 frame 1 shows it): clear of the nucleus disc and its leader
     line, 0.7 to 1.5 a₀ out on the drawn scale, a marker 24 px or more across (--an, an --ink keyline) that is an ordinary dot from
     `hundred` on; no canvas line repeating the frame's caption; the 1,000-dot statistics as before the reorder (peak 0.96 a₀, 33.2% inside a₀,
     the chip 33%) */
  { const m1=metas['cloud:one'],f1=m1.first||{},later=['hundred','thousand','orbit'].map(s=>[s,(metas['cloud:'+s].first||{}).marker]),mo=metas['cloud:orbit'];
    ok(`cloud one: the single point (the sample's point ${f1.index}, moved to the front) has ${f1.discGap} px of clear space to the nucleus disc's edge and ${f1.leaderGap} px to its leader line (40 px or more each)`,f1.discGap>=40&&f1.leaderGap>=40,f1);
    ok(`cloud one: the point lies ${f1.a0} a₀ from the center on the drawn scale (${m1.scale} px per a₀; 0.7 to 1.5 a₀)`,f1.a0>=.7&&f1.a0<=1.5,f1);
    ok(`cloud one: the point is a marker ${f1.marker} px across (24 px or more), filled --an with a ${f1.keyline} px --ink keyline; from hundred on an ordinary dot (marker ${later.map(([s,v])=>s+' '+v).join(', ')})`,
      f1.marker>=24&&f1.fill==='an'&&f1.stroke==='ink'&&f1.keyline>=2&&later.every(([,v])=>v===0),{f1,later});
    ok(`cloud one: no canvas text repeats the frame's caption "Each measurement finds it at one point." (canvas texts: ${(m1.texts||[]).join(' | ')})`,(m1.texts||[]).length>0&&!(m1.texts||[]).some(t=>/one point|measurement finds|finds (the electron|it)/i.test(t)),m1.texts);
    ok(`cloud: the 1,000 dots' statistics unchanged by the reorder: the histogram peak ${mo.peak} a₀ (0.96 before), ${(mo.insideShare*100).toFixed(1)}% inside a₀ (33.2% before), the chip "inside the orbit: ${mo.inside}%" (33% before)`,
      mo.peak===.96&&Math.round(mo.insideShare*1000)===332&&mo.inside===33&&mo.samples===1000,{peak:mo.peak,inside:mo.insideShare,chip:mo.inside}) }
  /* step 02, R1: the gold atoms of atoms/real (slide 13) against Rutherford's model on every bench stage that draws it (facts.js
     goldAtoms: the counts, 0.6 of the dashed radius or more, the clear space to every path and head, no two discs overlapping, the three
     atoms the same, the near hit's and the near miss's turns); then the discs the painter recorded, where the meta puts them */
  { const ref=['row3','row5','row5/ev','court/2','court/3'].map(s=>({at:'atomModels '+s,ruth:metas['atomModels:'+s].ruth})).filter(r=>r.ruth),gm=metas['goldFoil:atoms/real'],G=gm.geom||{};
    F.goldAtoms(gm,ref).forEach(([n,p,i])=>ok(n,p,i));
    /* step 02a: the drawn-atom convention on each of them (facts.js ruthConvention: 2 electrons, gap 16 px or more, edge −1 px or more) */
    F.ruthConvention(ref,{at:'goldFoil atoms/real',geom:G}).forEach(([n,p,i])=>ok(n,p,i));
    const x=list.find(r=>r.sim==='goldFoil'&&r.stage==='atoms/real');
    const drawn=await page.evaluate(([i,id])=>{Deck.go(i,0);const B=document.getElementById(id).__boxes;return B?B.shapes.filter(s=>s.disc).map(s=>[s.disc.cx,s.disc.cy,s.disc.r]):[]},[x.i,x.host]);
    const want=[...(G.atoms||[]).map(c=>[...c,G.discR,'center']),...(G.electrons||[]).flat().map(c=>[...c,G.discR,'electron']),...(G.rest||[]).map(c=>[...c,G.headR,'head'])];
    const miss=want.filter(w=>!drawn.some(d=>Math.hypot(d[0]-w[0],d[1]-w[1])<=.6&&Math.abs(d[2]-w[2])<=.2));
    ok(`goldFoil atoms/real: the painter drew ${drawn.length} discs, each where the meta puts it (3 centers, ${(G.electrons||[]).flat().length} electrons, ${(G.rest||[]).length} heads; within 0.6 px)`,want.length===14&&drawn.length===14&&!miss.length,{miss,drawn:drawn.length}) }
  /* the reading's printed values, recomputed in facts.js */
  const AR=[['% hydrogen, water',F.MASS.filter(r=>!r.peroxide).map(r=>r.pctH),['11.2','11.2','11.2']],['% hydrogen, hydrogen peroxide',F.MASS.find(r=>r.peroxide).pctH,'5.9'],
    ['g oxygen per g hydrogen, water and peroxide',[F.OXR.water,F.OXR.peroxide],['7.93','15.83']],['peroxide ÷ water',F.OXR.ratio,'2.0'],
    ['2.66 ÷ 1.33',F.PAIRS.C.shown,'2.0'],['1.14 ÷ 0.571',F.PAIRS.N.shown,'2.0'],['1.497 ÷ 0.998',[F.PAIRS.S.shown,F.PAIRS.S.ratio],['1.50','3 : 2']],
    ['gold foil 20,000',F.BINS(20000),{fired:20000,straight:19869,turned:130,back:1}],['gold foil 100',F.BINS(100),{fired:100,straight:99,turned:1,back:0}],
    ['wavelengths',F.DROPS.map(d=>d.lambda),[656.4,486.2,434.1,410.2]],['inside a₀ (closed form)',(F.INSIDE*100).toFixed(0),'32']];
  AR.forEach(([n,a,b])=>ok(`the lesson sheet's value: ${n} = ${JSON.stringify(b)} (worked in facts.js: ${JSON.stringify(a)})`,eq(a,b),a));
  /* no ellipsis, eV, E = hf, proton, neutron or isotope mark on any canvas; no "nucleus" in the gold foil's view */
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis, eV, E = hf, proton, neutron or an isotope mark (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  const nuc=allTexts.filter(x=>/^goldFoil|^sealedBox|^daltonPair|^cathodeTube/.test(x.at)&&/nucleus|electron/i.test(x.t));
  ok('no "nucleus" or "electron" on any canvas of slides 2 to 13 before their cards (sealedBox, daltonPair, cathodeTube, goldFoil)',!nuc.length,nuc);
  /* the contrast of the canvas texts, chips, badge, discs, symbols, marks and lines: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const T=n=>hex(v(n)),mix=(a,b,k)=>hex(Deck.mix(a,b,k));
      return {panel,card,slide,card2:T('card2'),ink:T('ink'),muted:T('muted'),e:T('e'),warm:T('warm'),accent:T('accent'),an:T('an'),cat:T('cat'),gold:T('gold'),glow:T('glow'),ok:T('ok'),line:T('line'),
        pos:T('pos-tint'),hglow:T('h-glow'),metal:T('metal'),
        echip:mix(T('e'),card,.86),tagfill:mix(T('muted'),card,.9),glass:mix(mix(T('card2'),card,.4),card,0),bar:mix(T('warm'),card,th==='dark'?.6:.55),baredge:mix(T('warm'),'#000000',.15),
        margin:mix(T('line'),card,.55),thomEdge:mix(T('cat'),T('pos-tint'),.35),cEdge:th==='dark'?mix('#50565c','#ffffff',.5):mix('#50565c','#000000',.35),plateTop:mix(T('cat'),card,.55),plateBot:mix(T('an'),card,.55),
        inkOnAn:(()=>{const h=T('an'),q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]>.3?'#10201c':'#ffffff'})(),
        inkOnCat:(()=>{const h=T('cat'),q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]>.3?'#10201c':'#ffffff'})()}},th);
    const CPK={C:'#50565c',O:'#e3332a'},sym=col=>F.lumH(col)>.3?'#10201c':'#ffffff',STRIP='#0b0b12',STRIP_INK='#eef0f6';
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions --muted on the panel':contrast(c.muted,c.panel),'counters and probe numbers --e on the panel':contrast(c.e,c.panel),
      'masses --warm on the panel':contrast(c.warm,c.panel),'the cathode label --an on the panel':contrast(c.an,c.panel),'the "+" signs --cat on the panel':contrast(c.cat,c.panel),
      'word chips --ink on --card2':contrast(c.ink,c.card2),'mixed chips --e on --card2':contrast(c.e,c.card2),'the bar labels --warm on --card2':contrast(c.warm,c.card2),'count chips --e on their fill':contrast(c.e,c.echip),
      'the status badge --muted on its fill':contrast(c.muted,c.tagfill),'the strip\'s labels #eef0f6 on #0b0b12':contrast(STRIP_INK,STRIP),'the axis and level labels --ink on the panel':contrast(c.ink,c.panel)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips and the badge 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={'probes --accent on the box --card2':contrast(c.accent,c.card2),'probes --accent on the aiming margin':contrast(c.accent,c.margin),'hit dots --ink on --card2':contrast(c.ink,c.card2),
      'the box outline --ink on the panel':contrast(c.ink,c.panel),'the candidates\' outlines --ink on the panel':contrast(c.ink,c.panel),'the revealed circle --ink on --card2':contrast(c.ink,c.card2),
      'the "+" marks #8c2410 inside Thomson\'s sphere':contrast('#8c2410',c.pos),'Thomson\'s electrons #2b55b8 inside his sphere':contrast('#2b55b8',c.pos),'Thomson\'s sphere edge on the panel':contrast(c.thomEdge,c.panel),
      'the beam --accent on the glass':contrast(c.accent,c.glass),'the bar edge on the panel':contrast(c.baredge,c.panel),'the "?" bar outline --muted on the panel':contrast(c.muted,c.panel),
      'the foil --gold on the panel':contrast(c.gold,c.panel),'the ring --ink on the panel':contrast(c.ink,c.panel),'alpha paths --accent on the panel':contrast(c.accent,c.panel),'flashes --glow on the panel':contrast(c.glow,c.panel),
      'photon keylines --ink on the panel':contrast(c.ink,c.panel),'photon keylines --ink on the slide':contrast(c.ink,c.slide),'levels --ink on the panel':contrast(c.ink,c.panel),
      'the position curve --accent on the panel':contrast(c.accent,c.panel),'the momentum curve --warm on the panel':contrast(c.warm,c.panel),'cloud dots --an on the panel':contrast(c.an,c.panel),'Bohr\'s ring --ink on the panel':contrast(c.ink,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: probes, dots, outlines, marks inside fills, bars, beam, foil, ring, paths, flashes, keylines, levels, curves and dots 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    const S=CT[th+' symbols']={['C symbol '+sym(CPK.C)+' on #50565c']:contrast(sym(CPK.C),CPK.C),['O symbol '+sym(CPK.O)+' on #e3332a']:contrast(sym(CPK.O),CPK.O),
      ['electron "−" '+c.inkOnAn+' on --an']:contrast(c.inkOnAn,c.an),['center "+" '+c.inkOnCat+' on --cat']:contrast(c.inkOnCat,c.cat),['Thomson\'s electron "−" #ffffff on #2b55b8']:contrast('#ffffff','#2b55b8'),
      ['alpha head "+" #ffffff on #0b5951']:contrast('#ffffff','#0b5951'),['carbon sphere edge '+c.cEdge+' on the panel']:contrast(c.cEdge,c.panel)};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    const MK=CT[th+' cloud marker']={'the marker --an on the panel':contrast(c.an,c.panel),'its keyline --ink on the panel':contrast(c.ink,c.panel)};
    ok(`${th} theme: the cloud's one-measurement marker 3:1 or more against the panel (--an ${MK['the marker --an on the panel'].toFixed(2)}:1, its --ink keyline ${MK['its keyline --ink on the panel'].toFixed(2)}:1)`,Object.values(MK).every(v=>v>=3),MK);
    ok(`${th} theme: symbols and signs inside discs (a fixed ink by the fill's luminance) 3:1 or more (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    const G=CT[th+' glow']={'--glow on the panel':contrast(c.glow,c.panel),'--glow against --accent':contrast(c.glow,c.accent),'--glow hue':hue(c.glow),'--accent hue':hue(c.accent),'--ok hue':hue(c.ok)};
    ok(`${th} theme: --glow a yellow-green (hue ${G['--glow hue']}°) distinct from --accent (${G['--accent hue']}°) and --ok (${G['--ok hue']}°), 3:1 on the panel (${G['--glow on the panel'].toFixed(2)}:1)`,
      G['--glow hue']>=60&&G['--glow hue']<=95&&Math.abs(G['--glow hue']-G['--accent hue'])>=40&&Math.abs(G['--glow hue']-G['--ok hue'])>=25&&G['--glow on the panel']>=3,G);
    CT[th+' strip lines (reported)']=Object.fromEntries(F.DROPS.map(d=>[d.shown+' nm',null]))}
  /* the strip's line colors on #0b0b12, from the page's own wl2rgb (marks inside the strip: 3:1) */
  const lc=await page.evaluate(()=>{const id=[...document.querySelectorAll('.sim[data-sim="bohrLadder"]')][0].id;return Deck.sims[id].meta().drops.map(d=>[d.shown,d.color])});
  const LC=Object.fromEntries(lc.map(([n,col])=>[n+' nm '+col+' (reported)',contrast(col,'#0b0b12')]));LC['the lines\' keyline #8d93a6']=contrast('#8d93a6','#0b0b12');CT['strip lines']=LC;delete CT['light strip lines (reported)'];delete CT['dark strip lines (reported)'];
  ok(`the strip's lines carry a 2 px #8d93a6 keyline, ${LC['the lines\' keyline #8d93a6'].toFixed(2)}:1 against the fixed #0b0b12 strip in both themes (the line colors alone, the reading's wl2rgb: ${lc.map(([n,col])=>n+' nm '+contrast(col,'#0b0b12').toFixed(2)).join(', ')})`,LC['the lines\' keyline #8d93a6']>=3,LC);
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: a first run measures the change's length (the time of the canvas's last paint); a second run
     stops it at 20%, 40%, 60%, 75% and 90% of that length and applies the layout audit's own overlap check there */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL21);const glides=[];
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
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel21(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const isPlay=g=>PLAYS[g.sim+':'+g.to]!=null,tw=moving.filter(g=>!isPlay(g)),pl=glides.filter(isPlay),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint: 450 to 1000)`,
    glides.length===38&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  ok(`the plays at their lengths (measured to the last paint, within −100 to +150 ms): ${pl.map(g=>g.sim+' '+g.to+' '+g.ms+' ms ('+PLAYS[g.sim+':'+g.to]+')').join(', ')}`,
    pl.length===Object.keys(PLAYS).length&&pl.every(g=>g.ms>=PLAYS[g.sim+':'+g.to]-100&&g.ms<=PLAYS[g.sim+':'+g.to]+150),pl.map(g=>[g.to,g.ms]));
  /* presses during a play, a double press, Back during a play: the canvas sampled every animation frame (a 96 × 54 copy's checksum) */
  const runMotion=(sim,prev,st,acts,ms)=>mo.page.evaluate(([i,id,prev,st,acts,ms])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');
      const cx=cv.getContext('2d'),W=cv.width,H=cv.height;
      const sum=()=>{const d=cx.getImageData(0,0,W,H).data;let a=0;for(let y=0;y<H;y+=3){const r=y*W*4;for(let x=0;x<W;x+=3){const k=r+x*4;a=(a*31+d[k]+d[k+1]*7+d[k+2]*13)>>>0}}return a};
      m.set(prev,true);requestAnimationFrame(()=>requestAnimationFrame(()=>{const t0=performance.now(),S=[];let last=sum(),st0=null;m.set(st);
        acts.forEach(([t,s,inst])=>setTimeout(()=>m.set(s,!!inst),t));
        const step=()=>{const t=performance.now()-t0,v=sum(),p=m.playing();S.push({t:Math.round(t),ch:v!==last,run:p.run,pend:p.pending,stage:m.get()});last=v;if(t<ms)requestAnimationFrame(step);
          else{const end=document.getElementById(id).querySelector('canvas').toDataURL();m.set(m.get(),true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({S,end,ref:document.getElementById(id).querySelector('canvas').toDataURL(),final:m.get()})))}};
        requestAnimationFrame(step)}))}),[list.find(r=>r.sim===sim).i,list.find(r=>r.sim===sim).host,prev,st,acts,ms]);
  const spans=S=>{const out=[];let cur=null;S.forEach((s,k)=>{if(s.ch){if(cur&&s.t-cur.e<=120)cur.e=s.t;else{cur={b:S[k-1]?S[k-1].t:0,e:s.t};out.push(cur)}}});return out.map(x=>[x.b,x.e])};
  /* a press during a play: the play runs to its end with the next stage pending, the canvas rests 0.3 s, then the next stage goes on */
  const pressCheck=(r,st,fin,press,d)=>{const S=r.S,bad=[],end=(S.find(s=>s.t>press&&s.run!==st)||{}).t,isPl=PLAYS_FIN[fin];
    if(end==null)return {bad:['the play never ended'],end:null,rest:null};
    if(end<d-60||end>d+120)bad.push('the play ended at '+end+' ms, not at its length '+d);
    if(!S.filter(s=>s.t>press+40&&s.t<end-40).every(s=>s.run===st&&s.pend===fin))bad.push('during the play: not running '+st+' with '+fin+' pending');
    const lastMove=Math.max(...S.filter(s=>s.ch&&s.t<=end+20).map(s=>s.t));if(lastMove<d-200)bad.push('the play stopped moving at '+lastMove+' ms');
    /* step 02a: the controller rests 300 ms, the measure adds detection lag, and one animation frame (16 ms) decided 420; the ceiling is 450 */
    const next=(S.find(s=>s.ch&&s.t>end+20)||{}).t,rest=next!=null?next-end:null;if(rest==null||rest<250||rest>450)bad.push('rest '+rest+' ms');
    if(isPl&&!S.some(s=>s.t>end+250&&s.run===fin))bad.push(fin+' did not play');
    if(r.final!==fin||r.end!==r.ref)bad.push('the end is not '+fin+' at rest');return {bad,end,rest,next}};
  const PR=[['sealedBox','start','p3',[[1000,'fit3']],'fit3',[2400]],['bohrLadder','ladder','drop32',[[1200,'drop62']],'drop62',[2400]],['cloud','one','hundred',[[800,'thousand']],'thousand',[2400]],
    ['goldFoil','real100','real20k',[[2000,'atoms/thomson']],'atoms/thomson',[4500]]];
  const presses=[];
  for(const [sim,prev,st,acts,fin,[d]] of PR){const r=await runMotion(sim,prev,st,acts,d+(PLAYS[sim+':'+fin]||700)+1500),sp=spans(r.S),c=pressCheck(r,st,fin,acts[0][0],d);
    presses.push({sim,from:prev,to:st,press:acts,end:c.end,rest:c.rest,spans:sp});
    ok(`${sim} ${prev} → ${st}, a press at ${acts[0][0]} ms (to ${fin}): the play goes on to its end (${c.end} ms, its length ${d}), the canvas rests ${c.rest} ms, then ${fin}; motion spans ${sp.map(x=>x.join('–')).join(', ')}`,!c.bad.length,c.bad)}
  { const r=await runMotion('sealedBox','start','p3',[[600,'fit3'],[900,'p5']],2400+300+1800+1500),sp=spans(r.S),c=pressCheck(r,'p3','p5',900,2400);
    ok(`sealedBox start → p3, a double press (fit3 at 600 ms, p5 at 900 ms): the play ends (${c.end} ms), rests ${c.rest} ms, then goes on to p5, the latest press (spans ${sp.map(x=>x.join('–')).join(', ')})`,!c.bad.length,c.bad);presses.push({double:sp,end:c.end,rest:c.rest}) }
  { const r=await runMotion('goldFoil','real100','real20k',[[700,'real100',true]],2000),sp=spans(r.S),bad=[];
    if(r.final!=='real100'||r.end!==r.ref)bad.push('ends at '+r.final);if(sp.some(x=>x[1]>800))bad.push('motion after Back: '+JSON.stringify(sp));
    ok(`goldFoil real100 → real20k, Back at 700 ms (real100 set at once): the scene is real100 at once and stays (motion ends at ${sp.length?sp[sp.length-1][1]:0} ms)`,!bad.length,bad);presses.push({back:sp}) }
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: a play is one jump to its end */
  const RM=[];
  for(const k of Object.keys(PLAYS)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),from=await page.evaluate(([id,st])=>{const m=Deck.sims[id];return m.stages[m.stages.indexOf(st)-1]},[x.host,st]);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{m.set(st);setTimeout(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),p:m.playing()})))},80)}))}),[x.i,x.host,from,st]);
    RM.push({k,same:r.same,run:r.p.run});}
  ok(`reduced motion: every play is one jump to its end (its picture 80 ms after the press is the stage set at once): ${RM.filter(r=>r.same&&!r.run).length} of ${RM.length}`,RM.every(r=>r.same&&!r.run),RM.filter(r=>!r.same||r.run));
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it (PageUp from the slide
     after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the
     picture the stage gives when it is set at once from another stage */
  const STARTS=[...new Set(list.filter((r,k)=>!k||list[k-1].sim!==r.sim).map(r=>r.sim+':'+r.stage).concat(Object.keys(PLAYS)))];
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
  const stages=Object.keys(seen),want={sealedBox:5,atomRow:2,daltonPair:6,atomModels:10,cathodeTube:5,goldFoil:6,bohrLadder:6,uncertainty:2,cloud:5};
  const per=Object.fromEntries(Object.keys(want).map(s=>[s,stages.filter(k=>k.startsWith(s+':')).length]));
  ok(`every stage of section 4 has a scratch slide (47 stages: ${Object.entries(per).map(([s,n])=>s+' '+n).join(', ')}; ${list.length} slides)`,stages.length===47&&F.STAGES.length===47&&eq(per,want)&&new Set(list.map(r=>r.sim+':'+r.stage)).size===47,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-21.json',{res,glides,floors,contrast:CT,presses,reduced:RM,starts:SR});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 2.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
function hue(h){const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;
  let x=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;x*=60;return Math.round(x<0?x+360:x)}
