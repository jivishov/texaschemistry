// Lesson 6.5: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-65, from the rules and the reading itself (unit6/reading-6-5.html): formulas and equations parsed here (6.2's parser, copied
// from 6.4's facts); the atomic masses read from the reading's element table (const DATA: H 1.008, C 12.011, O 15.999, Mg 24.305,
// Cl 35.45 as the table prints them), each molar mass summed here in units of 0.0001 and printed by the reading's display rule (an
// element alone as the table prints it; a compound or a diatomic element to two decimals, half away from zero); the reading's 6.5
// constants read from its 6.5 section (FL: the four flasks' magnesium in grams and particles, HCL 12 units, PER 0.0100 mol a particle,
// VM 24.5 L/mol; SIZE and PARTS of the particle drawing; EQS, the calculator's four cases); the limiting reactant, the product, the
// excess and the gas volume worked here from the rules (amount = mass ÷ molar mass; batches = amount ÷ coefficient; the smaller
// batches runs out first; product and excess through the mole ratio; volume = moles × 24.5 L/mol at 25 °C and 1 atm), every printed
// value rounded here on its decimal digits (half away from zero) and compared with the value the lesson sheet prints; the particle
// model counted here (batches = the smaller of Mg ÷ 1 and HCl ÷ 2, units whole); every cancelled unit found here by pairing a
// denominator unit with a numerator unit. motionRun samples the batches' regroups at 60 Hz (6.4's, copied, with the discs recorded
// from the batches painter's hook window.__bpaint instead of Deck.spheres).
const fs=require('fs'),path=require('path');
/* ---------- formulas and equations (6.2's parser, copied) ---------- */
const SUB='₀₁₂₃₄₅₆₇₈₉',uni=f=>f.replace(/\d/g,d=>SUB[d]);
/* a formula with brackets: {element: count} in order of first appearance */
function parse(f){let i=0;const rd=()=>{const m={},add=(s,n)=>{m[s]=(m[s]||0)+n};
    while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;const inner=rd();i++;let d='';while(/\d/.test(f[i]||''))d+=f[i++];const k=d?+d:1;for(const s in inner)add(s,inner[s]*k)}
      else{let s=f[i++];while(/[a-z]/.test(f[i]||''))s+=f[i++];let d='';while(/\d/.test(f[i]||''))d+=f[i++];add(s,d?+d:1)}}return m};return rd()}
/* an equation "2H2 + O2 -> 2H2O": terms {c, f} on each side */
const term=t=>{const m=/^(\d*)(.*)$/.exec(t.trim());return {c:m[1]?+m[1]:1,f:m[2]}};
const eqParse=s=>{const [l,r]=s.split('->');return {L:l.split(' + ').map(term),R:r.split(' + ').map(term)}};
/* the equation as the page prints it: subscripts, coefficients over 1, "→" */
const eqText=eq=>{const E=eqParse(eq),one=t=>(t.c>1?t.c:'')+uni(t.f);return E.L.map(one).join(' + ')+' → '+E.R.map(one).join(' + ')};
const coefOf=(eq,f)=>{const E=eqParse(eq),t=E.L.concat(E.R).find(x=>x.f===f);if(!t)throw new Error(f+' not in '+eq);return t.c};
const countSide=T=>{const m={};T.forEach(t=>Object.entries(parse(t.f)).forEach(([s,n])=>{m[s]=(m[s]||0)+t.c*n}));return m};
const balanced=eq=>{const E=eqParse(eq),a=countSide(E.L),b=countSide(E.R);return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k])};

/* ---------- the reading's data, read from unit6/reading-6-5.html itself ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-5.html'),'utf8');
const DATA=JSON.parse((/\nconst DATA=(\[[^\n]*\]);\r?\n/.exec(READ)||[])[1]||'[]');
const AMASS=Object.fromEntries(DATA.filter(e=>e.mass).map(e=>[e.s,e.mass]));
if(AMASS.H!=='1.008'||AMASS.C!=='12.011'||AMASS.O!=='15.999'||AMASS.Mg!=='24.305'||AMASS.Cl!=='35.45')throw new Error('reading: the element table '+JSON.stringify([AMASS.H,AMASS.C,AMASS.O,AMASS.Mg,AMASS.Cl]));
const AT65=READ.indexOf('Lesson 6.5 simulations');if(AT65<0)throw new Error('reading: no 6.5 section');
const R65=READ.slice(AT65);
const FLM=/\nconst FL=(\[[^\n]*?\]),HCL=(\d+),PER=([\d.]+),VM=([\d.]+);/.exec(R65);if(!FLM)throw new Error('reading: the flasks constants');
const FL=new Function('return '+FLM[1])(),HCL=+FLM[2],PER=FLM[3],VM=FLM[4];
const SIZEM=/\nconst SIZE=(\{[^\n]*?\});/.exec(R65),PARTSM=/\nconst PARTS=(\{[^\n]*?\});/.exec(R65);if(!SIZEM||!PARTSM)throw new Error('reading: SIZE or PARTS');
const SIZE=new Function('return '+SIZEM[1])(),PARTS=new Function('return '+PARTSM[1])();
const cut=(a,b)=>{const i=R65.indexOf('\n'+a)+1,j=R65.indexOf(b,i);if(i<1||j<0)throw new Error('reading: '+a);return R65.slice(i,j+b.length)};
const EQS=new Function(cut('const EQS=[','];')+'\nreturn EQS;')();
if(FL.map(f=>f.g).join()!=='0.486,0.972,1.94,2.92'||FL.map(f=>f.mg).join()!=='2,4,8,12'||HCL!==12||VM!=='24.5'||(PER!=='0.0100'&&+PER!==0.01))throw new Error('reading: flasks '+JSON.stringify({FL,HCL,PER,VM}));
const MGEQ=EQS[0].eq,H2EQ=EQS[1].eq,CH4EQ=EQS[2].eq,MGOEQ=EQS[3].eq;   // the reading's four equations
if(MGEQ!=='Mg + 2HCl -> MgCl2 + H2'||H2EQ!=='2H2 + O2 -> 2H2O'||CH4EQ!=='CH4 + 2O2 -> CO2 + 2H2O'||MGOEQ!=='2Mg + O2 -> 2MgO'||![MGEQ,H2EQ,CH4EQ,MGOEQ].every(balanced))throw new Error('reading: EQS');
const HCLG=String(EQS[0].g.HCl).replace(/^(\d\.\d\d)$/,'$1');   // 4.38 g HCl in every flask (the reading's flask 2 case)
if(HCLG!=='4.38')throw new Error('reading: HCl '+HCLG);
const COND='25 °C and 1 atm';

/* ---------- decimal arithmetic on printed digits (6.4's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;return o.replace(/^0+(?=\d)/,'')}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(+r))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s);return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
const toU=s=>{const [a,b='']=String(s).split('.');return +(a+(b+'0000').slice(0,4))};
const mmU=f=>Object.entries(parse(f)).reduce((u,[e,n])=>{if(!AMASS[e])throw new Error('no mass for '+e);return u+n*toU(AMASS[e])},0);
const uText=(u,dp)=>{const q=Math.pow(10,4-dp);let r=Math.floor(u/q);if(2*(u-r*q)>=q)r++;const s=String(r).padStart(dp+1,'0');return dp?s.slice(0,s.length-dp)+'.'+s.slice(s.length-dp):s};
const mmText=f=>{const c=parse(f),k=Object.keys(c);return k.length===1&&c[k[0]]===1?AMASS[k[0]]:uText(mmU(f),2)};
/* a printed value v agrees with a computed x when x rounded to v's significant figures is v */
const agrees=(x,v)=>sigRound(x,sigOf(v))===String(v);

/* ---------- the limiting reactant, the product, the excess (from the rules) ---------- */
/* amounts in moles {f: mol}: batches = amount ÷ coefficient; the smallest runs out first (equal to 1 part in 10⁹: a tie); every
   reactant uses batches × its coefficient; every product makes batches × its coefficient */
function limit(eq,mol){const E=eqParse(eq),R=E.L.filter(t=>mol[t.f]!=null),per={};R.forEach(t=>per[t.f]=mol[t.f]/t.c);const mn=Math.min(...R.map(t=>per[t.f]));
  const lim=R.filter(t=>Math.abs(per[t.f]-mn)<=mn*1e-9).map(t=>t.f),used={},left={},made={};R.forEach(t=>{used[t.f]=mn*t.c;left[t.f]=lim.includes(t.f)?0:mol[t.f]-mn*t.c});
  E.R.forEach(t=>made[t.f]=mn*t.c);return {per,lim,tie:lim.length>1,batches:mn,used,left,made}}
const limitMass=(eq,g)=>{const mol={};Object.keys(g).forEach(f=>mol[f]=+g[f]/+mmText(f));return Object.assign(limit(eq,mol),{mol})};

/* ---------- the values the lesson sheet prints (workshop/lessons/6-5.md; brief A1), each recomputed below ---------- */
const PRINTED={mgMol:['0.0200','0.0400','0.0798','0.1201'],hclMol:'0.1201',h2Mol:['0.0200','0.0400','0.0601','0.0601'],vol:['0.490','0.980','1.47','1.47'],
  fl2:{Mg:['0.0400','0.0400'],HCl:['0.1201','0.0601'],lim:'Mg',need:'0.0800'},fc:{H2:['0.990','0.495'],O2:['0.3125','0.3125'],lim:'O2'},trap:{H2:['0.495','0.248'],O2:['0.1875','0.1875'],lim:'O2'},
  fl4:{Mg:['0.1201','0.1201'],HCl:['0.1201','0.0601'],lim:'HCl'},eq:{Mg:['0.100','0.100'],HCl:['0.100','0.0500'],lim:'HCl'},burn:{CH4:['0.499','0.499'],O2:['0.500','0.250'],lim:'O2'},
  h2:{na:'0.1201',nb:'0.06007',gb:'0.121'},wrong:'0.243',wat:{na:'0.3125',nb:'0.625',gb:'11.3'},co2:{n:'0.250',g:'11.0'},ch4:{n:'0.250',g:'4.01',left:'3.99'},
  ex:{react:'0.0601',left:'0.0600',g:'1.46'},mgo:{n:'0.0200',g:'0.806'},meth:{na:'0.500',nb:'0.250',gb:'4.01',left:'5.99'}};
/* the givens of each case (plan sections 4 and 5, the lesson sheet) */
const GIV={fl2:{eq:MGEQ,g:{Mg:'0.972',HCl:HCLG}},fc:{eq:H2EQ,g:{H2:'2.00',O2:'10.0'}},trap:{eq:H2EQ,g:{H2:'1.00',O2:'6.00'}},fl4:{eq:MGEQ,g:{Mg:'2.92',HCl:HCLG}},
  eq:{eq:MGEQ,n:{Mg:'0.100',HCl:'0.100'}},burn:{eq:CH4EQ,g:{CH4:'8.00',O2:'16.0'}},meth:{eq:CH4EQ,g:{CH4:'10.0',O2:'16.0'}},mgo:{eq:MGOEQ,g:{Mg:'0.486',O2:'0.500'}}};
/* each case worked: amount, batches, the limiting reactant; printed by the lesson sheet's figures */
const CASE={};Object.entries(GIV).forEach(([k,c])=>{const mol={};if(c.g)Object.keys(c.g).forEach(f=>mol[f]=+c.g[f]/+mmText(f));else Object.keys(c.n).forEach(f=>mol[f]=+c.n[f]);
  CASE[k]=Object.assign({k,eq:c.eq,given:c.g||c.n,moles:!c.g,mol},limit(c.eq,mol))});

/* ---------- the four flasks: 4.38 g HCl and 0.486, 0.972, 1.94, 2.92 g Mg; hydrogen and its volume at 25 °C and 1 atm ---------- */
const NHCL=+HCLG/+mmText('HCl');
const FLASK=FL.map((f,i)=>{const nMg=+f.g/+AMASS.Mg,L=limit(MGEQ,{Mg:nMg,HCl:NHCL});return {flask:i+1,g:f.g,nMg,lim:L.made.H2,used:L.lim[0],mgLeft:L.left.Mg,hclLeft:L.left.HCl,V:L.made.H2*+VM}});
const H2MAX=Math.max(...FLASK.map(f=>f.lim));
/* the reaction clock of each stage: start 0, b2 a third, b4 two thirds, b6 and after the end (plan section 4: flask 1 stops at b2, flask
   2 at b4, flasks 3 and 4 at b6) */
const FCLOCK={start:0,b2:1/3,b4:2/3,b6:1,left:1,vol:1},FSTOP={start:[],b2:[1],b4:[1,2],b6:[1,2,3,4],left:[1,2,3,4],vol:[1,2,3,4]};

/* ---------- the particle model: 1 particle = 0.0100 mol; a batch is 1 Mg + 2 HCl → 1 MgCl₂ + 1 H₂ ---------- */
const PSCENE={f4:{Mg:FL[3].mg,HCl:HCL},r3:{Mg:5,HCl:12},s7:{Mg:6,HCl:8}};   // flask 4; u65-r3; u65-s7
const pBatches=s=>Math.min(Math.floor(s.Mg/coefOf(MGEQ,'Mg')),Math.floor(s.HCl/coefOf(MGEQ,'HCl')));
const PSTAGE={'f4/start':['f4',0],'f4/b1':['f4',1],'f4/b6':['f4',pBatches(PSCENE.f4)],'f4/tally':['f4',pBatches(PSCENE.f4)],'r3/start':['r3',0],'r3/end':['r3',pBatches(PSCENE.r3)],
  's7/ask':['s7',0],'s7/end':['s7',pBatches(PSCENE.s7)]};
const PPLAY={'f4/b1':'f4/start','f4/b6':'f4/b1','r3/end':'r3/start','s7/end':'s7/ask'};
/* the atoms' particles at a key where n batches are done: a reactant's unit (Mg rc; HCl rc: H rc and Cl rc), or its product */
function particlesOf(m,n){const part={};m.atoms.forEach(a=>{part[a.id]=a.el==='Mg'?a.id:'HCl'+a.id.replace(/^(H|Cl)/,'')});
  (m.prods||[]).slice(0,n).forEach((p,b)=>{p.MgCl2.forEach(id=>part[id]='MgCl2#'+b);p.H2.forEach(id=>part[id]='H2#'+b)});return part}
/* the smallest gap between two particles (disc edge to disc edge, the outline's outer edge) */
function pGap(m,n){const part=particlesOf(m,n),R=a=>m.sizes[a.el]/2+m.outline/2,A=m.atoms;let min=Infinity,who='';
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){if(part[A[i].id]===part[A[j].id])continue;const d=Math.hypot(A[i].at[0]-A[j].at[0],A[i].at[1]-A[j].at[1])-R(A[i])-R(A[j]);if(d<min){min=d;who=A[i].id+'/'+A[j].id}}
  return {min:Math.round(min*10)/10,who}}
/* no disc covers another disc's symbol: each symbol's box (its measured width W[el] at 36 px, the font's em box 36 px tall, centred 1 px
   below the disc's centre) against every other disc: the closest distance from that disc's centre to the box, less its outer radius */
function symCover(m,W){const A=m.atoms,R=a=>m.sizes[a.el]/2+m.outline/2;let min=Infinity,who='';
  A.forEach((a,i)=>{const w=W[a.el]/2,x0=a.at[0]-w,x1=a.at[0]+w,y0=a.at[1]+1-18,y1=a.at[1]+1+18;
    A.forEach((b,j)=>{if(i===j)return;const dx=Math.max(x0-b.at[0],0,b.at[0]-x1),dy=Math.max(y0-b.at[1],0,b.at[1]-y1),d=Math.hypot(dx,dy)-R(b);if(d<min){min=d;who=a.id+' under '+b.id}})});
  return {min:Math.round(min*10)/10,who}}

/* ---------- motion (6.4's, copied; the discs recorded from window.__bpaint) ---------- */
async function motionRun(browser,deck,jobs,o){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:o&&o.reduced?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.clock.install({time:0});await page.goto('file://'+deck);
  await page.clock.pauseAt(await page.evaluate(()=>Date.now())+500);await page.clock.runFor(1500);
  await page.evaluate(()=>{window.__bpaint=function(host,D2){const r=window.__rec;if(r&&host.querySelector('canvas')===r.cv){const t=performance.now(),L=r.frames[r.frames.length-1];
    const xy=D2.map(q=>[q[0],q[1],q[2]]);if(L&&L.paint===r.paint)L.P=L.P.concat(xy);else r.frames.push({t,paint:r.paint,P:xy})}}});
  const out=[];
  for(const j of jobs){const host=await page.evaluate(j.prep);await page.clock.runFor(600);
    await page.evaluate(host=>{const cv=document.getElementById(host).querySelector('canvas'),c=cv.getContext('2d');window.__rec={cv,frames:[],paint:0};
      if(!c.__wrapped){const o=c.clearRect;c.clearRect=function(){if(window.__rec&&window.__rec.cv===cv)window.__rec.paint++;return o.apply(this,arguments)};c.__wrapped=1}window.__t0=performance.now();Deck.sims[host].redraw()},host);
    await page.evaluate(j.press);await page.clock.runFor(j.ms);
    const r=await page.evaluate(()=>{const o={t0:window.__t0,frames:window.__rec.frames};window.__rec=null;return o});
    const F=r.frames.map(f=>({t:f.t-r.t0,P:f.P})),st=motionStats(F),A=F[0],Z=F[F.length-1];st.overlap=overlapRule(F);if(j.keep)st.F=F;
    st.endsAt=A&&Z&&A.P.length===Z.P.length?Math.round(Math.max(...Z.P.map((p,i)=>Math.hypot(p[0]-A.P[i][0],p[1]-A.P[i][1])))*100)/100:null;
    out.push(Object.assign({name:j.name,meta:j.meta?await page.evaluate(j.meta):null},st))}
  await ctx.close();return {out,errors}}
function motionStats(F){const v=[],jumps=[];for(let k=1;k<F.length;k++){const dt=F[k].t-F[k-1].t;if(F[k].P.length!==F[k-1].P.length)continue;
    let d=0;F[k].P.forEach((p,i)=>{d=Math.max(d,Math.hypot(p[0]-F[k-1].P[i][0],p[1]-F[k-1].P[i][1]))});if(dt<=0){if(d>1e-4)jumps.push({t:F[k].t,d:Math.round(d*10)/10});continue}v.push({a:F[k-1].t,b:F[k].t,dt,d,v:d/dt*1000})}
  const snaps=v.filter((x,i)=>i&&x.d/x.dt*16>2*v[i-1].d/v[i-1].dt*16+3).map(x=>({t:Math.round(x.a),d:Math.round(x.d*10)/10}));
  const runs=[];let cur=null;v.forEach(x=>{if(x.d>1e-4){if(!cur)runs.push(cur={from:x.a,to:x.b,peak:0,first:x.v,last:x.v,path:0});cur.to=x.b;cur.peak=Math.max(cur.peak,x.v);cur.last=x.v;cur.path+=x.d}else cur=null});
  const dts=v.map(x=>x.dt).sort((a,b)=>a-b);
  return {jumps,snaps,frames:F.length,dt:dts.length?dts[dts.length>>1]:null,peak:Math.round(Math.max(0,...v.map(x=>x.v))*10)/10,maxStep:Math.round(Math.max(0,...v.map(x=>x.d))*10)/10,
    runs:runs.map(r=>({start:Math.round(r.from),ms:Math.round(r.to-r.from),peak:Math.round(r.peak*10)/10,first:Math.round(r.first*10)/10,last:Math.round(r.last*10)/10,path:Math.round(r.path*10)/10})),
    rests:runs.slice(1).map((r,i)=>Math.round(r.from-runs[i].to))}}
function overlapRule(F){const runs=[];let a=null;
  for(let k=1;k<F.length;k++){if(F[k].P.length!==F[k-1].P.length){a=null;continue}const d=Math.max(0,...F[k].P.map((p,i)=>Math.hypot(p[0]-F[k-1].P[i][0],p[1]-F[k-1].P[i][1])));
    if(d>1e-4){if(a==null)a=k-1}else if(a!=null){runs.push([a,k-1]);a=null}}if(a!=null)runs.push([a,F.length-1]);
  const out={worst:null,breaks:[],runs:[]};
  runs.forEach(([s,e])=>{const A=F[s].P,B=F[e].P,n=A.length;let w=-Infinity;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const ov=P=>P[i][2]+P[j][2]-Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]),m=Math.max(0,ov(A),ov(B));let pw=-Infinity,po=-Infinity,pt=0;
      for(let k=s;k<=e;k++){const o=ov(F[k].P),x=o-m;if(x>pw){pw=x;po=o;pt=F[k].t}}if(pw>w)w=pw;
      if(pw>1)out.breaks.push({pair:[i,j],t:Math.round(pt),overlap:Math.round(po*10)/10,keys:Math.round(m*10)/10,excess:Math.round(pw*10)/10})}
    out.runs.push({from:Math.round(F[s].t),to:Math.round(F[e].t),worst:Math.round(w*100)/100});out.worst=out.worst==null?w:Math.max(out.worst,w)});
  out.worst=out.worst==null?null:Math.round(out.worst*100)/100;return out}
function pressCheck(s){const bad=[];if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.snaps.length)bad.push('snaps '+JSON.stringify(s.snaps));
  s.runs.forEach((r,i)=>{if(!(r.ms>=1000-34))bad.push('run '+i+' moves '+r.ms+' ms');if(!(r.first<=20&&r.last<=20))bad.push('run '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
function motionCheck(s,M){const bad=[];if(!M||!M.segs)return ['no motion reported'];
  if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.runs.length!==M.segs.length)bad.push(s.runs.length+' runs of motion, '+M.segs.length+' segments');
  s.runs.forEach((r,i)=>{const g=M.segs[i];if(!(r.ms>=1000-34))bad.push('segment '+i+' moves '+r.ms+' ms');if(g&&Math.abs(r.ms-g.ms)>34)bad.push('segment '+i+' '+r.ms+' ms, scheduled '+g.ms);
    if(!(r.first<=20&&r.last<=20))bad.push('segment '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  M.segs.forEach((g,i)=>{if(!(g.ms>=1000))bad.push('scheduled segment '+i+' '+g.ms+' ms')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(M.segs.length>1&&M.rest!==300)bad.push('rest '+M.rest);
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
const ENTRY_AT=[0,50,100,200,400],ENTRY_TOL=.5;
function entryCheck(o){const F=(o.F||[]).filter(f=>f.P.length),Z=F[F.length-1],bad=[];if(!Z)return {bad:['no scene drawn in '+(o.F||[]).length+' paints'],samples:[]};
  const samples=ENTRY_AT.map(T=>{const fr=F.filter(f=>f.t<=T+.5).pop();if(!fr)return {t:T,drawn:false,dev:null};
    const dev=fr.P.length!==Z.P.length?Infinity:Math.max(...fr.P.map((q,i)=>Math.hypot(q[0]-Z.P[i][0],q[1]-Z.P[i][1])));return {t:T,paint:Math.round(fr.t),drawn:true,dev:Math.round(dev*100)/100}});
  samples.forEach(x=>{if(!x.drawn)bad.push(x.t+' ms: the scene is not drawn yet');else if(!(x.dev<=ENTRY_TOL))bad.push(x.t+' ms: a disc '+x.dev+' px from its place at the key')});
  if(o.runs.length)bad.push(o.runs.length+' run(s) of motion '+JSON.stringify(o.runs.map(r=>({start:r.start,ms:r.ms,path:r.path}))));
  return {bad,samples}}
/* a reported schedule: n segments key to key, each 1.0 s or more at 400 px/s or less, 0.3 s rests between */
function scheduleCheck(M,n){const bad=[];if(!M||!M.segs)return ['no schedule reported'];if(M.segs.length!==n)bad.push(M.segs.length+' segments, not '+n);let t=0;
  M.segs.forEach((g,i)=>{if(i)t+=M.rest;if(g.t0!==t)bad.push('segment '+i+' starts at '+g.t0);if(Math.abs(g.k1-g.k0)!==1)bad.push('segment '+i+' spans '+g.k0+' to '+g.k1);
    if(!(g.ms>=1000))bad.push('segment '+i+' '+g.ms+' ms');if(!(g.peak<=400&&g.peak>=g.path/g.ms*1000-.1))bad.push('segment '+i+' peak '+g.peak+' px/s, path '+g.path+' px in '+g.ms+' ms');t+=g.ms});
  if(n>1&&M.rest!==300)bad.push('rest '+M.rest);if(M.total!==t)bad.push('total '+M.total);return bad}
/* WCAG contrast of two #rrggbb colors */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (5.3's rule): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the panel
   is the first shape of the paint */
const PANEL65=`window.__panel65=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const U=s=>String(s).replace(/(\d+)/g,(d,x,i,str)=>/[A-Za-z)]/.test(str[i-1]||'')?d.replace(/\d/g,c=>SUB[c]):d);   // MgCl2 -> MgCl₂ in a unit or name
const has=(m,t)=>(m.texts||[]).includes(t);
const joined=m=>(m.texts||[]).join(' | ');
/* the words and marks no canvas may hold: an ellipsis, STP, 22.4, "molar volume", an ion or charge mark */
const NO_MARKS=/…|\bSTP\b|22\.4|molar volume|[⁺⁻]/i;

/* 1. sandwich: 2 bread + 1 cheese → 1 sandwich from 10 bread and 8 cheese; sandwiches = the smaller of 10 ÷ 2 and 8 ÷ 1 */
const SWB=10,SWC0=8,SWN=Math.min(Math.floor(SWB/2),SWC0),SWMADE={start:0,one:1,five:SWN,all:SWN};
const SWCHIPS={start:[],one:[],five:[SWN+' sandwiches',(SWC0-SWN)+' cheese left'],all:['bread: used up first',SWN+' sandwiches','cheese: left over']};
const sandwich=st=>['sandwich',st,m=>{const n=SWMADE[st],want={bread:SWB-2*n,cheese:SWC0-n,sandwiches:n},d=m.drawn||{},bad=[],P=d.pieces||[];
  if(!eq(m.counts,want))bad.push('counts '+JSON.stringify(m.counts));
  if(P.filter(p=>p.kind==='bread').length!==SWB||P.filter(p=>p.kind==='cheese').length!==SWC0)bad.push('pieces drawn '+P.length+' (every slice kept: 10 bread, 8 cheese)');
  if(d.sandwiches!==n)bad.push('sandwiches drawn '+d.sandwiches);if(!eq(d.labels,[want.bread+' bread',want.cheese+' cheese','Sandwiches']))bad.push('labels '+JSON.stringify(d.labels));
  if(!eq(d.chips,SWCHIPS[st]))bad.push('chips '+JSON.stringify(d.chips));if((want.bread===0)!==(d.empty==='bread'))bad.push('empty pile '+d.empty);
  if(!has(m,'2 bread + 1 cheese → 1 sandwich'))bad.push('no recipe line');
  const nums=[].concat(...(m.texts||[]).map(t=>t.match(/\d+(?:\.\d+)?/g)||[])),ok=new Set(['2','1',String(want.bread),String(want.cheese),String(n),String(SWC0-n)]);
  const odd=nums.filter(x=>!ok.has(x));if(odd.length)bad.push('numbers that are not counts '+odd.join(', '));
  if(d.k!==1)bad.push('not at rest: k '+d.k);
  return [`sandwich ${st}: ${want.bread} bread, ${want.cheese} cheese, ${n} sandwiches (the smaller of 10 ÷ 2 and 8 ÷ 1 is ${SWN}; bread runs out first), every slice drawn, chips ${JSON.stringify(SWCHIPS[st])}, ${want.bread?'no pile empty':'the bread pile empty'}, no number but a count`,!bad.length,bad]}];

/* 2. flasks */
const flasks=st=>['flasks',st,m=>{const p=FCLOCK[st],bad=[],F=m.flasks||[],D2=(m.drawn||{}).flasks||[];
  FLASK.forEach((f,i)=>{const q=F[i]||{},h2=Math.min(p*H2MAX,f.lim),V=h2*+VM,done=FSTOP[st].includes(f.flask);
    if(q.g!==f.g)bad.push('flask '+f.flask+' mass '+q.g);if(!agrees(f.nMg,PRINTED.mgMol[i])||q.mgShown!==PRINTED.mgMol[i])bad.push('flask '+f.flask+' Mg '+q.mgShown+' (facts '+sigRound(f.nMg,4)+')');
    if(!agrees(NHCL,PRINTED.hclMol)||sigRound(q.hclMol,4)!==PRINTED.hclMol)bad.push('HCl '+q.hclMol);
    if(!(Math.abs(q.h2-h2)<1e-9))bad.push('flask '+f.flask+' H2 '+q.h2+' (facts '+h2+')');if(!!q.done!==done)bad.push('flask '+f.flask+' done '+q.done);
    if(done&&q.usedUp!==f.used)bad.push('flask '+f.flask+' used up '+q.usedUp+' (facts '+f.used+')');
    if(done&&(!agrees(f.lim,PRINTED.h2Mol[i])||!agrees(f.V,PRINTED.vol[i])))bad.push('flask '+f.flask+' printed '+PRINTED.h2Mol[i]+' mol, '+PRINTED.vol[i]+' L (facts '+f.lim+', '+f.V+')');
    const dq=D2[i];if(dq&&!(Math.abs(dq.h2-h2)<1e-6))bad.push('flask '+f.flask+' drawn H2 '+dq.h2);
    if(dq&&!(Math.abs(dq.left-(f.nMg-h2))<1e-6))bad.push('flask '+f.flask+' drawn Mg left '+dq.left)});
  /* the balloons: radius ∝ the cube root of the volume (a flat balloon 30 px where that would be smaller) */
  const big=D2.reduce((a,q)=>q&&q.V>((a&&a.V)||0)?q:a,null);
  if(big&&big.V>0)D2.forEach((q,i)=>{const want=Math.max(30,big.r*Math.cbrt(q.V/big.V));if(!(Math.abs(q.r-want)<=.05))bad.push('balloon '+(i+1)+' r '+q.r+' (cube root rule '+want.toFixed(2)+')')});
  /* the ribbons: length ∝ the Mg left (one px per mol for every flask) */
  const K=D2.filter(q=>q.left>1e-9).map(q=>q.rib/q.left);if(K.length&&(Math.max(...K)-Math.min(...K))/Math.max(...K)>.002)bad.push('ribbon lengths not ∝ Mg left '+K.join(', '));
  D2.forEach((q,i)=>{if(q.left<=1e-9&&q.rib!==0)bad.push('flask '+(i+1)+' ribbon with no Mg left')});
  if(!has(m,HCLG+' g HCl in every flask'))bad.push('no header');
  if((m.texts||[]).some(t=>/\bmol\b/.test(t)))bad.push('an amount in moles printed: '+joined(m));
  if(st==='vol'){if(!eq(m.vols,PRINTED.vol.map(v=>v+' L'))||!eq((m.drawn||{}).vols,PRINTED.vol.map(v=>v+' L')))bad.push('volumes '+JSON.stringify((m.drawn||{}).vols));if(!has(m,'at '+COND))bad.push('no conditions')}
  if(st==='left'){const want=FLASK.map(f=>f.used==='Mg'?['Mg used up','HCl left over']:['HCl used up','Mg left over']);if(!eq((m.drawn||{}).chips,want))bad.push('chips '+JSON.stringify((m.drawn||{}).chips));
    const rings=FLASK.filter(f=>f.mgLeft>1e-9).map(f=>f.flask);if(!eq((m.drawn||{}).rings,rings))bad.push('rings '+JSON.stringify((m.drawn||{}).rings))}
  else if(((m.drawn||{}).chips||[]).length)bad.push('chips on '+st);
  return [`flasks ${st}: clock ${+p.toFixed(4)}; Mg ${PRINTED.mgMol.join(', ')} mol and HCl ${PRINTED.hclMol} mol (not printed); flasks ${FSTOP[st].join(', ')||'none'} stopped; H₂ ${FLASK.map(f=>sigRound(Math.min(p*H2MAX,f.lim)||1e-12,3)).join(', ')} mol; radii ∝ cube roots; ribbons ∝ Mg left${st==='left'?'; chips and the leftover ribbons ringed (flasks 3, 4)':''}${st==='vol'?'; '+PRINTED.vol.join(', ')+' L at '+COND:''}; no moles printed`,!bad.length,bad]}];

/* 3. batches */
const batches=st=>['batches',st,m=>{const [sc,n]=PSTAGE[st],S=PSCENE[sc],bad=[];
  const want={Mg:S.Mg-n,HCl:S.HCl-2*n,MgCl2:n,H2:n,batches:n};if(!eq(m.counts,want))bad.push('counts '+JSON.stringify(m.counts));
  if(!eq(m.start,S))bad.push('start '+JSON.stringify(m.start));
  const els={Mg:0,H:0,Cl:0};(m.atoms||[]).forEach(a=>els[a.el]++);if(!eq(els,{Mg:S.Mg,H:S.HCl,Cl:S.HCl}))bad.push('atoms '+JSON.stringify(els));
  if(new Set((m.atoms||[]).map(a=>a.id)).size!==(m.atoms||[]).length)bad.push('an atom repeated');
  if(sc==='f4'){const T={Mg:S.Mg,H:S.HCl,Cl:S.HCl};if(!eq(m.tally,T))bad.push('tally '+JSON.stringify(m.tally));
    const d=(m.drawn||{}).tally;if(!d||!eq(d.chips,['Mg '+T.Mg,'H '+T.H,'Cl '+T.Cl])||d.label!=='Atoms in the flask')bad.push('tally drawn '+JSON.stringify(d))}
  else if(m.tally)bad.push('a tally on '+sc);
  if(!!m.tallyRing!==(st==='f4/tally'))bad.push('ring '+m.tallyRing);
  /* the atom map: every product of a done batch is 1 Mg and 2 Cl (MgCl₂) and 2 H (H₂) of that batch's Mg and two HCl units; no atom
     lost, repeated or changed */
  const P=m.prods||[],ids=new Set((m.atoms||[]).map(a=>a.id)),seen=new Set(),el=id=>((m.atoms||[]).find(a=>a.id===id)||{}).el;
  if(P.length!==n)bad.push(P.length+' products');
  P.forEach(p=>{const all=p.MgCl2.concat(p.H2);all.forEach(id=>{if(!ids.has(id))bad.push('product atom '+id+' not in the flask');if(seen.has(id))bad.push('atom '+id+' in two products');seen.add(id)});
    if(!eq(p.MgCl2.map(el),['Cl','Mg','Cl'])||!eq(p.H2.map(el),['H','H']))bad.push('batch '+p.batch+' products '+JSON.stringify([p.MgCl2,p.H2]));
    const u=p.from.HCl.map(([h,c])=>[h.replace(/^H/,''),c.replace(/^Cl/,'')]);if(!u.every(([a,b])=>a===b))bad.push('batch '+p.batch+' HCl units split '+JSON.stringify(p.from.HCl));
    if(p.from.Mg!==p.MgCl2[1]||!eq(p.from.HCl.map(x=>x[1]).sort(),[p.MgCl2[0],p.MgCl2[2]].sort())||!eq(p.from.HCl.map(x=>x[0]).sort(),p.H2.slice().sort()))bad.push('batch '+p.batch+' atom map '+JSON.stringify(p))});
  /* sizes: the reading's order Mg > Cl > H, H 60 px; the bonded distances */
  const z=m.sizes||{};if(!(z.H===60&&z.Mg>z.Cl&&z.Cl>z.H))bad.push('sizes '+JSON.stringify(z));
  if(!(SIZE.Mg>SIZE.Cl&&SIZE.Cl>SIZE.H))bad.push('reading SIZE '+JSON.stringify(SIZE));
  /* every key: 12 px or more between particles */
  const gp=pGap(m,n);if(!(gp.min>=12-.05))bad.push('gap '+gp.min+' px ('+gp.who+')');
  /* the counter chip, the counts' labels; no batch count on a check subject */
  if(m.ask&&(n||has(m,'1 batch')||(m.texts||[]).some(t=>/batch/.test(t))))bad.push('the check subject shows batches');
  if(!has(m,'Reactants left')||!has(m,'Products made'))bad.push('no headers');
  if(n&&!has(m,(n===1?'1 batch':n+' batches')))bad.push('no counter chip "'+n+' batches"');
  if(m.play!==(PPLAY[st]||null))bad.push('play '+m.play);
  return [`batches ${st}: ${sc} from ${S.Mg} Mg and ${S.HCl} HCl, ${n} batch${n===1?'':'es'} done (the smaller of ${S.Mg} ÷ 1 and ${S.HCl} ÷ 2 is ${pBatches(S)}): Mg ${want.Mg}, HCl ${want.HCl}, MgCl₂ ${n}, H₂ ${n}; every product atom one of the reactants' (map checked), the tally ${sc==='f4'?'Mg 12, H 12, Cl 12':'off'}${st==='f4/tally'?' ringed':''}; discs ${z.Mg} / ${z.Cl} / ${z.H} px; smallest gap ${gp.min} px`,!bad.length,bad]}];

/* 4. limitBars */
const LBX={'fl2/given':['fl2',0],'fl2/mol':['fl2',1],'fl2/div':['fl2',2],'fl2/check':['fl2',2,'check'],'fc/given':['fc',0],'fc/mol':['fc',1,'part'],'fc/div':['fc',2],'trap/ask':['trap',0,'ask'],'trap/div':['trap',2],
  'fl4/given':['fl4',0],'fl4/mol':['fl4',1,'equal'],'fl4/div':['fl4',2],'eq/ask':['eq',1,'ask'],'eq/div':['eq',2],'burn/ask':['burn',0,'ask'],'burn/div':['burn',2],'sum':['fl2',2,'sum']};
const LBBADGE={fl2:'mg',fl4:'mg',eq:'mg',fc:'sim',trap:'sim',burn:'fuel'};
const limitBars=st=>['limitBars',st,m=>{const [k,step,flag]=LBX[st],C=CASE[k],W=PRINTED[k],bad=[],f=m.facts||{},R=Object.keys(C.mol);
  if(m.eq!==C.eq)bad.push('equation '+m.eq);if(m.lim!==C.lim[0]||C.lim[0]!==W.lim||C.tie)bad.push('limiting '+m.lim+' (facts '+C.lim.join()+')');
  R.forEach((r,i)=>{const v=(m.values||[])[i]||{};if(v.f!==r)bad.push('row '+i+' '+v.f);
    if(!C.moles&&v.M!==mmText(r))bad.push(r+' molar mass '+v.M+' (facts '+mmText(r)+')');
    if(!agrees(C.mol[r],W[r][0])||v.ns!==W[r][0]+' mol')bad.push(r+' amount '+v.ns+' (facts '+C.mol[r]+', printed '+W[r][0]+')');
    if(v.coef!==coefOf(C.eq,r))bad.push(r+' coefficient '+v.coef);
    if(!agrees(C.per[r],W[r][1])||v.ds!==W[r][1])bad.push(r+' batches '+v.ds+' (facts '+C.per[r]+', printed '+W[r][1]+')')});
  /* what the stage shows: "?" until its step; the bars once the division is on screen; nothing of the answer on a check subject */
  const cells=f.cells||[],T=m.texts||[];
  cells.forEach((c,i)=>{const r=R[i],amt=step>=1&&!(flag==='part'&&i===1);if(amt?c.n!==W[r][0]+' mol':c.n!=='?')bad.push(r+' amount cell '+c.n);
    if(step>=2?c.div!=='÷ '+coefOf(C.eq,r)+' = '+W[r][1]:c.div!=='?')bad.push(r+' division cell '+c.div);if(!C.moles&&c.g!==C.given[r]+' g')bad.push(r+' mass cell '+c.g)});
  const B=(f.bars||[]).find(b=>b.kind==='batch'),Mb=(f.bars||[]).find(b=>b.kind==='mass');
  if(step>=2){if(!B||!B.on)bad.push('no batch bars');else{const L=B.items.map(it=>it.len),li=R.indexOf(C.lim[0]);
      if(!(Math.abs(L[0]/L[1]-C.per[R[0]]/C.per[R[1]])<.002))bad.push('batch bars '+L.join(':')+' not ∝ '+C.per[R[0]]+':'+C.per[R[1]]);
      if(!(L[li]<L[1-li]))bad.push('the limiting bar is not the shorter');
      if(!B.items[li].outlined||B.items[1-li].outlined||B.items[li].word!=='runs out first'||B.items[1-li].word!=='left over')bad.push('marks '+JSON.stringify(B.items));
      B.items.forEach((it,i)=>{if(it.value!==W[R[i]][1])bad.push('bar value '+it.value)})}}
  else{if(B&&B.on)bad.push('batch bars before the division');if(T.some(t=>/runs out|left over/.test(t)))bad.push('an answer word before the division')}
  if(C.k==='fc'||C.k==='trap'){if(!Mb)bad.push('no mass bars');else{const L=Mb.items.map(it=>it.len);if(!(Math.abs(L[0]/L[1]-(+C.given[R[0]])/(+C.given[R[1]]))<.002))bad.push('mass bars '+L.join(':'))}}
  else if(Mb)bad.push('mass bars on '+C.k);
  if(flag==='ask'&&(T.some(t=>/runs out|left over|=/.test(t))||cells.some(c=>c.div!=='?')))bad.push('the check subject shows a division or an answer: '+T.join(' | '));
  if(flag==='check'){const need=C.mol.Mg*coefOf(C.eq,'HCl')/coefOf(C.eq,'Mg'),text='Check: '+W.Mg[0]+' mol Mg needs '+sigRound(need,3)+' mol HCl. There is '+W.HCl[0]+' mol, so HCl is left over.';
    if(!agrees(need,PRINTED.fl2.need)||m.check!==text||f.check!==text)bad.push('check line '+m.check)}
  if(flag==='sum'){if(!eq(f.heads,['Reactant','Mass','Molar mass','1. Moles','2. Batches'])||!T.includes('3. Compare'))bad.push('summary heads '+JSON.stringify(f.heads))}
  if(flag==='equal'&&!(W.Mg[0]===W.HCl[0]&&T.includes('equal')))bad.push('the equal-moles mark');
  const wantBadge=flag==='sum'?null:LBBADGE[k];if(m.badgeKind!==wantBadge)bad.push('badge kind '+m.badgeKind);
  if(m.nb===false&&wantBadge&&!T.some(t=>/^(Teacher|Fuels|Simulation)/.test(t)))bad.push('no badge drawn');
  return [`limitBars ${st}: ${eqText(C.eq)}; ${R.map(r=>r+' '+(C.moles?C.given[r]+' mol':C.given[r]+' g ÷ '+mmText(r)+' = '+W[r][0]+' mol')+' ÷ '+coefOf(C.eq,r)+' = '+W[r][1]).join('; ')}; ${C.lim[0]} runs out first (its bar the shorter, outlined); step ${step}${flag?' ('+flag+')':''}`,!bad.length,bad]}];

/* 5. stoichMap: every path from the rules */
function gpath(eq,a,g,b){const Ma=mmText(a),Mb=mmText(b),num=coefOf(eq,b),den=coefOf(eq,a),n1=+g/+Ma,n2=n1*num/den;return {eq,a,b,g,Ma,Mb,num,den,n1,n2,gB:n2*+Mb}}
const unitOf=s=>String(s).replace(/^[\d.]+\s*/,'').trim();
function cancel(given,factors){const N=[unitOf(given)],Dn=[];factors.forEach(f=>{if(f.slot)return;N.push(unitOf(f.num));Dn.push(unitOf(f.den))});
  const struck=[];Dn.forEach(d=>{const j=N.indexOf(d);if(j>=0){struck.push(d);N.splice(j,1)}else struck.push(null)});return {struck:struck.filter(Boolean),left:N,unpaired:struck.filter(x=>!x).length}}
const P_H2=gpath(MGEQ,'HCl',HCLG,'H2'),P_BAD=gpath(MGEQ,'Mg',FL[3].g,'H2'),P_WAT=gpath(H2EQ,'O2',GIV.fc.g.O2,'H2O'),P_METH=gpath(CH4EQ,'O2',GIV.meth.g.O2,'CH4');
const nO2burn=CASE.burn.mol.O2,nMgo=CASE.mgo.mol.Mg;
/* each stage: [the given, the factors as [num, den] (a mole ratio with the known on the bottom), the result, the values printed] */
const SMX=(()=>{const X={},gF=P=>[['1 mol '+P.a,P.Ma+' g '+P.a],[P.num+' mol '+P.b,P.den+' mol '+P.a],[P.Mb+' g '+P.b,'1 mol '+P.b]];
  const gg=(id,P,pr,o)=>['given','s1','s2','s3'].forEach((s,n)=>X[id+'/'+s]=Object.assign({kind:'g',P,given:P.g+' g '+P.a,F:gF(P).slice(0,n),res:n===3?pr.gb+' g '+P.b:null,
    check:[[P.n1,pr.na],[P.n2,pr.nb],[P.gB,pr.gb]],stations:[P.g+' g',n>=1?pr.na+' mol':'?',n>=2?pr.nb+' mol':'?',n>=3?pr.gb+' g':'?']},o));
  gg('h2',P_H2,PRINTED.h2,{badge:'mg',eq:MGEQ});gg('wat',P_WAT,PRINTED.wat,{badge:'sim',eq:H2EQ});
  X['h2/wrong']={kind:'wrong',P:P_BAD,given:P_BAD.g+' g Mg',F:gF(P_BAD),res:PRINTED.wrong+' g H2',check:[[P_BAD.gB,PRINTED.wrong]],badge:'mg',eq:MGEQ,struck:true};
  const mm=(id,eq,a,n,b,pr,o)=>{const r=coefOf(eq,b)/coefOf(eq,a),v=+n*r,Mb=mmText(b);return Object.assign({kind:'m',given:n+' mol '+a,F:[[coefOf(eq,b)+' mol '+b,coefOf(eq,a)+' mol '+a],[Mb+' g '+b,'1 mol '+b]],
    res:pr.g+' g '+b,check:[[v,pr.n],[v*+Mb,pr.g]],eq},o)};
  X['co2/result']=mm('co2',CH4EQ,'O2',PRINTED.burn.O2[0],'CO2',PRINTED.co2,{badge:'fuel'});
  X['ch4/result']=mm('ch4',CH4EQ,'O2',PRINTED.burn.O2[0],'CH4',PRINTED.ch4,{badge:'fuel',sub:[CASE.burn.given.CH4+' g − '+PRINTED.ch4.g+' g = '+PRINTED.ch4.left+' g CH4 left'],
    check:[[nO2burn/2,PRINTED.ch4.n],[nO2burn/2*+mmText('CH4'),PRINTED.ch4.g],[+CASE.burn.given.CH4-+PRINTED.ch4.g,PRINTED.ch4.left]]});
  const exR=+PRINTED.fl4.HCl[0]*coefOf(MGEQ,'Mg')/coefOf(MGEQ,'HCl'),exL=+PRINTED.fl4.Mg[0]-+PRINTED.ex.react,exG=+PRINTED.ex.left*+mmText('Mg');
  const exSub=[PRINTED.fl4.Mg[0]+' mol − '+PRINTED.ex.react+' mol = '+PRINTED.ex.left+' mol Mg left',PRINTED.ex.left+' mol × '+mmText('Mg')+' g/mol = '+PRINTED.ex.g+' g Mg left'];
  ['given','react','left','grams'].forEach((s,i)=>X['ex/'+s]={kind:'x',given:PRINTED.fl4.HCl[0]+' mol HCl',F:i?[['1 mol Mg','2 mol HCl']]:[],res:i?PRINTED.ex.react+' mol Mg':null,badge:'mg',eq:MGEQ,
    sub:exSub.slice(0,Math.max(0,i-1)),check:[[exR,PRINTED.ex.react],[exL,PRINTED.ex.left],[exG,PRINTED.ex.g]],lab:'Mg at start: '+PRINTED.fl4.Mg[0]+' mol'});
  [['f4',3],['f1',0],['f2',1]].forEach(([s,i])=>X['vol/'+s]={kind:'v',given:PRINTED.h2Mol[i]+' mol H2',F:[[VM+' L H2','1 mol H2']],res:PRINTED.vol[i]+' L H2',badge:s==='f2'?'mg':'mg',eq:MGEQ,
    check:[[FLASK[i].lim,PRINTED.h2Mol[i]],[FLASK[i].V,PRINTED.vol[i]]],cond:COND});
  X['mgo/given']=Object.assign(mm('mgo',MGOEQ,'Mg',PRINTED.mgo.n,'MgO',{n:PRINTED.mgo.n,g:PRINTED.mgo.g},{badge:'bright'}),{F:[],res:null,noEq:true});
  X['mgo/result']=Object.assign(mm('mgo',MGOEQ,'Mg',PRINTED.mgo.n,'MgO',{n:PRINTED.mgo.n,g:PRINTED.mgo.g},{badge:'bright'}),{noEq:true,check:[[nMgo,PRINTED.mgo.n],[nMgo*+mmText('MgO'),PRINTED.mgo.g]]});
  const mt={kind:'g',P:P_METH,given:P_METH.g+' g O2',badge:'fuel',eq:CH4EQ,noEq:true,check:[[P_METH.n1,PRINTED.meth.na],[P_METH.n2,PRINTED.meth.nb],[P_METH.gB,PRINTED.meth.gb],[+GIV.meth.g.CH4-+PRINTED.meth.gb,PRINTED.meth.left]]};
  X['meth/given']=Object.assign({},mt,{F:[],res:null});X['meth/result']=Object.assign({},mt,{F:gF(P_METH),res:PRINTED.meth.gb+' g CH4',sub:[GIV.meth.g.CH4+' g − '+PRINTED.meth.gb+' g = '+PRINTED.meth.left+' g CH4 left']});
  return X})();
const stoich=st=>['stoichMap',st,m=>{const X=SMX[st],bad=[],T=m.texts||[];
  /* the arithmetic: every printed value agrees with the value computed here */
  X.check.forEach(([x,v])=>{if(!agrees(x,v))bad.push('arithmetic '+x+' is not '+v)});
  if(m.given!==X.given)bad.push('given '+m.given+' (facts '+X.given+')');
  const F=(m.factors||[]).slice(0,m.shownFactors);if(!eq(F.map(f=>[f.num,f.den]),X.F))bad.push('factors '+JSON.stringify(F.map(f=>[f.num,f.den]))+' (facts '+JSON.stringify(X.F)+')');
  /* a mole ratio: the two coefficients, the known substance on the bottom */
  F.forEach(f=>{if(!f.ratio)return;const [nb,b]=f.num.split(' mol '),[na,a]=f.den.split(' mol ');if(+nb!==coefOf(X.eq,b)||+na!==coefOf(X.eq,a)||a!==unitOf(X.given).replace(/^(g|mol) /,''))bad.push('ratio '+f.num+' / '+f.den)});
  /* struck units: each cancels a top unit; the unit left is the result's, ringed */
  const cn=cancel(X.given,F.map(f=>({num:f.num,den:f.den})));
  const mf=m.facts||{};if(cn.unpaired||!eq(mf.struck,cn.struck))bad.push('struck '+JSON.stringify(mf.struck)+' (facts '+JSON.stringify(cn.struck)+')');
  if(X.res){if(m.result!==X.res)bad.push('result '+m.result+' (facts '+X.res+')');if(!eq(cn.left,[unitOf(X.res)]))bad.push('unit left '+cn.left);
    if(X.struck){if(!m.resultStruck||!m.wrong||m.givenBad!=='from the excess reactant'||!T.includes('from the excess reactant'))bad.push('the wrong path not struck')}
    else if(!m.ring||mf.ring!==unitOf(X.res))bad.push('the unit left not ringed ('+mf.ring+')')}
  else if(m.result)bad.push('a result before its step: '+m.result);
  if(X.stations&&!eq((mf.stations||[]).map(s=>s.value),X.stations))bad.push('stations drawn '+JSON.stringify((mf.stations||[]).map(s=>s.value)));
  if(!eq(m.sub||[],X.sub||[]))bad.push('subtract rows '+JSON.stringify(m.sub));if(X.lab&&m.lab!==X.lab)bad.push('label '+m.lab);
  if(X.cond&&(m.cond!==X.cond||!T.includes(X.cond)))bad.push('no conditions with 24.5 L/mol');
  if(T.some(t=>/24\.5/.test(t))&&!T.includes(COND))bad.push('24.5 L/mol without its conditions');
  if(m.badgeKind!==X.badge)bad.push('badge '+m.badgeKind);if(m.eqAll!==X.eq)bad.push('equation '+m.eqAll);
  if(X.noEq&&m.eqDrawn)bad.push('an equation drawn on slide 19');if(!X.noEq&&!m.eqDrawn)bad.push('no equation');
  if((m.stations||[]).length&&(m.stations||[])[0].name.indexOf(X.kind==='x'||X.kind==='wrong'?'HCl':(X.kind==='v'?'H2':(X.P?X.P.a:unitOf(X.given).replace(/^(g|mol) /,''))))<0)bad.push('the limiting reactant is not on the left');
  return [`stoichMap ${st}: ${X.given}${X.F.map(f=>' × '+f[0]+' / '+f[1]).join('')}${X.res?' = '+X.res:''}${X.sub&&X.sub.length?'; '+X.sub.join('; '):''}${X.cond?' ('+X.cond+')':''}; struck ${cn.struck.join(', ')||'none'}, left ${cn.left.join(', ')}`,!bad.length,bad]}];

const SWS=['start','one','five','all'],FSS=['start','b2','b4','b6','left','vol'],BTS=Object.keys(PSTAGE),LBS=Object.keys(LBX),SMS=Object.keys(SMX);
const STAGES=[...SWS.map(sandwich),...FSS.map(flasks),...BTS.map(batches),...LBS.map(limitBars),...SMS.map(stoich)];
if(STAGES.length!==57)throw new Error('facts: '+STAGES.length+' stages');
module.exports={parse,eqParse,eqText,coefOf,balanced,uni,U,eq,has,joined,AMASS,FL,HCL,PER,VM,SIZE,PARTS,EQS,MGEQ,H2EQ,CH4EQ,MGOEQ,HCLG,COND,
  plain,roundDp,sigRound,sigOf,mmText,agrees,limit,limitMass,PRINTED,GIV,CASE,FLASK,H2MAX,FCLOCK,FSTOP,PSCENE,PSTAGE,PPLAY,pBatches,particlesOf,pGap,symCover,
  SWN,SWMADE,SMX,LBX,cancel,gpath,motionRun,motionStats,overlapRule,pressCheck,motionCheck,entryCheck,scheduleCheck,contrast,PANEL65,NO_MARKS,STAGES};
