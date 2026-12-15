// Lesson 6.2 bench check (brief 01, A4): opens the scratch deck (build.py 6 2 --scratch), visits every stage of the six animations
// (88 stages, plan section 4; brief 01a adds thermite/eqs, brief 02a mgo/start and mgo/form, brief 02c the five pattern start stages) and asserts every meta() fact of section 4, recomputed independently in facts.js: every equation,
// coefficient, tally row and mark recomputed from the formulas; lowest terms where claimed; every scene's coordinates against the
// reading's entries plus the reported moves and turns; the atom map with no atom lost, repeated or changed; every sphere's radius in pm
// and its diameter in px (60 or more) at its scene's scale; the 12 px gaps at every key and the 60 px gaps at start and form; the visible
// shares (85%, but for the named floor); water symmetry; the charge totals; the lab switches; the motion durations, peak speeds and
// rests (sampled at 60 Hz under the test's clock), presses during a regroup, Back and reduced motion, the entry rule; every glide
// with motion on at five moments of its length, by the layout audit's own overlap check; the classifier's
// row answers; the series claims; no answer on a check-subject stage; the painter's smallest label (36 px) and smallest shape (60 px)
// per stage, the 12 px panel margin, a zoom sub-unit per stage, no canvas text cut at an edge; the contrast of the canvas texts, chips,
// badges, sphere symbols and dancer tokens in both themes; no mass, mole or gram on any canvas; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL62);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,unitLabels:U.map(u=>u.label||''),labels:B.labels.map(l=>l.text),discs:B.shapes.filter(q=>q.kind==='badge').map(q=>q.disc),panel:window.__panel62(id)}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the deck gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (${m.minShape==null?'no primary shape: text only':'smallest '+m.minShape})`,m.minShape==null?!m.scene:m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room})`,m.fits===true,m.room);
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const scenes=[],CH4=[];
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;const [n,p,i]=fn(m);ok(n,p,i);
    if(m.scene&&m.scene.scene==='methane'){const c=F.ch4Check(m.scene);if(c)CH4.push(Object.assign({stage:sim+':'+stage,key:m.scene.key},c))}
    if(m.scene&&!scenes.some(q=>q.scene===m.scene.scene&&q.key===m.scene.key))scenes.push({stage:sim+':'+stage,scene:m.scene.scene,key:m.scene.key,scale:m.scene.scale,moves:m.scene.moves,turns:m.scene.turns,size:m.scene.size,
      gap:m.scene.gap,gap60:m.scene.gap60,minDisc:m.scene.minDisc,minInk:m.scene.minInk,shares:m.scene.shares,px:[...new Set(m.scene.atoms.map(a=>a.el+' '+a.px))],waters:m.scene.waters,badges:(m.scene.badges||[]).map(b=>b.text),charge:m.charge,motion:m.motion})}
  /* methane (brief 02a item 5, the orchestrator's ruling; chem.js asserts the same on the deck in both themes): at every stage where CH₄
     is whole, no H centre inside the C disc, every H facts.js CH4_FLOOR of its disc or more and all of its symbol */
  ok(`methane: at every bench stage where CH₄ is whole (${CH4.length}: ${[...new Set(CH4.map(c=>c.key))].join('/')}), no H centre inside the C disc (the closest ${CH4.length?Math.min(...[].concat(...CH4.map(c=>c.h.map(h=>h.fromC-h.cR)))).toFixed(1):'?'} px outside its edge), every H ${F.CH4_FLOOR} of its disc or more (smallest ${CH4.length?Math.min(...[].concat(...CH4.map(c=>c.h.map(h=>h.disc)))):'?'}) and all of its symbol`,
    CH4.length>=1&&CH4.every(c=>!c.bad.length),CH4.filter(c=>c.bad.length));
  /* every sphere at its floor (85% of its disc, all of its symbol) at every scene key, but for facts.js FLOOR_EXC */
  const low=scenes.filter(q=>F.floorFails(q.scene,q.key,q.shares).length);
  const exc=F.FLOOR_EXC.map(x=>{const q=scenes.find(r=>r.scene===x.scene&&r.key===x.key),a=q&&q.shares.find(b=>b.atom===x.atom);return Object.assign({},x,{measured:a?{disc:a.disc,ink:a.ink}:null})});
  const rest=[].concat(...scenes.map(q=>q.shares.filter(a=>!F.FLOOR_EXC.some(x=>x.scene===q.scene&&x.key===q.key&&x.atom===a.atom))));
  ok(`every sphere shows 85% or more of its disc and all of its symbol's ink at every scene key (${scenes.length} keys), but for the named floor (facts.js FLOOR_EXC: ${exc.map(x=>x.scene+' '+x.key+' '+x.atom+' '+(x.measured?x.measured.disc:'?')+' of its disc (floor '+x.disc+'), ink '+(x.measured?x.measured.ink:'?')).join('; ')}); every other sphere: smallest disc ${Math.min(...rest.map(a=>a.disc))}, smallest ink ${Math.min(...rest.map(a=>a.ink))}`,
    !low.length&&exc.every(x=>x.measured&&x.measured.disc>=x.disc&&x.measured.ink>=x.ink),low.map(q=>q.scene+' '+q.key+' '+JSON.stringify(F.floorFails(q.scene,q.key,q.shares))));
  const W=[].concat(...scenes.map(q=>(q.waters||[]).map(w=>({where:q.scene+' '+q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water mirrored about its bisector (2 px, 2°): ${W.length} waters (largest ${Math.max(0,...W.map(w=>w.dl))} px, ${Math.max(0,...W.map(w=>w.da))}°)`,W.length>=4&&W.every(w=>w.dl<=2&&w.da<=2),W);
  /* brief 01a item 4: every charge badge at every scene key reads as its own particle's: its gap to its own particle's nearest sphere at
     most one third of its gap to any other sphere (badge discs as painted, spheres by facts.js's projection of the reported positions),
     but for the named exceptions of facts.js BADGE_EXC (each at or under its measured ratio). Thermite's break key is its start key
     (the press from start to move passes it; the same positions give the same badges) */
  const BG=[];
  for(const r of list.filter(r=>r.sim==='rxnTypes')){const v=await visit(r,0),sc=v.meta.scene;if(!sc||!(sc.badges||[]).length)continue;
    const bt=F.badgeBetween(sc,v.discs);F.badgeGaps(sc,v.discs).forEach((b,n)=>BG.push(Object.assign({scene:sc.scene,key:sc.key,stage:r.stage,drawn:v.discs.length,want:sc.badges.length},b,{margin:bt[n].margin,pair:bt[n].pair,between:!bt[n].pass})))}
  /* brief 02a items 2 and 3: each ionic compound of halogen, silver and mgo reads as one unit at every key (facts.js unitCheck, as chem.js
     asserts on the deck) */
  const UB=[];for(const r of list.filter(r=>r.sim==='rxnTypes'&&/^(halogen|silver|mgo)\/(start|break|move|form)$/.test(r.stage))){const v=await visit(r,0),sc=v.meta.scene;if(!sc)continue;
    const b=F.unitCheck(sc,v.discs,sc.scene,sc.key);UB.push({stage:r.stage,room:r.title,bad:b.slice(),units:b.units,clear:F.badgeClear(sc,v.discs)})}
  ok(`each ionic compound reads as one unit at every key of halogen, silver and mgo on the bench (${UB.length} slides, ${[].concat(...UB.map(u=>u.units||[])).length} units): the brief's pairs, each badge on top of its own ion and touching it, a unit's badges level within 2 px, the gap inside a unit smaller than every gap to another particle, 60 px between units at start and form`,
    UB.length>=10&&UB.every(u=>!u.bad.length),UB.filter(u=>u.bad.length).map(u=>u.stage+': '+u.bad.join('; ')));
  /* badge clearance (the orchestrator's slide 9 item; chem.js asserts the same on the deck in both themes) */
  const BCW=[].concat(...UB.map(u=>u.clear.map(b=>Object.assign({stage:u.stage,room:u.room},b)))),bcMin=n=>{const b=BCW.filter(x=>x.stage.startsWith(n+'/'));return b.length?b.reduce((a,c)=>c.clear<a.clear?c:a):null};
  ok(`badge clearance at every key of halogen, silver and mgo on the bench (${BCW.length} badges): every badge ${F.BADGE_CLEAR} px or more from every sphere outside its own ion (smallest: ${['halogen','silver','mgo'].map(n=>{const w=bcMin(n);return n+' '+(w?w.clear+' px, '+w.badge+' to '+w.nearest+' at '+w.stage:'none')}).join('; ')})`,
    BCW.length>=30&&BCW.every(b=>b.pass),BCW.filter(b=>!b.pass));
  const bgBad=F.badgeRuleFails(BG).concat(BG.filter(b=>b.drawn!==b.want).map(b=>b.stage+': '+b.drawn+' badges drawn, '+b.want+' reported'));
  ok(`every charge badge at every scene key reads as its own particle's (${BG.length} badges at ${new Set(BG.map(b=>b.stage)).size} keys): its gap to its own particle at most one third of its gap to any other sphere (largest ratio met ${Math.max(...BG.filter(b=>b.pass).map(b=>b.ratio))}); named exceptions (facts.js BADGE_EXC, badges only cannot meet it): ${F.BADGE_EXC.map(e=>e.scene+' '+e.key+' '+e.badge+' '+(BG.find(b=>b.scene===e.scene&&b.key===e.key&&b.id===e.badge)||{}).ratio+' (ceiling '+e.ratio+', '+e.frames+')').join('; ')}`,
    !bgBad.length&&BG.length>=40,bgBad);
  /* brief 01b item 2: (a) the one-third rule above with no named exception (BADGE_EXC empty), and (b) "not between" for every thermite
     badge at every key: for every pair of spheres outside its particle, the segment joining their centres passes no closer to the badge's
     centre than its radius plus 12 px (facts.js badgeBetween). Rule (b) is measured on every other scene too and listed (not asserted) */
  const TB=BG.filter(b=>b.scene==='thermite'),OB=BG.filter(b=>b.scene!=='thermite');
  ok(`no named exception to the badge-gap rule (facts.js BADGE_EXC empty; ${F.BADGE_EXC.length} entries)`,F.BADGE_EXC.length===0,F.BADGE_EXC);
  ok(`every thermite badge at every key sits between no two other spheres (${TB.length} badges at ${new Set(TB.map(b=>b.stage)).size} keys): the segment joining any two spheres outside its particle passes ${F.BETWEEN_PAD} px or more outside the badge's disc (smallest margin ${Math.min(...TB.map(b=>b.margin))} px)`,
    TB.length>=15&&TB.every(b=>!b.between&&b.margin!=null),TB.filter(b=>b.between).map(b=>b.stage+' '+b.id+': '+b.margin+' px from the segment '+b.pair));
  ok(`"not between" measured on the other scenes' badges and listed (${OB.length} badges, ${OB.filter(b=>b.between).length} between two other spheres; reported, not fixed: brief 01b)`,OB.length>=30&&OB.every(b=>b.margin!=null||b.between),OB.filter(b=>b.between).map(b=>b.stage+' '+b.id+' '+b.margin+' px ('+b.pair+')'));
  /* the scales: the deck's 0.968 where the scene fits, else the largest that fits, never below the floor (smallest sphere 60 px) */
  const SC=['hcl','h2o2','methane','halogen','silver','thermite','mgo'].map(n=>{const q=scenes.filter(r=>r.scene===n),dia=[].concat(...q.map(r=>r.px.map(s=>+s.split(' ')[1])));
    return {scene:n,scale:F.SCN[n].k,smallest:Math.min(...dia),floor:Math.round(60/(2*Math.min(...Object.values(F.sceneWant(n).atoms).map(a=>Math.min(a.pm0,a.pm3||a.pm0))))*1000)/1000,sizes:q.map(r=>r.key+' '+r.size.join(' × '))}});
  ok(`scene scales: ${SC.map(s=>s.scene+' '+s.scale+' (smallest sphere '+s.smallest+' px, floor '+s.floor+')').join('; ')}`,SC.every(s=>s.smallest>=60&&s.scale>=s.floor-1e-9&&(['hcl','h2o2','methane'].includes(s.scene)?s.scale===F.K3:s.scale<F.K3)),SC);
  /* the classifier: every equation of the lesson typed by the five questions as the plan types it */
  const CL=Object.entries(F.EXPECT).map(([e,t])=>({eq:e,want:t,got:F.typeOf(e),answers:F.answers(e)}));
  ok(`the five questions type every equation of the lesson as the plan does (${CL.length}): ${CL.map(c=>F.eqText(c.eq)+' '+(c.got||'none')).join('; ')}`,CL.every(c=>c.got===c.want),CL.filter(c=>c.got!==c.want));
  /* the series: the reading's table, the claims the deck makes from it */
  const claims=[['Zn','Cu',true],['Cu','Zn',false],['Al','Fe',true],['Fe','Al',false],['Zn','H2',true],['Ag','H2',false],['Al','Cu',true],['Na','H2',true],['Cl','Br',null]];
  ok(`the activity series read from the reading's table (${F.SERIES.map(r=>r.join(', ')).join(' / ')}): Zn above Cu, Al above Fe, Zn above H₂, Ag below H₂, Al above Cu, Na above H₂`,
    claims.every(([a,b,w])=>w===null||F.above(a,b)===w)&&F.SER.length===22,claims.map(([a,b])=>a+' above '+b+': '+F.above(a,b)));
  /* no mass, molar mass, mole or gram on any canvas, at any stage */
  const allT=await page.evaluate(()=>{const out=[];Deck.slides.forEach((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');S.frames.forEach((fr,f)=>{Deck.go(i,f);const m=Deck.sims[h.id].meta();(m.texts||[]).forEach(t=>out.push({at:h.id+' '+f,t}))})});return out});
  const badT=allT.filter(x=>F.NO_TERMS.test(x.t));
  ok(`no canvas text on any bench stage names a mass, a molar mass, a mole or a gram (${allT.length} texts)`,!badT.length,badT);
  /* the contrast of the canvas texts against their fills, the sphere symbols with depth fog, the dancer tokens: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,N:CPK.N,O:CPK.O,Na:'#9b5ce0',K:'#8f40d4',Cl:'#35c635',Br:'#a62929',Ag:'#c0c0c0',Al:'#bfa6a6',Fe:'#e06633'};
      const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff',edge:hex(Deck.mix(c,'#000000',.5))}}));
      return {panel,card,ink:hex(v('ink')),muted:hex(v('muted')),ok:hex(v('ok')),bad:hex(v('bad')),e:hex(v('e')),chips:{e:chip('e',.86),ok:chip('ok',.88),muted:chip('muted',.88)},tag:chip('muted',.9),
        badge:{on:hex(v('on-ion')),cat:hex(v('cat')),an:hex(v('an'))},spheres:sph,dancers:Object.fromEntries(['a','b','c','d'].map(k=>[k,hex(v('dancer-'+k))]))}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions --muted on the panel':contrast(c.muted,c.panel),'"yes ✓" --ok on the panel':contrast(c.ok,c.panel),
      '"=" --ok on --card':contrast(c.ok,c.card),'"≠" --bad on --card':contrast(c.bad,c.card),'formula --ink on --card':contrast(c.ink,c.card),'coefficient --e on --card':contrast(c.e,c.card),
      'neutral chip --ink on --card':contrast(c.ink,c.card),'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'"yes ✓" --ok on its fill':contrast(c.chips.ok.ink,c.chips.ok.fill),
      '"no ✗" --muted on its fill':contrast(c.chips.muted.ink,c.chips.muted.fill),'status badge --muted on its fill':contrast(c.tag.ink,c.tag.fill),
      'charge mark --on-ion on --cat':contrast(c.badge.on,c.badge.cat),'charge mark --on-ion on --an':contrast(c.badge.on,c.badge.an)};
    Object.entries(c.dancers).forEach(([k,col])=>{T['dancer letter --ink on --dancer-'+k]=contrast(c.ink,col)});
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips, the status badges, the charge marks and the dancers' letters 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S={},E={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=contrast(q.ink,q.col);E[k]=contrast(q.edge,c.panel)});CT[th+' sphere symbols']=S;CT[th+' sphere outlines on the panel']=E;
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: sphere symbols (36 and 44 px bold, large text) 3:1 or more against their element's color, with depth fog 0 to 0.12 (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    /* each sphere stands out from the panel by its fill or its outline (the light panel: Ag and Al are light); the dark theme reported */
    const V={};Object.entries(c.spheres).forEach(([k,q])=>{V[k]=Math.max(contrast(q.col,c.panel),E[k])});CT[th+' spheres on the panel (fill or outline)']=V;
    const lv=Object.entries(V).sort((a,b)=>a[1]-b[1])[0];
    if(th==='light')ok(`light theme: every sphere 3:1 or more against the panel by its fill or its outline (lowest ${lv[0]} ${lv[1].toFixed(2)}:1; Ag ${V.Ag.toFixed(2)}, Al ${V.Al.toFixed(2)})`,lv[1]>=3,V);
    const D={'dancer and tile outlines --ink on the panel':contrast(c.ink,c.panel)};CT[th+' dancers']=Object.assign({},D,Object.fromEntries(Object.entries(c.dancers).map(([k,col])=>['--dancer-'+k+' on the panel',contrast(col,c.panel)])));
    ok(`${th} theme: the dancers' and tiles' --ink outlines 3:1 or more on the panel (${D['dancer and tile outlines --ink on the panel'].toFixed(2)}:1)`,D['dancer and tile outlines --ink on the panel']>=3,CT[th+' dancers'])}
  await page.evaluate(()=>Deck.theme('light'));
  /* every glide with motion on: each stage reached by a tween from the stage before it in its animation. A first run measures the
     glide's length (the time of the canvas's last paint: it paints while it moves or fades); a second run stops it at 20%, 40%,
     60%, 75% and 90% of that length (the brief's two moments, 40% and 75%, among them) and applies the layout audit's own overlap
     check there (audits/layout.js overlap(): the gate's rule and tolerance, run on the moving frame; the gate's motion-on pass only
     visits live stages, and 6.2 has none), with the 12 px margin, labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL62);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st)||x0;
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id],h=document.getElementById(id);m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        /* the canvas paints on every animation frame while it moves or fades and stops when the stage is reached (6.2 has no live stage) */
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>15000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel62(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  ok(`every stage change with motion on measured: ${moving.length} tweens of ${glides.length} stage changes (${glides.filter(g=>!g.moments.length).map(g=>g.from+' → '+g.to).join(', ')} at once: a scene's first key, or keys that coincide)`,glides.length===82&&moving.length>=60,glides.map(g=>g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  /* the regroups sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock) */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().motion'});
  const moves=[];['hcl','h2o2','halogen','silver','methane'].forEach(s=>[['break','start'],['move','break'],['form','move']].forEach(([k,f])=>moves.push([s+'/'+k,s+'/'+f])));
  moves.push(['thermite/move','thermite/start'],['thermite/form','thermite/move'],['mgo/form','mgo/start']);   // mgo: brief 02a item 2 (start to form on one press, through break and move)
  const PRESS=[['hcl break → move, a press at 0.3 s (to hcl/form)','hcl/move','hcl/break',`window.__m.set('hcl/move');setTimeout(()=>window.__m.set('hcl/form'),300)`,2],
    ['hcl break → move, a press at 0.7 s (to hcl/form)','hcl/move','hcl/break',`window.__m.set('hcl/move');setTimeout(()=>window.__m.set('hcl/form'),700)`,2],
    ['halogen start → break, a press at 0.5 s (to halogen/move)','halogen/break','halogen/start',`window.__m.set('halogen/break');setTimeout(()=>window.__m.set('halogen/move'),500)`,2],
    ['thermite start → move, a press at 0.6 s (to thermite/form)','thermite/move','thermite/start',`window.__m.set('thermite/move');setTimeout(()=>window.__m.set('thermite/form'),600)`,2],
    ['methane break → move, a double press (to methane/form at 0.3 s, then the next frame at 0.5 s)','methane/move','methane/break',`window.__m.set('methane/move');setTimeout(()=>window.__m.set('methane/form'),300);setTimeout(()=>window.__m.set('methane/form',true),500)`,2]];
  const ENTRY=[['h2o2/start','s1/ans','from an equation stage'],['halogen/start','lime/tally','from an equation stage'],['silver/start','sodium/ans','from an equation stage'],['methane/start','silver/solid','from another scene'],
    ['thermite/start','co/answer','from another scene'],['hcl/move','hcl/form','Back'],['hcl/start','hcl/form','a jump back'],['h2o2/start','hcl/form','from another scene']];
  const MR=await F.motionRun(browser,process.env.DECK,moves.map(([st,from])=>J(st,from,4400)).concat([J('hcl/move','hcl/break',2000,`window.__m.set('hcl/move');setTimeout(()=>window.__m.set('hcl/break',true),700)`)],
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,7000,press),{name:n,meta:'window.__m.meta().plan'})),
    ENTRY.map(([st,from,how])=>Object.assign(J(st,from,1500),{name:st+' entered '+how+' ('+from+')',keep:true,meta:null}))));
  const RR=await F.motionRun(browser,process.env.DECK,[J('hcl/move','hcl/break',1000),J('thermite/move','thermite/start',1000),J('mgo/form','mgo/start',1000)],{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[];
  MR.out.slice(0,moves.length).forEach(o=>{const b=F.motionCheck(o,o.meta);(o.meta&&o.meta.segs||[]).forEach((g,i)=>motion.push({stage:o.name,segment:g.from+' → '+g.to,path:g.path,atom:g.atom,ms:g.ms,measuredMs:o.runs[i]&&o.runs[i].ms,peak:o.runs[i]&&o.runs[i].peak,
      key:o.runs[i]&&[o.runs[i].first,o.runs[i].last],curved:g.curved,bends:g.bends,overlap:o.overlap.runs[i]?o.overlap.runs[i].worst:null}));
    ok(`${o.name} with motion on, sampled every ${o.dt} ms: ${o.runs.length} eased segment(s) of ${o.runs.map(r=>r.ms).join(', ')} ms (scheduled ${o.meta?o.meta.segs.map(g=>g.ms).join(', '):'?'})${o.rests.length?', rests '+o.rests.join(', ')+' ms':''}; peak ${o.peak} px/s (400 or less); at each key ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; the overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  const bk=MR.out[moves.length],presses=[];
  MR.out.slice(moves.length+1,moves.length+1+PRESS.length).forEach((o,n)=>{const b=F.pressCheck(o),P=o.meta;
    if(o.runs.length!==PRESS[n][4])b.push(o.runs.length+' runs of motion, not '+PRESS[n][4]);if(P&&!P.segs.every(g=>g.ms>=1000&&g.peak<=400))b.push('plan '+JSON.stringify(P.segs));
    presses.push({name:o.name,runs:o.runs.map(r=>r.ms),plan:P?P.segs.map(g=>g.from+' → '+g.to+' '+g.ms+' ms'):null,rests:o.rests,peak:o.peak,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name}: the running segment goes on and rests at its key, then the next: ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps; overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  ok(`hcl/move, Back during the tween (at 0.7 s): the scene is at the break key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  const entries=[];MR.out.slice(moves.length+1+PRESS.length).forEach(o=>{const e=F.entryCheck(o);entries.push({name:o.name,samples:e.samples});
    ok(`${o.name}: the key from the first paint, held (${e.samples.map(s=>s.t+' ms '+s.dev+' px').join(', ')}), no motion`,!e.bad.length,e.bad)});
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no tween (${o.runs.length} runs)`,o.jumps.length===1&&!o.runs.length,o));
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (88 stages; ${list.length} slides, a stage the deck shows in a room of another template on its own slide too)`,stages.length===88&&F.STAGES.length===88&&new Set(list.map(r=>r.sim+':'+r.stage)).size===88,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-62.json',{res,badgeGaps:BG,units:UB,glides,floors,scenes,scales:SC,contrast:CT,motion,presses,entries,floorExc:exc,waters:W,classifier:CL});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  scenes.forEach(s=>console.log(`  scene ${s.scene} ${s.key}: scale ${s.scale}, moves ${JSON.stringify(s.moves)}, turns ${JSON.stringify(s.turns)}, ${s.size.join(' × ')} px, spheres ${s.px.join(', ')} px, smallest gap ${s.gap.min} px (${s.gap.between})${s.gap60?', 60 px rule '+s.gap60.min:''}, smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}; badges ${s.badges.join(', ')||'none'}; charge ${s.charge&&s.charge.join('/')}`));
  BG.forEach(b=>console.log(`  badge ${b.stage} ${b.id}: own gap ${b.own} px, nearest other sphere ${b.other} px (${b.nearest}), ratio ${b.ratio}${b.pass?'':' (over one third)'}; not between: margin ${b.margin} px (${b.pair})${b.between?' (BETWEEN)':''}`));
  W.forEach(w=>console.log(`  water ${w.where} ${w.particle}: ${w.dl} px, ${w.da}°`));
  motion.forEach(q=>console.log(`  motion ${q.stage} ${q.segment}: longest path ${q.path} px (${q.atom})${q.curved?', curved ('+q.bends.map(b=>b.pivot).join(', ')+')':''}, ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s, at the keys ${q.key&&q.key.join(' / ')} px/s, overlap excess ${q.overlap} px`));
  presses.forEach(q=>console.log(`  press ${q.name}: runs ${q.runs.join(', ')} ms (plan ${q.plan&&q.plan.join('; ')}), rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
