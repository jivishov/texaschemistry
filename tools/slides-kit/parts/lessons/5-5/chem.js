// Chemistry audit of Lesson 5.5 as placed in the deck (brief 01 V2; plan section 10 item 2). Every meta() fact of the bench
// (facts.js STAGES, the same rows scratch-check.js asserts) on every placed instance at the deck's own stages (by slide id, host and
// stage); on every frame that shows an animation the floors (labels 36 px, shapes 60 px), nothing cut at an edge, the 12 px panel
// margin and the molecules against the reading (coordinates, start view, Cordero radii at the deck's one scale, 60 px spheres, the
// visible shares); the turning molecules with motion on at two moments; every molar mass, empirical formula mass and percent
// recomputed from its formula (exact integer arithmetic) and found in the deck; every printed division, product and difference of the
// slides, notes, feedback and canvas reproduced from its printed numbers; the reductions and every k; the computed values of plan
// section 6 item 9; struck values drawn struck; the hook's counts; slide 8's predictions before their stages; the check frames and
// answer frames (slides 9 and 12 by name); the text facts of slides 4, 5, 13, 14, 18, 20 to 24; the captions; "Extension"; the
// check slides; the period split and the check count against the registry; the lesson's color tokens; no ellipsis; no console errors.
// Brief 01a: slide 9's new order by name (item 1); every printed product "a × n = b" (and "= b ≈ w") and sum reproduced from its
// printed factors, canvas products from the painter's own records included (item 2); the footer's left text one line high on every
// frame (item 4); the wording repairs of item 5.
// Brief 02: the bar model of multipleK on every frame that shows it (item 1f; facts.js barModel: the label "molar mass · M g/mol"
// inside the bar, or beside acetylene's short bar clear of its k chip; the blocks under the bar, aligned, k of them ending at its
// right end; one block on a given stage; the label line under the blocks), the bar label and block text at 4.5:1 or more in both
// themes, the text of the three new icons 34 px or more at 1600 x 900 (item 1e), and the footers of item 3.
// Brief 02a: a write-frame blank keeps the punctuation after it on its line, every frame (item 1); every visible icon's text 34 px
// or more on every frame of the deck, and ic-beadmix on slide 13 (item 2); the label line 12 px under the blocks and the k chips
// (item 3) and the mass only as the chip under it, never in a block (item 4), summed over the bar model frames (facts.js barModel).
// Run by suite.py (DECK and OUT from the environment).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {M2,pct,emp,uni,divOk,molCheck,PANEL55,eq,moles,K,fix,qd,Q}=F;
(async()=>{
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(PANEL55);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* the animation slides: host, animation name and the stage on every frame */
  const map=await page.evaluate(()=>Deck.slides.map((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return null;let cur=null;
    return {s,sid:S.id,host:h.id,sim:h.dataset.sim,stages:S.frames.map(fr=>{fr.stage.forEach(x=>{if(x.sim===h.id)cur=x.s});return cur})}}).filter(Boolean));
  const visit=(s,f,host)=>page.evaluate(([s,f,host])=>{Deck.go(s,f);const m=Deck.sims[host],B=m.host.__boxes||{labels:[],shapes:[]};
    const bx=m.host.dataset.sim==='multipleK'?{labels:B.labels.map(l=>({text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.map(q=>({kind:q.kind,x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1})),units:(m.units&&m.units()||[]).map(u=>({label:u.label,x:u.x,y:u.y,w:u.w,h:u.h}))}:null;
    return {meta:m.meta(),stage:m.get(),minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,labels:B.labels.map(l=>l.text),panel:window.__panel55(host),live:!!m.host.__live,boxes:bx}},[s,f,host]);
  /* 1. every frame that shows an animation: floors, edge, margin, sub-units, the molecules; the hook's numbers */
  const models={},modes=[],labelsAll=new Set(),mkFrames=[];let frames=0;
  for(const r of map)for(let f=0;f<r.stages.length;f++){if(!r.stages[f])continue;const v=await visit(r.s,f,r.host),m=v.meta,key=`slide ${r.s+1} frame ${f} (${r.sim} ${v.stage})`;frames++;
    v.labels.forEach(t=>labelsAll.add(t));
    const bad=[];if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=60))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units>=1))bad.push('no sub-unit');
    if(r.sim==='beadBags'&&!(m.onlyCounts&&!m.massDrawn&&v.labels.filter(t=>/\d/.test(t)).every(t=>['bag 1','bag 2','bag 3','1 set','2 sets','6 sets','1 black : 2 white : 1 red','six of bag 1'].includes(t))))bad.push('a number other than a count: '+v.labels.filter(t=>/\d/.test(t)).join(' | '));
    (m.mols||[]).concat(m.model?[m.model]:[]).forEach(x=>{const e=molCheck(x);if(e.length)bad.push(x.key+': '+e.join('; '));modes.push({key,mol:x.key,mode:x.mode,diam:x.diam});
      if(!models[x.key])models[x.key]={still:x.still,start:x.start,size:x.size,minDiam:x.minDiam,minDisc:x.minDisc,minInk:x.minInk,where:key}});
    ok(`${key}: labels 36 px or more, shapes 60 px or more, nothing cut, 12 px inside the panel, a zoom sub-unit${(m.mols||[]).length||m.model?', the molecules as the reading draws them':''}${r.sim==='beadBags'?', no number but counts':''}`,!bad.length,bad);
    if(r.sim==='multipleK'){const e=F.barModel(m,v.boxes,v.boxes&&v.boxes.units);mkFrames.push({s:r.s,f,host:r.host,stage:v.stage,stats:e.stats||null,errs:e.slice()});
      ok(`${key}: the bar model (brief 02 item 1): ${m.barModel&&m.barModel.bars.map(b=>'"'+b.text+'" '+(b.inside?'inside':'beside')).join(', ')}; ${m.barModel&&m.barModel.bars.length>1?'2 and 6 blocks under the bars':(m.barModel&&m.barModel.blocks.length)+' block(s) under the bar'}, touching and aligned${/^half/.test(v.stage)?'':'; the label line under the blocks'}${/^CH/.test(v.stage)?'':'; one unit "the bar and the blocks" holding them'}`,!e.length,e)}}
  const nfr=map.reduce((a,r)=>a+r.stages.filter(Boolean).length,0),tot=map.reduce((a,r)=>a+r.stages.length,0);
  ok(`frames with an animation: ${frames} of ${tot} frames on the ${map.length} animation slides (every one audited above)`,frames===nfr&&nfr===tot,{frames,tot});
  /* 1a. brief 02a items 3 and 4 (review 02 F11, F12; facts.js barModel asserts both on every frame above), summed over the bar model
     frames: the label line 12 px (±1) under the lowest block and 12 px or more under a k chip that shares its span; no block holds
     "g/mol"; every label line has the chip "E g/mol" under it */
  {const W=mkFrames.filter(x=>x.stats&&x.stats.lines),gaps=W.flatMap(x=>x.stats.gaps),kg=W.flatMap(x=>x.stats.kgaps),f11=mkFrames.filter(x=>x.errs.some(t=>/^F11/.test(t))),f12=mkFrames.filter(x=>x.errs.some(t=>/^F12/.test(t)));
    ok(`brief 02a item 3 (F11): on all ${W.length} frames with a label line, its top ${Math.min(...gaps)} to ${Math.max(...gaps)} px under the lowest block (12 ±1) and ${kg.length?Math.min(...kg)+' px or more under the '+kg.length+' k chip(s) sharing its span (CH/two)':'no k chip sharing its span'}; frames failing: ${f11.length}`,
      W.length>=23&&!f11.length&&gaps.every(g=>Math.abs(g-12)<=1)&&kg.length>=1&&kg.every(g=>g>=12),f11.map(x=>`slide ${x.s+1} frame ${x.f} (${x.stage}): ${x.errs.filter(t=>/^F11/.test(t)).join('; ')}`));
    ok(`brief 02a item 4 (F12): on all ${mkFrames.length} bar model frames no block text holds "g/mol" (${mkFrames.reduce((a,x)=>a+(x.stats?x.stats.blockTexts:0),0)} block texts); on all ${W.length} frames with a label line the chip "E g/mol" under it (${W.reduce((a,x)=>a+x.stats.chips,0)} chips); frames failing: ${f12.length}`,
      W.length>=23&&!f12.length&&W.every(x=>x.stats.chips===x.stats.lines),f12.map(x=>`slide ${x.s+1} frame ${x.f} (${x.stage}): ${x.errs.filter(t=>/^F12/.test(t)).join('; ')}`))}
  /* 1b. brief 02 item 1f: the bar label and the block text against their fills, 4.5:1 or more, in both themes, on every bar model frame */
  for(const th of ['light','dark']){const lo={bar:Infinity,block:Infinity,barAt:'',blockAt:''};
    for(const x of mkFrames){const bm=await page.evaluate(([s,f,host,th])=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);Deck.go(s,f);return Deck.sims[host].meta().barModel},[x.s,x.f,x.host,th]);
      (bm?bm.bars:[]).forEach(b=>{const c=F.contrast(b.ink,b.fill);if(c<lo.bar){lo.bar=c;lo.barAt=`slide ${x.s+1} frame ${x.f} "${b.text}"`}});
      (bm?bm.blocks:[]).filter(q=>q.text).forEach(q=>{const c=F.contrast(q.ink,q.fill);if(c<lo.block){lo.block=c;lo.blockAt=`slide ${x.s+1} frame ${x.f} "${q.text}"`}})}
    ok(`${th} theme: the bar label and the block text 4.5:1 or more against their fills on all ${mkFrames.length} bar model frames (lowest: bar label ${lo.bar.toFixed(2)}:1 at ${lo.barAt}; block text ${lo.block.toFixed(2)}:1 at ${lo.blockAt})`,lo.bar>=4.5&&lo.block>=4.5&&isFinite(lo.bar)&&isFinite(lo.block),lo)}
  await page.evaluate(()=>Deck.theme('light'));
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide that reaches the stage) */
  const placed=[];map.forEach(r=>[...new Set(r.stages.filter(Boolean))].forEach(st=>placed.push({...r,stage:st,f:r.stages.indexOf(st)})));
  const AT={};for(const p of placed){const v=await visit(p.s,p.f,p.host);AT[p.sid+':'+p.stage]=v;
    const rows=F.STAGES.filter(([sim,st])=>sim===p.sim&&st===p.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${p.s+1} frame ${p.f}: ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${p.s+1}: ${p.sim} ${p.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.sim===sim&&p.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.sim+' '+p.stage)).size} stages; bench-only stages (scratch-check.js asserts them): ${unplaced.join(', ')||'none'}`,placed.length>=60,unplaced);
  const A=(sid,stage)=>(AT[sid+':'+stage]||{meta:{missing:sid+':'+stage}}).meta;
  /* 3. masses and percents: recomputed from the formula (course masses, exact) and printed somewhere in the deck as the display rule gives them */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('p,li,div,td,th,h2').forEach(e=>e.append(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace('+','⁺').replace('−','⁻')));
      return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.slide')].map(s=>T(s)+' '+[...s.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ')).join(' ')});
  const NOTES=await page.evaluate(()=>[...document.querySelectorAll('.slide')].map(s=>[s.querySelector('.notes')?.textContent||'',...[...s.querySelectorAll('script')].map(x=>x.textContent)].join(' ')).join(' '));
  const ALL=DT+' '+NOTES+' '+[...labelsAll].join(' | ');
  const MM={CH2O:'30.03',C2H4O2:'60.05',C6H12O6:'180.16',CH:'13.02',C6H6:'78.11',C2H2:'26.04',CH3O:'31.03',C2H6O2:'62.07',C8H8:'104.15',C4H4:'52.08',NO2:'46.01',N2O4:'92.01',NaCl:'58.44',C2H4:'28.05',CH2:'14.03',C3H8:'44.10'};
  Object.entries(MM).forEach(([f,v])=>ok(`molar mass of ${uni(f)}: ${M2(f)} g/mol from the course's masses; printed ${v} in the deck (slides, notes or canvas)`,M2(f)===v&&ALL.includes(v),M2(f)));
  const PC=[['CH2O','C','40.00'],['CH2O','H','6.71'],['CH2O','O','53.28'],['C6H12O6','C','40.00'],['C6H12O6','H','6.71'],['C6H12O6','O','53.28'],['NO2','N','30.45'],['NO2','O','69.55'],['CO2','C','27.29'],['CO2','O','72.71'],
    ['Fe2O3','Fe','69.94'],['Fe2O3','O','30.06'],['Fe3O4','Fe','72.36'],['Fe3O4','O','27.64'],['C2H4','C','85.63'],['C2H4','H','14.37'],['C3H8','C','81.71'],['C3H8','H','18.29'],['C2H2','C','92.26']];
  PC.forEach(([f,s,v])=>ok(`percent ${s} in ${uni(f)}: ${pct(f,s)}%; printed ${v}% in the deck (slides, notes or canvas)`,pct(f,s)===v&&ALL.includes(v),pct(f,s)));
  /* 4. every printed division, product and difference reproduces its printed result (slides, notes, feedback, canvas labels) */
  const SCAN=(DT+' '+NOTES+' '+[...labelsAll].join(' | ')).replace(/ /g,' ');const num='(\\d+(?:\\.\\d+)?)';
  const dv=[...SCAN.matchAll(new RegExp(num+' ?(?:g )?÷ ?'+num+'(?: g)? ?= ?'+num,'g'))].map(m=>[m[1],m[2],m[3]]);
  /* a product "a × n = b" or "a × n = b ≈ w" (brief 01a item 2): b from the printed a and n at b's decimals, w the nearest whole number to b */
  const ml=[...SCAN.matchAll(new RegExp('(?<![\\d.+] ?)(?<![\\d.])'+num+' ?× ?'+num+' ?= ?'+num+'(?: ?≈ ?(\\d+))?(?![\\d.])(?! ?[+×])','g'))].map(m=>[m[1],m[2],m[3]+(m[4]?' ≈ '+m[4]:'')]);
  const canvasProducts=[];placed.filter(p=>p.sim==='pctToFormula').forEach(p=>(AT[p.sid+':'+p.stage].meta.products||[]).forEach(t=>{const m=t.match(new RegExp('^'+num+' × '+num+' = '+num+'(?: ≈ (\\d+))?$'));
    canvasProducts.push(m?[m[1],m[2],m[3]+(m[4]?' ≈ '+m[4]:'')]:[t,'?','?'])}));ml.push(...canvasProducts);
  /* a sum "a + n × b + c = r" (slide 10's empirical formula mass, brief 01a item 5a): every term from its printed numbers, r at its decimals */
  const sm=[...SCAN.matchAll(new RegExp('(?<![\\d.×] ?)(?<![\\d.])((?:\\d+(?:\\.\\d+)?(?: ?× ?\\d+(?:\\.\\d+)?)? ?\\+ ?)+\\d+(?:\\.\\d+)?(?: ?× ?\\d+(?:\\.\\d+)?)?) ?= ?'+num+'(?![\\d.])','g'))].map(m=>[m[1].replace(/ /g,''),m[2]]);
  const sb=[...SCAN.matchAll(new RegExp(num+' ?− ?'+num+' ?= ?'+num,'g'))].map(m=>[m[1],m[2],m[3]]);
  const uniq=a=>[...new Map(a.map(x=>[x.join(),x])).values()];
  const dvBad=uniq(dv).filter(([a,b,r])=>!divOk(a,b,r)),mlBad=uniq(ml).filter(([a,b,r])=>{if(b==='?')return true;const [r0,w]=r.split(' ≈ '),x=Q(a),y=Q(b),d=(r0.split('.')[1]||'').length,P={n:x.n*y.n,d:x.d*y.d};
      return fix(P,d)!==r0||(w!=null&&fix(P,0)!==w)}),
    smBad=uniq(sm).filter(([t,r])=>{let n=0n,dd=1n;t.split('+').forEach(term=>{const [a,b]=term.split('×'),x=Q(a),y=b?Q(b):{n:1n,d:1n},q={n:x.n*y.n,d:x.d*y.d};n=n*q.d+q.n*dd;dd=dd*q.d});
      return fix({n,d:dd},(r.split('.')[1]||'').length)!==r}),
    sbBad=uniq(sb).filter(([a,b,r])=>{const x=Q(a),y=Q(b),d=(r.split('.')[1]||'').length;return fix({n:x.n*y.d-y.n*x.d,d:x.d*y.d},d)!==r});
  ok(`every printed division reproduces its printed result (${uniq(dv).length} distinct: ${uniq(dv).map(x=>x[0]+' ÷ '+x[1]+' = '+x[2]).join('; ')})`,uniq(dv).length>=30&&!dvBad.length,dvBad);
  ok(`every printed product reproduces its printed result from its printed factors, at its decimals; after "≈" the nearest whole number (${uniq(ml).length} distinct, ${canvasProducts.length} drawn on the canvas: ${uniq(ml).map(x=>x[0]+' × '+x[1]+' = '+x[2]).join('; ')})`,
    uniq(ml).length>=5&&!mlBad.length&&['1.33,3,3.99 ≈ 4','1,3,3','1.50,2,3','2.67,3,8.01','1.33,3,3.99','2,30.03,60.06'].every(k=>uniq(ml).some(x=>x.join()===k)),mlBad);
  ok(`every printed sum reproduces its printed result from its printed terms (${uniq(sm).length} distinct: ${uniq(sm).map(x=>x[0].replace(/\+/g,' + ').replace(/×/g,' × ')+' = '+x[1]).join('; ')}); slide 10's 12.011 + 2 × 1.008 + 15.999 = 30.026, printed 30.03`,
    uniq(sm).some(x=>x.join()==='12.011+2×1.008+15.999,30.03')&&!smBad.length,smBad);
  ok(`every printed difference reproduces its printed result (${uniq(sb).length} distinct: ${uniq(sb).map(x=>x[0]+' − '+x[1]+' = '+x[2]).join('; ')})`,uniq(sb).length>=2&&!sbBad.length,sbBad);
  ok('every division of every pctToFormula stage reproduces its printed result (moles to the printed figures)',placed.filter(p=>p.sim==='pctToFormula').every(p=>(AT[p.sid+':'+p.stage].meta.divisions||[]).every(d=>divOk(d.a,d.b,d.r,d.what==='moles'?d.r.replace(/^0\.0*/,'').replace('.','').length:null))),
    placed.filter(p=>p.sim==='pctToFormula').flatMap(p=>(AT[p.sid+':'+p.stage].meta.divisions||[]).filter(d=>!divOk(d.a,d.b,d.r,d.what==='moles'?d.r.replace(/^0\.0*/,'').replace('.','').length:null)).map(d=>p.sid+' '+p.stage+' '+d.a+'÷'+d.b+'='+d.r)));
  /* 5. reductions and k */
  const gcf=f=>F.parse(f).map(e=>e[1]).reduce((a,b)=>{const c=(x,y)=>y?c(y,x%y):x;return c(a,b)});
  const RED=[['C6H12O6','CH2O',6],['H2O2','HO',2],['C6H14','C3H7',2],['C4H10','C2H5',2],['C2H4O2','CH2O',2],['N2O4','NO2',2],['C6H6','CH',6],['C2H2','CH',2],['C8H18','C4H9',2],['C2H6O2','CH3O',2],['C8H8','CH',8],['C3H6O3','CH2O',3],['C4H4','CH',4],['C2H4','CH2',2],
    ['H2O','H2O',1],['CO2','CO2',1],['CH4','CH4',1],['C2H6O','C2H6O',1],['C3H8','C3H8',1],['Fe2O3','Fe2O3',1],['Fe3O4','Fe3O4',1],['MgO','MgO',1]];
  ok(`every empirical formula is its formula divided by the greatest common factor of its subscripts (${RED.map(([f,e,g])=>uni(f)+' ÷ '+g+' → '+uni(e)).join(', ')})`,RED.every(([f,e,g])=>emp(f)===e&&gcf(f)===g),RED.filter(([f,e,g])=>emp(f)!==e||gcf(f)!==g));
  const KS=[['C2H4O2','CH2O',2],['C6H12O6','CH2O',6],['C6H6','CH',6],['C2H6O2','CH3O',2],['C8H8','CH',8],['C2H2','CH',2],['N2O4','NO2',2],['C2H4','CH2',2],['C3H8','C3H8',1]];
  ok(`every k is a whole number equal to the subscripts' ratio and to molar mass ÷ empirical formula mass (${KS.map(([f,e,k])=>uni(f)+': '+M2(f)+' ÷ '+M2(e)+' = '+K(M2(f),M2(e))+', k = '+k).join('; ')})`,
    KS.every(([f,e,k])=>Number.isInteger(k)&&k>=1&&+K(M2(f),M2(e))===k&&F.parse(e).every(([s,n])=>F.parse(f).find(x=>x[0]===s)[1]===n*k)),KS.map(([f,e])=>K(M2(f),M2(e))));
  /* 6. the computed values of plan section 6 item 9 */
  const sub3=(a,b)=>{const x=Q(a),y=Q(b);return fix({n:x.n*y.d-y.n*x.d,d:x.d*y.d},3)};
  const I9=[['glucose from its percents: 3.330, 6.657, 3.330 mol; 1 : 2.00 : 1',moles('40.00','C',4)==='3.330'&&moles('6.71','H',4)==='6.657'&&moles('53.28','O',4)==='3.330'&&divOk('6.657','3.330','2.00')],
    ['magnetite from 5.4\'s percents: 1.296 and 1.728 mol, 1 : 1.33; 1.33 × 3 = 3.99 ≈ 4 (from the printed ratio, brief 01a item 2): 3 : 4, Fe₃O₄',moles('72.36','Fe',4)==='1.296'&&moles('27.64','O',4)==='1.728'&&divOk('1.728','1.296','1.33')&&fix({n:133n*3n,d:100n},2)==='3.99'&&fix({n:133n*3n,d:100n},0)==='4'&&emp('Fe3O4')==='Fe3O4'],
    ['burning magnesium, 5.4\'s careful run: 25.815 − 25.412 = 0.403 g of product; 0.403 − 0.243 = 0.160 g O; 0.0100 mol each (three figures)',sub3('25.815','25.412')==='0.403'&&sub3('0.403','0.243')==='0.160'&&moles('0.243','Mg',3)==='0.0100'&&moles('0.160','O',3)==='0.0100'],
    ['burning magnesium, 5.4\'s worked example: 26.405 − 26.105 = 0.300 g Mg, 26.601 − 26.105 = 0.496 g of product; 0.196 g O; 0.0123 mol each',sub3('26.405','26.105')==='0.300'&&sub3('26.601','26.105')==='0.496'&&sub3('0.496','0.300')==='0.196'&&moles('0.300','Mg',3)==='0.0123'&&moles('0.196','O',3)==='0.0123'],
    ['the percent-by-percent error 72.71 ÷ 27.29 = 2.66',divOk('72.71','27.29','2.66')],['hexane by 6: 14 ÷ 6 = 2.33',divOk('14','6','2.33')],
    ['checkpoint 2\'s upside-down k: 13.02 ÷ 26.04 = 0.500',divOk('13.02','26.04','0.500')&&DT.includes('k = 0.500')],
    ['C₄H₄ at 52.08 g/mol; C₃H₆O₃ reduces to CH₂O',M2('C4H4')==='52.08'&&emp('C3H6O3')==='CH2O'],
    ['checkpoint 3\'s fuel gas: 81.71 ÷ 12.011 = 6.803 mol C, 18.29 ÷ 1.008 = 18.14 mol H, 18.14 ÷ 6.803 = 2.67; 2.67 × 3 = 8.01, 3 : 8 within rounding (brief 01a item 2), C₃H₈',moles('81.71','C',4)==='6.803'&&moles('18.29','H',4)==='18.14'&&divOk('18.14','6.803','2.67')&&fix({n:267n*3n,d:100n},2)==='8.01'&&fix({n:267n*3n,d:100n},0)==='8'&&NOTES.includes('2.67 × 3 = 8.01, which is 3 : 8 within rounding')&&emp('C3H8')==='C3H8']];
  I9.forEach(([n,p])=>ok('computed value (plan 6.9): '+n,p));
  ok('the molecules\' sizes at the deck\'s scale (reported below): every model 60 px spheres at its still view',Object.values(models).every(x=>x.minDiam>=60),models);
  /* 7. struck values drawn struck (meta.struck is filled by the painter's strike; each struck text is an instrumented label) */
  for(const [sid,st,want] of [['s07','C6H12O6/half',['simplest']],['s07','C6H14/six',['2.33','14 ÷ 6 = 2.33']],['s16','CO2/wrong',['72.71 ÷ 27.29 = 2.66']],['s17','Fe2O3/round',['round to 1 : 2? FeO₂']],['s12','half',[]]]){
    const v=AT[sid+':'+st]||{meta:{}},m=v.meta;ok(`slide ${+sid.slice(1)} ${st}: struck ${want.length?want.map(w=>'"'+w+'"').join(', '):'the half block'}, drawn with its line`,(m.struck||[]).length>0&&want.every(w=>m.struck.includes(w)&&(v.labels||[]).some(l=>l.includes(w.split(' ')[0]))),m.struck)}
  /* 8. the hook */
  ok('slide 2 the hook: 4, 8 and 24 beads in a 1 : 2 : 1 mix; the beam level; no number drawn but counts (frames above)',eq(A('s02','bags').counts.map(c=>c.beads),[4,8,24])&&A('s02','weigh').balance.level,[A('s02','bags').counts,A('s02','weigh').balance]);
  /* 9. slide 8's predictions come before CH2O/two, CH2O/six and NO2 */
  const s8=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s08'),S=Deck.slides[s],out=[];S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({f,stage:Deck.sims['s08-sim'].get(),show:fr.show})});return out});
  for(const [p,st] of [['s08-p1','CH2O/two'],['s08-p3','CH2O/six'],['s08-p6','NO2']]){const pf=s8.findIndex(r=>r.show.includes(p)),sf=s8.findIndex(r=>r.stage===st);
    ok(`slide 8: the prediction ${p} (frame ${pf}) comes before ${st} (frame ${sf}), and its frame still shows ${pf>=0?s8[pf].stage:'?'}`,pf>=0&&sf>pf&&s8[pf].stage!==st,s8.map(r=>r.f+':'+r.stage))}
  /* 10. the check frames show their subjects, the answer frames their answers; no check frame shows its answer */
  const CK={s06:['H2O2/tiles','H2O2/result',/(^|[^A-Za-z])HO([^A-Za-z₀-₉]|$)/],s07:['C4H10/tiles','C4H10/result',/C₂H₅/],s08:['pairs','CH',/→|reduce to CH/],s09:['NaCl/cell','NaCl',/formula unit|ratio of ions/],
    s10:['glucose/given','glucose/result',/k = 6|6\.00/],s11:['styrene/given','styrene/result',/8\.00|k = 8|styrene/],s12:['half/given','half',/impossible/],s15:['NO2/pct','NO2/result',/2\.174|4\.347|1 : 2\.00/],
    s16:['CH2/moles','CH2/result',/÷ 0\.0300|1 : 2(?![.\d])/],s17:['third/ratio','third/times',/× 3|3 : 4/]};
  const cf=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉';const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=(S,skip)=>{const w=document.createTreeWalker(S.el.querySelector('.body'),NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=(p.tagName==='SUB'?n.textContent.replace(/\d/g,d=>sub[d]):n.textContent)+' '}return t.replace(/[\s ]+/g,' ')};
    return Object.fromEntries(ids.map(sid=>{const s=Deck.slides.findIndex(S=>S.id===sid),S=Deck.slides[s],host=S.el.querySelector('.sim[data-sim]').id,ck=document.getElementById(sid+'-check');
      const f=S.frames.findIndex(fr=>fr.show.includes(sid+'-check'));const g=i=>{Deck.go(s,i);const m=Deck.sims[host];return {f:i,stage:m.get(),labels:(m.host.__boxes||{labels:[]}).labels.map(l=>l.text),ans:vis(document.getElementById(sid+'-ans')),
        marked:[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className),text:vtext(S,ck),checkShown:vis(ck)}};
      const before=[];for(let i=0;i<f;i++)before.push(g(i));return [sid,{q:g(f),a:g(f+1),before,n:S.frames.length}]}))},Object.keys(CK));
  Object.entries(CK).forEach(([sid,[q,a,re]])=>{const c=cf[sid];
    ok(`slide ${+sid.slice(1)} check frame ${c.q.f}: the animation at "${q}" (its subject), the answer line hidden, no option marked, and no answer (${re.source}) on the canvas or elsewhere on the slide`,c.q.checkShown&&c.q.stage===q&&!c.q.ans&&!c.q.marked.length&&!c.q.labels.some(l=>re.test(l))&&!re.test(c.q.text),{stage:c.q.stage,ans:c.q.ans,marked:c.q.marked,hit:c.q.labels.filter(l=>re.test(l)).concat((c.q.text.match(re)||[]).slice(0,1))});
    ok(`slide ${+sid.slice(1)} answer frame ${c.a.f}: the animation at "${a}", the answer line shown, option A marked right`,c.a.stage===a&&c.a.ans&&c.a.marked.some(x=>/-a opt right/.test(x)),c.a);
    ok(`slide ${+sid.slice(1)}: no frame before the check shows the answer line or a marked option`,c.before.every(b=>!b.ans&&!b.marked.length),c.before.filter(b=>b.ans||b.marked.length).map(b=>b.f))});
  /* slide 9 by name (brief 01a item 1): six frames; before the check no frame shows the lattice or the pair, and no card but the rule card
     says "ion" or "crystal"; the check frame shows the lattice alone (its first appearance); the answer frame the picked pair */
  const s9=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s09'),S=Deck.slides[s],m=Deck.sims['s09-sim'],sub='₀₁₂₃₄₅₆₇₈₉';const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const out=S.frames.map((fr,f)=>{Deck.go(s,f);const me=m.meta();return {f,stage:m.get(),picked:me.nacl&&me.nacl.drawn?(me.nacl.drawn.picked||[]).length:null,labels:(m.host.__boxes||{labels:[]}).labels.map(l=>l.text),
      cards:[...S.el.querySelectorAll('.col .card:not(.check)')].filter(vis).map(c=>({id:c.id,t:c.textContent.replace(/\s+/g,' ').trim()}))}});
    return {n:S.frames.length,cards:[...S.el.querySelectorAll('.col .card:not(.check)')].map(c=>c.id),out}});
  const q9=s9.out.findIndex(x=>x.stage==='NaCl/cell'),pre9=s9.out.slice(0,q9),ion=/\bions?\b|crystal/i;
  ok('slide 9 by name (brief 01a item 1): six frames (simplest, ethanol prediction, ethanol, rule, check, answer); the cards are "No common factor", the prediction, "Ethanol" and the rule (the salt prediction and the cards "Salt" and "Ionic formulas" gone)',
    s9.n===6&&s9.cards.join()==='s09-c0,s09-p1,s09-c1,s09-rule'&&eq(s9.out.map(x=>x.stage),['simplest','simplest','simplest','simplest','NaCl/cell','NaCl'])&&q9===4,s9.out.map(x=>x.f+':'+x.stage+':'+x.cards.map(c=>c.id).join('+')));
  ok('slide 9: no frame before the check shows the lattice or the pair, or "ion" or "crystal" in a card other than the rule card; the rule card (frame 3) sits over water, carbon dioxide and methane',
    pre9.length===4&&pre9.every(x=>x.stage==='simplest'&&x.picked==null&&!x.cards.some(c=>c.id!=='s09-rule'&&ion.test(c.t)))&&pre9[3].cards.some(c=>c.id==='s09-rule'),pre9.map(x=>({f:x.f,stage:x.stage,hit:x.cards.filter(c=>c.id!=='s09-rule'&&ion.test(c.t)).map(c=>c.id)})));
  ok('slide 9: the check frame shows the lattice alone (no picked pair, no "formula unit", no "Na⁺ : Cl⁻"); the answer frame shows the picked pair with "formula unit" and "1 Na⁺ : 1 Cl⁻"',
    s9.out[4].picked===0&&!s9.out[4].labels.some(l=>/formula unit|Na\^\+|Na⁺/.test(l))&&s9.out[5].stage==='NaCl'&&s9.out[5].picked===2&&s9.out[5].labels.includes('formula unit')&&s9.out[5].labels.some(l=>/1 Na\^\+ : 1 Cl\^−/.test(l)),[s9.out[4],s9.out[5]]);
  ok('slide 12 by name: no frame before the answer frame shows "impossible" (canvas or slide), the struck half block, or the answer line; the check frame shows "k = 2.5?" with no verdict',
    cf.s12.before.every(b=>!b.ans&&b.stage!=='half'&&!b.labels.some(l=>/impossible/.test(l))&&!/impossible/.test(b.text))&&cf.s12.q.labels.includes('k = 2.5?')&&!cf.s12.q.labels.some(l=>/impossible/.test(l)),cf.s12.before.map(b=>b.f+':'+b.stage));
  /* 11. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace('+','⁺').replace('−','⁻')));
      return c.textContent.replace(/[\s ]+/g,' ').trim()};const all=q=>[...document.querySelectorAll(q)].map(X);const one=q=>X(document.querySelector(q));
    return {s13h:all('#s13 .colh p'),s13:all('#s13 .g3 .cell'),s13rh:all('#s13 .g3 .rh'),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank span'),
      s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),s14p:one('#s14 .qrow .card'),
      s18steps:[...document.querySelectorAll('#s18-steps .steps li')].map(li=>[...li.children].map(X).join(' ')),s18cards:['s18-i','s18-i2','s18-w','s18-w2','s18-w3'].map(i=>one('#'+i+' p:not(.tag)')),s18q:all('#s18-yd .yq'),s18a:all('#s18-yd .ya'),s18cap:one('#s18-cap'),
      cp:['s20','s21','s22'].map(p=>({prompt:one('#'+p+' .card.prompt'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)')})),
      pred:[1,2,3].map(i=>({letter:one('#s23-p'+i+' .opt.right b'),right:one('#s23-p'+i+' .opt.right span'),reason:one('#s23-p'+i+' .reason'),q:one('#s23-p'+i+' .q')})),
      q4:[1,2,3].map(i=>({q:one('#s04-q'+i+' .q'),opts:all('#s04-q'+i+' .opt span')})),hands:one('#s23 .handsup'),dq23:one('#s23-B .dq p'),s23f:all('#s23-fr .frames li'),s23b:all('#s23-bank span'),s23c:all('#s23-check .crit li'),s23s:one('#s23-sample p:not(.tag)'),
      rev:all('#s24 .rev'),es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t')).replace(/\s*\(.*\)$/,''),X(w.querySelector('.es')).replace(/[()]/g,'')]),
      legend:all('#s05-leg>span'),cap:['s09','s16','s17','s18'].map(s=>one('#'+s+'-cap')),ext:['s15','s16','s17'].map(s=>({h:one('#'+s+'>h2'),span:one('#'+s+'>h2 .ext')})),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.period),n:Deck.slides.length,
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id),
      dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03 .dq p:not(.tag)')}});
  ok('slide 13 the summary table: three columns, three rows, the cells as plan section 5 prints them',eq(T.s13h,['Molecular formula','Empirical formula','The multiple k'])&&eq(T.s13rh,['What it tells','Example','Check'])&&
    eq(T.s13,['the atoms in one molecule','the simplest whole-number ratio','how many empirical units in one molecule','glucose, C₆H₁₂O₆','CH₂O','180.16 ÷ 30.03 = 6.00','ionic compounds have none','divide by the greatest factor','k is a whole number']),T);
  ok('slide 13 the thread line, the two write frames (deviation, report 01: "share the same percents" for "share one percent composition") and the bank',T.thread==='Same ratio, different size. The molar mass tells which.'&&
    eq(T.s13f,['Formaldehyde and glucose share the same percents because ____.','To find glucose\'s molecular formula, ____.'])&&eq(T.s13b,['empirical formula','simplest whole-number ratio','molar mass','k','multiply every subscript']),[T.thread,T.s13f,T.s13b]);
  ok('slide 14 warm-up: the three questions and answers as plan section 5 prints them; "Answer in your notebook."',T.s14p==='Answer in your notebook.'&&eq(T.s14q,['What is the empirical formula of benzene, C₆H₆?','Water, H₂O, or hydrogen peroxide, H₂O₂: which formula is already empirical?','Two compounds are both CH. What tells them apart?'])&&
    eq(T.s14a,['CH: both subscripts divide by 6.','Water: 2 : 1 cannot be reduced. H₂O₂ reduces to HO.','Their molar masses: acetylene 26.04, benzene 78.11 g/mol.'])&&emp('C6H6')==='CH'&&emp('H2O2')==='HO'&&emp('H2O')==='H2O',T.s14a);
  ok('slide 18 the steps card as plan section 5 prints it',eq(T.s18steps,['Reduce divide every subscript by the greatest common factor.','Find k molar mass ÷ empirical formula mass.','Extension percent → grams in 100 g → moles → ÷ smallest.','Check whole numbers. Never round 1.5 or 1.33.']),T.s18steps);
  ok('slide 18 I do and we do lines as plan section 5 prints them (glucose from its percents; magnetite)',eq(T.s18cards,['Moles: 3.330 C, 6.657 H, 3.330 O. Ratio 1 : 2.00 : 1, so CH₂O.','180.16 ÷ 30.03 = 6.00: C₆H₁₂O₆. The percents alone gave only CH₂O.','Magnetite is 72.36% Fe and 27.64% O.','1.296 mol Fe, 1.728 mol O: 1 : 1.33.','× 3 gives 3 : 3.99, which is 3 : 4 within rounding. Fe₃O₄ is ionic: no molecular formula.']),T.s18cards);
  ok('slide 18 you-do questions and answers as plan section 5 prints them (numbered 1 to 3); C₈H₁₈ → C₄H₉; 92.01 ÷ 46.01 = 2.00, N₂O₄; 0.196 g O, 0.0123 mol each',
    eq(T.s18q,['1. Octane, C₈H₁₈: empirical formula?','2. Empirical formula NO₂ (46.01 g/mol), molar mass 92.01 g/mol: molecular formula?','3. Extension. 0.300 g of Mg gave 0.496 g of product: empirical formula?'])&&
    eq(T.s18a,['C₄H₉: divide both by 2. A ratio, not a molecule.','k = 92.01 ÷ 46.01 = 2.00: N₂O₄.','Oxygen 0.196 g. 0.0123 mol of each: 1 : 1, MgO.'])&&emp('C8H18')==='C4H9'&&divOk('92.01','46.01','2.00')&&M2('NO2')==='46.01'&&M2('N2O4')==='92.01'&&sub3('0.496','0.300')==='0.196',[T.s18q,T.s18a]);
  const CPX=[{prompt:'A student says glucose, C₆H₁₂O₆, has the empirical formula C₃H₆O₃. Explain the error.',frames:['The student divided by ____, but the greatest common factor is ____.','So the empirical formula is ____.'],bank:['2','6','CH₂O','greatest common factor'],
      crit:['the division by 2?','the factor 6?','CH₂O?'],sample:'The student divided by 2, but the greatest common factor is 6. So the empirical formula is CH₂O.'},
    {prompt:'Acetylene: empirical formula CH (13.02 g/mol), molar mass 26.04 g/mol. A student finds k = 0.500. Explain the error.',frames:['The student divided ____ by ____.','k = ____ ÷ ____ = ____, so the molecular formula is ____.'],bank:['13.02','26.04','2.00','C₂H₂','molar mass','empirical formula mass'],
      crit:['the upside-down division?','k = 2.00?','C₂H₂?'],sample:'The student divided 13.02 by 26.04. k = 26.04 ÷ 13.02 = 2.00, so the molecular formula is C₂H₂.'},
    {prompt:'A fuel gas gives the ratio 1 C : 2.67 H. A student rounds it to CH₃. Explain the error.',frames:['2.67 is about ____, not a whole number.','Multiply both by ____ to get ____, so the empirical formula is ____.'],bank:['2⅔','thirds','3','3 : 8','C₃H₈','never round'],
      crit:['2.67 is two and two thirds?','multiply by 3?','C₃H₈?'],sample:'2.67 is about 2⅔, not a whole number. Multiply both by 3 to get 3 : 8, so the empirical formula is C₃H₈.'}];
  CPX.forEach((x,i)=>ok(`slide ${20+i} checkpoint ${i+1}: prompt, frames, bank, criteria and sample as plan section 5 and brief 01a item 5${'cde'[i]} print them`,eq(T.cp[i],x),T.cp[i]));
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  ok('the checkpoint samples complete their own write frames word for word (brief 01a item 5c; checkpoint 1 without the ratio, its fallback), and no ratio is followed by a colon',
    T.cp[0].sample===fill(T.cp[0].frames[0],['2','6'])+' '+fill(T.cp[0].frames[1],['CH₂O'])&&T.cp[1].sample===fill(T.cp[1].frames[0],['13.02','26.04'])+' '+fill(T.cp[1].frames[1],['26.04','13.02','2.00','C₂H₂'])
    &&T.cp[2].sample===fill(T.cp[2].frames[0],['2⅔'])+' '+fill(T.cp[2].frames[1],['3','3 : 8','C₃H₈'])&&!/\d : \d+:/.test(T.cp.map(c=>c.sample).join(' ')),T.cp);
  ok('checkpoint arithmetic: C₆H₁₂O₆ ÷ 6 → CH₂O, ÷ 2 → C₃H₆O₃ (3, 6 and 3 still share 3); 26.04 ÷ 13.02 = 2, CH × 2 = C₂H₂; C₃H₈ already simplest',emp('C6H12O6')==='CH2O'&&gcf('C3H6O3')===3&&divOk('26.04','13.02','2')&&emp('C2H2')==='CH'&&emp('C3H8')==='C3H8');
  ok('slide 23 the three predictions: B, A, C with plan section 5\'s answers and reasons; each is slide 4\'s option',eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','No: they are different substances.','Same ratio, same percents. A gas, a liquid and a solid: different molecules.'],['A','No: an ionic compound has none.','Salt has no molecules. NaCl gives the ratio of ions.'],['C','Multiply both by 2: 2 : 3.','Rounding changes the compound. Hematite\'s 1 : 1.50 became Fe₂O₃.']])&&
    T.q4[0].opts[1]===T.pred[0].right&&T.q4[1].opts[0]===T.pred[1].right&&T.q4[2].opts[2]===T.pred[2].right&&T.pred.every((p,i)=>p.q===T.q4[i].q)&&T.hands==='Hands up if you predicted this.'&&divOk('1.879','1.252','1.50'),{pred:T.pred,q4:T.q4});
  ok('slide 23 the exit ticket: the driving question on screen, the reading\'s three starters, the bank, the self-check, the sample (35 words or fewer)',T.dq23===T.dq1&&T.dq23===T.dq3&&eq(T.s23f,['Claim: Formaldehyde, acetic acid and glucose all have the empirical formula ____.','Evidence: Each reduces to ____. Their molar masses are ____, ____ and ____ g/mol.','Reasoning: Percent composition depends only on ____. They are different substances because ____. To tell them apart, you need ____.'])&&
    eq(T.s23b,['empirical formula','molecular formula','simplest whole-number ratio','subscript','molar mass','multiple','30.03','60.05','180.16'])&&T.s23s==='All three have the empirical formula CH₂O. Percent composition depends only on that ratio. They are different substances because their molecules differ in size. To tell them apart, you need the molar mass.'&&T.s23s.split(' ').length<=35&&
    ['CH2O','C2H4O2','C6H12O6'].map(M2).join()==='30.03,60.05,180.16'&&['CH2O','C2H4O2','C6H12O6'].every(f=>emp(f)==='CH2O'),[T.dq23,T.s23f,T.s23b,T.s23c,T.s23s]);
  const W5=await page.evaluate(()=>{const t=q=>{const e=document.querySelector(q);if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.tag').forEach(x=>x.remove());const sub='₀₁₂₃₄₅₆₇₈₉';c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return {a0:t('#s10-c0'),a1:t('#s10-c1'),a1tag:document.querySelector('#s10-c1 .tag').textContent,b:t('#s11-c2'),f:t('#s25 .card p.big'),g:document.querySelector('#s01 .notes').textContent}});
  ok('the wording repairs of brief 01a item 5: slide 10 f0 "Acetic acid: empirical formula CH₂O, 30.03 g/mol." and f1 "Empirical formula mass" "The mass of CH₂O: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol."; slide 11 "the molar mass 62.07 g/mol"; slide 25 "Then open the case file: Checking a fertilizer label." (and the reading\'s "It uses every lesson in this unit."); the cover notes "so that every atom shows"',
    W5.a0==='Acetic acid: empirical formula CH₂O, 30.03 g/mol.'&&W5.a1tag==='Empirical formula mass'&&W5.a1==='The mass of CH₂O: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol.'&&W5.b==='Antifreeze: CH₃O is 31.03 g/mol, the molar mass 62.07 g/mol. k = 2.00: C₂H₆O₂.'
    &&W5.f==='Then open the case file: Checking a fertilizer label. It uses every lesson in this unit.'&&W5.g.includes('so that every atom shows.')&&!W5.g.includes('hides behind'),W5);
  ok('slide 24 review lines: 5.5.1 slides 6 to 9; 5.5.2 slides 10 to 12; 5.5.3 slides 15 to 17',eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12','Review: slides 15 to 17']),T.rev);
  const COG=[['empirical formula','fórmula empírica'],['molecular formula','fórmula molecular'],['chemical formula','fórmula química'],['subscript','subíndice'],['molecule','molécula'],['formula unit','unidad fórmula'],['molar mass','masa molar'],['percent composition','composición porcentual']];
  ok('slide 5 the eight Spanish cognates of the lesson sheet',eq(T.es,COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(__dirname,'../../../../../unit5/reading-5-5.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit5/reading-5-5.html)',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 5 legend, 5.1\'s six entries word for word',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  /* 12. captions, Extension, checks, registry */
  ok('slides 9, 16, 17 and 18: the caption "Atom colors show the element, not the charge."',T.cap.every(c=>c==='Atom colors show the element, not the charge.'),T.cap);
  const ionic=/^(NaCl|MgO|run|Fe2O3|Fe3O4)/;const capVis=await page.evaluate(([map,src])=>{const re=new RegExp(src),out=[];const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    map.filter(r=>['s09','s16','s17','s18'].includes(r.sid)).forEach(r=>r.stages.forEach((st,f)=>{if(st&&re.test(st)){Deck.go(r.s,f);out.push({sid:r.sid,f,st,vis:vis(document.getElementById(r.sid+'-cap'))})}}));return out},[map,ionic.source]);
  ok(`the caption is on screen on every frame that draws an ionic compound (${capVis.length} frames: NaCl, MgO, Fe₂O₃, Fe₃O₄)`,capVis.length>=10&&capVis.every(c=>c.vis),capVis.filter(c=>!c.vis));
  ok('slides 15, 16 and 17: "Extension:" in the title',T.ext.every(e=>e.span==='Extension:'&&e.h.startsWith('Extension: ')),T.ext);
  ok('ten checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17',T.checks.join()==='6,7,8,9,10,11,12,15,16,17',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===5&&d.lesson===5);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides)`,T.checks.length===reg.checks&&T.n===reg.periods[1][1]&&T.periods.every((p,i)=>p===(i+1<=reg.periods[0][1]?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  ok('no ellipsis character in any student-facing text or feedback line',!T.ell.length,T.ell);
  /* 12b. the footer (brief 01a item 4): the left text (section label and reference) is one line high on every frame at 1600 x 900;
     brief 02 item 3: slides 15 to 17 read "Extension · Reading §5.5.3", slide 14 "Warm-up · Reading §5.5.1, §5.5.2" (one line zoomed too:
     zoomparts.js (d)) */
  const FT=await L.open({browser,viewport:{width:1600,height:900}});
  const foot=await FT.page.evaluate(()=>{const out=[],refs={};Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);const e=document.getElementById('sec'),r=document.createRange();r.selectNodeContents(e);
    const tops=new Set([...r.getClientRects()].filter(q=>q.width>0).map(q=>Math.round(q.top)));const lh=parseFloat(getComputedStyle(e).lineHeight),h=e.getBoundingClientRect().height;
    if(!f)refs[S.id]=e.textContent;out.push({s:s+1,f,lines:tops.size,h:Math.round(h),lh:Math.round(lh)})}));return {out,refs}});
  const two=foot.out.filter(x=>x.lines!==1||x.h>x.lh*1.5);
  ok(`the footer's left text is one line high on every frame (${foot.out.length} frames at 1600 x 900; line height ${foot.out[0].lh} px)`,foot.out.length>=170&&!two.length,two.slice(0,10));
  ok('slides 15 to 17: the footer reads "Extension · Reading §5.5.3"; slide 14 "Warm-up · Reading §5.5.1, §5.5.2" (brief 02 item 3)',['s15','s16','s17'].every(k=>foot.refs[k]==='Extension · Reading §5.5.3')&&foot.refs.s14==='Warm-up · Reading §5.5.1, §5.5.2',['s14','s15','s16','s17'].map(k=>foot.refs[k]));
  /* 12c. brief 02a item 2 (review 02 F10), widening brief 02 item 1e from slide 25 to the whole deck: on every frame at 1600 x 900,
     every visible icon (an svg <use> of a sprite symbol ic-*, on the current slide, its box and every ancestor shown) renders each
     <text> at 34 px or more: its font size (its own or its nearest ancestor's in the symbol) times the icon's scale (the svg's
     viewBox fitted into its box, then the symbol's viewBox into the use's box, as SVG's xMidYMid meet does). Kept from brief 02: the
     new icons' aria-labels, the ladder's three words, the crucible's readout, six blocks under a bar; and ic-beadmix (slide 13's
     "Empirical formula" header) draws one black, two white and one red bead in the bead tokens, outlined in --ink, with no text */
  const RT=await L.open({browser,reduced:true,viewport:{width:1600,height:900}});
  const IC=await RT.page.evaluate(()=>{const out=[];const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<=0.01)return false}return true};
    const fit=(w,h,vb)=>Math.min(w/vb.width,h/vb.height);
    Deck.slides.forEach((S,s)=>{const us=[...S.el.querySelectorAll('svg use')].filter(u=>/^#ic-/.test(u.getAttribute('href')||''));if(!us.length)return;
      S.frames.forEach((fr,f)=>{Deck.go(s,f);us.forEach(u=>{const id=u.getAttribute('href').slice(1),sym=document.getElementById(id),sv=u.closest('svg'),r=sv.getBoundingClientRect();
        if(!sym||r.width<1||r.height<1||!shown(sv))return;const svb=sv.viewBox.baseVal,k1=svb&&svb.width?fit(r.width,r.height,svb):1,uw=u.width.baseVal.value||(svb?svb.width:r.width),uh=u.height.baseVal.value||(svb?svb.height:r.height);
        const yvb=sym.viewBox.baseVal,k=k1*(yvb&&yvb.width?fit(uw,uh,yvb):1);
        const texts=[...sym.querySelectorAll('text')].map(t=>{let e=t;while(e&&e!==sym&&!e.getAttribute('font-size'))e=e.parentElement;return {t:t.textContent,px:Math.round(+((e&&e.getAttribute('font-size'))||16)*k*10)/10}});
        const circ=[...sym.querySelectorAll('circle')].map(c=>{const cs=getComputedStyle(c);return {fill:cs.fill,stroke:cs.stroke,cls:c.getAttribute('class')}});
        out.push({slide:s+1,f,id,w:Math.round(r.width),h:Math.round(r.height),k:Math.round(k*1000)/1000,aria:sv.getAttribute('aria-label'),texts,rects:sym.querySelectorAll('rect').length,circ})})})});
    const R=getComputedStyle(document.documentElement),tok=['--bead-c','--bead-h','--bead-o','--ink'].map(n=>R.getPropertyValue(n).trim());return {out,tok}});
  const ICU=IC.out,ICk=new Set(ICU.map(x=>x.slide+':'+x.id)),ICf=new Set(ICU.map(x=>x.slide+':'+x.f)),ICsmall=ICU.flatMap(x=>x.texts.filter(t=>t.px<34).map(t=>`slide ${x.slide} frame ${x.f} ${x.id} "${t.t}" ${t.px} px`));
  const ICmin={};ICU.forEach(x=>x.texts.forEach(t=>{const key=`slide ${x.slide} ${x.id}`;ICmin[key]=Math.min(ICmin[key]??Infinity,t.px)}));
  ok(`every visible icon's text 34 px or more on every frame (brief 02a item 2, the whole deck): ${ICU.length} icon uses on ${ICf.size} frames (${ICk.size} placed icons on ${new Set(ICU.map(x=>x.slide)).size} slides), ${ICU.reduce((a,x)=>a+x.texts.length,0)} texts measured; smallest per icon with text: ${Object.entries(ICmin).map(([k2,v2])=>k2+' '+v2+' px').join(', ')}; under 34 px: ${ICsmall.length}`,
    ICU.length>=50&&!ICsmall.length,ICsmall.slice(0,20));
  const ICW={'ic-sixblocks':'Icon: a molar mass bar with six equal blocks under it that fill it','ic-ladder':'Icon: the finder\'s steps, g, then mol, then ratio','ic-crucible':'Icon: a crucible on a balance that reads 0.403 g','ic-beadmix':'Icon: one black, two white and one red bead, a 1 : 2 : 1 mix'};
  const ICN=ICU.filter(x=>ICW[x.id]),ICone=[...new Map(ICN.map(x=>[x.slide+':'+x.id,x])).values()];
  ok(`the new icons (brief 02 item 1e, brief 02a item 2): ${ICone.map(x=>`slide ${x.slide} ${x.id} (${x.w} × ${x.h} px${x.texts.length?': '+x.texts.map(t=>'"'+t.t+'" '+t.px+' px').join(', '):', no text'})`).join('; ')}; the aria-labels; ic-beadmix on slide 13's "Empirical formula" header, ic-empirical on slides 5 and 25 only`,
    ICone.length>=5&&Object.keys(ICW).every(id=>ICone.some(x=>x.id===id))&&ICN.every(x=>x.aria===ICW[x.id])&&ICN.filter(x=>x.id==='ic-ladder').every(x=>eq(x.texts.map(t=>t.t),['g','mol','ratio']))&&ICN.filter(x=>x.id==='ic-crucible').every(x=>eq(x.texts.map(t=>t.t),['0.403 g']))&&ICN.filter(x=>x.id==='ic-sixblocks').every(x=>x.rects===7&&!x.texts.length)
    &&ICone.some(x=>x.id==='ic-beadmix'&&x.slide===13)&&eq([...new Set(ICU.filter(x=>x.id==='ic-empirical').map(x=>x.slide))].sort((a,b)=>a-b),[5,25]),ICone);
  const BM=ICU.find(x=>x.id==='ic-beadmix'),rgb=c=>{const n=parseInt(c.slice(1),16);return `rgb(${n>>16&255}, ${n>>8&255}, ${n&255})`};
  ok(`ic-beadmix (brief 02a item 2): one black, two white and one red bead (fills --bead-c, --bead-h, --bead-h, --bead-o), each outlined in --ink, no text; ${BM?BM.w+' × '+BM.h+' px on slide 13, scale '+BM.k+', beads '+Math.round(44*BM.k)+' px':'not drawn'}`,
    !!BM&&!BM.texts.length&&BM.rects===0&&eq(BM.circ.map(c=>c.fill),[IC.tok[0],IC.tok[1],IC.tok[1],IC.tok[2]].map(rgb))&&BM.circ.every(c=>c.stroke===rgb(IC.tok[3])),BM);
  /* 12d. brief 02a item 1 (review 02 F9): on every frame at 1600 x 900, every visible write-frame blank followed by punctuation keeps
     it on its own line: the top of the punctuation's first character lies above the blank's bottom */
  const GP=await RT.page.evaluate(()=>{const out=[];const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<=0.01)return false}return true};
    Deck.slides.forEach((S,s)=>{const gs=[...S.el.querySelectorAll('.body .gap')];if(!gs.length)return;
      S.frames.forEach((fr,f)=>{Deck.go(s,f);gs.forEach((g,gi)=>{const b=g.getBoundingClientRect();if(b.width<1||!shown(g))return;
        const w=document.createTreeWalker(S.el,NodeFilter.SHOW_TEXT);w.currentNode=g;let n=w.nextNode();while(n&&!n.textContent.length)n=w.nextNode();
        if(!n||!/^[.,;:?!)]/.test(n.textContent))return;const r=document.createRange();r.setStart(n,0);r.setEnd(n,1);const q=r.getClientRects()[0]||r.getBoundingClientRect();
        out.push({slide:s+1,f,gi,ch:n.textContent[0],top:Math.round(q.top*10)/10,bottom:Math.round(b.bottom*10)/10,ok:q.top<b.bottom,li:(g.closest('li,p')||g.parentElement).textContent.replace(/\s+/g,' ').trim().slice(0,90)})})})});return out});
  const GPbad=GP.filter(x=>!x.ok),GPd=new Set(GP.map(x=>x.slide+':'+x.gi));
  ok(`every visible blank followed by punctuation keeps it on the blank's line, on every frame (brief 02a item 1): ${GP.length} blank-and-frame pairs tested (${GPd.size} distinct blanks on slides ${[...new Set(GP.map(x=>x.slide))].join(', ')}); punctuation on the next line: ${GPbad.length}`,
    GPd.size>=10&&!GPbad.length,GPbad.map(x=>`slide ${x.slide} frame ${x.f} "${x.ch}" top ${x.top} below the blank's bottom ${x.bottom}: ${x.li}`));
  await RT.page.context().close();errors.push(...RT.errors);
  await FT.page.context().close();errors.push(...FT.errors);
  /* 13. colors: the bead tokens in both themes, never a quantity color; dark particles violet */
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','bead-c','bead-h','bead-o'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();if(was)R.setAttribute('data-theme',was);else R.removeAttribute('data-theme');return {light,dark}});
  ok('Unit 5 colors: grams, moles and particles differ in both themes (dark particles #cc99ff); the bead tokens #50565c, #f4f4f4, #e3332a in both themes, never a quantity color',
    [TK.light,TK.dark].every(t=>new Set(t.slice(0,3)).size===3&&eq(t.slice(3),['#50565c','#f4f4f4','#e3332a'])&&!t.slice(3).some(c=>t.slice(0,3).includes(c)))&&TK.dark[2]==='#cc99ff',TK);
  /* 14. the turning molecules with motion on, at two moments: they move, spheres 60 px or more, labels 36 px, inside the 12 px margin */
  const turning=placed.filter(p=>(AT[p.sid+':'+p.stage].meta.mols||[]).some(x=>/turn|rock/.test(x.mode)));
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(PANEL55);
  for(const p of turning){const a=await mo.page.evaluate(([s,f,id])=>{Deck.go(s,f);const snap=()=>{const m=Deck.sims[id],me=m.meta();return {c:m.host.querySelector('canvas').toDataURL(),live:!!m.host.__live,modes:(me.mols||[]).map(q=>q.key+' '+q.mode),
      diam:Math.min(...(me.mols||[]).map(q=>q.diam)),panel:window.__panel55(id),font:m.minFont,shape:me.minShape}};
      return new Promise(res=>setTimeout(()=>{const a=snap();setTimeout(()=>{const b=snap();res({moved:a.c!==b.c,live:b.live,modes:b.modes,moments:[a,b].map(x=>({diam:x.diam,panel:x.panel.min,font:x.font,shape:x.shape}))})},2600)},1400))},[p.s,p.f,p.host]);
    ok(`slide ${p.s+1} ${p.stage} with motion on: the models turn (${a.modes.join(', ')}); at two moments spheres ${a.moments.map(x=>x.diam).join(' and ')} px, labels ${a.moments.map(x=>x.font).join(' and ')} px, margin ${a.moments.map(x=>x.panel).join(' and ')} px`,
      a.moved&&a.live&&a.moments.every(x=>x.diam>=60&&x.font>=36&&x.panel>=12&&x.shape>=60),a)}
  ok(`turning stages on the deck: ${turning.map(p=>'slide '+(p.s+1)+' '+p.stage).join(', ')}`,turning.length>=2,turning.length);
  await mo.page.context().close();errors.push(...mo.errors);
  ok('no console errors',!errors.length,errors);
  L.save('chem55-deck.json',{res,models,modes});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  Object.entries(models).forEach(([k,x])=>console.log(`  model ${k} (${x.where}): still ${JSON.stringify(x.still)} (reading ${JSON.stringify(x.start)}), ${x.size.join(' × ')} px, smallest sphere ${x.minDiam} px, smallest visible disc ${x.minDisc}, symbol ink ${x.minInk}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem55 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
