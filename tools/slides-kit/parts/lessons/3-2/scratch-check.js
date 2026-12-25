// Lesson 3.2 bench check (brief 01, P1 item 2): opens the scratch deck (build.py 3 2 --scratch), visits every stage of the six animations
// (42 stages: pom 3, trio 3, bond 3, graph 11, ptable 9, atom 13; atom p3cmp in two rooms) and asserts: every meta() fact of plan section
// 4, recomputed independently in facts.js from the reading (every radius, ionization energy, proton count, inner-electron count and outer
// level; the computed values of plan section 10 item 3); the graph (every point at its value on the axis scale and at an integer Z, the
// gaps exactly the nulls, no segment across a gap, the group 1 maxima and minima, the noble gas maxima, the dips); the table (every cell's
// place, every ramp weight linear, every symbol 4.5 : 1 on its fill, every ring 3 : 1 against what it touches, both themes, the no-value
// cells exactly the nulls); the geometry of plan section 10 item 4 (pom, bond, trio, atom); no outcome on a stage a prediction stands on;
// labels 36 px, shapes 60 px, the 12 px panel margin, a zoom sub-unit, no canvas text cut, the layout fitting its room; every stage change
// with motion on measured and the layout audit's overlap check at six moments of it, every tween 1,000 ms or less, the two plays 900 ms;
// the moving stages (pom two, atom ie1) and every stage opening at rest (the same picture at 150 ms, 1,100 ms and 3 s after the press
// that enters its slide, the stage's own); zoom crops whole (each unit's crop holds its declared box, and every chip whole or not at
// all) in both themes at 1920 × 1080 and 1366 × 768; the colors of plan section 3 (--rad, --ien: text 4.5 : 1 on the panel, --card,
// --card2, --slide and their .86 tints, marks 3 : 1, hue 15° or more from every Unit 3 hue; --pom1, --pom2 3 : 1) in both themes; no
// ellipsis on any canvas; no console errors. No live stage in 3.2.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/3-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
const toHex=s=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s);return m?'#'+[m[1],m[2],m[3]].map(v=>(+v).toString(16).padStart(2,'0')).join(''):s};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL32);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel32(id)}},[x.i,x.host]);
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
    const q=F.STAGES.filter(s=>s[0]===r.sim&&s[1]===r.stage);ok(`${key}: a stage of plan section 4`,q.length===1);q.forEach(([a,b,fn])=>{const [n,p,i]=fn(m);ok(n+(r.title.includes('(ex)')?' (slide 18 picture)':''),p,i)});
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* no outcome on a stage a prediction stands on (brief P1 item 2) */
  const fx=k=>(metas[k]||{}).facts||{},tx=k=>(metas[k]||{}).texts||[];
  const NO=[['pom:one','no second pom-pom, no number',()=>eq(fx('pom:one').centers,[4])&&!tx('pom:one').some(t=>/cm/.test(t))],
    ['trio:li','no fluorine',()=>(fx('trio:li').atoms||[]).length===1&&!tx('trio:li').some(t=>/fluorine|57 pm|9 protons/.test(t))],
    ['trio:f','no potassium',()=>(fx('trio:f').atoms||[]).length===2&&!tx('trio:f').some(t=>/potassium|203 pm|19 protons/.test(t))],
    ['bond:cloud','no pair, no "d"',()=>(fx('bond:cloud').nuclei||[]).length===1&&!tx('bond:cloud').some(t=>/^d:|d ÷ 2/.test(t))],
    ['graph:r23','no point past Z 17',()=>Math.max(...(fx('graph:r23').points||[]).map(p=>p.z))===17],
    ['ptable:plain','no ramp',()=>fx('ptable:plain').ramp==='neutral'],
    ['atom:lvl','no shield label or band',()=>(fx('atom:lvl').models||[]).every(M=>M.band==null)&&!tx('atom:lvl').some(t=>/shield|inner electrons/.test(t))],
    ['atom:g1','no rubidium value and no disk size',()=>!(fx('atom:g1').disks||[]).some(d=>d.z===37)&&!tx('atom:g1').some(t=>/220/.test(t))],
    ['atom:ie0','no ion, no energy chip',()=>!tx('atom:ie0').some(t=>/Na⁺|Na\^\+|energy in|removed|kJ/.test(t))&&(fx('atom:ie0').models||[])[0].outerCircle===true],
    ['ptable:ihal','no bromine value, its cell plain',()=>!tx('ptable:ihal').some(t=>/1140/.test(t))&&(fx('ptable:ihal').cells||[]).find(c=>c.z===35).w==null],
    ['graph:rteeth','symbols only, no rubidium or bromine value',()=>eq(fx('graph:rteeth').labels,['Li','Na','K','Rb','Cs'])&&!tx('graph:rteeth').some(t=>/220|1140/.test(t))],
    ['graph:ipeaks','symbols only, no rubidium or bromine value',()=>(fx('graph:ipeaks').labels||[]).every(l=>/^[A-Z][a-z]?$/.test(l))&&!tx('graph:ipeaks').some(t=>/220|1140|\bBr\b/.test(t))]];
  NO.forEach(([k,what,fn])=>{let p=false;try{p=fn()}catch(e){p=false}ok(`${k}: ${what}`,p,{texts:tx(k)})});
  {const G=Object.keys(metas).filter(k=>k.startsWith('graph:'));ok(`no stage of graph shows rubidium's radius or bromine's ionization energy (${G.length} stages)`,G.every(k=>!tx(k).some(t=>/\b220\b|\b1140\b/.test(t))))}
  /* the arithmetic of the lesson sheet's printed values, recomputed in facts.js; the reading's own pos() and levels() */
  ok(`every computed value of plan section 10 item 3 equals facts.js (${F.ARITH.length}: ${F.ARITH.map(a=>a[2]).join('; ')})`,F.ARITH.every(a=>String(a[1])===String(a[2])),F.ARITH.filter(a=>String(a[1])!==String(a[2])));
  ok(`the RSC layout worked in facts.js equals the reading's pos() for all ${F.CELLS.length} elements; the shells worked from period and group equal the reading's levels() for every main-group element of Z 1 to 56 (${F.RDIFF.length} and ${F.LDIFF.length} disagreements)`,F.CELLS.length===118&&!F.RDIFF.length&&!F.LDIFF.length,{r:F.RDIFF,l:F.LDIFF});
  const badT=allTexts.filter(x=>/…|\.\.\./.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>300,badT);
  /* the colors: both themes */
  const CT={};
  for(const th of ['light','dark']){await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th)},th);
    const c=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const tok=n=>hex(v(n));const card=tok('card'),slide=tok('slide'),panel=hex(Deck.mix(card,slide,.5));
      const T={};['rad','ien','pom1','pom2','ink','muted','e','an','warm','accent','ok','bad','line','card2'].forEach(n=>T[n]=tok(n));
      return {card,slide,panel,T,tint:{rad:hex(Deck.mix(T.rad,card,.86)),ien:hex(Deck.mix(T.ien,card,.86)),e:hex(Deck.mix(T.e,card,.86)),muted:hex(Deck.mix(T.muted,card,.86)),bright:hex(Deck.mix(T.muted,card,.7))},
        cats:['s','p','d','f','metal','nonmetal','metalloid','unknown'].map(k=>tok('c-'+k))}});
    const T=c.T,hx=n=>F.hue(T[n]);CT[th]={tokens:T};
    /* the gates of plan section 3 for --rad and --ien */
    for(const k of ['rad','ien']){const g={['on the panel']:contrast(T[k],c.panel),['on --card']:contrast(T[k],c.card),['on --card2']:contrast(T[k],T.card2),['on --slide']:contrast(T[k],c.slide),['on its .86 tint']:contrast(T[k],c.tint[k])};
      const lo=Math.min(...Object.values(g)),hues=Object.fromEntries(['accent','an','e','warm','ok','bad'].map(n=>[n,F.hueD(hx(k),hx(n))]).concat(c.cats.map((col,i)=>['c-'+['s','p','d','f','metal','nonmetal','metalloid','unknown'][i],F.hueD(hx(k),F.hue(col))])));
      const hmin=Math.min(...Object.values(hues));CT[th]['--'+k]={value:T[k],hue:Math.round(hx(k)),...g,['mark on the panel']:contrast(T[k],c.panel),['closest hue']:hmin};
      ok(`${th} theme: --${k} ${T[k]} (hue ${Math.round(hx(k))}°) as text 4.5 : 1 or more on the panel, --card, --card2, --slide and its .86 tint (lowest ${lo.toFixed(2)} : 1), as a mark 3 : 1 on the panel`,lo>=4.5&&g['on the panel']>=3,g);
      ok(`${th} theme: --${k} 15° or more in hue from every Unit 3 hue (closest ${hmin.toFixed(1)}°)`,hmin>=15,hues)}
    for(const k of ['pom1','pom2']){const v=contrast(T[k],c.panel);CT[th]['--'+k]={value:T[k],['on the panel']:v};ok(`${th} theme: --${k} ${T[k]} 3 : 1 or more on the panel (${v.toFixed(2)})`,v>=3)}
    const X={'count chips --an on --card':contrast(T.an,c.card),'+Z --e on the nucleus tint':contrast(T.e,c.tint.e),'labels and symbols --ink on the panel':contrast(T.ink,c.panel),'captions, ticks --muted on the panel':contrast(T.muted,c.panel),
      'word chips --ink on --card2':contrast(T.ink,T.card2),'atomic number --e on the panel':contrast(T.e,c.panel),'electrons in the rows --an on the panel':contrast(T.an,c.panel),'no-value symbols --muted on --card2':contrast(T.muted,T.card2),
      'count chips --an on the shield band':contrast(T.an,c.tint.muted),'+Z --e on the brightened band? (the nucleus covers it)':contrast(T.e,c.tint.e)};
    const xl=Object.entries(X).sort((a,b)=>a[1]-b[1])[0];CT[th].texts=X;ok(`${th} theme: the other canvas texts 4.5 : 1 or more against their fills (lowest ${xl[0]} ${xl[1].toFixed(2)})`,xl[1]>=4.5,X);
    const M={'the "−" --card on an electron --an':contrast(c.card,T.an),'pull arrows --ink on the panel':contrast(T.ink,c.panel),'pull arrows --ink on the shield band':contrast(T.ink,c.tint.bright),'rings and bands --accent on the panel':contrast(T.accent,c.panel),
      'the ring --accent on its --card halo':contrast(T.accent,c.card),'inner rings --muted on the panel':contrast(T.muted,c.panel),'inner rings --muted on the band':contrast(T.muted,c.tint.muted),'the nucleus edge --e on the panel':contrast(T.e,c.panel),
      'the dashed outer circle --rad on the panel':contrast(T.rad,c.panel),'graph points --rad on the panel':contrast(T.rad,c.panel),'graph points --ien on the panel':contrast(T.ien,c.panel),'the graph line --muted on the panel':contrast(T.muted,c.panel),
      'the ruler edge --ink on the panel':contrast(T.ink,c.panel),'the ruler ticks --ink on --card2':contrast(T.ink,T.card2)};
    const ml=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];CT[th].marks=M;ok(`${th} theme: marks, edges, rings, points and arrows 3 : 1 or more against what they cross (lowest ${ml[0]} ${ml[1].toFixed(2)})`,ml[1]>=3,M);
    /* the ramps, cell by cell: the symbol's ink on its fill; the ring's halo; the strongest fill */
    for(const st of ['rcolor','icolor']){const x=list.find(r=>r.sim==='ptable'&&r.stage===st);await page.evaluate(([i])=>Deck.go(i,0),[x.i]);await L.wait(page,150);
      const cells=await page.evaluate(id=>{const m=Deck.sims[id].meta();return (m.facts||{}).cells||[]},x.host);
      const R=cells.filter(q=>q.w!=null).map(q=>({sym:q.sym,w:q.w,fill:toHex(q.fill),ink:toHex(q.ink),cr:contrast(toHex(q.ink),toHex(q.fill))})),lo=R.reduce((a,b)=>b.cr<a.cr?b:a);
      const strong=R.reduce((a,b)=>b.w>a.w?b:a),weak=R.reduce((a,b)=>b.w<a.w?b:a);
      CT[th][st]={cells:R.length,lowest:lo.sym+' '+lo.cr.toFixed(2),strongest:{sym:strong.sym,fill:strong.fill,ink:strong.ink,cr:+strong.cr.toFixed(2)},weakest:{sym:weak.sym,fill:weak.fill,ink:weak.ink,cr:+weak.cr.toFixed(2)},
        ringOnHalo:+contrast(T.accent,c.card).toFixed(2),haloOnStrongest:+contrast(c.card,strong.fill).toFixed(2),ringOnStrongest:+contrast(T.accent,strong.fill).toFixed(2)};
      ok(`${th} theme, ptable ${st}: every ramped symbol 4.5 : 1 or more on its fill (${R.length} cells; lowest ${lo.sym} ${lo.cr.toFixed(2)} : 1; the inks #000000 and #ffffff)`,lo.cr>=4.5&&R.length===(st==='rcolor'?31:88),R.filter(q=>q.cr<4.5));
      ok(`${th} theme, ptable ${st}: an --accent ring is 3 : 1 or more against what it touches, its --card halo (${contrast(T.accent,c.card).toFixed(2)}); the halo against the strongest fill ${contrast(c.card,strong.fill).toFixed(2)}, the ring against the strongest fill ${contrast(T.accent,strong.fill).toFixed(2)} (reported)`,contrast(T.accent,c.card)>=3)}}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: the change's length (the time of the canvas's last paint), then the overlap check at six moments */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL32);const glides=[];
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
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel32(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const PLAYS={'pom:two':[850,1000],'atom:ie1':[850,1000]},isPlay=g=>!!PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!isPlay(g)),pl=moving.filter(isPlay),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the reveals ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (700 ms tweens, 1,000 ms or less to the last paint); the plays ${pl.map(g=>g.sim+' '+g.to+' '+g.ms+' ms').join(', ')}`,
    glides.length===36&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000)&&pl.length===2&&pl.every(g=>g.ms>=PLAYS[g.sim+':'+g.to][0]&&g.ms<=PLAYS[g.sim+':'+g.to][1]),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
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
  ok(`every bench slide opens at rest with motion on (${SR.length} slides, the moving stages pom two and atom ie1 among them): the same picture at 150 ms, 1100 ms and 3 s, the stage's own`,SR.every(r=>!r.bad.length),SR.filter(r=>r.bad.length));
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
  ok(`every stage of section 4 has a scratch slide (42 stages: pom 3, trio 3, bond 3, graph 11, ptable 9, atom 13; ${list.length} slides)`,stages.length===42&&F.STAGES.length===42&&list.length===43,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-32.json',{res,glides,floors,contrast:CT,starts:SR,crops:CR,arithmetic:F.ARITH});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps').join('; '):''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+JSON.stringify(v)));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 3.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
