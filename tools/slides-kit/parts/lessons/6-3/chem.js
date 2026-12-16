// Chemistry audit of Lesson 6.3 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from the
// reading's own data (unit6/reading-6-3.html: MOLS, IONS, RX, POLY, BEAKERS, the class sorter's SORT, OXF, OXE, the glossary) with its own
// parser and its own re-implementation of the reading's oxidation-number rules. On every frame that shows an animation: labels 36 px,
// shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room, every scene against the
// reading. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own
// stages (by slide id and stage). Over the deck: every sphere at 85% of its disc (but for facts.js FLOOR_EXC), every water mirrored, one
// scale per scene, every charge badge its own particle's, the ionic units, the badge clearance, the e⁻ chips and the H⁺ label clear;
// every oxidation number on the slides equal to the rules applied in order and to the reading's own U2.rxn.ox (run in the reading's
// page), no fraction or average shown; every sum and check line's arithmetic; every change line and its direction; every kind label
// equal to the class sorter's label, "redox" exactly where some number changes; every equation printed balanced in lowest terms; the
// hook's drawing and no number; a prediction before every animation outcome and no cue naming it; the check frames show their subjects
// and no answer, the answer frames their answers, the letters C, A, B, A, C, B, A, C, B, A, B and Predict now A, C, B; the checks'
// wording as plan section 5 prints it (with the report's cuts); the text facts of slides 13, 14, 19, 21 to 25; the cognates and
// meanings of slide 5 against the reading's glossary; the caption of B6 and the badges of B7 on exactly their frames; the notes of B11;
// every animation that enters a frame opens at rest (motion on); no "mol", "molar", "mass", "gram" or "Unit 5" anywhere the deck shows or
// says; the period split and the check count against the registry; the timers; no ellipsis; no console errors.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,parse,eqParse,tally,balanced,lowest,uni,oxNumbers,oxChanges,ftext,kindOf,KIND_WORD}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
/* an equation as printed ("2Mg + O₂ → 2MgO") to the parser's form ("2Mg + O2 -> 2MgO") */
const SUBS='₀₁₂₃₄₅₆₇₈₉',asc=t=>t.replace(/[₀-₉]/g,d=>SUBS.indexOf(d)).replace(/\s*→\s*/,' -> ');
const uniEq=e=>e.replace(/ -> /,' → ').replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+uni(d));
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL63);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body (subscripts and
     superscripts as characters; notes and icons out), the visible text outside the check card, the badges and captions, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉⁰-⁹⁺⁻])/g,'$1').trim()};
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el,muted=hex(getComputedStyle(document.documentElement).getPropertyValue('--muted').trim());
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=m.host.__boxes||{labels:[],shapes:[]},me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,pic:h.classList.contains('pic'),meta:me,minFont:m.minFont,out:m.outText,
            units:(m.units&&m.units()||[]).map(u=>u.label||''),discs:B.shapes.filter(q=>q.kind==='badge').map(q=>q.disc),
            labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.map(q=>({kind:q.kind,x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1})),texts:me.texts||[],panel:window.__panel63(h.id)}});
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>({t:b.textContent.replace(/\s+/g,' ').trim(),muted:hex(getComputedStyle(b).color)===muted,icon:!!b.querySelector('svg'),dashed:getComputedStyle(b).borderTopStyle==='dashed',px:parseFloat(getComputedStyle(b).fontSize)}));
        const caps=[...S.el.querySelectorAll('p,span,div')].filter(e=>e.children.length===0&&e.textContent.trim()==='Atom colors show the element, not the charge.'&&vis(e)).map(e=>({px:parseFloat(getComputedStyle(e).fontSize),inCanvas:!!e.closest('canvas')}));
        const ans=document.getElementById(S.id+'-ans');
        out.push({sid:S.id,s,f,show:[].concat(fr.show||[]),timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),badges,caps,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const frame=(sid,f)=>FR.find(x=>x.sid===sid&&x.f===f),slideFR=sid=>FR.filter(x=>x.sid===sid);
  /* the deck's whole text per slide: every block, shown or not, with the feedback lines; and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s ]+/g,' ').trim(),frames:S.frames.map(fr=>fr.note||'')})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],scenesAt=[],AT={},TALONE=[];
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,key=`slide ${x.s+1} frame ${x.f} (${v.sim} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(m.minShape==null?!!(m.scene&&m.scene.placed):!(m.minShape>=60))bad.push('shape '+m.minShape+' px');   // text only: a scene's equation and tally beside a side column, or its tally alone beside a picture
      /* the exception for a scene under a shown oxNum picture (slides 15 frame 6 and 17 frame 5, review 01 F2): the picture writes the
         equation, so the scene's band room draws the tally alone with its label "Atoms (left | right)", and no equation */
      if(v.sim==='rxnScenes'&&m.covered&&(m.texts||[]).length){const tx=m.texts,lab=tx.includes('Atoms (left | right)')||tx.includes('Atoms')&&tx.includes('(left | right)');
        TALONE.push({at:x.sid+' f'+x.f,stage:v.stage,eq:m.eq,texts:tx});if(m.eq||tx.some(t=>/→/.test(t))||!lab||!(m.tally||[]).every(r=>tx.includes(r.l+' | '+r.r)))bad.push('the band room draws '+JSON.stringify(tx))}
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
      if(m.scene&&m.scene.placed){const e=F.sceneCheck(m.scene,m.scene.scene,m.scene.key);if(e.length)bad.push(m.scene.scene+' '+m.scene.key+': '+e.join('; '));
        scenesAt.push({key,sc:m.scene,discs:v.discs,labels:v.labels,shapes:v.shapes,scene:m.scene.scene,k:m.scene.key,scale:m.scene.scale,px:m.scene.atoms.map(a=>a.px),shares:m.scene.shares,waters:m.scene.waters,size:m.scene.size,charge:m.charge})}
      if(!AT[x.sid+':'+v.id+':'+v.stage])AT[x.sid+':'+v.id+':'+v.stage]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${m.room})${m.scene&&m.scene.placed?', the '+m.scene.scene+' scene at its '+m.scene.key+' key as the reading places it':''}`,!bad.length,bad)}}
  const COVERS=['s03 f7','s03 f8','s06 f0','s06 f1','s06 f6','s08 f0','s08 f1','s09 f7','s09 f8','s10 f0','s10 f1','s10 f2','s10 f3','s11 f0','s15 f0','s15 f8','s15 f9','s18 f0','s18 f9','s18 f10'];
  ok(`the scene under a shown oxNum picture draws its tally alone, labelled, and no equation, on exactly slide 15 frame 6 and slide 17 frame 5 (${TALONE.map(t=>t.at+' '+t.stage+': '+t.texts.join(' ')).join('; ')})`,
    eq(TALONE.map(t=>t.at),['s15 f6','s17 f5'])&&TALONE.every(t=>!t.eq&&!t.texts.some(w=>/→/.test(w))),TALONE);
  /* review 01a judgment call 5 (brief 02 item 1): on slide 15 frame 6 and slide 17 frame 5 the tally keeps the place the frame before gave
     it (slide 15 frame 5, slide 17 frame 4), so only the equation leaves; the box of its zoom unit "the tally", in canvas px, within 1 px */
  const TK=await page.evaluate(()=>{const box=(s,f)=>{Deck.go(s-1,f);const S=Deck.slides[s-1].el,sr=S.getBoundingClientRect(),k=sr.width/1600;
      const h=[...S.querySelectorAll('.sim[data-sim="rxnScenes"]')].find(e=>e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible');if(!h)return {at:'s'+s+' f'+f,box:null};
      const m=Deck.sims[h.id],u=(m.units()||[]).find(u=>u.label==='the tally'),r=h.getBoundingClientRect();if(!u)return {at:'s'+s+' f'+f,stage:m.get(),box:null};
      const x=(r.left-sr.left)/k+u.x,y=(r.top-sr.top)/k+u.y;return {at:'s'+s+' f'+f,stage:m.get(),box:[x,y,x+u.w,y+u.h].map(v=>Math.round(v*10)/10)}};
    return [[15,5],[15,6],[17,4],[17,5]].map(([s,f])=>box(s,f))});
  const sameBox=(a,b)=>!!a.box&&!!b.box&&a.box.every((v,i)=>Math.abs(v-b.box[i])<=1);
  ok(`the tally keeps its place when the equation leaves (review 01a call 5): its box on slide 15 frame 6 equals frame 5's, and on slide 17 frame 5 frame 4's, within 1 px (${TK.map(t=>t.at+' '+(t.stage||'')+' '+(t.box?'['+t.box.join(', ')+']':'no tally unit')).join('; ')})`,
    sameBox(TK[0],TK[1])&&sameBox(TK[2],TK[3]),TK);
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are the rule, prompt and check covers (${covers.join(', ')})`,frames>=100&&eq(covers,COVERS),{frames,covers});
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide and host that shows the stage) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f}: ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===85,unplaced);
  /* 3. the scenes over the deck: floors, waters, one scale per scene, the badges, the ionic units, the marks at rest */
  const low=scenesAt.filter(q=>F.floorFails(q.scene,q.k,q.shares).length).map(q=>q.key+' '+JSON.stringify(F.floorFails(q.scene,q.k,q.shares)));
  const EXC=F.FLOOR_EXC.map(e=>{const at=scenesAt.filter(q=>q.scene===e.scene&&q.k===e.key).map(q=>(q.shares||[]).find(a=>a.atom===e.atom)).filter(Boolean);
    return {scene:e.scene,key:e.key,atom:e.atom,floor:e.disc,frames:at.length,disc:at.length?Math.min(...at.map(a=>a.disc)):null,ink:at.length?Math.min(...at.map(a=>a.ink)):null}});
  ok(`every sphere on the deck shows 85% or more of its disc and all of its symbol on every scene frame (${scenesAt.length}), but for the named floor of facts.js FLOOR_EXC (${EXC.map(e=>e.scene+' '+e.key+' '+e.atom+' '+e.disc+' of its disc, floor '+e.floor+', on '+e.frames+' frames').join('; ')})`,
    scenesAt.length>=20&&!low.length&&EXC.every(e=>e.frames>0&&e.disc>=e.floor&&e.ink>=1),low);
  const BGD=[].concat(...scenesAt.map(q=>F.badgeGaps(q.sc,q.discs).map(b=>Object.assign({at:q.key,scene:q.scene,key:q.k,drawn:q.discs.length,want:(q.sc.badges||[]).length},b))));
  const bgBad=BGD.filter(b=>!b.pass).map(b=>b.at+' '+b.id+': own gap '+b.own+' px, '+b.other+' px to '+b.nearest).concat(BGD.filter(b=>b.drawn!==b.want).map(b=>b.at+': '+b.drawn+' badges drawn, '+b.want+' reported'));
  ok(`every charge badge on every scene frame (${BGD.length} badges on ${new Set(BGD.map(b=>b.at)).size} frames) reads as its own particle's: its gap to its own particle at most one third of its gap to any other sphere (largest ratio ${Math.max(0,...BGD.map(b=>b.ratio||0))})`,
    !bgBad.length&&BGD.length>=40,bgBad);
  const UQ=scenesAt.filter(q=>['halogen','silver','mgo'].includes(q.scene)).map(q=>{const b=F.unitCheck(q.sc,q.discs,q.scene,q.k);return {at:q.key,scene:q.scene,key:q.k,bad:b.slice(),units:b.units,clear:F.badgeClear(q.sc,q.discs)}});
  ok(`each ionic compound reads as one unit on every frame of halogen, silver and mgo (${UQ.length} frames, ${[].concat(...UQ.map(u=>u.units||[])).length} units): 6.2's pairs, each badge on top of its own ion and touching it, a unit's badges level, the gap inside a unit smaller than every gap to another particle`,
    UQ.length>=12&&['start','break','move','form'].every(k=>UQ.some(u=>u.scene==='halogen'&&u.key===k)&&UQ.some(u=>u.scene==='silver'&&u.key===k))&&UQ.every(u=>!u.bad.length),UQ.filter(u=>u.bad.length).map(u=>u.at+': '+u.bad.join('; ')));
  const BCW=[].concat(...UQ.map(u=>u.clear.map(b=>Object.assign({at:u.at},b))));
  ok(`badge clearance on every frame of halogen, silver and mgo (${BCW.length} badges): every badge ${F.BADGE_CLEAR} px or more from every sphere outside its own ion (smallest ${Math.min(...BCW.map(b=>b.clear))} px)`,BCW.length>=30&&BCW.every(b=>b.pass),BCW.filter(b=>!b.pass));
  const WD=[].concat(...scenesAt.map(q=>(q.waters||[]).map(w=>({where:q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water on the deck mirrored about its bisector (2 px, 2°): ${WD.length} waters on ${new Set(WD.map(w=>w.where)).size} frames (largest ${Math.max(0,...WD.map(w=>w.dl))} px, ${Math.max(0,...WD.map(w=>w.da))}°)`,WD.length>=1&&WD.every(w=>w.dl<=2&&w.da<=2),WD.filter(w=>w.dl>2||w.da>2));
  const SC=F.SCENES.map(n=>{const q=scenesAt.filter(r=>r.scene===n),want=F.sceneWant(n);
    return {scene:n,scales:[...new Set(q.map(r=>r.scale))],frames:q.length,smallest:Math.min(...[].concat(...q.map(r=>r.px))),floor:Math.round(60/(2*Math.min(...Object.values(want.atoms).map(a=>Math.min(a.pm0,a.pm3||a.pm0))))*1000)/1000}});
  ok(`one scale per scene on every frame: ${SC.map(s=>s.scene+' '+s.scales.join('/')+' ('+s.frames+' frames, smallest sphere '+s.smallest+' px, floor '+s.floor+')').join('; ')}`,
    SC.every(s=>s.frames>0&&s.scales.length===1&&s.scales[0]===F.SCN[s.scene].k&&s.smallest>=60&&s.scales[0]>=s.floor-1e-9&&s.scales[0]<=F.K3),SC);
  /* the e⁻ chips at rest and the H⁺ label: 12 px or more from every sphere and every other label on every frame that shows them at rest */
  const rectCirc=(b,c)=>{const dx=Math.max(b.x0-c.x,0,c.x-b.x1),dy=Math.max(b.y0-c.y,0,c.y-b.y1);return Math.hypot(dx,dy)-c.r};
  const rectRect=(a,b)=>Math.max(a.x0-b.x1,b.x0-a.x1,a.y0-b.y1,b.y0-a.y1);
  const MK=[];scenesAt.forEach(q=>{const sc=q.sc,o=sc.placed||{ox:0,oy:0},S=sc.atoms.map(a=>{const p=F.proj(a.pos,sc.view,sc.scale);return {name:a.name+' '+a.el,x:o.ox+p[0],y:o.oy+p[1],r:a.px/2}});
    q.labels.filter(l=>l.text==='e⁻'||l.text==='H⁺').forEach(l=>{const box=l.text==='e⁻'?(q.shapes.filter(s=>s.kind==='rrect'&&s.x0<=l.x0&&s.x1>=l.x1&&s.y0<=l.y0&&s.y1>=l.y1).sort((a,b)=>(a.x1-a.x0)-(b.x1-b.x0))[0]||l):l;
      const sp=S.map(s=>({n:s.name,d:rectCirc(box,s)})).sort((a,b)=>a.d-b.d)[0],ot=q.labels.filter(x=>x!==l&&!(x.x0>=box.x0&&x.x1<=box.x1&&x.y0>=box.y0&&x.y1<=box.y1)).map(x=>({n:x.text,d:rectRect(box,x)})).sort((a,b)=>a.d-b.d)[0];
      MK.push({at:q.key,mark:l.text,sphere:Math.round(sp.d*10)/10,nearest:sp.n,label:ot?Math.round(ot.d*10)/10:null,nearLabel:ot?ot.n:null})})});
  ok(`the e⁻ chips and the H⁺ label at rest on every deck frame that shows them (${MK.length}: ${[...new Set(MK.map(k=>k.at.replace(/ \(.*/,'')+' '+k.mark))].join(', ')}) 12 px or more from every sphere and every other label (closest ${Math.min(...MK.map(k=>k.sphere))} px to a sphere)`,
    MK.some(k=>k.mark==='e⁻')&&MK.some(k=>k.mark==='H⁺')&&MK.every(k=>k.sphere>=12&&(k.label==null||k.label>=12)),MK.filter(k=>!(k.sphere>=12&&(k.label==null||k.label>=12))));
  /* 4. oxidation numbers: every number the slides print, by the rules in order, against the reading's own U2.rxn.ox; every change claim */
  const NUM=[['s10','NO3',-1,'N','+5',/So N is \+5\./],['s10','NO3',-1,'O','−2',/Rule 3: each O is −2\./],['s10','SO4',-2,'S','+6',/so S is \+6\./],['s10','SO4',-2,'O','−2',/4 O make −8\./],
    ['s11','Cu(NO3)2',0,'Cu','+2',/copper is \+2\./],['s11','Cu(NO3)2',0,'N','+5',/N is \+5 and O is −2/],['s11','Cu(NO3)2',0,'O','−2',/N is \+5 and O is −2/],['s11','H2O2',0,'O','−1',/A peroxide: each O is −1\./],['s11','H2O2',0,'H','+1',/The two H make \+2\./],
    ['s11','NaH',0,'H','−1',/hydrogen is bonded to a metal\. So it is −1\./],['s11','Fe2O3',0,'Fe','+3',/Each Fe atom is \+3\./],['s11','Fe2O3',0,'O','−2',/Three O atoms make −6\./],
    ['s12','CO3',-2,'C','+4',/C is \+4\./],['s12','CO3',-2,'O','−2',/Rule 3: each O is −2\./],['s12','H2SO4',0,'S','+6',/S is \+6\./],['s12','NH3',0,'N','−3',/so N is −3\./],['s12','NH3',0,'H','+1',/3 H at \+1 make \+3/],
    ['s14','H2O2',0,'O','−1',/O is −1: a peroxide\./],['s14','NaH',0,'H','−1',/H is −1: bonded to a metal\./],['s16','KCl',0,'K','+1',/K stays \+1 on both sides\./],['s16','KBr',0,'K','+1',/K stays \+1 on both sides\./],
    ['s17','CH4',0,'C','−4',/Carbon is −4 in methane/],['s17','CO2',0,'C','+4',/\+4 in carbon dioxide/],['s18','HCO3',-1,'C','+4',/C is \+4 in HCO₃⁻ and \+4 in CO₂\./],['s18','CO2',0,'C','+4',/C is \+4 in HCO₃⁻ and \+4 in CO₂\./],
    ['s19','NH3',0,'N','−3',/N stays −3\./],['s19','NH4Cl',0,'N','−3',/N stays −3\./],['s19','CaCO3',0,'Ca','+2',/Ca \+2, C \+4 and O −2 stay\./],['s19','CaCO3',0,'C','+4',/Ca \+2, C \+4 and O −2 stay\./],['s19','CaCO3',0,'O','−2',/Ca \+2, C \+4 and O −2 stay\./],
    ['s22','H2O2',0,'O','−1',/So each O is −1\./]];
  const NV=NUM.map(([sid,f,q,el,v,re])=>{const r=oxNumbers(f,q);return {sid,f,q,el,want:v,got:r?ftext(r.v[el]):null,seen:re.test(DT[sidx(sid)])}});
  ok(`every oxidation number the slides print equals the reading's rules applied in order (${NV.length}: ${NV.map(n=>'slide '+sn(n.sid)+' '+uni(n.f)+(n.q?' ('+n.q+')':'')+' '+n.el+' '+n.got).join('; ')})`,NV.every(n=>n.got===n.want&&n.seen),NV.filter(n=>n.got!==n.want||!n.seen));
  const CHG=[['s15','Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag',[['Cu','0','+2'],['Ag','+1','0']],/Copper: 0 → \+2\. Silver: \+1 → 0\. Nitrogen and oxygen do not change\./],
    ['s15','2Mg + O2 -> 2MgO',[['Mg','0','+2'],['O','0','−2']],/Mg goes from 0 to \+2\. O goes from 0 to −2\./],['s15','HCl + NaOH -> NaCl + H2O',[],/No number changes: H \+1, O −2\./],
    ['s15','AgNO3 + NaCl -> AgCl + NaNO3',[],/No number changes\. The ions only trade partners\./],
    ['s16','Cl2 + 2KBr -> 2KCl + Br2',[['Cl','0','−1'],['Br','−1','0']],/Chlorine: 0 in Cl₂ to −1 in KCl.*Bromine: −1 in KBr to 0 in Br₂/],
    ['s17','2Mg + O2 -> 2MgO',[['Mg','0','+2'],['O','0','−2']],/Mg: 0 → \+2, oxidized\. O: 0 → −2, reduced\./],['s17','2Na + Cl2 -> 2NaCl',[['Na','0','+1'],['Cl','0','−1']],/Na goes from 0 to \+1\. Cl goes from 0 to −1\./],
    ['s17','CH4 + 2O2 -> CO2 + 2H2O',[['C','−4','+4'],['O','0','−2']],/Carbon is −4 in methane and \+4 in carbon dioxide\./],
    ['s18','NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2',[],/Every oxidation number stays the same: it is acid-base\./],
    ['s19','Zn + CuSO4 -> ZnSO4 + Cu',[['Zn','0','+2'],['Cu','+2','0']],/Zn 0 → \+2: oxidized\. Cu \+2 → 0: reduced\./],['s19','CuSO4 + 2NaOH -> Cu(OH)2 + Na2SO4',[],/No number changes\. No H⁺ moves\./],
    ['s19','NH3 + HCl -> NH4Cl',[],/N stays −3\./],['s19','AgNO3 + KI -> AgI + KNO3',[],/precipitation/],['s19','CaCO3 -> CaO + CO2',[],/Ca \+2, C \+4 and O −2 stay\./],
    ['s23','Mg + 2HCl -> MgCl2 + H2',[['Mg','0','+2'],['H','+1','0']],/Mg goes from 0 to \+2\. H goes from \+1 to 0\./],['s24','Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag',[['Cu','0','+2']],/Cu goes from 0 to \+2\. The Ag⁺ ions gain them\./]];
  const CV=CHG.map(([sid,e,want,re])=>{const c=oxChanges(e),got=c.changes.map(x=>[x.el,x.from,x.to]);return {sid,e,want,got,seen:re.test(DT[sidx(sid)]),ok:want.every(w=>got.some(g=>eq(g,w)))&&(want.length?c.redox:!c.redox)&&(!want.length||want.length===got.length||sid==='s24')}});
  ok(`every change the slides print is the rules' change, with its direction; "no number changes" exactly where none changes (${CV.length}: ${CV.map(c=>'slide '+sn(c.sid)+' '+uniEq(c.e)+' '+(c.got.map(g=>g[0]+' '+g[1]+' → '+g[2]).join(', ')||'none')).join('; ')})`,CV.every(c=>c.ok&&c.seen),CV.filter(c=>!c.ok||!c.seen));
  /* the reading's own engine, U2.rxn.ox and redox(), run in the reading's page on every formula and equation the deck shows */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit6/reading-6-3.html'));await rp.waitForFunction(()=>window.U2&&U2.rxn&&U2.rxn.ox,null,{timeout:20000});
  const fq=F.OX_FORMULAS.concat(NUM.map(([,f,q])=>({f,q})),F.OXF_READ.map(s=>{const m=/^(.*?)(?:\^(\d?)([+-]))?$/.exec(s);return {f:m[1],q:m[3]?(m[2]?+m[2]:1)*(m[3]==='+'?1:-1):0}}),
    [].concat(...F.SCENES.map(n=>F.RX[n].react.concat(F.RX[n].prod).map(p=>F.speciesOf(p[0]))))).filter((x,i,a)=>a.findIndex(y=>y.f===x.f&&y.q===x.q)===i);
  const RO=await rp.evaluate(Lst=>Lst.map(({f,q})=>{const r=U2.rxn.ox(f,q);return {f,q,ok:r.ok,by:r.ok?Object.fromEntries(Object.entries(r.by).map(([e,v])=>[e,v.text])):null}}),fq);
  const OXD=RO.map(r=>{const o=oxNumbers(r.f,r.q),mine=o?Object.fromEntries(Object.entries(o.v).map(([e,v])=>[e,ftext(v)])):null;
    return {f:r.f,q:r.q,reading:r.by,facts:mine,same:!!mine&&!!r.by&&Object.keys(parse(r.f)).every(e=>mine[e]===r.by[e])}});
  const EQS0=[...new Set(Object.values(F.OXEW).map(([e])=>e).concat(F.OXE_READ,Object.values(F.SKW).map(([e])=>e),CHG.map(c=>c[1])))];
  const RR0=await rp.evaluate(Lst=>Lst.map(e=>{const r=U2.rxn.redox(e);return {e,redox:r.redox,changes:r.changes.map(c=>c.el+' '+c.from.text+' '+c.to.text).sort()}}),EQS0);await rp.close();
  const EQD=RR0.map(r=>{const c=oxChanges(r.e);return {e:r.e,same:r.redox===c.redox&&eq(r.changes,c.changes.map(x=>x.el+' '+x.from+' '+x.to).sort()),reading:r.changes}});
  ok(`the oxidation numbers of facts.js equal the reading's own U2.rxn.ox on every formula the deck shows (${OXD.length}: the oxNum formulas and species, the numbers printed on the slides, the reading's OXF list, the scenes' species), and its redox() on every equation (${EQD.length})`,
    OXD.every(d=>d.same)&&EQD.every(d=>d.same)&&OXD.length>=30,OXD.filter(d=>!d.same).concat(EQD.filter(d=>!d.same)));
  /* the arithmetic of every sum, check and count line the slides print, with each element at its number by the rules */
  const AR=[['s10','N + 3(−2) = −1','NO3',-1],['s10','+5 + 3(−2) = −1','NO3',-1],['s10','S + (−8) = −2','SO4',-2],['s10','4(−2) = −8','SO4',-2],['s10','S + 4(−2) = −2','SO4',-2],
    ['s11','2(+1) = +2','H2O2',0],['s11','3(−2) = −6','Fe2O3',0],['s11','2(Fe) = +6','Fe2O3',0],['s11','2(+2) + 3(−2) = −2','Fe2O3',0],
    ['s12','C + 3(−2) = −2','CO3',-2],['s12','2(+1) + S + 4(−2) = 0','H2SO4',0],['s12','3(+1) = +3','NH3',0],['s12','N + 3(+1) = 0','NH3',0],['s22','2(+1) = +2','H2O2',0]];
  const ev=(line,f,q)=>{const r=oxNumbers(f,q),[l,rr]=line.split(' = ');const x=s=>Function('return ('+s.replace(/−/g,'-').replace(/(\d)\(/g,'$1*(').replace(/\b([A-Z][a-z]?)\b/g,(m,e)=>'('+(r&&r.v[e]?F.fval(r.v[e]):NaN)+')')+')')();return {l:x(l),r:x(rr)}};
  const ARV=AR.map(([sid,line,f,q])=>{const v=ev(line,f,q);return {sid,line,f,ok:Math.abs(v.l-v.r)<1e-9,shown:/^\d\(Fe\)/.test(line)||DT[sidx(sid)].includes(line.replace(/^2\(\+1\) = \+2$/,'make +2').replace(/^3\(−2\) = −6$/,'make −6').replace(/^4\(−2\) = −8$/,'make −8').replace(/^3\(\+1\) = \+3$/,'make +3'))}});
  ok(`every sum, check and count line the slides print adds up with the rules' numbers (${ARV.map(a=>'slide '+sn(a.sid)+' "'+a.line+'"').join('; ')}); no shown number is a fraction`,ARV.every(a=>a.ok&&a.shown)&&!DT.some(t=>/[+−]\d+\/\d+/.test(t)),ARV.filter(a=>!a.ok||!a.shown));
  /* 5. the kinds: every kind the slides name, against the class sorter's SORT label and the three questions; redox exactly where a number changes */
  const SRT=e=>(F.SORT.find(r=>r[0]===e)||[])[1]||null;
  const TYPED=[['s06','Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)','redox',/Electrons: a redox reaction \(beaker 1\)\./],['s06','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/a precipitation reaction \(beaker 2\)\./],
    ['s06','NaHCO3(s) + CH3COOH(aq) -> NaCH3COO(aq) + H2O(l) + CO2(g)','ab',/An H⁺ ion: an acid-base reaction \(beaker 3\)\./],
    ['s07','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/Precipitation reactions/],['s07','CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)','ppt',/CaCl₂\(aq\) \+ Na₂CO₃\(aq\) → CaCO₃\(s\) \+ 2NaCl\(aq\)\. A white solid forms\./],
    ['s08','HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)','ab',/NaCl is a salt: an ionic compound made in an acid-base reaction\./],
    ['s09','NaHCO3(s) + CH3COOH(aq) -> NaCH3COO(aq) + H2O(l) + CO2(g)','ab',/Beaker 3 is also acid-base\./],['s09','HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)','ab',/Right\. H⁺ moves from HCl to OH⁻\./],
    ['s09','Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)','redox',/It gives electrons: that is redox\./],['s09','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/A solid forms: precipitation\./],
    ['s13','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/Precipitation dissolved ions meet and form a solid/],['s13','HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)','ab',/Acid-base H⁺, from an acid to a base/],
    ['s15','Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)','redox',/Redox: beaker 1/],['s15','2Mg(s) + O2(g) -> 2MgO(s)','redox',/Right\. Mg is oxidized, O is reduced\./],['s15','HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)','ab',/It is acid-base\./],
    ['s16','Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)','redox',/You met this redox reaction in Unit 3/],['s17','2Mg(s) + O2(g) -> 2MgO(s)','redox',/Mg: 0 → \+2, oxidized\./],
    ['s17','CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)','redox',/Every combustion is redox too\./],['s17','Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)','redox',/Every single replacement is redox\./],
    ['s17','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/The double replacements in this lesson are not redox\./],['s17','2Na + Cl2 -> 2NaCl','redox',/Right\. Electrons move from Na to Cl\./],
    ['s18','Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)','redox',/Question 1: yes\. It is redox\./],['s18','HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)','ab',/Question 2: yes\. It is acid-base\./],
    ['s18','2LiOH(s) + CO2(g) -> Li2CO3(s) + H2O(g)','none',/Every answer is no\. Some reactions fit none of the three\./],['s18','NaHCO3(s) + CH3COOH(aq) -> NaCH3COO(aq) + H2O(l) + CO2(g)','ab',/Right\. The acid gives H⁺: acid-base\./],
    ['s18','Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)','redox',/Change: redox Cu \+ 2AgNO₃/],['s18','Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)','redox',/Cl₂ \+ 2KBr, 2Mg \+ O₂/],['s18','2Mg(s) + O2(g) -> 2MgO(s)','redox',/2Mg \+ O₂, CH₄ \+ 2O₂/],
    ['s18','CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)','redox',/CH₄ \+ 2O₂, Zn \+ 2HCl No change/],['s18','CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)','ppt',/AgNO₃ \+ NaCl, CaCl₂ \+ Na₂CO₃ 2LiOH/],['s18','CaCO3(s) -> CaO(s) + CO2(g)','none',/2LiOH \+ CO₂, CaCO₃ → CaO \+ CO₂/],
    ['s18','Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)','redox',/Zn \+ 2HCl is single replacement and redox\./],
    ['s19','Zn + CuSO4 -> ZnSO4 + Cu','redox',/Zn \+ CuSO₄ → ZnSO₄ \+ Cu\. Zn 0 → \+2: oxidized\. Cu \+2 → 0: reduced\. It is redox\./],['s19','CuSO4(aq) + 2NaOH(aq) -> Cu(OH)2(s) + Na2SO4(aq)','ppt',/A pale blue solid forms: precipitation\./],
    ['s19','NH3(aq) + HCl(aq) -> NH4Cl(aq)','ab',/HCl gives H⁺ to NH₃: acid-base\./],['s19','AgNO3(aq) + KI(aq) -> AgI(s) + KNO3(aq)','ppt',/A pale yellow solid forms from two solutions: precipitation\./],
    ['s19','CaCO3(s) -> CaO(s) + CO2(g)','none',/No solutions are mixed: none of the three\./],['s21','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)','ppt',/So it is a precipitate\./],
    ['s23','Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)','redox',/So it is also redox\./],['s24','Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)','redox',/In beaker 1, electrons move, so the reaction is redox\./],
    ['s24','NaHCO3(s) + CH3COOH(aq) -> NaCH3COO(aq) + H2O(l) + CO2(g)','ab',/No number changes\. It is acid-base\./]];
  const TY=TYPED.map(([sid,e,k,re])=>{const got=kindOf(e),s=SRT(e),c=oxChanges(e);return {sid,e,want:k,got,sorter:s,redox:c.redox,seen:re.test(DT[sidx(sid)])}});
  ok(`every kind the slides name equals the three questions in order and the class sorter's SORT label where the sorter lists the equation; "redox" exactly where some number changes (${TY.length}: ${TY.map(x=>'slide '+sn(x.sid)+' '+uniEq(x.e.replace(/\((?:s|l|g|aq)\)/g,''))+' '+KIND_WORD[x.got]).join('; ')})`,
    TY.every(x=>x.got===x.want&&(x.sorter==null||x.sorter===x.want)&&(x.want==='redox')===x.redox&&x.seen)&&['Zn + CuSO4 -> ZnSO4 + Cu','2Na + Cl2 -> 2NaCl','Mg + 2HCl -> MgCl2 + H2'].every(e=>oxChanges(e).redox),TY.filter(x=>!(x.got===x.want&&(x.sorter==null||x.sorter===x.want)&&(x.want==='redox')===x.redox&&x.seen)));
  /* 6. every equation printed on the slides (text and feedback): parsed; balanced and in lowest terms */
  const EL='(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)',ST='(?:\\((?:s|l|g|aq)\\))?',TM='\\d*'+EL+'+'+ST;
  const EQRE=new RegExp('(?:'+TM+' \\+ )*'+TM+' → '+TM+'(?: \\+ '+TM+')*','g');
  const EQP=[...new Set([].concat(...DT.map(t=>[...t.matchAll(EQRE)].map(m=>m[0]))))].map(e=>{const a=asc(e).replace(/\((?:s|l|g|aq)\)/g,'');let E=null,err=null;try{E=eqParse(a);E.L.concat(E.R).forEach(t=>{const p=parse(t.f);if(!Object.keys(p).length||Object.keys(p).some(s=>!/^[A-Z][a-z]?$/.test(s)))throw new Error('formula '+t.f)})}catch(x){err=x.message}
    return {e,a,err,bal:E?balanced(a):null,low:E?lowest(a):null}});
  ok(`every equation printed on the slides parses (${EQP.length} distinct: ${EQP.map(x=>x.e).join('; ')}) and is balanced in lowest terms`,EQP.length>=15&&EQP.every(x=>!x.err&&x.bal&&x.low),EQP.filter(x=>x.err||!(x.bal&&x.low)));
  /* 7. the hook: the three moves drawn (the facts of MVW above), and no number on the slide's text or on its canvas */
  const s2=await page.evaluate(()=>{const c=document.getElementById('s02').cloneNode(true);c.querySelectorAll('.notes,script,svg').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ')});
  const s2c=[...new Set([].concat(...slideFR('s02').map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text)))))))];
  ok(`slide 2 the hook: no number on the slide's text or its canvas (${s2c.length} canvas texts: ${s2c.join(' | ')})`,!/\d/.test(s2)&&s2c.length>0&&!s2c.some(t=>/\d/.test(t)),{dom:s2.match(/\d+/g),canvas:s2c.filter(t=>/\d/.test(t))});
  /* 8. a prediction before every visible animation outcome: the prompt's frame comes before the outcome's first frame and still shows an
     earlier stage; nothing visible on its frame outside the prompt states the answer; and while it is open no cue names the outcome */
  const PR=[['s02','s02-l2','s02-sim','pair/sit','s02-l3',['sit down','stay standing'],/sit|meet|stand/i],['s02','s02-l4','s02-sim','coins/give','s02-l5',['gives one coin','one to I'],/coin|give|H and I/i],
    ['s03','s03-l0','s03-sim','b1/after','s03-l1',['crystals','blue'],/crystal|blue/i],['s03','s03-l2','s03-sim','b2/after','s03-l3',['cloudy','white solid'],/cloudy|solid/i],['s03','s03-l4','s03-sim','b3/after','s03-l5',['fizzes','gas escapes'],/fizz|gas/i],
    ['s07','s07-p1','s07-sim','silver/break','s07-p2',['AgCl','meets'],/AgCl|Ag⁺|Cl⁻|solid/],['s09','s09-p1','s09-sim','vinegar/break','s09-p2',['gives up H⁺','acetate'],/H⁺|acetate/],
    ['s10','s10-p1','s10-sim','no3/O','s10-p2',['+5','Rule 3:'],/rule 3|rule 4|\+5/i],['s11','s11-p1','s11-sim','h2o2/O','s11-p2',['peroxide','−1'],/peroxide|−1/i],
    ['s12','s12-p0','s12-sim','co3/O','s12-p1',['+4','Rule 3:'],/rule 3|\+4/i],['s12','s12-p4','s12-sim','h2so4/S','s12-p5',['+6','S is'],/\+6/],
    ['s15','s15-p1','s15-sim','copper/break','s15-p2',['loses','oxidized','reduced'],/lose|gain|oxidi|reduc|copper to/i],['s16','s16-p1','s16-sim','halogen/break','s16-p2',['gives one electron','oxidized','reduced'],/Br|Cl|oxidi|reduc/],
    ['s17','s17-p1','s17-sim','mgo/break','s17-p2',['gives two electrons','oxidized','Mg²⁺'],/Mg|oxidi|electron/i],['s18','s18-p1','s18-sim','zn/q1','s18-p2',['Question 1: yes','It is redox','yes ✓'],/question 1|yes|redox/i]];
  const PT=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';return Object.fromEntries(ids.map(i=>{const e=document.getElementById(i);if(!e)return [i,''];const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
    c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return [i,c.textContent.replace(/[\s ]+/g,' ').trim()]}))},PR.map(p=>p[1]));
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),inc=(r,id)=>r.show.includes(id),pf=R.findIndex(r=>inc(r,p)),af=R.findIndex(r=>inc(r,a)),hs=r=>r.hosts.find(h=>h.id===host)||{},sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(PT[p],'')].concat(...v.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text)))).join(' | '),hit=forb.filter(w=>hay.includes(w));
    ok(`slide ${sn(sid)}: the prediction "${PT[p]}" (frame ${pf}) comes before ${st} (frame ${sf}); its frame shows ${pf>=0?(hs(v).shown?hs(v).stage:'no animation'):'?'} and none of ${forb.map(w=>'"'+w+'"').join(', ')} outside the prompt`,
      pf>=0&&sf>pf&&hs(v).stage!==st&&/\?/.test(PT[p]+(sid==='s12'&&p==='s12-p4'?'?':''))&&!hit.length,{frames:R.map(r=>r.f+':'+(hs(r).stage||'-')),hit});
    const cs=R.slice(pf,af).map(r=>({f:r.f,c:r.cue.replace(/^Next ▶ /,'')}));PRS.push(sid+' f'+pf+' to f'+(af-1)+' "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, the prompt's frame to the frame before its answer): ${PRS.join('; ')}`,!cueLeak.length&&PRS.length===PR.length,cueLeak);
  /* 9. the checks: wording as plan section 5 prints it (with the report's cuts); letters; subjects and answers; nothing before the check
     shows its answer; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], [id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>o.dataset.fb||''),
      lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null}))});
  const PLAN={'s04-q1':['Two clear solutions mix, and a white solid appears. What is the solid?',['A new substance','A reactant coming back out','Nothing new: it only looks cloudy'],null,null,'col'],
    's04-q2':['In beaker 1, what happens to the copper atoms?',['They gain electrons.','They stay the same.','They lose electrons.'],null,null,'row'],
    's04-q3':['Baking soda fizzes in vinegar. What moves between the reactants?',['Electrons','A hydrogen ion, H⁺','Nothing moves'],null,null,'row'],
    's06-check':['Beaker 1, an hour later: what shows a reaction happened?',['The wire was placed in the liquid.','The solution was clear at the start.','New substances: a gray solid and a blue color.'],['Placing the wire is not evidence.','That is the starting state.','Right. The gray crystals are silver. The blue comes from Cu²⁺ ions.'],'C. New substances.','col'],
    's07-check':['CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq). A white solid forms. What is it?',['CaCO₃, calcium carbonate','NaCl, sodium chloride','Na₂CO₃, sodium carbonate'],['Right. CaCO₃ is marked (s).','NaCl is marked (aq). It stays dissolved.','Na₂CO₃ is a reactant, dissolved at the start.'],'A. It is marked (s). Ca²⁺ and CO₃²⁻ form it.','col'],
    's08-check':['Which is the acid?',['NaOH, because it contains hydrogen','HCl, because it gives H⁺ to the base','NaCl, because it is a product'],['NaOH is the base. Its OH⁻ takes the H⁺.','Right. The H⁺ from HCl joins OH⁻.','NaCl is the salt that forms.'],'B. Its H⁺ joins OH⁻.','col'],
    's09-check':['Which reaction is acid-base?',['HCl + NaOH → NaCl + H₂O','Zn + 2HCl → ZnCl₂ + H₂','AgNO₃ + NaCl → AgCl + NaNO₃'],['Right. H⁺ moves from HCl to OH⁻.','Zinc does not take H⁺. It gives electrons: that is redox.','No H⁺ moves. A solid forms: precipitation.'],'A. HCl gives H⁺ to the OH⁻ of NaOH. Water forms.','col'],
    's10-check':['What is the oxidation number of S in the sulfate ion, SO₄²⁻?',['+8','−2','+6'],['+8 makes the sum 0. The ion\'s charge is 2−.','−2 is the whole ion\'s charge, not S\'s number.','Right. S + 4(−2) = −2.'],'C. 4 O make −8. S + (−8) = −2, so S is +6.','row'],
    's11-check':['What is the oxidation number of iron in rust, Fe₂O₃?',['+6','+3','+2'],['+6 is both Fe together. Divide by 2.','Right. Each Fe is +3.','2(+2) + 3(−2) = −2, not 0.'],'B. Three O atoms make −6. So the two Fe atoms make +6 together. Each Fe atom is +3.','row'],
    's12-check':['What is the oxidation number of N in ammonia, NH₃?',['−3','+3','0'],['Right. N + 3(+1) = 0.','The sign is reversed. The sum must be 0.','N is 0 only in the element, N₂.'],'A. 3 H at +1 make +3, so N is −3.','row'],
    's15-check':['Which reaction is oxidation-reduction?',['AgNO₃ + NaCl → AgCl + NaNO₃','HCl + NaOH → NaCl + H₂O','2Mg + O₂ → 2MgO'],['No number changes. The ions only trade partners.','No number changes: H +1, O −2. It is acid-base.','Right. Mg is oxidized, O is reduced.'],'C. Mg goes from 0 to +2. O goes from 0 to −2.','col'],
    's16-check':['In Cl₂ + 2KBr → 2KCl + Br₂, which atom is oxidized?',['Chlorine: 0 in Cl₂ to −1 in KCl','Bromine: −1 in KBr to 0 in Br₂','Potassium'],['Chlorine\'s number goes down, so chlorine is reduced.','Right. Bromine\'s number goes up: it is oxidized.','K stays +1 on both sides.'],'B. Each Br⁻ ion loses one electron. Chlorine gains it and is reduced.','col'],
    's17-check':['Sodium burns in chlorine: 2Na + Cl₂ → 2NaCl. Which kind is it?',['Oxidation-reduction','Precipitation: NaCl is a solid.','Acid-base: a salt forms.'],['Right. Electrons move from Na to Cl.','No solutions are mixed. Numbers change: redox.','No acid gives H⁺. Numbers change: redox.'],'A. Na goes from 0 to +1. Cl goes from 0 to −1.','col'],
    's18-check':['Baking soda and vinegar fizz. Is it oxidation-reduction?',['Yes, because a gas forms.','No. Every oxidation number stays the same: it is acid-base.','Yes, because carbon moves into a new compound.'],['A gas can form with no electron transfer.','Right. The acid gives H⁺: acid-base.','C is +4 in HCO₃⁻ and +4 in CO₂.'],'B. Only H⁺ moves.','col']};
  const RIGHT={s06:'C',s07:'A',s08:'B',s09:'A',s10:'C',s11:'B',s12:'A',s15:'C',s16:'B',s17:'A',s18:'B'};
  const CQbad=Object.entries(PLAN).filter(([id,[q,o,fb,a,lay]])=>{const c=CQ.find(x=>x.id===id);return !c||c.q!==q||!eq(c.opts,o)||(fb&&!eq(c.fb,fb))||(a&&c.ans!==a)||c.lay!==lay||!eq(c.letters,['A','B','C'])}).map(([id])=>({id,got:CQ.find(x=>x.id===id)}));
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).length<=14)));
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines and reason line as plan section 5 prints them (the report's cuts on slides 6, 7, 8 and 18), letters A, B, C; options in one row where the plan says "one row" (slides 10, 11, 12; Predict now Q2 and Q3), stacked where it says "stacked"; Predict now in pick mode; feedback sentences of 14 words or fewer`,
    CQ.length===14&&!CQbad.length&&fbw&&['s04-q1','s04-q2','s04-q3'].every(id=>(CQ.find(c=>c.id===id)||{}).mode==='pick'),CQbad);
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:''};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABC'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12, 15 to 18; the plan's C, A, B, A, C, B, A, C, B, A, B), data-ok on that option only, its feedback line the "Right." line, the answer line starting with its letter`,
    LT.map(x=>x.right.join('')).join(', ')==='C, A, B, A, C, B, A, C, B, A, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  /* each check: [host on the check frame (null: the check alone), its stage on the check frame, on the answer frame, canvas words no
     check frame may show, text no check frame may show outside the card, words no frame before the check shows] */
  const CK={s06:['s06-sim','s1/subject','s1/answer',/silver|Cu²⁺|blue:/,/New substances\.|gray crystals are silver/,/gray crystals are silver/],
    s07:['s07-ox','chalk/eq','chalk/solid',/^solid$/,/It is marked \(s\)\. Ca²⁺/,/It is marked \(s\)\. Ca²⁺/],
    s08:['s08-sim','neut/eq','neut/eq',/^H⁺$|a salt|water/,/Its H⁺ joins OH⁻/,/Its H⁺ joins OH⁻|The H⁺ from HCl joins/],
    s09:[null,null,null,null,/HCl gives H⁺ to the OH⁻ of NaOH/,/HCl gives H⁺ to the OH⁻ of NaOH/],
    s10:['s10-sim','so4/f','so4/S',/^S [+−]|^O −2$|S \+ 4/,/S is \+6|S \+ \(−8\)/,/S is \+6/],
    s11:['s11-sim','fe2o3/f','fe2o3/each',/^Fe [+−]|^O −2$|3 O:/,/Each Fe atom is \+3/,/Each Fe atom is \+3|Fe is \+3/],
    s12:['s12-sim','nh3/f','nh3/N',/^N [+−]|^H \+1$|N \+ 3/,/N is −3/,/N is −3/],
    s15:[null,null,null,null,/Mg goes from 0 to \+2/,/Mg goes from 0 to \+2/],
    s16:['s16-ox','halogen/eq','halogen/ox',/oxidized|reduced|^[+−]\d+$|^0$|: [+−0]/,/Each Br⁻ ion loses one electron\. Chlorine gains it/,/Bromine's number goes up/],
    s17:['s17-eq','na/eq','na/ox',/oxidized|reduced|^[+−]\d+$|^0$|: [+−0]/,/Na goes from 0 to \+1/,/Na goes from 0 to \+1/],
    s18:['s18-sim','s7','s7/ans',/yes ✓|acid-base|no ✗/,/Only H⁺ moves\./,/Only H⁺ moves\./]};
  for(const [sid,[host,q,a,cv,tx,pre]] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans'));
    const st=r=>host?(r.hosts.find(h=>h.id===host)||{}).stage:null,shownH=r=>r.hosts.filter(h=>h.shown),cvs=r=>[].concat(...shownH(r).map(h=>h.labels.map(l=>l.text).concat(h.texts))),Q=R[qf]||{},A=R[af]||{};
    ok(`slide ${sn(sid)} check frame ${qf}: ${host?'the animation at '+q+' (its subject)':'the check alone (its subject is its options), no animation shown'}, the answer line hidden, no option marked, no answer on the canvas${cv?' ('+cv.source+')':''} or elsewhere on the slide (${tx.source})`,
      Q.checkShown&&(host?(st(Q)===q&&(shownH(Q).find(h=>h.id===host)||{}).shown):!shownH(Q).length)&&!Q.ans&&!Q.marked.length&&!(cv&&cvs(Q).some(l=>cv.test(l)))&&!tx.test(Q.outside),{stage:st(Q),ans:Q.ans,marked:Q.marked,canvas:cv?cvs(Q).filter(l=>cv.test(l)):[],text:(Q.outside||'').match(tx)});
    ok(`slide ${sn(sid)} answer frame ${af}: ${host?'the animation at '+a+', ':''}the answer line shown, option ${RIGHT[sid]} marked right and no other`,af===qf+1&&(!host||st(A)===a)&&A.ans&&A.marked.length===1&&new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(A.marked[0]),{stage:st(A),ans:A.ans,marked:A.marked});
    const before=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer (${pre.source})`,qf>=0&&!before.length,before.map(b=>b.f))}
  {const R=slideFR('s08'),h=R.map(r=>(r.hosts.find(x=>x.id==='s08-sim')||{}).stage||'-');
    ok(`slide 8: the check is the prediction; the answer frame keeps neut/eq at rest and the next press plays the H⁺ arc (frames ${h.map((s,i)=>i+':'+s).join(', ')})`,h[2]==='neut/eq'&&h[3]==='neut/eq'&&h[4]==='neut/h'&&R[3].ans,h)}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans'));return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABC'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.show.includes(sid+'-ans'));
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok(`the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option`,CUE.every(c=>c.q==='Next ▶ check'&&c.a==='Next ▶ answer')&&!leak.length,{cues:CUE.filter(c=>c.q!=='Next ▶ check'||c.a!=='Next ▶ answer'),leak});
  /* 10. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    const g=[...document.querySelectorAll('#s13-sum>*')];return {s13h:[X(g[0])].concat(all('#s13-sum .colh')),s13:[g.slice(4,8),g.slice(8,12)].map(r=>r.map(c=>X(c))),s13n:g.length,rsl:one('#s13-rs .lbl'),rsc:all('#s13-rs .chip'),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14 .qrow .card'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:[...document.querySelectorAll('#s19-steps .steps li')].map(li=>X(li.querySelector('span:last-child'))),s19i:[one('#s19-i .tag'),...all('#s19-i .isteps li')],s19sr:one('#s19-sr>p:not(.tag)'),
      s19w:[one('#s19-w .tag'),...all('#s19-w .isteps li')],s19q:all('#s19-yd .yq'),s19a:all('#s19-yd .ya'),s19yq:one('#s19-yq .card'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+' .card.prompt'),read:one('#'+p+'-read'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think'),one('#'+p+'-talk')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason'),q:one('#s24-p'+i+' .q')})),hands:one('#s24 .handsup'),
      dq24:one('#s24-B .dq p'),dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p:not(.tag)')||one('#s03-dq p'),s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span, #s24-bank2>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li','b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),all('#'+w.id+' .es').map(s=>s.replace(/^\(|\)$/g,'')),X(w.querySelector('.m'))]),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const S13=[['Precipitation','dissolved ions meet and form a solid','a cloudy solid; (s) in the equation','AgNO₃ + NaCl → AgCl + NaNO₃'],['Acid-base','H⁺, from an acid to a base','water or a gas often forms; a salt forms','HCl + NaOH → NaCl + H₂O']];
  ok('slide 13 the summary (a .g3 grid, each column a zoom unit): columns "Kind", "What moves", "Evidence", "Example"; the two rows of the reading\'s review table as plan section 5 prints them, each example of its row\'s kind by the sorter, balanced and in lowest terms; the rules strip a label line and four chips (no sentence); the thread line, the write frame and the bank',
    eq(T.s13h,['Kind','What moves','Evidence','Example'])&&T.s13n===12&&eq(T.s13,S13)&&T.rsl==='Oxidation numbers, in order'&&eq(T.rsc,['elements 0','monatomic ions: their charge','F −1, O −2, H +1','then the sum'])&&!T.rsc.some(c=>/\./.test(c))
    &&SRT('AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)')==='ppt'&&SRT('HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)')==='ab'&&S13.every(r=>balanced(asc(r[3]))&&lowest(asc(r[3])))
    &&T.thread==='Follow what moves.'&&eq(T.s13f,['In ____, ____ moves. The evidence is ____.'])&&eq(T.s13b,['precipitate','acid','base','salt','H⁺','oxidation number']),{s13:T.s13,rs:[T.rsl,T.rsc],f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook."; the three questions and answers as plan section 5 prints them; AgCl the (s) product of the sorter\'s equation; O −1 in H₂O₂ and H −1 in NaH by the rules',
    T.s14p==='Answer in your notebook.'&&eq(T.s14q,['AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq): which product is the precipitate? How do you know?','In an acid-base reaction, what moves?','Find O in H₂O₂ and H in NaH.'])
    &&eq(T.s14a,['AgCl: it is marked (s), a solid from two solutions.','H⁺, from the acid to the base.','O is −1: a peroxide. H is −1: bonded to a metal.'])&&eqParse('AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)').R.filter(t=>t.st==='(s)').map(t=>t.f).join()==='AgCl'
    &&ftext(oxNumbers('H2O2',0).v.O)==='−1'&&ftext(oxNumbers('NaH',0).v.H)==='−1',[T.s14p,T.s14q,T.s14a]);
  ok('slide 19: the five steps (step 5 cut: "No solid either? None of the three."), the I do (zinc in copper(II) sulfate: redox), the "Also" card, the we do (copper(II) sulfate and sodium hydroxide: precipitation) as plan section 5 prints them',
    eq(T.s19steps,['Write each oxidation number.','A number changes? Name what is oxidized and reduced.','No change? Look for H⁺ moving.','No H⁺? Look for a solid from two solutions.','No solid either? None of the three.'])
    &&eq(T.s19i,['I do: zinc in copper(II) sulfate','Zn + CuSO₄ → ZnSO₄ + Cu.','Zn 0 → +2: oxidized. Cu +2 → 0: reduced. It is redox.'])&&T.s19sr==='It is also single replacement, as in Lesson 6.2.'
    &&eq(T.s19w,['We do: copper(II) sulfate and sodium hydroxide','CuSO₄ + 2NaOH → Cu(OH)₂(s) + Na₂SO₄.','No number changes. No H⁺ moves. A pale blue solid forms: precipitation.']),[T.s19steps,T.s19i,T.s19sr,T.s19w]);
  ok('slide 19 you do: "You do: three tasks."; the three rows and answers as plan section 5 prints them; each answer\'s kind by the sorter and the three questions (above)',
    T.s19yq==='You do: three tasks.'&&eq(T.s19q,['1. Find each number in NH₃ + HCl → NH₄Cl. Which kind is it?','2. AgNO₃(aq) + KI(aq) → AgI(s) + KNO₃(aq): which kind? What is the evidence?','3. CaCO₃(s) → CaO(s) + CO₂(g): which kind, if any?'])
    &&eq(T.s19a,['N stays −3. HCl gives H⁺ to NH₃: acid-base.','A pale yellow solid forms from two solutions: precipitation.','Ca +2, C +4 and O −2 stay. No H⁺ moves. No solutions are mixed: none of the three.']),[T.s19yq,T.s19q,T.s19a]);
  const CPX=[{prompt:'A student says the solid in beaker 2 is just NaCl coming back out. Explain the error.',read:'Read the question. Where did the solid\'s ions come from?',frames:['The solid is ____, a new compound.','Its ions came from ____ solutions.','So it is a ____.'],bank:['silver chloride','AgCl','two','precipitate'],
      crit:['names AgCl?','ions from two solutions?','a precipitate?'],sample:'The solid is silver chloride, a new compound. Its ions came from two solutions. So it is a precipitate.',fill:[['silver chloride'],['two'],['precipitate']]},
    {prompt:'A student says O is always −2, so O in H₂O₂ is −2. Explain the error. Find the right number.',read:'Read the question. What kind of compound is H₂O₂?',frames:['H₂O₂ is a ____.','Two H at +1 make ____.','So each O is ____.'],bank:['peroxide','+2','−1','rule 3'],
      crit:['names the peroxide?','the sum of H?','each O −1?'],sample:'H₂O₂ is a peroxide. Two H at +1 make +2. So each O is −1.',fill:[['peroxide'],['+2'],['−1']]},
    {prompt:'A student says Mg + 2HCl → MgCl₂ + H₂ has only one label. Explain the error.',read:'Read the question. What pattern, and what numbers?',frames:['Mg takes the place of ____: single replacement.','Mg goes from ____ to ____. H goes from ____ to ____.','So it is also ____.'],bank:['hydrogen','0','+2','+1','redox'],
      crit:['single replacement?','both changes?','redox?'],sample:'Mg takes the place of hydrogen: single replacement. Mg goes from 0 to +2. H goes from +1 to 0. So it is also redox.',fill:[['hydrogen'],['0','+2','+1','0'],['redox']]}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${21+i} checkpoint ${i+1}: prompt, read line, frames, bank, self-check and sample as plan section 5 prints them${i===0?' (checkpoint 1: "different" and "the solid" cut from the second and third frames and the sample, the readability budget)':''}; the sample completes its own frames word for word${i===1?'; O −1 in H₂O₂ by the rules':''}${i===2?'; Mg 0 → +2 and H +1 → 0 by the rules':''}`,
    c.prompt===x.prompt&&c.read===x.read&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&eq(c.crit,x.crit)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.'&&(i!==1||ftext(oxNumbers('H2O2',0).v.O)==='−1')&&(i!==2||oxChanges('Mg + 2HCl -> MgCl2 + H2').changes.map(F.changeLine).join()==='Mg: 0 → +2, up: oxidized,H: +1 → 0, down: reduced'),c)});
  ok('slide 24 the three predictions: A, C, B with plan section 5\'s reasons; each is slide 4\'s question and its option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['A','A new substance','AgCl is new. Its ions came from two solutions.'],['C','They lose electrons.','Cu goes from 0 to +2. The Ag⁺ ions gain them.'],['B','A hydrogen ion, H⁺','No number changes. It is acid-base.']])
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.q===q.q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  const DQ='How can you tell what moves between the reactants in a reaction?';
  ok('slide 24 the exit ticket: the driving question on screen (as slides 1 and 3); the reading\'s starters, the bank (10), the self-check as four chips; the two sample cards complete the starters word for word ("electrons move": the verb agrees, as plan section 5 prints the sample)',
    T.dq24===DQ&&T.dq1===DQ&&T.dq3===DQ&&eq(T.s24f,['In beaker 1, ____ moves, so the reaction is ____.','In beaker 2, the evidence of a precipitate is ____. In beaker 3, the acid gives ____.','To check for redox, I ____.'])
    &&eq(T.s24b,['precipitate','acid','base','salt','H⁺','electron','oxidation number','oxidized','reduced','redox'])&&eq(T.s24c,['electrons in beaker 1: redox','a solid or (s) in beaker 2','H⁺ in beaker 3','check the numbers first'])
    &&T.s24s.join(' ')===[fill(T.s24f[0],['electrons','redox']).replace('electrons moves','electrons move'),fill(T.s24f[1],['the cloudy white solid, AgCl','H⁺ to the HCO₃⁻ ion']),fill(T.s24f[2],['find each oxidation number']),'A change means redox.'].join(' '),{dq:[T.dq1,T.dq3,T.dq24],f:T.s24f,b:T.s24b,c:T.s24c,s:T.s24s});
  const ICAN=['spot precipitation and acid-base reactions from what I see and the equations.','find oxidation numbers by the rules, in order.','name what is oxidized and reduced, and tell the three kinds apart.'];
  ok('slide 5 the three "I can" lines (the report\'s readability cut of the plan\'s wording) and slide 25 the same three targets with the review lines "slides 6 to 9", "slides 10 to 12", "slides 15 to 18"',eq(T.ican,ICAN)&&eq(T.t25,ICAN)&&eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12','Review: slides 15 to 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the four mission cards and "Next: Lesson 6.4 uses balanced equations to find amounts." (the reading\'s Next, "calculate" cut to "find")',eq(T.m26,[['Classify it','6 cases'],['Oxidation numbers','7 cases'],['Who gives electrons','6 cases'],['Sort them all','the class sorter']])&&T.n26==='Next: Lesson 6.4 uses balanced equations to find amounts.',[T.m26,T.n26]);
  const COG=[['precipitate and precipitation reaction',['precipitado','reacción de precipitación'],'a solid that forms when two solutions mix; the reaction that makes one'],['acid',['ácido'],'gives hydrogen ions, H⁺, to another substance'],
    ['base',['base'],'takes H⁺ from an acid; many give OH⁻ ions'],['acid-base reaction',['reacción ácido-base'],'an acid passes H⁺ to a base'],['salt',['sal'],'an ionic compound made in an acid-base reaction'],
    ['oxidation number',['número de oxidación'],'a number for each atom, sign first, that tracks electrons'],['oxidation and reduction',['oxidación','reducción'],'loss of electrons, the number goes up; gain of electrons, the number goes down'],
    ['oxidation-reduction reaction',['reacción de oxidación-reducción (redox)'],'electrons move: one atom is oxidized, another is reduced']];
  ok('slide 5 eight word cards: term, Spanish and meaning as plan section 5 prints them',eq(T.wc,COG),T.wc);
  const gl={};{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-3.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<sup>\+<\/sup>/g,'⁺').replace(/<sup>−<\/sup>/g,'⁻'),es:m2[3]}}
  const TERMS=[['precipitate','precipitado',['solid','two solutions']],['precipitation reaction','reacción de precipitación',['solid','solutions']],['acid','ácido',['gives hydrogen ions','to another substance']],['base','base',['from an acid','give hydroxide ions']],
    ['acid-base reaction','reacción ácido-base',['acid','to a base']],['salt','sal',['ionic compound','acid-base reaction']],['oxidation number','número de oxidación',['each atom','sign first']],['oxidation','oxidación',['loss of electrons','goes up']],
    ['reduction','reducción',['gain of electrons','goes down']],['oxidation-reduction reaction','reacción de oxidación-reducción (redox)',['oxidized','reduced']]];
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-3.html) exactly; each meaning\'s key words come from the glossary\'s definition',TERMS.every(([t,es,ws])=>gl[t]&&gl[t].es===es&&ws.every(w=>gl[t].d.includes(w)))&&eq([].concat(...T.wc.map(w=>w[1])),TERMS.map(x=>x[1])),TERMS.map(([t])=>t+': '+(gl[t]&&gl[t].es)));
  ok('slide 5 the Unit 6 legend: six entries, 6.2\'s four word for word, then "+2" oxidation number (not a real charge) and "e⁻" electron',T.legend.join('|')==='#particles (number)|+cation|−anion|Oatom (CPK color = element)|+2oxidation number (not a real charge)|e⁻electron',T.legend);
  /* 11. B6: the caption on exactly the frames that draw an ion (a scene host shown with a charge badge drawn; a scene in its narrow form, the equation and tally, draws none) */
  const ionFrame=x=>x.hosts.some(h=>h.shown&&h.sim==='rxnScenes'&&h.discs&&h.discs.length>0);
  const CAPF=FR.map(x=>({k:x.sid+' f'+x.f,need:ionFrame(x),n:x.caps.length,px:x.caps.map(c=>c.px),inCanvas:x.caps.some(c=>c.inCanvas)}));
  const capBad=CAPF.filter(c=>c.need?!(c.n===1&&c.px.every(p=>p>=34)&&!c.inCanvas):c.n>0);
  ok(`B6: "Atom colors show the element, not the charge." in the caption band, 34 px or more, once on exactly the ${CAPF.filter(c=>c.need).length} frames that draw an ion (${['s07','s09','s15','s16','s17'].map(s=>s+' '+CAPF.filter(c=>c.need&&c.k.startsWith(s)).map(c=>c.k.split(' ')[1]).join('/')).join('; ')}), on no other`,
    !capBad.length&&['s07','s09','s15','s16','s17'].every(s=>CAPF.some(c=>c.need&&c.k.startsWith(s))),capBad);
  /* 12. B7: the safety badges on exactly their frames (DOM badges, or drawn on the canvas by beakers), and no other */
  const SB={agno3:'Silver nitrate stains skin: gloves and eye protection.',naoh:'Sodium hydroxide is corrosive: wear eye protection.',mg:'Teacher demonstration only: do not stare at the light.',zn:'Hydrogen forms: no flames nearby, and eye protection.',
    fuel:'Fuels burn only in a lab burner or a teacher demonstration.',vin:'Class activity: wear eye protection.',sim:'Simulation only.'};
  const byStage=(sim,st)=>{if(!st)return [];if(sim==='sortKinds'||sim==='movers')return [];
    if(sim==='beakers')return /^(b1|b2)\//.test(st)?['agno3']:/^b3\//.test(st)?['vin']:/^all/.test(st)?['agno3','vin']:[];
    if(sim==='rxnScenes')return {silver:['agno3'],vinegar:['vin'],copper:['agno3'],halogen:['sim'],mgo:['mg']}[st.split('/')[0]]||[];
    return {neut:['naoh'],'cuag/ox':['agno3'],'mgo/ox':['mg'],'ch4/ox':['fuel'],'znhcl/ox':['zn'],'agcl/ox':['agno3'],cuoh:['naoh']}[st]||{neut:['naoh'],cuoh:['naoh']}[st.split('/')[0]]||[]};
  const BV=FR.map(x=>{const w=new Set();x.hosts.filter(h=>h.shown).forEach(h=>byStage(h.sim,h.stage).forEach(k=>w.add(k)));
    if(x.sid==='s18'&&x.f===10)w.add('zn');if(x.sid==='s19'&&x.f>=6)w.add('agno3');
    const canvas=[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)).filter(t=>Object.values(SB).includes(t));
    const got=x.badges.map(b=>b.t).concat(canvas).map(t=>Object.keys(SB).find(k=>SB[k]===t)||'? '+t);
    return {k:x.sid+' f'+x.f,want:[...w].sort(),got:[...new Set(got)].sort(),style:x.badges.every(b=>b.muted&&b.icon&&b.dashed&&b.px>=34)}});
  const Bbad=BV.filter(b=>!eq(b.want,b.got)||!b.style);
  ok(`B7: every frame shows exactly the badges of the reactions it shows (${BV.filter(b=>b.got.length).length} frames with a badge; ${Object.keys(SB).map(k=>k+' '+BV.filter(b=>b.got.includes(k)).length).join(', ')}); the DOM badges --muted, dashed, with an icon, 34 px or more; the beakers' drawn by their animation; no badge on a check or answer frame whose subject was shown with its badge earlier on the slide, on bare equations, check options, tables, the sorter, Predict now, the warm-up or the checkpoints`,
    !Bbad.length&&Object.keys(SB).every(k=>BV.some(b=>b.got.includes(k))),Bbad);
  /* 13. the notes (B11) */
  const RD=fs.readFileSync(path.join(ROOT,'unit6/reading-6-3.html'),'utf8');
  const asides=[...RD.matchAll(/<aside class="key"><p class="label">Safety<\/p><p>([^<]+)<\/p><\/aside>/g)].map(m=>m[1].trim()),sents=[].concat(...asides.map(a=>a.split(/(?<=\.)\s+(?=[A-Z])/)));
  const S6=k=>sents.find(s=>s.startsWith(k));
  const SAFE=[['s03',S6('Silver nitrate stains')],['s07',S6('Silver nitrate stains')],['s15',S6('Silver nitrate stains')],['s17',S6('Silver nitrate stains')],['s19',S6('Silver nitrate stains')],
    ['s08',S6('Sodium hydroxide is corrosive')],['s19',S6('Sodium hydroxide is corrosive')],['s17',S6('Burning magnesium')],['s17',S6('Its light')],['s17',S6('Zinc and hydrochloric')],['s18',S6('Zinc and hydrochloric')],
    ['s03','Vinegar stings the eyes.'],['s09','Vinegar stings the eyes.'],['s16','In class, these reactions are shown by video only.'],['s18','Lithium hydroxide is corrosive, and nothing in the case is done in class.'],
    ['s17','Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow.'],['s01',S6('Silver nitrate stains')],['s01',S6('Burning magnesium')]];
  const lc=s=>(s||'').charAt(0).toLowerCase()+(s||'').slice(1),hasN=(sid,s)=>{const t=notesOf(sidx(sid));return !!s&&(t.includes(s)||t.includes(lc(s)))};
  ok(`B11: the readings' safety lines in their full words in the notes of each reaction's slide and the cover (${SAFE.map(([sid,s])=>'slide '+sn(sid)+': '+(s||'?').slice(0,28)).join('; ')}); slide 17's notes: sodium in chlorine is not a class activity`,
    asides.length===2&&SAFE.every(([sid,s])=>hasN(sid,s))&&/[Ss]odium (burning )?in chlorine is not a class activity|not a class activity/.test(notesOf(16)),SAFE.filter(([sid,s])=>!hasN(sid,s)).map(([sid,s])=>sid+' '+s));
  const firstScene={s07:1,s15:1,s16:0,s17:0},SCN0={s07:0,s15:1,s16:0,s17:0};
  ok('B11: the scale note ("drawn smaller to fit; sizes compare within this scene") on the first frame of every scene drawn below 0.968 (slides 7, 15, 16, 17); the e⁻ and H⁺ note on frame 0 of slides 9, 15, 16 and 17; the two early badges named in the notes of slides 9 and 15',
    Object.entries(SCN0).every(([sid,f])=>/sizes compare within this scene/.test(NT[sidx(sid)].frames[f]))&&['s09','s15','s16','s17'].every(sid=>/mark what moves, not its size, and they are not free electrons in the water/.test(NT[sidx(sid)].frames[0]))
    &&/acetate's "−" badge appears now/.test(notesOf(8))&&/Cu²⁺ appears as the two e⁻ chips leave the copper atom/.test(notesOf(14)),{firstScene});
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  ok(`B11: Honors (net ionic equations, spectator ions) only in the notes of slides 7, 8 and 15 (and the cover's pointer to them): ${where(/net ionic|spectator/i).join(', ')}; "oxidation state" in slide 10's notes; the Unit 8 and Unit 9 pointers in slides 7 and 8; the case file's File 2 in slide 18's`,
    eq(where(/net ionic|spectator/i),[1,7,8,15])&&!DT.some(t=>/net ionic|spectator/i.test(t))&&/[Oo]xidation state/.test(notesOf(9))&&/Unit 8/.test(notesOf(6))&&/Unit 9/.test(notesOf(7))&&/File 2/.test(notesOf(17)),where(/net ionic|spectator/i));
  ok('B11: the cover notes hold the blueprint\'s long driving question, the order of lessons, the deck\'s safety summary, the scale note, the e⁻ and H⁺ note, where the Honors box is, the sources with PubChem and the NIST CCCBDB, and the clicker map',
    /Three beakers on a bench/.test(notesOf(0))&&/6\.4/.test(notesOf(0))&&/Safety for the whole deck/.test(notesOf(0))&&/sizes compare within one scene/.test(notesOf(0))&&/not free electrons in the water/.test(notesOf(0))&&/Honors box/.test(notesOf(0))&&/PubChem/.test(notesOf(0))&&/NIST CCCBDB/.test(notesOf(0))&&/[Cc]licker/.test(notesOf(0)));
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(2)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json per slide, period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes`,T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&Math.abs(P1-45)<1e-6&&Math.abs(P2-46)<1e-6,T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));
  /* 14. no "mol", "molar", "mass", "g" as a unit, "gram" or "Unit 5" anywhere the deck shows or says */
  const MT=await page.evaluate(()=>({aria:[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')),titles:[document.title].concat(Deck.slides.map(S=>S.title||'')),labels:[...document.querySelectorAll('[data-label]')].map(e=>e.dataset.label),
    runsheet:(document.getElementById('runsheet')||{textContent:''}).textContent.replace(/[\s ]+/g,' ')}));
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text),h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BW=/(?<!\p{L})(?:mol|moles?|molar|grams?|mass(?:es)?)(?!\p{L})|g\/mol|avogadro|unit\s*5/iu,GU=/(?<![\p{L}\p{N}(/])g(?![\p{L}\p{N})/])/u,BAN={test:t=>BW.test(t)||GU.test(t)},bm=t=>(t.match(BW)||t.match(GU)||[""])[0];
  const hits={slides:DT.map((t,i)=>BAN.test(t)?'slide '+(i+1)+': '+bm(t):null).filter(Boolean),notes:NT.flatMap((n,i)=>[n.aside].concat(n.frames).filter(t=>BAN.test(t)).map(t=>'slide '+(i+1)+': '+bm(t))),
    canvas:canvasT.filter(x=>BAN.test(x.t)).map(x=>x.at+': '+x.t),aria:MT.aria.filter(t=>BAN.test(t)),titles:MT.titles.filter(t=>BAN.test(t)),labels:MT.labels.filter(t=>BAN.test(t)),runsheet:BAN.test(MT.runsheet)?[MT.runsheebm(t)]:[]};
  const RAW=fs.readFileSync(L.DECK,'utf8'),U5=[...RAW.matchAll(/unit\s*5/gi)].length;
  ok(`no "mol", "mole(s)", "molar", "mass", "g/mol", "gram(s)", "g" as a unit or "Unit 5" (case ignored) in the slides' text and feedback (${DT.length} slides), the canvas texts and zoom units of every frame (${canvasT.length}), the aria labels, the titles, the data labels, the notes or the run-sheet (${MT.runsheet.length} characters); no "Unit 5" anywhere in the built file`,
    Object.values(hits).every(v=>!v.length)&&!U5&&MT.runsheet.length>1000,hits);
  /* 15. every animation that enters a frame opens at rest: reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), its
     drawing the same at 150 ms, 1100 ms and 3 s after the press (an outcome plays only on a later press, on a host already shown) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at).join(', ')}`,RST.length>=20&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));
  /* 15b. sub- and superscripts clear of the neighbouring lines (review 01 F1, brief 01a item 2), on every frame at rest: every visible
     block (the nearest box that is not inline) whose text wraps to two lines or more and holds a sub or sup has a computed line-height of
     1.1 × its font size or more; every sup on the first line of a block is 2 px or more below the bottom of the line box above it in the
     neighbouring block (the line box: the line's text box grown by half its leading). Canvas px. */
  const LHB=[],SPG=[];let lhBlocks=0,supFirst=0;
  for(let s=0;s<FR.reduce((a,x)=>Math.max(a,x.s+1),0);s++){const nf=FR.filter(x=>x.s===s).length;
    for(let f=0;f<nf;f++){const r=await page.evaluate(async([s,f])=>{Deck.go(s,f);await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
      const S=Deck.slides[s].el,k=S.getBoundingClientRect().width/1600,body=S.querySelector('.body')||S;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let x=e;x&&x!==S;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const name=b=>(b.id?'#'+b.id:'')+(b.dataset&&b.dataset.b?'['+b.dataset.b+']':'')+'<'+b.tagName.toLowerCase()+(typeof b.className==='string'&&b.className.trim()?'.'+b.className.trim().split(/\s+/).join('.'):'')+'>';
      const LH=b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight);return {fs,lh}};
      /* the line fragments of a block's own text (not inside a nested block, not inside a sub or sup) */
      const frags=b=>{const out=[],w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.nodeValue.trim())continue;const p=n.parentElement;
          if(p.closest('svg,script,.notes')||/^SU[BP]$/.test(p.tagName)||!vis(p))continue;
          let q=p;while(q!==b&&getComputedStyle(q).display==='inline')q=q.parentElement;if(q!==b)continue;
          const rg=document.createRange();rg.selectNodeContents(n);for(const R of rg.getClientRects())if(R.width>0.5)out.push(R)}return out};
      const lines=(F,tol)=>{const L=[];F.slice().sort((a,b)=>a.top-b.top).forEach(R=>{const l=L.find(x=>Math.abs(x.mid-(R.top+R.bottom)/2)<tol);if(l){l.x0=Math.min(l.x0,R.left);l.x1=Math.max(l.x1,R.right);l.top=Math.min(l.top,R.top);l.bottom=Math.max(l.bottom,R.bottom)}else L.push({mid:(R.top+R.bottom)/2,x0:R.left,x1:R.right,top:R.top,bottom:R.bottom})});return L.sort((a,b)=>a.top-b.top)};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      const blocks=[...new Set(marks.map(m=>{let x=m.parentElement;while(x&&x!==body&&getComputedStyle(x).display==='inline')x=x.parentElement;return x}))].filter(Boolean);
      const allText=[...new Set([...body.querySelectorAll('*')].filter(e=>getComputedStyle(e).display!=='inline'&&!e.closest('svg,.notes')&&vis(e)))];
      const lineBoxes=new Map();const lb=b=>{if(lineBoxes.has(b))return lineBoxes.get(b);const {fs,lh}=LH(b),F=frags(b),L=lines(F,.45*(lh||fs*1.15)*k).map(l=>{const h=l.bottom-l.top,lead=lh?(lh*k-h)/2:0;return Object.assign(l,{boxTop:l.top-lead,boxBottom:l.bottom+lead})});lineBoxes.set(b,L);return L};
      const lh=[],sp=[];
      for(const b of blocks){const {fs,lh:l}=LH(b),L=lb(b);if(L.length<2)continue;
        const ratio=l==null?(L.length>1?(L[1].top-L[0].top)/k/fs:null):l/fs;lh.push({at:'s'+String(s+1).padStart(2,'0')+' f'+f,block:name(b),lines:L.length,fs,lh:l==null?'normal':+(l).toFixed(2),ratio:ratio==null?null:+ratio.toFixed(3),text:b.textContent.replace(/\s+/g,' ').trim().slice(0,60)})}
      /* the sup's top is the top of its glyphs: its baseline (the box top plus the font's ascent) less the glyphs' ink ascent, both from
         the canvas text metrics of the sup's own computed font (the box of a sup is its whole content area, raised by the runtime) */
      const cx=document.createElement('canvas').getContext('2d');
      for(const m of marks.filter(e=>e.tagName==='SUP')){let b=m.parentElement;while(b&&b!==body&&getComputedStyle(b).display==='inline')b=b.parentElement;const L=lb(b);if(!L.length)continue;const R=m.getBoundingClientRect(),c=getComputedStyle(m);
        cx.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;const mt=cx.measureText(m.textContent.trim()),base=R.top+mt.fontBoundingBoxAscent*k,top=base-mt.actualBoundingBoxAscent*k;
        /* on the block's first line? (its baseline inside the first line's text box) */
        if(!(base<=L[0].bottom+1&&base>=L[0].top-.5*parseFloat(c.fontSize)*k))continue;
        let best=null;for(const o of allText){if(o===b||o.contains(b)||b.contains(o))continue;for(const x of lb(o)){if(x.x1<R.left-1||x.x0>R.right+1)continue;if((x.top+x.bottom)/2>=L[0].top)continue;if(!best||x.boxBottom>best.x.boxBottom)best={o,x}}}
        if(!best)continue;const gap=(top-best.x.boxBottom)/k;if(gap>3*LH(b).fs)continue;
        sp.push({at:'s'+String(s+1).padStart(2,'0')+' f'+f,sup:m.textContent,block:name(b),above:name(best.o),gap:+gap.toFixed(2)})}
      return {lh,sp,nb:blocks.length}},[s,f]);
      lhBlocks+=r.lh.length;supFirst+=r.sp.length;r.lh.forEach(x=>LHB.push(x));r.sp.forEach(x=>SPG.push(x))}}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.1-1e-9)),spBad=SPG.filter(x=>!(x.gap>=2));
  const brief=a=>{const M=new Map();a.forEach(x=>{const key=x.at.slice(0,3)+' '+x.block+' '+(x.text||x.sup);const y=M.get(key);if(y){y.frames.push(x.at.slice(5));if(x.gap!=null)y.gap=Math.min(y.gap,x.gap)}else M.set(key,Object.assign({},x,{frames:[x.at.slice(5)]}))});
    return [...M.values()].map(x=>Object.assign(x,{at:x.at.slice(0,3)+' '+x.frames.join('/')}))};
  ok(`every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more, on every frame (${LHB.length} block-frames, ${brief(LHB).length} blocks; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio)):'-'}): ${lhBad.length?'too tight: '+brief(lhBad).map(x=>x.at+' '+x.block+' '+x.lh+'/'+x.fs+' "'+x.text+'"').join('; '):'none too tight'}`,LHB.length>0&&!lhBad.length,brief(lhBad));
  ok(`every sup on the first line of a block is 2 px or more below the line box above it in the neighbouring block (${SPG.length} sup-frames; smallest ${SPG.length?Math.min(...SPG.map(x=>x.gap)):'-'} px): ${spBad.length?'too close: '+brief(spBad).map(x=>x.at+' '+x.block+' "'+x.sup+'" under '+x.above+' '+x.gap+' px').join('; '):'none too close'}`,!spBad.length,brief(spBad));
  /* 15d. the marks inside a liquid (review 02 F1, brief 02a item 1): on every beaker frame of slides 3 and 6 at rest, in the run's theme,
     every mark the drawing lists inside a liquid (meta().inside: beaker 1's wire under the surface and its silver crystals, beaker 2's
     settled solid and its specks, beaker 3's settled powder and its bubbles under the surface) reads 3 : 1 or more against its liquid,
     from the drawn pixels: the best of the mark's outline points against the pixel of its liquid (WCAG 2 ratio, the canvas's device
     pixels); every beaker 1 lists its wire, every after picture its marks */
  const MKC=[],MKW={1:['wire'],2:[],3:[]},MKA={1:['wire','crystal'],2:['solid','speck'],3:['powder','bubble']};
  for(const x of FR.filter(x=>x.sid==='s03'||x.sid==='s06'))for(const h of x.hosts.filter(h=>h.shown&&h.sim==='beakers')){
    const r=await page.evaluate(async([s,f,id])=>{Deck.go(s,f);await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
      const m=Deck.sims[id],me=m.meta(),cv=document.getElementById(id).querySelector('canvas'),k=cv.width/cv.clientWidth,X=cv.getContext('2d');
      const px=([x,y])=>{const d=X.getImageData(Math.floor(x*k),Math.floor(y*k),1,1).data;return {c:'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''),a:d[3]}};
      return {stage:m.get(),theme:document.documentElement.dataset.theme||'light',beakers:((me.drawn||{}).beakers||[]).map(b=>({beaker:b.beaker,after:b.after})),
        inside:Array.isArray(me.inside)?me.inside.map(q=>({beaker:q.beaker,mark:q.mark,liquid:px(q.liquid),pts:q.pts.map(px)})):null}},[x.s,x.f,h.id]);
    const bad=[];if(!r.inside)bad.push('no list of the marks inside a liquid (meta().inside)');
    const marks=(r.inside||[]).map(q=>{const best=Math.max(...q.pts.map(p=>F.contrast(p.c,q.liquid.c)));if(q.liquid.a!==255||q.pts.some(p=>p.a!==255))bad.push('beaker '+q.beaker+' '+q.mark+': a pixel not opaque');
      return {beaker:q.beaker,mark:q.mark,liquid:q.liquid.c,best:Math.round(best*100)/100}});
    r.beakers.forEach(b=>{const want=b.after?MKA[b.beaker]:MKW[b.beaker];want.forEach(w=>{if(r.inside&&!marks.some(q=>q.beaker===b.beaker&&q.mark===w))bad.push('beaker '+b.beaker+(b.after?' after':' start')+': no '+w+' listed')})});
    marks.filter(q=>!(q.best>=3)).forEach(q=>bad.push('beaker '+q.beaker+' '+q.mark+' '+q.best+' : 1 on '+q.liquid));
    MKC.push({at:x.sid+' f'+x.f,stage:r.stage,theme:r.theme,marks,bad})}
  const mkAll=MKC.flatMap(x=>x.marks.map(q=>Object.assign({at:x.at},q))),mkLow=mkAll.reduce((a,q)=>!a||q.best<a.best?q:a,null),mkTh=[...new Set(MKC.map(x=>x.theme))].join(', ');
  ok(`every mark inside a liquid reads 3 : 1 or more against it (review 02 F1), theme ${mkTh} (${mkAll.length} marks on ${MKC.length} beaker frames of slides 3 and 6, from the drawn pixels; lowest ${mkLow?mkLow.best+' : 1, '+mkLow.at+' beaker '+mkLow.beaker+' '+mkLow.mark:'-'})`,
    MKC.length>=10&&mkAll.length>0&&MKC.every(x=>!x.bad.length),MKC.filter(x=>x.bad.length).map(x=>x.at+' '+x.stage+': '+x.bad.slice(0,6).join('; ')+(x.bad.length>6?' (+'+(x.bad.length-6)+')':'')));
  /* 16. ids, hosts, periods, checks, timers, ellipsis, console */
  ok('slides s01 to s26, hosts s<NN>-sim and the oxNum hosts over or beside the scenes (s07-ox, s15-ox, s16-ox, s17-ox, s17-eq)',eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.hosts.every(h=>/^s\d\d-sim$/.test(h)||['s07-ox','s15-ox','s16-ox','s17-ox','s17-eq'].includes(h)),T.hosts);
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===3);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; data-period 1 on slides 1 to 13, 2 on 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=13?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s12:[60],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem63-deck.json',{lineHeights:LHB,supGaps:SPG,tallyKept:TK,res,scenes:scenesAt.map(q=>({key:q.key,scene:q.scene,k:q.k,scale:q.scale,size:q.size})),scales:SC,floorExc:EXC,waters:WD,badgeGaps:BGD,units:UQ,marks:MK,numbers:NV,changes:CV,readingOx:OXD,readingRedox:EQD,arithmetic:ARV,kinds:TY,equations:EQP,badges:BV,captions:CAPF,rest:RST,inside:MKC});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem63 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
