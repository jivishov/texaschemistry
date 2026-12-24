// Lesson 2.2 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 2 2 --scratch), visits every stage of the six
// animations (35 stages, brief A1: iodinePair 3, atomScale 5, chadwick 5, buildAtom 9, isoSymbol 2, ionMeter 11) in every room the bench
// gives it and asserts every meta() fact of plan section 4 and brief A2, recomputed independently in facts.js from the lesson sheet and
// the reading (unit2/reading-2-2.html): the counts, elements, Z, A, A − Z, charges, kinds and symbols per stage; the nucleus share of
// carbon-12 (99.97%, shown only as "more than 99.9%"); the radiation's bend 0; the equal-mass transfer; ruthConvention on `known` (and
// 2.1's RUTH_E); the packing against the reading's nucleons() and each nucleon's visible share (85% or more); the least clear space
// between electrons (12 px), from electrons to the nucleus (16 px), and from any disc to any label; no two discs overlapping but packed
// nucleons; the same carbon-12 drawing in its three copies; the painter's smallest label (36 px) and shape (60 px; 48 px for plan call
// 12's exceptions) per stage, small discs only as details of a larger figure; a zoom sub-unit per stage; the 12 px panel margin; no
// canvas text cut at an edge; the layout fitting its room; no answer on a stage a check or prediction stands on; the forbidden words per
// stage and for the stage's place in the deck; no --neu fill before chadwick's knock; word chips --card2, never green or red; the
// captions and badges per stage. Also: every stage change with motion on at five moments of its length by the layout audit's own overlap
// check (each play from its own start stage, each other stage from the stage before it); the tweens 500 to 900 ms (measured to the last
// paint: 450 to 1000) and the plays at their lengths; a press during a play (the play goes on to its end, rests 0.3 s, then the next
// stage), a double press, Back during a play; reduced motion (a play is one jump to its end); every first stage and every moving stage
// opening at rest (its canvas at 150 ms, 1100 ms and 3 s after the press that enters it the same picture, the stage's own); the contrast
// of the canvas texts, chips, badge, signs, symbols, discs, ticks and lines in both themes; no live stage; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/2-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,r1}=F;
/* the canvas's own fill and text events, in draw order, on the record the layout audit keeps for each draw (fill style, text, alpha) */
function events(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fl=P.fill,sk=P.stroke;
  const rec=(c,kind,v,t)=>{const h=c.canvas&&c.canvas.parentNode,B=h&&h.__boxes;if(!B||c.globalAlpha<=.01)return;
    (B.ev||(B.ev=[])).push([kind,typeof v==='string'?v:'gradient',t==null?null:String(t),Math.round(c.globalAlpha*100)/100])};
  P.fillText=function(s){rec(this,'text',this.fillStyle,s);return ft.apply(this,arguments)};
  P.fill=function(){rec(this,'fill',this.fillStyle);return fl.apply(this,arguments)};
  P.stroke=function(){rec(this,'stroke',this.strokeStyle);return sk.apply(this,arguments)}}
const INIT='('+instrument.toString()+')();('+events.toString()+')();';
/* the plays: their own start stage and their length (plan section 4; since step 02's R1 every play lasts 1 s, PLAY_MS in sims.html, so it
   is at rest at the walk's capture 1.1 s after the press) */
const PM=1000;
const PLAY={'chadwick:fire':['setup',PM],'chadwick:fields':['fire',PM],'chadwick:knock':['fields',PM],'buildAtom:addp':['c12',PM],'buildAtom:addn':['c12',PM],
  'ionMeter:na+':['na',PM],'ionMeter:proton':['na',PM],'ionMeter:mg2+':['mg',PM],'ionMeter:o2-':['o',PM]};
/* plan call 12: 48 px for the chadwick alpha and proton discs, aluminum-27's nucleons and the ion meter's tally discs */
const FLOOR48=k=>/^chadwick:(fire|fields|knock)$|^buildAtom:al27$|^ionMeter:/.test(k);
const BADGED=['chadwick:setup','chadwick:fire','chadwick:fields','chadwick:knock'];
const CAPTIONED=['iodinePair:inside','atomScale:sum','chadwick:helium','isoSymbol:pair',...Object.keys(F.BUILD).map(s=>'buildAtom:'+s)];
const ATOMS=['atomScale:c12','atomScale:scale','atomScale:mass','atomScale:sum','buildAtom:c12','buildAtom:addp','buildAtom:addn','buildAtom:f19','buildAtom:al27','buildAtom:fe56'];
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:INIT});await page.evaluate(F.PANEL22);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const tok=th=>page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=s;return x.fillStyle};const T=n=>hex(v(n)),card=T('card'),slide=T('slide');
    const o={panel:hex(Deck.mix(card,slide,.5)),card,slide};['card2','ink','muted','e','warm','accent','an','cat','neu','glow','line','ok','bad'].forEach(n=>o[n]=T(n));
    ['e','cat','warm','muted'].forEach(n=>o['chip_'+n]=hex(Deck.mix(o[n],card,.86)));o.tagfill=hex(Deck.mix(o.muted,card,.9));
    o.anEdge=hex(Deck.mix(o.an,'#000000',.35));o.catEdge=hex(Deck.mix(o.cat,'#000000',.3));o.neuEdge=hex(Deck.mix(o.neu,'#000000',.3));o.chip_cat92=hex(Deck.mix(o.cat,card,.92));
    o.alphaEdge=th==='dark'?'#e8f0ec':'#1b302e';o.iEdge=hex(th==='dark'?Deck.mix('#940094','#ffffff',.5):Deck.mix('#940094','#000000',.35));o.plateTop=hex(Deck.mix(o.cat,card,.55));o.plateBot=hex(Deck.mix(o.an,card,.55));o.iHi=hex(Deck.mix('#940094','#ffffff',.45));o.iLo=hex(Deck.mix('#940094','#000000',.2));return o},th);
  const K={light:await tok('light')};
  const seen={},floors=[],metas={},allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,B=document.getElementById(id).__boxes||{labels:[],shapes:[],ev:[]};
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel22(id),dom:[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim()),
        discs:B.shapes.slice(1).filter(s=>s.disc).map(s=>s.disc),rects:B.shapes.slice(1).filter(s=>!s.disc).map(s=>({x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,kind:s.kind})),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),ev:B.ev||[]}},[x.i,x.host,f]);
  /* every stage in every room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,k=r.sim+':'+m.stage,key=r.sim+' '+m.stage+(f?' (frame '+f+', room '+m.room+')':' (room '+m.room+')'),C=K.light;seen[k]=1;if(!metas[k])metas[k]=Object.assign({},m,{__v:v});
    const fl=FLOOR48(k)?48:60;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    if(k==='isoSymbol:notation')ok(`${key}: no figure but the symbols and chips (no shape size declared, ${v.discs.length} discs drawn)`,m.minShape===null&&!v.discs.length);
    else ok(`${key}: shapes at ${fl} px or more (smallest ${m.minShape}${fl<60?'; plan call 12':''})`,m.minShape!=null&&m.minShape>=fl);
    /* the painter's discs: each 60 px across or more (48 where call 12 allows), or a detail of a larger figure: the shaker's holes inside
       its cap, the needle's 8 px hub at the dial's center */
    const small=v.discs.filter(d=>2*d.r<fl-.01).map(d=>{const inRect=v.rects.some(b=>d.cx-d.r>=b.x0&&d.cx+d.r<=b.x1&&d.cy-d.r>=b.y0&&d.cy+d.r<=b.y1),
        hub=m.dialC&&Math.hypot(d.cx-m.dialC[0],d.cy-m.dialC[1])<=.6&&Math.abs(d.r-m.hub)<=.1;return {r:r1(d.r),at:[r1(d.cx),r1(d.cy)],detail:inRect?'inside a larger shape':hub?'the needle\'s hub':null}});
    ok(`${key}: every drawn disc ${fl} px across or more${small.length?' but '+small.length+' details ('+[...new Set(small.map(s=>s.detail))].join(', ')+')':''} (smallest ${v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):'none'} px with its keyline)`,small.every(s=>s.detail),small);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.R?m.R.join(' × '):''})`,m.fits===true,m.room);
    ok(`${key}: no status badge in the DOM (the canvas draws it)`,!v.dom.length,v.dom);
    /* the clear space from every disc to every label not inside a disc (a sign belongs to its disc), and no two discs overlapping but
       the packed nucleons of a nucleus */
    const own=l=>v.discs.some(d=>l.x0>=d.cx-d.r-1&&l.x1<=d.cx+d.r+1&&l.y0>=d.cy-d.r-1&&l.y1<=d.cy+d.r+1);
    let lg=Infinity,lw=null;v.labels.filter(l=>!own(l)).forEach(l=>v.discs.forEach(d=>{const dx=Math.max(l.x0-d.cx,0,d.cx-l.x1),dy=Math.max(l.y0-d.cy,0,d.cy-l.y1),g=Math.hypot(dx,dy)-d.r;if(g<lg){lg=g;lw=l.t}}));
    ok(`${key}: every label (its em box) clear of every disc it does not sit in (least ${isFinite(lg)?r1(lg)+' px, "'+lw+'"':'no disc'}; 4 px or more)`,!isFinite(lg)||lg>=4,{lg,lw});
    const A=m.atom,nuc=d=>k==='isoSymbol:pair'||(A&&A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)),ov=[];
    for(let a=0;a<v.discs.length;a++)for(let b=a+1;b<v.discs.length;b++){const p=v.discs[a],q=v.discs[b],d=Math.hypot(p.cx-q.cx,p.cy-q.cy);
      if(d<p.r+q.r-.01&&d+Math.min(p.r,q.r)>Math.max(p.r,q.r)+.01&&!(nuc(p)&&nuc(q)))ov.push([[r1(p.cx),r1(p.cy),r1(p.r)],[r1(q.cx),r1(q.cy),r1(q.r)]])}
    ok(`${key}: no two discs overlap (but packed nucleons; nested rings are around their disc)`,!ov.length,ov);
    /* words: none on any stage; the deck's order; the badge and the caption per stage */
    const T=m.texts||[],J=T.join(' ');T.forEach(t=>allTexts.push({at:key,t}));
    const bad=T.filter(t=>F.ANY_STAGE.test(t)).concat(F.EARLY_NEU.includes(k)?T.filter(t=>F.NEUTRAL.test(t)):[],F.PRE_ISO(k)?T.filter(t=>/isotope/i.test(t)):[],F.PRE_ION(k)?T.filter(t=>/\b(ion|ions|cation|anion)\b/i.test(t)):[]);
    ok(`${key}: no ellipsis, average atomic mass or configuration${F.EARLY_NEU.includes(k)?'; no "neutral", "no charge" or "neutron" (before slide 6\'s answer)':''}${F.PRE_ISO(k)?'; no "isotope" (before slide 10)':''}${F.PRE_ION(k)?'; no "ion", "cation" or "anion" (before slide 12)':''}`,!bad.length,bad);
    ok(`${key}: the badge "Simulation only." ${BADGED.includes(k)?'on the canvas':'absent'}`,BADGED.includes(k)?T.includes(F.BADGE)&&m.badge===F.BADGE:!T.includes(F.BADGE)&&!m.badge,m.badge);
    ok(`${key}: the not-to-scale caption ${CAPTIONED.includes(k)?'under the enlarged nucleus':k==='atomScale:c12'?'"'+F.C12CAP+'" only (slide 7\'s recall)':'absent (no enlarged nucleus)'}${k==='atomScale:known'?'; Rutherford\'s own caption':''}`,
      CAPTIONED.includes(k)?m.caption===F.NOSCALE&&J.includes(F.NOSCALE):k==='atomScale:c12'?m.caption===F.C12CAP&&T.includes(F.C12CAP)&&!J.includes('A real'):!J.includes('Not to scale. A real')&&(k!=='atomScale:known'||J.includes(F.RUTH_CAP)),m.caption);
    /* the ion meter's words before slide 12's rule card (na, na+, proton): no "anion" or "cation"; na+'s kind chip "ion" */
    if(r.sim==='ionMeter'){const early=F.IM_EARLY.includes(m.stage),w=T.filter(t=>/\b(anion|cation)\b/.test(t));
      ok(`${key}: ${early?'no "anion" or "cation" on the canvas (before the rule card)'+(m.stage==='na+'?', the kind chip "ion"':''):'the dial\'s end words "anion" and "cation"'}`,early?!w.length&&(m.stage!=='na+'||m.shown.chips.includes('ion')):T.includes('anion')&&T.includes('cation'),w)}
    /* fills: no --neu before chadwick's knock (slide 6's answer), one on knock; no --ok or --bad anywhere; word chips --ink on --card2 */
    const fills=v.ev.filter(e=>e[0]==='fill').map(e=>e[1]),cols=v.ev.map(e=>e[1]);
    if(F.EARLY_NEU.includes(k))ok(`${key}: no --neu disc (${C.neu}) before slide 6's answer frame (${fills.length} fills)`,!fills.includes(C.neu),fills.filter(x=>x===C.neu).length);
    if(k==='chadwick:knock')ok(`${key}: the neutral particle is a --neu disc (${C.neu})`,fills.includes(C.neu));
    ok(`${key}: no green or red (--ok ${C.ok}, --bad ${C.bad}) in any fill, line or text`,!cols.includes(C.ok)&&!cols.includes(C.bad));
    const wc=v.ev.map((e,j)=>[e,j]).filter(([e])=>e[0]==='text'&&['stable','radioactive','iodine','carbon','nitrogen','fluorine','aluminum','iron','sodium','chlorine','magnesium','oxygen','ion','neutral atom','the element','the isotope','the charge'].includes(e[2]));
    wc.forEach(([e,j])=>{const f=v.ev.slice(0,j).reverse().find(x=>x[0]==='fill');ok(`${key}: the word chip "${e[2]}" --ink (${e[1]}) on --card2 (${f&&f[1]}), never green or red`,e[1]===C.ink&&f&&f[1]===C.card2,{text:e[1],fill:f&&f[1]})});
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,discMin:v.discs.length?r1(2*Math.min(...v.discs.map(d=>d.r))):null,discLabel:isFinite(lg)?r1(lg):null,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  for(const [sim,stage,fn] of F.STAGES){const m=metas[sim+':'+stage]||{missing:true};let out;try{out=fn(m)}catch(e){out=[`${sim} ${stage}: the facts (${e.message})`,false]}ok(out[0],out[1],out[2])}
  /* no answer on a stage a check or prediction stands on (brief A3) */
  for(const [k,fn] of Object.entries(F.NO_ANSWER)){const h=fn(metas[k]);ok(`${k.replace(':',' ')}: shows no answer (${h.length?h.join(' | '):'none of the answer\'s words, numbers, chips, needle or rings'})`,!h.length,h)}
  /* Rutherford's model on known: the convention (2.1's ruthConvention) and 2.1's RUTH_E */
  { const u=metas['atomScale:known'].ruth;F.ruthConvention([{at:'atomScale known',ruth:u}]).forEach(([n,p,i])=>ok(n,p,i));
    ok(`atomScale known: the electrons at 2.1's RUTH_E (${JSON.stringify(F.RUTH_E_21)}; drawn at ${u.angles.join('° and ')}° and ${u.frac.join(', ')} of the radius)`,eq(F.RUTH_E_21,u.angles.map((a,j)=>[a,u.frac[j]]))) }
  /* the drawn atoms: the packing (the reading's nucleons()), each nucleon's visible share, the electrons' clear space */
  const rel=A=>({n:A.nucleons.map(q=>[r1(q.x-A.x),r1(q.y-A.y),q.p?1:0]),e:A.electrons.map(e=>[r1(e[0]-A.x),r1(e[1]-A.y)])});
  for(const k of ATOMS){const m=metas[k],A=m.atom,v=m.__v,gp=F.atomGaps(A,m.p,m.n);
    if(A.nucleons.length){const [p,n]=[m.p,m.n],rb=A.rb,pk=F.packing(A,p,n,rb),base=k==='buildAtom:addp'||k==='buildAtom:addn'?F.packing(metas['buildAtom:c12'].atom,6,6,30).flags:null;
      const flagsOk=base?eq(pk.flags.slice(0,12),base)&&pk.flags[12]===(k==='buildAtom:addp'?1:0):eq(pk.flags,pk.readingFlags);
      ok(`${k.replace(':',' ')}: ${pk.n} nucleons (${p} + ${n}) at the reading's nucleons() positions (rb ${rb}; within 0.6 px)${base?', carbon-12\'s twelve kept and one '+(k==='buildAtom:addp'?'proton':'neutron')+' added':', protons where the reading puts them'}`,pk.pos&&pk.n===p+n&&flagsOk,pk);
      const order=v.discs.filter(d=>A.nucleons.some(q=>Math.hypot(q.x-d.cx,q.y-d.cy)<=.6)).map(d=>({x:d.cx,y:d.cy,r:d.r-1.5})),vs=F.visible(order);
      ok(`${k.replace(':',' ')}: each nucleon disc 85% or more visible in the painter's order (least ${r1(Math.min(...vs)*100)}% of ${order.length})`,order.length===p+n&&Math.min(...vs)>=.85,vs.map(x=>r1(x*100)))}
    ok(`${k.replace(':',' ')}: ${A.electrons.length} electrons, each 12 px or more clear of every other (least ${gp.ee} px; the meta ${A.eeGap})${gp.en!=null?' and 16 px or more clear of the nucleus\'s edge (least '+gp.en+' px; the meta '+A.enGap+')':''}`,
      (gp.ee==null||gp.ee>=12)&&(gp.en==null||gp.en>=16)&&(gp.ee==null||Math.abs(gp.ee-A.eeGap)<=.2)&&(gp.en==null||Math.abs(gp.en-A.enGap)<=.2),gp);
    if(A.electrons.length>=8){const sp=F.eSpread(A,m.p,m.n);ok(`${k.replace(':',' ')}: the ${sp.n} electrons on no ring or shell: their distances from the center (${sp.min} to ${sp.max} px) spread over ${sp.spread}% of the band their centers may use (${sp.band.join(' to ')} px; 40% or more), at most ${sp.win} within ±10 px of one radius (${sp.at} px; 5 or fewer)`,sp.spread>=40&&sp.win<=5,sp)}
    if(m.labelGap!=null)ok(`${k.replace(':',' ')}: the atom's discs 12 px or more clear of every label (the meta's least ${m.labelGap} px)`,m.labelGap>=12,m.labelGap)}
  { const C3=['atomScale:c12','atomScale:sum','buildAtom:c12'].map(k=>[k,rel(metas[k].atom)]),R=F.nucleonsR(6,6,30).list.map(q=>[r1(q.x),r1(q.y),q.pr?1:0]);
    const same=C3.every(([,a])=>a.n.length===12&&a.e.length===6&&a.n.every((q,j)=>Math.hypot(q[0]-C3[0][1].n[j][0],q[1]-C3[0][1].n[j][1])<=.6&&q[2]===C3[0][1].n[j][2])&&a.e.every((e,j)=>Math.hypot(e[0]-C3[0][1].e[j][0],e[1]-C3[0][1].e[j][1])<=.6));
    ok(`the same carbon-12 drawing in its three copies (atomScale c12 and sum, buildAtom c12: 12 nucleons and 6 electrons at the same places around the center within 0.6 px, the same protons), the reading's packing`,
      same&&C3[0][1].n.every((q,j)=>Math.hypot(q[0]-R[j][0],q[1]-R[j][1])<=.6&&q[2]===R[j][2]),C3.map(([k,a])=>[k,a.e])) }
  /* the iodine and iron count discs, the isotope pair's nuclei */
  { const v=metas['buildAtom:fe56'].__v,c=metas['buildAtom:fe56'].count,A=metas['buildAtom:fe56'].atom;
    ok(`buildAtom fe56: iron-56's nucleus a count disc (radius ${c.r} px, 26 --cat and 30 --neu by angle), no nucleon drawn`,v.discs.some(d=>Math.abs(d.r-c.r-1.5)<=.1&&Math.hypot(d.cx-A.x,d.cy-A.y)<=.6)&&!A.nucleons.length&&c.p===26&&c.n===30);
    const iv=metas['iodinePair:inside'].__v;ok(`iodinePair inside: each nucleus (127 and 131 particles) a count disc (${iv.discs.filter(d=>d.r>60).length} drawn)`,iv.discs.filter(d=>d.r>60).length===2);
    const pv=metas['isoSymbol:pair'].__v,mid=(Math.min(...pv.discs.map(d=>d.cx))+Math.max(...pv.discs.map(d=>d.cx)))/2,two=[pv.discs.filter(d=>d.cx<mid),pv.discs.filter(d=>d.cx>=mid)];
    two.forEach((ds,j)=>{const vs=F.visible(ds.map(d=>({x:d.cx,y:d.cy,r:d.r-1.5})));ok(`isoSymbol pair: ${['carbon-12','carbon-14'][j]}'s ${ds.length} nucleons (60 px), each 85% or more visible (least ${r1(Math.min(...vs)*100)}%)`,ds.length===[12,14][j]&&Math.min(...ds.map(d=>2*(d.r-1.5)))>=60&&Math.min(...vs)>=.85,vs.map(x=>r1(x*100)))}) }
  /* the lesson sheet's values, worked in facts.js */
  const AR=[['carbon-12 nucleus share',Math.round(F.share(6,6,6)*100)/100,99.97],['carbon-12 nucleus mass (u)',Math.round((6*F.MP+6*F.MN)*1e4)/1e4,12.0956],['carbon-12 electrons (u)',Math.round(6*F.ME*10000)/10000,.0033],
    ['the charges p − e',Object.values(F.IONS).map(([p,e])=>p-e),[0,1,-1,-1,1,0,2,0,-2,3,3]],['the ion symbols',[[11,1],[17,-1],[12,2],[8,-2],[13,3]].map(([p,q])=>F.ionSym(p,q)),['Na⁺','Cl⁻','Mg²⁺','O²⁻','Al³⁺']],
    ['the needle angles 3− to 3+',[-3,-2,-1,0,1,2,3].map(F.deg),[180,150,120,90,60,30,0]],['carbon isotopes A',F.C_N.map(n=>6+n),[12,13,14]],['iodine A',F.I127.map(n=>53+n),[127,131]]];
  AR.forEach(([n,a,b])=>ok(`the lesson sheet's value: ${n} = ${JSON.stringify(b)} (worked in facts.js: ${JSON.stringify(a)})`,eq(a,b),a));
  /* the contrast of the canvas texts, chips, badge, signs, symbols, discs, ticks and lines: both themes */
  /* the cloud's tint where the electrons sit: the gradient (0.6 at 8 px, 0.22 at 0.55, 0 at the edge) at the innermost point of any
     electron disc on any drawn atom */
  const gradA=(r,Rc)=>{const t=Math.max(0,Math.min(1,(r-8)/(Rc-8)));return t<=.55?.6+(.22-.6)*t/.55:.22*(1-t)/(1-.55)};
  const CLOUD_E=Math.round(Math.max(...ATOMS.filter(k=>metas[k].atom.electrons.length).map(k=>{const A=metas[k].atom,g=F.atomGaps(A,metas[k].p,metas[k].n);return gradA(g.inner,A.Rc)}))*1000)/1000;
  const CT={};const over=(fg,a,bg)=>'#'+[1,3,5].map(i=>Math.round(parseInt(fg.slice(i,i+2),16)*a+parseInt(bg.slice(i,i+2),16)*(1-a)).toString(16).padStart(2,'0')).join('');
  const inkOn=f=>F.lumH(f)>.3?'#10201c':'#ffffff';
  for(const th of ['light','dark']){const c=K[th]=K[th]||await tok(th);
    const tint=n=>over(c[n],.24,c.panel),cloud=over(c.an,.6,c.panel),eTint=over(c.an,CLOUD_E,c.panel),bd=(f,e,bg)=>Math.max(contrast(f,bg),contrast(e,bg));
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions, the "?" and tick labels --muted on the panel':contrast(c.muted,c.panel),'A and Z --e on the panel':contrast(c.e,c.panel),
      '"anion" --an on the panel':contrast(c.an,c.panel),'"cation" --cat on the panel':contrast(c.cat,c.panel),'count chips --e on their fill':contrast(c.e,c.chip_e),'the charge chip --cat on its fill':contrast(c.cat,c.chip_cat92),
      'the mass chip --warm on its fill':contrast(c.warm,c.chip_warm),'"?" chips --muted on their fill':contrast(c.muted,c.chip_muted),'word chips --ink on --card2':contrast(c.ink,c.card2),'the badge --muted on its fill':contrast(c.muted,c.tagfill),
      'the unknown nucleus\'s "?" --muted on --card2':contrast(c.muted,c.card2),'tick labels --muted on the --an arc tint':contrast(c.muted,tint('an')),'tick labels --muted on the --muted arc tint':contrast(c.muted,tint('muted')),
      'tick labels --muted on the --cat arc tint':contrast(c.muted,tint('cat')),'the needle\'s tick --ink on the --an tint':contrast(c.ink,tint('an')),'the needle\'s tick --ink on the --cat tint':contrast(c.ink,tint('cat'))};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips, the badge and the dial's tick labels 4.5:1 or more against their fills and the tinted arcs (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const S=CT[th+' signs and symbols']={['"+" '+inkOn(c.cat)+' on --cat']:contrast(inkOn(c.cat),c.cat),['"−" '+inkOn(c.an)+' on --an']:contrast(inkOn(c.an),c.an),
      ['the iodine "I" '+inkOn('#940094')+' on #940094']:contrast(inkOn('#940094'),'#940094'),['the plates\' "+" --cat on the panel']:contrast(c.cat,c.panel),['the plates\' "−" --an on the panel']:contrast(c.an,c.panel),
      ['the alpha "+" #ffffff on #0b5951']:contrast('#ffffff','#0b5951')};
    const ls=Object.entries(S).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: "+" on --cat, "−" on --an, the iodine symbol on #940094 and the signs 3:1 or more (lowest ${ls[0]} ${ls[1].toFixed(2)}:1; the "I" on the sphere's highlight ${contrast(inkOn('#940094'),c.iHi).toFixed(2)}:1, on its shade ${contrast(inkOn('#940094'),c.iLo).toFixed(2)}:1, reported)`,ls[1]>=3,S);
    CT[th+' iodine sphere (reported)']={'the "I" on the highlight':contrast(inkOn('#940094'),c.iHi),'the "I" on the shade':contrast(inkOn('#940094'),c.iLo)};
    /* a disc against what it crosses by its boundary: its fill or its keyline, whichever stands out more (both reported) */
    const M=CT[th+' marks']={'--neu discs (fill or keyline) on the panel':bd(c.neu,c.neuEdge,c.panel),'--cat discs on the panel':bd(c.cat,c.catEdge,c.panel),'--an discs on the panel':bd(c.an,c.anEdge,c.panel),
      ['--an electrons on the cloud where they sit (its tint '+CLOUD_E+')']:bd(c.an,c.anEdge,eTint),'the dashed radiation --accent on the slide':contrast(c.accent,c.slide),'the dashed radiation --accent on the panel':contrast(c.accent,c.panel),
      'the marker --ink on the cloud\'s densest tint':contrast(c.ink,cloud),'leaders, ticks and the magnet --muted on the panel':contrast(c.muted,c.panel),'the needle, rings and outlines --ink on the panel':contrast(c.ink,c.panel),
      'the needle --ink on the --an tint':contrast(c.ink,tint('an')),'the block outlines --ink on --card2':contrast(c.ink,c.card2),'the flash --glow on the panel':contrast(c.glow,c.panel),
      'the alpha disc #0b5951 (fill or keyline) on the panel':bd('#0b5951',c.alphaEdge,c.panel),'the iodine sphere #940094 (fill or keyline) on the panel':bd('#940094',c.iEdge,c.panel)};
    CT[th+' disc fills and keylines (reported)']={'--neu fill':contrast(c.neu,c.panel),'--neu keyline':contrast(c.neuEdge,c.panel),'--cat fill':contrast(c.cat,c.panel),'--cat keyline':contrast(c.catEdge,c.panel),
      '--an fill':contrast(c.an,c.panel),'--an keyline':contrast(c.anEdge,c.panel),'--an fill on the cloud':contrast(c.an,eTint),'--an keyline on the cloud':contrast(c.anEdge,eTint),
      'alpha fill':contrast('#0b5951',c.panel),'alpha keyline':contrast(c.alphaEdge,c.panel),'iodine fill':contrast('#940094',c.panel),'iodine keyline':contrast(c.iEdge,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: --neu discs, particle discs, the dashed radiation (against the slide and the panel), the marker, leaders, ticks, needle, rings, outlines, the flash 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M)}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on (each play from its own start stage, each other stage from the stage before it): a first run
     measures the change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and 90% of that
     length and applies the layout audit's own overlap check there */
  const mo=await L.open({browser,init:INIT});await mo.page.evaluate(F.PANEL22);const glides=[];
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
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel22(id),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
    glides.push(g)}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms${g.play?', a play':''}), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>!g.play),pl=glides.filter(g=>g.play),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint: 450 to 1000; the scale shrink 900)`,
    glides.length===31&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  ok(`the plays at their lengths, each from its own start stage (measured to the last paint, within −100 to +150 ms): ${pl.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms+' ms ('+PLAY[g.sim+':'+g.to][1]+')').join(', ')}`,
    pl.length===Object.keys(PLAY).length&&pl.every(g=>g.ms>=PLAY[g.sim+':'+g.to][1]-100&&g.ms<=PLAY[g.sim+':'+g.to][1]+150),pl.map(g=>[g.to,g.ms]));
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
  const PR=[['chadwick','setup','fire',[[500,'fields']],'fields'],['buildAtom','c12','addp',[[500,'addn']],'addn'],['ionMeter','mg','mg2+',[[450,'o']],'o'],['ionMeter','na','na+',[[300,'cl-q']],'cl-q']];
  const presses=[];
  for(const [sim,prev,st,acts,fin] of PR){const d=PLAY[sim+':'+st][1],r=await runMotion(sim,st,prev,acts,d+((PLAY[sim+':'+fin]||[0,700])[1])+1500),sp=spans(r.S),c=pressCheck(r,sim,st,fin,acts[0][0],d);
    presses.push({sim,from:prev,to:st,press:acts,end:c.end,rest:c.rest,spans:sp});
    ok(`${sim} ${prev} → ${st}, a press at ${acts[0][0]} ms (to ${fin}${PLAY[sim+':'+fin]?', itself a play':''}): the play goes on to its end (${c.end} ms, its length ${d}), the canvas rests ${c.rest} ms, then ${fin}; motion spans ${sp.map(x=>x.join('–')).join(', ')}`,!c.bad.length,c.bad)}
  { const r=await runMotion('chadwick','fire','setup',[[300,'fields'],[600,'knock']],PM+300+PM+1500),sp=spans(r.S),c=pressCheck(r,'chadwick','fire','knock',600,PM);
    ok(`chadwick setup → fire, a double press (fields at 300 ms, knock at 600 ms): the play ends (${c.end} ms), rests ${c.rest} ms, then goes on to knock, the latest press, from its own start stage (spans ${sp.map(x=>x.join('–')).join(', ')})`,!c.bad.length,c.bad);presses.push({double:sp,end:c.end,rest:c.rest}) }
  { const r=await runMotion('buildAtom','addp','c12',[[500,'c12',true]],2000),sp=spans(r.S),bad=[];
    if(r.final!=='c12'||r.end!==r.ref)bad.push('ends at '+r.final);if(sp.some(x=>x[1]>600))bad.push('motion after Back: '+JSON.stringify(sp));
    ok(`buildAtom c12 → addp, Back at 500 ms (c12 set at once): the scene is c12 at once and stays (motion ends at ${sp.length?sp[sp.length-1][1]:0} ms)`,!bad.length,bad);presses.push({back:sp}) }
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: a play is one jump to its end */
  const RM=[];
  for(const [k,[from]] of Object.entries(PLAY)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{m.set(st);setTimeout(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),p:m.playing()})))},80)}))}),[x.i,x.host,from,st]);
    RM.push({k,from,same:r.same,run:r.p.run})}
  ok(`reduced motion: every play is one jump to its end (its picture 80 ms after the press is the stage set at once): ${RM.filter(r=>r.same&&!r.run).length} of ${RM.length}`,RM.length===9&&RM.every(r=>r.same&&!r.run),RM.filter(r=>!r.same||r.run));
  /* every first stage and every moving stage opens at rest: each reached by PageDown from the slide before it (PageUp from the slide
     after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the
     picture the stage gives when it is set at once from another stage */
  const STARTS=[...new Set(list.filter((r,k)=>!k||list[k-1].sim!==r.sim).map(r=>r.sim+':'+r.stage).concat(Object.keys(PLAY),['atomScale:scale']))];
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
  const stages=Object.keys(seen),want={iodinePair:3,atomScale:5,chadwick:5,buildAtom:9,isoSymbol:2,ionMeter:11};
  const per=Object.fromEntries(Object.keys(want).map(s=>[s,stages.filter(k=>k.startsWith(s+':')).length]));
  ok(`every stage of section 4 has a scratch slide (35 stages: ${Object.entries(per).map(([s,n])=>s+' '+n).join(', ')}; ${list.length} slides)`,stages.length===35&&F.STAGES.length===35&&eq(per,want)&&new Set(list.map(r=>r.sim+':'+r.stage)).size===35,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  Object.values(metas).forEach(m=>delete m.__v);
  L.save('scratch-check-22.json',{res,glides,floors,contrast:CT,presses,reduced:RM,starts:SR});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 2.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
