// Lesson 6.1 bench check (brief 01, A4): opens the scratch deck (build.py 6 1 --scratch), visits every stage of the five animations
// (69 stages, plan section 4) and asserts every meta() fact of section 4, recomputed independently in facts.js (exact integer
// arithmetic; the reading's molecules, ions and scenes read from the reading itself): every equation, coefficient, tally row and mark
// recomputed from the formulas; lowest terms where claimed; every molar mass and printed sum; the balance readings and changes; the
// brick counts and beam angles; every scene's coordinates against the reading's entries plus the reported moves, the atom map with no
// atom lost, repeated or changed, every sphere's radius in pm and its diameter in px (60 or more), the 12 px particle gaps (recomputed)
// and the visible shares at every key; no answer on a check-subject stage; the painter's smallest label (36 px or more) and smallest
// shape (60 px or more) per stage; the 12 px panel margin; at least one zoom sub-unit per stage; no canvas text cut at an edge; the
// turn rule with motion on; the contrast of the canvas texts, chips, badges and sphere symbols in both themes; no console errors.
// Brief 01b: 85% of every sphere's disc and all of its symbol at every key and every sampled view of a model (item 5); every whole water
// mirrored about its bisector, in the scenes and the models at every degree of their rock (item 2); the bag's arrows (item 4); every
// regrouping tween sampled at 60 Hz under the test's clock: peak speed, rest at each key, the segment durations and rests, a press during
// a tween, Back during a tween and reduced motion (item 6).
// Brief 01c: no molar mass (item 1: the new mass stages and their facts); the overlap rule on every regrouping tween (item 2); presses
// during a regroup (item 3: at 0.3, 0.7 and 1.5 s into water break → move, during vinegar start → break, a double press); the one
// named floor of facts.js FLOOR_EXC (item 5).
// Brief 02a: acetic acid and HCO₃⁻ 60 px or more apart at vinegar's start and break keys (item 1, facts.js APART).
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),F=require('./facts');
const {PANEL61,contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(PANEL61);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const seen={},floors=[];
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;
    return page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,unitLabels:U.map(u=>u.label||''),labels:B.labels.map(l=>l.text),panel:window.__panel61(id)}},[x.i,x.host,f])};
  const plainF=/(?:^|[^A-Za-z/])(?:\d?(?:[A-Z][a-z]?|\))+\d)/;const unitPlain=[];
  /* every stage (and its side-column frame): floors, sub-units, the edge, the 12 px panel margin */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await at(r.sim,r.stage,f),m=v.meta,key=r.sim+':'+r.stage+(f?' (side column)':'');
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (${m.minShape==null?'no primary shape: text only':'smallest '+m.minShape})`,m.minShape==null?!(m.scene||m.mols):m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    if(m.fits!==undefined&&m.fits!==null)ok(`${key}: the layout fits its room (${m.room})`,m.fits===true,m.room);
    if(r.sim==='brickToys')ok(`${key}: no number drawn but counts (meta and instrumented labels)`,m.onlyCounts&&!m.massDrawn&&v.labels.filter(t=>/\d/.test(t)).every(t=>/^(Still )?[0-9] (white|red)$|^1 brick left the pan$/.test(t)),v.labels.filter(t=>/\d/.test(t)));
    if(r.sim==='balanceCups'){const unmixed=/start$/.test(r.stage)&&!/jar\/start/.test(r.stage);
      ok(`${key}: no change chip before the mix`,!unmixed||!m.changes.length,m.changes)}
    v.unitLabels.filter(t=>plainF.test(t)).forEach(t=>unitPlain.push(key+': '+t));
    if(r.sim==='rxnAtoms'&&r.stage==='pair/oxygen')ok(`${key}: no sentence on the canvas (the band caption "Both have 2 O atoms. Only one is water." is its only copy); the zoom units read ${v.unitLabels.join(' | ')}`,
      !(m.texts||[]).some(t=>/Both have|Only one is water/.test(t))&&!v.labels.some(t=>/Both have|Only one is water/.test(t))&&(f?['2H₂O: water','H₂O₂: hydrogen peroxide']:['2H₂O','H₂O₂']).every(u=>v.unitLabels.includes(u)),{texts:m.texts,units:v.unitLabels});
    if(r.sim==='wordsToEq'&&r.stage==='sodium/words')ok(`${key}: the chips "Na: a metal, single atoms" and "hydrogen: a gas"; no "H₂" on the canvas (slide 17 asks for it next)`,
      eq(m.chips,['Na: a metal, single atoms','hydrogen: a gas'])&&!v.labels.some(t=>/H₂|H2(?!O)/.test(t))&&!(m.texts||[]).some(t=>/H₂|H2(?!O)/.test(t)),{chips:m.chips,labels:v.labels});
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null})}
  ok(`every zoom-unit label of every stage writes its formulas with subscript characters, as the slides print them (${unitPlain.length} plain-digit labels)`,!unitPlain.length,unitPlain);
  let m;
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const scenes=[];
  for(const [sim,stage,fn] of F.STAGES){m=(await at(sim,stage)).meta;const [n,p,i]=fn(m);ok(n,p,i);
    if(m.scene&&!scenes.some(q=>q.stage===sim+':'+stage))scenes.push({stage:sim+':'+stage,scene:m.scene.scene,key:m.scene.key,view:m.scene.view,moves:m.scene.moves,turns:m.scene.turns,size:m.scene.size,gap:m.scene.gap,minDisc:m.scene.minDisc,minInk:m.scene.minInk,
      shares:m.scene.shares.filter(s=>s.disc<.85||s.ink<1),allShares:m.scene.shares,pos:Object.fromEntries(m.scene.atoms.map(a=>[a.name,a.pos])),waters:m.scene.waters,badges:(m.scene.badges||[]).map(b=>b.text)});
    if(m.mols&&!scenes.some(q=>q.stage===sim+':'+stage))m.mols.forEach(x=>scenes.push({stage:sim+':'+stage,model:x.key,mode:x.mode,view:x.view,turn:x.turn,rock:x.rock,angles:x.angles,worst:x.worst,sym:x.sym,minDisc:x.minDisc,minInk:x.minInk,px:x.radiiPx,
      indep:x.key==='H2O'?F.molSym(x):null}))}
  /* brief 01b item 5: every scene key and every model (still view and every sampled view of its motion) */
  /* brief 01c item 5: each sphere at its own floor, 85% of its disc and all of its symbol, but for facts.js FLOOR_EXC (one sphere, one key) */
  const low=scenes.filter(q=>q.scene?F.floorFails(q.scene,q.key,q.allShares).length:!(q.minDisc>=F.FLOOR.disc&&q.minInk>=F.FLOOR.ink));
  const exc=F.FLOOR_EXC.map(x=>{const q=scenes.find(r=>r.scene===x.scene&&r.key===x.key),a=q&&q.allShares.find(b=>b.atom===x.atom);return Object.assign({},x,{measured:a?{disc:a.disc,ink:a.ink}:null})});
  ok(`every sphere shows 85% or more of its disc and all of its symbol's ink, at every scene key (${scenes.filter(q=>q.scene).length} stages) and every model's still and sampled views (${scenes.filter(q=>q.model).length} models), but for the one named floor (facts.js FLOOR_EXC, ${F.FLOOR_EXC[0].cite}): ${exc.map(x=>x.scene+' '+x.key+' '+x.atom+' '+(x.measured?x.measured.disc:'?')+' of its disc (floor '+x.disc+'), ink '+(x.measured?x.measured.ink:'?')).join('; ')}; every other sphere: smallest disc ${Math.min(...scenes.map(q=>q.scene?Math.min(...q.allShares.filter(a=>!F.FLOOR_EXC.some(x=>x.scene===q.scene&&x.key===q.key&&x.atom===a.atom)).map(a=>a.disc)):q.minDisc))}, smallest ink ${Math.min(...scenes.map(q=>q.minInk))}`,
    !low.length&&F.FLOOR_EXC.length===1&&exc.every(x=>x.measured&&x.measured.disc>=x.disc&&x.measured.ink>=x.ink),low.map(q=>q.stage+' '+(q.scene?q.scene+' '+q.key+' '+JSON.stringify(F.floorFails(q.scene,q.key,q.allShares)):q.model+' disc '+q.minDisc+' ink '+q.minInk+' '+JSON.stringify(q.worst))));
  /* brief 02a item 1 (the teacher's remark): the two reactants apart, 60 px or more, at vinegar's start and break keys (facts.js APART,
     recomputed from the reported positions; separate from the 12 px particle rule) */
  const AP=Object.keys(F.APART.keys).map(k=>{const q=scenes.find(r=>r.scene===F.APART.scene&&r.key===k);return Object.assign({key:k,stage:q&&q.stage},q?F.apartOf(k,q.pos):{min:null,who:null})});
  ok(`two molecules, not one block (${F.APART.cite}): acetic acid and HCO₃⁻ ${F.APART.min} px or more apart, edge to edge on screen: at vinegar/start ${AP[0].min} px (${AP[0].who}; the whole acid), at vinegar/break ${AP[1].min} px (${AP[1].who}; the acetate part, the H⁺ in transit keeps the 12 px rule)`,
    AP.every(a=>a.min!=null&&a.min>=F.APART.min),AP);
  /* brief 01b item 2: every whole water (scene keys from the reported positions; models over the still view and every degree of the rock) */
  const W=[].concat(...scenes.filter(q=>q.scene).map(q=>(q.waters||[]).map(w=>({where:q.stage,particle:w.particle.join(' '),dl:w.dl,da:w.da,tilt:w.tilt})))),
    WM=scenes.filter(q=>q.model==='H2O').map(q=>({where:q.stage,dl:q.indep.dl,da:q.indep.da,tilt:q.indep.tilt,views:q.indep.views,ok:q.indep.ok}));
  ok(`every whole water mirrored about its bisector (|O–H₁| − |O–H₂| within 2 px, the angles within 2°): ${W.length} scene waters (largest ${Math.max(0,...W.map(w=>w.dl))} px, ${Math.max(0,...W.map(w=>w.da))}°) and ${WM.length} models over ${WM.reduce((a,w)=>a+w.views,0)} views (largest ${Math.max(0,...WM.map(w=>w.dl))} px, ${Math.max(0,...WM.map(w=>w.da))}°, O on top within ${Math.max(0,...WM.map(w=>Math.abs(w.tilt)))}°)`,
    W.length>=6&&W.every(w=>w.dl<=2&&w.da<=2)&&WM.length>=3&&WM.every(w=>w.ok),{scene:W,models:WM});
  /* the facts behind the printed numbers, from the lesson sheet's data alone */
  /* brief 01c item 1: no molar mass on the canvas; the readings and the check's masses recomputed */
  ok(`facts (brief 01c item 1): the sealed jar's readings before and after ${F.BAL.jar.join(' and ')} g (change ${F.change('jar')}); the item bank's s8 total mass ${F.S8_TOTAL()} g for the reactants, and the same for the product (${F.S8_TOTAL()} = ${F.S8_TOTAL()}): from the course's masses, 2 × H₂ + O₂ and 2 × H₂O both ${F.S8_TOTAL()}`,
    F.BAL.jar[0]==='171.20'&&F.BAL.jar[1]==='171.20'&&F.change('jar')==='0.00'&&F.S8_TOTAL()==='36.04');
  const allT=await page.evaluate(()=>{const out=[];Deck.slides.forEach((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');S.frames.forEach((fr,f)=>{Deck.go(i,f);const m=Deck.sims[h.id].meta();(m.texts||[]).forEach(t=>out.push({at:h.id+' '+f,t}))})});return out});
  const nums=F.NO_NUMBERS(),badT=allT.filter(x=>F.NO_TERMS.test(x.t)||nums.some(n=>new RegExp('(?<![\\d.])'+n.replace('.','\\.')+'(?!\\d)').test(x.t)));
  ok(`no canvas text on any bench stage names a mole, a molar mass or one of the numbers ${nums.join(', ')} (${allT.length} texts)`,!badT.length,badT);
  ok('facts: the balance changes, end − start: open −0.52, jar 0.00, bag −0.34',F.change('open')==='−0.52'&&F.change('jar')==='0.00'&&F.change('bag')==='−0.34');
  ok('facts: the scene entries read from the reading (water, vinegar, sodium, mgo), each at the reading\'s view [−10°, 14°]; the brief 01b turns rigid (every distance inside a particle kept)',
    ['water','vinegar','sodium','mgo'].every(k=>F.RX[k]&&F.sceneWant(k).errs.length===0&&eq(F.SCN[k].view,F.READING_VIEW))&&['water','vinegar','sodium'].every(k=>{const X=F.RX[k],C=F.SCN[k];
      return X.react.map(r=>['r',r]).concat(X.prod.map(r=>['p',r])).every(([t,r],i)=>{const n=t==='r'?X.react.indexOf(r):X.prod.indexOf(r),tn=C.turns[t+n];if(!tn)return true;const m=F.MOLS[r[0]]||F.IONS[r[0]],A=F.place(m,[0,0,0],0),B=F.place(m,[0,0,0],0,tn);
        return A.every((a,x)=>A.every((b,y)=>Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])-Math.hypot(B[x][0]-B[y][0],B[x][1]-B[y][1],B[x][2]-B[y][2]))<1e-9))})}));
  /* the contrast of the canvas texts against their fills, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=n=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,.86))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,O:CPK.O,Na:'#9b5ce0',Mg:'#86b81e'};
      return {panel,ink:hex(v('ink')),muted:hex(v('muted')),card,card2:hex(v('card2')),warm:hex(v('warm')),bad:hex(v('bad')),line:hex(v('line')),
        chips:Object.fromEntries(['e','warm','accent','ink','muted'].map(n=>[n,chip(n)])),tag:{ink:hex(v('muted')),fill:hex(Deck.mix(hex(v('muted')),card,.9))},
        badge:{on:hex(v('on-ion')),cat:hex(v('cat')),an:hex(v('an'))},spheres:Object.fromEntries(Object.entries(el).map(([k,col])=>[k,{col:hex(col),ink:Deck.lum(col)>.3?'#10201c':'#ffffff'}])),
        brick:{h:hex(v('brick-h')),o:hex(v('brick-o'))}}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions --muted on the panel':contrast(c.muted,c.panel),'subscript note --bad on the panel':contrast(c.bad,c.panel),
      'balance display --warm on --card':contrast(c.warm,c.card)};
    Object.entries(c.chips).forEach(([n,q])=>T['chip --'+n+' on its fill']=contrast(q.ink,q.fill));T['badge "simulated readings" --muted on its fill']=contrast(c.tag.ink,c.tag.fill);
    T['charge mark --on-ion on --cat']=contrast(c.badge.on,c.badge.cat);T['charge mark --on-ion on --an']=contrast(c.badge.on,c.badge.an);
    const S={};Object.entries(c.spheres).forEach(([k,q])=>S[k]=contrast(q.ink,q.col));CT[th+' spheres']=S;
    CT[th+' bricks']={'white brick on the panel':contrast(c.brick.h,c.panel),'brick outline --ink on the panel':contrast(c.ink,c.panel),'red brick on the panel':contrast(c.brick.o,c.panel)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips, the status badge and the charge marks 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: sphere symbols (36 and 44 px bold, large text) 3:1 or more against their element's base color (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    ok(`${th} theme: bricks 3:1 or more against the panel by fill or by their --ink outline`,Math.max(CT[th+' bricks']['white brick on the panel'],CT[th+' bricks']['brick outline --ink on the panel'])>=3&&CT[th+' bricks']['red brick on the panel']>=3,CT[th+' bricks'])}
  await page.evaluate(()=>Deck.theme('light'));
  /* the turn rule with motion on: the live stages turn (or rock), their spheres stay 60 px or more, labels 36 px, inside the margin */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(PANEL61);
  for(const st of ['pair/models','pair/oxygen']){const x=list.find(r=>r.sim==='rxnAtoms'&&r.stage===st);
    const a=await mo.page.evaluate(([i,id])=>{Deck.go(i,0);return new Promise(res=>setTimeout(()=>{const m=Deck.sims[id];const c1=m.host.querySelector('canvas').toDataURL();
      setTimeout(()=>{const c2=m.host.querySelector('canvas').toDataURL(),me=m.meta();res({moved:c1!==c2,live:!!m.host.__live,modes:me.mols.map(q=>q.key+' '+q.mode),diam:Math.min(...[].concat(...me.mols.map(q=>q.radiiPx))),panel:window.__panel61(id),font:m.minFont,out:m.outText})},1200)},1400))},[x.i,x.host]);
    ok(`rxnAtoms ${st} with motion on: the models turn (${a.modes.join(', ')}), spheres 60 px or more (${a.diam}), labels 36 px, inside the 12 px margin (${a.panel.min})`,a.moved&&a.modes.every(q=>/turn|rock/.test(q))&&a.diam>=60&&a.font>=36&&a.panel.min>=12&&a.out===0,a)}
  /* a glide with motion on: mid-tween, the scene stays inside its panel and no text is cut */
  for(const st of ['water/break','vinegar/move','sodium/form','mgo/form']){const sim=st.startsWith('water')||st.startsWith('vinegar')?'rxnAtoms':'wordsToEq',x=list.find(r=>r.sim===sim&&r.stage===st);
    const a=await mo.page.evaluate(([i,id,stg])=>{Deck.go(i,0);const m=Deck.sims[id];const prev=m.stages[m.stages.indexOf(stg)-1];m.set(prev,true);m.set(stg);
      const pick=()=>({panel:window.__panel61(id),font:m.minFont,out:m.outText});return new Promise(res=>{const r=[];setTimeout(()=>{r.push(pick());setTimeout(()=>{r.push(pick());res(r)},300)},300)})},[x.i,x.host,st]).catch(e=>[{err:String(e)}]);
    ok(`${sim} ${st} with motion on, two moments of the glide: inside the 12 px margin (${a.map(q=>q.panel&&q.panel.min).join(', ')}), labels 36 px, no text cut`,a.every(q=>q.panel&&q.panel.min>=12&&q.font>=36&&q.out===0),a)}
  await mo.page.context().close();errors.push(...mo.errors);
  /* brief 01b item 6: every regrouping tween sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock) */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().motion'});
  const moves=[['water/break','water/start'],['water/move','water/break'],['water/form','water/move'],['vinegar/break','vinegar/start'],['vinegar/move','vinegar/break'],['vinegar/form','vinegar/move'],
    ['sodium/form','sodium/start'],['mgo/form','mgo/start']];
  /* brief 01c item 3: presses during a regroup (each press a set() as the deck's next frame makes it; the double press: the next frame,
     then the one after, which does not name the animation and re-sets its stage at once) */
  const PRESS=[['water break → move, a press at 0.3 s (to water/form)','water/move','water/break',`window.__m.set('water/move');setTimeout(()=>window.__m.set('water/form'),300)`,[300],2],
    ['water break → move, a press at 0.7 s (to water/form)','water/move','water/break',`window.__m.set('water/move');setTimeout(()=>window.__m.set('water/form'),700)`,[700],2],
    ['water break → move, a press at 1.5 s (to water/form)','water/move','water/break',`window.__m.set('water/move');setTimeout(()=>window.__m.set('water/form'),1500)`,[1500],2],
    ['vinegar start → break, a press at 0.5 s (to vinegar/move)','vinegar/break','vinegar/start',`window.__m.set('vinegar/break');setTimeout(()=>window.__m.set('vinegar/move'),500)`,[500],2],
    ['water break → move, a double press (to water/form at 0.3 s, then the next frame at 0.5 s)','water/move','water/break',`window.__m.set('water/move');setTimeout(()=>window.__m.set('water/form'),300);setTimeout(()=>window.__m.set('water/form',true),500)`,[300,500],2],
    ['vinegar start → break, two presses (to vinegar/move at 0.5 s, to vinegar/form at 1.2 s, during the catch-up)','vinegar/break','vinegar/start',`window.__m.set('vinegar/break');setTimeout(()=>window.__m.set('vinegar/move'),500);setTimeout(()=>window.__m.set('vinegar/form'),1200)`,[500,1200],3]];
  const MR=await F.motionRun(browser,process.env.DECK,moves.map(([st,from])=>J(st,from,4400)).concat([
    J('water/move','water/break',2000,`window.__m.set('water/move');setTimeout(()=>window.__m.set('water/break',true),700)`)],
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,7000,press),{name:n,meta:'window.__m.meta().plan'}))));
  const RR=await F.motionRun(browser,process.env.DECK,[J('water/move','water/break',1000),J('sodium/form','sodium/start',1000)],{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[];
  MR.out.slice(0,moves.length).forEach(o=>{const b=F.motionCheck(o,o.meta);o.meta.segs.forEach((g,i)=>motion.push({stage:o.name,segment:g.from+' → '+g.to,path:g.path,atom:g.atom,ms:g.ms,measuredMs:o.runs[i]&&o.runs[i].ms,peak:o.runs[i]&&o.runs[i].peak,key:o.runs[i]&&[o.runs[i].first,o.runs[i].last],
      curved:g.curved,bends:g.bends,turns:g.turns,overlap:o.overlap.runs[i]?o.overlap.runs[i].worst:null}));
    ok(`${o.name} with motion on, sampled every ${o.dt} ms: ${o.runs.length} eased segment(s) of ${o.runs.map(r=>r.ms).join(', ')} ms (scheduled ${o.meta.segs.map(g=>g.ms).join(', ')})${o.rests.length?', rests '+o.rests.join(', ')+' ms':''}; peak ${o.peak} px/s (400 or less); at each key ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; the overlap rule (brief 01c item 2) worst excess ${o.overlap.worst} px (1 or less) per segment ${o.overlap.runs.map(r=>r.worst).join(', ')}`,!b.length,b.length?b:o.runs)});
  const bk=MR.out[moves.length],presses=[];
  MR.out.slice(moves.length+1).forEach((o,n)=>{const b=F.pressCheck(o),P=o.meta,at=PRESS[n][4],first=MR.out[moves.findIndex(([st,from])=>st===PRESS[n][1]&&from===PRESS[n][2])];
    /* the running segment goes on at its own pace: the first run as long as the segment's own schedule */
    if(!first||!o.runs[0]||Math.abs(o.runs[0].ms-first.meta.segs[0].ms)>34)b.push('the running segment moved '+(o.runs[0]&&o.runs[0].ms)+' ms, its schedule '+(first&&first.meta.segs[0].ms));
    if(!P||o.runs.length!==PRESS[n][5])b.push((o.runs.length)+' runs of motion, not '+PRESS[n][5]+' (one per key segment from the first key to the last press\'s key)');
    if(P&&!P.segs.every(g=>g.ms>=1000&&g.peak<=400))b.push('plan '+JSON.stringify(P.segs));
    presses.push({name:o.name,at,runs:o.runs.map(r=>r.ms),plan:P?P.segs.map(g=>g.from+' → '+g.to+' '+g.ms+' ms'):null,rests:o.rests,peak:o.peak,keys:o.runs.map(r=>r.first+'/'+r.last),maxStep:o.maxStep,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name} (brief 01c item 3): the running segment goes on and rests at its key, then each remaining segment: ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms (plan ${P?P.segs.map(g=>g.ms).join(', '):'?'})${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; at the keys ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps (largest step ${o.maxStep} px); overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  ok(`water/move, Back during the tween (at 0.7 s): the scene is at the break key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no tween (${o.runs.length} runs)`,o.jumps.length===1&&!o.runs.length,o));
  ok('every stage of section 4 has a scratch slide (69)',list.length===69&&Object.keys(seen).length===69,{slides:list.length,seen:Object.keys(seen).length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-61.json',{res,floors,scenes,contrast:CT,motion,presses,floorExc:exc,apart:AP,waters:{scene:W,models:WM}});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  scenes.filter(s=>s.scene).forEach(s=>console.log(`  scene ${s.stage}: ${s.scene} ${s.key}, view ${JSON.stringify(s.view)}, moves ${JSON.stringify(s.moves)}, turns ${JSON.stringify(s.turns)}, ${s.size.join(' × ')} px, smallest gap ${s.gap.min} px (${s.gap.between}), smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}; badges ${s.badges.join(', ')||'none'}`));
  scenes.filter(s=>s.model).forEach(s=>console.log(`  model ${s.stage}: ${s.model} ${s.mode}, turn ${JSON.stringify(s.turn)}, still view ${JSON.stringify(s.view)}${s.rock?', rock ±'+s.rock.a+'°':''}, ${s.angles} views, spheres ${s.px.join('/')} px, smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}${s.sym?', mirror '+s.sym.dl+' px '+s.sym.da+'°':''}`));
  W.forEach(w=>console.log(`  water ${w.where} ${w.particle}: ${w.dl} px, ${w.da}°, bisector ${w.tilt}° from straight down`));
  motion.forEach(q=>console.log(`  motion ${q.stage} ${q.segment}: longest path ${q.path} px (${q.atom})${q.curved?', curved ('+q.bends.map(b=>b.pivot).join(', ')+')':''}${q.turns&&q.turns.length?', turns '+q.turns.map(t=>t.deg+'°').join(', '):''}, ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s, at the keys ${q.key&&q.key.join(' / ')} px/s, overlap excess ${q.overlap} px`));
  presses.forEach(q=>console.log(`  press ${q.name}: runs ${q.runs.join(', ')} ms (plan ${q.plan&&q.plan.join('; ')}), rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, keys ${q.keys.join(', ')} px/s, largest step ${q.maxStep} px, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
