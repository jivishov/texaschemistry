// Lesson 5.5 bench check (brief 01, A4): opens the scratch deck (build.py 5 5 --scratch), visits every stage of the five animations
// (72 stages, plan section 4) and asserts every meta() fact of section 4, recomputed independently in facts.js (exact integer
// arithmetic; the reading's molecules read from the reading itself): formulas, subscripts, factors, empirical formulas, molar masses,
// empirical formula masses, percents, k, mole amounts, ratios, multipliers, struck values, the bead counts, the coordinates, every
// sphere's radius in pm and its diameter in px (60 or more) at the still view, the visible shares of A2, the lattice and the picked
// pair; the painter's smallest label (36 px or more) and smallest shape (60 px or more) per stage; the 12 px panel margin; at least one
// zoom sub-unit per stage; no canvas text cut at an edge; no number drawn by beadBags but counts; check subjects without their answer;
// the turn rule with motion on; no console errors.
// Brief 02 item 1f: the bar model of multipleK on every stage and side column (facts.js barModel, the same rule chem.js asserts on the
// deck) and the bar label and block text at 4.5:1 or more against their fills in both themes.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/5-5/scratch-check.js
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),F=require('./facts');
const {M2,M3,pct,emp,uni,divOk,molCheck,PANEL55}=F;
const eq=F.eq;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(PANEL55);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const seen={},shares=[],modes=[];
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;
    return page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]};
      const bx=m.host.dataset.sim==='multipleK'?{labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.map(q=>({kind:q.kind,x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1})),units:(m.units&&m.units()||[]).map(u=>({label:u.label,x:u.x,y:u.y,w:u.w,h:u.h}))}:null;
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,labels:B.labels.map(l=>l.text),panel:window.__panel55(id),live:!!m.host.__live,boxes:bx}},[x.i,x.host,f])};
  /* every stage (and every second frame): floors, sub-units, the edge, the 12 px panel margin */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await at(r.sim,r.stage,f),m=v.meta,key=r.sim+':'+r.stage+(f?' (side column)':'');
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    if(r.sim==='beadBags')ok(`${key}: no number drawn but counts (meta and instrumented labels)`,m.onlyCounts&&!m.massDrawn&&v.labels.filter(t=>/\d/.test(t)).every(t=>['bag 1','bag 2','bag 3','1 set','2 sets','6 sets','1 black : 2 white : 1 red','six of bag 1'].includes(t)),v.labels.filter(t=>/\d/.test(t)));
    (m.mols||[]).concat(m.model?[m.model]:[]).forEach(x=>{if(!shares.some(s=>s.key===x.key))shares.push({key:x.key,still:x.still,start:x.start,size:x.size,turn:x.turn,rock:x.rock,minDisc:x.minDisc,minInk:x.minInk,minDiam:x.minDiam,shares:x.shares});
      modes.push({stage:key,key:x.key,mode:x.mode,diam:x.diam});ok(`${key} ${x.key}: the reading's coordinates, bonds and start view; Cordero radii (carbon by bonds); 60 px spheres; a quarter of every disc and symbol in sight`,!molCheck(x).length,molCheck(x))});
    if(r.sim==='multipleK'){const e=F.barModel(m,v.boxes,v.boxes&&v.boxes.units);ok(`${key}: the bar model (brief 02 item 1): the label inside the bar (beside acetylene's), the blocks under it, aligned, k of them ending at its end, one on a given stage, the label line under them, one unit "the bar and the blocks" holding them (CH/two: its own units)`,!e.length,e)}}
  /* brief 02 item 1f: the bar label and the block text against their fills in both themes, every multipleK stage and side column */
  for(const th of ['light','dark']){const lo={bar:Infinity,block:Infinity};
    for(const r of list.filter(x=>x.sim==='multipleK'))for(let f=0;f<r.nf;f++){const bm=await page.evaluate(([i,id,f,th])=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);Deck.go(i,f);return Deck.sims[id].meta().barModel},[r.i,r.host,f,th]);
      (bm?bm.bars:[]).forEach(b=>{lo.bar=Math.min(lo.bar,F.contrast(b.ink,b.fill))});(bm?bm.blocks:[]).filter(q=>q.text).forEach(q=>{lo.block=Math.min(lo.block,F.contrast(q.ink,q.fill))})}
    ok(`${th} theme: the bar label (lowest ${lo.bar.toFixed(2)}:1) and the block text (lowest ${lo.block.toFixed(2)}:1) 4.5:1 or more against their fills on every multipleK stage`,lo.bar>=4.5&&lo.block>=4.5&&isFinite(lo.bar)&&isFinite(lo.block),lo)}
  await page.evaluate(()=>Deck.theme('light'));
  let m,v;
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  for(const [sim,stage,fn] of F.STAGES){m=(await at(sim,stage)).meta;const [n,p,i]=fn(m);ok(n,p,i)}
  /* 2. reduceFormula */
  const RF=[['C6H12O6',6],['H2O2',2],['C6H14',2],['C4H10',2]];
  RF.forEach(([f,g])=>ok(`facts: ${uni(f)} reduces by ${g} to ${uni(emp(f))}`,F.parse(f).map(e=>e[1]).reduce((a,b)=>{const c=(x,y)=>y?c(y,x%y):x;return c(a,b)})===g));
  m=(await at('reduceFormula','C6H12O6/model')).meta;
  ok('reduceFormula model: the still view [−25°, 46°], moved from the reading\'s [−36°, 35°] (A2), and the label line "molecular formula (one molecule)"',m.model.moved&&eq(m.model.still,[-25,46])&&eq(m.model.start,[-36,35])&&m.texts.includes('molecular formula (one molecule)'),m.model.still);
  v=await at('reduceFormula','C6H12O6/result',1);ok('reduceFormula C6H12O6/result in the side column: the model gives way to the tiles; the same result',!v.meta.modelShown&&v.meta.result==='CH₂O'&&v.meta.room==='side',v.meta);
  /* 3. molFamily */
  v=await at('molFamily','CH2O/six',1);ok('molFamily CH2O/six (side column, the rule frame): glucose in 3D with its own row, "a solid", C₆H₁₂O₆ → CH₂O',v.meta.mode==='alone'&&v.meta.blocks[0].sc==='a solid'&&v.meta.blocks[0].emp==='CH₂O',v.meta.blocks);
  m=(await at('molFamily','NaCl')).meta;
  ok('molFamily NaCl: every ion 60 px or more',m.nacl.drawn.minDiam>=60,m.nacl.drawn.minDiam);
  /* 4. multipleK */
  const K=F.K;
  const MKW={acetic:['C2H4O2','CH2O',2],glucose:['C6H12O6','CH2O',6],benzene:['C6H6','CH',6],glycol:['C2H6O2','CH3O',2],styrene:['C8H8','CH',8]};
  Object.entries(MKW).forEach(([c,[f,e,k]])=>ok(`facts: ${uni(f)} ${M2(f)} ÷ ${uni(e)} ${M2(e)} = ${K(M2(f),M2(e))}, k = ${k}, the subscripts' ratio`,Math.round(+K(M2(f),M2(e)))===k&&F.parse(e).every(([s,n])=>F.parse(f).find(x=>x[0]===s)[1]===n*k)));
  ok('facts: the masses as the reading prints them: 30.03, 60.05, 180.16, 13.02, 78.11, 31.03, 62.07, 104.15, 26.04, 52.08',[M2('CH2O'),M2('C2H4O2'),M2('C6H12O6'),M2('CH'),M2('C6H6'),M2('CH3O'),M2('C2H6O2'),M2('C8H8'),M2('C2H2'),M2('C4H4')].join()==='30.03,60.05,180.16,13.02,78.11,31.03,62.07,104.15,26.04,52.08');
  /* 5. pctToFormula */
  /* every printed division of every run reproduces its printed result */
  for(const r of list.filter(x=>x.sim==='pctToFormula')){m=(await at('pctToFormula',r.stage)).meta;const bad=(m.divisions||[]).filter(d=>!divOk(d.a,d.b,d.r,d.what==='moles'?(d.r.replace(/^0\.0*/,'').replace('.','').length):null));
    if(bad.length||r.stage.endsWith('/k')||r.stage==='run/answer'||r.stage==='MgO/result')ok(`pctToFormula ${r.stage}: every division of the run reproduces its printed result (${(m.divisions||[]).length})`,!bad.length,bad)}
  /* the turn rule with motion on: the stages that report a live turn move, and their spheres stay 60 px or more */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(PANEL55);
  for(const st of ['NO2','CH']){const x=list.find(r=>r.sim==='molFamily'&&r.stage===st);
    const a=await mo.page.evaluate(([i,id])=>{Deck.go(i,0);return new Promise(res=>setTimeout(()=>{const m=Deck.sims[id];const c1=m.host.querySelector('canvas').toDataURL();
      setTimeout(()=>{const c2=m.host.querySelector('canvas').toDataURL(),me=m.meta();res({moved:c1!==c2,live:!!m.host.__live,modes:me.mols.map(q=>q.key+' '+q.mode),diam:Math.min(...me.mols.map(q=>q.diam)),panel:window.__panel55(id),font:m.minFont})},1200)},1400))},[x.i,x.host]);
    ok(`molFamily ${st} with motion on: the models turn (${a.modes.join(', ')}), spheres 60 px or more (${a.diam}), labels 36 px, inside the 12 px margin (${a.panel.min})`,a.moved&&a.live&&a.modes.every(q=>/turn|rock/.test(q))&&a.diam>=60&&a.font>=36&&a.panel.min>=12,a)}
  await mo.page.context().close();errors.push(...mo.errors);
  ok('every stage of section 4 has a scratch slide (72)',list.length===72&&Object.keys(seen).length===72,{slides:list.length,seen:Object.keys(seen).length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-55.json',{res,shares,modes});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  shares.forEach(s=>console.log(`  model ${s.key}: still ${JSON.stringify(s.still)} (start ${JSON.stringify(s.start)}), ${s.size.join(' × ')} px; turn ${s.turn.join(' × ')}; rock ${s.rock.join(' × ')}; smallest sphere ${s.minDiam} px; smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 5.5: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
