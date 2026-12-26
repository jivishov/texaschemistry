// Lesson 3.3 bench check (brief 02, P1 item 2): opens the scratch deck (build.py 3 3 --scratch), visits every stage of the eight animations
// (41 stages: comb 2, water 8, share 5, graph 4, ptable 5, atom 7, ions 5, halo 5) and asserts: every meta() fact of plan section 4,
// recomputed independently in facts.js from the readings (every electronegativity with the reading's digits, ionization energy, radius,
// observation word, tube result, proton, inner-electron and outer-level count; the computed values of plan section 10 item 3); the graph
// (every point at its value on the axis scale and at an integer Z, the gaps exactly the nulls, no segment across a gap, the halogen maxima
// and group 1 minima); the table (every cell's place, every ramp weight linear, every symbol 4.5 : 1 on its fill in both themes, the
// no-value cells exactly the nulls: 23 for electronegativity); the geometry of plan section 10 item 4 (comb, water, share, graph, atom,
// ions, halo; and, brief 03b, every ions chip 4 px or more clear of every ring and electron disc); the Forbidden list of plan section 10
// item 3 on the prediction stages; labels 36 px, shapes 60 px, the 12 px panel margin,
// a zoom sub-unit, no canvas text cut, the layout fitting its room; every stage change with motion on measured and the layout audit's
// overlap check at six moments of it, every tween 1,000 ms or less, the three plays 900 ms; every stage opening at rest (the same picture
// at 150 ms, 1,100 ms and 3 s after the press that enters its slide, the stage's own; the moving stages comb near, atom lose1 and atom
// gain1 among them); zoom crops whole (each unit's crop holds its declared box, and every chip whole or not at all) in both themes at
// 1920 × 1080 and 1366 × 768; the colors of plan section 3 (--eng: text 4.5 : 1 on the panel, --card, --card2, --slide and its .86
// tint, marks 3 : 1, hue 15° or more from every Unit 3 hue; --h2o 3 : 1 or more from --an; --glass, --comb and --metal marks 3 : 1) in
// both themes; no ellipsis, no reactivity number and no "want", "wants" or "darker" on any canvas; no console errors. No live stage.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/3-3/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
const toHex=s=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s);return m?'#'+[m[1],m[2],m[3]].map(v=>(+v).toString(16).padStart(2,'0')).join(''):s};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL33);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel33(id)}},[x.i,x.host]);
  const seen={},floors=[],allTexts=[],metas={};
  for(const r of list){const v=await visit(r),m=v.meta,key=r.title.replace('Bench: ','');seen[r.sim+':'+r.stage]=1;if(!metas[r.sim+':'+r.stage])metas[r.sim+':'+r.stage]=m;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room} ${m.R?m.R.join(' × '):''})`,m.fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    /* the stage's facts (facts.js STAGES; chem.js asserts the same on the deck), in every room the bench gives it */
    const q=F.STAGES.filter(s=>s[0]===r.sim&&s[1]===r.stage);ok(`${key}: a stage of plan section 4`,q.length===1);q.forEach(([a,b,fn])=>{let out;try{out=fn(m)}catch(e){out=[`${a} ${b}: the facts (${e.message})`,false,{}]}const [n,p,i]=out;ok(n,p,i)});
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* cross-stage geometry: HF's offset larger than HCl's (plan section 10 item 4) */
  const fx=k=>(metas[k]||{}).facts||{},tx=k=>(metas[k]||{}).texts||[];
  ok(`share: the pair's offset from halfway for HF (${fx('share:pull').offset} px) larger than for HCl (${fx('share:hcl').offset} px), both toward the higher value`,fx('share:pull').offset>fx('share:hcl').offset&&fx('share:hcl').offset>0);
  /* the Forbidden list of plan section 10 item 3: no outcome on a stage a prediction stands on */
  const NO=[['comb:far','no clinging bit',()=>(fx('comb:far').bits||[]).every(b=>b.state==='rests')&&fx('comb:far').bits.length===9],
    ['water:li','no cesium',()=>eq((fx('water:li').beakers||[]).map(b=>b.sym),['Li'])&&!tx('water:li').some(t=>/cesium|explodes/.test(t))],
    ['water:g1a','no potassium',()=>!(fx('water:g1a').beakers||[]).some(b=>b.z===19)&&!tx('water:g1a').some(t=>/potassium|lilac/.test(t))],
    ['share:pair','the pair at halfway, no values',()=>fx('share:pair').pairX===fx('share:pair').halfway&&!fx('share:pair').values&&!tx('share:pair').some(t=>/\d\.\d/.test(t))],
    ['graph:e17','no point past Z 17',()=>Math.max(...(fx('graph:e17').points||[]).map(p=>p.z))===17],
    ['graph:ehal','no values',()=>!tx('graph:ehal').some(t=>/\d\.\d/.test(t))],['graph:eg1','no values',()=>!tx('graph:eg1').some(t=>/\d\.\d/.test(t))],
    ['ptable:encolor','no ionization energy or radius ramp',()=>fx('ptable:encolor').ramp==='n'&&!tx('ptable:encolor').some(t=>/kJ|pm|NIST|Cordero/.test(t))],
    ['atom:enLF','no arrows, no values',()=>!fx('atom:enLF').arrows&&!tx('atom:enLF').some(t=>/\d\.\d|protons/.test(t))],
    ['atom:lose0','no energy chips, no ions',()=>!tx('atom:lose0').some(t=>/kJ|\^\+|⁺|e⁻/.test(t))&&(fx('atom:lose0').models||[]).every(M=>M.outerCircle)],
    ['ions:mg1','no second bar',()=>!(fx('ions:mg1').bars||[]).some(b=>b.which==='second')&&!tx('ions:mg1').some(t=>/1451|second/.test(t))],
    ['ions:sum','no na2 (no level 2 electron, no 4562)',()=>!fx('ions:sum').ringed&&!tx('ions:sum').some(t=>/4562|level 2/.test(t))],
    ['halo:before','no mixed color',()=>(fx('halo:before').tubes||[]).every(t=>t.color==='colorless')&&!tx('halo:before').some(t=>/forms|no reaction|yellow-orange|brown/.test(t))],
    ['halo:cl','no row 2 or 3 result',()=>(fx('halo:cl').tubes||[]).filter(t=>t.row>0).every(t=>t.color==='colorless')&&!tx('halo:cl').some(t=>/no reaction/.test(t))],
    ['atom:gain0','no distance chips',()=>!tx('atom:gain0').some(t=>/pm|⁻|\^−/.test(t))]];
  NO.forEach(([k,what,fn])=>{let p=false;try{p=fn()}catch(e){p=false}ok(`${k}: ${what}`,p,{texts:tx(k)})});
  /* the shared pair's chip on atom enLF, enLF2 and enCI (review 02, plan call 24): the chip and its two leaders overlap no other mark the
     painter recorded (every label, every chip and its text, every electron, nucleus and outer circle; the rings and the pull arrows lie
     inside the outer circles, and the pull arrows are tested from meta() too). The chip: no label or chip box within 8 px, no disc reaching
     into it (8 px). Each leader: 4 px or more from every label and chip box, 2 px or more outside every disc (its own pair disc
     included), 2 px or more beyond half the width of every pull arrow, and apart from the other leader; the chip's own box and text,
     which the leaders start 4 px under, are not tested against them */
  for(const st of ['enLF','enLF2','enCI']){const x=list.find(r=>r.sim==='atom'&&r.stage===st);
    const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const h=document.getElementById(id),B=h.__boxes,m=Deck.sims[id].meta();
      return {sp:m.facts&&m.facts.sharedPair,pulls:m.facts&&m.facts.pulls||{},labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.slice(1).map(s=>({k:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null}))}},[x.i,x.host]);
    const sp=v.sp,bad=[];let gap=Infinity,lgap=Infinity;
    if(!sp){ok(`atom ${st}: the "shared pair" chip and its leaders overlap no other mark (no chip in meta())`,false);continue}
    const [bx0,by0,bx1,by1]=sp.box,box={x0:bx0,y0:by0,x1:bx1,y1:by1},inB=(b,t)=>b.x0>=box.x0-t&&b.x1<=box.x1+t&&b.y0>=box.y0-t&&b.y1<=box.y1+t;
    const bgap=(a,b)=>Math.max(a.x0-b.x1,b.x0-a.x1,a.y0-b.y1,b.y0-a.y1),dDisc=(b,d)=>Math.hypot(Math.max(b.x0,Math.min(d.cx,b.x1))-d.cx,Math.max(b.y0,Math.min(d.cy,b.y1))-d.cy);
    const segPt=(a,b,p)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])};
    const cross=(p,q,r,s)=>{const o=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));return o(p,q,r)!==o(p,q,s)&&o(r,s,p)!==o(r,s,q)};
    const segSeg=(p,q,r,s)=>cross(p,q,r,s)?0:Math.min(segPt(p,q,r),segPt(p,q,s),segPt(r,s,p),segPt(r,s,q));
    const segBox=(a,b,B)=>{if(a[0]>=B.x0&&a[0]<=B.x1&&a[1]>=B.y0&&a[1]<=B.y1)return 0;const C=[[B.x0,B.y0],[B.x1,B.y0],[B.x1,B.y1],[B.x0,B.y1]];return Math.min(...C.map((c,j)=>segSeg(a,b,c,C[(j+1)%4])))};
    /* the chip's own marks: its rrect and its text, both inside its box */
    const own=b=>inB(b,1.5);
    v.labels.filter(l=>!(own(l)&&l.t==='shared pair')).forEach(l=>{const g_=bgap(box,l);gap=Math.min(gap,g_);if(g_<8)bad.push(`chip within ${g_.toFixed(1)} px of label "${l.t}"`)});
    v.shapes.filter(s=>!own(s)).forEach(s=>{const g_=s.disc?dDisc(box,s.disc)-s.disc.r:bgap(box,s);gap=Math.min(gap,g_);if(g_<8)bad.push(`chip within ${g_.toFixed(1)} px of ${s.k} [${[s.x0,s.y0,s.x1,s.y1].map(Math.round)}]`)});
    sp.leaders.forEach((l,i)=>{const a=l.from,b=l.to;
      v.labels.filter(L_=>!own(L_)).forEach(L_=>{const g_=segBox(a,b,L_);lgap=Math.min(lgap,g_);if(g_<4)bad.push(`${l.atom} leader within ${g_.toFixed(1)} px of label "${L_.t}"`)});
      v.shapes.filter(s=>!own(s)).forEach(s=>{const g_=s.disc?segPt(a,b,[s.disc.cx,s.disc.cy])-s.disc.r:segBox(a,b,s);lgap=Math.min(lgap,g_);if(g_<(s.disc?2:4))bad.push(`${l.atom} leader within ${g_.toFixed(1)} px of ${s.k} [${[s.x0,s.y0,s.x1,s.y1].map(Math.round)}]`)});
      Object.entries(v.pulls).forEach(([k,p])=>{const g_=segSeg(a,b,p.from,p.to)-p.lw/2;lgap=Math.min(lgap,g_);if(g_<2)bad.push(`${l.atom} leader within ${g_.toFixed(1)} px of ${k}'s pull arrow`)});
      sp.leaders.forEach((o,j)=>{if(j>i&&segSeg(a,b,o.from,o.to)<4)bad.push('the two leaders meet')})});
    ok(`atom ${st}: the "shared pair" chip [${sp.box.map(Math.round).join(', ')}] and its leaders (${sp.leaders.map(l=>l.atom+' ('+l.from.map(Math.round)+') to ('+l.to.map(Math.round)+')').join(', ')}) overlap no other mark: ${v.labels.length} labels, ${v.shapes.length} shapes${Object.keys(v.pulls).length?', '+Object.keys(v.pulls).length+' pull arrows':''}; the chip's closest mark ${gap.toFixed(1)} px, a leader's ${lgap.toFixed(1)} px`,!bad.length,bad)}
  /* ions' chips and discs (brief 03b): on every ions stage each chip (an rrect the painter recorded that holds a label, at most 420 × 170
     px: the count chips, the value chips and na2's "level 2: close in") clears the edge of every ring and electron (every recorded disc
     but the nuclei, which the count chips sit beside on the level 1 ring) by 4 px or more: the distance from the disc's centre to the
     nearest point of the box, less its radius (the stroke included); a centre inside the box counts as minus the radius. On na2 the
     chip "level 2: close in" and the --accent ring around sodium's level 2 electron (r 29 with the stroke) must both be found. */
  for(const x of list.filter(r=>r.sim==='ions')){
    const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const B=document.getElementById(id).__boxes,m=Deck.sims[id].meta();
      return {atoms:((m.facts&&m.facts.atoms)||[]).map(a=>[a.cx,a.cy]),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.map(s=>({k:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null}))}},[x.i,x.host]);
    const inB=(b,c)=>b.x0>=c.x0-1&&b.x1<=c.x1+1&&b.y0>=c.y0-1&&b.y1<=c.y1+1,nuc=d=>v.atoms.some(([ax,ay])=>Math.abs(d.cx-ax)<1&&Math.abs(d.cy-ay)<1);
    const chips=v.shapes.filter(s=>s.k==='rrect'&&s.x1-s.x0<=420&&s.y1-s.y0<=170&&v.labels.some(l=>inB(l,s))).map(c=>Object.assign(c,{t:v.labels.filter(l=>inB(l,c)).map(l=>l.t).join(' ')}));
    const discs=v.shapes.filter(s=>s.disc&&!nuc(s.disc)).map(s=>s.disc),bad=[],near=[];
    chips.forEach(c=>{let lo=Infinity,at='';discs.forEach(d=>{const inside=d.cx>=c.x0&&d.cx<=c.x1&&d.cy>=c.y0&&d.cy<=c.y1,
        g_=inside?-d.r:Math.hypot(Math.max(c.x0,Math.min(d.cx,c.x1))-d.cx,Math.max(c.y0,Math.min(d.cy,c.y1))-d.cy)-d.r;
        if(g_<lo){lo=g_;at=`r ${+d.r.toFixed(1)} at (${d.cx.toFixed(1)}, ${d.cy.toFixed(1)})`}
        if(g_<4)bad.push(`"${c.t}" [${[c.x0,c.y0,c.x1,c.y1].map(q=>+q.toFixed(1)).join(', ')}] ${g_.toFixed(2)} px from the edge of the disc r ${+d.r.toFixed(1)} at (${d.cx.toFixed(1)}, ${d.cy.toFixed(1)})`)});
      near.push(`"${c.t}" ${lo===Infinity?'no disc':lo.toFixed(2)+' px ('+at+')'}`)});
    if(x.stage==='na2'){if(!chips.some(c=>c.t==='level 2: close in'))bad.push('no "level 2: close in" chip');if(!discs.some(d=>Math.abs(d.r-29)<.6))bad.push('no ring of r 29')}
    ok(`ions ${x.stage}: every chip clears every ring and electron disc by 4 px or more (${chips.length} chips, ${discs.length} discs; closest: ${near.join('; ')})`,chips.length>0&&!bad.length,bad)}
  /* share's two dashed lines (brief 03 item 1): the halfway guide on every stage and the "shared pair" leader on pair and pull are
     stroked with the dash [8,7]. Every stroke on the stage's own canvas is recorded with its path (moveTo, lineTo) and
     ctx.getLineDash() at the moment of the stroke; the line from facts.dashes' "from" to "to" (within 1 px) must be among them, with
     that dash. The leader must be absent on values, diff and hcl. The bond line, solid, is the control: it must stroke with no dash. */
  await page.evaluate(()=>{const P=CanvasRenderingContext2D.prototype;if(P.__rec33)return;P.__rec33=1;const mt=P.moveTo,lt=P.lineTo,bp=P.beginPath,sk=P.stroke;
    P.beginPath=function(){this.__path=[];return bp.apply(this,arguments)};
    P.moveTo=function(x,y){(this.__path=this.__path||[]).push([x,y,'M']);return mt.apply(this,arguments)};
    P.lineTo=function(x,y){(this.__path=this.__path||[]).push([x,y,'L']);return lt.apply(this,arguments)};
    P.stroke=function(){const c=this.canvas;if(c&&c.__strokes)c.__strokes.push({path:(this.__path||[]).slice(),dash:this.getLineDash()});return sk.apply(this,arguments)}});
  for(const st of ['pair','pull','values','diff','hcl']){const x=list.find(r=>r.sim==='share'&&r.stage===st);
    if(!x){ok(`share ${st}: the halfway guide and the "shared pair" leader dashed (no bench slide)`,false);continue}
    await page.evaluate(([i,id])=>{Deck.go(i?0:1,0);const c=document.querySelector('#'+id+' canvas');c.__strokes=[];Deck.go(i,0)},[x.i,x.host]);await page.waitForTimeout(400);
    const v=await page.evaluate(id=>{const c=document.querySelector('#'+id+' canvas'),m=Deck.sims[id].meta(),S=c.__strokes||[];delete c.__strokes;return {d:m.facts&&m.facts.dashes,S,nuclei:m.facts&&m.facts.nuclei,y:m.facts&&m.facts.y}},x.host);
    const near1=(p,q)=>Math.abs(p[0]-q[0])<=1&&Math.abs(p[1]-q[1])<=1,eqD=(a,b)=>a.length===b.length&&a.every((u,j)=>Math.abs(u-b[j])<1e-9);
    const find=L=>v.S.filter(s=>s.path.length===2&&near1(s.path[0],L.from)&&near1(s.path[1],L.to));
    const lines=[['guide',true],['leader',st==='pair'||st==='pull']],bad=[],seen=[];
    if(!v.d||!v.d.guide)bad.push('no facts.dashes');
    else lines.forEach(([k,want])=>{const L=v.d[k];if(!want){if(L)bad.push(k+' on '+st);return}
      if(!L){bad.push('no '+k+' in facts.dashes');return}const hit=find(L);seen.push(`${k} (${L.from.map(Math.round)}) to (${L.to.map(Math.round)}) stroked ${hit.length}× with [${hit.map(h=>h.dash.join(',')).join('; ')}]`);
      if(!hit.length||!hit.every(h=>eqD(h.dash,[8,7])))bad.push(k+' not stroked with [8,7]: '+JSON.stringify(hit.map(h=>h.dash)))});
    const bond=v.nuclei?v.S.filter(s=>s.path.length===2&&Math.abs(s.path[0][1]-v.y)<=1&&Math.abs(s.path[1][1]-v.y)<=1&&near1(s.path[0],[v.nuclei[0]+16,v.y])):[];
    if(!bond.length||!bond.every(b=>b.dash.length===0))bad.push('the control (the bond line) '+JSON.stringify(bond.map(b=>b.dash)));
    ok(`share ${st}: ${seen.join('; ')}; ${v.S.length} strokes recorded, the bond line solid (${bond.length}×, the control)${st==='pair'||st==='pull'?'':'; no leader on this stage'}`,!bad.length,bad)}
  /* the arithmetic of the lesson sheet's printed values, recomputed in facts.js; the readings' own pos() and levels() */
  ok(`every computed value of plan section 10 item 3 equals facts.js (${F.ARITH.length}: ${F.ARITH.map(a=>a[2]).join('; ')})`,F.ARITH.every(a=>String(a[1])===String(a[2])),F.ARITH.filter(a=>String(a[1])!==String(a[2])));
  ok(`the RSC layout worked in facts.js equals the 3.3 reading's pos() for all ${F.CELLS.length} elements; the shells worked from period and group equal the 3.2 reading's levels() for every main-group element of Z 1 to 56 (${F.RDIFF.length} and ${F.LDIFF.length} disagreements); 95 electronegativities, the nulls ${F.NULL_EN.length}`,F.CELLS.length===118&&!F.RDIFF.length&&!F.LDIFF.length&&F.NULL_EN.length===23,{r:F.RDIFF,l:F.LDIFF});
  const badT=allTexts.filter(x=>/…|\.\.\./.test(x.t)),badW=allTexts.filter(x=>/\bwants?\b|\bdarker\b/i.test(x.t)),badR=allTexts.filter(x=>/reactiv/i.test(x.t)&&/\d/.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis, "want", "wants" or "darker", or a reactivity number (${allTexts.length} texts)`,!badT.length&&!badW.length&&!badR.length&&allTexts.length>300,{badT,badW,badR});
  /* the colors: both themes */
  const CT={};
  for(const th of ['light','dark']){await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th)},th);
    const c=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const tok=n=>hex(v(n));const card=tok('card'),slide=tok('slide'),panel=hex(Deck.mix(card,slide,.5));
      const T={};['eng','rad','ien','ink','muted','e','an','warm','accent','ok','bad','cat','line','card2','h2o','glass','comb','paper','metal','lilac','clw','brw','iw'].forEach(n=>T[n]=tok(n));
      const cats=['s','p','d','f','metal','nonmetal','metalloid','unknown','alkali','alkaline','transition','halogen','noble','other','hydrogen'].map(k=>[k,tok('c-'+k)]);
      return {card,slide,panel,T,cats,tint:{eng:hex(Deck.mix(T.eng,card,.86)),rad:hex(Deck.mix(T.rad,card,.86)),ien:hex(Deck.mix(T.ien,card,.86)),e:hex(Deck.mix(T.e,card,.86)),an:hex(Deck.mix(T.an,card,.86)),muted:hex(Deck.mix(T.muted,card,.86)),
        bright:hex(Deck.mix(T.muted,card,.7)),ien2:hex(Deck.mix(T.ien,card,.55)),metalF:hex(Deck.mix(T.metal,card,.5)),salt:hex(Deck.mix(T.h2o,card,.5))}}});
    const T=c.T,hx=n=>F.hue(T[n]);CT[th]={tokens:T};
    /* the gates of plan section 3 for --eng */
    {const k='eng',g={['on the panel']:contrast(T[k],c.panel),['on --card']:contrast(T[k],c.card),['on --card2']:contrast(T[k],T.card2),['on --slide']:contrast(T[k],c.slide),['on its .86 tint']:contrast(T[k],c.tint[k])};
      const lo=Math.min(...Object.values(g)),hues=Object.fromEntries(['accent','an','e','warm','ok','bad','cat','rad','ien'].map(n=>[n,F.hueD(hx(k),hx(n))]).concat(c.cats.filter(([n,col])=>F.hue(col)!=null).map(([n,col])=>['c-'+n,F.hueD(hx(k),F.hue(col))])));
      const hmin=Math.min(...Object.values(hues));CT[th]['--eng']={value:T[k],hue:Math.round(hx(k)),...g,['mark on the panel']:contrast(T[k],c.panel),['closest hue']:hmin,['closest to']:Object.entries(hues).sort((a,b)=>a[1]-b[1])[0][0]};
      ok(`${th} theme: --eng ${T[k]} (hue ${Math.round(hx(k))}°) as text 4.5 : 1 or more on the panel, --card, --card2, --slide and its .86 tint (lowest ${lo.toFixed(2)} : 1), as a mark 3 : 1 on the panel`,lo>=4.5&&g['on the panel']>=3,g);
      ok(`${th} theme: --eng 15° or more in hue from every Unit 3 hue (closest ${hmin.toFixed(1)}°, ${CT[th]['--eng']['closest to']})`,hmin>=15,hues)}
    /* the illustration tints: water never reads as electrons; walls, comb and metal edges are marks */
    const IT={'--h2o against --an (water against electrons)':contrast(T.h2o,T.an),'--glass walls on the panel':contrast(T.glass,c.panel),'--glass walls on --h2o':contrast(T.glass,T.h2o),'--glass edges on --card2 (bits on the table)':contrast(T.glass,T.card2),
      '--comb on the panel':contrast(T.comb,c.panel),'--metal edge on the panel':contrast(T.metal,c.panel),'--metal edge on --h2o':contrast(T.metal,T.h2o),'--lilac flame edge (mixed .35 with black) on the panel':contrast(toHex(await page.evaluate(([a])=>Deck.mix(a,'#000000',.35),[T.lilac])),c.panel)};
    const il=Object.entries(IT).sort((a,b)=>a[1]-b[1])[0];CT[th].tints=IT;CT[th].tintValues={h2o:T.h2o,glass:T.glass,comb:T.comb,paper:T.paper,lilac:T.lilac,clw:T.clw,brw:T.brw,iw:T.iw,metal:T.metal};
    ok(`${th} theme: --h2o 3 : 1 or more from --an, and the walls, comb and metal edges 3 : 1 or more against what they cross (lowest ${il[0]} ${il[1].toFixed(2)})`,il[1]>=3,IT);
    const X={'value chips --eng on its tint':contrast(T.eng,c.tint.eng),'energy chips --ien on its tint':contrast(T.ien,c.tint.ien),'distance chips --rad on its tint':contrast(T.rad,c.tint.rad),'count chips --an on its tint':contrast(T.an,c.tint.an),
      'count chips --an on --card':contrast(T.an,c.card),'+Z --e on the nucleus tint':contrast(T.e,c.tint.e),'labels and symbols --ink on the panel':contrast(T.ink,c.panel),'captions, ticks --muted on the panel':contrast(T.muted,c.panel),
      'word chips --ink on --card2':contrast(T.ink,T.card2),'the x-axis title --e on the panel':contrast(T.e,c.panel),'the y-axis title --eng on the panel':contrast(T.eng,c.panel),'the energy axis title --ien on the panel':contrast(T.ien,c.panel),
      'no-value symbols --muted on --card2':contrast(T.muted,T.card2),'chip text --ien inside the second bar (on its tint)':contrast(T.ien,c.tint.ien)};
    const xl=Object.entries(X).sort((a,b)=>a[1]-b[1])[0];CT[th].texts=X;ok(`${th} theme: the other canvas texts 4.5 : 1 or more against their fills (lowest ${xl[0]} ${xl[1].toFixed(2)})`,xl[1]>=4.5,X);
    const M={'the "−" --card on an electron --an':contrast(c.card,T.an),'pull arrows --eng on the panel':contrast(T.eng,c.panel),'pull arrows --eng on the clouds (--rad .36 over the panel, at worst)':contrast(T.eng,toHex(await page.evaluate(([a,b])=>Deck.mix(a,b,.64),[T.rad,c.panel]))),
      'arrows --ink on the panel':contrast(T.ink,c.panel),'rings --accent on the panel':contrast(T.accent,c.panel),'inner rings --muted on the panel':contrast(T.muted,c.panel),'inner rings --muted on the band':contrast(T.muted,c.tint.muted),
      'the nucleus edge --e on the panel':contrast(T.e,c.panel),'the dashed outer circle --rad on the panel':contrast(T.rad,c.panel),'graph points --eng on the panel':contrast(T.eng,c.panel),'the graph line --muted on the panel':contrast(T.muted,c.panel),
      'first bars --ien on the panel':contrast(T.ien,c.panel),'second bars: the --ien outline on the panel':contrast(T.ien,c.panel),'✓ --ok on the panel':contrast(T.ok,c.panel),'✗ --bad on the panel':contrast(T.bad,c.panel),
      'the base lines --muted on the panel':contrast(T.muted,c.panel),'the table top edge --muted on the panel':contrast(T.muted,c.panel)};
    const ml=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];CT[th].marks=M;ok(`${th} theme: marks, edges, rings, points, bars and arrows 3 : 1 or more against what they cross (lowest ${ml[0]} ${ml[1].toFixed(2)})`,ml[1]>=3,M);
    /* the ramps, cell by cell: the symbol's ink on its fill; and the category fills of slide 17's table */
    for(const st of ['encolor','icolor','rcolor','two']){const x=list.find(r=>r.sim==='ptable'&&r.stage===st);await page.evaluate(([i])=>Deck.go(i,0),[x.i]);await L.wait(page,150);
      const cells=await page.evaluate(id=>{const m=Deck.sims[id].meta();return (m.facts||{}).cells||[]},x.host);
      const R=cells.filter(q=>st==='two'?[1,2,17].includes(q.g)&&q.z!==1:q.w!=null).map(q=>({sym:q.sym,w:q.w,fill:toHex(q.fill),ink:toHex(q.ink),cr:contrast(toHex(q.ink),toHex(q.fill))})),lo=R.reduce((a,b)=>b.cr<a.cr?b:a);
      const want={encolor:F.RANGE.n.n,icolor:F.RANGE.i.n,rcolor:F.RANGE.r.n,two:18}[st];CT[th][st]={cells:R.length,lowest:lo.sym+' '+lo.cr.toFixed(2)};
      ok(`${th} theme, ptable ${st}: every ${st==='two'?'category-colored':'ramped'} symbol 4.5 : 1 or more on its fill (${R.length} cells; lowest ${lo.sym} ${lo.cr.toFixed(2)} : 1)`,lo.cr>=4.5&&R.length===want,R.filter(q=>q.cr<4.5))}}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: the change's length (the time of the canvas's last paint), then the overlap check at six moments */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL33);const glides=[];
  for(const sim of [...new Set(list.map(r=>r.sim))]){const order=await mo.page.evaluate(id=>Deck.sims[id].stages,list.find(r=>r.sim===sim).host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st);
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.12,.3,.48,.66,.82,.96]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel33(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const PLAYS={'comb:near':[850,1000],'atom:lose1':[850,1000],'atom:gain1':[850,1000]},isPlay=g=>!!PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!isPlay(g)),pl=moving.filter(isPlay),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the reveals ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (700 ms tweens, 1,000 ms or less to the last paint); the plays ${pl.map(g=>g.sim+' '+g.to+' '+g.ms+' ms').join(', ')}`,
    glides.length===33&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000)&&pl.length===3&&pl.every(g=>g.ms>=PLAYS[g.sim+':'+g.to][0]&&g.ms<=PLAYS[g.sim+':'+g.to][1]),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  /* every stage opens at rest: its slide reached by PageDown from the slide before it (PageUp from the next for the first), with motion on
     (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the picture of the stage set at once */
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);const SR=[];
  for(const x of list){const prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1100);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1100);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;S.push(await so.page.evaluate(id=>({at:Deck.state().s,stage:Deck.sims[id].get(),pic:document.getElementById(id).querySelector('canvas').toDataURL()}),x.host))}
    const ref=await so.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],o=m.stages.find(s=>s!==st);m.set(o,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res(document.getElementById(id).querySelector('canvas').toDataURL())))}),[x.host,x.stage]);
    const bad=[];S.forEach((s,n)=>{const when=[150,1100,3000][n]+' ms';if(s.stage!==x.stage||s.at!==x.i)bad.push(when+': stage '+s.stage);if(s.pic!==S[2].pic)bad.push(when+': differs from 3 s');if(s.pic!==ref)bad.push(when+': not the stage set at once')});
    SR.push({stage:x.title,bad})}
  ok(`every bench slide opens at rest with motion on (${SR.length} slides, the moving stages comb near, atom lose1 and atom gain1 among them): the same picture at 150 ms, 1100 ms and 3 s, the stage's own`,SR.every(r=>!r.bad.length),SR.filter(r=>r.bad.length));
  await so.page.context().close();errors.push(...so.errors);
  /* zoom crops whole: each unit's crop holds its declared box (within 2 px) and every chip whole or not at all, both themes, two sizes */
  const CR=[];
  for(const vp of [{width:1920,height:1080},{width:1366,height:768}])for(const th of ['light','dark']){const z=await L.open({browser,viewport:vp,theme:th,reduced:true});
    for(const x of list){const c=await z.page.evaluate(([i,id])=>{Deck.go(i,0);return Deck.sims[id].cropInfo()},[x.i,x.host]);
      const T=1,bad=[];c.U.forEach((u,j)=>{const d=c.decl[j];if(!d||d.label!==u.label){bad.push('unit '+j+' label');return}
        const zz=Math.max(1,Math.min(4,1552/(u.x1-u.x0),780/(u.y1-u.y0))),P=u.pad/zz,r={x0:u.x0-P,y0:u.y0-P,x1:u.x1+P,y1:u.y1+P};
        /* the unit's own drawing: every label and shape whose centre lies in its declared box, and every path wholly inside it */
        const own=c.B.filter(b=>{const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;return b.t==='path'?b.x0>=d.x0-T&&b.x1<=d.x1+T&&b.y0>=d.y0-T&&b.y1<=d.y1+T:cx>d.x0&&cx<d.x1&&cy>d.y0&&cy<d.y1});
        const cutO=own.filter(b=>!(b.x0>=r.x0-T&&b.x1<=r.x1+T&&b.y0>=r.y0-T&&b.y1<=r.y1+T));if(cutO.length)bad.push(u.label+': the crop cuts '+cutO.length+' of its own '+own.length+' boxes ('+cutO.slice(0,3).map(b=>(b.s||b.t)+' ['+[b.x0,b.y0,b.x1,b.y1].map(Math.round).join(', ')+']').join('; ')+')');
        c.chips.forEach(b=>{const inside=b.x0>=r.x0-.5&&b.x1<=r.x1+.5&&b.y0>=r.y0-.5&&b.y1<=r.y1+.5,out=b.x1<=r.x0+.5||b.x0>=r.x1-.5||b.y1<=r.y0+.5||b.y0>=r.y1-.5;if(!inside&&!out)bad.push(u.label+': a chip cut at ['+[b.x0,b.y0,b.x1,b.y1].map(Math.round).join(', ')+']')})});
      CR.push({at:vp.width+' '+th+' '+x.title,n:c.U.length,bad})}
    errors.push(...z.errors);await z.page.context().close()}
  ok(`zoom crops whole on every bench slide in both themes at 1920 × 1080 and 1366 × 768 (${CR.length} checks, ${CR.reduce((a,r)=>a+r.n,0)} units): each crop holds its unit's declared drawing, every chip whole or not at all`,CR.every(r=>!r.bad.length),CR.filter(r=>r.bad.length).slice(0,20));
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (41 stages: comb 2, water 8, share 5, graph 4, ptable 5, atom 7, ions 5, halo 5; ${list.length} slides)`,stages.length===41&&F.STAGES.length===41&&list.length===41,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-33.json',{res,glides,floors,contrast:CT,starts:SR,crops:CR,arithmetic:F.ARITH});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps').join('; '):''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+JSON.stringify(v)));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 3.3: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
