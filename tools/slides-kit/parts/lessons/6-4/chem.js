// Chemistry audit of Lesson 6.4 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from the
// reading's own data (unit6/reading-6-4.html: the element table, MOLS, RX.methane, PATHS, the gallon and EPA's figure, the glossary) with
// its own formula parser, its own molar-mass sum by the display rule and its own path arithmetic (four significant figures in the
// middle). On every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom
// sub-unit, the layout inside its room. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every
// placed instance at the deck's own stages (by slide id, host, stage and room). The methane scene over the deck as 6.2's checks (the
// floors, the waters, one scale) and the molecule row. Every molar mass the slides print equals facts.js's sum and the reading's own
// U2.chem.mmText (run in the reading's page); every grams-to-grams path agrees with the reading's U2.rxn.massToMass; every number the
// slides print recomputed (the amounts, the wrong-path values from their faulty setups, the gallon's numbers and totals, the 7.7% gap);
// every mole ratio's numbers the two coefficients, the known substance on the bottom; every equation parsed, balanced, in lowest terms;
// the hook's drawing and no number but a count; a prediction before every visible animation outcome and no cue naming it; the check
// frames show their subjects and no answer (canvas and DOM), the answer frames their answers, the letters B, C, A, C, B, A, C, A, B, C,
// A and Predict now A, C, B; the checks' wording as plan section 5 prints it (with the report's cuts); the text facts of slides 13, 14,
// 19, 21 to 25; the cognates and meanings of slide 5 against the reading's glossary; the model caption of B6 and the badges of B7 on
// exactly their frames; the notes of B11; every animation that enters a frame opens at rest (motion on); the sub- and superscript
// line-heights and gaps; no ion, charge mark or molar volume anywhere; the period split and the check count against the registry; the
// timers; no ellipsis; no console errors.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,parse,eqParse,balanced,lowest,uni,mmText,pathOf,molPath,coefOf,sigRound,toU,uText,GALL,GAL,OCT,NH3,PATHS,WRONG_RULE}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
/* an equation as printed ("CH₄ + 2O₂ → CO₂ + 2H₂O") to the parser's form ("CH4 + 2O2 -> CO2 + 2H2O") */
const SUBS='₀₁₂₃₄₅₆₇₈₉',asc=t=>t.replace(/[₀-₉]/g,d=>SUBS.indexOf(d)).replace(/\s*→\s*/,' -> ');
const CH4E=PATHS[1].eq,ETHE=PATHS[2].eq,EQS=[OCT,CH4E,NH3,ETHE];
const MODEL='A model: real reactions involve vastly more particles. The motion is schematic.';
const norm=s=>String(s||'').replace(/[\s ]+/g,' ').trim();
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL64);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body (subscripts and
     superscripts as characters; notes and icons out), the visible text outside the check card, the badges and captions, the cue */
  const FR=await page.evaluate(MODEL=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉⁰-⁹⁺⁻])/g,'$1').trim()};
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el,muted=hex(getComputedStyle(document.documentElement).getPropertyValue('--muted').trim());
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st,nb:h.classList.contains('nb')};
          const B=m.host.__boxes||{labels:[],shapes:[]},me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,nb:h.classList.contains('nb'),meta:me,minFont:m.minFont,out:m.outText,
            units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),texts:me.texts||[],panel:window.__panel64(h.id)}});
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>({t:b.textContent.replace(/\s+/g,' ').trim(),muted:hex(getComputedStyle(b).color)===muted,icon:!!b.querySelector('svg'),dashed:getComputedStyle(b).borderTopStyle==='dashed',px:parseFloat(getComputedStyle(b).fontSize)}));
        const caps=[...S.el.querySelectorAll('.simcap')].filter(e=>e.textContent.trim()===MODEL&&vis(e)).map(e=>({px:parseFloat(getComputedStyle(e).fontSize),inCanvas:!!e.closest('canvas')}));
        const ans=document.getElementById(S.id+'-ans');
        out.push({sid:S.id,s,f,show:[].concat(fr.show||[]),timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),badges,caps,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out},MODEL);
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  /* the deck's whole text per slide: every block, shown or not, with the feedback lines; and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻')));return c.textContent.replace(/[\s ]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s ]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s ]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s ]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],scenesAt=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,key=`slide ${x.s+1} frame ${x.f} (${v.sim} ${v.stage})`,bad=[],fits=m.fits!=null?m.fits:(m.facts||{}).fits;frames++;
      const textOnly=v.sim==='stoichMap'&&!((m.facts||{}).stations||[]).length;
      if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(m.minShape==null?!textOnly:!(m.minShape>=60))bad.push('shape '+m.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
      if(m.scene&&m.scene.placed){const e=F.sceneCheck(m.scene,m.scene.scene,m.scene.key);if(e.length)bad.push(m.scene.scene+' '+m.scene.key+': '+e.join('; '));
        scenesAt.push({key,sc:m.scene,scene:m.scene.scene,k:m.scene.key,scale:m.scene.scale,px:m.scene.atoms.map(a=>a.px),shares:m.scene.shares,waters:m.scene.waters})}
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${m.room})${m.scene&&m.scene.placed?', the methane scene at its '+m.scene.key+' key as the reading places it':''}`,!bad.length,bad)}}
  const COVERS=['s03 f5','s03 f6','s07 f0','s08 f9','s08 f10','s10 f0','s11 f7','s11 f8','s12 f0','s12 f7','s15 f6','s16 f0','s16 f1'];
  ok(`frames with an animation: ${frames} host-frames (each shown host on each frame); the frames of animation slides with every host hidden are the rule, prompt, starter and check covers (${covers.join(', ')})`,frames>=100&&eq(covers,COVERS),{frames,covers});
  /* 1b. EPA's bar against the kg axis (review 01 F4, brief 01a item 4): on every frame that shows a gallon host, the laid-out boxes its
     meta() reports (facts.box: EPA's bar with its dashes, the tops of the axis ticks, the x3 bracket, the fuel bar). EPA's bar is drawn
     on exactly the stages epa, x3, vsepa and s18/ask (never o2 or prod: review 01 F3), in every room; its bottom edge, dashes included,
     ends 12 px or more above the tick tops; the x3 bracket 12 px or more clear of the fuel bar and of EPA's bar */
  const EPAST=['epa','x3','vsepa','s18/ask'],GAPS=[];
  for(const x of FR)for(const v of x.hosts.filter(h=>h.shown&&h.sim==='gallon')){const f=(v.meta||{}).facts||{},B=f.box||{},want=EPAST.includes(v.stage);
    const r={at:x.sid+' f'+x.f,stage:v.stage,room:v.meta.room,epa:!!B.epa,meta:!!v.meta.epa,clear:B.epa&&B.ticks?Math.round((B.ticks.y0-B.epa.y1)*10)/10:null,bad:[]};
    if(B.x3){r.x3fuel=B.fuel?Math.round((B.x3.y0-B.fuel.y1)*10)/10:null;r.x3epa=B.epa?Math.round((B.epa.y0-B.x3.y1)*10)/10:null}
    if(!B.ticks)r.bad.push('no laid-out boxes in meta()');
    if(r.epa!==want||r.meta!==want)r.bad.push(want?'EPA\'s bar not laid out':'EPA\'s bar on '+v.stage);
    if(r.epa&&!(r.clear>=12))r.bad.push('EPA\'s bar '+r.clear+' px above the ticks');
    if(B.x3&&!(r.x3fuel>=12&&r.x3epa>=12))r.bad.push('x3 bracket '+r.x3fuel+' / '+r.x3epa+' px');
    GAPS.push(r)}
  const GW=GAPS.filter(r=>EPAST.includes(r.stage));
  ok(`EPA's bar, dashes included, ends 12 px or more above the tops of the axis ticks on every frame that shows it (${GW.map(r=>r.at+' '+r.stage+' '+r.room+' '+r.clear+' px').join(', ')}); `+
    `the x3 bracket clear of the fuel bar and of EPA's bar (${GAPS.filter(r=>r.x3fuel!=null).map(r=>r.at+' '+r.x3fuel+' / '+r.x3epa+' px').join(', ')}); no EPA bar on o2 or prod (${GAPS.filter(r=>/^(o2|prod)$/.test(r.stage)).map(r=>r.at+' '+r.stage+' '+r.room).join(', ')})`,
    GAPS.length>=15&&GW.length>=10&&GAPS.every(r=>!r.bad.length),GAPS.filter(r=>r.bad.length).map(r=>r.at+' '+r.stage+' '+r.room+': '+r.bad.join('; ')));
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===64,unplaced);
  /* 3. the methane scene over the deck: floors, waters, one scale, the C–H rule */
  const low=scenesAt.filter(q=>F.floorFails(q.scene,q.k,q.shares).length).map(q=>q.key+' '+JSON.stringify(F.floorFails(q.scene,q.k,q.shares)));
  const EXC=F.FLOOR_EXC.map(e=>{const at=scenesAt.filter(q=>q.scene===e.scene&&q.k===e.key).map(q=>(q.shares||[]).find(a=>a.atom===e.atom)).filter(Boolean);
    return {scene:e.scene,key:e.key,atom:e.atom,floor:e.disc,frames:at.length,disc:at.length?Math.min(...at.map(a=>a.disc)):null,ink:at.length?Math.min(...at.map(a=>a.ink)):null}});
  ok(`every sphere of the methane scene shows 85% or more of its disc and all of its symbol on every scene frame (${scenesAt.length}), but for the named floor of facts.js FLOOR_EXC (${EXC.map(e=>e.key+' '+e.atom+' '+e.disc+' of its disc, floor '+e.floor+', on '+e.frames+' frames').join('; ')})`,
    scenesAt.length>=9&&!low.length&&EXC.every(e=>e.frames>0&&e.disc>=e.floor&&e.ink>=1),low);
  const CH=scenesAt.map(q=>Object.assign({at:q.key},F.ch4Check(q.sc)||{bad:[]})).filter(c=>c.h);
  ok(`methane: at every deck frame where CH₄ is whole (${CH.length}), no H centre inside the C disc and every H ${F.CH4_FLOOR} of its disc or more`,CH.length>=1&&CH.every(c=>!c.bad.length),CH.filter(c=>c.bad.length));
  const WD=[].concat(...scenesAt.map(q=>(q.waters||[]).map(w=>({where:q.key,particle:w.particle.join(' '),dl:w.dl,da:w.da}))));
  ok(`every whole water on the deck mirrored about its bisector (2 px, 2°): ${WD.length} waters on ${new Set(WD.map(w=>w.where)).size} frames (largest ${Math.max(0,...WD.map(w=>w.dl))} px, ${Math.max(0,...WD.map(w=>w.da))}°)`,WD.length>=2&&WD.every(w=>w.dl<=2&&w.da<=2),WD.filter(w=>w.dl>2||w.da>2));
  const scales=[...new Set(scenesAt.map(q=>q.scale))],small=Math.min(...[].concat(...scenesAt.map(q=>q.px)));
  ok(`one scale for the methane scene on every frame: ${scales.join('/')} px per pm (6.2's ${F.K3}), smallest sphere ${small} px`,scales.length===1&&scales[0]===F.K3&&small>=60,scales);
  /* 4. the numbers: the reading's own engine in its page, then every molar mass, path, ratio and amount the slides print */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit6/reading-6-4.html'));await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.massToMass,null,{timeout:20000});
  const FORMS=['C8H18','O2','CO2','H2O','CH4','N2','H2','NH3','C2H5OH'];
  const PTH=[['g1 (slides 10, 12, 22)',OCT,'C8H18','CO2','1.00'],['w2 (slide 19 we do)',OCT,'C8H18','H2O','1.00'],['p1 (slide 15)',CH4E,'CH4','O2','10.0'],['slide 11 check',CH4E,'CH4','O2','5.00'],
    ['eth (slides 15, 19)',ETHE,'C2H5OH','CO2','46.0'],['w1 (slide 19 I do)',NH3,'N2','NH3','14.0'],...['CO2','O2','H2O'].map(b=>['the gallon '+b+' (slides 16, 17)',OCT,'C8H18',b,GALL.g])];
  const RE=await rp.evaluate(([forms,paths])=>({mm:forms.map(f=>[f,U2.chem.mmText(f)]),paths:paths.map(([k,e,a,b,g])=>{const r=U2.rxn.massToMass(e,a,+g,b);
    return {k,n1:r.molGiven,n2:r.molWanted,g:r.g,na:U2.chem.roundSig(r.molGiven,4),nb:U2.chem.roundSig(r.molWanted,4),gb:U2.chem.roundSig(r.g,U2.chem.sig(g)),num:r.ratio.num,den:r.ratio.den}})}),[FORMS,PTH]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:mmText(f),same:t===mmText(f)}));
  const rel=(a,b)=>Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));
  const PD=RE.paths.map(r=>{const p=PTH.find(x=>x[0]===r.k),P=pathOf(p[1],p[2],p[3],p[4]);
    return {k:r.k,reading:[r.na,r.nb,r.gb],facts:[P.na,P.nb,P.gb],same:rel(r.n1,P.n1)&&rel(r.n2,P.n2)&&rel(r.g,P.gB)&&r.na===P.na&&r.nb===P.nb&&r.gb===P.gb&&r.num===P.num&&r.den===P.den}});
  ok(`the molar masses of facts.js (its own sum of the reading's atomic masses by the display rule) equal the reading's own U2.chem.mmText, run in its page (${MMD.map(d=>d.f+' '+d.facts).join(', ')})`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  ok(`every grams-to-grams path on the deck equals the reading's own U2.rxn.massToMass, run in its page, its amounts by U2.chem.roundSig (${PD.map(d=>d.k+': '+d.facts.join(' → ')).join('; ')})`,PD.every(d=>d.same)&&PD.length===9,PD.filter(d=>!d.same));
  /* every molar mass printed on the slides' text and feedback: a listed formula's, equal to facts.js's and the reading's */
  const MMP=[['s10','C8H18'],['s10','CO2'],['s11','CH4'],['s11','O2'],['s12','C8H18'],['s12','CO2'],['s15','CH4'],['s15','O2'],['s15','CO2'],['s16','H2O'],['s19','N2'],['s19','NH3'],['s19','H2O']];
  const MMV=MMP.map(([sid,f])=>{const v=mmText(f),r=(RE.mm.find(x=>x[0]===f)||[])[1];return {sid,f,v,reading:r,seen:DT[sidx(sid)].includes(v+' g/mol')}});
  const allMM=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+\.\d+) g\/mol/g)].map(m=>({sid:'s'+String(i+1).padStart(2,'0'),v:m[1]})))),strayMM=allMM.filter(a=>!MMV.some(m=>m.sid===a.sid&&m.v===a.v));
  ok(`every molar mass the slides print (${MMV.map(m=>'slide '+sn(m.sid)+' '+uni(m.f)+' '+m.v).join(', ')}) is facts.js's sum and the reading's mmText; no other "g/mol" number on any slide`,MMV.every(m=>m.seen&&m.v===m.reading)&&!strayMM.length,{missing:MMV.filter(m=>!m.seen||m.v!==m.reading),stray:strayMM});
  /* every amount the slides print, recomputed: [slide, the text as printed, recomputed value equal to it] */
  const P=k=>pathOf(...PTH.find(x=>x[0].startsWith(k)).slice(1)),g1=P('g1'),w2=P('w2'),p1=P('p1'),c11=P('slide 11'),eth=P('eth'),w1=P('w1'),G=GALL.P,K=GALL.kg;
  const s3=v=>sigRound(v,3),s4=v=>sigRound(v,4),mp=(e,a,b,n)=>molPath(e,a,b,n).shown;
  const W=(name,Pp,sf)=>sigRound(WRONG_RULE[name](Pp),sf);
  const AR=[
    ['s06','4.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 32.0 mol CO₂.',mp(OCT,'C8H18','CO2','4.00')==='32.0'],
    ['s06','1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 8.00 mol.',mp(OCT,'C8H18','CO2','1.00')==='8.00'],
    ['s06','16.0 mol',s3(1.00*16)==='16.0'],['s06','1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈',coefOf(OCT,'CO2')===16&&coefOf(OCT,'C8H18')===2],
    ['s07','0.500 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 6.25 mol O₂.',mp(OCT,'C8H18','O2','0.500')==='6.25'],
    ['s07','More oxygen than octane: the coefficient of O₂ is larger.',coefOf(OCT,'O2')>coefOf(OCT,'C8H18')],
    ['s08','Methane: 3 molecules in, 3 out.',F.MCOUNT.l===3&&F.MCOUNT.r===3],['s08','Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out.',eq(F.coefs(OCT),[2,25,16,18])&&2+25===27&&16+18===34],
    ['s08','Count the molecules: 3 before, 3 after.',F.MCOUNT.l===3&&F.MCOUNT.r===3],
    ['s09','How many mol of H₂O from 3.00 mol CH₄?',true],['s09','6.00 mol H₂O. The ratio is 2 mol H₂O / 1 mol CH₄.',mp(CH4E,'CH4','H2O','3.00')==='6.00'],
    ['s09','4.00 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 50.0 mol.',mp(OCT,'C8H18','O2','4.00')==='50.0'],['s09','100. mol',s3(4.00*25)==='100'],['s09','0.320 mol',s3(4.00*2/25)==='0.320'],
    ['s10','Step 1. Divide by 114.23 g/mol. Grams cancel: 0.008754 mol.',g1.Ma==='114.23'&&g1.na==='0.008754'],['s10','Step 2. Multiply by 16/2. Moles of octane cancel: 0.07003 mol CO₂.',g1.num===16&&g1.den===2&&g1.nb==='0.07003'],
    ['s10','Step 3. Multiply by 44.01 g/mol: 3.08 g CO₂.',g1.Mb==='44.01'&&g1.gb==='3.08'],
    ['s11','16 mol CO₂ is 704.16 g. 2 mol octane is 228.46 g.',uText(16*toU(mmText('CO2')),2)==='704.16'&&uText(2*toU(mmText('C8H18')),2)==='228.46'],
    ['s11','Mass goes about 3 to 1, not 8 to 1.',Math.round(704.16/228.46)===3&&16/2===8],
    ['s11','5.00 g ÷ 16.04 g/mol = 0.3117 mol CH₄; × 2 = 0.6234 mol O₂; × 32.00 g/mol = 19.95 g.',c11.Ma==='16.04'&&s4(c11.n1)==='0.3117'&&c11.num/c11.den===2&&c11.na==='0.3117'&&c11.nb==='0.6234'&&c11.Mb==='32.00'&&s4(c11.gB)==='19.95'],
    ['s11','10.0 g',s3(5.00*2)==='10.0'],['s11','9.98 g',s3(c11.n1*+c11.Mb)==='9.98'],['s11','320 g',s3(5.00*2*+c11.Mb)==='320'],
    ['s12','The right path: 1.00 g octane makes 3.08 g CO₂.',g1.gb==='3.08'],
    ['s12','The ratio upside down: 0.0482 g.',W('upside down',g1,3)==='0.0482'],['s12','No mole ratio: 0.385 g.',W('no mole ratio',g1,3)==='0.385'],
    ['s12','Grams compared by coefficients: 8.00 g.',W('grams by coefficients',g1,3)==='8.00'],['s12','A coefficient used twice: 49.3 g.',W('coefficient used twice',g1,3)==='49.3'],
    ['s12','1.00 × 16/2 × 44.01 = 352 g CO₂',W('grams as moles',g1,3)==='352'],['s12','Divide by 114.23 g/mol first: 3.08 g.',g1.gb==='3.08'],
    ['s14','18 mol H₂O / 2 mol C₈H₁₈',coefOf(OCT,'H2O')===18&&coefOf(OCT,'C8H18')===2],
    ['s15','10.0 g ÷ 16.04 g/mol = 0.6234 mol CH₄.',p1.na==='0.6234'],['s15','× 2 mol O₂ / 1 mol CH₄ = 1.247 mol O₂.',p1.num===2&&p1.den===1&&p1.nb==='1.247'],['s15','× 32.00 g/mol = 39.9 g O₂.',p1.gb==='39.9'],
    ['s15','Twice the moles, and each mole of O₂ has twice the mass.',p1.num/p1.den===2&&Math.abs(+p1.Mb/+p1.Ma-2)<.01],
    ['s15','A. 0.9985 mol × 2 = 1.997 mol CO₂; × 44.01 g/mol = 87.9 g.',eth.na==='0.9985'&&eth.num/eth.den===2&&eth.nb==='1.997'&&eth.gb==='87.9'],['s15','43.9 g',s3(eth.n1*+eth.Mb)==='43.9'],['s15','92.0 g',s3(46.0*2)==='92.0'],
    ['s16','3.785 L × 1000 mL/L × 0.703 g/mL = 2661 g. That is 2.66 kg, below 3.785 kg',GAL.L==='3.785'&&GAL.density==='0.703'&&GALL.g==='2661'&&K.C8H18==='2.66'&&2.66<3.785],
    ['s16','2661 g of octane makes 8202 g of CO₂, or 8.20 kg.',G.CO2.gb==='8202'&&K.CO2==='8.20'],['s16','8202 g ÷ 2661 g = 3.08. Each gram of octane makes 3.08 g of CO₂.',s3(8202/2661)==='3.08'&&g1.gb==='3.08'],
    ['s16','B. 23.30 mol × 18/2 = 209.7 mol H₂O; × 18.02 g/mol = 3.78 kg.',G.H2O.na==='23.30'&&G.H2O.num===18&&G.H2O.den===2&&G.H2O.nb==='209.7'&&G.H2O.Mb==='18.02'&&K.H2O==='3.78'],
    ['s16','0.420 kg',s3(G.H2O.n1*+G.H2O.Mb/1000)==='0.420'],['s16','23.9 kg',s3(2661*9/1000)==='23.9'],
    ['s17','23.30 mol × 25/2 = 291.2 mol O₂: 9318 g, or 9.32 kg.',G.O2.na==='23.30'&&G.O2.nb==='291.2'&&G.O2.gb==='9318'&&K.O2==='9.32'],
    ['s17','Reactants: 2.66 kg + 9.32 kg = 11.98 kg.',K.react==='11.98'&&(266+932)===1198],['s17','Products: 8.20 kg of CO₂ + 3.78 kg of water = 11.98 kg.',K.prod==='11.98'&&(820+378)===1198],
    ['s17','The gallon uses 9.32 kg of oxygen.',K.O2==='9.32'],
    ['s18','Octane model: 8.20 kg of CO₂. EPA, for gasoline: 8.887 kg.',K.CO2==='8.20'&&K.EPA==='8.887'&&GAL.epaG===8887],['s18','The model is about 8% lower.',GALL.gapShown==='about 8% lower'&&Math.abs(GALL.gap-7.71)<.01],
    ['s19','14.0 g ÷ 28.01 g/mol = 0.4998 mol N₂.',w1.Ma==='28.01'&&w1.na==='0.4998'],['s19','× 2/1, then × 17.03 g/mol = 17.0 g NH₃.',w1.num===2&&w1.den===1&&w1.Mb==='17.03'&&w1.gb==='17.0'],
    ['s19','0.008754 mol × 18/2 = 0.07879 mol; × 18.02 g/mol = 1.42 g H₂O.',w2.na==='0.008754'&&w2.num===18&&w2.den===2&&w2.nb==='0.07879'&&w2.Mb==='18.02'&&w2.gb==='1.42'],
    ['s19','5.00 mol × 2 mol H₂O / 1 mol CH₄ = 10.0 mol H₂O.',mp(CH4E,'CH4','H2O','5.00')==='10.0'],
    ['s19','A student gets 21.97 g CO₂ from 46.0 g ethanol.',W('upside down',eth,4)==='21.97'],['s19','2 mol CO₂ / 1 mol C₂H₅OH gives 87.89 g.',s4(eth.gB)==='87.89'],
    ['s21','A student writes 4.00 mol octane × 2/16 = 0.500 mol CO₂.',s3(4.00*2/16)==='0.500'],['s21','So 4.00 mol of octane makes 32.0 mol of CO₂.',mp(OCT,'C8H18','CO2','4.00')==='32.0'],
    ['s22','A student says 1.00 g of octane makes 8.00 g of CO₂. The reason given: 16 ÷ 2 = 8.',W('grams by coefficients',g1,3)==='8.00'],['s22','Going through moles gives 3.08 g of CO₂.',g1.gb==='3.08'],
    ['s23','Does EPA\'s 8.887 kg prove the octane answer wrong?',K.EPA==='8.887'],['s23','The octane model gives 8.20 kg of CO₂. Real gasoline is a mixture, not pure octane. So the gap of about 8% is the model\'s limit, not an error.',K.CO2==='8.20'&&Math.round(GALL.gap)===8],
    ['s24','A gallon of octane, 2.66 kg, makes 8.20 kg of CO₂.',K.C8H18==='2.66'&&K.CO2==='8.20'],['s24','The extra mass comes from 9.32 kg of oxygen in the air.',K.O2==='9.32'],
    ['s24','Octane: 27 mol in, 34 mol out.',2+25===27&&16+18===34],['s24','Octane gives 8.20 kg.',K.CO2==='8.20']];
  const ARV=AR.map(([sid,t,v])=>({sid,t,v:!!v,seen:DT[sidx(sid)].includes(t)}));
  ok(`every amount the slides print, recomputed by facts.js (${ARV.length} lines: the mole-to-mole results, the three steps and their middle amounts at four significant figures, the wrong options and the five wrong paths from their faulty setups, the gallon's 2661 g, 8202 g, 9318 g, 3.78 kg and the totals 11.98 = 11.98 kg, the 7.7% gap as "about 8%", the you-do and checkpoint numbers)`,
    ARV.every(a=>a.v&&a.seen),ARV.filter(a=>!a.v||!a.seen));
  /* every mole ratio printed on the slides: its numbers are the two coefficients of the equation that holds both substances, the known
     substance on the bottom; the two deliberate wrong options of slide 7 named */
  const RT={'16 mol CO₂ / 2 mol C₈H₁₈':'C8H18','25 mol O₂ / 2 mol C₈H₁₈':'C8H18','2 mol NH₃ / 3 mol H₂':'H2','2 mol H₂O / 1 mol CH₄':'CH4','2 mol O₂ / 1 mol CH₄':'CH4',
    '18 mol H₂O / 2 mol C₈H₁₈':'C8H18','2 mol CO₂ / 1 mol C₂H₅OH':'C2H5OH','3 mol H₂ / 2 mol NH₃':'wrong: upside down (slide 7 option A)','1 mol NH₃ / 1 mol H₂':'wrong: not the coefficients (slide 7 option B)'};
  const RX=/(\d+) mol ([A-Z][A-Za-z₀-₉]*) \/ (\d+) mol ([A-Z][A-Za-z₀-₉]*)/g;
  const RF=[].concat(...DT.map((t,i)=>[...t.matchAll(RX)].map(m=>({sid:i+1,r:m[0],num:+m[1],top:asc(m[2]),den:+m[3],bot:asc(m[4])}))));
  const RV=RF.map(r=>{const E=EQS.filter(e=>{const T=eqParse(e);const fs=T.L.concat(T.R).map(t=>t.f);return fs.includes(r.top)&&fs.includes(r.bot)}),k=RT[r.r];
    const coefs=E.length===1&&coefOf(E[0],r.top)===r.num&&coefOf(E[0],r.bot)===r.den;return Object.assign(r,{eq:E[0]||null,known:k||null,ok:!!k&&(/^wrong/.test(k)?(k.includes('option A')?coefs&&r.bot!=='H2':!coefs):coefs&&r.bot===k)})});
  ok(`every mole ratio the slides print (${[...new Set(RV.map(r=>r.r))].join('; ')}): its numbers the two coefficients of the one equation that holds both substances, the known substance on the bottom; slide 7's wrong options A (upside down) and B (not the coefficients) only on slide 7`,
    RV.length>=15&&RV.every(r=>r.ok)&&Object.keys(RT).every(k=>RV.some(r=>r.r===k))&&RV.filter(r=>/^wrong/.test(r.known)).every(r=>r.sid===7),RV.filter(r=>!r.ok));
  /* every equation printed on the slides (text and feedback): parsed; balanced and in lowest terms */
  const EL='(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)',ST='(?:\\((?:s|l|g|aq)\\))?',TM='\\d*'+EL+'+'+ST;
  const EQRE=new RegExp('(?:'+TM+' \\+ )*'+TM+' → '+TM+'(?: \\+ '+TM+')*','g');
  const EQP=[...new Set([].concat(...DT.map(t=>[...t.matchAll(EQRE)].map(m=>m[0]))))].map(e=>{const a=asc(e).replace(/\((?:s|l|g|aq)\)/g,'');let E=null,err=null;try{E=eqParse(a);E.L.concat(E.R).forEach(t=>{const p=parse(t.f);if(!Object.keys(p).length||Object.keys(p).some(s=>!/^[A-Z][a-z]?$/.test(s)))throw new Error('formula '+t.f)})}catch(x){err=x.message}
    return {e,a,err,bal:E?balanced(a):null,low:E?lowest(a):null,known:EQS.includes(a)}});
  ok(`every equation printed on the slides parses (${EQP.length} distinct: ${EQP.map(x=>x.e).join('; ')}), is balanced in lowest terms, and is one of the reading's four (octane, methane, ammonia, ethanol)`,EQP.length===4&&EQP.every(x=>!x.err&&x.bal&&x.low&&x.known),EQP.filter(x=>x.err||!(x.bal&&x.low&&x.known)));
  /* 5. the hook: the snacks drawn (STAGES above), and no number but a count on the slide's text or on its canvas */
  const s2=await page.evaluate(()=>{const c=document.getElementById('s02').cloneNode(true);c.querySelectorAll('.notes,script,svg').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ')});
  const s2c=[...new Set([].concat(...slideFR('s02').map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text)))))))];
  const nums=(s2.match(/\d+(?:\.\d+)?/g)||[]).concat(...s2c.map(t=>t.match(/\d+(?:\.\d+)?/g)||[]));
  ok(`slide 2 the hook: only counts (${[...new Set(nums)].join(', ')}) on the slide's text and its canvas (${s2c.length} canvas texts: ${s2c.join(' | ')}), no mass, no unit`,nums.length>0&&nums.every(n=>['1','2','10','20'].includes(n))&&!/\b(?:k?g|mol|grams?|kilograms?)\b/i.test(s2+' '+s2c.join(' ')),{nums,s2c});
  /* 6. a prediction before every visible animation outcome: the prompt's frame comes before the outcome's first frame and still shows an
     earlier stage; nothing visible on its frame outside the prompt states the answer; and while it is open no cue names the outcome */
  const PR=[['s02','s02-l2','s02-sim','ten','s02-l3',['10 apples','20 grapes'],/20|grape/i],['s02','s02-l4','s02-sim','scale/tip','s02-l5',['The apple side','less mass'],/apple|grape|down|left|right/i],
    ['s02','s02-l6','s02-sim','add/tip','s02-l7',['outweigh','add mass'],/apple|grape|down|left|outweigh/i],['s03','s03-l1','s03-sim','epa','s03-l2',['8,887','8.887','three times'],/more|less|8|three/i],
    ['s06','s06-p1','s06-sim','moles','s06-p3',['16 mol','count moles too'],/16/],['s07','s07-p1','s07-sim','m2/result','s07-p3',['6.25','25 mol O₂ / 2 mol'],/\b2\b|25|bottom/i],
    ['s08','s08-p1','s08-sim','methane/form','s08-p4',['does not change','3 before'],/same|change|conserv|stay/i],['s10','s10-p1','s10-sim','g1/s1','s10-p2',['Grams cancel','0.008754'],/gram|cancel/i],
    ['s11','s11-p2','s11-sim','mm','s11-p3',['g/mol','own molar mass'],/no\b|own|molar|g\/mol/i],['s12','s12-p1','s12-sim','wp/upside','s12-p2',['0.0482','0.385','8.00 g','49.3'],/close|far|0\.|8\.00|49/i],
    ['s16','s16-pr','s16-sim','gal/vol','s16-p0',['2661','2.66 kg','less dense'],/less|more|2661|2\.66/i],['s17','s17-p1','s17-sim','o2','s17-p3',['9.32','oxygen','11.98'],/oxygen|O₂|air|9\.32/i],
    ['s18','s18-p1','s18-sim','vsepa','s18-p2',['8%','lower'],/8%|lower|gap|wrong|mixture/i]];
  const PT=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉';return Object.fromEntries(ids.map(i=>{const e=document.getElementById(i);if(!e)return [i,''];const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
    return [i,c.textContent.replace(/[\s ]+/g,' ').trim()]}))},PR.map(p=>p[1]));
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),inc=(r,id)=>r.show.includes(id),pf=R.findIndex(r=>inc(r,p)),af=R.findIndex(r=>inc(r,a)),hs=r=>r.hosts.find(h=>h.id===host)||{},sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(PT[p],'')].concat(...v.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text)))).join(' | '),hit=forb.filter(w=>hay.includes(w));
    ok(`slide ${sn(sid)}: the prediction "${PT[p]}" (frame ${pf}) comes before ${host} ${st} (frame ${sf}); its frame shows ${pf>=0?(hs(v).shown?hs(v).stage:'no animation'):'?'} and none of ${forb.map(w=>'"'+w+'"').join(', ')} outside the prompt`,
      pf>=0&&sf>pf&&af>pf&&!(hs(v).shown&&hs(v).stage===st)&&/\?/.test(PT[p])&&!hit.length,{frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-')),hit});
    const cs=R.slice(pf,af).map(r=>({f:r.f,c:r.cue.replace(/^Next ▶ /,'')}));PRS.push(sid+' f'+pf+' to f'+(af-1)+' "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, the prompt's frame to the frame before its answer): ${PRS.join('; ')}`,!cueLeak.length&&PRS.length===PR.length,cueLeak);
  /* 7. the checks: wording as plan section 5 prints it (with the report's cuts); letters; subjects and answers; nothing before the check
     shows its answer; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], [id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),setup:X(c.querySelector('.setupl')),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s ]+/g,' ')),
      lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null}))});
  const PLAN={'s04-q1':['Do the coefficients also count moles?',['Yes, moles as well as molecules','No, molecules only','No, they count grams'],null,null,'col'],
    's04-q2':['Is the number of moles the same on both sides?',['Yes: mass is conserved','Yes: atoms are conserved','No, the number of moles can change'],null,null,'col'],
    's04-q3':['Pure octane in place of gasoline: does it match EPA\'s 8.887 kg?',['Yes, exactly','Close, but not the same','No, it gives far more'],null,null,'col'],
    's06-check':['How many moles of CO₂ form from 1.00 mol of octane?',['16.0 mol','8.00 mol','1.00 mol'],['16 mol CO₂ forms from 2 mol of octane. One mole makes half.','Right. 1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 8.00 mol. Each mole of octane makes 8 mol of CO₂.','That treats the ratio as 1 to 1. Use 16 and 2.'],'B. 1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 8.00 mol. Each mole of octane makes 8 mol of CO₂.','row'],
    's07-check':['Which ratio turns mol H₂ into mol NH₃?',['3 mol H₂ / 2 mol NH₃','1 mol NH₃ / 1 mol H₂','2 mol NH₃ / 3 mol H₂'],['That ratio is upside down. Nothing would cancel.','The coefficients are 3 and 2, not 1 and 1.','Right. mol H₂ goes on the bottom, so it cancels.'],'C. mol H₂ goes on the bottom, so it cancels.','col'],
    's08-check':['In a balanced equation, what is always the same on both sides?',['The number of atoms of each element','The number of moles','The number of molecules'],['Right. Atoms are rearranged. So mass is conserved too.','Moles can change: 27 mol in, 34 mol out for octane.','Molecules can change, as in the octane equation.'],'A. Atoms are rearranged. So mass is conserved.','col'],
    's09-check':['How many moles of O₂ are needed to burn 4.00 mol of octane?',['100. mol','0.320 mol','50.0 mol'],['That uses 25 per mole. The equation has 25 for every 2.','That ratio is upside down. Put mol C₈H₁₈ on the bottom.','Right. 4.00 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 50.0 mol.'],'C. 4.00 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 50.0 mol.','row'],
    's10-check':['From grams of a reactant, what is the first step?',['Multiply by the mole ratio.','Divide by the reactant\'s molar mass.','Multiply by the product\'s molar mass.'],['The ratio compares moles. Change grams to moles first.','Right. The mole ratio works only on moles.','That is the last step, after the mole ratio.'],'B. The mole ratio works only on moles.','col'],
    's11-check':['CH₄ + 2O₂ → CO₂ + 2H₂O. What mass of O₂ does 5.00 g of CH₄ need?',['19.95 g','10.0 g','9.98 g','320 g'],['Right. 5.00 g ÷ 16.04 g/mol = 0.3117 mol CH₄; × 2 = 0.6234 mol O₂; × 32.00 g/mol = 19.95 g.','That compares grams by coefficients: 5.00 g × 2. Go through moles.','That skips the mole ratio. Each mole of CH₄ needs 2 mol of O₂.','That uses 5.00 as moles. Divide by 16.04 g/mol first.'],'A. 5.00 g ÷ 16.04 g/mol = 0.3117 mol CH₄; × 2 = 0.6234 mol O₂; × 32.00 g/mol = 19.95 g.','row'],
    's12-check':['For 1.00 g of octane, what went wrong?',['The mole ratio is upside down.','The molar mass of CO₂ is wrong.','Grams of octane were used as moles.'],['16/2 is the right way up. Grams never became moles.','44.01 g/mol is right. The first step is missing.','Right. Divide by 114.23 g/mol first. The answer is 3.08 g.'],'C. Divide by 114.23 g/mol first: 3.08 g.','col'],
    's15-check':['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. What mass of CO₂ forms from 46.0 g of ethanol?',['87.9 g','43.9 g','92.0 g'],['Right. 0.9985 mol × 2 = 1.997 mol CO₂; × 44.01 g/mol = 87.9 g.','That skips the mole ratio. Each mole makes 2 mol of CO₂.','That compares grams by coefficients: 46.0 × 2. Go through moles.'],'A. 0.9985 mol × 2 = 1.997 mol CO₂; × 44.01 g/mol = 87.9 g.','row'],
    's16-check':['What mass of water forms when the gallon of octane, 2661 g, burns?',['0.420 kg','3.78 kg','23.9 kg'],['That skips the mole ratio. Each mole of octane makes 9 mol of water.','Right. 23.30 mol × 18/2 = 209.7 mol H₂O; × 18.02 g/mol = 3.78 kg.','That compares grams by coefficients: 2661 g × 9.'],'B. 23.30 mol × 18/2 = 209.7 mol H₂O; × 18.02 g/mol = 3.78 kg.','row'],
    's17-check':['Where does the extra mass come from?',['Burning creates new mass.','Gases have more mass.','Oxygen from the air joins the carbon and hydrogen of the fuel.'],['Mass is conserved in every reaction.','The state adds no mass. Count the 9.32 kg of oxygen.','Right. The gallon uses 9.32 kg of oxygen. Both sides total 11.98 kg.'],'C. The gallon uses 9.32 kg of oxygen.','col'],
    's18-check':['What best explains the difference?',['Gasoline is a mixture, so its density and carbon content differ.','The calculation loses some carbon dioxide.','EPA counts the water as carbon dioxide.'],['Right. Octane is a model fuel. EPA\'s figure is for real gasoline.','The calculation conserves mass. The difference is in the fuel.','EPA\'s figure is carbon dioxide only.'],'A. Octane is a model fuel.','col']};
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'C',s10:'B',s11:'A',s12:'C',s15:'A',s16:'B',s17:'C',s18:'A'};
  const CQbad=Object.entries(PLAN).filter(([id,[q,o,fb,a,lay]])=>{const c=CQ.find(x=>x.id===id);return !c||c.q!==q||!eq(c.opts,o)||(fb&&!eq(c.fb,fb))||(a&&c.ans!==a)||c.lay!==lay||!eq(c.letters,'ABCD'.slice(0,o.length).split(''))}).map(([id])=>({id,got:CQ.find(x=>x.id===id)}));
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length<=14))); /* words as the readability audit counts them: tokens with a letter */
  const s12s=(CQ.find(c=>c.id==='s12-check')||{}).setup;
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines and answer line as plan section 5 prints them (the report's cuts on slides 4, 7, 8, 10, 12, 17 and 18), letters A, B, C (A to D on slide 11); options in one row where the plan says "one row" (slides 6, 9, 11, 15, 16), stacked where it says "stacked"; Predict now in pick mode; slide 12's setup line "${s12s}"; feedback sentences of 14 words or fewer`,
    CQ.length===14&&!CQbad.length&&fbw&&['s04-q1','s04-q2','s04-q3'].every(id=>(CQ.find(c=>c.id===id)||{}).mode==='pick')&&s12s==='1.00 × 16/2 × 44.01 = 352 g CO₂',CQbad);
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:''};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12, 15 to 18; the plan's B, C, A, C, B, A, C, A, B, C, A), data-ok on that option only, its feedback line the "Right." line, the answer line starting with its letter`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, C, B, A, C, A, B, C, A'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  /* each check: the host and stage on the check frame (null: the check alone, no animation shown), on the answer frame; canvas words no
     check frame may show; text no check frame may show outside the card; text no frame before the check shows */
  const CK={s06:[['s06-sim','eq'],['s06-sim','eq'],/8\.00|mol/,/8\.00 mol|Each mole of octane makes 8/,/8\.00 mol|Each mole of octane makes 8/],
    s07:[['s07-sim','nh3/eq'],['s07-sim','nh3/ratio'],/mol/,/goes on the bottom, so it cancels/,/mol H₂ goes on the bottom/],
    s08:[null,null,null,/Atoms are rearranged/,/Atoms are rearranged/],
    s09:[['s09-sim','eq'],['s09-sim','eq'],/50\.0|mol/,/50\.0 mol/,/50\.0/],
    s10:[['s10-sim','g1/given'],['s10-sim','g1/s1'],/114\.23|0\.008754|÷/,/works only on moles/,/works only on moles/],
    s11:[null,null,null,/0\.3117|0\.6234|19\.95/,/0\.3117|19\.95/],
    s12:[null,['s12-sim','wp/asmoles'],null,/Divide by 114\.23 g\/mol first/,/Divide by 114\.23 g\/mol first/],
    s15:[null,['s15-sim','eth/result'],null,/0\.9985|1\.997|87\.9/,/0\.9985|1\.997|87\.9/],
    s16:[['s16-sim','eq'],['s16-sim','gal/h2o'],/3\.78|209\.7|mol|kg/,/209\.7|3\.78 kg/,/209\.7|3\.78 kg/],
    s17:[['s17-sim','s17/ask'],['s17-sim','prod'],/(?<!C)O₂|11\.98|9\.32|oxygen/,/uses 9\.32 kg/,/The gallon uses 9\.32 kg/],
    s18:[['s18-sim','s18/ask'],['s18-sim','vsepa'],/8%|lower/,/Octane is a model fuel\./,/Octane is a model fuel\./]};
  for(const [sid,[q,a,cv,tx,pre]] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans'));
    const hs=(r,id)=>r.hosts.find(h=>h.id===id)||{},shownH=r=>r.hosts.filter(h=>h.shown),cvs=r=>[].concat(...shownH(r).map(h=>h.labels.map(l=>l.text).concat(h.texts))),Q=R[qf]||{hosts:[]},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: ${q?'the animation at '+q[1]+' (its subject)':'the check alone (its subject is in the card), no animation shown'}, the answer line hidden, no option marked, no answer on the canvas${cv?' ('+cv.source+')':''} or elsewhere on the slide (${tx.source})`,
      Q.checkShown&&(q?(hs(Q,q[0]).shown&&hs(Q,q[0]).stage===q[1]):!shownH(Q).length)&&!Q.ans&&!Q.marked.length&&!(cv&&cvs(Q).some(l=>cv.test(l)))&&!tx.test(Q.outside),{stage:q?hs(Q,q[0]).stage:null,shown:shownH(Q).map(h=>h.id),ans:Q.ans,marked:Q.marked,canvas:cv?cvs(Q).filter(l=>cv.test(l)):[],text:(Q.outside||'').match(tx)});
    ok(`slide ${sn(sid)} answer frame ${af}: ${a?'the animation at '+a[1]+', ':''}the answer line shown, option ${RIGHT[sid]} marked right and no other`,af===qf+1&&(!a||(hs(A,a[0]).shown&&hs(A,a[0]).stage===a[1]))&&A.ans&&A.marked.length===1&&new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(A.marked[0]),{stage:a?hs(A,a[0]).stage:null,ans:A.ans,marked:A.marked});
    const before=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer (${pre.source})`,qf>=0&&!before.length,before.map(b=>b.f))}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.show.includes(sid+'-check')),af=R.findIndex(r=>r.show.includes(sid+'-ans'));return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.show.includes(sid+'-ans'));
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok(`the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option`,CUE.every(c=>c.q==='Next ▶ check'&&c.a==='Next ▶ answer')&&!leak.length,{cues:CUE.filter(c=>c.q!=='Next ▶ check'||c.a!=='Next ▶ answer'),leak});
  /* 8. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    return {s13r:['s13-r1','s13-r2'].map(i=>[one('#'+i+' .tag'),one('#'+i+' p:not(.tag)')]),rsl:one('#s13-rs .lbl'),rsc:all('#s13-rs .chip'),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14 .qrow .card'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:all('#s19-steps .steps li>span:last-child'),s19i:[one('#s19-i .tag'),...all('#s19-i .isteps li')],s19w:[one('#s19-w .tag'),...all('#s19-w .isteps li')],s19q:all('#s19-yd .yq'),s19a:all('#s19-yd .ya'),s19yq:one('#s19-yq .card'),
      s20:all('#s20 .steprows li').map(t=>t),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+' .card.prompt'),read:one('#'+p+'-read'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think'),one('#'+p+'-talk')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason'),q:one('#s24-p'+i+' .q')})),hands:one('#s24 .handsup'),
      dq24:one('#s24-B .dq p'),dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),
      s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span, #s24-bank2>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),X(w.querySelector('.es')).replace(/^\(|\)$/g,''),X(w.querySelector('.m'))]),wcEs:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('.t .es')),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  ok('slide 13: the review table\'s first two rows as cards (moles of B from moles of A: the mole ratio; grams of B from grams of A: the three steps); the conserves strip a label line and three chips (no sentence); the thread line; the write frame and the bank',
    eq(T.s13r,[['Moles of B from moles of A','Multiply by the mole ratio.'],['Grams of B from grams of A','Divide by A\'s molar mass. Multiply by the mole ratio. Multiply by B\'s molar mass.']])&&T.rsl==='A balanced equation'&&eq(T.rsc,['atoms: always the same','mass: always the same','moles: can change'])&&!T.rsc.some(c=>/\./.test(c))
    &&T.thread==='Go through moles.'&&eq(T.s13f,['To go from grams of A to grams of B, I ____.'])&&eq(T.s13b,['molar mass','mole ratio','coefficient','cancel']),{r:T.s13r,rs:[T.rsl,T.rsc],f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook."; the three questions and answers as plan section 5 prints them (question 1 split at the equation: the report\'s cut); the ratio\'s numbers the coefficients 18 and 2, octane on the bottom',
    T.s14p==='Answer in your notebook.'&&eq(T.s14q,['2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O. Write the ratio from mol C₈H₁₈ to mol H₂O.','What is always the same in a balanced equation? What can change?','Name the three steps from grams of A to grams of B.'])
    &&eq(T.s14a,['18 mol H₂O / 2 mol C₈H₁₈','Atoms and mass stay. Molecules and moles can change.','Divide by the molar mass of A. Multiply by the mole ratio. Multiply by the molar mass of B.'])&&coefOf(OCT,'H2O')===18&&coefOf(OCT,'C8H18')===2,[T.s14p,T.s14q,T.s14a]);
  ok('slide 19: the five steps (step 5: "Only wanted unit left?", the four-word form of the plan\'s "Check that only the wanted unit is left." within the 35-word budget), the I do (making ammonia, 17.0 g NH₃), the we do (water from octane, 1.42 g H₂O) as plan section 5 prints them',
    eq(T.s19steps,['Write the balanced equation.','Divide by the molar mass of what you know.','Multiply by the mole ratio, known on the bottom.','Multiply by the molar mass of what you want.','Only wanted unit left?'])
    &&eq(T.s19i,['I do: making ammonia','N₂ + 3H₂ → 2NH₃. What mass of NH₃ from 14.0 g of N₂?','14.0 g ÷ 28.01 g/mol = 0.4998 mol N₂.','× 2/1, then × 17.03 g/mol = 17.0 g NH₃.'])
    &&eq(T.s19w,['We do: water from octane','2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O. What mass of water forms from 1.00 g of octane?','0.008754 mol × 18/2 = 0.07879 mol; × 18.02 g/mol = 1.42 g H₂O.']),[T.s19steps,T.s19i,T.s19w]);
  ok('slide 19 you do: "One-line setups. Cross out the units that cancel."; the three rows and answers as plan section 5 prints them; row 2 and row 3 recomputed above',
    T.s19yq==='One-line setups. Cross out the units that cancel.'&&eq(T.s19q,['1. Where does a mole ratio come from?','2. CH₄ + 2O₂ → CO₂ + 2H₂O. How many mol of H₂O from 5.00 mol CH₄?','3. C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. A student gets 21.97 g CO₂ from 46.0 g ethanol. Find the error.'])
    &&eq(T.s19a,['The coefficients of the balanced equation. Subscripts count atoms in one formula.','5.00 mol × 2 mol H₂O / 1 mol CH₄ = 10.0 mol H₂O.','The ratio is upside down. 2 mol CO₂ / 1 mol C₂H₅OH gives 87.89 g.']),[T.s19yq,T.s19q,T.s19a]);
  const CPX=[{prompt:'A student writes 4.00 mol octane × 2/16 = 0.500 mol CO₂. Explain the error.',read:'Read the question. Which substance is known?',frames:['The known substance, ____, goes on the ____.','The right ratio is ____.','So 4.00 mol of octane makes ____ mol of CO₂.'],
      bank:['octane','bottom','top','16 mol CO₂ / 2 mol C₈H₁₈','32.0'],crit:['known on the bottom?','the right ratio?','32.0 mol?'],sample:'The known substance, octane, goes on the bottom. The right ratio is 16 mol CO₂ / 2 mol C₈H₁₈. So 4.00 mol of octane makes 32.0 mol of CO₂.',fill:[['octane','bottom'],['16 mol CO₂ / 2 mol C₈H₁₈'],['32.0']]},
    {prompt:'A student says 1.00 g of octane makes 8.00 g of CO₂. The reason given: 16 ÷ 2 = 8. Explain the error.',read:'Read the question. What do coefficients compare?',frames:['Coefficients compare ____, not grams.','Each substance has its own ____.','Going through moles gives ____ g of CO₂.'],
      bank:['moles','particles','molar mass','3.08'],crit:['coefficients compare moles?','molar masses differ?','3.08 g?'],sample:'Coefficients compare moles, not grams. Each substance has its own molar mass. Going through moles gives 3.08 g of CO₂.',fill:[['moles'],['molar mass'],['3.08']]},
    {prompt:'Does EPA\'s 8.887 kg prove the octane answer wrong?',read:'Read the question. What does the octane model give?',frames:['The octane model gives ____ kg of CO₂.','Real gasoline is a ____, not pure octane.','So the gap of about ____ is the model\'s limit, not an error.'],
      bank:['8.20','mixture','8%','density','carbon content','ethanol'],crit:['the model\'s value?','gasoline a mixture?','a limit, not an error?'],sample:'The octane model gives 8.20 kg of CO₂. Real gasoline is a mixture, not pure octane. So the gap of about 8% is the model\'s limit, not an error.',fill:[['8.20'],['mixture'],['8%']]}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${21+i} checkpoint ${i+1}: prompt, read line, frames, bank, self-check and sample as plan section 5 prints them${i!==1?' (the prompt cut: the report)':''}; the sample completes its own frames word for word, every blank's word from the bank`,
    c.prompt===x.prompt&&c.read===x.read&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&eq(c.crit,x.crit)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&[].concat(...x.fill).every(w=>x.bank.includes(w))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',c)});
  ok('slide 24 the three predictions: A, C, B with plan section 5\'s reasons; each is slide 4\'s question and its option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['A','Yes, moles as well as molecules','A mole is a fixed number of particles.'],['C','No, the number of moles can change','Octane: 27 mol in, 34 mol out. Atoms and mass stay the same.'],['B','Close, but not the same','Octane gives 8.20 kg. Gasoline is a mixture.']])
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.q===q.q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  const DQ='How can burning a gallon of fuel make three times its mass of CO₂?';
  ok(`slide 24 the exit ticket: the driving question on screen (as slides 1 and 3; slide 3's at ${T.dq3px} px, 56 or more); slide 3's starter; the reading's starters, the bank (8), the self-check as four chips; the two sample cards complete the starters word for word`,
    T.dq24===DQ&&T.dq1===DQ&&T.dq3===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the extra mass comes from ____, because ____.'])&&eq(T.s24f,['A gallon of octane, ____ kg, makes ____ kg of CO₂.','The balanced equation gives the mole ratio ____. The extra mass comes from ____.','EPA\'s figure is larger because ____.'])
    &&eq(T.s24b,['mole ratio','coefficient','molar mass','stoichiometry','conservation of mass','oxygen','mixture','model'])&&eq(T.s24c,['2.66 kg makes 8.20 kg','16 mol CO₂ / 2 mol C₈H₁₈','9.32 kg of oxygen from the air','gasoline is a mixture'])
    &&T.s24s.join(' ')===[fill(T.s24f[0],['2.66','8.20']),fill(T.s24f[1],['16 mol CO₂ / 2 mol C₈H₁₈','9.32 kg of oxygen in the air']),fill(T.s24f[2],['gasoline is a mixture, not pure octane'])].join(' '),{dq:[T.dq1,T.dq3,T.dq24],f:T.s24f,b:T.s24b,c:T.s24c,s:T.s24s});
  const ICAN=['write mole ratios and change moles of one substance to another.','change grams to grams through moles, never by coefficients.','find the CO₂ from a gallon and judge the answer.'];
  ok('slide 5 the three "I can" lines (6.4.1 to 6.4.3) as plan section 5 prints them and slide 25 the same three targets with the review lines "slides 6 to 9", "slides 10 to 12 and 15", "slides 16 to 18"',
    eq(T.ican,ICAN)&&eq(T.icanK,['6.4.1','6.4.2','6.4.3'])&&eq(T.t25,ICAN)&&eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12 and 15','Review: slides 16 to 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards and "Next: Lesson 6.5 asks what happens when one reactant runs out first." (the reading\'s Next)',eq(T.m26,[['Mole to mole','4 cases'],['Grams to grams','4 cases'],['The gallon','4 cases']])&&T.n26==='Next: Lesson 6.5 asks what happens when one reactant runs out first.',[T.m26,T.n26]);
  const COG=[['stoichiometry','estequiometría','finding amounts from a balanced equation'],['mole ratio','relación molar','a factor from two coefficients, such as 16 mol CO₂ / 2 mol C₈H₁₈'],['mole','mol','a fixed number of particles, 6.022 × 10²³'],
    ['molar mass','masa molar','the mass of one mole, in g/mol'],['conversion factor','factor de conversión','a ratio of two equal amounts in different units'],['dimensional analysis','análisis dimensional','factors in one line, so units cancel'],
    ['law of conservation of mass','ley de conservación de la masa','products have the same total mass as reactants']];
  ok('slide 5 seven word cards: term, Spanish (in .es) and meaning as plan section 5 prints them',eq(T.wc,COG)&&T.wcEs,T.wc);
  const gl={};{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-4.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<sub>(\d+)<\/sub>/g,(m,d)=>uni(d)).replace(/<sup>23<\/sup>/g,'²³').replace(/&nbsp;/g,' '),es:m2[3]}}
  const KEYW={stoichiometry:['amounts','balanced equation'],'mole ratio':['coefficients','16 mol CO₂ / 2 mol C₈H₁₈'],mole:['6.022'],'molar mass':['mass of one mole','g/mol'],'conversion factor':['ratio of two equal','different units'],
    'dimensional analysis':['conversion factors','units cancel'],'law of conservation of mass':['total mass of the products','reactants']};
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-4.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,es])=>gl[t]&&gl[t].es===es&&KEYW[t].every(w=>gl[t].d.includes(w))),COG.map(([t])=>t+': '+(gl[t]&&gl[t].es)));
  ok('slide 5 the Unit 6 legend: four entries, grams, moles, particles and atoms (plan call 11)',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|Oatom (CPK color = element)',T.legend);
  /* 9. B6: the model caption on exactly the frames that show the methane scene */
  const CAPF=FR.map(x=>({k:x.sid+' f'+x.f,need:x.hosts.some(h=>h.shown&&h.sim==='rxnScenes'),n:x.caps.length,px:x.caps.map(c=>c.px),inCanvas:x.caps.some(c=>c.inCanvas)}));
  const capBad=CAPF.filter(c=>c.need?!(c.n===1&&c.px.every(p=>p>=34)&&!c.inCanvas):c.n>0);
  ok(`B6: "${MODEL}" under the picture, 34 px or more, once on exactly the ${CAPF.filter(c=>c.need).length} frames that show the methane scene (${CAPF.filter(c=>c.need).map(c=>c.k).join(', ')}), on no other`,!capBad.length&&CAPF.filter(c=>c.need).length===9,capBad);
  /* 10. B7: the status badges on exactly their frames (DOM badges, or drawn on the canvas by the gallon and the gallon's map), and no other */
  const SB={gal:'Calculations only: gasoline and octane are flammable.',fuel:'Fuels burn only in a lab burner or a teacher demonstration.'};
  const BV=FR.map(x=>{const w=new Set();x.hosts.filter(h=>h.shown).forEach(h=>{if(h.sim==='rxnScenes')w.add('fuel');if(!h.nb&&(h.sim==='gallon'||(h.sim==='stoichMap'&&/^gal\//.test(h.stage))))w.add('gal')});
    if(x.sid==='s16'&&x.f<=1)w.add('gal');
    const canvas=[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)).filter(t=>Object.values(SB).includes(t));
    const got=x.badges.map(b=>b.t).concat(canvas).map(t=>Object.keys(SB).find(k=>SB[k]===t)||'? '+t);
    return {k:x.sid+' f'+x.f,want:[...w].sort(),got:[...new Set(got)].sort(),n:got.length,style:x.badges.every(b=>b.muted&&b.icon&&b.dashed&&b.px>=34)}});
  const Bbad=BV.filter(b=>!eq(b.want,b.got)||b.n!==b.got.length||!b.style);
  ok(`B7: every frame shows exactly the badges of what it shows, once (${BV.filter(b=>b.got.length).length} frames with a badge: ${Object.keys(SB).map(k=>k+' on '+[...new Set(BV.filter(b=>b.got.includes(k)).map(b=>b.k.split(' ')[0]))].join('/')).join('; ')}); the DOM badges --muted, dashed, with an icon, 34 px or more; the gallon's drawn by its animation; no badge on bare equations, on the check and answer frames of slides 16 to 18 (their subjects shown with the badge earlier), the chips, Predict now, the warm-up or the checkpoints`,
    !Bbad.length&&Object.keys(SB).every(k=>BV.some(b=>b.got.includes(k))),Bbad);
  /* 11. the notes (B11) */
  const RD=fs.readFileSync(path.join(ROOT,'unit6/reading-6-4.html'),'utf8'),R62=fs.readFileSync(path.join(ROOT,'unit6/reading-6-2.html'),'utf8');
  const aside=((/<aside class="key"><p class="label">Safety<\/p><p>([^<]+)<\/p><\/aside>/.exec(RD)||[])[1]||'').trim(),fuelS=(/Fuels are burned only in a lab burner[^<"]*?\./.exec(R62)||[''])[0];
  const SAFE=[['s01',aside],['s03',aside],['s16',aside],['s17',aside],['s18',aside],['s01',fuelS],['s08',fuelS]];
  const first=sid=>NT[sidx(sid)].frames[0]+(sid==='s01'?' '+NT[0].aside:'');
  ok(`B11: the readings' safety lines in their full words in the notes of each first frame (the 6.4 reading's box "${aside.slice(0,40)}…" on slides 3, 16, 17 and 18; the 6.2 reading's fuel line on slide 8) and the cover`,!!aside&&!!fuelS&&SAFE.every(([sid,s])=>first(sid).includes(s)),SAFE.filter(([sid,s])=>!first(sid).includes(s)).map(([sid])=>sid));
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  ok(`B11: Honors (the Avogadro count 4.22 × 10²² CO₂ molecules) only in slide 10's notes (${where(/4\.22 × 10²²/).join(', ')}), never on screen; u64-r7 said aloud in slide 11's notes (why O₂ is 32.00 g/mol, not 16.00); 7.7% on slide 18; NIST's 3.785 411 784 L on slide 16; slide 19's "A correct number does not prove a correct setup."`,
    eq(where(/4\.22 × 10²²/),[10])&&!DT.some(t=>/4\.22 × 10²²|Honors/.test(t))&&/u64-r7/.test(notesOf(10))&&/32\.00 g\/mol and not 16\.00 g\/mol/.test(notesOf(10))&&/7\.7%/.test(notesOf(17))&&/3\.785 411 784 L/.test(notesOf(15))&&notesOf(18).includes('"A correct number does not prove a correct setup."'),
    {honors:where(/4\.22 × 10²²/)});
  const WRN={s07:['0.04','0.5','12.5'],s09:['1.5','3'],s15:['9.975','19.95','20','640'],s19:['21.97','43.94','92','4049'],s16:['128.1','1025','21288','936880'],s17:['59.63','745.4','33263']};
  const WV=Object.entries(WRN).map(([sid,ws])=>({sid,miss:ws.filter(w=>!new RegExp('(^|[^\\d.])'+w.replace('.','\\.')+'(?![\\d])').test(notesOf(sidx(sid))))}));
  ok(`B11: the page's wrong numbers and what each means in the notes of slides 7 (0.04, 0.5, 12.5), 9 (1.5, 3), 15 (9.975, 19.95, 20, 640) and 19 (21.97, 43.94, 92, 4049), and the gallon's on slides 16 and 17`,WV.every(w=>!w.miss.length),WV.filter(w=>w.miss.length));
  const N0=notesOf(0);
  const COV=[/8,887 g/,/2\.66 kg/,/6\.5/,/6\.6/,/Unit 5 comes first/,/Safety for the whole deck/,/are models/,/Honors/,/slide 10/,/EPA-420-F-14-040a/,/75 FR 25324/,/PubChem CID 356/,/NIST Handbook 44/,/OpenStax Chemistry 2e 4\.3/,/IUPAC CIAAW/,/[Cc]licker/];
  ok('B11: the cover notes hold the blueprint\'s long driving question (EPA\'s 8,887 g, the 2.66 kg gallon), the order of lessons, the teacher\'s word that the deck assumes Unit 5, the safety summary, the models, where the Honors box is, the sources (EPA, EPA-420-F-14-040a, 75 FR 25324, PubChem CID 356, NIST Handbook 44, OpenStax Chemistry 2e 4.3, IUPAC CIAAW) and the clicker map',
    COV.every(r=>r.test(N0)),COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json per slide, period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (the plan's 45.75 and 44.25)`,T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&Math.abs(P1-45.75)<1e-6&&Math.abs(P2-44.25)<1e-6,T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));
  /* 12. no ion, charge mark or molar volume anywhere the deck shows: the slides' text and feedback, every canvas text and zoom unit */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text),h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const ION=/[⁺⁻]|\bions?\b|\bcharges?\b|22\.4|molar volume|…/i;
  ok(`no ion, charge mark or molar volume (and no ellipsis) in the slides' text and feedback (${DT.length} slides) or the canvas texts and zoom units of every frame (${canvasT.length})`,!DT.some(t=>ION.test(t))&&!canvasT.some(x=>ION.test(x.t)),
    {slides:DT.map((t,i)=>ION.test(t)?'slide '+(i+1)+': '+t.match(ION)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>ION.test(x.t))});
  /* 13. every animation that enters a frame opens at rest: reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), its
     drawing the same at 150 ms, 1100 ms and 3 s after the press (an outcome plays only on a later press, on a host already shown);
     octane's live turn (molView oct) is the one listed exception and never enters a frame (it follows four on slide 11) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,live:e.stage==='oct',rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at).join(', ')}`,RST.length>=20&&RST.every(r=>r.reached&&(r.rest||r.live))&&!RST.some(r=>r.live),RST.filter(r=>!(r.reached&&r.rest)));
  /* 14. sub- and superscripts clear of the neighbouring lines (6.3's brief 01a item 2), on every frame at rest: every visible block (the
     nearest box that is not inline) whose text wraps to two lines or more and holds a sub or sup has a computed line-height of 1.1 ×
     its font size or more; every sup on the first line of a block is 2 px or more below the bottom of the line box above it in the
     neighbouring block (the line box: the line's text box grown by half its leading). Canvas px. */
  const LHB=[],SPG=[];
  for(let s=0;s<FR.reduce((a,x)=>Math.max(a,x.s+1),0);s++){const nf=FR.filter(x=>x.s===s).length;
    for(let f=0;f<nf;f++){const r=await page.evaluate(async([s,f])=>{Deck.go(s,f);await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
      const S=Deck.slides[s].el,k=S.getBoundingClientRect().width/1600,body=S.querySelector('.body')||S;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let x=e;x&&x!==S;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const name=b=>(b.id?'#'+b.id:'')+(b.dataset&&b.dataset.b?'['+b.dataset.b+']':'')+'<'+b.tagName.toLowerCase()+(typeof b.className==='string'&&b.className.trim()?'.'+b.className.trim().split(/\s+/).join('.'):'')+'>';
      const LH=b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight);return {fs,lh}};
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
      const cx=document.createElement('canvas').getContext('2d');
      for(const m of marks.filter(e=>e.tagName==='SUP')){let b=m.parentElement;while(b&&b!==body&&getComputedStyle(b).display==='inline')b=b.parentElement;const L=lb(b);if(!L.length)continue;const R=m.getBoundingClientRect(),c=getComputedStyle(m);
        cx.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;const mt=cx.measureText(m.textContent.trim()),base=R.top+mt.fontBoundingBoxAscent*k,top=base-mt.actualBoundingBoxAscent*k;
        if(!(base<=L[0].bottom+1&&base>=L[0].top-.5*parseFloat(c.fontSize)*k))continue;
        let best=null;for(const o of allText){if(o===b||o.contains(b)||b.contains(o))continue;for(const x of lb(o)){if(x.x1<R.left-1||x.x0>R.right+1)continue;if((x.top+x.bottom)/2>=L[0].top)continue;if(!best||x.boxBottom>best.x.boxBottom)best={o,x}}}
        if(!best)continue;const gap=(top-best.x.boxBottom)/k;if(gap>3*LH(b).fs)continue;
        sp.push({at:'s'+String(s+1).padStart(2,'0')+' f'+f,sup:m.textContent,block:name(b),above:name(best.o),gap:+gap.toFixed(2)})}
      return {lh,sp}},[s,f]);
      r.lh.forEach(x=>LHB.push(x));r.sp.forEach(x=>SPG.push(x))}}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.1-1e-9)),spBad=SPG.filter(x=>!(x.gap>=2));
  const brief=a=>{const M=new Map();a.forEach(x=>{const key=x.at.slice(0,3)+' '+x.block+' '+(x.text||x.sup);const y=M.get(key);if(y){y.frames.push(x.at.slice(5));if(x.gap!=null)y.gap=Math.min(y.gap,x.gap)}else M.set(key,Object.assign({},x,{frames:[x.at.slice(5)]}))});
    return [...M.values()].map(x=>Object.assign(x,{at:x.at.slice(0,3)+' '+x.frames.join('/')}))};
  ok(`every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more, on every frame (${LHB.length} block-frames, ${brief(LHB).length} blocks; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio)):'-'}): ${lhBad.length?'too tight: '+brief(lhBad).map(x=>x.at+' '+x.block+' '+x.lh+'/'+x.fs+' "'+x.text+'"').join('; '):'none too tight'}`,LHB.length>0&&!lhBad.length,brief(lhBad));
  ok(`every sup on the first line of a block is 2 px or more below the line box above it in the neighbouring block (${SPG.length} sup-frames; smallest ${SPG.length?Math.min(...SPG.map(x=>x.gap)):'-'} px): ${spBad.length?'too close: '+brief(spBad).map(x=>x.at+' '+x.block+' "'+x.sup+'" under '+x.above+' '+x.gap+' px').join('; '):'none too close'}`,!spBad.length,brief(spBad));
  /* 15. ids, hosts, periods, checks, timers, ellipsis, console */
  const HOSTS=['s02-sim','s03-sim','s06-sim','s07-sim','s08-sim','s09-sim','s10-sim','s11-sim','s11-map','s12-sim','s13-sim','s15-sim','s16-sim','s17-sim','s17-map','s18-sim','s19-sim'];
  ok(`slides s01 to s26; the hosts ${HOSTS.join(', ')}`,eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.hosts,HOSTS),T.hosts);
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===4);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; data-period 1 on slides 1 to 13, 2 on 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=13?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s09:[60],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem64-deck.json',{epaGaps:GAPS,lineHeights:LHB,supGaps:SPG,res,scenes:scenesAt.map(q=>({key:q.key,k:q.k,scale:q.scale})),floorExc:EXC,waters:WD,molarMasses:MMV,readingMM:MMD,readingPaths:PD,amounts:ARV,ratios:RV,equations:EQP,badges:BV,captions:CAPF,rest:RST,covers});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem64 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
