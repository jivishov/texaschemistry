// Lesson 2.4 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 2 4 --scratch), visits every stage of the nine
// animations (45 stages, brief A1: stove 2, fireworks 2, emSpectrum 6, waves 2, photons 10, flame 4, scope 5, levels 9, prints 5) in
// every room the bench gives it and asserts every meta() fact of plan section 4 and brief A2, recomputed independently in facts.js from
// the lesson sheet and the reading (unit2/reading-2-4.html): the reading's two tables recomputed from C, H and E_n; per stage the labels,
// colors, energies, bars, packets, patches, strips, lines and levels. The geometry of plan section 4 ("Physical sense"), as assertions
// from the coordinates meta() reports, on every frame of every stage: the stove (the pot on the grate, the flames on the ports and below
// the pot, the drips outside the wall falling from its bottom edge onto flames, only those flames yellow-orange); the fireworks (apart,
// rays outward, labels under their bursts); the spectrum (the regions in order without gaps, the wave's wavelength falling, the visible
// band's place, the sources under their regions, the markers at their computed places); the waves (λA = 2 λB, the same distance, the
// counts); the lamps (packets on straight lanes from each lamp to its own patch, 12 and 3); the burner (the flame on the mouth, the
// cone inside, the loop in the flame above the cone, the grip outside, the air hole below); the spectroscope (one axis, the slit toward
// the source, the cell between); the ladder (to scale, the gaps shrinking, arrows level to level and as long as their gaps, the
// electron on its level); the fingerprints (every line at its wavelength, pairs as one mark, the mystery on mercury, the inset's 0.6 nm,
// no 587.6 nm in the Sun); the zoom parts (step 02: the pot's part the whole pot, rim to bottom and handle to handle; brief 02: no visible band part with the names on one row; brief 01b: the bar's, the visible band's and the marker's parts hold their names whole, no crop of them cutting a name, value label or caption; brief 01a: the sources' parts apart, none taking in another source, 12 px from a first-row
// label to the second-row icon under it; no drop's part with another level's label within 30 px of its start). Per stage: the painter's smallest label (36 px) and shape (60 px); a zoom sub-unit; the 12 px panel margin; no
// canvas text cut at an edge; the layout fitting its room; no status badge in the DOM; 4 px from every disc to every label; no two
// discs overlapping; no ellipsis, raw power of ten or ASCII arithmetic; the badge "Simulation only." only on flame; the captions per
// stage; word chips --ink on --card2; no --ok or --bad; no answer on the stages brief A2 lists. Also: every stage change with motion on
// at five moments of its length by the layout audit's own overlap check; the tweens (700 ms; measured to the last paint 450 to 1000)
// and the five plays at their lengths (1 s); the plays sampled at 0, 0.25, 0.5, 0.75 and 1 s; a press during a play, a double press,
// Back during a play; reduced motion (a play is one jump to its end); every first stage and every moving stage opening at rest (150 ms,
// 1100 ms and 3 s); the contrast of texts, chips, the badge, lines, packets, waves and the light path in both themes; no live stage; no
// console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/2-4/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,r1,r2}=F;
/* the canvas's own fill and text events, in draw order, on the record the layout audit keeps for each draw (fill style, text, alpha) */
function events(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fl=P.fill,sk=P.stroke;
  const rec=(c,kind,v,t)=>{const h=c.canvas&&c.canvas.parentNode,B=h&&h.__boxes;if(!B||c.globalAlpha<=.01)return;
    (B.ev||(B.ev=[])).push([kind,typeof v==='string'?v:'gradient',t==null?null:String(t),Math.round(c.globalAlpha*100)/100])};
  P.fillText=function(s){rec(this,'text',this.fillStyle,s);return ft.apply(this,arguments)};
  P.fill=function(){rec(this,'fill',this.fillStyle);return fl.apply(this,arguments)};
  P.stroke=function(){rec(this,'stroke',this.strokeStyle);return sk.apply(this,arguments)}}
const INIT='('+instrument.toString()+')();('+events.toString()+')();';
/* the plays: their own start stage and their length (plan section 4: PLAY_MS 1000, at rest at the walk's capture 1.1 s after the press) */
const PM=1000;
const PLAY={'stove:spill':['start',PM],'waves:pass':['two',PM],'photons:fade':['lamps',PM],'levels:drop32':['up',PM],'levels:drop42':['ask42',PM]};
const BADGED=['flame:burner','flame:li','flame:na','flame:ba'];
const CAP={'stove:start':F.ILL,'stove:spill':F.ILL,'fireworks:sky':F.ILL,'fireworks:metals':F.ILL,'waves:two':F.WAVECAP,'waves:pass':F.WAVECAP,'scope:ask':F.SIMPL,'scope:abs':F.SIMPL,'scope:same':F.SIMPL,'prints:sun':F.SUNCAP,
  ...Object.fromEntries(['regions','h656','na589','mw','trends'].map(s=>['emSpectrum:'+s,F.NOSCALE])),...Object.fromEntries(['packets','bars','pair','e-red','e-violet','uv-q','uv','lamps','fade','each'].map(s=>['photons:'+s,F.NOSCALE]))};
const WORD_CHIPS=['longer → shorter','lower → higher','less → more','many photons, each about 3 × 10','few photons, each 7.82 × 10'];
const WANT={stove:2,fireworks:2,emSpectrum:6,waves:2,photons:10,flame:4,scope:5,levels:9,prints:5};
const NSTAGES=Object.values(WANT).reduce((a,b)=>a+b,0);
/* the geometry of plan section 4 per animation, on every frame */
const GEO={stove:(m,st)=>F.stoveGeo(m,st),fireworks:m=>F.fireGeo(m),
  emSpectrum:(m,st)=>st==='visible'?[]:F.emGeo(m).concat(st==='h656'?F.markerGeo(m,656.3):st==='na589'?F.markerGeo(m,589.0):st==='mw'?F.markerGeo(m,null):[]),
  waves:(m,st)=>F.wavesGeo(m,st),photons:(m,st)=>['lamps','fade','each'].includes(st)?F.lampsGeo(m):[],flame:m=>F.flameGeo(m),scope:(m,st)=>st==='same'?[]:F.scopeGeo(m,st),
  levels:(m,st)=>F.ladderGeo(m,st),prints:(m,st)=>F.printsGeo(m,st)};
const PARTS={emSpectrum:F.emPartsGeo,levels:F.dropPartsGeo,stove:F.potPartsGeo};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:INIT});await page.evaluate(F.PANEL24);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const tok=th=>page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const dk=th==='dark',cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};const T=n=>hex(v(n)),card=T('card'),slide=T('slide');
    const o={panel:hex(Deck.mix(card,slide,.5)),card,slide};['card2','ink','muted','e','warm','accent','an','line','ok','bad','h-glow'].forEach(n=>o[n]=T(n));
    ['e','warm','muted'].forEach(n=>o['chip_'+n]=hex(Deck.mix(o[n],card,.86)));o.tagfill=hex(Deck.mix(o.muted,card,.9));o.anEdge=hex(Deck.mix(o.an,'#000000',.35));return o},th);
  const K={light:await tok('light')};
  const seen={},floors=[],metas={},geo=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]),M=m.meta();return {meta:M,minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel24(id,M.cut),
        U:U.map(u=>({label:u.label,x:u.x,y:u.y,w:u.w,h:u.h,pad:u.pad||0})),SW:S.offsetWidth,SH:S.offsetHeight,dom:[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim()),
        discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,kind:s.kind})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[]}},[x.i,x.host,f]);
  /* every stage in every room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,k=r.sim+':'+m.stage,key=r.sim+' '+m.stage+(f?' (frame '+f+', room '+m.room+')':' (room '+m.room+')'),C=K.light;seen[k]=1;if(!metas[k])metas[k]=m;
    const ov0=await overlap(page);
    ok(`${key}: at rest, no overlap by the layout audit's rule (${ov0.labels} labels, ${ov0.shapes} shapes)`,!ov0.hits.length,ov0.hits.map(h=>h.a+' ∩ '+h.b));
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    const small=v.discs.filter(d=>2*d.r<60-.01).map(d=>{const inRect=v.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1);return {r:r1(d.r),at:[r1(d.cx),r1(d.cy)],detail:inRect?'inside a larger shape':null}});
    ok(`${key}: every drawn disc 60 px across or more${small.length?' but '+small.length+' details':''} (smallest ${v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):'none'} px with its keyline)`,small.every(s=>s.detail),small);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.R?m.R.join(' × '):''})`,m.fits===true,{room:m.room,outside:m.outside});
    ok(`${key}: no status badge in the DOM (the canvas draws it)`,!v.dom.length,v.dom);
    /* the clear space from every disc to every label not inside a disc (the electron's "−" belongs to its disc); no two discs overlapping */
    const own=l=>v.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;v.labels.filter(l=>!own(l)).forEach(l=>v.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    ok(`${key}: every label (its em box) clear of every disc it does not sit in (least ${isFinite(lg)?r1(lg)+' px, "'+lw+'"':'no disc'}; 4 px or more)`,!isFinite(lg)||lg>=4,{lg,lw});
    const ov=[];for(let a=0;a<v.discs.length;a++)for(let b=a+1;b<v.discs.length;b++){const p=v.discs[a],q=v.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01)ov.push([[r1(p.cx),r1(p.cy),r1(p.r)],[r1(q.cx),r1(q.cy),r1(q.r)]])}
    ok(`${key}: no two discs overlap`,!ov.length,ov);
    /* words, the badge and the caption per stage */
    const T=m.texts||[],J=T.join(' ');
    const bad=T.filter(F.WORDS);
    ok(`${key}: no ellipsis, no raw power-of-ten marker, arithmetic with × ÷ − only`,!bad.length,bad);
    ok(`${key}: the badge "${F.BADGE}" ${BADGED.includes(k)?'on the canvas':'absent'}`,BADGED.includes(k)?T.includes(F.BADGE)&&m.badge===F.BADGE:!T.includes(F.BADGE)&&!m.badge,m.badge);
    ok(`${key}: the caption ${CAP[k]?'"'+CAP[k]+'"':'absent'}`,CAP[k]?m.caption===CAP[k]&&(J.includes(CAP[k])||CAP[k].split(' ').every(w=>J.includes(w))):!m.caption&&!/Not to scale|Simplified\.|Illustration\.|Slowed down/.test(J),m.caption);
    /* fills: no --ok or --bad anywhere; word chips --ink on --card2 */
    const cols=v.ev.map(e=>e[1]);
    ok(`${key}: no green or red token (--ok ${C.ok}, --bad ${C.bad}) in any fill, line or text`,!cols.includes(C.ok)&&!cols.includes(C.bad));
    v.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&WORD_CHIPS.includes(e[2])).forEach(([e,j])=>{const f=v.ev.slice(0,j).reverse().find(x=>x[0]==='fill');
      ok(`${key}: the word chip "${e[2]}" --ink (${e[1]}) on --card2 (${f&&f[1]})`,e[1]===C.ink&&f&&f[1]===C.card2,{text:e[1],fill:f&&f[1]})});
    if(F.LAYOUT[k]){let rows;try{rows=F.LAYOUT[k](m)}catch(e){rows=[['the labels\' places ('+e.message+')',false]]}rows.forEach(([n,p,i])=>ok(`${key}: ${n}`,p,i))}
    /* the geometry of plan section 4, from this frame's meta() */
    let rows;try{rows=GEO[r.sim](m,m.stage)}catch(e){rows=[['the geometry ('+e.message+')',false]]}
    rows.forEach(([n,p,i])=>{ok(`${key}: ${n}`,p,i);geo.push({stage:key,n,pass:!!p})});
    /* the zoom parts of brief 01a: the sources apart, each drop free of another level's label beside its start */
    if(PARTS[r.sim]){let pr;try{pr=PARTS[r.sim](m,v.U,v.SW,v.SH)}catch(e){pr=[['the zoom parts ('+e.message+')',false]]}pr.forEach(([n,p,i])=>{ok(`${key}: ${n}`,p,i);geo.push({stage:key,n,pass:!!p})})}
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,discMin:v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):null,discLabel:isFinite(lg)?r1(lg):null,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES) */
  for(const [sim,stage,fn] of F.STAGES){const m=metas[sim+':'+stage]||{missing:true};let out;try{out=fn(m)}catch(e){out=[`${sim} ${stage}: the facts (${e.message})`,false]}ok(out[0],out[1],out[2])}
  /* across stages: hydrogen's red marker left of the sodium lamp's (the reading's way round) */
  { const a=metas['emSpectrum:h656'].marker,b=metas['emSpectrum:na589'].marker;ok(`emSpectrum: 656.3 nm (x ${a.x}) left of 589.0 nm (x ${b.x}) in the same room (${metas['emSpectrum:h656'].room})`,a.x<b.x&&metas['emSpectrum:h656'].room===metas['emSpectrum:na589'].room) }
  /* no answer on a stage a check or prediction stands on (brief A2) */
  for(const [k,fn] of Object.entries(F.NO_ANSWER)){let h;try{h=fn(metas[k])}catch(e){h=['error: '+e.message]}ok(`${k.replace(':',' ')}: shows no answer (${h.length?h.join(' | '):'none of the answer\'s words, numbers, marks or lines'})`,!h.length,h)}
  /* the reading's two tables, recomputed from its C, H and E_n */
  { const T=F.tableWork();ok(`the reading's table "Light across the spectrum" recomputed from C = ${F.C} m/s and h = ${F.H} J·s: ${T.map(t=>t.src+' '+t.lam+', '+t.f+' Hz, '+t.E+' J').join('; ')}`,T.length===6&&T.every(t=>t.ok),T.filter(t=>!t.ok));
    const D=F.dropWork();ok(`the reading's drop table recomputed from E_n = ${F.E1} J ÷ n²: ${D.map(d=>d.n+' → 2 '+d.E+' J, λ '+d.nm+' nm (the line '+d.line+')').join('; ')}`,D.length===4&&D.every(d=>d.ok),D.filter(d=>!d.ok)) }
  /* the contrast of texts, chips, the badge, lines, packets, waves and the light path: both themes */
  const CT={};const inkOn=f=>F.lumH(f)>.207?'#10201c':'#ffffff';
  const LINES=[...new Set([].concat(...Object.values(F.SPEC)).concat([589.3,578.05]))].sort((a,b)=>a-b);
  /* brief 01b: the lamp icon's colours as drawn (meta()): its filament on the bulb's fixed fill, and the bulb's edge on the panel */
  const BU=([].concat(...Object.values(metas).map(m=>m.sources||[])).find(s=>s.bulb)||{}).bulb||null;
  for(const th of ['light','dark']){const c=K[th]=K[th]||await tok(th),bd=(f,e,bg)=>Math.max(contrast(f,bg),contrast(e,bg));
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions and tick labels --muted on the panel':contrast(c.muted,c.panel),'word chips --ink on --card2':contrast(c.ink,c.card2),
      'count chips --e on their fill':contrast(c.e,c.chip_e),'the badge --muted on its fill':contrast(c.muted,c.tagfill),'the fireworks\' labels #eef0f6 on the sky':contrast('#eef0f6',F.SKY),'"?" on the strip':contrast(F.STRIP_INK,F.STRIP)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips, the badge and the labels on the sky and the strip 4.5:1 or more on their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={['"−" '+inkOn(c.an)+' on --an']:contrast(inkOn(c.an),c.an),'--an discs (fill or keyline) on the panel':bd(c.an,c.anEdge,c.panel),'the waves and the light path --accent on the panel':contrast(c.accent,c.panel),
      'the UV packet\'s dashed --ink keyline on the panel':contrast(c.ink,c.panel),'packets through their --ink keyline on the panel':Math.min(...[656.3,486.1,410.2,254].map(nm=>bd(F.wl(nm),c.ink,c.panel))),
      'outlines, levels and arrows --ink on the panel':contrast(c.ink,c.panel),'the hydrogen tube --ink keyline on --h-glow':contrast(c.ink,c['h-glow']),
      ...(BU?{['the lamp\'s filament '+BU.filament+' on the bulb fill '+BU.fill]:contrast(BU.filament,BU.fill),['the lamp bulb\'s edge (fill '+BU.fill+' or --ink keyline) on the panel']:bd(BU.fill,c.ink,c.panel)}:{'the lamp bulb (not in meta())':0})};
    ok(`${th} theme: the lamp icon's filament ${BU?BU.filament:'(none)'} on the bulb's fixed fill ${BU?BU.fill:''} 3:1 or more (${BU?contrast(BU.filament,BU.fill).toFixed(2):'not in meta()'}:1), the bulb's edge on the panel 3:1 or more (${BU?bd(BU.fill,c.ink,c.panel).toFixed(2):''}:1) (brief 01b)`,
      !!BU&&contrast(BU.filament,BU.fill)>=3&&bd(BU.fill,c.ink,c.panel)>=3,BU);
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: "−" on --an, the electron, the waves, the light path, the packets, the UV keyline and the lamp's filament and bulb edge 3:1 or more (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M)}
  { const S=CT['strip lines']={};LINES.forEach(nm=>{S['bright '+nm+' nm '+F.wl(nm)+' through the keyline on the strip']=Math.max(contrast(F.wl(nm),F.STRIP),contrast(F.STRIP_KEY,F.STRIP));
      S['dark '+nm+' nm through its '+F.STRIP_INK+' keyline on the band '+F.wl(nm)]=Math.max(contrast('#000000',F.wl(nm)),contrast(F.STRIP_INK,F.wl(nm)))});
    /* the keylines as drawn: every bright line keyed #8d93a6, every dark line #eef0f6 (from meta(), every strip of every stage) */
    const drawn=[].concat(...Object.values(metas).map(m=>[].concat(m.strips||[],m.strip?[m.strip]:[],m.inset?[{lines:m.inset.lines}]:[]).map(s=>s.lines||[]))).reduce((a,b)=>a.concat(b),[]);
    const keyOK=drawn.length>0&&drawn.every(L=>L.key===(L.dark?F.STRIP_INK:F.STRIP_KEY));
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`every spectral line drawn (${LINES.length} wavelengths) through its keyline 3:1 or more against the strip or the band (lowest ${ls[0]} ${ls[1].toFixed(2)}:1; the strip and its keylines are fixed in both themes); the ${drawn.length} lines in meta() keyed as drawn (bright ${F.STRIP_KEY}, dark ${F.STRIP_INK})`,ls[1]>=3&&keyOK,S);
    CT.reported={'UV false color #8a7fd6 on the light panel':contrast(F.UVC,K.light.panel),'the burner\'s pale blue on the light panel':contrast(F.BURNER,K.light.panel),'the stove\'s cores on the light panel':contrast(F.CORE,K.light.panel),
      ...Object.fromEntries(F.FIRE.map(f=>[f.metal+' '+f.col+' on the sky',contrast(f.col,F.SKY)]))} }
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on (each play from its own start stage, each other stage from the stage before it): a first run
     measures the change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and 90% of that
     length and applies the layout audit's own overlap check there */
  const mo=await L.open({browser,init:INIT});await mo.page.evaluate(F.PANEL24);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))],paths=[];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){paths.push([sim,order[n-1],order[n]]);const P=PLAY[sim+':'+order[n]];if(P&&P[0]!==order[n-1])paths.push([sim,P[0],order[n]])}}
  for(const [sim,prev,st] of paths){const x=list.find(r=>r.sim===sim&&r.stage===st);
    const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
      return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
    await start();
    const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
      let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
    const g={sim,from:prev,to:st,ms:total,play:!!(PLAY[sim+':'+st]&&PLAY[sim+':'+st][0]===prev),moments:[]};
    if(total>=100){await start();
      for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id],M=m.meta();return {panel:window.__panel24(id,M.cut),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
    glides.push(g)}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms${g.play?', a play':''}), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>!g.play),pl=glides.filter(g=>g.play),atOnce=glides.filter(g=>!g.moments.length),NG=NSTAGES-sims.length;
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (${NG} stage pairs in order, each play from its own start; at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (700 ms, measured to the last paint: 450 to 1000)`,
    glides.length===NG&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  ok(`the plays at their lengths, each from its own start stage (measured to the last paint, within −100 to +150 ms): ${pl.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms+' ms ('+PLAY[g.sim+':'+g.to][1]+')').join(', ')}`,
    pl.length===Object.keys(PLAY).length&&pl.every(g=>g.ms>=PLAY[g.sim+':'+g.to][1]-100&&g.ms<=PLAY[g.sim+':'+g.to][1]+150),pl.map(g=>[g.to,g.ms]));
  /* the plays sampled at 0, 0.25, 0.5, 0.75 and 1 s: the geometry holds at every moment */
  const sample=(sim,from,st)=>{const x=list.find(r=>r.sim===sim&&r.stage===st);return mo.page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],out=[];m.set(from,true);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const t0=performance.now();m.set(st);const want=[0,250,500,750,1000];
      const step=()=>{const t=performance.now()-t0;if(want.length&&t>=want[0]){want.shift();out.push({t:Math.round(t),meta:m.meta(),font:m.minFont})}if(want.length)requestAnimationFrame(step);else res(out)};step()}))}),[x.i,x.host,from,st])};
  const SM={};
  { const S=await sample('stove','start','spill');SM.spill=S.map(s=>({t:s.t,drips:s.meta.drips.map(d=>[d.run,d.fallQ]),orange:s.meta.orange}));
    S.forEach(s=>{const m=s.meta,P=m.pot;ok(`stove start → spill at ${s.t} ms: every drip outside the wall (radius ${m.drips.map(d=>d.r).join(', ')} beyond ${P.r}), the pot on the grate, every flame tip below the pot, yellow-orange only on flames a drip has reached (${m.orange.join(', ')||'none'})`,
      m.drips.every(d=>d.r>P.r)&&Math.abs(P.hBottom-m.grate.h)*m.k*m.vk<=2&&m.flames.every(f=>f.tipH<=P.hBottom)&&m.orange.every(o=>m.drips.some(d=>d.flame===o&&d.fallQ>0)))}) }
  { const S=await sample('waves','two','pass');SM.pass=S.map(s=>({t:s.t,moved:s.meta.moved}));
    ok(`waves two → pass: both waves moved the same distance at every moment, growing to ${S[S.length-1].meta.fullDistance} px (${S.map(s=>s.t+' ms '+s.meta.moved).join(', ')})`,S.every((s,i)=>s.meta.moved>=0&&s.meta.moved<=s.meta.fullDistance&&(!i||s.meta.moved>=S[i-1].meta.moved))&&S[S.length-1].meta.moved===S[0].meta.fullDistance&&S.every(s=>s.meta.waves[0].x0===s.meta.waves[1].x0)) }
  { const S=await sample('photons','lamps','fade');SM.fade=S.map(s=>({t:s.t,uv:s.meta.patches.uv.faded,red:s.meta.patches.red.faded}));
    S.forEach(s=>{const rows=F.lampsGeo(s.meta);ok(`photons lamps → fade at ${s.t} ms: ${rows.map(r=>r[1]?'':'NOT ').join('')}the packets on their straight lanes, 12 and 3; the red patch unfaded (${s.meta.patches.red.faded}), the UV patch fading (${r2(s.meta.patches.uv.faded)})`,rows.every(r=>r[1])&&!s.meta.patches.red.faded)});
    ok(`photons lamps → fade: the UV patch fades steadily to 1 (${S.map(s=>r2(s.meta.patches.uv.faded)).join(', ')})`,S.every((s,i)=>!i||s.meta.patches.uv.faded>=S[i-1].meta.patches.uv.faded)&&S[S.length-1].meta.patches.uv.faded===1) }
  for(const [from,st,n] of [['up','drop32',3],['ask42','drop42',4]]){const S=await sample('levels',from,st);SM[st]=S.map(s=>({t:s.t,e:s.meta.electron&&s.meta.electron.y,ph:s.meta.photon&&[s.meta.photon.x,s.meta.photon.q]}));
    S.forEach(s=>{const m=s.meta,y=k=>m.levels.find(l=>l.n===k).y,e=m.electron,a=m.arrows.find(q=>q.from===n);
      ok(`levels ${from} → ${st} at ${s.t} ms: the electron${e?' on the drop\'s line (x '+e.x+') between n = '+n+' and n = 2 (y '+e.y+')':' not yet shown'}, the arrow from level to level, the photon between n = 2 and n = 3 moving right`,
        (!e||(a?Math.abs(e.x-a.x)<=.5:true)&&e.y>=y(n)-.6&&e.y<=y(2)+.6)&&(!a||Math.abs(a.y0-y(n))<=1&&Math.abs(a.y1-y(2))<=1)&&(!m.photon||m.photon.y>y(3)&&m.photon.y<y(2)))});
    ok(`levels ${from} → ${st}: the electron ends on n = 2 and the photon moves right (${S.map(s=>s.meta.photon?s.meta.photon.x:'-').join(', ')})`,S[S.length-1].meta.electron.level===2&&S.filter(s=>s.meta.photon).every((s,i,A)=>!i||s.meta.photon.x>=A[i-1].meta.photon.x)) }
  /* presses during a play, a double press, Back during a play: the canvas sampled every animation frame (a checksum of every third pixel) */
  const runMotion=(sim,st,prev,acts,ms)=>{const x=list.find(r=>r.sim===sim&&r.stage===st);return mo.page.evaluate(([i,id,prev,st,acts,ms])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');
      const cx=cv.getContext('2d'),W=cv.width,H=cv.height;
      const sum=()=>{const d=cx.getImageData(0,0,W,H).data;let a=0;for(let y=0;y<H;y+=3){const r=y*W*4;for(let x=0;x<W;x+=3){const k=r+x*4;a=(a*31+d[k]+d[k+1]*7+d[k+2]*13)>>>0}}return a};
      m.set(prev,true);requestAnimationFrame(()=>requestAnimationFrame(()=>{const t0=performance.now(),S=[];let last=sum();m.set(st);
        acts.forEach(([t,s,inst])=>setTimeout(()=>m.set(s,!!inst),t));
        const step=()=>{const t=performance.now()-t0,v=sum(),p=m.playing();S.push({t:Math.round(t),ch:v!==last,run:p.run,pend:p.pending,stage:m.get()});last=v;if(t<ms)requestAnimationFrame(step);
          else{const end=cv.toDataURL();m.set(m.get(),true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({S,end,ref:cv.toDataURL(),final:m.get()})))}};
        requestAnimationFrame(step)}))}),[x.i,x.host,prev,st,acts,ms])};
  const spans=S=>{const out=[];let cur=null;S.forEach((s,k)=>{if(s.ch){if(cur&&s.t-cur.e<=120)cur.e=s.t;else{cur={b:S[k-1]?S[k-1].t:0,e:s.t};out.push(cur)}}});return out.map(x=>[x.b,x.e])};
  const pressCheck=(r,sim,st,fin,press,d)=>{const S=r.S,bad=[],end=(S.find(s=>s.t>press&&s.run!==st)||{}).t,isPl=!!PLAY[sim+':'+fin];
    if(end==null)return {bad:['the play never ended'],end:null,rest:null};
    if(end<d-60||end>d+120)bad.push('the play ended at '+end+' ms, not at its length '+d);
    if(!S.filter(s=>s.t>press+40&&s.t<end-40).every(s=>s.run===st&&s.pend===fin))bad.push('during the play: not running '+st+' with '+fin+' pending');
    const lastMove=Math.max(...S.filter(s=>s.ch&&s.t<=end+20).map(s=>s.t));if(lastMove<d-200)bad.push('the play stopped moving at '+lastMove+' ms');
    const next=(S.find(s=>s.ch&&s.t>end+20)||{}).t,rest=next!=null?next-end:null;if(rest==null||rest<250||rest>450)bad.push('rest '+rest+' ms');
    if(isPl&&!S.some(s=>s.t>end+250&&s.run===fin))bad.push(fin+' did not play');
    if(r.final!==fin||r.end!==r.ref)bad.push('the end is not '+fin+' at rest');return {bad,end,rest,next}};
  const PR=[['stove','start','spill',[[500,'start']],'start'],['waves','two','pass',[[500,'two']],'two'],['photons','lamps','fade',[[500,'each']],'each'],['levels','up','drop32',[[450,'ask42']],'ask42'],['levels','ask42','drop42',[[500,'e32']],'e32']];
  const presses=[];
  for(const [sim,prev,st,acts,fin] of PR){const d=PLAY[sim+':'+st][1],r=await runMotion(sim,st,prev,acts,d+700+1500),sp=spans(r.S),c=pressCheck(r,sim,st,fin,acts[0][0],d);
    presses.push({sim,from:prev,to:st,press:acts,end:c.end,rest:c.rest,spans:sp});
    ok(`${sim} ${prev} → ${st}, a press at ${acts[0][0]} ms (to ${fin}): the play goes on to its end (${c.end} ms, its length ${d}), the canvas rests ${c.rest} ms, then ${fin}; motion spans ${sp.map(x=>x.join('–')).join(', ')}`,!c.bad.length,c.bad)}
  { const r=await runMotion('levels','drop32','up',[[300,'ask42'],[600,'ask42']],PM+300+700+1500),sp=spans(r.S),c=pressCheck(r,'levels','drop32','ask42',600,PM);
    ok(`levels up → drop32, a double press (ask42 at 300 ms and again at 600 ms): the play ends (${c.end} ms), rests ${c.rest} ms, then goes on once to ask42, the latest press (spans ${sp.map(x=>x.join('–')).join(', ')})`,!c.bad.length,c.bad);presses.push({double:sp,end:c.end,rest:c.rest}) }
  { const r=await runMotion('photons','fade','lamps',[[500,'lamps',true]],2000),sp=spans(r.S),bad=[];
    if(r.final!=='lamps'||r.end!==r.ref)bad.push('ends at '+r.final);if(sp.some(x=>x[1]>600))bad.push('motion after Back: '+JSON.stringify(sp));
    ok(`photons lamps → fade, Back at 500 ms (lamps set at once): the scene is lamps at once and stays (motion ends at ${sp.length?sp[sp.length-1][1]:0} ms)`,!bad.length,bad);presses.push({back:sp}) }
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: a play is one jump to its end */
  const RM=[];
  for(const [k,[from]] of Object.entries(PLAY)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{m.set(st);setTimeout(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),p:m.playing()})))},80)}))}),[x.i,x.host,from,st]);
    RM.push({k,from,same:r.same,run:r.p.run})}
  ok(`reduced motion: every play is one jump to its end (its picture 80 ms after the press is the stage set at once): ${RM.filter(r=>r.same&&!r.run).length} of ${RM.length}`,RM.length===5&&RM.every(r=>r.same&&!r.run),RM.filter(r=>!r.same||r.run));
  /* every first stage and every moving stage opens at rest: each reached by PageDown from the slide before it (PageUp from the slide
     after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the
     picture the stage gives when it is set at once from another stage */
  const STARTS=[...new Set(list.filter((r,k)=>!k||list[k-1].sim!==r.sim).map(r=>r.sim+':'+r.stage).concat(Object.keys(PLAY)))];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id];return {at:Deck.state().s,stage:m.get(),pic:document.getElementById(id).querySelector('canvas').toDataURL()}},x.host))}
    const ref=await so.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],o=m.stages.find(s=>s!==st);m.set(o,true);m.set(st,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>res(document.getElementById(id).querySelector('canvas').toDataURL())))}),[x.host,st]);
    const bad=[];S.forEach((s,n)=>{const when=[150,1100,3000][n]+' ms';if(s.stage!==st||s.at!==x.i)bad.push(when+': stage '+s.stage);if(s.pic!==S[2].pic)bad.push(when+': the picture differs from 3 s');if(s.pic!==ref)bad.push(when+': not the stage set at once')});
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): the same picture at 150 ms, 1100 ms and 3 s, the stage's own`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);const per=Object.fromEntries(Object.keys(WANT).map(s=>[s,stages.filter(k=>k.startsWith(s+':')).length]));
  ok(`every stage of section 4 has a scratch slide (${NSTAGES} stages: ${Object.entries(per).map(([s,n])=>s+' '+n).join(', ')}; ${list.length} slides)`,stages.length===NSTAGES&&F.STAGES.length===NSTAGES&&eq(per,WANT)&&new Set(list.map(r=>r.sim+':'+r.stage)).size===NSTAGES,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-24.json',{res,glides,floors,geometry:geo,contrast:CT,presses,reduced:RM,starts:SR,samples:SM});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 2.4: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
