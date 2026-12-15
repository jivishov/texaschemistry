// Lesson 6.3 bench check (brief 01, A4): opens the scratch deck (build.py 6 3 --scratch), visits every stage of the five animations
// (85 stages, plan section 4) and asserts every meta() fact of section 4, recomputed independently in facts.js: every oxidation number
// recomputed from the formula by the reading's rules (and agreeing with the reading's own U2.rxn.ox, run in the reading's page), every sum
// and check line's arithmetic, every change and its direction, "No number changes." exactly where none changes; every tally row; the
// scenes' coordinates against the reading's entries plus the reported moves and turns; the atom map with no atom lost, repeated or
// changed; every sphere's radius in pm and its diameter in px (60 or more) at its scene's scale; the 12 px gaps at every key and the 60
// px gaps at start and form; the visible shares (85%, but for the named floor); water symmetry; the charge totals with the e⁻ chips and
// the H⁺ label counted; the badge switches with the two early ones; the e⁻ chips' giver, taker and segment, and their places at rest (12 px
// clear of every sphere and label); the motion durations, peak speeds and rests (spheres and chips sampled at 60 Hz under the test's
// clock), presses during a regroup, Back and reduced motion, the entry rule; every stage change with motion on at five moments of its
// length, and the glides with e⁻ chips or the H⁺ label at every frame, by the layout audit's own overlap check; the kinds and the ladder's row answers against the reading's class sorter; no answer on
// a check-subject stage; the painter's smallest label (36 px) and smallest shape (60 px) per stage, the 12 px panel margin, a zoom
// sub-unit per stage, no canvas text cut at an edge; every moving stage opening at rest (its start picture at 150 ms, 1100 ms and 3 s
// after the press that enters it); the contrast of the canvas texts, chips, badges, sphere symbols and kid tokens in both themes; no
// mass, mole, gram or "Unit 5" and no ellipsis on any canvas; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/6-3/scratch-check.js
const path=require('path'),L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL63);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,unitLabels:U.map(u=>u.label||''),labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1,kind:l.kind})),
        shapes:B.shapes.map(s=>({kind:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null})),discs:B.shapes.filter(q=>q.kind==='badge').map(q=>q.disc),panel:window.__panel63(id)}},[x.i,x.host,f]);
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,f)};
  /* every stage in every room the deck gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  const allTexts=[];
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (${m.minShape==null?'no primary shape: text only':'smallest '+m.minShape})`,m.minShape==null?!(m.scene&&!m.narrow):m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room})`,m.fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,size:m.size||(m.scene&&m.scene.size)||null,box:m.box||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const scenes=[];
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;const [n,p,i]=fn(m);ok(n,p,i);
    if(m.scene&&!scenes.some(q=>q.scene===m.scene.scene&&q.key===m.scene.key))scenes.push({stage:sim+':'+stage,scene:m.scene.scene,key:m.scene.key,scale:m.scene.scale,moves:m.scene.moves,turns:m.scene.turns,size:m.scene.size,
      gap:m.scene.gap,gap60:m.scene.gap60,minDisc:m.scene.minDisc,minInk:m.scene.minInk,shares:m.scene.shares,px:[...new Set(m.scene.atoms.map(a=>a.el+' '+a.px))],waters:m.scene.waters,badges:(m.scene.badges||[]).map(b=>b.text),
      charge:m.charge,motion:m.motion,marks:m.marks,chipSpec:m.chipSpec,box:m.box})}
  /* every sphere at its floor (85% of its disc, all of its symbol) at every scene key, but for facts.js FLOOR_EXC */
  const low=scenes.filter(q=>F.floorFails(q.scene,q.key,q.shares).length);
  const exc=F.FLOOR_EXC.map(x=>{const q=scenes.find(r=>r.scene===x.scene&&r.key===x.key),a=q&&q.shares.find(b=>b.atom===x.atom);return Object.assign({},x,{measured:a?{disc:a.disc,ink:a.ink}:null})});
  const rest=[].concat(...scenes.map(q=>q.shares.filter(a=>!F.FLOOR_EXC.some(x=>x.scene===q.scene&&x.key===q.key&&x.atom===a.atom))));
  ok(`every sphere shows 85% or more of its disc and all of its symbol's ink at every scene key (${scenes.length} keys), but for the named floor (facts.js FLOOR_EXC: ${exc.map(x=>x.scene+' '+x.key+' '+x.atom+' '+(x.measured?x.measured.disc:'?')+' of its disc (floor '+x.disc+'), ink '+(x.measured?x.measured.ink:'?')).join('; ')}); every other sphere: smallest disc ${Math.min(...rest.map(a=>a.disc))}, smallest ink ${Math.min(...rest.map(a=>a.ink))}`,
    scenes.length===20&&!low.length&&exc.every(x=>x.measured&&x.measured.disc>=x.disc&&x.measured.ink>=x.ink),low.map(q=>q.scene+' '+q.key+' '+JSON.stringify(F.floorFails(q.scene,q.key,q.shares))));
  const W=[].concat(...scenes.map(q=>(q.waters||[]).map(w=>({where:q.scene+' '+q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water mirrored about its bisector (2 px, 2°): ${W.length} water (vinegar at form; largest ${Math.max(0,...W.map(w=>w.dl))} px, ${Math.max(0,...W.map(w=>w.da))}°)`,W.length>=1&&W.every(w=>w.dl<=2&&w.da<=2),W);
  /* every charge badge at every scene key reads as its own particle's (6.2's brief 01a item 4: its gap to its own particle at most one
     third of its gap to any other sphere); the ionic units of halogen, silver and mgo (6.2's brief 02a); badge clearance there; the e⁻
     chips at rest and the H⁺ label clear of every sphere and label (plan rule 9: 12 px or more) */
  const BG=[],UB=[],MK=[];
  const rectCirc=(b,c)=>{const dx=Math.max(b.x0-c.x,0,c.x-b.x1),dy=Math.max(b.y0-c.y,0,c.y-b.y1);return Math.hypot(dx,dy)-c.r};
  const rectRect=(a,b)=>Math.max(a.x0-b.x1,b.x0-a.x1,a.y0-b.y1,b.y0-a.y1);
  for(const r of list.filter(r=>r.sim==='rxnScenes')){const v=await visit(r,0),sc=v.meta.scene;if(!sc)continue;
    F.badgeGaps(sc,v.discs).forEach(b=>BG.push(Object.assign({scene:sc.scene,key:sc.key,stage:r.stage,drawn:v.discs.length,want:sc.badges.length},b)));
    if(['halogen','silver','mgo'].includes(sc.scene)){const b=F.unitCheck(sc,v.discs,sc.scene,sc.key);UB.push({stage:r.stage,bad:b.slice(),units:b.units,clear:F.badgeClear(sc,v.discs)})}
    const o=sc.placed||{ox:0,oy:0},S=sc.atoms.map(a=>{const q=F.proj(a.pos,sc.view,sc.scale);return {name:a.name+' '+a.el,x:o.ox+q[0],y:o.oy+q[1],r:a.px/2}});
    v.labels.filter(l=>l.text==='e⁻'||l.text==='H⁺').forEach(l=>{const box=l.text==='e⁻'?(v.shapes.filter(s=>s.kind==='rrect'&&s.x0<=l.x0&&s.x1>=l.x1&&s.y0<=l.y0&&s.y1>=l.y1).sort((a,b)=>(a.x1-a.x0)-(b.x1-b.x0))[0]||l):l;
      const sp=S.map(s=>({n:s.name,d:rectCirc(box,s)})).sort((a,b)=>a.d-b.d)[0],ot=v.labels.filter(x=>x!==l&&!(x.x0>=box.x0&&x.x1<=box.x1&&x.y0>=box.y0&&x.y1<=box.y1)).map(x=>({n:x.text,d:rectRect(box,x)})).sort((a,b)=>a.d-b.d)[0];
      MK.push({stage:r.stage,mark:l.text,w:Math.round(box.x1-box.x0),sphere:Math.round(sp.d*10)/10,nearest:sp.n,label:ot?Math.round(ot.d*10)/10:null,nearLabel:ot?ot.n:null})})}
  const bgBad=BG.filter(b=>!b.pass).map(b=>b.stage+' '+b.id+': own gap '+b.own+' px, '+b.other+' px to '+b.nearest+' (ratio '+b.ratio+')').concat(BG.filter(b=>b.drawn!==b.want).map(b=>b.stage+': '+b.drawn+' badges drawn, '+b.want+' reported'));
  ok(`every charge badge at every scene key reads as its own particle's (${BG.length} badges at ${new Set(BG.map(b=>b.stage)).size} keys): its gap to its own particle at most one third of its gap to any other sphere (largest ratio ${Math.max(...BG.map(b=>b.ratio))})`,!bgBad.length&&BG.length>=40,bgBad);
  ok(`each ionic compound reads as one unit at every key of halogen, silver and mgo (${UB.length} keys, ${[].concat(...UB.map(u=>u.units||[])).length} units): 6.2's pairs, each badge on top of its own ion and touching it, a unit's badges level within 2 px, the gap inside a unit smaller than every gap to another particle, 60 px between units at start and form`,
    UB.length===12&&UB.every(u=>!u.bad.length),UB.filter(u=>u.bad.length).map(u=>u.stage+': '+u.bad.join('; ')));
  const BCW=[].concat(...UB.map(u=>u.clear.map(b=>Object.assign({stage:u.stage},b))));
  ok(`badge clearance at every key of halogen, silver and mgo (${BCW.length} badges): every badge ${F.BADGE_CLEAR} px or more from every sphere outside its own ion (smallest ${Math.min(...BCW.map(b=>b.clear))} px)`,BCW.length>=30&&BCW.every(b=>b.pass),BCW.filter(b=>!b.pass));
  ok(`the e⁻ chips at rest (copper break) and the H⁺ label (vinegar break): ${MK.map(k=>k.stage+' "'+k.mark+'" ('+k.w+' px wide) '+k.sphere+' px from '+k.nearest+', '+k.label+' px from the label "'+k.nearLabel+'"').join('; ')} (12 px or more)`,
    MK.filter(k=>k.mark==='e⁻').length===2&&MK.filter(k=>k.mark==='H⁺').length===1&&MK.every(k=>k.sphere>=12&&(k.label==null||k.label>=12)&&(k.mark!=='e⁻'||k.w>=50&&k.w<=72)),MK);
  /* the scales: the deck's 0.968 where the scene fits, else the largest that fits, never below the floor (smallest sphere 60 px) */
  const SC=F.SCENES.map(n=>{const q=scenes.filter(r=>r.scene===n),dia=[].concat(...q.map(r=>r.px.map(s=>+s.split(' ')[1])));
    return {scene:n,scale:F.SCN[n].k,smallest:Math.min(...dia),floor:Math.round(60/(2*Math.min(...Object.values(F.sceneWant(n).atoms).map(a=>Math.min(a.pm0,a.pm3||a.pm0))))*1000)/1000,sizes:q.map(r=>r.key+' '+r.size.join(' × '))}});
  ok(`scene scales: ${SC.map(s=>s.scene+' '+s.scale+' (smallest sphere '+s.smallest+' px, floor '+s.floor+')').join('; ')}`,SC.every(s=>s.smallest>=60&&s.scale>=s.floor-1e-9&&s.scale<=F.K3),SC);
  /* the kinds: every entry of the reading's class sorter list by the three questions */
  const CL=F.SORT.map(([e,k])=>({eq:e,want:k,got:F.kindOf(e),answers:F.kindRowsOf(e).answers}));
  ok(`the three questions give every entry of the reading's class sorter list its label (${CL.length}): ${CL.map(c=>F.eqText(c.eq)+' '+F.KIND_WORD[c.got]).join('; ')}`,CL.length===15&&CL.every(c=>c.got===c.want),CL.filter(c=>c.got!==c.want));
  /* the oxidation numbers against the reading's own engine, U2.rxn.ox, run in the reading's page (every formula the bench shows, the
     reading's OXF list, every species of the scenes); and its redox() on every equation the bench shows and the reading's OXE list */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit6/reading-6-3.html'));await rp.waitForFunction(()=>window.U2&&U2.rxn&&U2.rxn.ox,null,{timeout:20000});
  const fq=F.OX_FORMULAS.concat(F.OXF_READ.map(s=>{const m=/^(.*?)(?:\^(\d?)([+-]))?$/.exec(s);return {f:m[1],q:m[3]?(m[2]?+m[2]:1)*(m[3]==='+'?1:-1):0}}),
    [].concat(...F.SCENES.map(n=>F.RX[n].react.concat(F.RX[n].prod).map(p=>F.speciesOf(p[0]))))).filter((x,i,a)=>a.findIndex(y=>y.f===x.f&&y.q===x.q)===i);
  const RO=await rp.evaluate(L=>L.map(({f,q})=>{const r=U2.rxn.ox(f,q);return {f,q,ok:r.ok,by:r.ok?Object.fromEntries(Object.entries(r.by).map(([e,v])=>[e,v.text])):null}}),fq);
  const OXD=RO.map(r=>{const o=F.oxNumbers(r.f,r.q),mine=o?Object.fromEntries(Object.entries(o.v).map(([e,v])=>[e,F.ftext(v)])):null;
    const same=!!mine&&!!r.by&&Object.keys(F.parse(r.f)).every(e=>mine[e]===r.by[e].replace(/^0$/,'0'));return {f:r.f,q:r.q,reading:r.by,facts:mine,same}});
  const EQS=[...new Set(Object.values(F.OXEW).map(([e])=>e).concat(F.OXE_READ,Object.values(F.SKW).map(([e])=>e)))];
  const RR0=await rp.evaluate(L=>L.map(e=>{const r=U2.rxn.redox(e);return {e,redox:r.redox,changes:r.changes.map(c=>c.el+' '+c.from.text+' '+c.to.text).sort()}}),EQS);await rp.close();
  const EQD=RR0.map(r=>{const c=F.oxChanges(r.e);return {e:r.e,same:r.redox===c.redox&&eq(r.changes,c.changes.map(x=>x.el+' '+x.from+' '+x.to).sort()),reading:r.changes,facts:c.changes.map(F.changeLine)}});
  ok(`the oxidation numbers of facts.js equal the reading's own U2.rxn.ox on every formula (${OXD.length}: the bench's formulas and species, the reading's OXF list, the scenes' species), and its redox() on every equation (${EQD.length}): ${OXD.filter(d=>!d.same).length+EQD.filter(d=>!d.same).length} disagreements`,
    OXD.every(d=>d.same)&&EQD.every(d=>d.same)&&OXD.length>=30,OXD.filter(d=>!d.same).concat(EQD.filter(d=>!d.same)));
  /* no mass, molar mass, mole, gram or "Unit 5", and no ellipsis, on any canvas at any stage */
  const badT=allTexts.filter(x=>F.NO_TERMS.test(x.t)||/…/.test(x.t));
  ok(`no canvas text on any bench stage names a mass, a molar mass, a mole, a gram or "Unit 5", or holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>300,badT);
  /* the contrast of the canvas texts against their fills, the sphere symbols with depth fog, the kid tokens: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,N:CPK.N,O:CPK.O,Na:'#9b5ce0',Mg:'#86b81e',K:'#8f40d4',Cl:'#35c635',Br:'#a62929',Ag:'#c0c0c0',Cu:'#c88033'};
      const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff',edge:hex(Deck.mix(c,'#000000',.5))}}));
      return {panel,card,ink:hex(v('ink')),muted:hex(v('muted')),ok:hex(v('ok')),e:hex(v('e')),line:hex(v('line')),chips:{e:chip('e',.86),ok:chip('ok',.88),muted:chip('muted',.88)},tag:chip('muted',.9),
        badge:{on:hex(v('on-ion')),cat:hex(v('cat')),an:hex(v('an'))},spheres:sph,kids:Object.fromEntries(['a','b','c','d'].map(k=>[k,hex(v('dancer-'+k))])),ball:hex(v('ball')),coin:hex(v('coin'))}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions --muted on the panel':contrast(c.muted,c.panel),'"yes ✓" --ok on the panel':contrast(c.ok,c.panel),
      'formula --ink on --card':contrast(c.ink,c.card),'coefficient --e on --card':contrast(c.e,c.card),'oxidation-number chip --ink on --card':contrast(c.ink,c.card),'e⁻ chip --ink on --card':contrast(c.ink,c.card),
      'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'"yes ✓" --ok on its fill':contrast(c.chips.ok.ink,c.chips.ok.fill),'"no ✗" --muted on its fill':contrast(c.chips.muted.ink,c.chips.muted.fill),
      'status badge --muted on its fill':contrast(c.tag.ink,c.tag.fill),'charge mark --on-ion on --cat':contrast(c.badge.on,c.badge.cat),'charge mark --on-ion on --an':contrast(c.badge.on,c.badge.an)};
    Object.entries(c.kids).forEach(([k,col])=>{T['kid letter --ink on --dancer-'+k]=contrast(c.ink,col)});
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, the oxidation-number and e⁻ chips, the count and yes/no chips, the status badges, the charge marks and the kids' letters 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S={},E={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=contrast(q.ink,q.col);E[k]=contrast(q.edge,c.panel)});CT[th+' sphere symbols']=S;CT[th+' sphere outlines on the panel']=E;
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: sphere symbols (36 and 44 px bold, large text) 3:1 or more against their element's color, with depth fog 0 to 0.12 (lowest ${ls[0]} ${ls[1].toFixed(2)}:1; Cu ${S.Cu.toFixed(2)}, Ag ${S.Ag.toFixed(2)} with the ${c.spheres.Ag.ink==='#10201c'?'dark':'white'} symbol)`,ls[1]>=3&&c.spheres.Ag.ink==='#10201c',S);
    const V={};Object.entries(c.spheres).forEach(([k,q])=>{V[k]=Math.max(contrast(q.col,c.panel),E[k])});CT[th+' spheres on the panel (fill or outline)']=V;
    const lv=Object.entries(V).sort((a,b)=>a[1]-b[1])[0];
    if(th==='light')ok(`light theme: every sphere 3:1 or more against the panel by its fill or its outline (lowest ${lv[0]} ${lv[1].toFixed(2)}:1; Ag ${V.Ag.toFixed(2)}, Cu ${V.Cu.toFixed(2)})`,lv[1]>=3,V);
    const D={'kid, ball and coin outlines --ink on the panel':contrast(c.ink,c.panel)};CT[th+' tokens']=Object.assign({},D,Object.fromEntries(Object.entries(c.kids).map(([k,col])=>['--dancer-'+k+' on the panel',contrast(col,c.panel)])),{'--ball on the panel':contrast(c.ball,c.panel),'--coin on the panel':contrast(c.coin,c.panel)});
    ok(`${th} theme: the kids', ball's and coins' --ink outlines 3:1 or more on the panel (${D['kid, ball and coin outlines --ink on the panel'].toFixed(2)}:1)`,D['kid, ball and coin outlines --ink on the panel']>=3,CT[th+' tokens'])}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: each stage reached by a tween from the stage before it in its animation. A first run measures the
     change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and 90% of that length (the
     brief's two moments among them) and applies the layout audit's own overlap check there (audits/layout.js overlap(): the gate's rule
     and tolerance on the moving frame, the e⁻ chips and the H⁺ label included; the gate's motion-on pass only visits live stages, and 6.3
     has none), with the 12 px margin, labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL63);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st)||x0;
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>15000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel63(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>g.sim!=='rxnScenes');
  ok(`every stage change with motion on measured: ${moving.length} tweens of ${glides.length} stage changes (${glides.filter(g=>!g.moments.length).map(g=>g.from+' → '+g.to).join(', ')} at once: a scene's first key); the tweens outside the scenes ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint)`,
    glides.length===80&&moving.length>=70&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.from+' → '+g.to+' '+g.ms));
  /* the glides that carry the e⁻ chips or the H⁺ label, at every animation frame (about 16 ms apart) to their last paint: the layout
     audit's overlap check on each frame, the badges that fade at the keys included */
  const FINE=[['copper/start','copper/break'],['copper/break','copper/move'],['halogen/break','halogen/move'],['mgo/break','mgo/move'],['vinegar/start','vinegar/break'],['vinegar/break','vinegar/move'],['vinegar/move','vinegar/form']],fine=[];
  for(const [prev,st] of FINE){const x=list.find(r=>r.sim==='rxnScenes'&&r.stage===st);
    await mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
      return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
    const f={from:prev,to:st,frames:0,hits:[]};let last='',quiet=0;
    for(let n=0;n<400&&quiet<30;n++){const t=await mo.page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r(Math.round(performance.now()-window.__g.t0)))));
      const o=await overlap(mo.page),sig=await mo.page.evaluate(id=>{const B=document.getElementById(id).__boxes;return B?B.labels.length+':'+B.shapes.map(s=>Math.round(s.x0)+','+Math.round(s.y0)).join(';'):''},x.host);
      f.frames++;if(o.hits.length)f.hits.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b)});if(sig===last)quiet++;else{quiet=0;f.last=t}last=sig}
    fine.push(f)}
  ok(`the glides with e⁻ chips or the H⁺ label, every animation frame by the layout audit's overlap check: ${fine.map(f=>f.from+' → '+f.to+' '+f.frames+' frames to '+f.last+' ms, '+f.hits.length+' with overlaps').join('; ')}`,fine.every(f=>!f.hits.length&&f.frames>=40),fine.filter(f=>f.hits.length).map(f=>({glide:f.from+' → '+f.to,first:f.hits.slice(0,3)})));
  await mo.page.context().close();errors.push(...mo.errors);
  /* the regroups sampled at 60 Hz (each animation frame, 16 ms apart under the test's clock), the e⁻ chips with the spheres */
  const prep=(st,from)=>`(()=>{const x=Deck.slides.map((S,i)=>({i,h:S.el.querySelector('.sim[data-sim]'),s:S.frames[0].stage[0].s})).find(r=>r.s===${JSON.stringify(st)});Deck.go(x.i,0);
    const m=Deck.sims[x.h.id];m.set(${JSON.stringify(from)},true);window.__m=m;return x.h.id})()`;
  const J=(st,from,ms,press)=>({name:st,prep:prep(st,from),press:press||`window.__m.set(${JSON.stringify(st)})`,ms,meta:'window.__m.meta().motion'});
  const moves=[];F.SCENES.forEach(s=>[['break','start'],['move','break'],['form','move']].forEach(([k,f])=>moves.push([s+'/'+k,s+'/'+f])));
  const PRESS=[['vinegar break → move, a press at 0.7 s (to vinegar/form)','vinegar/move','vinegar/break',`window.__m.set('vinegar/move');setTimeout(()=>window.__m.set('vinegar/form'),700)`,2],
    ['halogen start → break, a press at 0.5 s (to halogen/move)','halogen/break','halogen/start',`window.__m.set('halogen/break');setTimeout(()=>window.__m.set('halogen/move'),500)`,2],
    ['mgo break → move, a press at 0.3 s (to mgo/form)','mgo/move','mgo/break',`window.__m.set('mgo/move');setTimeout(()=>window.__m.set('mgo/form'),300)`,2],
    ['copper break → move, a press at 0.5 s (to copper/form, which moves nothing)','copper/move','copper/break',`window.__m.set('copper/move');setTimeout(()=>window.__m.set('copper/form'),500)`,1],
    ['silver break → move, a double press (to silver/form at 0.3 s, then the same frame again at 0.5 s)','silver/move','silver/break',`window.__m.set('silver/move');setTimeout(()=>window.__m.set('silver/form'),300);setTimeout(()=>window.__m.set('silver/form',true),500)`,1]];
  const ENTRY=[['vinegar/start','silver/form','from another scene'],['copper/start','vinegar/form','from another scene'],['halogen/start','copper/form','from another scene'],
    ['mgo/start','halogen/form','from another scene'],['halogen/move','halogen/form','Back'],['copper/start','copper/form','a jump back'],['silver/start','mgo/form','from another scene']];
  const MR=await F.motionRun(browser,process.env.DECK,moves.map(([st,from])=>J(st,from,4400)).concat([J('halogen/move','halogen/break',2000,`window.__m.set('halogen/move');setTimeout(()=>window.__m.set('halogen/break',true),700)`)],
    PRESS.map(([n,st,from,press])=>Object.assign(J(st,from,7000,press),{name:n,meta:'window.__m.meta().plan'})),
    ENTRY.map(([st,from,how])=>Object.assign(J(st,from,1500),{name:st+' entered '+how+' ('+from+')',keep:true,meta:null}))));
  const RR=await F.motionRun(browser,process.env.DECK,[J('halogen/move','halogen/break',1000),J('copper/move','copper/break',1000),J('vinegar/move','vinegar/break',1000),J('mgo/form','mgo/move',1000)],{reduced:true});errors.push(...MR.errors,...RR.errors);
  const motion=[];
  MR.out.slice(0,moves.length).forEach(o=>{const M=o.meta,chipOnly=M&&M.segs.length===1&&M.segs[0].atom==='an e⁻ chip';let b;
    if(chipOnly){b=[];if(o.runs.length)b.push(o.runs.length+' sphere runs: the chips alone move');const c=o.chips;if(!c||c.runs.length!==1)b.push('chip runs '+JSON.stringify(c&&c.runs));
      else{const r=c.runs[0];if(!(r.ms>=1000-34))b.push('the chips move '+r.ms+' ms');if(!(c.peak<=400))b.push('chip peak '+c.peak);if(!(r.first<=20&&r.last<=20))b.push('the chips leave or reach their places at '+r.first+' / '+r.last+' px/s')}
      b=b.concat(F.scheduleCheck(M,1))}
    else{b=F.motionCheck(o,M);if(o.chips&&!(o.chips.peak<=400))b.push('chip peak '+o.chips.peak+' px/s')}
    (M&&M.segs||[]).forEach((g,i)=>motion.push({stage:o.name,segment:g.from+' → '+g.to,path:g.path,atom:g.atom,ms:g.ms,measuredMs:chipOnly?(o.chips&&o.chips.runs[0]&&o.chips.runs[0].ms):o.runs[i]&&o.runs[i].ms,
      peak:chipOnly?o.chips&&o.chips.peak:o.runs[i]&&o.runs[i].peak,chipPeak:o.chips?o.chips.peak:null,key:chipOnly?null:o.runs[i]&&[o.runs[i].first,o.runs[i].last],overlap:o.overlap.runs[i]?o.overlap.runs[i].worst:null}));
    ok(`${o.name} with motion on, sampled every ${o.dt} ms: ${chipOnly?'the e⁻ chips alone ('+(o.chips?o.chips.runs.map(r=>r.ms+' ms, '+r.path+' px').join(', '):'none')+', peak '+(o.chips&&o.chips.peak)+' px/s), no sphere moves':o.runs.length+' eased segment(s) of '+o.runs.map(r=>r.ms).join(', ')+' ms (scheduled '+(M?M.segs.map(g=>g.ms).join(', '):'?')+')'+(o.rests.length?', rests '+o.rests.join(', ')+' ms':'')+'; peak '+o.peak+' px/s (400 or less)'+(o.chips?', the e⁻ chips '+o.chips.peak+' px/s':'')+'; at each key '+o.runs.map(r=>r.first+'/'+r.last).join(', ')+' px/s; the overlap rule worst excess '+o.overlap.worst+' px'}`,!b.length,b.length?b:o.runs)});
  const bk=MR.out[moves.length],presses=[];
  MR.out.slice(moves.length+1,moves.length+1+PRESS.length).forEach((o,n)=>{const b=F.pressCheck(o),P=o.meta;
    if(o.runs.length!==PRESS[n][4])b.push(o.runs.length+' runs of motion, not '+PRESS[n][4]);if(P&&!P.segs.every(g=>g.ms>=1000&&g.peak<=400))b.push('plan '+JSON.stringify(P.segs));
    presses.push({name:o.name,runs:o.runs.map(r=>r.ms),plan:P?P.segs.map(g=>g.from+' → '+g.to+' '+g.ms+' ms'):null,rests:o.rests,peak:o.peak,jumps:o.jumps.length,snaps:o.snaps.length,overlap:o.overlap.worst});
    ok(`${o.name}: the running segment goes on and rests at its key, then the next: ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps; overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  ok(`halogen/move, Back during the tween (at 0.7 s): the scene is at the break key at once and stays (${bk.endsAt} px from the rest frame; motion ends at ${bk.runs.length?bk.runs[bk.runs.length-1].start+bk.runs[bk.runs.length-1].ms:0} ms)`,
    bk.endsAt<=.5&&bk.runs.every(r=>r.start+r.ms<=700+17),bk.runs);
  const entries=[];MR.out.slice(moves.length+1+PRESS.length).forEach(o=>{const e=F.entryCheck(o);entries.push({name:o.name,samples:e.samples});
    ok(`${o.name}: the key from the first paint, held (${e.samples.map(s=>s.t+' ms '+s.dev+' px').join(', ')}), no motion`,!e.bad.length,e.bad)});
  RR.out.forEach(o=>ok(`${o.name} with reduced motion: one jump to the end state (${o.jumps.map(j=>j.d+' px').join(', ')}), no tween (${o.runs.length} runs${o.chips?', chips '+o.chips.runs.length+' runs':''})`,o.jumps.length===1&&!o.runs.length&&(!o.chips||!o.chips.runs.length),{jumps:o.jumps,runs:o.runs,chips:o.chips&&o.chips.runs}));
  /* every moving stage opens at rest (brief 02c of 6.2): each start stage reached by PageDown from the slide before it, with motion on
     (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its picture is its start picture, unchanged (movers: the play stage at k = 0; beakers:
     the start beaker; neut/eq: no arrow; a scene: its start key, every sphere where it rests) */
  const STARTS=['movers:ball/start','movers:pair/start','movers:coins/start','beakers:b1/start','beakers:b2/start','beakers:b3/start','oxNum:neut/eq',...F.SCENES.map(n=>'rxnScenes:'+n+'/start')];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  await so.page.evaluate(()=>{const o=Deck.spheres;window.__sp=new Map();Deck.spheres=function(g){const P=o.apply(this,arguments);window.__sp.set(g.ctx.canvas,P.map(q=>[q.x,q.y]));return P}});
  const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    /* the first slide has none before it: it is entered by PageUp from the slide after it */
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id],me=m.meta(),cv=document.getElementById(id).querySelector('canvas');
        return {at:Deck.state().s,stage:m.get(),drawn:me.drawn||null,k0:me.k0||null,key:me.scene&&me.scene.key,P:window.__sp.get(cv)||null}},x.host))}
    const sig=s=>JSON.stringify(s.drawn),bad=[];
    S.forEach((s,n)=>{if(s.stage!==st||s.at!==x.i)bad.push([150,1100,3000][n]+' ms: stage '+s.stage);if(sig(s)!==sig(S[2]))bad.push([150,1100,3000][n]+' ms: the picture differs from 3 s');
      if(s.P&&S[2].P&&(s.P.length!==S[2].P.length||s.P.some((p,i)=>Math.hypot(p[0]-S[2].P[i][0],p[1]-S[2].P[i][1])>.5)))bad.push([150,1100,3000][n]+' ms: a sphere off its rest place')});
    const z=S[2];if(sim==='movers'&&!(z.drawn&&z.drawn.k===0&&eq(z.k0,{kids:z.drawn.kids,ball:z.drawn.ball,coins:z.drawn.coins})))bad.push('not the play stage at k = 0');
    if(sim==='beakers'&&!(z.drawn&&z.drawn.beakers.every(b=>!b.after&&b.a===0)))bad.push('not the start beaker');
    if(sim==='oxNum'&&(!z.drawn||z.drawn.arc))bad.push('the arrow drawn');if(sim==='rxnScenes'&&(z.key!=='start'||!z.P))bad.push('key '+z.key);
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): its start picture at 150 ms, 1100 ms and 3 s`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (85 stages: movers 7, beakers 12, rxnScenes 20, oxNum 37, sortKinds 9; ${list.length} slides)`,stages.length===85&&F.STAGES.length===85&&new Set(list.map(r=>r.sim+':'+r.stage)).size===85,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-63.json',{res,badgeGaps:BG,units:UB,marks:MK,glides,fine,floors,scenes,scales:SC,contrast:CT,motion,presses,entries,starts:SR,floorExc:exc,waters:W,classifier:CL,ox:OXD,redox:EQD});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  scenes.forEach(s=>console.log(`  scene ${s.scene} ${s.key}: scale ${s.scale}, moves ${JSON.stringify(s.moves)}, turns ${JSON.stringify(s.turns)}, ${s.size.join(' × ')} px (box with marks ${s.box?s.box.w+' × '+s.box.h:'?'}), spheres ${s.px.join(', ')} px, smallest gap ${s.gap.min} px (${s.gap.between})${s.gap60?', 60 px rule '+s.gap60.min+' ('+s.gap60.between+')':''}, smallest visible disc ${s.minDisc}, symbol ink ${s.minInk}; badges ${s.badges.join(', ')||'none'}; charge ${s.charge&&s.charge.map(c=>c.total).join('/')}; chips at rest ${JSON.stringify((s.marks[F.KEYS.indexOf(s.key)]||{}).chips||[])}`));
  BG.forEach(b=>console.log(`  badge ${b.stage} ${b.id}: own gap ${b.own} px, nearest other sphere ${b.other} px (${b.nearest}), ratio ${b.ratio}${b.pass?'':' (over one third)'}`));
  MK.forEach(k=>console.log(`  mark ${k.stage} "${k.mark}": ${k.w} px wide, ${k.sphere} px from ${k.nearest}, ${k.label} px from "${k.nearLabel}"`));
  W.forEach(w=>console.log(`  water ${w.where} ${w.particle}: ${w.dl} px, ${w.da}°`));
  motion.forEach(q=>console.log(`  motion ${q.stage} ${q.segment}: longest path ${q.path} px (${q.atom}), ${q.ms} ms (measured ${q.measuredMs}), peak ${q.peak} px/s${q.chipPeak!=null?', chips '+q.chipPeak+' px/s':''}, at the keys ${q.key&&q.key.join(' / ')} px/s, overlap excess ${q.overlap} px`));
  presses.forEach(q=>console.log(`  press ${q.name}: runs ${q.runs.join(', ')} ms (plan ${q.plan&&q.plan.join('; ')}), rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  OXD.forEach(d=>console.log(`  ox ${d.f}${d.q?' ('+d.q+')':''}: facts ${JSON.stringify(d.facts)}, reading ${JSON.stringify(d.reading)}${d.same?'':' DIFFER'}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 6.3: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
