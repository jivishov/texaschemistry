// Lesson 7.6 bench check (brief 01, A2 to A4): opens the scratch deck (build.py 7 6 --scratch) and checks the eight animations, 33
// stages (throw 3, tube 8, mix 7, alone 4, share 3, mass 3, air 3, vapor 2).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the
// 12 px panel margin, no label in a region where particles are, the tube's wide layout within 1,472 px and its narrow one within 760 px,
// the caption line with its badge); the meta() facts of plan section 4 (facts.js STAGES); the lesson sheet's printed values recomputed
// (facts.js ARITH); the tube's readings against the reading's own U2.overWaterSim.at, run in the reading's page; the water-vapor band of
// the tube's bar (#4fc3dc between its edges, no --an text touching it; the edges and the water vapor's ring in --vring, both themes); the canvas texts (14 words or fewer, no ellipsis); the
// contrast of the canvas colors in both themes; each live stage's reduced-motion snapshot (one fixed picture).
// With motion on, under the test's clock (60 frames a second): every live mix stage entered from its rest twin (or from the stage
// before) and run 60 s: least gap 0 or more, no disc outside the box, the rms on screen 320 px/s or less per species in every 1 s
// window, the measured temperature within 5% of 300 K in every 1 s window, no label box meeting the box's inside or a disc, the layout
// audit's overlap check every 5 s; the opening (3 px or less at 150 ms, moving at 1100 ms and at 3 s); the change mix -> mix/bar (the
// largest step of a frame 2 times the steady one or less); the wall-hit marks; the hits per second per nm of wall for each species over
// 20 s (reported, nothing asserted about them); Back to a rest twin restores its picture.
// R2 (step 02): the gas-collection apparatus of every tube stage in every room (TUBEGEO).
// Every scripted move of the deck (facts.js MOVES): at 150 ms within 3 px of the previous stage's drawn state; its time; eased ends;
// the layout audit's overlap check at five moments; the tube's dashes during the move; at rest after it.
// Copied in part from parts/lessons/7-4/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-6/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,near,NB}=F;
const path=require('path');
/* the live chains: [animation, rest twin, live stages in order] */
const CHAINS=[['mix','mix/still',['mix','mix/bar']],['mix','ar/still',['ar']],['mix','sum/still',['sum']]];
const SECS=60,CAP=F.BOX.cap,PERIM=2*(F.BOX.W+F.BOX.H);
/* R2 (step 02): the gas-collection apparatus checked from the tube's geometry. The delivery tube is an 8 px line along G.pipe; the glass
   (the flask's sides, the trough's walls and floor, the inverted tube's walls and closed end) 4 px lines. Rules: no part of the delivery
   tube meets any glass (centre lines 6 px apart or more); it crosses the trough's walls only above the rim; its far end lies inside the
   inverted tube (between its walls, above its mouth), under the water outside and inside the tube; the mouth is under the water surface;
   the scale counts down from the closed end (20, 40, 60 mL); wide: it starts inside the flask's neck, rises through the stopper and bends
   20 px or more above it, outside the flask; narrow: it comes in from the room's left edge above the trough's rim. */
const ptSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;let t=L2?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const crossSeg=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
const segDist=(a,b,c,d)=>crossSeg(a,b,c,d)?0:Math.min(ptSeg(a,c,d),ptSeg(b,c,d),ptSeg(c,a,b),ptSeg(d,a,b));
const segsOf=P=>P.slice(1).map((q,i)=>[P[i],q]);
function TUBEGEO(key,layout,G){const out=[],T=G.tube,tr=G.trough,P=G.pipe,clear=(G.pipeW+G.glassW)/2,end=P[P.length-1],r1=x=>Math.round(x*10)/10;
  const glass={'the trough':segsOf([[tr.x0,G.rim],[tr.x0,tr.floor],[tr.x1,tr.floor],[tr.x1,G.rim]]),
    'the inverted tube':segsOf([[T.tl,T.mouth],[T.tl,T.top+18],[T.tl+18,T.top],[T.tr-18,T.top],[T.tr,T.top+18],[T.tr,T.mouth]])};
  if(G.flask)glass['the flask']=segsOf(G.flask.P);
  const near={};for(const [n,S] of Object.entries(glass))near[n]=r1(Math.min(...segsOf(P).flatMap(([a,b])=>S.map(([c,d])=>segDist(a,b,c,d)))));
  out.push([`the delivery tube meets no glass: least gap between centre lines ${Object.entries(near).map(([n,d])=>n+' '+d+' px').join(', ')} (${clear} px or more)`,Object.values(near).every(d=>d>=clear),{near,P}]);
  const xs=[];segsOf(P).forEach(([a,b])=>[tr.x0,tr.x1].forEach(x=>{if((a[0]-x)*(b[0]-x)<0){const y=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);xs.push({x,y:r1(y)})}}));
  out.push([`the delivery tube passes over the trough's rim (crossing the wall line at y ${xs.map(q=>q.y).join(', ')}; the rim at ${r1(G.rim)}, ${clear} px or more above it)`,xs.length>=1&&xs.every(q=>q.y<=G.rim-clear),xs]);
  const wet=Math.max(G.yw,T.inner);
  out.push([`its far end (${end.map(r1).join(', ')}) opens inside the inverted tube's mouth: between its walls (${T.tl} to ${T.tr}), above the mouth (${T.mouth}) and under the water outside (${r1(G.yw)}) and inside (${T.inner})`,
    end[0]>=T.tl+clear&&end[0]<=T.tr-clear&&end[1]<T.mouth&&end[1]-G.pipeW/2>wet,{end,T,yw:G.yw}]);
  const last=P[P.length-2];out.push([`the delivery tube enters the inverted tube from below, through the mouth (its last run from y ${r1(last[1])} up to ${r1(end[1])} at x ${r1(end[0])})`,last[0]===end[0]&&last[1]>T.mouth&&end[1]<T.mouth,{last,end}]);
  out.push([`the inverted tube's mouth (${T.mouth}) is under the water surface (${r1(G.yw)})`,T.mouth>G.yw+clear,{mouth:T.mouth,yw:G.yw}]);
  out.push([`the scale counts down from the closed end: ${T.marks.map(q=>q.v+' mL at '+q.y).join(', ')} (the closed end at ${T.top}, ${T.sp} px a mL)`,
    T.marks.every((q,i)=>Math.abs(q.y-(T.top+q.v*T.sp))<.2&&(!i||q.y>T.marks[i-1].y))&&T.marks[0].y>T.top,T.marks]);
  if(layout==='wide'){const F=G.flask,cx=(F.P[0][0]+F.P[F.P.length-1][0])/2,nw=F.P[F.P.length-1][0]-F.P[0][0],st=F.stopper;
    out.push([`wide: it starts inside the flask's neck (${P[0].map(r1).join(', ')}; the neck ${r1(F.P[0][0])} to ${r1(F.P[F.P.length-1][0])} below ${r1(F.top)}), rises through the stopper (${st.map(r1).join(', ')}) and bends ${r1(st[1]-P[1][1])} px above it, outside the flask`,
      F&&Math.abs(P[0][0]-cx)<=nw/2-clear&&P[0][1]>st[1]+st[3]&&P[0][1]<F.P[1][1]&&P[1][0]===P[0][0]&&P[1][0]>st[0]&&P[1][0]<st[0]+st[2]&&st[1]-P[1][1]>=20,{P0:P[0],P1:P[1],st,top:F.top}])}
  else out.push([`narrow: it comes in from the room's left edge (${r1(P[0][0])}, the room from ${r1(G.x0)}) at y ${r1(P[0][1])}, above the trough's rim (${r1(G.rim)})`,P[0][0]<=G.x0+.5&&P[0][1]<=G.rim-clear&&P[1][1]===P[0][1],{P0:P[0],x0:G.x0,rim:G.rim}]);
  return out}
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL76);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]),b=m.bounds&&m.bounds();
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel76(id),bounds:b?[Math.round(b.w),Math.round(b.h)]:null,host:[h.clientWidth,h.clientHeight],
        labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={},metas={},visits={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    if(!metas[r.sim+':'+r.stage]){metas[r.sim+':'+r.stage]=m;visits[r.sim+':'+r.stage]=v}
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''}); drawn ${v.bounds&&v.bounds.join(' × ')} in ${v.host.join(' × ')}`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    if(r.sim==='tube'){const lim=m.layout==='wide'?1472:760;ok(`${key}: the ${m.layout} layout within ${lim} px (drawn ${v.bounds[0]} px with its 12 px pad, in a host ${v.host[0]} px wide)`,v.bounds[0]<=lim+1)}
    /* R2 (step 02): the apparatus makes physical sense, from the model's own geometry (cur.geo, centre lines as drawn) */
    if(r.sim==='tube'){const G=c.geo;ok(`${key}: R2 the drawing's geometry is in its meta`,!!G);if(G)TUBEGEO(key,m.layout,G).forEach(([n,p,i])=>ok(`${key}: R2 ${n}`,p,i))}
    /* no label in a region where particles are (the box, the boxes, the flask, the jars and the balloon, the gas space) */
    const regs=r.sim==='mix'?[c.box]:r.sim==='vapor'?[c.gas]:['alone','share','mass'].includes(r.sim)?(c.regions||[]):[];
    if(regs.length){const inb=v.labels.filter(l=>regs.some(b=>meets(l,b,0)));ok(`${key}: no label meets a region where particles are (${regs.length} regions, ${v.labels.length} labels)`,regs.every(Boolean)&&!inb.length,inb)}
    /* the caption line under the picture: the animation's caption with its badge */
    const want=[(m.caption||'')+(m.badge?(m.caption?' ':'')+m.badge:'')].filter(Boolean);
    ok(`${key}: the caption line ${want.length?'"'+want[0]+'"':'(none: the picture names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null,bounds:v.bounds,host:v.host})}
  /* the per-stage facts of plan section 4 */
  for(const [sim,st,fn] of F.STAGES){const m=metas[sim+':'+st];if(!m){ok(`${sim} ${st}: a scratch slide`,false);continue}const [n,p,i]=fn(m);ok(n,p,i)}
  /* facts across stages */
  const M=k=>metas[k]||{},C=k=>(M(k).cur||{});
  ok(`throw: the first friend's throw times equal in one and two (${M('throw:one').times.f1.join(', ')} s and ${M('throw:two').times.f1.join(', ')} s)`,eq(M('throw:one').times.f1,M('throw:two').times.f1));
  const bar=(k,sp)=>(C(k).bars||[]).find(b=>b.k===sp)||{};
  ok(`mix: nitrogen's and oxygen's bars the same on mix/bar and ar/still (N2 ${bar('mix:mix/bar','N2').h} and ${bar('mix:ar/still','N2').h} px, O2 ${bar('mix:mix/bar','O2').h} and ${bar('mix:ar/still','O2').h} px; x ${bar('mix:mix/bar','N2').x}, ${bar('mix:mix/bar','O2').x} and ${bar('mix:ar/still','N2').x}, ${bar('mix:ar/still','O2').x}); argon's only on ar/still and ar; sum draws no bar`,
    ['N2','O2'].every(sp=>bar('mix:mix/bar',sp).h===bar('mix:ar/still',sp).h&&bar('mix:ar/still',sp).h===bar('mix:ar',sp).h)&&
    ['mix:mix/still','mix:mix','mix:mix/bar','mix:sum/still','mix:sum'].every(k=>!(C(k).bars||[]).some(b=>b.k==='Ar'))&&['mix:ar/still','mix:ar'].every(k=>(C(k).bars||[]).some(b=>b.k==='Ar'))&&
    !C('mix:sum/still').bars&&!C('mix:sum').bars);
  ok(`tube: the inside level above the outside one on full (${C('tube:full').gapPx} px, a schematic gap), equal on level and matched (${C('tube:level').gapPx} and ${C('tube:matched').gapPx} px)`,
    C('tube:full').gapPx>0&&C('tube:full').levels==='inside higher'&&C('tube:level').levels==='matched'&&C('tube:matched').levels==='matched');
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* the reading's own model, run in the reading's page: U2.overWaterSim.at(t, false, 99.2) */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit7/reading-7-6.html'));await rp.waitForFunction(()=>window.U2&&U2.overWaterSim&&U2.overWaterSim.at);
  const RD=await rp.evaluate(()=>[18,22,26,30].map(t=>U2.overWaterSim.at(t,false,99.2)));await rp.close();
  const tm={18:M('tube:y18'),22:M('tube:matched'),30:M('tube:w30')};
  ok(`tube: the readings ${[18,22,30].map(t=>tm[t].mL+' mL at '+t+' °C').join(', ')} equal TUBE.at, facts.js (${[18,22,30].map(t=>F.tube(t).mL).join(', ')}) and the reading's own U2.overWaterSim.at (${RD.map(d=>d.mL+' mL at '+d.t+' °C').join(', ')})`,
    [18,22,30].every(t=>{const d=RD.find(d=>d.t===t);return d&&+d.mL===tm[t].mL&&tm[t].mL===F.tube(t).mL&&near(tm[t].pH2,d.pH2,1e-9)&&near(tm[t].pw,d.pw,1e-9)})&&
    eq([C('tube:matched').readout,C('tube:w30').readout,C('tube:y18').readout],[22,30,18].map(F.vText)),{RD,deck:[18,22,30].map(t=>({t,mL:tm[t].mL,pH2:tm[t].pH2,pw:tm[t].pw}))});
  /* the tube's bar: the water-vapor band #4fc3dc between its edges, no --an text touching it; the edges and the water vapor's inner ring
     in --vring, in both themes: --ink in light (the light picture unchanged), the dark --slide in dark (step 02: the dark --ink was 1.78:1
     on the cyan and 1.06:1 on the hydrogen band); the edge between the two bands separates them */
  for(const th of ['light','dark']){const x=first('tube','bar');await page.evaluate(([i,th])=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);Deck.go(i,0)},[x.i,th]);const c=C('tube:bar').bar;
    const px=await page.evaluate(([id,b])=>{const cv=document.getElementById(id).querySelector('canvas'),k=cv.width/cv.clientWidth,ctx=cv.getContext('2d');
        const at=(x,y)=>{const d=ctx.getImageData(Math.round(x*k),Math.round(y*k),1,1).data;return '#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('')};
        const v=n=>getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim(),hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
        const mid=b.x+35;return {inside:at(mid,b.top+b.hV/2),hydrogen:at(mid,b.top+b.hV+b.hH/2),top:at(mid,b.top),between:at(mid,b.top+b.hV),bottom:at(mid,b.top+b.hV+b.hH),left:at(b.x,b.top+b.hV+b.hH/2),
          ink:hex(v('ink')),vring:hex(v('vring')),slide:hex(v('slide'))}},[x.host,c]);
    const v=visits['tube:bar'],band=[c.x,c.top,70,c.hV],touch=v.labels.filter(l=>meets(l,band,2)),want=th==='light'?px.ink:px.slide;
    ok(`${th} theme: tube bar: the water-vapor band ${c.hV} px (the thinnest band; hydrogen ${c.hH} px) filled ${px.inside} (#4fc3dc) over the hydrogen band ${px.hydrogen} (#e8e8e8); every edge in --vring ${px.vring} (${th==='light'?'--ink':'the dark --slide'}): top ${px.top}, between the bands ${px.between}, bottom ${px.bottom}, side ${px.left}; no text touching the vapor band`,
      px.inside==='#4fc3dc'&&px.hydrogen==='#e8e8e8'&&px.vring===want&&[px.top,px.between,px.bottom,px.left].every(p=>p===px.vring)&&!touch.length,{px,touch});
    const y=first('vapor','v22');await page.evaluate(i=>Deck.go(i,0),y.i);const P=C('vapor:v22').P,r=M('vapor:v22').discPx/2;
    const ring=await page.evaluate(([id,P,rr])=>{const cv=document.getElementById(id).querySelector('canvas'),k=cv.width/cv.clientWidth,ctx=cv.getContext('2d');
        const at=(x,y)=>{const d=ctx.getImageData(Math.round(x*k),Math.round(y*k),1,1).data;return '#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('')};
        const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
        return {vring:hex(getComputedStyle(document.documentElement).getPropertyValue('--vring').trim()),px:P.map(q=>[0,Math.PI/2,Math.PI,3*Math.PI/2].map(a=>at(q[0]+rr*Math.cos(a),q[1]+rr*Math.sin(a)))),
          fill:P.map(q=>at(q[0]+rr*.78,q[1]))}},[y.host,P,r*.56]);
    ok(`${th} theme: vapor v22: each water-vapor disc's inner ring in --vring ${ring.vring} (${th==='light'?'--ink':'the dark --slide'}) at four points on ${P.length} discs, the cyan between ring and outline`,
      ring.vring===want&&P.length===5&&ring.px.every(a=>a.every(p=>p===ring.vring))&&ring.fill.every(p=>p==='#4fc3dc'),ring)}
  await page.evaluate(()=>Deck.theme('light'));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>100,badT);
  /* the canvas sentences and labels: 14 words or fewer each (by unique text) */
  const words=t=>t.replace(/[·=]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:words(x.t)}));
  ok(`every canvas text 14 words or fewer (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14),uniq.filter(u=>u.words>14));
  /* each live stage's reduced-motion snapshot: one fixed picture at 600 ms and 1500 ms */
  const RMS=[];
  for(const st of F.LIVE.mix){const x=first('mix',st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,900])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    RMS.push('mix '+st);ok(`mix ${st} with reduced motion: its fixed snapshot (the same picture at 600 ms and 1500 ms)`,pics[0]===pics[1])}
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=n=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,.93))});
      return {panel,card,slide,card2:hex(v('card2')),ink:hex(v('ink')),vring:hex(v('vring')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),accent:hex(v('accent')),warm:hex(v('warm')),water:hex(v('water')),metal:hex(v('metal')),line:hex(v('line')),
        chips:{accent:chip('accent'),temp:chip('temp'),warm:chip('warm'),an:chip('an')}}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'labels --muted on the panel':contrast(c.muted,c.panel),'values --an on the panel':contrast(c.an,c.panel),
      'counts --e on the panel':contrast(c.e,c.panel),'amounts --accent on the panel':contrast(c.accent,c.panel),'--accent chip':contrast(c.chips.accent.ink,c.chips.accent.fill),'--temp chip':contrast(c.chips.temp.ink,c.chips.temp.fill),
      '--warm chip':contrast(c.chips.warm.ink,c.chips.warm.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),'the caption --muted on the slide':contrast(c.muted,c.slide)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const O=CT[th+' outlines']={'outlines --ink on the panel':contrast(c.ink,c.panel),'outlines --ink on --card':contrast(c.ink,c.card),'outlines --ink on --card2':contrast(c.ink,c.card2),
      'outlines --ink on --water':contrast(c.ink,c.water),
      'wall-hit marks --an on the panel':contrast(c.an,c.panel),'the dashed level line and the bar ticks --muted on the panel':contrast(c.muted,c.panel),'the ground and door --ink on the panel':contrast(c.ink,c.panel),
      'the water-vapor ring --vring on #4fc3dc':contrast(c.vring,'#4fc3dc'),'the bar edges --vring on hydrogen #e8e8e8':contrast(c.vring,'#e8e8e8'),'the bar edges --vring on the vapor band #4fc3dc':contrast(c.vring,'#4fc3dc')};
    const lm=Object.entries(O).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks, rings and lines 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,O);
    CT[th+' fills (reported)']={'N2 on the panel':contrast('#3050f8',c.panel),'O2 on the panel':contrast('#ff3020',c.panel),'Ar on the panel':contrast('#9a5bd8',c.panel),'He on the panel':contrast('#e8912d',c.panel),
      'water vapor on the panel':contrast('#4fc3dc',c.panel),'--ink on #4fc3dc (the ring before step 02)':contrast(c.ink,'#4fc3dc'),'--ink on hydrogen #e8e8e8 (the edges before step 02)':contrast(c.ink,'#e8e8e8'),'hydrogen #e8e8e8 on the panel':contrast('#e8e8e8',c.panel),'--water on --card':contrast(c.water,c.card),'--metal on the panel':contrast(c.metal,c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  /* the clock stands still between runs (pauseAt): the probes' own work between two runs takes no time on it, so every paint is 1/60 s after the last */
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL76);await cp.evaluate(()=>{window.__T76REC=1});
  const runs=[],changes=[],opens=[],hits={},temps={},marks={},rmsBy={};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t76log||[];h.__t76log=[];return L},id);
  const look=async(id)=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel76(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),cur:(m.meta().cur||{})}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels,cur:v.cur}};
  const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=a.P[n];if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
  const mass=k=>F.MM[k],vt=k=>F.screenRms(k);
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(600);
    const restLog=(await take(x.host)).filter(e=>e.s===rest);const restP=restLog.length?restLog[restLog.length-1]:null;
    let prevTail=null;
    for(let n=0;n<live.length;n++){const st=live[n],secs=SECS;
      const t0=await cp.evaluate(([id,st])=>{Deck.sims[id].set(st);return performance.now()/1000},[x.host,st]);
      const log=[],moments=[];
      for(let t=0;t<secs;t+=5){await cp.clock.runFor(5000);log.push(...await take(x.host));moments.push(Object.assign({at:t+5},await look(x.host)))}
      const lv=log.filter(e=>e.s===st&&e.live&&Array.isArray(e.P));
      let gap=Infinity,outside=-Infinity,steps=[],win={},labDisc=0;const labels=[].concat(...moments.map(m=>m.labels));
      lv.forEach((e,j)=>{const P=e.P,b=e.box;const w=Math.floor(e.c-t0),s=win[w]||(win[w]={by:{},mv2:0,mvt2:0});
        for(let a=0;a<P.length;a++){for(let c=a+1;c<P.length;c++)gap=Math.min(gap,Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1])-P[a][2]-P[c][2]);
          outside=Math.max(outside,b[0]-(P[a][0]-P[a][2]),P[a][0]+P[a][2]-(b[0]+b[2]),b[1]-(P[a][1]-P[a][2]),P[a][1]+P[a][2]-(b[1]+b[3]));
          const k=P[a][3],v2=P[a][4]*P[a][4]+P[a][5]*P[a][5],q=s.by[k]||(s.by[k]={v2:0,n:0});q.v2+=v2;q.n++;s.mv2+=mass(k)*v2;s.mvt2+=mass(k)*vt(k)*vt(k)}
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const W=Object.entries(win).map(([w,s])=>({w:+w,rms:Object.fromEntries(Object.entries(s.by).map(([k,q])=>[k,Math.sqrt(q.v2/q.n)])),T:F.BOX.T*s.mv2/s.mvt2}));
      const rmsMax={};W.forEach(w=>Object.entries(w.rms).forEach(([k,v])=>{rmsMax[k]=Math.max(rmsMax[k]||0,v)}));
      const rmsMean={};Object.keys(rmsMax).forEach(k=>{const A=W.filter(w=>w.w>=1&&w.w<secs).map(w=>w.rms[k]);rmsMean[k]=Math.round(A.reduce((a,v)=>a+v,0)/A.length*10)/10});
      rmsBy[st]={max:Object.fromEntries(Object.entries(rmsMax).map(([k,v])=>[k,Math.round(v*10)/10])),mean:rmsMean,target:Object.fromEntries(Object.keys(rmsMax).map(k=>[k,Math.round(vt(k)*10)/10]))};
      /* the measured temperature per 1 s window (the ramp's first second skipped on an opening): 300 K × Σ m v² ÷ Σ m v_target² */
      const from=n===0?1:0,TW=W.filter(w=>w.w>=from&&w.w<secs);
      const dev=Math.max(...TW.map(w=>Math.abs(w.T/F.BOX.T-1)));temps[st]={windows:TW.length,worst:Math.round(dev*1e4)/100,first:TW.slice(0,4).map(w=>Math.round(w.T*10)/10),mean:Math.round(TW.reduce((a,w)=>a+w.T,0)/TW.length*100)/100};
      const inBox=labels.filter(l=>lv.some(e=>meets(l,e.box,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,rmsMax:Math.round(Math.max(...Object.values(rmsMax))*10)/10,labelInBox:inBox.length,labelOnDisc:labDisc,
        overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, farthest outside the box ${R.outside} px, rms on screen ${Object.entries(rmsBy[st].max).map(([k,v])=>k+' '+v).join(', ')} px/s at most in a 1 s window (cap ${CAP}); labels in the box ${R.labelInBox}, labels on a disc ${R.labelOnDisc}; every 5 s: overlaps ${R.overlaps}, panel margin ${R.panel} px, labels ${R.font} px, cut ${R.out}`,
        lv.length>=secs*60-5&&R.gap>=-1e-6&&R.outside<=1e-6&&R.rmsMax<=CAP&&!R.labelInBox&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&R.font>=36&&!R.out,moments.filter(m=>m.hits.length));
      ok(`${sim} ${st}: the measured temperature within 5% of 300 K in every 1 s window from ${from} s (${TW.length} windows; the worst ${temps[st].worst}%; the mean ${temps[st].mean} K)`,dev<=.05,temps[st]);
      /* the marks over the run */
      const mn=f=>{const v=lv.map(e=>e[f]).filter(v=>v!=null);return v.length?Math.round(Math.min(...v)*10)/10:null};
      const seenM=[];for(let t=.5;t<=20+1e-9;t+=.5){const e=lv.find(e=>e.c-t0>=t-1e-9);if(e)seenM.push(e.marksVisible)}
      marks[st]={disc:mn('markGap'),wall:mn('markWall'),panel:mn('markPanel'),paints:lv.filter(e=>e.marks>0).length,seen:{mean:Math.round(seenM.reduce((a,v)=>a+v,0)/seenM.length*10)/10,min:Math.min(...seenM),max:Math.max(...seenM)}};
      const MK=marks[st];
      ok(`${sim} ${st}: the wall-hit marks over every paint: ${MK.disc} px or more from every disc's edge, ${MK.wall} px outside the walls, ${MK.panel} px inside the panel; seen every 0.5 s over 20 s: mean ${MK.seen.mean}, ${MK.seen.min} to ${MK.seen.max}`,
        MK.paints>0&&MK.disc>=3&&MK.wall>=3&&MK.panel>=12,MK);
      /* the hits per second per nm of wall for each species, from 5 s to 25 s (reported) */
      const at=s=>lv.find(e=>e.c-t0>=s-1e-9),a5=at(5),a25=at(25);
      if(a5&&a25&&a5.nh&&a25.nh){const dt=a25.c-a5.c,r3=v=>Math.round(v*1000)/1000;hits[st]={secs:r3(dt),perimeterNm:PERIM,perSecPerNm:{},perSecPerNmPerParticle:{}};
        const cnt={};a25.P.forEach(p=>{cnt[p[3]]=(cnt[p[3]]||0)+1});
        Object.keys(a25.nh).forEach(k=>{const d=(a25.nh[k]||0)-(a5.nh[k]||0);hits[st].perSecPerNm[k]=r3(d/(dt*PERIM));hits[st].perSecPerNmPerParticle[k]=r3(d/(dt*PERIM*cnt[k]))})}
      /* the opening (from the rest twin) or the change (from the stage before) */
      if(n===0){const ref=restP||lv[0];const atm=ms=>lv.find(e=>e.c-t0>=ms/1000-1e-9);
        const a150=atm(150),a1100=atm(1100),a3000=atm(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=ref&&a150?disp(ref,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        opens.push({sim,from:rest,to:st,d150,m1100:m1,m3000:m3});
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3)}}
  /* Back to a rest twin restores its picture exactly: the rest picture, the live stage 3 s, the rest twin again */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  /* ===== the deck's scripted moves, under the test's clock ===== */
  const glides=[];
  const pts=a=>a?a.map(b=>[b.x,b.y]):null;
  const metric=(sim,c)=>sim==='throw'?(c.balls||[]).map(b=>[b.x,b.y]).flat():sim==='tube'?[c.inner,c.outer]:sim==='mass'?(c.P||[]).flat():sim==='vapor'?(c.P||[]).slice(0,5).flat():
    sim==='air'?['sea','peak','reef'].map(id=>((c.bars||[]).find(b=>b.id===id)||{len:0}).len):null;
  const dm=(a,b)=>a&&b?(a.length!==b.length?Infinity:Math.max(0,...a.map((v,i)=>Math.abs(v-b[i])))):0;
  for(const [sim,from,to,dur,tween] of F.MOVES.concat(F.TWEENS.map(t=>t.concat([true])))){const x=first(sim,to);
    await cp.evaluate(([i,id,from])=>{Deck.go(i,0);Deck.sims[id].set(from,true)},[x.i,x.host,from]);await cp.clock.runFor(400);
    const c0=(await look(x.host)).cur;
    /* a sampler in the page: every paint's moving part and its time */
    await cp.evaluate(([id])=>{const h=document.getElementById(id),m=Deck.sims[id];window.__smp=[];let pb=h.__boxes;const t0=performance.now();
      const f=()=>{if(h.__boxes!==pb){pb=h.__boxes;const c=m.meta().cur||{};window.__smp.push([performance.now()-t0,c])}if(performance.now()-t0<7000)requestAnimationFrame(f)};requestAnimationFrame(f)},[x.host]);
    await cp.evaluate(([id,to])=>Deck.sims[id].set(to),[x.host,to]);
    await cp.clock.runFor(150);const c150=(await look(x.host)).cur;
    const moments=[];let tnow=150;
    for(const q of [.2,.4,.6,.75,.9]){const t=Math.max(tnow,Math.round(q*dur));await cp.clock.runFor(t-tnow);tnow=t;const v=await look(x.host);moments.push({at:t,hits:v.hits,panel:v.panel,font:v.font,out:v.out,readout:v.cur.readout})}
    await cp.clock.runFor(dur+600-tnow);
    const S=await cp.evaluate(()=>window.__smp.map(([t,c])=>[t,c]));const cEnd=(await look(x.host)).cur;
    await cp.clock.runFor(800);const still=await cp.evaluate(()=>window.__smp.length);
    const m0=metric(sim,c0),m150=metric(sim,c150),d150=dm(m0,m150);
    const lastPaint=S.length?Math.round(S[S.length-1][0]):0;
    const ms=S.map(([t,c])=>[t,metric(sim,c)]).filter(s=>s[1]&&s[1].length===(m0||[]).length);let lastMove=0;for(let j=1;j<ms.length;j++)if(dm(ms[j-1][1],ms[j][1])>1e-6)lastMove=ms[j][0];
    let ease=null;if(sim!=='throw'&&!tween&&dur>=1500&&ms.length>2){const T=dur,tot=dm(m0,ms[ms.length-1][1]),mean=tot/T,sp=(a,b)=>{const A=ms.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?dm(A[0][1],A[A.length-1][1])/(A[A.length-1][0]-A[0][0]):0};
      ease={mean:Math.round(mean*1e4)/10,start:Math.round(sp(0,.08*T)*1e4)/10,end:Math.round(sp(.92*T,T)*1e4)/10}}
    const g={sim,from,to,dur,d150,lastPaint,lastMove:Math.round(lastMove),ease,moments,repaintAfter:still-S.length,readoutEnd:cEnd.readout};
    glides.push(g);
    const good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
    if(!tween)ok(`${sim} ${from} → ${to}: at 150 ms ${d150.toFixed(2)} px from ${from}'s drawn state (3 or less)`,d150<=3,{m0,m150});
    else g.tween=true;
    ok(`${sim} ${from} → ${to} (${tween?'a tween, ':''}${dur} ms${tween?', the bar '+d150.toFixed(1)+' px long at 150 ms':''}): paints until ${lastPaint} ms, ${ms.length?'its moving part until '+Math.round(lastMove)+' ms':'nothing moves'}${ease?', eased ends '+ease.start+' and '+ease.end+' px/s over the first and last 8% against a mean of '+ease.mean+' px/s':''}; at five moments: overlaps ${moments.reduce((s,m)=>s+m.hits.length,0)}, panel margin ${Math.min(...moments.map(m=>m.panel))} px; at rest after it (${g.repaintAfter} paints after)`,
      moments.every(good)&&g.repaintAfter===0&&Math.abs(lastPaint-dur)<=60&&(!lastMove||lastMove<=dur+20)&&(!ease||ease.start<=ease.mean/3&&ease.end<=ease.mean/3),g);
    if(sim==='tube'&&cEnd.readout){const dash='V = --.-'+NB+'mL';
      ok(`tube ${from} → ${to}: dashes "${dash}" at ${moments.map(m=>m.at).join(', ')} ms, then "${cEnd.readout}" at rest`,moments.every(m=>m.readout===dash)&&cEnd.readout===F.vText(F.TUBE_T[to]))}
    if(sim==='tube'&&!cEnd.readout)ok(`tube ${from} → ${to}: no readout during the move or after it`,moments.every(m=>m.readout==null))
    if(sim==='mass')ok(`mass ${from} → ${to}: the 11 discs inside the balloon's outline at the end (${cEnd.discs} discs)`,cEnd.discs===11&&cEnd.inBalloon===true)}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (33 stages: throw 3, tube 8, mix 7, alone 4, share 3, mass 3, air 3, vapor 2; ${list.length} slides)`,stages.length===33&&F.STAGES.length===33,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const i=k.indexOf(':'),sim=k.slice(0,i),st=k.slice(i+1);return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  /* the particle engine: 7.1's pbox copied byte for byte (brief A2) */
  {const fs=require('fs'),cut=f=>{const t=fs.readFileSync(path.join(__dirname,f),'utf8'),a=t.indexOf('/*PBOX-BEGIN*/'),b=t.indexOf('/*PBOX-END*/');return a<0||b<0?null:t.slice(a,b+12)};
    const a=cut('../7-1/sims.html'),b=cut('sims.html');ok(`the engine pbox copied byte for byte from parts/lessons/7-1/sims.html (${a&&a.length} bytes)`,a&&b&&a===b)}
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (exact '+(m.slowExact/1e9).toFixed(2)+' billion; screen rms '+JSON.stringify(m.screenRms)+' px/s)'});
  L.save('scratch-check-76.json',{res,floors,runs,opens,changes,glides,temps,marks,rms:rmsBy,hits,contrast:CT,slowdowns:slows,captions:capTable,arithmetic:AR,reading:RD,texts:uniq,reducedMotion:RMS});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, rms max ${r.rmsMax}, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  ${g.tween?'tween':'move'} ${g.sim} ${g.from} → ${g.to}: ${g.dur} ms; at 150 ms ${g.d150.toFixed(2)} px; paints to ${g.lastPaint} ms, moving to ${g.lastMove} ms${g.ease?' eased '+JSON.stringify(g.ease):''}`));
  Object.entries(temps).forEach(([k,v])=>console.log(`  temperature ${k}: ${JSON.stringify(v)}`));
  Object.entries(rmsBy).forEach(([k,v])=>console.log(`  rms ${k}: ${JSON.stringify(v)}`));
  Object.entries(hits).forEach(([k,v])=>console.log(`  hits ${k}: ${JSON.stringify(v)}`));
  Object.entries(marks).forEach(([k,v])=>console.log(`  marks ${k}: ${JSON.stringify(v)}`));
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.6: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
