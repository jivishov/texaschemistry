// Lesson 9.2 bench check (brief 01 B2): opens the scratch deck (build.py 9 2 --scratch) and checks the five animations, 44 stages
// (swap 14, shelf 3, jar 6, oxy 6, tiles 15). With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes
// 60 px, a zoom sub-unit, no canvas text cut, the 12 px panel margin, the layout fitting its room, the caption line in the band); each
// stage's meta() against facts.js (an independent recomputation from the lesson page: the names and formulas by the page's rules, the
// tiles' studs and sockets and the snapped rows, the joined words, the O counts of the 3D ions, the acidic H on the O, the close-ups'
// particles, the physical-sense flags, the answer-hiding of the so stage); no canvas text with an ellipsis or a forbidden word; every
// sentence of canvas text 14 words or fewer; every canvas formula 8 px or more inside its panel; the contrast of 9.2's colors in both
// themes; each moving stage's reduced-motion snapshot (one fixed picture). With motion on, under the test's paused clock (60 frames a
// second): every moving stage entered from the stage before it at rest: at rest 150 ms after the press (3 px or less), moved by 1.1 s
// (or by half its duration if shorter), at rest by its duration plus 0.3 s; in acetic/pass the least gap between spheres of different
// particles on every paint and the fastest sphere (400 px/s or less over every 1/60 s); the layout audit's overlap check at four
// moments of each move; a press during a move finishes it first. Copied in part from parts/lessons/9-1/scratch-check.js and adapted.
// Fix round 01a adds: every charge badge touching its own ion at rest (both numbers reported), the fixed clips of hcl/names (each part
// holds its objects whole and keeps the neighbour out; no painter record cut by an edge), and every stroke's contrast in both themes.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/9-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length,sents=t=>String(t).replace(/\s+/g,' ').trim().split(/(?<=[.?!])\s+(?=[A-Z0-9(−+])/).filter(Boolean);
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL92);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);const B=h.__boxes||{labels:[]},P=B.shapes&&B.shapes[0];
      const inner=P?{x0:P.x0+2,y0:P.y0+2,x1:P.x1-2,y1:P.y1-2}:null,fm=inner?Math.min(...B.labels.map(l=>Math.min(l.x0-inner.x0,l.y0-inner.y0,inner.x1-l.x1,inner.y1-l.y1))):null;
      const UB=U.map(u=>({x:u.x,y:u.y,w:u.w,h:u.h,pad:u.pad,label:u.label})),REC={labels:(B.labels||[]).map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:(B.shapes||[]).map(s=>({k:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null}))};
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,UB,REC,panel:window.__panel92(id),labelMargin:fm,
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean)}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={},badgeRows=[];let clipRow=null;
  for(const r of list){const v=await visit(r,0),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border, so every canvas formula is 8 px or more inside it (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    if(r.sim==='tiles')ok(`${key}: every anion tile's label 2 px or more clear of its − marks (${c.markClear} px)`,c.markClear>=2,c.markClear);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    /* fix round 01a: every charge badge touches its own ion at rest (2 to 6 px into one of its atoms, 6 or less into any other, 8 px or
       more from every atom of another particle, from the close-up's circle and from a ring it keeps clear of; the acetate's on the O that
       gave up its H, on the side away from the water) */
    if(m.badgeFit&&m.badgeFit.length){const BF=m.badgeFit,txt=f=>f?`${f.mark} on ${f.on}: ${f.touch} px into it`+(f.own2!=null?`, ${f.own2} px into the next atom of its ion`:'')+(f.other!=null?`, ${f.other} px from the other particle`:'')+
        (f.circle!=null?`, ${f.circle} px inside the close-up's circle`:'')+(f.ring!=null?`, ${f.ring} px from the ring`:'')+(f.away!=null?`, away from the water: ${f.away}`:''):'no badge';
      badgeRows.push({at:key,fits:BF});
      ok(`${key}: every charge badge touches its own ion (${BF.map(txt).join('; ')})`,BF.every(f=>f&&f.touch>=2&&f.touch<=6&&(f.own2==null||f.own2<=6)&&(f.other==null||f.other>=8)&&(f.circle==null||f.circle>=8)&&(f.ring==null||f.ring>=8)&&(f.away==null||f.away===true&&f.on==='o2')),BF)}
    /* fix round 01a: slide 7.3's two zoom parts are fixed clips (deck 10.1's clip rule): each holds the objects it names whole, keeps the
       other part's objects and both names wholly outside, and every label and shape the painter recorded (the panel aside) is wholly
       inside or wholly outside each clip (the bench line, a ground line, is drawn as a line and crosses both) */
    if(m.zclip){const Z=m.zclip,RADC=16,inRR=(x,y,c)=>{if(x<c.x0-.5||x>c.x1+.5||y<c.y0-.5||y>c.y1+.5)return false;const cx=x<c.x0+RADC?c.x0+RADC:x>c.x1-RADC?c.x1-RADC:null,cy=y<c.y0+RADC?c.y0+RADC:y>c.y1-RADC?c.y1-RADC:null;return cx==null||cy==null||Math.hypot(x-cx,y-cy)<=RADC+.5};
      const disc=(n,b)=>/close-up|ring/.test(n)?{cx:(b.x0+b.x1)/2,cy:(b.y0+b.y1)/2,r:(b.x1-b.x0)/2}:null;
      const pts=(b,d)=>d?[...Array(48)].map((_,i)=>[d.cx+d.r*Math.cos(i*Math.PI/24),d.cy+d.r*Math.sin(i*Math.PI/24)]):[[b.x0,b.y0],[b.x1,b.y0],[b.x0,b.y1],[b.x1,b.y1],[(b.x0+b.x1)/2,b.y0],[(b.x0+b.x1)/2,b.y1],[b.x0,(b.y0+b.y1)/2],[b.x1,(b.y0+b.y1)/2]];
      const whole=(b,c,d)=>pts(b,d).every(([x,y])=>inRR(x,y,c)),apart=(b,c)=>b.x1<=c.x0+.5||b.x0>=c.x1-.5||b.y1<=c.y0+.5||b.y0>=c.y1-.5;
      const clips=v.UB.map(u=>({label:u.label,pad:u.pad,x0:u.x-(u.pad||0),y0:u.y-(u.pad||0),x1:u.x+u.w+(u.pad||0),y1:u.y+u.h+(u.pad||0)}));
      const [cg,cw]=clips,same=(c,b)=>c&&Math.abs(c.x0-b.x0)<.6&&Math.abs(c.y0-b.y0)<.6&&Math.abs(c.x1-b.x1)<.6&&Math.abs(c.y1-b.y1)<.6;
      const bad=[];if(!(clips.length===2&&cg.label==='the cylinder and its close-up'&&cw.label==='the beaker and its close-up'&&cg.pad===0&&cw.pad===0&&same(cg,Z.gas)&&same(cw,Z.water)))bad.push('units: '+JSON.stringify(clips));
      Object.entries(Z.objG).forEach(([n,b])=>{if(!whole(b,cg,disc(n,b)))bad.push('gas part cuts '+n);if(!apart(b,cw))bad.push('solution part takes in '+n)});
      Object.entries(Z.objW).forEach(([n,b])=>{if(!whole(b,cw,disc(n,b)))bad.push('solution part cuts '+n);if(!apart(b,cg))bad.push('gas part takes in '+n)});
      Object.entries(Z.names).forEach(([n,b])=>{if(!apart(b,cg)||!apart(b,cw))bad.push('a part edge meets the name '+n)});
      const recs=v.REC.labels.map(l=>({n:'label "'+l.t+'"',b:l,d:null})).concat(v.REC.shapes.slice(1).map(s=>({n:s.k,b:s,d:s.disc?{cx:s.disc.cx,cy:s.disc.cy,r:s.disc.r}:null})));
      const cutRec=[];recs.forEach(r=>clips.forEach(c=>{if(!whole(r.b,c,r.d)&&!apart(r.b,c))cutRec.push(r.n+' at the edge of '+c.label)}));
      const gGap=Math.min(...Object.values(Z.objW).map(b=>b.x0-cg.x1)),wGap=Math.min(...Object.values(Z.objG).map(b=>cw.x0-b.x1));
      clipRow={at:key,gas:Z.gas,water:Z.water,records:recs.length,cut:cutRec.length,gGap,wGap};
      ok(`${key}: the two zoom parts are fixed clips (gas ${[Z.gas.x0,Z.gas.y0,Z.gas.x1,Z.gas.y1].map(x=>Math.round(x*10)/10).join(', ')}; solution ${[Z.water.x0,Z.water.y0,Z.water.x1,Z.water.y1].map(x=>Math.round(x*10)/10).join(', ')}): each holds its objects whole (${Object.keys(Z.objG).join(', ')}; ${Object.keys(Z.objW).join(', ')}), keeps the neighbour's out (the beaker ${Math.round(gGap*10)/10} px past the gas part, the gas close-up ${Math.round(wGap*10)/10} px before the solution part), both names outside; ${recs.length} painter records, none cut by an edge`,
        !bad.length&&!cutRec.length,{bad,cutRec})}
    const want=m.caption?[m.caption]:[];
    ok(`${key}: the band holds the caption line ${want.length?'"'+want[0]+'"':'(none: the word tiles carry no caption)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want[0]||null;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts (facts.js, from the lesson page) */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  const badT=allTexts.filter(x=>F.forbidden(x.t).length),longT=allTexts.filter(x=>sents(x.t).some(s=>words(s)>14));
  ok(`no canvas text holds an ellipsis or a forbidden word (pH, strong, weak, per-, hypo-, perchlor, %, dihydroxidodioxidosulfur) (${allTexts.length} texts)`,!badT.length&&allTexts.length>150,badT);
  ok('every sentence of canvas text 14 words or fewer',!longT.length,longT);
  /* the rules' outputs against the page's tables: every name and formula the deck draws */
  const rc=await page.evaluate(()=>window.__sims92.RULECHECK);
  ok(`the rules (acidName, acidFormula, baseName, baseFormula) give the page's names and formulas (${rc.length} cases: ${rc.map(r=>r.formula).join(', ')})`,rc.length>=24&&rc.every(r=>r.ok),rc.filter(r=>!r.ok));
  const rc2=rc.filter(r=>/ acid$/.test(r.name)&&F.ANIONS[r.k==='C2H3O2'?'CH3COO':r.k]).map(r=>{const k=r.k==='C2H3O2'?'CH3COO':r.k;return {k,name:r.name,page:F.ANIONS[k].acid,f:F.uni(r.formula),pf:F.acidFormula(k)}});
  ok(`the deck's acid rule agrees with facts.js's recomputation from the page's ANIONS (${rc2.length} anions)`,rc2.length>=12&&rc2.every(x=>x.name===x.page&&x.f===x.pf),rc2.filter(x=>!(x.name===x.page&&x.f===x.pf)));
  /* each moving stage's reduced-motion snapshot: one fixed picture at 600 ms and 900 ms */
  const RMS=[];
  for(const [sim,,st] of F.MOVERS){const x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,300])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    RMS.push(sim+' '+st);ok(`${sim} ${st} with reduced motion: its end picture, fixed (the same at 600 ms and 900 ms)`,pics[0]===pics[1])}
  /* contrast, both themes: 9.2's colors against what they stand on (the panel; the tiles' tinted fills; the word tiles' --card2 and
     --accent-soft; the water; the labels' --card; the old paper label) */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const mixh=(a,b,t)=>hex(Deck.mix(hex(a),hex(b),t));const card=hex(v('card')),slide=hex(v('slide')),panel=mixh(card,slide,.5);
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),cat:hex(v('cat')),water:hex(v('water')),metal:hex(v('metal')),accent:hex(v('accent')),soft:hex(v('accent-soft')),onion:hex(v('on-ion')),
        tE:mixh(card,v('e'),.22),tAn:mixh(card,v('an'),.22),tMetal:mixh(card,v('metal'),.22)}},th);
    const T=CT[th]={'labels and formulas --ink on the panel':contrast(c.ink,c.panel),'"acid", "acidic H" --cat on the panel':contrast(c.cat,c.panel),'"hydroxide", "base" --an on the panel':contrast(c.an,c.panel),
      'state symbols and label lines --muted on the panel':contrast(c.muted,c.panel),'tile word --ink on --card2':contrast(c.ink,c.card2),'added piece --ink on --accent-soft':contrast(c.ink,c.soft),
      'removed ending --muted on --card2':contrast(c.muted,c.card2),'"acid" tile word --cat on --card2':contrast(c.cat,c.card2),'"hydroxide" tile word --an on --card2':contrast(c.an,c.card2),
      'H⁺ tile label --ink on its --e tint':contrast(c.ink,c.tE),'OH⁻ tile label --ink on its --an tint':contrast(c.ink,c.tAn),'metal and anion tile label --ink on the --metal tint':contrast(c.ink,c.tMetal),
      '"acidic H" chip --cat on --card':contrast(c.cat,c.card),'"stay on carbon" chip --muted on --card':contrast(c.muted,c.card),'the "H⁺" tag --e on --water':contrast(c.e,c.water),
      'bottle and cylinder labels --ink on --card':contrast(c.ink,c.card),'the old label #3b2f1a on #efe3c2':contrast('#3b2f1a','#efe3c2'),'badges --ink on --card2':contrast(c.ink,c.card2),'"?" --muted on the panel':contrast(c.muted,c.panel)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas text 4.5:1 or more against its fill (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' shapes']={'the added piece\'s --accent edge on the panel':contrast(c.accent,c.panel),'the added piece\'s --accent edge on --accent-soft':contrast(c.accent,c.soft),'tile edges --e on the panel':contrast(c.e,c.panel),
      'tile edges --an on the panel':contrast(c.an,c.panel),'tile edges --metal on the panel':contrast(c.metal,c.panel),'the + on a stud: --on-ion on --e':contrast(c.onion,c.e),'the + on a stud: --on-ion on --metal':contrast(c.onion,c.metal),
      'the − mark --an on its tint':contrast(c.an,c.tAn),'the − mark --metal on its tint':contrast(c.metal,c.tMetal),'the ring --e on --water':contrast(c.e,c.water),'the parentheses --accent on the panel':contrast(c.accent,c.panel),
      'outlines --ink on the panel':contrast(c.ink,c.panel),'the water box\'s edge --ink on --water':contrast(c.ink,c.water),'the dashed slot --muted on the panel':contrast(c.muted,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: edges, studs, marks, rings and lines 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    /* fix round 01a: every stroke the animations draw, against what it is drawn on (3 : 1 or more). A line or ring that crosses fills:
       against each (the worse). An outline: against the ground the shape stands on; where the shape's own fill already has 3 : 1 against
       that ground, the fill carries the edge on the ground's side and the outline is judged on the fill's side. The acidic-H ring: on its
       --card casing, on the water where the casing is invisible, and where it crosses the O sphere the better of the ring and its casing
       against each of the O's shades. A stick: the better of the painter's rim and core against the panel and the water */
    const mx=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,'0')).join('')};
    const GL=['#7b4a22','#9a6434',mx('#7b4a22','#ffffff',.12),mx('#9a6434','#ffffff',.12)],OSH=['#e5484d',mx('#e5484d','#000000',.36)],dk=th==='dark';
    const CPKc={H:'#f2f4f3',O:'#e5484d',N:dk?'#4a7bdd':'#3d6fd6',Cl:'#2fb35a',C:dk?'#717a85':'#5b6470',S:'#e8c32e'};
    const lineR=(col,gr)=>Math.min(...gr.map(x=>contrast(col,x))),outR=(col,ground,fill)=>{const g=Math.min(...ground.map(x=>contrast(col,x)));if(g>=3||!fill)return g;
      const carried=ground.every(x=>contrast(fill,x)>=3);return carried?Math.max(g,contrast(col,fill)):g};
    const S=CT[th+' strokes']={
      'bench line --ink, 4 px, on the panel':lineR(c.ink,[c.panel]),
      'close-up pointer lines --muted, 3 px, on the panel':lineR(c.muted,[c.panel]),
      'pointer ring on the cylinder --ink, 4 px, on --card2':lineR(c.ink,[c.card2]),
      'pointer ring on the beaker --ink, 4 px, on --water':lineR(c.ink,[c.water]),
      'pointer ring on the bottle #ffffff, 4 px, on the brown glass (#7b4a22, #9a6434, under the liquid line +12% white)':lineR('#ffffff',GL),
      'strike line #3b2f1a, 4 px, on the old label #efe3c2':lineR('#3b2f1a',['#efe3c2']),
      'shelf bracket and its end ticks --ink, 4 px, on the panel':lineR(c.ink,[c.panel]),
      'shelf ending outline --accent, 4 px, on the label --card':lineR(c.accent,[c.card]),
      'acidic-H ring --e, 6 px, on its --card casing':lineR(c.e,[c.card]),
      'acidic-H ring --e on --water (the casing invisible there)':lineR(c.e,[c.water]),
      'acidic-H ring where it crosses the O sphere: ring or casing against the O (lit, edge)':Math.min(...OSH.map(o=>Math.max(contrast(c.e,o),contrast(c.card,o)))),
      'bond sticks, rim or core, on the panel and --water (H, O, N, Cl, C, S)':Math.min(...Object.values(CPKc).map(col=>Math.min(...[c.panel,c.water].map(gd=>Math.max(contrast(mx(col,'#000000',.5),gd),contrast(mx(col,'#ffffff',.15),gd)))))),
      'close-up circles --ink, 4 px, on the panel and on their fill (--card, --water)':lineR(c.ink,[c.panel,c.card,c.water]),
      'cylinder outline --ink, 4 px, on the panel (body --card2)':outR(c.ink,[c.panel],c.card2),
      'beaker outline --ink, 4 px, on the panel (liquid --water)':outR(c.ink,[c.panel],c.water),
      'bottle outlines --ink, 4 px, on the panel (glass #7b4a22 to #9a6434)':outR(c.ink,[c.panel],'#7b4a22'),
      'bottle caps --ink, 3 px, round #2b2b2b, on the panel':outR(c.ink,[c.panel],'#2b2b2b'),
      'valve parts --ink, 3 px, round --metal, on the panel and --card2':outR(c.ink,[c.panel,c.card2],c.metal),
      'labels on the bottles --ink, 2 px, round --card or #efe3c2, on the glass':Math.min(outR(c.ink,GL,c.card),outR(c.ink,GL,'#efe3c2')),
      'label on the cylinder --ink, 2 px, round --card, on --card2':outR(c.ink,[c.card2],c.card),
      'shelf boards --ink, 4 px, round the wood #c79a5f, on the panel':outR(c.ink,[c.panel],'#c79a5f'),
      'water box edge --ink, 3 px, on the panel (fill --water)':outR(c.ink,[c.panel],c.water),
      'kept word tiles --ink, 3 px, on the panel (fill --card2)':outR(c.ink,[c.panel],c.card2),
      'added piece --accent, 4 px, on the panel (fill --accent-soft)':outR(c.accent,[c.panel],c.soft),
      'removed ending, dashed --muted, 3 px, on the panel (fill --card2)':outR(c.muted,[c.panel],c.card2),
      'dashed slots ("?", "formula ?") --muted, 3 px, on the panel':lineR(c.muted,[c.panel]),
      'charge tile edges and sockets --e, --an, --metal, 3 px, on the panel':Math.min(lineR(c.e,[c.panel]),lineR(c.an,[c.panel]),lineR(c.metal,[c.panel])),
      'the − marks --an, --metal, 6 px, on their tints':Math.min(lineR(c.an,[c.tAn]),lineR(c.metal,[c.tMetal])),
      'parentheses --accent on the panel':lineR(c.accent,[c.panel]),
      'charge badges --ink, 3 px, round --card2, on the panel, --water and the atom they touch':Math.min(...[c.panel,c.water,...Object.values(CPKc)].map(gd=>outR(c.ink,[gd],c.card2))),
      'chips --cat, --muted, 3 px, round --card, on --water':Math.min(outR(c.cat,[c.water],c.card),outR(c.muted,[c.water],c.card))};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: every stroke 3:1 or more against what it is drawn on (${Object.keys(S).length} strokes; lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,S);
    CT[th+' fills (reported)']={'--water on the panel':contrast(c.water,c.panel),'--metal on the panel':contrast(c.metal,c.panel),'H #f2f4f3 on --water':contrast('#f2f4f3',c.water),'S #e8c32e on the panel':contrast('#e8c32e',c.panel),
      'brown glass #7b4a22 on the panel':contrast('#7b4a22',c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's paused clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);await cp.evaluate(F.PANEL92);
  const snap=id=>cp.evaluate(id=>{const m=Deck.sims[id],me=m.meta(),c=me.cur||{},r=c.rec||{};return {kf:r.kf!=null?r.kf:c.kf,clock:c.clock,atoms:r.atoms||null,tiles:r.tiles||null}},id);
  const disp=(a,b)=>{if(a.atoms&&b.atoms){let mx=0;b.atoms.forEach(q=>{const p=a.atoms.find(p=>p.id===q.id&&p.g===q.g)||a.atoms.find(p=>p.id===q.id);if(p)mx=Math.max(mx,Math.hypot(q.x-p.x,q.y-p.y))});return mx}
    if(a.tiles&&b.tiles){let mx=0;b.tiles.forEach(q=>{const p=a.tiles.find(p=>p.id===q.id);if(p)mx=Math.max(mx,Math.hypot(q.x-p.x,q.y-p.y))});return mx}return null};
  const step=ms=>cp.clock.runFor(ms);
  const grab=id=>cp.evaluate(id=>{const c=document.getElementById(id).querySelector('canvas');window.__pix0=c.getContext('2d').getImageData(0,0,c.width,c.height).data},id);
  const changed=id=>cp.evaluate(id=>{const c=document.getElementById(id).querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,a=window.__pix0;let n=0;
    if(!a||a.length!==d.length)return -1;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-a[i])>64||Math.abs(d[i+1]-a[i+1])>64||Math.abs(d[i+2]-a[i+2])>64)n++;return n},id);
  const motions=[];
  for(const [sim,prev,st,ms] of F.MOVERS){const x=first(sim,st);
    await cp.evaluate(([i,id,prev])=>{Deck.go(i,0);Deck.sims[id].set(prev,true)},[x.i,x.host,prev]);await step(400);const rest=await snap(x.host);await grab(x.host);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,st]);
    const paints=[];let t=0;const sample=async upto=>{while(t<upto){await step(1000/60);t+=1000/60;const s=await snap(x.host);paints.push(Object.assign({t},s))}};
    await sample(150);const a150=paints[paints.length-1],pix150=await changed(x.host);
    const looks=[];for(const q of [.2,.4,.6,.8]){await sample(q*ms);const o=await overlap(cp),v=await cp.evaluate(id=>({panel:window.__panel92(id),font:Deck.sims[id].minFont,out:Deck.sims[id].outText}),x.host);looks.push({at:Math.round(t),hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}
    const tm=Math.min(1100,ms/2);await sample(Math.max(t,tm));const aMid=paints.filter(p=>p.t<=tm+1).pop()||paints[paints.length-1];await sample(1100);
    await sample(ms+300);const aEnd=paints[paints.length-1];const picA=await cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await sample(ms+600);const aEnd2=paints[paints.length-1];const picB=await cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    /* displacement: the recorded tiles or spheres (a sub-pixel shift of a long edge changes many pixels, so these are judged by it); a
       drawing or scene that records none (jar, the 3D ions: fades only) is judged by its pixels at 150 ms (a channel changed by more than 64 of 255) */
    const d=(a,b)=>{const v=disp(a,b);return v==null?0:v};
    const d150=d(rest,a150),dMid=d(rest,aMid),kfMid=Math.abs((aMid.kf||0)-(rest.kf||0)),k1=aEnd.kf;
    let least=null,peak=0;
    if(sim==='oxy'&&st==='acetic/pass'){const R0=rest.atoms,R1=aEnd.atoms,gap=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)-(p.d+q.d)/2,at=(A,p)=>A&&A.find(a=>a.id===p.id);
      const PA=paints.filter(p=>p.atoms);PA.forEach((P,j)=>{const A=P.atoms;for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++){const p=A[a],q=A[b];if(p.g===q.g&&p.id!=='h'&&q.id!=='h')continue;
        const g0=at(R0,p)&&at(R0,q)?gap(at(R0,p),at(R0,q)):99,g1=at(R1,p)&&at(R1,q)?gap(at(R1,p),at(R1,q)):99;if(g0<8||g1<8)continue;const v=gap(p,q);if(least==null||v<least)least=v}
        if(j){const Q=PA[j-1],dt=P.clock-Q.clock;if(dt>1e-4)peak=Math.max(peak,disp(Q,P)/dt)}})}
    const M={sim,prev,st,ms,d150:Math.round(d150*100)/100,pix150,dMid:Math.round(dMid*10)/10,at:tm,kfMid:Math.round(kfMid*1000)/1000,atEnd:k1,still:picA===picB,least:least==null?null:Math.round(least*10)/10,peak:Math.round(peak*10)/10,looks};
    motions.push(M);
    ok(`${sim} ${prev} → ${st} (${ms} ms) opens at rest: ${M.d150} px from the drawn state before at 150 ms (3 or less)${rest.tiles||rest.atoms?"":", "+pix150+" pixels visibly changed (600 or fewer)"}`,rest.tiles||rest.atoms?M.d150<=3:pix150<=600);
    ok(`${sim} ${prev} → ${st}: moving by ${tm} ms (${M.dMid} px; the drawn key ${M.kfMid} of a key)`,M.dMid>=5||M.kfMid>=.3);
    ok(`${sim} ${prev} → ${st}: at rest by ${ms+300} ms (the end key ${k1}; the picture unchanged 0.3 s later)`,M.still&&Math.abs(k1-Math.round(k1))<1e-6);
    if(M.least!=null)ok(`${sim} ${st}: on every paint spheres of different particles stay apart (least gap ${M.least} px, bonded pairs excepted); the fastest sphere ${M.peak} px/s (400 or less)`,M.least>=0&&M.peak<=400);
    const bad=looks.filter(m=>m.hits.length||m.panel==null||m.panel<12||m.font!=null&&m.font<36||m.out);
    ok(`${sim} ${st} during the move, at ${looks.map(m=>m.at).join(', ')} ms: overlaps ${looks.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...looks.map(m=>m.panel==null?-1:m.panel))} px, smallest label ${Math.min(...looks.map(m=>m.font==null?99:m.font))} px, text cut ${looks.reduce((s,m)=>s+m.out,0)}`,!bad.length,bad)}
  /* a press during a move finishes it first: the running segment to its key, a 0.3 s rest, then the next */
  const MID=[['swap','chloride/word','chloride/cut','chloride/swap',400,800,800],['tiles','so4/ions','so4/snap','so4/formula',450,900,700],['oxy','acetic/start','acetic/ring','acetic/pass',350,700,2000],['jar','hcl/gas','hcl/water','hcl/names',450,900,700],['shelf','bottles','names','diff',350,700,700]];
  for(const [sim,a,b,c,at,m1,m2] of MID){const x=first(sim,c);
    await cp.evaluate(([i,id,a])=>{Deck.go(i,0);Deck.sims[id].set(a,true)},[x.i,x.host,a]);await step(400);const k0=(await snap(x.host)).kf;
    await cp.evaluate(([id,b])=>Deck.sims[id].set(b),[x.host,b]);await step(at);await cp.evaluate(([id,c])=>Deck.sims[id].set(c),[x.host,c]);
    const K=[];let t=at;const T5=[at+Math.min(150,m1-at-60),m1-60,m1+150,m1+300+m2*.5,m1+300+m2+150];for(const q of T5)(await step(q-t),t=q,K.push(Math.round((await snap(x.host)).kf*1000)/1000));
    const good=K[0]>k0&&K[0]<k0+1&&K[1]<k0+1&&Math.abs(K[2]-(k0+1))<1e-6&&K[3]>k0+1&&K[3]<k0+2&&Math.abs(K[4]-(k0+2))<1e-6;
    ok(`${sim}: a press at ${at} ms into ${a} → ${b} finishes it first: drawn keys ${K.join(', ')} at ${T5.join(', ')} ms (moving, still moving, at rest on ${b}, on its way to ${c}, at rest)`,good,K)}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (44 stages: swap 14, shelf 3, jar 6, oxy 6, tiles 15; ${list.length} slides)`,stages.length===44&&F.STAGES.length===44,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-92.json',{res,floors,motions,contrast:CT,captions:capTable,reducedMotion:RMS,badges:badgeRows,clip:clipRow});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  motions.forEach(m=>console.log(`  move ${m.sim} ${m.prev} → ${m.st}: ${m.ms} ms, ${m.d150} px at 150 ms, ${m.dMid} px at ${m.at} ms, end key ${m.atEnd}${m.least!=null?', least gap '+m.least+' px, peak '+m.peak+' px/s':''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  badgeRows.forEach(r=>console.log(`  badges ${r.at}: `+r.fits.map(f=>f?`${f.mark} on ${f.on} touch ${f.touch} own2 ${f.own2} other ${f.other} circle ${f.circle} ring ${f.ring}${f.away!=null?' away '+f.away:''}`:'none').join('; ')));
  if(clipRow)console.log('  clip '+JSON.stringify(clipRow));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 9.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
