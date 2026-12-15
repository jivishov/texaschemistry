// Chemistry audit of Lesson 6.2 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from the
// lesson sheet's data and the reading's own entries (the scenes, MOLS, IONS, the activity series table, the glossary). On every frame
// that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside
// its room, every scene against the reading. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on
// every placed instance at the deck's own stages (by slide id and stage): formulas, tallies, balanced and lowest terms, skeletons
// unbalanced where their marks say so, coordinates, atom maps, radii, the 12 px and 60 px gaps, moves, the charge, the lab switches.
// Over the deck: every sphere at 85% of its disc (but for facts.js FLOOR_EXC), every water mirrored, one scale per scene (0.968 for hcl,
// h2o2, methane and the CO model; the others at or above their floor); every type label equal to the five questions applied to its
// equation; every "will it react" claim against the reading's series, and the series card's order; every equation printed on the
// slides parsed (balanced and in lowest terms, or a skeleton the deck balances), every printed sum and tally recounted; the hook's counts
// and no other number; a prediction before every animation outcome; the check frames show their subjects and no answer, the answer
// frames their answers, the right letters B, A, C, A, B, C, A, B, C, A, B and Predict now B, C, A; the checks' wording as plan section 5
// prints it; the text facts of slides 13, 14, 19, 21 to 25; the cognates and meanings of slide 5 against the reading's glossary; the
// caption of B6 and the badges of B7 on exactly their frames; the notes of B11; no "mol", "molar", "g" as a mass unit, "gram" or "Unit 5"
// anywhere the deck shows or says; the period split and the check count against the registry; the timers; no ellipsis; no console errors.
// Run by suite.py (DECK and OUT from the environment).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,parse,eqParse,tally,balanced,lowest,typeOf,above,uni}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
/* an equation as printed ("2Mg + O₂ → 2MgO") to the parser's form ("2Mg + O2 -> 2MgO") */
const SUBS='₀₁₂₃₄₅₆₇₈₉',asc=t=>t.replace(/[₀-₉]/g,d=>SUBS.indexOf(d)).replace(/\s*→\s*/,' -> ');
const uniEq=e=>e.replace(/ -> /,' → ').replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+uni(d));
(async()=>{
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL62);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body (subscripts and
     superscripts as characters; notes and icons out), the visible text outside the check card, the badges and captions, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉⁰-⁹⁺⁻])/g,'$1').trim()};
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body'),muted=hex(getComputedStyle(document.documentElement).getPropertyValue('--muted').trim());
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=m.host.__boxes||{labels:[],shapes:[]},me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),discs:B.shapes.filter(q=>q.kind==='badge').map(q=>q.disc),
            labels:B.labels.map(l=>l.text),texts:me.texts||[],panel:window.__panel62(h.id)}});
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>({t:b.textContent.replace(/\s+/g,' ').trim(),muted:hex(getComputedStyle(b).color)===muted,icon:!!b.querySelector('svg'),dashed:getComputedStyle(b).borderTopStyle==='dashed'||getComputedStyle(b).outlineStyle==='dashed',px:parseFloat(getComputedStyle(b).fontSize)}));
        const caps=[...body.querySelectorAll('p,span,div')].filter(e=>e.children.length===0&&e.textContent.trim()==='Atom colors show the element, not the charge.'&&vis(e)).map(e=>({px:parseFloat(getComputedStyle(e).fontSize),inCanvas:!!e.closest('canvas')}));
        const ans=document.getElementById(S.id+'-ans');
        out.push({sid:S.id,s,f,show:fr.show,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),badges,caps,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[],
          outlined:[...S.el.querySelectorAll('.mt')].filter(e=>e.classList.contains('pk')&&vis(e)).map(e=>({t:e.textContent,c:hex(getComputedStyle(e).borderTopColor),w:parseFloat(getComputedStyle(e).borderTopWidth)})),ink:hex(getComputedStyle(document.documentElement).getPropertyValue('--ink').trim())})})});
    return out});
  const frame=(sid,f)=>FR.find(x=>x.sid===sid&&x.f===f),slideFR=sid=>FR.filter(x=>x.sid===sid);
  /* the deck's whole text per slide: every block, shown or not, with the feedback lines; and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s ]+/g,' ').trim(),frames:S.frames.map(fr=>fr.note||'')})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],scenesAt=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,key=`slide ${x.s+1} frame ${x.f} (${v.sim} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(m.minShape==null?!!m.scene:!(m.minShape>=60))bad.push('shape '+m.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
      if(m.scene&&m.scene.placed){const e=F.sceneCheck(m.scene,m.scene.scene,m.scene.key);if(e.length)bad.push(m.scene.scene+' '+m.scene.key+': '+e.join('; '));
        scenesAt.push({key,sc:m.scene,discs:v.discs,scene:m.scene.scene,k:m.scene.key,scale:m.scene.scale,px:m.scene.atoms.map(a=>a.px),shares:m.scene.shares,waters:m.scene.waters,size:m.scene.size,gap:m.scene.gap,minDisc:m.scene.minDisc,minInk:m.scene.minInk,charge:m.charge})}
      if(!AT[x.sid+':'+v.id+':'+v.stage])AT[x.sid+':'+v.id+':'+v.stage]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${m.room})${m.scene&&m.scene.placed?', the '+m.scene.scene+' scene at its '+m.scene.key+' key as the reading places it':''}`,!bad.length,bad)}}
  const tot=FR.filter(x=>x.hosts.length).length;
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are covers (${covers.join(', ')}: the rule and pattern covers of slides 6, 12 and 15, the driving question of slide 3, the series card of slide 17)`,
    frames>=120&&eq(covers,['s03 f5','s03 f6','s06 f0','s06 f1','s12 f0','s15 f0','s17 f5','s17 f6','s17 f7','s17 f8','s17 f9']),{frames,tot,covers});
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide and host that shows the stage) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f}: ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4 (ethanol/skeleton on slides 15 and 19); not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===88,unplaced);
  /* 3. the scenes over the deck: floors, waters, one scale per scene, the CO model */
  const low=scenesAt.filter(q=>F.floorFails(q.scene,q.k,q.shares).length).map(q=>q.key+' '+JSON.stringify(F.floorFails(q.scene,q.k,q.shares)));
  const EXC=F.FLOOR_EXC.map(e=>{const at=scenesAt.filter(q=>q.scene===e.scene&&q.k===e.key).map(q=>(q.shares||[]).find(a=>a.atom===e.atom)).filter(Boolean);
    return {scene:e.scene,key:e.key,atom:e.atom,floor:e.disc,frames:at.length,disc:at.length?Math.min(...at.map(a=>a.disc)):null,ink:at.length?Math.min(...at.map(a=>a.ink)):null}});
  ok(`every sphere on the deck shows 85% or more of its disc and all of its symbol on every scene frame (${scenesAt.length}), but for the named floor of facts.js FLOOR_EXC (${EXC.map(e=>e.scene+' '+e.key+' '+e.atom+' '+e.disc+' of its disc, floor '+e.floor+', on '+e.frames+' frames').join('; ')})`,
    !low.length&&EXC.every(e=>e.frames>0&&e.disc>=e.floor&&e.ink>=1),low);
  /* brief 01a item 4: every charge badge on every scene frame reads as its own particle's (facts.js badgeGaps: its gap to its own particle at
     most one third of its gap to any other sphere), but for the named exceptions of facts.js BADGE_EXC at or under their ratios */
  const BGD=[].concat(...scenesAt.map(q=>F.badgeGaps(q.sc,q.discs).map(b=>Object.assign({at:q.key,scene:q.scene,key:q.k,drawn:q.discs.length,want:(q.sc.badges||[]).length},b))));
  const bgBad=F.badgeRuleFails(BGD).concat(BGD.filter(b=>b.drawn!==b.want).map(b=>b.at+': '+b.drawn+' badges drawn, '+b.want+' reported'));
  ok(`every charge badge on every scene frame (${BGD.length} badges on ${new Set(BGD.map(b=>b.at)).size} frames) reads as its own particle's: its gap to its own particle at most one third of its gap to any other sphere, but for facts.js BADGE_EXC (${F.BADGE_EXC.map(e=>e.scene+' '+e.key+' '+e.badge+' at or under '+e.ratio+', '+e.frames).join('; ')})`,
    !bgBad.length&&BGD.length>=40,bgBad);
  /* brief 01b item 2: no named exception (BADGE_EXC empty); "not between" (facts.js badgeBetween) for every thermite badge on every
     slide 18 scene frame, measured and listed on the other scenes' frames (not asserted there) */
  const BTW=[].concat(...scenesAt.map(q=>F.badgeBetween(q.sc,q.discs).map(b=>Object.assign({at:q.key,scene:q.scene,key:q.k},b))));
  ok(`no named exception to the badge-gap rule (facts.js BADGE_EXC empty)`,F.BADGE_EXC.length===0,F.BADGE_EXC);
  const BTT=BTW.filter(b=>b.scene==='thermite'),BTO=BTW.filter(b=>b.scene!=='thermite');
  ok(`every thermite charge badge on slide 18 (${BTT.length} badges on ${new Set(BTT.map(b=>b.at)).size} frames) sits between no two other spheres: every segment joining two spheres outside its particle passes ${F.BETWEEN_PAD} px or more outside its disc (smallest margin ${Math.min(...BTT.map(b=>b.margin))} px); other scenes, listed: ${BTO.filter(b=>!b.pass).map(b=>b.at+' '+b.id+' '+b.margin+' px ('+b.pair+')').join('; ')||'none between'}`,
    BTT.length>=20&&BTT.every(b=>b.pass&&b.margin!=null),BTT.filter(b=>!b.pass).map(b=>b.at+' '+b.id+': '+b.margin+' px from '+b.pair));
  /* brief 02a items 2 and 3 (call 10 replaced): on every frame of halogen, silver and mgo each ionic compound reads as one unit (facts.js
     unitCheck: the brief's pairs; each badge on top of its own ion, touching it; a unit's badges level within 2 px; the gap inside a unit
     smaller than every gap to another particle, 12 px or more when dissolved, AgCl at 277 pm and MgO at 211 pm; 60 px between units at
     start and form) */
  const UQ=scenesAt.filter(q=>['halogen','silver','mgo'].includes(q.scene)).map(q=>{const b=F.unitCheck(q.sc,q.discs,q.scene,q.k);return {at:q.key,scene:q.scene,key:q.k,bad:b.slice(),units:b.units}});
  ok(`each ionic compound reads as one unit on every frame of halogen, silver and mgo (${UQ.length} frames, ${[].concat(...UQ.map(u=>u.units||[])).length} units: ${['halogen','silver','mgo'].map(n=>n+' '+[...new Set(UQ.filter(u=>u.scene===n).map(u=>u.key))].join('/')).join('; ')}): the brief's pairs, each badge on top of its own ion and touching it, a unit's badges level (largest difference ${Math.max(0,...[].concat(...UQ.map(u=>(u.units||[]).map(x=>x.level||0))))} px), the gap inside a unit smaller than every gap to another particle, 60 px between units at start and form`,
    UQ.length>=17&&['start','form'].every(k=>UQ.some(u=>u.scene==='mgo'&&u.key===k))&&['start','break','move','form'].every(k=>UQ.some(u=>u.scene==='halogen'&&u.key===k)&&UQ.some(u=>u.scene==='silver'&&u.key===k))&&UQ.every(u=>!u.bad.length),UQ.filter(u=>u.bad.length).map(u=>u.at+': '+u.bad.join('; ')));
  const WD=[].concat(...scenesAt.map(q=>(q.waters||[]).map(w=>({where:q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water on the deck mirrored about its bisector (2 px, 2°): ${WD.length} waters on ${new Set(WD.map(w=>w.where)).size} frames (largest ${Math.max(0,...WD.map(w=>w.dl))} px, ${Math.max(0,...WD.map(w=>w.da))}°)`,WD.length>=6&&WD.every(w=>w.dl<=2&&w.da<=2),WD.filter(w=>w.dl>2||w.da>2));
  const co=placed.find(p=>p.v.stage==='co/answer'),COM=co&&co.v.meta.co&&co.v.meta.co.model;
  const SC=['hcl','h2o2','methane','halogen','silver','thermite','mgo'].map(n=>{const q=scenesAt.filter(r=>r.scene===n);const want=F.sceneWant(n);
    return {scene:n,scales:[...new Set(q.map(r=>r.scale))],frames:q.length,smallest:Math.min(...[].concat(...q.map(r=>r.px))),floor:Math.round(60/(2*Math.min(...Object.values(want.atoms).map(a=>Math.min(a.pm0,a.pm3||a.pm0))))*1000)/1000}});
  ok(`one scale per scene on every frame: ${SC.map(s=>s.scene+' '+s.scales.join('/')+' ('+s.frames+' frames, smallest sphere '+s.smallest+' px, floor '+s.floor+')').join('; ')}; the CO model at ${COM&&COM.scale}`,
    SC.every(s=>s.frames>0&&s.scales.length===1&&s.scales[0]===F.SCN[s.scene].k&&s.smallest>=60&&s.scales[0]>=s.floor-1e-9&&(['hcl','h2o2','methane'].includes(s.scene)?s.scales[0]===F.K3:s.scales[0]<F.K3))&&COM&&COM.scale===F.K3,SC);
  /* 4. the type labels: every equation the deck types, with the evidence on its slide, typed by the five questions; the canvas's own */
  const TYPED=[['s06','CaCl2 + Na2CO3 -> CaCO3 + 2NaCl','double replacement',/What type of reaction is CaCl₂ \+ Na₂CO₃ → CaCO₃ \+ 2NaCl\?.*Right\. Ca²⁺ and Na⁺ trade partners\./],
    ['s07','2Mg + O2 -> 2MgO','synthesis',/Burning magnesium is synthesis too: 2Mg \+ O₂ → 2MgO\./],['s07','3Mg + N2 -> Mg3N2','synthesis',/Mg also makes some Mg₃N₂\. Two elements, one compound\./],
    ['s07','N2 + 3H2 -> 2NH3','synthesis',/What type of reaction is N₂ \+ 3H₂ → 2NH₃\?.*Right\. Two reactants, one product\./],['s08','CaCO3 -> CaO + CO2','decomposition',/Heating limestone: CaCO₃ → CaO \+ CO₂\..*Right\. One reactant, two simpler products\./],
    ['s09','Zn + 2HCl -> ZnCl2 + H2','single replacement',/Single replacement.*Zn \+ 2HCl → ZnCl₂ \+ H₂\./],['s09','2Na + 2H2O -> 2NaOH + H2','single replacement',/Single replacement.*which element is replaced\?/],
    ['s11','2Mg + O2 -> 2MgO','synthesis',/Burning Mg is synthesis here\./],['s12','Zn + 2HCl -> ZnCl2 + H2','single replacement',/Zinc replaces hydrogen: single replacement\./],
    ['s12','2H2O2 -> 2H2O + O2','decomposition',/One reactant breaks apart: decomposition\./],['s12','C3H8 + 5O2 -> 3CO2 + 4H2O','combustion',/Which reaction is combustion\?.*Right\. Fuel and O₂ in, CO₂ and H₂O out\./],
    ['s12','CO2 + 4H2 -> CH4 + 2H2O',null,/CO₂ \+ 4H₂ → CH₄ \+ 2H₂O: every answer is no\./],
    ['s13','2Mg + O2 -> 2MgO','synthesis',/Synthesis A \+ B → AB 2Mg \+ O₂ → 2MgO/],['s13','CaCO3 -> CaO + CO2','decomposition',/Decomposition AB → A \+ B CaCO₃ → CaO \+ CO₂/],
    ['s13','Cl2 + 2KBr -> 2KCl + Br2','single replacement',/Single replacement A \+ BC → AC \+ B Cl₂ \+ 2KBr → 2KCl \+ Br₂/],['s13','AgNO3 + NaCl -> AgCl + NaNO3','double replacement',/Double replacement AB \+ CD → AD \+ CB AgNO₃ \+ NaCl → AgCl \+ NaNO₃/],
    ['s13','CH4 + 2O2 -> CO2 + 2H2O','combustion',/Combustion fuel \+ O₂ → CO₂ \+ H₂O CH₄ \+ 2O₂ → CO₂ \+ 2H₂O/],['s14','2Mg + O2 -> 2MgO','synthesis',/What type is 2Mg \+ O₂ → 2MgO\? Why\? Synthesis: two reactants make one product\./],
    ['s15','C3H8 + 5O2 -> 3CO2 + 4H2O','combustion',/Propane burns: C₃H₈ \+ O₂ → CO₂ \+ H₂O\./],['s16','2Al + 3CuO -> Al2O3 + 3Cu','single replacement',/Thermite can also use copper\(II\) oxide\./],
    ['s17','Zn + CuSO4 -> ZnSO4 + Cu','single replacement',/Zn \+ CuSO₄ → ZnSO₄ \+ Cu: zinc replaces copper\./],['s18','Fe2O3 + 2Al -> Al2O3 + 2Fe','single replacement',/So Al takes iron's place: single replacement\..*It is not combustion: no fuel reacts with O₂\./],
    ['s19','C2H5OH + 3O2 -> 2CO2 + 3H2O','combustion',/Ethanol burns: combustion\./],['s19','2KClO3 -> 2KCl + 3O2','decomposition',/KClO₃ → KCl \+ O₂: one reactant, so decomposition\./],
    ['s19','2Na + 2H2O -> 2NaOH + H2','single replacement',/Single replacement: 2Na \+ 2H₂O → 2NaOH \+ H₂/],['s19','Mg + 2HCl -> MgCl2 + H2','single replacement',/Yes, Mg is above H₂: Mg \+ 2HCl → MgCl₂ \+ H₂/],
    ['s21','Fe2O3 + 2Al -> Al2O3 + 2Fe','single replacement',/So thermite is single replacement\./],['s24','Fe2O3 + 2Al -> Al2O3 + 2Fe','single replacement',/The thermite reaction is a single replacement because aluminum takes iron's place\./]];
  const TY=TYPED.map(([sid,e,t,re])=>({sid,eq:uniEq(e),want:t,got:typeOf(e),seen:re.test(DT[sidx(sid)])}));
  ok(`every type label on the slides equals the five questions applied to its equation (${TY.length}: ${TY.map(x=>'slide '+sn(x.sid)+' '+x.eq+' '+(x.got||'none')).join('; ')})`,TY.every(x=>x.got===x.want&&x.seen),TY.filter(x=>x.got!==x.want||!x.seen));
  const CT=[];placed.forEach(({x,v})=>{const m=v.meta;if(m.eqAll&&(m.classified!==undefined||m.type!==undefined))CT.push({at:'slide '+(x.s+1)+' '+v.stage,eq:m.eqAll,type:m.type,classified:m.classified,want:typeOf(m.eqAll)})});
  const need=['H2(g) + Cl2(g) -> 2HCl(g)','2H2O2(aq) -> 2H2O(l) + O2(g)','Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)','Fe2O3(s) + 2Al(s) -> Al2O3(l) + 2Fe(l)'];
  ok(`every type the animations print or classify equals the five questions on their equation (${CT.length} placed stages; the scenes hcl, h2o2, halogen, silver, methane and thermite among them)`,CT.every(c=>(c.classified==null||c.classified===c.want)&&(c.type==null||c.type===c.want))&&need.every(e=>CT.some(c=>c.eq===e)),CT.filter(c=>(c.classified!=null&&c.classified!==c.want)||(c.type!=null&&c.type!==c.want)));
  ok('the five questions: hcl, Mg + O₂, Mg + N₂, N₂ + H₂ synthesis; h2o2, CaCO₃, KClO₃ decomposition; halogen, Zn + HCl, Na + H₂O, Mg + HCl, thermite, Zn + CuSO₄, Al + CuO single replacement; silver, CaCl₂ + Na₂CO₃ double replacement; methane, propane, ethanol combustion; CO₂ + 4H₂ → CH₄ + 2H₂O none',
    [['H2 + Cl2 -> 2HCl','synthesis'],['2Mg + O2 -> 2MgO','synthesis'],['3Mg + N2 -> Mg3N2','synthesis'],['N2 + 3H2 -> 2NH3','synthesis'],['2H2O2 -> 2H2O + O2','decomposition'],['CaCO3 -> CaO + CO2','decomposition'],['2KClO3 -> 2KCl + 3O2','decomposition'],
     ['Cl2 + 2KBr -> 2KCl + Br2','single replacement'],['Zn + 2HCl -> ZnCl2 + H2','single replacement'],['2Na + 2H2O -> 2NaOH + H2','single replacement'],['Mg + 2HCl -> MgCl2 + H2','single replacement'],['Fe2O3 + 2Al -> Al2O3 + 2Fe','single replacement'],
     ['Zn + CuSO4 -> ZnSO4 + Cu','single replacement'],['2Al + 3CuO -> Al2O3 + 3Cu','single replacement'],['AgNO3 + NaCl -> AgCl + NaNO3','double replacement'],['CaCl2 + Na2CO3 -> CaCO3 + 2NaCl','double replacement'],
     ['CH4 + 2O2 -> CO2 + 2H2O','combustion'],['C3H8 + 5O2 -> 3CO2 + 4H2O','combustion'],['C2H5OH + 3O2 -> 2CO2 + 3H2O','combustion'],['CO2 + 4H2 -> CH4 + 2H2O',null]].every(([e,t])=>typeOf(e)===t));
  /* 5. the activity series: every "will it react" claim on the deck against the reading's table; the series card */
  const CLAIMS=[['Zn','Cu',true,'s17',/Zn \+ CuSO₄ → ZnSO₄ \+ Cu: zinc replaces copper\./],['Cu','Zn',false,'s17',/Nothing happens\. The wire stays copper-colored\./],['Cu','Zn',false,'s24',/Copper is below zinc, so it cannot replace it\./],
    ['Fe','Cu',true,'s17',/Iron is above copper in the series\./],['Ag','Cu',false,'s17',/Silver is below copper, so it cannot replace it\./],['Au','Cu',false,'s17',/Gold is at the bottom\. It replaces no other metal\./],
    ['Mg','H2',true,'s19',/Yes, Mg is above H₂/],['Ag','H2',false,'s23',/Silver is below hydrogen in the series\. Only metals above hydrogen replace it in acid\. So no reaction happens\./],
    ['Zn','H2',true,'s09',/Zinc fizzes in hydrochloric acid\. The bubbles are hydrogen/],['Al','Fe',true,'s18',/Al is above Fe in the series\. So Al takes iron's place/],['Fe','Al',false,'s18',/A metal replaces only metals below it\./],
    ['Al','Fe',true,'s24',/aluminum is above iron\. So it can replace iron\./]];
  const CL=CLAIMS.map(([a,b,w,sid,re])=>({claim:a+(w?' replaces ':' does not replace ')+b,sid,series:above(a,b),seen:re.test(DT[sidx(sid)])}));
  ok(`every "will it react" claim agrees with the reading's series (${CL.map(c=>c.claim+' (slide '+sn(c.sid)+')').join('; ')}); Au is last`,CL.every((c,i)=>c.series===CLAIMS[i][2]&&c.seen)&&F.SER[F.SER.length-1]==='Au',CL.filter((c,i)=>c.series!==CLAIMS[i][2]||!c.seen));
  const SV=await page.evaluate(()=>({rows:[...document.querySelectorAll('#s17-tbl tr')].map(r=>[...r.querySelectorAll('.mt')].map(e=>e.textContent)),hr:[...document.querySelectorAll('#s17-tbl tr')].map(r=>r.classList.contains('hrule')),
    label:(document.querySelector('#s17-ser .sl')||{}).textContent,note:(document.querySelector('#s17-ser .snote')||{}).textContent}));
  ok(`slide 17 the series card: the label line "${SV.label}", the reading's table read across its four rows (${SV.rows.map(r=>r.join(', ')).join(' / ')}), a rule after H₂, the note "${SV.note}"`,
    eq(SV.rows,F.SERIES.map(r=>r.map(uni)))&&SV.label==='The activity series of metals, most reactive first'&&eq(SV.hr,[false,false,true,false])&&SV.rows[2][SV.rows[2].length-1]==='H₂'&&SV.note==='Metals before H₂ replace hydrogen in acids.',SV);
  const OUT=slideFR('s17').filter(x=>x.f>=5).map(x=>({f:x.f,outlined:x.outlined.map(o=>o.t),style:x.outlined.every(o=>o.c===x.ink&&o.w===3),words:(x.text.match(/\b(Zn|Fe) is above Cu\b/g)||[])}));
  const OW={5:[['Zn','Cu'],['Zn is above Cu']],6:[['Zn','Cu'],['Zn is above Cu']],7:[['Zn','Cu'],['Zn is above Cu']],8:[['Cu'],[]],9:[['Fe','Cu'],['Fe is above Cu']]};
  ok(`slide 17: the compared metals outlined --ink 3 px with their words (frames 5 to 7 Zn and Cu, "Zn is above Cu"; the check frame 8 only Cu, no words; the answer frame 9 Fe and Cu, "Fe is above Cu"), each "above" true in the series`,
    OUT.every(o=>eq(o.outlined.slice().sort(),OW[o.f][0].slice().sort())&&o.style&&eq(o.words,OW[o.f][1]))&&above('Zn','Cu')&&above('Fe','Cu'),OUT);
  /* 6. every equation printed on the slides (text and feedback): parsed; balanced and in lowest terms, or a skeleton the deck balances */
  const EQRE=/(?:\d*(?:[A-Z][a-z]?[₀-₉]*|\([A-Z][a-z]?[₀-₉]*\)[₀-₉]*)+(?:\((?:s|l|g|aq)\))? \+ )*\d*(?:[A-Z][a-z]?[₀-₉]*|\([A-Z][a-z]?[₀-₉]*\)[₀-₉]*)+(?:\((?:s|l|g|aq)\))? → \d*(?:[A-Z][a-z]?[₀-₉]*)+(?:\((?:s|l|g|aq)\))?(?: \+ \d*(?:[A-Z][a-z]?[₀-₉]*)+(?:\((?:s|l|g|aq)\))?)*/g;
  const SKEL=['C3H8 + O2 -> CO2 + H2O','Fe2O3 + Al -> Al2O3 + Fe','Al + CuO -> Al2O3 + Cu','C2H5OH + O2 -> CO2 + H2O','KClO3 -> KCl + O2','Na + H2O -> NaOH + H2','CaCl2 + Na2CO3 -> CaCO3 + NaCl','CH4 + O2 -> CO2 + H2O'];
  const EQS=[...new Set([].concat(...DT.map((t,i)=>[...t.matchAll(EQRE)].filter(m=>t.slice(Math.max(0,m.index-7),m.index)!=='fuel + ').map(m=>m[0]))))].map(e=>{const a=asc(e).replace(/\((?:s|l|g|aq)\)/g,'');let E=null,err=null;try{E=eqParse(a);E.L.concat(E.R).forEach(t=>{const p=parse(t.f);if(!Object.keys(p).length||Object.keys(p).some(s=>!/^[A-Z][a-z]?$/.test(s)))throw new Error('formula '+t.f)})}catch(x){err=x.message}
    return {e,a,err,bal:E?balanced(a):null,low:E?lowest(a):null,skel:SKEL.includes(a)}});
  ok(`every equation printed on the slides parses (${EQS.length} distinct) and is balanced in lowest terms, or is one of the ${SKEL.length} skeletons the deck balances (${SKEL.map(uniEq).join('; ')}), each unbalanced`,
    EQS.length>=25&&EQS.every(x=>!x.err&&(x.skel?x.bal===false:x.bal&&x.low))&&SKEL.every(s=>EQS.some(x=>x.a===s)),EQS.filter(x=>x.err||(x.skel?x.bal!==false:!(x.bal&&x.low))));
  /* every printed tally and sum, recounted */
  const TL=[['s15','C₃H₈ + 5O₂ → 3CO₂ + 4H₂O','C 3 and 3, H 8 and 8, O 10 and 10.'],['s19','C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O','C 2, H 6, O 7 on each side.']];
  const tl=([sid,e,txt])=>{const T=tally(asc(e),['C','H','O']);return (/on each side/.test(txt)?T.every(r=>r.l===r.r)&&T.map(r=>r.s+' '+r.l).join(', ')+' on each side.':T.map(r=>r.s+' '+r.l+' and '+r.r).join(', ')+'.')===txt&&DT[sidx(sid)].includes(txt)};
  const YD=[['2Na + 2H2O -> 2NaOH + H2',['Na','H','O']],['Mg + 2HCl -> MgCl2 + H2',['Mg','H','Cl']],['CaCl2 + Na2CO3 -> CaCO3 + 2NaCl',['Ca','Cl','Na','C','O']]];
  const ydt=YD.map(([e,o])=>uniEq(e)+' · '+tally(e,o).map(r=>r.s+' '+r.l+' | '+r.r).join(', '));
  ok(`the printed tallies recounted: slide 15 "C 3 and 3, H 8 and 8, O 10 and 10."; slide 19 "C 2, H 6, O 7 on each side." and the you-do answers (${ydt.join('; ')}); slide 16's answer "Al 2, Cu 3 and O 3 on each side"; slide 8's "Ca 1 | 1, C 1 | 1, O 3 | 3" (notes)`,
    TL.every(tl)&&ydt.every(t=>DT[18].includes(t))&&YD.every(([e])=>balanced(e)&&lowest(e))&&eq(tally('2Al + 3CuO -> Al2O3 + 3Cu',['Al','Cu','O']).map(r=>[r.l,r.r]),[[2,2],[3,3],[3,3]])&&DT[15].includes('Al 2, Cu 3 and O 3 on each side')
    &&eq(tally('CaCO3 -> CaO + CO2',['Ca','C','O']).map(r=>[r.l,r.r]),[[1,1],[1,1],[3,3]])&&notesOf(7).includes('Ca 1 | 1, C 1 | 1, O 3 | 3'),{TL:TL.map(tl),ydt});
  const O15=parse('CO2').O*3+parse('H2O').O*4,O19=parse('CO2').O*2+parse('H2O').O*3;
  ok(`the printed sums recomputed: slide 15 "O: 3 × 2 + 4 × 1 = 10" (${O15}, so 5O₂); slide 19 "O: 4 + 3 = 7, so write 3O₂." (${O19}; ethanol's 1 O: 7 − 1 = 6 = 3 × 2); slide 19 "O: 3 and 2 make 6" (2KClO₃: 6, 3O₂: 6)`,
    O15===10&&O15===5*2&&DT[14].includes('O: 3 × 2 + 4 × 1 = 10 on the right. Write 5O₂.')&&O19===7&&O19-parse('C2H5OH').O===3*2&&DT[18].includes('O: 4 + 3 = 7, so write 3O₂.')
    &&2*parse('KClO3').O===6&&3*parse('O2').O===6&&DT[18].includes('O: 3 and 2 make 6. Write 2KClO₃, 2KCl and 3O₂.'));
  /* 7. the hook: the counts in its chips (STAGES rows above) and no number on the slide but none */
  const s2=await page.evaluate(()=>{const c=document.getElementById('s02').cloneNode(true);c.querySelectorAll('.notes,script,svg').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ')});
  const s2c=[].concat(...slideFR('s02').map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts))));
  ok(`slide 2 the hook: no number on the slide's text, and the canvas's only numbers are the counts in its chips (${[...new Set(s2c)].join(' | ')})`,!/\d/.test(s2)&&s2c.every(t=>/^(\d (pairs?|alone)(, \d alone)?)( → \d (pairs?|alone)(, \d alone)?)?$/.test(t)),{dom:s2.match(/\d+/g),canvas:[...new Set(s2c)]});
  /* 8. a prediction before every visible animation outcome: the prompt's frame comes before the outcome's first frame and still shows an
     earlier stage; the prompt asks a question; nothing visible on its frame outside the prompt states the answer */
  const PR=[['s02','s02-l3','s02-sim','hook/cutin',['A cuts in','B is left alone','dances with C']],['s02','s02-l5','s02-sim','hook/swap',['A dances with D','C dances with B','A–D','B–C']],
    ['s07','s07-p1','s07-sim','hcl/break',['One product','HCl','2HCl']],['s08','s08-p1','s08-sim','h2o2/break',['Two products','2H₂O','O₂ molecule']],['s09','s09-p1','s09-sim','halogen/break',['Br₂','pair up']],
    ['s10','s10-p1','s10-sim','silver/break',['AgCl','solid']],['s11','s11-p1','s11-sim','methane/break',['CO₂','H₂O']],['s12','s12-p1','s12-sim','zn/no',['Question 4','single replacement','yes ✓']],
    ['s15','s15-p1','s15-sim','propane/C',['3CO₂','C: 3']],['s16','s16-p1','s16-sim','thermite/Al',['2Al','Al first']],['s17','s17-p0','s17-sim','zn/after',['copper coating','Copper coats','fades']],
    ['s17','s17-p3','s17-sim','cu/after',['no change','Nothing happens']],['s18','s18-p1','s18-sim','thermite/move',['Al₂O₃','takes the place','2Fe']]];
  const PT=await page.evaluate(ids=>Object.fromEntries(ids.map(i=>[i,(document.getElementById(i)||{textContent:''}).textContent.replace(/\s+/g,' ').trim()])),PR.map(p=>p[1]));
  for(const [sid,p,host,st,forb] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.show.includes(p)),hs=r=>r.hosts.find(h=>h.id===host)||{},sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(PT[p],'')].concat(...v.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels))).join(' | '),hit=forb.filter(w=>hay.includes(w));
    ok(`slide ${sn(sid)}: the prediction "${PT[p]}" (frame ${pf}) comes before ${st} (frame ${sf}); its frame shows ${pf>=0?(hs(v).shown?hs(v).stage:'no animation'):'?'} and none of ${forb.map(w=>'"'+w+'"').join(', ')} outside the prompt`,
      pf>=0&&sf>pf&&hs(v).stage!==st&&/\?$/.test(PT[p])&&!hit.length,{frames:R.map(r=>r.f+':'+(hs(r).stage||'-')),hit})}
  /* brief 02b item 3 (RULES 2: the footer cue never leaks an answer): while a prediction is open, from its prompt's frame to the frame
     before its answer, the cue (the next frame's label) names no outcome; the labels name the step ("answer", "questions 1 to 3",
     "question 4"). Each row: the slide, the prompt, the answer's first block, the outcome words no cue may hold (the cue without "Next ▶ ") */
  const CP=[['s02','s02-l3','s02-l4',/cut|\bC\b/],['s02','s02-l5','s02-l6',/\bD\b|dance|with/],['s07','s07-p1','s07-p4',/one product|HCl|\b2\b/i],
    ['s08','s08-p1','s08-p4',/two products|H₂O|O₂|water|oxygen/i],['s09','s09-p1','s09-p4',/Br₂|\bBr\b|bromine|pair/],['s10','s10-p1','s10-p4',/AgCl|solid/i],
    ['s11','s11-p1','s11-p4',/CO₂|H₂O|water|carbon dioxide/i],['s12','s12-p1','s12-p3',/\byes\b|\bno\b|single/i],['s15','s15-p1','s15-p2',/^(C|H|O)$|carbon/i],
    ['s16','s16-p1','s16-p2',/^(Al|Fe|O)$|alumin/i],['s17','s17-p0','s17-p1',/coat|copper|replace|fade/i],['s17','s17-p3','s17-p4',/nothing|no change|coat|stays/i],
    ['s18','s18-p1','s18-p2',/Al₂O₃|alumin|takes|replace|iron/i]];
  const CPS=[],cueLeak=[];for(const [sid,p,a,rx] of CP){const R=slideFR(sid),inc=(r,id)=>[].concat(r.show||[]).includes(id),pf=R.findIndex(r=>inc(r,p)),af=R.findIndex(r=>inc(r,a));
    if(pf<0||af<=pf){cueLeak.push(sid+' '+p+': prompt or answer frame missing');continue}
    const cs=R.slice(pf,af).map(r=>({f:r.f,c:r.cue.replace(/^Next ▶ /,'')}));CPS.push(sid+' f'+pf+' to f'+(af-1)+' "'+cs.map(x=>x.c).join('", "')+'"');
    cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2, brief 02b item 3; ${CP.length} predictions, the prompt's frame to the frame before its answer): ${CPS.join('; ')}`,!cueLeak.length,cueLeak);
  /* 9. the checks: wording as plan section 5 prints it; letters; subjects and answers; nothing before the check shows its answer; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], [id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>o.dataset.fb||''),
      lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null}))});
  const PLAN={'s04-q1':["Thermite makes liquid iron for a rail weld. What type of reaction is it?",["A fuel burning in oxygen","Aluminum taking iron's place","One substance breaking apart"],null,null,'col'],
    's04-q2':["A copper wire sits in zinc sulfate solution. What happens?",["Zinc coats the wire.","The wire fizzes.","Nothing happens."],null,null,'row'],
    's04-q3':["Ethanol burns completely in plenty of air. What forms?",["Carbon dioxide and water","Carbon monoxide and water","Carbon and hydrogen"],null,null,'col'],
    's06-check':["What type of reaction is CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl?",["Single replacement","Double replacement","Synthesis"],["Both reactants are compounds. No element stands alone.","Right. Ca²⁺ and Na⁺ trade partners.","Synthesis has one product. This reaction has two."],"B. Ca²⁺ and Na⁺ trade partners, and solid CaCO₃ forms.","row"],
    's07-check':["What type of reaction is N₂ + 3H₂ → 2NH₃?",["Synthesis","Decomposition","Single replacement"],["Right. Two reactants, one product.","Decomposition has one reactant. This one has two.","No element takes another's place. Two elements combine."],"A. Two reactants combine into one product.","row"],
    's08-check':["Heating limestone: CaCO₃ → CaO + CO₂. What type of reaction is it?",["Synthesis","Combustion","Decomposition"],["Synthesis makes one product. Here one reactant gives two.","No fuel burns in oxygen. Heat alone breaks it apart.","Right. One reactant, two simpler products."],"C. One reactant gives two simpler products.","row"],
    's09-check':["In 2Na + 2H₂O → 2NaOH + H₂, which element is replaced?",["Hydrogen","Sodium","Oxygen"],["Right. Hydrogen is set free as H₂.","Sodium does the replacing. It starts alone and ends in NaOH.","Oxygen stays in the OH group. Hydrogen ends up alone."],"A. Sodium takes one H's place in each water. H₂ is set free.","row"],
    's10-check':["How do you know the solid is a product?",["All double replacements make solids.","It is seen forming and marked (s).","Products are always solids."],["Many pairs of solutions make no solid. Unit 8 says which.","Right. A solid is seen, or marked (s).","Products can be solids, liquids, gases or dissolved."],"B. You see it, or (s) marks it.","col"],
    's11-check':["In the 2021 Texas freeze, indoor generators made carbon monoxide. Why?",["Complete combustion makes it.","Cold generators make it.","The fuel had too little oxygen."],["Complete combustion makes only CO₂ and H₂O.","The cause is too little oxygen, not the cold.","Right. Indoors, the oxygen runs low."],"C. Too little O₂: some carbon ends in CO.","col"],
    's12-check':["Which reaction is combustion?",["C₃H₈ + 5O₂ → 3CO₂ + 4H₂O","2H₂O₂ → 2H₂O + O₂","Zn + 2HCl → ZnCl₂ + H₂"],["Right. Fuel and O₂ in, CO₂ and H₂O out.","One reactant breaks apart: decomposition.","Zinc replaces hydrogen: single replacement."],"A. A fuel burns in O₂, giving CO₂ and H₂O.","col"],
    's15-check':["Balancing C₂H₅OH + O₂ → CO₂ + H₂O: which element goes last?",["Carbon","Oxygen","Hydrogen"],["Carbon comes first, as an element other than H and O.","Right. One coefficient on O₂ finishes the job.","Hydrogen comes second, before oxygen."],"B. O₂ holds only oxygen, so it goes last.","row"],
    's16-check':["Thermite can also use copper(II) oxide. Which coefficients balance Al + CuO → Al₂O₃ + Cu?",["2, 1, 1, 1","1, 3, 1, 3","2, 3, 1, 3"],["Count O: Al₂O₃ needs 3, so write 3CuO.","Count Al: Al₂O₃ holds 2 Al, so write 2Al.","Right. Al 2 = 2, Cu 3 = 3, O 3 = 3."],"C. 2Al + 3CuO → Al₂O₃ + 3Cu: Al 2, Cu 3 and O 3 on each side.","row"],
    's17-check':["Which metal can replace copper in copper(II) sulfate?",["Iron","Silver","Gold"],["Right. Fe is above Cu, so it replaces it.","Silver is below copper, so it cannot replace it.","Gold is at the bottom. It replaces no other metal."],"A. Iron is above copper in the series.","row"],
    's18-check':["Al takes O from iron(III) oxide. Why not the reverse?",["Iron is heavier.","Al is above Fe in the series.","Iron oxide melts more easily."],["Being heavier does not decide it. The series does.","Right. Al is above Fe, so it runs one way.","The heat comes from the reaction. The series decides the direction."],"B. A metal replaces only metals below it.","col"]};
  const RIGHT={s06:'B',s07:'A',s08:'C',s09:'A',s10:'B',s11:'C',s12:'A',s15:'B',s16:'C',s17:'A',s18:'B'};
  const CQbad=Object.entries(PLAN).filter(([id,[q,o,fb,a,lay]])=>{const c=CQ.find(x=>x.id===id);return !c||c.q!==q||!eq(c.opts,o)||(fb&&!eq(c.fb,fb))||(a&&c.ans!==a)||c.lay!==lay||!eq(c.letters,['A','B','C'])}).map(([id])=>id);
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).length<=14)));
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines and reason line exactly as plan section 5 prints them, letters A, B, C; options in one row where the plan says "one row" (slides 6, 7, 8, 9, 15, 16, 17; Predict now Q2: it fits, one row), stacked where it says "stacked" (slides 10, 11, 12, 18; Q1, Q3); feedback sentences of 14 words or fewer`,
    CQ.length===14&&!CQbad.length&&fbw,CQbad);
  const LT=Object.entries(RIGHT).map(([sid,L])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:''};return {sid,L,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABC'.indexOf(L)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12, 15 to 18; the plan's B, A, C, A, B, C, A, B, C, A, B), data-ok on that option only, its feedback line the "Right." line, the answer line starting with its letter`,
    LT.map(x=>x.right.join('')).join(', ')==='B, A, C, A, B, C, A, B, C, A, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  const CK={s06:['pattern/quiz','pattern/quizans',/AB \+ CD|double/i,/double replacement|trade partners/i,/Ca²⁺ and Na⁺ trade|solid CaCO₃ forms/],
    s07:['s1/eq','s1/ans',/reactant|product|synthesis/i,/synthesis|Two reactants combine/i,/Two reactants combine into one product/],
    s08:['lime/eq','lime/tally',/reactant|product|Atoms/,/decomposition|One reactant gives/i,/One reactant gives two simpler products/],
    s09:['sodium/eq','sodium/ans',/takes H's place|set free/,/takes one H's place|set free/,/takes one H's place|H₂ is set free/],
    s10:['silver/eqs','silver/solid',/^solid$/,/You see it, or \(s\) marks it/,/You see it, or \(s\) marks it/],
    s11:['co/subject','co/answer',/monoxide|too little|no color|No class activity/i,/Too little O₂|No class activity makes CO/,/Too little O₂: some carbon/],
    s12:['s3','s3/ans',/yes ✓|combustion/,/A fuel burns in O₂, giving/,/A fuel burns in O₂, giving CO₂ and H₂O/],
    s15:['ethanol/skeleton','ethanol/last',/last/i,/O₂ holds only oxygen|goes last|O last/,/so it goes last/],
    s16:['cuo/skeleton','cuo/balanced',/2Al|3CuO|3Cu/,/2Al \+ 3CuO|Al 2, Cu 3/,/2Al \+ 3CuO|Al 2, Cu 3/],
    s18:['thermite/eqs','thermite/eqs',/above|below/,/replaces only metals below|runs one way/,/A metal replaces only metals below it/]};
  for(const [sid,[q,a,cv,tx,pre]] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans')),host=sid+'-sim';
    const st=r=>(r.hosts.find(h=>h.id===host)||{}).stage,cvs=r=>[].concat(...r.hosts.filter(h=>h.shown).map(h=>h.labels.concat(h.texts))),Q=R[qf]||{},A=R[af]||{};
    ok(`slide ${sn(sid)} check frame ${qf}: the animation at ${q} (its subject), the answer line hidden, no option marked, no answer on the canvas (${cv.source}) or elsewhere on the slide (${tx.source})`,
      Q.checkShown&&st(Q)===q&&!Q.ans&&!Q.marked.length&&!cvs(Q).some(l=>cv.test(l))&&!tx.test(Q.outside),{stage:st(Q),ans:Q.ans,marked:Q.marked,canvas:cvs(Q).filter(l=>cv.test(l)),text:(Q.outside||'').match(tx)});
    ok(`slide ${sn(sid)} answer frame ${af}: the animation at ${a}, the answer line shown, option ${RIGHT[sid]} marked right and no other`,af===qf+1&&st(A)===a&&A.ans&&A.marked.length===1&&new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(A.marked[0]),{stage:st(A),ans:A.ans,marked:A.marked});
    const before=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer (${pre.source})`,qf>0&&!before.length,before.map(b=>b.f))}
  {const R=slideFR('s17'),qf=R.findIndex(r=>r.show.includes('s17-check')),af=R.findIndex(r=>r.show.includes('s17-ans')),Q=R[qf],A=R[af];
    ok(`slide 17 check frame ${qf}: the series card with only Cu outlined, no "above" words, the answer line hidden, no option marked; answer frame ${af}: Fe and Cu outlined, "Fe is above Cu", A marked right; no frame before the check shows "Fe is above Cu" or the answer line`,
      Q&&Q.checkShown&&eq(Q.outlined.map(o=>o.t),['Cu'])&&!/is above/.test(Q.text)&&!Q.ans&&!Q.marked.length&&A&&af===qf+1&&A.ans&&eq(A.marked,['s17-a opt right'])&&R.slice(0,qf).every(b=>!b.ans&&!b.marked.length&&!/Fe is above Cu|Iron is above copper/.test(b.text)),{Q:Q&&Q.outlined,A:A&&A.marked})}
  /* the cues: "Next ▶ check" before each check frame and "Next ▶ answer" before each answer frame; no cue names an answer */
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans'));return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABC'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.show.includes(sid+'-ans'));
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok(`the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option`,CUE.every(c=>c.q==='Next ▶ check'&&c.a==='Next ▶ answer')&&!leak.length,{cues:CUE.filter(c=>c.q!=='Next ▶ check'||c.a!=='Next ▶ answer'),leak});
  /* 10. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('.gapk').forEach(g=>g.replaceWith(g.textContent));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    return {s13h:all('#s13-tbl th'),s13:[...document.querySelectorAll('#s13-tbl tbody tr')].map(r=>[...r.querySelectorAll('td')].map(td=>X(td))),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14 .qrow .card'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:[...document.querySelectorAll('#s19-steps .steps li')].map(li=>[X(li.querySelector('.k')),X(li.querySelector('span:last-child'))]),s19i:[one('#s19-i .tag'),one('#s19-i>p:not(.tag)'),...all('#s19-i .isteps li')],
      s19w:[one('#s19-w .tag'),one('#s19-w p:not(.tag)'),one('#s19-w2 .tag'),one('#s19-w2 p:not(.tag)')],s19q:all('#s19-yd .yq'),s19a:all('#s19-yd .ya'),s19yq:one('#s19-yq .card'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+' .card.prompt'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-read'),one('#'+p+'-think'),one('#'+p+'-talk')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason'),q:one('#s24-p'+i+' .q')})),hands:one('#s24 .handsup'),
      dq24:one('#s24-B .dq p'),dq1:one('#s01 .dq p:not(.tag)')||one('#s01 .dq p'),dq3:one('#s03-dq p'),s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span, #s24-bank2>span'),s24c:all('#s24-check .crit li'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li','b'),
      es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),X(w.querySelector('.es')).replace(/^\(|\)$/g,''),X(w.querySelector('.m'))]),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const S13=[['Synthesis','A + B → AB','2Mg + O₂ → 2MgO'],['Decomposition','AB → A + B','CaCO₃ → CaO + CO₂'],['Single replacement','A + BC → AC + B','Cl₂ + 2KBr → 2KCl + Br₂'],['Double replacement','AB + CD → AD + CB','AgNO₃ + NaCl → AgCl + NaNO₃'],['Combustion','fuel + O₂ → CO₂ + H₂O','CH₄ + 2O₂ → CO₂ + 2H₂O']];
  const letters=s=>s.replace(/[^A-D]/g,'').split('').sort().join('');
  ok('slide 13 the summary: columns "Type", "Pattern", "Example"; the five rows as plan section 5 prints them; each example typed by the five questions as its row, balanced and in lowest terms; each letter pattern with the same letters on both sides; the thread line, the write frame and the bank',
    eq(T.s13h,['Type','Pattern','Example'])&&eq(T.s13,S13)&&S13.every(([t,p,e])=>typeOf(asc(e))===t.toLowerCase()&&balanced(asc(e))&&lowest(asc(e))&&(t==='Combustion'||letters(p.split(' → ')[0])===letters(p.split(' → ')[1])))
    &&T.thread==='Find the pattern, predict the products.'&&eq(T.s13f,['The pattern helps me predict products because ____. For example, ____.'])&&eq(T.s13b,['synthesis','decomposition','single replacement','double replacement','combustion','pattern','product']),{s13:T.s13,f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook."; the three questions and answers as plan section 5 prints them (2Mg + O₂ → 2MgO synthesis; methane-type fuels give CO₂ and H₂O; Ag⁺ ends with Cl⁻ in AgCl, Na⁺ with NO₃⁻)',
    T.s14p==='Answer in your notebook.'&&eq(T.s14q,['What type is 2Mg + O₂ → 2MgO? Why?','A fuel of C, H and O burns completely. What forms?','AgNO₃ + NaCl → AgCl + NaNO₃: which ions trade partners?'])
    &&eq(T.s14a,['Synthesis: two reactants make one product.','CO₂ and H₂O.','Ag⁺ and Na⁺: Ag⁺ ends with Cl⁻, Na⁺ with NO₃⁻.'])&&typeOf('2Mg + O2 -> 2MgO')==='synthesis'&&typeOf('AgNO3 + NaCl -> AgCl + NaNO3')==='double replacement',[T.s14p,T.s14q,T.s14a]);
  const TE=tally('C2H5OH + 3O2 -> 2CO2 + 3H2O',['C','H','O']);
  ok(`slide 19: the steps card, the I do (ethanol: 2CO₂, 3H₂O, O 4 + 3 = 7, C ${TE[0].l} = ${TE[0].r}, H ${TE[1].l} = ${TE[1].r}, O ${TE[2].l} = ${TE[2].r}) and the we do (2KClO₃ → 2KCl + 3O₂) as plan section 5 prints them`,
    eq(T.s19steps,[['Type','Name the type.'],['Formulas','Never change formulas.'],['Order','Other elements, then H, then O.'],['Series','Single replacement? Check the series.'],['Check','Smallest whole numbers. Count again.']])
    &&eq(T.s19i,['I do: ethanol','Ethanol burns: combustion.','C: write 2CO₂.','H: write 3H₂O.','O: 4 + 3 = 7, so write 3O₂.','C 2, H 6, O 7 on each side.'])
    &&eq(T.s19w,['We do: potassium chlorate','KClO₃ → KCl + O₂: one reactant, so decomposition.','We do: O','O: 3 and 2 make 6. Write 2KClO₃, 2KCl and 3O₂.'])
    &&parse('C2H5OH').C===2&&parse('C2H5OH').H===6&&TE.every(r=>r.mark==='=')&&lowest('C2H5OH + 3O2 -> 2CO2 + 3H2O')&&balanced('2KClO3 -> 2KCl + 3O2')&&lowest('2KClO3 -> 2KCl + 3O2'),[T.s19steps,T.s19i,T.s19w]);
  ok(`slide 19 you do: "You do: three tasks in your notebook."; the three rows as plan section 5 prints them; the answers recomputed with their tallies (${ydt.join('; ')}); Mg above H₂ in the series`,
    T.s19yq==='You do: three tasks in your notebook.'&&eq(T.s19q,['1. Name the type, then balance: Na + H₂O → NaOH + H₂.','2. Will it react? Mg + HCl. If yes, write and balance it.','3. Balance: CaCl₂ + Na₂CO₃ → CaCO₃ + NaCl.'])
    &&eq(T.s19a,['Single replacement: '+ydt[0],'Yes, Mg is above H₂: '+ydt[1],ydt[2]])&&above('Mg','H2'),[T.s19q,T.s19a]);
  const CPX=[{prompt:'A student says thermite is combustion because it burns so hot. Explain the error.',frames:['Combustion is a ____ burning in ____.','In thermite, ____ takes the place of ____.','So thermite is ____.'],bank:['fuel','O₂','aluminum','iron','single replacement'],
      crit:['combustion needs a fuel and O₂?','aluminum replaces iron?','single replacement?'],sample:'Combustion is a fuel burning in O₂. In thermite, aluminum takes the place of iron. So thermite is single replacement.',fill:[['fuel','O₂'],['aluminum','iron'],['single replacement']]},
    {prompt:'A student balances O first in CH₄ + O₂ → CO₂ + H₂O. Give a better order. Then balance it.',frames:['Balance ____, then ____, then ____ last.','O₂ holds only ____.','The balanced equation: ____.'],bank:['C','H','O','oxygen','CH₄ + 2O₂ → CO₂ + 2H₂O'],
      crit:['the order C, H, O?','why O goes last?','the balanced equation?'],sample:'Balance C, then H, then O last. O₂ holds only oxygen. CH₄ + 2O₂ → CO₂ + 2H₂O.',fill:[['C','H','O'],['oxygen'],['CH₄ + 2O₂ → CO₂ + 2H₂O']],bare:2},
    {prompt:'A student says silver will fizz in hydrochloric acid, like zinc. Explain the error.',frames:['Silver is ____ hydrogen in the series.','Only metals ____ hydrogen replace it in acid.','So ____.'],bank:['above','below','no reaction happens'],
      crit:['silver is below hydrogen?','only metals above hydrogen replace it?','no reaction?'],sample:'Silver is below hydrogen in the series. Only metals above hydrogen replace it in acid. So no reaction happens.',fill:[['below'],['above'],['no reaction happens']]}];
  CPX.forEach((x,i)=>{const c=T.cp[i],ph=c.phases;ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank, self-check and sample as plan section 5 prints them; the sample completes its own frames word for word${i===1?' (its third sentence the equation alone, the third frame\'s blank: plan revision 4); CH₄ + 2O₂ → CO₂ + 2H₂O balanced, lowest':''}${i===2?'; Ag below H₂ and Zn above it':''}`,
    c.prompt===x.prompt&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&eq(c.crit,x.crit)&&c.sample===x.sample&&x.frames.map((fr,k)=>k===x.bare?x.fill[k][0]+'.':fill(fr,x.fill[k])).join(' ')===x.sample&&ph[1]==='Think alone. Do not talk yet.'&&ph[2]==='Tell your partner your answer. Then listen.'
    &&(i!==1||balanced('CH4 + 2O2 -> CO2 + 2H2O')&&lowest('CH4 + 2O2 -> CO2 + 2H2O'))&&(i!==2||!above('Ag','H2')&&above('Zn','H2')),c)});
  ok('slide 24 the three predictions: B, C, A with plan section 5\'s reasons (answer 1 begins "In thermite,", brief 02b item 5); each is slide 4\'s question and its option at that letter; "Hands up if you predicted this."; Q2 against the series (Cu below Zn)',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B',"Aluminum taking iron's place",'In thermite, no fuel burns in O₂. It is single replacement.'],['C','Nothing happens.','Copper is below zinc, so it cannot replace it.'],['A','Carbon dioxide and water','With enough O₂, C ends in CO₂ and H in H₂O.']])
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.q===q.q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.'&&!above('Cu','Zn')&&typeOf('Fe2O3 + 2Al -> Al2O3 + 2Fe')==='single replacement',T.pred);
  const DQ='How can the pattern of a reaction help you predict its products?';
  ok('slide 24 the exit ticket: the driving question on screen (as slides 1 and 3); the reading\'s three starters, the bank, the self-check; the sample completes the starters word for word and its equation is balanced',
    T.dq24===DQ&&T.dq1===DQ&&T.dq3===DQ&&eq(T.s24f,['The thermite reaction is a single replacement because ____.','Knowing the type helps me predict the products. For example, ____.','The activity series tells me ____. I balanced the equation by ____.'])
    &&eq(T.s24b,['synthesis','decomposition','single replacement','double replacement','combustion','activity series','coefficient','pattern'])&&eq(T.s24c,['aluminum replacing iron?','one product predicted from a type?','aluminum above iron?','coefficients only?'])
    &&T.s24s.join(' ')===[fill(T.s24f[0],["aluminum takes iron's place"]),fill(T.s24f[1],['C, H and O fuels burn completely to CO₂ and H₂O']),fill(T.s24f[2],['aluminum is above iron. So it can replace iron','changing only coefficients: Fe₂O₃ + 2Al → Al₂O₃ + 2Fe'])].join(' ')
    &&balanced('Fe2O3 + 2Al -> Al2O3 + 2Fe')&&above('Al','Fe'),{dq:[T.dq1,T.dq3,T.dq24],f:T.s24f,s:T.s24s});
  const ICAN=['sort a reaction into one of five types by its pattern.','write and balance an equation of each type.','use the activity series to predict a single replacement.'];
  ok('slide 5 the three "I can" lines and slide 25 the same three targets with the review lines "slides 6 to 12", "slides 15 and 16", "slides 17 and 18"',eq(T.ican,ICAN)&&eq(T.t25,ICAN)&&eq(T.rev,['Review: slides 6 to 12','Review: slides 15 and 16','Review: slides 17 and 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards and "Next: Lesson 6.3 sorts reactions a second way: by what moves between the reactants."',eq(T.m26,[['Balance them','one skeleton of each type'],['Name the type','6 cases'],['Will it react','5 cases']])&&T.n26==='Next: Lesson 6.3 sorts reactions a second way: by what moves between the reactants.',[T.m26,T.n26]);
  const COG=[['synthesis reaction','reacción de síntesis','two or more reactants make one product'],['decomposition reaction','reacción de descomposición','one reactant breaks into simpler products'],['single-replacement reaction','reacción de sustitución simple','an element takes the place of another in a compound'],
    ['double-replacement reaction','reacción de doble sustitución','two compounds trade their positive ions'],['combustion reaction','reacción de combustión','a fuel burns in oxygen and gives off heat and light'],['activity series','serie de actividad','metals and hydrogen, ranked by how well they replace others'],
    ['reactivity','reactividad','how easily a substance reacts'],['displacement reaction','reacción de desplazamiento','Unit 3\'s word: a more reactive element takes a less reactive one\'s place']]   // brief 02b item 6;
  ok('slide 5 eight word cards: term, Spanish and meaning as plan section 5 prints them',eq(T.es,COG),T.es);
  const gl={};try{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-2.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2],es:m2[3]}}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-2.html) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,e])=>gl[t]&&gl[t].es===e)
    &&[['synthesis reaction',['two or more reactants','one product']],['decomposition reaction',['one reactant','simpler products']],['single-replacement reaction',['takes the place of another element','compound']],['double-replacement reaction',['positive ions','trade partners']],
      ['combustion reaction',['fuel reacts with oxygen','heat and light']],['activity series',['metals, with hydrogen','how readily they replace']],['reactivity',['How readily a substance']],['displacement reaction',['more reactive element','less reactive element']]].every(([t,ws])=>gl[t]&&ws.every(w=>gl[t].d.includes(w))),COG.map(([t])=>t+': '+(gl[t]&&gl[t].es)));
  ok('slide 5 the Unit 6 legend: exactly four entries, "particles (number)", "+ cation", "− anion", "atom (CPK color = element)", word for word as 6.1\'s',T.legend.join('|')==='#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  /* 11. the caption of B6 on exactly the frames that draw ions: the rxnTypes scenes halogen, silver and thermite (slides 9, 10, 18) */
  const ionFrame=x=>x.hosts.some(h=>h.shown&&h.sim==='rxnTypes'&&/^(halogen|silver|thermite)\/(start|break|move|form)$|^mgo\/form$/.test(h.stage||''));
  const CAPF=FR.map(x=>({k:x.sid+' f'+x.f,need:ionFrame(x),n:x.caps.length,px:x.caps.map(c=>c.px),inCanvas:x.caps.some(c=>c.inCanvas)}));
  const capBad=CAPF.filter(c=>c.need?!(c.n===1&&c.px.every(p=>p>=34)&&!c.inCanvas):c.n>0);
  ok(`B6: "Atom colors show the element, not the charge." outside the canvas, 34 px or more, once on exactly the ${CAPF.filter(c=>c.need).length} frames that draw ions (slide 7's mgo/form frames, brief 02a; the scene frames of slide 9 halogen, slide 10 silver and slide 18 thermite; their check frames show equations alone, brief 01a), on no other`,
    !capBad.length&&['s09','s10','s18'].every(s=>CAPF.some(c=>c.need&&c.k.startsWith(s))),capBad);
  /* 12. the safety badges of B7 on exactly their frames (DOM badges, or drawn on the canvas by railWeld and metalSwap), and no other */
  const SB={mg:'Teacher demonstration only: do not stare at the light.',fuel:'Fuels burn only in a lab burner or a teacher demonstration.',na:'Teacher demonstration only.',therm:'Thermite is never done by students: a simulation or a video.',
    co:'No class activity makes CO.',agno3:'Silver nitrate stains skin: gloves and eye protection.',sim:'Simulation only.'};
  const byStage=(sim,st)=>{if(sim==='railWeld')return ['therm'];if(sim==='metalSwap')return ['sim'];if(!st)return [];
    if(/^(silver|thermite)\/eqs$|^silver\/solid$|^co\/subject$/.test(st))return [];if(st==='co/answer')return ['co'];
    if(/^mgo\//.test(st))return ['mg'];if(/^(hcl|h2o2|halogen)\//.test(st))return ['sim'];if(/^silver\//.test(st))return ['agno3'];if(/^methane\//.test(st))return ['fuel'];if(/^sodium\//.test(st))return ['na'];
    if(/^(thermite|cuo)\//.test(st))return ['therm'];if(/^(propane|ethanol)\//.test(st))return ['fuel'];return []};
  const BV=FR.map(x=>{const w=new Set();x.hosts.filter(h=>h.shown).forEach(h=>byStage(h.sim,h.stage).forEach(k=>w.add(k)));if(x.sid==='s03')w.add('therm');   // burning magnesium: its badge on every frame that shows the mgo scene (s07 f5 to f8; brief 02b item 1)
    if(x.sid==='s19'&&x.f>=6)['fuel'].forEach(k=>w.delete(k));
    const canvas=[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)).filter(t=>Object.values(SB).includes(t));
    const got=x.badges.map(b=>b.t).concat(canvas).map(t=>Object.keys(SB).find(k=>SB[k]===t)||'? '+t);
    return {k:x.sid+' f'+x.f,want:[...w].sort(),got:[...new Set(got)].sort(),style:x.badges.every(b=>b.muted&&b.icon&&b.dashed&&b.px>=34)}});
  const Bbad=BV.filter(b=>!eq(b.want,b.got)||!b.style);
  ok(`B7: every frame shows exactly the badges of the reactions it shows (${BV.filter(b=>b.got.length).length} frames with a badge; ${Object.keys(SB).map(k=>k+' '+BV.filter(b=>b.got.includes(k)).length).join(', ')}); the DOM badges --muted, dashed, with an icon, 34 px or more; the canvas badges of the weld drawing, the beakers and slide 11's CO answer drawn by their animations; the check and answer frames of slides 10, 11 and 18 carry no DOM badge (plan revision 4 item 1)`,
    !Bbad.length&&Object.keys(SB).every(k=>BV.some(b=>b.got.includes(k))),Bbad);
  /* brief 02b item 1: the burning magnesium badge in the settled state of every mgo frame as the class reaches it, in both themes: walk's
     conditions (1920 × 1080, F5, motion on, PageDown, 1100 ms), sampled again at 3 s. A forward press with motion on can compact the card
     (the runtime measures while the entering card carries fadeUp's 18 px offset); the badge stays visible, inside its card and column */
  const MGP={};for(const theme of ['light','dark']){const o=await L.open({theme,browser});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    await o.page.evaluate(()=>Deck.go(6,4));await L.wait(o.page,3000);MGP[theme]=[];
    for(let f=5;f<=8;f++){await o.page.keyboard.press('PageDown');for(const ms of [1100,3000]){await L.wait(o.page,ms===1100?1100:1900);
      MGP[theme].push(await o.page.evaluate(([f,ms,t])=>{const st=Deck.state(),b=document.getElementById('s07-mgb'),c=document.getElementById('s07-mg'),col=document.getElementById('s07-side');
        const vis=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const cs=getComputedStyle(n);if(cs.display==='none'||cs.visibility!=='visible'||+cs.opacity<1)return false}return e.getClientRects().length>0};
        const R=e=>e.getBoundingClientRect(),inn=(a,o)=>a.left>=o.left-1&&a.right<=o.right+1&&a.top>=o.top-1&&a.bottom<=o.bottom+1;
        const shown=vis(b)&&inn(R(b),R(c))&&inn(R(b),R(col))&&b.textContent.trim()===t;
        return {at:'s'+(st.s+1)+'f'+st.f+' +'+ms+' ms',f:st.f,want:f,card:[...c.classList].filter(x=>/adone|cmp|act|lone/.test(x)).join('.')||'whole',shown}},[f,ms,SB.mg]))}}
    await o.page.close()}
  ok(`B7 (brief 02b item 1): the burning magnesium badge "${SB.mg}" visible, inside its card and the side column, on slide 7 f5 to f8 reached by PageDown at walk's conditions (1920 × 1080, F5, motion on), at 1100 ms and 3 s, in both themes (${['light','dark'].map(t=>t+': '+MGP[t].filter(m=>m.at.endsWith('1100 ms')).map(m=>'f'+m.f+' '+m.card).join(', ')).join('; ')})`,
    ['light','dark'].every(t=>MGP[t].length===8&&MGP[t].every(m=>m.f===m.want&&m.shown)),{light:MGP.light.filter(m=>!(m.f===m.want&&m.shown)),dark:MGP.dark.filter(m=>!(m.f===m.want&&m.shown))});
  /* brief 02c (the teacher's remark of 2026-12-15): slide 6's five patterns open at rest on their own frame and play only on the next
     press. Reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), in both themes: on each start frame (f2, f4, f6, f8,
     f10) at 150 ms (mid-fade), 1100 ms and 3 s every drawn tile at its reactant place, and at 1100 ms and 3 s the pattern line drawn and
     the picture equal to the play stage's at k = 0; on each play frame (f3, f5, f7, f9, f11) at 450 ms the tiles on their way (some tile
     at neither place), at 1100 ms and 3 s every tile at its product place; the play frames' label "the move" */
  const P6=['synth','decomp','single','double','comb'],P6L={synth:'A + B → AB',decomp:'AB → A + B',single:'A + BC → AC + B',double:'AB + CD → AD + CB',comb:'fuel + O₂ → CO₂ + H₂O'};
  const P6F=slideFR('s06').filter(x=>x.f>=2&&x.f<=11).map(x=>({f:x.f,stage:(x.hosts.find(h=>h.id==='s06-sim')||{}).stage,cue:x.cue,note:x.note}));
  ok(`slide 6 frames 2 to 11: each pattern's start stage, then its play stage on the next frame (${P6F.map(x=>'f'+x.f+' '+x.stage).join(', ')}); the start frames' cue "Next ▶ the move"; each play frame's note "The press plays the move: <its line>."`,
    P6F.length===10&&P6.every((p,i)=>P6F[2*i].stage==='pattern/'+p+'0'&&P6F[2*i+1].stage==='pattern/'+p&&P6F[2*i].cue==='Next ▶ the move'&&P6F[2*i+1].note==='The press plays the move: '+P6L[p]+'.'),P6F);
  const near6=(a,b)=>!!a&&!!b&&Math.abs(a.x-b.x)<=.5&&Math.abs(a.y-b.y)<=.5,atPl=(at,pl)=>!!pl&&(at||[]).length===Object.keys(pl).length&&(at||[]).every(q=>near6(q,pl[q.t]));
  const PP={};for(const theme of ['light','dark']){const o=await L.open({theme,browser});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    await o.page.evaluate(()=>Deck.go(5,1));await L.wait(o.page,3000);PP[theme]=[];
    for(let f=2;f<=11;f++){await o.page.keyboard.press('PageDown');let t=0;
      for(const ms of f%2?[450,1100,3000]:[150,1100,3000]){await L.wait(o.page,ms-t);t=ms;
        PP[theme].push(await o.page.evaluate(([f,ms])=>{const st=Deck.state(),m=Deck.sims['s06-sim'],me=m.meta(),d=me.drawn||{};
          return {f:st.f,want:f,ms,stage:m.get(),at:d.at||[],places:d.places||null,pattern:d.pattern||null,texts:me.texts||[],k0:me.k0&&me.k0.at}},[f,ms]))}}
    await o.page.close()}
  const P6bad=t=>PP[t].filter(r=>{const p=P6[Math.floor((r.want-2)/2)],start=r.want%2===0,line=P6L[p];if(r.f!==r.want||r.stage!=='pattern/'+p+(start?'0':''))return true;
    if(start)return !atPl(r.at,r.places&&r.places.L)||(r.ms>150&&(r.pattern!==line||!r.texts.includes(line)||!(r.k0&&r.k0.length===r.at.length&&r.k0.every((q,i)=>q.t===r.at[i].t&&near6(q,r.at[i])))));
    if(r.ms===450)return !r.places||!r.at.some(q=>!near6(q,r.places.L[q.t])&&!near6(q,r.places.R[q.t]));
    return !atPl(r.at,r.places&&r.places.R)||r.pattern!==line});
  ok(`slide 6 (brief 02c): reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), both themes: each start frame (f2, f4, f6, f8, f10) at rest, every tile at its reactant place at 150 ms, 1100 ms and 3 s, the pattern line drawn and the picture equal to the play stage's at k = 0; each play frame (f3, f5, f7, f9, f11) moving at 450 ms, every tile at its product place at 1100 ms and 3 s (${['light','dark'].map(t=>t+' '+PP[t].length+' samples').join('; ')})`,
    ['light','dark'].every(t=>PP[t].length===30&&!P6bad(t).length),{light:P6bad('light'),dark:P6bad('dark')});
  /* brief 02d (the teacher's remark of 2026-12-15, "Do the same for the slide 18 weld pour"): slide 18's weld opens at rest on f8 (clamp:
     the mold clamped around the gap, the crucible above, the band s18-roww shown without its caption so the weld's room does not change at
     the press) and the press plays the pour on f9 (the caption s18-pw arrives with it); f10 the Goldschmidt card. Reached by PageDown at the
     walk's conditions (1920 × 1080, F5, motion on), both themes: on f8 at 150 ms, 1100 ms and 3 s nothing pours (pourF 0; no stream, no iron
     in the gap, the charge unlit); on f9 at 450 ms the pour running (0 < pourF < 1, the stream drawn), at 1100 ms further on, at 3 s ended
     (pourF 1, the iron in the gap) */
  const W18=slideFR('s18').filter(x=>x.f>=7).map(x=>({f:x.f,stage:(x.hosts.find(h=>h.id==='s18-weld'&&h.shown)||{}).stage||null,cue:x.cue,note:x.note}));
  const W18N='Back to the weld: the iron forms as a liquid near 2500 °C and pours into the mold. Steel melts below that, so the rail ends fuse. The slag (aluminum oxide) floats on top and is chipped away.';
  ok(`slide 18 frames 8 to 10: the weld at rest, then the pour on the press (${W18.map(x=>'f'+x.f+' '+(x.stage||'-')).join(', ')}); f8's cue "Next ▶ pour" and its note ending "The press plays the pour."; f9 keeps the pour's note; 11 frames`,
    slideFR('s18').length===11&&W18.length===4&&W18[1].stage==='clamp'&&W18[2].stage==='pour'&&W18[3].stage==='pour'&&W18[1].cue==='Next ▶ pour'&&/^Back to the weld: the mold is clamped .*The press plays the pour\.$/.test(W18[1].note)&&W18[2].note===W18N,W18);
  const WP={};for(const theme of ['light','dark']){const o=await L.open({theme,browser});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    await o.page.evaluate(()=>Deck.go(17,7));await L.wait(o.page,3000);WP[theme]=[];
    for(const f of [8,9]){await o.page.keyboard.press('PageDown');let t=0;
      for(const ms of f===8?[150,1100,3000]:[450,1100,3000]){await L.wait(o.page,ms-t);t=ms;
        WP[theme].push(await o.page.evaluate(([f,ms])=>{const st=Deck.state(),m=Deck.sims['s18-weld'],me=m.meta(),on=id=>{const e=document.getElementById(id),cs=getComputedStyle(e);return e.classList.contains('on')&&cs.display!=='none'&&cs.visibility==='visible'};
          return {f:st.f,want:f,ms,stage:m.get(),pourF:me.pourF,room:me.room,parts:me.parts||[],band:on('s18-roww'),cap:on('s18-pw'),badge:me.badgeDrawn}},[f,ms]))}}
    await o.page.close()}
  const POURS=['molten iron in the gap','the stream of liquid iron','the lit charge glowing'];
  const W18bad=t=>WP[t].filter((r,i,a)=>{if(r.f!==r.want||r.room!=='band'||!r.band||!r.badge)return true;
    if(r.want===8)return r.stage!=='clamp'||r.cap||r.pourF!==0||r.parts.some(x=>POURS.includes(x))||!r.parts.includes('the powder');
    if(r.stage!=='pour'||!r.cap)return true;
    if(r.ms===450)return !(r.pourF>0&&r.pourF<1)||!r.parts.includes('the stream of liquid iron');
    if(r.ms===1100)return !(r.pourF>a[i-1].pourF);
    return r.pourF!==1||!r.parts.includes('molten iron in the gap')});
  ok(`slide 18 (brief 02d): reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), both themes: f8 (clamp) at rest at 150 ms, 1100 ms and 3 s, nothing pouring (no stream, no iron in the gap, the powder unlit), the caption not yet shown; f9 the pour running at 450 ms (${['light','dark'].map(t=>t+' '+((WP[t][3]||{}).pourF||0).toFixed(2)).join(', ')}), further at 1100 ms, the iron in at 3 s; the same room (band) and the status badge drawn on both (${['light','dark'].map(t=>t+' '+WP[t].length+' samples').join('; ')})`,
    ['light','dark'].every(t=>WP[t].length===6&&!W18bad(t).length),{light:W18bad('light'),dark:W18bad('dark')});
  /* brief 02b item 2: the mgo form caption, cut to the register (facts.js MGO_FORM_CUT, from the 6.1 reading's RX.mgo say[3]), on every
     frame that shows mgo/form; the teacher note of its first frame keeps the reading's full line */
  const MGF=FR.filter(x=>x.hosts.some(h=>h.shown&&h.stage==='mgo/form')).map(x=>({k:x.sid+' f'+x.f,t:[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts||[])).join(' ')}));
  const mgf6=FR.find(x=>x.sid==='s07'&&x.f===6);
  ok(`slide 7 mgo/form caption "${F.MGO_FORM_CUT}" (13 words) on ${MGF.map(m=>m.k).join(', ')}, never the 17-word line; s07 f6's note keeps the reading's "${F.MGO_FORM_READING}"`,
    MGF.length>=3&&MGF.every(m=>m.t.includes(F.MGO_FORM_CUT)&&!m.t.includes('as in the')&&!m.t.includes('crystal'))&&!!mgf6&&mgf6.note.includes(F.MGO_FORM_READING),MGF);
  /* 13. the notes (B11): the reading's safety lines in full on each reaction's first frame; the notes-only facts */
  const RD=fs.readFileSync(path.join(ROOT,'unit6/reading-6-2.html'),'utf8'),R1=fs.readFileSync(path.join(ROOT,'unit6/reading-6-1.html'),'utf8');
  const asides=[...RD.matchAll(/<aside class="key"><p class="label">Safety<\/p><p>([^<]+)<\/p><\/aside>/g)].map(m=>m[1].trim());
  const sents=[].concat(...asides.map(a=>a.split(/(?<=\.)\s+(?=[A-Z])/)));
  const mgS=sents.find(s=>/^Burning magnesium/.test(s)),fuS=sents.find(s=>/^Fuels are burned/.test(s)),thS=asides.find(s=>/^Thermite is never/.test(s));
  const naS=(/Sodium replaces hydrogen even in water, so fast that only a teacher demonstrates it\./.exec(RD)||[])[0],coS=(/This toxic gas has no color or smell, so no activity in this course produces it\./.exec(RD)||[])[0];
  const agS=([...R1.matchAll(/<b>Safety:<\/b> ([^<]+)<\/p>/g)].map(m=>m[1].trim()).find(s=>/silver nitrate/.test(s))||'');
  const SAFE=[['s03',thS],['s07',mgS],['s09',naS],['s10',agS],['s11',fuS],['s11',coS],['s15',fuS],['s16',thS],['s18',thS],['s19',fuS]];
  const lc=s=>(s||'').charAt(0).toLowerCase()+(s||'').slice(1),hasS=(i,s)=>{const t=notesOf(i);return !!s&&(t.includes(s)||t.includes(lc(s)))};
  const firstNote=(sid,s)=>{const i=sidx(sid);return NT[i].aside.includes(s)||NT[i].aside.includes(lc(s))||NT[i].frames.some(n=>n.includes(s)||n.includes(lc(s)))};
  ok(`the reading's safety lines in its full words in the notes of each reaction's slide (${SAFE.map(([sid,s])=>'slide '+sn(sid)+': '+(s||'?').slice(0,32)).join('; ')}); silver nitrate from the 6.1 reading (the 6.2 reading gives none)`,
    asides.length===2&&SAFE.every(([sid,s])=>s&&firstNote(sid,s)),SAFE.filter(([sid,s])=>!s||!firstNote(sid,s)).map(([sid])=>sid));
  ok('slide 9\'s notes add Unit 3\'s line "In class, these reactions are shown by video only."; the scale note ("sizes compare within") on the first frame of slides 9, 10 and 18 and in their slide notes',
    notesOf(8).includes('In class, these reactions are shown by video only.')&&['s09','s10','s18'].every(sid=>{const i=sidx(sid);return /sizes compare within/.test(NT[i].frames[0])&&/sizes compare within/.test(NT[i].aside)}));
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean),onSlide=re=>DT.map((t,i)=>re.test(t)?i+1:0).filter(Boolean);
  const el=where(/electron/i),on=onSlide(/electron/i);
  ok(`B11: electron transfer only in the notes of slides 9 and 18 (notes: ${el.join(', ')}; on screen: ${on.join(', ')||'none'})`,eq(el,[9,18])&&!on.length,{el,on});
  ok('B11: the other names (combination, single displacement, displacement reaction) in the notes of slides 6 and 9; "schematic" explained in slide 7\'s notes (where atoms go, not how they move)',
    /combination/.test(notesOf(5))&&/single-displacement|single displacement/.test(notesOf(5))&&/displacement reaction/i.test(notesOf(8))&&/single displacement/i.test(notesOf(8))&&/[Ss]chematic/.test(notesOf(6))&&/not the path they really take/.test(notesOf(6)));
  ok('B11: slide 18\'s notes give the Goldschmidt details, the slag and "no power supply"; slide 18 answers the driving question; the cover notes hold the long driving question, the order of lessons, the scale note, the sources and the clicker map',
    /Goldschmidt/.test(notesOf(17))&&/slag/.test(notesOf(17))&&/no power supply/.test(notesOf(17))&&/driving question/i.test(notesOf(17))&&/A crew clamps a mold/.test(notesOf(0))&&/sizes compare within one scene/.test(notesOf(0))&&/CK-12/.test(notesOf(0))&&/[Cc]licker/.test(notesOf(0))&&/6\.3/.test(notesOf(0)));
  /* 14. no "mol", "molar", "mass", "g" as a unit, "gram" or "Unit 5" anywhere the deck shows or says (brief 01a: "mass" banned too) */
  const MT=await page.evaluate(()=>({aria:[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')),titles:[document.title].concat(Deck.slides.map(S=>S.title||'')),labels:[...document.querySelectorAll('[data-label]')].map(e=>e.dataset.label),
    runsheet:(document.getElementById('runsheet')||{textContent:''}).textContent.replace(/[\s ]+/g,' ')}));
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BAN=/(?<!\p{L})(?:mol|moles?|molar|grams?|mass(?:es)?)(?!\p{L})|g\/mol|avogadro|unit\s*5|(?<![\p{L}\p{N}(/])g(?![\p{L}\p{N})/])/iu;
  const hits={slides:DT.map((t,i)=>BAN.test(t)?'slide '+(i+1)+': '+t.match(BAN)[0]:null).filter(Boolean),notes:NT.flatMap((n,i)=>[n.aside].concat(n.frames).filter(t=>BAN.test(t)).map(t=>'slide '+(i+1)+': '+t.match(BAN)[0])),
    canvas:canvasT.filter(x=>BAN.test(x.t)).map(x=>x.at+': '+x.t),aria:MT.aria.filter(t=>BAN.test(t)),titles:MT.titles.filter(t=>BAN.test(t)),labels:MT.labels.filter(t=>BAN.test(t)),runsheet:BAN.test(MT.runsheet)?[MT.runsheet.match(BAN)[0]]:[]};
  const RAW=fs.readFileSync(L.DECK,'utf8'),U5=[...RAW.matchAll(/unit\s*5/gi)].length;
  ok(`no "mol", "mole(s)", "molar", "mass", "g/mol", "gram(s)", "g" as a unit or "Unit 5" (case ignored) in the slides' text and feedback (${DT.length} slides), the canvas texts and zoom units of every frame (${canvasT.length}), the aria labels, the titles, the data labels, the notes or the run-sheet (${MT.runsheet.length} characters); no "Unit 5" anywhere in the built file`,
    Object.values(hits).every(v=>!v.length)&&!U5&&MT.runsheet.length>1000,hits);
  /* brief 02a item 4: every equation students see is on one line, or broken once, right after its arrow. HTML: gen_slides.py wraps each
     side in a no-wrap span (.eql ends with the arrow, .eqr); on every frame, in both themes, at the default size, every shown side renders
     on one line box and no shown arrow stands outside an .eql. Canvas: every drawn line with an arrow holds it inside or at its end; no
     drawn line starts with an arrow or a "+", or ends with a "+" (the painters split only after the arrow) */
  const EQW={};for(const theme of ['light','dark']){const o=await L.open({theme,browser});
    EQW[theme]=await o.page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const out={frames:0,sides:0,two:0,bad:[]};
      /* line boxes: the side's fragments (an inline side splits around an inline-block blank) merged where they share a vertical band */
      const lines=e=>{const R=[...e.getClientRects()].filter(r=>r.width>0||r.height>0).sort((a,b)=>a.top-b.top),L=[];R.forEach(r=>{const l=L.find(q=>r.top<q.b-2&&r.bottom>q.t+2);if(l){l.t=Math.min(l.t,r.top);l.b=Math.max(l.b,r.bottom)}else L.push({t:r.top,b:r.bottom})});return L.length};
      Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);out.frames++;const at=S.id+' f'+f;
        S.el.querySelectorAll('.eql,.eqr').forEach(e=>{if(!vis(e))return;out.sides++;const n=lines(e);if(n!==1)out.bad.push(at+' '+e.className+' "'+e.textContent+'" on '+n+' lines')});
        S.el.querySelectorAll('.eql').forEach(e=>{const r=e.nextElementSibling;if(!vis(e)||!r||!r.classList.contains('eqr'))return;if(r.getBoundingClientRect().top>e.getBoundingClientRect().bottom-2)out.two++});
        const w=document.createTreeWalker(S.el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(!n.textContent.includes('→')||p.closest('svg,script,.notes,canvas'))continue;if(!vis(p))continue;
          if(!p.closest('.eql'))out.bad.push(at+' an arrow outside a no-wrap side: "'+n.textContent.trim().slice(0,60)+'"')}}));
      return out});await o.page.close()}
  const EQC=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>(h.texts||[]).forEach(t=>{if(/→| \+ /.test(t))EQC.push({at:x.sid+' f'+x.f+' '+h.id,t})})));
  const EQCB=EQC.filter(c=>/^\s*(→|\+ )/.test(c.t)||/ \+\s*$/.test(c.t));   // a charge badge ("2+") is no equation line
  ok(`every equation on one line or broken once, right after its arrow: the HTML sides in no-wrap spans on every frame in both themes at 1920 × 1080 (${['light','dark'].map(t=>t+' '+EQW[t].frames+' frames, '+EQW[t].sides+' sides shown, '+EQW[t].two+' broken after the arrow').join('; ')}); the canvas lines with an arrow or a " + " (${EQC.length}, ${EQC.filter(c=>/→$/.test(c.t.trim())).length} ending at the arrow) never start with either or end with a "+" (brief 02a item 4)`,
    ['light','dark'].every(t=>EQW[t].frames===FR.length&&EQW[t].sides>=100&&!EQW[t].bad.length)&&!EQCB.length,{light:EQW.light.bad,dark:EQW.dark.bad,canvas:EQCB});
  /* the orchestrator's rulings for brief 02a, in both themes, on every frame that shows the scene (the main pass is the default theme):
     methane (item 5): at every key where CH₄ is whole, no H centre inside the C disc, every H 0.76 of its disc or more (facts.js
     CH4_FLOOR) and all of its symbol; badge clearance (slide 9): in halogen, silver and mgo every badge 24 px or more from every sphere
     outside its own ion (facts.js badgeClear) */
  const SF2=[...new Set(scenesAt.filter(q=>['methane','halogen','silver','mgo'].includes(q.scene)).map(q=>q.key.match(/^slide (\d+) frame (\d+)/).slice(1).join(' ')))].map(t=>t.split(' ').map(Number));
  const CH4={},BCL={};for(const theme of ['light','dark']){const o=await L.open({theme,browser,reduced:true,init:instrument});await o.page.evaluate(F.PANEL62);
    const got=await o.page.evaluate(SF=>SF.map(([s,f])=>{Deck.go(s-1,f);const S=Deck.slides[s-1];return [...S.el.querySelectorAll('.sim[data-sim]')].filter(h=>h.getClientRects().length>0&&getComputedStyle(h).visibility==='visible').map(h=>{const m=Deck.sims[h.id],me=m.meta(),B=m.host.__boxes||{shapes:[]};
      return {at:S.id+' f'+f,sc:me.scene||null,discs:B.shapes.filter(q=>q.kind==='badge').map(q=>q.disc)}}).filter(x=>x.sc&&x.sc.placed)}).flat(),SF2);
    CH4[theme]=got.filter(g=>g.sc.scene==='methane').map(g=>Object.assign({at:g.at,key:g.sc.key},F.ch4Check(g.sc))).filter(c=>c.h);
    BCL[theme]=[].concat(...got.filter(g=>['halogen','silver','mgo'].includes(g.sc.scene)).map(g=>F.badgeClear(g.sc,g.discs).map(b=>Object.assign({at:g.at,scene:g.sc.scene,key:g.sc.key},b))));
    await o.page.close()}
  const ch4min=t=>CH4[t].length?Math.min(...[].concat(...CH4[t].map(c=>c.h.map(h=>h.disc)))):null,ch4far=t=>CH4[t].length?Math.min(...[].concat(...CH4[t].map(c=>c.h.map(h=>h.fromC-h.cR)))):null;
  ok(`methane (brief 02a item 5, the orchestrator's ruling): at every frame where CH₄ is whole (${['light','dark'].map(t=>t+' '+CH4[t].length+' frames, keys '+[...new Set(CH4[t].map(c=>c.key))].join('/')).join('; ')}), no H centre inside the C disc (the closest ${ch4far('light').toFixed(1)} px outside its edge), every H ${F.CH4_FLOOR} of its disc or more (smallest ${ch4min('light')} light, ${ch4min('dark')} dark) and all of its symbol`,
    ['light','dark'].every(t=>CH4[t].length>=1&&CH4[t].every(c=>!c.bad.length)),{light:CH4.light.filter(c=>c.bad.length),dark:CH4.dark.filter(c=>c.bad.length)});
  const bmin=(t,n)=>{const b=BCL[t].filter(x=>x.scene===n);if(!b.length)return 'none';const w=b.reduce((a,c)=>c.clear<a.clear?c:a);return w.clear+' px ('+w.badge+' to '+w.nearest+', '+w.at+')'};
  ok(`badge clearance: in halogen, silver and mgo every charge badge ${F.BADGE_CLEAR} px or more from every sphere outside its own ion, on every frame in both themes (${['light','dark'].map(t=>t+' '+BCL[t].length+' badges').join('; ')}; smallest: ${['halogen','silver','mgo'].map(n=>n+' '+bmin('light',n)).join('; ')})`,
    ['light','dark'].every(t=>BCL[t].length>=40&&BCL[t].every(b=>b.pass)),{light:BCL.light.filter(b=>!b.pass),dark:BCL.dark.filter(b=>!b.pass)});
  /* 15. ids, hosts, periods, checks, timers, ellipsis */
  ok('slides s01 to s26, hosts s<NN>-sim (and slide 18\'s weld drawing s18-weld over its scene)',eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.hosts.every(h=>/^s\d\d-sim$/.test(h)||h==='s18-weld'),T.hosts);
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===2);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; data-period 1 on slides 1 to 13, 2 on 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=13?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  const TM=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={'s03':[60],'s13':[90],'s14':[90],'s19':[240],'s21':[30,60,90],'s22':[30,60,90],'s23':[30,60,90],'s24':[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  ok(`timers: ${TM.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TM.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TM.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TM.every(x=>x.t*60>=x.s-1e-9),TM);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem62-deck.json',{res,press6:PP,press18:WP,eqLines:{html:EQW,canvas:EQC},ch4:CH4,badgeClear:BCL,badgeGaps:BGD,between:BTW,units:UQ,scenes:scenesAt.map(q=>({key:q.key,scene:q.scene,k:q.k,scale:q.scale,size:q.size,gap:q.gap,minDisc:q.minDisc,minInk:q.minInk})),scales:SC,floorExc:EXC,waters:WD,typed:TY,canvasTypes:CT,claims:CL,equations:EQS,badges:BV,captions:CAPF});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem62 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
