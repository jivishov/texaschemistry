// Chemistry audit of Lesson 2.2 as placed in the deck (brief 01 V2; plan section 10 item 2), in 2.1's pattern. facts.js recomputes every
// fact from the reading's own data (unit2/reading-2-2.html: EL, MP, MN, ME, the charge text and kinds, nucleons(), the item bank, the
// anticipation guide, GLOSS, the two On your own examples) and the lesson sheet's counts, with its own arithmetic.
// 1. On every frame that shows an animation: labels 36 px, shapes 60 px (48 px where plan call 12 allows), nothing cut at an edge, the
//    12 px panel margin, a zoom sub-unit, the layout inside its room.
// 2. At every placed instance (slide, host, stage, room; its first frame): every meta() assertion of scratch-check.js (the per-stage
//    facts of facts.js STAGES, the drawn discs and their clear space, the words per stage, the badge, the caption, the meter's end words,
//    the fills, the word chips), the drawn atoms (packing, visibility, electron gaps, the spread), the count discs, no answer on a stage a
//    check or prediction stands on, Rutherford's convention on known, the same carbon-12 drawing on slides 7, 8 and 13.
// 3. The particle table against the reading; carbon-12's nucleus share.
// 4. Plan section 10 item 2's forbidden list with its exemptions: no ellipsis; no average atomic mass on screen (exempt: slide 22's
//    label "Next lesson: Average atomic mass", the lesson map's title); no configuration; no "neutral" or "no charge" and no --neu disc before
//    slide 6's answer frame; no "neutron" before slide 6's rule card (exempt: slide 4's Q1, slide 5's targets); no "isotope" before slide
//    10's rule card (exempt: slide 5's target 2.2.4); no "ion", "cation" or "anion" before slide 12 (exempt: slide 5's target 2.2.5 and
//    slide 8's check, the plan's b-s-z, whose option C is "A carbon ion"). On screen means the slide's body, every canvas and the cue;
//    the slide titles (h2 and a cue's "slide N: Title") are the plan's own and exempt.
// 5. Every prediction before its outcome and no outcome on its frames (DOM outside the prediction, canvas, cue).
// 6. Every check: its frame then its answer frame, no answer before it (DOM, canvas from the check frame, cue), the right option alone
//    marked; the letters of B3; options, right option and feedback against the bank item (b-s-chad, b-r4, b-s-z, b-r8, b-r9, b-r11) or
//    the On your own (iron-56, Al³⁺) each cuts; B3's layouts (slide 9's one row measured at 44 px). Predict now (B4) against LESSON.ag
//    (ag1, ag4, ag2) and slide 20's answers B, A, C.
// 7. The word cards and every cognate against GLOSS (Spanish exact; isótopos and electrolitos the glossary's plural), each on its slide
//    and first shown at its card (B5).
// 8. B6 and B7 frame by frame; no DOM badge or caption.
// 9. The legend's six entries and caption as 2.1's (read from unit2/slides-2-1.html); footers, titles, ids, periods, templates, hosts,
//    the registry entry.
// 10. Timers (B8) and minutes (B11, budget.json). 11. The notes (B11). 12. Motion: every stage change on a shown host follows a frame
//    that shows it; every animation that enters a frame opens at rest (motion on: 150 ms, 1100 ms, 3 s). 13. One caption row per band.
// 14. The minus sign (the orchestrator's P3 decision 8): every formula line, charge and difference uses "−" (U+2212), never a hyphen,
//    in the DOM text, the feedback lines and every canvas text of every frame; a hyphen only joins a name ("carbon-12", "Warm-up").
// 15. Slide 10's drawn options (P3 decision 9): the symbol 90 px or more, A and Z 48 px or more, one row.
// 16. R1 (step 02): every frame the walk captures is at rest: each stage change on a shown host, reached by PageDown with motion on, at
//    1100 ms after the press (walk.js's capture) runs or waits no play and draws what it draws at 3 s; the plays the deck shows are listed;
//    slide 12 f7 (proton) shows its own texts at that moment.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,BADGE,NOSCALE,C12CAP,RUTH_CAP,r1}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
const nb=s=>String(s==null?'':s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).toLowerCase().replace(/[^a-z0-9,/ ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
const overlap=(a,b)=>{const A=words(a),B=new Set(words(b).map(w=>w.slice(0,5)));return A.length?A.filter(w=>B.has(w.slice(0,5))).length/A.length:0};
/* the canvas's own fill and text events (scratch-check.js's) */
function events(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fl=P.fill,sk=P.stroke;
  const rec=(c,kind,v,t)=>{const h=c.canvas&&c.canvas.parentNode,B=h&&h.__boxes;if(!B||c.globalAlpha<=.01)return;
    (B.ev||(B.ev=[])).push([kind,typeof v==='string'?v:'gradient',t==null?null:String(t),Math.round(c.globalAlpha*100)/100])};
  P.fillText=function(s){rec(this,'text',this.fillStyle,s);return ft.apply(this,arguments)};
  P.fill=function(){rec(this,'fill',this.fillStyle);return fl.apply(this,arguments)};
  P.stroke=function(){rec(this,'stroke',this.strokeStyle);return sk.apply(this,arguments)}}
const INIT='('+instrument.toString()+')();('+events.toString()+')();';
const FLOOR48=k=>/^chadwick:(fire|fields|knock)$|^buildAtom:al27$|^ionMeter:/.test(k);
const BADGED=['chadwick:setup','chadwick:fire','chadwick:fields','chadwick:knock'];
const CAPTIONED=['iodinePair:inside','atomScale:sum','chadwick:helium','isoSymbol:pair',...Object.keys(F.BUILD).map(s=>'buildAtom:'+s)];
const ATOMS=['atomScale:c12','atomScale:scale','atomScale:mass','atomScale:sum','buildAtom:c12','buildAtom:addp','buildAtom:addn','buildAtom:f19','buildAtom:al27','buildAtom:fe56'];
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:INIT,theme});await page.evaluate(F.PANEL22);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text of the slide's body in pieces (each with
     its innermost block and its check card), the DOM badges and captions, the answer line, the marked options, the cue, the caption rows */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
    const nb=s=>s.replace(/[\s\u00a0]+/g,' ').trim();
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')];
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),texts:me.texts||[],panel:window.__panel22(h.id)}});
        const pieces=[];const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;
        while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes'))continue;if(!vis(p)||!n.nodeValue.trim())continue;
          const b=p.closest('.blk'),c=p.closest('.check,.checkrow');pieces.push({b:b?(b.id||b.dataset.b||''):'',c:c?c.id:'',t:n.nodeValue,cap:!!p.closest('.ican')})}
        const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>nb(b.textContent));
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>nb(e.textContent));
        const ck=document.getElementById(S.id+'-check'),ans=document.getElementById(S.id+'-ans');
        const on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        const rows=[...S.el.querySelectorAll('.stack')].map(st=>[...st.children].filter(c=>c.matches('.caprow,.line')&&vis(c)).map(c=>c.id)).filter(a=>a.length>1);
        const neuDom=[...S.el.querySelectorAll('.pd-n,.f-neu,.i-neu')].filter(vis).length+[...S.el.querySelectorAll('use')].filter(u=>vis(u.closest('svg'))&&(()=>{const sy=document.querySelector((u.getAttribute('href')||'').trim());return !!sy&&!!sy.querySelector('.f-neu')})()).length;
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,pieces,badges,caps,rows,neuDom,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id+' '+(o.className.match(/\b(right|wrong)\b/)||[''])[0]):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid),fIdx=(sid,pred)=>slideFR(sid).findIndex(pred);
  const textOf=(x,skip)=>nb(x.pieces.filter(p=>!(skip&&skip(p))).map(p=>p.t).join(' '));
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines), the notes, the word cards, the checks */
  const DT=await page.evaluate(()=>Deck.slides.map(S=>{const c=S.el.cloneNode(true);c.querySelectorAll('script,svg,style,.notes').forEach(x=>x.remove());c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));
    return (c.textContent+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ')).replace(/[\s\u00a0]+/g,' ').trim()}));
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const T=await page.evaluate(()=>{const t=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' ').trim():null;
    return {ids:Deck.slides.map(S=>S.id),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),periods:Deck.slides.map(S=>+S.el.dataset.period),
      cls:Deck.slides.map(S=>S.el.className.replace(/^slide /,'').replace(/\s*\bcurrent\b/,'').trim()),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      checks:[...document.querySelectorAll('.card.check[id$="-check"],.checkrow')].map(c=>+c.closest('.slide').id.slice(1)),
      wc:[...document.querySelectorAll('.wcard')].map(c=>{const tt=c.querySelector('.t'),es=tt&&tt.querySelector('.es');const term=tt?[...tt.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
        return {slide:c.closest('.slide').id,id:c.id,term,es:es?es.textContent.replace(/^\(|\)$/g,''):null,m:t(c.querySelector('.m')),icon:!!c.querySelector('svg use')}}),
      es:[...document.querySelectorAll('.slide .es')].filter(e=>!e.closest('.notes,.wcard')).map(e=>({slide:e.closest('.slide').id,t:e.textContent.replace(/^\(|\)$/g,'')})),
      ck:[...document.querySelectorAll('.card.check[id$="-check"],.checkrow')].map(c=>({id:c.id,q:t(c.querySelector('.q')).replace(/^Check: /,''),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay||'',
        cls:(c.querySelector('.opts')||{className:''}).className,
        opts:[...c.querySelectorAll('.opt')].map(o=>({id:o.id,L:t(o.querySelector('b')),t:t(o.querySelector('span')),az:[...o.querySelectorAll('.az>span')].map(x=>+x.textContent),sy:t(o.querySelector('.sy')),ok:o.dataset.ok,fb:o.dataset.fb})),ans:t(c.querySelector('.ans')),mode:c.dataset.mode||''})),
      pn:['s04-q1','s04-q2','s04-q3'].map(id=>{const e=document.getElementById(id);return e?{id,mode:e.dataset.mode||'',lay:(e.querySelector('.opts')||{dataset:{}}).dataset.lay,q:t(e.querySelector('.q')),opts:[...e.querySelectorAll('.opt')].map(o=>t(o.querySelector('b'))+' '+t(o.querySelector('span')))}:null}),
      p20:[1,2,3].map(k=>{const e=document.getElementById('s20-p'+k);return e?{q:t(e.querySelector('.q')),L:t(e.querySelector('.opt b')),o:t(e.querySelector('.opt span')),r:t(e.querySelector('.reason'))}:null}),
      ptab:[...document.querySelectorAll('#s06-tbl tbody tr')].map(r=>[...r.querySelectorAll('td')].map(td=>{const c=td.cloneNode(true);c.querySelectorAll('.pd').forEach(x=>x.remove());return t(c)})),ptabDisc:[...document.querySelectorAll('#s06-tbl tbody tr')].map(r=>{const d=r.querySelector('.pd');return d?d.className.replace('pd ',''):null}),
      slots:Deck.slides.map(S=>!!S.el.querySelector('.timer'))}});
  /* tokens for the fills (scratch-check.js's names) */
  const C=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};
    const o={};['card2','ink','neu','ok','bad'].forEach(n=>o[n]=hex(cs.getPropertyValue('--'+n).trim()));return o});

  /* 1. every frame that shows an animation */
  let frames=0;const AT={};
  for(const x of FR){for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,k=v.sim+':'+v.stage,fl=FLOOR48(k)?48:60,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(k!=='isoSymbol:notation'&&!(m.minShape>=fl))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    if(bad.length)ok(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): labels 36 px, shapes 60 px (48 px by call 12), nothing cut, 12 px inside the panel, a zoom sub-unit, inside its room`,false,bad)}}
  const FL=FR.filter(x=>x.hosts.some(h=>h.shown)),SH=[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown)));
  ok(`every frame that shows an animation (${frames} host-frames on ${FL.length} frames): labels 36 px or more, shapes 60 px or more (48 px where call 12 allows), nothing cut at an edge, 12 px inside the panel, a zoom sub-unit, inside its room (smallest label ${Math.min(...SH.map(h=>h.minFont))} px, margin ${Math.min(...SH.map(h=>h.panel.min))} px)`,
    !res.some(r=>!r.pass)&&frames===FL.length&&frames===57);

  /* 2. every placed instance: scratch-check.js's per-stage assertions, the facts of STAGES */
  const placed=Object.values(AT),metas={};
  for(const {x,v} of placed){const k=v.sim+':'+v.stage,key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}, room ${v.meta.room||'-'})`,fl=FLOOR48(k)?48:60;
    const V=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id],B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      return {meta:m.meta(),discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[]}},[x.s,x.f,v.id]);
    const m=V.meta;if(!metas[k])metas[k]=Object.assign({},m,{__v:V,__at:key,__sid:x.sid});
    const bad=[];const chk=(n,p,i)=>{if(!p)bad.push(n+(i===undefined?'':' '+JSON.stringify(i)))};
    const small=V.discs.filter(d=>2*d.r<fl-.01).map(d=>{const inRect=V.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1),
      hub=m.dialC&&Math.hypot(d.cx-m.dialC[0],d.cy-m.dialC[1])<=.6&&Math.abs(d.r-m.hub)<=.1;return {r:r1(d.r),detail:inRect||hub}});
    chk(`every drawn disc ${fl} px across or more but the details`,small.every(s=>s.detail),small.filter(s=>!s.detail));
    const own=l=>V.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;V.labels.filter(l=>!own(l)).forEach(l=>V.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    chk('every label 4 px or more clear of every disc it does not sit in',!isFinite(lg)||lg>=4,{lg,lw});
    const A=m.atom,nuc=d=>k==='isoSymbol:pair'||(A&&A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)),ov=[];
    for(let a=0;a<V.discs.length;a++)for(let b=a+1;b<V.discs.length;b++){const p=V.discs[a],q=V.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01&&!(nuc(p)&&nuc(q)))ov.push([r1(p.cx),r1(p.cy)])}
    chk('no two discs overlap but packed nucleons',!ov.length,ov);
    const Tx=m.texts||[],J=Tx.join(' ');
    const bw=Tx.filter(t=>F.ANY_STAGE.test(t)).concat(F.EARLY_NEU.includes(k)?Tx.filter(t=>F.NEUTRAL.test(t)):[],F.PRE_ISO(k)?Tx.filter(t=>/isotope/i.test(t)):[],F.PRE_ION(k)?Tx.filter(t=>/\b(ion|ions|cation|anion)\b/i.test(t)):[]);
    chk('no forbidden word for the stage',!bw.length,bw);
    chk('the badge as B7',BADGED.includes(k)?Tx.includes(BADGE)&&m.badge===BADGE:!Tx.includes(BADGE)&&!m.badge,m.badge);
    chk('the caption as B6',CAPTIONED.includes(k)?m.caption===NOSCALE&&J.includes(NOSCALE):k==='atomScale:c12'?m.caption===C12CAP&&Tx.includes(C12CAP)&&!J.includes('A real'):!J.includes('Not to scale. A real')&&(k!=='atomScale:known'||J.includes(RUTH_CAP)),m.caption);
    if(v.sim==='ionMeter'){const early=F.IM_EARLY.includes(v.stage),w=Tx.filter(t=>/\b(anion|cation)\b/.test(t));
      chk(early?'no "anion" or "cation" before the rule card':'the end words "anion" and "cation"',early?!w.length&&(v.stage!=='na+'||m.shown.chips.includes('ion')):Tx.includes('anion')&&Tx.includes('cation'),w)}
    const fills=V.ev.filter(e=>e[0]==='fill').map(e=>e[1]),cols=V.ev.map(e=>e[1]);
    if(F.EARLY_NEU.includes(k))chk('no --neu disc before slide 6\'s answer',!fills.includes(C.neu));
    if(k==='chadwick:knock')chk('the neutral particle a --neu disc',fills.includes(C.neu));
    chk('no green or red',!cols.includes(C.ok)&&!cols.includes(C.bad));
    V.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&['stable','radioactive','iodine','carbon','nitrogen','fluorine','aluminum','iron','sodium','chlorine','magnesium','oxygen','ion','neutral atom','the element','the isotope','the charge'].includes(e[2]))
      .forEach(([e,j])=>{const f=V.ev.slice(0,j).reverse().find(q=>q[0]==='fill');chk(`the word chip "${e[2]}" --ink on --card2`,e[1]===C.ink&&f&&f[1]===C.card2)});
    if(F.NO_ANSWER[k]){const h=F.NO_ANSWER[k](m);chk('no answer on the stage (brief A3)',!h.length,h)}
    ok(`${key}: scratch-check's per-stage assertions (discs ${fl} px or details, labels clear of discs (least ${isFinite(lg)?r1(lg):'-'} px), no overlaps, the words, badge and caption, the fills and word chips${F.NO_ANSWER[k]?', no answer':''})`,!bad.length,bad);
    F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage).forEach(([,,fn])=>{let o;try{o=fn(m)}catch(e){o=[k+': the facts ('+e.message+')',false]}ok(`${key}: ${o[0]}`,o[1],o[1]?undefined:o[2])})}
  const unplaced=F.STAGES.filter(([sim,st])=>!metas[sim+':'+st]).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${Object.keys(metas).length} of the ${F.STAGES.length} stages of plan section 4; not shown: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===35,unplaced);
  /* the drawn atoms at their first placed instance */
  for(const k of ATOMS){const m=metas[k];if(!m)continue;const A=m.atom,V=m.__v,gp=F.atomGaps(A,m.p,m.n),bad=[];
    if(A.nucleons.length){const pk=F.packing(A,m.p,m.n,A.rb),base=k==='buildAtom:addp'||k==='buildAtom:addn'?F.packing(metas['buildAtom:c12'].atom,6,6,30).flags:null;
      const flagsOk=base?eq(pk.flags.slice(0,12),base)&&pk.flags[12]===(k==='buildAtom:addp'?1:0):eq(pk.flags,pk.readingFlags);if(!(pk.pos&&pk.n===m.p+m.n&&flagsOk))bad.push('packing');
      const order=V.discs.filter(d=>A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)).map(d=>({x:d.cx,y:d.cy,r:d.r-1.5})),vs=F.visible(order);
      if(!(order.length===m.p+m.n&&Math.min(...vs)>=.85))bad.push('visible '+r1(Math.min(...vs)*100)+'%')}
    if(!((gp.ee==null||gp.ee>=12)&&(gp.en==null||gp.en>=16)))bad.push('gaps '+JSON.stringify(gp));
    let sp=null;if(A.electrons.length>=8){sp=F.eSpread(A,m.p,m.n);if(!(sp.spread>=40&&sp.win<=5))bad.push('spread '+sp.spread+'% win '+sp.win)}
    if(m.labelGap!=null&&!(m.labelGap>=12))bad.push('label gap '+m.labelGap);
    ok(`${m.__at}: the drawn atom (${m.p} + ${m.n} nucleons at the reading's nucleons() positions, each 85% visible; ${A.electrons.length} electrons 12 px apart${gp.en!=null?', 16 px from the nucleus':''}${sp?', spread '+sp.spread+'% of the band, at most '+sp.win+' within ±10 px':''})`,!bad.length,bad)}
  { const rel=A=>({n:A.nucleons.map(q=>[r1(q.x-A.x),r1(q.y-A.y),q.p?1:0]),e:A.electrons.map(e=>[r1(e[0]-A.x),r1(e[1]-A.y)])});
    const C3=['atomScale:c12','buildAtom:c12','atomScale:sum'].map(k=>[k,metas[k]]).filter(([,m])=>m).map(([k,m])=>[m.__sid,rel(m.atom)]),R=F.nucleonsR(6,6,30).list.map(q=>[r1(q.x),r1(q.y),q.pr?1:0]);
    const same=C3.length===3&&C3.every(([,a])=>a.n.length===12&&a.e.length===6&&a.n.every((q,j)=>Math.hypot(q[0]-C3[0][1].n[j][0],q[1]-C3[0][1].n[j][1])<=.6&&q[2]===C3[0][1].n[j][2])&&a.e.every((e,j)=>Math.hypot(e[0]-C3[0][1].e[j][0],e[1]-C3[0][1].e[j][1])<=.6));
    ok(`the same carbon-12 layout on slides ${C3.map(c=>sn(c[0])).join(', ')} (12 nucleons and 6 electrons at the same places within 0.6 px, the reading's packing)`,same&&eq(C3.map(c=>c[0]),['s07','s08','s13'])&&C3[0][1].n.every((q,j)=>Math.hypot(q[0]-R[j][0],q[1]-R[j][1])<=.6&&q[2]===R[j][2])) }
  { const fe=metas['buildAtom:fe56'],c=fe&&fe.count,io=metas['iodinePair:inside'];
    ok(`${fe?fe.__at:'buildAtom fe56'}: iron-56's nucleus a count disc (26 and 30), no nucleon drawn; ${io?io.__at:'iodinePair inside'}: two count discs`,!!c&&c.p===26&&c.n===30&&!fe.atom.nucleons.length&&!!io&&io.__v.discs.filter(d=>d.r>60).length===2) }
  { const u=metas['atomScale:known'];if(u){F.ruthConvention([{at:u.__at,ruth:u.ruth}]).forEach(([n,p,i])=>ok(n,p,i));
    ok(`${u.__at}: the electrons at 2.1's RUTH_E`,eq(F.RUTH_E_21,u.ruth.angles.map((a,j)=>[a,u.ruth.frac[j]])))} }

  /* 3. the particle table against the reading (relative masses from MP, MN, ME; charges and places), carbon-12's nucleus share */
  /* the reading's own table (its first: particle, relative mass, charge, location) and its precise mass ratio */
  const RD=fs.readFileSync(path.join(__dirname,'../../../../../unit2/reading-2-2.html'),'utf8');
  const RT=[...RD.matchAll(/<tr><td><b>(Proton|Neutron|Electron)<\/b>\s*([^<]*)<\/td><td>([^<]*)<\/td><td>([^<]*)<\/td><td>([^<]*)<\/td>/g)].slice(0,3).map(m=>[m[1].toLowerCase()+' '+m[2].trim(),m[3],m[4],m[5]]);
  const prec=+(/the precise value is (\d+\.\d+)/.exec(RD)||[])[1],relE=Math.round(prec),PTW=[['proton p⁺','1','+1','nucleus','pd-p'],['neutron n⁰','1','0','nucleus','pd-n'],['electron e⁻','about 1/'+relE,'−1','electron cloud','pd-e']];
  ok(`slide 6: the particle table as the reading's (${T.ptab.map(r=>r.join(' | ')).join('; ')}; the reading's ${RT.map(r=>r.join(' | ')).join('; ')}); relative masses from MP, MN, ME in u (${(F.MN/F.MP).toFixed(4)} and 1/${(F.MP/F.ME).toFixed(2)}, within 0.2% of the reading's precise 1/${prec}), rounded 1 and about 1/${relE}; each row opening with its disc`,
    eq(T.ptab,PTW.map(r=>r.slice(0,4)))&&eq(RT.map(r=>r.slice(1)),PTW.map(r=>r.slice(1,4)))&&eq(T.ptabDisc,PTW.map(r=>r[4]))&&Math.round(F.MN/F.MP)===1&&Math.abs(F.MP/F.ME-prec)/prec<.002&&relE===1836,{deck:T.ptab,reading:RT});
  ok(`carbon-12's nucleus share ${(Math.round(F.share(6,6,6)*100)/100)}% (MP, MN, ME), above 99.9%`,F.share(6,6,6)>99.9);

  /* 4. forbidden on screen and on every canvas (plan section 10 item 2) */
  const canvasT=[].concat(...FR.map(x=>cvs(x).map(t=>({at:x.sid+' f'+x.f,t}))));
  const titleRe=new RegExp('slide \\d+: ('+T.titles.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');const cueOf=x=>x.cue.replace(titleRe,'');
  ok(`no ellipsis in any slide's text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts of shown hosts)`,!DT.some(t=>/…|\.\.\./.test(t))&&!canvasT.some(x=>/…/.test(x.t)),DT.map((t,i)=>/…|\.\.\./.test(t)?i+1:0).filter(Boolean));
  const AAM=DT.map((t,i)=>{const u=i===21?t.replace(/Next lesson: Average atomic mass(?![\w.])/,''):t;return /average atomic mass/i.test(u)?i+1:0}).filter(Boolean);
  ok('no average atomic mass on screen (exempt: slide 22\'s label "Next lesson: Average atomic mass", the lesson map\'s title, without a period) and no configuration',!AAM.length&&!DT.some(t=>/configuration|1s²/i.test(t))&&!canvasT.some(x=>F.ANY_STAGE.test(x.t)),AAM);
  const at=(sid,id)=>fIdx(sid,x=>x.on.includes(id)),before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||(x.sid===sid&&x.f<f));
  const a6=fIdx('s06',x=>x.ans),r6=at('s06','s06-rule'),r10=at('s10','s10-rule');
  const scan=(list,re,skip)=>list.filter(x=>re.test(textOf(x,skip))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.sid+' f'+x.f);
  const N1=scan(before('s06',a6),/\bneutral\b|no charge/i,p=>p.c==='s06-check'),N2=before('s06',a6).filter(x=>x.neuDom).map(x=>x.sid+' f'+x.f);
  ok(`no "neutral" or "no charge" on screen, a canvas or a cue, and no --neu disc in the DOM, before slide 6's answer frame (frame ${a6}; exempt: the check's own options on its frame; the canvases' fills at every placed instance above)`,a6>0&&!N1.length&&!N2.length,{N1,N2});
  const N3=scan(before('s06',r6),/neutron/i,p=>p.b==='s04-q1'||p.c==='s04-q1'||p.cap);
  ok(`no "neutron" in a frame, card, chip, caption, word, stage label or cue before slide 6's rule card (frame ${r6}; exempt: slide 4's Q1 and slide 5's targets)`,r6>0&&!N3.length,N3);
  const I1=scan(before('s10',r10),/isotop/i,p=>p.cap);
  ok(`no "isotope" before slide 10's rule card (frame ${r10}; exempt: slide 5's target 2.2.4)`,r10>0&&!I1.length,I1);
  const I2=scan(before('s12',0),/\b(ions?|cations?|anions?)\b/i,p=>p.cap||(p.c==='s08-check'&&/^A carbon ion$/.test(nb(p.t))));
  ok('no "ion", "cation" or "anion" before slide 12 (exempt: slide 5\'s target 2.2.5; slide 8\'s check option C "A carbon ion" and its feedback, the plan\'s b-s-z)',!I2.length,I2);

  /* 14. the minus sign (P3 decision 8): a hyphen-minus never stands for minus in any slide text, feedback line or canvas text. A
     formula, difference or charge: a hyphen between spaces ("8 - 2"), between two numbers ("8-2"), or before a number after a space,
     "(", "=" or ":" ("charge -1"); a name keeps its hyphen ("carbon-12": a letter before it) */
  const HYM=/\s-\s|\d\s*-\s*\d|(^|[\s(=:+×÷])-\s?\d|\b[AZ]\s*-\s*[AZ]\b/;
  const hyDom=DT.map((t,i)=>HYM.test(t)?'slide '+(i+1)+': '+(t.match(new RegExp('.{0,24}(?:'+HYM.source+').{0,24}'))||[''])[0]:null).filter(Boolean);
  const hyCv=[...new Set(canvasT.filter(x=>HYM.test(x.t)).map(x=>x.at+': '+x.t))];
  const MIN=DT.map(t=>(t.match(/[0-9A-Za-z)][\s\u00a0]?−[\s\u00a0]?[0-9A-Za-z(]/g)||[]).length).reduce((a,b)=>a+b,0),MCV=new Set(canvasT.filter(x=>/−/.test(x.t)).map(x=>x.t)).size;
  ok(`the minus sign: no hyphen-minus as a minus in any slide's text and feedback (22 slides) or in any canvas text of a shown host (${canvasT.length} texts); every formula line, difference and charge uses "−" (U+2212: ${MIN} formula uses in the DOM, ${MCV} distinct canvas texts with "−")`,
    !hyDom.length&&!hyCv.length&&MIN>0,{hyDom,hyCv});
  /* 15. slide 10's drawn options (P3 decision 9): the element symbol 90 px or more, A and Z 48 px or more, the three in one row */
  { const Z10=await page.evaluate(()=>{const i=Deck.slides.findIndex(S=>S.id==='s10'),f=Deck.slides[i].frames.findIndex((fr,k)=>{Deck.go(i,k);const c=document.getElementById('s10-check');return c&&c.getClientRects().length&&getComputedStyle(c).visibility==='visible'});Deck.go(i,f);
      const px=e=>parseFloat(getComputedStyle(e).fontSize);return [...document.querySelectorAll('#s10-opts .opt')].map(o=>({sy:px(o.querySelector('.sy')),az:[...o.querySelectorAll('.az>span')].map(px),top:Math.round(o.getBoundingClientRect().top)}))});
    ok(`slide 10's drawn options at their check frame: the symbol ${[...new Set(Z10.map(o=>o.sy))].join(', ')} px (90 or more), A and Z ${[...new Set([].concat(...Z10.map(o=>o.az)).map(v=>+v.toFixed(2)))].join(', ')} px (48 or more), ${new Set(Z10.map(o=>o.top)).size} row`,
      Z10.length===3&&Z10.every(o=>o.sy>=90&&o.az.length===2&&o.az.every(v=>v>=48))&&new Set(Z10.map(o=>o.top)).size===1,Z10) }

  /* 5. predictions: each before its outcome; no outcome on its frames (the text outside the prediction itself, the canvas, the cue) */
  const PR=[['s02','s02-l1',{host:'s02-sim',stage:'same'},/53 protons|same 53/i],['s06','s06-p1',{block:'s06-p6'},/neutron|about a proton's mass|same mass as a proton/i],
    ['s06','s06-p4',{host:'s06-sim',stage:'fields'},/not bent|did not bend|no bend/i],['s07','s07-p1',{host:'s07-sim',stage:'scale'},/too small to see|in here/i],
    ['s08','s08-p1',{host:'s08-sim',stage:'addp'},/nitrogen|different element|\b7 protons/i],['s10','s10-pr',{block:'s10-p0'},/neutrons?\b/i],
    ['s11','s11-p0',{host:'s11-sim',stage:'inside'},/\b(74|78)\b|neutrons|stable|radioactive|isotopes/i],['s12','s12-p1',{host:'s12-sim',stage:'na+'},/\+1|Na⁺|unmatched/],
    ['s12','s12-p3',{host:'s12-sim',stage:'proton'},/magnesium|12 protons|new element|different element/i]];
  const PV=PR.map(([sid,id,o,re])=>{const R=slideFR(sid),pf=R.findIndex(x=>x.on.includes(id)),of=R.findIndex((x,j)=>j>pf&&(o.block?x.on.includes(o.block):x.hosts.some(h=>h.id===o.host&&h.shown&&h.stage===o.stage)));
    const open=R.slice(pf,of),leak=open.filter(x=>re.test(textOf(x,p=>p.b===id))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.f);
    return {sid,id,pf,of,leak,pass:pf>=0&&of>pf&&!leak.length}});
  ok(`every prediction comes before its outcome and no outcome shows on its frames, on a canvas or in a cue while it is open (${PV.map(p=>p.sid+' '+p.id+' f'+p.pf+' → f'+p.of).join('; ')})`,PV.every(p=>p.pass),PV.filter(p=>!p.pass));

  /* 6. the checks */
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'B',s10:'C',s11:'A',s12:'C',s15:'B'};
  const ANS={s06:/no charge|neutral/i,s07:/1\/1836|nearly massless|space is not mass/i,s08:/carbon-13|mass number 13/i,s09:/iron|30 neutrons|56 − 26/i,s10:/37 over 17|mass number, 37/i,
    s11:/same electrons|react almost the same/i,s12:/chloride|Cl⁻|17 − 18/,s15:/Al³⁺|13 − 10|cation, Al/};
  const CANS=Object.assign({},ANS,{s12:/chloride|Cl⁻|charge −1/});
  const CV=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),id=sid+'-check',qf=R.findIndex(x=>x.checkShown),af=R.findIndex(x=>x.ans),c=T.ck.find(k=>k.id===id);
    const early=R.slice(0,af).filter(x=>x.ans||x.marked.length||ANS[sid].test(textOf(x,p=>p.c===id))||(x.f>=qf&&cvs(x).some(t=>CANS[sid].test(t)))||ANS[sid].test(cueOf(x))).map(x=>x.f);
    const A=R[af]||{marked:[],checkShown:false},right=c?c.opts.filter(o=>o.ok==='1').map(o=>o.L):[];
    return {sid,qf,af,early,right,marked:A.marked,pass:qf>=0&&af===qf+1&&A.checkShown&&!early.length&&eq(right,[RIGHT[sid]])&&c.ans.startsWith(RIGHT[sid]+'. ')&&eq(A.marked,[sid+'-'+RIGHT[sid].toLowerCase()+' right'])
      &&c.opts.every(o=>o.ok==='1'?/^Right\. /.test(o.fb):!/^Right/.test(o.fb))}});
  ok(`eight checks on slides 6 to 12 and 15, letters ${CV.map(c=>c.right.join('')).join(', ')} (B3: B, C, A, B, C, A, C, B); each: its check frame then its answer frame with the check on screen, no answer line, marked option or answer words (outside the check, on a canvas from the check frame, or in a cue) before it, the answer line opening with its letter, that option alone marked right, "Right." on the right feedback only`,
    CV.every(c=>c.pass)&&eq(T.checks,[6,7,8,9,10,11,12,15]),CV.filter(c=>!c.pass));
  const BANK={s06:'b-s-chad',s07:'b-r4',s08:'b-s-z',s11:'b-r9',s12:'b-r11'};
  const capFirst=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const BV=Object.entries(BANK).map(([sid,bid])=>{const it=F.item(bid),c=T.ck.find(k=>k.id===sid+'-check');
    const map=c.opts.map(o=>{const sc=it.opts.map(b=>nb(o.t)===nb(capFirst(b[0]))?2:Math.min(overlap(o.t,b[0]),overlap(b[0],o.t)));const best=sc.indexOf(Math.max(...sc));return {L:o.L,best,score:+Math.min(1,sc[best]).toFixed(2),rightBank:it.opts[best][1]===1,rightDeck:o.ok==='1',fbScore:+overlap(o.fb.replace(/^Right\. /,''),it.opts[best][2].replace(/^Correct\. /,'')).toFixed(2)}});
    const bij=new Set(map.map(m=>m.best)).size===map.length&&map.length===it.opts.length;
    return {sid,bid,obj:it.obj,map,stem:+overlap(c.q,it.q).toFixed(2),pass:bij&&map.every(m=>m.score>=.3&&m.rightBank===m.rightDeck)&&map.filter(m=>!m.rightDeck).every(m=>m.fbScore>=.25)&&overlap(c.q,it.q)>=.5}});
  ok(`the bank checks against their items (${BV.map(b=>'slide '+sn(b.sid)+' '+b.bid+' ('+b.obj+')').join(', ')}): the stem, each option a cut of one bank option (one to one), the right option the bank's, each wrong option's feedback the bank's reason cut (overlap: ${BV.map(b=>sn(b.sid)+' stem '+b.stem+' '+b.map.map(m=>m.L+m.score+'/'+m.fbScore).join(' ')).join('; ')})`,BV.every(b=>b.pass),BV.filter(b=>!b.pass));
  { const it=F.item('b-r8'),c=T.ck.find(k=>k.id==='s10-check');
    const bank=it.opts.map(o=>{const m=/A = (\d+) on top, Z = (\d+) on the bottom, then (\w+)/.exec(o[0]);return {A:+m[1],Z:+m[2],sy:m[3],ok:o[1]}});
    const deck=c.opts.map(o=>({A:o.az[0],Z:o.az[1],sy:o.sy,ok:o.ok==='1'?1:0}));
    const one=deck.every(d=>bank.some(b=>b.A===d.A&&b.Z===d.Z&&b.sy===d.sy&&b.ok===d.ok))&&deck.length===bank.length;
    ok(`slide 10's check against b-r8: three drawn symbols (${deck.map(d=>d.A+'/'+d.Z+' '+d.sy).join(', ')}) the bank's three options (A over Z, then the symbol), the right one ${bank.find(b=>b.ok).A} over ${bank.find(b=>b.ok).Z} (chlorine-37: Z ${17}, n ${37-17}); one row in its band`,one&&c.id==='s10-check'&&c.lay==='row'&&overlap(c.q,it.q)>=.5,{deck,bank}) }
  /* the distractors' elements the reading's EL does not hold, from the periodic table */
  const PT={25:'manganese',27:'cobalt',30:'zinc'},elOf=z=>F.EL[z]?F.EL[z][1]:PT[z];
  { const c=T.ck.find(k=>k.id==='s09-check'),I=F.IRON,opts=c.opts.map(o=>{const m=/^(\w+) \(Z = (\d+)\)$/.exec(o.t);return m?{el:m[1],Z:+m[2],ok:o.ok==='1'}:null});
    ok(`slide 9's check against the reading's On your own ("${F.OYO[0].text}"): ${I.p} protons, A ${I.A} → ${I.n} neutrons, ${I.el} (EL); each option an element with its own Z (EL; manganese, cobalt and zinc from the periodic table) (${opts.map(o=>o&&o.el+' '+o.Z).join(', ')}), the right one ${I.el}; the answer "${c.ans}"; 2 × 2`,
      opts.every(o=>o&&elOf(o.Z)===o.el)&&opts.filter(o=>o.ok).length===1&&opts.find(o=>o.ok).Z===I.p&&opts.some(o=>o.Z===I.n)&&c.q.includes(I.p+' protons and mass number '+I.A)&&c.ans.includes(I.A+' − '+I.p+' = '+I.n)&&c.ans.includes(I.el+'-'+I.A)&&c.lay==='g22',opts) }
  { const c=T.ck.find(k=>k.id==='s15-check'),A=F.AL,r=c.opts.find(o=>o.ok==='1');
    ok(`slide 15's check against the reading's On your own ("${F.OYO[1].text}"): ${A.p} − ${A.e} = +${A.q}, a ${A.kind}, ${A.sym} (worked in facts.js); the right option "${r.t}"; the others the anion and the neutral atom; one row`,
      r.t===A.kind+', '+A.sym&&c.opts.some(o=>o.t==='anion, Al³⁻')&&c.opts.some(o=>o.t==='neutral atom')&&c.q.includes(A.p+' protons and '+A.e+' electrons')&&c.ans.includes(A.p+' − '+A.e+' = +'+A.q)&&c.ans.includes(A.sym)&&c.lay==='row',c.opts) }
  /* B3's layouts: slides 7, 8, 11, 12 stacked; slide 6 one row if it fits, else stacked; slide 10 and 15 one row; slide 9 one row at 44 px if it fits, else 2 × 2 */
  const LAY=await page.evaluate(()=>{const out={};for(const id of ['s06','s07','s08','s09','s10','s11','s12','s15']){const i=+id.slice(1)-1,S=Deck.slides[i],f=S.frames.findIndex((fr,k)=>{Deck.go(i,k);const c=document.getElementById(id+'-check');return c&&c.getClientRects().length&&getComputedStyle(c).visibility==='visible'});
      Deck.go(i,f);const o=document.getElementById(id+'-opts'),kids=[...o.children],top=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().top))).size,left=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().left))).size;
      let row44=null;if(id==='s09'){/* layout px (the slide's own units): the four options at 44 px, each at its one-line width, with the row's 24 px gaps, against the options' box */
        const c=o.cloneNode(true);c.className='opts';c.removeAttribute('id');c.style.cssText='position:absolute;visibility:hidden;display:flex;flex-wrap:nowrap;column-gap:24px;width:max-content';[...c.children].forEach(k=>{k.removeAttribute('id');k.style.fontSize='44px';k.style.flex='none';k.style.whiteSpace='nowrap'});o.parentNode.append(c);
        const need=c.offsetWidth;row44={fits:need<=o.offsetWidth,need,have:o.offsetWidth};c.remove()}
      out[id]={rows:top,cols:left,n:kids.length,row44}}return out});
  const shape=v=>v.rows===1?'row':v.cols===1?'stacked':v.rows===2&&v.cols===2&&v.n===4?'2x2':'other';
  ok(`B3's option layouts as built (${Object.entries(LAY).map(([k,v])=>sn(k)+' '+shape(v)).join(', ')}): slides 7, 8, 11, 12 stacked; slide 6 one row if it fits, else stacked (lay "row"); slides 10 and 15 one row; slide 9 2 × 2 because one row at 44 px does not fit (${LAY.s09.row44&&LAY.s09.row44.need+' px needed, '+LAY.s09.row44.have+' px'})`,
    ['s07','s08','s11','s12'].every(k=>shape(LAY[k])==='stacked')&&['row','stacked'].includes(shape(LAY.s06))&&T.ck.find(k=>k.id==='s06-check').lay==='row'&&shape(LAY.s10)==='row'&&shape(LAY.s15)==='row'&&shape(LAY.s09)==='2x2'&&LAY.s09.row44&&!LAY.s09.row44.fits,LAY);
  /* Predict now (B4): ag1, ag4, ag2 in pick mode, stacked; slide 20 gives B, A, C with the guide's reasons */
  { const AG=F.LESSON.ag,which=[0,3,1],R20=T.p20;
    ok(`Predict now: three questions in pick mode, options stacked (${T.pn.map(p=>p&&p.id+' '+p.mode+' '+p.lay).join(', ')}), each the guide's statement as A, B or C (ag1, ag4, ag2; each statement false: ${which.map(i=>AG[i][1]).join(', ')}); slide 20's three answers ${R20.map(p=>p&&p.L+' '+p.o).join(' | ')}, each reason the guide's feedback cut (overlap ${R20.map((p,k)=>p&&overlap(p.r,AG[which[k]][2]).toFixed(2)).join(', ')})`,
      T.pn.every(p=>p&&p.mode==='pick'&&p.lay==='col')&&eq(R20.map(p=>p&&p.L),['B','A','C'])&&R20.every((p,k)=>p&&p.q===T.pn[k].q&&T.pn[k].opts.includes(p.L+' '+p.o)&&overlap(p.r,AG[which[k]][2])>=.5&&AG[which[k]][1]===0)
      &&overlap(T.pn[0].q,AG[0][0])>=.3&&overlap(T.pn[1].q,AG[3][0])>=.3&&overlap(T.pn[2].q+' '+T.pn[2].opts.join(' '),AG[1][0])>=.3&&/handsup/.test(await page.evaluate(()=>document.querySelector('#s20 .handsup')?'handsup':'')),{pn:T.pn,p20:R20}) }

  /* 7. cognates: the word cards of slide 5 and every .es against GLOSS */
  const COG=[['subatomic particle','a particle smaller than an atom'],['proton','a positively charged particle in the nucleus'],['electron','a negatively charged particle found in all atoms, outside the nucleus'],
    ['nucleus','the tiny, dense, positively charged center of an atom'],['electron cloud','the fuzzy region around the nucleus where electrons are likely to be']];
  const WV=COG.map(([t,m],i)=>{const w=T.wc[i]||{},g=F.GLOSS[t]||{};return {t,deck:w.term,es:w.es,gl:g.es,m:w.m,ov:+overlap(m,g.d||'').toFixed(2),pass:w.term===t&&w.es===g.es&&nb(w.m)===m&&w.icon&&m.split(' ').length<=14}});
  const g1=at('s05','s05-wa'),g2=at('s05','s05-wb');
  ok(`slide 5: five word cards in two groups (3 on frame ${g1}, then 2 on frame ${g2}), each with its icon: the term, the Spanish exactly the glossary's and the meaning as plan section 5 cuts it, 14 words or fewer (overlap with the glossary's meaning ${WV.map(w=>w.ov).join(', ')})`,
    WV.every(w=>w.pass)&&T.wc.length===5&&eq(T.wc.map(w=>w.slide),Array(5).fill('s05'))&&g1>0&&g2>g1&&!slideFR('s05')[g2].on.includes('s05-wa'),WV.filter(w=>!w.pass));
  const ESW={s06:[['neutrón','neutron'],['masa relativa','relative mass']],s08:[['número atómico','atomic number'],['elemento','element'],['número másico','mass number'],['átomo neutro','neutral atom']],
    s10:[['isótopos','isotope',1],['notación isotópica','isotope notation'],['radiactivo','radioactive']],s12:[['ion','ion'],['catión','cation'],['anión','anion']],s15:[['electrolitos','electrolyte',1]]};
  const ESD={};T.es.forEach(e=>{(ESD[e.slide]=ESD[e.slide]||[]).push(e.t)});
  const ESV=Object.entries(ESW).map(([sid,L])=>({sid,deck:ESD[sid]||[],pass:eq([...new Set(ESD[sid]||[])].sort(),L.map(x=>x[0]).sort())&&L.every(([es,term,pl])=>F.GLOSS[term]&&F.GLOSS[term].es+(pl?'s':'')===es)}));
  const firstES=es=>{const x=FR.find(x=>x.pieces.some(p=>p.t.includes('('+es+')')));return x?x.sid+' f'+x.f:null};
  const ESF={'neutrón':'s06 f'+r6,'masa relativa':'s06 f'+at('s06','s06-tw'),'número atómico':'s08 f'+at('s08','s08-r1'),'número másico':'s08 f'+at('s08','s08-r2'),'átomo neutro':'s08 f'+at('s08','s08-p3'),
    'isótopos':'s10 f'+r10,'notación isotópica':'s10 f'+at('s10','s10-p1'),'radiactivo':'s10 f'+at('s10','s10-c3'),'catión':'s12 f'+at('s12','s12-r1'),'electrolitos':'s15 f'+at('s15','s15-c1')};
  const ESFV=Object.entries(ESF).map(([es,want])=>({es,first:firstES(es),want})).filter(v=>v.first!==v.want);
  ok(`the cognates on the cards after their evidence (B5), each the glossary's Spanish (isótopos and electrolitos its plural): ${ESV.map(v=>sn(v.sid)+' '+v.deck.join(', ')).join('; ')}; each first on screen at its card (${Object.keys(ESF).length} checked); no other .es outside the word cards (${Object.keys(ESD).join(', ')})`,
    ESV.every(v=>v.pass)&&!ESFV.length&&eq(Object.keys(ESD).sort(),Object.keys(ESW)),{bad:ESV.filter(v=>!v.pass),ESFV});

  /* 8. B6 and B7, frame by frame: the canvas draws its captions and its badge; no DOM badge or caption */
  const CB=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,k=h.sim+':'+h.stage,cap=m.caption==null?null:m.caption,J=h.texts.join(' ');
    const wantCap=CAPTIONED.includes(k)?NOSCALE:k==='atomScale:c12'?C12CAP:k==='atomScale:known'?RUTH_CAP:null;
    const capOk=wantCap?cap===wantCap&&(h.texts.includes(cap)||J.includes(cap)):!J.includes('Not to scale. A real');
    CB.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,cap,wantCap,badge:m.badge||null,wantBadge:BADGED.includes(k)?BADGE:null,pass:capOk&&(m.badge||null)===(BADGED.includes(k)?BADGE:null)&&(!m.badge||h.texts.includes(BADGE))})}));
  const domBad=FR.filter(x=>x.badges.length||x.caps.length).map(x=>x.sid+' f'+x.f);
  ok(`B6 and B7 on every frame that shows an animation (${CB.length} host-frames): "${BADGE}" on the apparatus only (${CB.filter(c=>c.badge).length}, slide 6 from setup), the not-to-scale caption on every enlarged nucleus, "${C12CAP}" on c12, "${RUTH_CAP}" on known, none on the meter or the hook's objects; no DOM badge or caption`,
    CB.every(c=>c.pass)&&!domBad.length&&CB.filter(c=>c.badge).every(c=>c.at.startsWith('s06 ')),{bad:CB.filter(c=>!c.pass).slice(0,8),domBad});
  const s6c=slideFR('s06').filter(x=>x.checkShown).map(x=>x.f),s6cb=slideFR('s06').filter(x=>x.checkShown&&(x.hosts.some(h=>h.shown)||x.badges.length)).map(x=>x.f);
  ok(`slide 6's check and answer frames (${s6c.join(', ')}) carry no badge: the apparatus showed it earlier and is not on screen`,s6c.length===2&&!s6cb.length,s6cb);

  /* 9. the legend as 2.1's, footers, titles, periods, ids, templates, hosts, the registry */
  const legOf=file=>{const h=fs.readFileSync(file,'utf8'),i=h.indexOf('id="s05-leg"'),j=h.indexOf('</div>',i),seg=h.slice(i,j);
    return [...seg.matchAll(/<span>([\s\S]*?)<\/span>(?=<span>|<p)/g)].map(m=>nb(m[1].replace(/<[^>]+>/g,' '))).concat([nb(((/<p class="lcap[^"]*">([\s\S]*?)<\/p>/.exec(seg))||[])[1]||'')])};
  const LG21=legOf(path.join(__dirname,'../../../../../unit2/slides-2-1.html')),LG22=legOf(process.env.DECK);
  ok(`slide 5's legend: the six entries and the caption word for word as 2.1's (${LG22.join(' | ')})`,LG21.length===7&&eq(LG22,LG21)&&slideFR('s05').some(x=>x.on.includes('s05-leg')),{LG21,LG22});
  const REFS=['Reading §2.2','Reading §2.2 opener','Reading §2.2.1','Reading §2.2 Before you read','Reading §2.2 Vocabulary','Reading §2.2.1','Reading §2.2.2','Reading §2.2.3','Reading §2.2.3','Reading §2.2.4','Reading §2.2.4',
    'Reading §2.2.5','Reading §2.2 Review','Reading §2.2 Review','Reading §2.2.5','Reading §2.2 Review','Reading §2.2.4','Reading §2.2.5','Reading §2.2.1','Reading §2.2 Review','Reading §2.2 Review','Reading §2.2 Next'];
  ok('every footer names the reading as B2 prints it (none §2.2.6)',eq(T.refs,REFS)&&!T.refs.some(r=>/2\.2\.6/.test(r)),T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean));
  const TITLES=['Inside the atom: particles, isotopes, ions','Two kinds of iodine','What was known by 1920','Predict now','Targets and words','Finding the neutron','Where the particles are','Atomic number and mass number',
    'Counting particles: I do, we do, you do','Isotopes','Isotopes at work','Ions: gaining and losing electrons','The three particles','Warm-up','Ions: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3',
    'Predictions and exit ticket','Rate your learning','Next'];
  ok('the 22 titles of plan section 5 (the cover the blueprint\'s lesson title)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine pn','t-words','t-concept wide','t-concept wide','t-concept wide','t-example w67','t-concept wide','t-concept wide','t-concept wide','t-summary s13','t-turn two','t-example w67','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  ok('slides s01 to s22; data-period 1 on slides 1 to 13 and 2 on 14 to 22; the templates of plan section 5',eq(T.ids,Array.from({length:22},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.periods.every((p,i)=>p===(i<13?1:2))&&eq(T.cls,TPL),T.cls);
  const HOSTS=['s02-sim:iodinePair','s03-sim:atomScale','s06-sim:chadwick','s07-sim:atomScale','s08-sim:buildAtom','s09-sim:buildAtom','s10-sim:isoSymbol','s11-sim:iodinePair','s12-sim:ionMeter','s13-sim:atomScale','s15-sim:ionMeter'];
  ok(`the hosts ${HOSTS.join(', ')}`,eq(T.hosts,HOSTS),T.hosts);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===2&&d.lesson===2);
  ok(`registry: built, ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides); extras_cfg ${reg.extras_cfg.slides} slides`,reg.built===true&&T.checks.length===reg.checks&&eq(reg.periods,[[1,13],[14,22]])&&reg.extras_cfg.slides===22,{checks:T.checks.length,periods:reg.periods});

  /* 10. timers (B8) and minutes (B11) */
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s02:[30],s03:[60],s14:[60],s17:[30,60,90],s18:[30,60,90],s19:[30,60,90],s20:[180]};
  ok(`timers (B8): ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; slide 2's on the think card, slide 14's on frame 1; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9)
      &&TMR.some(x=>x.at==='s14 f1')&&slideFR('s02').some(x=>x.timer===30&&x.on.includes('s02-th')),TMR);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  const B11=[0.5,3,2,2,2.5,6,4.25,5,4,4.25,3.25,5.5,1.5,3,4.5,1,3.25,3.25,3.25,5.5,1.5,0.5];
  ok(`B11: the minutes per frame add to budget.json per slide; per slide the brief's (the checkpoints 3.25, as 2.1's: their timers fill 3.0 and every frame needs minutes); period 1 ${P1.toFixed(2)} (47 or less) and period 2 ${P2.toFixed(2)} (26 or less)`,
    T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&T.ids.every((id,i)=>Math.abs(TS[id]-B11[i])<1e-6)&&Math.abs(P1-43.75)<1e-6&&P2<=26+1e-9&&FR.every(x=>x.t>0),T.ids.filter((id,i)=>Math.abs(TS[id]-BUD[id])>=1e-6||Math.abs(TS[id]-B11[i])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));

  /* 11. the notes (B11) */
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const am=where(/1\.673 × 10⁻²⁷ kg/),hy=where(/deuterium/i);
  ok(`B11: the Honors box "The actual masses" in slide 6's notes only (${am.join(', ')}), "Hydrogen's three isotopes" in slide 10's only (${hy.join(', ')}); never on screen`,eq(am,[6])&&eq(hy,[10])&&!DT.some(t=>/Honors|deuterium|1\.673 × 10/.test(t)),{am,hy});
  const SAID={'b-r1':6,'b-r2':6,'b-r3':7,'b-s-mass':7,'b-r5':8,'b-r6':9,'b-r10':12,'b-s-ion':15,'b-s-am':22};
  const said=(t,n)=>words(t).length?overlap(t,n):new RegExp('(^|[^0-9])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^0-9]|$)').test(n)?1:0;
  const SV=Object.entries(SAID).map(([id,s])=>{const n=notesOf(s-1),it=F.item(id),wrong=it.opts.filter(o=>o[1]===0);return {id,s,named:n.includes(id),right:said(it.opts.find(o=>o[1]===1)[0],n)>=.5,wrong:wrong.map(o=>+said(o[0],n).toFixed(2))}});
  ok(`B11: the bank items said aloud in the notes of their slides, with the right answer and the distractors (${SV.map(v=>v.id+' slide '+v.s).join(', ')})`,SV.every(v=>v.named&&v.right&&v.wrong.every(w=>w>=.3)),SV.filter(v=>!(v.named&&v.right&&v.wrong.every(w=>w>=.3))));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const cov=notesOf(0);
  ok('B11: the cover notes carry the full driving question, the unit order, the pacing, out of core, the simulation, the Honors boxes\' places, the sources and the clicker map',
    /What makes an atom the element it is, and how can atoms of one element differ\?/.test(cov)&&/2\.1 atomic models; 2\.2/.test(cov)&&/one and a half periods/i.test(cov)&&/Out of core/.test(cov)&&/Simulation only\./.test(cov)&&/The actual masses/.test(cov)&&/Hydrogen's three isotopes/.test(cov)&&/OpenStax/.test(cov)&&/R800/.test(cov));

  /* 12. motion: every stage change on a shown host follows a frame that shows that host; every entering animation opens at rest */
  const PLAYF=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.stage!==h.stage)PLAYF.push({at:x.sid+' f'+x.f+' '+h.id+' '+was.stage+' → '+h.stage,shownBefore:was.shown})})});
  ok(`every stage change on a shown host follows a frame that shows that host (${PLAYF.length} changes: ${PLAYF.map(p=>p.at.replace(/ s\d\d-sim/,'')).join(', ')})`,PLAYF.every(p=>p.shownBefore),PLAYF.filter(p=>!p.shownBefore));
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at.replace(/ s\d\d-sim/,'')).join(', ')}`,RST.length>=15&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));

  /* 16. R1 (step 02): every frame the walk captures is at rest. walk.js captures each frame 1100 ms after its press. Every stage change
     on a shown host (each play the deck shows among them) is reached by PageDown with motion on, as the walk reaches it, and sampled
     1100 ms after the press (no later than the walk's shot): no play runs or waits (playing()), and the host's drawing (the painter's
     label and shape boxes, and the canvas's pixels) is the one it shows 3 s after the press. The entries are check 12's (at rest at 150 ms,
     1100 ms and 3 s); a frame that keeps its stage changes nothing. Slide 12's proton stage (the teacher's remark) is read at its capture. */
  const PSTART={'chadwick:fire':'setup','chadwick:fields':'fire','chadwick:knock':'fields','buildAtom:addp':'c12','buildAtom:addn':'c12',
    'ionMeter:na+':'na','ionMeter:proton':'na','ionMeter:mg2+':'mg','ionMeter:o2-':'o'};
  const CHG=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.shown&&was.stage!==h.stage)CHG.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,from:was.stage,to:h.stage})})});
  const snapW=id=>{const h=document.getElementById(id),m=Deck.sims[id],B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2,me=m.meta();
    const u=h.querySelector('canvas').toDataURL();let px=0;for(let i=0;i<u.length;i++)px=(px*31+u.charCodeAt(i))>>>0;
    return {t:performance.now(),p:m.playing?m.playing():{run:null,pending:null},px,texts:me.texts||[],shown:me.shown||null,needle:me.needle||null,
      boxes:JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))}};
  const WC=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const c of CHG){await o.page.evaluate(([s,f])=>Deck.go(s,f-1),[c.s,c.f]);await L.wait(o.page,1600);
      const t0=await o.page.evaluate(()=>performance.now());await o.page.keyboard.press('PageDown');
      await L.wait(o.page,150);const p150=await o.page.evaluate(id=>Deck.sims[id].playing(),c.id);
      const t1=await o.page.evaluate(()=>performance.now());await L.wait(o.page,Math.max(0,1100-(t1-t0)));
      const A=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      await L.wait(o.page,Math.max(0,3000-(A.t-t0)));const B=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      const st=await o.page.evaluate(()=>Deck.state());
      WC.push(Object.assign({},c,{at:Math.round(A.t-t0),reached:st.s===c.s&&st.f===c.f,play:p150.run===c.to,idle:!A.p.run&&!A.p.pending,
        same:A.boxes===B.boxes&&A.px===B.px&&A.boxes.length>2,texts:A.texts,shown:A.shown,needle:A.needle}))}
    errors.push(...o.errors);await o.page.close()}
  const wcBad=WC.filter(w=>!(w.reached&&w.idle&&w.same&&w.at>=1100&&w.at<=1200));
  const wcPlays=WC.filter(w=>w.play).map(w=>w.sim+':'+w.to).sort(),wcWant=Object.keys(PSTART).filter(k=>k!=='buildAtom:addn').sort();
  ok(`R1: every frame the walk captures is at rest: ${WC.length} stage changes on shown hosts reached by PageDown with motion on, each at 1100 ms after the press (walk.js's shot comes after its 1100 ms wait and four page reads; sampled at ${Math.min(...WC.map(w=>w.at))} to ${Math.max(...WC.map(w=>w.at))} ms): no play running or waiting, the drawing equal to the drawing at 3 s; the ${wcPlays.length} plays the deck shows among them (${WC.filter(w=>w.play).map(w=>w.sid+' f'+w.f+' '+w.from+' → '+w.to).join(', ')}), each from its own start stage; buildAtom addn is set while its host is hidden (slide 8 f6) and enters at rest (check 12)`,
    !wcBad.length&&eq(wcPlays,wcWant)&&WC.filter(w=>w.play).every(w=>PSTART[w.sim+':'+w.to]===w.from),wcBad.length?wcBad.map(w=>({at:w.sid+' f'+w.f+' '+w.from+' → '+w.to,ms:w.at,reached:w.reached,idle:w.idle,same:w.same})):{plays:wcPlays,want:wcWant});
  const rw=WC.find(w=>w.sid==='s12'&&w.to==='proton'),r1t=rw?rw.texts:[],R1T=['12 protons (+) in the nucleus','11 electrons (−) in the cloud','12 protons: a different element, not a sodium ion','charge +1','magnesium'];
  ok(`R1: slide 12 f7 (proton, from na) at the walk's capture (${rw?rw.at:'?'} ms): "${R1T.join('", "')}" drawn, the needle at +1 (60°), the chip "magnesium" alone (no symbol chip: "Mg" alone would read as a neutral atom); none of "sodium", "Na", "neutral atom", "every proton is matched: no charge", "charge 0" drawn`,
    !!rw&&rw.f===7&&R1T.every(t=>r1t.includes(t))&&!r1t.some(t=>['sodium','Na','neutral atom','every proton is matched: no charge','charge 0','Mg','Mg⁺'].includes(t))&&rw.needle&&rw.needle.value===1&&rw.needle.deg===60&&eq(rw.shown.chips,['magnesium']),rw?{f:rw.f,texts:r1t,needle:rw.needle,chips:rw.shown&&rw.shown.chips}:'not found');

  /* 13. one caption row at a time in every band (the rows share one place in the band's stack) */
  const RW=FR.filter(x=>x.rows.length).map(x=>x.sid+' f'+x.f+' '+x.rows.map(r=>r.join('+')).join(' '));
  ok('every caption band shows one caption row at a time',!RW.length,RW);
  ok('no console errors',!errors.length,errors);
  L.save('chem22-deck.json',{res,predictions:PV,checks:CV,bank:BV,words:WV,captionsBadges:CB,rest:RST,timers:TMR,layouts:LAY,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem22 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
