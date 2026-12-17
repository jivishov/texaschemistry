// Lesson 6.4 bench check (brief 01, A4): opens the scratch deck (build.py 6 4 --scratch), visits every stage of the five animations
// (64 stages, plan section 4: snacks 8, gallon 8, rxnScenes 5, molView 3, stoichMap 40) and asserts every meta() fact of section 4,
// recomputed independently in facts.js: every molar mass from the reading's atomic masses by its display rule (and against the reading's
// own U2.chem.mmText, run in the reading's page); every mole ratio's numbers the two coefficients with the known substance on the bottom;
// every amount to four significant figures and every result as printed (and every path against the reading's own U2.rxn.massToMass);
// every struck unit one that cancels at that press and the result's unit the only one left, ringed; every wrong-path value equal to its
// faulty setup recomputed and to its rule; the gallon's numbers from 2661 g, the two totals equal at 11.98 kg, the gap 7.7% shown as
// "about 8%"; the methane scene as 6.2's checks (the reading's entries, the atom map, radii, the 12 px gaps at every key and the 60 px
// gaps at start and form, the visible shares and the named floor, the motion durations, peak speeds and rests sampled at 60 Hz, presses
// during a regroup, Back and reduced motion, the entry rule), the tally and the molecule row 3 | 3; the molecules' coordinates equal to
// the reading's MOLS and every sphere 60 px or more; the hook's counts and which pan is down, and no number in the hook but a count; no
// answer on a check-subject stage; the painter's smallest label (36 px) and smallest shape (60 px) per stage, the 12 px panel margin, a
// zoom sub-unit per stage, no canvas text cut at an edge, the layout fitting its room; every stage change with motion on at five moments
// of its length by the layout audit's own overlap check; every moving stage opening at rest (its start picture at 150 ms, 1100 ms and
// 3 s after the press that enters it), octane's live turn the one listed exception (it turns with motion on and holds still under
// reduced motion); the contrast of the canvas texts, chips, stations, bars, strikes, hook tokens and sphere symbols in both themes; no
// ellipsis, ion, charge mark or molar volume on any canvas; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-4/scratch-check.js
const path=require('path'),L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL64);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]},S=Deck.slides[i].el;
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel64(id),
        dom:[...S.querySelectorAll('.sbadge,.simcap')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the bench gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    const fits=m.fits!=null?m.fits:(m.facts||{}).fits,textOnly=r.sim==='stoichMap'&&!((m.facts||{}).stations||[]).length;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (${m.minShape==null?'no shape: text only, no map drawn':'smallest '+m.minShape})`,m.minShape==null?textOnly:m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    if(r.sim==='rxnScenes'){const want=['A model: real reactions involve vastly more particles. The motion is schematic.','Fuels burn only in a lab burner or a teacher demonstration.'];
      ok(`${key}: the model caption and the fuel badge shown with the scene`,want.every(w=>v.dom.some(d=>d.endsWith(w))),v.dom)}
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||m.SR||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const scenes=[],CH4=[];
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;const [n,p,i]=fn(m);ok(n,p,i);
    if(m.scene){const c=F.ch4Check(m.scene);if(c)CH4.push(Object.assign({stage:sim+':'+stage,key:m.scene.key},c))}
    if(m.scene&&!scenes.some(q=>q.key===m.scene.key))scenes.push({stage:sim+':'+stage,scene:m.scene.scene,key:m.scene.key,scale:m.scene.scale,moves:m.scene.moves,turns:m.scene.turns,size:m.scene.size,
      gap:m.scene.gap,gap60:m.scene.gap60,minDisc:m.scene.minDisc,minInk:m.scene.minInk,shares:m.scene.shares,px:[...new Set(m.scene.atoms.map(a=>a.el+' '+a.px))],waters:m.scene.waters,motion:m.motion,box:m.box,placed:m.scene.placed})}
  ok(`methane: at every key where CH₄ is whole (${CH4.length}: ${[...new Set(CH4.map(c=>c.key))].join('/')}), no H centre inside the C disc (the closest ${CH4.length?Math.min(...[].concat(...CH4.map(c=>c.h.map(h=>h.fromC-h.cR)))).toFixed(1):'?'} px outside its edge), every H ${F.CH4_FLOOR} of its disc or more (smallest ${CH4.length?Math.min(...[].concat(...CH4.map(c=>c.h.map(h=>h.disc)))):'?'}) and all of its symbol`,
    CH4.length>=1&&CH4.every(c=>!c.bad.length),CH4.filter(c=>c.bad.length));
  const low=scenes.filter(q=>F.floorFails(q.scene,q.key,q.shares).length);
  const exc=F.FLOOR_EXC.map(x=>{const q=scenes.find(r=>r.scene===x.scene&&r.key===x.key),a=q&&q.shares.find(b=>b.atom===x.atom);return Object.assign({},x,{measured:a?{disc:a.disc,ink:a.ink}:null})});
  const rest=[].concat(...scenes.map(q=>q.shares.filter(a=>!F.FLOOR_EXC.some(x=>x.scene===q.scene&&x.key===q.key&&x.atom===a.atom))));
  ok(`every sphere shows 85% or more of its disc and all of its symbol's ink at every methane key (${scenes.length} keys), but for 6.2's named floor (facts.js FLOOR_EXC: ${exc.map(x=>x.key+' '+x.atom+' '+(x.measured?x.measured.disc:'?')+' of its disc (floor '+x.disc+'), ink '+(x.measured?x.measured.ink:'?')).join('; ')}); every other sphere: smallest disc ${Math.min(...rest.map(a=>a.disc))}, smallest ink ${Math.min(...rest.map(a=>a.ink))}`,
    scenes.length===4&&!low.length&&exc.every(x=>x.measured&&x.measured.disc>=x.disc&&x.measured.ink>=x.ink),low.map(q=>q.key+' '+JSON.stringify(F.floorFails(q.scene,q.key,q.shares))));
  const W=[].concat(...scenes.map(q=>(q.waters||[]).map(w=>({where:q.scene+' '+q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water mirrored about its bisector (2 px, 2°): ${W.length} waters at form (largest ${Math.max(0,...W.map(w=>w.dl))} px, ${Math.max(0,...W.map(w=>w.da))}°)`,W.length===2&&W.every(w=>w.dl<=2&&w.da<=2),W);
  const dia=[].concat(...scenes.map(r=>r.px.map(s=>+s.split(' ')[1])));
  ok(`the methane scene at 0.968 px per pm (6.2's scale; smallest sphere ${Math.min(...dia)} px), the spheres ${[...new Set([].concat(...scenes.map(r=>r.px)))].join(', ')} px`,scenes.every(s=>s.scale===F.K3)&&Math.min(...dia)>=60,scenes.map(s=>s.key+' '+s.scale));
  /* the molar masses and paths against the reading's own engine (U2.chem.mmText, U2.rxn.massToMass, U2.chem.roundSig) in its page */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit6/reading-6-4.html'));await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.massToMass,null,{timeout:20000});
  const FORMS=['C8H18','O2','CO2','H2O','CH4','N2','H2','NH3','C2H5OH'];
  const PTH=[['g1',F.OCT,'C8H18','CO2','1.00'],['w2',F.OCT,'C8H18','H2O','1.00'],...F.PATHS.map((p,i)=>[['oct','p1','eth','w1'][i],p.eq,p.a,p.b,p.g]),...['CO2','O2','H2O'].map(b=>['gal/'+b,F.OCT,'C8H18',b,F.GALL.g])];
  const RE=await rp.evaluate(([forms,paths])=>({mm:forms.map(f=>[f,U2.chem.mmText(f)]),paths:paths.map(([k,e,a,b,g])=>{const r=U2.rxn.massToMass(e,a,+g,b);
      return {k,n1:r.molGiven,n2:r.molWanted,g:r.g,na:U2.chem.roundSig(r.molGiven,4),nb:U2.chem.roundSig(r.molWanted,4),gb:U2.chem.roundSig(r.g,U2.chem.sig(g)),num:r.ratio.num,den:r.ratio.den}}),
    gal:(()=>{const EQ='2C8H18 + 25O2 -> 16CO2 + 18H2O',g=+U2.chem.round(3.785*1000*0.703,1),m={C8H18:g};['O2','CO2','H2O'].forEach(f=>m[f]=U2.rxn.massToMass(EQ,'C8H18',g,f).g);
      const kg=v=>U2.chem.round(v/1000,2);return {g,kg:{C8H18:kg(m.C8H18),O2:kg(m.O2),CO2:kg(m.CO2),H2O:kg(m.H2O),react:kg(m.C8H18+m.O2),prod:kg(m.CO2+m.H2O)}}})()}),[FORMS,PTH]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:F.mmText(f),same:t===F.mmText(f)}));
  const PD=RE.paths.map(r=>{const p=PTH.find(x=>x[0]===r.k),P=F.pathOf(p[1],p[2],p[3],p[4]),rel=(a,b)=>Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));
    return {k:r.k,reading:[r.na,r.nb,r.gb],facts:[P.na,P.nb,P.gb],same:rel(r.n1,P.n1)&&rel(r.n2,P.n2)&&rel(r.g,P.gB)&&r.na===P.na&&r.nb===P.nb&&r.gb===P.gb&&r.num===P.num&&r.den===P.den}});
  ok(`the molar masses of facts.js equal the reading's own U2.chem.mmText (${MMD.map(d=>d.f+' '+d.facts).join(', ')}): ${MMD.filter(d=>!d.same).length} disagreements`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  ok(`every grams-to-grams path equals the reading's own U2.rxn.massToMass, its amounts printed by U2.chem.roundSig (${PD.map(d=>d.k+' '+d.facts.join(' → ')).join('; ')}): ${PD.filter(d=>!d.same).length} disagreements`,PD.every(d=>d.same)&&PD.length===9,PD.filter(d=>!d.same));
  const GK=['C8H18','O2','CO2','H2O','react','prod'].map(k=>({k,reading:RE.gal.kg[k],facts:F.GALL.kg[k]}));
  ok(`the gallon: 3.785 L × 0.703 g/mL = ${F.GALL.raw.toFixed(3)} g, printed ${F.GALL.g} g (the reading's ${RE.gal.g} g); the kilograms of the reading's own gallonScale (${GK.map(g=>g.k+' '+g.reading).join(', ')}) equal facts.js's from ${F.GALL.g} g; totals ${F.GALL.kg.react} = ${F.GALL.kg.prod}; EPA ${F.GALL.kg.EPA} kg, gap ${F.GALL.gap.toFixed(2)}% (${F.GALL.gapShown}), ${F.GALL.times.toFixed(2)} times the fuel (${F.GALL.timesShown})`,
    GK.every(g=>g.reading===g.facts)&&F.sigRound(RE.gal.g,4)===F.GALL.g&&F.GALL.kg.react===F.GALL.kg.prod&&F.GALL.gapShown==='about 8% lower'&&F.GALL.timesShown==='about 3 times',GK);
  /* no ellipsis, ion, charge mark or molar volume on any canvas; the hook holds no number but a count (STAGES) */
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis, an ion or charge mark, or molar volume (${allTexts.length} texts)`,!badT.length&&allTexts.length>300,badT);
  /* octane's live turn: it turns with motion on and holds still under reduced motion (the one listed exception to "opens at rest") */
  const xo=list.find(r=>r.stage==='oct');const cvAt=(pg,ms)=>pg.evaluate(([id,ms])=>new Promise(r=>setTimeout(()=>r(document.getElementById(id).querySelector('canvas').toDataURL()),ms)),[xo.host,ms]);
  await page.evaluate(i=>Deck.go(i,0),xo.i);const red=[await cvAt(page,300),await cvAt(page,900)];
  const lv=await L.open({browser});await lv.page.evaluate(i=>Deck.go(i,0),xo.i);const mov=[await cvAt(lv.page,1200),await cvAt(lv.page,1800)];await lv.page.context().close();errors.push(...lv.errors);
  ok(`molView oct: octane turns with motion on (the canvas changes in 0.6 s) and holds a fixed view under reduced motion (no change in 0.6 s)`,mov[0]!==mov[1]&&red[0]===red[1]);
  /* the contrast of the canvas texts, chips, stations, bars, strikes, hook tokens and sphere symbols: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const tint=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,O:CPK.O};
      const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff'}}));
      const bar=hex(Deck.mix(hex(v('warm')),card,th==='dark'?.6:.55));
      return {panel,card,ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),warm:hex(v('warm')),accent:hex(v('accent')),bad:hex(v('bad')),ok:hex(v('ok')),bar,
        chips:{e:tint('e',.86),accent:tint('accent',.86),warm:tint('warm',.86),muted:tint('muted',.86),tag:tint('muted',.9)},stations:{warm:tint('warm',.86),accent:tint('accent',.86)},
        tokens:{apple:hex(v('apple')),grape:hex(v('grape')),cup:hex(v('cup'))},spheres:sph}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions and bridges --muted on the panel':contrast(c.muted,c.panel),'coefficients and counts --e on the panel':contrast(c.e,c.panel),
      'gram parts and totals --warm on the panel':contrast(c.warm,c.panel),'mole parts --accent on the panel':contrast(c.accent,c.panel),'the mistake\'s word --bad on the panel':contrast(c.bad,c.panel),
      '"=" --ok on the panel':contrast(c.ok,c.panel),'a gram station\'s text --warm on its fill':contrast(c.stations.warm.ink,c.stations.warm.fill),'a mole station\'s text --accent on its fill':contrast(c.stations.accent.ink,c.stations.accent.fill),
      'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'mole chip --accent on its fill':contrast(c.chips.accent.ink,c.chips.accent.fill),'gram chip --warm on its fill':contrast(c.chips.warm.ink,c.chips.warm.fill),
      'molar-mass chip --muted on its fill':contrast(c.chips.muted.ink,c.chips.muted.fill),'status badge --muted on its fill':contrast(c.chips.tag.ink,c.chips.tag.fill),'bar label --ink on the --warm bar':contrast(c.ink,c.bar)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, stations, chips, the status badge and the bar labels 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={'struck unit --bad line on the panel':contrast(c.bad,c.panel),'wrong factor --bad outline on the panel':contrast(c.bad,c.panel),'--ok dashed line on the panel':contrast(c.ok,c.panel),
      'EPA bar --ink dashed outline on the panel':contrast(c.ink,c.panel),'hook tokens\' --ink outline on the panel':contrast(c.ink,c.panel),'apple --ink outline on its tint':contrast(c.ink,c.tokens.apple),
      'grape --ink outline on its tint':contrast(c.ink,c.tokens.grape),'cup --ink outline on its tint':contrast(c.ink,c.tokens.cup)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: the strikes, outlines and lines 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    const S={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=contrast(q.ink,q.col)});CT[th+' sphere symbols']=S;
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: sphere symbols (36 and 44 px bold) 3:1 or more against their element's color, with depth fog 0 to 0.12 (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    CT[th+' tokens on the panel (reported)']=Object.fromEntries(Object.entries(c.tokens).map(([k,col])=>['--'+k+' on the panel',contrast(col,c.panel)]))}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: a first run measures the change's length (the time of the canvas's last paint; octane's live
     turn paints on, so a change into it is measured over the tween's 700 ms); a second run stops it at 20%, 40%, 60%, 75% and 90% of
     that length and applies the layout audit's own overlap check there, with the 12 px margin, labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL64);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st)||x0;
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=st==='oct'?700:await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>15000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel64(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>g.sim!=='rxnScenes');
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} stage changes (${glides.filter(g=>!g.moments.length).map(g=>g.from+' → '+g.to).join(', ')||'none'} at once); the tweens outside the scene ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint)`,
    glides.length===59&&moving.length===59&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  /* the regroups sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock) */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().motion'});
  const moves=[['methane/break','methane/start'],['methane/move','methane/break'],['methane/form','methane/move']];
  const PRESS=[['methane start → break, a press at 0.5 s (to methane/move)','methane/break','methane/start',`window.__m.set('methane/break');setTimeout(()=>window.__m.set('methane/move'),500)`,2],
    ['methane break → move, a press at 0.7 s (to methane/form)','methane/move','methane/break',`window.__m.set('methane/move');setTimeout(()=>window.__m.set('methane/form'),700)`,2],
    ['methane break → move, a double press (to methane/form at 0.3 s, then the same frame again at 0.5 s)','methane/move','methane/break',`window.__m.set('methane/move');setTimeout(()=>window.__m.set('methane/form'),300);setTimeout(()=>window.__m.set('methane/form',true),500)`,2]];
  const ENTRY=[['methane/start','methane/form','a jump back'],['methane/move','methane/form','Back'],['methane/count','methane/form','the press to count: no sphere moves'],['methane/form','methane/count','Back from count']];
  const MR=await F.motionRun(browser,process.env.DECK,moves.map(([st,from])=>J(st,from,4400)).concat([J('methane/move','methane/break',2000,`window.__m.set('methane/move');setTimeout(()=>window.__m.set('methane/break',true),700)`)],
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,7000,press),{name:n,meta:'window.__m.meta().plan'})),
    ENTRY.map(([st,from,how])=>Object.assign(J(st,from,1500),{name:st+' entered by '+how+' ('+from+')',keep:true,meta:null}))));
  const RR=await F.motionRun(browser,process.env.DECK,[J('methane/break','methane/start',1000),J('methane/move','methane/break',1000),J('methane/form','methane/move',1000)],{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[];
  MR.out.slice(0,moves.length).forEach(o=>{const b=F.motionCheck(o,o.meta);(o.meta&&o.meta.segs||[]).forEach((g,i)=>motion.push({stage:o.name,segment:g.from+' → '+g.to,path:g.path,atom:g.atom,ms:g.ms,measuredMs:o.runs[i]&&o.runs[i].ms,peak:o.runs[i]&&o.runs[i].peak,
      key:o.runs[i]&&[o.runs[i].first,o.runs[i].last],curved:g.curved,bends:g.bends,overlap:o.overlap.runs[i]?o.overlap.runs[i].worst:null}));
    ok(`${o.name} with motion on, sampled every ${o.dt} ms: ${o.runs.length} eased segment(s) of ${o.runs.map(r=>r.ms).join(', ')} ms (scheduled ${o.meta?o.meta.segs.map(g=>g.ms).join(', '):'?'})${o.rests.length?', rests '+o.rests.join(', ')+' ms':''}; peak ${o.peak} px/s (400 or less); at each key ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; the overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  const bk=MR.out[moves.length],presses=[];
  MR.out.slice(moves.length+1,moves.length+1+PRESS.length).forEach((o,n)=>{const b=F.pressCheck(o),P=o.meta;
    if(o.runs.length!==PRESS[n][4])b.push(o.runs.length+' runs of motion, not '+PRESS[n][4]);if(P&&!P.segs.every(g=>g.ms>=1000&&g.peak<=400))b.push('plan '+JSON.stringify(P.segs));
    presses.push({name:o.name,runs:o.runs.map(r=>r.ms),plan:P?P.segs.map(g=>g.from+' → '+g.to+' '+g.ms+' ms'):null,rests:o.rests,peak:o.peak,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name}: the running segment goes on and rests at its key, then the next: ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps; overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  ok(`methane/move, Back during the glide (at 0.7 s): the scene is at the break key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  const entries=[];MR.out.slice(moves.length+1+PRESS.length).forEach(o=>{const e=F.entryCheck(o);entries.push({name:o.name,samples:e.samples});
    ok(`${o.name}: the key from the first paint, held (${e.samples.map(s=>s.t+' ms '+s.dev+' px').join(', ')}), no motion`,!e.bad.length,e.bad)});
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no glide (${o.runs.length} runs)`,o.jumps.length===1&&!o.runs.length,{jumps:o.jumps,runs:o.runs}));
  /* every moving stage opens at rest (6.2's brief 02c): each start stage reached by PageDown from the slide before it (PageUp from the
     slide after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its picture is its start picture,
     unchanged (snacks: the play stage at k = 0; the scene: its start key, every sphere where it rests) */
  const STARTS=['snacks:kit/start','snacks:scale/start','snacks:add/start','rxnScenes:methane/start'];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  await so.page.evaluate(()=>{const o=Deck.spheres;window.__sp=new Map();Deck.spheres=function(g){const P=o.apply(this,arguments);window.__sp.set(g.ctx.canvas,P.map(q=>[q.x,q.y]));return P}});
  const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id],me=m.meta(),cv=document.getElementById(id).querySelector('canvas');
        return {at:Deck.state().s,stage:m.get(),drawn:me.drawn||null,k0:me.k0||null,key:me.scene&&me.scene.key,P:window.__sp.get(cv)||null}},x.host))}
    const sig=s=>JSON.stringify(s.drawn),bad=[];
    S.forEach((s,n)=>{if(s.stage!==st||s.at!==x.i)bad.push([150,1100,3000][n]+' ms: stage '+s.stage);if(sig(s)!==sig(S[2]))bad.push([150,1100,3000][n]+' ms: the picture differs from 3 s');
      if(s.P&&S[2].P&&(s.P.length!==S[2].P.length||s.P.some((p,i)=>Math.hypot(p[0]-S[2].P[i][0],p[1]-S[2].P[i][1])>.5)))bad.push([150,1100,3000][n]+' ms: a sphere off its rest place')});
    const z=S[2];if(sim==='snacks'&&!(z.drawn&&z.drawn.k===0&&z.drawn.pieces.length))bad.push('not at rest: '+JSON.stringify(z.drawn&&z.drawn.k));
    if(sim==='rxnScenes'&&(z.key!=='start'||!z.P))bad.push('key '+z.key);
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): its start picture at 150 ms, 1100 ms and 3 s`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (64 stages: snacks 8, gallon 8, rxnScenes 5, molView 3, stoichMap 40; ${list.length} slides)`,stages.length===64&&F.STAGES.length===64&&new Set(list.map(r=>r.sim+':'+r.stage)).size===64,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-64.json',{res,glides,floors,scenes,contrast:CT,motion,presses,entries,starts:SR,floorExc:exc,waters:W,ch4:CH4,molarMasses:MMD,paths:PD,gallon:GK});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  scenes.forEach(s=>console.log(`  scene ${s.scene} ${s.key}: scale ${s.scale}, moves ${JSON.stringify(s.moves)}, turns ${JSON.stringify(s.turns)}, ${s.size.join(' × ')} px (box ${s.box?s.box.w+' × '+s.box.h:'?'}), spheres ${s.px.join(', ')} px, smallest gap ${s.gap.min} px (${s.gap.between})${s.gap60?', 60 px rule '+s.gap60.min:''}, smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}`));
  W.forEach(w=>console.log(`  water ${w.where} ${w.particle}: ${w.dl} px, ${w.da}°`));
  motion.forEach(q=>console.log(`  motion ${q.stage} ${q.segment}: longest path ${q.path} px (${q.atom})${q.curved?', curved ('+q.bends.map(b=>b.pivot).join(', ')+')':''}, ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s, at the keys ${q.key&&q.key.join(' / ')} px/s, overlap excess ${q.overlap} px`));
  presses.forEach(q=>console.log(`  press ${q.name}: runs ${q.runs.join(', ')} ms (plan ${q.plan&&q.plan.join('; ')}), rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  MMD.forEach(d=>console.log(`  molar mass ${d.f}: facts ${d.facts}, reading ${d.reading}${d.same?'':' DIFFER'}`));
  PD.forEach(d=>console.log(`  path ${d.k}: facts ${d.facts.join(' → ')}, reading ${d.reading.join(' → ')}${d.same?'':' DIFFER'}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.4: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
