// Lesson 2.3 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 2 3 --scratch), visits every stage of the seven
// animations (24 stages, brief A1: baskets 3, tile 2, amu 2, massSpec 3, spectrum 7, isoJar 3, massLine 4) in every room the bench gives
// it and asserts every meta() fact of plan section 4 and brief A2, recomputed independently in facts.js from the lesson sheet and the
// reading (unit2/reading-2-3.html): the hook's 9 and 3 baskets, 27 points, 12 baskets and 2.25; the tile and the count discs' parts in
// the proportion of the counts; carbon-12 drawn with 2.2's atom() (the packing against 2.2's reading's nucleons(), each nucleon's
// visible share 85% or more, the electrons' clear space) and the 12-segment bar as wide as the atom, no segment a nucleon; the particle
// masses; the spectrometer's counts of 10,000; each spectrum's bars at their masses and heights (within 1 px) and the averages; the jar's
// 100 discs (76 and 24), its four lines; the mass line's dots, areas and markers. The geometry of plan section 4 ("Physical sense"), as
// assertions from the coordinates meta() reports: the hoop (the rim centered under the board's inner rectangle, its width against the
// board and the ball, the net hanging from it and narrowing, the ball clear of both); the spectrometer (straight through the hole and
// the slits, arcs only inside the magnet, tangent on leaving, the lighter path bending more, the paths apart, both ending on the
// detector's face, the spots 80 px apart, positive ions from "+" toward "−"; the ions on their paths during the play); the jar (closed
// walls but the mouth, every disc 4 px inside them and below the neck, at rest and at 0, 0.25, 0.5, 0.75 and 1 s of the sort, no two
// discs touching at rest). Per stage: the painter's smallest label (36 px) and shape (60 px; 48 px for plan call 9's jar discs and
// traveling ions); a zoom sub-unit; the 12 px panel margin (with the caption band's notch); no canvas text cut at an edge; the layout
// fitting its room; no status badge in the DOM; the clear space from every disc to every label (4 px); no two discs overlapping but
// packed nucleons; no ellipsis, "Cl-35" or ASCII arithmetic; the badge "Simulation only." only on massSpec; the captions per stage; word
// chips --ink on --card2; no --ok or --bad; no answer on a stage a check or prediction stands on. Also: every stage change with motion
// on at five moments of its length by the layout audit's own overlap check; the tweens (700 ms; measured to the last paint 450 to 1000)
// and the plays at their lengths (1 s); a press during a play, a double press, Back during a play; reduced motion (a play is one jump to
// its end); every first stage and every moving stage opening at rest (150 ms, 1100 ms and 3 s); the contrast of the canvas texts, chips,
// badge, signs, symbols, discs, bars, the beam and lines in both themes; no live stage; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/2-3/scratch-check.js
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
const PLAY={'massSpec:beam':['parts',PM],'isoJar:sort':['jar',PM]};
/* plan call 9: 48 px for the jar's 100 discs (and the spectrometer's traveling ions, drawn only during the play) */
const FLOOR48=k=>/^isoJar:/.test(k);
const BADGED=['massSpec:parts','massSpec:beam','massSpec:count'];
const CAP={'tile:parts':F.NOSCALE,'amu:c12':F.NOSCALE,'amu:parts':F.NOSCALE,'massSpec:parts':F.MSCAP,'massSpec:beam':F.MSCAP,'massSpec:count':F.MSCAP,'isoJar:jar':F.JARCAP,'isoJar:sort':F.JARCAP,'isoJar:avg':F.JARCAP};
const ATOMS=['amu:c12','amu:parts'];
const WORD_CHIPS=['2-point basket','3-point basket','read from the mass','spectrum','a weighted average','a decimal that','describes the mix'];
const WANT={baskets:3,tile:2,amu:2,massSpec:3,spectrum:7,isoJar:3,massLine:4};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:INIT});await page.evaluate(F.PANEL23);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const tok=th=>page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const dk=th==='dark',cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};const T=n=>hex(v(n)),card=T('card'),slide=T('slide');
    const o={panel:hex(Deck.mix(card,slide,.5)),card,slide};['card2','ink','muted','e','warm','accent','an','cat','neu','glow','line','ok','bad'].forEach(n=>o[n]=T(n));
    ['e','warm','muted'].forEach(n=>o['chip_'+n]=hex(Deck.mix(o[n],card,.86)));o.tagfill=hex(Deck.mix(o.muted,card,.9));o.magnet=hex(Deck.mix(o.muted,card,.8));
    o.bar=hex(Deck.mix(o.warm,card,dk?.62:.6));o.barLast=hex(Deck.mix(o.warm,card,dk?.45:.25));
    o.anEdge=hex(Deck.mix(o.an,'#000000',.35));o.catEdge=hex(Deck.mix(o.cat,'#000000',.3));o.neuEdge=hex(Deck.mix(o.neu,'#000000',.3));return o},th);
  const K={light:await tok('light')};
  const seen={},floors=[],metas={},allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]),M=m.meta();return {meta:M,minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel23(id,M.cut),dom:[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim()),
        discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,kind:s.kind})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[]}},[x.i,x.host,f]);
  /* every stage in every room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,k=r.sim+':'+m.stage,key=r.sim+' '+m.stage+(f?' (frame '+f+', room '+m.room+')':' (room '+m.room+')'),C=K.light;seen[k]=1;if(!metas[k])metas[k]=Object.assign({},m,{__v:v});
    const fl=FLOOR48(k)?48:60;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at ${fl} px or more (smallest ${m.minShape}${fl<60?'; plan call 9':''})`,m.minShape!=null&&m.minShape>=fl);
    const small=v.discs.filter(d=>2*d.r<fl-.01).map(d=>{const inRect=v.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1);return {r:r1(d.r),at:[r1(d.cx),r1(d.cy)],detail:inRect?'inside a larger shape':null}});
    ok(`${key}: every drawn disc ${fl} px across or more${small.length?' but '+small.length+' details':''} (smallest ${v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):'none'} px with its keyline)`,small.every(s=>s.detail),small);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border${m.cut?' and its notch around the caption band':''} (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.R?m.R.join(' × '):''})`,m.fits===true,m.room);
    ok(`${key}: no status badge in the DOM (the canvas draws it)`,!v.dom.length,v.dom);
    /* the clear space from every disc to every label not inside a disc (a sign or symbol belongs to its disc), and no two discs
       overlapping but the packed nucleons of a nucleus (a disc nested inside a larger one, as the cloud, is not an overlap) */
    const own=l=>v.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;v.labels.filter(l=>!own(l)).forEach(l=>v.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    ok(`${key}: every label (its em box) clear of every disc it does not sit in (least ${isFinite(lg)?r1(lg)+' px, "'+lw+'"':'no disc'}; 4 px or more)`,!isFinite(lg)||lg>=4,{lg,lw});
    const A=m.atom,nuc=d=>A&&A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6),ov=[];
    for(let a=0;a<v.discs.length;a++)for(let b=a+1;b<v.discs.length;b++){const p=v.discs[a],q=v.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01&&!(nuc(p)&&nuc(q)))ov.push([[r1(p.cx),r1(p.cy),r1(p.r)],[r1(q.cx),r1(q.cy),r1(q.r)]])}
    ok(`${key}: no two discs overlap (but packed nucleons; a disc inside a larger one is nested)`,!ov.length,ov);
    /* words, the badge and the caption per stage */
    const T=m.texts||[],J=T.join(' ');T.forEach(t=>allTexts.push({at:key,t}));
    const bad=T.filter(F.WORDS);
    ok(`${key}: no ellipsis, no "Cl-35" style name, arithmetic with × ÷ − only`,!bad.length,bad);
    ok(`${key}: the badge "Simulation only." ${BADGED.includes(k)?'on the canvas':'absent'}`,BADGED.includes(k)?T.includes(F.BADGE)&&m.badge===F.BADGE:!T.includes(F.BADGE)&&!m.badge,m.badge);
    ok(`${key}: the caption ${CAP[k]?'"'+CAP[k]+'"':'absent (no enlarged nucleus, no simplified apparatus, no jar)'}`,CAP[k]?m.caption===CAP[k]&&J.includes(CAP[k]):!m.caption&&!/Not to scale|Simplified\./.test(J),m.caption);
    /* fills: no --ok or --bad anywhere; word chips --ink on --card2 */
    const cols=v.ev.map(e=>e[1]);
    ok(`${key}: no green or red token (--ok ${C.ok}, --bad ${C.bad}) in any fill, line or text`,!cols.includes(C.ok)&&!cols.includes(C.bad));
    v.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&WORD_CHIPS.includes(e[2])).forEach(([e,j])=>{const f=v.ev.slice(0,j).reverse().find(x=>x[0]==='fill');
      ok(`${key}: the word chip "${e[2]}" --ink (${e[1]}) on --card2 (${f&&f[1]})`,e[1]===C.ink&&f&&f[1]===C.card2,{text:e[1],fill:f&&f[1]})});
    /* the labels' places (review 01-bench, fixes 1 to 4), in this room */
    if(F.LAYOUT[k]){let rows;try{rows=F.LAYOUT[k](m)}catch(e){rows=[['the labels\' places ('+e.message+')',false]]}rows.forEach(([n,p,i])=>ok(`${key}: ${n}`,p,i))}
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,discMin:v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):null,discLabel:isFinite(lg)?r1(lg):null,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES) */
  for(const [sim,stage,fn] of F.STAGES){const m=metas[sim+':'+stage]||{missing:true};let out;try{out=fn(m)}catch(e){out=[`${sim} ${stage}: the facts (${e.message})`,false]}ok(out[0],out[1],out[2])}
  /* no answer on a stage a check or prediction stands on (brief A3) */
  for(const [k,fn] of Object.entries(F.NO_ANSWER)){let h;try{h=fn(metas[k])}catch(e){h=['error: '+e.message]}ok(`${k.replace(':',' ')}: shows no answer (${h.length?h.join(' | '):'none of the answer\'s words, numbers, markers or lines'})`,!h.length,h)}
  /* the lesson sheet against the reading: the same masses and percents, the averages the reading prints */
  { const bad=[];for(const s of F.EL)F.SHEET_ISO[s].forEach(([m,p],i)=>{const I=F.ISO[s].iso[i];if(m!==I.m||p!==I.p)bad.push(s+i)});
    for(const s of F.EL){if(F.SHEET_AVG[s][0]!==F.ISO[s].avg||F.f2(F.avgOf(s))!==F.ISO[s].avg)bad.push(s+' avg');if(F.SHEET_AVG[s][1]&&F.SHEET_AVG[s][1]!==F.f2(F.meanOf(s)))bad.push(s+' mean')}
    ok(`the lesson sheet's isotopes equal the reading's ISO23 (chlorine, magnesium, boron, copper), and the averages worked here round to the printed ones (${F.EL.map(s=>s+' '+F.f2(F.avgOf(s))).join(', ')}; plain means Cl ${F.f2(F.meanOf('Cl'))}, B ${F.f2(F.meanOf('B'))}, Cu ${F.f2(F.meanOf('Cu'))})`,!bad.length,bad) }
  /* the drawn atom: the packing (2.2's reading's nucleons()), each nucleon's visible share, the electrons' clear space */
  for(const k of ATOMS){const m=metas[k],A=m.atom,v=m.__v,gp=F.atomGaps(A,m.p,m.n),pk=F.packing(A,m.p,m.n,A.rb);
    ok(`${k.replace(':',' ')}: ${pk.n} nucleons (6 + 6) at 2.2's reading's nucleons() positions (rb ${A.rb}; within 0.6 px), the protons where it puts them`,pk.pos&&pk.n===12&&eq(pk.flags,pk.readingFlags),pk);
    const order=v.discs.filter(d=>A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)).map(d=>({x:d.cx,y:d.cy,r:d.r-1.5})),vs=F.visible(order);
    ok(`${k.replace(':',' ')}: each nucleon disc 85% or more visible in the painter's order (least ${r1(Math.min(...vs)*100)}% of ${order.length})`,order.length===12&&Math.min(...vs)>=.85,vs.map(x=>r1(x*100)));
    ok(`${k.replace(':',' ')}: ${A.electrons.length} electrons, each 12 px or more clear of every other (least ${gp.ee} px; the meta ${A.eeGap}) and 16 px or more clear of the nucleus's edge (least ${gp.en} px; the meta ${A.enGap})`,
      A.electrons.length===6&&gp.ee>=12&&gp.en>=16&&Math.abs(gp.ee-A.eeGap)<=.2&&Math.abs(gp.en-A.enGap)<=.2,gp);
    ok(`${k.replace(':',' ')}: the atom's discs 12 px or more clear of every label (the meta's least ${m.labelGap} px)`,m.labelGap>=12,m.labelGap)}
  { const a=metas['amu:c12'].atom,b=metas['amu:parts'].atom;ok('amu: the same carbon-12 drawing on c12 and parts (centers, nucleons and electrons within 0.6 px)',
      Math.hypot(a.x-b.x,a.y-b.y)<=.6&&a.nucleons.every((q,j)=>Math.hypot(q.x-b.nucleons[j].x,q.y-b.nucleons[j].y)<=.6)&&a.electrons.every((e,j)=>Math.hypot(e[0]-b.electrons[j][0],e[1]-b.electrons[j][1])<=.6)) }
  /* the geometry of plan section 4: the hoop, the spectrometer, the jar */
  for(const st of ['start','tally','avg'])F.hoopGeo(metas['baskets:'+st].hoop).forEach(([n,p])=>ok('baskets '+st+': '+n,p,metas['baskets:'+st].hoop));
  for(const st of ['beam','count']){let rows;try{rows=F.specGeo(metas['massSpec:'+st])}catch(e){rows=[['the geometry ('+e.message+')',false]]}rows.forEach(([n,p])=>ok('massSpec '+st+': '+n,p))}
  for(const st of ['jar','sort','avg']){const m=metas['isoJar:'+st];F.jarGeo(m,'isoJar '+st).forEach(([n,p])=>ok(n,p));const g=F.noOverlap(m.discs,m.discR);
    ok(`isoJar ${st}: no two discs touch (least clear space ${g} px)`,g>0,g)}
  { const a=metas['isoJar:jar'],b=metas['isoJar:sort'],ring=d=>d[2];
    ok('isoJar: the same 100 discs on jar and sort (24 ringed on each; jar mixed, sort sorted: the 24 ringed in the last rows)',a.discs.length===100&&b.discs.length===100&&a.discs.filter(ring).length===24&&b.discs.filter(ring).length===24&&b.discs.filter(ring).every(d=>d[1]>=Math.max(...b.discs.filter(x=>!ring(x)).map(x=>x[1]))-.5)) }
  /* the contrast of the canvas texts, chips, badge, signs, symbols, discs, bars, the beam and lines: both themes */
  const CT={};const inkOn=f=>F.lumH(f)>.207?'#10201c':'#ffffff';const CPK={Cl:'#35c635',Cu:'#c88033',Mg:'#86b81e',B:'#ffb5b5'};
  for(const th of ['light','dark']){const c=K[th]=K[th]||await tok(th),bd=(f,e,bg)=>Math.max(contrast(f,bg),contrast(e,bg));
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions, tick labels and the plain mean --muted on the panel':contrast(c.muted,c.panel),'percents and point values --e on the panel':contrast(c.e,c.panel),
      'masses and the average --warm on the panel':contrast(c.warm,c.panel),'count chips --e on their fill':contrast(c.e,c.chip_e),'mass chips --warm on their fill':contrast(c.warm,c.chip_warm),'word chips --ink on --card2':contrast(c.ink,c.card2),
      'the badge --muted on its fill':contrast(c.muted,c.tagfill),'"magnet" --muted on the magnet':contrast(c.muted,c.magnet),'the tile\'s "17" --e on --card2':contrast(c.e,c.card2),'the tile\'s "35.45" --warm on --card2':contrast(c.warm,c.card2),'the tile\'s symbol --ink on --card2':contrast(c.ink,c.card2)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips and the badge 4.5:1 or more on their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S=CT[th+' signs and symbols']={['"+" '+inkOn(c.cat)+' on --cat']:contrast(inkOn(c.cat),c.cat),['"−" '+inkOn(c.an)+' on --an']:contrast(inkOn(c.an),c.an),
      ...Object.fromEntries(Object.entries(CPK).map(([el,f])=>['the symbol "'+el+'" '+inkOn(f)+' on '+f,contrast(inkOn(f),f)])),['the ion "+" '+inkOn(CPK.Cl)+' on '+CPK.Cl]:contrast(inkOn(CPK.Cl),CPK.Cl),
      'the plates\' "+" --cat on the panel':contrast(c.cat,c.panel),'the plates\' "−" --an on the panel':contrast(c.an,c.panel)};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: "+" on --cat, "−" on --an, the symbols on chlorine, copper, magnesium and boron, the plates' signs 3:1 or more (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    const M=CT[th+' marks']={'--neu discs (fill or keyline) on the panel':bd(c.neu,c.neuEdge,c.panel),'--cat discs on the panel':bd(c.cat,c.catEdge,c.panel),'--an discs on the panel':bd(c.an,c.anEdge,c.panel),
      'the --e bars on the panel':contrast(c.e,c.panel),'the beam --accent on the panel':contrast(c.accent,c.panel),'the dashed plain mean --muted on the panel':contrast(c.muted,c.panel),'the axis and the average pointer --warm on the panel':contrast(c.warm,c.panel),
      'outlines, walls, the number line and its pointer --ink on the panel':contrast(c.ink,c.panel),'the jar\'s walls and the rings --ink on --card2':contrast(c.ink,c.card2),'the bar\'s segment lines --ink on its tint':contrast(c.ink,c.bar),'the bar\'s lines --ink on the marked segment':contrast(c.ink,c.barLast),
      'the net --muted on --card2':contrast(c.muted,c.card2)};
    CT[th+' reported']={'--neu fill':contrast(c.neu,c.panel),'--neu keyline':contrast(c.neuEdge,c.panel),'the spots --glow on the detector (--card2)':contrast(c.glow,c.card2),'chlorine #35c635 on --card2 (the jar)':contrast(CPK.Cl,c.card2),
      'the plain disc keyline on --card2':contrast('#2ba22b',c.card2),'the magnet\'s outline --muted on the panel':contrast(c.muted,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: --neu, --cat and --an discs, the --e bars, the beam, the dashed plain mean, the axis, outlines and lines 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M)}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on (each play from its own start stage, each other stage from the stage before it): a first run
     measures the change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and 90% of that
     length and applies the layout audit's own overlap check there */
  const mo=await L.open({browser,init:INIT});await mo.page.evaluate(F.PANEL23);const glides=[];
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
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id],M=m.meta();return {panel:window.__panel23(id,M.cut),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
    glides.push(g)}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms${g.play?', a play':''}), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>!g.play),pl=glides.filter(g=>g.play),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (700 ms, measured to the last paint: 450 to 1000)`,
    glides.length===17&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  ok(`the plays at their lengths, each from its own start stage (measured to the last paint, within −100 to +150 ms): ${pl.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms+' ms ('+PLAY[g.sim+':'+g.to][1]+')').join(', ')}`,
    pl.length===Object.keys(PLAY).length&&pl.every(g=>g.ms>=PLAY[g.sim+':'+g.to][1]-100&&g.ms<=PLAY[g.sim+':'+g.to][1]+150),pl.map(g=>[g.to,g.ms]));
  /* the plays sampled at 0, 0.25, 0.5, 0.75 and 1 s: the sort keeps every disc inside the jar and below the neck; the ions ride their paths */
  const sample=(sim,from,st)=>{const x=list.find(r=>r.sim===sim&&r.stage===st);return mo.page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],out=[];m.set(from,true);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const t0=performance.now();m.set(st);const want=[0,250,500,750,1000];
      const step=()=>{const t=performance.now()-t0;if(want.length&&t>=want[0]){want.shift();out.push({t:Math.round(t),meta:m.meta(),font:m.minFont,shape:m.meta().minShape})}if(want.length)requestAnimationFrame(step);else res(out)};step()}))}),[x.i,x.host,from,st])};
  const SM={};
  { const S=await sample('isoJar','jar','sort');SM.sort=S.map(s=>({t:s.t,k:s.meta.sortK}));
    S.forEach(s=>{const rows=F.jarGeo(s.meta,'isoJar jar → sort at '+s.t+' ms (sort '+s.meta.sortK+')');rows.slice(1).forEach(([n,p])=>ok(n,p));
      ok(`isoJar jar → sort at ${s.t} ms: the same 100 discs (24 ringed), 48 px (smallest shape ${s.shape})`,s.meta.discs.length===100&&s.meta.discs.filter(d=>d[2]).length===24&&s.shape>=48)}) }
  { const S=await sample('massSpec','parts','beam'),m0=metas['massSpec:beam'];SM.beam=S.map(s=>({t:s.t,ions:s.meta.ions.length}));
    const bad=[];let n=0;S.forEach(s=>s.meta.ions.forEach(io=>{n++;const P=m0.paths.find(p=>p.a===io.iso),d=F.onPath(P,io.at,m0.beamY);if(d>1.2)bad.push([s.t,io.iso,io.at,r2(d)]);
      if(io.at[0]<m0.start[0]-.5||io.at[0]>m0.detector.face+.5)bad.push([s.t,'outside',io.at])}));
    ok(`massSpec parts → beam: the ions (${n} sampled at ${S.map(s=>s.t).join(', ')} ms) ride their own isotope's path from the chamber to the detector (within 1.2 px), 48 px (smallest shape ${Math.min(...S.map(s=>s.shape))})`,n>0&&!bad.length&&S.every(s=>s.shape>=48),bad) }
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
  const PR=[['massSpec','parts','beam',[[500,'count']],'count'],['isoJar','jar','sort',[[450,'avg']],'avg']];
  const presses=[];
  for(const [sim,prev,st,acts,fin] of PR){const d=PLAY[sim+':'+st][1],r=await runMotion(sim,st,prev,acts,d+700+1500),sp=spans(r.S),c=pressCheck(r,sim,st,fin,acts[0][0],d);
    presses.push({sim,from:prev,to:st,press:acts,end:c.end,rest:c.rest,spans:sp});
    ok(`${sim} ${prev} → ${st}, a press at ${acts[0][0]} ms (to ${fin}): the play goes on to its end (${c.end} ms, its length ${d}), the canvas rests ${c.rest} ms, then ${fin}; motion spans ${sp.map(x=>x.join('–')).join(', ')}`,!c.bad.length,c.bad)}
  { const r=await runMotion('massSpec','beam','parts',[[300,'count'],[600,'count']],PM+300+700+1500),sp=spans(r.S),c=pressCheck(r,'massSpec','beam','count',600,PM);
    ok(`massSpec parts → beam, a double press (count at 300 ms and again at 600 ms): the play ends (${c.end} ms), rests ${c.rest} ms, then goes on once to count, the latest press (spans ${sp.map(x=>x.join('–')).join(', ')})`,!c.bad.length,c.bad);presses.push({double:sp,end:c.end,rest:c.rest}) }
  { const r=await runMotion('isoJar','sort','jar',[[500,'jar',true]],2000),sp=spans(r.S),bad=[];
    if(r.final!=='jar'||r.end!==r.ref)bad.push('ends at '+r.final);if(sp.some(x=>x[1]>600))bad.push('motion after Back: '+JSON.stringify(sp));
    ok(`isoJar jar → sort, Back at 500 ms (jar set at once): the scene is jar at once and stays (motion ends at ${sp.length?sp[sp.length-1][1]:0} ms)`,!bad.length,bad);presses.push({back:sp}) }
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: a play is one jump to its end */
  const RM=[];
  for(const [k,[from]] of Object.entries(PLAY)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{m.set(st);setTimeout(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),p:m.playing()})))},80)}))}),[x.i,x.host,from,st]);
    RM.push({k,from,same:r.same,run:r.p.run})}
  ok(`reduced motion: every play is one jump to its end (its picture 80 ms after the press is the stage set at once): ${RM.filter(r=>r.same&&!r.run).length} of ${RM.length}`,RM.length===2&&RM.every(r=>r.same&&!r.run),RM.filter(r=>!r.same||r.run));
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
  ok(`every stage of section 4 has a scratch slide (24 stages: ${Object.entries(per).map(([s,n])=>s+' '+n).join(', ')}; ${list.length} slides)`,stages.length===24&&F.STAGES.length===24&&eq(per,WANT)&&new Set(list.map(r=>r.sim+':'+r.stage)).size===24,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  Object.values(metas).forEach(m=>delete m.__v);
  L.save('scratch-check-23.json',{res,glides,floors,contrast:CT,presses,reduced:RM,starts:SR,samples:SM});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 2.3: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
