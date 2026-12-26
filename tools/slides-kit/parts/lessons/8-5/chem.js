// Chemistry audit of Lesson 8.5 as placed in the deck, in 8.3's pattern (parts/lessons/8-3/chem.js), adapted. facts.js holds the lesson
// sheet's data and recomputes every fact from it; here the data are first checked against the lesson page itself (unit8/lesson-8-5.html:
// U2.soln's rules, solubility and precipitation, the page's Table 4.1 rows, window.LIVE's items, worked examples, glossary, anticipation
// guide and missions) and the slide items against the lesson sheet (workshop/lessons/8-5.md, "Item bank"). Then, on every frame that
// shows an animation: labels 36 px, shapes 60 px, no text cut, the 12 px panel margin, a zoom sub-unit, the layout inside its room, no
// label reached by a line, the band's model caption the animation's own. The facts of each of the 28 stages on every placed instance; all
// 28 placed, in the plan's order; every moving stage entered from its own picture at rest. Table 4.1 word for word as the page draws it,
// its highlighted rows the deciding rows, the check frames keeping the rows the options need. Every equation on a slide balances in
// atoms and charge, and every mixing the deck states is the page's own precipitation; the spectators struck through on slide 15. Every
// number on every slide (text and check feedback) is on a line of facts.js NUM that recomputes, or is not a quantity. A prediction
// before every outcome it asks about, and no cue naming it while it is open; the checks, their letters, one right option, a feedback
// line each; the cue chip on slides 10, 11, 12, 14 and 21 only; words this lesson may not use on a slide; every canvas sentence 14
// words or fewer; notes, timers, Honors, safety; contrast and hue of the code in this theme.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). DUMP=1 prints each slide's text with its
// numbers left over after NUM (the way NUM was filled).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees,near}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const norm=s=>nb(String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')).toLowerCase().replace(/[^a-z0-9°₀-₉()]+/g,' ').trim();
const PAGEFILE=path.join(ROOT,'unit8/lesson-8-5.html'),PAGESRC=fs.readFileSync(PAGEFILE,'utf8');
const PAGE=nb(PAGESRC.replace(/&nbsp;|&#160;/g,' ').replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span)\b[^>]*>/g,''));
const SHEET=fs.readFileSync(path.join(ROOT,'workshop/lessons/8-5.md'),'utf8');
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===5);
/* the page's own Table 4.1 as its rules table draws it (sims.js GROUP, ROWIONS, ROWEX, read from the page's source) */
const arr=n=>{const m=PAGESRC.match(new RegExp('const '+n+'=(\\[[\\s\\S]*?\\]);\\s*\\n'));return m?Function('return '+m[1])():null};
const T41={group:arr('GROUP'),ions:arr('ROWIONS'),ex:arr('ROWEX')};
/* formulas and equations as the slides print them: coefficient, formula (Unicode subscripts), charge (Unicode superscripts), state */
const SUBS='₀₁₂₃₄₅₆₇₈₉',SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
function atoms(f){f=[...f].map(c=>SUBS.includes(c)?String(SUBS.indexOf(c)):c).join('');let i=0;
  const grp=()=>{const o={};while(i<f.length&&f[i]!==')'){let a;if(f[i]==='('){i++;a=grp();i++}else{const m=f.slice(i).match(/^[A-Z][a-z]?/);if(!m)throw new Error('bad formula '+f);a={[m[0]]:1};i+=m[0].length}
      const d=f.slice(i).match(/^\d+/);const n=d?+d[0]:1;if(d)i+=d[0].length;for(const [k,v] of Object.entries(a))o[k]=(o[k]||0)+v*n}return o};
  const o=grp();if(i!==f.length)throw new Error('bad formula '+f);return o}
function species(s){const m=nb(s).match(/^(\d*)(.+?)(?:\((aq|s|l|g)\))?$/);let body=m[2],ch=0;const c=body.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/);
  if(c){const n=c[1]?+[...c[1]].map(x=>SUPS.indexOf(x)).join(''):1;ch=c[2]==='⁺'?n:-n;body=body.slice(0,-c[0].length)}
  return {n:+m[1]||1,f:body,ch,state:m[3]||null,atoms:atoms(body)}}
function balance(e){const [l,r]=e.split(' → ');if(r==null)return {ok:false,why:'no arrow'};const side=t=>t.split(' + ').map(species);
  const sum=S=>{const o={ch:0};S.forEach(s=>{o.ch+=s.n*s.ch;for(const [k,v] of Object.entries(s.atoms))o[k]=(o[k]||0)+s.n*v});return o};
  try{const L0=side(l),R0=side(r),a=sum(L0),b=sum(R0);return {ok:eq(Object.keys(a).sort().map(k=>[k,a[k]]),Object.keys(b).sort().map(k=>[k,b[k]])),L:L0,R:R0,a,b}}catch(x){return {ok:false,why:String(x)}}}
const asc=s=>nb(s).replace(/−/g,'-').replace(/[₀-₉]/g,c=>SUBS.indexOf(c)).replace(/[⁰-⁹]/g,c=>SUPS.indexOf(c)).replace(/⁺/g,'+').replace(/⁻/g,'-').replace(/\s+/g,'');
/* the solutions the deck mixes, as cation and anion of facts.js IONS, and as the page's formula strings */
const SALT={AgNO3:['Ag+','NO3-'],KCl:['K+','Cl-'],KI:['K+','I-'],NaBr:['Na+','Br-'],K2CO3:['K+','CO32-'],MgCl2:['Mg2+','Cl-'],LiCl:['Li+','Cl-'],'Mg(NO3)2':['Mg2+','NO3-'],
  'Zn(NO3)2':['Zn2+','NO3-'],K2S:['K+','S2-'],'Pb(NO3)2':['Pb2+','NO3-'],K2CrO4:['K+','CrO42-'],'Sr(NO3)2':['Sr2+','NO3-'],Na2SO4:['Na+','SO42-'],K3PO4:['K+','PO43-'],NH4Cl:['NH4+','Cl-'],
  KBr:['K+','Br-'],FeCl3:['Fe3+','Cl-'],Na3PO4:['Na+','PO43-'],Na2CO3:['Na+','CO32-'],CaCl2:['Ca2+','Cl-'],NaNO3:['Na+','NO3-'],'Ca(NO3)2':['Ca2+','NO3-']};
/* [slide, the pair, the solid the slide states (null: no reaction), the spectators the slide states] */
const MIXES=[['s10','AgNO3','KCl','AgCl',null],['s10','AgNO3','KI','AgI',null],['s11','CaCl2','NaNO3',null,null],['s11','NaBr','AgNO3','AgBr',null],['s11','K2CO3','MgCl2','MgCO3',null],['s11','LiCl','Mg(NO3)2',null,null],
  ['s12','Zn(NO3)2','K2S','ZnS',null],['s13','AgNO3','KCl','AgCl',null],['s14','MgCl2','Na2CO3','MgCO3',null],['s15','AgNO3','KCl','AgCl',['K+','NO3-']],['s15','Pb(NO3)2','K2CrO4','PbCrO4',['K+','NO3-']],
  ['s16','Sr(NO3)2','Na2SO4','SrSO4',null],['s16','MgCl2','K3PO4','Mg3(PO4)2',['K+','Cl-']],['s17','KBr','AgNO3','AgBr',null],['s19','AgNO3','Na2CO3','Ag2CO3',null],['s19','Na3PO4','CaCl2','Ca3(PO4)2',null],
  ['s19','KBr','AgNO3','AgBr',null],['s21','NH4Cl','KBr',null,null],['s22','FeCl3','Na3PO4','FePO4',['Na+','Cl-']]];
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});
  await page.evaluate(F.PANEL85);await page.evaluate(F.LINES85);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* A. the lesson page's own data against facts.js (the page in a second tab, by file URL) */
  const pg=await browser.newPage();await pg.goto('file://'+PAGEFILE,{waitUntil:'load'}).catch(()=>{});await pg.waitForFunction(()=>window.U2&&window.U2.soln&&window.LIVE,null,{timeout:20000}).catch(()=>{});
  const P=await pg.evaluate(SALT=>{const S=U2.soln,Li=window.LIVE,pr=(a,b)=>{try{const p=S.precipitation(a,b);return {reacts:p.reacts,solids:p.products.filter(q=>q.state==='s').map(q=>q.f),spectators:p.spectators,equation:p.equation,net:p.net}}catch(e){return {err:String(e)}}};
    const mix={};for(const a of Object.keys(SALT))for(const b of Object.keys(SALT))if(a<b)mix[a+'|'+b]=pr(a,b);
    const wells=['AgNO3','Ba(NO3)2','Zn(NO3)2','Pb(NO3)2'].flatMap(a=>['NaI','Na2CO3','Na3PO4','NaF'].map(b=>(pr(a,b).solids||[])[0]||null));
    return {wells,rules:S.RULES.map(r=>({sol:r.sol,ions:r.ions,except:r.except,says:r.says})),sol:Object.fromEntries(['NaCl','CaSO4','AgCl','K3PO4','PbSO4','Mg(OH)2','Ca(NO3)2','CaCO3','Ca3(PO4)2','CaCl2','Na2CO3','ZnCO3','AgI','KI','NH4I'].map(f=>{const v=S.solubility(f);return [f,{soluble:v.soluble,row:v.row,exception:v.exception}]})),mix,
      items:Object.fromEntries(Object.entries(Li.items).map(([k,v])=>[k,{q:v.q,opts:(v.opts||[]).map(o=>[o[0],o[1]])}])),we:Object.fromEntries(Object.entries(Li.we).map(([k,v])=>[k,{ans:v.ans,tol:v.tol}])),
      gloss:Li.gloss,vocab:Li.vocab,ag:Li.ag.map(a=>[a[0],a[1]]),
      u8:(()=>{const U=U2.U8,mm=f=>U2.chem.molarMass(f).g;return {ksp:U.KSP,hc:U.HARDCLASS.map(([l,n])=>[l===Infinity?'inf':l,n]),cls:[0,30,60,60.5,61,100,120,121,150,170,180,181,198,316].map(v=>U.hardClass(v)),saws:U.SAWS,
        radii:{Ag:U.RADII['Ag+'],Cl:U.RADII['Cl-']},mmol150:U.hardMmol(150),M:Object.fromEntries(['KBr','AgBr','AgNO3','Ag2CO3','Na3PO4','Ca3(PO4)2','AgCl','CaCO3'].map(f=>[f,mm(f)]))}})(),missions:Li.missions.order.map(k=>[Li.missions.tabs[k].title,(Li.missions.tabs[k].cases||[]).length])}},SALT).catch(e=>({err:String(e)}));
  await pg.close();
  ok('the course page loads with U2.soln and window.LIVE',P&&!P.err,P&&P.err);
  const R=P.rules||[];
  ok('the page\'s seven rules (U2.soln.RULES) are facts.js TABLE: soluble or not, the ions, the exceptions, the sentence',R.length===7&&F.TABLE.every((t,i)=>R[i].sol===t[0]&&eq(R[i].ions,t[1])&&eq(R[i].except,t[2])&&R[i].says===t[3]),R);
  for(const [f,v] of Object.entries(P.sol||{})){ok(`the page's solubility of ${f} (${v.soluble?'soluble':'insoluble'}, row ${v.row+1}${v.exception?', an exception':''}) is what facts.js verdict gives`,(()=>{
    const C={NaCl:['Na+','Cl-'],CaSO4:['Ca2+','SO42-'],AgCl:['Ag+','Cl-'],K3PO4:['K+','PO43-'],PbSO4:['Pb2+','SO42-'],'Mg(OH)2':['Mg2+','OH-'],'Ca(NO3)2':['Ca2+','NO3-'],CaCO3:['Ca2+','CO32-'],'Ca3(PO4)2':['Ca2+','PO43-'],CaCl2:['Ca2+','Cl-'],
      Na2CO3:['Na+','CO32-'],ZnCO3:['Zn2+','CO32-'],AgI:['Ag+','I-'],KI:['K+','I-'],NH4I:['NH4+','I-']}[f],w=F.verdict(...C);return w.soluble===v.soluble&&w.row===v.row&&w.exception===v.exception})(),v)}
  for(const [sid,a,b,solid,spec] of MIXES){const k=a<b?a+'|'+b:b+'|'+a,p=(P.mix||{})[k]||{},w=F.mixing(SALT[a],SALT[b]);
    ok(`${sid}: ${a} and ${b}: ${solid?solid+' precipitates':'no reaction'}${spec?', spectators '+spec.join(' and '):''}, as facts.js mixing and the page's U2.soln.precipitation`,
      eq(w.solid,solid?[solid]:[])&&w.reaction===!!solid&&p.reacts===!!solid&&eq(p.solids,solid?[solid]:[])&&(!spec||eq([...w.spectators].sort(),[...spec].sort())&&eq([...p.spectators].sort(),[...spec].sort())),{w,p})}
  ok('the page\'s sixteen wells (U2.soln.precipitation) are facts.js WELLS: 12 solids; AgF, BaI₂, ZnI₂, ZnF₂ clear (slide 12)',eq(P.wells,F.WELLS)&&F.WELLS.filter(Boolean).length===12&&F.CLEAR.length===4,P.wells);
  ok('the page\'s Table 4.1 (sims.js GROUP, ROWIONS, ROWEX): seven rows, the soluble five first',T41.group&&T41.ions&&T41.ex&&T41.group.length===7&&eq(T41.group,F.TABLE.map(t=>t[0]?'Soluble':'Insoluble')),T41);
  const right=id=>{const o=((P.items||{})[id]||{opts:[]}).opts.find(o=>o[1]===1);return o?o[0]:null};
  ok('the page\'s u85-r10: 0.0100 mol (slide 17\'s notes and slide 19\'s, 2 NaI to 1 PbI₂)',right('u85-r10')==='0.0100 mol'&&agrees(.0200/2,'0.0100'));
  ok('the page\'s u85-r11: 150 mg/L as CaCO₃, hard (slide 18\'s notes: 1.50 mmol × 100.09 mg/mmol)',/^150 mg\/L as CaCO₃: hard$/.test(right('u85-r11')||'')&&agrees(1.50*F.M.CaCO3,'150')&&F.hclass(1.50*F.M.CaCO3)==='hard',right('u85-r11'));
  ok('the page\'s we12 answer (1.38 g, ±0.007) is slide 19\'s I do (facts.js 1.38)',P.we&&P.we.we12.ans===1.38&&near(F.W.we12.g,1.38,P.we.we12.tol),P.we&&P.we.we12);
  ok('the page\'s we11 answer (1.551 g, ±0.008) is slide 19\'s we do, 1.55 g (facts.js)',P.we&&P.we.we11.ans===1.551&&near(F.W.we11.g,1.551,P.we.we11.tol)&&agrees(F.W.we11.exact,'1.551'),P.we&&P.we.we11);
  ok('the page\'s we8 answer (3: three Mg²⁺) is slide 16\'s we do, 3Mg²⁺ + 2PO₄³⁻ → Mg₃(PO₄)₂(s)',P.we&&P.we.we8.ans===3&&F.formula('Mg2+','PO43-')==='Mg3(PO4)2',P.we&&P.we.we8);
  /* the page's Unit 8 data (U2.U8): the hardness classes, San Antonio's report, the radii, Ksp, the molar masses */
  const U8=P.u8||{};
  ok('the page\'s USGS classes (U2.U8.HARDCLASS, hardClass) are facts.js HARD: 60 soft, 120 moderately hard, 180 hard, above very hard (slides 3, 18, 24)',eq(U8.hc,F.HARD.map(([l,n])=>[l===Infinity?'inf':l,n]))&&eq(U8.cls,[0,30,60,60.5,61,100,120,121,150,170,180,181,198,316].map(F.hclass)),U8.hc);
  ok('the page\'s SAWS (U2.U8.SAWS): the 2012 report, 198 to 316 mg/L as CaCO₃ (slides 3 and 24), as facts.js SAWS',U8.saws&&U8.saws.low===F.SAWS.lo&&U8.saws.high===F.SAWS.hi&&U8.saws.report===2012,U8.saws);
  ok('the page\'s radii (U2.U8.RADII, Shannon): Ag⁺ 115 pm, Cl⁻ 181 pm (slide 16\'s chips)',U8.radii&&U8.radii.Ag===115&&U8.radii.Cl===181,U8.radii);
  ok('the page\'s K_sp of AgCl (U2.U8.KSP): 1.6 × 10⁻¹⁰, the Honors box in slide 17\'s notes',U8.ksp&&U8.ksp.AgCl===1.6e-10,U8.ksp);
  ok('the page\'s hardMmol: 150 mg/L as CaCO₃ is 1.50 mmol per liter (u85-r11, slide 18\'s notes)',agrees(U8.mmol150,'1.50'),U8.mmol150);
  ok('the page\'s molar masses (U2.chem.molarMass) are the deck\'s, to 0.01 g/mol: KBr 119.00, AgBr 187.77, AgNO₃ 169.87, Ag₂CO₃ 275.75, Na₃PO₄ 163.94, Ca₃(PO₄)₂ 310.17, AgCl 143.32, CaCO₃ 100.09',
    U8.M&&[['KBr','KBr'],['AgBr','AgBr'],['AgNO3','AgNO3'],['Ag2CO3','Ag2CO3'],['Na3PO4','Na3PO4'],['Ca3(PO4)2','Ca3PO42'],['AgCl','AgCl'],['CaCO3','CaCO3']].every(([p,f])=>Math.abs(U8.M[p]-F.M[f])<.005),U8.M);
  ok('the page\'s missions: Which rule decides 6, Will it precipitate 4, Hard water 4 (slide 26)',eq(P.missions,[['Which rule decides',6],['Will it precipitate',4],['Hard water',4]]),P.missions);
  /* the slide items of the lesson sheet (right option in bold) and the page's reading items behind the checks */
  const SHEETR=Object.fromEntries([...SHEET.matchAll(/^- `(u85-[sr]\d+)`[^*\n]*\*\*([^*]+)\*\*/gm)].map(m=>[m[1],m[2]]));
  const ITEM={s06:'u85-r1',s07:'u85-s2',s08:'u85-s1',s09:'u85-r12',s10:'u85-s3',s11:'u85-s4',s12:'u85-r5',s15:'u85-s6',s16:'u85-s5',s17:'u85-s7',s18:'u85-s8'};
  for(const [sid,it] of Object.entries(ITEM))if(/-r/.test(it))ok(`${sid}: the lesson sheet's ${it} is the page's own (its right option "${SHEETR[it]}")`,right(it)===SHEETR[it],{page:right(it),sheet:SHEETR[it]});
  const subseq=(a,b)=>{const B=norm(b).split(' ');let j=0;return norm(a).split(' ').every(w=>{while(j<B.length&&B[j]!==w)j++;return j++<B.length})};
  /* B. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'},sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','+':'⁺','−':'⁻','-':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    const one=(n,p)=>{const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;return (m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk,.sp')?'':' ')};
    const clean=t=>t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim();
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!all&&!vis(p))continue;t+=one(n,p)}return clean(t)};
    /* the equations: in each element with species spans, the run from its first species to its last; a complete ionic equation
       printed on two lines (.eq.ci) joined at its arrow */
    window.__eqs=root=>{const out=[];const parents=[...new Set([...root.querySelectorAll('.sp')].map(s=>s.parentElement))];
      for(const P of parents){const ns=[...P.childNodes],i0=ns.findIndex(n=>n.classList&&n.classList.contains('sp')),i1=ns.length-1-[...ns].reverse().findIndex(n=>n.classList&&n.classList.contains('sp'));
        let t='';ns.slice(i0,i1+1).forEach(n=>{if(n.nodeType===3)t+=n.textContent;else{const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode()))t+=one(x,x.parentElement).replace(/ $/,'')}});
        out.push({id:(P.closest('[id]')||{}).id,ci:P.classList.contains('ci'),t:clean(t)})}
      const r=[];for(let i=0;i<out.length;i++){if(out[i].ci&&out[i+1]&&out[i+1].ci){r.push({id:out[i].id,t:(out[i].t+' → '+out[i+1].t).replace(/→ →/g,'→')});i++}else r.push(out[i])}return r}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),vis=window.__vis;
    const tb=document.getElementById(S.id+'-tbl');
    S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(S.el.querySelector('.body')),outside:window.__txt(S.el.querySelector('.body'),ck),
      tbl:tb&&vis(tb)?window.__txt(tb):'',rows:tb&&tb.classList.contains('t41')?[...tb.querySelectorAll('tbody tr')].filter(vis).map(r=>r.id):[],hl:tb?[...tb.querySelectorAll('tr.hl')].filter(vis).map(r=>r.id):[],hlc:tb?[...tb.querySelectorAll('td.hlc')].filter(vis).map(r=>r.id):[],
      check:vis(ck),ans:vis(document.getElementById(S.id+'-ans')),marked:ck?[...ck.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id):[],
      strike:[...S.el.querySelectorAll('.sp.strike')].filter(vis).map(e=>e.id),
      hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:Object.assign({},me,{cur:{texts:(me.cur||{}).texts,minShape:(me.cur||{}).minShape,fits:(me.cur||{}).fits,room:(me.cur||{}).room}}),full:me,
          caps:[...S.el.querySelectorAll('.simcap[data-cap="'+h.id+'"]')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean),
          texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel85(h.id),lines:window.__lines85(h.id).hits}})})});
    return out},s));
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    if(h.lines.length)bad.push('lines: '+h.lines.join('; '));if(h.caps.join(' ')!==(h.full.caption||''))bad.push('band caption "'+h.caps.join(' ')+'" not "'+h.full.caption+'"');
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room, no label reached by a line, the band's caption its own`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.full);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  ok(`all ${F.STAGES.length} stages are placed (${placed.size} placings on their slides)`,!miss.length&&F.STAGES.length===28&&placed.size===30,miss);
  const SEQ={'s02-sim':['sign','kids','call'],'s03-sim':['tub','heater'],'s06-sim':['shake/still','shake','amounts'],'s10-sim':['two','poured','solid'],'s11-sim':['none/two','none'],'s12-sim':['empty','mixed','clear'],
    's13-sim':['solid'],'s15-sim':['solid','spect'],'s16-sim':['agcl'],'s17-sim':['filter','dry','road/we10'],'s18-sim':['soft','hard/still','hard','heat/still','heat'],'s19-sim':['road/ido','road/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that plays follows the picture it plays from: the host's stage on the frame before is that picture, shown on an earlier
     frame of the slide (a card may cover the picture between them; the change then plays as the card goes); a slide's first frame
     shows its stage at rest */
  const MOVE={kids:'sign',call:'kids',heater:'tub',shake:'shake/still',amounts:'shake',poured:'two',solid:'poured',spect:'solid',none:'none/two',mixed:'empty',clear:'mixed',dry:'filter','road/we10':'dry','road/wedo':'road/ido',
    'hard/still':'soft',hard:'hard/still','heat/still':'hard',heat:'heat/still'};
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{if(!h.shown||!MOVE[h.stage]||x.f===0)return;const p=FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(p&&p.stage===h.stage)return;
    const seen=of(x.sid).slice(0,x.f).some(y=>y.hosts.some(q=>q.id===h.id&&q.shown&&q.stage===MOVE[h.stage]));if(!(p&&p.stage===MOVE[h.stage]&&seen))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every stage that plays (${Object.keys(MOVE).length}) opens from the picture it plays from, shown before it on its slide`,!mv.length,mv);
  /* 3. Table 4.1 (slides 7 to 9): word for word as the page draws it; the rows a frame highlights decide its formula; the check frames
     keep the rows the options need */
  const TT=await page.evaluate(()=>Object.fromEntries(['s07','s08','s09'].map(sid=>{const t=document.getElementById(sid+'-tbl');return [sid,{head:[...t.querySelectorAll('thead th')].map(e=>window.__txt(e,null,true)),
    rows:[...t.querySelectorAll('tbody tr')].map(r=>({id:r.id,cells:[...r.cells].map(c=>window.__txt(c,null,true))}))}]})));
  const pageRow=k=>[T41.group[k],T41.ions[k],T41.ex[k]];
  for(const [sid,want] of [['s07',[1,2,3,4,5,6,7]],['s08',[1,2,3,4,5,6,7]],['s09',[1,2,4,5,6]]])
    ok(`${sid}: Table 4.1's header and rows ${want.join(', ')} are the page's word for word (sims.js GROUP, ROWIONS, ROWEX)`,eq(TT[sid].head,['','Contain these ions','Exceptions'])&&eq(TT[sid].rows.map(r=>r.id),want.map(k=>sid+'-t'+k))&&TT[sid].rows.every((r,i)=>eq(r.cells,pageRow(want[i]-1))),TT[sid]);
  const ROWOF=f=>{const v=F.verdict(...f);return v.row+1};
  /* [slide, frame, the formula the frame reads, rows outlined, exception cells filled] */
  const HL=[['s07',4,['K+','PO43-'],['s07-t1'],[]],['s07',5,['K+','PO43-'],['s07-t1','s07-t6'],[]],['s08',1,['Pb2+','SO42-'],['s08-t5'],[]],['s08',2,['Pb2+','SO42-'],['s08-t5'],[]],['s08',3,['Pb2+','SO42-'],['s08-t5'],['s08-x5']],
    ['s08',6,['Mg2+','OH-'],['s08-t7'],[]],['s09',2,['Ca2+','NO3-'],['s09-t4'],[]],['s09',3,['Ca2+','SO42-'],['s09-t5'],[]],['s09',4,['Ca2+','CO32-'],['s09-t6'],[]],['s09',5,['Ca2+','PO43-'],['s09-t6'],[]]];
  for(const [sid,f,fo,rows,cells] of HL){const x=of(sid)[f],r=ROWOF(fo),v=F.verdict(...fo);
    ok(`${sid} frame ${f}: ${F.uni(F.formula(...fo))} ${v.soluble?'soluble':'insoluble'}${v.exception?' (an exception)':''}; the rows outlined (${rows.join(', ')}) include the deciding row ${r}${cells.length?', its exceptions cell filled':''}`,
      eq(x.hl,rows)&&rows.includes(sid+'-t'+r)&&eq(x.hlc,cells)&&(!cells.length||cells[0]===sid+'-x'+r&&v.exception),{hl:x.hl,hlc:x.hlc,r,v})}
  ok('slide 9: each formula\'s verdict as facts.js gives it, Ca(NO₃)₂ soluble, the other three insoluble',[['Ca2+','NO3-',1],['Ca2+','SO42-',2],['Ca2+','CO32-',3],['Ca2+','PO43-',4]].every(([c,a,k])=>{const x=of('s09')[k+1];
    return x.text.includes(F.uni(F.formula(c,a))+': '+(F.verdict(c,a).soluble?'soluble':'insoluble'))}),of('s09').map(x=>x.text.slice(0,200)));
  const KEEP={s07:['s07-t1','s07-t6'],s08:['s08-t1','s08-t2'],s09:['s09-t1','s09-t2','s09-t5','s09-t6']};
  for(const [sid,want] of Object.entries(KEEP)){const A=of(sid),q=A.findIndex(x=>x.check&&!x.ans);
    ok(`${sid}: the check frames keep the table's header and rows ${want.map(r=>r.split('-t')[1]).join(', ')} only (the rows the options need), nothing outlined`,q>=0&&[q,q+1].every(k=>eq(A[k].rows,want)&&!A[k].hl.length&&!A[k].hlc.length),[q,A[q]&&A[q].rows,A[q+1]&&A[q+1].rows])}
  const OPTV={s07:[['Ca2+','CO32-'],['Na+','CO32-'],['Zn2+','CO32-']],s08:[['Ag+','I-'],['K+','I-'],['NH4+','I-']],s09:[['Ca2+','CO32-'],['Ca2+','SO42-'],['Ca2+','Cl-']]},WANT={s07:'soluble',s08:'insoluble',s09:'soluble'};
  for(const [sid,o] of Object.entries(OPTV)){const v=o.map(p=>F.verdict(...p).soluble?'soluble':'insoluble'),k=v.indexOf(WANT[sid]);
    ok(`${sid}: of the three options only ${'ABC'[k]} is ${WANT[sid]} by facts.js (${o.map(p=>F.formula(...p)).join(', ')}: ${v.join(', ')})`,v.filter(x=>x===WANT[sid]).length===1,v)}
  /* 4. the equations: every one on a slide balances in atoms and in charge; the products the page's; slide 15's spectators struck */
  const EQS=await page.evaluate(()=>Deck.slides.map(S=>({sid:S.id,eqs:window.__eqs(S.el)})));
  const EQ=[].concat(...EQS.map(s=>s.eqs.map(e=>Object.assign({sid:s.sid},e))));
  ok(`every equation on the slides balances in atoms and in charge (${EQ.length})`,EQ.length===11&&EQ.every(e=>balance(e.t).ok),EQ.filter(e=>!balance(e.t).ok).concat([{n:EQ.length,all:EQ.map(e=>e.sid+': '+e.t)}]));
  const sameEq=(x,y)=>{const sd=e=>e.split(/\s*→\s*/).map(t=>t.split(/\s+\+\s+/).map(asc).sort().join('|'));try{return eq(sd(x),sd(y))}catch(e){return false}};
  const pageEq=(a,b)=>{const k=a<b?a+'|'+b:b+'|'+a;return ((P.mix||{})[k]||{})};
  for(const [sid,a,b,how] of [['s10','AgNO3','KCl','equation'],['s15','AgNO3','KCl','net'],['s16','Sr(NO3)2','Na2SO4','net'],['s16','MgCl2','K3PO4','net'],['s17','KBr','AgNO3','equation']]){
    const p=pageEq(a,b)[how],e=EQ.filter(q=>q.sid===sid);ok(`${sid}: the ${how==='net'?'net ionic':'balanced'} equation for ${a} and ${b} is the page's own (${p})`,p&&e.some(q=>sameEq(q.t,p)),{page:p,deck:e.map(q=>q.t)})}
  ok('slide 22\'s sample answer: Fe³⁺(aq) + PO₄³⁻(aq) → FePO₄(s), the page\'s net ionic equation',(()=>{const p=pageEq('FeCl3','Na3PO4').net;return p&&of('s22')[5].text.includes('Fe³⁺(aq) + PO₄³⁻(aq) → FePO₄(s)')&&sameEq('Fe³⁺(aq) + PO₄³⁻(aq) → FePO₄(s)',p)})(),pageEq('FeCl3','Na3PO4').net);
  const ST15=await page.evaluate(()=>{const g=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim(),probe=c=>{const d=document.createElement('i');d.style.color=c;document.body.append(d);const v=getComputedStyle(d).color;d.remove();return v};
    return {ink:probe(g('--ink')),muted:probe(g('--muted')),sp:[...document.querySelectorAll('#s15 .sp[id]')].map(e=>({id:e.id,t:window.__txt(e,null,true)}))}});
  const k15=of('s15').findIndex(x=>x.strike.length);
  const SS=k15<0?null:await page.evaluate(k=>{Deck.go(14,k);return [...document.querySelectorAll('#s15 .sp.strike')].map(e=>{const c=getComputedStyle(e);return {id:e.id,line:c.textDecorationLine,th:c.textDecorationThickness,dc:c.textDecorationColor,color:c.color}})},k15);
  ok(`slide 15: from frame ${k15} the spectators K⁺ and NO₃⁻ are struck through on both sides of the complete ionic equation (4 species, the ions facts.js mixing names), and nothing else`,k15>0&&eq([...of('s15')[k15].strike].sort(),['s15-k1','s15-k2','s15-n1','s15-n2'])&&ST15.sp.filter(s=>/^s15-k/.test(s.id)).every(s=>s.t==='K⁺(aq)')&&ST15.sp.filter(s=>/^s15-n/.test(s.id)).every(s=>s.t==='NO₃⁻(aq)')
    &&eq(F.mixing(SALT.AgNO3,SALT.KCl).spectators.sort(),['K+','NO3-'])&&of('s15').slice(k15).filter(x=>x.strike.length).every(x=>x.strike.length===4),{k15,st:of('s15').map(x=>x.strike)});
  ok('slide 15: the strike is a 4 px --muted line, the struck text staying --ink',SS&&SS.length===4&&SS.every(s=>/line-through/.test(s.line)&&s.th==='4px'&&s.dc===ST15.muted&&s.color===ST15.ink),{SS,ink:ST15.ink,muted:ST15.muted});
  /* 5. the numbers: the printed values recompute; every number on every slide is on a NUM line that recomputes, or is not a quantity */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length}), and each you-do row gives the same answer unrounded`,F.ARITH.every(([,x,v])=>agrees(x,v))&&F.UNROUNDED.every(u=>u[1]),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  const FB=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,[...S.el.querySelectorAll('.opt[data-fb]')].map(o=>o.dataset.fb.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ').trim())])));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text).join(' | ')+' | '+FB[S.id].join(' | ')});
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid].includes(t),{sid,p});
  const NOTQ=[/\b\d:\d\d\b/g,/Question \d/g,/\b8\.5\.\d\b/g,/Lesson 8\.\d\b/g,/period [12]\b/g,/\b[123] fingers?\b/g,/Review: slides? \d+( to \d+)?(, \d+)*/g,/Table 4\.1/g,/\bgroup [12]\b/g,/2012 report/g,/· [0-9]+ s\b/g,/words? [1-8] and [1-8]/g];
  const STEP={s13:/(^|\| | )[1-5] (?=[A-Z])/g,s19:/(^|[|\s])[1-3]\.(?=\s)/g};
  const left={};ns.forEach(S=>{let t=ST[S.id];F.NUM.filter(n=>n[0]===S.id).sort((a,b)=>b[1].length-a[1].length).forEach(n=>{t=t.split(n[1]).join(' ')});NOTQ.concat(STEP[S.id]||[]).forEach(re=>{t=t.replace(re,' ')});
    const m=[...t.matchAll(/.{0,40}\d.{0,40}/g)].map(x=>x[0]);if(m.length)left[S.id]=m});
  if(process.env.DUMP){for(const S of ns)console.log('== '+S.id+'\n'+ST[S.id]+'\n-- left: '+JSON.stringify(left[S.id]||[]))}
  ok('every number on every slide (text and feedback) is on a line that recomputes, or is a timer, a step, a question number, an objective code or a slide list',!Object.keys(left).length,left);
  /* the page's own sentences behind the slides (unit8/lesson-8-5.html) */
  const SAYS=[['Table salt','The water pulls its Na⁺ and Cl⁻ ions apart'],['the cutoff','is a cutoff, not zero'],['silver chloride per liter','About 0.002 g of silver chloride dissolves in a liter of water at 25 °C'],
    ['calcium sulfate per liter','About 2.1 g of it dissolves per liter at 25 °C'],['sodium chloride','100 g of water holds about 36 g of sodium chloride'],['San Antonio','198 to 316 mg/L'],['the USGS','very hard'],
    ['the pull','the pull between the ions tends to win over the pull of the water'],['the trade','the cations trade partners'],['no reaction','All four ions stay dissolved'],['spectators','They are spectator ions'],
    ['the net ionic equation','It shows only what changes'],['balance','must balance in atoms and in charge'],['the most','is the most that can form'],['lead(II) iodide','bright yellow'],['the molar mass of CaCO₃','100.09 g/mol']];
  for(const [n,t] of SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t),t);
  const W5=['soluble','insoluble','solubility rules','precipitate','double-replacement reaction','spectator ion','net ionic equation','hard water'];
  for(const en of W5){const g=(P.gloss||{})[en];ok(`slide 5: ${en}, ${g&&g[1]||'(no cognate)'}, as the page's glossary`,g&&ST.s05.includes(en)&&(!g[1]||ST.s05.includes(g[1])),g)}
  const HN=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,S.el.querySelector('.notes').textContent+' '+S.frames.map(f=>f.note||'').join(' ')])));
  ok('the two other words of the page\'s vocabulary are said where they come up: precipitation reaction (slide 10), complete ionic equation (slide 15), with their cognates',['precipitation reaction','complete ionic equation'].every(w=>P.vocab.includes(w))&&
    HN.s10.includes('precipitation reaction (reacción de precipitación)')&&HN.s15.includes('complete ionic equation (ecuación iónica completa)')&&P.gloss['precipitation reaction'][1]==='reacción de precipitación'&&P.gloss['complete ionic equation'][1]==='ecuación iónica completa');
  /* 6. words that belong to later lessons or to the Honors box only, and marks the student text never uses */
  const later=/molarit|\bmolar(?! mass)\b|K_?sp|solubility product|equilibri|⇌|\brate\b|solubility curve|saturat|\bdilut/i;
  const wb=FR.filter(x=>x.sid!=='s26'&&later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later lesson and no Honors fact on any slide or canvas (slide 26 names Lesson 8.6)',!wb.length,wb);
  const mk=FR.filter(x=>/…|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  const sd=FR.filter(x=>x.sid==='s18'&&/double[- ]replacement/i.test(all(x))&&!/not a double-replacement|not from mixing|does not come from mixing/i.test(all(x))).map(x=>x.f);
  ok('scale is never drawn or called a double replacement (slide 18)',!sd.length&&!of('s18').some(x=>/double[- ]replacement reaction\./.test(x.text)),sd);
  /* the cue chip: on slides 10, 11, 12, 14 and 21 only (the plan's preamble) */
  const CUE=await page.evaluate(()=>Deck.slides.filter(S=>[...S.el.querySelectorAll('.tcue')].some(e=>e.textContent.replace(/\s+/g,' ').trim()==='Use Table 4.1')).map(S=>S.id));
  ok('the cue chip "Use Table 4.1" stands on slides 10, 11, 12, 14 and 21, and on no other',eq(CUE,['s10','s11','s12','s14','s21']),CUE);
  const CUEV=[['s10',2],['s10',8],['s11',1],['s11',5],['s12',2],['s12',6],['s14',1],['s21',0]].filter(([sid,f])=>!of(sid)[f].text.includes('Use Table 4.1'));
  ok('the cue chip shows with each prediction and check it serves on slides 10 to 12, the warm-up and checkpoint 1',!CUEV.length,CUEV);
  /* 7. predictions: [slide, the question, words of the outcome]: asked before the outcome shows, and no cue names it while it is open */
  const PRED=[['s02','Who may ride? Who must wait?',/Two may ride|\| may ride( \||$)|\| must wait( \||$)/],['s03','Where could they have come from?',/hard water|ions dissolved/i],['s06','Which solids will dissolve?',/stay at the bottom|dissolves\. The other/],
    ['s07','Does K₃PO₄ dissolve?',/so it dissolves/],['s08','Does PbSO₄?',/PbSO₄ is insoluble/],['s09','Which of the four dissolve?',/: soluble\.|: insoluble\./],['s10','What will you see?',/white solid/],
    ['s11','Will a solid form this time?',/No solid forms|still dissolved/],['s12','Which wells will stay clear?',/stay clear|4 clear/],['s15','Which ions are the same on both sides?',/unchanged/],
    ['s17','More than 2.00 g of solid, or less?',/3\.16 g|More grams of solid/],['s18','What will the soap ions do?',/soap scum|A solid forms/]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex((x,i)=>i>k&&out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o}), and nothing of it shows before`,k>=0&&o>k&&!A.slice(0,k+1).some(x=>out.test(all(x).replace(q,''))),{k,o,before:A.slice(0,k+1).filter(x=>out.test(all(x).replace(q,''))).map(x=>x.f)});
    ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 8. the checks */
  const KEY={s06:'c',s07:'b',s08:'a',s09:'c',s10:'a',s11:'c',s12:'b',s15:'b',s16:'c',s17:'a',s18:'b'},SIDE={s07:1,s08:1,s09:1};
  ok(`${REG.checks} slides carry a check: ${Object.keys(KEY).join(', ')}`,eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>x.check)&&of(id).some(x=>x.ans)),Object.keys(KEY))&&Object.keys(KEY).length===REG.checks);
  for(const [sid,k] of Object.entries(KEY)){const A=of(sid),q=A.findIndex(x=>x.check&&!x.ans),a=A.findIndex(x=>x.ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,t:window.__txt(o.querySelector('span'),null,true),fb:(o.dataset.fb||'').replace(/<[^>]+>/g,'')})),sid);
    const alone=x=>(SIDE[sid]?nb(x.outside)===nb(x.tbl):!x.outside)&&!x.hosts.some(h=>h.shown);
    ok(`${sid}: the check ${SIDE[sid]?'stands under Table 4.1\'s kept rows, no other text':'stands alone (no animation, no other text)'}, then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(alone)&&!A.slice(0,a).some(x=>x.marked.length),{q,a,o:A[q]&&A[q].outside});
    ok(`${sid}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===sid+'-'+k&&eq(A[a].marked,[sid+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14))&&/^Right\./.test(O.find(o=>o.ok==='1').fb),O);
    const it=ITEM[sid],want=SHEETR[it],r=O.find(o=>o.ok==='1');
    ok(`${sid}: the right option is the lesson sheet's for ${it} ("${want}"), or a tightening of it; the notes name ${it}`,want&&r&&(norm(r.t)===norm(want)||subseq(r.t,want))&&HN[sid].includes(it),{deck:r&&r.t,sheet:want})}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=Object.values(KEY),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  ok('slide 16\'s check: two Ag⁺ (+1 each) balance one CrO₄²⁻ (−2) in Ag₂CrO₄, as facts.js formula gives it',F.formula('Ag+','CrO42-')==='Ag2CrO4'&&balance('2Ag⁺(aq) + CrO₄²⁻(aq) → Ag₂CrO₄(s)').ok);
  ok('slide 18\'s check: 170 mg/L is "hard" on the USGS classes (121 to 180)',F.hclass(170)==='hard'&&F.hclass(60)==='soft'&&F.hclass(120)==='moderately hard'&&F.hclass(181)==='very hard');
  ok('slide 3\'s San Antonio range (198 to 316 mg/L) is very hard on the USGS classes',F.hclass(198)==='very hard'&&F.hclass(316)==='very hard');
  /* Predict now (slide 4) and its three answers (slide 24): the page's anticipation statements ag1, ag3 and ag5 */
  [['No. Many barely dissolve.','B',0,0,0],['Not always','C',1,2,1],['A solid made from the soap itself','A',2,4,0]].forEach(([t,l,k,g,v])=>ok(`Predict now question ${k+1} (the page's ag${g+1}, "${P.ag[g][0]}", ${v?'true':'false'}): slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it`,
    of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t)&&P.ag[g][1]===v,{a:of('s04')[k].text,b:of('s24')[k].text}));
  ok('slide 4 marks nothing; its options only highlight (pick mode)',of('s04').every(x=>!x.marked.length)&&await page.evaluate(()=>[...document.querySelectorAll('#s04 .check')].every(c=>c.dataset.mode==='pick')));
  /* 9. notes, timers, Honors, safety */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer);
  ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23 (slide 20\'s routine); 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240'].concat(...['s21','s22','s23'].map(s=>[30,60,90].map(t=>s+':'+t)),['s24:180'])),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&eq(REG.periods,[[1,13],[14,26]]));
  ok('the Honors box is in slide 17\'s notes only, marked notes only; slide 1 points to it',/Honors, notes only, never assessed/.test(HN.s17)&&HN.s17.includes('K_sp = [Ag⁺][Cl⁻]')&&HN.s17.includes('1.6 × 10⁻¹⁰')&&Object.entries(HN).filter(([k,v])=>k!=='s17'&&/\[Ag⁺\]|10⁻¹⁰|4s³/.test(v)).length===0&&/slide 17's notes only/.test(HN.s01));
  ok('the safety lines: silver nitrate (PubChem) on slides 1 and 10; barium and lead only in simulations and data (slides 1, 10, 12); nothing tasted',['s01','s10'].every(s=>HN[s].includes('Concentrated silver nitrate irritates and discolors the skin'))&&['s01','s10','s12'].every(s=>HN[s].includes('Barium and lead compounds appear in this course only in simulations and data'))&&HN.s01.includes('Nothing in the laboratory is tasted'));
  ok('the reading items said in notes: u85-r2 and r3 (slide 7), r4 (9), r6 (11, 21), r7 (15), r8 (16), r9 (23), r10 (17, 19), r11 (18)',
    HN.s07.includes('u85-r2')&&HN.s07.includes('u85-r3')&&HN.s09.includes('u85-r4')&&HN.s11.includes('u85-r6')&&HN.s21.includes('u85-r6')&&HN.s15.includes('u85-r7')&&HN.s16.includes('u85-r8')&&HN.s23.includes('u85-r9')&&HN.s17.includes('u85-r10')&&HN.s19.includes('u85-r10')&&HN.s18.includes('u85-r11'),'');
  ok('the blueprint\'s five misconceptions are each named in the notes where they are met',[1,2,3,4,5].every(n=>Object.values(HN).some(v=>v.includes('Misconception '+n+' (the blueprint)'))));
  /* 10. contrast and hue of the code in this theme */
  const TK=['ink','slide','card','muted','cat','an','warm','temp','e','solvent','ppt','pbi2','accent'];
  const C=await page.evaluate(TK=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(TK.map(k=>[k,s.getPropertyValue('--'+k).trim().toLowerCase()]))},TK);
  const cr=(a,b)=>/^#[0-9a-f]{6}$/.test(C[a])&&/^#[0-9a-f]{6}$/.test(C[b])?F.contrast(C[a],C[b]):null;
  for(const [a,b,m] of [['ink','solvent',4.5],['ink','slide',4.5],['ink','card',4.5],['muted','slide',4.5],['muted','card',4.5],['warm','slide',4.5],['temp','slide',4.5],['e','slide',4.5],['accent','slide',4.5],['warm','card',4.5],['temp','card',4.5],['e','card',4.5],
    ['slide','warm',4.5],['slide','temp',4.5],['slide','e',4.5],['slide','accent',4.5]]){const r=cr(a,b);ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m} or more`,r>=m,C)}
  for(const k of ['ppt','pbi2']){const f=cr(k,'solvent'),e=cr('ink',k),s=cr(k,'card');ok(`${theme}: a solid's fill --${k} keeps its boundary: against the water ${f&&f.toFixed(2)}, its --ink edge ${e&&e.toFixed(2)}, against the card ${s&&s.toFixed(2)}; 3 or more for the fill or the edge`,(f>=3||e>=3)&&(s>=3||e>=3),C)}
  const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let H=0;if(d){H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(H<0)H+=360}return H};
  ok(`${theme}: --pbi2 is #e8c21a, the page's yellow, in both themes (the plan's section 3)`,C.pbi2==='#e8c21a',C.pbi2);
  const EL=(m=>m?Function('return '+m[1])():null)(fs.readFileSync(process.env.DECK,'utf8').match(/const EL=(\{[^}]*\});/));
  ok(`--ppt (${C.ppt}) is distinct from the page's silver EL.Ag (${EL&&EL.Ag}): ΔE76 ${EL&&F.de76(C.ppt,EL.Ag).toFixed(1)}, ΔE00 ${EL&&F.de00(C.ppt,EL.Ag).toFixed(1)}, both 15 or more`,EL&&EL.Ag==='#a9b0ba'&&F.de76(C.ppt,EL.Ag)>=15&&F.de00(C.ppt,EL.Ag)>=15,EL);
  {const x=EL?Math.abs(hue(EL.K)-hue(EL.Na)):0,d=Math.min(x,360-x);ok(`EL.K (${EL&&EL.K}) is ${d.toFixed(0)}° of hue from EL.Na (#9b5ce0), 30° or more; EL.N (${EL&&EL.N}) a CPK blue`,EL&&EL.Na==='#9b5ce0'&&d>=30&&hue(EL.N)>=200&&hue(EL.N)<=250,EL)}
  {const sat=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return Math.max(...v)-Math.min(...v)};ok(`${theme}: --ppt is a neutral gray (channels within 6 of each other), no hue of the code`,sat(C.ppt)<=6,C.ppt)}
  ok('no console errors',!errors.length,errors);
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
