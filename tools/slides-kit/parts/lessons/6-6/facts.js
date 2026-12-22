// Lesson 6.6: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-66, from the rules and the reading itself (unit6/reading-6-6.html): formulas and equations parsed here (6.2's parser, copied
// from 6.5's facts, states stripped); the atomic masses read from the reading's element table (const DATA: H 1.008, C 12.011,
// N 14.007, O 15.999, Na 22.990, Cl 35.45, Ca 40.078 as the table prints them), each molar mass summed here in units of 0.0001 and
// printed by the reading's display rule (an element alone as the table prints it; a compound or a diatomic element to two decimals,
// half away from zero); the reading's 6.6 constants read from its 6.6 section (CAP, the yield lab's EQ, RUNS and MASSES; the MOLS bond
// lengths); the three molar volumes read from the reading's table with their conditions; every volume, amount, yield and percent worked
// here from the rules (volume ratio = coefficient ratio at the same temperature and pressure; liters = moles × molar volume; moles =
// grams ÷ molar mass; the mole ratio from the coefficients; the actual yield of a run +(th × f).toFixed(2) as the reading's yieldLab
// computes it; percent = actual ÷ theoretical × 100 with the unrounded theoretical yield), every printed value rounded here on its
// decimal digits (half away from zero) and compared with the value the lesson sheet prints; every cancelled unit found here by pairing
// a denominator unit with a numerator unit. motionRun samples the scene's regroup at 60 Hz (6.4's, copied: the spheres recorded by
// wrapping Deck.spheres).
const fs=require('fs'),path=require('path');
/* ---------- formulas and equations (6.2's parser, copied; a state "(g)", "(l)", "(s)", "(aq)" stripped first) ---------- */
const SUB='₀₁₂₃₄₅₆₇₈₉',uni=f=>f.replace(/\d/g,d=>SUB[d]);
const bare=f=>f.replace(/\((s|l|g|aq)\)$/,'');
function parse(f){f=bare(f);let i=0;const rd=()=>{const m={},add=(s,n)=>{m[s]=(m[s]||0)+n};
    while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;const inner=rd();i++;let d='';while(/\d/.test(f[i]||''))d+=f[i++];const k=d?+d:1;for(const s in inner)add(s,inner[s]*k)}
      else{let s=f[i++];while(/[a-z]/.test(f[i]||''))s+=f[i++];let d='';while(/\d/.test(f[i]||''))d+=f[i++];add(s,d?+d:1)}}return m};return rd()}
const term=t=>{const m=/^(\d*)(.*)$/.exec(t.trim());return {c:m[1]?+m[1]:1,f:bare(m[2]),st:(/\((s|l|g|aq)\)$/.exec(m[2])||[])[1]||null}};
const eqParse=s=>{const [l,r]=s.split('->');return {L:l.split(' + ').map(term),R:r.split(' + ').map(term)}};
/* the equation as the page prints it: subscripts, coefficients over 1, "→"; with its states when asked */
const eqText=(eq,o)=>{const E=eqParse(eq),one=t=>(t.c>1?t.c:'')+uni(t.f)+(o&&o.states&&t.st?'('+t.st+')':'');return E.L.map(one).join(' + ')+' → '+E.R.map(one).join(' + ')};
const coefOf=(eq,f)=>{const E=eqParse(eq),t=E.L.concat(E.R).find(x=>x.f===f);if(!t)throw new Error(f+' not in '+eq);return t.c};
const countSide=T=>{const m={};T.forEach(t=>Object.entries(parse(t.f)).forEach(([s,n])=>{m[s]=(m[s]||0)+t.c*n}));return m};
const balanced=eq=>{const E=eqParse(eq),a=countSide(E.L),b=countSide(E.R);return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k])};

/* ---------- the reading's data, read from unit6/reading-6-6.html itself ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-6.html'),'utf8');
const DATA=JSON.parse((/\nconst DATA=(\[[^\n]*\]);\r?\n/.exec(READ)||[])[1]||'[]');
const AMASS=Object.fromEntries(DATA.filter(e=>e.mass).map(e=>[e.s,e.mass]));
const WANT_AM={H:'1.008',C:'12.011',N:'14.007',O:'15.999',Na:'22.990',Cl:'35.45',Ca:'40.078'};
if(!Object.entries(WANT_AM).every(([s,m])=>AMASS[s]===m))throw new Error('reading: the element table '+JSON.stringify(Object.keys(WANT_AM).map(s=>AMASS[s])));
const AT66=READ.indexOf('Lesson 6.6 simulations');if(AT66<0)throw new Error('reading: no 6.6 section');
const R66=READ.slice(AT66);
const CAPM=/\nconst CAP=(\d+);/.exec(R66),EQM=/\nconst EQ='([^']+)';/.exec(R66),MAM=/\nconst MASSES=(\[[^\]\n]*\]);/.exec(R66);
if(!CAPM||!EQM||!MAM)throw new Error('reading: CAP, EQ or MASSES');
const CAP=+CAPM[1],YEQ=EQM[1],MASSES=JSON.parse(MAM[1]);
const RI=R66.indexOf('\nconst RUNS=['),RJ=R66.indexOf('}];',RI);if(RI<0||RJ<0)throw new Error('reading: RUNS');
const RUNS=new Function(R66.slice(RI+1,RJ+3)+'\nreturn RUNS;')();
if(CAP!==40||YEQ!=='CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)'||MASSES.join()!=='1.11,2.22,3.33'||RUNS.map(r=>r.f).join()!=='0.96,1.153,0.81')throw new Error('reading: 6.6 constants '+JSON.stringify({CAP,YEQ,MASSES,RUNS}));
/* the reading's MOLS (bond lengths in pm): two atoms L pm apart, or O₂'s explicit ±60.4 */
const MI=READ.indexOf('\nconst MOLS={'),MJ=READ.indexOf('\n};',MI);if(MI<0||MJ<0)throw new Error('reading: MOLS');
const MOLSRC=READ.slice(MI,MJ);
const bondOf=f=>{const m=new RegExp('\\n '+f+":\\{[^\\n]*?dia\\('(\\w+)','(\\w+)',([\\d.]+)\\)").exec(MOLSRC);if(m)return +m[3];
  const o=new RegExp('\\n '+f+":\\{[^\\n]*?a:\\[\\['(\\w+)',0,([\\d.]+),0\\],\\['(\\w+)',0,-([\\d.]+),0\\]\\]").exec(MOLSRC);if(o)return Math.round((+o[2]+ +o[4])*100)/100;throw new Error('reading: MOLS '+f)};
const BOND={H2:bondOf('H2'),O2:bondOf('O2'),Cl2:bondOf('Cl2'),HCl:bondOf('HCl')};
if(BOND.H2!==74.14||BOND.O2!==120.8||BOND.Cl2!==198.79||BOND.HCl!==127.46)throw new Error('reading: bonds '+JSON.stringify(BOND));
/* Cordero covalent radii (pm), the reading's sphere sizes: H 31, O 66, Cl 102 */
const RADIUS={H:31,O:66,Cl:102};
/* the reading's molar-volume table: temperature, pressure, molar volume */
const VMT=(()=>{const t=/<table class="vm">([\s\S]*?)<\/table>/.exec(READ);if(!t)throw new Error('reading: the molar-volume table');
  const rows=[...t[1].matchAll(/<tr><td>([^<]*)<\/td><td>([^<]*)<\/td><td class="n">([^<]*)<\/td>/g)].map(m=>{const c=s=>s.replace(/&nbsp;/g,' ').replace(/\s*\(1 atm\)/,'').trim();
    return {c:c(m[1])+' and '+c(m[2]),v:c(m[3]).replace(/ L\/mol$/,'')}});
  if(rows.length!==3)throw new Error('reading: '+rows.length+' molar-volume rows');return rows})();
const VMOF=Object.fromEntries(VMT.map(r=>[r.v,r.c]));
if(VMOF['24.5']!=='25 °C and 1 atm'||VMOF['22.71']!=='0 °C and 100 kPa'||VMOF['22.41']!=='0 °C and 101.325 kPa')throw new Error('reading: molar volumes '+JSON.stringify(VMT));
const COND=VMOF['24.5'],C0=VMOF['22.71'];

/* ---------- decimal arithmetic on printed digits (6.5's facts, copied) ---------- */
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

/* ---------- the equations and givens (the lesson sheet's worked examples and in-text values; plan section 4) ---------- */
const WEQ='2H2O(l) -> 2H2(g) + O2(g)',HCLEQ='H2(g) + Cl2(g) -> 2HCl(g)',PROPEQ='C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)',PEREQ='2H2O2(aq) -> 2H2O(l) + O2(g)';
if(![WEQ,HCLEQ,PROPEQ,PEREQ,YEQ].every(balanced))throw new Error('facts: an equation does not balance');
const ratio=(eq,a,b)=>({num:coefOf(eq,b),den:coefOf(eq,a)});
/* the values the lesson sheet prints (workshop/lessons/6-6.md; brief A1), each recomputed below */
const PRINTED={mv:'1.47',back:'0.04082',n2:'45.4',w2o:{n1:'0.05549',n2:'0.02775',L:'0.680',H2:'1.36'},pero25:{n1:'0.1000',n2:'0.0500',L:'1.22'},pero:{n2:'0.05000',L:'1.14'},
  ty:{n:'0.02000',g:'2.002',g3:'2.00'},l2g:{n:'0.04082',g:'0.736'},pct:'92.4',runs:['1.85','2.31','1.62'],pcts:['92.4','115.4','80.9'],we:{n:'0.05001',g:'5.01'},
  prop:{O2:'12.5',CO2:'7.50'},hcl:{HCl:'100'}};
const GIVEN={flask4:'0.0601',back:'1.00',n2:'2.00',w2o:'1.00',pero:'3.40',ty:String(MASSES[1].toFixed(2)),act:'1.85',l2g:'1.00',we:'5.55',prop:'2.50',hcl:'50'};
const VO=+'24.5',V0=+'22.71';
const W={};
W.mv=+GIVEN.flask4*VO;W.back=+GIVEN.back/VO;W.n2=+GIVEN.n2*V0;
{const r=ratio(WEQ,'H2O','O2'),n1=+GIVEN.w2o/+mmText('H2O'),n2=n1*r.num/r.den;W.w2o={n1,n2,L:n2*VO,H2:n1*ratio(WEQ,'H2O','H2').num/ratio(WEQ,'H2O','H2').den*VO,r}}
{const r=ratio(PEREQ,'H2O2','O2'),n1=+GIVEN.pero/+mmText('H2O2'),n2=n1*r.num/r.den;W.pero={n1,n2,L25:n2*VO,L0:n2*V0,r}}
{const r=ratio(YEQ,'CaCl2','CaCO3'),n1=+GIVEN.ty/+mmText('CaCl2'),n2=n1*r.num/r.den;W.ty={n1,n2,g:n2*+mmText('CaCO3'),r}}
{const r=ratio(WEQ,'H2','H2O'),n1=+GIVEN.l2g/VO,n2=n1*r.num/r.den;W.l2g={n1,n2,g:n2*+mmText('H2O'),r}}
{const n1=+GIVEN.we/+mmText('CaCl2'),n2=n1*ratio(YEQ,'CaCl2','CaCO3').num/ratio(YEQ,'CaCl2','CaCO3').den;W.we={n1,n2,g:n2*+mmText('CaCO3')}}
W.th=W.ty.g;W.pct=+GIVEN.act/W.th*100;
/* run 1 (careful work) is the Watch's actual yield, the worked example's given 1.85 g (the reading's f 0.96 would give 1.92 g); runs 2 and 3
   the reading's yieldLab runs, +(th × f).toFixed(2) */
W.runs=RUNS.map((r,i)=>{const given=i===0,act=given?GIVEN.act:(+(W.th*r.f).toFixed(2)).toFixed(2);return {f:given?null:r.f,given,act,pct:+act/W.th*100}});
W.prop={O2:+GIVEN.prop*coefOf(PROPEQ,'O2')/coefOf(PROPEQ,'C3H8'),CO2:+GIVEN.prop*coefOf(PROPEQ,'CO2')/coefOf(PROPEQ,'C3H8')};
W.hcl={HCl:+GIVEN.hcl*coefOf(HCLEQ,'HCl')/coefOf(HCLEQ,'H2')};
/* the arithmetic against the printed values. The reading prints 3.40 g ÷ 34.01 g/mol as 0.1000 mol and its half as 0.05000 mol, which
   are 0.09997 and 0.04999 to four significant figures: those two agree to three (the given's), and the canvas draws neither (open
   question in the report) */
const ARITH=[['0.0601 mol × 24.5 L/mol',W.mv,PRINTED.mv],['1.00 L ÷ 24.5 L/mol',W.back,PRINTED.back],['2.00 mol × 22.71 L/mol',W.n2,PRINTED.n2],
  ['1.00 g H₂O ÷ 18.02',W.w2o.n1,PRINTED.w2o.n1],['× 1/2 (O₂)',W.w2o.n2,PRINTED.w2o.n2],['× 24.5 L/mol (O₂)',W.w2o.L,PRINTED.w2o.L],['hydrogen, × 2/2 × 24.5',W.w2o.H2,PRINTED.w2o.H2],
  ['3.40 g H₂O₂ ÷ 34.01 (three figures)',W.pero.n1,'0.100'],['× 1/2 (O₂, three figures)',W.pero.n2,PRINTED.pero25.n2],['× 24.5 L/mol, unrounded',W.pero.L25,PRINTED.pero25.L],['× 22.71 L/mol, unrounded',W.pero.L0,PRINTED.pero.L],
  ['2.22 g CaCl₂ ÷ 110.98',W.ty.n1,PRINTED.ty.n],['× 1/1',W.ty.n2,PRINTED.ty.n],['× 100.09 g/mol',W.ty.g,PRINTED.ty.g],['theoretical yield, three figures',W.ty.g,PRINTED.ty.g3],
  ['1.00 L H₂ ÷ 24.5',W.l2g.n1,PRINTED.l2g.n],['× 2/2 (H₂O)',W.l2g.n2,PRINTED.l2g.n],['× 18.02 g/mol',W.l2g.g,PRINTED.l2g.g],['1.85 ÷ 2.002… × 100',W.pct,PRINTED.pct],
  ['5.55 g CaCl₂ ÷ 110.98',W.we.n1,PRINTED.we.n],['× 100.09 g/mol',W.we.g,PRINTED.we.g],
  ...W.runs.map((r,i)=>[r.given?'run 1 actual yield (the given)':'run '+(i+1)+' actual yield +(th × '+r.f+').toFixed(2)',+r.act,PRINTED.runs[i]]),...W.runs.map((r,i)=>['run '+(i+1)+' percent',r.pct,PRINTED.pcts[i]]),
  ['2.50 L C₃H₈ × 5/1',W.prop.O2,PRINTED.prop.O2],['2.50 L C₃H₈ × 3/1',W.prop.CO2,PRINTED.prop.CO2],['50 mL H₂ × 2/1',W.hcl.HCl,PRINTED.hcl.HCl]];

/* ---------- motion (6.4's, copied: the spheres recorded by wrapping Deck.spheres) ---------- */
async function motionRun(browser,deck,jobs,o){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:o&&o.reduced?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.clock.install({time:0});await page.goto('file://'+deck);
  await page.clock.pauseAt(await page.evaluate(()=>Date.now())+500);await page.clock.runFor(1500);
  await page.evaluate(()=>{const o=Deck.spheres;Deck.spheres=function(g){const P=o.apply(this,arguments),r=window.__rec;if(r&&g.ctx.canvas===r.cv){const t=performance.now(),L=r.frames[r.frames.length-1];
    const xy=P.map(q=>[q.x,q.y,q.r]);if(L&&L.paint===r.paint)L.P=L.P.concat(xy);else r.frames.push({t,paint:r.paint,P:xy})}return P}});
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
  samples.forEach(x=>{if(!x.drawn)bad.push(x.t+' ms: the scene is not drawn yet');else if(!(x.dev<=ENTRY_TOL))bad.push(x.t+' ms: a sphere '+x.dev+' px from its place at the key')});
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
const PANEL66=`window.__panel66=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const U=s=>String(s).replace(/(\d+)/g,(d,x,i,str)=>/[A-Za-z)]/.test(str[i-1]||'')?d.replace(/\d/g,c=>SUB[c]):d);   // CaCl2 -> CaCl₂ in a unit or name
const has=(m,t)=>(m.texts||[]).includes(t);
const joined=m=>(m.texts||[]).join(' | ');
/* the words and marks no canvas may hold: an ellipsis, STP, 22.4 alone (22.41 only with its conditions), an ion or charge mark */
const NO_MARKS=/…|\bSTP\b|22\.4(?!1)|[⁺⁻]/i;
/* every molar volume a canvas prints stands with its own conditions (the reading's table) */
const volConds=T=>{const bad=[];T.forEach(t=>{(t.match(/\b(24\.5|22\.71|22\.41)\b/g)||[]).forEach(v=>{if(!T.some(u=>u.includes(VMOF[v])))bad.push(v+' without "'+VMOF[v]+'"')})});return bad};
const MODEL='A model: real reactions involve vastly more particles. The motion is schematic, not the mechanism.';
const HCAP='A simulation: the volumes are calculated, at room temperature and pressure.';
const YCAP='A simulation: the masses are made up. Each error moves the yield as a real one would.';
const BADGE={demo:'Teacher demonstration: 6 V supply, eye protection, no flames near the hydrogen.',paper:'On paper only: chlorine is toxic.',
  fuel:'Fuels burn only in a lab burner or a teacher demonstration.',sim:'Simulation only.',lab:'Class activity: eye protection on. Wash your hands after the lab.'};
const nums=m=>[].concat(...(m.texts||[]).map(t=>t.replace(/[₀-₉]/g,'').match(/\d+(?:\.\d+)?/g)||[]));

/* 1. pump: 10 pumps fill one balloon; one plays 10 strokes, three 20 more; every full balloon the same radius (140 px or more) */
const PUMPN={per:10,total:30},PSTROKES={start:0,one:PUMPN.per,three:PUMPN.total,same:PUMPN.total},PPLAY={one:'start',three:'one'};
const pump=st=>['pump',st,m=>{const n=PSTROKES[st],full=n/PUMPN.per,f=m.facts||{},B=f.balloons||[],bad=[];
  if(m.strokes!==n||f.strokes!==n)bad.push('strokes '+m.strokes);if(f.counter!==n+' pumps')bad.push('counter '+f.counter);
  if(f.recipe!==PUMPN.per+' pumps fill one balloon'||!has(m,f.recipe))bad.push('recipe '+f.recipe);
  if(B.length!==3||B.filter(b=>b.fill===1).length!==full||B.some(b=>b.fill!==1&&b.fill!==0))bad.push('balloons '+JSON.stringify(B));
  const F=B.filter(b=>b.fill===1);if(F.some(b=>b.rx!==F[0].rx||b.ry!==F[0].ry||b.rx!==b.ry)||(F.length&&!(2*F[0].rx>=140)))bad.push('radii '+JSON.stringify(F));
  if(F.length&&m.radius!==F[0].rx)bad.push('radius '+m.radius);
  if((st==='same')!==(m.ring===true)||(st==='same')!==(f.same==='same size, same amount of air'))bad.push('ring '+m.ring+' '+f.same);
  if((m.play||null)!==(PPLAY[st]||null))bad.push('play '+m.play);
  const ok=new Set([String(n),String(PUMPN.per)]);const odd=nums(m).filter(x=>!ok.has(x));if(odd.length)bad.push('numbers that are not counts '+odd.join(', '));
  return [`pump ${st}: ${n} strokes, ${full} of 3 balloons full, every full balloon the same radius (${F.length?2*F[0].rx+' px across':'none full'}), the recipe "10 pumps fill one balloon"${st==='same'?', ringed with "same size, same amount of air"':''}${PPLAY[st]?', plays from '+PPLAY[st]:''}`,!bad.length,bad]}];

/* 2. hofmann: hydrogen 0, 10, 20, 40 mL (CAP 40); oxygen by the coefficients; equal px per mL on both tubes; graduations every 10 mL to 50 */
const HVOL={start:0,h10:10,h20:20,h40:CAP,ratio:CAP},HPLAY={h10:'start',h20:'h10',h40:'h20'};
const hofmann=st=>['hofmann',st,m=>{const h=HVOL[st],r=ratio(WEQ,'H2','O2'),o=h*r.num/r.den,f=m.facts||{},bad=[];
  if(!eq(m.vol,{H2:h,O2:o})||!eq((m.drawn||{}).vol,{H2:h,O2:o}))bad.push('volumes '+JSON.stringify(m.vol));
  if(!eq(m.coef,{H2:coefOf(WEQ,'H2'),O2:coefOf(WEQ,'O2')}))bad.push('coefficients '+JSON.stringify(m.coef));
  if(h&&!(Math.abs(h/o-coefOf(WEQ,'H2')/coefOf(WEQ,'O2'))<1e-12))bad.push('ratio');
  const L=f.levels||{},k=f.k;if(!(Math.abs(L.H2-h*k)<.01&&Math.abs(L.O2-o*k)<.01))bad.push('levels '+JSON.stringify(L)+' at '+k+' px/mL');
  const S=f.scale||[];if(S.length!==6||S.some((y,i)=>Math.abs(y-i*10*k)>.01))bad.push('graduations '+JSON.stringify(S));
  if(!eq(m.texts.filter(t=>/^\d+$/.test(t)),['0','0','10','10','20','20','30','30','40','40','50','50']))bad.push('scale labels');
  if(!eq(f.labels,['Hydrogen, H₂','Oxygen, O₂'])||!eq(f.signs,['−','+'])||m.supply!=='6 V DC'||!has(m,'6 V DC')||!has(m,'sodium sulfate solution'))bad.push('labels '+JSON.stringify([f.labels,f.signs,m.supply]));
  if(m.cap!==CAP||m.grad!==50)bad.push('cap '+m.cap+' grad '+m.grad);
  if(f.bubbles&&(f.bubbles.H2||f.bubbles.O2))bad.push('bubbles at rest');
  if(st==='ratio'){if(!eq(m.readings,[h+' mL',o+' mL'])||m.chip!==r.den+' : '+r.num+' by volume'.replace(/^/,'')&&m.chip!==coefOf(WEQ,'H2')+' : '+coefOf(WEQ,'O2')+' by volume')bad.push('readings '+JSON.stringify([m.readings,m.chip]))}
  else if(m.readings||m.chip||(m.texts||[]).some(t=>/mL|by volume/.test(t)))bad.push('a reading before the ratio stage');
  if(m.badge!==BADGE.demo||m.caption!==HCAP)bad.push('badge or caption '+JSON.stringify([m.badge,m.caption]));
  if((m.play||null)!==(HPLAY[st]||null))bad.push('play '+m.play);
  return [`hofmann ${st}: H₂ ${h} mL, O₂ ${o} mL (${coefOf(WEQ,'H2')} : ${coefOf(WEQ,'O2')}, the coefficients), ${k} px per mL on both tubes, graduations 0 to 50 every 10 mL${st==='ratio'?', readings "40 mL", "20 mL" and "2 : 1 by volume"':', no reading'}; the badge and the caption${HPLAY[st]?'; plays from '+HPLAY[st]:''}`,!bad.length,bad]}];

/* 3. rxnScenes: the reading's electrolysis; the atom map, the tally, the sizes, the gaps; mols: four molecules at one scale */
const TALLY=countSide(eqParse(WEQ).L);   // H 4, O 2
const rxn=st=>['rxnScenes',st,m=>{const f=m.facts||{},bad=[];
  if(st==='mols'){const M=m.mols||[],want=['H2','O2','Cl2','HCl'];if(!eq(M.map(x=>x.f),want))bad.push('molecules '+M.map(x=>x.f));
    const k=[];M.forEach(x=>{if(x.mm!==mmText(x.f))bad.push(x.f+' molar mass '+x.mm+' (facts '+mmText(x.f)+')');if(!has(m,x.mm+' g/mol')||!has(m,uni(x.f)))bad.push(x.f+' labels');
      if(!(Math.abs(x.bond[0]-BOND[x.f])<.01))bad.push(x.f+' bond '+x.bond[0]+' pm (reading '+BOND[x.f]+')');
      const els=Object.keys(parse(x.f));const ats=(f.mols||[]).find(q=>q.f===x.f);(ats?ats.atoms:[]).forEach(a=>k.push(a.px/RADIUS[a.el]))});
    if(!(Math.max(...k)-Math.min(...k)<=.01*Math.max(...k)))bad.push('one scale: px per pm '+k.map(v=>v.toFixed(3)).join(', '));
    const hpx=[].concat(...(f.mols||[]).map(q=>q.atoms.filter(a=>a.el==='H').map(a=>a.px)));if(!hpx.length||hpx.some(p=>p!==60))bad.push('H '+hpx);
    if(!f.fits||!(f.rowW<=m.R[0]))bad.push('the row '+f.rowW+' px in '+m.R[0]);
    if(m.badge||m.caption||m.scene)bad.push('a badge, caption or scene on mols');
    return [`rxnScenes mols: H₂ ${mmText('H2')}, O₂ ${mmText('O2')}, Cl₂ ${mmText('Cl2')}, HCl ${mmText('HCl')} g/mol; bonds ${want.map(x=>BOND[x]).join(', ')} pm (the reading's MOLS); one scale (${(k[0]||0).toFixed(3)} px per pm of Cordero radius), H ${hpx[0]} px; the row ${f.rowW} px in ${m.R[0]}`,!bad.length,bad]}
  const S=m.scene||{},A=S.atoms||[],key=st==='split/start'?'start':'form';
  if(m.eqAll!==WEQ||f.eq!==eqText(WEQ,{states:true}))bad.push('equation '+f.eq);
  if(S.key!==key)bad.push('key '+S.key);
  const els={};A.forEach(a=>els[a.el]=(els[a.el]||0)+1);if(!eq(els,{O:TALLY.O,H:TALLY.H}))bad.push('atoms '+JSON.stringify(els));
  if(!eq(m.tally,[{s:'H',n:TALLY.H},{s:'O',n:TALLY.O}])||!eq(f.tally,['Atoms in the scene','H '+TALLY.H,'O '+TALLY.O]))bad.push('tally '+JSON.stringify(f.tally));
  /* the atom map: every product atom one of the reactants' atoms, none repeated, every element kept */
  const map=S.map||[],ids=new Set(A.map(a=>a.name)),seen=new Set(),elOf=id=>(A.find(a=>a.name===id)||{}).el;
  const prod=eqParse(WEQ).R;if(!eq(map.map(p=>p[0]).sort(),[].concat(...prod.map(t=>Array(t.c).fill(t.f))).sort()))bad.push('products '+JSON.stringify(map.map(p=>p[0])));
  map.forEach(([pf,at])=>{at.forEach(id=>{if(!ids.has(id))bad.push(id+' not a reactant atom');if(seen.has(id))bad.push(id+' twice');seen.add(id)});
    const want=[].concat(...Object.entries(parse(pf)).map(([e,n])=>Array(n).fill(e))).sort();if(!eq(at.map(elOf).sort(),want))bad.push(pf+' from '+at.map(elOf))});
  if(seen.size!==A.length)bad.push(seen.size+' of '+A.length+' atoms mapped');
  /* sizes: Cordero radii, H 60 px; bonds from the reading */
  A.forEach(a=>{if(a.pm!==RADIUS[a.el])bad.push(a.name+' radius '+a.pm)});const kk=A.map(a=>a.px/a.pm);if(!(Math.max(...kk)-Math.min(...kk)<=.01*Math.max(...kk)))bad.push('scale');
  if(!A.filter(a=>a.el==='H').every(a=>a.px===60))bad.push('H px '+A.filter(a=>a.el==='H').map(a=>a.px));
  /* every key: 12 px or more between molecules, 85% of every disc visible */
  (m.keys||[]).forEach(K=>{if(!(K.gap.min>=12))bad.push(K.key+' gap '+K.gap.min+' ('+K.gap.between+')');if(!(K.minDisc>=.85))bad.push(K.key+' visible '+K.minDisc)});
  if((m.keys||[]).length!==4)bad.push((m.keys||[]).length+' keys');
  if(m.caption!==MODEL||!eq(f.caption,['A model: real reactions involve vastly more particles.','The motion is schematic, not the mechanism.']))bad.push('caption '+m.caption);
  if(m.badge!==BADGE.demo||f.badge!==BADGE.demo)bad.push('badge '+m.badge);
  const cw=eqParse(WEQ).R.map(t=>t.c+' '+uni(t.f));
  if(st==='split/count'){if(!eq(f.counts,cw)||!eq(m.counts,eqParse(WEQ).R.map(t=>({f:t.f,c:t.c})))||f.ratio!==coefOf(WEQ,'H2')+' : '+coefOf(WEQ,'O2')+', the same as the tubes')bad.push('counts '+JSON.stringify([f.counts,f.ratio]))}
  else if(f.counts||f.ratio)bad.push('counts before split/count');
  if(st==='split/end'){const M=m.motion,sb=scheduleCheck(M,3);if(sb.length)bad.push(...sb)}else if(m.motion)bad.push('motion on '+st);
  if(m.live)bad.push('a live stage');
  return [`rxnScenes ${st}: ${eqText(WEQ)}; key ${S.key}; atoms H ${els.H}, O ${els.O}, every product atom a reactant's (map checked), the tally H ${TALLY.H}, O ${TALLY.O}; sizes H ${(A.find(a=>a.el==='H')||{}).px} px, O ${(A.find(a=>a.el==='O')||{}).px} px; gaps ${(m.keys||[]).map(K=>K.key+' '+K.gap.min).join(', ')} px; visible ${Math.min(...(m.keys||[]).map(K=>K.minDisc))}${st==='split/count'?'; counts 2 H₂, 1 O₂ and the 2 : 1 chip':''}${st==='split/end'?'; '+((m.motion||{}).segs||[]).length+' segments of '+((m.motion||{}).segs||[]).map(g=>g.ms).join(', ')+' ms':''}; caption and badge`,!bad.length,bad]}];

/* 4. gasBoxes */
const GBADGE={hcl:'paper',prop:'fuel',avo:'demo',mol:null,sum:null};
const gas=st=>['gasBoxes',st,m=>{const f=m.facts||{},B=f.boxes||[],bad=[],grp=st.split('/')[0],T=m.texts||[];
  const wantBadge=GBADGE[grp];if((m.badgeKind||null)!==wantBadge||(wantBadge&&f.badge!==BADGE[wantBadge]))bad.push('badge '+m.badgeKind);
  if(!wantBadge&&T.some(t=>Object.values(BADGE).includes(t)))bad.push('a badge drawn on '+st);
  const cnt=fm=>B.filter(b=>b.f===fm).length;let what='';
  if(grp==='hcl'){const ask=st==='hcl/start';
    if(ask){if(f.eq!=='hydrogen + chlorine → hydrogen chloride'||m.words!==f.eq)bad.push('word equation '+f.eq);if(T.some(t=>/\d[A-Z]|[A-Z][a-z]?\d|HCl|₂/.test(t)&&!/^(H₂|Cl₂)$/.test(t)))bad.push('a formula or coefficient on hcl/start: '+joined(m));
      if(cnt('HCl')||!has(m,'?'))bad.push('the product shown')}
    else{if(f.eq!==eqText(HCLEQ,{states:true}))bad.push('equation '+f.eq);['H2','Cl2','HCl'].forEach(x=>{if(cnt(x)!==coefOf(HCLEQ,x))bad.push(x+' boxes '+cnt(x))})}
    const v=st==='hcl/ml'?GIVEN.hcl+' mL':'1 volume';if(B.some(b=>b.vol!==v))bad.push('box volumes '+B.map(b=>b.vol));
    if(st==='hcl/ml'&&f.total!==sigRound(W.hcl.HCl,3)+' mL in all')bad.push('total '+f.total);
    if((m.play||null)!==(st==='hcl/end'?'hcl/start':null))bad.push('play '+m.play);
    what=ask?'the word equation, no formula, no coefficient, the product "?"':(st==='hcl/end'?'1 : 1 : 2 boxes of "1 volume" (the coefficients)':'50 mL each, 100 mL HCl in all')}
  if(grp==='prop'){const s=st.split('/')[1];if(f.eq!==eqText(PROPEQ,{states:true}))bad.push('equation '+f.eq);
    if(!eq(f.liquid,['4H₂O(l)','liquid: no gas volume']))bad.push('liquid label '+JSON.stringify(f.liquid));
    const wo=s==='given'?0:coefOf(PROPEQ,'O2'),wc=s==='co2'?coefOf(PROPEQ,'CO2'):0;if(cnt('C3H8')!==1||cnt('O2')!==wo||cnt('CO2')!==wc)bad.push('boxes '+JSON.stringify(f.counts));
    if(B.some(b=>b.vol!==GIVEN.prop+' L'))bad.push('box volumes');
    const tots=(wo?[PRINTED.prop.O2+' L O₂']:[]).concat(wc?[PRINTED.prop.CO2+' L CO₂']:[]);if(!eq(f.totals||[],tots))bad.push('totals '+JSON.stringify(f.totals));
    if(s!=='given'){const b=s==='o2'?'O2':'CO2',c=coefOf(PROPEQ,b),want=[GIVEN.prop+' L C3H8',c+' L '+b+' / 1 L C3H8',PRINTED.prop[b]+' L '+b];
      if(!eq(f.setup,want)||!eq(f.struck,['L C3H8'])||f.ring!=='L '+b||f.result!==want[2])bad.push('setup '+JSON.stringify([f.setup,f.struck,f.ring]))}
    else if(f.setup||T.some(t=>/12\.5|7\.50/.test(t)))bad.push('an answer on prop/given');
    if((m.play||null)!==({o2:'prop/given',co2:'prop/o2'}[s]||null))bad.push('play '+m.play);
    what='2.50 L C₃H₈'+(wo?' → 5 boxes O₂, 12.5 L':'')+(wc?' → 3 boxes CO₂, 7.50 L':'')+'; "liquid: no gas volume" on 4H₂O(l)'}
  if(st==='avo/water'){const ms=f.molecules||[],n=ms.map(x=>x.n);if(f.eq!==eqText(WEQ,{states:true}))bad.push('equation');
    if(new Set(n).size!==1||!n[0])bad.push('molecules per box '+n);const per=n[0];
    if(cnt('H2')!==coefOf(WEQ,'H2')||cnt('O2')!==coefOf(WEQ,'O2'))bad.push('boxes');
    if(!eq(f.chips,B.map(b=>per+' '+uni(b.f))))bad.push('chips '+f.chips);
    const tH=per*cnt('H2'),tO=per*cnt('O2');if(!eq(f.totals,[tH+' H2 : '+tO+' O2 = '+coefOf(WEQ,'H2')+' : '+coefOf(WEQ,'O2')])||tH/tO!==coefOf(WEQ,'H2')/coefOf(WEQ,'O2'))bad.push('totals '+f.totals);
    if(m.caption!==MODEL)bad.push('caption');
    what=`${per} molecules in every box (equal), ${tH} H₂ : ${tO} O₂ = 2 : 1`}
  if(st==='mol/three'){['H2','O2','Cl2'].forEach((x,i)=>{const b=B[i]||{};if(b.f!==x||b.vol!==VO+' L'||b.mol!=='1 mol'||b.mass!==mmText(x)+' g')bad.push(x+' box '+JSON.stringify(b))});
    if(f.cond!=='at '+COND)bad.push('conditions '+f.cond);what='1 mol of H₂, O₂, Cl₂ each 24.5 L at 25 °C and 1 atm; '+['H2','O2','Cl2'].map(x=>mmText(x)+' g').join(', ')}
  if(st==='mol/cold'){const H=f.heights||[];if(!eq(H.map(h=>[h.v,h.c]),VMT.slice().reverse().map(r=>[r.v,r.c])))bad.push('molar volumes '+JSON.stringify(H.map(h=>[h.v,h.c])));
    const k0=H.length?H[0].h/+H[0].v:0;if(H.some(h=>!(Math.abs(h.h-k0*+h.v)<=.01)))bad.push('heights not ∝ volume '+H.map(h=>h.h));if(new Set(H.map(h=>h.w)).size!==1)bad.push('widths');
    what='heights ∝ '+H.map(h=>h.v).join(' : ')+' at equal widths, each with its conditions'}
  if(st==='sum'){if(cnt('H2')!==coefOf(WEQ,'H2')||cnt('O2')!==coefOf(WEQ,'O2')||B.some(b=>b.vol!==VO+' L'||b.mol!=='1 mol'))bad.push('boxes');
    if(!eq(f.chips,['volume ratio = coefficients','liters = moles × molar volume'])||f.cond!=='at '+COND)bad.push('chips '+JSON.stringify([f.chips,f.cond]));what='2 H₂ + 1 O₂ boxes of 1 mol = 24.5 L at 25 °C and 1 atm, the two rules'}
  if(grp!=='hcl'&&grp!=='prop'&&m.play)bad.push('play '+m.play);
  if(['prop','avo','sum'].includes(grp)&&f.tp!=='same temperature and pressure')bad.push('no figure label');
  const vc=volConds(T);if(vc.length)bad.push(...vc);
  return [`gasBoxes ${st}: ${what}${wantBadge?'; badge "'+BADGE[wantBadge]+'"':'; no badge'}`,!bad.length,bad]}];

/* 5. stoichMap: every path from the rules */
const unitOf=s=>String(s).replace(/^[\d.]+\s*/,'').trim();
function cancel(given,factors){const N=[unitOf(given)],Dn=[];factors.forEach(f=>{N.push(unitOf(f[0]));Dn.push(unitOf(f[1]))});
  const struck=[];Dn.forEach(d=>{const j=N.indexOf(d);if(j>=0){struck.push(d);N.splice(j,1)}else struck.push(null)});return {struck:struck.filter(Boolean),left:N,unpaired:struck.filter(x=>!x).length}}
const SMX=(()=>{const X={};
  const fg=(M,f)=>[[ '1 mol '+f,M+' g '+f],[M+' g '+f,'1 mol '+f]];
  X['mv/given']={given:GIVEN.flask4+' mol H2',F:[],res:null,stations:[GIVEN.flask4+' mol','?'],lab:"Lesson 6.5's balloon: "+GIVEN.flask4+' mol H2',cond:null,badge:null,eq:null};
  X['mv/l']=Object.assign({},X['mv/given'],{F:[[VO+' L H2','1 mol H2']],res:PRINTED.mv+' L H2',stations:[GIVEN.flask4+' mol',PRINTED.mv+' L'],cond:COND,bridges:['× '+VO+' L/mol']});
  X['mv/back']={given:GIVEN.back+' L H2',F:[['1 mol H2',VO+' L H2']],res:PRINTED.back+' mol H2',stations:[PRINTED.back+' mol',GIVEN.back+' L'],lab:GIVEN.back+' L H2 at '+COND,cond:COND,rev:true,bridges:['÷ '+VO+' L/mol'],badge:null,eq:null};
  X['n2/result']={given:GIVEN.n2+' mol N2',F:[[V0+' L N2','1 mol N2']],res:PRINTED.n2+' L N2',stations:[GIVEN.n2+' mol',PRINTED.n2+' L'],cond:C0,bridges:['× '+V0+' L/mol'],badge:null,eq:null};
  const w2oF=[['1 mol H2O',mmText('H2O')+' g H2O'],['1 mol O2','2 mol H2O'],[VO+' L O2','1 mol O2']],w2oS=[GIVEN.w2o+' g',PRINTED.w2o.n1+' mol',PRINTED.w2o.n2+' mol',PRINTED.w2o.L+' L'];
  ['given','s1','s2','s3'].forEach((s,n)=>X['w2o/'+s]={given:GIVEN.w2o+' g H2O',F:w2oF.slice(0,n),res:n===3?PRINTED.w2o.L+' L O2':null,stations:w2oS.map((v,i)=>i<=n?v:'?'),cond:n>=3?COND:null,badge:'demo',eq:WEQ,
    bridges:['÷ '+mmText('H2O')+' g/mol','× 1/2','× '+VO+' L/mol'].map((b,i)=>i<n?b:null),hydrogen:PRINTED.w2o.H2+' L H2'});
  X['pero25/result']={lab:GIVEN.pero+' g H2O2 at '+COND,given:GIVEN.pero+' g H2O2',F:[['1 mol H2O2',mmText('H2O2')+' g H2O2'],['1 mol O2','2 mol H2O2'],[VO+' L O2','1 mol O2']],res:PRINTED.pero25.L+' L O2',cond:COND,badge:'sim',eq:PEREQ,side:true};
  const tyF=[['1 mol CaCl2',mmText('CaCl2')+' g CaCl2'],['1 mol CaCO3','1 mol CaCl2'],[mmText('CaCO3')+' g CaCO3','1 mol CaCO3']],tyS=[GIVEN.ty+' g',PRINTED.ty.n+' mol',PRINTED.ty.n+' mol',PRINTED.ty.g+' g'];
  ['given','s1','s2','s3'].forEach((s,n)=>X['ty/'+s]={given:GIVEN.ty+' g CaCl2',F:tyF.slice(0,n),res:n===3?PRINTED.ty.g+' g CaCO3':null,stations:tyS.map((v,i)=>i<=n?v:'?'),badge:'lab',eq:YEQ,
    chip:n===3?'theoretical yield: '+PRINTED.ty.g3+' g':null,limiting:true});
  ['given','result'].forEach((s,n)=>X['pct/'+s]=Object.assign({},X['ty/s3'],{chip:null,noSetup:true,
    yrows:['Actual yield '+GIVEN.act+' g; theoretical yield '+PRINTED.ty.g+' g'].concat(n?[GIVEN.act+' g ÷ '+PRINTED.ty.g+' g × 100% = '+PRINTED.pct+'%']:[]),ynote:n?'The percent step uses the unrounded '+PRINTED.ty.g+' g.':null}));
  const l2F=[['1 mol H2',VO+' L H2'],['2 mol H2O','2 mol H2'],[mmText('H2O')+' g H2O','1 mol H2O']];
  X['l2g/given']={given:GIVEN.l2g+' L H2',F:[],res:null,lab:GIVEN.l2g+' L H2 at '+COND,cond:COND,badge:'demo',eq:null,eqAll:WEQ,side:true};
  X['l2g/result']=Object.assign({},X['l2g/given'],{F:l2F,res:PRINTED.l2g.g+' g H2O'});
  const peF=[['1 mol H2O2',mmText('H2O2')+' g H2O2'],['1 mol O2','2 mol H2O2'],[V0+' L O2','1 mol O2']];
  X['pero/given']={given:GIVEN.pero+' g H2O2',F:[],res:null,lab:GIVEN.pero+' g H2O2 ('+mmText('H2O2')+' g/mol), at '+C0,cond:C0,badge:'sim',eq:null,eqAll:PEREQ,side:true};
  X['pero/result']=Object.assign({},X['pero/given'],{F:peF,res:PRINTED.pero.L+' L O2'});
  return X})();
const stoich=st=>['stoichMap',st,m=>{const X=SMX[st],bad=[],T=m.texts||[],f=m.facts||{};
  if(m.given!==X.given)bad.push('given '+m.given+' (facts '+X.given+')');
  const F=(m.factors||[]).slice(0,m.shownFactors).map(x=>[x.num,x.den]);if(!eq(F,X.F))bad.push('factors '+JSON.stringify(F)+' (facts '+JSON.stringify(X.F)+')');
  /* a mole ratio: the two coefficients, the known substance on the bottom */
  const eqn=X.eq||X.eqAll;(m.factors||[]).slice(0,m.shownFactors).forEach(x=>{if(!x.ratio)return;const [nb,b]=x.num.split(' mol '),[na,a]=x.den.split(' mol ');if(+nb!==coefOf(eqn,b)||+na!==coefOf(eqn,a))bad.push('ratio '+x.num+' / '+x.den)});
  /* struck units: each cancels a top unit; the unit left is the result's, ringed */
  const cn=cancel(X.given,X.F);
  if(X.noSetup){if(f.setup||f.struck||f.result)bad.push('a setup line on '+st)}
  else if(cn.unpaired||!eq(f.struck,cn.struck))bad.push('struck '+JSON.stringify(f.struck)+' (facts '+JSON.stringify(cn.struck)+')');
  if(X.noSetup){}else if(X.res){if(m.result!==X.res||f.result!==X.res)bad.push('result '+m.result+' (facts '+X.res+')');if(!eq(cn.left,[unitOf(X.res)]))bad.push('unit left '+cn.left);if(!m.ring||f.ring!==unitOf(X.res))bad.push('ring '+f.ring)}
  else if(m.result||f.result)bad.push('a result before its step: '+m.result);
  if(X.stations){const S=(f.stations||[]).map(s=>s.value);if(!f.mapDropped&&!eq(S,X.stations))bad.push('stations '+JSON.stringify(S)+' (facts '+JSON.stringify(X.stations)+')')}
  if(X.bridges&&!f.mapDropped&&!eq((f.bridges||[]).map(b=>b||null),X.bridges))bad.push('bridges '+JSON.stringify(f.bridges));
  if(!!X.rev!==!!m.rev||!!X.rev!==!!f.rev)bad.push('arrow '+m.rev);
  if(X.lab&&m.lab!==X.lab)bad.push('label '+m.lab);
  if(X.cond&&m.cond!==X.cond)bad.push('conditions '+m.cond);
  const vc=volConds(T.concat(m.lab?[U(m.lab)]:[]).concat(X.cond&&F.some(x=>/L\/mol|L (H2|O2|N2)/.test(x[0]+x[1]))?[]:[]));if(vc.length)bad.push(...vc);
  /* a molar volume in the setup line carries its conditions on the canvas (in a bridge's line or the label line) */
  F.forEach(x=>{const v=(/^(24\.5|22\.71) L/.exec(x[0])||/^(24\.5|22\.71) L/.exec(x[1])||[])[1];if(v&&!T.some(t=>t.includes(VMOF[v])))bad.push(v+' L/mol in the setup without "'+VMOF[v]+'"')});
  if((m.badgeKind||null)!==X.badge||(X.badge&&!T.includes(BADGE[X.badge])))bad.push('badge '+m.badgeKind);
  if((m.eqDrawn||null)!==(X.eq||null))bad.push('equation drawn '+m.eqDrawn);if(X.eqAll&&m.eqAll!==X.eqAll)bad.push('equation '+m.eqAll);
  if((m.chip||null)!==(X.chip||null))bad.push('chip '+m.chip);
  if(!eq(m.yrows||[],X.yrows||[])||(m.ynote||null)!==(X.ynote||null))bad.push('yield rows '+JSON.stringify([m.yrows,m.ynote]));
  if(X.hydrogen!==undefined&&(m.hydrogen||null)!==(X.hydrogen||null))bad.push('hydrogen '+m.hydrogen);if(X.hydrogen&&T.some(t=>t.includes(PRINTED.w2o.H2)))bad.push('the hydrogen volume drawn');
  if(X.limiting&&!((f.stations||[])[0]||{}).name.includes('(limiting)'))bad.push('the limiting reactant not marked');
  if(T.some(t=>/0\.09997|0\.04999/.test(t)))bad.push('a four-figure peroxide amount drawn');
  return [`stoichMap ${st}: ${X.given}${X.F.map(x=>' × '+x[0]+' / '+x[1]).join('')}${X.res?' = '+X.res:''}${X.cond?' ('+X.cond+')':''}${X.rev?'; the arrow reversed':''}${X.chip?'; chip "'+X.chip+'"':''}${X.yrows?'; '+X.yrows.join('; '):''}; struck ${cn.struck.join(', ')||'none'}, left ${cn.left.join(', ')}${X.badge?'; badge '+X.badge:''}`,!bad.length,bad]}];

/* 6. yieldLab */
const YST={mix:[null,'beakers'],pour:[null,'beakers'],filter:[null,'filter'],weigh:[0,'balance'],bars:[0,'bars'],'wet/weigh':[1,'balance'],'wet/bars':[1,'bars'],'wet/why':[1,'balance'],
  'torn/filter':[null,'filter'],'torn/weigh':[2,'balance'],'torn/bars':[2,'bars']};
const YCHIP={'wet/why':'too high','torn/bars':'too low'};
const yieldLab=st=>['yieldLab',st,m=>{const [run,kind]=YST[st],f=m.facts||{},bad=[],T=m.texts||[];
  if(f.kind!==kind)bad.push('drawing '+f.kind);if(m.eqAll!==YEQ||f.eq!==eqText(YEQ,{states:true}))bad.push('equation '+f.eq);
  if(m.mass!==MASSES[1]||!(Math.abs(m.th-W.th)<1e-12)||m.ths!==PRINTED.ty.g||m.th3!==PRINTED.ty.g3)bad.push('theoretical '+m.th);
  (m.runs||[]).forEach((r,i)=>{if(r.act!==W.runs[i].act||r.pcts!==PRINTED.pcts[i]||r.f!==W.runs[i].f||!(Math.abs(r.pct-W.runs[i].pct)<1e-9))bad.push('run '+i+' '+JSON.stringify(r))});if((m.runs||[]).length!==3)bad.push('runs');
  if((m.run==null?null:m.run)!==run)bad.push('run '+m.run);
  const act=run==null?null:W.runs[run].act;
  if(kind==='balance'){if(m.readout!==act+' g'||f.readout!==act+' g')bad.push('readout '+m.readout);if(f.line!=='mass of solid, paper subtracted')bad.push('balance line')}
  else if(m.readout)bad.push('readout on '+st);
  if(kind==='bars'){const Bs=f.bars||[];if(!eq(Bs.map(b=>b.label),['theoretical yield '+PRINTED.ty.g+' g','actual yield '+act+' g']))bad.push('bar labels '+JSON.stringify(Bs.map(b=>b.label)));
    const k=Bs.map(b=>b.w/b.mass);if(!(Bs.length===2&&Math.abs(k[0]-k[1])<1e-3*k[0]&&Math.abs(Bs[0].mass-W.th)<1e-12&&Bs[1].mass===+act))bad.push('bars not ∝ mass '+JSON.stringify(Bs));
    if(!f.mark||!(Math.abs(f.mark.x-f.mark.thEnd)<.01))bad.push('100% mark '+JSON.stringify(f.mark));
    if(m.pct!==PRINTED.pcts[run]+'%'||f.pct!==m.pct)bad.push('percent '+m.pct)}
  else if(m.pct||T.some(t=>/%/.test(t)))bad.push('a percent on '+st);
  const ch=YCHIP[st]||null;if((m.chip||null)!==ch||(f.chip||null)!==ch)bad.push('chip '+m.chip+' (facts '+ch+')');
  if(st==='wet/why'){if(!(f.drops>0)||f.wet!=='solid still wet')bad.push('the drops and "solid still wet"')}
  else if(f.drops||f.wet||T.includes('solid still wet'))bad.push('drops or "solid still wet" on '+st);
  if(kind==='filter'&&!!(f.flask||{}).torn!==(st==='torn/filter'))bad.push('torn paper '+JSON.stringify(f.flask));
  if(kind==='beakers'){if(!eq(f.labA,['CaCl₂ solution,',GIVEN.ty+' g CaCl₂'])||!eq(f.labB,['Na₂CO₃ solution','(excess)']))bad.push('beaker labels');
    if(st==='pour'?f.wsf!=='white solid forms':!!f.wsf)bad.push('white solid label '+f.wsf)}
  if((m.play||null)!==(st==='pour'?'mix':null))bad.push('play '+m.play);
  if(m.badge!==BADGE.lab||f.badge!==BADGE.lab||m.caption!==YCAP)bad.push('badge or caption');
  return [`yieldLab ${st}: ${kind}${st==='torn/filter'?', the torn paper':''}${run!=null?', run '+(run+1)+' ('+RUNS[run].n+(W.runs[run].given?', the given':', f '+RUNS[run].f)+'): actual '+act+' g':''}${kind==='bars'?', bars ∝ mass (theoretical '+PRINTED.ty.g+' g), the 100% mark at its end, '+PRINTED.pcts[run]+'%':''}${ch?', chip "'+ch+'"':''}${st==='wet/why'?', drops and "solid still wet"':''}; the badge and the caption`,!bad.length,bad]}];

const PS=['start','one','three','same'],HS=['start','h10','h20','h40','ratio'],XS=['split/start','split/end','split/count','mols'],
  GS=['hcl/start','hcl/end','hcl/ml','prop/given','prop/o2','prop/co2','avo/water','mol/three','mol/cold','sum'],SMS=Object.keys(SMX),YS=Object.keys(YST);
const STAGES=[...PS.map(pump),...HS.map(hofmann),...XS.map(rxn),...GS.map(gas),...SMS.map(stoich),...YS.map(yieldLab)];
/* the brief and the plan say 51 stages; their tables list 4 + 5 + 4 + 10 + 19 + 11 = 53 names, and every one is built */
if(STAGES.length!==53||SMS.length!==19)throw new Error('facts: '+STAGES.length+' stages');
module.exports={parse,eqParse,eqText,coefOf,balanced,uni,U,eq,has,joined,AMASS,CAP,YEQ,RUNS,MASSES,BOND,RADIUS,VMT,VMOF,COND,C0,WEQ,HCLEQ,PROPEQ,PEREQ,
  plain,roundDp,sigRound,sigOf,mmText,agrees,PRINTED,GIVEN,W,ARITH,SMX,cancel,PSTROKES,PPLAY,HVOL,HPLAY,YST,YCHIP,MODEL,HCAP,YCAP,BADGE,
  motionRun,motionStats,overlapRule,pressCheck,motionCheck,entryCheck,scheduleCheck,contrast,PANEL66,NO_MARKS,volConds,STAGES};
