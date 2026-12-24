// Chemistry audit of Lesson 2.1 as placed in the deck (brief 01 V2; plan section 10 item 2), in 6.6's pattern. facts.js recomputes every
// fact from the reading's own data (unit2/reading-2-1.html: the sealed box's shapes, the mass table, the worked examples, the item bank,
// the glossary, U2.TARGETS and OPT, the gold-foil constant, the Bohr constants and the 1s sampler) with its own arithmetic. On every frame
// that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside
// its room. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's
// own stages (by slide id, host, stage and room). Slide 13's gold atoms against Rutherford's model as slides 14, 19 and 20 draw it (step
// 02, R1: facts.js goldAtoms); the drawn-atom convention on each of them (step 02a: facts.js ruthConvention). The mass table's rows
// and percents, the quotients and ratios of slide 7. The forbidden
// list: no ellipsis, eV, E = hf, proton or neutron count or isotope mark; no "electron" word card or meaning before slide 10's key-idea
// card and no "electron" on screen before it but Predict now's; no "nucleus" before slide 13's rule card. A prediction before every
// outcome it asks about, and no outcome on its frames (canvas, DOM or cue) while it is open; the targets and words of slides 5 and 15
// answer no later prediction or check. Every check: its subject on screen, no answer before its answer frame (canvas, DOM, cue), its
// options, right letter and feedback against the bank item it cuts (slide 7 against the On your own's quotient, slide 11 against
// Thomson's TARGETS mass); the letters of B3 and B4. The cognates and meanings of slides 5 and 15 against GLOSS. The captions of B6 and
// the badge of B7 on every frame (drawn on the canvas; none in the DOM but slide 16's orbit caption). Every footer names the reading.
// The notes of B11; the minutes; the timers of B8; every animation that enters a frame opens at rest (motion on: 150 ms, 1100 ms, 3 s).
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,BADGE,NOSCALE,GF_CAP,GF_CAP2,CLOUD_CAP,ROW_CAP,NO_MARKS}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).toLowerCase().replace(/[^a-z0-9,/ ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
const overlap=(a,b)=>{const A=words(a),B=new Set(words(b).map(w=>w.slice(0,5)));return A.length?A.filter(w=>B.has(w.slice(0,5))).length/A.length:0};
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL21);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body in pieces (each with
     its innermost block and its check card), the DOM badges and captions, the answer line, the marked options, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
    const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹',ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')];
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),texts:me.texts||[],panel:window.__panel21(h.id)}});
        const pieces=[];const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;
        while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes'))continue;if(!vis(p)||!n.nodeValue.trim())continue;
          const b=p.closest('.blk'),c=p.closest('.check,.checkrow');pieces.push({b:b?(b.id||b.dataset.b||''):'',c:c?c.id:'',t:ch(p,n.nodeValue)})}
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>nb(b.textContent));
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const ck=document.getElementById(S.id+'-check'),ans=document.getElementById(S.id+'-ans');
        const on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,pieces,badges,caps,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id+' '+(o.className.match(/\b(right|wrong)\b/)||[''])[0]):[]})})});
    function nb(s){return s.replace(/[\s\u00a0]+/g,' ').trim()}
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid),fIdx=(sid,pred)=>slideFR(sid).findIndex(pred);
  const textOf=(x,skip)=>nb(x.pieces.filter(p=>!(skip&&skip(p))).map(p=>p.t).join(' '));
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines), the notes, the footers, the word cards */
  const DT=await page.evaluate(()=>Deck.slides.map(S=>{const c=S.el.cloneNode(true);c.querySelectorAll('script,svg,style,.notes').forEach(x=>x.remove());c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));
    return (c.textContent+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ')).replace(/[\s\u00a0]+/g,' ').trim()}));
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const T=await page.evaluate(()=>{const t=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' ').trim():null;
    return {ids:Deck.slides.map(S=>S.id),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),periods:Deck.slides.map(S=>+S.el.dataset.period),
      cls:Deck.slides.map(S=>S.el.className.replace(/^slide /,'')),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      checks:[...document.querySelectorAll('.card.check[id$="-check"],.checkrow')].map(c=>sn0(c.closest('.slide').id)),
      wc:[...document.querySelectorAll('.wcard')].map(c=>{const tt=c.querySelector('.t'),es=tt&&tt.querySelector('.es');const term=tt?[...tt.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
        return {slide:c.closest('.slide').id,term,es:es?es.textContent.replace(/^\(|\)$/g,''):null,m:t(c.querySelector('.m')),icon:!!c.querySelector('svg use')}}),
      es:[...document.querySelectorAll('.slide .es')].filter(e=>!e.closest('.notes')).map(e=>({slide:e.closest('.slide').id,blk:(e.closest('.blk')||{}).id||'',t:e.textContent})),
      ck:[...document.querySelectorAll('.card.check[id$="-check"],.checkrow')].map(c=>({id:c.id,q:t(c.querySelector('.q')).replace(/^Check: /,''),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay||'',
        opts:[...c.querySelectorAll('.opt')].map(o=>({id:o.id,L:t(o.querySelector('b')),t:t(o.querySelector('span')),ok:o.dataset.ok,fb:o.dataset.fb})),ans:t(c.querySelector('.ans')),mode:c.dataset.mode||''})),
      vote:(()=>{const v=document.getElementById('s12-vote');return v?{mode:v.dataset.mode,counted:!!v.closest('.check')&&false,opts:[...v.querySelectorAll('.opt')].map(o=>t(o)),ok:[...v.querySelectorAll('.opt')].map(o=>o.dataset.ok||'')}:null})(),
      pn:[...document.querySelectorAll('#s04 .check,#s04 [id^="s04-q"]')].filter(e=>/^s04-q\d$/.test(e.id)).map(e=>({id:e.id,mode:e.dataset.mode||'',q:t(e.querySelector('.q')),opts:[...e.querySelectorAll('.opt')].map(o=>t(o))})),
      p25:[1,2,3].map(k=>{const e=document.getElementById('s25-p'+k);return e?{q:t(e.querySelector('.q')),L:t(e.querySelector('.opt b')),o:t(e.querySelector('.opt span')),r:t(e.querySelector('.reason'))}:null}),slots:Deck.slides.map(S=>!!S.el.querySelector('.timer'))};
    function sn0(id){return +id.slice(1)}});
  /* 1. every frame that shows an animation */
  let frames=0;const AT={};
  for(const x of FR){for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=60))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    if(bad.length)ok(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): labels 36 px, shapes 60 px, nothing cut, 12 px inside the panel, a zoom sub-unit, inside its room`,false,bad)}}
  const FL=FR.filter(x=>x.hosts.some(h=>h.shown));
  ok(`every frame that shows an animation (${frames} host-frames on ${FL.length} frames): labels 36 px or more, shapes 60 px or more, nothing cut at an edge, 12 px inside the panel, a zoom sub-unit, inside its room (smallest label ${Math.min(...[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.minFont))))} px, shape ${Math.min(...[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.meta.minShape))))} px, margin ${Math.min(...[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.panel.min))))} px)`,
    !res.some(r=>!r.pass)&&frames===FL.length&&frames>=70);
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room||'-'}): ${n}`,pass,pass?undefined:i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===47,unplaced);
  /* step 02, R1: slide 13's gold atoms (atoms/real) against Rutherford's model as slides 14, 19 and 20 draw it (facts.js goldAtoms) */
  { const g13=FR.find(x=>x.sid==='s13'&&x.hosts.some(h=>h.shown&&h.stage==='atoms/real')),h13=g13&&g13.hosts.find(h=>h.shown&&h.stage==='atoms/real');
    const seenR={},ref=[];FR.forEach(x=>x.hosts.forEach(h=>{if(h.shown&&h.meta&&h.meta.ruth&&!seenR[x.sid+':'+h.stage]){seenR[x.sid+':'+h.stage]=1;ref.push({at:'slide '+(x.s+1)+' frame '+x.f+' ('+h.stage+')',ruth:h.meta.ruth})}}));
    ok(`slide 13 shows atoms/real (frame ${g13?g13.f:'none'}); Rutherford's model is drawn at ${ref.map(r=>r.at).join(', ')}`,!!h13&&['14','19','20'].every(n=>ref.some(r=>r.at.startsWith('slide '+n+' '))),ref.map(r=>r.at));
    if(h13)F.goldAtoms(h13.meta,ref).forEach(([n,p,i])=>ok(`slide 13 frame ${g13.f}: ${n}`,p,i));
    /* step 02a: the drawn-atom convention on each of them (facts.js ruthConvention: 2 electrons, gap 16 px or more, edge −1 px or more) */
    F.ruthConvention(ref,h13?{at:`slide 13 frame ${g13.f} (atoms/real)`,geom:h13.meta.geom}:null).forEach(([n,p,i])=>ok(n,p,i)) }
  /* 3. the mass laws as printed: slide 6's table against the reading's mass table, slide 7's quotients and ratios */
  const MTB=await page.evaluate(()=>[...document.querySelectorAll('#s06-tbl tbody tr')].map(r=>[...r.querySelectorAll('td')].map(td=>{const v=td.querySelector('.v');return (v?v.textContent:td.textContent).replace(/[\s\u00a0]+/g,' ').trim()})));
  const MW=F.MASS.map((r,i)=>({facts:[r.s,r.m,r.h,r.pctH],deck:MTB[i],same:!!MTB[i]&&MTB[i][0]===r.s&&parseFloat(MTB[i][1])===+r.m&&parseFloat(MTB[i][2])===+r.h&&MTB[i][3]===r.pctH+'%'}));
  ok(`slide 6: the mass table's four rows as the reading's mass table, each percent recomputed (${MW.map(w=>w.deck&&w.deck.join(' ')).join('; ')}): 11.2, 11.2, 11.2 and 5.9`,MW.length===4&&MTB.length===4&&MW.every(w=>w.same)&&eq(F.MASS.map(r=>r.pctH),['11.2','11.2','11.2','5.9']),MW);
  const s7=slideFR('s07'),dp=st=>(s7.find(x=>x.hosts.some(h=>h.shown&&h.stage===st))||{hosts:[]}).hosts.find(h=>h.shown&&h.stage===st);
  const Q=[['c/ratio','C'],['n/ratio','N']].map(([st,el])=>{const h=dp(st),m=h&&h.meta;return {st,shown:m&&m.quotientShown,ratio:m&&m.ratio,facts:[F.PAIRS[el].shown,F.PAIRS[el].ratio]}});
  ok(`slide 7: the quotients and ratios drawn (${Q.map(q=>q.st+' '+q.shown+' → '+[].concat(q.ratio).join(' : ')).join('; ')}) recomputed from the worked examples: 2.66 ÷ 1.33 = 2.0 → 2 : 1, 1.14 ÷ 0.571 = 2.0 → 2 : 1; the check's 1.497 ÷ 0.998 = ${F.PAIRS.S.shown} → ${F.PAIRS.S.ratio}`,
    Q.every(q=>q.shown===q.facts[0]&&[].concat(q.ratio).join(' : ')===q.facts[1])&&eq(Q.map(q=>q.facts[1]),['2 : 1','2 : 1'])&&F.PAIRS.S.shown==='1.50'&&F.PAIRS.S.ratio==='3 : 2',Q);
  /* 4. forbidden on screen and on every canvas */
  const canvasT=[].concat(...FR.map(x=>cvs(x).map(t=>({at:x.sid+' f'+x.f,t}))));
  const BADT=DT.map((t,i)=>NO_MARKS.test(t)||/\bE\s*=\s*h\s*f\b/i.test(t)?i+1:0).filter(Boolean),BADC=canvasT.filter(x=>NO_MARKS.test(x.t)||/…/.test(x.t));
  ok(`no ellipsis, no energy in eV, no E = hf, no proton or neutron, no isotope mark in any slide's text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts of shown hosts, every frame)`,!BADT.length&&!BADC.length&&!DT.some(t=>/…/.test(t)),{BADT,BADC});
  const k10=fIdx('s10',x=>x.on.includes('s10-key')),k13=fIdx('s13',x=>x.on.includes('s13-rule'));
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||(x.sid===sid&&x.f<f));
  const EL=before('s10',k10).filter(x=>x.sid!=='s04'&&(/electron/i.test(textOf(x))||cvs(x).some(t=>/electron/i.test(t))||/electron/i.test(x.cue))).map(x=>x.sid+' f'+x.f);
  const ELW=T.wc.filter(w=>/electron/i.test(w.term+' '+w.m)&&sidx(w.slide)<sidx('s15')).map(w=>w.slide+' '+w.term);
  ok(`no "electron" on screen, on a canvas or in a cue before slide 10's key-idea card (frame ${k10}) but Predict now's (the students' prior word), and no "electron" word card or meaning before slide 15`,k10>0&&!EL.length&&!ELW.length,{EL,ELW});
  const NU=before('s13',k13).filter(x=>/nucle/i.test(textOf(x))||cvs(x).some(t=>/nucle/i.test(t))||/nucle/i.test(x.cue)).map(x=>x.sid+' f'+x.f);
  const NUW=T.wc.filter(w=>/nucle/i.test(w.term+' '+w.m)&&sidx(w.slide)<sidx('s15')).map(w=>w.slide+' '+w.term);
  ok(`no "nucleus" on screen, on a canvas, in a target, a word card or a cue before slide 13's rule card (frame ${k13})`,k13>0&&!NU.length&&!NUW.length,{NU,NUW});
  /* 5. predictions: each before its outcome; no outcome on its frames (the text outside the prediction itself, the canvas, the cue) */
  const PR=[['s02','s02-l0',{host:'s02-sim',stage:'p3'},/\bfits?\b|rule[sd]? out|only the circle/i],['s02','s02-l3',{host:'s02-sim',stage:'p5'},/corner/i],
    ['s06','s06-pr',{block:'s06-law1'},/conservation|does not change|stays the same|is conserved/i],['s06','s06-pr2',{block:'s06-v1'},/11\.2|5\.9/],
    ['s07','s07-p1',{host:'s07-sim',stage:'c/two'},/2\.66|twice|\b2\.0\b|2 : 1/],['s08','s08-pr',{block:'s08-c1'},/\batoms?\b/i],
    ['s09','s09-p2',{host:'s09-sim',stage:'plates'},/bends toward|toward the \+|toward the top/i],['s10','s10-p0',{host:'s10-sim',stage:'balance'},/straight|balanced|cancel/i],
    ['s10','s10-pr',{block:'s10-c2'},/less mass|far less|lighter/i],['s10','s10-p2',{host:'s10-sim',stage:'swap'},/same bend|every time/i],
    ['s11','s11-pr',{block:'s11-c1'},/\bpositive\b/i],['s12','s12-vote',{host:'s12-sim',stage:'real100'},/a few|some bounce|1 in 20,000|\b130\b/i],
    ['s13','s13-p1',{host:'s13-sim',stage:'atoms/real'},/tiny|cent(er|re)|nucle|dense/i],['s16','s16-p1',{host:'s16-sim',stage:'lines'},/only a few|colored lines|\b(656|486|434|410)\b/],
    ['s16','s16-p3',{host:'s16-sim',stage:'drop32'},/brightens|Red carries/i],['s17','s17-p1',{host:'s17-sim',stage:'pin'},/wider|spreads? out|wide there/i],
    ['s18','s18-p0',{host:'s18-sim',stage:'hundred'},/dense|near the cent|close to the cent|most land/i],
    ['s19','s19-p0',{host:'s19-sim',stage:'row5/ev'},/mass ratios|cathode rays|scattering|line spectrum|uncertainty principle/i]];
  const PV=PR.map(([sid,id,o,re])=>{const R=slideFR(sid),pf=R.findIndex(x=>x.on.includes(id)),of=R.findIndex(x=>o.block?x.on.includes(o.block):x.hosts.some(h=>h.id===o.host&&h.shown&&h.stage===o.stage));
    const open=R.slice(pf,of),leak=open.filter(x=>re.test(textOf(x,p=>p.b===id||p.c===id||(id==='s12-vote'&&p.c==='s12-vote')))||cvs(x).some(t=>re.test(t))||re.test(x.cue)).map(x=>x.f);
    const stageOpen=o.host?open.filter(x=>x.hosts.some(h=>h.id===o.host&&h.shown&&h.stage===o.stage)).map(x=>x.f):[];
    return {sid,id,pf,of,leak,stageOpen,pass:pf>=0&&of>pf&&!leak.length&&!stageOpen.length}});
  ok(`every prediction comes before its outcome and no outcome shows on its frames, on a canvas or in a cue while it is open (${PV.map(p=>p.sid+' '+p.id+' f'+p.pf+' → f'+p.of).join('; ')})`,PV.every(p=>p.pass),PV.filter(p=>!p.pass));
  /* the targets and word cards of slides 5 and 15 answer no later prediction or check (the outcome phrases of 5 and the answers of 6) */
  const W15=T.wc.filter(w=>w.slide==='s05').map(w=>w.term+' '+w.m).join(' ')+' '+DT[4];
  const LATE=[/\bnucle/i,/\belectron/i,/empty space/i,/tiny|dense/i,/negative particle|beam is negative/i,/part of all atoms/i,/energy levels?/i,/orbit/i,/probabilit|likely/i];
  const W2T=T.wc.filter(w=>w.slide==='s15').map(w=>w.term+' '+w.m).join(' ')+' '+textOf(slideFR('s15')[5]);
  const LATE2=[/\blines?\b/i,/\b(656|486|434|410)\b/,/wide|spread/i,/dense region|cloud/i,/n = \d/,/live on|keep what works/i];
  ok('slide 5\'s targets and words answer no later prediction or check (no nucleus, electron, empty space, tiny or dense center, negative particle, "part of all atoms", energy level, orbit or probability); slide 15\'s targets and words none of slides 16 to 19 (no lines, wavelengths, spreads, dense cloud, levels n = k, "keep what works")',
    LATE.every(r=>!r.test(W15.replace(/negative plate/g,'')))&&LATE2.every(r=>!r.test(W2T)),{s05:LATE.filter(r=>r.test(W15.replace(/negative plate/g,''))).map(String),s15:LATE2.filter(r=>r.test(W2T)).map(String)});
  /* 6. the checks: the subject on its frame, no answer before the answer frame (canvas, DOM and cue), the answer and the right option marked
     on the answer frame; the letters; each against the bank item it cuts */
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'C',s10:'A',s11:'B',s12:'A',s13:'C',s16:'B',s17:'A',s18:'C',s19:'B'};
  const ANS={s06:/two (different )?compounds|different compound/i,s07:/1\.50|3 : 2/,s08:/never created|rearranged|still there after/i,s09:/beam is negative|negative beam|carries a negative/i,
    s10:/part of all atoms/i,s11:/spread through the (whole )?ball|mass is spread/i,s12:/pass through|bent by a degree|nearly straight|go straight/i,s13:/7,300|too light|ping-pong/i,
    s16:/6 to n = 2|n = 6 to|from n = 6|largest drop/i,s17:/no instrument|property of nature/i,s18:/more likely|likely to be/i,s19:/live on|keep what (still )?works|still part of today/i};
  /* on a canvas beside its check (fix 01a: slide 12's check beside the lab) the lab's counter row keeps its name, "Nearly straight", at 0:
     a counter's name, not an answer, so slide 12's canvas test leaves "nearly straight" out (the slide's text and the cue keep it) */
  const CANS=Object.assign({},ANS,{s12:/pass through|bent by a degree|go straight/i});
  const CV=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),id=sid+'-check',qf=R.findIndex(x=>x.checkShown),af=R.findIndex(x=>x.ans),c=T.ck.find(k=>k.id===id);
    const early=R.slice(0,af).filter(x=>x.ans||x.marked.length||ANS[sid].test(textOf(x,p=>p.c===id))||(x.f>=qf&&cvs(x).some(t=>CANS[sid].test(t)))||ANS[sid].test(x.cue)).map(x=>x.f);
    const A=R[af]||{marked:[]},right=c?c.opts.filter(o=>o.ok==='1').map(o=>o.L):[];
    return {sid,qf,af,early,right,ansL:c&&c.ans.slice(0,2),marked:A.marked,pass:qf>=0&&af===qf+1&&!early.length&&eq(right,[RIGHT[sid]])&&c.ans.startsWith(RIGHT[sid]+'. ')&&eq(A.marked,[sid+'-'+RIGHT[sid].toLowerCase()+' right'])}});
  ok(`twelve checks on slides 6 to 13 and 16 to 19, letters ${CV.map(c=>c.right.join('')).join(', ')} (B3: B, C, A, C, A, B, A, C; B, A, C, B); each: its check frame then its answer frame, no answer line, marked option or answer words (on the slide outside the check, on a canvas from the check frame, or in a cue) before the answer frame, the answer line opening with its letter, that option alone marked right on the answer frame`,
    CV.every(c=>c.pass)&&eq(T.checks,[6,7,8,9,10,11,12,13,16,17,18,19]),CV.filter(c=>!c.pass));
  const BANK={s06:'s-cmp',s08:'r3',s09:'s-neg',s10:'s-all',s12:'r6',s13:'r7',s16:'s-bohr',s17:'s-unc',s18:'r12',s19:'s-keep'};
  const BV=Object.entries(BANK).map(([sid,bid])=>{const it=F.item(bid),c=T.ck.find(k=>k.id===sid+'-check');
    const map=c.opts.map(o=>{const sc=it.opts.map(b=>nb(o.t)===nb(b[0])?1:overlap(o.t,b[0]));const best=sc.indexOf(Math.max(...sc));return {L:o.L,best,score:+sc[best].toFixed(2),rightBank:it.opts[best][1]===1,rightDeck:o.ok==='1',fbScore:+overlap(o.fb.replace(/^Right\. /,''),it.opts[best][2].replace(/^Correct\. /,'')).toFixed(2),fb:o.fb}});
    const bij=new Set(map.map(m=>m.best)).size===map.length&&map.length===it.opts.length;
    return {sid,bid,map,pass:bij&&map.every(m=>m.score>=.3&&m.rightBank===m.rightDeck&&(m.rightDeck?/^Right\. /.test(m.fb):!/^Right/.test(m.fb)))&&map.filter(m=>!m.rightDeck).every(m=>m.fbScore>=.25)}});
  ok(`the ten bank checks against their items (${BV.map(b=>'slide '+sn(b.sid)+' '+b.bid).join(', ')}): each option a cut of one bank option (one to one), the right option the bank's right option, "Right." on its feedback only, each wrong option's feedback the bank's reason cut (word overlap: ${BV.map(b=>sn(b.sid)+' '+b.map.map(m=>m.L+m.score+'/'+m.fbScore).join(' ')).join('; ')})`,BV.every(b=>b.pass),BV.filter(b=>!b.pass));
  const c7=T.ck.find(k=>k.id==='s07-check'),c11=T.ck.find(k=>k.id==='s11-check');
  ok(`slide 7's check against the reading's On your own: 0.998 g and 1.497 g of oxygen per 1.00 g of sulfur (facts.js: ${F.PAIRS.S.ox.join(' g and ')} g), its right option ${F.PAIRS.S.ratio} and the answer ${F.PAIRS.S.shown}; four options in one row`,
    eq(F.PAIRS.S.ox,['0.998','1.497'])&&/0\.998 g and 1\.497 g/.test(nb(c7.q))&&nb(c7.opts.find(o=>o.ok==='1').t)===F.PAIRS.S.ratio&&nb(c7.ans).includes('= '+F.PAIRS.S.shown)&&c7.opts.length===4&&c7.lay==='row',{q:c7.q,ans:c7.ans});
  ok(`slide 11's check against Thomson's TARGETS mass ("${F.OPT.m[F.TARGETS.thomson.m]}"): the right option "${c11.opts.find(o=>o.ok==='1').t}", the third option the other mass row ("${F.OPT.m[1]}" as "${c11.opts[2].t}"), the first excluding both`,
    F.OPT.m[F.TARGETS.thomson.m]==='Spread through the atom'&&/^Spread through the whole ball$/.test(c11.opts.find(o=>o.ok==='1').t)&&/tiny center/.test(c11.opts[2].t)&&/tiny center/.test(F.OPT.m[1])&&!/spread|center/i.test(c11.opts[0].t),c11.opts);
  ok('options in one row on slides 7, 9 and 16, stacked elsewhere',T.ck.every(c=>(['s07-check','s09-check','s16-check'].includes(c.id))===(c.lay==='row')),T.ck.map(c=>c.id+' '+c.lay));
  ok(`slide 12's vote in pick mode, not counted, no right option (${T.vote&&T.vote.opts.length} options)`,!!T.vote&&T.vote.mode==='pick'&&T.vote.ok.every(v=>v==='')&&!T.checks.includes('s12-vote'),T.vote);
  /* Predict now: ag4, ag5, ag3 in pick mode; slide 25 gives B, C, A */
    ok(`Predict now: three questions in pick mode (${T.pn.map(p=>p.id+' '+p.mode).join(', ')}); slide 25's three answers B, C, A (${T.p25.map(t=>t&&t.L+' '+t.o).join(' | ')})`,T.pn.length===3&&T.pn.every(p=>p.mode==='pick')&&T.p25.every(Boolean)&&eq(T.p25.map(p=>p.L),['B','C','A'])&&T.p25.every((p,i)=>p.q===T.pn[i].q&&T.pn[i].opts.includes(p.L+p.o)),{pn:T.pn,p25:T.p25});
  /* fix 01a: slide 25's three reasons as built (Q3 reworded: the same 11 words), and frame 2's note carries Q3's */
  const R25=['More than 99.9% of the mass is in the tiny nucleus.','Uncertainty is a property of nature, not of instruments.','Each model explained the evidence it had, and good parts survive.'];
  const n25=(slideFR('s25')[2]||{note:''}).note;
  ok(`slide 25: the three reasons (${T.p25.map(p=>p&&'"'+p.r+'"').join(', ')}); Q3's ${R25[2].split(' ').length} words, on frame 2 with its note`,eq(T.p25.map(p=>p&&p.r),R25)&&R25[2].split(' ').length===11
    &&slideFR('s25')[2].on.includes('s25-p3')&&/each model explained the evidence it had, and good parts survive/.test(n25)&&!/its time|its correct parts/.test(DT[24]+' '+notesOf(24)),{p25:T.p25.map(p=>p&&p.r),note:n25});
  /* fix 01a: the checks that need their picture sit beside it, the picture at rest in the room left of the side column (no card covers
     it): slide 6's check and answer beside the mass table, slide 12's (frames 2 and 3) beside the gold-foil lab, slide 18's (frames 4
     and 5) beside the cloud of a thousand points. The check card lies wholly right of the picture's drawn room, inside the side column;
     no .pcover shows; the host is shown on the frame before each of its plays */
  const SIDE=[['s06',7,null,null],['s06',8,null,null],['s12',2,'s12-sim','lab'],['s12',3,'s12-sim','lab'],['s18',4,'s18-sim','thousand'],['s18',5,'s18-sim','thousand']];
  const SV=[];for(const [sid,f,hid,stage] of SIDE){const r=await page.evaluate(([s,f,hid])=>{Deck.go(s,f);const S=Deck.slides[s].el,k=S.getBoundingClientRect().width/1600;
      const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
      const ck=document.getElementById(S.id+'-check'),cr=ck.getBoundingClientRect(),side=ck.closest('.sidecol');
      const pic=hid?document.getElementById(hid):document.getElementById(S.id+'-tw');const m=hid?Deck.sims[hid].meta():null;
      const pr=pic.getBoundingClientRect(),drawnR=hid?pr.left+m.R[0]*k:(document.getElementById(S.id+'-tbl').getBoundingClientRect().right);
      return {check:vis(ck),inSide:!!side&&vis(side),picShown:vis(pic),stage:hid?Deck.sims[hid].get():null,room:m&&m.room,gap:Math.round((cr.left-drawnR)/k),
        covers:[...S.querySelectorAll('.pcover')].filter(vis).map(e=>e.id),q:vis(document.getElementById(S.id+'-q')),ans:vis(document.getElementById(S.id+'-ans'))}},[sidx(sid),f,hid]);
    SV.push(Object.assign({at:sid+' f'+f,want:stage},r))}
  const svOk=v=>v.check&&v.inSide&&v.picShown&&!v.covers.length&&v.gap>=0&&(!v.want||(v.stage===v.want&&v.room==='side'));
  ok(`the checks beside their pictures, the picture at rest and uncovered (${SV.map(v=>v.at+' '+(v.want||'table')+' '+(v.q?'check':'answer')+', '+v.gap+' px clear').join('; ')}): slide 12's check and answer beside the lab, slide 18's beside the cloud at thousand, slide 6's beside the table`,
    SV.every(svOk)&&SV.filter(v=>v.q).length===3&&SV.filter(v=>v.ans).length===3,SV.filter(v=>!svOk(v)));
  const PLAYF=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.stage!==h.stage)PLAYF.push({at:x.sid+' f'+x.f+' '+h.id+' '+was.stage+' → '+h.stage,shownBefore:was.shown})})});
  ok(`every stage change on a shown host follows a frame that shows that host (${PLAYF.length}: ${PLAYF.filter(p=>!p.shownBefore).map(p=>p.at).join(', ')||'none entered hidden'}); slide 12's thomson (frame 4) on the lab shown since frame 2`,
    PLAYF.every(p=>p.shownBefore)&&PLAYF.some(p=>/^s12 f4 s12-sim lab → thomson$/.test(p.at))&&slideFR('s12')[2].hosts[0].shown&&slideFR('s12')[3].hosts[0].shown,PLAYF.filter(p=>!p.shownBefore));
  /* 7. cognates: slides 5 and 15 against GLOSS (Spanish exact; the meanings as plan section 5 cuts them, their key words the glossary's) */
  const COG=[['model','a simple picture or set of rules that explains and predicts'],['evidence','observations or data that support or contradict an idea'],['scientific law','describes a pattern in nature: what happens, not why'],
    ['scientific theory','a well-tested explanation of why patterns in nature happen'],['atom','the smallest particle of an element that keeps its identity in reactions'],['postulate','a basic statement that starts a theory'],
    ['cathode ray','a beam from the negative plate in a tube with almost no air'],['charge-to-mass ratio',"a particle's charge divided by its mass"],['alpha particle','a fast, positively charged particle'],
    ['electron','a negative particle with very little mass, found in all atoms'],['nucleus','the tiny, dense, positive center of an atom, with almost all its mass'],['photon','a single packet of light energy'],
    ['momentum','mass times velocity: a measure of motion'],['probability','how likely something is, from 0 (never) to 1 (always)']];
  const WV=COG.map(([t,m],i)=>{const w=T.wc[i]||{},g=F.GLOSS[t]||{};return {t,deck:w.term,es:w.es,gl:g.es,m:w.m,want:m,slide:w.slide,ov:+overlap(m,g.d||'').toFixed(2),pass:w.term===t&&w.es===g.es&&nb(w.m)===m&&w.icon&&m.split(' ').length<=14&&overlap(m,g.d||'')>=.4}});
  ok(`slides 5 (4/3/2) and 15 (2 + 3): fourteen word cards, each with its icon: term, Spanish in .es exactly the glossary's (unit2/reading-2-1.html GLOSS) and the meaning as plan section 5 cuts it, 14 words or fewer, its words the glossary's (overlap ${WV.map(w=>w.ov).join(', ')})`,
    WV.every(w=>w.pass)&&T.wc.length===14&&eq(T.wc.map(w=>w.slide),Array(9).fill('s05').concat(Array(5).fill('s15'))),WV.filter(w=>!w.pass));
  const firstES=es=>{const x=FR.find(x=>x.pieces.some(p=>p.t.includes('('+es+')')));return x?x.sid+' f'+x.f:null};
  ok(`the cognates of the two late words after their evidence: "electrón" first on screen at slide 10's key-idea card (${firstES('electrón')}), "núcleo" at slide 13's rule card (${firstES('núcleo')})`,firstES('electrón')==='s10 f'+k10&&firstES('núcleo')==='s13 f'+k13);
  /* 8. B6 and B7, frame by frame: the canvas draws its captions and its badge; no DOM badge; the one DOM caption slide 16's orbit line */
  const CAPW=h=>{const st=h.stage;if(h.sim==='atomRow')return ROW_CAP;if(h.sim==='cloud')return CLOUD_CAP;if(h.sim==='goldFoil')return st==='real100'||st==='real20k'?GF_CAP:st==='atoms/real'?GF_CAP2:null;
    if(h.sim==='atomModels')return ['row3','row5','row5/ev','court/2','court/3'].includes(st)?NOSCALE:st==='dalton'?"Dalton's atom: a solid ball with no parts.":null;return null};
  const BADW=h=>h.sim==='cathodeTube'||h.sim==='goldFoil'&&!/^atoms\//.test(h.stage)||h.sim==='bohrLadder'&&(h.stage==='lamp'||h.stage==='lines');
  const CB=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,cap=m.caption===undefined?null:m.caption,badge=m.badge||null;
    CB.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,cap,wantCap:CAPW(h),badge,wantBadge:BADW(h)?BADGE:null,drawn:(cap?h.texts.includes(cap)||h.texts.some(t=>cap.startsWith(t)):true)&&(badge?h.texts.includes(badge):true)})}));
  const cbBad=CB.filter(c=>c.cap!==c.wantCap||c.badge!==c.wantBadge||!c.drawn);
  const domBad=FR.filter(x=>x.badges.length||x.caps.some(c=>c.id!=='s16-oc')).map(x=>x.sid+' f'+x.f);
  const oc=FR.filter(x=>x.caps.some(c=>c.id==='s16-oc')).map(x=>x.sid+' f'+x.f);
  ok(`B6 and B7 on every frame that shows an animation (${CB.length} host-frames): "${BADGE}" on the tube, the gold-foil lab and the lamp and strip only (${CB.filter(c=>c.badge).length}), the gold-foil simulation caption on real100 and real20k only, the not-to-scale caption on every drawn center, the cloud's and the atom row's captions; no DOM badge; slide 16's orbit caption in rule card B (${oc.join(', ')}) at 34 px or more`,
    !cbBad.length&&!domBad.length&&oc.length>=1&&FR.every(x=>x.caps.every(c=>c.px>=34))&&FR.filter(x=>x.caps.length).every(x=>x.on.includes('s16-rbc')),{cbBad:cbBad.slice(0,8),domBad,oc});
  /* 9. footers, titles, periods, ids, hosts */
  const REFS=['Reading §2.1','Reading §2.1.1 Try it','Reading §2.1 opener','Reading §2.1 Before you read','Reading §2.1 Vocabulary','Reading §2.1.2','Reading §2.1.2','Reading §2.1.1, §2.1.2','Reading §2.1.3','Reading §2.1.3',
    'Reading §2.1.3','Reading §2.1.4','Reading §2.1.4','Reading §2.1 Review','Reading §2.1 Review','Reading §2.1.5','Reading §2.1.6','Reading §2.1.6','Reading §2.1.7','Reading §2.1.7','Reading §2.1 Review',
    'Reading §2.1.4','Reading §2.1.5','Reading §2.1.1','Reading §2.1 Review','Reading §2.1 Review','Reading §2.1 Next'];
  ok('every footer names the reading as plan section 5 prints it (call 19)',eq(T.refs,REFS),T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean));
  const TITLES=['The development of atomic models','The sealed box','Too small to see','Predict now','Targets and words','Weighing the evidence','Carbon and oxygen',"Dalton's answer",'A beam in a tube',"Thomson's measurements","Thomson's model",
    'Gold foil','Inside the gold atoms','Three models so far','Warm-up',"Hydrogen's light",'Pinning down an electron','Find the electron','Putting the models in order','Evidence court: I do, we do, you do','Checkpoint routine',
    'Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 27 titles of plan section 5 (the cover the blueprint\'s lesson title)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  ok(`slides s01 to s27; data-period 1 on slides 1 to 14 and 2 on 15 to 27; concept slides t-concept wide (6 to 13, 16 to 19), slide 20 t-example`,eq(T.ids,Array.from({length:27},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.periods.every((p,i)=>p===(i<14?1:2))
    &&[6,7,8,9,10,11,12,13,16,17,18,19].every(n=>/^t-concept wide\b/.test(T.cls[n-1]))&&/^t-example\b/.test(T.cls[19]),T.cls);
  const HOSTS=['s02-sim:sealedBox','s03-sim:atomRow','s07-sim:daltonPair','s08-sim:atomModels','s09-sim:cathodeTube','s10-sim:cathodeTube','s11-sim:atomModels','s12-sim:goldFoil','s13-sim:goldFoil','s14-sim:atomModels',
    's16-sim:bohrLadder','s17-sim:uncertainty','s18-sim:cloud','s19-sim:atomModels','s20-sim:atomModels'];
  ok(`the hosts ${HOSTS.join(', ')}`,eq(T.hosts,HOSTS),T.hosts);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===2&&d.lesson===1);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides)`,T.checks.length===reg.checks&&eq(reg.periods,[[1,14],[15,27]]),{checks:T.checks.length,periods:reg.periods});
  /* 10. timers (B8) and minutes (B11) */
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s15:[60],s19:[30],s20:[120],s22:[30,60,90],s23:[30,60,90],s24:[30,60,90],s25:[180]};
  ok(`timers (B8): ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; slide 15's on frame 1; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9)&&TMR.some(x=>x.at==='s15 f1')&&!T.slots[1],TMR);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,14).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(14).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json per slide, period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (the brief's 46 and 45.75)`,T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&Math.abs(P1-46)<1e-6&&Math.abs(P2-45.75)<1e-6,T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));
  /* 11. the notes (B11) */
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const hon=where(/Honors/).filter(i=>i!==1),rq=where(/fifteen-inch shell|15-inch shell/i),tb=where(/§2\.1\.7 table/);
  ok(`B11: Honors only in slide 10's notes (${hon.join(', ')}; Millikan's e = 1.60 × 10⁻¹⁹ C there), never on screen; Rutherford's quote in slide 12's notes (${rq.join(', ')}); the §2.1.7 table in slide 19's notes (${tb.join(', ')})`,
    eq(hon,[10])&&/Millikan/.test(notesOf(9))&&/1\.60 × 10⁻¹⁹ C/.test(notesOf(9))&&!DT.some(t=>/Honors|Millikan/.test(t))&&eq(rq,[12])&&tb.includes(19),{hon,rq,tb});
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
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
  ok('no console errors',!errors.length,errors);
  L.save('chem21-deck.json',{res,mass:MW,quotients:Q,predictions:PV,checks:CV,bank:BV,words:WV,captionsBadges:CB,rest:RST,timers:TMR,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem21 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
