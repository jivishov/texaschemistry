// Chemistry audit of Lesson 6.1 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from
// the lesson sheet's data and the reading's own entries (exact integer arithmetic). On every frame that shows an animation: the
// floors (labels 36 px, shapes 60 px), nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room,
// the molecules and scenes against the reading (coordinates plus the reported moves, the atom map, Cordero radii at the deck's one
// scale, 60 px spheres, 12 px particle gaps, the visible shares), the hook's counts and no other number, no change chip before a mix.
// Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own
// stages (by slide id, host and stage). No mole and no molar mass anywhere (brief 01c item 1); every printed sum, product, quotient and chain on the
// slides, notes, feedback lines and canvas reproduced from its printed numbers. A prediction before every animation outcome (slides 2,
// 6, 8, 9, 10, 11, 12, 15, 16, 17, 18) and slide 7's by text; the check frames show their subjects and no answer, the answer frames
// their answers; the text facts of slides 4, 13, 14, 19, 21 to 26; the cognates on slide 5 against the reading's glossary and the
// legend; the caption of B6 and the safety badges of B7 on their frames (and no other badge); the safety lines in the notes; the
// notes-only facts of B11; the check slides; the period split and the check count against the registry; no ellipsis; the footer one
// line high; every icon and chip text 34 px or more; the lesson's color tokens; the turning models with motion on; no console errors.
// Brief 01b: slide 4's pick mode after a click in each question, both themes (item 1); every whole water mirrored and every sphere at 85%
// of its disc and all of its symbol at every frame (items 2 and 5, with the scene and model checks above); no "Unit 5" in the built deck
// (item 3); the bag's arrows (item 4, a STAGES row); the regrouping tweens of slides 6, 11, 17 and 18 sampled at 60 Hz (item 6).
// Brief 01c: no mole or molar mass in any text, label, title, note or the run-sheet, none of the molar-mass numbers anywhere in the file,
// 36.04 only on slide 11's check frames, the legend's five entries (item 1); the overlap rule on every regroup and presses during a
// regroup on the deck itself (items 2 and 3); the one named floor of facts.js FLOOR_EXC (item 5).
// Brief 02a: acetic acid and HCO₃⁻ 60 px or more apart at vinegar's start and break keys (item 1, facts.js APART).
// Brief 02b: every Next into a scene shows the scene's own key from the first paint and holds it (item 1, facts.js entryCheck).
// Run by suite.py (DECK and OUT from the environment).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {uni,PANEL61,eq,parse,eqParse,eqUni,tally,balanced,lowest}=F;
const ROOT=path.join(__dirname,'../../../../..');
/* the distinct printed chains on the deck: 10 or more before brief 01c; 9 after item 1 took the molar-mass sums out (report 01c) */
const CHAINS_MIN=9;
/* exact decimals: a printed number as a fraction, rounded half away from zero to d places */
const Q=s=>{const [a,b='']=s.split('.');return {n:BigInt(a+b),d:10n**BigInt(b.length)}};
const fix=(q,d)=>{let n=q.n,dd=q.d;if(dd<0n){n=-n;dd=-dd}const neg=n<0n;if(neg)n=-n;const s=10n**BigInt(d),v=(2n*n*s+dd)/(2n*dd),t=v.toString().padStart(d+1,'0');
  return (neg&&v?'−':'')+(d?t.slice(0,-d)+'.'+t.slice(-d):t)};
/* an expression "a × b + c ÷ d − e" (units g, mol, g/mol, L ignored), × and ÷ before + and − */
const ev=e=>{const tk=e.replace(/ (g\/mol|g|mol|L)(?![A-Za-z])/g,'').trim().split(/ ?([+×÷−]) ?/);const terms=[],ops=[];let cur=Q(tk[0]);
  for(let i=1;i<tk.length;i+=2){const op=tk[i],x=Q(tk[i+1]);if(op==='×')cur={n:cur.n*x.n,d:cur.d*x.d};else if(op==='÷')cur={n:cur.n*x.d,d:cur.d*x.n};else{terms.push(cur);ops.push(op);cur=x}}
  terms.push(cur);let v=terms[0];ops.forEach((op,i)=>{const x=terms[i+1];v=op==='+'?{n:v.n*x.d+x.n*v.d,d:v.d*x.d}:{n:v.n*x.d-x.n*v.d,d:v.d*x.d}});return v};
const T_='\\d+(?:\\.\\d+)?(?: (?:g\\/mol|g|mol|L)(?![A-Za-z]))?',E_=`${T_}(?: ?[+×÷−] ?${T_})*`;
const CHAIN=new RegExp(`(?<![\\w.₀-₉⁰-⁹²³¹])${E_}(?: ?= ?${E_})+(?![\\d₀-₉⁰-⁹²³¹]|\\.\\d)`,'g');
/* a chain "e1 = e2 = … = r": every expression gives the last printed number at its decimals (or, if the last has an operator, exactly) */
const chainOk=c=>{const parts=c.split(/ ?= ?/),last=parts[parts.length-1].replace(/ (g\/mol|g|mol|L)$/,'');
  if(/[+×÷−]/.test(last)){const r=ev(last);return parts.every(p=>{const v=ev(p);return v.n*r.d===r.n*v.d})}
  const d=(last.split('.')[1]||'').length;return parts.slice(0,-1).every(p=>fix(ev(p),d)===last)};
(async()=>{
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(PANEL61);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* the animation slides: host, animation name and the stage on every frame */
  const map=await page.evaluate(()=>Deck.slides.map((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return null;let cur=null;
    return {s,sid:S.id,host:h.id,sim:h.dataset.sim,stages:S.frames.map(fr=>{fr.stage.forEach(x=>{if(x.sim===h.id)cur=x.s});return cur})}}).filter(Boolean));
  const visit=(s,f,host)=>page.evaluate(([s,f,host])=>{Deck.go(s,f);const m=Deck.sims[host],B=m.host.__boxes||{labels:[],shapes:[]};
    const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    return {meta:m.meta(),stage:m.get(),minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,labels:B.labels.map(l=>l.text),panel:window.__panel61(host),shown:vis(m.host)}},[s,f,host]);
  /* 1. every frame that shows an animation */
  const models={},allMods=[],labelsAll=new Set(),scenesAt=[];let frames=0;const covers=[];
  for(const r of map)for(let f=0;f<r.stages.length;f++){
    if(!r.stages[f]){const h=await page.evaluate(([s,f,host])=>{Deck.go(s,f);const e=document.getElementById(host);return !!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'},[r.s,f,r.host]);covers.push({s:r.s+1,f,shown:h});continue}
    const v=await visit(r.s,f,r.host),m=v.meta,key=`slide ${r.s+1} frame ${f} (${r.sim} ${v.stage})`;frames++;v.labels.forEach(t=>labelsAll.add(t));
    const bad=[];if(!v.shown)bad.push('the animation is hidden');if(v.stage!==r.stages[f])bad.push('stage '+v.stage);
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');
    if(m.minShape==null?(m.scene||m.mols):!(m.minShape>=60))bad.push('shape '+m.minShape+' px');
    if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units>=1))bad.push('no sub-unit');
    if(m.fits===false)bad.push('outside its room '+JSON.stringify(m.room));
    if(r.sim==='brickToys'&&!(m.onlyCounts&&!m.massDrawn&&v.labels.filter(t=>/\d/.test(t)).every(t=>/^(Still )?\d (white|red)$|^1 brick left the pan$/.test(t))))bad.push('a number other than a count: '+v.labels.filter(t=>/\d/.test(t)).join(' | '));
    if(r.sim==='balanceCups'&&/^(open|bag)\/start$/.test(v.stage)&&(m.changes||[]).length)bad.push('a change chip before the mix');
    (m.mols||[]).forEach(x=>{const e=F.molCheck(x);if(e.length)bad.push(x.key+': '+e.join('; '));if(!allMods.some(q=>q.key===x.key&&q.mode===x.mode))allMods.push({key:x.key,mode:x.mode,where:key,x});if(!models[x.key])models[x.key]={mode:x.mode,view:x.view,turn:x.turn,rock:x.rock,angles:x.angles,sym:x.sym,minDisc:x.minDisc,minInk:x.minInk,px:x.radiiPx,where:key,full:x}});
    if(m.scene&&!m.scene.placed&&m.room!=='side')bad.push('the scene is not drawn');
    if(m.scene&&m.scene.placed){const e=F.sceneCheck(m.scene,m.scene.scene,m.scene.key);if(e.length)bad.push(m.scene.scene+' '+m.scene.key+': '+e.join('; '));
      scenesAt.push({key,scene:m.scene.scene,k:m.scene.key,view:m.scene.view,turns:m.scene.turns,waters:m.scene.waters,size:m.scene.size,gap:m.scene.gap.min,minDisc:m.scene.minDisc,minInk:m.scene.minInk,minDiam:m.scene.placed&&m.scene.placed.minDiam,shares:m.scene.shares,pos:Object.fromEntries(m.scene.atoms.map(a=>[a.name,a.pos]))})}
    ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${m.minShape==null?'text only':m.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units} zoom sub-unit(s)${m.fits===undefined||m.fits===null?'':', inside its room'}${(m.mols||[]).length?', the molecules as the reading draws them':''}${m.scene?(m.scene.placed?', the '+m.scene.scene+' scene at '+m.scene.key+' as the reading places it (particles '+m.scene.gap.min+' px apart)':', the side column: equation and tally, no 3D view'):''}${r.sim==='brickToys'?', no number but counts':''}`,!bad.length,bad)}
  const tot=map.reduce((a,r)=>a+r.stages.length,0);
  ok(`frames with an animation: ${frames} of ${tot} frames on the ${map.length} animation slides; the other ${covers.length} (${covers.map(c=>'slide '+c.s+' frame '+c.f).join(', ')}) are prediction or rule covers with the animation hidden`,frames+covers.length===tot&&covers.every(c=>!c.shown)&&frames>=100,covers);
  /* 2. the facts of section 4 at every placed instance (the first frame of each slide that reaches the stage) */
  const placed=[];map.forEach(r=>[...new Set(r.stages.filter(Boolean))].forEach(st=>placed.push({...r,stage:st,f:r.stages.indexOf(st)})));
  const AT={};for(const p of placed){const v=await visit(p.s,p.f,p.host);AT[p.sid+':'+p.stage]=v;
    const rows=F.STAGES.filter(([sim,st])=>sim===p.sim&&st===p.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${p.s+1} frame ${p.f}: ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${p.s+1}: ${p.sim} ${p.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.sim===sim&&p.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.sim+' '+p.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&placed.length>=F.STAGES.length,unplaced);
  const A=(sid,stage)=>(AT[sid+':'+stage]||{meta:{missing:sid+':'+stage}}).meta;
  /* 3. the deck's text: slides (with feedback lines), notes, canvas labels */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('p,li,div,td,th,h2,span').forEach(e=>e.append(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace('+','⁺').replace('−','⁻')));
      return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:S.el.querySelector('.notes')?.textContent.replace(/[\s ]+/g,' ')||'',frames:S.frames.map(fr=>fr.note||'')})));
  const NOTES=NT.map(n=>n.aside+' '+n.frames.join(' ')).join(' ');
  const SCAN=(DT.join(' ')+' '+NOTES+' | '+[...labelsAll].join(' | ')).replace(/ /g,' ');
  /* brief 01c item 1: no mole and no molar mass. The terms, case ignored, nowhere in the slides' text (every slide, shown or not, with the
     feedback lines and zoom labels), the canvas texts of every frame (the painter's record and the animations' own texts), the aria
     labels, the titles, the slide and frame notes or the run-sheet; the molar-mass numbers nowhere in the built file; 36.04 only on slide
     11's check frames (its check card, the canvas of those frames and their frame notes) */
  const MT=await page.evaluate(()=>{const X=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' '):'';const out=[];Deck.slides.forEach((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');S.frames.forEach((fr,f)=>{if(!h)return;Deck.go(s,f);
      const m=Deck.sims[h.id];out.push({s:s+1,f,t:(m.meta().texts||[]).concat((m.host.__boxes||{labels:[]}).labels.map(l=>l.text),(m.units&&m.units()||[]).map(u=>u.label||''))})})});
    return {canvas:out,aria:[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')),titles:[document.title].concat([...document.querySelectorAll('[data-title],[title]')].map(e=>(e.dataset.title||'')+' '+(e.getAttribute('title')||'')),Deck.slides.map(S=>S.title||'')),
      labels:[...document.querySelectorAll('[data-label]')].map(e=>e.dataset.label),runsheet:X(document.getElementById('runsheet')),s11out:(()=>{const c=document.getElementById('s11').cloneNode(true);c.querySelectorAll('#s11-check,.notes,script').forEach(x=>x.remove());return X(c)})()}});
  const TERMS=F.NO_TERMS,canvasHits=MT.canvas.flatMap(x=>x.t.filter(t=>TERMS.test(t)).map(t=>'slide '+x.s+' f'+x.f+': '+t));
  const molHits={slides:DT.map((t,i)=>TERMS.test(t)?'slide '+(i+1)+': '+t.match(TERMS)[0]:null).filter(Boolean),notes:NT.flatMap((n,i)=>[n.aside].concat(n.frames).filter(t=>TERMS.test(t)).map(t=>'slide '+(i+1)+': '+t.slice(0,80))),
    canvas:canvasHits,aria:MT.aria.filter(t=>TERMS.test(t)),titles:MT.titles.filter(t=>TERMS.test(t)),zoomLabels:MT.labels.filter(t=>TERMS.test(t)),runsheet:TERMS.test(MT.runsheet)?[MT.runsheet.match(TERMS)[0]]:[]};
  ok(`brief 01c item 1: no "mol", "mole(s)", "molar", "g/mol", "Avogadro" or "6.022" (case ignored) in the slides' text and feedback (${DT.length} slides), the canvas texts and zoom units of every frame (${MT.canvas.length} frames), the aria labels (${MT.aria.length}), the titles, the data labels, the slide and frame notes or the run-sheet (${MT.runsheet.length} characters)`,
    Object.values(molHits).every(v=>!v.length)&&MT.canvas.length>=100&&MT.runsheet.length>1000,molHits);
  const RAW0=fs.readFileSync(L.DECK,'utf8'),NUMS=F.NO_NUMBERS(),nre=n=>new RegExp('(?<![\\d.])'+n.replace('.','\\.')+'(?!\\d)','g');
  const numHits=NUMS.map(n=>[n,(RAW0.match(nre(n))||[]).length]).filter(x=>x[1]);
  ok(`brief 01c item 1: none of the molar-mass numbers ${NUMS.join(', ')} (each recomputed in facts.js, the brief's list included) anywhere in the built file (${RAW0.length} characters: slides, notes, styles, scripts)`,!numHits.length,numHits);
  const N36=/(?<![\d.])36\.04(?!\d)/,h36=[];
  DT.forEach((t,i)=>{if(i!==10&&N36.test(t))h36.push('slide '+(i+1)+' text')});if(N36.test(MT.s11out))h36.push('slide 11 text outside its check card');
  NT.forEach((n,i)=>{if(N36.test(n.aside))h36.push('slide '+(i+1)+' slide note');n.frames.forEach((t,f)=>{if(N36.test(t)&&!(i===10&&(f===9||f===10)))h36.push('slide '+(i+1)+' frame '+f+' note')})});
  MT.canvas.forEach(x=>{if(x.t.some(t=>N36.test(t))&&!(x.s===11&&(x.f===9||x.f===10)))h36.push('slide '+x.s+' frame '+x.f+' canvas')});
  [MT.aria,MT.titles,MT.labels].forEach((L,k)=>{if(L.some(t=>N36.test(t)))h36.push(['aria labels','titles','data labels'][k])});
  const c36=MT.canvas.filter(x=>x.s===11&&(x.f===9||x.f===10)).map(x=>x.t.filter(t=>N36.test(t)).length);
  ok(`brief 01c item 1: 36.04 only on slide 11's check frames 9 and 10 (the check card, their canvas, ${c36.join(' and ')} chips, and their frame notes)`,!h36.length&&c36.length===2&&c36[0]>=1&&c36[1]>=2&&N36.test(NT[10].frames[10])&&N36.test(DT[10]),h36);
  /* 4. every printed sum, product, quotient and chain reproduces its printed result from its printed numbers */
  const chains=[...new Set([...SCAN.matchAll(CHAIN)].map(m=>m[0].replace(/ ?= ?/g,' = ')).filter(c=>/[+×÷−]/.test(c)))],cbad=chains.filter(c=>!chainOk(c));
  const need=['H 2 × 2 = 4','O 2 × 1 = 2','6 + 4 = 10','10 ÷ 2 = 5'];
  ok(`every printed sum, product and quotient reproduces its printed result from its printed numbers, at its decimals (${chains.length} distinct, slides, notes, feedback and canvas: ${chains.join('; ')})`,
    !cbad.length&&chains.length>=CHAINS_MIN&&need.every(n=>SCAN.includes(n)),{bad:cbad,missing:need.filter(n=>!SCAN.includes(n))});
  ok(`the masses of the lesson without molar masses (brief 01c item 1): the sealed jar 171.20 g before and after (slide 11's readings, change ${F.change('jar')}); slide 11's check: the reactants ${F.S8_TOTAL()} g and the product ${F.S8_TOTAL()} g (facts.js: 2 × H₂ + O₂ and 2 × H₂O from the course's masses, both ${F.S8_TOTAL()})`,
    F.change('jar')==='0.00'&&F.S8_TOTAL()==='36.04'&&SCAN.includes('before 171.20 g')&&SCAN.includes('after 171.20 g'));
  ok('the balance readings are the reading\'s constants: open 27.20 → 26.68 (change −0.52), jar 171.20 → 171.20 (0.00), bag 26.20 → 25.86 (−0.34), each change end − start',
    F.change('open')==='−0.52'&&F.change('jar')==='0.00'&&F.change('bag')==='−0.34'&&['27.20','26.68','171.20','26.20','25.86'].every(v=>SCAN.includes(v+' g')));
  /* 5. the hook: the counts and the beam angles, no other number */
  const s2=await page.evaluate(()=>{const S=Deck.slides.find(S=>S.id==='s02'),c=S.el.cloneNode(true);c.querySelectorAll('.notes,script,svg').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ')});
  ok('slide 2 the hook: 4 white and 2 red bricks, 6 on the pan; the beam level at toys, apart, rebuild and back, 8° with the left pan up at drop (1 brick on the floor); the slide\'s text holds no number but the counts 4 and 2',
    ['toys','apart','rebuild','back'].every(st=>eq(A('s02',st).counts,{white:4,red:2,pan:6,floor:0})&&A('s02',st).tilt===0&&A('s02',st).level)&&eq(A('s02','drop').counts,{white:4,red:2,pan:5,floor:1})&&A('s02','drop').tilt===8&&A('s02','drop').leftPanUp
    &&(s2.match(/\d+(\.\d+)?/g)||[]).every(n=>n==='4'||n==='2'),{nums:s2.match(/\d+(\.\d+)?/g),drop:A('s02','drop').tilt});
  /* 6. a prediction before every animation outcome: the prediction's frame comes before the outcome stage's first frame and still
     shows an earlier stage */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    return Object.fromEntries(Deck.slides.map((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');return [S.id,S.frames.map((fr,f)=>{Deck.go(s,f);return {f,show:fr.show,stage:h?Deck.sims[h.id].get():null,hostShown:h?vis(h):false}})]}))});
  const PR=[['s02','s02-l1','apart'],['s02','s02-l4','drop'],['s06','s06-p1','water/break'],['s08','s08-pq','count/2H2O'],['s09','s09-p2','jar/fizz'],['s09','s09-p2','both/gas'],['s10','s10-p1','bag/swell'],
    ['s11','s11-p1','vinegar/break'],['s11','s11-p6','vinegar/mass'],['s12','s12-pq','pair/models'],['s15','s15-p1','methane/C'],['s16','s16-p1','copper/nitrate'],['s16','s16-p4','ammonia/lowest'],['s17','s17-p1','sodium/skeleton'],['s18','s18-p1','mgo/skeleton']];
  const PT=await page.evaluate(ids=>Object.fromEntries(ids.map(i=>[i,(document.getElementById(i)||{textContent:''}).textContent.replace(/\s+/g,' ').trim()])),[...new Set(PR.map(p=>p[1])),'s07-pred','s09-p2']);
  for(const [sid,p,st] of PR){const R=FR[sid],pf=R.findIndex(r=>r.show.includes(p)),sf=R.findIndex(r=>r.stage===st&&r.hostShown);
    ok(`slide ${+sid.slice(1)}: the prediction ${p} (frame ${pf}: "${PT[p].slice(0,70)}") comes before ${st} (frame ${sf}), and its frame shows ${pf>=0?(R[pf].hostShown?R[pf].stage:'no animation'):'?'}`,
      pf>=0&&sf>pf&&(R[pf].stage!==st||!R[pf].hostShown)&&/^Predict/.test(PT[p]),R.map(r=>r.f+':'+r.stage))}
  {const R=FR.s07,pf=R.findIndex(r=>r.show.includes('s07-pred')),sf=R.findIndex(r=>r.show.includes('s07-s'));
    ok(`slide 7: the prediction s07-pred (frame ${pf}) comes before the state cards (frame ${sf})`,pf>=0&&sf>pf&&/^Predict/.test(PT['s07-pred']),[pf,sf])}
  ok('slide 9: the prediction asks where the 0.52 g went ("Predict: where could the 0.52 g have gone?"), before the jar',PT['s09-p2']==='Predict: where could the 0.52 g have gone?',PT['s09-p2']);
  /* 7. the check frames show their subjects, the answer frames their answers; no check frame shows its answer (canvas cv, slide tx); no
     frame before the check shows the answer (pre, tx unless given: slide 12 teaches "H₂O₂ is hydrogen peroxide" before its check) */
  /* the right letter of each check (brief 01a item 6, the teacher's answer to review 01 Q1: vary the letters) */
  const RIGHT={s06:'B',s07:'C',s08:'C',s09:'B',s10:'A',s11:'C',s12:'B',s15:'A',s16:'C',s17:'B',s18:'A'};
  const CK={s06:['vinegar/eq','vinegar/eqparts',/^(reactants|products)/,/NaCH₃COO, H₂O and CO₂|right of the arrow is made/],s08:['vinegar/eq','vinegar/eqO',/O atoms|^5$/,/5 O atoms|NaCH₃COO 2/],
    s09:['both','both/gas',/carbon dioxide|leaves|stays/,/carbon dioxide|escap|left the cup|into the room/i],s10:['bag/swell','bag/buoy',/air pushes|buoyancy/,/pushes up|buoyancy|no mass was lost/i],
    s11:['water/massgiven','water/mass',/^Exactly|ends up in water|Same atoms, same mass/,/ends up in water/],s12:['pair/student','pair/fixed',/peroxide|changed|2H₂ \+ O₂ → 2H₂O/,/hydrogen peroxide|2H₂ \+ O₂ → 2H₂O/,/subscript changed|2H₂ \+ O₂ → 2H₂O/],
    s15:['propane/skeleton','propane/last',/holds only oxygen|last/i,/O₂ holds only oxygen|set it last|O is in both products/],s16:['peroxide/words','peroxide/balanced',/2H₂O₂|→ 2H₂O/,/2H₂O₂ → 2H₂O \+ O₂|4 H and 4 O/],
    s17:['HCl/words','HCl/balanced',/2HCl|Cl₂/,/H₂ \+ Cl₂ → 2HCl|2 H and 2 Cl/],s18:['al/words','al/balanced',/4Al|3O₂|2Al₂O₃/,/4Al \+ 3O₂ → 2Al₂O₃|4 Al and 6 O/]};
  const cf=await page.evaluate(ids=>{const sub='₀₁₂₃₄₅₆₇₈₉';const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=(S,skip)=>{const w=document.createTreeWalker(S.el.querySelector('.body'),NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=(p.tagName==='SUB'?n.textContent.replace(/\d/g,d=>sub[d]):n.textContent)+(p.tagName==='SUB'?'':' ')}return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉])/g,'$1')};
    return Object.fromEntries(ids.map(sid=>{const s=Deck.slides.findIndex(S=>S.id===sid),S=Deck.slides[s],h=S.el.querySelector('.sim[data-sim]'),host=h&&h.id,ck=document.getElementById(sid+'-check');
      const f=S.frames.findIndex(fr=>fr.show.includes(sid+'-check'));const g=i=>{Deck.go(s,i);const m=host&&Deck.sims[host];return {f:i,stage:m?m.get():null,labels:m?(m.host.__boxes||{labels:[]}).labels.map(l=>l.text):[],ans:vis(document.getElementById(sid+'-ans')),
        marked:[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className),text:vtext(S,ck),checkShown:vis(ck)}};
      const before=[];for(let i=0;i<f;i++)before.push(g(i));return [sid,{q:g(f),a:g(f+1),before,n:S.frames.length}]}))},Object.keys(CK).concat(['s07']));
  Object.entries(CK).forEach(([sid,[q,a,cv,tx,pre]])=>{const c=cf[sid];pre=pre||tx;
    ok(`slide ${+sid.slice(1)} check frame ${c.q.f}: the animation at "${q}" (its subject), the answer line hidden, no option marked, no answer on the canvas (${cv.source}) or elsewhere on the slide (${tx.source})`,
      c.q.checkShown&&c.q.stage===q&&!c.q.ans&&!c.q.marked.length&&!c.q.labels.some(l=>cv.test(l))&&!tx.test(c.q.text),{stage:c.q.stage,ans:c.q.ans,marked:c.q.marked,hit:c.q.labels.filter(l=>cv.test(l)).concat((c.q.text.match(tx)||[]).slice(0,1))});
    ok(`slide ${+sid.slice(1)} answer frame ${c.a.f}: the animation at "${a}", the answer line shown, option ${RIGHT[sid]} marked right`,c.a.stage===a&&c.a.ans&&c.a.marked.some(x=>new RegExp('-'+RIGHT[sid].toLowerCase()+' opt right').test(x))&&c.a.marked.length===1,{stage:c.a.stage,ans:c.a.ans,marked:c.a.marked});
    ok(`slide ${+sid.slice(1)}: no frame before the check shows the answer line or a marked option, or the answer on the slide (${pre.source})`,c.before.every(b=>!b.ans&&!b.marked.length&&!pre.test(b.text)),c.before.filter(b=>b.ans||b.marked.length||pre.test(b.text)).map(b=>b.f))});
  {const c=cf.s07,S7=await page.evaluate(()=>(document.getElementById('s07-s')||{textContent:''}).textContent.replace(/\s+/g,' ').trim());
    ok(`slide 7 by text: the (s) card is "Mg(s), magnesium ribbon" (plan item 17); no frame before the check (frame ${c.q.f}) shows "NaHCO₃(s)" or the answer line; the answer frame shows the answer line with C marked right`,
      /Mg\(s\), magnesium ribbon/.test(S7)&&c.before.every(b=>!/NaHCO₃\(s\)|powder is a solid/.test(b.text)&&!b.ans&&!b.marked.length)&&c.q.checkShown&&!c.q.ans&&!c.q.marked.length&&!/powder is a solid/.test(c.q.text)&&c.a.ans&&c.a.marked.some(x=>/s07-c opt right/.test(x)),{S7,before:c.before.filter(b=>/NaHCO₃\(s\)/.test(b.text)).map(b=>b.f)})}
  /* 7a. brief 01a items 1 and 2, on every frame of the deck: the visible DOM text of the current slide (leaf blocks, subscripts as
     subscript characters; notes, scripts and icons left out) and the visible canvas text of its animations (the painter's instrumented
     labels and its meta() texts). No sentence of six words or more appears twice (review 01 F1); on a frame whose band or card asks a
     prediction, no visible text outside the prompt states that prediction's answer (review 01 F2) */
  const VT=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉';
    const X=e=>{const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('svg,script').forEach(x=>x.remove());return c.textContent.replace(/[\s ]+/g,' ').trim()};
    const uniF=s=>String(s).replace(/([A-Za-z\)])(\d+)/g,(m,a,d)=>a+d.replace(/\d/g,x=>sub[x]));
    const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);
      const leaves=[...S.el.querySelectorAll('h2,p,li,td,th,.chip')].filter(e=>!e.closest('.notes')&&!e.querySelector('p,li,td,th')&&vis(e));
      const pr=[...S.el.querySelectorAll('.body .caprow, .body .card, .body p.line')].filter(e=>vis(e)&&/^Predict(?! now)/.test(X(e)));
      const hosts=[...S.el.querySelectorAll('.sim[data-sim]')].filter(vis);
      const labels=hosts.flatMap(h=>(h.__boxes||{labels:[]}).labels.map(l=>l.text)),texts=hosts.flatMap(h=>(Deck.sims[h.id].meta().texts||[]).map(uniF));
      out.push({sid:S.id,s:s+1,f,dom:leaves.map(X).filter(Boolean),outside:leaves.filter(e=>!pr.some(p=>p.contains(e))).map(X).filter(Boolean),labels,texts,prompt:pr.map(X)})}));return out});
  /* a "sentence" is each sentence of a text (split after . ? !) and also each whole text item (a leaf block or a canvas label), so that a
     caption of short sentences ("Both have 2 O atoms. Only one is water.": 5 and 4 words, 9 in all) counts too; six words or more */
  const words=x=>x.split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length,norm=x=>x.replace(/[.?!:;,]+$/,'').trim().toLowerCase();
  const sents=t=>t.split(/(?<=[.?!])\s+/).map(norm).filter(x=>words(x)>=6);
  const dups=[];VT.forEach(v=>{const seen={},items={};[...v.dom,...v.labels].forEach(t=>{sents(t).forEach(k=>{seen[k]=(seen[k]||0)+1});if(words(t)>=6){const k=norm(t);items[k]=(items[k]||0)+1}});
    Object.entries(seen).filter(([,n])=>n>1).forEach(([k,n])=>dups.push(`slide ${v.s} frame ${v.f}: sentence "${k}" ×${n}`));
    Object.entries(items).filter(([,n])=>n>1).forEach(([k,n])=>dups.push(`slide ${v.s} frame ${v.f}: text "${k}" ×${n}`))});
  ok(`brief 01a item 1: on every frame of the deck (${VT.length} frames checked), no sentence of six words or more appears twice among the visible DOM text and the visible canvas text of the current slide (slide 12 frame 2: "Both have 2 O atoms. Only one is water." once, in the band)`,
    VT.length===188&&!dups.length&&(()=>{const v=VT.find(x=>x.sid==='s12'&&x.f===2);return v&&v.dom.filter(t=>t==='Both have 2 O atoms. Only one is water.').length===1&&!v.labels.some(t=>/Both have|Only one is water/.test(t))})(),dups);
  /* each prediction frame and the strings that would answer it (case ignored); slide 17 frame 3: "H₂" (the f0 rule card that lists H₂ is not on screen there) */
  const PF={'s02:1':['stays level','still level','Still 4 white','Still 2 red'],'s02:4':['rises','left the pan','falls'],'s06:1':['None is made or lost','4 | 4','still 4 hydrogen','no atom is lost'],
    's07:1':['(aq)','aqueous'],'s08:0':['two molecules','2 × 2 = 4','4 H'],'s09:2':['carbon dioxide','escap','left the cup','into the room'],'s10:1':['25.86','buoyancy','pushes up','falls'],
    's11:1':['from the baking soda','C–O bond of HCO₃','baking soda\'s carbon'],'s11:6':['before 171.20','after 171.20','Balance reading','Same atoms, same mass'],'s12:0':['hydrogen peroxide','new substance'],
    's15:2':['C: 1 on each side','Already balanced','carbon first'],'s16:1':['2AgNO₃'],'s16:4':['N₂ + 3H₂ → 2NH₃','divides by 2','share no factor'],'s17:3':['H₂'],'s18:1':['2MgO','two MgO','2Mg + O₂']};
  const PV=VT.filter(v=>v.prompt.length),pkeys=PV.map(v=>v.sid+':'+v.f);
  const phits=PV.map(v=>{const hay=[...v.outside,...v.labels,...v.texts].map(t=>t.toLowerCase());return {k:v.sid+':'+v.f,hits:(PF[v.sid+':'+v.f]||[]).filter(x=>hay.some(t=>t.includes(x.toLowerCase())))}}).filter(x=>x.hits.length);
  ok(`brief 01a item 2: on each of the ${PV.length} prediction frames (${PV.map(v=>'slide '+v.s+' f'+v.f).join(', ')}) no visible DOM or canvas text outside the prompt states its answer (${Object.values(PF).flat().length} forbidden strings; slide 17 f3: "H₂")`,
    eq(pkeys.slice().sort(),Object.keys(PF).sort())&&!phits.length&&PF['s17:3'].includes('H₂'),{missing:Object.keys(PF).filter(k=>!pkeys.includes(k)),unlisted:pkeys.filter(k=>!PF[k]),hits:phits});
  ok('brief 01a item 2: slide 17 frame 2 shows the chips "Na: a metal, single atoms" and "hydrogen: a gas"; frame 4\'s step line is "Hydrogen gas is H₂. Now H is 2 on the left, 3 on the right."',
    (()=>{const a=VT.find(v=>v.sid==='s17'&&v.f===2),b=VT.find(v=>v.sid==='s17'&&v.f===4);return a&&b&&a.labels.includes('Na: a metal, single atoms')&&a.labels.includes('hydrogen: a gas')&&!a.labels.some(t=>/H₂/.test(t))
      &&b.dom.includes('Hydrogen gas is H₂. Now H is 2 on the left, 3 on the right.')})(),VT.filter(v=>v.sid==='s17'&&v.f>=2&&v.f<=4).map(v=>({f:v.f,labels:v.labels.slice(0,6)})));
  /* brief 01a items 3 to 5: the icons and the labels */
  const ICO=await page.evaluate(()=>{const sym=[...document.querySelectorAll('svg symbol')];Deck.go(4,1);const u=[...document.querySelectorAll('#s05 svg use')].find(u=>u.getAttribute('href')==='#ic-coef'),sv=u&&u.closest('svg'),R=sv&&sv.getBoundingClientRect();
    const t=document.getElementById('ic-coef');let box=null;if(sv){const ns='http://www.w3.org/2000/svg',c=document.createElementNS(ns,'svg');c.setAttribute('viewBox','0 0 100 100');c.style.cssText=`position:fixed;left:0;top:0;width:${R.width}px;height:${R.height}px`;
      t.querySelectorAll('text').forEach(e=>c.appendChild(e.cloneNode(true)));document.body.appendChild(c);box=[...c.querySelectorAll('text')].map(e=>{const b=e.getBBox();return {t:e.textContent,px:+e.getAttribute('font-size')*R.width/100,x0:b.x,x1:b.x+b.width,y0:b.y,y1:b.y+b.height}});c.remove()}
    return {n:sym.length,tl:sym.filter(s=>s.querySelector('[textLength],[lengthAdjust]')).map(s=>s.id),coef:box,shown:!!sv&&sv.getClientRects().length>0,
      aria:[...document.querySelectorAll('.slide [aria-label]')].map(e=>e.getAttribute('aria-label')),dl:[...document.querySelectorAll('.slide [data-label]')].map(e=>e.dataset.label),
      c1:(()=>{const c=document.getElementById('s12-c1');return c?[c.querySelector('.tag').textContent,c.querySelector('p:not(.tag)').textContent.replace(/\s+/g,' '),c.dataset.label]:null})()}});
  ok(`brief 01a item 3: no textLength or lengthAdjust in any sprite symbol (${ICO.n} symbols)`,ICO.n>0&&!ICO.tl.length,ICO.tl);
  ok(`brief 01a item 3: the "coefficient" icon (slide 5 f1) reads "2H₂O" with a letter O at its natural width, every glyph box inside the 100-unit box, each text ${ICO.coef?ICO.coef.map(x=>x.px.toFixed(1)).join(', '):'?'} px on screen (34 or more)`,
    ICO.shown&&ICO.coef&&ICO.coef.map(x=>x.t).join('')==='2H2O'&&ICO.coef.every(x=>x.x0>=0&&x.x1<=100&&x.y0>=0&&x.y1<=100&&x.px>=34),ICO.coef);
  ok('brief 01a item 4: slide 12 f3\'s card label is "Safety" over "H₂O₂ is hydrogen peroxide, a bleach. Never swallow it."',ICO.c1&&ICO.c1[0]==='Safety'&&ICO.c1[1]==='H2O2 is hydrogen peroxide, a bleach. Never swallow it.',ICO.c1);
  const ZU=await page.evaluate(()=>{const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);[...S.el.querySelectorAll('.sim[data-sim]')].forEach(h=>{const m=Deck.sims[h.id];if(m.units)(m.units()||[]).forEach(u=>out.push({s:s+1,f,l:u.label||''}))})}));return out});
  const plainF=/(?:^|[^A-Za-z/])(?:\d?(?:[A-Z][a-z]?|\))+\d)/,zplain=[...new Set(ZU.filter(u=>plainF.test(u.l)).map(u=>u.l))],aplain=ICO.aria.concat(ICO.dl).filter(t=>plainF.test(t));
  ok(`brief 01a item 5: every zoom-unit label (${new Set(ZU.map(u=>u.l)).size} distinct over ${ZU.length} on every frame) and every aria-label and data-label (${ICO.aria.length + ICO.dl.length}) writes its formulas with subscript characters; the slide 12 model labels "2H₂O: water" and "H₂O₂: hydrogen peroxide"`,
    !zplain.length&&!aplain.length&&ZU.some(u=>u.s===12&&u.l==='2H₂O: water')&&ZU.some(u=>u.s===12&&u.l==='H₂O₂: hydrogen peroxide'),{zplain,aplain});
  /* 8. the checks: question, options, right letter and reason line as plan section 5 prints them; feedback lines 14 words or fewer */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),
      ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>o.dataset.fb||''),lay:c.querySelector('.opts').dataset.lay}))});
  const CQW={'s06-check':['The baking soda reaction: which substances are the products?',['NaHCO₃ and CH₃COOH','NaCH₃COO, H₂O and CO₂','CO₂ only']],'s07-check':['Baking soda is a white powder. How is it written?',['NaHCO₃(aq)','NaHCO₃(l)','NaHCO₃(s)']],
    's08-check':['Count the O atoms on the product side of the baking soda reaction.',['3','4','5']],
    's09-check':['The open cup\'s reading fell by 0.52 g. Why?',['Some mass was destroyed.','Carbon dioxide gas left the cup, carrying its mass.','The bubbles made the liquid lighter.']],
    's10-check':['Nothing escaped, yet the reading fell. Which explanation fits?',['Air pushes up on the swollen bag. No mass was lost.','Gas leaked out.','Some mass was destroyed.']],
    's11-check':['2H₂ + O₂ → 2H₂O. The reactants are 36.04 g. What mass of water forms?',['Less than 36.04 g','More than 36.04 g','Exactly 36.04 g']],
    's12-check':['A student "balances" H₂ + O₂ → H₂O this way. What went wrong?',['Nothing. The atoms now match.','A subscript changed, making hydrogen peroxide.','A coefficient was changed.']],'s15-check':['C₃H₈ + O₂ → CO₂ + H₂O: which element is best left until last?',['Oxygen','Carbon','Hydrogen']],
    's16-check':['Hydrogen peroxide breaks down into water and oxygen. Which equation is balanced?',['H₂O₂ → H₂O + O₂','H₂O₂ → H₂ + O₂','2H₂O₂ → 2H₂O + O₂']],'s17-check':['Hydrogen gas reacts with chlorine gas to make HCl. Which equation is correct?',['H + Cl → HCl','H₂ + Cl₂ → 2HCl','H₂ + Cl₂ → H₂Cl₂']],
    's18-check':['Aluminum reacts with oxygen gas to make Al₂O₃. Which equation is balanced?',['4Al + 3O₂ → 2Al₂O₃','2Al + 3O → Al₂O₃','Al + O₂ → AlO₂']]};
  ok(`eleven checks, each with three options, one right, a reason line and one feedback line per option of 14 words or fewer per sentence; the questions and options of all eleven as plan section 5 prints them, in brief 01a item 6's order, except one option each on slides 9, 10 and 12 cut for the 35-word budget (report: wording)`,
    CQ.length===11&&CQ.every(c=>c.opts.length===3&&c.right.length===1&&c.ans&&c.fb.every(f=>f&&f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).length<=14)))
    &&Object.keys(CQW).length===11&&Object.entries(CQW).every(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);return c&&c.q===q&&(!o||eq(c.opts,o))}),CQ.map(c=>c.id+': '+c.q+' | '+c.opts.join(' / ')+' | '+c.ans));
  /* brief 01a item 6: each right option at the table's letter; every feedback line moved with its option; the answer line's letter; the
     answer frame's note names the new letters ("B is right: …" and each wrong option as "A (its text): its feedback") */
  const RO={s06:'NaCH₃COO, H₂O and CO₂',s07:'NaHCO₃(s)',s08:'5',s09:'Carbon dioxide gas left the cup, carrying its mass.',s10:'Air pushes up on the swollen bag. No mass was lost.',s11:'Exactly 36.04 g',
    s12:'A subscript changed, making hydrogen peroxide.',s15:'Oxygen',s16:'2H₂O₂ → 2H₂O + O₂',s17:'H₂ + Cl₂ → 2HCl',s18:'4Al + 3O₂ → 2Al₂O₃'};
  const FBW={'NaCH₃COO, H₂O and CO₂':'Right. All three are right of the arrow.','NaHCO₃ and CH₃COOH':'Those are left of the arrow. They are the reactants.','CO₂ only':'CO₂ is the gas you see. Two more products form.',
    'NaHCO₃(s)':'Right. A powder is a solid.','NaHCO₃(aq)':'(aq) means dissolved in water. A dry powder is a solid.','NaHCO₃(l)':'(l) is for a pure liquid. A powder is a solid.',
    '5':'Right: 2 + 1 + 2 = 5.','3':'That counts one O per product. Read the subscripts.','4':'NaCH₃COO holds two O atoms. The total is 5.',
    'Carbon dioxide gas left the cup, carrying its mass.':'Right. The mass is in the gas that escaped.','The bubbles made the liquid lighter.':'The bubbles are the gas. When they leave, their mass leaves the balance.',
    'Exactly 36.04 g':'Right. Same atoms, same mass.','Less than 36.04 g':'No atom is lost. Every H and O ends up in water.','More than 36.04 g':'No atom is made. The 2 counts molecules, not grams.',
    'A subscript changed, making hydrogen peroxide.':'Right. Only coefficients may change.','Nothing. The atoms now match.':'The atoms match, but the product is no longer water.','A coefficient was changed.':'The 2 went inside the formula. That is a subscript.',
    '2H₂O₂ → 2H₂O + O₂':'Right: H 4 = 4, O 4 = 4.','H₂O₂ → H₂O + O₂':'Count O: 2 on the left, 3 on the right.','H₂O₂ → H₂ + O₂':'The products are water and oxygen, not hydrogen.',
    'H₂ + Cl₂ → 2HCl':'Right. Diatomic gases first, then a coefficient.','H + Cl → HCl':'Hydrogen and chlorine gases are H₂ and Cl₂.','H₂ + Cl₂ → H₂Cl₂':'The product is HCl. Use a coefficient: 2HCl.'};
  const FBX={s09:{'Some mass was destroyed.':'Mass is never destroyed. The sealed jar shows it.'},s10:{'Some mass was destroyed.':'Mass is never destroyed. The air\'s upward push lowers the reading.'}};
  const LT=Object.entries(RIGHT).map(([sid,L])=>{const c=CQ.find(x=>x.id===sid+'-check')||{opts:[],fb:[],right:[]},i='ABC'.indexOf(L),si=+sid.slice(1)-1,af=(cf[sid]||{a:{}}).a.f,note=NT[si].frames[af]||'';
    const fbOk=c.opts.every((o,k)=>(c.fb[k]||'').replace(/\u00a0/g,' ')===((FBX[sid]||{})[o]||FBW[o]))||sid==='s10'||sid==='s15'||sid==='s18';
    const wrongs=c.opts.map((o,k)=>[k,o]).filter(([k])=>k!==i).map(([k])=>'ABC'[k]);
    const noteOk=note.startsWith(L+' is right: ')&&wrongs.every(w=>new RegExp('(^|[ .;:])'+w+' \\(').test(note))&&!new RegExp('(^|[ .;:])'+L+' \\(').test(note)
      &&wrongs.map(w=>note.indexOf(' '+w+' (')).every((x,k,a)=>x>0&&(k===0||x>a[k-1]));
    return {sid,L,right:c.right,opt:c.opts[i],ans:(c.ans||'').slice(0,3),fbOk,noteOk,note:note.slice(0,60)}});
  ok(`brief 01a item 6: the right option's letter on each check is the table's (${LT.map(x=>'slide '+(+x.sid.slice(1))+' '+x.L).join(', ')}: ${['A','B','C'].map(l=>l+' '+LT.filter(x=>x.L===l).length+' times').join(', ')}); data-ok on that option only; its text the plan's right answer; the answer line starts with that letter and a full stop`,
    LT.length===11&&LT.every(x=>eq(x.right,[x.L])&&x.opt===RO[x.sid]&&x.ans===x.L+'. '),LT.filter(x=>!(eq(x.right,[x.L])&&x.opt===RO[x.sid]&&x.ans===x.L+'. ')));
  ok('brief 01a item 6: every feedback line moved with its option (the plan\'s line for each option text, on slides 6, 7, 8, 9, 11, 12, 16 and 17 that were reordered; slides 10, 15 and 18 unchanged)',
    LT.every(x=>x.fbOk)&&['s10','s15','s18'].every(sid=>{const c=CQ.find(x=>x.id===sid+'-check');return c&&c.fb[0].startsWith('Right')}),LT.filter(x=>!x.fbOk).map(x=>x.sid));
  ok('brief 01a item 6: each answer frame\'s note names the new letters ("<right> is right: …", then each wrong option as "<letter> (<its text>): …" in letter order)',LT.every(x=>x.noteOk),LT.filter(x=>!x.noteOk).map(x=>x.sid+': '+x.note));
  /* the balanced equations of the checks and their answers, recomputed */
  ok('the check answers recomputed: 2H₂O₂ → 2H₂O + O₂ balanced and in lowest terms (H 4|4, O 4|4), H₂O₂ → H₂O + O₂ not; H₂ + Cl₂ → 2HCl balanced (H 2|2, Cl 2|2); 4Al + 3O₂ → 2Al₂O₃ balanced, lowest (Al 4|4, O 6|6), 2Al + 3O → Al₂O₃ balanced but O not diatomic; the products of the baking soda reaction hold 2 + 1 + 2 = 5 O',
    balanced('2H2O2 -> 2H2O + O2',['H','O'])&&lowest(eqParse('2H2O2 -> 2H2O + O2'))&&!balanced('H2O2 -> H2O + O2',['H','O'])&&eq(tally('2H2O2 -> 2H2O + O2',['H','O']).map(r=>r.l),[4,4])
    &&balanced('H2 + Cl2 -> 2HCl',['H','Cl'])&&balanced('4Al + 3O2 -> 2Al2O3',['Al','O'])&&lowest(eqParse('4Al + 3O2 -> 2Al2O3'))&&eq(tally('4Al + 3O2 -> 2Al2O3',['Al','O']).map(r=>r.l),[4,6])
    &&['NaC2H3O2','H2O','CO2'].map(f=>parse(f).O).reduce((a,b)=>a+b)===5&&balanced('2Al + 3O -> Al2O3',['Al','O']));
  /* 9. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace('+','⁺').replace('−','⁻')));
      return c.textContent.replace(/[\s ]+/g,' ').trim()};const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d));const one=(q,d)=>X(document.querySelector(q),d);
    return {s13h:all('#s13 .colh p'),s13:all('#s13 .g3 .cell'),s13rh:all('#s13 .g3 .rh'),thread:one('#s13-thread'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank span'),
      s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),s14p:one('#s14 .qrow .card'),
      s19steps:all('#s19-steps .steps li span:last-child'),s19i:[one('#s19-i>p:not(.tag)'),...all('#s19-i .isteps li')],s19w:[one('#s19-w p:not(.tag)'),one('#s19-w2 p:not(.tag)')],s19q:all('#s19-yd .yq'),s19a:all('#s19-yd .ya'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+' .card.prompt'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)')})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason'),q:one('#s24-p'+i+' .q')})),
      q4:[1,2,3].map(i=>({q:one('#s04-q'+i+' .q'),opts:all('#s04-q'+i+' .opt span'),lay:document.querySelector('#s04-q'+i+' .opts').dataset.lay,mode:document.getElementById('s04-q'+i).dataset.mode})),
      hands:one('#s24 .handsup'),dq24:one('#s24-B .dq p'),s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank span, #s24-bank2 span'),s24c:all('#s24-check .crit li'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')].join(' '),
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),ican:all('#s05-ican li','b'),
      es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t'),'.es'),X(w.querySelector('.es')).replace(/[()]/g,''),X(w.querySelector('.m'))]),
      legend:all('#s05-leg>span'),m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.period),n:Deck.slides.length,
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id),
      dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p')}});
  ok('slide 13 the summary: columns "Atoms", "Mass", "Equation"; rows "What happens", "Evidence", "Watch for"; the nine cells as plan section 5 prints them (4 H and 2 O from 2H₂ + O₂ → 2H₂O; 171.20 g the jar; brief 01c item 1: the Evidence row\'s Equation cell "The tally: H 4 | 4, O 2 | 2.")',
    eq(T.s13h,['Atoms','Mass','Equation'])&&eq(T.s13rh,['What happens','Evidence','Watch for'])&&eq(T.s13,['Atoms change partners. None is made or lost.','The total mass stays the same.','Both sides have the same atoms.','4 H and 2 O before and after.','The sealed jar stays at 171.20 g.','The tally: H 4 | 4, O 2 | 2.',
      'Coefficient × subscript counts the atoms.','An open cup loses the escaping gas.','Change coefficients, never subscripts.'])&&eq(tally('2H2 + O2 -> 2H2O',['H','O']).map(r=>[r.l,r.r]),[[4,4],[2,2]])&&F.change('jar')==='0.00',T);
  ok('slide 13 the thread line, the write frame and the bank as plan section 5 prints them',T.thread==='Same atoms, new partners. Count every one.'&&eq(T.s13f,['The open cup got lighter because ____.','A balanced equation shows ____.'])
    &&eq(T.s13b,['carbon dioxide','gas','escape','atoms','rearranged','the same mass','coefficient']),[T.thread,T.s13f,T.s13b]);
  ok('slide 14 warm-up: "Answer in your notebook."; the three questions and answers as plan section 5 prints them (2H₂ + O₂ → 2H₂O: H 4 | 4, 2 × 2)',T.s14p==='Answer in your notebook.'&&eq(T.s14q,['How many H atoms are on each side of 2H₂ + O₂ → 2H₂O?','What does (aq) after CH₃COOH mean?','Why may you not change a subscript to balance?'])
    &&eq(T.s14a,['4 on each side: 2 × 2.','Dissolved in water, as the acid in vinegar is.','A new subscript makes a new substance.'])&&eq(tally('2H2 + O2 -> 2H2O',['H']).map(r=>[r.l,r.r]),[[4,4]])&&2*parse('H2').H===4,[T.s14p,T.s14q,T.s14a]);
  const P=parse('CO2').O*3,W=parse('H2O').O*4,TP=tally('C3H8 + 5O2 -> 3CO2 + 4H2O',['C','H','O']);
  ok(`slide 19 the steps card, the I do (propane: 3CO₂, 4H₂O, ${P} + ${W} = ${P+W}, ${P+W} ÷ 2 = ${(P+W)/2}, C ${TP[0].l} = ${TP[0].r}, H ${TP[1].l} = ${TP[1].r}, O ${TP[2].l} = ${TP[2].r}) and the we do (Mg₃N₂: N 2 = 2, 3Mg) as plan section 5 prints them`,
    eq(T.s19steps,['Write correct formulas. Diatomic gases get a 2.','Balance single elements first.','Keep polyatomic ions whole.','H and O last.','Smallest whole numbers. Count again.'])
    &&eq(T.s19i,['Propane, the fuel in a gas grill, burns.','C: 3 on the left. Write 3CO₂.','H: 8 on the left. Write 4H₂O.','O: 6 + 4 = 10. 10 ÷ 2 = 5, so write 5O₂.','C 3 = 3, H 8 = 8, O 10 = 10.'])
    &&eq(T.s19w,['magnesium + nitrogen → magnesium nitride, Mg₃N₂. N: 2 = 2.','Mg₃N₂ holds 3 Mg. Write 3Mg.'])&&parse('C3H8').C===3&&parse('C3H8').H===8&&P===6&&W===4&&TP.every(r=>r.mark==='=')&&lowest(eqParse('C3H8 + 5O2 -> 3CO2 + 4H2O'))
    &&parse('Mg3N2').Mg===3&&balanced('3Mg + N2 -> Mg3N2',['N','Mg']),[T.s19steps,T.s19i,T.s19w]);
  const YD=[['2H2O -> 2H2 + O2',['H','O']],['2K + Br2 -> 2KBr',['K','Br']],['Cl2 + 2KBr -> 2KCl + Br2',['Cl','K','Br']]];
  const yfmt=([e,o])=>eqUni(eqParse(e))+' · '+tally(e,o).map(r=>r.s+' '+r.l+' | '+r.r).join(', ');
  ok(`slide 19 you do: the three questions as plan section 5 prints them; the answers recomputed with their tallies (${YD.map(yfmt).join('; ')}), each balanced and in lowest terms`,
    eq(T.s19q,['1. Balance: H₂O → H₂ + O₂ (splitting water).','2. Write and balance: potassium + bromine → potassium bromide (KBr).','3. Write and balance: chlorine + potassium bromide → potassium chloride (KCl) + bromine.'])
    &&eq(T.s19a,YD.map(yfmt))&&YD.every(([e,o])=>balanced(e,o)&&lowest(eqParse(e))),[T.s19q,T.s19a]);
  const CPX=[{prompt:'A student says the 2 in 2H₂O means 2 grams of water. Explain the error.',frames:['A coefficient counts ____, not ____.','2H₂O means two water ____.','So 2H₂O holds ____ H atoms and ____ O atoms.'],
      bank:['particles','grams','molecules','4','2'],crit:['a coefficient counts particles, not grams?','two water molecules?','4 H atoms and 2 O atoms?'],
      sample:'A coefficient counts particles, not grams. 2H₂O means two water molecules. So 2H₂O holds 4 H atoms and 2 O atoms.'},
    {prompt:'A student balances H₂ + O₂ → H₂O by writing H₂ + O₂ → H₂O₂. Explain the error. Then fix it.',frames:['A ____ changed, not a ____.','H₂O₂ is ____.','Fix: ____.'],
      bank:['subscript','coefficient','hydrogen peroxide','a new substance','2H₂ + O₂ → 2H₂O'],crit:['the changed subscript?','the new substance?','2H₂ + O₂ → 2H₂O?'],
      sample:'A subscript changed, not a coefficient. H₂O₂ is hydrogen peroxide. Fix: 2H₂ + O₂ → 2H₂O.'},
    {prompt:'A student writes Mg + O → MgO for burning magnesium. Explain the error. Then fix it.',frames:['Oxygen gas is ____, so it is written ____.','Balance with coefficients: ____.'],bank:['diatomic','O₂','coefficient','2Mg + O₂ → 2MgO'],
      crit:['oxygen gas is diatomic, O₂?','coefficients only?','2Mg + O₂ → 2MgO?'],sample:'Oxygen gas is diatomic, so it is written O₂. Balance with coefficients: 2Mg + O₂ → 2MgO.'}];
  CPX.forEach((x,i)=>ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank, self-check and sample as plan section 5 prints them (the self-check lines as "did you write" questions; slides 21 and 22: frames and sample cut for the 35-word budget, report: wording)`,eq(T.cp[i],x),T.cp[i]));
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  ok('the checkpoint samples complete their own write frames word for word; 2H₂O holds 2 × 2 = 4 H and 2 × 1 = 2 O (recomputed); 2H₂ + O₂ → 2H₂O and 2Mg + O₂ → 2MgO balanced in lowest terms; H₂ + O₂ → H₂O not balanced',
    T.cp[0].sample===[fill(T.cp[0].frames[0],['particles','grams']),fill(T.cp[0].frames[1],['molecules']),fill(T.cp[0].frames[2],[String(2*parse('H2O').H),String(2*parse('H2O').O)])].join(' ')&&2*parse('H2O').H===4&&2*parse('H2O').O===2
    &&T.cp[1].sample===[fill(T.cp[1].frames[0],['subscript','coefficient']),fill(T.cp[1].frames[1],['hydrogen peroxide']),fill(T.cp[1].frames[2],['2H₂ + O₂ → 2H₂O'])].join(' ')
    &&T.cp[2].sample===[fill(T.cp[2].frames[0],['diatomic','O₂']),fill(T.cp[2].frames[1],['2Mg + O₂ → 2MgO'])].join(' ')
    &&balanced('2H2 + O2 -> 2H2O',['H','O'])&&lowest(eqParse('2H2 + O2 -> 2H2O'))&&balanced('2Mg + O2 -> 2MgO',['Mg','O'])&&lowest(eqParse('2Mg + O2 -> 2MgO'))&&!balanced('H2 + O2 -> H2O',['H','O']),T.cp.map(c=>c.sample));
  const Q4=[{q:'Baking soda and vinegar fizz in an open cup. Is some mass destroyed?',opts:['Yes: some mass is destroyed.','No: a gas carries some mass away.','No: the gas makes it heavier.'],lay:'col',mode:'pick'},
    {q:'May you change a subscript to balance an equation?',opts:['Yes, if the atoms then match.','Yes, but only on the product side.','No: a new subscript makes a new substance.'],lay:'col',mode:'pick'},{q:'How is oxygen gas written in an equation?',opts:['O₂','O','2O'],lay:'row',mode:'pick'}];
  ok('slide 4 predict now: the three questions with the plan\'s options in brief 01a item 6\'s order (Q2 right at C, Q3 right at A), stacked, stacked and one row, data-mode "pick"',eq(T.q4,Q4),T.q4);
  const PL=['B','C','A'];
  ok(`slide 24 the three predictions: ${PL.join(', ')} (brief 01a item 6) with plan section 5's answers and reasons; each is slide 4's question and its option at that letter; "Hands up if you predicted this."; the notes "Answer 1: B, …", "Answer 2: C, …", "Answer 3: A, O₂. …"`,
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','No: a gas carries some mass away.','The sealed jar stayed at 171.20 g.'],['C','No: a new subscript makes a new substance.','H₂O is water. H₂O₂ is hydrogen peroxide.'],
      ['A','O₂','Oxygen gas is diatomic, like H₂, N₂, F₂, Cl₂, Br₂ and I₂.']])&&T.pred.every((p,i)=>p.q===T.q4[i].q&&p.letter===PL[i]&&p.right===T.q4[i].opts['ABC'.indexOf(PL[i])])&&T.hands==='Hands up if you predicted this.'&&F.change('jar')==='0.00'
    &&NT[23].frames[0].startsWith('Answer 1: B, ')&&NT[23].frames[1].startsWith('Answer 2: C, ')&&NT[23].frames[2].startsWith('Answer 3: A, O₂. '),{pred:T.pred,notes:NT[23].frames.slice(0,3).map(n=>n.slice(0,24))});
  ok('slide 24 the exit ticket: the driving question on screen (as slides 1 and 3), the reading\'s three starters, the bank, the self-check, the sample completing the starters',T.dq24===T.dq1&&T.dq24===T.dq3&&T.dq1==='If mass is never destroyed, why does the open cup get lighter?'
    &&eq(T.s24f,['Claim: In the open cup, the reading fell because ____.','Evidence: In the sealed, rigid jar, the reading ____.','Reasoning: This shows that mass is conserved, because atoms ____. A balanced equation shows this by ____.'])
    &&eq(T.s24b,['reactant','product','carbon dioxide','gas','escape','sealed','conservation of mass','atom','coefficient','balanced equation'])
    &&eq(T.s24c,['the escaping carbon dioxide?','the jar\'s steady reading?','atoms rearranged, not made or lost?','the same atoms on both sides?'])
    &&T.s24s==='In the open cup, the reading fell because carbon dioxide gas escaped. In the sealed, rigid jar, the reading stayed at 171.20 g. This shows that mass is conserved, because atoms are only rearranged. A balanced equation shows this by having the same atoms on both sides.'
    &&T.s24s===[fill(T.s24f[0],['carbon dioxide gas escaped']),fill(T.s24f[1],['stayed at 171.20 g']),fill(T.s24f[2],['are only rearranged','having the same atoms on both sides'])].join(' ').replace(/(Claim|Evidence|Reasoning): /g,''),{dq:[T.dq1,T.dq3,T.dq24],f:T.s24f,b:T.s24b,c:T.s24c,s:T.s24s});
  const ICAN=['read an equation: reactants, products, state symbols and coefficients.','explain with conservation of mass why an equation must balance.','balance an equation by changing only coefficients, and check it.','write a balanced equation from words.'];
  ok('slide 5 the four "I can" lines and slide 25 the same four targets with the review lines 6 to 8; 9 to 11; 12, 15 and 16; 17 and 18',eq(T.ican,ICAN)&&eq(T.t25,ICAN)
    &&eq(T.rev,['Review: slides 6 to 8','Review: slides 9 to 11','Review: slides 12, 15 and 16','Review: slides 17 and 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards and "Next: Lesson 6.2 sorts reactions into five types."',eq(T.m26,[['Reading equations','5 cases'],['Balancing bench','skeleton equations'],['Equations from words','5 cases']])&&T.n26==='Next: Lesson 6.2 sorts reactions into five types.',[T.m26,T.n26]);
  const COG=[['chemical equation','ecuación química','formulas and an arrow that show a reaction'],['reactant','reactivo','a substance used up, left of the arrow'],['product','producto','a substance made, right of the arrow'],
    ['coefficient','coeficiente','the number in front of a formula: how many particles'],['subscript','subíndice','the small number after a symbol: atoms in one molecule'],['state symbol','símbolo de estado','(s), (l), (g) or (aq) after a formula'],
    ['balanced equation','ecuación balanceada','the same atoms of each element on both sides'],['law of conservation of mass','ley de conservación de la masa','products have the same total mass as reactants'],['diatomic molecule','molécula diatómica','two atoms joined, such as O₂'],
    ['chemical reaction','reacción química','substances change into new substances']];
  ok('slide 5 ten word cards (judgment call 13: the tenth, "chemical reaction", fits): term, Spanish and meaning as plan section 5 and the lesson sheet print them',eq(T.es,COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-1.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-1.html) exactly',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 6 legend (brief 01c item 1): exactly five entries, "grams (mass)", "particles (number)", "+ cation", "− anion", "atom (CPK color = element)", word for word',T.legend.length===5&&T.legend.join('|')==='ggrams (mass)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  /* brief 01c item 4: slide 12's models rock, they do not turn */
  {const a12=await page.evaluate(()=>(document.getElementById('s12-sim')||{getAttribute:()=>''}).getAttribute('aria-label')||'');
    ok('slide 12 (brief 01c item 4): the aria label says the models are "each rocking gently" and frame 1\'s note says "Each rocks gently: look at the shapes."; no "turning" on the slide\'s aria label or notes',
      /each rocking gently/.test(a12)&&NT[11].frames[1].includes('Each rocks gently: look at the shapes.')&&!/turning|turns slowly/i.test(a12+' '+NT[11].aside+' '+NT[11].frames.join(' ')),{aria:a12,f1:NT[11].frames[1]})}
  /* 10. the caption of B6 on every frame that draws an ion (slides 11, 17, 18), 34 px or more, outside the canvas */
  const CAPT='Atom colors show the element, not the charge.';
  const ION=st=>/^(vinegar\/(start|break|move|form)|sodium\/(start|form)|mgo\/(start|form))$/.test(st||'');
  const capv=await page.evaluate(([map,CAPT])=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible',out=[];
    map.forEach(r=>r.stages.forEach((st,f)=>{Deck.go(r.s,f);const m=Deck.sims[r.host],me=st?m.meta():{},caps=[...Deck.slides[r.s].el.querySelectorAll('.body *')].filter(e=>e.children.length===0&&e.textContent.trim()===CAPT&&vis(e));
      out.push({sid:r.sid,f,st,ions:!!(me.scene&&(me.scene.badges||[]).length),cap:caps.length,px:caps.map(e=>parseFloat(getComputedStyle(e).fontSize)),inCanvas:caps.some(e=>e.closest('canvas'))})}));return out},[map,CAPT]);
  const capNeed=capv.filter(c=>ION(c.st)||c.ions);
  ok(`B6: "${CAPT}" outside the canvas, 34 px or more, on every frame that draws an ion (${capNeed.length} frames: ${[...new Set(capNeed.map(c=>c.sid))].join(', ')}; ${capNeed.filter(c=>c.ions).length} with charge badges drawn)`,
    capNeed.length>=12&&capNeed.every(c=>c.cap>=1&&c.px.every(p=>p>=34)&&!c.inCanvas)&&['s11','s17','s18'].every(s=>capNeed.some(c=>c.sid===s)),capNeed.filter(c=>!(c.cap>=1&&c.px.every(p=>p>=34))));
  ok('B6: the caption only with ions on the frame or in the column beside them (slides 11, 17, 18)',capv.filter(c=>c.cap&&!['s11','s17','s18'].includes(c.sid)).length===0,capv.filter(c=>c.cap&&!['s11','s17','s18'].includes(c.sid)));
  /* 11. the safety badges of B7 on every frame that shows the reaction, and no other badge */
  const SB={hox:'Simulation only: this mixture explodes when lit.',vin:'Class activity: wear eye protection.',fuel:'Flammable fuel: teacher demonstration or simulation only.',agno3:'Silver nitrate stains skin: gloves and eye protection.',
    na:'Teacher demonstration only: a pea-sized piece behind a screen.',mg:'Teacher demonstration or simulation only. Never look at the flame.'};
  const want=(sid,st)=>{if(sid==='s03')return 'vin';if(!st)return '';if(/^water\/(start|break|move|form|parts)$/.test(st))return 'hox';if(/^vinegar\/(start|break|move|form|mass)$/.test(st)||/^(open|jar|bag)\/|^both/.test(st))return 'vin';
    if(/^(methane|propane)\//.test(st))return 'fuel';if(/^copper\//.test(st))return 'agno3';if(/^sodium\//.test(st))return 'na';if(/^mgo\//.test(st))return 'mg';return ''};
  const BV=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible',out=[];const R=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    Deck.slides.forEach((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');S.frames.forEach((fr,f)=>{Deck.go(s,f);const bs=[...S.el.querySelectorAll('.sbadge')].filter(vis);
      out.push({sid:S.id,f,st:h&&vis(h)?Deck.sims[h.id].get():null,b:bs.filter(b=>!b.classList.contains('tagb')).map(b=>b.textContent.trim()),tag:bs.filter(b=>b.classList.contains('tagb')).map(b=>b.textContent.trim()),
        style:bs.every(b=>hex(getComputedStyle(b).color)===hex(R)&&!!b.querySelector('svg')),px:bs.map(b=>parseFloat(getComputedStyle(b).fontSize))})})});return out});
  const Bbad=BV.filter(x=>{const w=want(x.sid,x.st);return !eq(x.b,w?[SB[w]]:[])});
  ok(`B7: the safety badge on every frame that shows its reaction and no other (${BV.filter(x=>x.b.length).length} frames with a badge: hydrogen and oxygen on slide 6, baking soda and vinegar on slides 3, 9, 10, 11, the fuels on slides 15 and 19, silver nitrate on 16, sodium on 17, magnesium on 18), in --muted with an icon`,
    !Bbad.length&&BV.every(x=>x.style)&&['hox','vin','fuel','agno3','na','mg'].every(k=>BV.some(x=>x.b.includes(SB[k]))),Bbad.map(x=>`${x.sid} f${x.f} ${x.st}: ${x.b.join(' + ')||'none'} (want ${want(x.sid,x.st)||'none'})`));
  ok('slide 3: "simulated readings" beside both readings on every frame that shows them; the balance stages carry the badge on the canvas (facts above)',BV.filter(x=>x.sid==='s03').every(x=>x.tag.every(t=>t==='simulated readings'))&&BV.filter(x=>x.sid==='s03'&&x.f>=2).every(x=>x.tag.length===2)&&BV.filter(x=>x.sid==='s03'&&x.f<2).every(x=>x.tag.length===1),BV.filter(x=>x.sid==='s03'));
  /* 12. the notes: safety in the reading's full words on the first slide of each reaction; the notes-only facts of B11 */
  const RD=fs.readFileSync(path.join(ROOT,'unit6/reading-6-1.html'),'utf8'),SAFE=[...RD.matchAll(/<b>Safety:<\/b> ([^<]+)<\/p>/g)].map(m=>m[1].trim());
  const SF=[['s06',/hydrogen and oxygen/i],['s03',/Vinegar stings/],['s15',/methane and propane/],['s16',/silver nitrate/],['s17',/sodium reacts/],['s18',/burning magnesium/]];
  const sidx=sid=>+sid.slice(1)-1;
  ok(`the reading's ${SAFE.length} safety lines, word for word, in the notes of the first slide that shows each reaction (slides 3, 6, 15, 16, 17, 18)`,SAFE.length===6&&SF.every(([sid,re])=>{const t=SAFE.find(x=>re.test(x));return t&&NT[sidx(sid)].aside.includes(t)}),SF.map(([sid,re])=>sid+': '+(SAFE.find(x=>re.test(x))||'?').slice(0,40)));
  const where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean),onSlide=re=>DT.map((t,i)=>re.test(t)?i+1:0).filter(Boolean);
  const B11=[['Honors (ethane, a fraction on the way) only in slide 16\'s notes',/\bethane\b|C₂H₆/,[16]],['0.524 g and 0.29 L only in the notes of slides 9 and 10',/0\.524|0\.29 L/,[9,10]],['electron transfer only in the notes of slides 17 and 18',/electron/i,[17,18]]];
  B11.forEach(([n,re,sl])=>{const w=where(re),o=onSlide(re);ok(`B11: ${n} (notes of slides ${w.join(', ')||'none'}; on screen: ${o.join(', ')||'none'})`,w.length&&w.every(x=>sl.includes(x))&&!o.length,{notes:w,screen:o})});
  ok('B11: the Lomonosov wording difference (plan item 16) in slide 10\'s notes; "schematic" explained in slide 6\'s notes',/not published at the time/.test(NT[9].aside+NT[9].frames.join(' '))&&/never published/.test(NT[9].aside+NT[9].frames.join(' '))&&/schematic/i.test(NT[5].aside+' '+NT[5].frames.join(' ')));
  /* 13. checks, periods, registry, ellipsis */
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===6&&d.lesson===1);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides; period 1 slides 1 to 13, period 2 slides 14 to 26)`,T.checks.length===reg.checks&&T.n===26&&T.n===reg.periods[1][1]&&eq(reg.periods,[[1,13],[14,26]])&&T.periods.every((p,i)=>p===(i+1<=reg.periods[0][1]?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  ok('no ellipsis character in any student-facing text or feedback line',!T.ell.length,T.ell);
  /* 14. the footer's left text one line high on every frame; every visible icon's text and every chip's text 34 px or more (1600 x 900) */
  const RT=await L.open({browser,reduced:true,viewport:{width:1600,height:900}});
  const foot=await RT.page.evaluate(()=>{const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);const e=document.getElementById('sec'),r=document.createRange();r.selectNodeContents(e);
    const tops=new Set([...r.getClientRects()].filter(q=>q.width>0).map(q=>Math.round(q.top)));const lh=parseFloat(getComputedStyle(e).lineHeight),h=e.getBoundingClientRect().height;out.push({s:s+1,f,lines:tops.size,h:Math.round(h),lh:Math.round(lh)})}));return out});
  const two=foot.filter(x=>x.lines!==1||x.h>x.lh*1.5);
  ok(`the footer's left text is one line high on every frame (${foot.length} frames at 1600 x 900)`,foot.length>=180&&!two.length,two.slice(0,10));
  const IC=await RT.page.evaluate(()=>{const out=[],chips=[];const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<=0.01)return false}return true};
    const fit=(w,h,vb)=>Math.min(w/vb.width,h/vb.height);
    Deck.slides.forEach((S,s)=>{const us=[...S.el.querySelectorAll('svg use')].filter(u=>/^#ic-/.test(u.getAttribute('href')||'')),cs=[...S.el.querySelectorAll('.body .chip')];
      S.frames.forEach((fr,f)=>{Deck.go(s,f);us.forEach(u=>{const id=u.getAttribute('href').slice(1),sym=document.getElementById(id),sv=u.closest('svg'),r=sv.getBoundingClientRect();
        if(!sym||r.width<1||r.height<1||!shown(sv))return;const svb=sv.viewBox.baseVal,k1=svb&&svb.width?fit(r.width,r.height,svb):1,uw=u.width.baseVal.value||(svb?svb.width:r.width),uh=u.height.baseVal.value||(svb?svb.height:r.height);
        const yvb=sym.viewBox.baseVal,k=k1*(yvb&&yvb.width?fit(uw,uh,yvb):1);
        const texts=[...sym.querySelectorAll('text')].map(t=>{let e=t;while(e&&e!==sym&&!e.getAttribute('font-size'))e=e.parentElement;return {t:t.textContent,px:Math.round(+((e&&e.getAttribute('font-size'))||16)*k*10)/10}});
        out.push({slide:s+1,f,id,w:Math.round(r.width),h:Math.round(r.height),texts})});
        cs.forEach(c=>{const r=c.getBoundingClientRect();if(r.width<1||!shown(c))return;const k=r.width/c.offsetWidth;chips.push({slide:s+1,f,t:c.textContent,px:Math.round(parseFloat(getComputedStyle(c).fontSize)*k*10)/10})})})});return {out,chips}});
  const ICsmall=IC.out.flatMap(x=>x.texts.filter(t=>t.px<34).map(t=>`slide ${x.slide} frame ${x.f} ${x.id} "${t.t}" ${t.px} px`)),ICmin={};IC.out.forEach(x=>x.texts.forEach(t=>{const k=`slide ${x.slide} ${x.id}`;ICmin[k]=Math.min(ICmin[k]??Infinity,t.px)}));
  ok(`every visible icon's text 34 px or more on every frame: ${IC.out.length} icon uses, ${IC.out.reduce((a,x)=>a+x.texts.length,0)} texts measured; smallest per icon with text: ${Object.entries(ICmin).map(([k,v])=>k+' '+v).join(', ')}`,IC.out.length>=50&&!ICsmall.length,[...new Set(ICsmall)].slice(0,20));
  const CHsmall=IC.chips.filter(c=>c.px<34),CHmin=Math.min(...IC.chips.map(c=>c.px));
  ok(`every visible chip's text 34 px or more on every frame (${IC.chips.length} chip-frames; smallest ${CHmin} px)`,IC.chips.length>=10&&!CHsmall.length,CHsmall.slice(0,10));
  await RT.page.context().close();errors.push(...RT.errors);
  /* 15. colors: grams (--warm), particles (--e) and the accent differ in both themes (dark particles #cc99ff); the brick tokens in both themes, never a quantity color */
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','brick-h','brick-o'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();if(was)R.setAttribute('data-theme',was);else R.removeAttribute('data-theme');return {light,dark}});
  ok('Unit 6 colors: grams, particles and the accent differ in both themes (dark particles #cc99ff); the brick tokens #f4f4f4 and #e3332a in both themes, never a quantity color',
    [TK.light,TK.dark].every(t=>new Set(t.slice(0,3)).size===3&&eq(t.slice(3),['#f4f4f4','#e3332a'])&&!t.slice(3).some(c=>t.slice(0,3).includes(c)))&&TK.dark[2]==='#cc99ff',TK);
  /* 17. brief 01b item 1: slide 4's pick mode after a click in each question, light and dark: the picked option solid --accent with an
     --accent border and --slide text, its letter badge inverted (--slide fill, --accent letter), the other options at opacity 0.45 or
     less, no ✓ or ✗, nothing moved; the picked text and the badge letter 4.5:1 or more */
  const PK=[];
  for(const th of ['light','dark'])for(const [q,pick] of [[1,1],[2,2],[3,0]]){
    await page.evaluate(([th,q])=>{const s=Deck.slides.findIndex(S=>S.id==='s04'),e=document.getElementById('s04-q'+q),vis=()=>e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&+getComputedStyle(e).opacity>.9;
      for(let f=0;f<Deck.slides[s].frames.length;f++){Deck.go(s,f);if(vis())break}if((document.documentElement.dataset.theme||'light')!==th)Deck.theme(th)},[th,q]);
    const sel=`#s04-q${q} .opts>.opt`,before=await page.$$eval(sel,o=>o.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10)}));
    await page.click(`${sel}:nth-child(${pick+1})`);
    const st=await page.evaluate(([sel,pick])=>{const O=[...document.querySelectorAll(sel)],P=O[pick],cs=e=>getComputedStyle(e),R=document.documentElement;
      const hex=c=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=c;return x.fillStyle},tok=n=>hex(getComputedStyle(R).getPropertyValue('--'+n).trim());
      const a=getComputedStyle(P,'::after');return {picked:P.classList.contains('picked'),only:O.filter(o=>o.classList.contains('picked')).length,bg:hex(cs(P).backgroundColor),border:hex(cs(P).borderTopColor),
        text:hex(cs(P.querySelector('span')).color),badgeBg:hex(cs(P.querySelector('b')).backgroundColor),badgeInk:hex(cs(P.querySelector('b')).color),accent:tok('accent'),slide:tok('slide'),
        others:O.filter(o=>o!==P).map(o=>+cs(o).opacity),mark:a.visibility==='visible'&&a.content!=='none'?a.content:null,marks:O.filter(o=>o.classList.contains('okmk')||o.classList.contains('wrong')).length,
        rects:O.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10)})}},[sel,pick]);
    const c1=F.contrast(st.text,st.bg),c2=F.contrast(st.badgeInk,st.badgeBg);PK.push({th,q,c1,c2});
    ok(`slide 4 question ${q}, ${th} theme, option ${'ABC'[pick]} clicked: solid --accent (${st.bg}) with an --accent border and --slide text (${st.text}, ${c1.toFixed(2)}:1); the letter badge inverted (${st.badgeBg} fill, ${st.badgeInk} letter, ${c2.toFixed(2)}:1); the others at opacity ${[...new Set(st.others)].join(', ')}; no ✓ or ✗; nothing moved`,
      st.picked&&st.only===1&&st.bg===st.accent&&st.border===st.accent&&st.text===st.slide&&st.badgeBg===st.slide&&st.badgeInk===st.accent&&st.others.every(o=>o<=.45)&&!st.mark&&!st.marks&&eq(st.rects,before)&&c1>=4.5&&c2>=4.5,{st,before})}
  await page.evaluate(()=>{Deck.theme('light');Deck.go(0,0)});
  /* 18. brief 01b item 3: no "Unit 5" anywhere in the built deck (the file's text, case ignored) */
  const RAW=fs.readFileSync(L.DECK,'utf8'),U5=[...RAW.matchAll(/unit\s*5/gi)].map(m=>RAW.slice(Math.max(0,m.index-40),m.index+40));
  ok(`no "Unit 5" in the built deck (slides, notes, styles, scripts; case ignored): ${U5.length} found`,!U5.length,U5);
  /* 19. brief 01b items 2 and 5 over the deck: every whole water at every frame that shows it, every model, every scene key */
  const WD=scenesAt.flatMap(x=>(x.waters||[]).map(w=>({where:x.key,particle:w.particle.join(' '),dl:w.dl,da:w.da,tilt:w.tilt}))),MD=allMods.filter(q=>q.key==='H2O').map(q=>({where:q.where,mode:q.mode,...F.molSym(q.x)}));
  ok(`every whole water on the deck mirrored about its bisector (within 2 px and 2°): ${WD.length} scene waters on ${new Set(WD.map(w=>w.where)).size} frames (largest ${Math.max(0,...WD.map(w=>w.dl))} px, ${Math.max(0,...WD.map(w=>w.da))}°), the water models (${MD.map(w=>w.mode).join(', ')}) over ${MD.reduce((a,w)=>a+w.views,0)} views (largest ${Math.max(0,...MD.map(w=>w.dl))} px, ${Math.max(0,...MD.map(w=>w.da))}°, O on top within ${Math.max(0,...MD.map(w=>Math.abs(w.tilt)))}°)`,
    WD.length>=6&&WD.every(w=>w.dl<=2&&w.da<=2)&&MD.length>=2&&MD.every(w=>w.ok),{scene:WD,models:MD});
  /* brief 01c item 5: each sphere at its own floor (facts.js FLOOR_EXC: the one named sphere at the one key) */
  const LOW=scenesAt.filter(x=>F.floorFails(x.scene,x.k,x.shares).length).map(x=>x.key+' '+JSON.stringify(F.floorFails(x.scene,x.k,x.shares))).concat(allMods.filter(q=>!(q.x.minDisc>=F.FLOOR.disc&&q.x.minInk>=F.FLOOR.ink)).map(q=>q.key+' '+q.mode+' disc '+q.x.minDisc+' ink '+q.x.minInk));
  const EXC=F.FLOOR_EXC.map(x=>{const at=scenesAt.filter(q=>q.scene===x.scene&&q.k===x.key).map(q=>(q.shares||[]).find(a=>a.atom===x.atom)).filter(Boolean);return Object.assign({},x,{frames:at.length,disc:at.length?Math.min(...at.map(a=>a.disc)):null,ink:at.length?Math.min(...at.map(a=>a.ink)):null,floor:x.disc})});
  const other=Math.min(...scenesAt.map(x=>Math.min(...(x.shares||[]).filter(a=>!F.FLOOR_EXC.some(e=>e.scene===x.scene&&e.key===x.k&&e.atom===a.atom)).map(a=>a.disc))),...allMods.map(q=>q.x.minDisc));
  ok(`every sphere on the deck shows 85% or more of its disc and all of its symbol (${scenesAt.length} scene frames; ${allMods.map(q=>q.key+' '+q.mode+' over '+q.x.angles+' views').join(', ')}), but for the one named floor of facts.js FLOOR_EXC (${F.FLOOR_EXC[0].cite}): ${EXC.map(x=>x.scene+' '+x.key+' '+x.atom+' '+x.disc+' of its disc (floor '+x.floor+'), ink '+x.ink+', on '+x.frames+' frames').join('; ')}; every other sphere: smallest disc ${other}, ink ${Math.min(...scenesAt.map(x=>x.minInk),...allMods.map(q=>q.x.minInk))}`,
    !LOW.length&&F.FLOOR_EXC.length===1&&EXC.every(x=>x.frames>0&&x.disc>=x.floor&&x.ink>=1),LOW);
  /* brief 02a item 1 (the teacher's remark): the two reactants apart, 60 px or more, at vinegar's start and break keys on every frame that
     draws them (facts.js APART, recomputed from the reported positions; separate from the 12 px particle rule) */
  const AP=Object.keys(F.APART.keys).map(k=>{const at=scenesAt.filter(x=>x.scene===F.APART.scene&&x.k===k).map(x=>Object.assign({where:x.key},F.apartOf(k,x.pos)));
    return {key:k,frames:at.length,min:at.length?Math.min(...at.map(g=>g.min)):null,who:at.length?at.reduce((a,g)=>g.min<a.min?g:a).who:null,at}});
  ok(`two molecules, not one block (${F.APART.cite}): acetic acid and HCO₃⁻ ${F.APART.min} px or more apart, edge to edge on screen: at vinegar/start ${AP[0].min} px (${AP[0].who}; the whole acid), at vinegar/break ${AP[1].min} px (${AP[1].who}; the acetate part, the H⁺ in transit keeps the 12 px rule), on ${AP.map(a=>a.frames).join(' and ')} frames`,
    AP.every(a=>a.frames>0&&a.at.every(g=>g.min>=F.APART.min)),AP);
  /* 20. brief 01b item 6: the presses that regroup atoms on slides 6 and 11 (break, move, form) and the glides of slides 17 and 18,
     pressed on the deck itself (Deck.go to the next frame), each frame sampled at 60 Hz (16 ms under the test's clock) */
  const GL=[];map.filter(r=>['rxnAtoms','wordsToEq'].includes(r.sim)).forEach(r=>r.stages.forEach((st,f)=>{if(!f||!st)return;const pv=r.stages[f-1];
    const a=/^(water|vinegar)\/(break|move|form)$/.exec(st),b=/^(sodium|mgo)\/form$/.exec(st);if(a&&pv===a[1]+'/'+{break:'start',move:'break',form:'move'}[a[2]]||b&&pv===b[1]+'/start')GL.push({s:r.s,f,host:r.host,stage:st,from:pv})}));
  const MRD=await F.motionRun(browser,L.DECK,GL.map(g=>({name:`slide ${g.s+1} frame ${g.f} ${g.stage}`,prep:`(()=>{Deck.go(${g.s},${g.f-1});return ${JSON.stringify(g.host)}})()`,press:`Deck.go(${g.s},${g.f},{dir:1})`,ms:4400,meta:`Deck.sims[${JSON.stringify(g.host)}].meta().motion`})));
  errors.push(...MRD.errors);const motion=[];
  MRD.out.forEach(o=>{const b=F.motionCheck(o,o.meta);(o.meta?o.meta.segs:[]).forEach((g,i)=>motion.push({where:o.name,segment:g.from+' → '+g.to,path:g.path,atom:g.atom,ms:g.ms,measured:o.runs[i]&&o.runs[i].ms,peak:o.runs[i]&&o.runs[i].peak,keys:o.runs[i]&&[o.runs[i].first,o.runs[i].last],overlap:o.overlap.runs[i]?o.overlap.runs[i].worst:null}));
    ok(`${o.name}, the press with motion on, sampled every ${o.dt} ms: ${o.runs.length} eased segment(s) of ${o.runs.map(r=>r.ms).join(', ')} ms (scheduled ${o.meta?o.meta.segs.map(g=>g.ms).join(', '):'?'})${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s (400 or less); at the keys ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s`,!b.length,b.length?b:o.runs)});
  /* brief 01c item 3 on the deck: presses during a regroup, each a Deck.go to the next frame (dir 1) as the clicker makes it: slide 6, a
     press at 0.7 s into break → move; a double press there (the next frame at 0.3 s, then the one after, which does not name the
     animation, at 0.5 s); slide 11, a press at 0.5 s into start → break */
  const gw=GL.find(g=>g.stage==='water/move'),gv=GL.find(g=>g.stage==='vinegar/break'),DP=[];
  if(gw)DP.push({name:`slide ${gw.s+1} frame ${gw.f} water/move, a press at 0.7 s (frame ${gw.f+1})`,g:gw,at:[700],n:2},{name:`slide ${gw.s+1} frame ${gw.f} water/move, a double press (frame ${gw.f+1} at 0.3 s, frame ${gw.f+2} at 0.5 s)`,g:gw,at:[300,500],n:2});
  if(gv)DP.push({name:`slide ${gv.s+1} frame ${gv.f} vinegar/break, a press at 0.5 s (frame ${gv.f+1})`,g:gv,at:[500],n:2});
  const MRP=await F.motionRun(browser,L.DECK,DP.map(d=>({name:d.name,prep:`(()=>{Deck.go(${d.g.s},${d.g.f-1});return ${JSON.stringify(d.g.host)}})()`,ms:7000,meta:`Deck.sims[${JSON.stringify(d.g.host)}].meta().plan`,
    press:`Deck.go(${d.g.s},${d.g.f},{dir:1});`+d.at.map((t,i)=>`setTimeout(()=>Deck.go(${d.g.s},${d.g.f+1+i},{dir:1}),${t})`).join(';')})));
  errors.push(...MRP.errors);const presses=[];
  MRP.out.forEach((o,i)=>{const b=F.pressCheck(o);if(o.runs.length!==DP[i].n)b.push(o.runs.length+' runs, not '+DP[i].n);
    presses.push({where:o.name,runs:o.runs.map(r=>r.ms),rests:o.rests,peak:o.peak,keys:o.runs.map(r=>r.first+'/'+r.last),jumps:o.jumps.length,snaps:o.snaps.length,maxStep:o.maxStep,overlap:o.overlap.worst});
    ok(`${o.name} (brief 01c item 3): ${o.runs.length} eased runs of ${o.runs.map(r=>r.ms).join(', ')} ms${o.rests.length?', at rest '+o.rests.join(', ')+' ms between':''}; peak ${o.peak} px/s; at the keys ${o.runs.map(r=>r.first+'/'+r.last).join(', ')} px/s; ${o.jumps.length} jumps, ${o.snaps.length} snaps (largest step ${o.maxStep} px); overlap rule worst excess ${o.overlap.worst} px`,!b.length,b.length?b:o.runs)});
  /* brief 02b item 1 (the teacher's remark): every Next that enters a scene, from a frame whose stage draws no scene of that name (slides
     17 and 18) or from the slide before (slides 6 and 11), with motion on: the scene's own key from the first paint, held at 0, 50, 100,
     200 and 400 ms after the press (facts.js entryCheck) */
  const EN=[];map.filter(r=>['rxnAtoms','wordsToEq'].includes(r.sim)).forEach(r=>r.stages.forEach((st,f)=>{if(!st||!F.SCENE_STAGE.test(st))return;
    const pv=f?r.stages[f-1]:null,sc=st.split('/')[0];if(f&&pv&&F.SCENE_STAGE.test(pv)&&pv.split('/')[0]===sc)return;
    const prev=f?[r.s,f-1]:[r.s-1,null];EN.push({s:r.s,f,host:r.host,stage:st,from:f?pv||'(no stage)':'slide '+r.s,prev})}));
  const MRE=await F.motionRun(browser,L.DECK,EN.map(g=>({name:`slide ${g.s+1} frame ${g.f} ${g.stage}, Next from ${g.f?'frame '+(g.f-1)+' ('+g.from+')':g.from}`,keep:true,ms:1500,
    prep:`(()=>{${g.f?`Deck.go(${g.s},${g.f-1})`:`Deck.go(${g.s-1},Deck.slides[${g.s-1}].frames.length-1)`};return ${JSON.stringify(g.host)}})()`,press:`Deck.go(${g.s},${g.f},{dir:1})`,
    meta:`Deck.sims[${JSON.stringify(g.host)}].meta().scene.key`})));
  errors.push(...MRE.errors);const entries=[];
  MRE.out.forEach((o,i)=>{const key=EN[i].stage.split('/')[1],e=F.entryCheck(o,key);entries.push({where:o.name,key,samples:e.samples,runs:o.runs.length,bad:e.bad});
    ok(`${o.name} (brief 02b item 1), motion on: the ${key} key from the first paint and held, at ${F.ENTRY_AT.join(', ')} ms after the press ${e.samples.map(x=>x.drawn?x.dev+' px':'not drawn').join(', ')} from the key (${F.ENTRY_TOL} px or less); ${o.runs.length} runs of motion`,!e.bad.length,e.bad)});
  ok(`Next into a scene (brief 02b item 1): ${EN.length} entries checked, ${EN.map(g=>'slide '+(g.s+1)+' frame '+g.f).join(', ')}; slides 17 and 18 among them`,EN.some(g=>g.s===16&&g.stage==='sodium/start')&&EN.some(g=>g.s===17&&g.stage==='mgo/start')&&EN.length>=4,EN.map(g=>g.stage));
  ok(`regrouping presses on the deck: ${GL.map(g=>'slide '+(g.s+1)+' '+g.stage).join(', ')}`,['water/break','water/move','water/form','vinegar/break','vinegar/move','vinegar/form','sodium/form','mgo/form'].every(st=>GL.some(g=>g.stage===st)),GL);
  /* 16. the turning models with motion on, at two moments: they move, spheres 60 px or more, labels 36 px, inside the 12 px margin */
  const turning=placed.filter(p=>(AT[p.sid+':'+p.stage].meta.mols||[]).some(x=>/turn|rock/.test(x.mode)));
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(PANEL61);
  for(const p of turning){const a=await mo.page.evaluate(([s,f,id])=>{Deck.go(s,f);const snap=()=>{const m=Deck.sims[id],me=m.meta();return {c:m.host.querySelector('canvas').toDataURL(),live:!!m.host.__live,modes:(me.mols||[]).map(q=>q.key+' '+q.mode),
      diam:Math.min(...[].concat(...(me.mols||[]).map(q=>q.radiiPx))),panel:window.__panel61(id),font:m.minFont,shape:me.minShape,out:m.outText}};
      return new Promise(res=>setTimeout(()=>{const a=snap();setTimeout(()=>{const b=snap();res({moved:a.c!==b.c,live:b.live,modes:b.modes,moments:[a,b].map(x=>({diam:x.diam,panel:x.panel.min,font:x.font,shape:x.shape,out:x.out}))})},1200)},1400))},[p.s,p.f,p.host]);
    ok(`slide ${p.s+1} ${p.stage} with motion on: the models turn (${a.modes.join(', ')}); at two moments spheres ${a.moments.map(x=>x.diam).join(' and ')} px, labels ${a.moments.map(x=>x.font).join(' and ')} px, margin ${a.moments.map(x=>x.panel).join(' and ')} px`,
      a.moved&&a.live&&a.moments.every(x=>x.diam>=60&&x.font>=36&&x.panel>=12&&x.shape>=60&&x.out===0),a)}
  ok(`turning stages on the deck: ${turning.map(p=>'slide '+(p.s+1)+' '+p.stage).join(', ')}`,turning.length>=2,turning.length);
  await mo.page.context().close();errors.push(...mo.errors);
  ok('no console errors',!errors.length,errors);
  L.save('chem61-deck.json',{res,models,scenes:scenesAt,chains,pick:PK,motion,presses,floorExc:EXC,apart:AP,entries,waters:{scene:WD,models:MD}});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  Object.entries(models).forEach(([k,x])=>console.log(`  model ${k} (${x.where}): ${x.mode}, turn ${JSON.stringify(x.turn)}, still view ${JSON.stringify(x.view)}${x.rock?', rock ±'+x.rock.a+'°':''}, ${x.angles} views, spheres ${x.px.join(', ')} px, smallest visible disc ${x.minDisc}, symbol ink ${x.minInk}${x.sym?', mirror '+x.sym.dl+' px '+x.sym.da+'°':''}`));
  WD.filter((w,i)=>WD.findIndex(q=>q.particle===w.particle&&q.where.split(' (')[1]===w.where.split(' (')[1])===i).forEach(w=>console.log(`  water ${w.where} ${w.particle}: ${w.dl} px, ${w.da}°, bisector ${w.tilt}° from straight down`));
  motion.forEach(q=>console.log(`  motion ${q.where} ${q.segment}: longest path ${q.path} px (${q.atom}), ${q.ms} ms (measured ${q.measured}), peak ${q.peak} px/s, at the keys ${q.keys&&q.keys.join(' / ')} px/s, overlap excess ${q.overlap} px`));
  presses.forEach(q=>console.log(`  press ${q.where}: runs ${q.runs.join(', ')} ms, rests ${q.rests.join(', ')} ms, peak ${q.peak} px/s, keys ${q.keys.join(', ')} px/s, largest step ${q.maxStep} px, jumps ${q.jumps}, snaps ${q.snaps}, overlap excess ${q.overlap} px`));
  console.log(`  chains: ${chains.length} distinct: ${chains.join('; ')}`);
  const sc={};scenesAt.forEach(x=>{const k=x.scene+' '+x.k;if(!sc[k])sc[k]=x});Object.values(sc).forEach(x=>console.log(`  scene ${x.scene} ${x.k} (${x.key}): view ${JSON.stringify(x.view)}, ${JSON.stringify(x.size)} px, particles ${x.gap} px apart, smallest sphere ${x.minDiam} px, smallest visible disc ${x.minDisc}, symbol ink ${x.minInk}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem61 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
