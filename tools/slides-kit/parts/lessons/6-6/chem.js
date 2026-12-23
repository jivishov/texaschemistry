// Chemistry audit of Lesson 6.6 as placed in the deck (brief 01 V2; plan section 10 item 2), in 6.5's pattern. facts.js recomputes every
// fact from the reading's own data (unit6/reading-6-6.html: the element table, CAP, EQ, RUNS, MASSES, the MOLS bond lengths and the
// molar-volume table) with its own formula parser, its own molar-mass sum by the display rule and its own volume-ratio, molar-volume,
// grams-to-liters, liters-to-grams, theoretical-yield and percent-yield arithmetic. On every frame that shows an animation: labels 36 px,
// shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room. Every meta() fact of facts.js
// STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own stages (by slide id, host, stage and
// room). Every molar mass the slides print equals facts.js's sum and the reading's own U2.chem.mmText (run in the reading's page); every
// theoretical yield agrees with the reading's U2.rxn.massToMass, every percent with U2.rxn.percentYield, every gas volume with
// U2.rxn.gasVolume; every number the slides print recomputed; every mole or volume ratio's numbers the two coefficients, the known
// substance on the bottom; every equation parsed, balanced, in lowest terms and one of the lesson's six. No "STP", no "22.4" without its
// conditions, no molar volume without its own conditions in the same line, card or picture, no ellipsis, no charge mark on a canvas. A
// prediction before every outcome it asks about, and no outcome on its frame (canvas and DOM) or in a cue while it is open; the check
// frames show their subjects and no answer, the answer frames their answers; the letters B, C, A, B, A, C, B, A, C, B, A and Predict now
// A, C, B; the checks' wording as plan section 5 prints it (the report's two cuts); the text facts of slides 1, 3, 5, 13, 14, 19 to 26;
// the cognates and meanings of slide 5 against the reading's GLOSS; the captions of B6 and the badges of B7 on exactly their frames; the
// pump and "An everyday model" on slide 2 only; the notes of B11; every animation that enters a frame opens at rest (motion on); the sub-
// and superscript line-heights and gaps; ids, titles, hosts, periods, checks, timers against the registry; no console errors.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,parse,eqParse,eqText,coefOf,balanced,uni,mmText,sigRound,agrees,WEQ,HCLEQ,PROPEQ,PEREQ,YEQ,PRINTED:P,GIVEN:G,W,BADGE,MODEL,HCAP,YCAP,VMOF,COND,C0,RUNS}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
const SUBS='₀₁₂₃₄₅₆₇₈₉',asc=t=>t.replace(/[₀-₉]/g,d=>SUBS.indexOf(d)).replace(/\s*→\s*/,' -> ');
const nb=s=>String(s).replace(/[\s ]+/g,' ').trim();
const CH4EQ='CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)';
const EQS6=[WEQ,HCLEQ,PROPEQ,PEREQ,YEQ,CH4EQ].map(e=>e.replace(/\((s|l|g|aq)\)/g,''));
const gcd=(a,b)=>b?gcd(b,a%b):a,lowest=e=>{const E=eqParse(e);return E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const READ=fs.readFileSync(path.join(ROOT,'unit6/reading-6-6.html'),'utf8'),R62=fs.readFileSync(path.join(ROOT,'unit6/reading-6-2.html'),'utf8');
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL66);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels joined in order), the visible text of the
     slide's body (subscripts and superscripts as characters; notes and icons out), the visible text outside the check card, the DOM badges
     and captions, every visible line that holds a molar volume with its card, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉⁰-⁹])/g,'$1').trim()};
    const flat=e=>{const c=e.cloneNode(true);c.querySelectorAll('svg,script,.notes').forEach(x=>x.remove());c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el,muted=hex(getComputedStyle(document.documentElement).getPropertyValue('--muted').trim());
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st,nb:h.classList.contains('nb')};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,nb:h.classList.contains('nb'),meta:me,minFont:m.minFont,out:m.outText,
            units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>({text:l.text})),joined:B.labels.map(l=>l.text).join(' ').replace(/[\s ]+/g,' '),texts:me.texts||[],panel:window.__panel66(h.id)}});
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>({id:b.id,t:b.textContent.replace(/[\s ]+/g,' ').trim(),muted:hex(getComputedStyle(b).color)===muted,icon:!!b.querySelector('svg'),dashed:getComputedStyle(b).borderTopStyle==='dashed',px:parseFloat(getComputedStyle(b).fontSize)}));
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({t:e.textContent.replace(/[\s ]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const vm=[];{const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\b(24\.5|22\.71|22\.41)\b/.test(n.textContent))continue;const p=n.parentElement;if(p.closest('svg,script,.notes')||!vis(p))continue;
          const ln=p.closest('p,li,td,.opt,.ans,.q,.yq,.ya,.yf')||p,cd=p.closest('.card,.caprow,.qrow,tr')||ln;vm.push({line:flat(ln),card:flat(cd)})}}
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),badges,caps,vm,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text))));
  const drawn=x=>x.hosts.filter(h=>h.shown).map(h=>h.joined+' | '+h.texts.join(' | ')).join(' | ');
  /* the deck's whole text per slide: every block, shown or not, with the feedback lines; and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s ]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s ]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s ]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[],fits=m.fits!=null?m.fits:(m.facts||{}).fits;frames++;
      const textOnly=v.sim==='stoichMap'&&!!(m.facts||{}).mapDropped;
      if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(m.minShape==null?!textOnly:!(m.minShape>=60))bad.push('shape '+m.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${m.room||'-'})`,!bad.length,bad)}}
  /* the frames of animation slides with every host hidden: the launch's question and starter, the cards, rule cards, talk, checks and
     answers that stand alone (plan section 5), the we do cards, slide 18's box, slide 19's you do */
  const COVERS=['s03 f5','s03 f6','s06 f0','s06 f1','s06 f2','s06 f4','s06 f5','s06 f6','s06 f7','s06 f8','s07 f4','s07 f5','s07 f6','s07 f7','s08 f4','s08 f5','s08 f6','s08 f7','s08 f8',
    's09 f5','s09 f6','s09 f7','s09 f8','s10 f2','s10 f5','s10 f6','s10 f7','s10 f8','s11 f0','s11 f5','s12 f0','s12 f5','s15 f2','s15 f3','s15 f4','s15 f9','s15 f10','s15 f11','s15 f12',
    's16 f3','s16 f7','s16 f8','s17 f5','s17 f6','s17 f7','s18 f4','s18 f5','s18 f6','s18 f7','s18 f8','s19 f5','s19 f6','s19 f7','s19 f8','s19 f9'];
  ok(`frames with an animation: ${frames} host-frames (each shown host on each frame); the frames of animation slides with every host hidden are the card, rule, talk, check, we-do and you-do covers (${covers.length}: ${covers.join(', ')})`,frames===70&&eq(covers,COVERS),{frames,covers});
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4 (the brief's "51"; its tables list 53); not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===53,unplaced);
  /* 3. the numbers: the reading's own engine in its page */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit6/reading-6-6.html'));
  await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.massToMass&&U2.rxn.percentYield&&U2.rxn.gasVolume,null,{timeout:20000});
  const FORMS=['H2','O2','Cl2','HCl','N2','H2O','H2O2','CaCl2','CaCO3','Na2CO3','NaCl','C3H8','CO2','CH4'];
  const RE=await rp.evaluate(([forms,E,runs,act])=>{const R=U2.rxn,mt=(e,a,g,b)=>R.massToMass(e,a,g,b);
    const ty=mt(E.YEQ,'CaCl2',2.22,'CaCO3'),we=mt(E.YEQ,'CaCl2',5.55,'CaCO3'),w2o=mt(E.WEQ,'H2O',1.00,'O2'),w2h=mt(E.WEQ,'H2O',1.00,'H2'),pero=mt(E.PEREQ,'H2O2',3.40,'O2'),lr=mt(E.WEQ,'H2',1,'H2O');
    const nl=1.00/24.5,l2g=nl*lr.ratio.num/lr.ratio.den*lr.mmWanted,acts=runs.map((r,i)=>i===0?act:+(ty.g*r.f).toFixed(2));
    return {mm:forms.map(f=>[f,U2.chem.mmText(f)]),ty:ty.g,tyMol:ty.molGiven,we:we.g,weMol:we.molGiven,w2o:[w2o.molGiven,w2o.molWanted,R.gasVolume(w2o.molWanted,24.5),R.gasVolume(w2h.molWanted,24.5)],
      pero:[pero.molGiven,pero.molWanted,R.gasVolume(pero.molWanted,24.5),R.gasVolume(pero.molWanted,22.71)],l2g:[nl,l2g],acts,pcts:acts.map(a=>R.percentYield(a,ty.g)),
      chk:[R.percentYield(4.62,5.01),R.percentYield(1.70,2.00)],vols:[R.gasVolume(0.0601,24.5),R.gasVolume(2.00,22.71),R.gasVolume(0.500,24.5)]}},
    [FORMS,{YEQ,WEQ,PEREQ},RUNS,+G.act]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:mmText(f),same:t===mmText(f)}));
  ok(`the molar masses of facts.js (its own sum of the reading's atomic masses by the display rule) equal the reading's own U2.chem.mmText, run in its page (${MMD.map(d=>d.f+' '+d.facts).join(', ')})`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  const rel=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b));
  const ENG=[['the theoretical yield, 2.22 g CaCl₂ → CaCO₃ (massToMass)',RE.ty,W.th,P.ty.g],['the we do, 5.55 g CaCl₂ → CaCO₃ (massToMass)',RE.we,W.we.g,P.we.g],
    ['1.00 g H₂O → mol O₂ (massToMass)',RE.w2o[1],W.w2o.n2,P.w2o.n2],['→ L O₂ at 24.5 (gasVolume)',RE.w2o[2],W.w2o.L,P.w2o.L],['→ L H₂ at 24.5 (gasVolume)',RE.w2o[3],W.w2o.H2,P.w2o.H2],
    ['3.40 g H₂O₂ → mol O₂ (massToMass; printed 0.0500)',RE.pero[1],W.pero.n2,'0.0500'],['→ L O₂ at 24.5 (gasVolume)',RE.pero[2],W.pero.L25,P.pero25.L],['→ L O₂ at 22.71 (gasVolume)',RE.pero[3],W.pero.L0,P.pero.L],
    ['1.00 L H₂ → g H₂O (the ratio and molar mass of massToMass)',RE.l2g[1],W.l2g.g,P.l2g.g],['0.0601 mol × 24.5 (gasVolume)',RE.vols[0],W.mv,P.mv],['2.00 mol × 22.71 (gasVolume)',RE.vols[1],W.n2,P.n2],
    ['0.500 mol × 24.5 (gasVolume)',RE.vols[2],0.500*24.5,'12.3'],...RE.pcts.map((p,i)=>['run '+(i+1)+' percent (percentYield, actual '+RE.acts[i]+' g)',p,W.runs[i].pct,P.pcts[i]]),
    ['slide 16 check, 4.62 ÷ 5.01 (percentYield)',RE.chk[0],4.62/5.01*100,'92.2'],['slide 19 row 3, 1.70 ÷ 2.00 (percentYield)',RE.chk[1],1.70/2.00*100,'85.0']];
  const ENGV=ENG.map(([n,r,f,p])=>({n,r,f,p,same:rel(r,f),agrees:agrees(r,p)}));
  ok(`every theoretical yield agrees with the reading's U2.rxn.massToMass, every percent with U2.rxn.percentYield and every gas volume with U2.rxn.gasVolume, run in its page, and with facts.js; each rounds to the printed value (${ENGV.map(e=>e.p).join(', ')})`,
    ENGV.every(e=>e.same&&e.agrees)&&eq(RE.acts.map(a=>a.toFixed(2)),P.runs),ENGV.filter(e=>!e.same||!e.agrees).concat(eq(RE.acts.map(a=>a.toFixed(2)),P.runs)?[]:[{acts:RE.acts}]));
  /* every molar mass printed on the slides' text and feedback: a listed formula's, equal to facts.js's and the reading's; no other "g/mol" */
  const MMP=[['s12','H2O'],['s12','H2O2'],['s15','CaCl2'],['s15','CaCO3'],['s19','H2O']];
  const MMV=MMP.map(([sid,f])=>{const v=mmText(f),r=(RE.mm.find(x=>x[0]===f)||[])[1];return {sid,f,v,reading:r,seen:DT[sidx(sid)].includes(v+' g/mol')}});
  const allMM=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+\.\d+) g\/mol/g)].map(m=>({sid:'s'+String(i+1).padStart(2,'0'),v:m[1]})))),strayMM=allMM.filter(a=>!MMV.some(m=>m.sid===a.sid&&m.v===a.v));
  ok(`every molar mass the slides print (${MMV.map(m=>'slide '+sn(m.sid)+' '+uni(m.f)+' '+m.v).join(', ')}) is facts.js's sum and the reading's mmText; no other "g/mol" number on any slide`,MMV.every(m=>m.seen&&m.v===m.reading)&&!strayMM.length,{missing:MMV.filter(m=>!m.seen||m.v!==m.reading),stray:strayMM});
  /* every amount the slides print, recomputed: [slide, the text as printed, recomputed value equal to it] */
  const s3=v=>sigRound(v,3),cH=(e,a,b)=>coefOf(e,a)/coefOf(e,b);
  const AR=[
    ['s02','Ten pumps fill one balloon.',true],['s02','Thirty pumps, three balloons.',30/10===3],
    ['s03','Hydrogen 10 mL, oxygen 5 mL.',10/5===cH(WEQ,'H2','O2')],['s03','Hydrogen 20 mL, oxygen 10 mL.',20/10===cH(WEQ,'H2','O2')],['s03','Hydrogen 40 mL, oxygen 20 mL. Every time.',40/20===cH(WEQ,'H2','O2')],
    ['s06','Hydrogen 40 mL, oxygen 20 mL: 2 : 1 by volume.',40/20===cH(WEQ,'H2','O2')&&cH(WEQ,'H2','O2')===2],['s06','Two volumes of hydrogen for each volume of oxygen: 8.0 mL × 2.',(8.0*cH(WEQ,'H2','O2')).toFixed(1)==='16.0'],
    ['s06','16.0 mL',true],['s06','4.0 mL',(8.0/2).toFixed(1)==='4.0'],
    ['s07','So 50 mL of hydrogen gives 100 mL of hydrogen chloride.',W.hcl.HCl===100&&P.hcl.HCl==='100'],
    ['s08','2.50 L C₃H₈ × 5 L O₂ / 1 L C₃H₈ = 12.5 L O₂.',agrees(W.prop.O2,'12.5')&&coefOf(PROPEQ,'O2')===5&&coefOf(PROPEQ,'C3H8')===1],['s08','× 3 L CO₂ / 1 L C₃H₈ = 7.50 L CO₂.',agrees(W.prop.CO2,'7.50')&&coefOf(PROPEQ,'CO2')===3],
    ['s08','35.0 mL Cl₂ × 2 mL HCl / 1 mL Cl₂ = 70.0 mL HCl.',(35.0*cH(HCLEQ,'HCl','Cl2')).toFixed(1)==='70.0'],['s08','6.0 L',(3.0*cH(CH4EQ,'O2','CH4')).toFixed(1)==='6.0'],['s08','1.5 L',(3.0/2).toFixed(1)==='1.5'],
    ['s09','Two H₂ molecules and one O₂: 2 : 1, like the tubes.',coefOf(WEQ,'H2')===2&&coefOf(WEQ,'O2')===1],['s09','Each box holds four molecules: 8 H₂ to 4 O₂.',2*4===8&&1*4===4&&8/4===cH(WEQ,'H2','O2')],
    ['s10','One mole of each fills 24.5 L, at 25 °C and 1 atm.',VMOF['24.5']===COND],['s10','At 0 °C and 101.325 kPa (1 atm): 22.41 L/mol.',VMOF['22.41']==='0 °C and 101.325 kPa'],['s10','At 0 °C and 100 kPa: 22.71 L/mol.',VMOF['22.71']===C0],
    ['s11','Lesson 6.5\'s balloon: flask 4 made 0.0601 mol H₂.',G.flask4==='0.0601'],['s11','0.0601 mol × 24.5 L/mol = 1.47 L, at 25 °C and 1 atm.',agrees(W.mv,'1.47')],['s11','1.00 L ÷ 24.5 L/mol = 0.04082 mol H₂.',agrees(W.back,'0.04082')],
    ['s11','2.00 mol × 22.71 L/mol = 45.4 L.',agrees(W.n2,'45.4')],['s11','49.0 L',s3(2.00*24.5)==='49.0'],['s11','0.0881 L',s3(2.00/22.71)==='0.0881'],
    ['s12','1.00 g ÷ 18.02 g/mol = 0.05549 mol H₂O.',mmText('H2O')==='18.02'&&agrees(W.w2o.n1,'0.05549')],['s12','× 1 mol O₂ / 2 mol H₂O = 0.02775 mol O₂.',agrees(W.w2o.n2,'0.02775')],
    ['s12','× 24.5 L/mol = 0.680 L O₂. The hydrogen would be 1.36 L.',agrees(W.w2o.L,'0.680')&&agrees(W.w2o.H2,'1.36')],['s12','3.40 g of H₂O₂ (34.01 g/mol)',mmText('H2O2')==='34.01'],
    ['s12','0.1000 mol H₂O₂ → 0.0500 mol O₂ × 24.5 L/mol = 1.22 L.',agrees(W.pero.n1,'0.100')&&agrees(W.pero.n2,'0.0500')&&agrees(W.pero.L25,'1.22')],['s12','2.45 L',s3(W.pero.n1*24.5)==='2.45'],['s12','1.12 L',s3(W.pero.n2*22.41)==='1.12'],
    ['s15','A class mixes two solutions. 2.22 g of CaCl₂ is dissolved in one.',G.ty==='2.22'],['s15','2.22 g ÷ 110.98 g/mol = 0.02000 mol CaCl₂.',mmText('CaCl2')==='110.98'&&agrees(W.ty.n1,'0.02000')],
    ['s15','× 1 mol CaCO₃ / 1 mol CaCl₂ = 0.02000 mol CaCO₃.',agrees(W.ty.n2,'0.02000')],['s15','× 100.09 g/mol = 2.002 g, the theoretical yield, 2.00 g.',mmText('CaCO3')==='100.09'&&agrees(W.th,'2.002')&&agrees(W.th,'2.00')],
    ['s15','0.05001 mol CaCl₂ → 0.05001 mol CaCO₃ × 100.09 g/mol = 5.01 g.',agrees(W.we.n1,'0.05001')&&agrees(W.we.n2,'0.05001')&&agrees(W.we.g,'5.01')],
    ['s16','Dried, cooled and weighed, paper subtracted: 1.85 g. That is the actual yield.',G.act==='1.85'],['s16','1.85 g ÷ 2.002 g × 100% = 92.4%.',agrees(W.pct,'92.4')],
    ['s16','A little under 100%: a careful lab still loses a little solid.',W.pct<100],['s16','4.62 g ÷ 5.01 g × 100% = 92.2%.',agrees(4.62/5.01*100,'92.2')],['s16','108%',s3(5.01/4.62*100)==='108'],['s16','0.922%',s3(4.62/5.01)==='0.922'],
    ['s17','Another student starts with the same 2.22 g. This solid weighs 2.31 g.',W.runs[1].act==='2.31'],['s17','2.31 g ÷ 2.002 g × 100% = 115.4%.',agrees(W.runs[1].pct,'115.4')&&W.runs[1].pct>100],
    ['s17','Where could the extra 0.31 g come from?',(2.31-+P.ty.g3).toFixed(2)==='0.31'],
    ['s18','The dried solid weighs 1.62 g.',W.runs[2].act==='1.62'],['s18','1.62 g ÷ 2.002 g × 100% = 80.9%. About a fifth was lost.',agrees(W.runs[2].pct,'80.9')&&Math.abs(1-W.runs[2].pct/100-0.2)<0.02],
    ['s19','What mass of water must be split to make 1.00 L of hydrogen?',G.l2g==='1.00'],['s19','0.04082 mol H₂ → 0.04082 mol H₂O × 18.02 g/mol = 0.736 g H₂O.',agrees(W.l2g.n1,'0.04082')&&agrees(W.l2g.n2,'0.04082')&&agrees(W.l2g.g,'0.736')],
    ['s19','H₂O to H₂ is 2 : 2, so the moles stay the same.',coefOf(WEQ,'H2O')===2&&coefOf(WEQ,'H2')===2],['s19','3.40 g of H₂O₂ again, now at 0 °C and 100 kPa (22.71 L/mol).',G.pero==='3.40'&&VMOF['22.71']===C0],
    ['s19','0.05000 mol O₂ × 22.71 L/mol = 1.14 L O₂.',agrees(W.pero.n2,'0.0500')&&agrees(W.pero.L0,'1.14')],['s19','Slide 12, at 25 °C and 1 atm, gave 1.22 L. Colder gas, smaller volume.',agrees(W.pero.L25,'1.22')&&W.pero.L0<W.pero.L25],
    ['s19','13.5 mL O₂ × 2 mL H₂ / 1 mL O₂ = 27.0 mL H₂.',(13.5*cH(WEQ,'H2','O2')).toFixed(1)==='27.0'],['s19','0.500 mol × 24.5 L/mol = 12.3 L O₂.',s3(0.500*24.5)==='12.3'],
    ['s19','1.70 g ÷ 2.00 g × 100% = 85.0%. Below 100%: some product was lost.',(1.70/2.00*100).toFixed(1)==='85.0'],
    ['s24','24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.',VMOF['24.5']===COND&&VMOF['22.71']===C0]];
  const ARV=AR.map(([sid,t,v])=>({sid,t,v:!!v,seen:DT[sidx(sid)].includes(t.replace(/ ([.,:;?])/g,'$1'))}));
  ok(`every amount the slides print, recomputed by facts.js (${ARV.length} lines: the pump, the tubes, the volume ratios and the we do, the molar volumes, the moles-and-liters, grams-to-liters, theoretical-yield and percent paths, the runs, the checks' answers and wrong options, the I do, we do and you do)`,
    ARV.every(a=>a.v&&a.seen),ARV.filter(a=>!a.v||!a.seen));
  /* every mole or volume ratio printed on the slides (text, feedback, canvas): its numbers are the two coefficients of an equation that
     holds both substances (every such equation printed on the slide agrees), the same unit top and bottom, the known substance on the bottom */
  const RT={'1 mol O₂ / 2 mol H₂O':'H2O','1 mol CaCO₃ / 1 mol CaCl₂':'CaCl2','5 L O₂ / 1 L C₃H₈':'C3H8','3 L CO₂ / 1 L C₃H₈':'C3H8','2 mL HCl / 1 mL Cl₂':'Cl2','2 mL H₂ / 1 mL O₂':'O2'};
  const RX=/(\d+) (mol|L|mL) ([A-Z][A-Za-z₀-₉]*) \/ (\d+) (mol|L|mL) ([A-Z][A-Za-z₀-₉]*)/g;
  const canvasAll=FR.map(x=>cvs(x).join(' | '));
  const RF=[].concat(...DT.map((t,i)=>[...(t+' '+canvasAll.filter((c,k)=>FR[k].s===i).join(' ')).matchAll(RX)].map(m=>({sid:i+1,r:m[0],num:+m[1],u1:m[2],top:asc(m[3]),den:+m[4],u2:m[5],bot:asc(m[6])}))));
  const RU=[...new Map(RF.map(r=>[r.sid+r.r,r])).values()];
  const RV=RU.map(r=>{const hold=EQS6.filter(e=>{const T=eqParse(e);const fs=T.L.concat(T.R).map(t=>t.f);return fs.includes(r.top)&&fs.includes(r.bot)}),k=RT[r.r];
    let E=hold.filter(e=>DT[r.sid-1].includes(eqText(e))||canvasAll.some((c,i)=>FR[i].s===r.sid-1&&c.includes(eqText(e))));if(!E.length)E=hold;
    return Object.assign(r,{eqs:E.join(' | '),known:k||null,ok:!!k&&E.length>=1&&E.every(e=>coefOf(e,r.top)===r.num&&coefOf(e,r.bot)===r.den)&&r.bot===k&&r.u1===r.u2})});
  ok(`every mole or volume ratio the slides print or draw (${[...new Set(RV.map(r=>r.r))].join('; ')}): its numbers the two coefficients, the same unit top and bottom, the known substance on the bottom`,
    RV.length>=6&&RV.every(r=>r.ok)&&Object.keys(RT).every(k=>RV.some(r=>r.r===k)),RV.filter(r=>!r.ok));
  /* every equation printed on the slides (text and feedback) and drawn on the canvases: parsed; balanced and in lowest terms; one of the
     lesson's six (splitting water, hydrogen chloride, propane, hydrogen peroxide, the precipitation, methane in slide 8's check) */
  const EL='(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)',ST='(?:\\((?:s|l|g|aq)\\))?',TM='\\d*'+EL+'+'+ST;
  const EQRE=new RegExp('(?<![A-Za-z0-9₀-₉])(?:'+TM+' \\+ )*'+TM+' → '+TM+'(?: \\+ '+TM+')*','g');
  const canvasEqs=[].concat(...FR.map(x=>cvs(x).concat(x.hosts.filter(h=>h.shown).map(h=>h.joined),x.hosts.filter(h=>h.shown).map(h=>String((h.meta.facts||{}).eq||''))).filter(t=>/→/.test(t))));
  const EQP=[...new Set([].concat(...DT.concat(canvasEqs).map(t=>[...t.matchAll(EQRE)].map(m=>m[0]))))].map(e=>{const a=asc(e).replace(/\((?:s|l|g|aq)\)/g,'');let E=null,err=null;try{E=eqParse(a);E.L.concat(E.R).forEach(t=>{const p=parse(t.f);if(!Object.keys(p).length||Object.keys(p).some(s=>!/^[A-Z][a-z]?$/.test(s)))throw new Error('formula '+t.f)})}catch(x){err=x.message}
    return {e,a,err,bal:E?balanced(a):null,low:E?lowest(a):null,known:EQS6.includes(a)}});
  ok(`every equation printed on the slides or drawn on a canvas parses (${EQP.length} distinct: ${EQP.map(x=>x.e).join('; ')}), is balanced in lowest terms, and is one of the lesson's six`,
    EQP.length>=5&&EQP.every(x=>!x.err&&x.bal&&x.low&&x.known)&&[WEQ,HCLEQ,PROPEQ,PEREQ,YEQ,CH4EQ].every(e=>EQP.some(x=>x.a===e.replace(/\((s|l|g|aq)\)/g,''))),EQP.filter(x=>x.err||!(x.bal&&x.low&&x.known)));
  /* 4. forbidden: no "STP", no "22.4" alone, no ellipsis on any slide, feedback line or canvas, no charge mark on a canvas; every molar
     volume with its own conditions in the same line, card or picture */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text),h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/…|\bSTP\b|22\.4(?!1)/;
  ok(`no "STP", no "22.4" alone and no ellipsis in the slides' text and feedback (${DT.length} slides) or the canvas texts and zoom units of every frame (${canvasT.length}); no charge mark on a canvas`,!DT.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t)||/[⁺⁻]/.test(x.t)),
    {slides:DT.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t))});
  /* a line may write the pair as the reading's table columns do, "25 °C, 1 atm" (slide 10's answer line, review 01 F1, step 02) */
  const VMV=[];FR.forEach(x=>{const pic=x.hosts.filter(h=>h.shown).map(h=>h.joined+' '+h.texts.join(' ')).join(' ');
    x.vm.forEach(v=>(v.line.match(/\b(24\.5|22\.71|22\.41)\b/g)||[]).forEach(n=>{const c=VMOF[n];VMV.push({at:x.sid+' f'+x.f,v:n,line:v.line,where:v.line.includes(c)||v.line.includes(c.replace(' and ',', '))?'line':v.card.includes(c)?'card':pic.includes(c)?'picture':null})}));
    x.hosts.filter(h=>h.shown).forEach(h=>{const T=h.joined+' '+h.texts.join(' ');(T.match(/\b(24\.5|22\.71|22\.41)\b/g)||[]).forEach(n=>VMV.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,v:n,line:'canvas',where:T.includes(VMOF[n])?'picture':null}))})});
  const FBV=await page.evaluate(()=>[...document.querySelectorAll('[data-fb]')].map(e=>({id:e.id,fb:e.dataset.fb.replace(/[\s ]+/g,' '),card:(e.closest('.card')||e).textContent.replace(/[\s ]+/g,' ')})));
  const FBM=[];FBV.forEach(f=>(f.fb.match(/\b(24\.5|22\.71|22\.41)\b/g)||[]).forEach(n=>FBM.push({id:f.id,v:n,ok:f.fb.includes(VMOF[n])||f.card.includes(VMOF[n])})));
  ok(`every molar volume on screen has its own conditions (the reading's three pairs: ${Object.entries(VMOF).map(([v,c])=>v+' with '+c).join('; ')}) in the same line, card or picture (${VMV.length} visible occurrences: ${['line','card','picture'].map(w=>VMV.filter(v=>v.where===w).length+' by the '+w).join(', ')}; ${FBM.length} in feedback lines, each in its own line or its check card)`,
    VMV.length>=20&&VMV.every(v=>v.where)&&FBM.every(f=>f.ok),VMV.filter(v=>!v.where).concat(FBM.filter(f=>!f.ok)));
  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame (an earlier stage on its
     frame); nothing visible on its frame outside the prompt states the outcome (DOM or canvas); while it is open no cue names the outcome
     [slide, prompt, host (null: a card answers it), outcome stage, the first block that answers it, words its frame may not show, cue words] */
  const PR=[['s02','s02-l2','s02-sim','three','s02-l3',['three balloons','Thirty pumps','3 balloons'],/three|3 balloons/i],
    ['s03','s03-l1','s03-sim','h10','s03-l2',['Every time','10 mL','5 mL','2 : 1'],/twice|every time|2 ?: ?1|stays/i],
    ['s06','s06-pr',null,null,'s06-c1',['carries a current','carries it','not used up'],/current|carries|conduct/i],
    ['s07','s07-p1','s07-sim','hcl/end','s07-p2',['Two volumes','2HCl','2 volumes'],/two|\b2\b/i],
    ['s08','s08-p1','s08-sim','prop/o2','s08-p2',['12.5','5 L O₂'],/12\.5|five|\b5\b/i],
    ['s09','s09-p3','s09-box','avo/water','s09-p4',['four molecules','8 H₂','equal numbers'],/same|equal|four|twice/i],
    ['s10','s10-p2','s10-box','mol/cold','s10-p3',['22.41','22.71','smaller'],/22\.|smaller|less|shrink/i],
    ['s11','s11-p2','s11-sim','mv/back','s11-p3',['0.04082','÷ 24.5'],/0\.04|divide/i],
    ['s15','s15-pr','s15-map','ty/s3','s15-p5',['2.002','2.00 g','less than 2.22'],/2\.00|less|more/i],
    ['s16','s16-p1','s16-sim','weigh','s16-p2',['1.85'],/1\.85|less|lighter/i],
    ['s17','s17-p1','s17-sim','wet/bars','s17-p2',['115.4','too high','over 100'],/115|too high|over/i],
    ['s17','s17-p3','s17-sim','wet/why','s17-p4',['still wet','water','too high','drops'],/wet|water|too high|damp/i],
    ['s18','s18-p1','s18-sim','torn/weigh','s18-p2',['too low','1.62','80.9','lost'],/low|high|1\.62|lost/i]];
  const PT=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉';return Object.fromEntries(ids.map(i=>{const e=document.getElementById(i);if(!e)return [i,''];const c=e.cloneNode(true);c.querySelectorAll('.sbadge,svg').forEach(x=>x.remove());c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
    return [i,c.textContent.replace(/[\s ]+/g,' ').trim()]}))},PR.map(p=>p[1]));
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),inc=(r,id)=>r.on.includes(id),pf=R.findIndex(r=>inc(r,p)),af=R.findIndex(r=>inc(r,a)),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},sf=host?R.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(PT[p],'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    ok(`slide ${sn(sid)}: the prediction "${PT[p]}" (frame ${pf}) comes before ${host?host+' '+st+' (frame '+sf+') and ':''}its answer ${a} (frame ${af}); its frame shows ${host?(hs(v).shown?hs(v).stage:'no '+host):'no answer card'} and none of ${forb.map(w=>'"'+w+'"').join(', ')} outside the prompt`,
      pf>=0&&sf>pf&&af>pf&&!(host&&hs(v).shown&&hs(v).stage===st)&&/\?/.test(PT[p])&&!hit.length,{frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-')),hit});
    const cs=R.slice(pf,af).map(r=>({f:r.f,c:r.cue.replace(/^Next ▶ /,'')}));PRS.push(sid+' f'+pf+' to f'+(af-1)+' "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, the prompt's frame to the frame before its answer): ${PRS.join('; ')}`,!cueLeak.length&&PRS.length===PR.length,cueLeak);
  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; subjects and answers; nothing before the check shows its answer; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], [id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s ]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)).concat([99]))}))});
  /* plan section 5 (revision 2), parsed from its lines: [question, options, layout, right letter, answer line, feedback of the two wrong options] */
  const PLAN={s06:['After 10 minutes, the oxygen tube holds 8.0 mL. How much hydrogen has collected?',['8.0 mL','16.0 mL','4.0 mL'],'row','B','Two volumes of hydrogen for each volume of oxygen: 8.0 mL × 2.',{A:'The volumes are not equal: the coefficients are 2 for H₂ and 1 for O₂.',C:'The ratio is upside down. Hydrogen has the larger volume.'}],
    s07:['When does the law of combining volumes apply?',['At any temperature and pressure, even different ones for each gas.','Only at 0 °C.','When all the gas volumes are measured at the same temperature and pressure.'],'col','C','Gas volumes change with temperature and pressure. Compare them only under the same conditions.',{A:'A gas expands when it is warmed. The volumes match the coefficients only when they share one temperature and pressure.',B:'Any temperature works, if every gas shares one temperature and pressure.'}],
    s08:['Methane burns: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). What volume of oxygen burns 3.0 L of methane at the same temperature and pressure?',['6.0 L','3.0 L','1.5 L'],'row','A','Two volumes of O₂ for one volume of CH₄.',{B:'The coefficient of O₂ is 2. So oxygen has twice the methane volume.',C:'That halves the volume. Oxygen has the larger coefficient, so it has the larger volume.'}],
    s09:['What was Avogadro\'s idea in 1811?',['Equal gas volumes always have equal masses.','At one temperature and pressure, equal gas volumes hold equal numbers of molecules.','Equal gas volumes hold equal numbers of atoms.'],'col','B','So a ratio of volumes is a ratio of molecules: the coefficients.',{A:'A liter of oxygen has about 16 times the mass of a liter of hydrogen.',C:'The count is of molecules. H₂ and O₂ each have two atoms.'}],
    s10:['Why does a molar volume need its temperature and pressure?',['A gas expands when warmed and shrinks under higher pressure.','Different gases have different molar volumes.','It is only a rule for writing the unit.'],'col','A','24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.',{B:'At one temperature and pressure, any gas has nearly the same molar volume. The conditions are what change it.',C:'The number itself changes with the conditions. Without them it can be wrong by several percent.'}],
    s11:['What volume does 2.00 mol of nitrogen take up at 0 °C and 100 kPa (22.71 L/mol)?',['49.0 L','0.0881 L','45.4 L'],'row','C','2.00 mol × 22.71 L/mol = 45.4 L.',{A:'That uses 24.5 L/mol, which belongs to 25 °C and 1 atm. Use the molar volume for the stated conditions.',B:'That divides by the molar volume. Moles × L/mol gives liters.'}],
    s12:['3.40 g of H₂O₂ (34.01 g/mol) decomposes: 2H₂O₂ → 2H₂O + O₂. What volume of O₂ forms at 25 °C and 1 atm (24.5 L/mol)?',['2.45 L','1.22 L','1.12 L'],'row','B','3.40 ÷ 34.01 = 0.1000 mol H₂O₂ → 0.0500 mol O₂ (2 : 1) × 24.5 L/mol = 1.22 L.',{A:'That skips the mole ratio. Two H₂O₂ molecules give one O₂ molecule, so halve the moles.',C:'That uses 22.41 L/mol, which belongs to 0 °C and 101.325 kPa. At 25 °C and 1 atm use 24.5 L/mol.'}],
    s15:['What is the theoretical yield of a reaction?',['The most product that can form, calculated from the equation and the limiting reactant.','The mass of product collected and weighed.','The actual yield ÷ the theoretical yield × 100%.'],'col','A','It is calculated, not measured.',{B:'That is the actual yield. The theoretical yield is calculated from the equation.',C:'That is the percent yield. The theoretical yield is the calculated maximum.'}],
    s16:['A lab\'s theoretical yield of CaCO₃ is 5.01 g. The dried solid has a mass of 4.62 g. What is the percent yield?',['108%','0.922%','92.2%'],'row','C','4.62 g ÷ 5.01 g × 100% = 92.2%.',{A:'That divides the theoretical yield by the actual yield. The actual yield goes on top.',B:'Multiply by 100% to turn the fraction into a percent.'}],
    s17:['A damp solid gives a 112% yield. Why?',['The reaction made more product than the equation allows.','Water in the solid adds mass. The actual yield is too large.','The limiting reactant ran out too early.'],'col','B','Dry the solid fully, then weigh it again. A real yield cannot be above 100%.',{A:'Atoms are conserved, so no reaction makes more than its theoretical yield. The extra mass is an error.',C:'Running out is what a limiting reactant always does. It sets the theoretical yield. It cannot push the yield above 100%.'}],
    s18:['Which error makes a percent yield too low?',['Some fine solid passes through a torn filter paper.','The solid is weighed while it is still wet.','The mass of the filter paper is not subtracted.'],'col','A','Lost product makes the actual yield, and the percent yield, too small.',{B:'Water adds mass. So this makes the yield too high, not too low.',C:'The paper adds mass. So this makes the yield too high, not too low.'}]};
  /* the report's two cuts for the 35-word budget and the 14-word sentence: slide 8's stem without the states; slide 15's option A "that can form" to "possible" */
  PLAN.s08[0]=PLAN.s08[0].replace(/\((g|l)\)/g,'');PLAN.s15[1][0]=PLAN.s15[1][0].replace('that can form','possible');
  /* the answer lines cut for the 35-word budget of the answer frame (the question steps back there and all three options stay); the "Right."
     feedback line keeps the plan's full reason (the report's cuts) */
  const ANSCUT={s07:'Compare volumes only under the same conditions.',s09:'Volume ratios are molecule ratios.',s10:'24.5 L/mol at 25 °C, 1 atm; 22.71 L/mol at 0 °C, 100 kPa.',
    s12:'0.1000 mol H₂O₂ → 0.0500 mol O₂ × 24.5 L/mol = 1.22 L.',s17:'A real yield cannot be above 100%.',s18:'Lost product makes the yield too small.'};
  const PN={'s04-q1':['Take 1 L of hydrogen and 1 L of oxygen at one temperature and pressure. What do they share?',['The same number of molecules','The same mass','Nothing: hydrogen has more molecules']],
    's04-q2':['Does one mole of a gas take up the same volume at any temperature?',['Yes, always the same volume','Yes, but only for oxygen','No, it depends on temperature and pressure']],
    's04-q3':['A lab reports a percent yield of 115%. What does that mean?',['The reaction made extra product','There was an error, such as a wet product','The lab was very careful']]};
  const CQbad=[];
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===sid+'-check');const want=['A','B','C'].map(k=>k===Rt?'Right. '+a:fb[k]);
    if(!c||c.q!==q||!eq(c.opts,o)||!eq(c.fb,want)||c.ans!==Rt+'. '+(ANSCUT[sid]||a)||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,fb:want,ans:Rt+'. '+(ANSCUT[sid]||a)}})});
  Object.entries(PN).forEach(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!=='col'||c.mode!=='pick'||!eq(c.letters,['A','B','C']))CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length<=14)));
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines ("Right." and the plan's reason for the right option) and answer line as plan section 5 prints them (the report's cuts: slide 8's stem without the states; slide 15's option A "possible" for "that can form"; the answer lines of slides 7, 9, 10, 17 and 18 cut to the answer frame's 35 words), letters A, B, C; options in one row on slides 6, 8, 11, 12 and 16, stacked on slides 4, 7, 9, 10, 15, 17 and 18; Predict now in pick mode; feedback 34 px or more, its sentences 14 words or fewer`,
    CQ.length===14&&!CQbad.length&&fbw,CQbad);
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'B',s10:'A',s11:'C',s12:'B',s15:'A',s16:'C',s17:'B',s18:'A'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:'',fb:[]};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12: B, C, A, B, A, C, B; slides 15 to 18: A, C, B, A), data-ok on that option only, its feedback line the "Right." line, the answer line starting with its letter`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, B, A, C, B, A, C, B, A'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  /* each check: [the host and stage on the answer frame (null: none); the answer as the frames before the check may not show it] */
  const CK={s06:[null,/16\.0 mL|8\.0 mL × 2/],s07:[null,/Compare (them|volumes) only under the same conditions/],s08:[null,/6\.0 L|Two volumes of O₂ for one volume of CH₄/],s09:[null,/ratio of volumes is a ratio of molecules|Volume ratios are molecule ratios/],
    s10:[null,/22\.71 L\/mol at 0 °C and 100 kPa/],s11:[['s11-sim','n2/result'],/45\.4/],s12:[['s12-sim','pero25/result'],/1\.22 L/],s15:[null,/It is calculated, not measured/],s16:[null,/92\.2/],
    s17:[null,/Dry the solid fully|cannot be above 100%/],s18:[null,/Lost product makes the/]};
  for(const [sid,[a,pre]] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans);
    const hs=(r,id)=>r.hosts.find(h=>h.id===id)||{},shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation shown, the answer line hidden, no option marked, no answer elsewhere on the slide (${pre.source})`,
      Q.checkShown&&!shownH(Q).length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: ${a?'the animation at '+a[1]+', ':''}the answer line shown, option ${RIGHT[sid]} marked right and no other`,af===qf+1&&(a?(hs(A,a[0]).shown&&hs(A,a[0]).stage===a[1]):!shownH(A).length)&&A.ans&&A.marked.length===1&&new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(A.marked[0]),{stage:a?hs(A,a[0]).stage:null,ans:A.ans,marked:A.marked});
    const before=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!before.length,before.map(b=>b.f))}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans);return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.ans);
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok(`the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option`,CUE.every(c=>c.q==='Next ▶ check'&&c.a==='Next ▶ answer')&&!leak.length,{cues:CUE.filter(c=>c.q!=='Next ▶ check'||c.a!=='Next ▶ answer'),leak});
  /* 7. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg,.sbadge'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    return {s13r:[1,2,3].map(i=>[one('#s13-r'+i+' .lbl'),all('#s13-r'+i+' .chip')]),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14-q .card>p:not(.bank)'),s14f:all('#s14-q .frames li'),s14bank:all('#s14-q .bank>span'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:all('#s19-steps .steps li'),s19i:all('#s19-i .isteps li'),s19w:all('#s19-w .isteps li'),s19q:all('#s19-yd .yq'),s19f:all('#s19-yd .yf'),s19a:all('#s19-yd .ya'),
      s19yq:one('#s19-yq .card>p:not(.bank)'),s19bank:all('#s19-yq .bank>span'),s20:all('#s20 .steprows li'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+'-pr p'),read:one('#'+p+'-read p'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think p'),one('#'+p+'-talk p')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason')})),hands:one('#s24 .handsup'),
      dq24:one('#s24-B .dq p:not(.tag)'),dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p:not(.tag)'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p:not(.tag)')).fontSize),s03f:all('#s03-st .frames li'),
      s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span, #s24-bank2>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),X(w.querySelector('.es')).replace(/^\(|\)$/g,''),X(w.querySelector('.m'))]),wcEs:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('.t .es')),
      wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      model:[...document.querySelectorAll('.slide')].filter(s=>[...s.querySelectorAll('.tag')].some(t=>t.textContent.trim()==='An everyday model')).map(s=>s.id),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const DQ='When water is split, why is there twice as much hydrogen as oxygen?';
  ok(`slides 1, 3 and 24: the driving question "${DQ}" (slide 3's at 56 px or more) and slide 3's 60 s starter "I think the hydrogen tube fills faster because ____."`,
    T.dq1===DQ&&T.dq3===DQ&&T.dq24===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the hydrogen tube fills faster because ____.']),{dq:[T.dq1,T.dq3,T.dq24],px:T.dq3px,f:T.s03f});
  ok('slide 13: the review table\'s first three rows as label lines and chips ("Volume of one gas, from another": "× the ratio of coefficients", "same temperature and pressure"; "Liters, from moles": "× the molar volume", "with its conditions"; "Moles, from liters": "÷ the molar volume", "with its conditions"); the thread line "A gas volume counts molecules."; the write frame and the bank',
    eq(T.s13r,[['Volume of one gas, from another',['× the ratio of coefficients','same temperature and pressure']],['Liters, from moles',['× the molar volume','with its conditions']],['Moles, from liters',['÷ the molar volume','with its conditions']]])
    &&T.thread==='A gas volume counts molecules.'&&eq(T.s13f,['To find liters of a gas from grams, I ____.'])&&eq(T.s13b,['moles','mole ratio','molar volume','conditions']),{r:T.s13r,t:T.thread,f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook." with its three frames and the bank (coefficients, warmed, the pressure, moles, mole ratio); the three questions and answers as plan section 5 prints them',
    T.s14p==='Answer in your notebook.'&&eq(T.s14f,['Gas volumes react in the ratio of the ____.','A gas grows when ____ and shrinks when ____ rises.','Grams → ____ → ____ → liters.'])&&eq(T.s14bank,['coefficients','warmed','the pressure','moles','mole ratio'])
    &&eq(T.s14q,['What does the law of combining volumes say?','Why does a molar volume need its conditions?','Name the steps from grams of water to liters of oxygen.'])
    &&eq(T.s14a,['Gas volumes react in the ratio of the coefficients, at one temperature and pressure.','A gas grows when warmed and shrinks when the pressure rises.','Grams to moles, the mole ratio, moles to liters.']),[T.s14p,T.s14f,T.s14bank,T.s14q,T.s14a]);
  ok('slide 19: the four steps, the I do (water for 1.00 L of hydrogen, 0.736 g) and the we do (3.40 g of H₂O₂ at 0 °C and 100 kPa, 1.14 L) as plan section 5 prints them',
    eq(T.s19steps.map(s=>s.replace(/^(\d)\.?\s*/,'$1. ')),['1. Change what you have into moles.','2. Use the coefficients for the mole ratio.','3. Change to the unit asked for.','4. For a gas, state the conditions.'])
    &&eq(T.s19i,['What mass of water must be split to make 1.00 L of hydrogen?','The gas is measured at 25 °C and 1 atm.','2H₂O → 2H₂ + O₂','0.04082 mol H₂ → 0.04082 mol H₂O × 18.02 g/mol = 0.736 g H₂O.','H₂O to H₂ is 2 : 2, so the moles stay the same.'])
    &&eq(T.s19w,['3.40 g of H₂O₂ again, now at 0 °C and 100 kPa (22.71 L/mol). What volume of O₂ forms?','2H₂O₂ → 2H₂O + O₂','0.05000 mol O₂ × 22.71 L/mol = 1.14 L O₂.','Slide 12, at 25 °C and 1 atm, gave 1.22 L. Colder gas, smaller volume.']),[T.s19steps,T.s19i,T.s19w]);
  ok('slide 19 you do: "Show each step. Cross out the units that cancel." with the bank (below, above, lost, wet); the three rows, their frames and the three answers as plan section 5 prints them; row 3\'s frame completed by its answer\'s own words from the bank',
    T.s19yq==='Show each step. Cross out the units that cancel.'&&eq(T.s19bank,['below','above','lost','wet'])
    &&eq(T.s19q,['1. The oxygen tube holds 13.5 mL. How much hydrogen is in the other tube, at the same temperature and pressure?','2. What volume does 0.500 mol O₂ take up at 25 °C and 1 atm (24.5 L/mol)?','3. Theoretical yield 2.00 g; a student collects 1.70 g. Find the percent yield. Too high or too low?'])
    &&eq(T.s19f,['13.5 mL O₂ × ____ / ____ = ____ mL H₂','0.500 mol × ____ = ____ L O₂','The yield is ____ 100%, so some product was ____.'])
    &&eq(T.s19a,['13.5 mL O₂ × 2 mL H₂ / 1 mL O₂ = 27.0 mL H₂.','0.500 mol × 24.5 L/mol = 12.3 L O₂.','1.70 g ÷ 2.00 g × 100% = 85.0%. Below 100%: some product was lost.'])
    &&fill(T.s19f[0],['2 mL H₂','1 mL O₂','27.0'])+'.'===T.s19a[0]&&fill(T.s19f[1],['24.5 L/mol','12.3'])+'.'===T.s19a[1]&&/below.*lost/i.test(T.s19a[2]),[T.s19yq,T.s19bank,T.s19q,T.s19f,T.s19a]);
  ok('slide 20: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "Did you state the temperature and pressure?"',T.s20.length===5&&/Think · 30 s/.test(T.s20[0])&&/Talk · 60 s/.test(T.s20[1])&&/Write · 90 s/.test(T.s20[2])
    &&/^Self-check.*did you state the temperature and pressure\?/i.test(T.s20[3])&&/^Compare/.test(T.s20[4]),T.s20);
  const CPX=[{prompt:'A student says the oxygen tube should fill faster, because oxygen is heavier. Explain the error.',frames:['Gas volumes follow the number of ____, not their mass.','The equation makes ____ H₂ for each O₂.','So the hydrogen tube holds ____ the volume.'],
      bank:['molecules','mass','two','twice','coefficients'],crit:['volumes count molecules?','two H₂ per O₂, from the coefficients?','twice the hydrogen?'],sample:'Gas volumes follow the number of molecules, not their mass. The equation makes two H₂ for each O₂. So the hydrogen tube holds twice the volume.',fill:[['molecules'],['two'],['twice']]},
    {prompt:'A student finds the oxygen at 25 °C and 1 atm: 1.00 g of water × 24.5 L/mol. Explain the error.',frames:['Grams must first change to ____.','Then the ____ links water to oxygen.','Moles of oxygen × 24.5 L/mol give ____, at 25 °C and 1 atm.'],
      bank:['moles','mole ratio','liters','molar mass','conditions'],crit:['grams to moles first?','the mole ratio, 1 : 2?','liters with the conditions (0.680 L)?'],sample:'Grams must first change to moles. Then the mole ratio links water to oxygen. Moles of oxygen × 24.5 L/mol give liters, at 25 °C and 1 atm.',fill:[['moles'],['mole ratio'],['liters']]},
    {prompt:'A student finds the theoretical yield from the Na₂CO₃, which is in excess. Explain the error.',frames:['The theoretical yield comes from the ____ reactant.','Na₂CO₃ is in ____, so some is left over.','CaCl₂ is used up first, so it sets the most ____.'],
      bank:['limiting','excess','product','used up','left over'],crit:['the limiting reactant sets the theoretical yield?','the excess reactant is left over?','CaCl₂ limits in this lab?'],sample:'The theoretical yield comes from the limiting reactant. Na₂CO₃ is in excess, so some is left over. CaCl₂ is used up first, so it sets the most product.',fill:[['limiting'],['excess'],['product']]}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank, self-check and sample as plan section 5 prints them (the criteria as questions); the read line a question; the sample completes its own frames word for word, every blank's word from the bank`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&eq(c.crit,x.crit)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&[].concat(...x.fill).every(w=>x.bank.includes(w))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',c)});
  ok('slide 24 the three predictions: A, C, B with plan section 5\'s reasons; each option slide 4\'s option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['A','The same number of molecules','Avogadro, 1811: at one temperature and pressure, equal volumes hold equal numbers of molecules.'],['C','No, it depends on temperature and pressure','24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.'],['B','There was an error, such as a wet product','Atoms are conserved. No reaction makes more than its theoretical yield.']])
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  ok('slide 24 the exit ticket: the driving question on screen; the claim, evidence and reasoning frames (the reading\'s starters); the bank (7, the reading\'s less "dissolves"); the self-check as four chips; the two sample cards complete the frames word for word',
    eq(T.s24f,['So the hydrogen tube holds twice the volume because ____.','When water is split, the balanced equation shows ____.','Equal volumes of gases at the same temperature and pressure ____.'])
    &&eq(T.s24b,['coefficient','mole ratio','law of combining volumes','Avogadro','molecules','temperature','pressure'])&&eq(T.s24c,['2H₂O → 2H₂ + O₂','two H₂ for each O₂','equal volumes, equal molecules','same temperature and pressure'])
    &&T.s24s[0]===[fill(T.s24f[0],['it holds twice the molecules']),fill(T.s24f[1],['two H₂ for each O₂'])].join(' ')&&T.s24s[1]===fill(T.s24f[2],['hold equal molecule counts'])+' So twice the molecules fill twice the volume.',{f:T.s24f,b:T.s24b,c:T.s24c,s:T.s24s});
  const ICAN=['predict gas volumes from the coefficients, at one temperature and pressure.','change between grams, moles and liters of a gas, with the conditions.','find the theoretical and percent yield, and explain errors.'];
  ok('slide 5 the three "I can" lines (6.6.1 to 6.6.3) as plan section 5 prints them and slide 25 the same three targets with the review lines "slides 6 to 9", "slides 10 to 12", "slides 15 to 18"',
    eq(T.ican,ICAN)&&eq(T.icanK,['6.6.1','6.6.2','6.6.3'])&&eq(T.t25,ICAN)&&eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12','Review: slides 15 to 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards (Gas volumes, Molar volume, Percent yield, 4 cases each) and "Next: the Unit 6 case file uses every lesson in the unit."',
    eq(T.m26,[['Gas volumes','4 cases'],['Molar volume','4 cases'],['Percent yield','4 cases']])&&T.n26==='Next: the Unit 6 case file uses every lesson in the unit.',[T.m26,T.n26]);
  const COG=[['law of combining volumes','ley de los volúmenes de combinación','gas volumes react in the ratio of the coefficients, at one temperature and pressure'],['theoretical yield','rendimiento teórico','the most product, calculated from the limiting reactant'],
    ['actual yield','rendimiento real','the product actually collected and measured'],['percent yield','rendimiento porcentual','actual yield ÷ theoretical yield × 100%'],['limiting reactant','reactivo limitante','the reactant used up first; it sets the amount of product']];
  ok('slide 5 five word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them, each meaning 14 words or fewer',eq(T.wc,COG)&&T.wcEs&&T.wcIcon&&COG.every(c=>c[2].split(' ').length<=14),T.wc);
  const gl={};for(const m2 of READ.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' '),es:m2[3]};
  const KEYW={'law of combining volumes':['same temperature and pressure','coefficients'],'theoretical yield':['limiting reactant','most product'],'actual yield':['actually collected and measured'],
    'percent yield':['divided by the theoretical yield','100%'],'limiting reactant':['used up first','sets the amount']};
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-6.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,es])=>gl[t]&&gl[t].es===es&&KEYW[t].every(w=>gl[t].d.includes(w))),COG.map(([t])=>t+': '+(gl[t]&&gl[t].es)));
  ok('slide 5 the Unit 6 legend: four entries, each after its swatch (g, mol, #, Cl), word for word "grams (mass)", "moles (amount)", "particles (number)", "atom (CPK color = element)"',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|Clatom (CPK color = element)',T.legend);
  /* the pump on slide 2 only (its drawing and its words), its card labeled "An everyday model" there only */
  const PW=DT.map((t,i)=>/\bpump/i.test(t)?i+1:0).filter(Boolean),PC=[...new Set(FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='pump')).map(x=>x.sid))];
  ok(`the pump on slide 2 only (its words on slides ${PW.join(', ')}; its drawing on ${PC.join(', ')}), its card labeled "An everyday model" there only (${T.model.join(', ')})`,eq(PW,[2])&&eq(PC,['s02'])&&eq(T.model,['s02']),{PW,PC,model:T.model});
  /* 8. B6: the model caption on every split and avo/water frame, the Hofmann caption on every hofmann frame, the yield-lab caption on every
     yieldLab frame (in the DOM band or drawn on the canvas), 34 px or more in the DOM; no caption elsewhere */
  const CAPS={model:MODEL,hof:HCAP,lab:YCAP};
  const CAPF=FR.map(x=>{const want=new Set();x.hosts.filter(h=>h.shown).forEach(h=>{if(h.sim==='hofmann')want.add('hof');if(h.sim==='yieldLab')want.add('lab');if(/^split\//.test(h.stage)||h.stage==='avo/water')want.add('model')});
    const d=drawn(x),got=Object.keys(CAPS).filter(k=>x.caps.some(c=>c.t===CAPS[k])||d.includes(CAPS[k])),stray=x.caps.filter(c=>!Object.values(CAPS).includes(c.t)).map(c=>c.t);
    return {k:x.sid+' f'+x.f,want:[...want].sort(),got:got.sort(),stray,px:x.caps.map(c=>c.px)}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||c.stray.length||c.px.some(p=>p<34));
  ok(`B6: the model caption on every frame that shows split or avo/water (${CAPF.filter(c=>c.want.includes('model')).length}), the Hofmann simulation caption on every hofmann frame (${CAPF.filter(c=>c.want.includes('hof')).length}), the yield-lab simulation caption on every yieldLab frame (${CAPF.filter(c=>c.want.includes('lab')).length}); no caption on any other frame; DOM captions 34 px or more`,
    !capBad.length&&CAPF.some(c=>c.want.includes('model'))&&CAPF.some(c=>c.want.includes('hof'))&&CAPF.some(c=>c.want.includes('lab')),capBad);
  /* 9. B7: the status badges on exactly their frames. What a frame shows: each shown host not in its check-side state (nb) by its
     reaction; the cards that show a reaction; a check whose subject is a reaction, on its check and answer frames, unless the subject
     showed its badge on an earlier frame of the same slide. None on check options, summaries, Predict now, the warm-up, the checkpoints,
     mv, n2, mols, mol or the pump. Each badge once; DOM badges --muted, dashed, with an icon, 34 px. */
  const KIND=(sim,st)=>{const p=(st||'').split('/')[0];if(sim==='pump')return null;if(sim==='hofmann')return 'demo';if(sim==='yieldLab')return 'lab';
    return {split:'demo',mols:null,hcl:'paper',prop:'fuel',avo:'demo',mol:null,sum:null,mv:null,n2:null,w2o:'demo',pero25:'sim',ty:'lab',pct:'lab',l2g:'demo',pero:'sim'}[p]===undefined?'?'+p:{split:'demo',mols:null,hcl:'paper',prop:'fuel',avo:'demo',mol:null,sum:null,mv:null,n2:null,w2o:'demo',pero25:'sim',ty:'lab',pct:'lab',l2g:'demo',pero:'sim'}[p]};
  const CARDK={'s06-pr':['demo'],'s06-c1':['demo'],'s06-c2':['demo'],'s06-c3':['demo'],'s08-c1':['fuel'],'s08-w1':['paper'],'s15-c1':['lab'],'s15-pr':['lab'],'s15-w1':['lab'],'s19-yd':['demo','lab']};
  const SUBJ={s06:'demo',s08:'fuel',s12:'sim',s16:'lab',s17:'lab',s18:'lab'};
  /* slide 8's check is methane, which the slide had not badged (its prop frames are propane): its check and answer frames carry the fuel
     badge (plan slide 8; brief B7's table) */
  const NEWRX={s08:true};
  const gotOf=x=>{const d=drawn(x);return x.badges.map(b=>Object.keys(BADGE).find(k=>BADGE[k]===b.t)||'? '+b.t).concat(Object.keys(BADGE).filter(k=>d.includes(BADGE[k])))};
  const BV=[];[...new Set(FR.map(x=>x.sid))].forEach(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans),earlier=new Set([].concat(...R.slice(0,Math.max(0,qf)).map(gotOf)));
    R.forEach(x=>{const w=new Set();x.hosts.filter(h=>h.shown&&!h.nb).forEach(h=>{const k=KIND(h.sim,h.stage);if(k)w.add(k)});x.on.forEach(id=>(CARDK[id]||[]).forEach(k=>w.add(k)));
      if(SUBJ[sid]&&(x.f===qf||x.f===af)&&(NEWRX[sid]||!earlier.has(SUBJ[sid])))w.add(SUBJ[sid]);
      const got=gotOf(x);BV.push({k:x.sid+' f'+x.f,want:[...w].sort(),got:[...new Set(got)].sort(),n:got.length,style:x.badges.every(b=>b.muted&&b.icon&&b.dashed&&b.px>=34)})})});
  const Bbad=BV.filter(b=>!eq(b.want,b.got)||b.n!==b.got.length||!b.style);
  ok(`B7: every frame shows exactly the badges of what it shows, once (${BV.filter(b=>b.got.length).length} frames with a badge: ${Object.keys(BADGE).map(k=>k+' on '+[...new Set(BV.filter(b=>b.got.includes(k)).map(b=>b.k.split(' ')[0]))].join('/')).join('; ')}); the DOM badges --muted, dashed, with an icon, 34 px or more; none on check options, summaries, Predict now, the warm-up, the checkpoints, the molar-volume stages or the pump, nor on a check and answer frame whose subject showed its badge earlier on the slide (slide 8's methane check is a new reaction and carries it)`,
    !Bbad.length&&Object.keys(BADGE).every(k=>BV.some(b=>b.got.includes(k))),Bbad);
  /* 10. the notes (B11) */
  const box=[...READ.matchAll(/<aside class="key"><p class="label">Safety<\/p><p>([^<]+)<\/p><\/aside>/g)].map(m=>nb(m[1].replace(/&nbsp;/g,' ')));
  const paperS=(/Chlorine is toxic, so this reaction appears only on paper and in models\./.exec(READ)||[''])[0],fuelS=(/Fuels are burned only in a lab burner[^<"]*?\./.exec(R62)||[''])[0];
  const SAFEW={demo:box.find(b=>/Hofmann/.test(b))||'',lab:box.find(b=>/Calcium chloride/.test(b))||'',paper:paperS,fuel:fuelS,sim:'simulation only'};
  const SF=[];[...new Set(FR.map(x=>x.sid))].forEach(sid=>{const R=slideFR(sid),seen=new Set();R.forEach(x=>{gotOf(x).forEach(k=>{if(seen.has(k)||!SAFEW[k])return;seen.add(k);
    const n=nb(x.note+' '+NT[x.s].aside);SF.push({at:sid+' f'+x.f,k,has:k==='sim'?/simulation only/i.test(n):n.includes(SAFEW[k])})})})});
  const N0=nb(notesOf(0));
  ok(`B11: the readings' safety lines in their full words in the notes of each reaction's first badged frame on every slide that shows it (${SF.map(s=>s.at+' '+s.k).join(', ')}: the 6.6 reading's two boxes, its chlorine line, the 6.2 reading's fuel line, "simulation only") and all of them in the cover notes`,
    SAFEW.demo&&SAFEW.lab&&paperS&&fuelS&&SF.every(s=>s.has)&&[SAFEW.demo,SAFEW.lab,paperS,fuelS].every(s=>N0.includes(s))&&/simulation only/i.test(N0)&&SF.length>=15,SF.filter(s=>!s.has));
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const S10=slideFR('s10'),cold=S10.find(x=>x.hosts.some(h=>h.shown&&h.stage==='mol/cold'));
  ok(`B11: the Honors box ("Why Dalton objected") only in slide 9's notes (${where(/Dalton objected/).join(', ')}) besides the cover's pointer, never on screen; slide 10: the reading's three-row molar-volume table, "differ by up to 9%" and "Unit 7 explains where the numbers come from.", the hot-car balloon on mol/cold; the bank's wrong options on slides 6, 12, 15 and 19; the lab procedure and 5.005 g (92.3%) on slide 16; checkpoint 2 listens for "24.5 L"`,
    eq(where(/Dalton objected/).filter(i=>i!==1),[9])&&/John Dalton doubted/.test(notesOf(8))&&!DT.some(t=>/Dalton|Honors/.test(t))
    &&['24.5','22.71','22.41','25 °C and 1 atm','0 °C and 100 kPa','0 °C and 101.325 kPa','differ by up to 9%','Unit 7 explains where the numbers come from.'].every(w=>notesOf(9).includes(w))&&!!cold&&/hot car/.test(cold.note)
    &&['Sodium chloride solution does not conduct electricity.','Sodium sulfate is used up to make the hydrogen.'].every(w=>notesOf(5).includes(w))&&/221 L/.test(notesOf(11))&&['2.22 g','2.34 g'].every(w=>notesOf(14).includes(w))
    &&['0.0204 L','11.2 L','118%','0.850%'].every(w=>notesOf(18).includes(w))&&/filter paper/.test(notesOf(15))&&/rinse/.test(notesOf(15))&&/5\.005/.test(notesOf(15))&&/92\.3%/.test(notesOf(15))&&/24\.5 L/.test(notesOf(21)),
    {honors:where(/Dalton objected/)});
  const MISC=['Splitting water makes equal volumes of hydrogen and oxygen.','A mole of gas has the same volume at any temperature.','Gas volumes are in the ratio of the masses.','A percent yield of 115% means the reaction made extra product.','The theoretical yield comes from whichever reactant is given first.'];
  const MW=MISC.map(m=>({m,at:where(new RegExp(esc(m)))}));
  ok(`B11: the blueprint's five misconceptions in its words in the notes (${MW.map(x=>'"'+x.m.slice(0,30)+'" on '+x.at.join('/')).join('; ')}): misconception 3 on slide 9 (its card's correction), misconception 4 on slide 17, misconception 5 on slide 15; the listen-for line "the volumes follow the masses" on slides 3 and 21; 6.5's pointer "The next lesson calls this amount the theoretical yield." on slide 15`,
    MW.every(x=>x.at.length)&&MW[2].at.includes(9)&&MW[3].at.includes(17)&&MW[4].at.includes(15)&&[3,21].every(i=>/the volumes follow the masses/.test(notesOf(i-1)))&&notesOf(14).includes('The next lesson calls this amount the theoretical yield.'),MW);
  const COV=[/Lesson 6\.4/,/6\.5/,/case file/,/Unit 5/,/[Ss]afety for the whole deck/,/simulation/,/3D/,/Honors/,/slide 9/,/OpenStax Chemistry 2e 9\.3/,/4\.4/,/NIST CODATA 2022/,/Purdue/,/Le Moyne/,/RSC/,/STP/,/22\.4/,/[Cc]licker/];
  ok('B11: the cover notes hold the blueprint\'s long driving question, the order of lessons (6.4, 6.5, 6.6, the case file), the word that the deck assumes Unit 5, the safety summary, the simulations and the 3D scene, where the Honors box is (slide 9), the sources (OpenStax Chemistry 2e 9.3 and 4.4, NIST CODATA 2022, Purdue, Le Moyne, RSC), never STP or 22.4 alone, and the clicker map',
    COV.every(r=>r.test(N0)),COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json per slide, period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (the brief's 46.25 and 46.5)`,T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&Math.abs(P1-46.25)<1e-6&&Math.abs(P2-46.5)<1e-6,T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));
  /* 11. every animation that enters a frame opens at rest: reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), its
     drawing the same at 150 ms, 1100 ms and 3 s after the press (an outcome plays only on a later press, on a host already shown) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at).join(', ')}`,RST.length>=20&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));
  /* 12. sub- and superscripts clear of the neighbouring lines (6.3's brief 01a item 2), on every frame at rest: every visible block whose
     text wraps and holds a sub or sup has a line-height of 1.1 × its font size or more; every sup on the first line of a block is 2 px or
     more below the line box above it in the neighbouring block. Canvas px. (6.4's check, copied by 6.5 and here.) */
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
  /* 13. ids, titles, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['Splitting water: gas volumes and percent yield','Party balloons','Splitting water','Predict now','Targets and words','Two tubes, one equation','Gay-Lussac\'s volumes','The camping stove','Avogadro\'s answer','Four gases, one mole each',
    'Moles and liters','Your turn: grams to liters','One picture: gas volumes','Warm-up','The most product','Percent yield','A second student\'s solid','Too high or too low?','Gas volumes and yield: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3',
    'Predictions and exit ticket','Rate your learning','Next'];
  ok('the 26 titles of plan section 5 (revision 2; the cover the blueprint\'s lesson title, the hook and launch without their role words)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const HOSTS=['s02-sim:pump','s03-sim:hofmann','s06-sim:hofmann','s07-sim:gasBoxes','s08-sim:gasBoxes','s09-sim:rxnScenes','s09-box:gasBoxes','s10-sim:rxnScenes','s10-box:gasBoxes','s11-sim:stoichMap','s12-sim:stoichMap','s13-sim:gasBoxes',
    's15-sim:yieldLab','s15-map:stoichMap','s16-sim:yieldLab','s16-map:stoichMap','s17-sim:yieldLab','s18-sim:yieldLab','s19-sim:stoichMap'];
  ok(`slides s01 to s26; the hosts ${HOSTS.join(', ')}`,eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.hosts,HOSTS),T.hosts);
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===6);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; data-period 1 on slides 1 to 13, 2 on 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=13?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s06:[60],s12:[90],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const q12=slideFR('s12').findIndex(r=>r.on.includes('s12-check')),k6=slideFR('s06').findIndex(r=>r.on.includes('s06-tk')),w13=slideFR('s13').findIndex(r=>r.on.includes('s13-w'));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 6's on its talk, slide 12's on its check frame, slide 13's on its write step, slide 14's on frame 1); every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s12 f'+q12)&&TMR.some(x=>x.at==='s06 f'+k6)&&TMR.some(x=>x.at==='s13 f'+w13)&&TMR.some(x=>x.at==='s14 f1'),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem66-deck.json',{lineHeights:LHB,supGaps:SPG,res,readingMM:MMD,engine:ENGV,molarMasses:MMV,amounts:ARV,ratios:RV,equations:EQP,molarVolumes:VMV,badges:BV,captions:CAPF,rest:RST,covers,safety:SF,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem66 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
