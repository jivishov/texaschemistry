// Chemistry audit of Lesson 2.4 as placed in the deck (brief 01 V2; plan section 10 items 2 and 3), in 2.3's pattern. facts.js recomputes
// every fact from the reading's own data (unit2/reading-2-4.html: C, H, SPEC, SALTS, E_n, the table, the drop table, the worked
// examples, the item bank, the anticipation guide, GLOSS, OBJ) and the lesson sheet's colors, with its own arithmetic.
// 1. On every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom
//    sub-unit, the layout inside its room.
// 2. At every placed instance (slide, host, stage, room; its first frame): every meta() assertion of scratch-check.js (the layout
//    audit's overlap rule, the discs and their clear space, the words, the badge, the caption, the fills and word chips, the geometry of
//    plan section 4, no answer on the stages brief A2 lists, the per-stage facts of facts.js STAGES); all 45 stages placed; each placed
//    instance in the room the bench proved for its stage (the bench built with build.py --scratch into OUT); 656.3 nm left of 589.0 nm.
// 3. Numbers (plan section 10 item 3): every λ, f and E on screen (the slides' text, every feedback line, every canvas) is one this file
//    computes from C, h and E_n or the reading prints (the table, the worked examples, the drop table), or a line position of SPEC or
//    SALTS; the you-dos' right options the computed values and their wrong options the computed slips from the rounded values; the
//    warm-up's 3.31 m and 0.302 m; the ratios "about 2.6 times" and "over ten million times".
// 4. Forbidden: no ellipsis; no "bond"; no eV; no orbital, sublevel or configuration; no "quantized" before slide 16's card; no electrons
//    as the cause of a flame color before slide 14's answer (exempt: slide 3's bank chip); no "absorption" before slide 15's answer; no
//    frame before slide 14's rule card says the stove's color is sodium. On screen means the slide's body, every canvas and the cue (the
//    slide titles in a cue are the plan's own and exempt).
// 5. Every prediction (slides 2, 11, 14, 16, aloud) just before its outcome, and no outcome on its frame (DOM, canvas, cue).
// 6. Every check (13 on 11 slides): its frame, then its answer frame; no answer before it (DOM, canvas from the check frame, cue); the
//    right option alone marked; the letters of B2; options, right option and feedback against the bank item or worked example each cuts;
//    the option layouts of B2. Predict now against LESSON.ag (ag2, ag1, ag4) and slide 23's answers (B, C, A).
// 7. The word cards and every cognate against GLOSS (Spanish exact; meanings as plan section 5 cuts them), each first shown at its card.
// 8. The captions and badges of B5, frame by frame; no DOM badge or caption.
// 9. The legend as 2.1's (read from unit2/slides-2-1.html); footers (each names the reading), titles, ids, periods, templates, hosts,
//    the registry entry.
// 10. Timers (B6) and minutes (budget.json and plan section 5). 11. The notes (every frame has one; the bank items said aloud; the cover).
// 12. Motion: every stage change on a shown host follows a frame that shows it; every animation that enters a frame opens at rest.
// 13. 8.6's stack guard: every frame, each .stack shows one child. 14. The minus sign: no hyphen-minus as a minus.
// 16. 2.2's check 16: every stage change on a shown host, reached by PageDown with motion on and sampled 1100 ms after the press, runs
//    no play and draws its 3 s picture; the plays the deck shows each from its own start stage.
// 17. 2.3's check 17: on every frame at 1920 x 1080, every visible cognate (.es) and power-of-ten span (.p10) has one line box; no plain
//    space between a number and its unit in the visible text, the cue or a feedback line.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),fs=require('fs'),path=require('path'),cp=require('child_process');
const F=require('./facts');const {eq,r1}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1);
const nb=s=>String(s==null?'':s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).toLowerCase().replace(/<[^>]+>/g,' ').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
const overlapW=(a,b)=>{const A=words(a),B=new Set(words(b).map(w=>w.slice(0,5)));return A.length?A.filter(w=>B.has(w.slice(0,5))).length/A.length:0};
/* an option against a bank option: the shared words (4 letters or more, or a number) over the longer one's */
const toks=s=>nb(s).toLowerCase().replace(/<[^>]+>/g,' ').replace(/(\d)\.(\d)/g,'$1_$2').replace(/[^a-z0-9_⁰¹²³⁴⁵⁶⁷⁸⁹⁻ ]/g,' ').split(/\s+/).filter(w=>w.length>=4||/\d/.test(w)).map(w=>w.slice(0,5));
/* in order (the longest common run of words, not a set: s-r1's options are the same words in different orders) */
const simO=(a,b)=>{const A=toks(a),B=toks(b);if(!A.length||!B.length)return 0;const D=Array.from({length:A.length+1},()=>new Array(B.length+1).fill(0));
  for(let i=1;i<=A.length;i++)for(let j=1;j<=B.length;j++)D[i][j]=A[i-1]===B[j-1]?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1]);return D[A.length][B.length]/Math.max(A.length,B.length)};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻'};
const toSup=s=>[...String(s)].map(c=>SUPS[c]||c).join('');
/* the canvas draws a power of ten as separate texts ("2.45 × 10", "9", " Hz"; "3.03 ×", "10", "−19", " J"): joined here into one */
function joinCv(T){const out=[];for(const t of T){const p=out.length?out[out.length-1]:null;
    if(p!=null&&/×\s*$/.test(p)&&/^10$/.test(t)){out[out.length-1]=p.replace(/\s*$/,' ')+t;continue}
    if(p!=null&&/(^|\s)10$/.test(p)&&/^[−-]?\d+$/.test(t)){out[out.length-1]=p+toSup(t);continue}
    if(p!=null&&/10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(p)&&/^ \S/.test(t)){out[out.length-1]=p+t;continue}
    out.push(t)}return out}
/* the canvas's own fill and text events (scratch-check.js's) */
function events(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fl=P.fill,sk=P.stroke;
  const rec=(c,kind,v,t)=>{const h=c.canvas&&c.canvas.parentNode,B=h&&h.__boxes;if(!B||c.globalAlpha<=.01)return;
    (B.ev||(B.ev=[])).push([kind,typeof v==='string'?v:'gradient',t==null?null:String(t),Math.round(c.globalAlpha*100)/100])};
  P.fillText=function(s){rec(this,'text',this.fillStyle,s);return ft.apply(this,arguments)};
  P.fill=function(){rec(this,'fill',this.fillStyle);return fl.apply(this,arguments)};
  P.stroke=function(){rec(this,'stroke',this.strokeStyle);return sk.apply(this,arguments)}}
const INIT='('+instrument.toString()+')();('+events.toString()+')();';
/* scratch-check.js's per-stage tables */
const BADGED=['flame:burner','flame:li','flame:na','flame:ba'];
const CAP={'stove:start':F.ILL,'stove:spill':F.ILL,'fireworks:sky':F.ILL,'fireworks:metals':F.ILL,'waves:two':F.WAVECAP,'waves:pass':F.WAVECAP,'scope:ask':F.SIMPL,'scope:abs':F.SIMPL,'scope:same':F.SIMPL,'prints:sun':F.SUNCAP,
  ...Object.fromEntries(['regions','h656','na589','mw','trends'].map(s=>['emSpectrum:'+s,F.NOSCALE])),...Object.fromEntries(['packets','bars','pair','e-red','e-violet','uv-q','uv','lamps','fade','each'].map(s=>['photons:'+s,F.NOSCALE]))};
const WORD_CHIPS=['longer → shorter','lower → higher','less → more','many photons, each about 3 × 10','few photons, each 7.82 × 10'];
const WANT={stove:2,fireworks:2,emSpectrum:6,waves:2,photons:10,flame:4,scope:5,levels:9,prints:5};
const GEO={stove:(m,st)=>F.stoveGeo(m,st),fireworks:m=>F.fireGeo(m),
  emSpectrum:(m,st)=>st==='visible'?[]:F.emGeo(m).concat(st==='h656'?F.markerGeo(m,656.3):st==='na589'?F.markerGeo(m,589.0):st==='mw'?F.markerGeo(m,null):[]),
  waves:(m,st)=>F.wavesGeo(m,st),photons:(m,st)=>['lamps','fade','each'].includes(st)?F.lampsGeo(m):[],flame:m=>F.flameGeo(m),scope:(m,st)=>st==='same'?[]:F.scopeGeo(m,st),
  levels:(m,st)=>F.ladderGeo(m,st),prints:(m,st)=>F.printsGeo(m,st)};
const PARTS={emSpectrum:F.emPartsGeo,levels:F.dropPartsGeo,stove:F.potPartsGeo};
const PLAY={'stove:spill':'start','waves:pass':'two','photons:fade':'lamps','levels:drop32':'up','levels:drop42':'ask42'};
/* every frame's state, read in a page */
const COLLECT=()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
  const nb=s=>s.replace(/[\s\u00a0]+/g,' ').trim();const SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻'};
  const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')];
    S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
      const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
        const me=m.meta();return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,texts:me.texts||[],panel:window.__panel24(h.id,me.cut)}});
      const pieces=[];const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;
      while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes,.timer'))continue;if(!vis(p)||!n.nodeValue.trim()&&!/\u00a0/.test(n.nodeValue))continue;
        const b=p.closest('.blk'),c=p.closest('.check'),sup=!!p.closest('sup');
        pieces.push({b:b?(b.id||''):'',c:c?c.id:'',t:sup?[...n.nodeValue].map(ch=>SUPS[ch]||ch).join(''):n.nodeValue,raw:n.nodeValue,sup,ans:!!p.closest('.ans'),opt:!!p.closest('.opt'),bank:!!p.closest('.bank')})}
      const badges=[...S.el.querySelectorAll('.sbadge')].filter(vis).map(b=>nb(b.textContent));
      const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>nb(e.textContent));
      const checks=[...S.el.querySelectorAll('.card.check[id$="-check"]')].map(ck=>{const id=ck.id.replace(/-check$/,''),ans=document.getElementById(id+'-ans');
        return {id:ck.id,shown:vis(ck),ans:vis(ans),q:vis(document.getElementById(id+'-q')),marked:[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id+' '+(o.className.match(/\b(right|wrong)\b/)||[''])[0])}});
      const on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||'');
      const stacks=[...S.el.querySelectorAll('.stack')].map(st=>({id:st.id||st.parentElement.id||st.className,shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1);
      /* 17: each visible cognate and power-of-ten span has one line box */
      /* line boxes: Chrome returns the fragments of a culled inline one by one, so a new line box is a fragment that starts left of the one before */
      const lines=e=>{const R=[...e.getClientRects()].filter(r=>r.width>0);let n=R.length?1:0;for(let i=1;i<R.length;i++)if(R[i].left<R[i-1].right-1)n++;return n};
      const lb=[...S.el.querySelectorAll('.es,.p10')].filter(e=>vis(e)&&!e.closest('.notes,svg')).map(e=>({k:e.classList.contains('es')?'es':'p10',t:nb(e.textContent),n:lines(e),frags:e.getClientRects().length}));
      out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,pieces,badges,caps,checks,stacks,lb,cue:document.getElementById('cue').textContent})})});
  return out};
/* a slide's whole text (every block, shown or not) and its feedback lines, powers of ten as superscripts */
const DTEXT=()=>{const SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻'};
  const flat=el=>{el.querySelectorAll('script,svg,style,.notes').forEach(x=>x.remove());el.querySelectorAll('sup').forEach(s=>{s.textContent=[...s.textContent].map(ch=>SUPS[ch]||ch).join('')});
    el.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));return el.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
  return Deck.slides.map(S=>{const fb=[...S.el.querySelectorAll('[data-fb]')].map(e=>{const d=document.createElement('div');d.innerHTML=e.dataset.fb;return flat(d)});
    return {t:flat(S.el.cloneNode(true)),fb}})};
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:INIT,theme});await page.evaluate(F.PANEL24);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const FR=await page.evaluate(COLLECT);
  const slideFR=sid=>FR.filter(x=>x.sid===sid),fIdx=(sid,pred)=>slideFR(sid).findIndex(pred);
  const textOf=(x,skip)=>nb(x.pieces.filter(p=>!(skip&&skip(p))).map(p=>p.t).join(''));
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>joinCv(h.texts)));
  const DTX=await page.evaluate(DTEXT),DT=DTX.map(d=>d.t),FB=DTX.map(d=>d.fb);
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const T=await page.evaluate(()=>{const SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻'};
    const t=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sup').forEach(s=>{s.textContent=[...s.textContent].map(ch=>SUPS[ch]||ch).join('')});c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const fbt=o=>{const d=document.createElement('div');d.innerHTML=o.dataset.fb||'';return t(d)};
    return {ids:Deck.slides.map(S=>S.id),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),periods:Deck.slides.map(S=>+S.el.dataset.period),
      cls:Deck.slides.map(S=>S.el.className.replace(/^slide /,'').replace(/\s*\bcurrent\b/,'').trim()),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      checks:[...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>c.closest('.slide').id),
      wc:[...document.querySelectorAll('.wcard')].map(c=>{const tt=c.querySelector('.t'),es=tt&&tt.querySelector('.es');const term=tt?[...tt.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
        return {slide:c.closest('.slide').id,id:c.id,term,es:es?es.textContent.replace(/^\(|\)$/g,''):null,m:t(c.querySelector('.m')),icon:!!c.querySelector('svg')}}),
      es:[...document.querySelectorAll('.slide .es')].filter(e=>!e.closest('.notes,.wcard')).map(e=>{const host=e.closest('.chip,p,li,td')||e.parentElement;
        return {slide:e.closest('.slide').id,t:e.textContent.replace(/^\(|\)$/g,''),blk:(e.closest('.blk')||{id:''}).id,host:t(host)}}),
      ck:[...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>({id:c.id,q:t(c.querySelector('.q')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay||'',
        opts:[...c.querySelectorAll('.opt')].map(o=>({id:o.id,L:t(o.querySelector('b')),t:t(o.querySelector('span')),ok:o.dataset.ok,fb:fbt(o)})),ans:t(c.querySelector('.ans'))})),
      pn:['s04-q1','s04-q2','s04-q3'].map(id=>{const e=document.getElementById(id);return e?{id,mode:e.dataset.mode||'',lay:(e.querySelector('.opts')||{dataset:{}}).dataset.lay,q:t(e.querySelector('.q')),opts:[...e.querySelectorAll('.opt')].map(o=>t(o.querySelector('b'))+' '+t(o.querySelector('span')))}:null}),
      p23:[1,2,3].map(k=>{const e=document.getElementById('s23-p'+k);return e?{q:t(e.querySelector('.q')),L:t(e.querySelector('.opt b')),o:t(e.querySelector('.opt span')),r:t(e.querySelector('.reason')),mode:e.dataset.mode}:null}),
      handsup:t(document.querySelector('#s23 .handsup')),
      slots:Deck.slides.map(S=>!!S.el.querySelector('.timer'))}});
  const C=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};
    const o={};['card2','ink','ok','bad'].forEach(n=>o[n]=hex(cs.getPropertyValue('--'+n).trim()));return o});
  const titleRe=new RegExp('slide \\d+: ('+T.titles.map(esc).join('|')+')','g');const cueOf=x=>x.cue.replace(titleRe,'');

  /* 1. every frame that shows an animation */
  let frames=0;const AT={};const f1=[];
  for(const x of FR){for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=60))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+JSON.stringify(m.room));
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    if(bad.length)f1.push(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): ${bad.join(', ')}`)}}
  const FL=FR.filter(x=>x.hosts.some(h=>h.shown)),SH=[].concat(...FR.map(x=>x.hosts.filter(h=>h.shown)));
  ok(`every frame that shows an animation (${frames} host-frames on ${FL.length} frames): labels 36 px or more, shapes 60 px or more, nothing cut at an edge, 12 px inside the panel, a zoom sub-unit, inside its room (smallest label ${Math.min(...SH.map(h=>h.minFont))} px, smallest shape ${Math.min(...SH.map(h=>h.meta.minShape))} px, margin ${Math.min(...SH.map(h=>h.panel.min))} px)`,
    !f1.length&&frames===FL.length,f1);

  /* 2. every placed instance: scratch-check.js's per-stage assertions */
  const placed=Object.values(AT),metas={},instBad=[],partRows=[];let nInst=0,nGeo=0,nParts=0;
  for(const {x,v} of placed){const k=v.sim+':'+v.stage,key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}, room ${v.meta.room||'-'})`;nInst++;
    const V=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id],S=Deck.slides[i].el,B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      return {meta:m.meta(),dom:[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim()),discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),
        rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[],
        U:(m.units&&m.units()||[]).map(u=>({label:u.label,x:u.x,y:u.y,w:u.w,h:u.h,pad:u.pad||0})),SW:S.offsetWidth,SH:S.offsetHeight}},[x.s,x.f,v.id]);
    const ov0=await overlap(page);
    const m=V.meta;if(!metas[k])metas[k]=Object.assign({},m,{__at:key,__sid:x.sid});
    const bad=[];const chk=(n,p,i)=>{if(!p)bad.push(n+(i===undefined?'':' '+JSON.stringify(i)))};
    chk('no overlap by the layout audit\'s rule',!ov0.hits.length,ov0.hits.map(h=>h.a+' ∩ '+h.b));
    chk('no status badge in the DOM',!V.dom.length,V.dom);
    const small=V.discs.filter(d=>2*d.r<60-.01).map(d=>({r:r1(d.r),detail:V.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1)}));
    chk('every drawn disc 60 px across or more but the details',small.every(s=>s.detail),small.filter(s=>!s.detail));
    const own=l=>V.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;V.labels.filter(l=>!own(l)).forEach(l=>V.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    chk('every label 4 px or more clear of every disc it does not sit in',!isFinite(lg)||lg>=4,{lg,lw});
    const ov=[];for(let a=0;a<V.discs.length;a++)for(let b=a+1;b<V.discs.length;b++){const p=V.discs[a],q=V.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01)ov.push([r1(p.cx),r1(p.cy)])}
    chk('no two discs overlap',!ov.length,ov);
    const Tx=m.texts||[],J=Tx.join(' ');
    chk('no ellipsis, no raw power-of-ten marker, arithmetic with × ÷ − only',!Tx.filter(F.WORDS).length,Tx.filter(F.WORDS));
    chk('the badge as B5',BADGED.includes(k)?Tx.includes(F.BADGE)&&m.badge===F.BADGE:!Tx.includes(F.BADGE)&&!m.badge,m.badge);
    chk('the caption as B5',CAP[k]?m.caption===CAP[k]&&(J.includes(CAP[k])||CAP[k].split(' ').every(w=>J.includes(w))):!m.caption&&!/Not to scale|Simplified\.|Illustration\.|Slowed down/.test(J),m.caption);
    const cols=V.ev.map(e=>e[1]);chk('no green or red token',!cols.includes(C.ok)&&!cols.includes(C.bad));
    V.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&WORD_CHIPS.includes(e[2])).forEach(([e,j])=>{const f=V.ev.slice(0,j).reverse().find(q=>q[0]==='fill');chk(`the word chip "${e[2]}" --ink on --card2`,e[1]===C.ink&&f&&f[1]===C.card2)});
    if(F.NO_ANSWER[k]){const h=F.NO_ANSWER[k](m);chk('no answer on the stage (brief A2)',!h.length,h)}
    let rows;try{rows=GEO[v.sim](m,m.stage)}catch(e){rows=[['the geometry ('+e.message+')',false]]}nGeo+=rows.length;rows.filter(r=>!r[1]).forEach(r=>chk('geometry: '+r[0],false,r[2]));
    /* the zoom parts of briefs 01a and 01b (slides 6, 8 and 12: the sources, the bar, the visible band, the marker; slide 17: the drops) */
    if(PARTS[v.sim]){let pr;try{pr=PARTS[v.sim](m,V.U,V.SW,V.SH)}catch(e){pr=[['the zoom parts ('+e.message+')',false]]}nParts+=pr.length;pr.forEach(r=>partRows.push({at:key,n:r[0],pass:!!r[1],i:r[2]}))}
    if(bad.length)instBad.push(key+': '+bad.join('; '))}
  { const pb=partRows.filter(r=>!r.pass),ats=[...new Set(partRows.map(r=>r.at.replace(/ frame \d+/,'')))];
    ok(`the zoom parts of brief 01a on every placed instance that draws the sources (slides 6, 8 and 12), a drop (slide 17) or the stove (slide 2), ${ats.length} instances, ${nParts} rows: each source's part its icon and label only, no two intersecting, none taking in another source's icon or label; on two rows 12 px or more (at 1920 × 1080) from a first-row label to the icon under it; (brief 01b) the bar's part every region name whole, the visible band's "visible light" whole, the marker's its pointer, label and region name whole, no crop of the three cutting a name, value label or caption; (brief 02) no visible band part on slide 6 (names on one row), one on slides 8 and 12; (step 02) the pot's part the whole pot, rim to bottom and handle to handle; no drop's part with another level's label within 30 px of its start line (${partRows.map(r=>r.at.replace(/^slide (\d+) frame (\d+) \(([^ ]+) ([^,]+),.*$/,'$1.$2 $4')+': '+r.n).join(' | ')})`,
      nParts>0&&!pb.length&&[2,6,8,12,17].every(s=>partRows.some(r=>r.at.startsWith('slide '+s+' '))),pb) }
  ok(`every placed instance (${nInst}: slide, host, stage, room): scratch-check.js's assertions on its first frame (the layout audit's overlap rule, discs 60 px and 4 px from every label, no two discs overlapping, the words, the badge and caption of B5, no --ok or --bad, the word chips, no answer on the stages brief A2 lists, ${nGeo} geometry rows of plan section 4)`,!instBad.length,instBad);
  for(const [sim,stage,fn] of F.STAGES){const m=metas[sim+':'+stage];if(!m)continue;let o;try{o=fn(m)}catch(e){o=[sim+' '+stage+': the facts ('+e.message+')',false]}ok(`${m.__at}: ${o[0]}`,o[1],o[1]?undefined:o[2])}
  const per=Object.fromEntries(Object.keys(WANT).map(s=>[s,Object.keys(metas).filter(k=>k.startsWith(s+':')).length]));
  const unplaced=F.STAGES.filter(([sim,st])=>!metas[sim+':'+st]).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${Object.keys(metas).length} of the 45 stages of plan section 4 (${Object.entries(per).map(([s,n])=>s+' '+n).join(', ')}); not shown: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===45&&eq(per,WANT),unplaced);
  { const a=metas['emSpectrum:h656'],b=metas['emSpectrum:na589'];ok(`emSpectrum on slide 8: 656.3 nm (x ${a&&a.marker&&a.marker.x}) left of 589.0 nm (x ${b&&b.marker&&b.marker.x}) in the same room`,!!a&&!!b&&a.marker.x<b.marker.x&&a.room===b.room) }
  /* each placed instance's room against the bench's (build.py --scratch into OUT; the same stage in the same room: the same size and notch) */
  { const kit=path.join(__dirname,'../../..'),bench=path.join(L.OUT,'bench24.html');let BR=null,err=null;
    try{cp.execFileSync('python3',[path.join(kit,'build.py'),'2','4','--scratch','--out',bench],{stdio:'pipe'});
      const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'}),bp=await ctx.newPage();bp.on('pageerror',e=>errors.push('bench pageerror: '+e.message));
      await bp.goto('file://'+bench+'?theme='+theme);await bp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await bp.waitForTimeout(500);
      BR=await bp.evaluate(()=>{const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';const R={};
        Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);S.el.querySelectorAll('.sim[data-sim]').forEach(h=>{if(!vis(h))return;const M=Deck.sims[h.id].meta();R[h.dataset.sim+':'+M.stage+':'+M.room]={R:M.R,cut:M.cut}})}));return R});
      await ctx.close()}catch(e){err=e.message}
    const RM=placed.map(({x,v})=>{const m=v.meta,k=v.sim+':'+v.stage+':'+m.room,b=BR&&BR[k];return {at:x.sid+' f'+x.f+' '+k,deck:[m.R,m.cut],bench:b?[b.R,b.cut]:null,pass:!!b&&eq(m.R,b.R)&&eq(m.cut,b.cut)}});
    ok(`every placed instance in the room the bench proved for its stage (${RM.length} instances, rooms ${[...new Set(RM.map(r=>r.at.split(':').pop()))].join(', ')}; the same size and caption-band notch as on build.py --scratch)`,!err&&RM.every(r=>r.pass),err||RM.filter(r=>!r.pass)) }

  /* 3. numbers */
  const N=F.deckNums(),TW=F.tableWork(),DW=F.dropWork(),d5=N.drops.find(d=>d.n===5);
  ok(`the reading's table recomputed from C and h (${TW.map(t=>t.lam+' '+t.f+' Hz '+t.E+' J').join('; ')}) and its drop table (${DW.map(d=>d.n+' → 2 '+d.E+' J '+d.nm+' nm').join('; ')}) equal its printed values`,TW.length===6&&TW.every(t=>t.ok)&&DW.length===4&&DW.every(d=>d.ok));
  const WEOK=String(F.WE.we2[0])===N.fNa.split(' ')[0]&&String(F.WE.we2[1])==='14'&&String(F.WE.we3[0])===N.mw.right.split(' ')[0]&&String(F.WE.we5[0])===N.eVio.split(' ')[0]&&String(F.WE.we5[1])==='-19'&&String(F.WE.we6[0])===N.uv.right.split(' ')[0]&&String(F.WE.we6[1])==='-19';
  ok(`the reading's worked examples' answers (we2 ${F.WE.we2.join(' e')}, we3 ${F.WE.we3}, we5 ${F.WE.we5.join(' e')}, we6 ${F.WE.we6.join(' e')}) equal the values computed here (${N.fNa}, ${N.mw.right}, ${N.eVio}, ${N.uv.right})`,WEOK);
  const ALLOW_SCI=new Set(),ALLOW_PL=new Set();const addS=s=>ALLOW_SCI.add(String(s).replace(/ (m\/s|J·s|Hz|J|m)$/,''));
  ['2.998 × 10⁸','6.626 × 10⁻³⁴',N.mRed,N.mNa,N.fRed,N.fNa,N.eRed,N.eVio,N.uv.f,N.uv.right,N.uv.slipF,N.uv.slipNm,N.mw.slipGHz,N.kut.f,'2.45 × 10⁹','2.54 × 10⁻⁷','3 × 10⁻¹⁹','10⁻⁹']
    .concat(...TW.map(t=>[t.f,t.E])).concat(...N.drops.map(d=>[d.E,d.f,d.lam])).concat([d5.slipFC]).forEach(addS);
  [N.mw.right,N.mw.slipFC,N.kut.right,N.kut.slip,N.mw.cm+' cm','2.45 GHz','90.5 MHz','380 nm','700 nm','587 nm','592 nm']
    .concat(TW.map(t=>t.lam)).concat(N.drops.map(d=>d.nm+' nm')).forEach(s=>ALLOW_PL.add(s));
  const LINES=new Set([].concat(...Object.values(F.SPEC)).concat(...F.SALTS.map(s=>(s.lines||[]).map(l=>l[0]))).map(v=>v.toFixed(1)));
  const SCI=/(\d+(?:\.\d+)?) × (10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)|(?<![\d.×] ?)(10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g,PL=/(?<![\d.⁰¹²³⁴⁵⁶⁷⁸⁹])(\d+(?:\.\d+)?) ?(nm|cm|MHz|GHz|m)(?![\w/])/g;
  const scan=(txt,where)=>{const bad=[];let m;SCI.lastIndex=0;while((m=SCI.exec(txt))){const tok=m[1]?m[1]+' × '+m[2]:m[3];if(!ALLOW_SCI.has(tok))bad.push(where+': '+tok)}
    PL.lastIndex=0;while((m=PL.exec(txt))){const tok=m[1]+' '+m[2];if(ALLOW_PL.has(tok))continue;if(m[2]==='nm'&&/\./.test(m[1])&&LINES.has((+m[1]).toFixed(1)))continue;bad.push(where+': '+tok)}
    /* the numbers of a list of line positions ("404.7, 435.8, 546.1, 577.0 and 579.1 nm") */
    (txt.match(/\b\d{3}\.\d\b(?=(?:,| and|\s*$| ¦))/g)||[]).forEach(v=>{if(!LINES.has((+v).toFixed(1)))bad.push(where+': '+v+' (a line position)')});
    return bad};
  const NB=[];DT.forEach((t,i)=>NB.push(...scan(t,'slide '+(i+1))));FB.forEach((L2,i)=>L2.forEach(t=>NB.push(...scan(t,'slide '+(i+1)+' feedback'))));
  const CVT=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>x.sid+' '+h.stage+'|'+joinCv(h.texts).join(' ¦ ')))))];
  CVT.forEach(c=>{const [w,t]=c.split('|');NB.push(...scan(t,w+' canvas'))});
  ok(`every λ, f and E on screen (${DT.length} slides' text, ${FB.flat().length} feedback lines, ${CVT.length} canvas pictures) is computed here from C, h and E_n, or is a line position of the reading's SPEC and SALTS (${ALLOW_SCI.size} powers of ten, ${ALLOW_PL.size} plain values, ${LINES.size} line positions)`,!NB.length,[...new Set(NB)]);
  const CKO=id=>T.ck.find(k=>k.id===id);
  const o8=CKO('s08-check').opts.map(o=>o.t),o10=CKO('s10-check').opts.map(o=>o.t),o17=CKO('s17-check').opts.map(o=>o.t);
  ok(`the you-dos' options computed here: slide 8 ${o8.join(', ')} (right ${N.mw.right}; f ÷ c ${N.mw.slipFC}; c ÷ 2.45 ${N.mw.slipGHz}), slide 10 ${o10.join(', ')} (right ${N.uv.right}; 254 nm as meters ${N.uv.slipNm}; f ${N.uv.slipF}), slide 17 ${o17.join(', ')} (right ${d5.lam} m; f ÷ c ${d5.slipFC} m; f ${d5.f} m)`,
    eq(o8,[N.mw.slipFC,N.mw.slipGHz,N.mw.right])&&eq(o10,[N.uv.right,N.uv.slipNm,N.uv.slipF])&&eq(o17,[d5.slipFC+' m',d5.lam+' m',d5.f+' m']),{o8,o10,o17});
  ok(`the warm-up (slide 13): KUT at 90.5 MHz, ${N.kut.f} Hz; ${N.kut.right} in the answer, ${N.kut.slip.replace(' m','')} (f ÷ c) in the bank; the answer's working "λ = 2.998 × 10⁸ m/s ÷ ${N.kut.f} Hz = ${N.kut.right}"`,
    DT[12].includes('90.5 MHz')&&DT[12].includes(N.kut.slip.replace(' m',''))&&DT[12].includes(`λ = 2.998 × 10⁸ m/s ÷ ${N.kut.f} Hz = ${N.kut.right}`),DT[12].slice(0,400));
  ok(`the ratios: a UV photon ${N.uvRed} times a red one ("about 2.6 times", slide 10's answer note); a UV photon ${Math.round(N.uvKut).toLocaleString('en-US')} times a radio photon ("over ten million times", slide 11's notes)`,
    N.uvRed===2.6&&/about 2\.6 times/.test(notesOf(9)+' '+DT[9])&&N.uvKut>1e7&&N.uvKut<1e8&&/over ten million times/.test(notesOf(10)));

  /* 4. forbidden on screen and on every canvas */
  const canvasT=[].concat(...FR.map(x=>cvs(x).map(t=>({at:x.sid+' f'+x.f,t}))));
  const at=(sid,id)=>fIdx(sid,x=>x.on.includes(id)),before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||(x.sid===sid&&x.f<f));
  const scanF=(list,re,skip)=>list.filter(x=>re.test(textOf(x,skip))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.sid+' f'+x.f);
  ok(`no ellipsis in any slide's text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts of shown hosts)`,!DT.some(t=>/…|\.\.\./.test(t))&&!FB.flat().some(t=>/…|\.\.\./.test(t))&&!canvasT.some(x=>/…|\.\.\./.test(x.t)));
  const FORB=[[/\bbonds?\b|\bbonding\b/i,'"bond"'],[/\beV\b|electron ?volts?/i,'eV'],[/orbital|sublevel|configuration/i,'orbital, sublevel or configuration']];
  FORB.forEach(([re,n])=>{const hits=DT.map((t,i)=>re.test(t+' '+FB[i].join(' '))?'slide '+(i+1):0).filter(Boolean).concat(canvasT.filter(x=>re.test(x.t)).map(x=>x.at)).concat(FR.filter(x=>re.test(cueOf(x))).map(x=>x.sid+' f'+x.f+' cue'));
    ok(`no ${n} on screen, in a feedback line, on a canvas or in a cue`,!hits.length,hits)});
  const q16=at('s16','s16-c1');
  const Q=scanF(before('s16',q16),/quantiz|cuantizad/i,p=>p.b==='s05-ican'||p.b==='s05-ican2'||p.b==='s05-ican3');
  ok(`no "quantized" before slide 16's card (frame ${q16}), slide 5's targets exempt`,q16>0&&!Q.length,Q);
  const a14=fIdx('s14',x=>x.checks.some(c=>c.id==='s14-check'&&c.ans));
  const EL=before('s14',a14).filter(x=>{const sents=textOf(x,p=>p.bank&&x.sid==='s03'||p.c==='s14-check').split(/(?<=[.?!])\s+/);return sents.some(s=>/electron/i.test(s)&&/flame|colou?r/i.test(s))||cvs(x).some(t=>/electron/i.test(t))||/electron/i.test(cueOf(x))&&x.s>=2}).map(x=>x.sid+' f'+x.f);
  ok(`no electrons as the cause of a flame color before slide 14's answer (frame ${a14}; exempt: slide 3's bank chip "its electrons", slide 14's own options)`,a14>0&&!EL.length&&/its electrons/.test(DT[2]),EL);
  const a15=fIdx('s15',x=>x.checks.some(c=>c.id==='s15-check'&&c.ans));
  const AB=scanF(before('s15',a15),/absor/i);
  ok(`no "absorption" before slide 15's answer (frame ${a15})`,a15>0&&!AB.length,AB);
  const r14=at('s14','s14-rule');
  const SO=scanF(before('s14',r14),/stove[^.]*sodium|sodium[^.]*stove|the salt'?s? sodium/i);
  ok(`no frame before slide 14's rule card (frame ${r14}) says the stove's color is sodium; the rule card says it`,r14>0&&!SO.length&&/The stove's yellow-orange came from sodium in the salt\./.test(DT[13]),SO);

  /* 5. predictions (aloud): each just before its outcome; no outcome on its frame */
  const PR=[['s02','s02-l1',{host:'s02-sim',stage:'spill'},/yellow|orange/i],['s11','s11-p1',{host:'s11-sim',stage:'fade'},/fades? the dye|faded|no change|does not change/i],
    ['s14','s14-p1',{host:'s14-sim',stage:'li'},/\bred\b/i],['s16','s16-p2',{host:'s16-sim',stage:'drop32'},/It loses|photon leaves|red line|photon:/i]];
  const PV=PR.map(([sid,id,o,re])=>{const R=slideFR(sid),pf=R.findIndex(x=>x.on.includes(id)),of=R.findIndex((x,j)=>j>pf&&x.hosts.some(h=>h.id===o.host&&h.shown&&h.stage===o.stage));
    const open=R.slice(pf,of),leak=open.filter(x=>re.test(textOf(x,p=>p.b===id))||cvs(x).some(t=>re.test(t))||re.test(cueOf(x))).map(x=>x.f);
    return {sid,id,pf,of,leak,pass:pf>=0&&of===pf+1&&!leak.length}});
  ok(`every prediction comes just before its outcome and no outcome shows on its frame, on a canvas or in a cue (${PV.map(p=>p.sid+' '+p.id+' f'+p.pf+' → f'+p.of).join('; ')})`,PV.every(p=>p.pass),PV.filter(p=>!p.pass));

  /* 6. the checks */
  const RIGHT={'s06-check':'B','s06s-check':'C','s07-check':'A','s08-check':'C','s09-check':'B','s10-check':'A','s11-check':'C','s14-check':'B','s15-check':'C','s16-check':'A','s17-check':'B','s18-check':'C','s18s-check':'A'};
  const ANS={'s06-check':/longest wavelengths of all|gamma rays have the shortest/i,'s06s-check':/vibration of air|cannot cross empty space/i,'s07-check':/half as many|half of B/i,'s08-check':/0\.122|12\.2 cm/,
    's09-check':/Shortest wavelength, highest frequency, most energy/i,'s10-check':/7\.82 × 10⁻¹⁹|1\.18 × 10¹⁵ Hz/,'s11-check':/Brightness only adds|number of photons/i,
    's14-check':/Only the metal changed|metal makes the color/i,'s15-check':/takes in the same colors/i,'s16-check':/n = 4 to n = 2/,
    's17-check':/4\.34 × 10⁻⁷|434 nm/,'s18-check':/match mercury/i,'s18s-check':/sodium's fingerprint/i};
  const CV=Object.keys(RIGHT).map(id=>{const sid=id.slice(0,3),R=slideFR(sid),st=x=>x.checks.find(c=>c.id===id)||{},qf=R.findIndex(x=>st(x).shown),af=R.findIndex(x=>st(x).ans),c=CKO(id);
    const early=R.slice(0,af).filter(x=>st(x).ans||(st(x).marked||[]).length||ANS[id].test(textOf(x,p=>p.c===id))||(x.f>=qf&&cvs(x).some(t=>ANS[id].test(t)))||ANS[id].test(cueOf(x))).map(x=>x.f);
    const A=R[af]?st(R[af]):{},right=c?c.opts.filter(o=>o.ok==='1').map(o=>o.L):[],pre=id.replace('-check','');
    const ansOk=ANS[id].test(c.ans)||ANS[id].test(textOf(R[af]||{pieces:[]}))||(R[af]&&cvs(R[af]).some(t=>ANS[id].test(t)));
    return {id,qf,af,early,right,marked:A.marked,ans:c.ans,ansOk,pass:qf>=0&&af===qf+1&&A.shown&&!early.length&&ansOk&&eq(right,[RIGHT[id]])&&c.ans.startsWith(RIGHT[id]+'. ')&&eq(A.marked,[pre+'-'+RIGHT[id].toLowerCase()+' right'])
      &&c.opts.every(o=>o.ok==='1'?/^Right\. /.test(o.fb):!/^Right/.test(o.fb))}});
  ok(`thirteen checks on eleven slides, letters ${CV.map(c=>c.right.join('')).join(', ')} (B2: B, C, A, C, B, A, C | B, C, A, B, C, A); each: its check frame then its answer frame with the check on screen, no answer line, marked option or answer words (outside the check, on a canvas from the check frame, or in a cue) before it, the answer words on the answer frame, the answer line opening with its letter, that option alone marked right, "Right." on the right feedback only`,
    CV.every(c=>c.pass)&&eq(T.checks,['s06','s06','s07','s08','s09','s10','s11','s14','s15','s16','s17','s18','s18']),CV.filter(c=>!c.pass));
  /* against the bank items they cut */
  const BANK={'s06-check':'s-r1','s06s-check':'s-s1','s07-check':'s-r3','s09-check':'s-r5','s11-check':'s-r6','s14-check':'s-r7','s15-check':'s-r8','s16-check':'s-r10','s18-check':'s-r11','s18s-check':'s-s7'};
  const nbk=s=>nb(s).toLowerCase().replace(/[.,]/g,'');
  const BV=Object.entries(BANK).map(([id,bid])=>{const it=F.item(bid),c=CKO(id);
    /* the one-to-one assignment of the deck's options to the bank's with the most shared words */
    const S=c.opts.map(o=>it.opts.map(b=>nbk(o.t)===nbk(b[0])?1:simO(o.t,b[0])));
    const perms=a=>a.length<2?[a]:[].concat(...a.map((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x].concat(p))));
    const best=c.opts.length===it.opts.length?perms([...it.opts.keys()]).reduce((b,p)=>{const v=p.reduce((a,j,i)=>a+S[i][j],0);return v>b.v?{v,p}:b},{v:-1,p:null}).p:null;
    const map=best?c.opts.map((o,i)=>{const j=best[i];return {L:o.L,best:j,score:+S[i][j].toFixed(2),rightBank:it.opts[j][1]===1,rightDeck:o.ok==='1',fbScore:+overlapW(o.fb.replace(/^Right\. /,''),it.opts[j][2]).toFixed(2)}}):[];
    const stem=Math.max(overlapW(c.q,it.q),overlapW(it.q,c.q)),mean=map.length?map.reduce((a,m)=>a+m.score,0)/map.length:0;
    return {id,bid,obj:it.obj,n:[c.opts.length,it.opts.length],map,stem:+stem.toFixed(2),mean:+mean.toFixed(2),
      pass:!!best&&map.every(m=>m.score>=.1&&m.rightBank===m.rightDeck)&&mean>=.4&&map.filter(m=>!m.rightDeck).every(m=>m.fbScore>=.15)&&stem>=.3&&T.refs[sidx(id.slice(0,3))]==='Reading §'+it.obj}});
  ok(`the checks against the bank items they cut (${BV.map(b=>b.id.replace('-check','')+' '+b.bid+' ('+b.obj+', '+b.n[0]+' of '+b.n[1]+' options)').join(', ')}): the slide's footer the item's objective, the stem, each option a cut of one bank option (the one-to-one match with the most shared words: mean 0.4 or more), the right option the bank's, each wrong option's feedback the bank's reason cut (stem, then option/feedback overlap: ${BV.map(b=>b.id.replace('-check','')+' stem '+b.stem+' '+b.map.map(m=>m.L+'→'+'ABCD'[m.best]+' '+m.score+'/'+m.fbScore).join(' ')).join('; ')})`,BV.every(b=>b.pass),BV.filter(b=>!b.pass));
  /* the worked examples (On your own) and the deck's own 5 → 2 you-do */
  { const c8=CKO('s08-check'),c10=CKO('s10-check'),c17=CKO('s17-check'),r=c=>c.opts.find(o=>o.ok==='1').t;
    const w3=F.WEQ.we3,w6=F.WEQ.we6;
    ok(`the you-dos against their sources: slide 8 the reading's On your own we3 ("${nb(w3)}", data-ans ${F.WE.we3}): right ${r(c8)}; slide 10 we6 ("${nb(w6).slice(0,70)}", data-ans ${F.WE.we6.join(' e')}): right ${r(c10)}; slide 17 the drop table's 5 → 2 (${d5.E} J, the line ${d5.line} nm): right ${r(c17)}; footers 2.4.2, 2.4.3, 2.4.5; each question names its value`,
      r(c8)===F.WE.we3[0]+' m'&&r(c10)===F.WE.we6[0]+' × 10⁻¹⁹ J'&&r(c17)===d5.lam+' m'&&Math.abs(d5.nm-d5.line)<=.5&&/2\.45 GHz/.test(w3)&&/254 nm/.test(w6)&&c8.q.includes('2.45 GHz')&&c10.q.includes('254 nm')&&c17.q.includes(d5.E+' J')&&c17.q.includes('n = 5 → 2')
      &&T.refs[7]==='Reading §2.4.2'&&T.refs[9]==='Reading §2.4.3'&&T.refs[16]==='Reading §2.4.5',{q8:c8.q,q10:c10.q,q17:c17.q}) }
  /* the answer frames whose question steps back and those that keep it */
  { const qa=id=>{const R=slideFR(id.slice(0,3)),x=R.find(x=>(x.checks.find(c=>c.id===id)||{}).ans);return x?!!(x.checks.find(c=>c.id===id)||{}).q:null};
    const QS=Object.keys(RIGHT).map(id=>id.replace('-check','')+' '+(qa(id)?'stays':'steps back'));
    ok(`each answer frame: the question steps back for the answer line and its picture (the 35-word budget), but on slide 10, where it stays (${QS.join(', ')})`,
      Object.keys(RIGHT).every(id=>qa(id)===(id==='s10-check')),QS) }
  /* layouts (B2): s-s1 and the three you-dos written as one row (data-lay row; the runtime stacks a row that does not fit its column);
     every other check stacked; never 2 + 1 */
  const LAY=await page.evaluate(ids=>{const out={};for(const id of ids){const sid=id.slice(0,3),i=+sid.slice(1)-1,S=Deck.slides[i];
      const f=S.frames.findIndex((fr,k)=>{Deck.go(i,k);const c=document.getElementById(id+'-check');return c&&c.getClientRects().length&&getComputedStyle(c).visibility==='visible'});
      Deck.go(i,f);const o=document.getElementById(id+'-check').querySelector('.opts'),kids=[...o.children];
      const top=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().top))).size,left=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().left))).size;
      const c=o.cloneNode(true);c.className='opts';c.removeAttribute('id');c.style.cssText='position:absolute;visibility:hidden;display:flex;flex-wrap:nowrap;column-gap:24px;width:max-content';
      [...c.children].forEach(k=>{k.removeAttribute('id');k.style.flex='none';k.style.whiteSpace='nowrap'});o.parentNode.append(c);
      const row={fits:c.offsetWidth<=o.offsetWidth,need:c.offsetWidth,have:o.offsetWidth};c.remove();out[id]={lay:o.dataset.lay,rows:top,cols:left,n:kids.length,row}}return out},Object.keys(RIGHT).map(k=>k.replace('-check','')));
  const shape=v=>v.rows===1?'row':v.cols===1?'stacked':'other';
  const ROWW=['s06s','s08','s10','s17'];
  ok(`the option layouts (B2): ${Object.entries(LAY).map(([k,v])=>k+' '+v.lay+' → '+shape(v)+(v.lay==='row'&&shape(v)!=='row'?' (the row needs '+v.row.need+' px of '+v.row.have+')':'')).join(', ')}; written as one row: s-s1 and the three you-dos; stacked: the others (s-r5's four in the side column); never 2 + 1`,
    Object.entries(LAY).every(([k,v])=>ROWW.includes(k)?v.lay==='row'&&(shape(v)==='row'||!v.row.fits&&shape(v)==='stacked'):v.lay==='col'&&shape(v)==='stacked')&&LAY.s09.n===4,LAY);
  /* Predict now: ag2, ag1, ag4 in pick mode; slide 23 gives B, C, A with the guide's reasons */
  { const AG=F.AG,which=[1,0,3],R23=T.p23,agree=[1,0,0];
    const rov=R23.map((p,k)=>p?+overlapW(p.r,AG[which[k]][2]).toFixed(2):0),qov=T.pn.map((p,k)=>p?+overlapW(AG[which[k]][0],p.q+' '+p.opts.join(' ')).toFixed(2):0);
    ok(`Predict now: three questions in pick mode (${T.pn.map(p=>p&&p.id+' '+p.mode).join(', ')}) cut from the guide's ag2, ag1, ag4 (overlap ${qov.join(', ')}; the guide's answers ${which.map(i=>AG[i][1]?'agree':'disagree').join(', ')}); slide 23's three answers ${R23.map(p=>p&&p.L+' '+p.o).join(' | ')} (B3: B, C, A), each with the guide's reason cut (overlap ${rov.join(', ')}); "${T.handsup}"`,
      T.pn.every(p=>p&&p.mode==='pick')&&eq(R23.map(p=>p&&p.L),['B','C','A'])&&R23.every((p,k)=>p&&p.mode==='none'&&p.q===T.pn[k].q&&T.pn[k].opts.includes(p.L+' '+p.o)&&rov[k]>=.3&&AG[which[k]][1]===agree[k]&&qov[k]>=.4)
      &&/Hands up if you predicted this\./.test(T.handsup||''),{pn:T.pn,p23:R23}) }

  /* 7. cognates: the word cards of slide 5 and every .es against GLOSS */
  const COG=[['electromagnetic radiation','energy that moves through space as a wave'],['wavelength','the distance from one wave top to the next, λ'],['frequency','how many wave tops pass a point each second, f'],['photon','a single packet of light energy']];
  const WV=COG.map(([t,m],i)=>{const w=T.wc[i]||{},g=F.GLOSS[t]||{};return {t,deck:w.term,es:w.es,gl:g.es,m:w.m,ov:+overlapW(m,g.d||g.def||'').toFixed(2),pass:w.term===t&&w.es===g.es&&w.m===m&&w.icon}});
  const g1=at('s05','s05-wa'),g2=at('s05','s05-wb');
  ok(`slide 5: four word cards in two groups (2 on frame ${g1}, then 2 on frame ${g2}), each with its icon: the term, the Spanish exactly the glossary's and the meaning as plan section 5 prints it (${WV.map(w=>w.t+' ('+w.es+')').join(', ')})`,
    WV.every(w=>w.pass)&&T.wc.length===4&&g1>0&&g2>g1&&!slideFR('s05')[g2].on.includes('s05-wa'),WV.filter(w=>!w.pass));
  const ESW={s05:[['radiación electromagnética','electromagnetic radiation'],['longitud de onda','wavelength'],['frecuencia','frequency'],['fotón','photon']],
    s06:[['nanómetro','nanometer'],['infrarrojo','infrared'],['luz visible','visible light'],['ultravioleta','ultraviolet'],['espectro electromagnético','electromagnetic spectrum'],['velocidad de la luz','speed of light']],
    s07:[['hercio','hertz'],['relación inversa','inverse relationship']],s09:[['constante de Planck',"Planck's constant"],['relación directa','direct relationship']],s14:[['prueba de llama','flame test']],
    s15:[['espectroscopio','spectroscope'],['espectro continuo','continuous spectrum'],['espectro de emisión','emission spectrum'],['espectro de absorción','absorption spectrum']],
    s16:[['estado fundamental','ground state'],['estado excitado','excited state'],['cuantizado','quantized']]};
  const ESD={};T.es.forEach(e=>{(ESD[e.slide]=ESD[e.slide]||[]).push(e)});T.wc.forEach(w=>{(ESD[w.slide]=ESD[w.slide]||[]).push({t:w.es,host:w.term})});
  const ESV=Object.entries(ESW).map(([sid,Lw])=>{const D=ESD[sid]||[];return {sid,deck:D.map(e=>e.t),
    pass:eq([...new Set(D.map(e=>e.t))].sort(),Lw.map(x=>x[0]).sort())&&Lw.every(([es,term])=>F.GLOSS[term]&&F.GLOSS[term].es===es&&D.some(e=>e.t===es&&e.host.toLowerCase().includes(term.toLowerCase().replace(/ (spectrum|state|relationship)$/,''))))}});
  const firstES=es=>{const x=FR.find(x=>x.pieces.some(p=>p.t.includes('('+es+')')));return x?x.sid+' f'+x.f:null};
  const ESF={'nanómetro':'s06 f0','infrarrojo':'s06 f'+at('s06','s06-ch'),'luz visible':'s06 f'+at('s06','s06-ch'),'ultravioleta':'s06 f'+at('s06','s06-ch'),'espectro electromagnético':'s06 f'+at('s06','s06-rule'),'velocidad de la luz':'s06 f'+at('s06','s06-rule2'),
    'hercio':'s07 f0','relación inversa':'s07 f'+at('s07','s07-rule'),'constante de Planck':'s09 f'+at('s09','s09-rule'),'relación directa':'s09 f'+at('s09','s09-rule'),'prueba de llama':'s14 f'+r14,
    'espectroscopio':'s15 f0','espectro continuo':'s15 f'+at('s15','s15-rk'),'espectro de emisión':'s15 f'+at('s15','s15-rk'),'espectro de absorción':'s15 f'+at('s15','s15-rk'),
    'estado fundamental':'s16 f0','estado excitado':'s16 f1','cuantizado':'s16 f'+q16};
  const ESFV=Object.entries(ESF).map(([es,want])=>({es,first:firstES(es),want})).filter(v=>v.first!==v.want);
  ok(`the cognates (B4), each the glossary's Spanish beside its term: ${ESV.map(v=>sn(v.sid)+' '+v.deck.join(', ')).join('; ')}; the ${Object.keys(ESF).length} after their evidence each first on screen at its card or chip; no other cognate`,
    ESV.every(v=>v.pass)&&!ESFV.length&&eq(Object.keys(ESD).sort(),Object.keys(ESW).sort()),{bad:ESV.filter(v=>!v.pass),ESFV});

  /* 8. B5, frame by frame */
  const CB=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,k=h.sim+':'+h.stage,J=h.texts.join(' ');
    const capOk=CAP[k]?m.caption===CAP[k]&&(J.includes(CAP[k])||CAP[k].split(' ').every(w=>J.includes(w))):!m.caption&&!/Not to scale|Simplified\.|Illustration\.|Slowed down/.test(J);
    CB.push({at:x.sid+' f'+x.f+' '+h.id+' '+h.stage,cap:m.caption||null,badge:m.badge||null,pass:capOk&&(m.badge||null)===(BADGED.includes(k)?F.BADGE:null)&&(!m.badge||h.texts.includes(F.BADGE))})}));
  const domBad=FR.filter(x=>x.badges.length||x.caps.length).map(x=>x.sid+' f'+x.f);
  ok(`B5 on every frame that shows an animation (${CB.length} host-frames): "${F.BADGE}" on the flame tests only (${CB.filter(c=>c.badge).length} host-frames); "${F.ILL}" on the stove and the fireworks; "${F.NOSCALE}" on the spectrum's regions and markers and on every photons stage; "${F.WAVECAP}" on the waves; "${F.SIMPL}" on the spectroscope's ask, abs and same; the Sun's caption on sun; none elsewhere; no DOM badge or caption`,
    CB.every(c=>c.pass)&&!domBad.length&&CB.filter(c=>c.badge).every(c=>c.at.startsWith('s14 ')),{bad:CB.filter(c=>!c.pass).slice(0,8),domBad});

  /* 9. the legend as 2.1's, footers, titles, periods, ids, templates, hosts, the registry */
  const legOf=file=>{const h=fs.readFileSync(file,'utf8'),k=h.indexOf('id="s05-leg"');if(k<0)return null;const i=h.lastIndexOf('<div',k);let d=0,j=i;const re=/<(\/?)div\b/g;re.lastIndex=i;let m;
    while((m=re.exec(h))){d+=m[1]?-1:1;if(!d){j=m.index+6;break}}return h.slice(i,j)};
  const LG21=legOf(path.join(__dirname,'../../../../../unit2/slides-2-1.html')),LG24=legOf(process.env.DECK);
  const legT=s=>s?nb(s.replace(/<[^>]+>/g,' ')):'';
  ok(`slide 5's legend: the six entries and the caption, the markup byte for byte as 2.1's (${legT(LG24)})`,!!LG21&&LG21===LG24&&(legT(LG24).match(/positive charge|negative charge|mass|count or whole-number ratio|probe, beam or alpha particle|atom \(CPK color = element\)/g)||[]).length===6&&slideFR('s05').some(x=>x.on.includes('s05-leg')),{LG21:legT(LG21),LG24:legT(LG24)});
  const REFS=['Reading §2.4','Reading §2.4 opener','Reading §2.4 opener','Reading §2.4 Before you read','Reading §2.4 Vocabulary','Reading §2.4.1','Reading §2.4.2','Reading §2.4.2','Reading §2.4.3','Reading §2.4.3','Reading §2.4.3',
    'Reading §2.4 Review','Reading §2.4 Review','Reading §2.4.4','Reading §2.4.4','Reading §2.4.5','Reading §2.4.5','Reading §2.4.6','Reading §2.4 Review','Reading §2.4.4','Reading §2.4.5','Reading §2.4.6','Reading §2.4 Review','Reading §2.4 Review','Reading §2.4 Next'];
  ok('every footer names the reading as brief B1 gives it',eq(T.refs,REFS),T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean));
  const TITLES=['Light and the quantized atom','Salt in the flame','Colors in the sky','Predict now','Targets and words','Light is more than you can see','Wavelength and frequency','c = λf: I do, we do, you do','Photons and energy',
    'E = hf: I do, we do, you do','Brightness and energy','Light by the numbers','Warm-up','Flame tests','Looking through a spectroscope','Lines reveal energy levels','From a drop to a line: I do, we do, you do','Spectral fingerprints',
    'Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 25 titles of plan section 5',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine pn','t-words','t-concept wide','t-concept wide','t-example w55','t-concept wide','t-example w55','t-concept wide','t-summary s12','t-turn two',
    't-concept wide','t-concept wide','t-concept wide','t-example w55','t-concept wide','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  ok('slides s01 to s25, data-period 1 on slides 1 to 12 and 2 on 13 to 25; the templates of plan section 5',eq(T.ids,Array.from({length:25},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&T.periods.every((p,i)=>p===(i<12?1:2))&&eq(T.cls,TPL),T.cls);
  const HOSTS=['s02-sim:stove','s03-sim:fireworks','s06-sim:emSpectrum','s07-sim:waves','s08-sim:emSpectrum','s09-sim:photons','s10-sim:photons','s11-sim:photons','s12-sim:emSpectrum','s14-sim:flame','s15-sim:scope','s16-sim:levels','s17-sim:levels','s18-sim:prints'];
  ok(`the hosts ${HOSTS.join(', ')}`,eq(T.hosts,HOSTS),T.hosts);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===2&&d.lesson===4);
  const ckSlides=[...new Set(T.checks)];
  ok(`registry: built, ${reg.checks} checks (slides with a check: ${ckSlides.join(', ')}) and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides)`,reg.built===true&&ckSlides.length===reg.checks&&eq(reg.periods,[[1,12],[13,25]]),{checks:ckSlides,periods:reg.periods});

  /* 10. timers (B6) and minutes */
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TWANT={s02:[30],s03:[30],s08:[60],s10:[90],s13:[60],s17:[90],s20:[30,60,90],s21:[30,60,90],s22:[30,60,90],s23:[180]};
  ok(`timers (B6): ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; the you-do timers on their check frames; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TWANT).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TWANT).flat().length&&Object.keys(TWANT).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9)
      &&['s08','s10','s17'].every(sid=>slideFR(sid).some(x=>x.timer&&x.checks.some(c=>c.id===sid+'-check'&&c.shown&&!c.ans))),TMR);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const PLANM=(()=>{const s=fs.readFileSync(path.join(__dirname,'../../../../../workshop/plan/2-4.md'),'utf8'),o={};for(const m of s.matchAll(/^(\d+)\. \*\*[^*]+\*\*[^\n]*?, ([\d.]+) min/gm)){const k='s'+m[1].padStart(2,'0');if(!(k in o)&&+m[1]<=25)o[k]=+m[2]}return o})();
  const P1=T.ids.slice(0,12).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(12).reduce((a,id)=>a+TS[id],0);
  ok(`the minutes per frame add to budget.json per slide and to plan section 5's per slide; period 1 ${P1.toFixed(2)} min, period 2 ${P2.toFixed(2)} min (47 or less each)`,
    Object.keys(PLANM).length===25&&T.ids.every(id=>Math.abs(TS[id]-BUD[id])<1e-6&&Math.abs(TS[id]-PLANM[id])<1e-6)&&P1<=47&&P2<=47&&FR.every(x=>x.t>0),T.ids.filter(id=>Math.abs(TS[id]-BUD[id])>=1e-6||Math.abs(TS[id]-PLANM[id])>=1e-6).map(id=>id+' '+TS[id]+' vs '+BUD[id]+' / '+PLANM[id]));

  /* 11. the notes */
  const SAID={'s-r2':6,'s-r4':8,'s-s4':14,'s-s5':15,'s-s6':17,'s-r9':16};
  const SV=Object.entries(SAID).map(([id,s])=>{const n=notesOf(s-1),it=F.item(id);return {id,s,named:n.includes(id),right:+overlapW(it.opts.find(o=>o[1]===1)[0],n).toFixed(2),wrong:it.opts.filter(o=>o[1]===0).map(o=>+overlapW(o[0],n).toFixed(2))}});
  ok(`the bank items said aloud (plan call 5) named in the notes of their slides, with the right answer and the distractors (${SV.map(v=>v.id+' slide '+v.s+' right '+v.right+' wrong '+v.wrong.join('/')).join(', ')})`,SV.every(v=>v.named&&v.right>=.3&&v.wrong.every(w=>w>=.2)),SV.filter(v=>!(v.named&&v.right>=.3&&v.wrong.every(w=>w>=.2))));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const cov=notesOf(0);
  ok('the cover notes carry the driving question, the two periods with their slides and the out-of-core list',/How does the light from an element reveal what is happening inside its atoms\?/.test(cov)&&/Period 1 \(slides 1 to 12/.test(cov)&&/Period 2 \(slides 13 to 25/.test(cov)&&/Out of core/.test(cov));

  /* 12. motion: every stage change on a shown host follows a frame that shows that host; every entering animation opens at rest */
  const PLAYF=[];FR.forEach((x,i)=>{const prev=FR[i-1];if(!prev||prev.sid!==x.sid)return;x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev.hosts.find(p=>p.id===h.id);
    if(was&&was.stage!==h.stage)PLAYF.push({at:x.sid+' f'+x.f+' '+h.id+' '+was.stage+' → '+h.stage,shownBefore:was.shown,sim:h.sim,from:was.stage,to:h.stage})})});
  const badStart=PLAYF.filter(p=>PLAY[p.sim+':'+p.to]&&PLAY[p.sim+':'+p.to]!==p.from);
  const playHidden=PLAYF.filter(p=>PLAY[p.sim+':'+p.to]&&!p.shownBefore),enterAt=PLAYF.filter(p=>!p.shownBefore);
  ok(`every play (${Object.keys(PLAY).join(', ')}) runs on a host the frame before shows, from its own start stage; ${PLAYF.length} stage changes on shown hosts (${PLAYF.map(p=>p.at.replace(/ s\d\d-sim\d?/,'')).join(', ')}); a host that enters at a new stage (${enterAt.map(p=>p.at.replace(/ s\d\d-sim\d?/,'')).join(', ')||'none'}) runs no play and is checked at rest below`,
    !playHidden.length&&!badStart.length&&enterAt.every(p=>!PLAY[p.sim+':'+p.to]),{playHidden,badStart});
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;if(!was||!was.shown)ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,stage:h.stage})})});
  const RST=[];{const o=await L.open({browser,init:INIT,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];await o.page.evaluate(([s,f])=>Deck.go(s,f),pf);await L.wait(o.page,1600);await o.page.keyboard.press('PageDown');let t=0;const snaps=[];
      for(const ms of [150,1100,3000]){await L.wait(o.page,ms-t);t=ms;snaps.push(await o.page.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
        return JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))},e.id))}
      const st=await o.page.evaluate(()=>Deck.state());RST.push({at:e.sid+' f'+e.f+' '+e.id+' '+e.stage,reached:st.s===e.s&&st.f===e.f,rest:snaps[0]===snaps[1]&&snaps[1]===snaps[2]&&snaps[0].length>2})}
    errors.push(...o.errors);await o.page.context().close()}
  ok(`every animation that enters a frame opens at rest (${RST.length} entries, reached by PageDown with motion on; its drawing equal at 150 ms, 1100 ms and 3 s): ${RST.map(r=>r.at.replace(/ s\d\d-sim\d?/,'')).join(', ')}`,RST.length>=14&&RST.every(r=>r.reached&&r.rest),RST.filter(r=>!(r.reached&&r.rest)));

  /* 16. 2.2's check 16 (R1): every frame the walk captures is at rest */
  const CHG=PLAYF.filter(p=>p.shownBefore).map(p=>{const m=/^(s\d\d) f(\d+) (\S+) /.exec(p.at);return {s:sidx(m[1]),f:+m[2],sid:m[1],id:m[3],sim:p.sim,from:p.from,to:p.to}});
  const snapW=id=>{const h=document.getElementById(id),m=Deck.sims[id],B=h.__boxes||{labels:[],shapes:[]},r=v=>Math.round(v*2)/2;
    const u=h.querySelector('canvas').toDataURL();let px=0;for(let i=0;i<u.length;i++)px=(px*31+u.charCodeAt(i))>>>0;
    return {t:performance.now(),p:m.playing?m.playing():{run:null,pending:null},px,boxes:JSON.stringify(B.labels.map(l=>[l.text,r(l.x0),r(l.y0)]).concat(B.shapes.map(q=>[q.kind,r(q.x0),r(q.y0),r(q.x1),r(q.y1)])))}};
  const WC=[];{const o=await L.open({browser,init:INIT,theme});await o.page.keyboard.press('F5');await L.wait(o.page,500);
    for(const c of CHG){await o.page.evaluate(([s,f])=>Deck.go(s,f-1),[c.s,c.f]);await L.wait(o.page,1600);
      const t0=await o.page.evaluate(()=>performance.now());await o.page.keyboard.press('PageDown');
      await L.wait(o.page,150);const p150=await o.page.evaluate(id=>Deck.sims[id].playing?Deck.sims[id].playing():{run:null},c.id);
      const t1=await o.page.evaluate(()=>performance.now());await L.wait(o.page,Math.max(0,1100-(t1-t0)));
      const A=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      await L.wait(o.page,Math.max(0,3000-(A.t-t0)));const B=await o.page.evaluate('('+snapW.toString()+')('+JSON.stringify(c.id)+')');
      const st=await o.page.evaluate(()=>Deck.state());
      WC.push(Object.assign({},c,{at:Math.round(A.t-t0),reached:st.s===c.s&&st.f===c.f,play:p150.run===c.to,idle:!A.p.run&&!A.p.pending,same:A.boxes===B.boxes&&A.px===B.px&&A.boxes.length>2}))}
    errors.push(...o.errors);await o.page.context().close()}
  const wcBad=WC.filter(w=>!(w.reached&&w.idle&&w.same&&w.at>=1100&&w.at<=1250));
  const wcPlays=[...new Set(WC.filter(w=>w.play).map(w=>w.sim+':'+w.to))].sort();
  ok(`R1 (2.2's check 16): every frame the walk captures is at rest: ${WC.length} stage changes on shown hosts reached by PageDown with motion on, each sampled 1100 ms after the press (${Math.min(...WC.map(w=>w.at))} to ${Math.max(...WC.map(w=>w.at))} ms): no play running or waiting, the drawing equal to the drawing at 3 s; the plays the deck shows (${WC.filter(w=>w.play).map(w=>w.sid+' f'+w.f+' '+w.from+' → '+w.to).join(', ')}), each from its own start stage`,
    !wcBad.length&&eq(wcPlays,Object.keys(PLAY).sort())&&WC.filter(w=>w.play).every(w=>PLAY[w.sim+':'+w.to]===w.from),wcBad.length?wcBad.map(w=>({at:w.sid+' f'+w.f+' '+w.from+' → '+w.to,ms:w.at,reached:w.reached,idle:w.idle,same:w.same})):{plays:wcPlays});

  /* 13. 8.6's stack guard */
  const STK=[].concat(...FR.map(x=>x.stacks.map(s=>x.sid+' f'+x.f+' '+s.id+': '+s.shown.join('+'))));
  const NSTK=await page.evaluate(()=>document.querySelectorAll('.slide .stack').length);
  ok(`every frame: each stacked band shows one child at a time (${NSTK} .stack elements, ${FR.length} frames)`,!STK.length&&NSTK>=5,STK);
  /* 14. the minus sign */
  const HYM=/\s-\s|\d\s*-\s*\d|(^|[\s(=:+×÷])-\s?\d|10[⁰¹²³⁴⁵⁶⁷⁸⁹]*-/;
  const hyDom=DT.map((t,i)=>HYM.test(t)?'slide '+(i+1)+': '+(t.match(new RegExp('.{0,24}(?:'+HYM.source+').{0,24}'))||[''])[0]:null).filter(Boolean);
  const hyCv=[...new Set(canvasT.filter(x=>HYM.test(x.t)).map(x=>x.at+': '+x.t))];
  ok(`the minus sign: no hyphen-minus as a minus in any slide's text and feedback or in any canvas text of a shown host (${canvasT.length} texts)`,!hyDom.length&&!hyCv.length&&!FB.flat().some(t=>HYM.test(t)),{hyDom,hyCv});
  /* 17. 2.3's check 17 */
  const LB=[].concat(...FR.map(x=>x.lb.map(e=>Object.assign({at:x.sid+' f'+x.f},e))));
  const lbBad=LB.filter(e=>e.n!==1).map(e=>e.at+' '+e.k+' "'+e.t+'" '+e.n+' boxes');
  ok(`every frame at 1920 x 1080 (${FR.length} frames): each visible cognate (${LB.filter(e=>e.k==='es').length} on screen, ${new Set(LB.filter(e=>e.k==='es').map(e=>e.t)).size} cognates) and each power-of-ten span (${LB.filter(e=>e.k==='p10').length} on screen) has one line box`,
    !lbBad.length&&LB.filter(e=>e.k==='es').length>=20&&LB.filter(e=>e.k==='p10').length>=50,lbBad);
  const UNITRE='(?:m\\/s|m\\/nm|MHz|GHz|J·s|nm|cm|Hz|J|m|s)(?![\\w/·])';
  const UQ=new RegExp('[\\d⁰¹²³⁴⁵⁶⁷⁸⁹][ \\t\\n\\r]+'+UNITRE),UQ0=new RegExp('^[ \\t\\n\\r]+'+UNITRE);
  const uBad=[].concat(...FR.map(x=>x.pieces.map((p,i)=>{const nx=x.pieces[i+1];
    return UQ.test(p.t)||(nx&&/[\d⁰¹²³⁴⁵⁶⁷⁸⁹]$/.test(p.t)&&UQ0.test(nx.t))?x.sid+' f'+x.f+': '+(p.t+(nx?nx.t.slice(0,8):'')).slice(-40):null}).filter(Boolean)));
  /* the cue's own text (the runtime adds a timer's seconds as " N s" after the label: its format, not the deck's) */
  const cueBad=FR.filter(x=>UQ.test(x.cue.replace(/ \d+ s$/,''))).map(x=>x.sid+' f'+x.f+' cue: '+x.cue);
  const FBRAW=await page.evaluate(()=>[...document.querySelectorAll('.slide [data-fb]')].map(o=>o.dataset.fb));
  const fbRawBad=FBRAW.filter(t=>/(\d|<\/sup>) (?:m\/s|MHz|GHz|J·s|nm|cm|Hz|J|m|s)(?![\w/·])/.test(t));
  const uN=[].concat(...FR.map(x=>x.pieces.map(p=>(p.raw.match(new RegExp('\\u00a0'+UNITRE,'g'))||[]).length))).reduce((a,b)=>a+b,0);
  ok(`no plain space between a number and its unit in the visible text of any frame (${uN} number-unit pairs joined by a non-breaking space over ${FR.length} frames), the cue, or any of the ${FBRAW.length} feedback lines`,
    !uBad.length&&!cueBad.length&&!fbRawBad.length&&uN>0,{text:[...new Set(uBad)],cue:cueBad,fb:fbRawBad});
  ok('no console errors',!errors.length,errors);
  L.save('chem24-deck.json',{res,predictions:PV,checks:CV,bank:BV,words:WV,captionsBadges:CB,rest:RST,r1:WC,timers:TMR,layouts:LAY,numbers:{allowSci:[...ALLOW_SCI],allowPlain:[...ALLOW_PL]},texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem24 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
