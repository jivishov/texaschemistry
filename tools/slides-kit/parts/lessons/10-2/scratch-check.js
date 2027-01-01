// Lesson 10.2 bench check (brief 01, A2 and A3): opens the scratch deck (build.py 10 2 --scratch) and checks the eight animations, 46
// stages (pans 3, cities 4, sameheat 5, benches 2, bench 14, cline 8, solve 6, sun 4) in every room the bench gives them.
// With reduced motion, in both themes: labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the 12 px panel margin (the layout
// audit's boxes and every recorded item), the layout fitting its room; the recorded items' geometry (no label meets a label, a chip,
// an arrow, a line or an object's edge; every chip beside the drawings, never on them); the color code from the painter's record (each
// fill and stroke in the color of the role it was drawn for: --heat only for heat arrows, --temp only for thermometers, temperature and ΔT
// chips, ΔT columns and range bars; no object filled in --heat or --temp); every heat arrow's direction against the sign of q; the meta()
// facts of plan section 4 (facts.js STAGES, with the captions of section 4); every value the lesson sheet prints recomputed (facts.js
// ARITH); the page's own data (U2.U10's SPEC, NORMALS and PIER, U2.thermo's q, cFrom, mFrom and dTFrom) run in unit10/lesson-10-2.html and
// compared; every canvas text 14 words or fewer (numbers counted); each stage's reduced-motion picture fixed; the contrast of the
// canvas colors in both themes. The zoom clips ("Zoom: the clip rule", docs/handoff-10-1.md; ZSPEC): every part is a fixed clip; on
// every scratch slide each part holds what it names, every recorded item is wholly inside it or wholly outside it, and only a ground
// line or a declared joining object (a ray from the sun, the pin's leader) crosses an edge, and only its one edge.
// With motion on, under the test's clock (clock.install, then pauseAt: only runFor moves time; 60 frames a second): every press of the
// deck between stages (facts.js MOVES): at 150 ms nothing has moved more than 3 px from the previous stage's last paint and no text has
// changed; the overlap check at a quarter, half and three quarters; its end the reduced-motion end state. No Math.random and no clock in
// sims-102; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/10-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const fs=require('fs');
const {eq,near,contrast,NB}=F;
const ov=(a,b,t)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>t&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>t;
const inside=(a,b,t)=>a[0]>=b[0]-t&&a[1]>=b[1]-t&&a[2]<=b[2]+t&&a[3]<=b[3]+t;
function polyRect(P,b,t){const rp=[[b[0]+t,b[1]+t],[b[2]-t,b[1]+t],[b[2]-t,b[3]-t],[b[0]+t,b[3]-t]];if(b[2]-b[0]<=2*t||b[3]-b[1]<=2*t)return false;
  const axes=[[1,0],[0,1]];for(let k=0;k<P.length;k++){const a=P[k],q=P[(k+1)%P.length];axes.push([-(q[1]-a[1]),q[0]-a[0]])}
  return axes.every(([ax,ay])=>{const pr=A=>{const v=A.map(p=>p[0]*ax+p[1]*ay);return [Math.min(...v),Math.max(...v)]};const u=pr(P),w=pr(rp);return u[1]>w[0]&&w[1]>u[0]})}
const SOLID=['arrow','object','bar','thermo','pile','pin','rung','tick'];
const LINES=['line','leader','bracket'];
function geometry(c,W,H){const I=c.items||[],bad=[];
  const labs=I.filter(x=>x.k==='label'||x.k==='caption'),chips=I.filter(x=>x.k==='chip'),solid=I.filter(x=>SOLID.includes(x.k)),lines=I.filter(x=>LINES.includes(x.k));
  const hit=(b,s,t)=>s.poly&&s.k==='arrow'?polyRect(s.poly,b,t):ov(b,s.box,t)&&!inside(b,s.box,t);
  for(let a=0;a<labs.length;a++)for(let b=a+1;b<labs.length;b++)if(ov(labs[a].box,labs[b].box,2))bad.push(`label "${labs[a].text}" meets label "${labs[b].text}"`);
  for(const l of labs){for(const ch of chips)if(ov(l.box,ch.box,2))bad.push(`label "${l.text}" meets chip "${ch.text}"`);
    for(const s of solid)if(hit(l.box,s,2))bad.push(`label "${l.text}" cuts ${s.k} ${s.name||s.role}`);
    for(const s of lines)if(ov(l.box,s.box,1))bad.push(`label "${l.text}" meets ${s.k} ${s.name}`)}
  for(let a=0;a<chips.length;a++)for(let b=a+1;b<chips.length;b++)if(ov(chips[a].box,chips[b].box,2))bad.push(`chip "${chips[a].text}" meets chip "${chips[b].text}"`);
  for(const ch of chips){for(const s of solid){if(s.poly&&s.k==='arrow'?polyRect(s.poly,ch.box,1):ov(ch.box,s.box,1))bad.push(`chip "${ch.text}" on ${s.k} ${s.name||s.role}`)}
    for(const s of lines)if(ov(ch.box,s.box,1))bad.push(`chip "${ch.text}" meets ${s.k} ${s.name}`)}
  for(const it of I){if(it.k==='texture')continue;const b=it.box,m=Math.min(b[0]-16,b[1]-16,W-16-b[2],H-16-b[3]);if(m<-.5)bad.push(`${it.k} ${it.text||it.name||''} ${m.toFixed(1)} px past the 12 px margin`)}
  return [...new Set(bad)]}
/* the color code: every recorded fill and stroke belongs to its role's token (a chip's, a tube's or a bar's --card2 inside aside) */
function colors(c,T){const bad=[],want={heat:T.heat,temp:T.temp,e:T.e,elec:T.elec,chem:T.chem};
  for(const o of c.ops||[]){const s=o.style;for(const [k,v] of Object.entries(want))if(s===v&&o.role!==k)bad.push(`a ${o.op} in --${k} drawn for ${o.role}`);
    if(want[o.role]&&s!=='gradient'&&s!==want[o.role]&&s!==T.card2)bad.push(`a ${o.role} ${o.op} in ${s}`);
    if(o.role==='object'&&o.op.startsWith('fill')&&(s===T.heat||s===T.temp))bad.push('an object filled in '+s)}
  const items=(c.items||[]).filter(x=>want[x.role]);return {bad:[...new Set(bad)],roles:[...new Set(items.map(x=>x.k+' '+x.role))]}}
/* every heat arrow points into its sample when q is positive and out of it when q is negative (bench and solve: facts.js STAGES) */
const SAMPLE={pans:o=>/ pan$/.test(o.name),sameheat:o=>/ tile$/.test(o.name),benches:o=>/bench$/.test(o.name),cline:o=>o.name==='sample block',sun:o=>o.name==='the Gulf'||o.name==='desert ground'};
const dist=(p,b)=>Math.hypot(Math.max(b[0]-p[0],0,p[0]-b[2]),Math.max(b[1]-p[1],0,p[1]-b[3]));
function direction(sim,st,c){const want=F.DIR[sim]&&F.DIR[sim][st];if(!SAMPLE[sim])return null;const A=(c.items||[]).filter(x=>x.k==='arrow'&&x.role==='heat'),S=(c.items||[]).filter(x=>x.k==='object'&&SAMPLE[sim](x));
  const dirs=A.map(a=>{const s=S.slice().sort((p,q)=>Math.min(dist(a.tip,p.box),dist(a.tail,p.box))-Math.min(dist(a.tip,q.box),dist(a.tail,q.box)))[0];return s?(dist(a.tip,s.box)<dist(a.tail,s.box)?1:-1):0});
  return {want,dirs,ok:want===0?!A.length:A.length>0&&dirs.every(d=>d===want)}}
/* ===== the zoom parts' clips (ZSPEC) =====
   Each part is a fixed clip (pad 0); the clip is the part's box, with the runtime's 16 px round corners. An item is whole inside it
   (its outline within the clip and its corners within the round corners) or wholly outside it (no overlap); a crossing is allowed only for
   a ground line, or for a joining object declared here, through its one edge. Each part holds at least the objects it names. */
const ZJOIN=[['sun','the sun',/^ray$/,'bottom'],['sun','the Gulf',/^ray$/,'right'],['sun','desert ground',/^ray$/,'left'],['cline','the pin and its chip',/^pin leader$/,'bottom'],['sun','desert ground',/^sea breeze$/,'left']];
const ZHOLD={pans:{'the water, its pan and burner':['water pan','water sample','water flame','thermometer in the water'],'the iron nails, their pan and burner':['nails pan','nails sample','nails flame','thermometer in the nails'],'the same heat':['the same heat']},
  cities:{'the axis label':['axis label'],'the °F scale':['tick'],'the °C scale':['tick'],Galveston:['Galveston high','city'],Houston:['Houston high'],'El Paso':['El Paso high'],Amarillo:['Amarillo high'],
    'the water and air summaries':['water summary','air summary'],'the week of water and air':['day'],'the station':[]},
  sameheat:{},benches:{'the metal bench':['metal bench'],'the wooden bench':['wooden bench']},bench:{'the sample, its stand and its thermometer':['sample','thermometer'],'the setup':[]},
  solve:{'the sample, its stand and its thermometer':['sample','thermometer'],'the setup':[]},cline:{'the number line and the four metals':['number line','gold','copper','iron','aluminum'],
    'the sample and its numbers':['sample block','qin'],'the measured value':['measured'],'the pin and its chip':['pin chip']},sun:{'the Gulf':['the Gulf'],'desert ground':['desert ground'],'the sun':['sun','sunlight'],'the moon':['moon']}};
const EDGES=['top','right','bottom','left'];
function outline(t){const b=t.box;if(t.poly)return {P:t.poly,closed:true};
  if(t.pts&&(t.k==='leader'||t.k==='line'))return {P:t.pts,closed:false};
  return {P:[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]],closed:true}}
function past(t,c){const b=t.box,R=16;let m=-Infinity,edge='';const P=t.k==='arrow'&&t.poly?t.poly:t.pts&&t.k!=='object'?t.pts:[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];
  for(const [x,y] of P){const d=[c[1]-y,x-c[2],y-c[3],c[0]-x];d.forEach((v,i)=>{if(v>m){m=v;edge=EDGES[i]}});
    const cx=x<c[0]+R?c[0]+R:x>c[2]-R?c[2]-R:null,cy=y<c[1]+R?c[1]+R:y>c[3]-R?c[3]-R:null;if(cx!=null&&cy!=null){const v=Math.hypot(x-cx,y-cy)-R;if(v>m){m=v;edge='round corner'}}}
  return {m,edge}}
function into(t,c){if(t.k==='arrow'&&t.poly){const P=t.poly,rp=[[c[0],c[1]],[c[2],c[1]],[c[2],c[3]],[c[0],c[3]]],axes=[[1,0],[0,1]];
    for(let k=0;k<P.length;k++){const a=P[k],q=P[(k+1)%P.length],l=Math.hypot(q[0]-a[0],q[1]-a[1])||1;axes.push([-(q[1]-a[1])/l,(q[0]-a[0])/l])}
    return Math.min(...axes.map(([ax,ay])=>{const pr=A=>{const v=A.map(p=>p[0]*ax+p[1]*ay);return [Math.min(...v),Math.max(...v)]};const u=pr(P),w=pr(rp);return Math.min(u[1],w[1])-Math.max(u[0],w[0])}))}
  const b=t.box;return Math.min(Math.min(b[2],c[2])-Math.max(b[0],c[0]),Math.min(b[3],c[3])-Math.max(b[1],c[1]))}
function crossings(t,c){const {P,closed}=outline(t),seg=(p,q,r,s)=>{const d=(a,b,e)=>(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0]);const d1=d(r,s,p),d2=d(r,s,q),d3=d(p,q,r),d4=d(p,q,s);
    return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0))};
  const E={top:[[c[0],c[1]],[c[2],c[1]]],right:[[c[2],c[1]],[c[2],c[3]]],bottom:[[c[0],c[3]],[c[2],c[3]]],left:[[c[0],c[1]],[c[0],c[3]]]},out=new Set();
  const n=closed?P.length:P.length-1;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%P.length];for(const e of EDGES)if(seg(p,q,E[e][0],E[e][1]))out.add(e)}
  return {edges:[...out],inside:P.some(([x,y])=>x>c[0]&&x<c[2]&&y>c[1]&&y<c[3])}}
const N0=s=>String(s==null?'':s).replace(/\u00a0/g,' ');
function zcheck(sim,u,items){const c=u.c,bad=[],nm=t=>`${t.k} "${N0(t.name||t.text||'')}"`;let held=0;
  for(const t of items){if(t.k==='fill')continue;const p=past(t,c);if(p.m<=0){held++;continue}if(into(t,c)<=0)continue;
    const ground=t.k==='line'&&/^ground$/.test(t.name),j=ZJOIN.find(([s,l,re])=>s===sim&&l===u.label&&re.test(t.name||''));
    if(ground)continue;
    if(j){const x=crossings(t,c);if(x.edges.length===1&&x.edges[0]===j[3]&&x.inside)continue;bad.push(`${nm(t)} crosses ${x.edges.join(' and ')||'no edge'} (only the ${j[3]} edge allowed)`);continue}
    bad.push(`${nm(t)} cut: ${p.m.toFixed(1)} px past the ${p.edge} edge, ${into(t,c).toFixed(1)} px inside`)}
  const want=(ZHOLD[sim]||{})[u.label];if(want)for(const w of want)if(!items.some(t=>(N0(t.name)===w||N0(t.text)===w)&&past(t,c).m<=0))bad.push(`"${w}" not held whole`);
  if(!held)bad.push('holds nothing');return bad}
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== no random numbers and no clock in the animations ===== */
  const deckSrc=fs.readFileSync(L.DECK,'utf8'),sims=deckSrc.slice(deckSrc.indexOf('<!-- part: sims-102 start -->'),deckSrc.indexOf('<!-- part: sims-102 end -->')).replace(/\/\*[\s\S]*?\*\//g,'');
  ok(`sims-102: no Math.random, no Date, no performance.now (${sims.length} characters)`,sims.length>1000&&!/Math\.random|Date\.|new Date|performance\.now/.test(sims));
  /* ===== reduced motion, both themes ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL102);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,title:S.el.dataset.title.replace('Bench: ','')}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id],h=document.getElementById(id),me=m.meta(),cs=getComputedStyle(document.documentElement);
    const cx=document.createElement('canvas').getContext('2d'),nm=s=>{cx.fillStyle='#000';cx.fillStyle=s;return cx.fillStyle},T={};
    ['heat','temp','e','elec','chem','ink','muted','card2','card','slide','metal','line'].forEach(k=>T[k]=nm(cs.getPropertyValue('--'+k).trim()));
    return {meta:me,minFont:m.minFont,out:m.outText,units:(m.units()||[]).length,panel:window.__panel102(id),w:h.clientWidth,h:h.clientHeight,T}},[x.i,x.host]);
  const seen={},floors=[],allTexts=[],captions={},roles={},dirs=[];
  for(const theme of ['light','dark']){await page.evaluate(t=>Deck.theme(t),theme);
    for(const r of list){const v=await visit(r),m=v.meta,c=m.cur||{},key=`${theme} ${r.title}`;seen[r.sim+':'+r.stage]=1;
      const R=c.R?[c.R[0]+32,c.R[1]+32]:[v.w,v.h];
      if(theme==='light'){
        ok(`${key}: labels 36 px or more (painter ${v.minFont}), shapes 60 px or more (${c.minShape}), ${v.units} zoom sub-unit(s), no canvas text cut, 12 px inside the panel (${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''}), the layout fits its room (${c.room} ${(c.R||[]).join(' × ')})`,
          v.minFont>=36&&c.minShape>=60&&v.units>=1&&v.out===0&&v.panel.min>=12&&c.fits===true,{panel:v.panel,minShape:c.minShape});
        const G=geometry(c,R[0],R[1]);ok(`${key}: the recorded items (${(c.items||[]).length}): no label meets a label, a chip, an arrow, a line or an edge; every chip beside the drawings; all 12 px inside the panel`,!G.length,G);
        const d=direction(r.sim,r.stage,c);if(d){dirs.push({k:key,...d});ok(`${key}: every heat arrow ${d.want>0?'into':d.want<0?'out of':'(none:'} the sample${d.want===0?' no heat arrow drawn)':''} (${d.dirs.join(', ')||'no arrows'})`,d.ok,d)}
        (c.texts||[]).forEach(t=>allTexts.push({sim:r.sim,t}));captions[r.sim+' '+r.stage]=c.caption||null;
        floors.push({stage:r.title,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room,R:c.R})}
      const C=colors(c,v.T);roles[r.sim]=[...new Set((roles[r.sim]||[]).concat(C.roles))];
      ok(`${key}: the color code in the painter's record (${(c.ops||[]).length} fills and strokes; ${C.roles.join(', ')||'neutral only'})`,!C.bad.length&&(c.ops||[]).length>0,C.bad)}}
  await page.evaluate(()=>Deck.theme('light'));
  /* the zoom parts' clips (ZSPEC above): every part fixed (pad 0), the clip in host px as the runtime computes it */
  const zparts=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];
    return {units:(m.units()||[]).map(u=>({label:u.label,pad:u.pad,c:[u.x,u.y,u.x+u.w,u.y+u.h]})),items:m.meta().cur.items}},[x.i,x.host]);
  const zlog=[];
  for(const r of list){const z=await zparts(r);for(const u of z.units){const bad=u.pad===0?zcheck(r.sim,u,z.items):['not a fixed clip (pad '+u.pad+')'];
    zlog.push({slide:r.title,part:u.label,clip:u.c.map(v=>Math.round(v*10)/10),bad});
    ok(`zoom clip, ${r.title}, "${u.label}" (fixed, ${u.c.map(v=>Math.round(v)).join(',')}): every item whole inside or wholly outside; only ground lines and declared joining objects cross, each its one edge; it holds what it names`,!bad.length,bad)}}
  /* fix round 01a (review 01, finding 1): the gridlines of sameheat and cities; no visible run shorter than 40 px (a stub beside a chip
     reads as a minus sign), and no run ending within 12 px of a chip's edge in its row, nor passing under a chip */
  for(const r of list.filter(x=>x.sim==='sameheat'||x.sim==='cities')){const z=await zparts(r),bad=[];
    const gl=z.items.filter(t=>t.k==='line'&&t.name==='gridline'),ch=z.items.filter(t=>t.k==='chip');
    for(const t of gl){const x0=t.box[0]+1,x1=t.box[2]-1,y=(t.box[1]+t.box[3])/2,len=x1-x0;
      if(len<40-1e-6)bad.push(`run ${Math.round(x0)} to ${Math.round(x1)} at y ${Math.round(y)}: ${len.toFixed(1)} px`);
      for(const c of ch){const [cx0,cy0,cx1,cy1]=c.box;if(y<cy0-6||y>cy1+6)continue;const gap=x1<=cx0?cx0-x1:x0>=cx1?x0-cx1:-1;
        if(gap<12)bad.push(`run ${Math.round(x0)} to ${Math.round(x1)} at y ${Math.round(y)}: ${gap<0?'under':gap.toFixed(1)+' px from'} chip "${N0(c.text)}"`)}}
    ok(`gridlines, ${r.title}: ${gl.length} run(s), each 40 px or more, none ending within 12 px of a chip in its row (the shortest ${gl.length?Math.min(...gl.map(t=>t.box[2]-t.box[0]-2)).toFixed(1)+' px':'none'})`,!bad.length,bad)}
  /* fix round 01a (review 01, findings 3 and 4): slide 18. day: one --ink mixing loop with 150 px or more of shaft, spanning the deep
     layer, its head 10 px or more clear of its own shaft (the last 30 px of shaft, where the head joins it, aside); the brackets 3 px with
     end ticks of 16 px or more, the deep one spanning the layer, the ground's over a top band with its dashed lower edge. factors: the sea
     breeze (arrow and label) 16 px or more clear of the ground's chip, the ground's section and the ground's heat arrow */
  {const gap=(a,b)=>Math.max(a[0]-b[2],b[0]-a[2],a[1]-b[3],b[1]-a[3]);
    const inTri=(p,T)=>{const s=(a,b,c)=>(a[0]-c[0])*(b[1]-c[1])-(b[0]-c[0])*(a[1]-c[1]);const d1=s(p,T[0],T[1]),d2=s(p,T[1],T[2]),d3=s(p,T[2],T[0]);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
    const dSeg=(p,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy||1)));return Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy)};
    const dTri=(p,T)=>inTri(p,T)?0:Math.min(dSeg(p,T[0],T[1]),dSeg(p,T[1],T[2]),dSeg(p,T[2],T[0]));
    const day=list.find(x=>x.sim==='sun'&&x.stage==='day'),fac=list.find(x=>x.sim==='sun'&&x.stage==='factors');
    {const z=await zparts(day),it=z.items,S=(it.find(t=>t.name==='water surface')||{pts:[[0,0]]}).pts[0][1],wr=it.filter(t=>t.name==='ray in the water'),deepY=wr.length?wr[0].pts[1][1]:NaN;
      const lp=it.filter(t=>t.k==='arrow'&&t.curved),L0=lp[0]||{},cv=L0.curve||[],cum=[0];for(let i=1;i<cv.length;i++)cum.push(cum[i-1]+Math.hypot(cv[i][0]-cv[i-1][0],cv[i][1]-cv[i-1][1]));
      const far=cv.filter((p,i)=>cum[i]<=cum[cum.length-1]-30),clr=far.length&&L0.hd?Math.min(...far.map(p=>dTri(p,L0.hd)))-(L0.w||0)/2:-1;
      const span=L0.box?[L0.box[1],L0.box[3]]:[0,0];
      ok(`sun day: one --ink mixing loop (${lp.length} curved arrow(s); role ${L0.r||L0.role}), shaft ${L0.path} px (150 or more), head ${(L0.head||[]).join(' × ')} px, ${clr.toFixed(1)} px clear of its own shaft (10 or more), spanning the deep layer (the loop ${Math.round(span[0]-S)} to ${Math.round(span[1]-S)} px below the surface; the layer to ${Math.round(deepY-S)})`,
        lp.length===1&&(L0.r||L0.role)==='ink'&&L0.path>=150&&(L0.head||[])[0]>=60&&clr>=10&&span[0]-S<=30&&deepY-span[1]<=20&&span[1]<=deepY+4,{path:L0.path,clr,span,S,deepY});
      const bk=n=>it.find(t=>t.k==='bracket'&&t.name===n)||{},bd=bk('a deep layer'),bt=bk('the top few inches'),band=it.find(t=>t.name==='top band');
      ok(`sun day: the deep-layer bracket ${bd.lw} px, ticks ${bd.tick} px, solid ${!bd.dash}, spanning ${bd.span&&bd.span.map(v=>Math.round(v-S)).join(' to ')} px below the surface (the layer to ${Math.round(deepY-S)})`,
        bd.lw>=3&&bd.tick>=16&&bd.span&&bd.span[0]-S<=12&&Math.abs(bd.span[1]-deepY)<=2,bd);
      ok(`sun day: the ground's bracket ${bt.lw} px, ticks ${bt.tick} px, over a top band ${bt.span&&bt.span.map(v=>Math.round(v-S)).join(' to ')} px below the surface, the band's lower edge a dashed line (${band?'at '+Math.round(band.pts[0][1]-S)+' px, dashed '+band.dash:'none'})`,
        bt.lw>=3&&bt.tick>=16&&bt.span&&bt.span[0]-S<=10&&bt.span[1]-bt.span[0]>=40&&band&&band.dash&&Math.abs(band.pts[0][1]-bt.span[1])<=8,{bt,band})}
    {const z=await zparts(fac),it=z.items,ba=it.find(t=>t.k==='arrow'&&t.name==='sea breeze'),bl=it.find(t=>t.name==='breeze'),ch=it.find(t=>t.k==='chip'&&t.name==='the ground cools'),
      sec=it.find(t=>t.name==='desert ground'&&t.k!=='label'),ha=it.find(t=>t.k==='arrow'&&t.name==='heat from the ground'),nb=[];
      for(const [a,an] of [[ba,'the breeze arrow'],[bl,'its label']])for(const [b,bn] of [[ch,'the chip "cools quickly"'],[sec,"the ground's section"],[ha,"the ground's heat arrow"]]){
        if(!a||!b){nb.push(`${an} or ${bn} missing`);continue}const d=gap(a.box,b.box);if(d<16)nb.push(`${an} ${d.toFixed(1)} px from ${bn}`)}
      const ds=[ba,bl].filter(Boolean).flatMap(a=>[ch,sec,ha].filter(Boolean).map(b=>gap(a.box,b.box)));
      ok(`sun factors: the sea breeze (arrow and label) 16 px or more clear of the ground's chip, section and heat arrow (the least ${ds.length?Math.min(...ds).toFixed(1):'?'} px)`,!nb.length,nb)}}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* bench slide 8: the arrow widths 16,736 : 33,472 : 3,588 (±2%) */
  {const w=['warm','mass','al'].map(s=>((metas['bench:'+s].cur||{}).arrows||[])[0]),q=[F.BENCH.warm,F.BENCH.mass,F.BENCH.al];
    const okw=w.every(Boolean)&&w.every((a,i)=>near(a.w/w[1].w,q[i]/q[1],.02*q[i]/q[1]));
    ok(`bench slide 8: the arrow widths ${w.map(a=>a&&a.w).join(' : ')} px for ${q.join(' : ')} J (in proportion, ±2%)`,okw,w.map(a=>a&&a.w))}
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values)`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* the page's own data and arithmetic, run in the page, against facts.js and the animations' meta() */
  const pg=await browser.newPage();await pg.goto('file://'+F.PAGE);await pg.waitForFunction(()=>window.U2&&U2.U10&&U2.thermo&&U2.U10.PIER);
  const PD=await pg.evaluate(()=>{const S=U2.U10.SPEC,T=U2.thermo;return {spec:Object.fromEntries(['water','ethanol','air','aluminum','iron','copper','gold'].map(k=>[k,S[k].c])),
    normals:U2.U10.NORMALS.map(n=>({k:n.k,name:n.name,hi:n.max,lo:n.min,range:n.range,set:n.note})),pier:{days:U2.U10.PIER.days,water:U2.U10.PIER.water,air:U2.U10.PIER.air},
    q:[T.q(200,4.184,20),T.q(400,4.184,20),T.q(200,0.897,20),T.q(50.0,4.184,10.0),T.q(800,4.184,64),T.q(250.0,4.184,-40.0),T.q(502,0.449,225.0)],
    c:[T.cFrom(6640,348,43.6-22.4),T.cFrom(897,100.0,10.0),T.cFrom(1430,217,39.1-24.5)],dT:[...['water','ethanol','aluminum','iron','copper','gold'].map(k=>T.dTFrom(1000,100,S[k].c)),T.dTFrom(250.0,50.0,0.129)],m:[T.mFrom(10000,4.184,5.0),T.mFrom(770,0.385,10.0)]}});await pg.close();
  const mine={q:[F.BENCH.warm,F.BENCH.mass,F.BENCH.al,F.R4.q,F.WE.we1,F.WE.we2,F.WE.we3],c:[F.WE.we4,F.R6,F.WE.we5],dT:[...F.SH.map(s=>s.dT),F.WE.we8],m:[F.WE.we9,F.R8.m]};
  const agreeT=['q','c','dT','m'].every(k=>PD[k].every((v,i)=>near(v,mine[k][i],1e-9*Math.max(1,Math.abs(v)))));
  const metaQ=near(metas['bench:warm'].q,PD.q[0],1e-9)&&near(metas['bench:mass'].q,PD.q[1],1e-9)&&near(metas['bench:al'].q,PD.q[2],1e-9)&&near(metas['bench:r4/ans'].q,PD.q[3],1e-9)&&
    near(metas['bench:ido/ans'].q,PD.q[4],1e-6)&&near(metas['bench:wedo/ans'].q,PD.q[5],1e-6)&&near(metas['bench:youdo/ans'].q,PD.q[6],1e-6)&&eq(metas['sameheat:rise'].dT.map(v=>+v.toFixed(9)),PD.dT.slice(0,6).map(v=>+v.toFixed(9)));
  ok(`the page's U2.U10 data agree (SPEC ${Object.entries(PD.spec).map(([k,v])=>k+' '+v).join(', ')}; NORMALS ${PD.normals.map(n=>n.name+' '+n.lo+' to '+n.hi).join(', ')}; PIER 7 days of water and air)`,
    eq(PD.spec,F.SHEET.spec)&&eq(PD.normals,F.PAGE_NORMALS)&&eq(PD.pier,F.SHEET.pier),PD);
  ok(`the page's U2.thermo arithmetic agrees with facts.js and the animations' meta() (q ×7, cFrom ×3, dTFrom ×7, mFrom ×2)`,agreeT&&metaQ,{PD,mine});
  /* every canvas text 14 words or fewer (numbers counted), no ellipsis */
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:F.words(x.t)}));
  ok(`every canvas text 14 words or fewer, numbers counted, no ellipsis (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14&&!F.NO_MARKS.test(u.t)),uniq.filter(u=>u.words>14));
  /* each stage's reduced-motion picture is fixed (the same at 600 and 1,500 ms) */
  let fixed=0;for(const r of list){await page.evaluate(i=>Deck.go(i,0),r.i);await L.wait(page,600);const a=await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),r.host);
    await L.wait(page,900);const b=await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),r.host);if(a===b)fixed++}
  ok(`reduced motion: every stage's picture is its end state, fixed (${fixed} of ${list.length} the same at 600 and 1,500 ms)`,fixed===list.length);
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide'));
      const o={panel:hex(Deck.mix(card,slide,.5)),card,slide};['card2','ink','muted','heat','temp','metal','line'].forEach(k=>o[k]=hex(v(k)));
      o.metalMix=hex(Deck.mix(o.card2,o.metal,.35));o.water=hex(Deck.mix(o.card2,o.metal,.14));o.shade=hex(Deck.mix(card,o.metal,.07));o.grid=hex(Deck.mix(o.line,o.ink,.45));o.coffee=hex(Deck.mix(o.card2,o.ink,.18));
      o.temp35=hex(Deck.mix(o.card2,o.temp,.35));return o},th);
    const T=CT[th+' text']={};['ink','muted'].forEach(k=>{T[k+' labels on the panel']=contrast(c[k],c.panel)});['temp','ink'].forEach(k=>{T[k+' chip text on --card2']=contrast(c[k],c.card2)});
    T['ink names on the metal tiles ("aluminum", "iron")']=contrast(c.ink,c.metalMix);T['ink labels on the shade (benches)']=contrast(c.ink,c.shade);T['ink labels on the water (sun)']=contrast(c.ink,c.water);
    T['muted captions on the panel']=contrast(c.muted,c.panel);T['muted captions on the shade']=contrast(c.muted,c.shade);
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];ok(`${th} theme: canvas text 4.5:1 or more (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S=CT[th+' shapes']={'heat arrows on the panel':contrast(c.heat,c.panel),'heat arrows on the water':contrast(c.heat,c.water),'heat arrows on the metal mix':contrast(c.heat,c.metalMix),
      'heat arrows on --card2 (the wooden bench)':contrast(c.heat,c.card2),'heat arrows on the shade':contrast(c.heat,c.shade),'temp outlines on the panel (bars, thermometers)':contrast(c.temp,c.panel),
      'temp outlines on --card2 (chips, air bars)':contrast(c.temp,c.card2),'temp thermometer on the water':contrast(c.temp,c.water),'temp thermometer on the metal mix':contrast(c.temp,c.metalMix),
      'temp thermometer on the coffee':contrast(c.temp,c.coffee),'ink outlines, rays and the pin on the panel':contrast(c.ink,c.panel),'ink outlines on --card2':contrast(c.ink,c.card2),
      'ink on the metal mix':contrast(c.ink,c.metalMix),'muted moon on the panel':contrast(c.muted,c.panel),'gridlines (--line 45% toward --ink) on the panel':contrast(c.grid,c.panel)};
    const sl=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];ok(`${th} theme: arrows, bars, outlines, rays and gridlines 3:1 or more (lowest ${sl[0]} ${sl[1].toFixed(2)}:1)`,sl[1]>=3,S);
    CT[th+' fills (reported, carried by an outline)']={'35% --temp fill on the panel':contrast(c.temp35,c.panel),'the --temp outline on its own 35% fill (the outline carries the bar on the panel)':contrast(c.temp,c.temp35),'--card2 objects on the panel':contrast(c.card2,c.panel),'the metal mix on the panel':contrast(c.metalMix,c.panel),
      'the water on --card2':contrast(c.water,c.card2),'the shade on the panel':contrast(c.shade,c.panel)};CT[th+' colors']=c}
  await page.evaluate(()=>Deck.theme('light'));
  const endRM={};for(const r of list){const v=await visit(r);endRM[r.sim+':'+r.stage+':'+r.i]=v.meta.cur}
  await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  const cur=id=>cp.evaluate(id=>{const m=Deck.sims[id],c=m.meta().cur;return c?{items:c.items,texts:c.texts,k:c.k,stage:c.stage}:null},id);
  const key=x=>x.k+'|'+x.role+'|'+(x.name||(x.k==='chip'||x.k==='label'||x.k==='caption'?'':x.text||''));
  function disp(a,b){if(!a||!b)return {d:Infinity,txt:true,added:0};const A={},B={};a.items.forEach(x=>{(A[key(x)]=A[key(x)]||[]).push(x)});b.items.forEach(x=>{(B[key(x)]=B[key(x)]||[]).push(x)});
    let d=0,added=0;for(const k in B){const pa=A[k]||[];B[k].forEach((x,i)=>{const y=pa[i];if(!y){added++;return}if(x.text!=null&&x.text!==y.text)return;d=Math.max(d,...x.box.map((v,j)=>Math.abs(v-y.box[j])))})}
    const ta=a.items.filter(x=>x.text!=null).map(x=>x.text).join('|'),tb=b.items.filter(x=>x.text!=null).map(x=>x.text).join('|');return {d,txt:ta!==tb,added}}
  const sameEnd=(a,b)=>{const D=disp(a,b),E=disp(b,a);return D.d<=.6&&!D.txt&&!D.added&&!E.added};
  const glides=[];
  for(const [sim,from,to,dur] of F.MOVES){const x=first(sim,to),hid=F.COVERED.some(c=>c[0]===sim&&c[1]===from&&c[2]===to);
    await cp.evaluate(([i,id,f])=>{Deck.go(i,0);Deck.sims[id].set(f,true)},[x.i,x.host,from]);await cp.clock.runFor(400);const c0=await cur(x.host);
    await cp.evaluate(([id,t])=>Deck.sims[id].set(t),[x.host,to]);await cp.clock.runFor(150);const c150=await cur(x.host);
    const hits=[];let tnow=150;for(const q of [.25,.5,.75]){const t=Math.round(q*dur);if(t>tnow){await cp.clock.runFor(t-tnow);tnow=t}const o=await overlap(cp);hits.push(o.hits.length);if(o.hits.length)hits.push(o.hits.map(h=>h.a+' ∩ '+h.b).slice(0,3))}
    await cp.clock.runFor(dur+300-tnow);const cE=await cur(x.host);const d=disp(c0,c150),eRM=endRM[sim+':'+to+':'+x.i],end=sameEnd(cE,eRM);
    glides.push({sim,from,to,dur,d150:d.d,txt150:d.txt,covered:hid,hits,end});
    ok(`${sim} ${from} → ${to} (${dur} ms${hid?', pressed while a card covers the picture':''}): at rest at 150 ms (${d.d.toFixed(2)} px moved, 3 or less${d.txt?', a text changed':''}); overlaps at a quarter, half and three quarters ${hits.filter(h=>typeof h==='number').join(', ')}; it ends at the reduced-motion end state (${end})`,
      d.d<=3&&!d.txt&&hits.filter(h=>typeof h==='number').every(h=>h===0)&&end,{d,hits})}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of plan section 4 has a scratch slide (46 stages: pans 3, cities 4, sameheat 5, benches 2, bench 14, cline 8, solve 6, sun 4; ${list.length} slides)`,stages.length===46&&F.STAGES.length===46&&
    Object.entries(F.ORDER).every(([s,v])=>v.every(t=>seen[s+':'+t])),{slides:list.length,stages:stages.length});
  ok(`no live stage (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')||'none'})`,Object.values(metas).every(m=>m.live===false));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-102.json',{res,floors,glides,contrast:CT,captions,arithmetic:AR,page:PD,texts:uniq,roles,zoomClips:zlog,dirs});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  Object.entries(roles).forEach(([k,v])=>console.log(`  roles ${k}: ${v.join(', ')}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 10.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
