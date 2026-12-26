// Lesson 10.1 bench check (brief 01, A2 and A3): opens the scratch deck (build.py 10 1 --scratch) and checks the nine animations, 49
// stages (counter 3, house 12, tubmug 4, blocks 10, cup 4, wrapper 3, account 6, engine 3, ladder 4) in every room the bench gives them.
// With reduced motion, in both themes: labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the 12 px panel margin (the layout
// audit's boxes and every recorded item), the layout fitting its room; the recorded items' geometry (no label meets a label, a chip,
// an arrow, a line or an object's edge; every chip beside the drawings, never on them); the color code from the painter's record (each
// fill and stroke in the color of the role it was drawn for: --heat only for heat arrows, --temp only for thermometers and temperature
// chips, --e, --elec and --chem for theirs; no object filled in --heat or --temp); the meta() facts of plan section 4 (facts.js STAGES,
// with the captions of section 4); every value the lesson sheet prints recomputed (facts.js ARITH); the page's own data (U2.U10's
// SPEC.iron, AC, CAR, RECORDS, LADDER and U2.u10Blocks.PAIRS) run in unit10/lesson-10-1.html and compared; every canvas text 14 words or
// fewer; each stage's reduced-motion picture fixed; the contrast of the canvas colors in both themes, slide 19's gridlines 3:1 or more
// (fix round 02a). Fix round 02a's zoom clips (ZSPEC): every part whose box 02a changed, and the ladder's scale, holds whole what it
// names, keeps its named neighbours wholly outside, and lets each joining object cross only the edge it travels through.
// With motion on, under the test's clock (clock.install, then pauseAt: only runFor moves time; 60 frames a second): each stage that
// plays longer than a tween (flow, probe, sum, off) entered from its rest stage: 3 px or less moved at 150 ms, moving at 1,100 ms, its end
// state at the end; blocks flow and sum: the arrow's width falls with the difference on every paint, the chips end at 50 and 50 °C, no
// arrow at the end, the joules only at sum's end; probe: the reading climbs from 25 to 50 °C, B's chip unchanged; every press of the
// deck between stages (facts.js MOVES): the first paint within 3 px of the previous stage's drawn state, the layout audit's overlap check
// at three moments, at rest after it, its end the reduced-motion end state. No Math.random and no clock in sims-101; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/10-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const fs=require('fs'),path=require('path');
const {eq,near,contrast,NB}=F;
/* the recorded items' geometry (a label is the font's em box, as the layout audit records it) */
const ov=(a,b,t)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>t&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>t;
const inside=(a,b,t)=>a[0]>=b[0]-t&&a[1]>=b[1]-t&&a[2]<=b[2]+t&&a[3]<=b[3]+t;
function polyRect(P,b,t){const rp=[[b[0]+t,b[1]+t],[b[2]-t,b[1]+t],[b[2]-t,b[3]-t],[b[0]+t,b[3]-t]];if(b[2]-b[0]<=2*t||b[3]-b[1]<=2*t)return false;
  const axes=[[1,0],[0,1]];for(let k=0;k<P.length;k++){const a=P[k],q=P[(k+1)%P.length];axes.push([-(q[1]-a[1]),q[0]-a[0]])}
  return axes.every(([ax,ay])=>{const pr=A=>{const v=A.map(p=>p[0]*ax+p[1]*ay);return [Math.min(...v),Math.max(...v)]};const u=pr(P),w=pr(rp);return u[1]>w[0]&&w[1]>u[0]})}
function geometry(c,W,H){const I=c.items||[],bad=[];
  const labs=I.filter(x=>x.k==='label'||x.k==='caption'),chips=I.filter(x=>x.k==='chip'),solid=I.filter(x=>['arrow','object','bar','thermo','dot','cross','wisp','rung','boundary','ghost','band','label box'].includes(x.k));
  const hit=(b,s,t)=>s.poly&&s.k==='arrow'?polyRect(s.poly,b,t):ov(b,s.box,t)&&!inside(b,s.box,t);
  for(let a=0;a<labs.length;a++)for(let b=a+1;b<labs.length;b++)if(ov(labs[a].box,labs[b].box,2))bad.push(`label "${labs[a].text}" meets label "${labs[b].text}"`);
  for(const l of labs){for(const ch of chips)if(ov(l.box,ch.box,2))bad.push(`label "${l.text}" meets chip "${ch.text}"`);
    for(const s of solid)if(s.k!=='band'&&hit(l.box,s,2))bad.push(`label "${l.text}" cuts ${s.k} ${s.name||s.role}`);
    for(const s of I.filter(x=>x.k==='line'||x.k==='leader'))if(ov(l.box,s.box,1))bad.push(`label "${l.text}" meets ${s.k} ${s.name}`)}
  for(let a=0;a<chips.length;a++)for(let b=a+1;b<chips.length;b++)if(ov(chips[a].box,chips[b].box,2))bad.push(`chip "${chips[a].text}" meets chip "${chips[b].text}"`);
  for(const ch of chips){for(const s of solid){if(['wisp'].includes(s.k))continue;if(s.poly&&s.k==='arrow'?polyRect(s.poly,ch.box,1):ov(ch.box,s.box,1))bad.push(`chip "${ch.text}" on ${s.k} ${s.name||s.role}`)}
    for(const s of I.filter(x=>x.k==='line'||x.k==='leader'))if(ov(ch.box,s.box,1))bad.push(`chip "${ch.text}" meets ${s.k} ${s.name}`)}
  for(const it of I){const b=it.box,m=Math.min(b[0]-16,b[1]-16,W-16-b[2],H-16-b[3]);if(m<-.5)bad.push(`${it.k} ${it.text||it.name||''} ${m.toFixed(1)} px past the 12 px margin`)}
  return [...new Set(bad)]}
/* the color code: every recorded fill and stroke belongs to its role's token (a chip's or a tube's --card2 inside aside) */
function colors(c,T){const bad=[],want={heat:T.heat,temp:T.temp,e:T.e,elec:T.elec,chem:T.chem};
  for(const o of c.ops||[]){const s=o.style;for(const [k,v] of Object.entries(want))if(s===v&&o.role!==k)bad.push(`a ${o.op} in --${k} drawn for ${o.role}`);
    if(want[o.role]&&s!=='gradient'&&s!==want[o.role]&&s!==T.card2)bad.push(`a ${o.role} ${o.op} in ${s}`);
    if(o.role==='object'&&o.op.startsWith('fill')&&(s===T.heat||s===T.temp))bad.push('an object filled in '+s)}
  const items=(c.items||[]).filter(x=>want[x.role]);return {bad:[...new Set(bad)],roles:[...new Set(items.map(x=>x.k+' '+x.role))]}}
const words=F.words;
/* ===== the zoom parts' clips (fix round 02a) =====
   For each part whose box 02a changed (and the ladder's scale), on every scratch slide where it shows: its clip (the unit's box plus
   the pad, as 02-runtime.html computes it; a fixed part has pad 0) holds whole the objects it names (their recorded boxes; an arrow's
   polygon), inside the clip's 16 px round corners; the neighbours it names lie wholly outside it; each joining object (a band, an arrow
   or a leader line from one part into the next) crosses only the edge it travels through; under the thermometer, the block shows only
   its 4 px top edge. A failure names the object and by how many px. Rows: [animation, stages, part, hold, outside, joining, ground]. */
const ZSPEC=[
  ['engine',['still','run','better'],'the burning fuel',[['object','fuel box'],['object','flame'],['object','inner flame'],['label','burning fuel (hot)']],[['object','engine']]],
  ['engine',['run','better'],'the burning fuel',[['arrow','heat into the engine'],['label','heat']],[]],
  ['engine',['still','run','better'],'the engine',[['object','engine'],['object','cylinder'],['label','engine']],
    [['object','fuel box'],['object','cooler air'],['arrow','heat into the engine'],['arrow','work'],['arrow','must leave'],['arrow','friction and waste'],['label','heat'],['label','work: moves the car']]],
  ['engine',['still','run','better'],'the cooler air',[['object','cooler air'],['label','cooler air']],
    [['arrow','must leave'],['arrow','friction and waste'],['caption','not to scale'],['label','heat to the cooler air:'],['label','friction and waste']]],
  ['engine',['run','better'],'the work',[['arrow','work'],['label','work: moves the car']],[['object','engine'],['arrow','must leave'],['label','heat']]],
  ['engine',['run','better'],'the heat into the engine',[['arrow','heat into the engine'],['label','heat']],[['object','fuel box'],['object','flame'],['object','engine']]],
  ['cup',['system','surr','heat'],'the cup, the salt and the water',[['object','foam cup'],['object','water'],['heap',null],['boundary',null],['line','system leader'],
    ['chip','system: the dissolving salt'],['chip','slightly colder']],[['caption',null]]],
  ['cup',['surr','heat'],'the cup, the salt and the water',[['chip','surroundings'],['label','cup'],['label','water'],['label','air']],[]],
  ['cup',['heat'],'the cup, the salt and the water',[['arrow','heat into the salt'],['label','heat']],[]],
  ['cup',['system','surr','heat'],'the labels of the system and the surroundings',[['chip','system: the dissolving salt']],[['object','foam cup'],['boundary',null],['caption',null]],
    [['line','system leader','left']]],
  ['cup',['surr','heat'],'the labels of the system and the surroundings',[['chip','surroundings'],['label','cup']],[['label','water'],['label','air']]],
  ['blocks',['probe/still','probe','probeA'],'the thermometer and its reading',[['thermo',null],['reading',null]],[['label','A'],['label','B'],['others',null]],[],true],
  ['account',['car/still','car/split','car/sum'],'the car and its fuel tank',[['object','cabin'],['object','window'],['object','car'],['object','fuel tank'],['object','wheel'],['line','road']],
    [['bar','fuel'],['label','fuel']],[['band','from the tank','right']]],
  ['account',['car/split','car/sum'],'the fuel bar',[['bar','fuel'],['label','fuel'],['chip','500 kJ']],
    [['label','to the wheels'],['chip','100 kJ'],['label','motion'],['arrow','engine'],['arrow','exhaust'],['arrow','air'],['object','car']],
    [['band','from the tank','left'],['band','to the engine','right'],['band','to the exhaust','right'],['band','to the air','right'],['arrow','motion','right']]],
  ['account',['hw/still','hw/hands','hw/rest'],'the hand warmer in its pocket',[['object','hand warmer'],['object','pocket'],['object','pocket flap'],['label','iron hand warmer']],
    [['bar','released'],['label','released']],[['band','from the warmer','right']]],
  ['account',['hw/hands','hw/rest'],'the released bar',[['bar','released'],['label','released'],['chip','6.0 kJ']],[['label','hands'],['chip','3.8 kJ'],['object','hand'],['object','thumb'],['object','pocket']],
    [['band','from the warmer','left'],['arrow','hands','right'],['band','the rest','right']]],
  ['ladder',['top','cold','record','never'],'the scale',[['line','gridline'],['rung',null],['line','axis']],[['chip',null],['label',null],['caption',null],['arrow','down to 0 K']],
    [['leader','sun','left'],['leader','n2','left'],['leader','rec','left'],['leader','boil','right'],['leader','txhi','right'],['leader','ice','right'],['leader','txlo','right'],['leader','dry','right']]],
  ['ladder',['never'],'0 K',[['label','0 K: infinitely far down']],[['line','gridline'],['line','axis'],['arrow','down to 0 K'],['caption',null]]]];
const N0=s=>String(s==null?'':s).replace(/\u00a0/g,' ');
/* an item's outline: an arrow's polygon, a band's two curves (sampled), a leader's polyline, a line's centre line, else its box */
function outline(t){const b=t.box;if(t.poly)return {P:t.poly,closed:true};
  if(t.k==='band'&&t.pts){const [x0,a0,a1,x1,b0,b1]=t.pts,xm=(x0+x1)/2,P=[];const bz=(p0,p1,p2,p3)=>{for(let i=0;i<=48;i++){const s=i/48,u=1-s;
      P.push([u*u*u*p0[0]+3*u*u*s*p1[0]+3*u*s*s*p2[0]+s*s*s*p3[0],u*u*u*p0[1]+3*u*u*s*p1[1]+3*u*s*s*p2[1]+s*s*s*p3[1]])}};
    bz([x0,a0],[xm,a0],[xm,b0],[x1,b0]);bz([x1,b1],[xm,b1],[xm,a1],[x0,a1]);return {P,closed:true}}
  if(t.k==='leader'&&t.pts)return {P:t.pts,closed:false};
  if(t.k==='line')return {P:b[2]-b[0]>=b[3]-b[1]?[[b[0],(b[1]+b[3])/2],[b[2],(b[1]+b[3])/2]]:[[(b[0]+b[2])/2,b[1]],[(b[0]+b[2])/2,b[3]]],closed:false};
  return {P:[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]],closed:true}}
const EDGES=['top','right','bottom','left'];
/* how far a held item reaches past the clip c (px; 0 or less: whole), with the 16 px round corners */
function past(t,c){const b=t.box,q=t.r?Math.min(t.r+2,(b[2]-b[0])/2,(b[3]-b[1])/2):0,R=16;let m=-Infinity,edge='';
  /* an arrow's polygon; a rounded object's outline (its corner arcs, radius + half its outline); else the box's corners */
  const P=t.k==='arrow'&&t.poly?t.poly:q?[[b[0]+q,b[1]+q,180],[b[2]-q,b[1]+q,270],[b[2]-q,b[3]-q,0],[b[0]+q,b[3]-q,90]].flatMap(([x,y,a0])=>[...Array(10).keys()].map(i=>{const a=(a0+i*10)*Math.PI/180;return [x+q*Math.cos(a),y+q*Math.sin(a)]})):
    [[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];
  for(const [x,y] of P){const d=[c[1]-y,x-c[2],y-c[3],c[0]-x];d.forEach((v,i)=>{if(v>m){m=v;edge=EDGES[i]}});
    const cx=x<c[0]+R?c[0]+R:x>c[2]-R?c[2]-R:null,cy=y<c[1]+R?c[1]+R:y>c[3]-R?c[3]-R:null;if(cx!=null&&cy!=null){const v=Math.hypot(x-cx,y-cy)-R;if(v>m){m=v;edge='round corner'}}}
  return {m,edge}}
/* how deep an item that should be outside reaches into the clip (px; 0 or less: outside) */
function into(t,c){if(t.k==='arrow'&&t.poly){const P=t.poly,rp=[[c[0],c[1]],[c[2],c[1]],[c[2],c[3]],[c[0],c[3]]],axes=[[1,0],[0,1]];
    for(let k=0;k<P.length;k++){const a=P[k],q=P[(k+1)%P.length],l=Math.hypot(q[0]-a[0],q[1]-a[1])||1;axes.push([-(q[1]-a[1])/l,(q[0]-a[0])/l])}
    return Math.min(...axes.map(([ax,ay])=>{const pr=A=>{const v=A.map(p=>p[0]*ax+p[1]*ay);return [Math.min(...v),Math.max(...v)]};const u=pr(P),w=pr(rp);return Math.min(u[1],w[1])-Math.max(u[0],w[0])}))}
  const b=t.box;return Math.min(Math.min(b[2],c[2])-Math.max(b[0],c[0]),Math.min(b[3],c[3])-Math.max(b[1],c[1]))}
/* the clip edges an outline crosses, and whether any of it lies inside */
function crossings(t,c){const {P,closed}=outline(t),seg=(p,q,r,s)=>{const d=(a,b,e)=>(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0]);const d1=d(r,s,p),d2=d(r,s,q),d3=d(p,q,r),d4=d(p,q,s);
    return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0))};
  const E={top:[[c[0],c[1]],[c[2],c[1]]],right:[[c[2],c[1]],[c[2],c[3]]],bottom:[[c[0],c[3]],[c[2],c[3]]],left:[[c[0],c[1]],[c[0],c[3]]]},out=new Set();
  const n=closed?P.length:P.length-1;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%P.length];for(const e of EDGES)if(seg(p,q,E[e][0],E[e][1]))out.add(e)}
  return {edges:[...out],inside:P.some(([x,y])=>x>c[0]&&x<c[2]&&y>c[1]&&y<c[3])}}
function zcheck(row,items,u){const [sim,stages,part,hold,outs,joins,ground]=row,c=u.c,bad=[],nm=t=>`${t.k} "${N0(t.name||t.text||'')}"`;
  const th=items.find(t=>t.k==='thermo'),ti=items.indexOf(th),temps=items.filter(t=>t.k==='chip'&&t.role==='temp'),reading=th?items.slice(ti+1).find(t=>t.k==='chip'&&t.role==='temp'):null;
  const pick=([k,n])=>k==='reading'?(reading?[reading]:[]):k==='others'?temps.filter(t=>t!==reading):items.filter(t=>t.k===k&&(n==null||N0(t.name)===n||N0(t.text)===n));
  for(const h of hold){const T=pick(h);if(!T.length){bad.push(`${h[0]} "${h[1]||''}" not drawn`);continue}
    for(const t of T){const p=past(t,c);if(p.m>0)bad.push(`${nm(t)} ${p.m.toFixed(1)} px past the ${p.edge} edge`)}}
  for(const o of outs)for(const t of pick(o)){const d=into(t,c);if(d>0)bad.push(`${nm(t)} ${d.toFixed(1)} px inside`)}
  for(const [k,n,e] of joins||[]){const T=pick([k,n]);if(!T.length){if(k!=='leader')bad.push(`${k} "${n}" not drawn`);continue}
    for(const t of T){const x=crossings(t,c);if(!x.inside||x.edges.length!==1||x.edges[0]!==e)bad.push(`${nm(t)} crosses ${x.edges.join(' and ')||'no edge'}${x.inside?'':', nothing inside'} (only the ${e} edge allowed)`)}}
  if(ground){const bl=th&&items.find(t=>t.k==='object'&&/^block /.test(t.name)&&t.box[0]<(th.box[0]+th.box[2])/2&&t.box[2]>(th.box[0]+th.box[2])/2);
    if(!bl)bad.push('no block under the thermometer');else{const v=c[3]-(bl.box[1]+4);if(v>.01)bad.push(`${bl.name} shows ${v.toFixed(1)} px below its top edge`);
      if(into(bl,c)<=0)bad.push(`${bl.name}'s top edge not shown`)}}
  return bad}
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== no random numbers and no clock in the animations ===== */
  const deckSrc=fs.readFileSync(L.DECK,'utf8'),sims=deckSrc.slice(deckSrc.indexOf('<!-- part: sims-101 start -->'),deckSrc.indexOf('<!-- part: sims-101 end -->')).replace(/\/\*[\s\S]*?\*\//g,'');
  ok(`sims-101: no Math.random, no Date, no performance.now (${sims.length} characters)`,sims.length>1000&&!/Math\.random|Date\.|new Date|performance\.now/.test(sims));
  /* ===== reduced motion, both themes ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL101);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,title:S.el.dataset.title.replace('Bench: ','')}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id],h=document.getElementById(id),me=m.meta(),cs=getComputedStyle(document.documentElement);
    const cx=document.createElement('canvas').getContext('2d'),nm=s=>{cx.fillStyle='#000';cx.fillStyle=s;return cx.fillStyle},T={};
    ['heat','temp','e','elec','chem','ink','muted','card2','card','slide','metal','line'].forEach(k=>T[k]=nm(cs.getPropertyValue('--'+k).trim()));
    return {meta:me,minFont:m.minFont,out:m.outText,units:(m.units()||[]).length,panel:window.__panel101(id),w:h.clientWidth,h:h.clientHeight,T,pic:h.querySelector('canvas').toDataURL()}},[x.i,x.host]);
  const seen={},floors=[],allTexts=[],captions={},rm={},roles={};
  for(const theme of ['light','dark']){await page.evaluate(t=>Deck.theme(t),theme);
    for(const r of list){const v=await visit(r),m=v.meta,c=m.cur||{},key=`${theme} ${r.title}`;seen[r.sim+':'+r.stage]=1;
      const R=c.R?[c.R[0]+32,c.R[1]+32]:[v.w,v.h];
      if(theme==='light'){
        ok(`${key}: labels 36 px or more (painter ${v.minFont}), shapes 60 px or more (${c.minShape}), ${v.units} zoom sub-unit(s), no canvas text cut, 12 px inside the panel (${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''}), the layout fits its room (${c.room} ${(c.R||[]).join(' × ')})`,
          v.minFont>=36&&c.minShape>=60&&v.units>=1&&v.out===0&&v.panel.min>=12&&c.fits===true,{panel:v.panel,minShape:c.minShape});
        const G=geometry(c,R[0],R[1]);ok(`${key}: the recorded items (${(c.items||[]).length}): no label meets a label, a chip, an arrow, a line or an edge; every chip beside the drawings; all 12 px inside the panel`,!G.length,G);
        (c.texts||[]).forEach(t=>allTexts.push({sim:r.sim,t}));captions[r.sim+' '+r.stage]=c.caption||null;
        floors.push({stage:r.title,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room,R:c.R});rm[r.sim+':'+r.stage+':'+r.i]={items:c.items,texts:c.texts}}
      const C=colors(c,v.T);roles[r.sim]=[...new Set((roles[r.sim]||[]).concat(C.roles))];
      ok(`${key}: the color code in the painter's record (${(c.ops||[]).length} fills and strokes; ${C.roles.join(', ')||'neutral only'})`,!C.bad.length&&(c.ops||[]).length>0,C.bad)}}
  await page.evaluate(()=>Deck.theme('light'));
  /* the zoom parts' clips (fix round 02a; ZSPEC above): the clip in host px as the runtime computes it (pad ÷ zoom, 12 px if none) */
  const zparts=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const S=Deck.slides[i],m=Deck.sims[id],SW=S.el.offsetWidth,SH=S.el.offsetHeight;
    return {units:(m.units()||[]).map(u=>{const pz=u.pad||0,z=Math.max(1,Math.min(4,(SW-48-2*pz)/u.w,(SH-48-2*pz)/u.h)),p=u.pad!=null?u.pad/z:12;
      return {label:u.label,pad:u.pad,c:[u.x-p,u.y-p,u.x+u.w+p,u.y+u.h+p]}}),items:m.meta().cur.items}},[x.i,x.host]);
  const zlog=[];
  for(const row of ZSPEC)for(const r of list.filter(r=>r.sim===row[0]&&row[1].includes(r.stage))){const z=await zparts(r),u=z.units.find(u=>u.label===row[2]);
    const bad=u?zcheck(row,z.items,u):[`no part "${row[2]}"`];zlog.push({slide:r.title,part:row[2],clip:u&&u.c.map(v=>Math.round(v*10)/10),pad:u&&u.pad,bad});
    ok(`zoom clip, ${r.title}, "${row[2]}" (clip ${u?u.c.map(v=>Math.round(v)).join(','):'none'}${u&&u.pad===0?', fixed':''}): holds whole ${row[3].map(h=>h[1]||h[0]).join(', ')}${row[4].length?'; outside it '+row[4].map(h=>h[1]||h[0]+'s').join(', '):''}${(row[5]||[]).length?'; joining, each through its one edge: '+[...new Set(row[5].map(j=>(j[1]||j[0])+' '+j[2]))].join(', '):''}${row[6]?'; the block under the bulb shows only its top edge':''}`,
      !bad.length,bad)}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* the page's own data, run in the page, against facts.js and the animations' meta() */
  const pg=await browser.newPage();await pg.goto('file://'+F.PAGE);await pg.waitForFunction(()=>window.U2&&U2.U10&&U2.u10Blocks&&U2.u10Blocks.PAIRS);
  const PD=await pg.evaluate(()=>({iron:U2.U10.SPEC.iron.c,AC:U2.U10.AC,CAR:U2.U10.CAR,REC:U2.U10.RECORDS,LAD:U2.U10.LADDER.map(r=>({k:r.k,name:r.name,K:r.K})),PAIRS:U2.u10Blocks.PAIRS}));await pg.close();
  const lad=metas['ladder:never'].rungs,lk=k=>(PD.LAD.find(r=>r.k===k)||{}).K;
  ok(`the page's U2.U10 data agree: iron c ${PD.iron} J/(g·°C), AC ${PD.AC.removed} : ${PD.AC.elec} (released ${PD.AC.out}), CAR engine losses ${PD.CAR.engineLoss.join(' to ')}% and moving ${PD.CAR.move.join(' to ')}%, records ${PD.REC.high.F} °F and ${PD.REC.low.F} °F, the ladder's kelvins ${lad.map(r=>r.k+' '+r.K.toPrecision(6)).join(', ')} (the page's "A room" rung left out), the equal blocks ${PD.PAIRS[0].A.m} g at ${PD.PAIRS[0].A.T} °C and ${PD.PAIRS[0].B.m} g at ${PD.PAIRS[0].B.T} °C`,
    PD.iron===F.IRON&&PD.AC.removed===3&&PD.AC.elec===1&&PD.AC.out===4&&eq(PD.CAR.engineLoss,[68,72])&&eq(PD.CAR.move,[12,30])&&PD.REC.high.F===120&&PD.REC.low.F===-23&&
    lad.every(r=>near(r.K,lk(r.k),1e-12*Math.max(1,r.K)))&&!lad.some(r=>r.k==='room')&&PD.LAD.length===9&&PD.PAIRS[0].A.m===100&&PD.PAIRS[0].A.T===80&&PD.PAIRS[0].B.m===100&&PD.PAIRS[0].B.T===20&&
    near(metas['blocks:sum'].q,PD.PAIRS[0].A.m*PD.iron*(PD.PAIRS[0].A.T-50),1e-9),PD);
  /* every canvas text 14 words or fewer, no ellipsis */
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:words(x.t)}));
  ok(`every canvas text 14 words or fewer, no ellipsis (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14&&!F.NO_MARKS.test(u.t)),uniq.filter(u=>u.words>14));
  /* each stage's reduced-motion picture is fixed (the same at 600 and 1,500 ms) */
  let fixed=0;for(const r of list){await page.evaluate(i=>Deck.go(i,0),r.i);await L.wait(page,600);const a=await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),r.host);
    await L.wait(page,900);const b=await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),r.host);if(a===b)fixed++}
  ok(`reduced motion: every stage's picture is its end state, fixed (${fixed} of ${list.length} the same at 600 and 1,500 ms)`,fixed===list.length);
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide'));
      const o={panel:hex(Deck.mix(card,slide,.5)),card,slide};['card2','ink','muted','heat','temp','e','elec','chem','metal','line'].forEach(k=>o[k]=hex(v(k)));
      o.metalMix=hex(Deck.mix(o.card2,o.metal,.35));o.water=hex(Deck.mix(o.card2,o.metal,.14));o.ground=hex(Deck.mix(card,o.metal,.07));o.grid=hex(Deck.mix(o.line,o.ink,.45));return o},th);
    /* slide 19's gridlines (fix round 02a): --line mixed 45% toward --ink, 3:1 or more on the panel, lighter than the --ink axis and
       rungs; the ladder's painter record strokes every gridline in that color */
    {const lv=await visit(first('ladder','top')),gs=[...new Set(((lv.meta.cur||{}).ops||[]).filter(o=>o.role==='line').map(o=>o.style))],gr=contrast(c.grid,c.panel),ir=contrast(c.ink,c.panel);
      ok(`${th} theme: slide 19's gridlines ${c.grid} (--line mixed 45% toward --ink) ${gr.toFixed(2)}:1 on the panel (3:1 or more), lighter than the --ink axis and rungs (${ir.toFixed(2)}:1); the ladder strokes its gridlines in it (${gs.join(', ')})`,
        gr>=3&&gr<ir&&gs.length===1&&gs[0]===c.grid,{grid:c.grid,ratio:gr,ink:ir,strokes:gs,short:gr<3?`${(3-gr).toFixed(2)} below 3:1`:''});CT[th+' gridlines']={'slide 19 gridlines on the panel':gr}}
    const T=CT[th]={};['ink','muted','heat','temp','e','elec','chem'].forEach(k=>{T[k+' on the panel']=contrast(c[k],c.panel)});
    ['temp','e','elec','chem','ink','muted'].forEach(k=>{T[k+' chip text on --card2']=contrast(c[k],c.card2)});
    T['ink labels on the metal mix ("A", "B", "engine")']=contrast(c.ink,c.metalMix);T['ink labels on the outdoors']=contrast(c.ink,c.ground);T['chem text on --card (food labels)']=contrast(c.chem,c.card);
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];ok(`${th} theme: canvas text 4.5:1 or more (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S=CT[th+' shapes']={'ink outlines on the panel':contrast(c.ink,c.panel),'ink outlines on --card2':contrast(c.ink,c.card2),'heat arrows on the panel':contrast(c.heat,c.panel),
      'heat arrows on the outdoors':contrast(c.heat,c.ground),'heat arrows on the metal mix':contrast(c.heat,c.metalMix),'elec arrow on the outdoors':contrast(c.elec,c.ground),
      'e bars and dots on the panel':contrast(c.e,c.panel),'e dots on --card (close-ups)':contrast(c.e,c.card),'chem bars on the panel':contrast(c.chem,c.panel),'temp thermometer on the panel':contrast(c.temp,c.panel),
      'temp thermometer on the metal mix':contrast(c.temp,c.metalMix),'ink motion arrows on the panel':contrast(c.ink,c.panel),'muted leaders on the panel':contrast(c.muted,c.panel)};
    const sl=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];ok(`${th} theme: arrows, bars, dots, outlines and lines 3:1 or more (lowest ${sl[0]} ${sl[1].toFixed(2)}:1)`,sl[1]>=3,S);
    CT[th+' fills (reported, carried by an --ink outline)']={'--card2 objects on the panel':contrast(c.card2,c.panel),'the metal mix on the panel':contrast(c.metalMix,c.panel),'water on --card2':contrast(c.water,c.card2)}}
  await page.evaluate(()=>Deck.theme('light'));
  /* the reduced-motion end state of every stage (for the motion runs) */
  const endRM={};for(const r of list){const v=await visit(r);endRM[r.sim+':'+r.stage+':'+r.i]=v.meta.cur}
  await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  const cur=id=>cp.evaluate(id=>{const m=Deck.sims[id],c=m.meta().cur;return c?{items:c.items,texts:c.texts,k:c.k,stage:c.stage}:null},id);
  /* the largest displacement between two records (items matched by kind, role and name or text, in paint order); text changes */
  const key=x=>x.k+'|'+x.role+'|'+(x.name||(x.k==='chip'||x.k==='label'||x.k==='caption'?'':x.text||''));
  function disp(a,b){if(!a||!b)return {d:Infinity,txt:true,added:0};const A={},B={};a.items.forEach(x=>{(A[key(x)]=A[key(x)]||[]).push(x)});b.items.forEach(x=>{(B[key(x)]=B[key(x)]||[]).push(x)});
    let d=0,added=0;for(const k in B){const pa=A[k]||[];B[k].forEach((x,i)=>{const y=pa[i];if(!y){added++;return}if(x.text!=null&&x.text!==y.text)return;d=Math.max(d,...x.box.map((v,j)=>Math.abs(v-y.box[j])))})}
    const ta=a.items.filter(x=>x.text!=null).map(x=>x.text).join('|'),tb=b.items.filter(x=>x.text!=null).map(x=>x.text).join('|');return {d,txt:ta!==tb,added}}
  const sameEnd=(a,b)=>{const D=disp(a,b),E=disp(b,a);return D.d<=.6&&!D.txt&&!D.added&&!E.added};
  const plays=[],glides=[];
  for(const [sim,from,to,dur] of F.PLAYS){const x=first(sim,to);
    await cp.evaluate(([i,id,f])=>{Deck.go(i,0);Deck.sims[id].set(f,true)},[x.i,x.host,from]);await cp.clock.runFor(400);const c0=await cur(x.host);
    /* a sampler: every paint's record during the play */
    await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];window.__smp=[];let pb=null;const t0=performance.now();
      const f=()=>{const c=m.meta().cur;if(c&&c!==pb){pb=c;window.__smp.push({t:performance.now()-t0,items:c.items.filter(x=>x.k==='arrow'||x.k==='chip'||x.k==='thermo').map(x=>({k:x.k,name:x.name,w:x.w,text:x.text,role:x.role,reading:x.reading}))})}
        if(performance.now()-t0<6000)requestAnimationFrame(f)};requestAnimationFrame(f)},x.host);
    await cp.evaluate(([id,t])=>Deck.sims[id].set(t),[x.host,to]);
    await cp.clock.runFor(150);const c150=await cur(x.host);await cp.clock.runFor(950);const c1100=await cur(x.host);await cp.clock.runFor(dur+400-1100);const cE=await cur(x.host);
    await cp.clock.runFor(700);const S=await cp.evaluate(()=>window.__smp);const n0=S.length;await cp.clock.runFor(700);const n1=(await cp.evaluate(()=>window.__smp)).length;
    const d150=disp(c0,c150),d1100=disp(c0,c1100),eRM=endRM[sim+':'+to+':'+x.i],end=sameEnd(cE,eRM);
    const P={sim,from,to,dur,d150:d150.d,txt150:d150.txt,d1100:d1100.d,txt1100:d1100.txt,added1100:d1100.added,end,still:n1===n0,paints:S.length};plays.push(P);
    ok(`${sim} ${from} → ${to} (${dur} ms) opens at rest: ${d150.d.toFixed(2)} px moved at 150 ms (3 or less)${d150.txt?', a text changed':''}; moving at 1,100 ms (${d1100.d.toFixed(1)} px${d1100.txt?', its numbers changing':''}${d1100.added?', '+d1100.added+' new':''}); at its end it is the reduced-motion end state (${end}); at rest after it`,
      d150.d<=3&&!d150.txt&&(d1100.d>3||d1100.txt||d1100.added>0)&&end&&P.still,P);
    if(sim==='blocks'&&(to==='flow'||to==='sum')){const W=S.map(s=>{const a=s.items.find(i=>i.k==='arrow'&&i.name==='heat A to B');const ch=s.items.filter(i=>i.k==='chip'&&i.role==='temp').map(i=>parseFloat(i.text));return {t:s.t,w:a?a.w:null,dT:ch[0]-ch[1]}});
      const ws=W.filter(w=>w.w!=null),mono=ws.every((w,i)=>i===0||w.w<=ws[i-1].w+1e-9),acc=S.filter(s=>s.items.some(i=>i.k==='chip'&&i.role==='e'));
      const last=S[S.length-1]||{items:[]},endCh=last.items.filter(i=>i.k==='chip'&&i.role==='temp').map(i=>i.text);
      ok(`blocks ${to}: the heat arrow's width falls with the difference on every paint (${ws.length} paints, ${ws.length?ws[0].w.toFixed(1)+' to '+ws[ws.length-1].w.toFixed(1)+' px':''}); the chips end at ${endCh.join(' and ')}; no arrow at the end; ${to==='sum'?'the joules only on the last '+acc.length+' paints (the end)':'no joules'}`,
        ws.length>30&&mono&&ws.every(w=>near(w.w,30*w.dT/60,1.2))&&eq(endCh,['50'+NB+'°C','50'+NB+'°C'])&&!last.items.some(i=>i.k==='arrow')&&(to==='sum'?acc.length>=1&&acc.every(s=>s.t>=dur-40):!acc.length),{first:ws.slice(0,3),last:ws.slice(-3),acc:acc.map(s=>s.t)})}
    if(sim==='blocks'&&to==='probe'){const R=S.map(s=>{const t=s.items.find(i=>i.k==='thermo'),ch=s.items.filter(i=>i.k==='chip'&&i.role==='temp').map(i=>i.text);return {t:s.t,r:t&&t.reading,B:ch[1]}});
      const mono=R.every((x,i)=>i===0||x.r>=R[i-1].r-1e-9);
      ok(`blocks probe: the reading climbs from ${R[0]&&R[0].r.toFixed(2)} to ${R.length&&R[R.length-1].r.toFixed(2)} °C over ${R.length} paints and holds; B's chip ${[...new Set(R.map(x=>x.B))].join(', ')} throughout`,
        R.length>30&&mono&&near(R[R.length-1].r,50,1e-9)&&R[0].r<26&&R.every(x=>x.B==='50'+NB+'°C'),{first:R.slice(0,2),last:R.slice(-2)})}}
  /* every press of the deck between stages */
  for(const [sim,from,to,dur] of F.MOVES){const x=first(sim,to),hid=F.COVERED.some(c=>c[0]===sim&&c[1]===from&&c[2]===to);
    await cp.evaluate(([i,id,f])=>{Deck.go(i,0);Deck.sims[id].set(f,true)},[x.i,x.host,from]);await cp.clock.runFor(400);const c0=await cur(x.host);
    await cp.evaluate(([id,t])=>Deck.sims[id].set(t),[x.host,to]);await cp.clock.runFor(17);const c1=await cur(x.host);
    const hits=[];let tnow=17;for(const q of [.25,.5,.75]){const t=Math.round(q*dur);await cp.clock.runFor(t-tnow);tnow=t;const o=await overlap(cp);hits.push(o.hits.length);if(o.hits.length)hits.push(o.hits.map(h=>h.a+' ∩ '+h.b).slice(0,3))}
    await cp.clock.runFor(dur+300-tnow);const cE=await cur(x.host);const d1=disp(c0,c1),eRM=endRM[sim+':'+to+':'+x.i],end=sameEnd(cE,eRM);
    glides.push({sim,from,to,dur,first:d1.d,hidden:hid,hits,end});
    ok(`${sim} ${from} → ${to} (${dur} ms): ${hid?'pressed while a card covers the picture (plan section 5), so it may start anew; the first paint '+d1.d.toFixed(2)+' px from '+from+"'s":'the first paint '+d1.d.toFixed(2)+' px from '+from+"'s drawn state (3 or less)"}; overlaps at a quarter, half and three quarters ${hits.filter(h=>typeof h==='number').join(', ')}; it ends at the reduced-motion end state (${end})`,
      (hid||d1.d<=3)&&hits.filter(h=>typeof h==='number').every(h=>h===0)&&end,{d1,hits})}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of plan section 4 has a scratch slide (49 stages: counter 3, house 12, tubmug 4, blocks 10, cup 4, wrapper 3, account 6, engine 3, ladder 4; ${list.length} slides)`,stages.length===49&&F.STAGES.length===49&&
    Object.entries(F.ORDER).every(([s,v])=>v.every(t=>seen[s+':'+t])),{slides:list.length,stages:stages.length});
  ok(`no live stage (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')||'none'})`,Object.values(metas).every(m=>m.live===false));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-101.json',{res,floors,plays,glides,contrast:CT,captions,arithmetic:AR,page:PD,texts:uniq,roles,zoomClips:zlog});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  plays.forEach(p=>console.log(`  play ${p.sim} ${p.from} → ${p.to}: ${p.d150.toFixed(2)} px at 150 ms; ${p.d1100.toFixed(1)} px at 1,100 ms; ${p.paints} paints; end ${p.end}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  Object.entries(roles).forEach(([k,v])=>console.log(`  roles ${k}: ${v.join(', ')}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 10.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
