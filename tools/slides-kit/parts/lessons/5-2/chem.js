// Chemistry checks on the Lesson 5.2 deck (plan section 10, item 2): every meta() fact of plan section 4 on every placed animation at the
// deck's own stages (by slide id, host and stage, found from the deck's frames; the facts are facts.js, the same the bench's scratch-check
// asserts), the label and shape floors of every placed instance, the animation on screen with each check, every molar mass and every
// printed division in the slides' text recomputed, and the deck's text facts.
const L=require('../../../audits/lib'); // DECK and OUT from the environment (suite.py)
const fs=require('fs'),path=require('path'),{facts,show,M,SHEET,near,symbolCheck,paintedSymbols,crystalCheck,sameCount,symTxt,INSIDE,insideCheck}=require('./facts');
const {instrument}=require('../../../audits/layout'); // the painter's record of label and disc boxes (brief 01a: the symbols on slide 10's ions)
const sf=r=>r.replace(/,/g,'').replace(/^0\.0*/,'').replace('.','').length,num=s=>+String(s).replace(/,/g,'');
(async()=>{
  const {browser,page,errors}=await L.open({init:instrument});const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* every placed animation at every stage the deck shows */
  const placed=await page.evaluate(()=>{const out=[],seen=new Set();Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>fr.stage.forEach(x=>{const k=S.id+'|'+x.sim+'|'+x.s;if(seen.has(k))return;seen.add(k);
    out.push({s,f,sid:S.id,host:x.sim,sim:document.getElementById(x.sim).dataset.sim,stage:x.s})})));return out});
  let nf=0;
  for(const p of placed){const v=await page.evaluate(([s,f,h])=>{Deck.go(s,f);const m=Deck.sims[h];return {meta:m.meta(),minFont:m.minFont,outText:m.outText}},[p.s,p.f,p.host]);
    const t=`slide ${+p.sid.slice(1)} ${p.sim} ${p.stage}`;
    ok(`${t}: labels at 36 px or more, shapes at 60 px or more, nothing cut at the edge`,v.minFont>=36&&v.meta.minShape>=60&&v.outText===0,{font:v.minFont,shape:v.meta.minShape,out:v.outText});
    facts(p.sim,p.stage,v.meta).forEach(([n,pass,i])=>{nf++;ok(`slide ${+p.sid.slice(1)}: ${n}`,pass,pass?undefined:i)})}
  ok(`placed instances: ${placed.length} slide-stage pairs, ${nf} meta() facts`,placed.length>=60&&nf>=placed.length);
  /* the animation on screen with each check shows the check's own subject (question frame; answer frame where the plan names one) */
  const want={s06:['s06-sim','cell'],s07:['s07-sim','O2/seven'],s08:['s08-sim','H2O/mult'],s09:['s09-sim','CO2/formula','CO2/add'],s10:['s10-sim','CaOH2/formula','CaOH2/add'],s11:['s11-sim','pair'],
    s12:['s12-sim','count'],s15:['s15-sim','u'],s16:['s16-sim','one'],s17:['s17-sim','CaCO3/given','CaCO3/result'],s18:['s18-sim','H2Om/given','H2Om/result']};
  const at=await page.evaluate(w=>Object.fromEntries(Object.entries(w).map(([sid,[sim]])=>{const s=Deck.slides.findIndex(S=>S.id===sid),f=Deck.slides[s].frames.findIndex(fr=>fr.show.includes(sid+'-check'));
    Deck.go(s,f);const q=Deck.sims[sim].get();Deck.go(s,f+1);return [sid,[q,Deck.sims[sim].get(),f]]})),want);
  Object.entries(want).forEach(([sid,[sim,q,a]])=>ok(`slide ${+sid.slice(1)}: the check frame shows ${sim} at "${q}", the answer frame at "${a||q}"`,at[sid][0]===q&&at[sid][1]===(a||q),at[sid]));
  /* slide 6: carbon's box unlabeled on every frame that shows the cell stage (the prediction and the check) */
  const s6=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s06');return Deck.slides[s].frames.map((fr,f)=>{Deck.go(s,f);const m=Deck.sims['s06-sim'];return m.get()==='cell'?{f,labels:m.meta().labelsShown}:null}).filter(Boolean)});
  ok('slide 6: no labels on the cell stage (frames '+s6.map(x=>x.f).join(', ')+')',s6.length>=3&&s6.every(x=>!x.labels),s6);
  /* slide 11: the electron from the Na atom to the Cl atom (never from an ion) */
  {const m=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s11'),f=Deck.slides[s].frames.findIndex(fr=>fr.stage.some(x=>x.s==='hop'));Deck.go(s,f);return Deck.sims['s11-sim'].meta()});
    ok('slide 11: the electron goes from the Na atom to the Cl atom, which become Na⁺ and Cl⁻',m.electron.from==='Na atom'&&m.electron.to==='Cl atom'&&!m.electron.fromIon&&m.donor==='Na atom'&&m.acceptor==='Cl atom',m.electron)}
  /* slide 10, every frame that shows the ions (brief 01a): the symbols a reader can see on the spheres, from meta()'s projected centres and
     radii (no symbol's centre inside the disc of a nearer sphere) and from the painter's record (none under a disc painted after it):
     (NH₄)₂SO₄ N 2, H 8, S 1, O 4; Ca(OH)₂ Ca 1, O 2, H 2 */
  {const W={NH4SO4:{N:2,H:8,S:1,O:4},CaOH2:{Ca:1,O:2,H:2}};
    const fr=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s10');return Deck.slides[s].frames.map((x,f)=>{Deck.go(s,f);const m=Deck.sims['s10-sim'];m.redraw();const q=m.meta();
      return {f,stage:m.get(),ions:!!(q.shown&&q.shown.ions),fam:q.family,spheres:q.spheres||[],symbols:q.symbols,boxes:m.host.__boxes}}).filter(x=>x.ions)});
    ok(`slide 10: the ions drawn on frames ${fr.map(x=>x.f).join(', ')}`,fr.length>=3,fr.map(x=>x.f+' '+x.stage));
    fr.forEach(x=>{const want=W[x.fam],c=symbolCheck(x.spheres),pt=paintedSymbols(x.boxes);
      ok(`slide 10 frame ${x.f} (${x.stage}): drawn symbols ${symTxt(want)}, from the projected spheres (no centre inside a nearer disc) and from the painter's record (none under a later disc)`,
        !!want&&sameCount(c.count,want)&&!c.centreIn.length&&!c.boxIn.length&&sameCount(x.symbols,want)&&pt&&sameCount(pt.count,want)&&!pt.under.length,{spheres:c,painter:pt,meta:x.symbols})})}
  /* slide 11, every frame that shows the crystal picking out ions (brief 01b: pair on frames 1, 8 and 9, six on frame 2): every drawn ion
     opaque, none between alpha 0.01 and 0.99; pair: 27 drawn, the picked-out Na⁺ and Cl⁻ a front pair with clear symbols (from meta()'s
     projected spheres and from the painter's record); six: 7 drawn, symbols + 1 and − 6 clear (projected spheres and painter's record),
     no two spheres overlapping, six lines, the Na⁺ ringed */
  {const fr=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s11');return Deck.slides[s].frames.map((x,f)=>{Deck.go(s,f);const m=Deck.sims['s11-sim'];m.redraw();
      return {f,stage:m.get(),meta:m.meta(),boxes:m.host.__boxes}}).filter(x=>x.stage==='pair'||x.stage==='six')});
    ok(`slide 11: the crystal picks out ions on frames ${fr.map(x=>x.f+' ('+x.stage+')').join(', ')}`,fr.map(x=>x.f+x.stage).join()==='1pair,2six,8pair,9pair',fr.map(x=>x.f+' '+x.stage));
    fr.forEach(x=>{const m=x.meta,c=crystalCheck(m),S=m.spheres||[],B=x.boxes||{},sl=(B.labels||[]).filter(l=>l.scene);
      const under=l=>(B.shapes||[]).some(s=>s.disc&&s.i>l.i&&Math.hypot((l.x0+l.x1)/2-s.disc.cx,(l.y0+l.y1)/2-s.disc.cy)<s.disc.r);
      if(x.stage==='pair'){const pl=c.picked.map(q=>sl.find(l=>Math.abs((l.x0+l.x1)/2-q.lx)<=1&&Math.abs((l.y0+l.y1)/2-q.ly)<=1)).filter(Boolean);
        ok(`slide 11 frame ${x.f} (pair): 27 ions opaque, none between alpha 0.01 and 0.99, 25 lightened ${Math.round(m.lighten*100)}%; the picked-out Na⁺ and Cl⁻ ringed, uncovered, their symbols clear (projected spheres and painter's record)`,
          c.drawn===27&&c.opaque===27&&c.mid===0&&S.filter(q=>!q.pick&&q.light===m.lighten).length===25&&c.rings.join()==='Cl⁻,Na⁺'&&c.picked.length===2&&c.picked.every(q=>q.symbolClear&&(q.cover==null||q.cover>=0))&&
          pl.length===2&&pl.map(l=>l.text).sort().join()==='+,−'&&!pl.some(under),{drawn:c.drawn,mid:c.mid,picked:c.picked,painted:pl.length})}
      else{const sc=symbolCheck(S),pt=paintedSymbols(B),want={'Na⁺':1,'Cl⁻':6};
        ok(`slide 11 frame ${x.f} (six): 7 ions drawn opaque, 20 faded out, none between; symbols Na⁺ 1, Cl⁻ 6 clear of every nearer sphere (projected spheres) and none under a later disc (painter's record); no two spheres overlap (gap ${sc.gap==null?null:Math.round(sc.gap*10)/10} px); six lines; only the Na⁺ ringed`,
          c.drawn===7&&c.opaque===7&&c.hidden===20&&c.mid===0&&sameCount(sc.count,want)&&!sc.boxIn.length&&pt&&sameCount(pt.count,{'+':1,'−':6})&&!pt.under.length&&sc.gap>=0&&(m.lines||[]).length===6&&c.rings.join()==='Na⁺'&&c.ringGap>=0,
          {symbols:sc.count,boxIn:sc.boxIn,painter:pt,gap:sc.gap,lines:m.lines,rings:c.rings,ringGap:c.ringGap})}})}
  /* the caption "Atom colors show the element, not the charge" on screen: slide 10 every frame; slide 11 frames 3 and 4 only, where the inset
     draws the neutral Na and Cl atoms in element colors (brief 01a; frames 5 to 7 draw only Na⁺ and Cl⁻ in the ion colors) */
  {const cv=await page.evaluate(()=>['s10','s11'].map(id=>{const s=Deck.slides.findIndex(S=>S.id===id),e=document.getElementById(id+'-cap');
      return Deck.slides[s].frames.map((x,f)=>{Deck.go(s,f);return getComputedStyle(e).visibility==='visible'?f:null}).filter(f=>f!==null).concat([Deck.slides[s].frames.length])}));
    const [c10,c11]=cv.map(a=>({on:a.slice(0,-1),n:a[a.length-1]}));
    ok(`slide 10: the caption on every frame (${c10.on.length} of ${c10.n})`,c10.on.length===c10.n,c10);
    ok(`slide 11: the caption on frames 3 and 4 only (on: ${c11.on.join(', ')})`,c11.on.join()==='3,4',c11)}
  /* brief 01c: every frame of the deck that draws a canvas, the drawings inside the borders of their boxes (facts.js insideCheck, from
     meta().inside and the painter's record, measured with reduced motion so every stage is at rest): every label, shape and mark at least
     M px inside the panel's border; every drawing in a declared box at least P px inside it; each station's icon and word on one centre
     line. One line per slide that holds an animation, naming its frames and the closest margin and padding */
  {const rm=await L.open({browser,reduced:true,init:instrument});
    const fr=await rm.page.evaluate(()=>{const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((x,f)=>{Deck.go(s,f);
      S.el.querySelectorAll('.sim[data-sim]').forEach(h=>{const m=Deck.sims[h.id],cs=getComputedStyle(h),r=h.getBoundingClientRect();if(!m||cs.visibility!=='visible'||cs.display==='none'||!r.width||!r.height)return;
        m.redraw();out.push({s,f,sid:S.id,host:h.id,sim:h.dataset.sim,stage:m.get(),ins:m.meta().inside,boxes:h.__boxes})})}));return out});
    const by={};fr.forEach(x=>{(by[x.sid]=by[x.sid]||[]).push(Object.assign(x,{c:insideCheck(x.ins,x.boxes)}))});
    Object.entries(by).forEach(([sid,X])=>{const bad=X.filter(x=>x.c.fails.length),mn=k=>Math.min(...X.map(x=>x.c[k]).filter(v=>v!=null)),rw=X.filter(x=>x.c.rows);
      ok(`slide ${+sid.slice(1)} ${X[0].sim}: inside the borders on frames ${X.map(x=>x.f).join(', ')}: drawings ${INSIDE.M} px or more inside the panel (closest ${mn('minM')} px), ${INSIDE.P} px or more inside their boxes (closest ${mn('minP')} px)${rw.length?', station icons on their word\'s centre line (within '+Math.max(...rw.map(x=>x.c.rowMax))+' px)':''}`,
        !bad.length,bad.map(x=>'f'+x.f+' '+x.stage+': '+x.c.fails.join('; ')))});
    ok(`inside the borders: ${fr.length} frames with a canvas checked on ${Object.keys(by).length} slides`,fr.length>=100&&Object.keys(by).length>=13,{frames:fr.length,slides:Object.keys(by)});
    errors.push(...rm.errors)}
  /* text facts */
  const T=await page.evaluate(()=>{const c=e=>{if(!e)return null;const k=e.cloneNode(true);k.querySelectorAll('br').forEach(x=>x.replaceWith(' '));return k.textContent.replace(/\s+/g,' ').trim()},t=id=>c(document.querySelector('[id="'+id+'"],[data-b="'+id+'"]'));
    const slideText=[...document.querySelectorAll('.slide')].map(S=>{const k=S.cloneNode(true);k.querySelectorAll('.notes,script').forEach(n=>n.remove());k.querySelectorAll('br').forEach(x=>x.replaceWith(' '));return {id:S.id,text:k.textContent.replace(/\s+/g,' ')}});
    return {warm:[1,2,3].map(i=>t('s14-a'+i)),you:[1,2,3].map(i=>t('s19-a'+i)),
      sumHead:[...document.querySelectorAll('#s13 .g4col .colh p')].map(c),sum:[...document.querySelectorAll('#s13 .g4col')].map(k=>[...k.querySelectorAll('.cell')].map(c)),
      rate:[...document.querySelectorAll('#s25 .rev')].map(c),
      pred:[1,2,3].map(i=>{const k=document.getElementById('s24-p'+i);return {letter:c(k.querySelector('.opt.right b')),right:c(k.querySelector('.opt.right span')),reason:c(k.querySelector('.reason'))}}),
      q4:[1,2,3].map(i=>[...document.querySelectorAll('#s04-q'+i+' .opt span')].map(c)),
      es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[w.querySelector('.t').firstChild.textContent.trim(),w.querySelector('.es').textContent.replace(/[()]/g,'').trim()]),
      legend:[...document.querySelectorAll('#s05-leg>span')].map(c),cap:[t('s10-cap'),t('s11-cap')],dq:[...document.querySelectorAll('.dq p:not(.tag)')].map(c),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"],.checkrow')).map(s=>+s.id.slice(1)),
      periods:Deck.slides.map(S=>+S.period),n:Deck.slides.length,s21:t('s21-sample'),s23:t('s23-sample'),slideText}});
  ok('slide 14 warm-up answers: 164.09 g/mol (40.078 + 2 × 14.007 + 6 × 15.999); the isotope average; 58.44 g, one mole of formula units',
    T.warm[0]==='164.09 g/mol 40.078 + 2 × 14.007 + 6 × 15.999'&&show('Ca(NO3)2')==='164.09'&&near(40.078+2*14.007+6*15.999,164.086,1e-6)&&T.warm[1]==='Natural carbon is a mix of isotopes. The table gives the average.'&&T.warm[2]==='58.44 g, one mole of formula units'&&show('NaCl')==='58.44',T.warm);
  ok('slide 19 you-do answers: 0.171 mol (10.0 g ÷ 58.44 g/mol); 0.28 mol (5.0 g ÷ 18.02 g/mol); 37.0 g (0.500 mol × 74.09 g/mol)',
    T.you[0]==='0.171 mol. Less than 58.44 g, so less than one mole.'&&T.you[1]==='0.28 mol. Less than 18.02 g, so less than one mole.'&&T.you[2]==='37.0 g. Half of 74.09 g.'&&
    (10.0/58.44).toPrecision(3)==='0.171'&&(5.0/18.02).toPrecision(2)==='0.28'&&(0.500*74.09).toPrecision(3)==='37.0'&&show('Ca(OH)2')==='74.09',T.you);
  ok('slide 13 summary: element, diatomic element, molecular compound, ionic compound; particles; steps; C 12.011, O₂ 32.00, H₂O 18.02, (NH₄)₂SO₄ 132.13 g/mol',
    T.sumHead.join('|')==='element|diatomic element|molecular compound|ionic compound'&&T.sum.map(c=>c[0]).join('|')==='atoms|molecules|molecules|formula units'&&
    T.sum.map(c=>c[1]).join('|')==='read the table|double the atomic mass|count, multiply, add|the same; a parenthesis multiplies its group'&&
    T.sum.map(c=>c[2]).join('|')==='C 12.011 g/mol|O2 32.00 g/mol|H2O 18.02 g/mol|(NH4)2SO4 132.13 g/mol'&&show('O2')==='32.00'&&show('H2O')==='18.02'&&show('(NH4)2SO4')==='132.13',T.sum);
  ok('slide 25 review lines: slides 6 to 13; 15 and 16; 17 to 19',T.rate.join('|')==='Review: slides 6 to 13|Review: slides 15 and 16|Review: slides 17 to 19',T.rate);
  ok('slide 24 the three predictions: 32.00 g (B), the N and H atoms inside (B), divide by the molar mass (B), with the reasons',
    T.pred.map(p=>p.letter+' '+p.right).join('|')==='B 32.00 g|B the N and H atoms inside|B divide by the molar mass'&&T.pred[0].reason==='Oxygen gas is O2: two atoms, 2 × 15.999 = 32.00 g.'&&
    T.pred[1].reason==='A subscript after a parenthesis multiplies everything inside: 2 N and 8 H.'&&T.pred[2].reason==='Grams go on the bottom of the factor, so grams cancel.',T.pred);
  ok('slide 24 answers are the slide 4 options B',T.q4[0][1]==='32.00 g'&&T.q4[1][1]==='the N and H atoms inside'&&T.q4[2][1]==='divide by the molar mass',T.q4);
  const COG=[['molar mass','masa molar'],['average atomic mass','masa atómica promedio'],['atomic mass unit','unidad de masa atómica'],['diatomic molecule','molécula diatómica'],
    ['polyatomic ion','ion poliatómico'],['formula unit','unidad fórmula'],['crystal lattice','red cristalina'],['conversion factor','factor de conversión']];
  ok('slide 5 the eight Spanish cognates of the lesson sheet',JSON.stringify(T.es)===JSON.stringify(COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(path.dirname(L.DECK),'reading-5-2.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit5/reading-5-2.html)',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 5 legend: grams, moles, particles, cation, anion, atom',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  ok('slides 10 and 11: the caption "Atom colors show the element, not the charge" (on screen: slide 10 every frame, slide 11 frames 3 and 4, above)',T.cap.every(c=>c==='Atom colors show the element, not the charge'),T.cap);
  ok('the driving question in two sentences on the cover, the launch and the exit ticket',T.dq.length===3&&T.dq.every(d=>d==='No balance reads in moles. How can a chemist weigh out one mole of any substance?'),T.dq);
  ok('checkpoint 1 sample: 132.13 g/mol; checkpoint 3 sample: 10.0 g ÷ 342.30 g/mol = 0.0292 mol (3,423 is the product)',/132\.13 g\/mol/.test(T.s21)&&/10\.0 g ÷ 342\.30 g\/mol = 0\.0292 mol/.test(T.s23)&&(10.0/342.30).toPrecision(3)==='0.0292'&&Math.round(10.0*342.30)===3423&&show('C12H22O11')==='342.30',[T.s21,T.s23]);
  /* every molar mass printed in the slides' text with a formula, and every printed division or product, recomputed */
  const all=T.slideText.map(s=>s.text).join(' ');
  const MMS=[['12.011 g/mol','C'],['63.546 g/mol','Cu'],['26.982 g/mol','Al'],['15.999 g/mol','O']];
  ok('element molar masses as the table prints them: C 12.011, Cu 63.546, Al 26.982, O 15.999 g/mol',MMS.every(([t])=>all.includes(t)));
  ok('compound molar masses printed by the display rule: 32.00, 28.01, 18.02, 44.01, 180.16, 132.13, 74.09, 58.44, 164.09, 100.09, 342.30 g/mol',Object.values(SHEET).every(v=>all.includes(v)),Object.values(SHEET).filter(v=>!all.includes(v)));
  const eq=[];for(const s of T.slideText){
    for(const m of s.text.matchAll(/([\d.,]+) g ÷ ([\d.,]+) g\/mol = ([\d.,]+) mol/g))eq.push({id:s.id,t:m[0],calc:num(m[1])/num(m[2]),r:m[3]});
    for(const m of s.text.matchAll(/([\d.,]+) mol × ([\d.,]+) g\/mol = ([\d.,]+) g/g))eq.push({id:s.id,t:m[0],calc:num(m[1])*num(m[2]),r:m[3]});
    for(const m of s.text.matchAll(/([\d.,]+) g × 1 mol \/ ([\d.,]+) g/g))eq.push({id:s.id,t:m[0],calc:null,r:null});}
  const bad=eq.filter(e=>e.calc!=null&&(+e.calc.toPrecision(sf(e.r))).toString()!==String(num(e.r)));
  ok(`every printed division or product in the slides reproduces its printed result (${eq.filter(e=>e.calc!=null).length} found)`,eq.filter(e=>e.calc!=null).length>=4&&!bad.length,bad.length?bad:eq.map(e=>e.id+': '+e.t));
  ok('no ellipsis character in student-facing text',!T.slideText.some(s=>s.text.includes('…')),T.slideText.filter(s=>s.text.includes('…')).map(s=>s.id));
  /* the check list, the period split and the check count against the registry */
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===5&&d.lesson===2);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck`,T.checks.length===reg.checks&&T.n===reg.periods[1][1]&&T.periods.every((p,i)=>p===(i+1<=reg.periods[0][1]?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  /* the Unit 5 color code in both themes: grams --warm, moles --accent, particles --e; the dark --e is the lesson's violet (css-52); the fruit tokens are none of them */
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','grape','orange'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();R.setAttribute('data-theme',was||'light');return {light,dark}});
  ok('Unit 5 colors: grams, moles and particles differ in both themes; particles #7a2fc0 (light) and #cc99ff (dark, css-52); the fruit tokens differ from all three',
    [TK.light,TK.dark].every(t=>new Set(t).size===5)&&TK.light[2]==='#7a2fc0'&&TK.dark[2]==='#cc99ff',TK);
  ok('no console errors',!errors.length,errors);
  L.save('chem52-deck.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem52 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
