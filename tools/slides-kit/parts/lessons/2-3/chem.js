// Chemistry audit of Lesson 2.3 as placed in the deck (brief 01 V2; plan section 10 items 2 and 3), in 2.2's pattern. facts.js recomputes
// every fact from the reading's own data (unit2/reading-2-3.html: ISO23, JAR, the worked examples, the item bank, the anticipation guide,
// GLOSS, OBJ) and the lesson sheet's numbers, with its own arithmetic.
// 1. On every frame that shows an animation: labels 36 px, shapes 60 px (48 px for the jar's atoms, plan call 9), nothing cut at an edge,
//    the 12 px panel margin (with the caption band's notch), a zoom sub-unit, the layout inside its room.
// 2. At every placed instance (slide, host, stage, room; its first frame): every meta() assertion of scratch-check.js (the per-stage facts of
//    facts.js STAGES, the labels' places of LAYOUT, the drawn discs and their clear space, the words per stage, the badge, the caption,
//    the fills, the word chips, no answer on a stage a check or prediction stands on), the drawn carbon-12 atom (2.2's atom checks), the
//    geometry of plan section 4 (the hoop, the spectrometer, the jar), the jar's 100 discs kept through sort; each placed instance's room
//    equal to the bench's room for that stage (the bench built with build.py --scratch into OUT).
// 3. Numbers (plan section 10 item 3): every isotopic mass and percent on screen is ISO23's; every fraction set adds up to 1; the worked
//    products, sums and averages, the plain means, the boron check's 10.80 u and 1,081 u, the jar's lines, the counts of 10,000 and the
//    hook's 27, 12 and 2.25 computed here and found in the text; every check's right option the computed one.
// 4. Forbidden (plan section 10 item 3): no ellipsis; no moles, grams per mole or molar mass; no "weighted" before slide 8's rule card
//    (exempt: slide 5's target 2.3.2); no "pulled toward", "most abundant" or "no single atom" before slide 10's rule card (exempt: slide 8's
//    answer line); no frame of slide 8 before its answer says where the jar's average sits. On screen means the slide's body, every canvas
//    and the cue (the titles in a cue are the plan's own and exempt).
// 5. Every prediction before its outcome and no outcome on its frames (DOM outside the prediction, canvas, cue).
// 6. Every check: its frame, then its answer frame; no answer before it (DOM, canvas from the check frame, cue); the right option alone
//    marked; the letters of B2 and B3; options, right option and feedback against the bank item or worked example each cuts (m-s-mn,
//    m-s-read, m-s-mean, m-r5, the boron On your own, m-r9, m-r10, m-s-ratio). Predict now against LESSON.ag (ag4, ag1, ag2) and slide 17's
//    answers B, A, C.
// 7. The word cards and every cognate against GLOSS (Spanish exact; meanings as plan section 5 cuts them), each first shown at its card.
// 8. The captions and badges of B5, frame by frame; no DOM badge or caption.
// 9. The legend's six entries and caption as 2.1's (read from unit2/slides-2-1.html); footers (each names the reading), titles, ids,
//    periods, templates, hosts, the registry entry.
// 10. Timers (B6) and minutes (B9, budget.json). 11. The notes (B9: bank items said aloud, the Honors box in slide 10's notes only, the
//    cover notes). 12. Motion: every stage change on a shown host follows a frame that shows it; every animation that enters a frame opens
//    at rest. 13. 8.6's stack guard: every frame, each .stack shows one child. 14. The minus sign: no hyphen-minus as a minus.
// 16. 2.2's check 16 (R1): every stage change on a shown host, reached by PageDown with motion on and sampled 1100 ms after the press,
//    runs no play and draws its 3 s picture; the plays the deck shows (massSpec beam from parts, isoJar sort from jar) each from its start.
// 17. Fix round 01a (brief 01a): on every frame at 1920 x 1080, every visible cognate (.es) and every isotope name in visible DOM text has
//    one line box; no plain space between a number and " u" in the visible text, the cue or a feedback line.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path'),cp=require('child_process');
const F=require('./facts');const {eq,BADGE,NOSCALE,JARCAP,MSCAP,r1,f2,fmt4,ISO}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
const nb=s=>String(s==null?'':s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).toLowerCase().replace(/<[^>]+>/g,' ').replace(/[^a-z0-9,/ ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
const overlap=(a,b)=>{const A=words(a),B=new Set(words(b).map(w=>w.slice(0,5)));return A.length?A.filter(w=>B.has(w.slice(0,5))).length/A.length:0};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* the canvas's own fill and text events (scratch-check.js's) */
function events(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fl=P.fill,sk=P.stroke;
  const rec=(c,kind,v,t)=>{const h=c.canvas&&c.canvas.parentNode,B=h&&h.__boxes;if(!B||c.globalAlpha<=.01)return;
    (B.ev||(B.ev=[])).push([kind,typeof v==='string'?v:'gradient',t==null?null:String(t),Math.round(c.globalAlpha*100)/100])};
  P.fillText=function(s){rec(this,'text',this.fillStyle,s);return ft.apply(this,arguments)};
  P.fill=function(){rec(this,'fill',this.fillStyle);return fl.apply(this,arguments)};
  P.stroke=function(){rec(this,'stroke',this.strokeStyle);return sk.apply(this,arguments)}}
const INIT='('+instrument.toString()+')();('+events.toString()+')();';
const FLOOR48=k=>/^isoJar:/.test(k);
const BADGED=['massSpec:parts','massSpec:beam','massSpec:count'];
const CAP={'tile:parts':NOSCALE,'amu:c12':NOSCALE,'amu:parts':NOSCALE,'massSpec:parts':MSCAP,'massSpec:beam':MSCAP,'massSpec:count':MSCAP,'isoJar:jar':JARCAP,'isoJar:sort':JARCAP,'isoJar:avg':JARCAP};
const WORD_CHIPS=['2-point basket','3-point basket','read from the mass','spectrum','a weighted average','a decimal that','describes the mix'];
const ATOMS=['amu:c12','amu:parts'];
/* every frame's state, read in a page (the deck or the bench) */
const COLLECT=()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
  const nb=s=>s.replace(/[\s\u00a0]+/g,' ').trim();
  const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')];
    S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
      const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
        const me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),texts:me.texts||[],panel:window.__panel23(h.id,me.cut)}});
      const pieces=[];const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;
      while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes'))continue;if(!vis(p)||!n.nodeValue.trim())continue;
        const b=p.closest('.blk'),c=p.closest('.check');pieces.push({b:b?(b.id||''):'',c:c?c.id:'',t:n.nodeValue,cap:!!p.closest('.ican'),ans:!!p.closest('.ans')})}
      const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>nb(b.textContent));
      const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>nb(e.textContent));
      const checks=[...S.el.querySelectorAll('.card.check[id$="-check"]')].map(ck=>{const id=ck.id.replace(/-check$/,''),ans=document.getElementById(id+'-ans');
        return {id:ck.id,shown:vis(ck),ans:vis(ans),q:vis(document.getElementById(id+'-q')),marked:[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id+' '+(o.className.match(/\b(right|wrong)\b/)||[''])[0])}});
      const on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||'');
      const stacks=[...S.el.querySelectorAll('.stack')].map(st=>({id:st.id||st.parentElement.id||st.className,shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1);
      /* 17 (fix round 01a): each visible cognate and isotope name (its .isn span) has one line box; an isotope name in no .isn span is
         measured by a range over its text, and so are those in the cue */
      const lb=[...S.el.querySelectorAll('.es,.isn')].filter(e=>vis(e)&&!e.closest('.notes,svg')).map(e=>({k:e.classList.contains('es')?'es':'isn',t:nb(e.textContent),n:e.getClientRects().length}));
      const loose=[];for(const root of [S.el,document.getElementById('cue')]){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;
        while((x=tw.nextNode())){const pe=x.parentElement;if(pe.closest('svg,script,style,.notes,.isn')||!vis(pe))continue;const re=/[A-Za-z]+-\d+/g;let m;
          while((m=re.exec(x.nodeValue))){const r=document.createRange();r.setStart(x,m.index);r.setEnd(x,m.index+m[0].length);loose.push({t:m[0],n:[...r.getClientRects()].filter(q=>q.width>0).length})}}}
      out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,pieces,badges,caps,checks,stacks,lb,loose,cue:document.getElementById('cue').textContent})})});
  return out};
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:INIT,theme});await page.evaluate(F.PANEL23);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame */
  const FR=await page.evaluate(COLLECT);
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
      checks:[...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>c.closest('.slide').id),
      wc:[...document.querySelectorAll('.wcard')].map(c=>{const tt=c.querySelector('.t'),es=tt&&tt.querySelector('.es');const term=tt?[...tt.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
        return {slide:c.closest('.slide').id,id:c.id,term,es:es?es.textContent.replace(/^\(|\)$/g,''):null,m:t(c.querySelector('.m')),icon:!!c.querySelector('svg use')}}),
      es:[...document.querySelectorAll('.slide .es')].filter(e=>!e.closest('.notes,.wcard')).map(e=>({slide:e.closest('.slide').id,t:e.textContent.replace(/^\(|\)$/g,''),blk:(e.closest('.blk')||{id:''}).id})),
      ck:[...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>({id:c.id,q:t(c.querySelector('.q')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay||'',
        opts:[...c.querySelectorAll('.opt')].map(o=>({id:o.id,L:t(o.querySelector('b')),t:t(o.querySelector('span')),ok:o.dataset.ok,fb:o.dataset.fb})),ans:t(c.querySelector('.ans')),mode:c.dataset.mode||''})),
      pn:['s04-q1','s04-q2','s04-q3'].map(id=>{const e=document.getElementById(id);return e?{id,mode:e.dataset.mode||'',lay:(e.querySelector('.opts')||{dataset:{}}).dataset.lay,q:t(e.querySelector('.q')),opts:[...e.querySelectorAll('.opt')].map(o=>t(o.querySelector('b'))+' '+t(o.querySelector('span')))}:null}),
      p17:[1,2,3].map(k=>{const e=document.getElementById('s17-p'+k);return e?{q:t(e.querySelector('.q')),L:t(e.querySelector('.opt b')),o:t(e.querySelector('.opt span')),r:t(e.querySelector('.reason'))}:null}),
      tab:[...document.querySelectorAll('#s06-tbl tbody tr')].map(r=>[...r.querySelectorAll('td')].map(td=>({t:t(td),c:td.className}))),
      rows9:Object.fromEntries([...document.querySelectorAll('#s09 .crow .st')].map(e=>[e.id,t(e)])),
      slots:Deck.slides.map(S=>!!S.el.querySelector('.timer'))}});
  /* tokens for the fills */
  const C=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};
    const o={};['card2','ink','neu','ok','bad'].forEach(n=>o[n]=hex(cs.getPropertyValue('--'+n).trim()));return o});

  /* 1. every frame that shows an animation */
  let frames=0;const AT={};
  for(const x of FR){for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,k=v.sim+':'+v.stage,fl=FLOOR48(k)?48:60,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=fl))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    if(bad.length)ok(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): labels 36 px, shapes 60 px (48 px for the jar), nothing cut, 12 px inside the panel, a zoom sub-unit, inside its room`,false,bad)}}
  const FL=FR.filter(x=>x.hosts.some(h=>h.shown)),SH=[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown)));
  ok(`every frame that shows an animation (${frames} host-frames on ${FL.length} frames): labels 36 px or more, shapes 60 px or more (48 px for the jar's atoms), nothing cut at an edge, 12 px inside the panel, a zoom sub-unit, inside its room (smallest label ${Math.min(...SH.map(h=>h.minFont))} px, margin ${Math.min(...SH.map(h=>h.panel.min))} px)`,
    !res.some(r=>!r.pass)&&frames===FL.length&&FL.length===36);

  /* 2. every placed instance: scratch-check.js's per-stage assertions, the facts of STAGES, LAYOUT */
  const placed=Object.values(AT),metas={};
  for(const {x,v} of placed){const k=v.sim+':'+v.stage,key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}, room ${v.meta.room||'-'})`,fl=FLOOR48(k)?48:60;
    const V=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id],B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      return {meta:m.meta(),discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[]}},[x.s,x.f,v.id]);
    const m=V.meta;if(!metas[k])metas[k]=Object.assign({},m,{__v:V,__at:key,__sid:x.sid});
    const bad=[];const chk=(n,p,i)=>{if(!p)bad.push(n+(i===undefined?'':' '+JSON.stringify(i)))};
    const small=V.discs.filter(d=>2*d.r<fl-.01).map(d=>({r:r1(d.r),detail:V.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1)}));
    chk(`every drawn disc ${fl} px across or more but the details`,small.every(s=>s.detail),small.filter(s=>!s.detail));
    const own=l=>V.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;V.labels.filter(l=>!own(l)).forEach(l=>V.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    chk('every label 4 px or more clear of every disc it does not sit in',!isFinite(lg)||lg>=4,{lg,lw});
    const A=m.atom,nuc=d=>A&&A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6),ov=[];
    for(let a=0;a<V.discs.length;a++)for(let b=a+1;b<V.discs.length;b++){const p=V.discs[a],q=V.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01&&!(nuc(p)&&nuc(q)))ov.push([r1(p.cx),r1(p.cy)])}
    chk('no two discs overlap but packed nucleons',!ov.length,ov);
    const Tx=m.texts||[],J=Tx.join(' ');
    chk('no ellipsis, no "Cl-35" style name, arithmetic with × ÷ − only',!Tx.filter(F.WORDS).length,Tx.filter(F.WORDS));
    chk('the badge as B5',BADGED.includes(k)?Tx.includes(BADGE)&&m.badge===BADGE:!Tx.includes(BADGE)&&!m.badge,m.badge);
    chk('the caption as B5',CAP[k]?m.caption===CAP[k]&&J.includes(CAP[k]):!m.caption&&!/Not to scale|Simplified\./.test(J),m.caption);
    const cols=V.ev.map(e=>e[1]);chk('no green or red token',!cols.includes(C.ok)&&!cols.includes(C.bad));
    V.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&WORD_CHIPS.includes(e[2])).forEach(([e,j])=>{const f=V.ev.slice(0,j).reverse().find(q=>q[0]==='fill');chk(`the word chip "${e[2]}" --ink on --card2`,e[1]===C.ink&&f&&f[1]===C.card2)});
    if(F.NO_ANSWER[k]){const h=F.NO_ANSWER[k](m);chk('no answer on the stage (brief A3)',!h.length,h)}
    if(F.LAYOUT[k]){let rows;try{rows=F.LAYOUT[k](m)}catch(e){rows=[['the labels\' places ('+e.message+')',false]]}rows.filter(r=>!r[1]).forEach(r=>chk(r[0],false,r[2]))}
    ok(`${key}: scratch-check's per-stage assertions (discs ${fl} px or details, labels clear of discs (least ${isFinite(lg)?r1(lg):'-'} px), no overlaps, the words, badge and caption, the fills and word chips${F.LAYOUT[k]?', the labels\' places':''}${F.NO_ANSWER[k]?', no answer':''})`,!bad.length,bad);
    F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage).forEach(([,,fn])=>{let o;try{o=fn(m)}catch(e){o=[k+': the facts ('+e.message+')',false]}ok(`${key}: ${o[0]}`,o[1],o[1]?undefined:o[2])})}
  const unplaced=F.STAGES.filter(([sim,st])=>!metas[sim+':'+st]).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${Object.keys(metas).length} of the ${F.STAGES.length} stages of plan section 4; not shown: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===24,unplaced);
  /* the drawn carbon-12 atom (2.2's atom checks) */
  for(const k of ATOMS){const m=metas[k];if(!m){ok(k+': placed',false);continue}const A=m.atom,V=m.__v,gp=F.atomGaps(A,m.p,m.n),pk=F.packing(A,m.p,m.n,A.rb),bad=[];
    if(!(pk.pos&&pk.n===12&&eq(pk.flags,pk.readingFlags)))bad.push('packing');
    const order=V.discs.filter(d=>A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)).map(d=>({x:d.cx,y:d.cy,r:d.r-1.5})),vs=F.visible(order);
    if(!(order.length===12&&Math.min(...vs)>=.85))bad.push('visible '+r1(Math.min(...vs)*100)+'%');
    if(!(A.electrons.length===6&&gp.ee>=12&&gp.en>=16))bad.push('gaps '+JSON.stringify(gp));if(!(m.labelGap>=12))bad.push('label gap '+m.labelGap);
    ok(`${m.__at}: the drawn carbon-12 atom (6 + 6 nucleons at 2.2's reading's nucleons() positions, each 85% visible; 6 electrons 12 px apart, 16 px from the nucleus; 12 px from every label)`,!bad.length,bad)}
  { const a=metas['amu:c12'],b=metas['amu:parts'];ok('amu: the same carbon-12 drawing on c12 and parts (slide 6 frames 0 and 1; within 0.6 px)',!!a&&!!b&&Math.hypot(a.atom.x-b.atom.x,a.atom.y-b.atom.y)<=.6&&a.atom.nucleons.every((q,j)=>Math.hypot(q.x-b.atom.nucleons[j].x,q.y-b.atom.nucleons[j].y)<=.6)) }
  /* the geometry of plan section 4 on the deck's canvases */
  for(const st of ['start','tally','avg']){const m=metas['baskets:'+st];if(m)F.hoopGeo(m.hoop).forEach(([n,p])=>ok(`${m.__at}: ${n}`,p,m.hoop))}
  for(const st of ['beam','count']){const m=metas['massSpec:'+st];let rows;try{rows=F.specGeo(m)}catch(e){rows=[['the geometry ('+e.message+')',false]]}rows.forEach(([n,p])=>ok(`${m?m.__at:'massSpec '+st}: ${n}`,p))}
  for(const st of ['jar','sort','avg']){const m=metas['isoJar:'+st];if(!m)continue;F.jarGeo(m,m.__at).forEach(([n,p])=>ok(n,p));const g=F.noOverlap(m.discs,m.discR);ok(`${m.__at}: no two discs touch (least clear space ${g} px)`,g>0,g)}
  { const a=metas['isoJar:jar'],b=metas['isoJar:sort'],ring=d=>d[2];
    ok('isoJar: the same 100 discs on jar and sort (slide 8; 24 ringed on each; sort puts the 24 ringed in the last rows)',!!a&&!!b&&a.discs.length===100&&b.discs.length===100&&a.discs.filter(ring).length===24&&b.discs.filter(ring).length===24&&b.discs.filter(ring).every(d=>d[1]>=Math.max(...b.discs.filter(x=>!ring(x)).map(x=>x[1]))-.5)) }
  /* each placed instance's room against the bench's (build.py --scratch into OUT; the same stage in the same room mode, the same size and notch) */
  { const kit=path.join(__dirname,'../../..'),bench=path.join(L.OUT,'bench23.html');let BR=null,err=null;
    try{cp.execFileSync('python3',[path.join(kit,'build.py'),'2','3','--scratch','--out',bench],{stdio:'pipe'});
      const o=await L.open({browser,deck:bench,reduced:true,theme});
      BR=await o.page.evaluate(()=>{const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';const R={};
        Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);S.el.querySelectorAll('.sim[data-sim]').forEach(h=>{if(!vis(h))return;const M=Deck.sims[h.id].meta();R[h.dataset.sim+':'+M.stage+':'+M.room]={R:M.R,cut:M.cut}})}));return R});
      errors.push(...o.errors);await o.page.close()}catch(e){err=e.message}
    const RM=placed.map(({x,v})=>{const m=v.meta,k=v.sim+':'+v.stage+':'+m.room,b=BR&&BR[k];return {at:x.sid+' f'+x.f+' '+k,deck:[m.R,m.cut],bench:b?[b.R,b.cut]:null,pass:!!b&&eq(m.R,b.R)&&eq(m.cut,b.cut)}});
    ok(`every placed instance in the room the bench proved for its stage (${RM.length} instances: ${[...new Set(RM.map(r=>r.at.split(' ').pop()))].join(', ')}; the same size and caption-band notch as on build.py --scratch)`,!err&&RM.every(r=>r.pass),err||RM.filter(r=>!r.pass)) }

  /* 3. numbers */
  const MASSES=new Set([].concat(...F.EL.map(s=>ISO[s].iso.map(i=>i.m.toFixed(6)))));const PCTS=new Set([].concat(...F.EL.map(s=>ISO[s].iso.map(i=>F.pctText(i)))));
  const OTHER_PCT=["98.9%","1.1%","76%"];/* carbon (slide 11); chlorine-35's "about 76%" (slide 15's frames, the lesson sheet's checkpoint 2) */
  const SCR=DT.map((t,i)=>({i:i+1,m:(t.match(/\b\d+\.\d{5,6}\b/g)||[]).filter(x=>!MASSES.has(x)),p:(t.match(/\b\d+(?:\.\d+)?%/g)||[]).filter(x=>!PCTS.has(x)&&!OTHER_PCT.includes(x))})).filter(r=>r.m.length||r.p.length);
  const CVN=[].concat(...FR.map(x=>cvs(x))).filter(t=>/\b\d+\.\d{5,6}\b/.test(t)&&!(t.match(/\b\d+\.\d{5,6}\b/g)||[]).every(v=>MASSES.has(v)));
  const R76=DT.map((t,i)=>(t.match(/.{0,6}(?<![\d.])76%/g)||[]).filter(x=>!/about 76%$/.test(x)).map(x=>(i+1)+': '+x)).flat();
  ok(`every isotopic mass and percent on screen is ISO23's (${MASSES.size} masses, ${PCTS.size} percents; carbon's 98.9% and 1.1% on slide 11; chlorine-35's "about 76%" on slide 15 only, always after "about"); none other in any slide's text or canvas`,
    !SCR.length&&!CVN.length&&!R76.length&&DT.every((t,i)=>i===14||!/(?<![\d.])76%/.test(t)),{SCR,CVN,R76});
  const sumFr=s=>F.fr4(s).reduce((a,v)=>a+ +v,0);
  ok(`every fraction set adds up to 1 (${['Cl','Mg','B'].map(s=>F.fr4(s).join(' + ')+' = '+r1(sumFr(s))).join('; ')}) and slides 8 and 9 print the chlorine and magnesium lines`,['Cl','Mg','B'].every(s=>Math.abs(sumFr(s)-1)<1e-9)&&DT[8].includes(F.fr4('Cl').join(' + ')+' = 1')&&DT[8].includes(F.fr4('Mg').join(' + ')+' = 1')&&DT[7].includes(F.fr4('Cl').join(' + ')+' = 1'));
  const W9=[];for(const s of ['Cl','Mg','B']){const P=F.prod(s).map(fmt4),S=P.reduce((a,v)=>a+ +v,0);ISO[s].iso.forEach((i,k)=>W9.push([s,F.fr4(s)[k]+' × '+i.m+' u = '+P[k]+' u']));W9.push([s,P.join(' u + ')+' u = '+fmt4(S)+' u, about '+f2(F.AVGS[s])+' u'])}
  const t9=DT[8],w9=W9.filter(([s,w])=>s==='B'?!(DT[8]+' '+notesOf(8)).includes(w.replace(/, about [\d.]+ u$/,'')):s==='Mg'&&/ × /.test(w)?!notesOf(8).includes(w):!t9.includes(w));
  ok(`the worked rows computed here and found on slide 9 (chlorine's products and sum on screen; magnesium's products "18.9458 u, 2.4986 u and 2.8607 u" on screen, its multiplications in the notes, its sum on screen; boron's in the answer line and the notes): ${W9.map(w=>w[1]).join(' | ')}`,
    !w9.length&&t9.includes(F.prod('Mg').map(v=>fmt4(v)+' u').join(', ').replace(/, (?=[^,]*$)/,' and ')),w9);
  const AV={Cl:'35.45',Mg:'24.31',B:'10.81',Cu:'63.55'},MN={Cl:'35.97',B:'10.51',Cu:'63.93'};
  ok(`the averages (${Object.entries(AV).map(([s,v])=>s+' '+f2(F.AVGS[s])).join(', ')}) and plain means (${Object.entries(MN).map(([s,v])=>s+' '+f2(F.meanOf(s))).join(', ')}) computed here equal the printed ones, and the boron check's 10.80 u (mass numbers: ${F.B_MASSNUM.toFixed(3)}) and 1,081 u (undivided percents: ${F.B_UNDIV.toFixed(1)}); boron with its fractions swapped ${f2(F.B_SWAP)} u (the sheet's 10.21 u; not an option of the deck, and nowhere on screen)`,
    Object.entries(AV).every(([s,v])=>f2(F.AVGS[s])===v&&ISO[s].avg===v)&&Object.entries(MN).every(([s,v])=>f2(F.meanOf(s))===v)&&f2(F.B_MASSNUM)==='10.80'&&Math.round(F.B_UNDIV)===1081&&f2(F.B_SWAP)==='10.21'&&!DT.some(x=>x.includes('10.21')));
  ok(`the hook's numbers on slide 2 (the answer line "${F.GAME_TOTAL} points ÷ ${F.GAME_N} baskets = ${F.GAME_AVG} points per basket.", the think card's ${F.GAME_AVG})`,DT[1].includes(`${F.GAME_TOTAL} points ÷ ${F.GAME_N} baskets = ${F.GAME_AVG} points per basket.`)&&DT[1].includes(`No basket is worth ${F.GAME_AVG} points.`)&&F.GAME_TOTAL===27&&F.GAME_N===12);
  ok(`slide 8's second check: chlorine-37's ${ISO.Cl.iso[1].p}% as the fraction ${(ISO.Cl.iso[1].p/100).toFixed(4)} (the right option), the percent, a tenth and the mass number as the others; the answer's fractions line`,
    (()=>{const c=T.ck.find(k=>k.id==='s08r-check');return !!c&&c.opts.find(o=>o.ok==='1').t===(ISO.Cl.iso[1].p/100).toFixed(4)&&eq(c.opts.map(o=>o.t).sort(),[String(ISO.Cl.iso[1].p),(ISO.Cl.iso[1].p/100).toFixed(4),String(ISO.Cl.iso[1].p/10),String(ISO.Cl.iso[1].a)].sort())&&c.ans.includes(F.fr4('Cl').join(' + ')+' = 1')})());

  /* 4. forbidden on screen and on every canvas */
  const canvasT=[].concat(...FR.map(x=>cvs(x).map(t=>({at:x.sid+' f'+x.f,t}))));
  const titleRe=new RegExp('slide \\d+: ('+T.titles.map(esc).join('|')+')','g');const cueOf=x=>x.cue.replace(titleRe,'');
  ok(`no ellipsis in any slide's text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts of shown hosts)`,!DT.some(t=>/…|\.\.\./.test(t))&&!canvasT.some(x=>/…|\.\.\./.test(x.t)),DT.map((t,i)=>/…|\.\.\./.test(t)?i+1:0).filter(Boolean));
  const MOL=/\bmoles?\b|\bmolar\b|grams? per mole|g\/mol/i;
  ok('no moles, grams per mole or molar mass on screen, on a canvas or in a cue',!DT.some(t=>MOL.test(t))&&!canvasT.some(x=>MOL.test(x.t))&&!FR.some(x=>MOL.test(cueOf(x))));
  const at=(sid,id)=>fIdx(sid,x=>x.on.includes(id)),before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||(x.sid===sid&&x.f<f));
  const scan=(list,re,skip)=>list.filter(x=>re.test(textOf(x,skip))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.sid+' f'+x.f);
  const r8=at('s08','s08-rule'),r10=at('s10','s10-rule'),a8=fIdx('s08',x=>x.checks.some(c=>c.id==='s08-check'&&c.ans));
  const W1=scan(before('s08',r8),/weight/i,p=>p.cap);
  ok(`no "weighted" before slide 8's rule card (frame ${r8}; exempt: slide 5's target 2.3.2)`,r8>0&&!W1.length,W1);
  const W2=scan(before('s10',r10),/pulled toward|most abundant|no single atom/i,p=>p.ans&&p.c==='s08-check');
  ok(`no "pulled toward", "most abundant" or "no single atom" before slide 10's rule card (frame ${r10}; exempt: slide 8's answer line)`,r10>0&&!W2.length,W2);
  const J8=scan(slideFR('s08').slice(0,a8),/35\.45|below 35\.97|near chlorine-35|toward chlorine-35/i,p=>p.c==='s08-check'&&!p.ans);
  ok(`no frame of slide 8 before its answer (frame ${a8}) says where the jar's average sits (its check's own options exempt)`,a8>0&&!J8.length,J8);

  /* 5. predictions: each before its outcome; no outcome on its frames */
  const PR=[['s02','s02-l2',{host:'s02-sim',stage:'avg'},/2\.25|27 points|12 baskets|halfway/i],['s07','s07-p1',{host:'s07-sim',stage:'beam'},/bends more|bends less|light ions bend/i]];
  const PV=PR.map(([sid,id,o,re])=>{const R=slideFR(sid),pf=R.findIndex(x=>x.on.includes(id)),of=R.findIndex((x,j)=>j>pf&&x.hosts.some(h=>h.id===o.host&&h.shown&&h.stage===o.stage));
    const open=R.slice(pf,of),leak=open.filter(x=>re.test(textOf(x,p=>p.b===id))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.f);
    return {sid,id,pf,of,leak,pass:pf>=0&&of>pf&&!leak.length}});
  ok(`every prediction comes before its outcome and no outcome shows on its frames, on a canvas or in a cue while it is open (${PV.map(p=>p.sid+' '+p.id+' f'+p.pf+' → f'+p.of).join('; ')})`,PV.every(p=>p.pass),PV.filter(p=>!p.pass));

  /* 6. the checks */
  const RIGHT={'s06-check':'B','s07-check':'A','s08-check':'C','s08r-check':'B','s09-check':'C','s10-check':'B','s10c-check':'A','s11-check':'C'};
  const ANS={'s06-check':/one is a count|a measured mass|count of particles/i,'s07-check':/position gives|height gives/i,'s08-check':/35\.45|outnumber|three to one/i,'s08r-check':/0\.2424/,
    's09-check':/10\.8111|1\.9926|8\.8185/,'s10-check':/describes the whole mix|no atom has the average/i,'s10c-check':/closer to the more common|63\.55 u lies/i,'s11-check':/factory-made|plant chemicals with less/i};
  const CANS={'s08-check':/35\.45|average/i,'s09-check':/average|10\.81/,'s10c-check':/63\.55|63\.93|plain mean|average atomic/,'s07-check':/^$/,'s06-check':/^$/,'s08r-check':/^$/,'s10-check':/^$/,'s11-check':/^$/};
  const CV=Object.keys(RIGHT).map(id=>{const sid=id.slice(0,3),R=slideFR(sid),st=x=>x.checks.find(c=>c.id===id)||{},qf=R.findIndex(x=>st(x).shown),af=R.findIndex(x=>st(x).ans),c=T.ck.find(k=>k.id===id);
    const early=R.slice(0,af).filter(x=>st(x).ans||st(x).marked&&st(x).marked.length||ANS[id].test(textOf(x,p=>p.c===id&&!p.ans))||(x.f>=qf&&cvs(x).some(t=>CANS[id].test(t)))||ANS[id].test(cueOf(x))).map(x=>x.f);
    const A=R[af]?st(R[af]):{},right=c?c.opts.filter(o=>o.ok==='1').map(o=>o.L):[];
    return {id,qf,af,early,right,marked:A.marked,pass:qf>=0&&af===qf+1&&A.shown&&!early.length&&eq(right,[RIGHT[id]])&&c.ans.startsWith(RIGHT[id]+'. ')&&eq(A.marked,[id.replace('-check','')+'-'+RIGHT[id].toLowerCase()+' right'])
      &&c.opts.every(o=>o.ok==='1'?/^Right\. /.test(o.fb):!/^Right/.test(o.fb))}});
  ok(`eight checks on slides 6 to 11 (two on 8 and two on 10), letters ${CV.map(c=>c.right.join('')).join(', ')} (B2 and B3: B, A, C, B, C, B, A, C); each: its check frame then its answer frame with the check on screen, no answer line, marked option or answer words (outside the check, on a canvas from the check frame, or in a cue) before it, the answer line opening with its letter, that option alone marked right, "Right." on the right feedback only`,
    CV.every(c=>c.pass)&&eq(T.checks,['s06','s07','s08','s08','s09','s10','s10','s11']),CV.filter(c=>!c.pass));
  const BANK={'s06-check':'m-s-mn','s07-check':'m-s-read','s08-check':'m-s-mean','s08r-check':'m-r5','s10-check':'m-r9','s10c-check':'m-r10','s11-check':'m-s-ratio'};
  const BV=Object.entries(BANK).map(([id,bid])=>{const it=F.item(bid),c=T.ck.find(k=>k.id===id);
    const map=c.opts.map(o=>{const sc=it.opts.map(b=>nb(o.t).toLowerCase()===nb(b[0]).toLowerCase()?2:Math.max(overlap(o.t,b[0]),overlap(b[0],o.t)*.9));const best=sc.indexOf(Math.max(...sc));
      return {L:o.L,best,score:+Math.min(1,sc[best]).toFixed(2),rightBank:it.opts[best][1]===1,rightDeck:o.ok==='1',fbScore:+overlap(o.fb.replace(/^Right\. /,''),it.opts[best][2].replace(/^Correct\. /,'')).toFixed(2)}});
    const bij=new Set(map.map(m=>m.best)).size===map.length;
    return {id,bid,obj:it.obj,n:[c.opts.length,it.opts.length],map,stem:+overlap(c.q,it.q).toFixed(2),pass:bij&&map.every(m=>m.score>=.3&&m.rightBank===m.rightDeck)&&map.filter(m=>!m.rightDeck).every(m=>m.fbScore>=.2)&&overlap(c.q,it.q)>=.4&&T.refs[sidx(id.slice(0,3))]==='Reading §'+it.obj&&String(it.sec).startsWith(it.obj)}});
  ok(`the checks against the items they cut (${BV.map(b=>b.id.replace('-check','')+' '+b.bid+' ('+b.obj+', '+b.n[0]+' of '+b.n[1]+' options)').join(', ')}): the slide's footer the item's objective (its obj and sec), the stem, each option a cut of one bank option (one to one), the right option the bank's, each wrong option's feedback the bank's reason cut (overlap: ${BV.map(b=>b.id.slice(0,4)+' stem '+b.stem+' '+b.map.map(m=>m.L+m.score+'/'+m.fbScore).join(' ')).join('; ')})`,BV.every(b=>b.pass),BV.filter(b=>!b.pass));
  { const c=T.ck.find(k=>k.id==='s09-check'),r=c.opts.find(o=>o.ok==='1'),P=F.prod('B').map(fmt4),S=fmt4(P.reduce((a,v)=>a+ +v,0));
    ok(`slide 9's you do against the reading's On your own ("${F.WE[2]}"): numbers only, the right option ${f2(F.AVGS.B)} u (computed), the others the plain mean ${f2(F.meanOf('B'))} u, the mass numbers' ${f2(F.B_MASSNUM)} u and the undivided percents' ${F.fmtN(Math.round(F.B_UNDIV))} u; the answer "${c.ans}" with ${P.join(' u + ')} u = ${S} u (the reading's ${F.WE3X.match(/[\d.]+ \+ [\d.]+ = [\d.]+/)[0]}) and closer to boron-11; 2 × 2`,
      r.t===f2(F.AVGS.B)+' u'&&eq(c.opts.map(o=>o.t),[f2(F.meanOf('B'))+' u',f2(F.B_MASSNUM)+' u',f2(F.AVGS.B)+' u',F.fmtN(Math.round(F.B_UNDIV))+' u'])&&c.ans.includes(P.join(' u + ')+' u = '+S+' u')&&F.WE3X.includes(P.join(' + ')+' = '+S)&&/closer to boron-11/.test(c.ans)&&c.lay==='g22'&&c.q.includes('10.012937 u at 19.9%')&&c.q.includes('11.009305 u at 80.1%'),c.opts) }
  /* the answer frames whose question steps back (the 35-word budget) and those that keep it */
  { const QB=['s06-check','s07-check','s08-check','s10-check','s11-check'],QK=['s08r-check','s09-check','s10c-check'];
    const qa=id=>{const R=slideFR(id.slice(0,3)),x=R.find(x=>(x.checks.find(c=>c.id===id)||{}).ans);return x?(x.checks.find(c=>c.id===id)||{}).q:null};
    ok(`the question steps back on the answer frames of ${QB.map(i=>i.slice(0,4)).join(', ')} and stays on ${QK.map(i=>i.slice(0,4)).join(', ')}`,QB.every(id=>qa(id)===false)&&QK.every(id=>qa(id)===true),[...QB,...QK].map(id=>id+' '+qa(id))) }
  /* layouts: slides 6, 7, 8 (m-s-mean), 10, 11 stacked; slide 8's m-r5 one row; slide 9 2 × 2 (one row at 40 px does not fit the column) */
  const LAY=await page.evaluate(()=>{const out={};for(const id of ['s06','s07','s08','s08r','s09','s10','s10c','s11']){const i=+id.slice(1,3)-1,S=Deck.slides[i],f=S.frames.findIndex((fr,k)=>{Deck.go(i,k);const c=document.getElementById(id+'-check');return c&&c.getClientRects().length&&getComputedStyle(c).visibility==='visible'});
      Deck.go(i,f);const o=document.getElementById(id+'-opts'),kids=[...o.children],top=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().top))).size,left=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().left))).size;
      let row=null;if(id==='s09'){const c=o.cloneNode(true);c.className='opts';c.removeAttribute('id');c.style.cssText='position:absolute;visibility:hidden;display:flex;flex-wrap:nowrap;column-gap:24px;width:max-content';[...c.children].forEach(k=>{k.removeAttribute('id');k.style.flex='none';k.style.whiteSpace='nowrap'});o.parentNode.append(c);
        row={fits:c.offsetWidth<=o.offsetWidth,need:c.offsetWidth,have:o.offsetWidth};c.remove()}
      out[id]={rows:top,cols:left,n:kids.length,row}}return out});
  const shape=v=>v.rows===1?'row':v.cols===1?'stacked':v.rows===2&&v.cols===2&&v.n===4?'2x2':'other';
  ok(`the option layouts as built (${Object.entries(LAY).map(([k,v])=>k+' '+shape(v)).join(', ')}): stacked on slides 6, 7, 8 (m-s-mean), 10 and 11; one row on slide 8's m-r5; slide 9 2 × 2 because one row does not fit the column (${LAY.s09.row&&LAY.s09.row.need+' px needed, '+LAY.s09.row.have+' px'})`,
    ['s06','s07','s08','s10','s10c','s11'].every(k=>shape(LAY[k])==='stacked')&&shape(LAY.s08r)==='row'&&shape(LAY.s09)==='2x2'&&LAY.s09.row&&!LAY.s09.row.fits,LAY);
  /* Predict now: ag4, ag1, ag2 in pick mode; slide 17 gives B, A, C with the guide's reasons */
  { const AG=F.AG,which=[3,0,1],R17=T.p17;
    ok(`Predict now: three questions in pick mode (${T.pn.map(p=>p&&p.id+' '+p.mode+' '+p.lay).join(', ')}), each the guide's statement as A, B or C (ag4, ag1, ag2; each statement false: ${which.map(i=>AG[i][1]).join(', ')}); slide 17's three answers ${R17.map(p=>p&&p.L+' '+p.o).join(' | ')}, each reason the guide's feedback cut (overlap ${R17.map((p,k)=>p&&overlap(p.r,AG[which[k]][2]).toFixed(2)).join(', ')})`,
      T.pn.every(p=>p&&p.mode==='pick')&&eq(R17.map(p=>p&&p.L),['B','A','C'])&&R17.every((p,k)=>p&&p.q===T.pn[k].q&&T.pn[k].opts.includes(p.L+' '+p.o)&&overlap(p.r,AG[which[k]][2])>=.4&&AG[which[k]][1]===0)
      &&overlap(T.pn[0].q,AG[3][0])>=.3&&overlap(T.pn[1].q+' '+T.pn[1].opts.join(' '),AG[0][0])>=.3&&overlap(T.pn[2].q+' '+T.pn[2].opts.join(' '),AG[1][0])>=.2&&/handsup/.test(await page.evaluate(()=>document.querySelector('#s17 .handsup')?'handsup':'')),{pn:T.pn,p17:R17}) }

  /* 7. cognates: the word cards of slide 5 and every .es against GLOSS */
  const COG=[['isotope','atoms of one element with different numbers of neutrons'],['mass number','the number of protons plus neutrons in a nucleus'],
    ['atomic mass unit',"a unit for atom masses, u: one twelfth of a carbon-12 atom's mass"],['mass spectrometer','an instrument that sorts ions by their mass']];
  const WV=COG.map(([t,m],i)=>{const w=T.wc[i]||{},g=F.GLOSS[t]||{};return {t,deck:w.term,es:w.es,gl:g.es,m:w.m,ov:+overlap(m,g.d||'').toFixed(2),pass:w.term===t&&w.es===g.es&&nb(w.m)===m&&w.icon&&m.split(' ').length<=14}});
  const g1=at('s05','s05-wa'),g2=at('s05','s05-wb');
  ok(`slide 5: four word cards in two groups (2 on frame ${g1}, then 2 on frame ${g2}), each with its icon: the term, the Spanish exactly the glossary's and the meaning as plan section 5 prints it, 14 words or fewer (the atomic mass unit's cut from 15 words: "for the mass of atoms" to "for atom masses") (overlap with the glossary's meaning ${WV.map(w=>w.ov).join(', ')})`,
    WV.every(w=>w.pass)&&T.wc.length===4&&g1>0&&g2>g1&&!slideFR('s05')[g2].on.includes('s05-wa'),WV.filter(w=>!w.pass));
  const ESW={s06:[['masa isotópica','isotopic mass']],s07:[['espectro de masas','mass spectrum'],['abundancia porcentual','percent abundance']],s08:[['masa atómica promedio','average atomic mass'],['promedio ponderado','weighted average']],s11:[['relación isotópica','isotope ratio']]};
  const ESD={};T.es.forEach(e=>{(ESD[e.slide]=ESD[e.slide]||[]).push(e.t)});
  const ESV=Object.entries(ESW).map(([sid,Lw])=>({sid,deck:ESD[sid]||[],pass:eq([...new Set(ESD[sid]||[])].sort(),Lw.map(x=>x[0]).sort())&&Lw.every(([es,term])=>F.GLOSS[term]&&F.GLOSS[term].es===es)}));
  const firstES=es=>{const x=FR.find(x=>x.pieces.some(p=>p.t.includes(es)));return x?x.sid+' f'+x.f:null};
  const ESF={'masa isotópica':'s06 f'+at('s06','s06-tw'),'espectro de masas':'s07 f'+at('s07','s07-p4'),'abundancia porcentual':'s07 f'+at('s07','s07-rule'),'masa atómica promedio':'s08 f'+r8,'promedio ponderado':'s08 f'+r8,'relación isotópica':'s11 f'+at('s11','s11-rule')};
  const ESFV=Object.entries(ESF).map(([es,want])=>({es,first:firstES(es),want})).filter(v=>v.first!==v.want);
  ok(`the cognates after their evidence (B4), each the glossary's Spanish: ${ESV.map(v=>sn(v.sid)+' '+v.deck.join(', ')).join('; ')}; each first on screen at its card (${Object.keys(ESF).length}); no other .es outside the word cards`,
    ESV.every(v=>v.pass)&&!ESFV.length&&eq(Object.keys(ESD).sort(),Object.keys(ESW)),{bad:ESV.filter(v=>!v.pass),ESFV,ESD});

  /* 8. B5, frame by frame: the canvas draws its captions and its badge; no DOM badge or caption */
  const CB=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,k=h.sim+':'+h.stage,J=h.texts.join(' ');
    const capOk=CAP[k]?m.caption===CAP[k]&&J.includes(CAP[k]):!m.caption&&!/Not to scale|Simplified\./.test(J);
    CB.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,cap:m.caption||null,badge:m.badge||null,pass:capOk&&(m.badge||null)===(BADGED.includes(k)?BADGE:null)&&(!m.badge||h.texts.includes(BADGE))})}));
  const domBad=FR.filter(x=>x.badges.length||x.caps.length).map(x=>x.sid+' f'+x.f);
  ok(`B5 on every frame that shows an animation (${CB.length} host-frames): "${BADGE}" on the spectrometer only (${CB.filter(c=>c.badge).length} host-frames), "${NOSCALE}" on the tile's discs and carbon-12, "${MSCAP}" on the spectrometer, "${JARCAP}" on the jar; none on the hoop, the spectrum or the mass line; no DOM badge or caption`,
    CB.every(c=>c.pass)&&!domBad.length&&CB.filter(c=>c.badge).every(c=>c.at.startsWith('s07 ')),{bad:CB.filter(c=>!c.pass).slice(0,8),domBad});

  /* 9. the legend as 2.1's, footers, titles, periods, ids, templates, hosts, the registry */
  const legOf=file=>{const h=fs.readFileSync(file,'utf8'),i=h.indexOf('id="s05-leg"'),j=h.indexOf('</div>',i),seg=h.slice(i,j);
    return [...seg.matchAll(/<span>([\s\S]*?)<\/span>(?=<span>|<p)/g)].map(m=>nb(m[1].replace(/<[^>]+>/g,' '))).concat([nb(((/<p class="lcap[^"]*">([\s\S]*?)<\/p>/.exec(seg))||[])[1]||'')])};
  const LG21=legOf(path.join(__dirname,'../../../../../unit2/slides-2-1.html')),LG23=legOf(process.env.DECK);
  ok(`slide 5's legend: the six entries and the caption word for word as 2.1's (${LG23.join(' | ')})`,LG21.length===7&&eq(LG23,LG21)&&slideFR('s05').some(x=>x.on.includes('s05-leg')),{LG21,LG23});
  const REFS=['Reading §2.3','Reading §2.3 opener','Reading §2.3 opener','Reading §2.3 Before you read','Reading §2.3 Vocabulary','Reading §2.3.1','Reading §2.3.1','Reading §2.3.2','Reading §2.3.2','Reading §2.3.3','Reading §2.3.3',
    'Reading §2.3 Review','Reading §2.3 Review','Reading §2.3.1','Reading §2.3.2','Reading §2.3.3','Reading §2.3 Review','Reading §2.3 Review','Reading §2.3 Next'];
  ok('every footer names the reading as plan section 5 prints it',eq(T.refs,REFS),T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean));
  const TITLES=['Average atomic mass','Points per basket','Why 35.45?','Predict now','Targets and words','Weighing atoms','The mass spectrometer','The weighted average','Average atomic mass: I do, we do, you do',
    'Why the table shows a decimal','Isotope ratios at work','Average atomic mass','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 19 titles of plan section 5',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine pn','t-words','t-concept wide','t-concept wide','t-concept wide','t-example w55','t-concept wide','t-concept','t-summary s12','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  ok('slides s01 to s19, data-period 1 on all; the templates of plan section 5',eq(T.ids,Array.from({length:19},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.periods.every(p=>p===1)&&eq(T.cls,TPL),T.cls);
  const HOSTS=['s02-sim:baskets','s03-sim:tile','s06-sim:amu','s07-sim:massSpec','s07-sim2:spectrum','s08-sim:isoJar','s09-sim:spectrum','s10-sim:massLine','s12-sim:massLine'];
  ok(`the hosts ${HOSTS.join(', ')}`,eq(T.hosts,HOSTS),T.hosts);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===2&&d.lesson===3);
  const ckSlides=[...new Set(T.checks)];
  ok(`registry: built, ${reg.checks} checks (slides with a check: ${ckSlides.join(', ')}) and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides); extras_cfg ${reg.extras_cfg.slides} slides`,reg.built===true&&ckSlides.length===reg.checks&&eq(reg.periods,[[1,19]])&&reg.extras_cfg.slides===19,{checks:ckSlides,periods:reg.periods});

  /* 10. timers (B6) and minutes (B9) */
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s02:[30],s03:[30],s09:[60],s14:[30,60,90],s15:[30,60,90],s16:[30,60,90],s17:[150]};
  ok(`timers (B6): ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; slide 2's on the think card, slide 9's on the boron check frame; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9)
      &&slideFR('s02').some(x=>x.timer===30&&x.on.includes('s02-th'))&&slideFR('s09').some(x=>x.timer===60&&x.checks.some(c=>c.id==='s09-check'&&c.shown&&!c.ans)),TMR);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.reduce((a,id)=>a+TS[id],0);
  const B9=[0.5,2,1,1.5,1.5,3.5,4.25,4.5,4,4.75,3,0.75,0.5,3.25,3.25,3.25,4,0.5,0.5];
  ok(`B9: the minutes per frame add to budget.json per slide and to the brief's per slide; the period ${P1.toFixed(2)} (46.5, 47 or less)`,
    T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6)&&T.ids.every((id,i)=>Math.abs(TS[id]-B9[i])<1e-6)&&Math.abs(P1-46.5)<1e-6&&FR.every(x=>x.t>0),T.ids.filter((id,i)=>Math.abs(TS[id]-BUD[id])>=1e-6||Math.abs(TS[id]-B9[i])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]));

  /* 11. the notes (B9) */
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const hb=where(/Find the abundance from the average/),ga=where(/gallium/i);
  ok(`B9: the Honors box "Find the abundance from the average" in slide 10's notes (${hb.join(', ')}; named in the cover's), gallium's m-s-rev in slide 10's only (${ga.join(', ')}); never on screen`,eq(hb,[1,10])&&eq(ga,[10])&&!DT.some(t=>/Honors|gallium|1 − x/.test(t)),{hb,ga});
  const SAID={'m-r1':6,'m-s-amu':6,'m-r2':7,'m-r4':9,'m-r7':8,'m-r8':9,'m-s-near':10,'m-s-rev':10};
  const said=(t,n)=>words(t).length?Math.max(overlap(t,n),0):new RegExp('(^|[^0-9])'+esc(t)+'([^0-9]|$)').test(n)?1:0;
  const SV=Object.entries(SAID).map(([id,s])=>{const n=notesOf(s-1),it=F.item(id),wrong=it.opts.filter(o=>o[1]===0);return {id,s,named:n.includes(id),right:said(it.opts.find(o=>o[1]===1)[0],n),wrong:wrong.map(o=>+said(o[0],n).toFixed(2))}});
  ok(`B9: the bank items said aloud in the notes of their slides, with the right answer and the distractors (${SV.map(v=>v.id+' slide '+v.s+' right '+v.right.toFixed(2)+' wrong '+v.wrong.join('/')).join(', ')})`,SV.every(v=>v.named&&v.right>=.4&&v.wrong.every(w=>w>=.25)),SV.filter(v=>!(v.named&&v.right>=.4&&v.wrong.every(w=>w>=.25))));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B9: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const cov=notesOf(0);
  ok('B9: the cover notes carry the full driving question, the unit order, the pacing, out of core, the simulation, the Honors box\'s place, the sources and the clicker map',
    /If every atom is built from whole particles, why is the atomic mass on the periodic table a decimal\?/.test(cov)&&/2\.1 atomic models; 2\.2/.test(cov)&&/one period/i.test(cov)&&/Out of core/.test(cov)&&/Simulation only\./.test(cov)&&/Find the abundance from the average/.test(cov)&&/NIST/.test(cov)&&/OpenStax/.test(cov)&&/R800/.test(cov));

  /* 12. motion: every stage change on a shown host follows a frame that shows that host; every entering animation opens at rest */
  const PLAYF=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.stage!==h.stage)PLAYF.push({at:x.sid+' f'+x.f+' '+h.id+' '+was.stage+' → '+h.stage,shownBefore:was.shown})})});
  const PSTART={'massSpec:beam':'parts','isoJar:sort':'jar'};
  const badStart=PLAYF.filter(p=>{const m=/ (s\d\d-sim\d?) (\S+) → (\S+)$/.exec(p.at),sim=T.hosts.find(h=>h.startsWith(m[1]+':')).split(':')[1],k=sim+':'+m[3];return PSTART[k]&&PSTART[k]!==m[2]});
  ok(`every stage change on a shown host follows a frame that shows that host, and each play starts from its own start stage (${PLAYF.length} changes: ${PLAYF.map(p=>p.at.replace(/ s\d\d-sim\d?/,'')).join(', ')})`,PLAYF.every(p=>p.shownBefore)&&!badStart.length,{hidden:PLAYF.filter(p=>!p.shownBefore),badStart});
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at.replace(/ s\d\d-sim\d?/,'')).join(', ')}`,RST.length>=9&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));

  /* 16. R1 (2.2's check 16): every frame the walk captures is at rest */
  const CHG=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.shown&&was.stage!==h.stage)CHG.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,from:was.stage,to:h.stage})})});
  const snapW=id=>{const h=document.getElementById(id),m=Deck.sims[id],B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
    const u=h.querySelector('canvas').toDataURL();let px=0;for(let i=0;i<u.length;i++)px=(px*31+u.charCodeAt(i))>>>0;
    return {t:performance.now(),p:m.playing?m.playing():{run:null,pending:null},px,boxes:JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))}};
  const WC=[];{const o=await L.open({browser,init:instrument,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const c of CHG){await o.page.evaluate(([s,f])=>Deck.go(s,f-1),[c.s,c.f]);await L.wait(o.page,1600);
      const t0=await o.page.evaluate(()=>performance.now());await o.page.keyboard.press('PageDown');
      await L.wait(o.page,150);const p150=await o.page.evaluate(id=>Deck.sims[id].playing?Deck.sims[id].playing():{run:null},c.id);
      const t1=await o.page.evaluate(()=>performance.now());await L.wait(o.page,Math.max(0,1100-(t1-t0)));
      const A=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      await L.wait(o.page,Math.max(0,3000-(A.t-t0)));const B=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      const st=await o.page.evaluate(()=>Deck.state());
      WC.push(Object.assign({},c,{at:Math.round(A.t-t0),reached:st.s===c.s&&st.f===c.f,play:p150.run===c.to,idle:!A.p.run&&!A.p.pending,same:A.boxes===B.boxes&&A.px===B.px&&A.boxes.length>2}))}
    errors.push(...o.errors);await o.page.close()}
  const wcBad=WC.filter(w=>!(w.reached&&w.idle&&w.same&&w.at>=1100&&w.at<=1250));
  const wcPlays=WC.filter(w=>w.play).map(w=>w.sim+':'+w.to).sort();
  ok(`R1: every frame the walk captures is at rest: ${WC.length} stage changes on shown hosts reached by PageDown with motion on, each sampled 1100 ms after the press (${Math.min(...WC.map(w=>w.at))} to ${Math.max(...WC.map(w=>w.at))} ms): no play running or waiting, the drawing equal to the drawing at 3 s; the plays the deck shows among them (${WC.filter(w=>w.play).map(w=>w.sid+' f'+w.f+' '+w.from+' → '+w.to).join(', ')}), each from its own start stage`,
    !wcBad.length&&eq(wcPlays,Object.keys(PSTART).sort())&&WC.filter(w=>w.play).every(w=>PSTART[w.sim+':'+w.to]===w.from),wcBad.length?wcBad.map(w=>({at:w.sid+' f'+w.f+' '+w.from+' → '+w.to,ms:w.at,reached:w.reached,idle:w.idle,same:w.same})):{plays:wcPlays});

  /* 13. 8.6's stack guard: on every frame each .stack shows one child */
  const STK=[].concat(...FR.map(x=>x.stacks.map(s=>x.sid+' f'+x.f+' '+s.id+': '+s.shown.join('+'))));
  const NSTK=await page.evaluate(()=>document.querySelectorAll(".slide .stack").length);
  ok(`every frame: each stacked band shows one line at a time (${NSTK} .stack elements, ${FR.length} frames)`,!STK.length&&NSTK>=11,STK);
  /* 14. the minus sign: a hyphen-minus never stands for minus in any slide text, feedback line or canvas text */
  const HYM=/\s-\s|\d\s*-\s*\d|(^|[\s(=:+×÷])-\s?\d/;
  const hyDom=DT.map((t,i)=>HYM.test(t)?'slide '+(i+1)+': '+(t.match(new RegExp('.{0,24}(?:'+HYM.source+').{0,24}'))||[''])[0]:null).filter(Boolean);
  const hyCv=[...new Set(canvasT.filter(x=>HYM.test(x.t)).map(x=>x.at+': '+x.t))];
  ok(`the minus sign: no hyphen-minus as a minus in any slide's text and feedback or in any canvas text of a shown host (${canvasT.length} texts)`,!hyDom.length&&!hyCv.length,{hyDom,hyCv});
  /* 17. fix round 01a (brief 01a): one line box for every cognate and isotope name; no plain space between a number and its "u" */
  const LB=[].concat(...FR.map(x=>x.lb.map(e=>Object.assign({at:x.sid+' f'+x.f},e)))),LO=[].concat(...FR.map(x=>x.loose.map(e=>Object.assign({at:x.sid+' f'+x.f},e))));
  const lbBad=LB.filter(e=>e.n!==1).concat(LO.filter(e=>e.n!==1)).map(e=>e.at+' '+(e.k||'name')+' "'+e.t+'" '+e.n+' boxes');
  const nEs=new Set(LB.filter(e=>e.k==='es').map(e=>e.t)).size,nIs=LB.filter(e=>e.k==='isn').length;
  ok(`every frame at 1920 x 1080 (${FR.length} frames): each visible cognate (${LB.filter(e=>e.k==='es').length} on screen, ${nEs} cognates) and each isotope name in visible DOM text (${nIs} in their no-wrap spans, ${LO.length} elsewhere, the cue included) has one line box`,
    !lbBad.length&&nEs>=9&&nIs>=50,{bad:lbBad,loose:[...new Set(LO.map(e=>e.at+' '+e.t))]});
  const UQ=/\d[ \t\n\r]+u(?![\w])/;
  const uBad=[].concat(...FR.map(x=>x.pieces.map((p,i)=>{const nx=x.pieces[i+1];return UQ.test(p.t)||(nx&&/\d$/.test(p.t)&&UQ.test(p.t.slice(-12)+nx.t.slice(0,4)))?x.sid+' f'+x.f+': '+(p.t.match(/.{0,16}\d[ \t\n\r]+u.{0,4}/)||[p.t.slice(-20)])[0]:null}).filter(Boolean)));
  const cueBad=FR.filter(x=>UQ.test(x.cue)).map(x=>x.sid+' f'+x.f+' cue: '+x.cue);
  const FBR=await page.evaluate(()=>[...document.querySelectorAll('.slide [data-fb]')].map(o=>({id:o.id,fb:o.dataset.fb})));
  const fbBad=FBR.filter(o=>UQ.test(o.fb.replace(/<[^>]+>/g,''))).map(o=>o.id+': '+o.fb.replace(/<[^>]+>/g,'').match(/.{0,16}\d[ \t\n\r]+u.{0,4}/)[0]);
  const uN=[].concat(...FR.map(x=>x.pieces.map(p=>(p.t.match(/\d\u00a0u(?![\w])/g)||[]).length))).reduce((a,b)=>a+b,0);
  ok(`no plain space between a number and " u" in the visible text of any frame (${uN} number-u pairs joined by a non-breaking space over ${FR.length} frames), the cue, or any of the ${FBR.length} feedback lines`,
    !uBad.length&&!cueBad.length&&!fbBad.length&&uN>0,{text:[...new Set(uBad)],cue:cueBad,fb:fbBad});
  ok('no console errors',!errors.length,errors);
  L.save('chem23-deck.json',{res,predictions:PV,checks:CV,bank:BV,words:WV,captionsBadges:CB,rest:RST,r1:WC,timers:TMR,layouts:LAY,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem23 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
