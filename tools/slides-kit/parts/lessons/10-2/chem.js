// Chemistry audit of Lesson 10.2 as placed in the deck (brief 01 V2; plan section 10 items 1 to 7), in 10.1's pattern
// (parts/lessons/10-1/chem.js, copied and adapted). facts.js recomputes every fact from the lesson page's own data
// (unit10/lesson-10-2.html: window.LIVE's item bank, anticipation guide, glossary and worked examples; U2.U10's SPEC, NORMALS and PIER,
// read from its script) with its own decimal arithmetic. Here: on every frame that shows an animation, labels 36 px, shapes 60 px,
// nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room, the crop rule for labels, and the color code
// in the painter's record (item 3: every heat arrow --heat, every temperature and ΔT chip, thermometer, column and range bar --temp; no
// --e, --elec or --chem drawn; no object filled in --heat or --temp). Every meta() fact of facts.js STAGES on every placed instance (the
// heat arrows' direction against the sign of q among them); all 46 stages placed, in the plan's order, on the plan's 14 hosts. The page's
// U2.U10 data and U2.thermo run in its page; every value the lesson sheet prints and every number the slides print or draw, recomputed.
// The checks (item 4): wording as built, the letters B, C, B, A, C, A, B, C, B, A, C and Predict now C, A, B, the layouts, each option's
// feedback; each check frame alone with no answer, its answer frame next with the stem hidden; no answer picture before its answer frame;
// a prediction before every outcome it asks about. The rate slide's four review lines (item 5). The forbidden phrases in student text and
// notes (item 6), the ellipsis, the hyphen-minus as a minus sign, every sentence 14 words or fewer with numbers counted, every canvas
// sentence too; the Honors lines (molar heat capacity) only in the notes of slides 5 and 6. Slide 5's cognates and meanings against the
// glossary and the legend's five entries. The captions of B6 stage by stage. The notes of B10. Ids, titles, templates, references, hosts,
// periods, checks, minutes and timers against the plan and the registry (item 7); reduced motion: Back restoring exactly; motion on:
// slide 8's warm plays from rest to its end; no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the
// first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,near,agrees,NB}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9"(−+ΔÀ-ÿ])/).filter(Boolean);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL102);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts, the color code of
     its record, the panel margin, the crop rule), the visible text of the body, the caption rows and band lines, the cue, and each check
     card on the slide (shown, its stem shown, its answer line shown, its marked options, its option rows) */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.some(s=>s.contains(p)))continue;if(!vis(p))continue;
      t+=n.textContent+' '}return t.replace(/[\s\u00a0]+/g,' ').trim()};
    const rowText=e=>{const c=e.cloneNode(true);c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const cs=getComputedStyle(document.documentElement),cx=document.createElement('canvas').getContext('2d'),nm=s=>{cx.fillStyle='#000';cx.fillStyle=s;return cx.fillStyle},T={};
    ['heat','temp','e','elec','chem','card2'].forEach(k=>T[k]=nm(cs.getPropertyValue('--'+k).trim()));
    /* the color code (scratch-check.js's colors()): every recorded fill and stroke in a token's color belongs to that token's role, every
       role draws in its token (a chip's or a tube's --card2 inside aside), no object filled in --heat or --temp */
    const colors=c=>{const bad=[],want={heat:T.heat,temp:T.temp,e:T.e,elec:T.elec,chem:T.chem};
      for(const o of c.ops||[]){const s=o.style;for(const [k,v] of Object.entries(want))if(s===v&&o.role!==k)bad.push(`a ${o.op} in --${k} drawn for ${o.role}`);
        if(want[o.role]&&s!=='gradient'&&s!==want[o.role]&&s!==T.card2)bad.push(`a ${o.role} ${o.op} in ${s}`);
        if(o.role==='object'&&o.op.startsWith('fill')&&(s===T.heat||s===T.temp))bad.push('an object filled in '+s)}
      return {bad:[...new Set(bad)],roles:[...new Set((c.items||[]).filter(x=>want[x.role]).map(x=>x.k+' '+x.role))],ops:(c.ops||[]).length}};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],cks=[...S.el.querySelectorAll('.card.check[id$="-check"]')];
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{ops:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel102(h.id),colors:colors(cur),
            /* the crop rule for labels: every label of the picture lies wholly inside or wholly outside each sub-unit's clip; a clip edge
               through an em box that clears the glyphs is listed as em-box only (the brief's open question) */
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px '+(typeof SANS!=='undefined'?SANS:'sans-serif');const y=(l.y0+l.y1)/2;mc.textBaseline='middle';const q2=mc.measureText(l.text);
                return {x0:l.x0,x1:l.x1,y0:y-q2.actualBoundingBoxAscent,y1:y+q2.actualBoundingBoxDescent}};
              const cutB=(l,c)=>!(l.x0>=c.x0-.5&&l.x1<=c.x1+.5&&l.y0>=c.y0-.5&&l.y1<=c.y1+.5)&&!(l.x1<=c.x0+.5||l.x0>=c.x1-.5||l.y1<=c.y0+.5||l.y0>=c.y1-.5);
              U.forEach(u=>{const P=u._P||0,c={x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P};
              LB.forEach(l=>{if(!cutB(l,c)||(u.cut||[]).includes(l.text))return;const gl=glyph(l);(cutB(gl,c)?bad:em).push((u.label||'?')+' cuts "'+l.text+'"')})});
              return {n:U.length,labels:LB.length,bad,em}})()}});
        const rows=[...S.el.querySelectorAll('.caprow, .band .line')].filter(vis).map(rowText);
        const on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        const C=cks.map(c=>({id:c.id.replace(/-check$/,''),shown:vis(c),q:vis(c.querySelector('.q')),ans:vis(c.querySelector('.ans')),marked:[...c.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className),
          tops:vis(c)?[...new Set([...c.querySelectorAll('.opt')].map(o=>Math.round(o.getBoundingClientRect().top)))].length:0}));
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:vtext(body,cks),rows,cue:document.getElementById('cue').textContent,checks:C})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b,.wl').forEach(e=>e.append(' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  /* the student text as blocks (each its own sentences), for the stricter sentence count */
  const BL=await page.evaluate(()=>Deck.slides.map(S=>{const out=[];S.el.querySelectorAll('p,li,td,th,h2,.caprow,.line,.opt>span,.anlt').forEach(e=>{if(e.closest('.notes,svg,script'))return;
    if(e.querySelector('p,li,td'))return;const c=e.cloneNode(true);c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('span,b').forEach(x=>x.append(' '));c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
    out.push(c.textContent.replace(/[\s\u00a0]+/g,' ').trim())});S.el.querySelectorAll('[data-fb]').forEach(e=>out.push(e.dataset.fb.replace(/[\s\u00a0]+/g,' ')));return out.filter(Boolean)}));
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];
  const has=(sid,t)=>DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||canvasOfSlide(sid).map(nb).some(x=>x.includes(nb(t)));

  /* 1. every frame that shows an animation: the floors, the margin, the crop rule, the room, the color code */
  let frames=0;const covers=[],AT={},roles={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&c.shapes===0))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room)+' '+JSON.stringify(c.R));if(v.crop.bad.length)bad.push(...v.crop.bad);if(v.colors.bad.length||!v.colors.ops)bad.push(...v.colors.bad,'ops '+v.colors.ops);
      roles[v.sim]=[...new Set((roles[v.sim]||[]).concat(v.colors.roles))];
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels, inside its room (${c.room||'-'} ${(c.R||[]).join('x')}), the color code in its ${v.colors.ops} fills and strokes (${v.colors.roles.join(', ')||'neutral only'})`,!bad.length,bad)}}
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`the crop rule for labels: no sub-unit clip cuts a label's glyphs on any frame; clip edges through an em box only, the glyphs clear (the brief's open question, not redrawn): ${EMO.length?EMO.join('; '):'none'}`,true,EMO);
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch or a check (${covers.join(', ')})`,frames>=70&&!coverEmpty.length,coverEmpty);
  const allRoles=[].concat(...Object.values(roles));
  ok(`the color code by animation (plan section 3): ${Object.entries(roles).map(([k,v])=>k+': '+v.join(', ')).join('; ')}; heat and temperature drawn, thermal, electrical and chemical energy not drawn in 10.2`,
    ['heat','temp'].every(r=>allRoles.some(x=>x.endsWith(' '+r)))&&!allRoles.some(x=>/ (e|elec|chem)$/.test(x)),roles);
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  /* a stage set under a covering card (cline table under slide 11's rule card, plan section 5) counts as set, not shown */
  const SETS=await page.evaluate(()=>{const o=[];Deck.slides.forEach(S=>S.frames.forEach((fr,f)=>(fr.stage||[]).forEach(x=>{const h=document.getElementById(x.sim);o.push({sid:S.id,f,host:x.sim,sim:h&&h.dataset.sim,st:x.s})})));return o});
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  const unset=F.STAGES.filter(([sim,st])=>!SETS.some(p=>p.sim===sim&&p.st===st)).map(([sim,st])=>sim+' '+st);
  const nst=new Set(F.STAGES.map(([sim,st])=>sim+' '+st)).size;
  ok(`placed stages: ${placed.length} shown instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${nst} stages of section 4; set but never shown alone: ${unplaced.join(', ')||'none'} (cline table: under slide 11's rule card, as plan section 5 places it; its line and four metals show on every later frame); not set: ${unset.join(', ')||'none'}`,
    !unset.length&&nst===46&&eq(unplaced,['cline table']),{unplaced,unset});
  const SEQ={'s02-sim':['still','heat','later'],'s03-sim':['highs','ranges'],'s06-sim':['still','rise','rank'],'s07-sim':['still','hands'],'s08-sim':['still','warm','mass','al'],
    's09-sim':['soup/still','soup','r4','r4/ans'],'s10-sim':['ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],'s11-sim':['we4/still','we4','r6','r6/ans'],'s12-sim':['three'],
    's14-sim':['r7','r7/ans','half'],'s15-sim':['three/still','three'],'s16-sim':['ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],'s17-sim':['ranges','four','pier'],'s18-sim':['day/still','day','night','factors']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's 14 (${HOSTS.join(', ')}); slides 1, 4, 5, 13 and 19 to 25 have no picture`,eq(HOSTS,['s02-sim:pans','s03-sim:cities','s06-sim:sameheat','s07-sim:benches','s08-sim:bench','s09-sim:bench',
    's10-sim:bench','s11-sim:cline','s12-sim:sameheat','s14-sim:cline','s15-sim:sameheat','s16-sim:solve','s17-sim:cities','s18-sim:sun']),HOSTS);

  /* 3. the numbers: the page's own data and arithmetic in its page, against facts.js; the lesson sheet's printed values; every number on the
     slides */
  const rp=await browser.newPage();await rp.goto('file://'+F.PAGE);await rp.waitForFunction(()=>window.U2&&U2.U10&&U2.thermo&&U2.U10.PIER,null,{timeout:20000});
  const PD=await rp.evaluate(()=>{const S=U2.U10.SPEC,T=U2.thermo;return {spec:Object.fromEntries(['water','ethanol','air','aluminum','iron','copper','gold'].map(k=>[k,S[k].c])),
    normals:U2.U10.NORMALS.map(n=>({k:n.k,name:n.name,hi:n.max,lo:n.min,range:n.range,set:n.note})),pier:{days:U2.U10.PIER.days,water:U2.U10.PIER.water,air:U2.U10.PIER.air},
    q:[T.q(200,4.184,20),T.q(400,4.184,20),T.q(200,0.897,20),T.q(50.0,4.184,10.0),T.q(800,4.184,64),T.q(250.0,4.184,-40.0),T.q(502,0.449,225.0)],
    c:[T.cFrom(6640,348,43.6-22.4),T.cFrom(897,100.0,10.0),T.cFrom(1430,217,39.1-24.5)],dT:[...['water','ethanol','aluminum','iron','copper','gold'].map(k=>T.dTFrom(1000,100,S[k].c)),T.dTFrom(250.0,50.0,0.129),T.dTFrom(359,20.0,0.897)],
    m:[T.mFrom(10000,4.184,5.0),T.mFrom(770,0.385,10.0)]}});await rp.close();
  const mine={q:[F.BENCH.warm,F.BENCH.mass,F.BENCH.al,F.R4.q,F.WE.we1,F.WE.we2,F.WE.we3],c:[F.WE.we4,F.R6,F.WE.we5],dT:[...F.SH.map(s=>s.dT),F.WE.we8,F.R12.dT],m:[F.WE.we9,F.R8.m]};
  const agreeT=['q','c','dT','m'].every(k=>PD[k].every((v,i)=>near(v,mine[k][i],1e-9*Math.max(1,Math.abs(v)))));
  ok(`the page's U2.U10 data, run in its page, agree with facts.js (SPEC ${Object.entries(PD.spec).map(([k,v])=>k+' '+v).join(', ')}; NORMALS ${PD.normals.map(n=>n.name+' '+n.lo+' to '+n.hi).join(', ')}; PIER seven days of water and air)`,
    eq(PD.spec,F.SHEET.spec)&&eq(PD.normals,F.PAGE_NORMALS)&&eq(PD.pier,F.SHEET.pier),PD);
  ok(`the page's U2.thermo arithmetic agrees with facts.js (q ×7, cFrom ×3, dTFrom ×8, mFrom ×2)`,agreeT,{PD,mine});
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every value the lesson sheet prints agrees with facts.js (${AR.length} values)`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const C=F.C,W=F.WE,fx=F.fx;
  const NUM=[
    ['s02','100 g of water and 100 g of iron nails. Same pans, same burners.',true],
    ['s03','Average afternoon highs: Galveston 78.8 °F, El Paso 78.6 °F.',F.RANGES[0].hi===78.8&&F.RANGES[2].hi===78.6],["s03","El Paso's day swings 24.8 °F. Galveston's swings only 13.0 °F.",agrees(F.RANGES[2].range,'24.8')&&agrees(F.RANGES[0].range,'13.0')],
    ['s03','65.8 °F',F.RANGES[0].lo===65.8],['s03','53.8 °F',F.RANGES[2].lo===53.8],
    ['s04','The same heat goes into 100 g of water and 100 g of copper.',true],
    ['s06','1,000 J goes into 100.0 g of each substance.',true],['s06','Water rises 2.39 °C. Gold rises 77.5 °C.',agrees(F.SH[0].dT,'2.39')&&agrees(F.SH[5].dT,'77.5')],
    ...F.SH.map(s=>['s06',s.txt.replace(NB,' '),true]),...F.SH.map(s=>['s06',fx(s.c,3),true]),['s06',"Gold's 0.129 J/(g·°C) is smallest",C.gold===0.129],["s06","Water's is 4.184 J/(g·°C). Most metals' are below 1.",C.water===4.184&&C.aluminum<1],
    ['s08','200 g of water sits on a hot plate at 20 °C.',true],['s08','q = 200 g × 4.184 J/(g·°C) × 20 °C = 16,736 J',agrees(F.BENCH.warm,'16736')],['s08','Twice the mass takes twice the heat: 33,472 J.',agrees(F.BENCH.mass,'33472')],
    ['s08','Aluminum absorbs 3,588 J: about a fifth as much.',agrees(F.BENCH.al,'3588')],['s08','0.897 ÷ 4.184 is about 0.21: about a fifth.',agrees(C.aluminum/C.water,'0.21')],['s08','q = +16,736 J',true],['s08','q = +33,472 J',true],['s08','q = +3,588 J',true],
    ['s09','A pot of soup cools from 90 °C to 30 °C.',true],['s09','ΔT = 30 − 90 = −60 °C, so q is negative.',30-90===-60],['s09','50.0 g of water warms from 20.0 °C to 30.0 °C.',true],
    ['s09','6,276 J',agrees(F.R4.final,'6276')],['s09','119.5 J',agrees(F.R4.div,'119.5')],['s09','50.0 × 4.184 × 10.0 = 2,092 J.',agrees(F.R4.q,'2092')],['s09','ΔT = +10.0 °C, so q = +2,092 J: heat absorbed.',agrees(F.R4.q,'2092')],
    ['s10','ΔT = 85 − 21 = 64 °C',85-21===64],['s10','= +214,221 J, about 214 kJ',agrees(W.we1,'214221')&&agrees(W.we1/1000,'214')],['s10','ΔT = 45.0 − 85.0 = −40.0 °C',agrees(45.0-85.0,'-40.0')],
    ['s10','q = 250.0 × 4.184 × (−40.0) = −41,840 J',agrees(W.we2,'-41840')],['s10','= −41.8 kJ: the coffee released heat.',agrees(W.we2/1000,'-41.8')],['s10','ΔT = 250.0 − 25.0 = 225.0 °C',agrees(250.0-25.0,'225.0')],
    ['s10','q = 502 × 0.449 × 225.0 = 50,715 J = 50.7 kJ',agrees(W.we3,'50715')&&agrees(W.we3/1000,'50.7')],['s10','q = +50.7 kJ',true],['s10','q = −41.8 kJ',true],['s10','q = +214,221 J',true],
    ['s11','A 348 g piece of metal absorbs 6.64 kJ. It warms from 22.4 °C to 43.6 °C.',true],['s11','q = 6.64 kJ = 6,640 J',true],['s11','ΔT = 43.6 − 22.4 = 21.2 °C',agrees(W.we4dT,'21.2')],
    ['s11','c = 6,640 J ÷ (348 g × 21.2 °C)',true],['s11','c = 0.900 J/(g·°C)',agrees(W.we4,'0.900')],['s11','0.900 lies closest to aluminum, 0.897.',F.closest(W.we4)==='aluminum'],
    ['s11','c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C).',agrees(F.R6,'0.897')],["s11","0.897 is aluminum's value.",F.closest(F.R6)==='aluminum'],
    ['s12','+2.39 °C',true],['s12','+11.1 °C',true],['s12','+26.0 °C',true],
    ['s13','ΔT = 30 − 90 = −60 °C, so q is negative.',true],['s13','Aluminum, 0.897: the closest value.',F.closest(0.900)==='aluminum'],
    ['s14',"0.44 lands just below iron's 0.449.",F.closest(0.44)==='iron'&&0.44<C.iron],
    ['s15','water: 1,000 ÷ 418.4 = 2.39 °C',agrees(W.we7mc[0],'418.4')&&agrees(W.we7[0],'2.39')],['s15','aluminum: 1,000 ÷ 89.7 = 11.1 °C',agrees(W.we7mc[1],'89.7')&&agrees(W.we7[1],'11.1')],
    ['s15','copper: 1,000 ÷ 38.5 = 26.0 °C',agrees(W.we7mc[2],'38.5')&&agrees(W.we7[2],'26.0')],['s15','ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C. Final: 45.0 °C.',agrees(F.R12.dT,'20.0')&&agrees(F.R12.final,'45.0')],
    ['s15','29.3 °C',agrees(25.0+F.R12.water,'29.3')],['s15','m = 770 ÷ (0.385 × 10.0) = 200 g.',agrees(F.R8.m,'200')],['s15','2,965 g',agrees(F.R8.mul,'2965')],['s15','18.4 g',agrees(F.R8.water,'18.4')],
    ['s16','ΔT = 39.1 − 24.5 = 14.6 °C',agrees(W.we5dT,'14.6')],['s16','c = 1,430 J ÷ (217 g × 14.6 °C)',true],['s16','c = 0.451 J/(g·°C): closest to iron, 0.449',agrees(W.we5,'0.451')&&F.closest(W.we5)==='iron'],
    ['s16','ΔT = 250.0 ÷ 6.45 = 38.8 °C',agrees(W.we8mc,'6.45')&&agrees(W.we8,'38.8')],['s16','m = 10,000 ÷ (4.184 × 5.0) = 478 g',agrees(W.we9,'478')],
    ['s17',"Galveston's daily range, 13.0 °F, is the smallest.",F.RANGES.every(r=>r.range>=F.RANGES[0].range)],["s17","Amarillo's high, 72.5 °F, is the lowest.",F.RANGES[3].hi===72.5],
    ['s17','At Pier 21, the water changed 0.8 to 1.9 °C a day.',agrees(F.PIER_W[0],'0.8')&&agrees(F.PIER_W[1],'1.9')],['s17','The air changed 3.1 to 6.0 °C.',agrees(F.PIER_A[0],'3.1')&&agrees(F.PIER_A[1],'6.0')],
    ["s17","It is more than four times air's, 1.007 J/(g·°C).",C.water/C.air>4],['s17','19.9 °F',agrees(F.RANGES[1].range,'19.9')],['s17','27.6 °F',agrees(F.RANGES[3].range,'27.6')],
    ['s20','ΔT = final − initial = 35.0 − 60.0 = −25.0 °C.',agrees(35.0-60.0,'-25.0')],['s21','With q = 64,600 J and m = 1,200 g, c = 0.897 J/(g·°C).',agrees(64600/(1200*60.0),'0.897')],
    ['s23','1,000 J warms 100 g of water by 2.39 °C, copper by 26.0 °C.',agrees(F.SH[0].dT,'2.39')&&agrees(F.SH[4].dT,'26.0')],["s23","Water's specific heat is large: 4.184 J/(g·°C).",C.water===4.184]];
  const NV=NUM.map(([sid,t,v])=>({sid,t,v:!!v,seen:has(sid,t)}));
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));

  /* 4. the checks (item 4): wording as built (plan section 5, cut to the 35-word budget where the report says), letters, layouts */
  const CQ=await page.evaluate(()=>{const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* as built: [stem, options, layout, right letter, answer line, feedback] */
  const BUILT={s06:['Same heat goes into 100 g each of water, iron and gold. Which warms the most?',['Water: its specific heat is largest.','Gold: its specific heat is smallest.','Iron: it conducts heat well.'],'col','B','Each degree costs gold the least energy.',
      ['A large specific heat makes each degree cost more. Water warms least.',"Correct. Gold's 0.129 J/(g·°C) is smallest, so each degree costs it least.",'Conducting heat is a different property. The smaller c gives the larger ΔT.']],
    s07:['In the shade, a metal bench feels colder than a wooden one. Why?',['Metal is colder: small specific heat.','Metal is colder: it holds cold better.','Both match the air; metal draws heat faster.'],'col','C','Both match the air. Metal takes heat from your hand faster.',
      ['Specific heat tells how much energy a degree costs, not how hot.','Cold is not a substance that can be held. Both match the air.','Correct. Both sat in the same air. Metal draws heat from your skin faster.']],
    s08:['200 g of water warms from 20 °C to 40 °C. What happens to q if 200 g of aluminum does the same?',['It stays the same.','About a fifth as large.','About five times as large.'],'col','B','0.897 ÷ 4.184 is about 0.21: about a fifth.',
      ["q depends on the substance too. Aluminum's c is about a fifth of water's.",'Correct. q is proportional to c, and 0.897 ÷ 4.184 is about 0.21.',"That has the ratio upside down. Aluminum's c is smaller, so q is smaller."]],
    s09a:['A pot of soup cools from 90 °C to 30 °C. What is true of q for the soup?',['Negative: the soup released heat.','Positive: it changed by 60 degrees.','Zero: the soup is still liquid.'],'col','A','ΔT = 30 − 90 = −60 °C, so q is negative.',
      ['Correct. ΔT = 30 − 90 = −60 °C. So q is negative: heat left the soup.','ΔT is final minus initial, −60 °C here. Falling temperature gives negative q.','The temperature changed, so heat flowed. q is zero only if ΔT is zero.']],
    s09b:['How much heat does 50.0 g of water absorb? It warms from 20.0 °C to 30.0 °C.',['6,276 J','−2,092 J','2,092 J','119.5 J'],'row','C','50.0 × 4.184 × 10.0 = 2,092 J.',
      ['That uses the final temperature, 30.0 °C, as ΔT. ΔT = 10.0 °C.','The water warmed, so it absorbed heat and q is positive.','Correct. 50.0 × 4.184 × 10.0 = 2,092 J, or 2.09 kJ.','That divides by the specific heat. q = m × c × ΔT: multiply.']],
    s11:['A 100.0 g metal sample absorbs 897 J as it warms by 10.0 °C. Which metal is it most likely to be?',['Aluminum (0.897)','Iron (0.449)','Copper (0.385)','Gold (0.129)'],'2x2','A','c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C).',
      ["Correct. c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C), aluminum's value.","Iron's c is 0.449. This sample's c is 897 ÷ 1,000 = 0.897.","Copper's c is 0.385. This sample's c is 0.897.","Gold's c is 0.129. This sample's c is 0.897."]],
    s14:['A student measures c = 0.44 J/(g·°C) for a metal. What is the best conclusion?',['A new metal: no value matches.','Probably iron, with some heat lost or an alloy.','Copper: 0.44 rounds to 0.4, like 0.385.'],'col','B',"0.44 is nearest iron's 0.449.",
      ['Measured values rarely match a table exactly. Name the closest metal.',"Correct. 0.44 is nearest iron's 0.449. Lost heat or an alloy can explain the gap.","0.44 is much closer to iron's 0.449 than to copper's 0.385."]],
    s15a:['A 20.0 g aluminum spoon at 25.0 °C absorbs 359 J. What is its final temperature?',['20.0 °C','29.3 °C','45.0 °C','5.0 °C'],'row','C','ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C. Final: 45.0 °C.',
      ['That is the temperature change. Add it to the starting 25.0 °C.',"That uses water's specific heat. Use aluminum's, 0.897 J/(g·°C).",'Correct. ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C. 25.0 + 20.0 = 45.0 °C.','That subtracts the change. The spoon absorbed heat, so it warmed.']],
    s15b:['What mass of copper warms by 10.0 °C when it absorbs 770 J?',['2,965 g','200 g','18.4 g','0.200 g'],'row','B','m = 770 ÷ (0.385 × 10.0) = 200 g.',
      ['That multiplies. m = q ÷ (c × ΔT): divide.','Correct. m = 770 ÷ (0.385 × 10.0) = 200 g.',"That uses water's specific heat. Use copper's, 0.385 J/(g·°C).",'That is a thousand times too small. With q in joules, m is in grams.']],
    s17a:["Which data best show that the Gulf steadies Galveston's temperature?",["Galveston's daily range, 13.0 °F, is the smallest.","Galveston's high, 78.8 °F, almost equals El Paso's.","Amarillo's high, 72.5 °F, is the lowest."],'col','A','Galveston swings far less from day to night.',
      ["Correct. Its high nearly equals El Paso's, yet it swings far less.",'Equal highs say nothing about steadiness. The nights differ, so the ranges do.',"That compares highs, not ranges. Amarillo's range, 27.6 °F, is the largest."]],
    s17b:['At Pier 21, the water changed 0.8 to 1.9 °C a day. The air changed 3.1 to 6.0 °C. Why the difference?',['Water gets less sunlight.',"Water's specific heat is smaller than air's.","Water's large specific heat, and mixing."],'col','C','Each degree costs water more energy, and the water mixes.',
      ['Sunlight passes through the air and is mostly absorbed by the water.',"Water's 4.184 J/(g·°C) is about four times air's 1.007.",'Correct. Each degree costs water more energy, and moving water spreads it deep.']]};
  const PN={'s04-q1':['The same heat goes into 100 g of water and 100 g of copper. Which warms more?',['Both warm the same.','The water.','The copper.'],'row'],
    's04-q2':['An object cools down. What is true of q, the heat, for the object?',['It is negative: the object released heat.','It is positive: its temperature changed.','It is zero: nothing was added.'],'col'],
    's04-q3':['Why do coastal nights stay warmer than desert nights?',["Water's specific heat alone.","Water's specific heat, plus dry air, clear skies and height.",'Desert ground has a larger specific heat.'],'col']};
  const CKF={};FR.forEach(x=>x.checks.forEach(c=>{if(c.shown&&!CKF[c.id])CKF[c.id]={f:x.f,tops:c.tops,sid:x.sid}}));
  const CQbad=[];
  Object.entries(BUILT).forEach(([id,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===id+'-check');const ri='ABCD'.indexOf(Rt),n=o.length,tops=(CKF[id]||{}).tops;
    if(!c||nb(c.q)!==nb(q)||!eq(c.opts.map(nb),o.map(nb))||!eq(c.fb.map(nb),fb.map(nb))||!/^Correct\./.test(c.fb[ri])||c.fb.some((f,i)=>i!==ri&&/^Correct/.test(f))||nb(c.ans)!==nb(Rt+'. '+a)||c.lay!==lay||
      (lay==='row'?tops!==1:lay==='2x2'?tops!==2:tops!==n)||!eq(c.letters,'ABCD'.slice(0,n).split(''))||c.mode==='pick'||c.fbPx<34)CQbad.push({id,got:c,tops,want:{q,o,lay,ans:Rt+'. '+a,fb}})});
  Object.entries(PN).forEach(([id,[q,o,lay]])=>{const c=CQ.find(x=>x.id===id);if(!c||nb(c.q)!==nb(q)||!eq(c.opts,o)||c.lay!==lay||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>F.words(s)<=14))&&sents(c.q).every(s=>F.words(s)<=14)&&c.opts.every(o=>F.words(o)<=14));
  const W35=CQ.filter(c=>/-check$/.test(c.id)).map(c=>({id:c.id,check:words(c.q)+c.opts.reduce((a,o)=>a+words(o),0),answer:c.opts.reduce((a,o)=>a+words(o),0)+words(c.ans)}));
  const conceptual=['s06','s07','s08','s09a','s14','s17a','s17b'],numeric=['s09b','s11','s15a','s15b'];
  ok(`the eleven checks and the three Predict now questions as built (plan section 5; cuts for the 35-word budget as the report lists): stem, options (three for a conceptual check, four for a numeric one), answer line, one feedback line per option ("Correct." on the right one, 34 px or more, sentences of 14 words or fewer, numbers counted), layouts (stacked; slides 9 and 15's numbers in one row; slide 11's metals 2 x 2; never 2 + 1); Predict now in pick mode with no right option; words on the check and answer frames ${W35.map(w=>w.id.replace(/-check$/,'')+' '+w.check+'/'+w.answer).join(', ')}`,
    CQ.length===14&&!CQbad.length&&fbw&&W35.every(w=>w.check<=35&&w.answer<=35)&&conceptual.every(k=>BUILT[k][1].length===3)&&numeric.every(k=>BUILT[k][1].length===4),CQbad);
  const RIGHT={s06:'B',s07:'C',s08:'B',s09a:'A',s09b:'C',s11:'A',s14:'B',s15a:'C',s15b:'B',s17a:'A',s17b:'C'};
  const LT=Object.entries(RIGHT).map(([id,Lt])=>{const c=CQ.find(x=>x.id===id+'-check')||{right:[]};return {id,L:Lt,right:c.right}});
  const seqL=LT.map(x=>x.right.join(''));
  ok(`the right letters as built (B3): ${seqL.join(', ')} (slides 6, 7, 8, 9, 9, 11, 14, 15, 15, 17, 17: B, C, B, A, C, A, B, C, B, A, C; A 3, B 4, C 4), data-ok on that option only; no letter twice in a row`,
    seqL.join(', ')==='B, C, B, A, C, A, B, C, B, A, C'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L)&&seqL.every((l,i)=>!i||l!==seqL[i-1]),LT);
  /* Predict now's answers C, A, B: given on slide 23 only (B4) */
  const PA=[['C','The copper.','1,000 J warms 100 g of water by 2.39 °C, copper by 26.0 °C.'],['A','It is negative: the object released heat.','ΔT is negative when the temperature falls, so q is negative.'],
    ['B',"Water's specific heat, plus dry air, clear skies and height.",'It is one reason. The normals cannot separate the reasons.']];
  const s23=slideFR('s23'),paF=PA.map(([l,o,r])=>s23.findIndex(x=>x.text.includes(r)&&x.text.includes(o)));
  ok(`Predict now's answers C, A, B return on slide 23 one per frame (frames ${paF.join(', ')}), each with its option, its reason line and "Hands up if you predicted this."; slide 4 gives no answer`,
    paF.every((f,i)=>f===i)&&PA.every((p,i)=>s23[paF[i]].text.includes('Hands up if you predicted this.')&&!PA.some((q,j)=>j!==i&&s23[paF[i]].text.includes(q[2])))&&!PA.some(([,,r])=>DT[3].includes(r)),{paF});
  /* each check alone; no answer before its answer frame; the answer frame next, the stem hidden */
  const CK={s06:/Gold rises|77\.5|least energy|Specific heat \(c\)/,s07:/air temperature|Both match the air|faster/,s08:/3,588|a fifth/,s09a:/−60|negative|released/,s09b:/2,092|\+10\.0/,
    s11:/c = 0\.897|897 ÷|aluminum's value/,s14:/probably iron|just below iron|nearest iron/,s15a:/45\.0|Final:/,s15b:/200 g|770 ÷/,s17a:/smallest|swings far less/,s17b:/large specific heat|more energy|mixes/};
  for(const [id,pre] of Object.entries(CK)){const sid=id.slice(0,3),R=slideFR(sid),ch=r=>r.checks.find(c=>c.id===id)||{},qf=R.findIndex(r=>ch(r).shown),af=R.findIndex(r=>ch(r).ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:'',checks:[]},A=R[af]||{hosts:[],checks:[]};
    ok(`slide ${sn(sid)} check ${id} frame ${qf}: the check alone, no animation shown, the answer line hidden, no option marked, no answer outside the card`,
      qf>=0&&!shownH(Q).length&&!ch(Q).ans&&!(ch(Q).marked||[]).length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),c:ch(Q),text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} check ${id} answer frame ${af}: next after the check; the answer line shown, the stem hidden, option ${RIGHT[id]} marked right and no other, no animation shown; the cue reads "answer" before it`,
      af===qf+1&&ch(A).ans&&!ch(A).q&&ch(A).marked.length===1&&ch(A).marked[0].includes('right')&&ch(A).marked[0].startsWith(id+'-'+RIGHT[id].toLowerCase())&&!shownH(A).length&&/answer/.test(Q.cue),{af,qf,c:ch(A),cue:Q.cue});
    const bf=R.slice(0,qf).filter(b=>pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)} check ${id}: no frame before it shows its answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  /* the answer pictures and cards only from their answer frame on (plan section 10 item 4) */
  const FIRST=(sid,id,st)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&h.stage===st});
  const ansF=id=>slideFR(id.slice(0,3)).findIndex(r=>(r.checks.find(c=>c.id===id)||{}).ans),firstOn=(sid,id)=>slideFR(sid).findIndex(x=>x.on.includes(id));
  const AP=[['s06','the rule card',firstOn('s06','s06-rule')],['s06','rise',FIRST('s06','s06-sim','rise')],['s07','the rule card',firstOn('s07','s07-rule')],['s07','hands',FIRST('s07','s07-sim','hands')],
    ['s07','the thermal conductivity card',firstOn('s07','s07-c1')],['s08','al',FIRST('s08','s08-sim','al')],['s09a','the rule card',firstOn('s09','s09-rule')],['s09a','soup',FIRST('s09','s09-sim','soup')],
    ['s09b','r4/ans',FIRST('s09','s09-sim','r4/ans')],['s11','r6/ans',FIRST('s11','s11-sim','r6/ans')],['s14','the rule card',firstOn('s14','s14-rule')],['s14','r7/ans',FIRST('s14','s14-sim','r7/ans')],
    ['s14','half',FIRST('s14','s14-sim','half')],['s17b','the rule card',firstOn('s17','s17-rule')]];
  const APV=AP.map(([id,what,f])=>({id,what,first:f,answer:ansF(id),ok:f>ansF(id)&&ansF(id)>=0}));
  ok(`no answer picture or card before its answer frame, each answer picture on its own frame after it: ${APV.map(a=>a.id+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));
  /* the unknowns: no heat arrow and no ΔT chip where q is the unknown (bench r4, ido, wedo, youdo, still): facts STAGES; the "?" chips */

  /* 5. a prediction before every outcome it asks about: [slide, prompt, host, outcome stage, answer line, words no frame up to the prompt
     may show, cue words] */
  const PR=[['s02','Both burners are set the same way. Which pan gets hot first?','s02-sim','later','The iron gets hot first.',['hot first','warming slowly'],/hot first|slowly/i],
    ['s03','Almost the same afternoons. Are their nights the same too?','s03-sim','ranges',"El Paso's day swings 24.8 °F. Galveston's swings only 13.0 °F.",['24.8','53.8','65.8','13.0 °F'],/24\.8|13\.0|swing/i],
    ['s08','It warms to 40 °C. What sets how much heat it absorbs?','s08-sim','warm','q = 200 g × 4.184 J/(g·°C) × 20 °C = 16,736 J',['16,736'],/16,736/],
    ['s08','Double the mass to 400 g. What happens to q?','s08-sim','mass','Twice the mass takes twice the heat: 33,472 J.',['33,472','twice the heat'],/33,472|twice the heat/i],
    ['s17','Houston is inland. Amarillo is high and dry. Bigger swings or smaller?','s17-sim','four','Average daily ranges, NOAA 1991–2020 normals, for four Texas cities.',['19.9','27.6','60.5','44.9'],/19\.9|27\.6|bigger|smaller/i],
    ['s17','At Pier 21, which changes more in a day: the water or the air?','s17-sim','pier','August 5 to 11, 2024: the water changed far less than the air.',['0.8 to 1.9','3.1 to 6.0'],/far less|0\.8|3\.1/i],
    ['s18','Which one warms more by afternoon?','s18-sim','day','Sunlight reaches deep into the Gulf, and waves mix it.',['warms far less','warms far more','top few inches'],/warms far|few inches|mix/i],
    ['s18','After sunset, which one cools faster?','s18-sim','night','The ground cools quickly. The Gulf cools slowly.',['cools slowly','cools quickly'],/cools/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),af=R.findIndex(r=>r.text.includes(a)),hs=r=>(r.hosts.find(h=>h.id===host)||{}),
      sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host} ${st} (frame ${sf}) and its answer "${a}" (frame ${af}); its frame shows ${hs(v).shown?hs(v).stage:'no '+host}, none of ${JSON.stringify(forb)}, and no earlier frame shows them`,
      pf>=0&&sf>pf&&af>pf&&!(hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length,{hit,earlier,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': '+x.c))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);

  /* 6. forbidden in student text and notes (item 6): "holds cold" and "cold flows" unless negated or a quoted wrong idea (a check's wrong
     option, in quotes, or an answer note's wrong option); "contains heat"; "Table 5.1"; "°K"; the ellipsis; a hyphen-minus as a minus sign;
     the Honors lines only in the notes of slides 5 and 6 (slide 1's notes may name the term as left out) */
  const wrongOpts=CQ.flatMap(c=>c.opts.filter((o,i)=>!/-check$/.test(c.id)||c.letters[i]!==c.right[0])).map(o=>o.toLowerCase().replace(/[.?!]$/,'').replace(/^the /,''));
  const allText=DT.map((t,i)=>({i,w:'text',t})).concat(NT.map((n,i)=>({i,w:'notes',t:n.aside+' '+n.frames.join(' ')})));
  const NEG=/\b(no|not|never|nothing|none|n't|does not|is not|cannot)\b/i;
  const offend=rx=>{const bad=[];for(const x of allText){for(const s of sents(x.t)){if(!rx.test(s))continue;if(NEG.test(s)||/\?$/.test(s))continue;if(/"[^"]*$|^[^"]*"/.test(s)||/"[^"]+"/.test(s)&&rx.test((s.match(/"[^"]+"/g)||[]).join(' ')))continue;
    const ls=s.toLowerCase();if(wrongOpts.some(o=>ls.includes(o)))continue;bad.push('slide '+(x.i+1)+' '+x.w+': '+s.slice(0,160))}}return [...new Set(bad)]};
  const holds=offend(/\bholds? cold\b/i),cold=offend(/\bcold (flows?|moves|goes|pours)\b/i);
  const contains=allText.filter(x=>/\bcontains? heat\b/i.test(x.t)).map(x=>'slide '+(x.i+1)+' '+x.w),t51=allText.filter(x=>/Table 5\.1/.test(x.t)).map(x=>'slide '+(x.i+1)+' '+x.w);
  const degK=allText.filter(x=>/°\s*K\b/.test(x.t)).map(x=>'slide '+(x.i+1)+' '+x.w);
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const cBad=canvasT.filter(x=>/contains heat|cold flows|holds cold|Table 5\.1|°K/i.test(x.t));
  ok(`no "holds cold" (${holds.length}) or "cold flows" (${cold.length}) except negated or as a quoted wrong idea, no "contains heat" (${contains.length}), no "Table 5.1" (${t51.length}), no "°K" (${degK.length}), in the slides' text, feedback and notes or on any canvas (${canvasT.length} texts)`,
    !holds.length&&!cold.length&&!contains.length&&!t51.length&&!degK.length&&!cBad.length,{holds,cold,contains,t51,degK,cBad});
  const ELL=/…|\.\.\./;const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean);
  ok('no ellipsis in any slide text, feedback line, canvas text, zoom unit or note',!DT.some(t=>ELL.test(t))&&!canvasT.some(x=>ELL.test(x.t))&&!noteEll.length,{noteEll});
  const HY=/(^|[\s(=×÷:;,])-\s?\d|\d\s-\s\d|=\s-/;
  const hy=allText.filter(x=>HY.test(x.t.replace(/\d{4}–\d{4}/g,''))).map(x=>'slide '+(x.i+1)+' '+x.w+': '+(x.t.match(new RegExp('.{0,30}('+HY.source+').{0,20}'))||[''])[0]);
  ok(`no hyphen-minus as a minus sign in any number or equation (slides, feedback, notes, canvas): every minus is U+2212`,!hy.length&&!canvasT.some(x=>HY.test(x.t)),hy);
  const hon=allText.filter(x=>/J\/\(mol·°C\)|capacidad calorífica molar/.test(x.t)).map(x=>(x.i+1)+' '+x.w),hon2=allText.filter(x=>/molar heat capacity/i.test(x.t)).map(x=>(x.i+1)+' '+x.w);
  ok(`the Honors lines (molar heat capacity, J/(mol·°C), capacidad calorífica molar) only in the notes of slides 5 and 6 (found: ${hon.join(', ')}); the term named as left out in slide 1's notes (${hon2.join(', ')}); never on a slide or a canvas`,
    eq(hon.sort(),['5 notes','6 notes'])&&hon2.every(h=>/^(1|5|6) notes$/.test(h))&&!canvasT.some(x=>/molar/i.test(x.t)),{hon,hon2});
  /* every student sentence 14 words or fewer, numbers counted (plan section 10 item 6; stricter than the readability audit) */
  const LONG=[];BL.forEach((bs,i)=>bs.forEach(b=>sents(b).forEach(s=>{if(F.words(s)>14)LONG.push('slide '+(i+1)+': '+s)})));
  ok(`every sentence of student text and feedback 14 words or fewer with numbers counted (${BL.flat().length} blocks)`,!LONG.length,LONG);
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(F.words))}));
  ok(`every canvas text is 14 words or fewer a sentence, numbers counted (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));

  /* 7. text facts */
  const DQ=['Galveston and El Paso have almost the same average afternoon high.','Why does the coast cool off so much less at night?'];
  const dq3=await page.evaluate(()=>{const e=document.querySelector('#s03-dq p');return e?parseFloat(getComputedStyle(e).fontSize):null});
  ok(`slides 1, 3 and 23: the driving question, the page's two sentences (slide 3's at 56 px, ${dq3}); slide 3's card, its 60 s starter "I think the coast cools off less at night because ____." with its bank (water, Gulf, energy, warm, cool) and the hold line "Keep your idea: we test it on slides 17 and 18."`,
    [0,2,22].every(i=>DQ.every(q=>DT[i].includes(q)))&&dq3>=56&&['One reason is the Gulf.','Water takes a great deal of energy to warm.',"The Gulf spreads the Sun's energy through a deep layer."].every(t=>has('s03',t))&&
    has('s03','I think the coast cools off less at night because ____.')&&['water','Gulf','energy','warm','cool'].every(b=>DT[2].includes(b))&&has('s03','Keep your idea: we test it on slides 17 and 18.'),{dq3});
  ok('slide 2: the four band lines and the card "A kitchen puzzle" with "The same heat went into each pan." "Why did the iron warm so much faster?"; no number on its canvas but the masses',
    ['100 g of water and 100 g of iron nails. Same pans, same burners.','Both burners are set the same way. Which pan gets hot first?','Each pan gets the same heat.','The iron gets hot first.',
      'A kitchen puzzle','The same heat went into each pan. Why did the iron warm so much faster?'].every(t=>has('s02',t))&&!canvasOfSlide('s02').some(t=>/\d/.test(nb(t).replace(/^100 g /,''))));
  ok('slide 3: the band lines as plan section 5',['Average afternoon highs: Galveston 78.8 °F, El Paso 78.6 °F.','Almost the same afternoons. Are their nights the same too?',"El Paso's day swings 24.8 °F. Galveston's swings only 13.0 °F."].every(t=>has('s03',t)));
  const RV12=[['Specific heat',"The heat per gram per degree. Water's 4.184 is large."],['Same heat','The smaller c, the larger the temperature change.'],['Heat, q','q = m × c × ΔT, with ΔT = final − initial.'],
    ['Sign of q','Positive: heat absorbed. Negative: heat released.'],['Finding c','c = q ÷ (m × ΔT). The closest c names the metal.']];
  const s12=slideFR('s12');
  ok(`slide 12: sameheat three beside the review table, the five rows one per press from frame 1 (${RV12.map(r=>r[0]).join(', ')}), then the thread "Each degree costs water more energy." in the picture's place`,
    RV12.every(([a,b],i)=>s12.findIndex(x=>x.text.includes(a+' '+b))===i+1)&&s12[6].text.includes('Each degree costs water more energy.')&&!s12[6].hosts.some(h=>h.shown)&&s12[5].hosts.some(h=>h.shown&&h.stage==='three'),s12.map(x=>x.text.slice(0,200)));
  const W13=[['What does a specific heat tell you?','The heat that warms 1 g of a substance by 1 °C.'],['Soup cools from 90 °C to 30 °C. What is ΔT?','ΔT = 30 − 90 = −60 °C, so q is negative.'],
    ["A metal's measured c is 0.900. Which metal is it?",'Aluminum, 0.897: the closest value.']];
  const s13=slideFR('s13');
  ok('slide 13: the three questions on frame 0, the 90 s timer with "Answer in your notebook.", its three frames and bank on frame 1, then one answer per press',
    W13.every(([q])=>s13[0].text.includes(q))&&s13[1].timer===90&&s13[1].text.includes('Answer in your notebook.')&&['Specific heat is the heat that warms 1 g by 1 ____.','ΔT = final − ____.','A measured c points to the metal with the ____ value.'].every(t=>has('s13',t))
    &&['°C','initial','closest','largest','joule'].every(b=>DT[12].includes(b))&&W13.every(([,a],i)=>s13[i+2]&&s13[i+2].text.includes(a)&&!s13[i+1].text.includes(a)),s13.map(x=>x.text.slice(0,300)));
  const S10=['Find ΔT: final − initial, with its sign.','q = m × c × ΔT, carrying the units.','Check the sign: warming +, cooling −.','800 g of water warms from 21 °C to 85 °C. How much heat does it absorb?','ΔT = 85 − 21 = 64 °C',
    'q = 800 g × 4.184 J/(g·°C) × 64 °C','= +214,221 J, about 214 kJ','Check: the water warmed, so q is positive.','250.0 g of coffee (mostly water) cools from 85.0 °C to 45.0 °C. Find q for the coffee, in kJ.',
    'ΔT = 45.0 − 85.0 = −40.0 °C','q = 250.0 × 4.184 × (−40.0) = −41,840 J','= −41.8 kJ: the coffee released heat.','A 502 g iron skillet is heated from 25.0 °C to 250.0 °C. How much heat does it absorb, in kJ?',
    'ΔT = ____ − ____ = ____ °C','q = 502 g × ____ J/(g·°C) × ____ °C','q = ____ J = ____ kJ','ΔT = 250.0 − 25.0 = 225.0 °C','q = 502 × 0.449 × 225.0 = 50,715 J = 50.7 kJ'];
  const s10=slideFR('s10'),yd10=s10.findIndex(x=>x.timer===180),st10=s10.map(x=>(x.hosts.find(h=>h.id==='s10-sim')||{}).stage);
  ok(`slide 10: the steps card, the I do (we1), the we do (we2) and the you do (we3) as plan section 5, the 180 s timer on frame ${yd10} with its three frames, then the answer; the picture's stages ${st10.join(', ')}; q's arrow on the step that finds q`,
    S10.every(t=>has('s10',t))&&yd10===10&&eq(st10,['ido','ido','ido','ido','ido/ans','ido/ans','wedo','wedo','wedo/ans','youdo','youdo','youdo/ans'])&&s10[4].text.includes('+214,221 J')&&!s10[3].text.includes('+214,221 J, about'),S10.filter(t=>!has('s10',t)));
  const S16=['Write what is given and what is asked.','Solve q = mcΔT for the unknown.','Put in the numbers, with q in joules.','A 217 g piece of metal absorbs 1.43 kJ. It warms from 24.5 °C to 39.1 °C. Find c.',
    'q = 1,430 J; ΔT = 39.1 − 24.5 = 14.6 °C','c = 1,430 J ÷ (217 g × 14.6 °C)','c = 0.451 J/(g·°C): closest to iron, 0.449','A 50.0 g gold bar absorbs 250.0 J. By how much does its temperature rise?',
    'ΔT = 250.0 J ÷ (50.0 g × 0.129 J/(g·°C))','ΔT = 250.0 ÷ 6.45 = 38.8 °C','What mass of water does 10.0 kJ warm by 5.0 °C?','m = q ÷ (c × ΔT)','m = ____ J ÷ (____ J/(g·°C) × ____ °C)','m = ____ g',
    'm = 10,000 ÷ (4.184 × 5.0) = 478 g','About half a liter of water.'];
  const s16=slideFR('s16'),yd16=s16.findIndex(x=>x.timer===180),st16=s16.map(x=>(x.hosts.find(h=>h.id==='s16-sim')||{}).stage);
  ok(`slide 16: the steps card, the I do (we5), the we do (we8) and the you do (we9) as plan section 5, the 180 s timer on frame ${yd16}, then the answer; the picture's stages ${st16.join(', ')}`,
    S16.every(t=>has('s16',t))&&yd16===9&&eq(st16,['ido','ido','ido','ido','ido/ans','wedo','wedo','wedo/ans','youdo','youdo','youdo/ans']),S16.filter(t=>!has('s16',t)));
  const W11=['q = 6.64 kJ = 6,640 J','ΔT = 43.6 − 22.4 = 21.2 °C','c = 6,640 J ÷ (348 g × 21.2 °C)','c = 0.900 J/(g·°C)'],s11=slideFR('s11');
  ok('slide 11: the rule card first (cline table under it), then we4/still, then the Watch (we4) one step per press over the picture, we4, the check card "Change kJ to J first, or c is a thousand times too small.", r6, the check and its answer, r6/ans',
    W11.every((t,i)=>s11[2+i]&&s11[2+i].text.includes(t)&&(i===0||!s11[1+i].text.includes(t)))&&has('s11','Change kJ to J first, or c is a thousand times too small.')&&s11[0].on.includes('s11-rule')&&
    has('s11','Solve q = mcΔT for c: c = q ÷ (m × ΔT).'),s11.map(x=>x.text.slice(0,120)));
  const W15=['ΔT = 1,000 J ÷ (100.0 g × c)','water: 1,000 ÷ 418.4 = 2.39 °C','aluminum: 1,000 ÷ 89.7 = 11.1 °C'],s15=slideFR('s15'),st15=s15.map(x=>{const h=x.hosts.find(h=>h.id==='s15-sim')||{};return h.shown?h.stage+':'+(h.meta.cur||{}).room:'-'});
  ok(`slide 15: the rule card first, three/still, the Watch (we7) in the side column one step per press with three on its last step (${st15.join(', ')}), then the two numeric checks`,
    W15.every((t,i)=>s15[2+i].text.includes(t))&&has('s15','copper: 1,000 ÷ 38.5 = 26.0 °C')&&eq(st15.slice(0,5),['-','three/still:band','three/still:side+band','three/still:side+band','three:side+band'])&&s15[4].on.includes('s15-w3'),st15);
  const s19=DT[18];
  ok('slide 19: the routine, Think 30 s, Talk 60 s, Write 90 s, Self-check, Compare, the self-check line "Did you use the numbers, with their units and signs?"',
    ['Each checkpoint uses five steps.','Think · 30 s','alone, no talking','Talk · 60 s','tell your partner, then listen','Write · 90 s','use the sentence frames','Self-check','Did you use the numbers, with their units and signs?','Compare','read the sample and fix one line'].every(t=>s19.includes(t)),s19);
  const CPX=[['s20',"A hot-water bottle's water cools from 60.0 °C to 35.0 °C. A student writes ΔT = +25.0 °C. Explain the error.",['ΔT = final − initial = 35.0 − 60.0 = ____ °C.','A negative ΔT makes q ____.','The water ____ heat into the bed.'],
      ['−25.0','negative','released','absorbed','+25.0'],'ΔT = final − initial = 35.0 − 60.0 = −25.0 °C. A negative ΔT makes q negative. The water released heat into the bed.'],
    ['s21','A 1.20 kg pan absorbs 64.6 kJ as it warms by 60.0 °C. A student finds c = 0.000897 and calls it a new metal. Explain the error.',['The student left q in ____, not joules.','With q = 64,600 J and m = 1,200 g, c = ____ J/(g·°C).','That matches ____, 0.897.'],
      ['kJ','0.897','aluminum','iron','grams'],'The student left q in kJ, not joules. With q = 64,600 J and m = 1,200 g, c = 0.897 J/(g·°C). That matches aluminum, 0.897.'],
    ['s22',"A student says water's specific heat alone keeps Galveston's nights warm. Explain the error.",["Water's large specific heat and the Gulf's ____ steady Galveston.","El Paso's dry, clear air and its ____ let it cool fast.",'The normals alone cannot say how much each one ____.'],
      ['mixing','elevation','contributes','salt','sunlight'],"Water's large specific heat and the Gulf's mixing steady Galveston. El Paso's dry, clear air and its elevation let it cool fast. The normals alone cannot say how much each one contributes."]];
  CPX.forEach(([sid,pr,frs,bank,sample],i)=>{const R=slideFR(sid),tm=R.map(x=>x.timer).filter(Boolean);
    ok(`slide ${sn(sid)} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; timers ${tm.join(', ')} s (30, 60, 90); the sample only on the last frame; the full criteria in the notes`,
      has(sid,pr)&&frs.every(t=>has(sid,t))&&bank.every(b=>DT[sidx(sid)].includes(b))&&has(sid,sample)&&eq(tm,[30,60,90])&&R.findIndex(x=>x.text.includes(sents(sample).slice(-1)[0]))===R.length-1&&/criteria in full/.test(notesOf(sidx(sid))),
      {missing:frs.concat([pr,sample]).filter(t=>!has(sid,t)),tm})});
  const ST23=["Water's specific heat is ____.",'For the same sunlight, the Gulf warms less than desert ground because ____.','At night, the water ____.','Other reasons El Paso cools more at night are ____.'];
  const SA23=["Water's specific heat is large: 4.184 J/(g·°C).",'For the same sunlight, the Gulf warms less, because each degree costs more energy.','Its waves also mix the energy through a deep layer.','At night, the water releases that energy and cools slowly.','Other reasons El Paso cools more are dry, clear air and its elevation.'];
  const BANK23=['specific heat','heat','temperature change','absorb','release','4.184 J/(g·°C)','humidity','elevation','daily range'];
  const t23=s23.map(x=>x.timer).filter(Boolean),sa1=s23.findIndex(x=>x.text.includes(SA23[0])),sa2=s23.findIndex(x=>x.text.includes(SA23[2]));
  ok(`slide 23: the four CER starters ending in "____" and the page's nine-word bank, the driving question on screen throughout the ticket, a 180 s timer (${t23.join(', ')}), then the plan's five-sentence sample in two presses (frames ${sa1}, ${sa2}; the 35-word budget)`,
    ST23.every(t=>has('s23',t))&&BANK23.every(b=>DT[22].includes(b))&&eq(t23,[180])&&sa1===5&&sa2===6&&s23[5].text.includes(SA23[1])&&SA23.slice(2).every(t=>s23[6].text.includes(t))&&!s23[6].text.includes(SA23[0])
    &&s23.slice(3).every(x=>DQ.every(q=>x.text.includes(q))),{missing:ST23.concat(SA23).filter(t=>!has('s23',t))});
  /* item 5: the rate slide's four review lines: each listed slide exists, carries the objective in its footer reference, and lies in that
     objective's list of plan section 5's alignment paragraph (10.2.1 6, 7; 10.2.2 8 to 10; 10.2.3 11, 14 to 16; 10.2.4 17, 18) */
  const T=await page.evaluate(()=>({ids:Deck.slides.map(S=>S.id),periods:Deck.slides.map(S=>+S.el.dataset.period),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),
    cls:Deck.slides.map(S=>[...S.el.classList].filter(c=>c!=='slide'&&c!=='current').join(' ')),mins:Deck.slides.map(S=>S.frames.map(f=>f.t||0)),checks:[...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>c.id),
    slots:Deck.slides.map(S=>!!S.el.querySelector('.timer')),ell:Deck.slides.filter(S=>/…/.test(S.el.textContent)).map(S=>S.id)}));
  const ALIGN={'10.2.1':[6,7],'10.2.2':[8,9,10],'10.2.3':[11,14,15,16],'10.2.4':[17,18]};
  const rng=t=>{const out=[];t.replace(/ and /g,', ').split(/\s*,\s*/).forEach(x=>{const m=x.match(/^(\d+) to (\d+)$/);if(m){for(let k=+m[1];k<=+m[2];k++)out.push(k)}else if(/^\d+$/.test(x))out.push(+x)});return out};
  const RL=[...DT[23].matchAll(/(10\.2\.\d)[^R]*?Review: slides? ([0-9 ,andto]+?)(?= 10\.2\.\d|\s*$|\s+Review)/g)].map(m=>({ob:m[1],nums:rng(m[2].trim())}));
  const RLV=RL.map(r=>({...r,ok:r.nums.length>0&&r.nums.every(k=>T.refs[k-1]&&T.refs[k-1].includes('§'+r.ob))&&eq(r.nums,ALIGN[r.ob])}));
  ok(`the rate slide's four review lines (item 5; xcheck reads only the last for a two-digit unit): ${RLV.map(r=>r.ob+' slides '+r.nums.join(', ')+(r.ok?'':' (NOT OK)')).join('; ')}; each slide exists, carries the objective in its footer reference, and lies in that objective's list`,
    RLV.length===4&&RLV.every(r=>r.ok)&&eq(RLV.map(r=>r.ob),['10.2.1','10.2.2','10.2.3','10.2.4']),RLV);
  const ICAN=[['10.2.1','define specific heat; compare substances from a table.'],['10.2.2','calculate q = mcΔT and read its sign.'],['10.2.3','solve for m, c or ΔT; name a metal from c.'],['10.2.4',"explain Texas data: water's specific heat and other factors."]];
  ok('slides 5 and 24: the four "I can" lines (cut to the 35-word budget, as the report lists); slide 24\'s fingers 1 to 3 and its review lines',
    ICAN.every(([o,t])=>DT[4].includes(o)&&DT[4].includes(t)&&DT[23].includes(o)&&DT[23].includes(t))&&['1 finger: not yet','2 fingers: almost','3 fingers: I can teach it'].every(t=>DT[23].includes(t)),{s5:DT[4].slice(0,400),s24:DT[23]});
  ok('slide 25: three mission cards, Heat it up (5 cases), Find the unknown (4 cases), Coast and desert (4 cases), each the page\'s mission title; the line "Next: Lesson 10.3 measures heat in a foam cup, a calorimeter."',
    ['Heat it up','Find the unknown','Coast and desert','5 cases','4 cases','Next: Lesson 10.3 measures heat in a foam cup, a calorimeter.'].every(t=>DT[24].includes(t))&&
    Object.values(F.LIVE.missions.tabs).every(m=>DT[24].includes(m.title)),DT[24]);
  /* slide 5: the cognates and meanings against the page's glossary (the meaning cut: most of its content words the glossary's), the four
     symbols of q = mcΔT with their units, the legend's five entries word for word (B5) */
  const GL={};Object.entries(F.LIVE.gloss).forEach(([k,v])=>GL[k.toLowerCase()]={d:v[0],es:v[1]});
  const WC=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(c=>({term:(c.querySelector('.t')||{textContent:''}).textContent.trim(),es:(c.querySelector('.es')||{textContent:''}).textContent.trim(),
    mean:(c.querySelector('.m')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim()})));
  const WP=[['specific heat','calor específico','The heat needed to warm 1 g of a substance by 1 °C.'],['heat capacity','capacidad calorífica','The heat needed to warm a whole object by 1 °C.'],
    ['q','','heat, in joules (J)'],['m','','mass, in grams (g)'],['c','','specific heat, in J/(g·°C)'],['ΔT','','temperature change: final − initial, in °C']];
  const cw=t=>t.toLowerCase().replace(/[^a-z0-9.' ]/g,' ').split(/\s+/).filter(w=>w.length>3);
  const WCV=WP.map(([t,es,m],i)=>{const c=WC[i]||{},g=GL[t],gw=g?cw(g.d):[],mw=cw(m),share=g&&mw.length?mw.filter(w=>gw.some(x=>x.startsWith(w.slice(0,5)))).length/mw.length:null;
    return {t,card:c,ok:c.term===t&&c.es===es&&c.mean===m&&(!es||!!g&&g.es===es&&share>=.5)&&sents(m).every(s=>F.words(s)<=14),glossEs:g&&g.es,share:share==null?null:+share.toFixed(2)}});
  ok(`slide 5: six word cards, term, Spanish (the glossary's two terms) and meaning as plan section 5 prints them, each glossary meaning cut from the glossary's (shared content words: ${WCV.filter(w=>w.share!=null).map(w=>w.t+' '+w.share).join(', ')}); molar heat capacity (Honors) not on the slide`,
    WC.length===6&&WCV.every(w=>w.ok)&&!/molar/i.test(DT[4]),WCV.filter(w=>!w.ok));
  const LG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()}));
  const LGS=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span svg')].map(s=>[...s.querySelectorAll('[class]')].map(e=>e.getAttribute('class')).join(' ')));
  ok(`slide 5 the Unit 10 legend (10.1's): five entries word for word ("${LG.join('", "')}"), their swatches a --heat arrow, a --temp thermometer chip, an --e bar with three dots, an --elec arrow, a --chem bar`,
    eq(LG,['heat (q): energy on the move','temperature (T)','thermal energy (particle motion)','electrical energy','chemical energy (fuel, food)'])&&/f-heat/.test(LGS[0])&&/k-temp/.test(LGS[1])&&/f-temp/.test(LGS[1])
    &&(LGS[2].match(/f-e\b/g)||[]).length===4&&/f-elec/.test(LGS[3])&&/f-chem/.test(LGS[4]),{LG,LGS});

  /* 8. B6: the captions stage by stage: the frame's caption row (or the hook's and launch's band line) is plan section 5's line quoted
     beside the stage, on the stage's first frame; the canvas captions are section 4's (facts.js STAGES, capOK, above) */
  const STAGECAP={'s02:still':'100 g of water and 100 g of iron nails. Same pans, same burners.','s02:heat':'Each pan gets the same heat.','s02:later':'The iron gets hot first.',
    's03:highs':'Average afternoon highs: Galveston 78.8 °F, El Paso 78.6 °F.','s03:ranges':"El Paso's day swings 24.8 °F. Galveston's swings only 13.0 °F.",
    's06:still':'1,000 J goes into 100.0 g of each substance.','s06:rise':'Water rises 2.39 °C. Gold rises 77.5 °C.','s06:rank':'The smaller the specific heat, the larger the temperature change.',
    's07:still':'A cool morning. A metal bench and a wooden bench sit in the shade.','s07:hands':'Metal carries heat away from your hand faster.',
    's08:still':'200 g of water sits on a hot plate at 20 °C.','s08:warm':'q = 200 g × 4.184 J/(g·°C) × 20 °C = 16,736 J','s08:mass':'Twice the mass takes twice the heat: 33,472 J.','s08:al':'Aluminum absorbs 3,588 J: about a fifth as much.',
    's09:soup/still':'A pot of soup cools from 90 °C to 30 °C.','s09:soup':'Heat leaves the soup. ΔT is −60 °C, so q is negative.','s09:r4':'50.0 g of water warms from 20.0 °C to 30.0 °C.','s09:r4/ans':'ΔT = +10.0 °C, so q = +2,092 J: heat absorbed.',
    's11:we4/still':'A 348 g piece of metal absorbs 6.64 kJ. It warms from 22.4 °C to 43.6 °C.','s11:we4':'0.900 lies closest to aluminum, 0.897.','s11:r6':'A 100.0 g sample absorbs 897 J and warms by 10.0 °C.','s11:r6/ans':"0.897 is aluminum's value.",
    's14:r7':'A student measures c = 0.44 J/(g·°C) for a metal.','s14:r7/ans':"0.44 lands just below iron's 0.449.",'s14:half':'A value halfway between two metals is no strong match.',
    's15:three/still':'1,000 J goes into 100.0 g each of water, aluminum and copper.','s15:three':'The smaller the specific heat, the larger the temperature change.',
    's17:ranges':'Houston is inland. Amarillo is high and dry. Bigger swings or smaller?','s17:four':'Average daily ranges, NOAA 1991–2020 normals, for four Texas cities.','s17:pier':'August 5 to 11, 2024: the water changed far less than the air.',
    's18:day/still':'The same sunlight falls on the Gulf and on desert ground.','s18:day':'Sunlight reaches deep into the Gulf, and waves mix it. In dry ground, it heats only the top few inches.','s18:night':'The ground cools quickly. The Gulf cools slowly.',
    's18:factors':"Dry, clear air speeds the ground's heat loss. Clouds slow the coast's."};
  const CAPF=Object.entries(STAGECAP).map(([k,want])=>{const [sid,st]=k.split(':'),x=slideFR(sid).find(r=>r.hosts.some(h=>h.shown&&h.stage===st));return {k,want,got:x?x.rows.join(' | '):null,f:x&&x.f,ok:!!x&&x.rows.length===1&&nb(x.rows[0])===nb(want)}});
  const noRow=FR.filter(x=>x.rows.length&&!x.hosts.some(h=>h.shown)).map(x=>x.sid+' f'+x.f);
  ok(`B6: every stage's caption line under the picture is plan section 5's, on the stage's first frame (${CAPF.length} stage placements with a band; slides 10, 12 and 16 have none: their columns carry the words); no caption row on a frame with no picture`,CAPF.every(c=>c.ok)&&!noRow.length,{bad:CAPF.filter(c=>!c.ok),noRow});
  const capS=[...new Set(FR.flatMap(x=>x.rows))].map(t=>({t,w:Math.max(...sents(t).map(F.words))}));
  ok(`B6: the caption rows and band lines, 14 words or fewer a sentence, numbers counted (${capS.length} lines; longest ${Math.max(...capS.map(c=>c.w))})`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));

  /* 9. B10 notes */
  const where=rx=>NT.map((n,i)=>rx.test(notesOf(i))?i+1:null).filter(Boolean);
  const MW=[1,2,3,4,5].map(n=>({n,at:where(new RegExp('Misconception '+n+' \\(the lesson sheet\\)|misconception '+n+'\\b','i'))}));
  ok(`B10: the five misconceptions by their lesson-sheet numbers in the notes (${MW.map(x=>x.n+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B10: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const SEC={s06:'§10.2.1, What specific heat measures',s07:'§10.2.1',s08:'§10.2.2, Heat, mass and temperature change',s09:'§10.2.2',s11:'§10.2.3, Finding c, and naming the metal',s14:'§10.2.3',
    s15:'§10.2.3, Finding a temperature change or a mass',s17:'§10.2.4, Coast and desert',s18:'§10.2.4'};
  ok(`B10: each concept slide's first note names its reading section (${Object.entries(SEC).map(([s,t])=>s+' "'+t+'"').join(', ')})`,Object.entries(SEC).every(([sid,t])=>NT[sidx(sid)].frames[0].startsWith(t)&&NT[sidx(sid)].aside.startsWith(t)),
    Object.keys(SEC).map(s=>NT[sidx(s)].frames[0].slice(0,80)));
  const N0=notesOf(0);
  ok('B10: slide 1\'s notes hold the driving question, the pacing (period 1 slides 1 to 12, period 2 slides 13 to 25, then the missions), the unit\'s order and what 10.2 leaves out; slide 12\'s the period end and the mission set Heat it up; slide 25\'s the missions',
    DQ.every(q=>N0.includes(q))&&/Period 1 is slides 1 to 12/.test(N0)&&/Period 2 is slides 13 to 25/.test(N0)&&/10\.5 thermochemical equations/.test(N0)&&/calorimeter is Lesson 10\.3/.test(N0)&&/Lesson 10\.4/.test(N0)
    &&/Period 1 ends here/.test(notesOf(11))&&/Heat it up/.test(notesOf(11))&&/fill the rest of period 2/.test(notesOf(24)));
  const CUT={s06:'The same heat goes into 100 g of water, 100 g of iron and 100 g of gold. Which warms the most?',s07:'On a cool morning, a metal bench in the shade feels colder than a wooden one beside it. Which statement is correct?',
    s08:'On the bench, 200 g of water warms from 20 °C to 40 °C. What happens to q if 200 g of aluminum makes the same change instead?',s09:'How much heat does 50.0 g of water absorb as it warms from 20.0 °C to 30.0 °C?',
    s17:'In one August week at Pier 21, the water changed by 0.8 to 1.9 °C a day, the air above it by 3.1 to 6.0 °C. What explains most of the difference?'};
  const ANS=Object.keys(RIGHT).map(id=>{const R=slideFR(id.slice(0,3)),af=R.findIndex(r=>(r.checks.find(c=>c.id===id)||{}).ans),n=BUILT[id][1].length;
    return {id,ok:af>=0&&/ is right: /.test(R[af].note)&&(R[af].note.match(/\b[ABCD] \(/g)||[]).length===n-1}});
  ok(`B10: the bank's full stem in the notes wherever a check is cut (${Object.keys(CUT).join(', ')}), with the left-out fourth option of each conceptual check; each wrong option's feedback in its answer frame's note`,
    Object.entries(CUT).every(([sid,t])=>notesOf(sidx(sid)).includes(t))&&ANS.every(a=>a.ok)&&['s06','s07','s08','s09','s14','s17'].every(sid=>/left out/.test(notesOf(sidx(sid)))),ANS.filter(a=>!a.ok));
  /* minutes and budget */
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const per=T.mins.map(m=>m.reduce((a,b)=>a+b,0)),P1=per.slice(0,12).reduce((a,b)=>a+b,0),P2=per.slice(12).reduce((a,b)=>a+b,0);
  const PLM=[0.5,1.75,3.0,2.0,2.25,4.75,3.5,5.0,5.5,6.5,4.75,2.0,2.5,3.25,5.0,6.0,5.5,3.5,1.0,3.25,3.25,3.25,5.5,1.0,0.5];
  ok(`B8: the minutes per frame add to budget.json and to plan section 5's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (41.5 and 43.5, each 47 or less)`,
    per.every((m,i)=>Math.abs(m-PLM[i])<1e-9)&&Math.abs(P1-41.5)<1e-9&&Math.abs(P2-43.5)<1e-9&&T.ids.every((id,i)=>Math.abs(BUD[id]-per[i])<1e-9),{per,BUD});

  /* 10. reduced motion: Back restores exactly (every frame of an animation slide: Next then Back gives the same meta) */
  const BK=[];
  for(const x of FR){if(!x.hosts.some(h=>h.shown))continue;const nf=slideFR(x.sid).length;if(x.f>=nf-1)continue;
    const r=await page.evaluate(([s,f])=>{const pick=()=>[...Deck.slides[s].el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id].meta(),c=m.cur||{};return h.id+':'+Deck.sims[h.id].get()+':'+JSON.stringify(Object.assign({},c,{ops:undefined,items:undefined}))});
      Deck.go(s,f);const a=pick();Deck.go(s,f+1);Deck.go(s,f);const b=pick();return {same:JSON.stringify(a)===JSON.stringify(b)}},[x.s,x.f]);
    BK.push({at:x.sid+' f'+x.f,same:r.same})}
  ok(`reduced motion: Next then Back restores every animation's stage and drawn state exactly (${BK.length} frames)`,BK.every(b=>b.same),BK.filter(b=>!b.same));

  /* 11. ids, titles, templates, references, periods, checks, timers (item 7) */
  const PT_=[['t-cover','Specific heat','Reading §10.2'],['t-hook','Two pans on the stove','Reading §10.2.1'],['t-launch','Galveston and El Paso','Reading §10.2 opener'],
    ['t-routine','Predict now','Reading §10.2 Before you read'],['t-words','Targets and words','Reading §10.2 Vocabulary'],['t-concept wide','Same heat, different substances','Reading §10.2.1'],
    ['t-concept wide','A metal bench and a wooden bench','Reading §10.2.1'],['t-concept wide','Heat, mass and temperature change','Reading §10.2.2'],['t-concept wide','The sign of q','Reading §10.2.2'],
    ['t-example','q = mcΔT: I do, we do, you do','Reading §10.2.2'],['t-concept wide','Finding c, and naming the metal','Reading §10.2.3'],['t-summary tfill','One picture: specific heat and q = mcΔT','Reading §10.2 Review'],
    ['t-turn two','Warm-up','Reading §10.2.1 to §10.2.3'],['t-concept wide','A close match','Reading §10.2.3'],['t-concept wide','Finding a temperature change or a mass','Reading §10.2.3'],
    ['t-example','Solving for c, ΔT or m: I do, we do, you do','Reading §10.2.3'],['t-concept wide','Coast and desert: the data','Reading §10.2.4'],['t-concept wide','Day and night at the coast','Reading §10.2.4'],
    ['t-routine','Checkpoint routine','Objectives 10.2.2 to 10.2.4'],['t-routine','Checkpoint 1','Objective 10.2.2'],['t-routine','Checkpoint 2','Objective 10.2.3'],['t-routine','Checkpoint 3','Objective 10.2.4'],
    ['t-routine t-exit','Predictions and exit ticket','Objectives 10.2.1 to 10.2.4'],['t-routine','Rate your learning','All objectives'],['t-summary tnext','Next','Missions 10.2']];
  const tplBad=PT_.map(([c,t,r],i)=>({i:i+1,c,t,r,got:{c:T.cls[i],t:T.titles[i],r:T.refs[i]}})).filter(x=>!x.c.split(' ').every(k=>x.got.c.split(' ').includes(k))||x.got.t!==x.t||x.got.r!==x.r);
  ok(`slides s01 to s25: templates, titles and references as plan section 5 (data-period 1 on slides 1 to 12, 2 on 13 to 25)`,!tplBad.length&&eq(T.ids,Array.from({length:25},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((_,i)=>i<12?1:2)),tplBad);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===10&&d.lesson===2);
  /* the registry's checks is the number of slides with a check (the kit's README, registry fields; xcheck.js asserts it): 8 slides carry
     the plan's eleven checks (slides 9, 15 and 17 two each) */
  const ckSlides=[...new Set(T.checks.map(c=>c.slice(0,3)))];
  ok(`registry: built ${reg.built}, checks ${reg.checks} (the slides with a check: ${ckSlides.join(', ')}; ${T.checks.length} check cards: ${T.checks.map(c=>c.replace(/-check$/,'')).join(', ')}) and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides); markers, css, title as plan section 9`,
    reg.built===true&&T.checks.length===11&&ckSlides.length===reg.checks&&reg.checks===8&&eq(reg.periods,[[1,12],[13,25]])&&eq(reg.markers,['01-head-102','02-runtime','02b-shared','sims-102','slides-102'])&&reg.css==='css-102'&&reg.title==='Specific Heat Slides'
    &&reg.file==='unit10/slides-10-2.html'&&eq(reg.blueprint,{section:'l102',next:'l103',form:'unit6',teks_rows:{'C.13(D)':['10.2.1','10.2.2','10.2.3','10.2.4']}})&&eq(reg.matrix,['10.2.1','10.2.2','10.2.3','10.2.4']),{checks:T.checks});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s10:[180],s13:[90],s16:[180],s20:[30,60,90],s21:[30,60,90],s22:[30,60,90],s23:[180]};
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any slide',!T.ell.length,T.ell);
  ok('no console errors (reduced motion)',!errors.length,errors);
  await browser.close();

  /* 12. motion on: slide 8 pressed at the walk's pace; the warm play starts from rest when the rule card leaves and ends with its arrow and
     its chips */
  const M=await L.open({theme});const mp=M.page;
  await mp.evaluate(()=>Deck.go(7,2));await new Promise(r=>setTimeout(r,600));
  /* the chips as drawn (the painter's record: a chip that is not yet faded in is not drawn) */
  const mt=()=>mp.evaluate(()=>{const c=(Deck.sims['s08-sim'].meta().cur)||{};return {stage:Deck.sims['s08-sim'].get(),k:c.k,arrows:(c.arrows||[]).length,chips:(c.items||[]).filter(x=>x.k==='chip').map(x=>String(x.text).replace(/\u00a0/g,' '))}});
  await mp.keyboard.press('PageDown');await new Promise(r=>setTimeout(r,150));const m1=await mt();await new Promise(r=>setTimeout(r,1400));const m2=await mt();
  ok(`motion on: slide 8's warm, entered from the rule card: at 150 ms at rest (k ${m1.k==null?'-':m1.k.toFixed(2)}, ${m1.arrows} arrow, chips ${m1.chips.join(' | ')}), at 1.55 s at its end (${m2.arrows} arrow, chips ${m2.chips.join(' | ')})`,
    m1.stage==='warm'&&m1.k<.3&&m1.arrows===0&&!m1.chips.includes('q = +16,736 J')&&m2.k===1&&m2.arrows===1&&m2.chips.includes('q = +16,736 J')&&m2.chips.includes('ΔT = +20 °C'),{m1,m2});
  ok('no console errors (motion on)',!M.errors.length,M.errors);
  await M.browser.close();

  L.save('chem102-deck.json',{res,page:PD,arith:AR,numbers:NV,canvasSentences:CSV,captions:CAPF,covers,stages:SQ,back:BK,roles,checks:CQ,words35:W35,texts:{titles:T.titles,refs:T.refs}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem102 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);process.exitCode=n?1:0;
})();
