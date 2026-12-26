// Lesson 11.1 facts (brief 01, A2 and B10), shared by scratch-check.js (the bench) and chem.js (the deck): the page's own data read from
// unit11/lesson-11-1.html itself (U2.NUCDATA.CHART and its date, U2.E3's element table, U2.nuc's constants, chemNuc's I131_MEV,
// forceTug's PAIRS and strong rule); every count, ratio, pair number, energy and chart count recomputed here independently of sims-111
// (decimal rounding on printed digits); the per-stage meta() facts of plan section 4 (STAGES); the moves (MOVES); the panel margin;
// WCAG contrast. Copied in part from parts/lessons/7-4/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin).
const fs=require('fs'),path=require('path');

/* ---------- the page's data ---------- */
const PAGE=path.join(__dirname,'../../../../../unit11/lesson-11-1.html');
const READ=fs.readFileSync(PAGE,'utf8'),LINES=READ.split('\n');
const grab=(re,what)=>{const m=re.exec(READ);if(!m)throw new Error('page: '+what);return m};
const chartLine=LINES.findIndex(l=>l.startsWith(' CHART:['));
if(chartLine<0)throw new Error('page: CHART');
const CHART_TEXT=LINES[chartLine].slice(' CHART:'.length,-1),CHART=JSON.parse(CHART_TEXT);
const CHART_DATE=grab(/date:"(\d{4}-\d\d-\d\d)"/,'NUCDATA date')[1];
const E3=JSON.parse(grab(/const DATA=(\[\{"z": 1,[^\n]*?\]);/,'U2.E3 DATA')[1]);
const ELEM=z=>{const d=E3[z-1];return {s:d.s,name:d.name.toLowerCase()}};
const [,U_MEV,MEV_J,NA]=grab(/const U_MEV=([\d.]+), MEV_J=([\d.e-]+), NA=([\d.e]+), C=/,'U2.nuc constants').map(Number);
const I131_MEV=+grab(/const I131_MEV=([\d.]+);/,'I131_MEV')[1];
const PAIRS_PAGE=new Function('return '+grab(/const PAIRS=(\[\['C-12'[^;]*\]);/,'forceTug PAIRS')[1])();
const STRONG_SRC=grab(/const strong=(d=>[^,]*?),\s*elec=/,'forceTug strong')[1];
const strongPage=new Function('return '+STRONG_SRC)();
const LIVE_TEXT=LINES.find(l=>l.startsWith('window.LIVE='));
const LIVE=LIVE_TEXT?JSON.parse(LIVE_TEXT.slice('window.LIVE='.length).replace(/;\s*$/,'')):null;

/* ---------- decimal arithmetic on printed digits (7.4's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const neg=v<0,s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;o=o.replace(/^0+(?=\d)/,'');return neg&&/[1-9]/.test(o)?'-'+o:o}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(Math.abs(+r)))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s).replace(/^-/,'');return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
const agrees=(x,v)=>{v=String(v);return v.includes('.')?roundDp(x,v.split('.')[1].length)===v:sigRound(x,sigOf(v))===v};
const sci=(x,n)=>{const e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return roundDp(m,n-1)+' × 10^'+e};

/* ---------- the lesson sheet's nuclides (A, Z), recomputed: N = A - Z, N/Z, Z(Z - 1)/2 ---------- */
const NUCS={i127:[127,53],i131:[131,53],xe131:[131,54],u238:[238,92],tc99m:[99,43,'m'],k40:[40,19],c12:[12,6],c13:[13,6],c14:[14,6],ca40:[40,20],fe56:[56,26],
  sn120:[120,50],pb208:[208,82],na23:[23,11],na24:[24,11],f18:[18,9],f19:[19,9],p31:[31,15],p32:[32,15],n13:[13,7],n14:[14,7],ra226:[226,88],bi209:[209,83],h2:[2,1],li6:[6,3],b10:[10,5]};
const NUC={};Object.entries(NUCS).forEach(([k,[A,Z,m]])=>{const e=ELEM(Z);NUC[k]={A,Z,N:A-Z,m:m||'',s:e.s,name:e.name+'-'+A+(m||'')}});
const ratio=n=>n.N/n.Z,pairs=Z=>Z*(Z-1)/2;
/* the lesson sheet's printed values: [what, computed, as printed] */
const KJ=I131_MEV*MEV_J*NA/1e3;
const ARITH=[['iodine-127 neutrons',NUC.i127.N,'74'],['iodine-131 neutrons',NUC.i131.N,'78'],['xenon-131 neutrons',NUC.xe131.N,'77'],['uranium-238 neutrons',NUC.u238.N,'146'],
  ['technetium-99m neutrons',NUC.tc99m.N,'56'],['potassium-40 neutrons',NUC.k40.N,'21'],['carbon-14 neutrons',NUC.c14.N,'8'],['lead-208 neutrons',NUC.pb208.N,'126'],
  ['iron-56 neutrons',NUC.fe56.N,'30'],['tin-120 neutrons',NUC.sn120.N,'70'],['radium-226 neutrons',NUC.ra226.N,'138'],['sodium-24 neutrons',NUC.na24.N,'13'],['fluorine-18 neutrons',NUC.f18.N,'9'],
  ['N/Z carbon-12',ratio(NUC.c12),'1.00'],['N/Z carbon-13',ratio(NUC.c13),'1.17'],['N/Z carbon-14',ratio(NUC.c14),'1.33'],['N/Z calcium-40',ratio(NUC.ca40),'1.00'],
  ['N/Z iron-56',ratio(NUC.fe56),'1.15'],['N/Z lead-208',ratio(NUC.pb208),'1.54'],['N/Z sodium-24',ratio(NUC.na24),'1.18'],['N/Z sodium-23',ratio(NUC.na23),'1.09'],
  ['pairs carbon-12',pairs(6),'15'],['pairs iron-56',pairs(26),'325'],['pairs tin-120',pairs(50),'1225'],['pairs lead-208',pairs(82),'3321'],['lead-208 extra neutrons',NUC.pb208.N-NUC.pb208.Z,'44'],
  ['iodine-131 kJ per mole (mantissa)',KJ/1e7,'9.37'],['iodine-131, about',KJ/1e7,'9.4'],['iodine-131 ÷ methane (mantissa)',KJ/890.8/1e5,'1.05'],['uranium-238 ÷ methane (mantissa)',4.12e8/890.8/1e5,'4.63'],
  ['carbon-14 ÷ methane (mantissa)',1.51e7/890.8/1e4,'1.70']];

/* ---------- the chart, recomputed from the page's CHART ---------- */
const cells=[];CHART.forEach(([n0,s],i)=>{for(let j=0;j<s.length;j++)if(s[j]!=='.')cells.push({Z:i+1,N:n0+j,m:s[j]})});
const stable=cells.filter(c=>c.m==='S'),grp=m=>m==='S'||m==='b'||m==='p'||m==='a'?m:'o';
const mode=(Z,N)=>{const c=cells.find(c=>c.Z===Z&&c.N===N);return c?c.m:null};
const COUNTS={known:cells.length,stable:stable.length,ee:stable.filter(c=>c.Z%2===0&&c.N%2===0).length,oo:stable.filter(c=>c.Z%2&&c.N%2).length,
  oddZ:stable.filter(c=>c.Z%2).length,ooNames:stable.filter(c=>c.Z%2&&c.N%2).map(c=>ELEM(c.Z).name+'-'+(c.Z+c.N)),
  noStable:Array.from({length:82},(_,i)=>i+1).filter(z=>!stable.some(c=>c.Z===z)),lastStableZ:Math.max(...stable.map(c=>c.Z)),
  heaviestNeqZ:stable.filter(c=>c.N===c.Z).reduce((b,c)=>c.Z>b.Z?c:b,{Z:0})};
COUNTS.one=COUNTS.stable-COUNTS.ee-COUNTS.oo;
/* the cells of a window by mode (S, b, p, a, o): the deck's light window Z 1 to 20, N 0 to 30; all window Z 0 to 100, N 0 to 163 */
const windowCounts=(z1,n1,stableOnly,region)=>{const o={};cells.forEach(c=>{if(c.Z>z1||c.N>n1)return;if(stableOnly&&c.m!=='S')return;const k=region?grp(c.m):c.m==='S'?'S':'known';o[k]=(o[k]||0)+1});return o};

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sameCount=(a,b)=>{const k=o=>Object.keys(o||{}).sort().map(x=>x+':'+o[x]).join();return k(a)===k(b)};
const near=(a,b,tol)=>Math.abs(a-b)<=tol;
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.4's PANEL74): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL=`window.__panel111=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0',MINUS='\u2212';

/* ---------- the stages, the moves, the captions (plan section 4; brief A1) ---------- */
const ORDER={eggs:['still','spin','open'],iodine:['salt','nuclei','fate'],change:['chem/before','chem/after','nuc/before','nuc/after'],nucleus:['i131','i131/AZ','u238','tc99m'],
  tug:['push','pull','far','pn','sum'],pairs:['c12/still','c12','bars','neutrons'],
  chart:['light/all','light/stable','light/line','all/stable','carbon','carbon/14','regions','arrows','lead','gaps','na24','na24/mode','f18','f18/mode'],evens:['all','split','oo']};
/* [animation, from, to, the move's time in ms (0: at once)]; every moving stage opens at rest on its own frame (review 01: pairs c12 from c12/still) */
const MOVES=[['eggs','still','spin',4000],['iodine','salt','nuclei',700],['change','chem/before','chem/after',1500],['change','nuc/before','nuc/after',1900],
  ['tug','pull','far',1500],['pairs','c12/still','c12',3000],['pairs','c12','bars',2200],['chart','light/all','light/stable',700],['chart','light/line','all/stable',1200],['evens','all','split',1200],
  ['eggs','spin','open',0],['iodine','nuclei','fate',0],['nucleus','i131','i131/AZ',0],['tug','push','pull',0],['pairs','bars','neutrons',0],['chart','light/stable','light/line',0],['evens','split','oo',0]];
const CAPTIONS={eggs:()=>null,iodine:s=>s==='salt'?null:'Each nucleus is a sketch with only a few of its particles drawn.',
  change:s=>s[0]==='c'?'Atom colors show the element. Electrons are not drawn.':'A sketch, not to scale: only a few particles are drawn.',
  nucleus:()=>'A sketch: only a few of its particles are drawn.',tug:()=>'A sketch: the arrows are not measured.',pairs:()=>'Only the protons are drawn. A sketch.',
  chart:()=>'Data: IAEA chart of nuclides (2023). Each square is one nuclide.',evens:s=>s==='oo'?'Every nucleon drawn; not to scale.':null};
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const noNum=t=>!/\d/.test(t);
/* eggs: no number, the labels per stage */
const EGGL={still:['egg 1','egg 2'],spin:['egg 1','egg 2','spins smoothly','wobbles, then stops'],open:['egg 1','egg 2','hard-boiled: solid inside','raw: liquid inside']};
for(const st of ORDER.eggs)add('eggs',st,m=>{const c=m.cur||{};return [`eggs ${st}: labels ${(c.texts||[]).join(', ')}; no number drawn; ${st==='spin'?'egg 2 stops by '+m.egg2Stops+' ms of '+m.dur+' ms, tilting ± '+m.tilt+'°':''}${st==='open'?'cut in half':''}`,
  !m.live&&eq((c.texts||[]).slice().sort(),EGGL[st].slice().sort())&&(c.texts||[]).filter(t=>!/^egg [12]$/.test(t)).every(noNum)&&(st!=='spin'||m.dur===4000&&m.egg2Stops===2000&&m.tilt===12&&c.stop1&&c.stop2)&&(st!=='open'||c.cut===true)&&m.caption===null,m]});
/* iodine: the real counts, the drawn discs (neutrons outnumber protons in both sketches), the chips, the fate */
for(const st of ORDER.iodine)add('iodine',st,m=>{const c=m.cur||{},N=c.nuclei||[],t=c.texts||[];
  const chips=['iodine-127','53 protons','74 neutrons','iodine-131','53 protons','78 neutrons','+ 4 neutrons'];
  return [`iodine ${st}: ${N.map(n=>n.name+' '+n.Z+'/'+n.N+', drawn '+n.discs.p+' p + '+n.discs.n+' n, outline '+n.outline).join('; ')||'the shaker and the capsule'}; texts ${t.join(' | ')}`,
    !m.live&&eq(m.real.map(r=>[r.name,r.Z,r.N]),[['iodine-127',53,74],['iodine-131',53,78]])&&(st==='salt'?!N.length&&t.includes('iodized salt')&&t.includes('treatment capsule'):
      N.length===2&&N.every(n=>n.discs.n>n.discs.p)&&eq(N.map(n=>[n.discs.p,n.discs.n]),[[8,11],[8,13]])&&chips.every(x=>t.includes(x))&&N[1].outline===(st==='fate'?'dashed':'solid')&&
      (st!=='fate'||t.includes('lasts indefinitely')&&t.includes('half of any sample')&&t.includes('decays in 8.02 days')))&&m.caption===CAPTIONS.iodine(st),m]});
/* change: the same atoms by element, the nucleus counts and names, the electron the smallest disc, the ring --ink */
for(const st of ORDER.change)add('change',st,m=>{const c=m.cur||{};
  if(st[0]==='c')return [`change ${st}: atoms before ${JSON.stringify(m.atomsBefore)}, after ${JSON.stringify(m.atomsAfter)} (the same by element); sizes H ${c.sizes&&c.sizes.H}, C ${c.sizes&&c.sizes.C}, O ${c.sizes&&c.sizes.O} px; formulas ${m.formulas.join(', ')}; chip ${c.chip}`,
    !m.live&&sameCount(m.atomsBefore,{C:1,H:4,O:4})&&sameCount(m.atomsAfter,m.atomsBefore)&&sameCount(c.before,c.after)&&c.sizes&&c.sizes.H>=60&&near(c.sizes.C/c.sizes.H,1.77/1.20,.002)&&near(c.sizes.O/c.sizes.H,1.50/1.20,.002)&&near(c.sizes.H,76.8,.01)&&
      c.chip===(st==='chem/after'?'same atoms: C, H, O':null)&&m.caption===CAPTIONS.change(st),m];
  const after=st==='nuc/after',want=after?NUC.xe131:NUC.i131;
  return [`change ${st}: chips ${(c.chips||[]).join(', ')}; counts ${c.counts&&c.counts.Z}/${c.counts&&c.counts.N}; the ring --${c.ring&&c.ring.color}; drawn ${c.drawn&&c.drawn.p} p + ${c.drawn&&c.drawn.n} n${after?'; the electron '+c.eR*2+' px (nucleons '+c.nR*2+' px), the smallest shape '+c.minShape+' px':''}`,
    !m.live&&eq(c.chips,[want.name,want.Z+' protons',want.N+' neutrons'])&&c.counts.Z===want.Z&&c.counts.N===want.N&&m.nucleus.before.name==='iodine-131'&&m.nucleus.after.name==='xenon-131'&&
      m.nucleus.before.Z===53&&m.nucleus.before.N===78&&m.nucleus.after.Z===54&&m.nucleus.after.N===77&&c.ring.color==='ink'&&eq(c.drawn,after?{p:9,n:10}:{p:8,n:11})&&
      (!after||c.eR<c.nR&&2*c.eR===60&&c.minShape===63&&(c.texts||[]).includes('fast electron (e^−)'))&&(after||!(c.texts||[]).some(t=>/xenon|54|electron/.test(t)))&&m.caption===CAPTIONS.change(st),m]});
/* nucleus: A, Z per stage; no count chip */
const NUCLW={i131:NUC.i131,'i131/AZ':NUC.i131,u238:NUC.u238,tc99m:NUC.tc99m};
for(const st of ORDER.nucleus)add('nucleus',st,m=>{const c=m.cur||{},n=NUCLW[st],t=c.texts||[];
  return [`nucleus ${st}: ${t.slice(0,3).join(' ')} (A ${m.A}${m.m}, Z ${m.Z}, N ${m.N}: ${n.name}); callouts ${m.callouts.length}; leaders ${(c.leaders||[]).map(l=>l.to+' '+l.gap+' px short').join(', ')||'none'}; drawn ${c.discs&&c.discs.p} p + ${c.discs&&c.discs.n} n; no count chip`,
    !m.live&&(c.leaders||[]).length===(st==='i131'?0:st==='tc99m'?3:2)&&(c.leaders||[]).every(l=>l.gap>=8)&&m.A===n.A&&m.Z===n.Z&&m.N===n.N&&m.m===n.m&&m.name===n.name&&t[0]===String(n.A)+n.m&&t[1]===String(n.Z)&&t[2]===n.s&&t.includes(n.name)&&
      !t.some(x=>/^\d+ (protons|neutrons)$/.test(x))&&m.callouts.length===(st==='i131'?0:st==='tc99m'?4:3)&&c.discs&&c.discs.p===Math.round(19*n.Z/n.A)&&c.discs.p+c.discs.n===19&&m.caption===CAPTIONS.nucleus(st),m]});
/* tug: the page's rule; the words beside every pair; push dashed */
const PULL=220,PUSH=140;
for(const st of ORDER.tug)add('tug',st,m=>{const c=m.cur||{},a=(c.arrows||[])[0]||{},t=c.texts||[],cnt=w=>t.filter(x=>x===w).length;
  if(st==='sum')return [`tug sum: ${c.links} pull links to touching neighbours (${c.linkW} px solid --pull, over the discs), ${c.pushLines} push lines to the other protons (${c.pushW} px dashed; ${c.protons} protons of ${c.discs}, discs ${c.disc} px); labels ${t.join(', ')}`,
    !m.live&&c.pushLines===c.protons-1&&c.links>=2&&c.linkW===8&&c.linkOver===true&&c.pushW===4&&eq(c.pushDash,[14,10])&&c.disc>=100&&t.includes('pull: only near neighbors')&&t.includes('push: every other proton')&&m.caption===CAPTIONS.tug(st),m];
  const d=st==='far'?3:1,pp=st!=='pn',pushOn=st!=='pn',pullOn=st!=='push';
  const wantPush=pp&&pushOn?PUSH/(d*d):0,wantPull=pullOn?PULL*strongPage(d):0;
  return [`tug ${st}: ${d} fm (${m.ppf} px per fm, discs ${m.disc} px); push ${a.push} px (${PUSH} ÷ d² = ${wantPush.toFixed(2)}${a.pushDash?', dashed':''}), pull ${a.pull} px (the page's rule: ${wantPull.toFixed(2)}); heads ${a.head} px; words push ${cnt('push')}, pull ${cnt('pull')}`,
    !m.live&&near(a.d,d,1e-6)&&near(a.push,wantPush,.01)&&near(a.pull,wantPull,.01)&&a.pushDash===(wantPush>0)&&a.head===60&&m.ppf===200&&m.disc===120&&
      cnt('push')===(wantPush>0?2:0)&&cnt('pull')===(wantPull>.5?2:0)&&(st!=='far'||t.includes('beyond its reach: no pull'))&&(st!=='pn'||t.includes('no charge: no push'))&&
      t.includes('1 fm = 10^{'+MINUS+'15} m')&&m.caption===CAPTIONS.tug(st)&&eq(m.rule.pullAt.map(([x,v])=>v),[1,2,2.5,3].map(x=>PULL*strongPage(x))),m]});
/* pairs: Z(Z - 1)/2 from the page's PAIRS; lengths in that ratio; 15 lines */
for(const st of ORDER.pairs)add('pairs',st,m=>{const c=m.cur||{},B=c.bars||[];
  const want=PAIRS_PAGE.map(([n,Z,N])=>({Z,N,pairs:pairs(Z)}));
  const ratioOK=st==='c12'||st==='c12/still'||B.length===4&&B.every((b,i)=>near(b.len/c.Lmax,want[i].pairs/want[3].pairs,2e-4));
  return [`pairs ${st}: ${m.pairs.map(p=>p.name+' '+p.Z+' → '+p.pairs).join(', ')} (Z(Z − 1)/2 of the page's PAIRS); ${st[0]==='c'?c.lines+' lines, the chip "'+c.chip+'"':'bars '+B.map(b=>b.len).join(', ')+' px of '+c.Lmax+' (carbon-12 a '+(B[0]&&B[0].len)+' px stub)'}${st==='neutrons'?'; chips '+m.neutronChips.join(', '):''}`,
    !m.live&&eq(m.pairs.map(p=>[p.Z,p.N,p.pairs]),want.map(w=>[w.Z,w.N,w.pairs]))&&eq(m.pairs.map(p=>p.pairs),[15,325,1225,3321])&&ratioOK&&
      (st!=='c12'||c.lines===15&&c.chip==='15 pairs push apart')&&(st!=='c12/still'||c.lines===0&&c.chip===null&&m.lines===0)&&(st!=='neutrons'||eq(m.neutronChips,['6 neutrons','30 neutrons','70 neutrons','126 neutrons','44 more neutrons than protons']))&&m.caption===CAPTIONS.pairs(st),m]});
/* the axis titles beside their axes (review 01 P1): "neutrons, N" wholly above the plot, starting at the N axis; "protons, Z" under the plot,
   centred on it; neither right of the plot */
const titlesOK=T=>{if(!T)return false;const [x0,y0,x1,y1]=T.axis,N=T.N,Z=T.Z;return N[3]<=y0&&N[0]>=x0&&N[0]<=x0+12&&N[2]<=x1+400&&Z[1]>=y1+50&&Math.abs((Z[0]+Z[2])/2-(x0+x1)/2)<1&&N[0]<x1&&Z[2]<=x1+((Z[2]-Z[0])/2)};
/* chart: the drawn cells by mode in the window equal CHART's; the rings' modes; no decay color before regions; the arrows' steps */
const RINGMODE={'light/line':[[20,20,'S']],'all/stable':[[26,30,'S'],[82,126,'S']],carbon:[[6,8,'b']],'carbon/14':[[6,8,'b']],lead:[[83,126,'a']],na24:[[11,13,'b'],[11,12,'S']],'na24/mode':[[11,13,'b'],[11,12,'S']],f18:[[9,9,'p'],[9,10,'S']],'f18/mode':[[9,9,'p'],[9,10,'S']]};
for(const st of ORDER.chart)add('chart',st,m=>{const c=m.cur||{},light=m.window==='light',stableOnly=!['light/all','regions','arrows','na24','na24/mode','f18','f18/mode'].includes(st),region=st==='regions'||st==='arrows';
  const want=windowCounts(light?20:100,light?30:163,stableOnly,region);
  if(st==='carbon'||st==='carbon/14')want.outlined=1;if(st==='na24/mode'){want.b=1;want.known--}if(st==='f18/mode'){want.p=1;want.known--}
  const rings=(c.rings||[]).map(r=>[r.Z,r.N,r.mode]),noDecay=!region&&!/mode$/.test(st);
  const arrowsOK=st!=='arrows'||(c.arrows||[]).length===3&&c.arrows.every(a=>eq([a.dZ,a.dN],{b:[1,-1],p:[-1,1],a:[-2,-2]}[a.m])&&Math.sign(a.screen[0])===Math.sign(a.dZ)&&Math.sign(a.screen[1])===-Math.sign(a.dN)&&a.head===60&&a.tipMode==='S');
  return [`chart ${st}: drawn ${JSON.stringify(c.drawn)} (CHART in the ${m.window} window: ${JSON.stringify(want)}); rings ${rings.map(r=>r.join('/')).join(', ')||'none'}; decay colors ${m.decayColors.join('')||'none'}; least label-to-cell ${c.leastLabelToCell} px${st==='arrows'?'; arrows '+c.arrows.map(a=>a.m+' ('+a.dZ+', '+a.dN+')').join(', '):''}`,
    !m.live&&eq(c.drawn,want)&&eq(rings,RINGMODE[st]||[])&&(noDecay?m.decayColors.length===0:true)&&(st!=='na24/mode'||eq(m.decayColors,['b']))&&(st!=='f18/mode'||eq(m.decayColors,['p']))&&
      c.leastLabelToCell>=2&&arrowsOK&&m.counts.stable===COUNTS.stable&&m.counts.ee===COUNTS.ee&&m.counts.oo===COUNTS.oo&&eq(m.counts.noStable,[43,61])&&m.counts.lastStableZ===82&&
      m.counts.heaviestNeqZ.Z===20&&m.date===CHART_DATE&&m.caption===CAPTIONS.chart(st)&&(region?eq(c.key,['stable','beta decay','a proton becomes a neutron','alpha decay','other'])&&eq(c.other,{fill:'card2',edge:'muted',lw:1}):c.key===null)&&titlesOK(c.titles)&&c.labelPx===(light?44:36),m]});
/* evens: 140, 100 and 4 from CHART; lengths in proportion; the four odd-odd names */
for(const st of ORDER.evens)add('evens',st,m=>{const c=m.cur||{},S=c.segs||[];
  return [`evens ${st}: ${m.total} stable = ${m.ee} even-even + ${m.one} one odd + ${m.oo} odd-odd (CHART: ${COUNTS.stable}, ${COUNTS.ee}, ${COUNTS.one}, ${COUNTS.oo}); bars ${S.map(s=>s.w).join(', ')} px; ${st==='oo'?(c.nuclei||[]).map(n=>n.name+' '+n.drawn.p+' p + '+n.drawn.n+' n').join(', '):''}`,
    !m.live&&m.total===COUNTS.stable&&m.ee===COUNTS.ee&&m.one===COUNTS.one&&m.oo===COUNTS.oo&&eq(m.ooNames,COUNTS.ooNames)&&(st==='oo'?S.length===0&&(c.nuclei||[]).every(n=>n.disc>=60):S.length===3&&c.thick>=60)&&S.every((s,i)=>near(s.w/S.reduce((a,x)=>a+x.w,0),[m.ee,m.one,m.oo][i]/m.total,1e-3))&&
      (st!=='oo'||eq((c.nuclei||[]).map(n=>[n.name,n.drawn.p,n.drawn.n]),[['hydrogen-2',1,1],['lithium-6',3,3],['boron-10',5,5],['nitrogen-14',7,7]]))&&m.caption===CAPTIONS.evens(st),m]});
if(STAGES.length!==40)throw new Error('facts: '+STAGES.length+' stages');
const NO_MARKS=/…|\.\.\./;

module.exports={sameCount,PAGE,READ,CHART,CHART_TEXT,CHART_DATE,E3,ELEM,U_MEV,MEV_J,NA,I131_MEV,KJ,PAIRS_PAGE,STRONG_SRC,strongPage,LIVE,NUC,ratio,pairs,ARITH,cells,stable,mode,COUNTS,windowCounts,
  plain,roundDp,sigRound,sigOf,agrees,sci,eq,near,contrast,PANEL,NB,MINUS,ORDER,MOVES,CAPTIONS,STAGES,NO_MARKS,PULL,PUSH};
