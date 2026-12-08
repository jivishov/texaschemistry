// Chemistry audit of Lesson 6.1 as placed in the deck (brief 01 V2; plan section 10 item 2). facts.js recomputes every fact from
// the lesson sheet's data and the reading's own entries (exact integer arithmetic). On every frame that shows an animation: the
// floors (labels 36 px, shapes 60 px), nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room,
// the molecules and scenes against the reading (coordinates plus the reported moves, the atom map, Cordero radii at the deck's one
// scale, 60 px spheres, 12 px particle gaps, the visible shares), the hook's counts and no other number, no change chip before a mix.
// Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own
// stages (by slide id, host and stage). Every molar mass recomputed and printed; every printed sum, product, quotient and chain on the
// slides, notes, feedback lines and canvas reproduced from its printed numbers. A prediction before every animation outcome (slides 2,
// 6, 8, 9, 10, 11, 12, 15, 16, 17, 18) and slide 7's by text; the check frames show their subjects and no answer, the answer frames
// their answers; the text facts of slides 4, 13, 14, 19, 21 to 26; the cognates on slide 5 against the reading's glossary and the
// legend; the caption of B6 and the safety badges of B7 on their frames (and no other badge); the safety lines in the notes; the
// notes-only facts of B11; the check slides; the period split and the check count against the registry; no ellipsis; the footer one
// line high; every icon and chip text 34 px or more; the lesson's color tokens; the turning models with motion on; no console errors.
// Run by suite.py (DECK and OUT from the environment).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {M2,uni,PANEL61,eq,parse,eqParse,eqUni,tally,balanced,lowest}=F;
const ROOT=path.join(__dirname,'../../../../..');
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
  const models={},labelsAll=new Set(),scenesAt=[];let frames=0;const covers=[];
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
    (m.mols||[]).forEach(x=>{const e=F.molCheck(x);if(e.length)bad.push(x.key+': '+e.join('; '));if(!models[x.key])models[x.key]={mode:x.mode,view:x.view,minDisc:x.minDisc,minInk:x.minInk,px:x.radiiPx,where:key}});
    if(m.scene&&!m.scene.placed&&m.room!=='side')bad.push('the scene is not drawn');
    if(m.scene&&m.scene.placed){const e=F.sceneCheck(m.scene,m.scene.scene,m.scene.key);if(e.length)bad.push(m.scene.scene+' '+m.scene.key+': '+e.join('; '));
      scenesAt.push({key,scene:m.scene.scene,k:m.scene.key,view:m.scene.view,size:m.scene.size,gap:m.scene.gap.min,minDisc:m.scene.minDisc,minInk:m.scene.minInk,minDiam:m.scene.placed&&m.scene.placed.minDiam})}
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
  const MM={NaHCO3:'84.01',C2H4O2:'60.05',NaC2H3O2:'82.03',H2O:'18.02',CO2:'44.01',H2:'2.02',O2:'32.00',H2O2:'34.01'};
  Object.entries(MM).forEach(([f,v])=>ok(`molar mass of ${uni(f)}: ${M2(f)} g/mol from the course's masses; printed ${v} in the deck (slides, notes or canvas)`,M2(f)===v&&SCAN.includes(v),M2(f)));
  /* 4. every printed sum, product, quotient and chain reproduces its printed result from its printed numbers */
  const chains=[...new Set([...SCAN.matchAll(CHAIN)].map(m=>m[0].replace(/ ?= ?/g,' = ')).filter(c=>/[+×÷−]/.test(c)))],cbad=chains.filter(c=>!chainOk(c));
  const need=['84.01 + 60.05 = 144.06 g','82.03 + 18.02 + 44.01 = 144.06 g','2 × 2.02 + 32.00 = 36.04 g','2 × 18.02 = 36.04 g','H 2 × 2 = 4','O 2 × 1 = 2','6 + 4 = 10','10 ÷ 2 = 5'];
  ok(`every printed sum, product and quotient reproduces its printed result from its printed numbers, at its decimals (${chains.length} distinct, slides, notes, feedback and canvas: ${chains.join('; ')})`,
    !cbad.length&&chains.length>=10&&need.every(n=>SCAN.includes(n)),{bad:cbad,missing:need.filter(n=>!SCAN.includes(n))});
  ok('the printed sums of the lesson from the course\'s masses: 84.01 + 60.05 = 144.06; 82.03 + 18.02 + 44.01 = 144.06; 2 × 2.02 + 32.00 = 36.04; 2 × 18.02 = 36.04 (facts.js sumOk, molar masses recomputed)',
    ['84.01 + 60.05 = 144.06 g','82.03 + 18.02 + 44.01 = 144.06 g','2 × 2.02 + 32.00 = 36.04 g','2 × 18.02 = 36.04 g'].every(F.sumOk)&&M2('NaHCO3')==='84.01'&&M2('NaC2H3O2')==='82.03');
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
  const CK={s06:['vinegar/eq','vinegar/eqparts',/^(reactants|products)/,/NaCH₃COO, H₂O and CO₂|right of the arrow is made/],s08:['vinegar/eq','vinegar/eqO',/O atoms|^5$/,/5 O atoms|NaCH₃COO 2/],
    s09:['both','both/gas',/carbon dioxide|leaves|stays/,/carbon dioxide|escap|left the cup|into the room/i],s10:['bag/swell','bag/buoy',/air pushes|buoyancy/,/pushes up|buoyancy|no mass was lost/i],
    s11:['water/massgiven','water/mass',/2 × 18\.02|18\.02 = /,/2 × 18\.02|18\.02 = 36\.04/],s12:['pair/student','pair/fixed',/peroxide|changed|2H₂ \+ O₂ → 2H₂O/,/hydrogen peroxide|2H₂ \+ O₂ → 2H₂O/,/subscript changed|2H₂ \+ O₂ → 2H₂O/],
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
    ok(`slide ${+sid.slice(1)} answer frame ${c.a.f}: the animation at "${a}", the answer line shown, option A marked right`,c.a.stage===a&&c.a.ans&&c.a.marked.some(x=>/-a opt right/.test(x)),{stage:c.a.stage,ans:c.a.ans,marked:c.a.marked});
    ok(`slide ${+sid.slice(1)}: no frame before the check shows the answer line or a marked option, or the answer on the slide (${pre.source})`,c.before.every(b=>!b.ans&&!b.marked.length&&!pre.test(b.text)),c.before.filter(b=>b.ans||b.marked.length||pre.test(b.text)).map(b=>b.f))});
  {const c=cf.s07,S7=await page.evaluate(()=>(document.getElementById('s07-s')||{textContent:''}).textContent.replace(/\s+/g,' ').trim());
    ok(`slide 7 by text: the (s) card is "Mg(s), magnesium ribbon" (plan item 17); no frame before the check (frame ${c.q.f}) shows "NaHCO₃(s)" or the answer line; the answer frame shows the answer line with A marked right`,
      /Mg\(s\), magnesium ribbon/.test(S7)&&c.before.every(b=>!/NaHCO₃\(s\)|powder is a solid/.test(b.text)&&!b.ans&&!b.marked.length)&&c.q.checkShown&&!c.q.ans&&!c.q.marked.length&&!/powder is a solid/.test(c.q.text)&&c.a.ans&&c.a.marked.some(x=>/-a opt right/.test(x)),{S7,before:c.before.filter(b=>/NaHCO₃\(s\)/.test(b.text)).map(b=>b.f)})}
  /* 8. the checks: question, options, right letter and reason line as plan section 5 prints them; feedback lines 14 words or fewer */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));return c.textContent.replace(/[\s ]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),
      ans:X(c.querySelector('.ans')),fb:[...c.querySelectorAll('.opt')].map(o=>o.dataset.fb||''),lay:c.querySelector('.opts').dataset.lay}))});
  const CQW={'s06-check':['The baking soda reaction: which substances are the products?',['NaCH₃COO, H₂O and CO₂','NaHCO₃ and CH₃COOH','CO₂ only']],'s07-check':['Baking soda is a white powder. How is it written?',['NaHCO₃(s)','NaHCO₃(aq)','NaHCO₃(l)']],
    's08-check':['Count the O atoms on the product side of the baking soda reaction.',['5','3','4']],
    's09-check':['The open cup\'s reading fell by 0.52 g. Why?',['Carbon dioxide gas left the cup, carrying its mass.','Some mass was destroyed.','The bubbles made the liquid lighter.']],
    's10-check':['Nothing escaped, yet the reading fell. Which explanation fits?',['Air pushes up on the swollen bag. No mass was lost.','Gas leaked out.','Some mass was destroyed.']],
    's11-check':['2H₂ + O₂ → 2H₂O. The reactants are 36.04 g. What mass of product forms?',['36.04 g','18.02 g','34.02 g']],
    's12-check':['A student "balances" H₂ + O₂ → H₂O this way. What went wrong?',['A subscript changed, making hydrogen peroxide.','Nothing. The atoms now match.','A coefficient was changed.']],'s15-check':['C₃H₈ + O₂ → CO₂ + H₂O: which element is best left until last?',['Oxygen','Carbon','Hydrogen']],
    's16-check':['Hydrogen peroxide breaks down into water and oxygen. Which equation is balanced?',['2H₂O₂ → 2H₂O + O₂','H₂O₂ → H₂O + O₂','H₂O₂ → H₂ + O₂']],'s17-check':['Hydrogen gas reacts with chlorine gas to make HCl. Which equation is correct?',['H₂ + Cl₂ → 2HCl','H + Cl → HCl','H₂ + Cl₂ → H₂Cl₂']],
    's18-check':['Aluminum reacts with oxygen gas to make Al₂O₃. Which equation is balanced?',['4Al + 3O₂ → 2Al₂O₃','2Al + 3O → Al₂O₃','Al + O₂ → AlO₂']]};
  ok(`eleven checks, each with three options, A right, a reason line and one feedback line per option of 14 words or fewer per sentence; the questions and options of all eleven as plan section 5 prints them, except one option each on slides 9, 10 and 12 cut for the 35-word budget (report: wording)`,
    CQ.length===11&&CQ.every(c=>c.opts.length===3&&eq(c.right,['A'])&&c.ans&&/^A\. /.test(c.ans)&&c.fb.every(f=>f&&f.split(/(?<=[.?!])\s+/).every(s=>s.split(/\s+/).length<=14)))
    &&Object.keys(CQW).length===11&&Object.entries(CQW).every(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);return c&&c.q===q&&(!o||eq(c.opts,o))}),CQ.map(c=>c.id+': '+c.q+' | '+c.opts.join(' / ')+' | '+c.ans));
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
  ok('slide 13 the summary: columns "Atoms", "Mass", "Equation"; rows "What happens", "Evidence", "Watch for"; the nine cells as plan section 5 prints them (4 H and 2 O from 2H₂ + O₂ → 2H₂O; 171.20 g the jar; 144.06 g each side)',
    eq(T.s13h,['Atoms','Mass','Equation'])&&eq(T.s13rh,['What happens','Evidence','Watch for'])&&eq(T.s13,['Atoms change partners. None is made or lost.','The total mass stays the same.','Both sides have the same atoms.','4 H and 2 O before and after.','The sealed jar stays at 171.20 g.','144.06 g on each side.',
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
  const CPX=[{prompt:'A student says the 2 in 2H₂O means 2 grams of water. Explain the error.',frames:['A coefficient counts ____, not ____.','2H₂O means two water ____, or 2 ____.','2 mol has a mass of 2 × ____ = ____ g.'],
      bank:['particles','grams','molecules','mol','18.02','36.04'],crit:['a coefficient counts particles or moles?','two molecules or 2 mol?','the mass as the molar mass times the coefficient?'],
      sample:'A coefficient counts particles, not grams. 2H₂O means two water molecules, or 2 mol. 2 mol has a mass of 2 × 18.02 = 36.04 g.'},
    {prompt:'A student balances H₂ + O₂ → H₂O by writing H₂ + O₂ → H₂O₂. Explain the error. Then fix it.',frames:['A ____ changed, not a ____.','H₂O₂ is ____.','Fix: ____.'],
      bank:['subscript','coefficient','hydrogen peroxide','a new substance','2H₂ + O₂ → 2H₂O'],crit:['the changed subscript?','the new substance?','2H₂ + O₂ → 2H₂O?'],
      sample:'A subscript changed, not a coefficient. H₂O₂ is hydrogen peroxide. Fix: 2H₂ + O₂ → 2H₂O.'},
    {prompt:'A student writes Mg + O → MgO for burning magnesium. Explain the error. Then fix it.',frames:['Oxygen gas is ____, so it is written ____.','Balance with coefficients: ____.'],bank:['diatomic','O₂','coefficient','2Mg + O₂ → 2MgO'],
      crit:['oxygen gas is diatomic, O₂?','coefficients only?','2Mg + O₂ → 2MgO?'],sample:'Oxygen gas is diatomic, so it is written O₂. Balance with coefficients: 2Mg + O₂ → 2MgO.'}];
  CPX.forEach((x,i)=>ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank, self-check and sample as plan section 5 prints them (the self-check lines as "did you write" questions; slides 21 and 22: frames and sample cut for the 35-word budget, report: wording)`,eq(T.cp[i],x),T.cp[i]));
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  ok('the checkpoint samples complete their own write frames word for word; 2 × 18.02 = 36.04; 2H₂ + O₂ → 2H₂O and 2Mg + O₂ → 2MgO balanced in lowest terms; H₂ + O₂ → H₂O not balanced',
    T.cp[0].sample===[fill(T.cp[0].frames[0],['particles','grams']),fill(T.cp[0].frames[1],['molecules','mol']),fill(T.cp[0].frames[2],['18.02','36.04'])].join(' ')
    &&T.cp[1].sample===[fill(T.cp[1].frames[0],['subscript','coefficient']),fill(T.cp[1].frames[1],['hydrogen peroxide']),fill(T.cp[1].frames[2],['2H₂ + O₂ → 2H₂O'])].join(' ')
    &&T.cp[2].sample===[fill(T.cp[2].frames[0],['diatomic','O₂']),fill(T.cp[2].frames[1],['2Mg + O₂ → 2MgO'])].join(' ')
    &&F.sumOk('2 × 18.02 = 36.04 g')&&M2('H2O')==='18.02'&&balanced('2H2 + O2 -> 2H2O',['H','O'])&&lowest(eqParse('2H2 + O2 -> 2H2O'))&&balanced('2Mg + O2 -> 2MgO',['Mg','O'])&&lowest(eqParse('2Mg + O2 -> 2MgO'))&&!balanced('H2 + O2 -> H2O',['H','O']),T.cp.map(c=>c.sample));
  const Q4=[{q:'Baking soda and vinegar fizz in an open cup. Is some mass destroyed?',opts:['Yes: some mass is destroyed.','No: a gas carries some mass away.','No: the gas makes it heavier.'],lay:'col',mode:'pick'},
    {q:'May you change a subscript to balance an equation?',opts:['Yes, if the atoms then match.','No: a new subscript makes a new substance.','Yes, but only on the product side.'],lay:'col',mode:'pick'},{q:'How is oxygen gas written in an equation?',opts:['O','O₂','2O'],lay:'row',mode:'pick'}];
  ok('slide 4 predict now: the three questions with the plan\'s options (revision 2), stacked, stacked and one row, data-mode "pick"',eq(T.q4,Q4),T.q4);
  ok('slide 24 the three predictions: B, B, B with plan section 5\'s answers and reasons; each is slide 4\'s option B and question; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','No: a gas carries some mass away.','The sealed jar stayed at 171.20 g.'],['B','No: a new subscript makes a new substance.','H₂O is water. H₂O₂ is hydrogen peroxide.'],
      ['B','O₂','Oxygen gas is diatomic, like H₂, N₂, F₂, Cl₂, Br₂ and I₂.']])&&T.pred.every((p,i)=>p.q===T.q4[i].q&&p.right===T.q4[i].opts[1])&&T.hands==='Hands up if you predicted this.'&&F.change('jar')==='0.00',T.pred);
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
    ['coefficient','coeficiente','the number in front of a formula: particles or moles'],['subscript','subíndice','the small number after a symbol: atoms in one molecule'],['state symbol','símbolo de estado','(s), (l), (g) or (aq) after a formula'],
    ['balanced equation','ecuación balanceada','the same atoms of each element on both sides'],['law of conservation of mass','ley de conservación de la masa','products have the same total mass as reactants'],['diatomic molecule','molécula diatómica','two atoms joined, such as O₂'],
    ['chemical reaction','reacción química','substances change into new substances']];
  ok('slide 5 ten word cards (judgment call 13: the tenth, "chemical reaction", fits): term, Spanish and meaning as plan section 5 and the lesson sheet print them',eq(T.es,COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(ROOT,'unit6/reading-6-1.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit6/reading-6-1.html) exactly',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 6 legend: Unit 5\'s six entries word for word',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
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
  const B11=[['Honors (ethane, a fraction on the way) only in slide 16\'s notes',/\bethane\b|C₂H₆/,[16]],['0.524 g, 0.01190 mol and 0.29 L only in the notes of slides 9 and 10',/0\.524|0\.01190|0\.29 L/,[9,10]],['electron transfer only in the notes of slides 17 and 18',/electron/i,[17,18]]];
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
  /* 15. colors: grams, moles and particles differ in both themes (dark particles #cc99ff); the brick tokens in both themes, never a quantity color */
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','brick-h','brick-o'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();if(was)R.setAttribute('data-theme',was);else R.removeAttribute('data-theme');return {light,dark}});
  ok('Unit 6 colors: grams, moles and particles differ in both themes (dark particles #cc99ff); the brick tokens #f4f4f4 and #e3332a in both themes, never a quantity color',
    [TK.light,TK.dark].every(t=>new Set(t.slice(0,3)).size===3&&eq(t.slice(3),['#f4f4f4','#e3332a'])&&!t.slice(3).some(c=>t.slice(0,3).includes(c)))&&TK.dark[2]==='#cc99ff',TK);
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
  L.save('chem61-deck.json',{res,models,scenes:scenesAt,chains});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  Object.entries(models).forEach(([k,x])=>console.log(`  model ${k} (${x.where}): ${x.mode}, view ${JSON.stringify(x.view)}, spheres ${x.px.join(', ')} px, smallest visible disc ${x.minDisc}, symbol ink ${x.minInk}`));
  const sc={};scenesAt.forEach(x=>{const k=x.scene+' '+x.k;if(!sc[k])sc[k]=x});Object.values(sc).forEach(x=>console.log(`  scene ${x.scene} ${x.k} (${x.key}): view ${JSON.stringify(x.view)}, ${JSON.stringify(x.size)} px, particles ${x.gap} px apart, smallest sphere ${x.minDiam} px, smallest visible disc ${x.minDisc}, symbol ink ${x.minInk}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem61 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
