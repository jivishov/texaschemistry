// Chemistry audit of Lesson 6.5 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from the
// reading's own data (unit6/reading-6-5.html: the element table, FL, HCL, PER, VM, SIZE, PARTS and EQS) with its own formula parser,
// its own molar-mass sum by the display rule and its own limiting-reactant, product, excess and volume arithmetic. On every frame that
// shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its
// room. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own
// stages (by slide id, host, stage and room), and no disc over another's symbol at the deck's batches stages. Every molar mass the slides
// print equals facts.js's sum and the reading's own U2.chem.mmText (run in the reading's page); every limiting reactant agrees with the
// reading's U2.rxn.limitingMass (its four EQS cases, flasks 1 to 4, the fuel cell, the trap, the burner, the other burner and burning
// magnesium); every number the slides print recomputed; every mole ratio's numbers the two coefficients, the known substance on the
// bottom; every equation parsed, balanced, in lowest terms and one of the reading's four. No "STP", no "22.4", no ellipsis on any slide,
// feedback line or canvas; every 24.5 with "25 °C and 1 atm" in the same line, card or picture. A prediction before every outcome it asks
// about, and no answer on its frame or in a cue while it is open; the check frames show their subjects and no answer (canvas and DOM),
// the answer frames their answers; the letters C, A, B, A, C, B, A, C, B, A, C and Predict now B, C, A; the checks' wording as plan
// section 5 prints it; the text facts of slides 3, 5, 12, 13, 14, 19, 20 to 26; the cognates and meanings of slide 5 against the
// reading's GLOSS; the captions of B6 and the badges of B7 on exactly their frames; "limiting reagent" once on screen; the sandwich on
// slide 2 only; the notes of B11; every animation that enters a frame opens at rest (motion on); the sub- and superscript line-heights
// and gaps; ids, hosts, periods, checks, timers against the registry; no console errors.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,parse,eqParse,eqText,coefOf,balanced,uni,mmText,sigRound,agrees,MGEQ,H2EQ,CH4EQ,MGOEQ,HCLG,COND,PRINTED:W,CASE,FLASK,PSCENE,pBatches,gpath,GIV,VM,PER}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
/* an equation as printed ("Mg + 2HCl → MgCl₂ + H₂") to the parser's form ("Mg + 2HCl -> MgCl2 + H2") */
const SUBS='₀₁₂₃₄₅₆₇₈₉',asc=t=>t.replace(/[₀-₉]/g,d=>SUBS.indexOf(d)).replace(/\s*→\s*/,' -> ');
const EQS4=[MGEQ,H2EQ,CH4EQ,MGOEQ];
const gcd=(a,b)=>b?gcd(b,a%b):a,lowest=e=>{const E=eqParse(e);return E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1};
const MODEL='A model: real reactions involve vastly more particles. The motion is schematic.',ROUND='Each particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol.',
  REAL='In a real flask, particles are not lined up. They do not react one batch at a time.',FLASKCAP='A simulation: balloon sizes are calculated for 25 °C and 1 atm.';
const SB={mg:'Teacher demonstration: eye protection on, no flames near the hydrogen.',fuel:'Fuels burn only in a lab burner or a teacher demonstration.',
  bright:'Teacher demonstration only: do not stare at the light.',sim:'Simulation only.'};
const SANS="'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL65);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body (subscripts and
     superscripts as characters; notes and icons out), the visible text outside the check card, the badges, the captions, every visible
     line that holds "24.5" with its card, the cue */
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
            units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),texts:me.texts||[],panel:window.__panel65(h.id)}});
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>({t:b.textContent.replace(/\s+/g,' ').trim(),muted:hex(getComputedStyle(b).color)===muted,icon:!!b.querySelector('svg'),dashed:getComputedStyle(b).borderTopStyle==='dashed',px:parseFloat(getComputedStyle(b).fontSize)}));
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({t:e.textContent.replace(/[\s ]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const v24=[];{const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/24\.5/.test(n.textContent))continue;const p=n.parentElement;if(p.closest('svg,script,.notes')||!vis(p))continue;
          const ln=p.closest('p,li,td,.opt,.ans,.q')||p,cd=p.closest('.card')||ln;v24.push({line:flat(ln),card:flat(cd)})}}
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('[id]')].filter(e=>e.classList.contains('blk')&&e.classList.contains('on')&&vis(e)).map(e=>e.id);
        out.push({sid:S.id,s,f,show:[].concat(fr.show||[]),on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),badges,caps,v24,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text))));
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
      const textOnly=(v.sim==='limitBars'&&!((m.facts||{}).bars||[]).some(b=>b.on))||(v.sim==='stoichMap'&&!(m.facts||{}).mapFits);
      if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(m.minShape==null?!textOnly:!(m.minShape>=60))bad.push('shape '+m.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${m.room})`,!bad.length,bad)}}
  /* the frames of animation slides with every host hidden: the rule cards, cards, prompts and checks of plan section 5 (slide 19's you do:
     its table takes the picture's column, a deviation of the report) */
  const COVERS=['s03 f7','s03 f8','s06 f3','s06 f4','s06 f5','s06 f6','s07 f5','s07 f6','s07 f7','s08 f0','s08 f4','s08 f5','s09 f0','s09 f6','s09 f7','s09 f8','s10 f4','s11 f4','s11 f5','s12 f0',
    's15 f0','s15 f1','s15 f2','s15 f8','s15 f9','s15 f10','s16 f4','s16 f5','s17 f0','s17 f6','s17 f7','s18 f0','s18 f5','s18 f8','s19 f5','s19 f6','s19 f7','s19 f8','s19 f9'];
  ok(`frames with an animation: ${frames} host-frames (each shown host on each frame); the frames of animation slides with every host hidden are the rule, card, prompt, check and you-do covers (${covers.length}: ${covers.join(', ')})`,frames===78&&eq(covers,COVERS),{frames,covers});
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===57,unplaced);
  /* 3. the particle model at the deck's own batches stages: no disc over another disc's symbol (the symbols' widths measured in the page) */
  const SW=await page.evaluate(f=>{const c=document.createElement('canvas').getContext('2d');c.font='700 36px '+f;return {Mg:c.measureText('Mg').width,Cl:c.measureText('Cl').width,H:c.measureText('H').width}},SANS);
  const PSC=placed.filter(p=>p.v.sim==='batches').map(p=>({at:p.x.sid+' f'+p.x.f+' '+p.v.stage,sc:F.symCover(p.v.meta,SW),gp:F.pGap(p.v.meta,F.PSTAGE[p.v.stage][1]),sizes:p.v.meta.sizes}));
  ok(`the particle model on the deck (${PSC.length} placed batches stages): no disc covers another disc's symbol (closest ${Math.min(...PSC.map(p=>p.sc.min))} px) and 12 px or more between particles (smallest ${Math.min(...PSC.map(p=>p.gp.min))} px); discs ${PSC.length?Object.entries(PSC[0].sizes).map(([k,v])=>k+' '+v).join(', '):'-'} px`,
    PSC.length===8&&PSC.every(p=>p.sc.min>=0&&p.gp.min>=12-.05),PSC.filter(p=>!(p.sc.min>=0&&p.gp.min>=12-.05)));
  /* 4. the numbers: the reading's own engine in its page, then every molar mass, limiting reactant, ratio and amount the slides print */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit6/reading-6-5.html'));await rp.waitForFunction(()=>window.U2&&U2.chem&&U2.chem.mmText&&U2.rxn&&U2.rxn.limitingMass,null,{timeout:20000});
  const FORMS=['Mg','HCl','MgCl2','H2','O2','H2O','CH4','CO2','MgO'];
  const CASES=[...F.EQS.map((e,i)=>({k:'EQS '+(i+1)+' ('+e.eq+')',eq:e.eq,g:e.g})),...F.FL.map((f,i)=>({k:'flask '+(i+1),eq:MGEQ,g:{Mg:+f.g,HCl:+HCLG}})),
    ...[['fc','the fuel cell'],['trap','the trap'],['burn','the burner'],['meth','the other burner'],['mgo','burning magnesium']].map(([k,n])=>({k:n,eq:GIV[k].eq,g:Object.fromEntries(Object.entries(GIV[k].g).map(([a,b])=>[a,+b]))}))];
  const RE=await rp.evaluate(([forms,cases])=>({mm:forms.map(f=>[f,U2.chem.mmText(f)]),lim:cases.map(c=>{const r=U2.rxn.limitingMass(c.eq,c.g);return {k:c.k,lim:r.limiting,tie:r.tie,per:r.per,made:r.made,left:r.left}})}),[FORMS,CASES]);await rp.close();
  const MMD=RE.mm.map(([f,t])=>({f,reading:t,facts:mmText(f),same:t===mmText(f)}));
  ok(`the molar masses of facts.js (its own sum of the reading's atomic masses by the display rule) equal the reading's own U2.chem.mmText, run in its page (${MMD.map(d=>d.f+' '+d.facts).join(', ')})`,MMD.every(d=>d.same),MMD.filter(d=>!d.same));
  const rel=(a,b)=>Math.abs(a-b)<=1e-12*Math.max(1,Math.abs(b));
  const LD=RE.lim.map(r=>{const c=CASES.find(x=>x.k===r.k),q=F.limitMass(c.eq,c.g);
    return {k:r.k,reading:r.lim.join('+'),facts:q.lim.join('+'),same:eq(r.lim,q.lim)&&r.tie===q.tie&&Object.keys(q.per).every(f=>rel(r.per[f],q.per[f]))&&Object.keys(q.made).every(f=>rel(r.made[f],q.made[f]))&&Object.keys(q.left).every(f=>rel(r.left[f],q.left[f]))}});
  ok(`every limiting reactant, batch count, product and leftover of facts.js equals the reading's own U2.rxn.limitingMass, run in its page (${LD.map(d=>d.k+': '+d.facts).join('; ')})`,LD.every(d=>d.same)&&LD.length===13
    &&['flask 3','flask 4','the burner'].every(k=>LD.some(d=>d.k===k)),LD.filter(d=>!d.same));
  /* every molar mass printed on the slides' text and feedback: a listed formula's, equal to facts.js's and the reading's; no other "g/mol" */
  const MMP=[['s15','HCl'],['s15','H2'],['s16','O2'],['s16','H2O'],['s16','CO2'],['s17','Mg'],['s19','MgO'],['s19','CH4']];
  const MMV=MMP.map(([sid,f])=>{const v=mmText(f),r=(RE.mm.find(x=>x[0]===f)||[])[1];return {sid,f,v,reading:r,seen:DT[sidx(sid)].includes(v+' g/mol')}});
  const allMM=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+\.\d+) g\/mol/g)].map(m=>({sid:'s'+String(i+1).padStart(2,'0'),v:m[1]})))),strayMM=allMM.filter(a=>!MMV.some(m=>m.sid===a.sid&&m.v===a.v));
  ok(`every molar mass the slides print (${MMV.map(m=>'slide '+sn(m.sid)+' '+uni(m.f)+' '+m.v).join(', ')}) is facts.js's sum and the reading's mmText; no other "g/mol" number on any slide`,MMV.every(m=>m.seen&&m.v===m.reading)&&!strayMM.length,{missing:MMV.filter(m=>!m.seen||m.v!==m.reading),stray:strayMM});
  /* every amount the slides print, recomputed: [slide, the text as printed, recomputed value equal to it] */
  const s3=v=>sigRound(v,3),s4=v=>sigRound(v,4),C=CASE,nM=(f,g)=>+g/+mmText(f);
  const P_H2=gpath(MGEQ,'HCl',HCLG,'H2'),P_BAD=gpath(MGEQ,'Mg',F.FL[3].g,'H2'),P_WAT=gpath(H2EQ,'O2','10.0','H2O'),P_METH=gpath(CH4EQ,'O2','16.0','CH4');
  const f4=PSCENE.f4,r3=PSCENE.r3,s7=PSCENE.s7,F3=FLASK[2],F1=FLASK[0];
  const AR=[
    ['s02','One sandwich takes 2 bread and 1 cheese.',F.SWN===Math.min(Math.floor(10/2),8)],['s02','10 bread and 8 cheese.',true],
    ['s02','One sandwich made. 8 bread and 7 cheese are left.',10-2===8&&8-1===7],['s02','Five sandwiches. The bread is gone. 3 cheese are left.',F.SWN===5&&8-F.SWN===3&&10-2*F.SWN===0],
    ['s03','4.38 g of HCl in each.',HCLG==='4.38'],
    ['s06','Flasks 1 and 2: the Mg is used up. Flasks 3 and 4: the HCl is used up.',eq(FLASK.map(f=>f.used),['Mg','Mg','HCl','HCl'])],
    ['s07','A model of flask 4: 12 Mg atoms and 12 HCl units.',f4.Mg===12&&f4.HCl===12],['s07','After 6 batches the HCl is gone. Six Mg atoms remain.',pBatches(f4)===6&&f4.HCl-2*6===0&&f4.Mg-6===6],
    ['s07','Count the atoms: Mg 12, H 12, Cl 12 at every step.',f4.Mg===12&&f4.HCl===12],['s07','Each particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol.',+PER===0.01&&agrees(FLASK[3].lim,'0.0601')&&s3(pBatches(f4)*+PER)==='0.0600'],
    ['s08','12 HCl units and 5 Mg atoms. How many batches?',r3.Mg===5&&r3.HCl===12],['s08','Mg: 5 batches. HCl: 12 ÷ 2 = 6. Mg runs out after 5.',r3.Mg/coefOf(MGEQ,'Mg')===5&&r3.HCl/coefOf(MGEQ,'HCl')===6&&pBatches(r3)===5],
    ['s08','A flask has 6 Mg atoms and 8 HCl units.',s7.Mg===6&&s7.HCl===8],['s08','HCl: 8 ÷ 2 = 4 batches',s7.HCl/2===4],['s08','Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.',s7.Mg/1===6&&pBatches(s7)===4&&s7.Mg-4===2],
    ['s08','Six Mg would need 12 HCl. With only 8, HCl runs out first.',6*2===12&&s7.HCl<12],
    ['s09','Watch: flask 2 holds 0.972 g Mg and 4.38 g HCl.',GIV.fl2.g.Mg==='0.972'&&FLASK[1].g==='0.972'],['s09','0.0400 is smaller: Mg is limiting.',agrees(C.fl2.per.Mg,'0.0400')&&C.fl2.lim[0]==='Mg'&&C.fl2.per.Mg<C.fl2.per.HCl],
    ['s10','Finish it: a fuel cell gets 2.00 g H₂ and 10.0 g O₂.',GIV.fc.g.H2==='2.00'&&GIV.fc.g.O2==='10.0'],['s10','H₂: 2.00 ÷ 2.02 = 0.990 mol. O₂: 10.0 ÷ 32.00 =?',mmText('H2')==='2.02'&&agrees(C.fc.mol.H2,'0.990')&&mmText('O2')==='32.00'],
    ['s10','0.3125 is smaller than 0.495. O₂ is limiting, with five times the mass.',agrees(C.fc.per.O2,'0.3125')&&agrees(C.fc.per.H2,'0.495')&&C.fc.lim[0]==='O2'&&10.0/2.00===5],
    ['s10','H₂: 0.495 mol ÷ 2 is smaller than 0.1875 mol.',agrees(C.trap.mol.H2,'0.495')&&agrees(C.trap.mol.O2,'0.1875')&&C.trap.per.H2>C.trap.per.O2],
    ['s10','O₂: 0.1875 mol ÷ 1 is smaller than 0.495 mol ÷ 2 = 0.248.',agrees(C.trap.per.H2,'0.248')&&agrees(C.trap.per.O2,'0.1875')&&C.trap.lim[0]==='O2'],
    ['s10','1.00 g H₂ is 0.495 mol.',agrees(C.trap.mol.H2,'0.495')],['s10','0.495 ÷ 2 = 0.248, which is larger than 0.1875.',agrees(C.trap.per.H2,'0.248')&&C.trap.per.H2>C.trap.per.O2],
    ['s11','Flask 4 in grams: 2.92 g Mg and 4.38 g HCl.',FLASK[3].g==='2.92'],['s11','Step 1. 0.1201 mol Mg and 0.1201 mol HCl: equal.',agrees(C.fl4.mol.Mg,'0.1201')&&agrees(C.fl4.mol.HCl,'0.1201')],
    ['s11','Step 2. HCl: 0.1201 ÷ 2 = 0.0601. HCl runs out first.',agrees(C.fl4.per.HCl,'0.0601')&&C.fl4.lim[0]==='HCl'],
    ['s11','HCl, because 0.100 ÷ 2 = 0.0500 is smaller than 0.100 ÷ 1.',agrees(C.eq.per.HCl,'0.0500')&&C.eq.lim[0]==='HCl'],
    ['s12','A burner gets 8.00 g CH₄ and 16.0 g O₂.',GIV.burn.g.CH4==='8.00'&&GIV.burn.g.O2==='16.0'],
    ['s12','CH₄: 0.499 mol ÷ 1 = 0.499. O₂: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.',agrees(C.burn.mol.CH4,'0.499')&&agrees(C.burn.mol.O2,'0.500')&&agrees(C.burn.per.O2,'0.250')&&C.burn.lim[0]==='O2'],
    ['s12','CH₄ has the smaller mass, but 0.499 is larger than 0.250.',C.burn.per.CH4>C.burn.per.O2&&8.00<16.0],
    ['s15','Watch: flask 4 holds 2.92 g Mg and 4.38 g HCl. HCl is limiting.',C.fl4.lim[0]==='HCl'&&FLASK[3].used==='HCl'],
    ['s15','4.38 g ÷ 36.46 g/mol = 0.1201 mol HCl.',P_H2.Ma==='36.46'&&s4(P_H2.n1)==='0.1201'],['s15','× 1 mol H₂ / 2 mol HCl = 0.06007 mol H₂.',P_H2.num===1&&P_H2.den===2&&s4(P_H2.n2)==='0.06007'],
    ['s15','× 2.02 g/mol = 0.121 g H₂.',P_H2.Mb==='2.02'&&s3(P_H2.gB)==='0.121'],['s15','From the 2.92 g of Mg: 0.243 g, twice as much.',s3(P_BAD.gB)==='0.243'&&Math.round(P_BAD.gB/P_H2.gB)===2],
    ['s15','Flask 1 has 0.0200 mol Mg, and Mg is limiting.',agrees(F1.nMg,'0.0200')&&F1.used==='Mg'],['s15','One Mg makes one H₂, so 0.0200 mol Mg makes 0.0200 mol H₂.',coefOf(MGEQ,'Mg')===1&&coefOf(MGEQ,'H2')===1&&agrees(F1.lim,'0.0200')],
    ['s15','0.0100 mol',s3(F1.lim/2)==='0.0100'],['s15','0.0600 mol',Math.abs(0.0600-(+HCLG/+mmText('HCl'))/coefOf(MGEQ,'HCl'))<=1e-4],
    ['s16','Finish it: the fuel cell gets 2.00 g H₂ and 10.0 g O₂. O₂ is limiting.',C.fc.lim[0]==='O2'],['s16','10.0 g ÷ 32.00 g/mol = 0.3125 mol O₂.',P_WAT.Ma==='32.00'&&s4(P_WAT.n1)==='0.3125'],
    ['s16','× 2 mol H₂O / 1 mol O₂ = 0.625 mol H₂O.',P_WAT.num===2&&P_WAT.den===1&&s3(P_WAT.n2)==='0.625'],['s16','× 18.02 g/mol = 11.3 g H₂O.',P_WAT.Mb==='18.02'&&s3(P_WAT.gB)==='11.3'],
    ['s16','Less than the 12.0 g of reactants: some hydrogen is left over.',s3(2.00+10.0)==='12.0'&&P_WAT.gB<12.0&&C.fc.left.H2>0],
    ['s16','O₂ is limiting, with 0.500 mol O₂.',C.burn.lim[0]==='O2'&&agrees(C.burn.mol.O2,'0.500')],
    ['s16','0.500 mol O₂ × 1 mol CO₂ / 2 mol O₂ = 0.250 mol; × 44.01 g/mol = 11.0 g.',s3(0.500*1/2)==='0.250'&&mmText('CO2')==='44.01'&&s3(0.250*44.01)==='11.0'&&coefOf(CH4EQ,'CO2')===1&&coefOf(CH4EQ,'O2')===2],
    ['s16','0.500 mol, 22.0 g',s3(0.500*+mmText('CO2'))==='22.0'],['s16','0.499 mol, 22.0 g',s3(C.burn.mol.CH4)==='0.499'&&s3(C.burn.mol.CH4*coefOf(CH4EQ,'CO2')*+mmText('CO2'))==='22.0'],
    ['s17','Watch: flask 4 started with 0.1201 mol Mg. HCl is limiting: 0.1201 mol.',agrees(C.fl4.mol.Mg,'0.1201')&&agrees(C.fl4.mol.HCl,'0.1201')&&C.fl4.lim[0]==='HCl'],
    ['s17','× 1 mol Mg / 2 mol HCl = 0.0601 mol Mg reacts.',agrees(0.1201*1/2,'0.0601')&&agrees(C.fl4.used.Mg,'0.0601')],['s17','0.1201 − 0.0601 = 0.0600 mol Mg left.',s3(0.1201-0.0601)==='0.0600'&&C.fl4.left.Mg>0],
    ['s17','× 24.305 g/mol = 1.46 g of unreacted Mg.',mmText('Mg')==='24.305'&&s3(0.0600*24.305)==='1.46'],
    ['s17','8.00 g CH₄; O₂ limiting, 0.500 mol',C.burn.lim[0]==='O2'&&agrees(C.burn.mol.O2,'0.500')],['s17','0.250 mol CH₄ reacts, which is 4.01 g. 8.00 − 4.01 = 3.99 g is left.',agrees(C.burn.used.CH4,'0.250')&&s3(0.250*+mmText('CH4'))==='4.01'&&s3(8.00-4.01)==='3.99'],
    ['s17','4.01 g is the CH₄ that reacted.',s3(C.burn.used.CH4*+mmText('CH4'))==='4.01'],
    ['s18','One mole of any gas takes up about 24.5 L.',VM==='24.5'],['s18','0.0601 mol H₂ × 24.5 L/mol = 1.47 L.',agrees(FLASK[3].lim,'0.0601')&&s3(0.0601*24.5)==='1.47'&&agrees(FLASK[3].V,'1.47')],
    ['s18','Flask 1: 0.0200 mol × 24.5 L/mol = 0.490 L.',s3(0.0200*24.5)==='0.490'&&agrees(FLASK[0].V,'0.490')],['s18','The balloons: 0.490, 0.980, 1.47 and 1.47 L.',eq(FLASK.map(f=>s3(f.V)),['0.490','0.980','1.47','1.47'])],
    ['s18','Flask 2 makes 0.0400 mol H₂.',agrees(FLASK[1].lim,'0.0400')],['s18','0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon.',s3(0.0400*24.5)==='0.980'],
    ['s18','612 L',Math.abs(24.5/0.0400-612)<=0.5],['s18','0.00163 L',s3(0.0400/24.5)==='0.00163'],
    ['s19','Flask 3 holds 1.94 g Mg and 4.38 g HCl.',F3.g==='1.94'],['s19','Mg: 0.0798 ÷ 1. HCl: 0.1201 ÷ 2 = 0.0601. HCl limits: 0.121 g H₂, as in flask 4.',agrees(F3.nMg,'0.0798')&&F3.used==='HCl'&&s3(F3.lim*+mmText('H2'))==='0.121'],
    ['s19','In a teacher demonstration, 0.486 g Mg burns in 0.500 g O₂.',GIV.mgo.g.Mg==='0.486'&&GIV.mgo.g.O2==='0.500'],['s19','What mass of MgO (40.30 g/mol) can form?',mmText('MgO')==='40.30'],
    ['s19','Mg: 0.0200 mol ÷ 2 = 0.0100. O₂: 0.01563 mol ÷ 1. Mg limits.',agrees(C.mgo.mol.Mg,'0.0200')&&agrees(C.mgo.per.Mg,'0.0100')&&agrees(C.mgo.mol.O2,'0.01563')&&C.mgo.lim[0]==='Mg'],
    ['s19','0.0200 mol MgO × 40.30 g/mol = 0.806 g MgO.',agrees(C.mgo.made.MgO,'0.0200')&&s3(0.0200*40.30)==='0.806'],
    ['s19','Another burner gets 10.0 g CH₄ and 16.0 g O₂. O₂ is limiting.',C.meth.lim[0]==='O2'],['s19','What mass of CH₄ (16.04 g/mol) is left over?',mmText('CH4')==='16.04'],
    ['s19','0.500 mol O₂ × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄ = 4.01 g reacts.',s3(P_METH.n1)==='0.500'&&P_METH.num===1&&P_METH.den===2&&s3(P_METH.n2)==='0.250'&&s3(P_METH.gB)==='4.01'],
    ['s19','10.0 − 4.01 = 5.99 g left.',s3(10.0-4.01)==='5.99'&&agrees(C.meth.left.CH4*+mmText('CH4'),'5.99')],
    ['s22','The reason: 1.00 g is less than 6.00 g of O₂.',GIV.trap.g.H2==='1.00'&&GIV.trap.g.O2==='6.00'],['s22','Mass does not count particles. H₂: 0.495 mol ÷ 2 = 0.248. O₂: 0.1875 mol ÷ 1. So oxygen runs out first.',agrees(C.trap.per.H2,'0.248')&&C.trap.lim[0]==='O2'],
    ['s23','A student starts from flask 4\'s 2.92 g of Mg and gets 0.243 g of H₂.',s3(P_BAD.gB)==='0.243'],['s23','So the hydrogen is 0.121 g.',s3(P_H2.gB)==='0.121'],
    ['s24','A fuel cell: 6.00 g of O₂ runs out before 1.00 g of H₂.',C.trap.lim[0]==='O2'],['s24','Balloons 3 and 4 both hold 1.47 L, and magnesium is left over.',s3(FLASK[2].V)==='1.47'&&s3(FLASK[3].V)==='1.47'&&FLASK[2].mgLeft>0&&FLASK[3].mgLeft>0]];
  const ARV=AR.map(([sid,t,v])=>({sid,t,v:!!v,seen:DT[sidx(sid)].includes(t)}));
  ok(`every amount the slides print, recomputed by facts.js (${ARV.length} lines: the sandwich's counts, the flasks, the particle counts and the rounding line, every case's moles and batches, the product, wrong-start, excess and volume paths and their wrong options, the you-do, I do, we do and checkpoint numbers)`,
    ARV.every(a=>a.v&&a.seen),ARV.filter(a=>!a.v||!a.seen));
  /* every mole ratio printed on the slides: its numbers are the two coefficients of the one equation that holds both substances, the
     known substance (the path's given) on the bottom */
  const RT={'1 mol H₂ / 2 mol HCl':'HCl','2 mol H₂O / 1 mol O₂':'O2','1 mol CO₂ / 2 mol O₂':'O2','1 mol Mg / 2 mol HCl':'HCl','1 mol CH₄ / 2 mol O₂':'O2'};
  const RX=/(\d+) mol ([A-Z][A-Za-z₀-₉]*) \/ (\d+) mol ([A-Z][A-Za-z₀-₉]*)/g;
  const RF=[].concat(...DT.map((t,i)=>[...t.matchAll(RX)].map(m=>({sid:i+1,r:m[0],num:+m[1],top:asc(m[2]),den:+m[3],bot:asc(m[4])}))));
  /* a slide can print two reactions that hold both substances (slide 16: the fuel cell and, for its check, the burner both hold H₂O and
     O₂): the ratio's equation is the one printed on the frames that show the ratio (DOM or canvas); the slide's text if those frames
     print none; the reading's four if the slide prints none (slide 19's we do, the reading's On your own as written) */
  const frameT=x=>x.text+' '+cvs(x).join(' ');
  const RV=RF.map(r=>{const hold=EQS4.filter(e=>{const T=eqParse(e);const fs=T.L.concat(T.R).map(t=>t.f);return fs.includes(r.top)&&fs.includes(r.bot)}),k=RT[r.r];
    const sid='s'+String(r.sid).padStart(2,'0'),onF=slideFR(sid).filter(x=>frameT(x).includes(r.r)).map(frameT);
    let E=hold.filter(e=>onF.some(t=>t.includes(eqText(e))));if(!E.length)E=hold.filter(e=>DT[r.sid-1].includes(eqText(e)));if(!E.length)E=hold;r.frames=onF.length;
    return Object.assign(r,{eq:E.map(e=>e).join(' | ')||null,known:k||null,ok:!!k&&E.length===1&&coefOf(E[0],r.top)===r.num&&coefOf(E[0],r.bot)===r.den&&r.bot===k})});
  ok(`every mole ratio the slides print (${[...new Set(RV.map(r=>r.r))].join('; ')}): its numbers the two coefficients of the one equation that holds both substances, the known substance on the bottom`,
    RV.length>=5&&RV.every(r=>r.ok)&&Object.keys(RT).every(k=>RV.some(r=>r.r===k)),RV.filter(r=>!r.ok));
  /* every equation printed on the slides (text and feedback) and drawn on the canvases: parsed; balanced and in lowest terms; one of the
     reading's four */
  const EL='(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)',ST='(?:\\((?:s|l|g|aq)\\))?',TM='\\d*'+EL+'+'+ST;
  const EQRE=new RegExp('(?:'+TM+' \\+ )*'+TM+' → '+TM+'(?: \\+ '+TM+')*','g');
  const canvasEqs=[].concat(...FR.map(x=>cvs(x).filter(t=>/→/.test(t))));
  const EQP=[...new Set([].concat(...DT.concat(canvasEqs).map(t=>[...t.matchAll(EQRE)].map(m=>m[0]))))].map(e=>{const a=asc(e).replace(/\((?:s|l|g|aq)\)/g,'');let E=null,err=null;try{E=eqParse(a);E.L.concat(E.R).forEach(t=>{const p=parse(t.f);if(!Object.keys(p).length||Object.keys(p).some(s=>!/^[A-Z][a-z]?$/.test(s)))throw new Error('formula '+t.f)})}catch(x){err=x.message}
    return {e,a,err,bal:E?balanced(a):null,low:E?lowest(a):null,known:EQS4.includes(a)}});
  ok(`every equation printed on the slides or drawn on a canvas parses (${EQP.length} distinct: ${EQP.map(x=>x.e).join('; ')}), is balanced in lowest terms, and is one of the reading's four (Mg and HCl, the fuel cell, the burner, burning magnesium)`,
    EQP.length===4&&EQP.every(x=>!x.err&&x.bal&&x.low&&x.known),EQP.filter(x=>x.err||!(x.bal&&x.low&&x.known)));
  /* 5. forbidden: no "STP", no "22.4", no ellipsis on any slide, feedback line or canvas; every 24.5 with "25 °C and 1 atm" in the same line,
     card or picture */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels.map(l=>l.text),h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/…|\bSTP\b|22\.4/;
  ok(`no "STP", no "22.4" and no ellipsis in the slides' text and feedback (${DT.length} slides) or the canvas texts and zoom units of every frame (${canvasT.length}); no charge mark on a canvas`,!DT.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t)||/[⁺⁻]/.test(x.t)),
    {slides:DT.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t))});
  const V24=[];FR.forEach(x=>{const pic=x.hosts.filter(h=>h.shown).some(h=>h.texts.concat(h.labels.map(l=>l.text)).includes(COND));
    x.v24.forEach(v=>V24.push({at:x.sid+' f'+x.f,line:v.line,where:v.line.includes(COND)?'line':v.card.includes(COND)?'card':pic?'picture':null}));
    x.hosts.filter(h=>h.shown&&h.texts.concat(h.labels.map(l=>l.text)).some(t=>/24\.5/.test(t))).forEach(h=>V24.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,line:'canvas',where:h.texts.concat(h.labels.map(l=>l.text)).includes(COND)?'picture':null}))});
  const FB24=await page.evaluate(c=>[...document.querySelectorAll('[data-fb]')].filter(e=>/24\.5/.test(e.dataset.fb)).map(e=>{const cd=e.closest('.card');return {id:e.id,card:!!cd&&cd.textContent.replace(/[\s ]+/g,' ').includes(c)}}),COND);
  ok(`every 24.5 on screen has "${COND}" in the same line, card or picture (${V24.length} visible lines and canvases: ${['line','card','picture'].map(w=>V24.filter(v=>v.where===w).length+' by the '+w).join(', ')}; ${FB24.length} feedback lines, each in a check card that states it)`,
    V24.length>=8&&V24.every(v=>v.where)&&FB24.every(f=>f.card),V24.filter(v=>!v.where).concat(FB24.filter(f=>!f.card)));
  /* 6. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and still shows an
     earlier stage; nothing visible on its frame outside the prompt states the answer; and while it is open no cue names the outcome
     [slide, prompt, host, outcome stage, the first block that answers it, words its frame may not show, cue words] */
  const PR=[['s02','s02-l1','s02-sim','five','s02-l3',['bread is gone','runs out first','3 cheese','used up first','left over'],/bread|cheese|gone|runs out/i],
    ['s03','s03-l1','s03-sim','b2','s03-l2',['Flask 1 stops','stops first'],/flask 1|first|stop/i],['s03','s03-l3','s03-sim','b4','s03-l4',['Flask 2 stops','stops next'],/flask 2|next|stop/i],
    ['s03','s03-l5','s03-sim','b6','s03-l6',['matches balloon 3','the same'],/match|same|small|big/i],
    ['s06','s06-p1','s06-sim','left','s06-p2',['used up','left over'],/used up|left over|HCl|Mg\b|ran out/i],
    ['s07','s07-p1','s07-sim','f4/b6','s07-p3',['Six Mg','6 batches','6 Mg','HCl is gone'],/six|\b6\b|remain|gone/i],
    ['s09','s09-p1','s09-sim','fl2/div','s09-p3',['runs out first','0.0400 is smaller','Mg is limiting','÷ 1 = ','÷ 2 = '],/smaller|limit|batch|runs out|mass/i],
    ['s10','s10-p1','s10-sim','fc/div','s10-p3',['runs out first','O₂ is limiting','0.3125 is smaller','0.3125'],/O₂|oxygen|limit|runs out|smaller/i],
    ['s11','s11-p2','s11-sim','fl4/div','s11-p3',['runs out first','0.0601','HCl runs out'],/HCl|runs out|together|first/i],
    ['s15','s15-pr','s15-sim','h2/given','s15-rule',['from the limiting reactant','Start from','limiting reactant only'],/HCl|Mg\b|start from|limiting/i],
    ['s17','s17-p1','s17-sim','ex/left','s17-p3',['0.0600','1.46','0.0601'],/0\.06|1\.46|half/i],
    ['s18','s18-p1','s18-map','vol/f4','s18-p3',['1.47','L H₂'],/1\.47|liter/i]];
  const PT=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉';return Object.fromEntries(ids.map(i=>{const e=document.getElementById(i);if(!e)return [i,''];const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
    return [i,c.textContent.replace(/[\s ]+/g,' ').trim()]}))},PR.map(p=>p[1]));
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),inc=(r,id)=>r.on.includes(id),pf=R.findIndex(r=>inc(r,p)),af=R.findIndex(r=>inc(r,a)),hs=r=>r.hosts.find(h=>h.id===host)||{},sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(PT[p],'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    ok(`slide ${sn(sid)}: the prediction "${PT[p]}" (frame ${pf}) comes before ${host} ${st} (frame ${sf}) and its answer ${a} (frame ${af}); its frame shows ${pf>=0?(hs(v).shown?hs(v).stage:'no '+host):'?'} and none of ${forb.map(w=>'"'+w+'"').join(', ')} outside the prompt`,
      pf>=0&&sf>pf&&af>pf&&!(hs(v).shown&&hs(v).stage===st)&&/\?/.test(PT[p])&&!hit.length,{frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-')),hit});
    const cs=R.slice(pf,af).map(r=>({f:r.f,c:r.cue.replace(/^Next ▶ /,'')}));PRS.push(sid+' f'+pf+' to f'+(af-1)+' "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, the prompt's frame to the frame before its answer): ${PRS.join('; ')}`,!cueLeak.length&&PRS.length===PR.length,cueLeak);
  /* 7. the checks: wording as plan section 5 prints it; letters; layouts; subjects and answers; nothing before the check shows its answer; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], [id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),setup:X(c.querySelector('.setupl')),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s ]+/g,' ')),
      lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null}))});
  /* plan section 5 (revision 2): [question, options, feedback per option (the right one "Right. " and its reason), answer line, layout] */
  const R_=(t)=>'Right. '+t;
  const PLAN={'s04-q1':['Does the reactant with the smaller mass always run out first?',['Yes, less mass is used up sooner','No, not always','Yes, if the equation is balanced'],null,null,'col'],
    's04-q2':['Equal moles of Mg and HCl. What happens?',['They run out together','Mg runs out first','HCl runs out first'],null,null,'col'],
    's04-q3':['What sets the amount of product?',['The reactant that runs out first','The reactant with the larger mass','Either reactant gives the same answer'],null,null,'col'],
    's06-check':['The limiting reactant is:',['the reactant with the smallest mass','the reactant left over','the reactant used up first'],['Mass does not determine it. Compare moles divided by coefficients.','The reactant left over is the excess reactant.',R_('When it runs out, the reaction stops.')],'C. When it runs out, the reaction stops.','col'],
    's07-check':['Adding more Mg to flask 4 would:',['make no more hydrogen','make a bigger balloon','make the HCl last longer'],[R_('HCl is used up already, so extra Mg stays unreacted.'),'Only more HCl could make more hydrogen. Mg is already in excess.','The HCl runs out at the same point. Extra Mg is just left over.'],'A. HCl is used up already, so extra Mg stays unreacted.','col'],
    's08-check':['A flask has 6 Mg atoms and 8 HCl units. Which runs out first?',['Mg: it has fewer particles','HCl: 8 ÷ 2 = 4 batches','They run out together'],['Mg has fewer particles, but each batch needs two HCl.',R_('Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.'),'Six Mg would need 12 HCl. With only 8, HCl runs out first.'],'B. Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.','col'],
    's09-check':['Which comparison finds the limiting reactant?',['moles ÷ coefficient','grams ÷ coefficient','grams only'],[R_('The smaller result runs out first.'),'Grams do not count particles. Change each mass to moles first.','Particles react by number, not by mass.'],'A. The smaller result runs out first.','row'],
    's10-check':['A fuel cell is fed 1.00 g H₂ and 6.00 g O₂. Which is limiting?',['H₂, because its mass is smaller.','H₂: 0.495 mol ÷ 2 is smaller than 0.1875 mol.','O₂: 0.1875 mol ÷ 1 is smaller than 0.495 mol ÷ 2 = 0.248.'],['A smaller mass does not mean fewer particles. 1.00 g H₂ is 0.495 mol.','0.495 ÷ 2 = 0.248, which is larger than 0.1875.',R_('The larger mass runs out first here. Compare moles ÷ coefficients.')],'C. The larger mass runs out first here. Compare moles ÷ coefficients.','col'],
    's11-check':['A flask has 0.100 mol Mg and 0.100 mol HCl. Which is limiting?',['Neither: equal moles run out together.','HCl, because 0.100 ÷ 2 = 0.0500 is smaller than 0.100 ÷ 1.','Mg, because it has the smaller coefficient.'],['They would run out together only if the coefficients were equal.',R_('Equal moles do not mean equal batches. Each Mg atom needs two HCl.'),'The smaller coefficient means Mg is used more slowly.'],'B. Equal moles do not mean equal batches. Each Mg atom needs two HCl.','col'],
    's12-check':['A burner gets 8.00 g CH₄ and 16.0 g O₂. Which is limiting?',['O₂','CH₄','Neither: the moles nearly match'],[R_('CH₄: 0.499 mol ÷ 1 = 0.499. O₂: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.'),'CH₄ has the smaller mass, but 0.499 is larger than 0.250.','The moles nearly match, but O₂ has coefficient 2.'],'A. CH₄: 0.499 mol ÷ 1 = 0.499. O₂: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.','col'],
    's15-check':['Flask 1 has 0.0200 mol Mg, and Mg is limiting. How much H₂ forms?',['0.0600 mol','0.0100 mol','0.0200 mol'],['That is the hydrogen from the HCl. HCl is in excess in flask 1.','The ratio is 1 mol H₂ to 1 mol Mg. Do not halve it.',R_('One Mg makes one H₂, so 0.0200 mol Mg makes 0.0200 mol H₂.')],'C. One Mg makes one H₂, so 0.0200 mol Mg makes 0.0200 mol H₂.','row'],
    's16-check':['The burner from slide 12: O₂ is limiting, with 0.500 mol O₂. How much CO₂ forms?',['0.500 mol, 22.0 g','0.250 mol, 11.0 g','0.499 mol, 22.0 g'],['That skips the mole ratio. Two O₂ make one CO₂.',R_('0.500 mol O₂ × 1 mol CO₂ / 2 mol O₂ = 0.250 mol; × 44.01 g/mol = 11.0 g.'),'That comes from the CH₄, the excess reactant. Use the limiting reactant, O₂.'],'B. 0.500 mol O₂ × 1 mol CO₂ / 2 mol O₂ = 0.250 mol; × 44.01 g/mol = 11.0 g.','row'],
    's17-check':['In the burner from slide 12, how much CH₄ is left over?',['3.99 g','4.01 g','0 g'],[R_('0.250 mol CH₄ reacts, which is 4.01 g. 8.00 − 4.01 = 3.99 g is left.'),'4.01 g is the CH₄ that reacted. Subtract it from 8.00 g.','CH₄ is the excess reactant, so some is left over.'],'A. 0.250 mol CH₄ reacts, which is 4.01 g. 8.00 − 4.01 = 3.99 g is left.','row'],
    's18-check':['Flask 2 makes 0.0400 mol H₂. A gas has 24.5 L/mol at 25 °C and 1 atm. What volume is that?',['612 L','0.00163 L','0.980 L'],['That divides 24.5 by 0.0400. Multiply moles by liters per mole.','That divides 0.0400 by 24.5. Multiply moles by liters per mole.',R_('0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon.')],'C. 0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon.','row']};
  const RIGHT={s06:'C',s07:'A',s08:'B',s09:'A',s10:'C',s11:'B',s12:'A',s15:'C',s16:'B',s17:'A',s18:'C'};
  const CQbad=Object.entries(PLAN).filter(([id,[q,o,fb,a,lay]])=>{const c=CQ.find(x=>x.id===id);return !c||c.q!==q||!eq(c.opts,o)||(fb&&!eq(c.fb,fb))||(a&&c.ans!==a)||c.lay!==lay||!eq(c.letters,'ABCD'.slice(0,o.length).split(''))}).map(([id])=>({id,got:CQ.find(x=>x.id===id)}));
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length<=14)));
  const s17s=(CQ.find(c=>c.id==='s17-check')||{}).setup;
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines and answer line as plan section 5 prints them (the stem's ellipsis a colon on slides 6 and 7), letters A, B, C; options in one row where the plan says "one row" (slides 9, 15 to 18), stacked where it says "stacked" (slides 4, 6 to 8, 10 to 12); Predict now in pick mode; slide 17's givens line "${s17s}"; feedback sentences of 14 words or fewer`,
    CQ.length===14&&!CQbad.length&&fbw&&['s04-q1','s04-q2','s04-q3'].every(id=>(CQ.find(c=>c.id===id)||{}).mode==='pick')&&s17s==='8.00 g CH₄; O₂ limiting, 0.500 mol',CQbad);
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:''};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12, 15 to 18; the plan's C, A, B, A, C, B, A, C, B, A, C), data-ok on that option only, its feedback line the "Right." line, the answer line starting with its letter`,
    LT.map(x=>x.right.join('')).join(', ')==='C, A, B, A, C, B, A, C, B, A, C'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  /* each check: [the host and stage on the check frame (null: the check alone), on the answer frame; canvas words the check frame may not
     show; the answer as the frames before the check may not show it (text and canvas)]. Slides 7 and 8: the picture does not fit the
     side column at the particle model's sizes, so the check stands alone and its subject is on screen just before it (slide 7: f4/b6
     two frames before; slide 8: s7/ask on the frame before, the flask back at rest after the answer and s7/end on the next press): the report's deviation. */
  const CK={s06:[null,null,null,/When it runs out, the reaction stops/],s07:[null,null,null,/HCl is used up already/],s08:[null,null,null,/Mg could supply 6 batches/],
    s09:[null,null,null,/A\. The smaller result/],s10:[['s10-sim','trap/ask'],['s10-sim','trap/div'],/runs out first|left over|0\.248/,/The larger mass runs out first here/],
    s11:[['s11-sim','eq/ask'],['s11-sim','eq/div'],/runs out first|left over|0\.0500/,/Equal moles do not mean equal batches/],
    s12:[['s12-sim','burn/ask'],['s12-sim','burn/div'],/runs out first|left over|0\.250|0\.499/,/Oxygen runs out first|0\.250/],
    s15:[null,null,null,/0\.0200 mol Mg makes 0\.0200 mol H/],s16:[null,['s16-sim','co2/result'],null,/0\.250 mol|11\.0 g/],s17:[null,['s17-sim','ch4/result'],null,/3\.99/],
    s18:[null,['s18-map','vol/f2'],null,/0\.980/]};
  for(const [sid,[q,a,cv,pre]] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans);
    const hs=(r,id)=>r.hosts.find(h=>h.id===id)||{},shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: ${q?'the animation at '+q[1]+' (its subject)':'the check alone (its subject in its stem), no animation shown'}, the answer line hidden, no option marked, no answer on the canvas${cv?' ('+cv.source+')':''} or elsewhere on the slide (${pre.source})`,
      Q.checkShown&&(q?(hs(Q,q[0]).shown&&hs(Q,q[0]).stage===q[1]):!shownH(Q).length)&&!Q.ans&&!Q.marked.length&&!(cv&&cvs(Q).some(l=>cv.test(l)))&&!pre.test(Q.outside),{stage:q?hs(Q,q[0]).stage:null,shown:shownH(Q).map(h=>h.id),ans:Q.ans,marked:Q.marked,canvas:cv?cvs(Q).filter(l=>cv.test(l)):[],text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: ${a?'the animation at '+a[1]+', ':''}the answer line shown, option ${RIGHT[sid]} marked right and no other`,af===qf+1&&(!a||(hs(A,a[0]).shown&&hs(A,a[0]).stage===a[1]))&&A.ans&&A.marked.length===1&&new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(A.marked[0]),{stage:a?hs(A,a[0]).stage:null,ans:A.ans,marked:A.marked});
    const before=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!before.length,before.map(b=>b.f))}
  const S7=slideFR('s07'),S8=slideFR('s08'),q7=S7.findIndex(r=>r.on.includes('s07-check')),q8=S8.findIndex(r=>r.on.includes('s08-check')),st=(r,id)=>{const h=(r||{hosts:[]}).hosts.find(x=>x.id===id);return h&&h.shown?h.stage:null};
  ok(`slides 7 and 8 (the report's deviation): the check's subject on screen just before the check (slide 7: f4/b6 on frame ${S7.findIndex(r=>st(r,'s07-sim')==='f4/b6')}, the tally after it, then the rule card; slide 8: s7/ask on frame ${q8-1}) and slide 8's flask back at rest (s7/ask) on the frame after its answer (${q8+2}), its batches s7/end on the next (${q8+3})`,
    st(S7[q7-3],'s07-sim')==='f4/b6'&&st(S7[q7-2],'s07-sim')==='f4/tally'&&st(S8[q8-1],'s08-sim')==='s7/ask'&&st(S8[q8+2],'s08-sim')==='s7/ask'&&st(S8[q8+3],'s08-sim')==='s7/end',{s7:S7.map(r=>st(r,'s07-sim')),s8:S8.map(r=>st(r,'s08-sim'))});
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans);return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.ans);
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok(`the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option`,CUE.every(c=>c.q==='Next ▶ check'&&c.a==='Next ▶ answer')&&!leak.length,{cues:CUE.filter(c=>c.q!=='Next ▶ check'||c.a!=='Next ▶ answer'),leak});
  /* 8. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    return {s13r:[one('#s13-r1a'),one('#s13-r1b')],rsl:one('#s13-rs .lbl'),rsc:all('#s13-rs .chip'),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14 .qrow .card p:not(.bank)'),s14bank:all('#s14 .qrow .bank>span'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s12w:one('#s12-wq .wq .card p'),s12c:all('#s12-mc .chip'),s12rc:all('#s12-rc p:not(.tag), #s12-rc li'),s12c1:one('#s12-c1 p:not(.tag):not(.sbadge)'),
      s19steps:all('#s19-steps .steps li>span:last-child'),s19i:[one('#s19-i .tag'),...all('#s19-i .isteps li')],s19w:[one('#s19-w .tag'),...all('#s19-w .isteps li')],s19q:all('#s19-yd .yq'),s19f:all('#s19-yd .yf'),s19a:all('#s19-yd .ya'),
      s19yq:one('#s19-yq .card p:not(.bank)'),s19bank:all('#s19-yq .bank>span'),
      s20:all('#s20 .steprows li'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+' .card.prompt'),read:one('#'+p+'-read'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think'),one('#'+p+'-talk')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason'),q:one('#s24-p'+i+' .q')})),hands:one('#s24 .handsup'),
      dq24:one('#s24-B .dq p'),dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),
      s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span, #s24-bank2>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),X(w.querySelector('.es')).replace(/^\(|\)$/g,''),X(w.querySelector('.m'))]),wcEs:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('.t .es')),
      wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      anl:[...document.querySelectorAll('.slide')].filter(s=>[...s.querySelectorAll('.tag')].some(t=>t.textContent.trim()==='An analogy')).map(s=>s.id),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  ok('slide 3: the driving question at 56 px or more and the 60 s starter "Adding more magnesium does not help because ____." (the reading\'s); the same question on the cover and on slide 24',
    T.dq1===T.dq3&&T.dq3==='Why does adding more magnesium stop making a bigger balloon?'&&T.dq24===T.dq3&&T.dq3px>=56&&eq(T.s03f,['Adding more magnesium does not help because ____.']),{dq:[T.dq1,T.dq3,T.dq24],px:T.dq3px,f:T.s03f});
  ok('slide 12: the rule card as the reading\'s box (its head and three steps); the check frame\'s "Work alone." and the method shrunk to the chip "1. Moles · 2. Batches · 3. Compare"; the card "Remember this burner. Period 2 finds its CO₂ and its leftover CH₄."',
    T.s12w==='Work alone.'&&eq(T.s12c,['1. Moles · 2. Batches · 3. Compare'])&&T.s12c1==='Remember this burner. Period 2 finds its CO₂ and its leftover CH₄.'&&T.s12rc.join(' ').includes('Find the limiting reactant.')
    &&['Moles. Divide each mass by its molar mass.','Batches. Divide each amount by its coefficient.','Compare. The smaller result is limiting. Equal results run out together.'].every(x=>T.s12rc.join(' ').replace(/(\d)\.(?=\S)/g,'$1. ').includes(x)),{w:T.s12w,c:T.s12c,rc:T.s12rc,c1:T.s12c1});
  ok('slide 13: the review row as a head and its method (the plan\'s "Limiting reactant, from the masses:" and "change each to moles, divide by its coefficient, take the smaller.": the head a tag line, the colon dropped and the method a sentence; the report\'s cut); the review lines a label line and three chips (no sentence); the thread line; the write frame and the bank',
    eq(T.s13r,['Limiting reactant, from the masses','Change each to moles, divide by its coefficient, take the smaller.'])&&T.rsl==='The limiting reactant'&&eq(T.rsc,['is used up first','stops the reaction','sets the amount of product'])&&!T.rsc.some(c=>/\./.test(c))
    &&T.thread==='The one that runs out sets the amount.'&&eq(T.s13f,['To find the limiting reactant from masses, I ____.'])&&eq(T.s13b,['moles','coefficient','smaller','batches']),{r:T.s13r,rs:[T.rsl,T.rsc],f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook." with the bank (used up, left over, moles, coefficient, compare); the three questions and answers as plan section 5 prints them',
    T.s14p==='Answer in your notebook.'&&eq(T.s14bank,['used up','left over','moles','coefficient','compare'])&&eq(T.s14q,['What is a limiting reactant? What is an excess reactant?','Why did balloon 4 only match balloon 3?','Name the three steps to find the limiting reactant.'])
    &&eq(T.s14a,['The reactant used up first; it sets the amount of product. A reactant with some left over.','The HCl ran out in both. The extra Mg was left over.','Moles, batches, compare.']),[T.s14p,T.s14bank,T.s14q,T.s14a]);
  ok('slide 19: the four steps, the I do (burning magnesium, 0.806 g MgO), the we do (another burner, 5.99 g left) as plan section 5 prints them',
    eq(T.s19steps,['Change each mass to moles.','Divide by coefficients. The smaller limits.','Find the product from the limiting reactant.','Subtract to find the excess left.'])
    &&eq(T.s19i,['I do: magnesium burns','In a teacher demonstration, 0.486 g Mg burns in 0.500 g O₂.','2Mg + O₂ → 2MgO','What mass of MgO (40.30 g/mol) can form?','Mg: 0.0200 mol ÷ 2 = 0.0100. O₂: 0.01563 mol ÷ 1. Mg limits.','0.0200 mol MgO × 40.30 g/mol = 0.806 g MgO.'])
    &&eq(T.s19w,['We do: another burner','Another burner gets 10.0 g CH₄ and 16.0 g O₂. O₂ is limiting.','What mass of CH₄ (16.04 g/mol) is left over?','0.500 mol O₂ × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄ = 4.01 g reacts.','10.0 − 4.01 = 5.99 g left.']),[T.s19steps,T.s19i,T.s19w]);
  ok('slide 19 you do: "Show each step. Cross out the units that cancel." with the bank (used up first, left over, one batch, particles); the three rows, the frames of rows 1 and 2 and the three answers as plan section 5 prints them; the frames completed by the answers\' own words from the bank',
    T.s19yq==='Show each step. Cross out the units that cancel.'&&eq(T.s19bank,['used up first','left over','one batch','particles'])
    &&eq(T.s19q,['1. In flask 1, the bubbling stops and HCl is still in the acid. Which reactant is limiting?','2. Why do we divide each amount in moles by its coefficient?','3. Flask 3 holds 1.94 g Mg and 4.38 g HCl. Find the limit and the mass of H₂.'])
    &&eq(T.s19f,['____ is limiting, because it is ____.','Each coefficient tells ____.'])
    &&eq(T.s19a,['Magnesium: it is used up first. HCl is the excess reactant.','Each coefficient is how many of that particle one batch uses. So the result counts batches.','Mg: 0.0798 ÷ 1. HCl: 0.1201 ÷ 2 = 0.0601. HCl limits: 0.121 g H₂, as in flask 4.']),[T.s19yq,T.s19bank,T.s19q,T.s19f,T.s19a]);
  ok('slide 20: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "did you start from the limiting reactant?"',T.s20.length===5&&/Think · 30 s/.test(T.s20[0])&&/Talk · 60 s/.test(T.s20[1])&&/Write · 90 s/.test(T.s20[2])
    &&/^Self-check.*did you start from the limiting reactant\?$/i.test(T.s20[3])&&/^Compare/.test(T.s20[4]),T.s20);
  const CPX=[{prompt:'A student says balloons 3 and 4 stopped because they were full. Explain the error.',frames:['The balloon could stretch ____.','The ____ ran out first.','So ____ is the limiting reactant. The extra ____ is left over.'],
      bank:['further','HCl','magnesium','limiting reactant','excess reactant'],crit:['the balloon is not full?','HCl used up?','Mg in excess?'],sample:'The balloon could stretch further. The HCl ran out first. So HCl is the limiting reactant. The extra magnesium is left over.',fill:[['further'],['HCl'],['HCl','magnesium']]},
    {prompt:'A student says H₂ is limiting. The reason: 1.00 g is less than 6.00 g of O₂. Explain the error.',frames:['Mass does not count ____.','H₂: 0.495 mol ÷ 2 = ____. O₂: 0.1875 mol ÷ 1.','So ____ runs out first.'],
      bank:['particles','moles','0.248','oxygen','coefficient'],crit:['mass does not count particles?','both divided by coefficients?','O₂ limits?'],sample:'Mass does not count particles. H₂: 0.495 mol ÷ 2 = 0.248. O₂: 0.1875 mol ÷ 1. So oxygen runs out first.',fill:[['particles'],['0.248'],['oxygen']]},
    {prompt:'A student starts from flask 4\'s 2.92 g of Mg and gets 0.243 g of H₂. Explain the error.',frames:['The product must come from the ____ reactant.','In flask 4 that is ____.','So the hydrogen is ____ g.'],
      bank:['limiting','excess','HCl','magnesium','0.121'],crit:['from the limiting reactant?','HCl?','0.121 g?'],sample:'The product must come from the limiting reactant. In flask 4 that is HCl. So the hydrogen is 0.121 g.',fill:[['limiting'],['HCl'],['0.121']]}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank, self-check and sample as plan section 5 prints them (with the report's cuts for the 35-word budget on slides 21 and 23); the read line a question; the sample completes its own frames word for word, every blank's word from the bank`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&eq(c.crit,x.crit)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&[].concat(...x.fill).every(w=>x.bank.includes(w))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',c)});
  ok('slide 24 the three predictions: B, C, A with plan section 5\'s reasons; each is slide 4\'s question and its option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','No, not always','A fuel cell: 6.00 g of O₂ runs out before 1.00 g of H₂.'],['C','HCl runs out first','Equal moles leave HCl limiting, because each Mg atom needs two HCl.'],['A','The reactant that runs out first','Calculate the product from it, never from the excess reactant.']])
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.q===q.q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  ok('slide 24 the exit ticket: the driving question on screen; the claim, evidence and reasoning frames (the reasoning frame slide 3\'s starter); the bank (7, the reading\'s); the self-check as four chips; the two sample cards complete the frames word for word',
    eq(T.s24f,['In flasks 3 and 4, the reactant that runs out first is ____.','Balloons 3 and 4 both hold ____ L, and ____ is left over.','Adding more magnesium does not help because ____.'])&&T.s24f[2]===T.s03f[0]
    &&eq(T.s24b,['limiting reactant','excess reactant','coefficient','mole ratio','batch','molar mass','left over'])&&eq(T.s24c,['HCl runs out first','1.47 L in both','magnesium left over','HCl sets the hydrogen'])
    &&T.s24s[0]===[fill(T.s24f[0],['HCl']),fill(T.s24f[1],['1.47','magnesium'])].join(' ')&&T.s24s[1]===fill(T.s24f[2],['HCl is the limiting reactant'])+' The extra magnesium has no HCl to react with.',{f:T.s24f,b:T.s24b,c:T.s24c,s:T.s24s});
  const ICAN=['describe the limiting reactant and the excess reactant.','find the limiting reactant from masses, through moles.','find the product and the excess left over.'];
  ok('slide 5 the three "I can" lines (6.5.1 to 6.5.3) as plan section 5 prints them and slide 25 the same three targets with the review lines "slides 6 and 7", "slides 8 to 12", "slides 15 to 18"',
    eq(T.ican,ICAN)&&eq(T.icanK,['6.5.1','6.5.2','6.5.3'])&&eq(T.t25,ICAN)&&eq(T.rev,['Review: slides 6 and 7','Review: slides 8 to 12','Review: slides 15 to 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards (Find the limit, 4 cases; Product from the limit, 4 cases; Excess left over, 3 cases) and "Next: Lesson 6.6 compares the calculated product with what a real lab collects."',
    eq(T.m26,[['Find the limit','4 cases'],['Product from the limit','4 cases'],['Excess left over','3 cases']])&&T.n26==='Next: Lesson 6.6 compares the calculated product with what a real lab collects.',[T.m26,T.n26]);
  const COG=[['limiting reactant','reactivo limitante','the reactant used up first; it sets the amount of product'],['excess reactant','reactivo en exceso','a reactant with some left over when the reaction stops'],
    ['coefficient','coeficiente','the number in front of a formula; it counts particles or moles'],['mole ratio','relación molar','a factor from two coefficients; it never links grams'],['molar mass','masa molar','the mass of one mole, in g/mol']];
  ok('slide 5 five word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them',eq(T.wc,COG)&&T.wcEs&&T.wcIcon,T.wc);
  const gl={};{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-5.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' '),es:m2[3]}}
  const KEYW={'limiting reactant':['used up first','sets the amount'],'excess reactant':['not used up','left over'],coefficient:['in front of a formula','particles','moles'],'mole ratio':['coefficients','never links grams'],'molar mass':['mass of one mole','g/mol']};
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-5.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,es])=>gl[t]&&gl[t].es===es&&KEYW[t].every(w=>gl[t].d.includes(w))),COG.map(([t])=>t+': '+(gl[t]&&gl[t].es)));
  ok('slide 5 the Unit 6 legend: four entries, word for word "grams (mass)", "moles (amount)", "particles (number)", "atom (CPK color = element)"',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|Mgatom (CPK color = element)',T.legend);
  const LR=DT.map((t,i)=>(t.match(/limiting reagent/gi)||[]).length?{s:i+1,n:(t.match(/limiting reagent/gi)||[]).length}:null).filter(Boolean);
  ok(`"limiting reagent" exactly once on screen in the deck (${LR.map(x=>'slide '+x.s+' '+x.n).join(', ')}: the rule card of slide 6)`,LR.length===1&&LR[0].s===6&&LR[0].n===1,LR);
  const SW2=DT.map((t,i)=>/sandwich|bread|cheese/i.test(t)?i+1:0).filter(Boolean),SWC=FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='sandwich')).map(x=>x.sid);
  ok(`the sandwich on slide 2 only (its words on slides ${SW2.join(', ')}; its drawing on ${[...new Set(SWC)].join(', ')}), its card labeled "An analogy" there only (${T.anl.join(', ')})`,eq(SW2,[2])&&[...new Set(SWC)].join()==='s02'&&eq(T.anl,['s02']),{SW2,anl:T.anl});
  /* 9. B6: the particle model's captions on every batches frame (the rounding line on the flask 4 stages only, plan call 17), the flasks'
     simulation caption on every flasks frame; no caption elsewhere */
  const CAPF=FR.map(x=>{const b=x.hosts.find(h=>h.shown&&h.sim==='batches'),fl=x.hosts.find(h=>h.shown&&h.sim==='flasks');
    const want=b?[MODEL].concat(/^f4\//.test(b.stage)?[ROUND]:[],[REAL]):fl?[FLASKCAP]:[];return {k:x.sid+' f'+x.f,want,got:x.caps.map(c=>c.t),px:x.caps.map(c=>c.px)}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||c.px.some(p=>p<34));
  ok(`B6: the particle model's captions under the picture (${MODEL.slice(0,30)}…; the rounding line on the f4 stages; ${REAL.slice(0,30)}…) on every frame that shows the particles (${CAPF.filter(c=>c.want.length>1).length}), the flasks' simulation caption on every frame that shows the flasks (${CAPF.filter(c=>c.want.length===1).length}), 34 px or more; no caption on any other frame`,
    !capBad.length&&CAPF.filter(c=>c.want.length>1).length===10&&CAPF.filter(c=>c.want.length===1).length===13,capBad);
  /* 10. B7: the status badges on exactly their frames. What a frame shows: each shown host not in its check-side state (nb) by its
     reaction; the cards that show a reaction (slide 6's flasks card, slide 11's recall card, slide 12's burner card, slide 15's givens,
     slide 16's fuel-cell card, slide 17's flask 4 card, slide 19's you-do rows); a check whose subject is a reaction, on its check and
     answer frames, unless the subject showed its badge on an earlier frame of the same slide. None on the general checks (6, 9), rule
     cards, summaries, Predict now, the warm-up or the checkpoints. Each badge once; DOM badges --muted, dashed, with an icon, 34 px. */
  const KIND=(sim,st)=>{const p=(st||'').split('/')[0];if(sim==='flasks'||sim==='batches')return 'mg';if(sim==='sandwich'||st==='sum')return null;
    return {fl2:'mg',fl4:'mg',eq:'mg',h2:'mg',ex:'mg',vol:'mg',fc:'sim',trap:'sim',wat:'sim',burn:'fuel',co2:'fuel',ch4:'fuel',meth:'fuel',mgo:'bright'}[p]||'?'+p};
  const CARDK={'s06-c1':'mg','s11-c1':'mg','s12-c1':'fuel','s15-c1':'mg','s16-c1':'sim','s17-c1':'mg','s19-yd':'mg'};
  const SUBJ={s07:'mg',s08:'mg',s10:'sim',s11:'mg',s12:'fuel',s15:'mg',s16:'fuel',s17:'fuel',s18:'mg'};
  /* a canvas badge is counted once per drawing: the label boxes record each drawn text; the meta's text list repeats them (limitBars,
     stoichMap) or leaves the badge out (flasks), so its strings count only where no label box holds them */
  const drawn=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>{const L=h.labels.map(l=>l.text);return L.concat(h.texts.filter(t=>!L.includes(t)))}));
  const gotOf=x=>{const canvas=drawn(x).filter(t=>Object.values(SB).includes(t));return x.badges.map(b=>b.t).concat(canvas).map(t=>Object.keys(SB).find(k=>SB[k]===t)||'? '+t)};
  const BV=[];[...new Set(FR.map(x=>x.sid))].forEach(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.on.includes(sid+'-check')),af=R.findIndex(r=>r.ans),earlier=new Set([].concat(...R.slice(0,Math.max(0,qf)).map(gotOf)));
    R.forEach(x=>{const w=new Set();x.hosts.filter(h=>h.shown&&!h.nb).forEach(h=>{const k=KIND(h.sim,h.stage);if(k)w.add(k)});x.on.forEach(id=>{if(CARDK[id])w.add(CARDK[id])});
      if(SUBJ[sid]&&(x.f===qf||x.f===af)&&!earlier.has(SUBJ[sid]))w.add(SUBJ[sid]);
      const got=gotOf(x);BV.push({k:x.sid+' f'+x.f,want:[...w].sort(),got:[...new Set(got)].sort(),n:got.length,style:x.badges.every(b=>b.muted&&b.icon&&b.dashed&&b.px>=34)})})});
  const Bbad=BV.filter(b=>!eq(b.want,b.got)||b.n!==b.got.length||!b.style);
  ok(`B7: every frame shows exactly the badges of what it shows, once (${BV.filter(b=>b.got.length).length} frames with a badge: ${Object.keys(SB).map(k=>k+' on '+[...new Set(BV.filter(b=>b.got.includes(k)).map(b=>b.k.split(' ')[0]))].join('/')).join('; ')}); the DOM badges --muted, dashed, with an icon, 34 px or more; none on the general checks, the check and answer frames whose subject showed its badge earlier on the slide, rule cards, summaries, Predict now, the warm-up or the checkpoints`,
    !Bbad.length&&Object.keys(SB).every(k=>BV.some(b=>b.got.includes(k))),Bbad);
  /* 11. the notes (B11) */
  const RD=fs.readFileSync(path.join(ROOT,'unit6/reading-6-5.html'),'utf8'),R62=fs.readFileSync(path.join(ROOT,'unit6/reading-6-2.html'),'utf8');
  const aside=((/<aside class="key"><p class="label">Safety<\/p><p>([^<]+)<\/p><\/aside>/.exec(RD)||[])[1]||'').trim(),fuelS=(/Fuels are burned only in a lab burner[^<"]*?\./.exec(R62)||[''])[0],brightS=(/Burning magnesium is a teacher demonstration only[^<"]*?\./.exec(R62)||[''])[0];
  const SAFEW={mg:aside,fuel:fuelS,bright:brightS,sim:'simulation only'};
  const SF=[];[...new Set(FR.map(x=>x.sid))].forEach(sid=>{const R=slideFR(sid),seen=new Set();R.forEach(x=>{gotOf(x).forEach(k=>{if(seen.has(k)||!SAFEW[k])return;seen.add(k);
    const n=x.note+' '+NT[x.s].aside;SF.push({at:sid+' f'+x.f,k,has:k==='sim'?/simulation only/i.test(n):n.includes(SAFEW[k])})})})});
  const N0=notesOf(0);
  ok(`B11: the readings' safety lines in their full words in the notes of each reaction's first frame on every slide that shows it (${SF.map(s=>s.at+' '+s.k).join(', ')}: the 6.5 reading's box "${aside.slice(0,40)}…", the 6.2 reading's fuel and burning-magnesium lines, the fuel cell's "simulation only") and all of them in the cover notes`,
    !!aside&&!!fuelS&&!!brightS&&SF.every(s=>s.has)&&[aside,fuelS,brightS].every(s=>N0.includes(s))&&SF.length>=15,SF.filter(s=>!s.has));
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  ok(`B11: the Honors box ("A second way to find the limit", 0.0808 g) and u65-r9 only in slide 15's notes (${where(/0\.0808/).join(', ')}), never on screen, with "The next lesson calls this amount the theoretical yield."; the bank's wrong options on slides 8 (r3: 6 batches; 12 batches) and 19 (r2, r5); the model's rounding and schematic sizes on slide 7; 24.47 L/mol and "never STP" on slide 18; the reading's link on slide 3`,
    eq(where(/0\.0808/),[15])&&eq(where(/A second way to find the limit/),[15])&&!DT.some(t=>/0\.0808|Honors|second way/i.test(t))&&notesOf(14).includes('The next lesson calls this amount the theoretical yield.')&&/u65-r9/.test(notesOf(14))
    &&/6 batches/.test(notesOf(7))&&/12 batches/.test(notesOf(7))&&['HCl, because some of it is left','Neither','to change grams into moles','to balance the equation'].every(w=>notesOf(18).includes(w))
    &&/0\.0601/.test(notesOf(6))&&/0\.0600/.test(notesOf(6))&&/schematic/.test(notesOf(6))&&/24\.47/.test(notesOf(17))&&/[Nn]ever "?STP/.test(notesOf(17))
    &&notesOf(2).includes('Lesson 6.4 started from the amount of one reactant. This chapter gives the amounts of both reactants.'),{honors:where(/0\.0808/)});
  ok('B11: the misconceptions to listen for: the blueprint\'s misconception 1 ("Adding more of one reactant always makes more product.") on slide 7; the bank\'s "Magnesium stops reacting when the flask gets warm." on slides 3 and 21',
    notesOf(6).includes('Adding more of one reactant always makes more product.')&&notesOf(2).includes('Magnesium stops reacting when the flask gets warm.')&&notesOf(20).includes('Magnesium stops reacting when the flask gets warm.'));
  const COV=[/Lesson 6\.4/,/6\.6/,/Unit 5/,/[Ss]afety for the whole deck/,/simulation/,/schematic/,/Honors/,/slide 15/,/OpenStax Chemistry 2e 4\.4/,/4\.3/,/IUPAC CIAAW/,/NIST CODATA/,/24\.5/,/[Cc]licker/];
  ok('B11: the cover notes hold the blueprint\'s long driving question, the order of lessons (6.4, 6.5, 6.6), the word that the deck assumes Unit 5, the safety summary, the flasks as a simulation and the particle model\'s schematic sizes, where the Honors box is (slide 15), the sources (OpenStax Chemistry 2e 4.4 and 4.3, IUPAC CIAAW, NIST CODATA for 24.5 L/mol) and the clicker map',
    COV.every(r=>r.test(N0)),COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json per slide, period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (the plan's 44.5 and 45.75)`,T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&Math.abs(P1-44.5)<1e-6&&Math.abs(P2-45.75)<1e-6,T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));
  /* 12. every animation that enters a frame opens at rest: reached by PageDown at the walk's conditions (1920 × 1080, F5, motion on), its
     drawing the same at 150 ms, 1100 ms and 3 s after the press (an outcome plays only on a later press, on a host already shown) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at).join(', ')}`,RST.length>=20&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));
  /* 13. sub- and superscripts clear of the neighbouring lines (6.3's brief 01a item 2), on every frame at rest: every visible block (the
     nearest box that is not inline) whose text wraps to two lines or more and holds a sub or sup has a computed line-height of 1.1 ×
     its font size or more; every sup on the first line of a block is 2 px or more below the bottom of the line box above it in the
     neighbouring block (the line box: the line's text box grown by half its leading). Canvas px. (6.4's check, copied.) */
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
  /* 14. ids, titles, references, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['Four balloons: limiting reactants','Sandwiches','Four balloons','Predict now','Targets and words','When the bubbling stops','Particle batches','Count the batches','Flask 2, calculated','The fuel cell','Flask 4, calculated',
    'Your turn: find the limit','One picture: find the limit','Warm-up','Flask 4\'s hydrogen','Your turn: the fuel cell\'s water','Excess left over','A gas by its volume','Limiting reactants: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3',
    'Predictions and exit ticket','Rate your learning','Next'];
  ok('the 26 titles of plan section 5 (revision 2)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const HOSTS=['s02-sim','s03-sim','s06-sim','s07-sim','s08-sim','s09-sim','s10-sim','s11-sim','s12-sim','s13-sim','s15-sim','s16-sim','s17-sim','s18-sim','s18-map','s19-sim'];
  ok(`slides s01 to s26; the hosts ${HOSTS.join(', ')}`,eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.hosts,HOSTS),T.hosts);
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===5);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; data-period 1 on slides 1 to 13, 2 on 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=13?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s12:[90],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const q12=slideFR('s12').findIndex(r=>r.on.includes('s12-check'));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 12's on its check frame); every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)&&TMR.some(x=>x.at==='s12 f'+q12),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem65-deck.json',{lineHeights:LHB,supGaps:SPG,res,particles:PSC,readingMM:MMD,readingLimits:LD,molarMasses:MMV,amounts:ARV,ratios:RV,equations:EQP,v24:V24,badges:BV,captions:CAPF,rest:RST,covers,safety:SF});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem65 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
