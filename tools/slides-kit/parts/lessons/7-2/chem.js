// Chemistry audit of Lesson 7.2 as placed in the deck (brief 01 V2; plan section 10 item 2), in 7.1's pattern. facts.js recomputes every
// fact independently: from the reading's own data (unit7/reading-7-2.html: the SP nitrogen entry, the steam color, PLACES, water's
// vapor pressure at 20 °C from VP) and CODATA's R, with its own force, area, conversion, can, manometer, gauge, slowdown and U.S.
// Standard Atmosphere arithmetic (the 1976 standard's definitions, written there, not the reading's code). Here, on every frame that shows
// an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room.
// Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own
// stages (by slide, host, stage and room); all 38 stages placed. The reading's own U2.gas (convert, solve('gaylussac'), vaporAt) and
// U2.U7.atm, run in its page, against facts.js; plan section 10 item 2 in full; every number the slides print or draw, recomputed. No
// "STP", "Boyle", "Charles", "Gay-Lussac", "PV", "ideal gas law", "ρgh" or ellipsis in the student text or on a canvas, no ellipsis in the
// notes and Gay-Lussac's law named only in slide 8's; every canvas sentence 14 words or fewer. A prediction before every outcome it
// asks about, its outcome on no earlier frame of the deck and not on its own frame (canvas and DOM), no cue naming it while it is open;
// the check frames alone with no answer, the answer frames with theirs, the answer pictures on the frame after (n20, cond, the dish
// arrows, flask C, the flat tire) and plan section 10's "no X before Y" list. The letters C, A, B, C, A, B, A, C and Predict now B, C, A;
// the checks' wording and layouts as plan section 5 prints them (the report's cuts); each right option the item bank's; the text facts
// of slides 1 to 3, 5, 10, 14 to 16 and 18 to 23; the cognates and meanings of slide 5 against GLOSS; the legend of B5; the captions of
// B6 frame by frame; no badge (B7); the notes of B7 and B11; every animation that enters a frame opens at rest, and a hidden live stage
// resumes without a jump (motion on); the sub- and superscript line-heights; ids, titles, templates, references, hosts, periods, checks
// and timers against the plan and the registry; no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the
// first argument, as the shared audits take it). Copied in part from parts/lessons/7-1/chem.js and adapted.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NB,agrees,W,G,ARITH,PL,PLACES,U,conv,AIR_KPA,READ}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(])/).filter(Boolean);
/* the reading's item bank, glossary and anticipation guide, read from its source */
const BANKQ={};for(const m of READ.matchAll(/\{id:"(u72-[rs]\d+)",obj:"([\d.]+)",[^}]*?q:"([^"]+)",\s*opts:\[\["([^"]+)",1,/g))BANKQ[m[1]]={obj:m[2],q:m[3],right:m[4]};
const GL={};for(const m of READ.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))GL[m[1]]={d:m[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').toLowerCase(),es:m[3]};
const AG=[...READ.matchAll(/\["([^"]+)",([01]),"((?:Agree|Disagree)[^"]+)"\]/g)].map(m=>({s:m[1],agree:m[2]==='1',fb:m[3]}));
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL72);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text
     of the slide's body (sub- and superscripts as characters; notes and icons out), the visible text outside the check card, the
     caption lines in the band, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel72(h.id),
            /* the zoom crops as the runtime gets them (rect and pad, host px) and every label drawn, for 7.1's crop rule */
            crop:{U:(m.units&&m.units()||[]).filter(u=>!u.el).map(u=>({l:u.label||'',x:u.x,y:u.y,w:u.w,h:u.h,pad:u.pad||0,cut:u.cut||[]})),
              L:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),SW:(h.closest('.slide')||{}).offsetWidth||1600,SH:(h.closest('.slide')||{}).offsetHeight||828,
              cpx:(()=>{const cv=h.querySelector('canvas');return cv&&cv.clientWidth?cv.width/cv.clientWidth:1})()}}});
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,now:[...S.el.querySelectorAll('.now')].map(e=>e.id),timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),caps,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[],
          badges:[...S.el.querySelectorAll('.sbadge')].filter(vis).length})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,caption,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&c.shapes===0))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${c.room||'-'})`,!bad.length,bad)}}
  /* 7.1's crop rule (6.6 brief 03) on every zoom sub-unit of every host on every frame that shows it, on the crop the zoom shows: the
     unit's rect with the runtime's pad (in host px at the zoom the runtime uses: z = min(4, (SW - 48 - 2 pad) / w, (SH - 48 - 2 pad) / h)).
     Each label drawn, as its em box (the layout instrument's box, taller than the glyphs the sims crop by), is wholly inside that crop or
     wholly outside it (no label sliced); a label inside is the unit's own (its centre in the unit's rect) or one it names in u.cut (a
     sign two parts share): no neighbour's text. An em box the bare rect cuts while the padded crop holds it is listed, not failed (only
     the space under a glyph is cut) */
  {const bad=[],emOnly=[];let n=0,nl=0;
    for(const x of FR)for(const v of x.hosts.filter(h=>h.shown)){const C=v.crop;
      for(const u of C.U){n++;const z=Math.max(1,Math.min(4,(C.SW-48-2*u.pad)/u.w,(C.SH-48-2*u.pad)/u.h)),P=u.pad/z,CL=.5;
        const R=[{x0:u.x,y0:u.y,x1:u.x+u.w,y1:u.y+u.h},{x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P}];
        const inR=(b,r)=>b.x0>=r.x0+CL&&b.x1<=r.x1-CL&&b.y0>=r.y0+CL&&b.y1<=r.y1-CL,outR=(b,r)=>b.x1<=r.x0-CL||b.x0>=r.x1+CL||b.y1<=r.y0-CL||b.y0>=r.y1+CL;
        for(const b of C.L){nl++;if(!inR(b,R[1])&&!outR(b,R[1]))bad.push(`${x.sid} f${x.f} ${v.id} "${u.l}": "${b.t}" sliced by the crop`);
          else if(!inR(b,R[0])&&!outR(b,R[0]))emOnly.push(`${x.sid} f${x.f} ${v.id} "${u.l}": "${b.t}"`);
          const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,own=cx>R[0].x0&&cx<R[0].x1&&cy>R[0].y0&&cy<R[0].y1;
          if(inR(b,R[1])&&!own&&!u.cut.includes(b.t))bad.push(`${x.sid} f${x.f} ${v.id} "${u.l}": a neighbour's "${b.t}" inside`)}}}
    ok(`7.1's crop rule on every zoom sub-unit of every animation host on every frame that shows it (${n} unit-frames, ${nl} label tests): no label's em box sliced by the crop the zoom shows (its rect with its pad), and no neighbour's text inside (u.cut: ${[...new Set([].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>[].concat(...h.crop.U.map(u=>u.cut)))))))].join(', ')||'none'})`,
      !bad.length&&n>0,{bad:bad.slice(0,20),emOnlyUnderRect:emOnly})}
  /* the frames of animation slides with every host hidden: the rule cards, the Watch, the cards, the checks and answers that stand
     alone, the driving question and its write step, slide 13's prediction and slide 16's you do (the gauge steps back) */
  const COVERS=['s03 f5','s03 f6','s06 f2','s06 f4','s06 f6','s06 f7','s06 f8','s07 f2','s07 f5','s07 f6','s07 f9','s07 f11','s08 f2','s08 f3','s08 f5','s08 f7',
    's09 f2','s09 f3','s09 f5','s09 f6','s11 f3','s11 f5','s11 f6','s11 f7','s12 f1','s12 f3','s12 f4','s12 f5','s13 f0','s13 f5','s13 f6','s13 f7','s13 f8',
    's16 f6','s16 f7','s16 f8','s16 f9','s16 f10'];
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are the rule cards, the Watch, the cards, the driving question, the checks that stand alone, slide 13's prediction and slide 16's you do (${covers.length}: ${covers.join(', ')})`,eq(covers,COVERS),{covers,want:COVERS});
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===38,unplaced);
  /* the slide order of the stages (B2's frame orders): each animation's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','push'],'s03-sim':['start','heat','flip','crush'],'s06-sim':['push','area'],'s06-sim2':['side','both'],'s07-sim':['n10/still','n10','hot','n20/still','n20','vac'],
    's08-sim':['bal','steam','cond','cool'],'s09-sim':['fill','flip','push'],'s11-sim':['start','A','B','C'],'s12-sim':['full','bar','flat'],'s13-sim':['galv','hou','mcd','guad'],
    's14-sim':['sum/still','sum'],'s16-sim':['ball','ball/abs','peak']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  ok('slides 1, 4, 5, 10, 15 and 17 to 23 have no animation (plan section 5)',[1,4,5,10,15,17,18,19,20,21,22,23].every(n=>!FR.find(x=>x.s===n-1).hosts.length));

  /* 3. the numbers: the reading's own U2.gas and U2.U7.atm in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-2.html'));
  await rp.waitForFunction(()=>window.U2&&U2.gas&&U2.gas.convert&&U2.gas.solve&&U2.gas.vaporAt&&U2.U7&&U2.U7.atm&&U2.U7.VP,null,{timeout:20000});
  const RG=await rp.evaluate(z=>{const G=U2.gas,c=(v,a,b)=>G.convert(v,a,b).value,A=m=>U2.U7.atm(m).P;
    return {mm745:c(745,'mm Hg','kPa'),mm759:c(759,'mm Hg','kPa'),psi35:c(35,'psi','kPa'),t620atm:c(620,'torr','atm'),t620kPa:c(620,'torr','kPa'),psi4970:c(49.70,'psi','kPa'),
      barTorr:c(1,'bar','torr'),psiTorr:c(1,'psi','torr'),atmPsi:c(1,'atm','psi'),atmBar:c(1,'atm','bar'),psiKpa:c(1,'psi','kPa'),
      cool:G.solve('gaylussac',{P1:{v:101.325,u:'kPa'},T1:{v:100,u:'C'},T2:{v:20,u:'C'}},'P2').value,vap:G.vaporAt(U2.U7.VP,{v:20,u:'C'}).v,
      atm:z.map(A),places:Object.fromEntries(Object.entries(U2.U7.PLACES).map(([k,p])=>[k,{m:p.m,ft:p.ft,name:p.name}]))}},Object.values(PLACES).map(p=>p.m));await rp.close();
  const rel=(a,b,r)=>Math.abs(a-b)<=(r||1e-9)*Math.max(1e-300,Math.abs(b));
  const PK=Object.keys(PLACES);
  /* [the reading's call, its value, facts.js's, as printed, the tolerance between them] (the reading's mm Hg is 13,595.1 kg/m³ × 1 mm ×
     g0, 133.32239 Pa; facts.js takes the sheet's 1 atm = 760 mm Hg, 133.32237 Pa: they differ by 1.4 parts in 10⁷) */
  const UG=[['convert(745, mm Hg → kPa)',RG.mm745,W.air745,'99.3',1e-6],['convert(759, mm Hg → kPa)',RG.mm759,W.galv759,'101.2',1e-6],['convert(35, psi → kPa)',RG.psi35,W.tire241,'241',1e-9],
    ['convert(620, torr → atm)',RG.t620atm,W.torr620,'0.816',1e-12],['convert(620, torr → kPa)',RG.t620kPa,conv(620,'torr','kPa'),'82.7',1e-12],['convert(49.70, psi → kPa)',RG.psi4970,W.tireKpa,'343',1e-9],
    ['convert(1, bar → torr)',RG.barTorr,conv(1,'bar','torr'),'750',1e-12],['convert(1, psi → torr)',RG.psiTorr,conv(1,'psi','torr'),'51.7',1e-9],['convert(1, atm → psi)',RG.atmPsi,conv(1,'atm','psi'),'14.7',1e-9],
    ['convert(1, atm → bar)',RG.atmBar,conv(1,'atm','bar'),'1.01325',1e-12],['convert(1, psi → kPa)',RG.psiKpa,U.psi/1000,'6.895',1e-9],
    ['solve(gaylussac: 101.325 kPa, 100 °C → 20 °C), kPa',RG.cool,W.cool,'79.60',1e-12],['vaporAt(VP, 20 °C), kPa',RG.vap,W.cond,'2.34',1e-12],
    ...PK.map((k,i)=>['U2.U7.atm('+PLACES[k].m+' m), kPa ('+PLACES[k].name+')',RG.atm[i]/1000,PL[k].kPa,['101.30','101.14','78.94','73.14'][i],1e-12])];
  const UGV=UG.map(([n,r,f,p,tol])=>({n,reading:r,facts:f,printed:p,tol,same:rel(r,f,tol),agrees:agrees(r,p)&&agrees(f,p)}));
  ok(`the reading's own U2.gas and U2.U7.atm, run in its page, agree with facts.js and with the printed value on every case they cover (${UGV.length}: ${UGV.map(u=>u.n+' '+u.printed).join('; ')})`,UGV.every(u=>u.same&&u.agrees),UGV.filter(u=>!u.same||!u.agrees));
  ok(`the reading's PLACES in its page are the ones facts.js read from its source (${PK.map(k=>PLACES[k].name+' '+PLACES[k].m+' m, '+PLACES[k].ft+' ft').join('; ')})`,
    eq(Object.keys(RG.places),PK)&&PK.every(k=>RG.places[k].m===PLACES[k].m&&RG.places[k].ft===PLACES[k].ft&&RG.places[k].name===PLACES[k].name),RG.places);
  const AR=ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* plan section 10 item 2, the values ARITH does not hold */
  const half=(()=>{let a=0,b=20000;for(let i=0;i<80;i++){const m=(a+b)/2;if(F.ATMF(m).P>101325/2)a=m;else b=m}return a})();
  const hitFlux=101325/Math.sqrt(2*Math.PI*(G.MN2/1000/6.02214076e23)*1.380649e-23*298.15)/1e4;
  const P10=[['101,325 Pa × 0.0400 m² = 4,053 N (4,052 as the bank rounds it, 4 × 1,013)',agrees(101325*0.04,'4053')&&W.card20===4052],
    ['101.325 × 293.15 ÷ 373.15 = 79.60 kPa',agrees(W.cool,'79.60')],['the vapor pressure 2.34 kPa (2.33932)',W.cond===2.33932],
    ['extra pushes 9.90 N and 2.17 N per cm²; their ratio about 4.6',agrees(W.pushCond,'9.90')&&agrees(W.pushCool,'2.17')&&agrees(W.pushCond/W.pushCool,'4.6')],
    ['the cooling drop about a fifth',agrees((AIR_KPA-W.cool)/AIR_KPA,'0.2')],
    ['759 mm Hg slips: 759 ÷ 760 = 0.999 and 759 × 101.325 = 76,900',agrees(759/760,'0.999')&&agrees(759*101.325,'76900')],
    ['620 torr → 0.816 atm (82.7 kPa); 35 psi → 241 kPa; 49.70 psi → 343 kPa; 1 bar = 750 torr; 1 psi = 51.7 torr',agrees(W.torr620,'0.816')&&agrees(conv(620,'torr','kPa'),'82.7')&&agrees(W.tire241,'241')&&agrees(W.tireKpa,'343')&&agrees(conv(1,'bar','torr'),'750')&&agrees(conv(1,'psi','torr'),'51.7')],
    ['the manometer: 745 + 82 = 827, 745, 745 − 60 = 685 mm Hg; the slips 663, 82, 805, 60',W.gasA===827&&W.gasB===745&&W.gasC===685&&745-82===663&&745+60===805],
    ['the gauge: 35 + 14.70 = 49.70 psi; 8.0 + 14.7 = 22.7 psi; Guadalupe Peak 73.14 kPa = 10.6 psi; 22.7 − 10.6 = 12.1 psi',agrees(W.tireAbs,'49.70')&&agrees(W.ballAbs,'22.7')&&agrees(PL.guadalupe.kPa,'73.14')&&agrees(PL.guadalupe.psi,'10.6')&&agrees(22.7-10.6,'12.1')],
    ['atm(z) at 2, 15, 2,057 and 2,667 m = 101.30, 101.14, 78.94, 73.14 kPa; 760, 759, 592, 549 mm Hg; 73.1 ÷ 101.3 = 0.722',
      PK.map(k=>PL[k].m).join()==='2,15,2057,2667'&&['101.30','101.14','78.94','73.14'].every((v,i)=>agrees(PL[PK[i]].kPa,v))&&['760','759','592','549'].every((v,i)=>agrees(PL[PK[i]].mmHg,v))&&agrees(73.1/101.3,'0.722')],
    ['half the sea-level pressure at about 5.5 km, about twice the peak\'s 2,667 m',agrees(half/1000,'5.5')&&agrees(half/PLACES.guadalupe.m,'2')],
    ['about 3 × 10²³ hits on each cm² every second (P ÷ √(2π m k T) for nitrogen at 25 °C, CODATA k and NA)',agrees(hitFlux/1e23,'3')],
    ['the units table\'s five rows: 101,325 Pa = 101.325 kPa, 760 torr, 760 mm Hg, 1.01325 bar, 14.7 psi',conv(1,'atm','Pa')===101325&&conv(1,'atm','kPa')===101.325&&Math.abs(conv(1,'atm','torr')-760)<1e-9&&Math.abs(conv(1,'atm','mm Hg')-760)<1e-9&&agrees(conv(1,'atm','bar'),'1.01325')&&agrees(conv(1,'atm','psi'),'14.7')]];
  ok(`plan section 10 item 2, the force, can, conversion, manometer, gauge and altitude values beyond the sheet's list (${P10.length}): ${P10.map(p=>p[0]).join('; ')}`,P10.every(p=>p[1]),P10.filter(p=>!p[1]).map(p=>p[0]));
  /* every number the slides print or draw, recomputed: [slide, the text as printed (DOM or canvas), recomputed value agreeing with it] */
  const g=9.80665,ATMPSI=conv(1,'atm','psi');
  const NUM=[
    ['s06','A = 0.100 m × 0.100 m = 0.0100 m²',agrees(.1*.1,'0.0100')],['s06','F = P × A = 101,325 N/m² × 0.0100 m²',true],['s06','F = 1,013 N',agrees(W.card,'1013')],
    ['s06','About the weight of a 100 kg mass.',agrees(W.card/g,'100')],['s06','On each square centimeter of your skin: about 10 N.',agrees(W.perCm2,'10')],
    ['s06','That is the weight of a 1 kg bag of sugar.',agrees(W.perCm2/g,'1')],['s06','about 101,325 Pa, or 101 kilopascals (kPa).',agrees(conv(1,'atm','kPa'),'101')],
    ['s06','about 2,026 N',2*1013===2026],['s06','about 4,052 N',W.card20===4052],['s06','air\'s push: 1,013'+NB+'N',agrees(W.card,'1013')],['s06','air: 101,325'+NB+'Pa',true],
    ['s07','In air, about 3 × 10²³ particles hit each cm² every second.',agrees(hitFlux/1e23,'3')],['s07','A model: 10 nitrogen molecules at 200 K.',G.T.n10===200],
    ['s07','Warm the gas to 400 K.',G.T.hot===400],['s07','Now 20 molecules at 400 K.',true],
    ['s08','Room air inside and out: about 10 N on each cm², both ways.',agrees(W.perCm2,'10')],['s08','101.3'+NB+'kPa',agrees(AIR_KPA,'101.3')],['s08','2.3'+NB+'kPa',agrees(W.cond,'2.3')],
    ['s08','79.6'+NB+'kPa',agrees(W.cool,'79.6')],['s08','If the gas only cooled, the inside would still push back: 79.6 kPa.',agrees(W.cool,'79.6')],
    ['s08','Condensing: about 9.9 N on each cm² from outside.',agrees(W.pushCond,'9.9')],['s08','Cooling alone: only about 2.2 N.',agrees(W.pushCool,'2.2')],
    ['s08','Cooling alone leaves 79.6 kPa inside. The outside push is then only about 2.2 N per cm².',agrees(W.cool,'79.6')&&agrees(W.pushCool,'2.2')],
    ['s08','Inside falls to about 2.3 kPa.',agrees(W.cond,'2.3')],['s08','The air outside pushes about 9.9 N on each cm².',agrees(W.pushCond,'9.9')],
    ['s08','The gas cools; its pressure falls a fifth.',agrees((AIR_KPA-W.cool)/AIR_KPA,'0.2')],['s08','100'+NB+'°C',G.steamC===100],['s08','20'+NB+'°C',G.coldC===20],
    ['s09','The mercury sinks until it stands about 760 mm high.',Math.abs(conv(1,'atm','mm Hg')-760)<1e-9],['s09','760'+NB+'mm',true],
    ['s09','Torricelli described the tube in a letter dated June 11, 1644.',G.letter[0]===1644&&G.letter[1]==='June 11'],
    ['s10','101,325 Pa = 101.325 kPa',conv(1,'atm','Pa')===101325],['s10','760 torr',Math.abs(conv(1,'atm','torr')-760)<1e-9],['s10','760 mm Hg',Math.abs(conv(1,'atm','mm Hg')-760)<1e-9],
    ['s10','1.01325 bar',agrees(conv(1,'atm','bar'),'1.01325')],['s10','14.7 psi',agrees(ATMPSI,'14.7')],['s10','745 mm Hg × 101.325 kPa / 760 mm Hg',true],['s10','= 99.3 kPa',agrees(W.air745,'99.3')],
    ['s10','745 is a little less than 760, so a little less than 101.3 kPa.',W.air745<101.325&&W.air745>98],['s10','759 mm Hg × 101.325 kPa ÷ 760 mm Hg = 101.2 kPa.',agrees(W.galv759,'101.2')],
    ['s10','0.999 kPa',agrees(759/760,'0.999')],['s10','76,900 kPa',agrees(759*101.325,'76900')],
    ['s11','It stands 82 mm higher there.',G.hA===82],['s11','h = 82'+NB+'mm',G.hA===82],['s11','745'+NB+'mm'+NB+'Hg',G.air===745],['s11','h = 60'+NB+'mm',G.hC===60],
    ['s11','gas: 685'+NB+'mm'+NB+'Hg',agrees(W.gasC,'685')],['s11','745 − 60 = 685 mm Hg.',W.gasC===685],['s11','805 mm Hg',745+60===805],
    ['s12','reads 35 psi, pounds per square inch.',G.tire===35],['s12','The air outside adds 14.7 psi: 49.7 psi in all.',agrees(ATMPSI,'14.7')&&agrees(W.tireAbs,'49.7')],
    ['s12','35 psi + 14.70 psi = 49.70 psi',agrees(W.tireAbs,'49.70')],['s12','49.70 psi × 6.895 kPa / 1 psi = 343 kPa',agrees(U.psi/1000,'6.895')&&agrees(W.tireKpa,'343')],
    ['s12','49.7'+NB+'psi absolute',agrees(W.tireAbs,'49.7')],['s12','14.7'+NB+'psi absolute',agrees(ATMPSI,'14.7')],['s12','The air outside is at 1 atm: 14.7 psi.',agrees(ATMPSI,'14.7')],
    ['s13','Galveston, at sea level: 760 mm, 101.3 kPa.',agrees(PL.galveston.mmHg,'760')&&agrees(PL.galveston.kPa,'101.3')],
    ['s13','Houston, 50 ft up: almost the same.',PLACES.houston.ft===50&&Math.abs(PL.houston.kPa-PL.galveston.kPa)/PL.galveston.kPa<.002],
    ['s13','McDonald Observatory, 6,750 ft: the column is lower.',PLACES.mcdonald.ft===6750&&PL.mcdonald.mmHg<PL.galveston.mmHg-100],
    ['s13','Guadalupe Peak, 8,751 ft, the highest point in Texas: 549 mm.',PLACES.guadalupe.ft===8751&&agrees(PL.guadalupe.mmHg,'549')],
    ['s13','Galveston has 101.3 kPa and Guadalupe Peak 73.1 kPa.',agrees(PL.galveston.kPa,'101.3')&&agrees(PL.guadalupe.kPa,'73.1')],
    ['s13','about 28%',agrees(100-W.share,'28')],['s13','about 72%',agrees(W.share,'72')],['s13','73.1 kPa ÷ 101.3 kPa = 0.722: close to three-quarters.',agrees(73.1/101.3,'0.722')],
    ['s13','Air pressure falls to half at about 5.5 km, twice the height of the peak.',agrees(half/1000,'5.5')&&agrees(half/PLACES.guadalupe.m,'2')],
    ['s13','592'+NB+'mm',agrees(PL.mcdonald.mmHg,'592')],['s13','78.9'+NB+'kPa',agrees(PL.mcdonald.kPa,'78.9')],['s13','101.1'+NB+'kPa',agrees(PL.houston.kPa,'101.1')],['s13','759'+NB+'mm',agrees(PL.houston.mmHg,'759')],
    ['s14','1 atm = 101.325 kPa = 760 torr = 760 mm Hg = 1.01325 bar = 14.7 psi',agrees(conv(1,'atm','bar'),'1.01325')&&agrees(ATMPSI,'14.7')],
    ['s15','35 psi + 14.7 psi = 49.7 psi.',agrees(W.tireAbs,'49.7')],
    ['s16','= 8.0 psi + 14.7 psi',true],['s16','= 22.7 psi',agrees(W.ballAbs,'22.7')],['s16','About 1.5 times the air\'s pressure.',agrees(W.ballAbs/14.7,'1.5')],
    ['s16','where the air is 10.6 psi.',agrees(PL.guadalupe.psi,'10.6')],['s16','= 22.7 psi − 10.6 psi = 12.1 psi',agrees(22.7-10.6,'12.1')&&agrees(W.peakGauge,'12.1')],
    ['s16','gauge 12.1',agrees(W.peakGauge,'12.1')],['s16','air 10.6',agrees(PL.guadalupe.psi,'10.6')],['s16','22.7'+NB+'psi absolute',agrees(W.ballAbs,'22.7')],
    ['s16','0.150 m × 0.0700 m = 0.01050 m²; × 101,325 N/m² = 1,064 N',agrees(.15*.07,'0.01050')&&agrees(W.phone,'1064')],
    ['s16','620 torr × 1 atm / 760 torr = 0.816 atm',agrees(W.torr620,'0.816')],['s16','35 psi × 6.895 kPa / 1 psi = 241 kPa, a gauge pressure',agrees(W.tire241,'241')],
    ['s18','Air pushes about 10 N on each cm². On the card, that is about 1,013 N.',agrees(W.perCm2,'10')&&agrees(W.card,'1013')],
    ['s19','Gas pressure = 745 mm Hg + 82 mm Hg = 827 mm Hg.',W.gasA===827],
    ['s20','At Guadalupe Peak, a mercury barometer stands about 549 mm high.',agrees(PL.guadalupe.mmHg,'549')],['s20','At Galveston it stands about 760 mm.',agrees(PL.galveston.mmHg,'760')],
    ['s21','101,325 N on each m² is 10.1 N on each cm².',agrees(W.perCm2,'10.1')],['s21','About 10 N, the weight of a 1 kg bag of sugar.',agrees(W.perCm2,'10')&&agrees(W.perCm2/g,'1')],
    ['s21','1 atm is exactly 760 torr, and 1 torr = 1 mm Hg.',Math.abs(conv(1,'atm','torr')-760)<1e-9],['s21','Less air lies above, so the column stands about 549 mm, not 760.',agrees(PL.guadalupe.mmHg,'549')],
    ['s21','Cooling alone would leave 79.6 kPa inside to push back.',agrees(W.cool,'79.6')]];
  const NV=NUM.map(([sid,t,v])=>{const c=canvasOfSlide(sid).map(nb);return {sid,t,v:!!v,seen:DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||c.some(x=>x.includes(nb(t)))}});
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));
  /* the canvas numbers by meta: the card's force, the can's pressures, the barometer's column and points, the manometer's gas, the gauge */
  const CN=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,at=x.sid+' f'+x.f+' '+h.stage;
    if(h.sim==='card')CN.push({at,v:m.forceText,ok:m.forceText==='1,013'+NB+'N'&&agrees(m.forceN,'1013')});
    if(h.sim==='can'&&!m.scene)CN.push({at,v:m.inside+' kPa',ok:h.texts.concat(h.labels).some(t=>t===F.roundDp(m.inside,1)+NB+'kPa')});
    if(h.sim==='baro'&&h.stage!=='fill')CN.push({at,v:m.colMm.toFixed(1)+' mm',ok:h.texts.concat(h.labels).some(t=>t===F.roundDp(m.colMm,0)+NB+'mm')});
    if(h.sim==='mano'&&h.stage==='C')CN.push({at,v:'gas '+m.drawnGas,ok:m.drawnGas===685&&h.texts.some(t=>/685/.test(t))});
    if(h.sim==='gauge')CN.push({at,v:m.reading,ok:m.reading===F.roundDp(m.gauge,m.gauge%1?1:Math.round(m.gauge)===8?1:0).replace(/^0\.0$/,'0')+NB+'psi'||m.reading===String(Math.round(m.gauge))+NB+'psi'})}));
  ok(`the numbers drawn on the canvases agree with their meta and facts.js (${CN.length}: ${[...new Set(CN.map(c=>c.v))].join(', ')})`,CN.length>=20&&CN.every(c=>c.ok),CN.filter(c=>!c.ok));

  /* 4. forbidden: no "STP", "Boyle", "Charles", "Gay-Lussac", "PV", "ideal gas law", "ρgh" or ellipsis in the slides' text and feedback or
     on any canvas (texts and zoom units); in the notes no ellipsis, and Gay-Lussac's law named only on slide 8 */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=F.NO_MARKS,ELL=/…|\.\.\./,NAMES=/\bSTP\b|Boyle|Charles|\bPV\b|ideal gas law|ρgh/i;
  const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean),noteNames=NT.map((n,i)=>NAMES.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const gl=NT.map((n,i)=>/Gay-Lussac/.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  ok(`no "STP", "Boyle", "Charles", "Gay-Lussac", "PV", "ideal gas law", "ρgh" or ellipsis in the slides' text and feedback (${DT.length} slides) or the canvas texts and zoom units of every frame (${canvasT.length}); no ellipsis and none of those names in the notes, Gay-Lussac's law named only in slide 8's (found on ${gl.join(', ')||'none'})`,
    !DT.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t))&&!noteEll.length&&!noteNames.length&&eq(gl,[8]),
    {slides:DT.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t)),noteEll,noteNames,gl});
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM) */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its
     answer line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside
     the prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the
     prompt may show, cue words, the slide of the answer when it is not the prompt's] */
  const PR=[['s02','Why does the point go into the board, but not into your thumb?','s02-sim','push','Your thumb feels only a gentle push.',['sinks into','gentle push'],/sink|gentle/i],
    ['s03','Would it crumple if heated with no water inside?',null,null,'A can heated with no water in it is not crushed.',['no water in it','not crushed without water'],/no water|not crush/i,'s08'],
    ['s06','The air pushes on a card 10.0 cm square. About how hard?','s06-sim2','side','F = 1,013 N',['1,013','1013'],/1,013|newton/i],
    ['s07','What do the molecules do to the walls?','s07-sim','n10','Each mark is one hit on a wall. Each hit gives a tiny push.',['one hit on a wall','tiny push'],/hit|push/i],
    ['s07','Warm the gas to 400 K. What happens to the hits?','s07-sim','hot','Faster molecules hit more often, and each hit is harder.',['hit more often','harder'],/more often|harder|faster/i],
    ['s09','Turn it upside down into the dish. Will all the mercury run out?','s09-sim','flip','The mercury sinks until it stands about 760 mm high.',['760','stands about'],/760|stand/i],
    ['s10','A barometer reads 745 mm Hg. Is that more or less than 101.325 kPa?',null,null,'= 99.3 kPa',['99.3','a little less'],/less|more|99/i],
    ['s11','The gas in flask A pushes harder than the air. Which way will the mercury move?','s11-sim','A','The mercury moves toward the open side. It stands 82 mm higher there.',['toward the open side','82'],/open side|82/i],
    ['s12','Is 35 psi all the pressure in the tire?','s12-sim','bar','The air outside adds 14.7 psi: 49.7 psi in all.',['49.7','adds 14.7'],/49|adds|14\.7/i],
    ['s13','Carry a barometer from Galveston up to Guadalupe Peak. What will the column do?','s13-sim','mcd','McDonald Observatory, 6,750 ft: the column is lower.',['the column is lower','549'],/lower|fall|549/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx,asid] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),AS=asid?slideFR(asid):R,af=AS.findIndex(r=>r.text.includes(a)),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},
      sf=host?R.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    /* a later answer (slide 3's, on slide 8): no frame between the prompt and the answer shows it */
    const between=asid?FR.filter(x=>(x.sid===sid&&x.f>pf)||(x.s>sidx(sid)&&x.s<sidx(asid))||(x.sid===asid&&x.f<af)).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f):[];
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host?host+' '+st+' (frame '+sf+') and ':''}its answer "${a}" (${asid?'slide '+sn(asid)+' ':''}frame ${af}); its frame shows ${host?(hs(v).shown?hs(v).stage:'no '+host):'no answer'} and none of ${JSON.stringify(forb)}; no earlier frame of the deck shows them${asid?', nor any frame before the answer':''}`,
      pf>=0&&af>=0&&(asid?true:sf>pf&&af>pf)&&!(host&&hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length&&!between.length,{hit,earlier,between,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const end=asid?R.length:Math.min(af,sf<0?af:sf);const cs=R.slice(pf,end).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome; slide 3's to the end of its slide): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);
  /* the answer pictures on the frame after their answer frames, and plan section 10's "no X before Y" */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans);
  const AP=[['s07','s07-sim','n20',h=>/^n20/.test(h.stage)],['s08','s08-sim','cond (the crushed cutaway)',h=>h.stage==='cond'||h.meta.crushed===true],['s09','s09-sim','the dish arrows',h=>h.meta.dishArrows>0],
    ['s11','s11-sim','flask C',h=>h.stage==='C'],['s12','s12-sim','the flat tire',h=>h.stage==='flat']];
  const APV=AP.map(([sid,id,what,pred])=>{const fx=FIRST(sid,id,pred),af=ansF(sid);return {sid,what,first:fx,answer:af,ok:af>=0&&fx===af+1}});
  ok(`each answer picture first on the frame after its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));
  const upto=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  /* outside the check card: a check's own option may hold the number (slide 6's 4,052 N, slide 8's "condenses", slide 11's 685 mm Hg) */
  const shows=(x,re)=>re.test(x.outside)||cvs(x).some(t=>re.test(t));
  const NB_=(sid,f,re,what)=>{const bad=upto(sid,f).filter(x=>shows(x,re)).map(x=>x.sid+' f'+x.f);return {what,ok:f>=0&&!bad.length,bad}};
  const ruleF=(sid,id)=>slideFR(sid).findIndex(r=>r.on.includes(id));
  const s19s=slideFR('s19').findIndex(r=>r.on.includes('s19-sample'));
  const NOB=[NB_('s06',ansF('s06'),/4,052/,'no 4,052 before slide 6\'s answer'),
    {what:'no n20 before slide 7\'s answer',ok:FIRST('s07','s07-sim',h=>/^n20/.test(h.stage))>ansF('s07')},
    NB_('s08',ansF('s08'),/2\.34|2\.3\u00a0kPa|a few drops|condense/i,'no cond, 2.3 kPa, "a few drops" or "condense" before slide 8\'s answer'),
    {what:'no crushed cutaway before slide 8\'s answer',ok:FIRST('s08','s08-sim',h=>h.meta.crushed===true)>ansF('s08')},
    NB_('s08',ruleF('s08','s08-rule'),/79\.6/,'no 79.6 kPa before slide 8\'s rule card'),{what:'no cool before slide 8\'s rule card',ok:FIRST('s08','s08-sim',h=>h.stage==='cool')>ruleF('s08','s08-rule')},
    {what:'no dish arrows before slide 9\'s answer',ok:FIRST('s09','s09-sim',h=>h.meta.dishArrows>0)>ansF('s09')},
    NB_('s11',ansF('s11'),/685/,'no 685 before slide 11\'s answer'),{what:'no flat-tire bar before slide 12\'s answer',ok:FIRST('s12','s12-sim',h=>h.stage==='flat')>ansF('s12')},
    {what:'no atm, percent or psi on slide 13\'s place stages',ok:slideFR('s13').every(x=>x.hosts.every(h=>!h.shown||!cvs({hosts:[h]}).some(t=>/\batm\b|%|psi/.test(t))))},
    {what:'no crushed can before slide 3\'s crush',ok:FIRST('s03','s03-sim',h=>h.meta.crushed===true)===FIRST('s03','s03-sim',h=>h.stage==='crush')&&FIRST('s03','s03-sim',h=>h.stage==='crush')>slideFR('s03').findIndex(r=>r.text.includes('no water inside'))},
    {what:'no column height before slide 9\'s flip',ok:slideFR('s09').filter((x,i)=>i<FIRST('s09','s09-sim',h=>h.stage==='flip')).every(x=>!shows(x,/760/))},
    {what:'no gauge segment before slide 12\'s bar',ok:slideFR('s12').filter((x,i)=>i<FIRST('s12','s12-sim',h=>h.stage==='bar')).every(x=>x.hosts.every(h=>!h.shown||h.meta.bar===false))},
    NB_('s19',s19s,/827/,'no 827 before slide 19\'s sample frame')];
  ok(`plan section 10 item 2's "no X before Y" (${NOB.length}): ${NOB.map(n=>n.what).join('; ')}`,NOB.every(n=>n.ok),NOB.filter(n=>!n.ok));

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line, feedback of the two wrong options, the bank item] */
  const PLAN={s06:['A 10 cm × 10 cm card feels 1,013 N from the air. What force does the air put on a 20 cm × 20 cm card?',['1,013 N, the same','about 2,026 N','about 4,052 N'],'row','C','Doubling each side makes the area four times as large.',
      {A:'The pressure is the same. A larger area at the same pressure feels a larger force.',B:'The sides double, but the area grows by 2 × 2 = 4.'},'u72-s1'],
    s07:['Ten more molecules join the box at the same temperature. What happens to the pressure?',['It rises: more hits each second.','It falls: the molecules block each other.','It stays the same: same temperature.'],'col','A','Each hit pushes about as hard as before, and there are more hits.',
      {B:'The molecules are far apart, as postulate 2 says. More molecules mean more wall hits.',C:'The temperature sets how hard each hit is. The number sets how many hits there are.'},'u72-s2'],
    s08:['In cold water, why is the can crushed at once?',['The gas cools; its pressure falls a fifth.','The steam condenses; almost no gas pushes out.','A vacuum forms and pulls the walls in.'],'col','B','Inside falls to about 2.3 kPa. The air outside pushes about 9.9 N on each cm².',
      {A:'Cooling alone leaves 79.6 kPa inside. The outside push is then only about 2.2 N per cm².',C:'A vacuum cannot pull. The walls are pushed in by the air outside.'},'u72-s3'],
    s09:['In a mercury barometer, what holds the column up?',['The empty space above, pulling up','The glass, gripping the mercury','The air pushing down on the dish'],'col','C','The air\'s push on the dish balances the weight of the column.',
      {A:'The space at the top is almost a vacuum, and a vacuum cannot pull.',B:'Mercury does not stick to glass. The column\'s height is set by the air pressure.'},'u72-r6'],
    s10:['A barometer in Galveston reads 759 mm Hg. What is that in kPa?',['101.2 kPa','0.999 kPa','76,900 kPa'],'row','A','759 mm Hg × 101.325 kPa ÷ 760 mm Hg = 101.2 kPa.',
      {B:'That is 759 ÷ 760, the pressure in atm. Multiply by 101.325 kPa per atm too.',C:'That multiplies by 101.325 but leaves out the 760.'},'u72-s5'],
    s11:['Flask C: the mercury stands 60 mm higher on the gas side. The air is at 745 mm Hg. What is the gas pressure?',['60 mm Hg','685 mm Hg','805 mm Hg'],'row','B','The air pushed the mercury toward the gas: 745 − 60 = 685 mm Hg.',
      {A:'60 mm is only the difference between the two pressures.',C:'Adding is right when the gas pushes the mercury toward the open side.'},'u72-s6'],
    s12:['A flat tire\'s gauge reads 0 psi. What is the absolute pressure of its air?',['About 1 atm, the same as the air outside','Zero: the tire is empty','About 35 psi, the usual tire pressure'],'col','A','Zero on the gauge means the air inside matches the air outside: about 1 atm.',
      {B:'An empty tire would need a vacuum inside. A flat tire is full of air.',C:'35 psi is a typical reading for a full tire. A flat tire reads zero.'},'u72-s7'],
    s13:['In the U.S. Standard Atmosphere, Galveston has 101.3 kPa and Guadalupe Peak 73.1 kPa. About what share of Galveston\'s air pressure is left at the peak?',['about 28%','about 50%','about 72%'],'row','C','73.1 kPa ÷ 101.3 kPa = 0.722: close to three-quarters.',
      {A:'28% is the share that is lost. The share left is 72%.',B:'Air pressure falls to half at about 5.5 km, twice the height of the peak.'},'u72-s8']};
  /* slide 8's check (the 35-word budget; the report's cuts): its stem without "Upside down" (said), its answer line its first sentence
     (the second stays in the "Right." line and on the closing card) */
  const ANSCUT={s08:'Inside falls to about 2.3 kPa.'};
  const PN={'s04-q1':['How hard does the air push on 1 square centimeter of your skin?',['Almost not at all: air is too light.','About 10 newtons: a 1 kg bag of sugar.','About 100 newtons: a 10 kg bag.'],'u72 ag2',1],
    's04-q2':['Are the mm Hg and the torr very different units?',['Yes: a torr is about ten times larger.','Yes: the torr is used only for vacuums.','No: they are equal for all practical purposes.'],'ag4',3],
    's04-q3':['Where does a mercury barometer stand lower: Galveston or Guadalupe Peak?',['Lower at Guadalupe Peak','The same at both','Lower at Galveston'],'ag3',2]};
  const CQbad=[],dot=s=>/[.?!]$/.test(s)?s:s+'.';
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===sid+'-check');const want=['A','B','C'].map(k=>k===Rt?'Right. '+dot(a):fb[k]);
    if(!c||c.q!==q||!eq(c.opts,o)||!eq(c.fb,want)||c.ans!==Rt+'. '+(ANSCUT[sid]||a)||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,fb:want,ans:Rt+'. '+(ANSCUT[sid]||a)}})});
  Object.entries(PN).forEach(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!=='col'||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok(`the eight checks and the three Predict now questions: question, options, feedback lines ("Right." and the plan's reason for the right option, the plan's line for each wrong one, 34 px or more, sentences of 14 words or fewer) and answer line as plan section 5 prints them (the report's cuts on slide 8: the stem without "Upside down", the answer line its first sentence); Predict now in pick mode, stacked, no right option`,
    CQ.length===11&&!CQbad.length&&fbw,CQbad);
  const RIGHT={s06:'C',s07:'A',s08:'B',s09:'C',s10:'A',s11:'B',s12:'A',s13:'C'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:'',fb:[]};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 13: C, A, B, C, A, B, A, C), data-ok on that option only, its feedback line the "Right." line, the answer line starting with the letter`,
    LT.map(x=>x.right.join('')).join(', ')==='C, A, B, C, A, B, A, C'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  /* each check's right option is the item bank's correct option (its key number or words), and no wrong option holds them */
  const KEY={s06:'4,052',s07:'rises',s08:'condenses',s09:'air pushing down on',s10:'101.2',s11:'685',s12:'1 atm',s13:'72%'};
  const BK=Object.entries(PLAN).map(([sid,p])=>{const b=BANKQ[p[6]]||{},c=CQ.find(x=>x.id===sid+'-check')||{opts:[],right:[]},ri='ABC'.indexOf(c.right[0]),k=KEY[sid].toLowerCase();
    return {sid,item:p[6],obj:b.obj,bank:b.right,deck:c.opts[ri],ok:!!b.right&&nb(b.right).toLowerCase().includes(k)&&(c.opts[ri]||'').toLowerCase().includes(k)&&c.opts.filter((o,i)=>i!==ri).every(o=>!o.toLowerCase().includes(k))}});
  const OBJ={s06:'7.2.1',s07:'7.2.1',s08:'7.2.1',s09:'7.2.2',s10:'7.2.2',s11:'7.2.2',s12:'7.2.3',s13:'7.2.3'};
  ok(`each check's right option is its bank item's correct option, and the item's objective the plan's (${BK.map(b=>b.sid+' '+b.item+' '+b.obj+' "'+KEY[b.sid]+'"').join('; ')})`,BK.every(b=>b.ok&&b.obj===OBJ[b.sid]),BK.filter(b=>!b.ok||b.obj!==OBJ[b.sid]));
  const LAY=CQ.map(c=>c.id.slice(0,3)+' '+c.lay);
  ok(`the option layouts: one row on slides 6, 10, 11 and 13, stacked on slides 4, 7, 8, 9 and 12; never 2 + 1 (${LAY.join(', ')})`,CQ.every(c=>c.lay===(['s06-check','s10-check','s11-check','s13-check'].includes(c.id)?'row':'col')),LAY);
  const WRAP=await page.evaluate(()=>{const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);S.el.querySelectorAll('.opts').forEach(o=>{const li=[...o.querySelectorAll('.opt')].filter(e=>e.getClientRects().length);
      if(li.length===3&&getComputedStyle(o).visibility==='visible'){const tops=li.map(e=>Math.round(e.getBoundingClientRect().top));const rows=new Set(tops).size;if(rows===2)out.push(S.id+' f'+f+' '+(o.id||''))}})}));return out});
  ok(`no three-option list wraps 2 + 1 on any frame (${WRAP.length})`,!WRAP.length,WRAP);
  /* each check: the answer as the frames before the check may not show it */
  const CK={s06:/4,052/,s07:/more hits|it rises/i,s08:/condenses|2\.3 kPa|2\.34/,s09:/balances the weight|the air pushes on the open dish/i,s10:/101\.2/,s11:/685/,s12:/about 1 atm|flat tire still holds/i,s13:/72%|0\.722/};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation and no caption shown, the answer line hidden, no option marked, no answer elsewhere on the slide (${pre.source})`,
      Q.checkShown&&!shownH(Q).length&&!Q.caps.length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, no animation shown`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].startsWith(sid+'-'+RIGHT[sid].toLowerCase()+' ')&&/right/.test(A.marked[0])
      &&!shownH(A).length,{af,qf,marked:A.marked});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.ans);
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())||r.cue.toLowerCase().includes(KEY[sid].toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok('the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option or its key',
    CUE.every(c=>/▶\s*check$/.test(c.q||'')&&/▶\s*answer$/.test(c.a||''))&&!leak.length,{CUE,leak});

  /* 7. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg,.sbadge'+(drop?','+drop:'')).forEach(x=>x.remove());
      c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    const col=(q,prop)=>{const e=document.querySelector(q);return e?getComputedStyle(e)[prop]:null};
    return {dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),s03bank:all('#s03-st .bank>span'),dq21:one('#s21-B .dq p'),
      s03l:all('#s03-band .caprow, #s03-band .line'),s02l:all('#s02 .band .line'),s02card:[one('#s02-an .tag'),one('#s02-an .anlt')],r800:all('#s01 .r800 .key b'),
      s10cap:one('#s10-tbl caption'),s10h:all('#s10-tbl thead th'),s10r:[...document.querySelectorAll('#s10-tbl tbody tr')].map(r=>[X(r.cells[0]),X(r.cells[1])]),s10pv:[...document.querySelectorAll('#s10-tbl tbody .pv')].map(e=>getComputedStyle(e).color),
      s10c1:one('#s10-c1 p:not(.tag)'),s10rule:all('#s10-rule p.big'),s10wt:all('#s10-wt p.big'),
      s14r:[...document.querySelectorAll('#s14-tbl tbody tr')].map(r=>[one('#'+r.closest('table').id+' tbody tr:nth-child('+(r.rowIndex+1)+') .ro'),one('#'+r.closest('table').id+' tbody tr:nth-child('+(r.rowIndex+1)+') .rx')]),
      s14th:one('#s14-th p'),s14f:all('#s14-w .frames li'),s14b:all('#s14-w .bank>span'),
      s15p:one('#s15-q .card>p:not(.bank)'),s15f:all('#s15-q .frames li'),s15bank:all('#s15-q .bank>span'),s15q:all('#s15-tbl tbody td:first-child'),s15a:all('#s15-tbl tbody td:last-child'),
      s16steps:all('#s16-steps .steps li>span:last-child'),s16i:all('#s16-i .isteps li'),s16w:all('#s16-w .isteps li'),s16c1:one('#s16-c1 p:not(.tag)'),s16yq:one('#s16-yq p'),s16yb:all('#s16-yq .bank>span'),
      s16q:all('#s16-ydt .yq'),s16f:all('#s16-ydt .yf'),s16a:all('#s16-ydt .ya'),
      s17:all('#s17 .steprows li'),
      cp:['s18','s19','s20'].map(p=>({prompt:all('#'+p+'-pr p').join(' '),read:one('#'+p+'-read p'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think p'),one('#'+p+'-talk p')]})),
      pred:[1,2,3].map(i=>({letter:one('#s21-p'+i+' .opt.right b'),right:one('#s21-p'+i+' .opt.right span'),reason:one('#s21-p'+i+' .reason'),q:one('#s21-p'+i+' .q')})),hands:one('#s21 .handsup'),
      s21f:all('#s21-fr .frames li'),s21b:all('#s21-bank>span'),s21c:all('#s21-check .chip'),s21s:[one('#s21-sample p:not(.tag)'),one('#s21-sample2 p:not(.tag)')],
      rev:all('#s22 .rev'),tag22:one('#s22 .tag'),t22:all('#s22 .rate li>span:first-child','b'),t22k:all('#s22 .rate li b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),icanTag:one('#s05-ican .tag'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t')),X(w.querySelector('.es')),X(w.querySelector('.m'))]),wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span','i'),legGas:all('#s05-leg .lgs'),legFill:['n2','steam'].map(k=>col('#s05-leg circle.f-'+k,'fill')),legStroke:['n2','steam'].map(k=>col('#s05-leg circle.f-'+k,'stroke')),
      legRing:document.querySelectorAll('#s05-leg circle[fill="none"]').length,legArc:col('#s05-leg path.k-an','stroke'),legT:col('#s05-leg .i-t','backgroundColor'),legN:col('#s05-leg .i-n','backgroundColor'),
      legArrow:document.querySelectorAll('#s05-leg path.f-ink').length,
      tokens:['--ink','--an','--temp','--e'].map(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
      m23:[...document.querySelectorAll('#s23 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n23:one('#s23 .card:not(.mission) p'),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),cls:Deck.slides.map(S=>S.el.className),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      badges:document.querySelectorAll('.sbadge').length,
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const DQ='A hot, empty soda can is turned upside down into cold water. Why does it crumple the instant it goes in?';
  ok(`slides 1, 3 and 21: the driving question in two sentences, "${DQ}" (slide 3's at 56 px or more), and slide 3's 60 s starter "I think the can caves in because ____." with its neutral bank (steam, cold water, inside, outside, air); the cover's R800 strip (Next, Back, Blank, Start)`,
    T.dq1===DQ&&T.dq3===DQ&&T.dq21===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the can caves in because ____.'])&&eq(T.s03bank,['steam','cold water','inside','outside','air'])&&sents(DQ).every(s=>words(s)<=14)&&eq(T.r800,['Next','Back','Blank','Start']),
    {dq:[T.dq1,T.dq3,T.dq21],px:T.dq3px,f:T.s03f,bank:T.s03bank,r800:T.r800});
  ok('slide 2: the pushpin lines of plan section 5 and the card labeled "An everyday puzzle" ("One push, two very different results. Something besides the push must matter."); no gas on the slide',
    eq(T.s02l,['A pushpin. Your thumb pushes on its wide, flat head.','Why does the point go into the board, but not into your thumb?','Press. The point sinks into the board. Your thumb feels only a gentle push.'])
    &&eq(T.s02card,['An everyday puzzle','One push, two very different results. Something besides the push must matter.'])&&!/\bgas\b|particle|molecule|nitrogen/i.test(DT[1]),{l:T.s02l,card:T.s02card});
  ok('slide 3: the scene lines of plan section 5, the flip and its no-water prediction on two presses (the report\'s deviation), no arrow, pressure or particle on a scene stage',
    eq(T.s03l,['A teacher puts a little water in an empty soda can.','The can is heated until steam pours out.','With tongs, the teacher turns it upside down into cold water.','You know it crumples. Would it crumple if heated with no water inside?',
      'With a loud crack, the can caves in. The tongs only held it. Nothing else touched it but the water and the air.','A drawing of a teacher demonstration.'].filter(x=>T.s03l.includes(x)))&&T.s03l.length>=5
    &&slideFR('s03').every(x=>x.hosts.every(h=>!h.shown||h.meta.scene&&!h.meta.arrows&&!h.meta.particles&&!h.meta.pressures)),T.s03l);
  /* slide 10's units table: the reading's own rows (§7.2.2), its third column said; the values the reading's, "(exact)" and the bar's
     note said, its 14.696 psi printed 14.7 (the reading's own rounding) */
  const RT=(()=>{const i=READ.indexOf('<h2>Units of pressure</h2>'),t=READ.slice(i,READ.indexOf('</table>',i));return [...t.matchAll(/<tr><td>([^<]+)<\/td><td>([^]*?)<\/td>/g)].map(m=>[m[1].replace(/&nbsp;/g,' '),m[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')])})();
  const RTcut=RT.map(([a,b])=>[a,b.replace(/ \(exact\)| \(1 bar = 100 kPa exactly\)/,'').replace('14.696 psi (14.7)','14.7 psi')]);
  ok(`slide 10: the units table's caption "1 atm (one standard atmosphere) in five units", its two columns (Unit, 1 atm =) and five rows the reading's (${RT.length} rows read), the pressures in --an; the "1 torr" card, the rule card and the Watch as plan section 5 prints them`,
    T.s10cap==='1 atm (one standard atmosphere) in five units'&&eq(T.s10h,['Unit','1 atm ='])&&RT.length===5&&eq(T.s10r,RTcut)&&T.s10pv.every(c=>c===T.s10pv[0])
    &&T.s10c1==='1 torr = 1 mm Hg, for all practical purposes.'&&eq(T.s10rule,['Multiply by a factor of two equal pressures.','Put the unit you have on the bottom. It cancels.'])
    &&eq(T.s10wt,['745 mm Hg × 101.325 kPa / 760 mm Hg','= 99.3 kPa','745 is a little less than 760, so a little less than 101.3 kPa.']),{cap:T.s10cap,h:T.s10h,rows:T.s10r,reading:RTcut,pv:T.s10pv,c1:T.s10c1,rule:T.s10rule,wt:T.s10wt});
  const RV=[['Pressure','P = F/A; particles hit the walls'],['The can','the steam condenses; the air outside pushes in'],['Units','1 atm = 101.325 kPa = 760 torr = 760 mm Hg = 1.01325 bar = 14.7 psi'],
    ['Manometer','open side higher: add h; gas side higher: subtract h'],['Gauge','absolute = gauge + atmospheric']];
  const RVr=(()=>{const i=READ.indexOf('data-sec="review"'),t=READ.slice(i,READ.indexOf('</table>',i));return [...t.matchAll(/<tr><td>([^<]+)<\/td><td>([^]*?)<\/td>/g)].map(m=>[m[1],m[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')])})();
  ok('slide 14: the review table\'s five rows as plan section 5 prints them (the reading\'s Idea column, its Units and Gauge rows word for word, the others cut); the line "Every gas pressure is particles pushing on a surface."; the write frame "A gas pushes on a wall because its particles ____." with the bank hit, move, push, pull',
    eq(T.s14r,RV)&&eq(RVr.map(r=>r[0]),RV.map(r=>r[0]))&&RVr[2][1]===RV[2][1]&&RVr[4][1]===RV[4][1]&&T.s14th==='Every gas pressure is particles pushing on a surface.'&&eq(T.s14f,['A gas pushes on a wall because its particles ____.'])&&eq(T.s14b,['hit','move','push','pull']),
    {r:T.s14r,reading:RVr,t:T.s14th,f:T.s14f,b:T.s14b});
  ok('slide 15 warm-up: "Answer in your notebook." with its three frames and the bank (tiny, higher, dish, atmospheric, 14.7); the three questions and answers as plan section 5 prints them; each frame completed by its answer',
    T.s15p==='Answer in your notebook.'&&eq(T.s15f,['The same push on a ____ area gives a ____ pressure.','The air pushes on the ____.','Absolute = gauge + ____.'])&&eq(T.s15bank,['tiny','higher','dish','atmospheric','14.7'])
    &&eq(T.s15q,['Why does a pushpin\'s point go into a board?','What holds up the mercury in a barometer?','A tire gauge reads 35 psi. What is the absolute pressure?'])
    &&eq(T.s15a,['The same push lands on a tiny area, so the pressure is high.','The air pushing on the mercury in the open dish.','35 psi + 14.7 psi = 49.7 psi.']),[T.s15p,T.s15f,T.s15bank,T.s15q,T.s15a]);
  ok('slide 16: the four steps; the I do (8.0 psi + 14.7 psi = 22.7 psi, "About 1.5 times the air\'s pressure.") and the we do (22.7 psi − 10.6 psi = 12.1 psi) one step per line; the closing card, as plan section 5 prints them',
    eq(T.s16steps,['Write what is given, with units.','Say which pressures are gauge and which are absolute.','Pick the equation or the factor. The unit you have goes on the bottom.','Check the size of the answer.'])
    &&eq(T.s16i,['A basketball reads 8.0 psi on a gauge in Galveston. The air is at 14.7 psi. What is the absolute pressure inside?','absolute = gauge + atmospheric','= 8.0 psi + 14.7 psi','= 22.7 psi','About 1.5 times the air\'s pressure.'])
    &&eq(T.s16w,['Carry the ball to Guadalupe Peak, where the air is 10.6 psi. What does the gauge read?','gauge = absolute − atmospheric','= 22.7 psi − 10.6 psi = 12.1 psi'])&&T.s16c1==='The ball\'s air did not change. The air outside pushes less.',[T.s16steps,T.s16i,T.s16w,T.s16c1]);
  const YQ=['1. A phone screen is 15.0 cm × 7.00 cm. What force does air at 101,325 Pa put on it?','2. A sensor reads an absolute pressure of 620 torr. What is that in atm?','3. A car\'s door sticker asks for 35 psi. What is that in kPa?'];
  const YF=['A = ____ m × ____ m = ____ m²; F = 101,325 N/m² × ____ m² = ____ N','620 torr × 1 atm / ____ torr = ____ atm','35 psi × ____ kPa / 1 psi = ____ kPa'];
  const YA=['0.150 m × 0.0700 m = 0.01050 m²; × 101,325 N/m² = 1,064 N','620 torr × 1 atm / 760 torr = 0.816 atm','35 psi × 6.895 kPa / 1 psi = 241 kPa, a gauge pressure'];
  ok('slide 16 you do: "Show each step with its units." with the bank 0.150, 0.0700, 760, 6.895; the three rows, their frames and the three answers as plan section 5 prints them; each frame completed by its answer\'s numbers',
    T.s16yq==='Show each step with its units.'&&eq(T.s16yb,['0.150','0.0700','760','6.895'])&&eq(T.s16q,YQ)&&eq(T.s16f,YF)&&eq(T.s16a,YA)
    &&fill(YF[0],['0.150','0.0700','0.01050','0.01050','1,064'])==='A = 0.150 m × 0.0700 m = 0.01050 m²; F = 101,325 N/m² × 0.01050 m² = 1,064 N'&&fill(YF[1],['760','0.816'])===YA[1]&&YA[2].startsWith(fill(YF[2],['6.895','241'])),[T.s16yq,T.s16yb,T.s16q,T.s16f,T.s16a]);
  ok('slide 17: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "did you say what pushes, and what pushes back?"',T.s17.length===5&&/Think · 30 s/.test(T.s17[0])&&/Talk · 60 s/.test(T.s17[1])&&/Write · 90 s/.test(T.s17[2])
    &&/^Self-check.*did you say what pushes, and what pushes back\?/i.test(T.s17[3])&&/^Compare/.test(T.s17[4]),T.s17);
  const CPX=[{prompt:'A student says the air is too light to push hard on anything. Use the 10.0 cm card to explain the error.',frames:['Air pushes about ____ N on each cm².','On the card, that is about ____ N.','The card is not crushed because ____.'],fill:[['10'],['1,013'],['the air pushes on the other side too']],
      bank:['10','1,013','the other side','balance','pulls'],sample:'Air pushes about 10 N on each cm². On the card, that is about 1,013 N. The card is not crushed because the air pushes on the other side too.',crit:/10 N on each cm².*1,013 N.*other side/},
    {prompt:'A manometer\'s mercury stands 82 mm higher on the open side. The air is at 745 mm Hg. Find the gas pressure. Do you add or subtract? Explain.',frames:['The mercury is higher on the ____ side.','So the gas pushes ____ than the air.','Gas pressure = 745 mm Hg ____ 82 mm Hg = ____ mm Hg.'],fill:[['open'],['harder'],['+','827']],
      bank:['open','gas','harder','weaker','+','−'],sample:'The mercury is higher on the open side. So the gas pushes harder than the air. Gas pressure = 745 mm Hg + 82 mm Hg = 827 mm Hg.',crit:/open side.*harder.*add h/},
    {prompt:'At Guadalupe Peak, a mercury barometer stands about 549 mm high. At Galveston it stands about 760 mm. Why is it lower at the peak?',frames:['Air pressure comes from the ____ of the air above.','At the peak, ____ air lies above.','So the air holds the mercury only about ____ mm high.'],fill:[['weight'],['less'],['549']],
      bank:['weight','less','549','760','colder'],sample:'Air pressure comes from the weight of the air above. At the peak, less air lies above. So the air holds the mercury only about 549 mm high.',crit:/weight of the air above.*less air.*549 mm/}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${18+i} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; the criteria as questions; the read line a question; the sample the frames completed; the think and talk lines${i===1?'; no result in the bank and no 827 in it':''}`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&c.crit.every(s=>/\?$/.test(s))&&x.crit.test(c.crit.join(' '))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.'&&(i!==1||!c.bank.some(b=>/827|663/.test(b))),c)});
  ok('slide 21 the three predictions: B, C, A with plan section 5\'s reasons; each option slide 4\'s option at that letter, each the anticipation guide\'s answer (ag2 and ag3 agree, ag4 disagrees); Q3\'s stem shown, Q1\'s and Q2\'s said (the report\'s deviation); "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','About 10 N, the weight of a 1 kg bag of sugar.','101,325 N on each m² is 10.1 N on each cm².'],['C','No: they are equal for all practical purposes.','1 atm is exactly 760 torr, and 1 torr = 1 mm Hg.'],
      ['A','Lower at Guadalupe Peak','Less air lies above, so the column stands about 549 mm, not 760.']])&&T.pred[2].q===PN['s04-q3'][0]
    &&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&(i===0?p.right.startsWith('About 10 N')&&q.opts[1].startsWith('About 10 newtons'):p.right===q.opts['ABC'.indexOf(p.letter)])})
    &&AG.length===5&&AG[1].agree&&AG[2].agree&&!AG[3].agree&&/10\.1 newtons on each square centimeter/.test(nb(AG[1].fb))&&/760 torr/.test(nb(AG[3].fb))&&/549 mm/.test(nb(AG[2].fb))&&T.hands==='Hands up if you predicted this.',{pred:T.pred,ag:AG.map(a=>a.agree)});
  ok('slide 21 the exit ticket: the driving question on screen; the four claim, evidence and reasoning frames (the reading\'s starters); the bank (8, the reading\'s); the self-check as four chips; the two samples the frames completed',
    eq(T.s21f,['At first the air inside and outside the can ____.','In the cold water, the steam inside ____.','With almost no particles hitting the inside walls, ____.','Cooling alone would push far less because ____.'])
    &&eq(T.s21b,['pressure','collisions','condense','atmospheric pressure','push','vacuum','kPa','newtons per square centimeter'])&&eq(T.s21c,['the steam condenses','almost nothing pushes out','the air outside pushes in','cooling alone pushes far less'])
    &&T.s21s[0]===[fill(T.s21f[0],['pushed equally']),fill(T.s21f[1],['condensed to a few drops'])].join(' ')&&T.s21s[1]===[fill(T.s21f[2],['the outside air pushed in']),'Cooling alone would leave 79.6 kPa inside to push back.'].join(' '),[T.s21f,T.s21b,T.s21c,T.s21s]);
  const ICANF=['explain pressure as the push of particles hitting a surface.','read a barometer and a manometer, and convert pressure units.','tell gauge from absolute pressure, and explain the drop with altitude.'],ICAN=ICANF.map(x=>'I can '+x);
  const s22=slideFR('s22'),s22on=s22.map(x=>x.now.filter(i=>/^s22-t\d$/.test(i)).join(','));
  ok(`slide 5 the three "I can" lines (7.2.1 to 7.2.3) as plan section 5 prints them under the tag "I can"; slide 22 the same three targets (teacher review R2, deck 7.1 slide 25): the fragments under the tag "I can", checklist rows without the end period, all shown from frame 0, the highlight moving row by row (${s22on.map((o,i)=>'frame '+i+': '+(o||'none')).join('; ')}), with the review lines "slides 6 to 8", "slides 9 to 11", "slides 12, 13"`,
    eq(T.ican,ICANF)&&T.icanTag==='I can'&&eq(T.icanK,['7.2.1','7.2.2','7.2.3'])&&eq(T.t22,ICANF.map(x=>x.replace(/\.$/,'')))&&T.tag22==='I can'&&s22.length===4&&s22.every(x=>ICANF.every(t=>x.text.includes(t.replace(/\.$/,''))))&&eq(s22on,['','s22-t1','s22-t2','s22-t3'])&&eq(T.t22k,['7.2.1','7.2.2','7.2.3'])&&eq(T.rev,['Review: slides 6 to 8','Review: slides 9 to 11','Review: slides 12, 13']),{ican:T.ican,t22:T.t22,rev:T.rev,s22on});
  ok('slide 23: the three mission cards (Barometer readings, 4 tasks; Unit conversions, 4 cases; Gauge and absolute, 4 cases) and "Next: Lesson 7.3 squeezes a gas and measures how its pressure changes."',
    eq(T.m23,[['Barometer readings','4 tasks'],['Unit conversions','4 cases'],['Gauge and absolute','4 cases']])&&T.n23==='Next: Lesson 7.3 squeezes a gas and measures how its pressure changes.',[T.m23,T.n23]);
  const COG=[['pressure','presión','the force on a surface divided by its area: P = F/A'],['atmospheric pressure','presión atmosférica','the pressure of the air around us, from the weight of the air above'],
    ['barometer','barómetro','an instrument that measures the pressure of the air'],['manometer','manómetro','a U-tube of liquid that compares a gas\'s pressure with another pressure'],
    ['gauge pressure','presión manométrica','a gas\'s pressure above the air outside: what a tire gauge shows'],['absolute pressure','presión absoluta','the whole pressure of a gas, measured from zero, a perfect vacuum']];
  ok('slide 5 six word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them (each ended with a full stop: the report\'s deviation), each meaning 14 words or fewer',eq(T.wc,COG.map(([t,es,m])=>[t,es,m+'.']))&&T.wcIcon&&COG.every(c=>words(c[2])<=14),T.wc);
  const KEYW={pressure:['force','surface','divided by the area','p = f/a'],'atmospheric pressure':['pressure of the air around us','weight of the air above'],barometer:['instrument that measures the pressure of the air'],
    manometer:['comparing it with another pressure','u-shaped tube','liquid'],'gauge pressure':['pressure of a gas above the pressure of the air outside','tire gauge shows'],'absolute pressure':['whole pressure of a gas, measured from zero, a perfect vacuum']};
  ok('slide 5 the cognates match the reading\'s glossary (unit7/reading-7-2.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,es])=>GL[t]&&GL[t].es===es&&KEYW[t].every(w=>GL[t].d.includes(w))),
    COG.map(([t,es])=>({t,es,gloss:GL[t]})));
  const hex=c=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c||'');return m?'#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''):c};
  ok(`slide 5 the Unit 7 legend: five entries word for word (7.1's four, then "push (force, N)"), "pressure (P)" (a hit-mark arc in --an on a wall line), "temperature (T)" (--temp), "particles (number, speed, energy)" (--e), "gas particle (color = which gas)" with the nitrogen (air) and steam discs in the reading's colors (${F.N2_COLOR}, ${F.STEAM_COLOR}), each with its --ink outline and the steam's inner ring, and the push an --ink arrow`,
    eq(T.legend,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas):nitrogen (air)steam','push (force, N)'])&&eq(T.legGas,['nitrogen (air)','steam'])&&eq(T.legFill.map(hex),[F.N2_COLOR,F.STEAM_COLOR])
    &&T.legStroke.every(c=>hex(c)===T.tokens[0].toLowerCase())&&T.legRing===1&&hex(T.legArc)===T.tokens[1].toLowerCase()&&hex(T.legT)===T.tokens[2].toLowerCase()&&hex(T.legN)===T.tokens[3].toLowerCase()&&T.legArrow===1,
    {legend:T.legend,gas:T.legGas,fill:T.legFill.map(hex),stroke:T.legStroke.map(hex),ring:T.legRing,arc:hex(T.legArc),t:hex(T.legT),n:hex(T.legN),arrow:T.legArrow,tokens:T.tokens});

  /* 8. B6: the captions frame by frame. Every shown picture carries its caption in the band, as plan section 4 words it (the box's slowdown
     and drawn factor its own); nothing else, and no caption on a frame without a picture */
  const SCENE='A drawing of a teacher demonstration.',SKETCH='A sketch, not to scale: particles drawn far larger, and far fewer.',HG='A drawing: mercury is toxic, so it is never used in class.',
    STD='Pressures from the U.S. Standard Atmosphere, 1976: average conditions, not a weather reading.',MANO='A drawing of a mercury manometer. Mercury is never used in class.',
    TIRE='A drawing of a tire gauge. The air outside is at 1 atm: 14.7 psi.',BALL='Air pressures from the U.S. Standard Atmosphere, 1976. The ball\u2019s air does not change.';
  const capOf=h=>{const m=h.meta,s=h.stage;return h.sim==='wall'?'A model, slowed about '+m.slowText+' times, in a box 12'+NB+'nm long. Particles drawn 2.5 times their real size, and closer than in air. Colors are a code.':
    h.sim==='can'?(m.scene?SCENE:SKETCH):h.sim==='baro'?(['fill','flip','push'].includes(s)?HG:STD):h.sim==='mano'?MANO:h.sim==='gauge'?(/ball|peak/.test(s)?BALL:TIRE):null};
  const CAPF=FR.map(x=>{const want=[],metaOK=[];x.hosts.filter(h=>h.shown).forEach(h=>{const c=capOf(h);if(c)want.push(c);metaOK.push(c===null?h.meta.caption==null:h.meta.caption===c)});
    const got=x.caps.map(c=>c.t);return {k:x.sid+' f'+x.f,want:want.map(nb).sort(),got:got.map(nb).sort(),metaOK:metaOK.every(Boolean),px:x.caps.map(c=>c.px)}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||!c.metaOK||c.px.some(p=>p<34));
  const nOf=t=>CAPF.filter(c=>c.got.some(g=>g.startsWith(nb(t)))).length;
  ok(`B6: every frame's caption lines in the band are exactly its pictures' (the box ${nOf('A model')}, the can's scene ${nOf(SCENE)} and sketch ${nOf(SKETCH)}, the barometer ${nOf(HG)}, the places ${nOf(STD)}, the manometer ${nOf(MANO)}, the tire gauge ${nOf(TIRE)}, the ball ${nOf(BALL)}), each its meta's, 34 px or more; none on a frame without a picture, the pushpin and the card without one`,
    !capBad.length,capBad);
  const CAPS=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown&&h.meta.caption).map(h=>h.sim+': '+h.meta.caption))))];
  const capS=CAPS.map(c=>({c,w:Math.max(...sents(c.replace(/^\w+: /,'')).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions)`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));
  /* 9. B7: no badge */
  ok('B7: 7.2 runs no student lab and shows no reaction: no status badge on any slide or frame',!T.badges&&FR.every(x=>!x.badges),T.badges);
  /* 10. the notes (B7, B11) */
  const N0=nb(notesOf(0)),where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const SAFE='mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations.';
  const DEMO=[/goggles/i,/tongs/i,/spoonful of water/i,/open while it heats/i,/(from|at) a distance/i,/never heat a sealed can/i];
  ok(`B7: the blueprint's 1(C) line in the cover notes; the demonstration's lines (goggles, tongs, a spoonful of water, the can open while it heats, students at a distance, never a sealed can) in the notes of slides 3 and 8; mercury's toxicity in the notes of slides 9, 11 and 13 (found on ${where(/mercury is toxic/i).join(', ')})`,
    N0.includes(SAFE)&&[3,8].every(i=>DEMO.every(r=>r.test(notesOf(i-1))))&&[9,11,13].every(i=>/mercury is toxic/i.test(notesOf(i-1))),{demo:[3,8].map(i=>DEMO.filter(r=>!r.test(notesOf(i-1))).map(r=>r.source))});
  const HON=['Why mercury, not water?','13.6 times as dense as water','10.3 m'];
  ok(`B11: the Honors box only in slide 9's notes (${where(/13\.6 times as dense/).join(', ')}), written out with no ellipsis, never on screen`,
    eq(where(/13\.6 times as dense/),[9])&&HON.every(w=>notesOf(8).includes(w))&&!ELL.test(notesOf(8))&&!DT.some(t=>/Honors|13\.6 times/.test(t)),{at:where(/13\.6 times as dense/)});
  const BANK={6:['u72-r1','u72-r2'],8:['u72-r4','u72-r5'],9:['u72-r7'],10:['u72-s4','u72-r8'],12:['u72-r10'],13:['u72-r11'],16:['u72-r12']};
  ok(`B11: the bank's other items said on their slides (${Object.entries(BANK).map(([s,b])=>b.join(' and ')+' on '+s).join(', ')})`,Object.entries(BANK).every(([s,b])=>b.every(x=>notesOf(+s-1).includes(x))),Object.entries(BANK).map(([s,b])=>[s,b.map(x=>notesOf(+s-1).includes(x))]));
  const CUT={7:'u72-s2',8:'u72-s3',9:'u72-r6'};
  ok(`B11: the bank's full stem in the notes wherever a check's stem is cut (${Object.entries(CUT).map(([s,b])=>b+' on slide '+s).join(', ')}), word for word`,
    Object.entries(CUT).every(([s,b])=>BANKQ[b]&&notesOf(+s-1).includes(BANKQ[b].q)),Object.entries(CUT).map(([s,b])=>[s,b,BANKQ[b]&&BANKQ[b].q,BANKQ[b]&&notesOf(+s-1).includes(BANKQ[b].q)]));
  const MIS=['The cold gas inside the can pulls its walls in.','The air is too light to push hard on anything.','A barometer reads the same everywhere.','The mm Hg and the torr are two very different units.','A gauge that reads zero means the tire has no air in it.'];
  const MW=MIS.map(m=>({m,at:where(new RegExp(esc(m)))}));
  ok(`B11: the blueprint's five misconceptions in its words in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const COV=[/Why does a hot, empty soda can crumple the instant it is turned upside down into cold water\?/,/A teacher heats a spoonful of water in an empty soda can until steam pours out, then turns it upside down into cold water\./,
    /7\.1 the model/,/7\.3 and 7\.4 two quantities fixed/,/7\.5 all four/,/7\.6 mixtures/,/Period 1 \(slides 1 to 14/,/slides 15 to 23 in about 27 minutes/,/postulate 3/,/U\.S\. Standard Atmosphere, 1976/,/flat, slowed down/,
    /Honors/,/slide 9's notes/,/OpenStax Chemistry 2e 9\.1/,/NIST SP 811/,/Museo Galileo/,/MacTutor/,/NIST WebBook/,/National Park Service/,/McDonald Observatory/,/U\.S\. EPA/,/R800/];
  ok('B11: the cover notes hold the blueprint\'s driving question with its scene, the order of lessons, the pacing, the models, the safety line, the Honors pointer, the out-of-core list, the sources and the clicker map',COV.every(r=>r.test(N0))&&/Out of core/.test(N0),
    COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const ansNotes=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),af=R.findIndex(r=>r.ans),n=(R[af]||{note:''}).note,c=CQ.find(x=>x.id===sid+'-check'),wr=['A','B','C'].filter(l=>l!==RIGHT[sid]);return {sid,ok:wr.every(l=>n.includes(l+' ('))}});
  ok(`B11: every answer frame's note gives the feedback for each wrong option (${ansNotes.map(a=>a.sid).join(', ')})`,ansNotes.every(a=>a.ok),ansNotes.filter(a=>!a.ok));
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const PLANMIN=[0.5,2,3.5,2,2.5,4.5,5,4.5,3.75,4,3.75,4,3.75,2.5,2.5,6.5,1,3.25,3.25,3.25,5.5,1,0.5];
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,14).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(14).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json and to the plan's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (46.25 and 26.75, each 47 or less)`,T.ids.every((id,i)=>Math.abs(TS[id]-BUD[id])<1e-6&&Math.abs(TS[id]-PLANMIN[i])<1e-6)&&Math.abs(P1-46.25)<1e-6&&Math.abs(P2-26.75)<1e-6,TS);
  /* 11. motion on (plan section 10 item 9, B2), reached by PageDown at the walk's conditions (1920 × 1080, F5), each paint's discs logged
     (window.__T72REC, the bench's probe). Every stage that enters a frame or changes on it is one of: an opening (a live stage entered from
     rest, or a host entering fresh at a live stage): at 150 ms no disc 3 px or more from the picture before the press (or its first
     paint), and moving by 3 s; a change (a live stage after a live stage on screen) or a resume (a live stage on a host that was hidden
     after a live stage): no jump, the bench's rule, the fastest disc of a paint in the first 1.5 s (the step across the change included)
     no more than twice the fastest of the 3 s before; a static stage: the same picture at 1.1 s and 3 s, or a scripted play settled by
     4.5 s, and its discs at 150 ms 3 px or less from the picture before the press (each play starts from the previous stage's drawn state) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;
    if(was&&was.shown&&was.stage===h.stage)return;const isLive=st=>F.LIVE[h.sim].includes(st);
    const lastShown=slideFR(x.sid).slice(0,x.f).reverse().map(r=>r.hosts.find(p=>p.id===h.id)).find(q=>q&&q.shown),enter=!was||!was.shown;
    const kind=!isLive(h.stage)?'static':lastShown&&isLive(lastShown.stage)?(enter?'resume':'change'):'open';
    ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,stage:h.stage,from:lastShown?lastShown.stage:null,enter,kind})})});
  const RST=[];{/* under the test's clock, as the bench (60 paints a second exactly) */
    const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const merr=[];
    cp.on('console',m=>{if(m.type()==='error')merr.push(m.text())});cp.on('pageerror',e=>merr.push('pageerror: '+e.message));
    await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
    /* the clock stands still between runs (pauseAt), so a press's own work takes no time on it: every paint is 1/60 s after the last */
    await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
    const run=ms=>cp.clock.runFor(ms);await cp.keyboard.press('F5');await run(500);
    /* the probe's log, each paint tagged with the host's visibility (the engine pauses a hidden host; its layout moves while hidden, unseen) */
    await cp.evaluate(()=>{window.__T72REC=1;window.__hook72=id=>{const h=document.getElementById(id);const hid=()=>{for(let e=h;e&&e.classList;e=e.parentElement){if(e.classList.contains('blk')&&!e.classList.contains('on'))return true;if(e.classList.contains('slide'))break}return false};
      const a=[];a.push=function(e){e.vis=!hid();e.w=performance.now()/1000;return Array.prototype.push.call(this,e)};h.__t72log=a};document.querySelectorAll('.sim[data-sim]').forEach(h=>__hook72(h.id))});
    const snap=id=>cp.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]};return {d:B.shapes.filter(q=>q.disc).map(q=>[(q.x0+q.x1)/2,(q.y0+q.y1)/2]),
      all:JSON.stringify(B.labels.map(l=>[l.text,Math.round(l.x0*2)/2,Math.round(l.y0*2)/2]).concat(B.shapes.map(q=>[q.kind,Math.round(q.x0*2)/2,Math.round(q.y0*2)/2,Math.round(q.x1*2)/2,Math.round(q.y1*2)/2])))}},id);
    const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=[...(h.__t72log||[])];__hook72(id);
      return L.filter(e=>Array.isArray(e.P)&&e.live&&e.vis).map(e=>({w:e.w,s:e.s,P:e.P.map(p=>[p[0],p[1],p.length>6?p[6]:null])}))},id);
    const moved=(a,b)=>a&&b&&a.d.length===b.d.length?Math.max(0,...a.d.map((p,i)=>Math.hypot(p[0]-b.d[i][0],p[1]-b.d[i][1]))):null;
    const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=q[2]==null?a.P[n]:a.P.find(r=>r[2]===q[2]);if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
    const step=L=>L.slice(1).map((p,j)=>disp(L[j],p));
    const runs={};
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];let at=await cp.evaluate(()=>Deck.state());
      /* on the same slide the walk's own presses reach the frame before (a hidden host stays paused); elsewhere Deck.go */
      if(at.s===pf[0]&&at.f<pf[1]){while(at.f<pf[1]){await cp.keyboard.press('PageDown');await run(300);at=await cp.evaluate(()=>Deck.state())}}
      else if(at.s!==pf[0]||at.f!==pf[1])await cp.evaluate(([s,f])=>Deck.go(s,f),pf);
      await run(1600);const before=(runs[e.id]||[]).concat(await take(e.id)),pre=e.enter?null:await snap(e.id);
      await cp.keyboard.press('PageDown');await run(34);const first=await snap(e.id);await run(116);const s150=await snap(e.id);await run(950);const s1100=await snap(e.id);
      await run(1900);const s3000=await snap(e.id);const st=await cp.evaluate(()=>Deck.state());
      const after=(await take(e.id)).filter(p=>p.s===e.stage);runs[e.id]=after;
      const reached=st.s===e.s&&st.f===e.f,ref=pre||first;let d150=moved(ref,s150);const d3=moved(s1100,s3000);
      const R={at:e.sid+' f'+e.f+' '+e.id+' '+(e.from?e.from+' → ':'')+e.stage,kind:e.kind,reached,discs:s150.d.length,d150,moving:d3,static:s1100.all===s3000.all,paints:after.length};
      if(e.kind==='open')R.ok=reached&&d150!=null&&d150<=3&&(s150.d.length?d3>0:true)||reached&&d150==null&&!s150.d.length;
      else if(e.kind==='static'){/* a scripted play (the push, the heat, the flip, the crush, the levels, the needle: up to about 3 s) settles: the same picture at 4.5 s and 6 s */
        if(!R.static){await run(1500);const s45=await snap(e.id);await run(1500);const s60=await snap(e.id);R.tween=true;R.settled=s45.all===s60.all}
        R.atOnce=d150==null&&!!pre&&pre.d.length!==s150.d.length;
        R.ok=reached&&(R.static||R.settled)&&(d150==null||d150<=3||!!e.from&&F.LIVE[e.sim].includes(e.from))}
      else{/* the bench's rule: the largest step of a paint in the first 1.5 s (the step across the change, or across the hidden span, included) no
          more than twice the largest of the 3 s before */
        const B0=before.filter(p=>p.s===e.from),tail=B0.length?B0[B0.length-1]:null,B=tail?B0.filter(p=>p.w>=tail.w-3):[];
        const steady=Math.max(0,...step(B)),head=after.filter(p=>p.w<=(after[0]?after[0].w+1.5:0)),across=tail&&head[0]?disp(tail,head[0]):0;
        const peak=Math.max(across,...step(head));
        Object.assign(R,{steady:+steady.toFixed(2),peak:+peak.toFixed(2),across:+across.toFixed(2),beforePaints:B.length});
        R.gap=tail&&head[0]?+(head[0].w-tail.w).toFixed(4):null;
        R.ok=reached&&B.length>=60&&head.length>=60&&peak<=2*steady&&d3>0}
      RST.push(R)}
    errors.push(...merr);await ctx.close()}
  const rstBad=RST.filter(r=>!r.ok),RK=k=>RST.filter(r=>r.kind===k);
  ok(`every animation that enters a frame or changes its stage, reached by PageDown with motion on (${RST.length} entries): ${RK('open').length} openings at rest (at 150 ms, largest ${Math.max(0,...RK('open').map(r=>r.d150||0)).toFixed(2)} px), `+
    `${RK('change').length} changes and ${RK('resume').length} resumes without a jump (the largest step of a paint in the first 1.5 s at most ${Math.max(0,...RK('change').concat(RK('resume')).map(r=>r.peak/r.steady)).toFixed(2)} times the largest of the 3 s before), `+
    `${RK('static').length} static stages unchanged from 1.1 s to 3 s or, a scripted play, settled by 4.5 s: ${RST.map(r=>r.at+' ('+r.kind+(r.d150!=null&&r.kind!=='change'&&r.kind!=='resume'?' '+r.d150.toFixed(1)+' px':'')+(r.peak!=null?' '+r.peak+'/'+r.steady+' px a paint':'')+(r.tween?' play, settled':'')+(r.atOnce?' at once':'')+')').join(', ')}`,
    RST.length>=30&&!rstBad.length,rstBad);
  /* 12. sub- and superscripts clear of the neighbouring lines (6.3's rule, as 7.1): every visible block that wraps and holds a sub or sup
     has a line-height of 1.1 × its font size or more, on every frame */
  const LHB=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,body=S.querySelector('.body')||S,k=S.getBoundingClientRect().width/1600;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==S;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      const blocks=[...new Set(marks.map(m=>{let q=m.parentElement;while(q&&q!==body&&getComputedStyle(q).display==='inline')q=q.parentElement;return q}))].filter(Boolean);
      return blocks.map(b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight),lines=Math.round(b.getBoundingClientRect().height/k/((lh||fs*1.2)));
        return {block:(b.id?'#'+b.id:'')+'<'+b.tagName.toLowerCase()+'.'+String(b.className).trim().split(/\s+/).join('.')+'>',fs,lh,ratio:lh==null?null:lh/fs,lines}}).filter(o=>o.lines>=2)},[x.s,x.f]);
    r.forEach(o=>LHB.push(Object.assign({at:x.sid+' f'+x.f},o)))}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.1-1e-9));
  ok(`every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more (${LHB.length} block-frames; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio||0)).toFixed(2):'-'})`,!lhBad.length,lhBad.slice(0,20));
  /* 13. ids, titles, templates, references, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['Gas pressure','A pushpin','The collapsing can','Predict now','Targets and words','Pressure is force on an area','Pressure from collisions','The collapsing can','Torricelli\'s barometer',
    'Units of pressure','The manometer','Gauge and absolute pressure','Pressure and altitude','One picture: what pushes, and what pushes back?','Warm-up','Gauge, absolute and altitude: I do, we do, you do',
    'Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 23 titles of plan section 5 (revision 2; the hook and launch without their role words)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine','t-words','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-concept wide',
    't-summary tfill','t-turn two','t-example','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  const REFS=['Reading §7.2','Reading §7.2.1 (an everyday push)','Reading §7.2 opener','Reading §7.2 Before you read','Reading §7.2 Vocabulary','Reading §7.2.1','Reading §7.2.1','Reading §7.2.1',
    'Reading §7.2.2','Reading §7.2.2','Reading §7.2.2','Reading §7.2.3','Reading §7.2.3','Reading §7.2 Review','Reading §7.2.1 to §7.2.3','Reading §7.2.1 to §7.2.3',
    'Objectives 7.2.1 to 7.2.3','Objective 7.2.1','Objective 7.2.2','Objective 7.2.3','Objectives 7.2.1 to 7.2.3','All objectives','Missions 7.2'];
  const tplBad=T.cls.map((c,i)=>{const have=c.split(/\s+/);return TPL[i].split(' ').every(k=>have.includes(k))?null:(i+1)+': '+c}).filter(Boolean);
  ok('the templates and footer references of plan section 5 (slides 6 to 13 t-concept wide; slide 16 t-example)',!tplBad.length&&eq(T.refs,REFS),{tplBad,refs:T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean)});
  const HOSTS=['s02-sim:pin','s03-sim:can','s06-sim:pin','s06-sim2:card','s07-sim:wall','s08-sim:can','s09-sim:baro','s11-sim:mano','s12-sim:gauge','s13-sim:baro','s14-sim:wall','s16-sim:gauge'];
  ok(`slides s01 to s23 (data-period 1 on slides 1 to 14, 2 on 15 to 23); the hosts ${HOSTS.join(', ')}`,eq(T.ids,Array.from({length:23},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((x,i)=>i<14?1:2))&&eq(T.hosts,HOSTS),{hosts:T.hosts,periods:T.periods});
  ok('eight checks on slides 6 to 13',T.checks.join()==='6,7,8,9,10,11,12,13',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===2);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides)`,T.checks.length===reg.checks&&T.n===23&&eq(reg.periods,[[1,14],[15,23]]),{checks:reg.checks,periods:reg.periods});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s14:[90],s15:[90],s16:[180],s18:[30,60,90],s19:[30,60,90],s20:[30,60,90],s21:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const w14=slideFR('s14').findIndex(r=>r.on.includes('s14-w')),w16=slideFR('s16').findIndex(r=>r.timer);
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 14's on its write step, slide 15's on frame 1, slide 16's after the you-do rows); every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s14 f'+w14)&&TMR.some(x=>x.at==='s15 f1')&&w16>slideFR('s16').findIndex(r=>r.on.includes('s16-ydt')),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem72-deck.json',{res,u2gas:UGV,u2raw:RG,arith:AR,plan10:P10.map(p=>({n:p[0],ok:p[1]})),numbers:NV,canvasNumbers:CN,canvasSentences:CSV,captions:CAPF,rest:RST,covers,stages:SQ,lineHeights:LHB,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem72 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
