// Lesson 11.2 facts (brief 01, A2 and B10), shared by scratch-check.js (the bench) and chem.js (the deck): the page's own data read from
// unit11/lesson-11-2.html itself (U2.NUCDATA.CHART and its date, U2.E3's element table, SERIES, RAYS, PASS, SHIELDS, PARENTS, window.LIVE);
// every A, Z, N, sum, count, step and share recomputed here independently of sims-112; the per-stage meta() facts of plan section 4 and
// brief A1's physical sense (STAGES); the moves (MOVES); the captions; the panel margin; WCAG contrast. Copied in part from
// parts/lessons/11-1/facts.js (plain, roundDp, sigRound, agrees, contrast, the panel margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the page's data ---------- */
const PAGE=path.join(__dirname,'../../../../../unit11/lesson-11-2.html');
const READ=fs.readFileSync(PAGE,'utf8'),LINES=READ.split('\n');
const grab=(re,what)=>{const m=re.exec(READ);if(!m)throw new Error('page: '+what);return m};
const chartLine=LINES.findIndex(l=>l.startsWith(' CHART:['));
if(chartLine<0)throw new Error('page: CHART');
const CHART_TEXT=LINES[chartLine].slice(' CHART:'.length,-1),CHART=JSON.parse(CHART_TEXT);
const CHART_DATE=grab(/date:"(\d{4}-\d\d-\d\d)"/,'NUCDATA date')[1];
const E3=JSON.parse(grab(/const DATA=(\[\{"z": 1,[^\n]*?\]);/,'U2.E3 DATA')[1]);
const ELEM=z=>{const d=E3[z-1];return {s:d.s,name:d.name.toLowerCase()}};
const lit=(re,what)=>new Function('return '+grab(re,what)[1])();
const SERIES_PAGE=lit(/const SERIES=(\[\[238[\s\S]*?\]\]);/,'SERIES');
const PASS_PAGE=lit(/const PASS=(\{alpha:[^;]*\});/,'PASS');
const SHIELDS_PAGE=lit(/const SHIELDS=(\[[^;]*\]);/,'SHIELDS');
const PARENTS_PAGE=lit(/const PARENTS=(\[\['uranium-238'[\s\S]*?\]\]);/,'PARENTS');
const RAYS_PAGE=lit(/const RAYS=(\{\s*alpha:\{[\s\S]*?\}\});/,'RAYS');
const LIVE_TEXT=LINES.find(l=>l.startsWith('window.LIVE='));
const LIVE=LIVE_TEXT?JSON.parse(LIVE_TEXT.slice('window.LIVE='.length).replace(/;\s*$/,'')):null;

/* ---------- decimal arithmetic on printed digits (7.4's facts through 11.1's, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const neg=v<0,s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;o=o.replace(/^0+(?=\d)/,'');return neg&&/[1-9]/.test(o)?'-'+o:o}

/* ---------- nuclides, recomputed from the page's element table: N = A - Z, the name as the page writes it ---------- */
const nuclide=(A,Z,m)=>{const e=ELEM(Z);return {A,Z,N:A-Z,m:m||'',s:e.s,name:e.name+'-'+A+(m||'')}};
const NUCS={u238:[238,92],th234:[234,90],pa234m:[234,91,'m'],u234:[234,92],th230:[230,90],ra226:[226,88],rn222:[222,86],po218:[218,84],pb214:[214,82],
  bi214:[214,83],po214:[214,84],pb210:[210,82],bi210:[210,83],po210:[210,84],pb206:[206,82],am241:[241,95],np237:[237,93],i131:[131,53],xe131:[131,54],
  tc99m:[99,43,'m'],tc99:[99,43],c14:[14,6],n14:[14,7],sr90:[90,38],y90:[90,39],co60:[60,27],ni60:[60,28],p32:[32,15],s32:[32,16],si32:[32,14],p31:[31,15],
  al28:[28,13],th232:[232,90],pb208:[208,82],u235:[235,92],pb207:[207,82],he4:[4,2],ra228:[228,88],u226:[226,92],
  f18:[18,9],o18:[18,8],i125:[125,53],te125:[125,52],o15:[15,8],n15:[15,7],k40:[40,19],ar40:[40,18],ca40:[40,20]};
const NUC={};Object.entries(NUCS).forEach(([k,[A,Z,m]])=>{NUC[k]=nuclide(A,Z,m)});
/* the particles and the decays (OpenStax 21.2, as the page's U2.nuc PART and decay): alpha (4, 2), beta (0, −1), gamma (0, 0) */
const PART={alpha:{A:4,Z:2},beta:{A:0,Z:-1},gamma:{A:0,Z:0}};
const decayOf=(n,k)=>k==='a'?nuclide(n.A-4,n.Z-2):k==='b'?nuclide(n.A,n.Z+1):nuclide(n.A,n.Z);
const sums=side=>side.reduce((s,x)=>{const q=typeof x==='string'?PART[x]:x;return {A:s.A+q.A,Z:s.Z+q.Z}},{A:0,Z:0});

/* ---------- the series, recomputed from the page's SERIES ---------- */
const SER_PATH=SERIES_PAGE.map(([A,Z,m,mode,hl])=>({A,Z,N:A-Z,m,mode,hl,name:nuclide(A,Z,m).name}));
const SER_STEPS=SER_PATH.slice(0,-1).map((p,i)=>({mode:p.mode,dZ:SER_PATH[i+1].Z-p.Z,dN:SER_PATH[i+1].N-p.N}));
const SER_COUNT={alpha:SER_STEPS.filter(s=>s.mode==='a').length,beta:SER_STEPS.filter(s=>s.mode==='b').length,steps:SER_STEPS.length};
const RADON=SER_PATH.findIndex(p=>p.A===222&&p.Z===86);
let ONLY={Z:SER_PATH[0].Z,N:SER_PATH[0].N};const ONLY_PATH=[ONLY];for(let i=0;i<SER_COUNT.alpha;i++){ONLY={Z:ONLY.Z-2,N:ONLY.N-2};ONLY_PATH.push(ONLY)}
/* the chart's cells (CHART) and the stable ones; the stable cells of Z 76 (the alpha-only end lies above them all) */
const cells=[];CHART.forEach(([n0,s],i)=>{for(let j=0;j<s.length;j++)if(s[j]!=='.')cells.push({Z:i+1,N:n0+j,m:s[j]})});
const stable=cells.filter(c=>c.m==='S');
const mode=(Z,N)=>{const c=cells.find(c=>c.Z===Z&&c.N===N);return c?c.m:null};
const STABLE_Z76=stable.filter(c=>c.Z===76).map(c=>c.N);
const inWin=(c,w)=>c.Z>=w.z0&&c.Z<=w.z1&&c.N>=w.n0&&c.N<=w.n1;
const WIN={close:{z0:88,z1:93,n0:142,n1:147},full:{z0:80,z1:93,n0:122,n1:147}};
/* the counting rule (§11.2.4): alpha = the drop in A ÷ 4, Z after them = Z0 − 2 alpha, beta = Z1 − that */
const count=(A0,Z0,A1,Z1)=>{const a=(A0-A1)/4,z=Z0-2*a;return {alpha:a,zAfter:z,beta:Z1-z}};

/* ---------- the shields: tracks reaching the detector after each shield = round(5 × the page's share) ---------- */
const TRACKS=5,SHIELD_THICK={paper:8,aluminum:20,lead:140};
const passN=(k,i)=>Math.round(TRACKS*PASS_PAGE[k][i]);

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,tol)=>Math.abs(a-b)<=tol;
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (11.1's PANEL111): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL=`window.__panel112=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0',MINUS='\u2212';

/* ---------- the stages, the moves, the captions (plan section 4; brief A1) ---------- */
const ORDER={detector:['ceiling','open','alpha'],field:['off','on','alpha','beta','gamma','all'],kinds:['alpha','beta','gamma'],shields:['none','paper','aluminum','lead'],
  body:['skin','house','lung'],decay:['alpha/before','alpha/after','beta/before','beta/after','gamma/before','gamma/after'],
  series:['start','step1','step2','path','radon','alphaonly','ends']};
/* [animation, from, to, the move's time in ms (0: at once)]; every moving stage opens at rest on its own frame and plays on the next press */
const MOVES=[['detector','ceiling','open',700],['field','off','on',1500],['field','on','alpha',500],['field','alpha','beta',500],['field','beta','gamma',500],['field','gamma','all',500],
  ['shields','none','paper',1200],['shields','paper','aluminum',1200],['shields','aluminum','lead',1200],
  ['decay','alpha/before','alpha/after',1200],['decay','beta/before','beta/after',1900],['decay','gamma/before','gamma/after',1200],
  ['series','start','step1',700],['series','step1','step2',700],['series','step2','path',4200],['series','radon','alphaonly',1200],
  ['detector','open','alpha',0],['kinds','alpha','beta',0],['kinds','beta','gamma',0],['body','skin','house',0],['body','house','lung',0],['series','path','radon',0]];
const CAPTIONS={detector:s=>s==='ceiling'?null:'A sketch, not to scale.',field:()=>'The sizes of the bends are a sketch.',kinds:()=>'Not to scale.',
  shields:s=>s==='aluminum'||s==='lead'?'A sketch: thin aluminum, inches of lead. Amounts are not measured.':'A sketch. Amounts are not measured.',body:()=>'A sketch, not to scale.',
  decay:()=>'A sketch: only a few of its particles are drawn.',series:()=>'Data: IAEA chart of nuclides (2023). Each square is one nuclide.'};
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const has=(t,x)=>(t||[]).includes(x);
/* detector: the labels per stage; the six tracks end on the chamber's inner wall, none in or past the case */
for(const st of ORDER.detector)add('detector',st,m=>{const c=m.cur||{},T=c.tracks||[],t=c.texts||[];
  return [`detector ${st}: labels ${t.join(' | ')}${st==='alpha'?'; '+T.length+' tracks (8 px --alpha), each ending on the chamber\'s inner wall (gaps '+T.map(x=>x.gap).join(', ')+' px), none in the case':''}`,
    !m.live&&has(t,'smoke detector')&&(st==='ceiling'?t.length===1&&c.inset===null:has(t,'americium-241:')&&has(t,'a tiny radioactive speck')&&c.inset!==null)&&
      (st==='alpha'?T.length===6&&T.every(x=>x.inside&&x.onWall&&!x.inCase)&&has(t,'its alpha particles')&&has(t,'stop inside the case')&&m.trackW===8:T.length===0&&!has(t,'its alpha particles'))&&
      c.speck.d>=60&&m.caption===CAPTIONS.detector(st),m]});
/* field: the plates, the neutral stages (--ink tracks, equal widths, no track label), the code styles, the physics of the bends */
const FLAB={alpha:'alpha (\u03b1)',beta:'beta (\u03b2)',gamma:'gamma (\u03b3)',all:['alpha (\u03b1): +2, heavy','beta (\u03b2): '+MINUS+'1, light','gamma (\u03b3): no charge']};
for(const st of ORDER.field)add('field',st,m=>{const c=m.cur||{},T=c.tracks||[],t=c.texts||[],[A,B,G]=T,neutral=st==='off'||st==='on';
  const trackLab=t.filter(x=>/^(alpha|beta|gamma) \(/.test(x)),want=neutral?[]:st==='all'?FLAB.all:[FLAB[st]];
  const physics=st==='off'?A.dy===0&&B.dy===0:A.dir==='up'&&B.dir==='down'&&G.dir==='straight'&&near(c.ratio,4,.5)&&A.straightBeyond<=.01&&B.straightBeyond<=.01&&A.flatBefore<=.01&&B.flatBefore<=.01&&
    B.entry.every(e=>eq(e,B.entry[0]))&&c.plates.top===MINUS&&c.plates.bottom==='+';
  const styles=neutral?T.every(x=>x.color==='ink'&&x.width===6&&x.op===1)&&B.n===4&&B.fan.every(f=>f===1):
    st==='alpha'?A.color==='alpha'&&A.width===8&&A.op===1&&B.op===.3&&G.op===.3:st==='beta'?B.color==='beta'&&B.width===4&&B.op===1&&eq(B.fan,[.85,.95,1.05,1.15])&&A.op===.3&&G.op===.3:
    st==='gamma'?G.color==='gam'&&G.wave===10&&G.op===1&&A.op===.3&&B.op===.3:A.color==='alpha'&&B.color==='beta'&&G.color==='gam'&&T.every(x=>x.op===1);
  const labOK=eq(trackLab,want)&&(c.trackLabels||[]).every(l=>l.gap>=8)&&(st==='off'?has(t,'one beam')&&eq(c.plates.labels,['plate','plate']):!has(t,'one beam')&&eq(c.plates.labels,['negative plate','positive plate']));
  return [`field ${st}: plates ${c.plates.top||'uncharged'} on top, ${c.plates.bottom||'uncharged'} below; alpha ${A.dir} ${A.dy} px, beta ${B.dir} ${B.dy} px (fan ${B.dys.join(', ')}; ratio ${c.ratio}), gamma ${G.dir}; straight beyond the plates (${A.straightBeyond}, ${B.straightBeyond} px), flat before them; tracks ${T.map(x=>x.kind+' '+x.color+' '+x.width+' px at '+x.op).join(', ')}; track labels ${trackLab.join(' | ')||'none'}${(c.trackLabels||[]).length?' (clear of every track by '+c.trackLabels.map(l=>l.gap).join(', ')+' px)':''}`,
    !m.live&&physics&&styles&&labOK&&m.neutral===neutral&&m.caption===CAPTIONS.field(st),m]});
/* kinds: the particles drawn per panel and the labels */
const KLAB=[['alpha particle (\u03b1)','2 protons + 2 neutrons','charge +2','mass about 4 u'],['beta particle (\u03b2)','a fast electron','charge '+MINUS+'1','mass about 1/1,836','of a proton'],
  ['gamma ray (\u03b3)','light: a photon','no charge','no mass']];
for(const st of ORDER.kinds)add('kinds',st,m=>{const c=m.cur||{},P=c.panels||[],n=ORDER.kinds.indexOf(st)+1;
  return [`kinds ${st}: ${P.map(p=>p.kind+' '+(p.discs?p.discs+' disc'+(p.discs>1?'s':'')+(p.marked?' ('+p.marked+' marked)':''):'a wave, '+p.wavelengths+' wavelengths')).join('; ')}; labels ${P.map(p=>p.labels.join(' / ')).join(' | ')}`,
    !m.live&&P.length===n&&(!P[0]||P[0].discs===4&&P[0].protons===2&&P[0].neutrons===2&&P[0].marked===2&&P[0].ring==='alpha')&&(!P[1]||P[1].discs===1&&P[1].electrons===1)&&(!P[2]||P[2].discs===0&&P[2].waves===1&&P[2].wavelengths===3)&&
      P.every((p,i)=>eq(p.labels,KLAB[i]))&&m.caption===CAPTIONS.kinds(st),m]});
/* shields: tracks per lane, the order and thicknesses, the stops at the faces, gamma inside the lead */
for(const st of ORDER.shields)add('shields',st,m=>{const c=m.cur||{},n=ORDER.shields.indexOf(st),S=c.shields||[],L=c.lanes||[];
  const want=['alpha','beta','gamma'].map(k=>n?passN(k,n):TRACKS);
  const order=S.map(s=>s.name),thick=S.map(s=>s.w),faces=Object.fromEntries(S.map(s=>[s.name,s.x]));
  const stops=L.every(l=>l.tracks.length===TRACKS&&l.tracks.every(q=>q.stop==='detector'?near(q.reach,c.detector,4.5):l.k==='gamma'?q.stop==='lead'&&q.end>faces.lead+2&&q.end<faces.lead+SHIELD_THICK.lead-2:near(q.reach,faces[q.stop],.6)));
  const gam=L[2]?L[2].tracks.filter(q=>q.stop==='lead').map(q=>q.end):[],stagger=new Set(gam.map(x=>Math.round(x))).size===gam.length;
  return [`shields ${st}: ${order.join(', ')||'no shield'} (${thick.join(', ')||'-'} px thick); tracks reaching the detector ${L.map(l=>l.k+' '+l.reach).join(', ')} (round(5 × PASS): ${want.join(', ')}); each stopped alpha and beta track ends at its shield's face; ${gam.length} gamma tracks stop inside the lead at ${gam.join(', ')} (staggered); ${c.pitch} px apart`,
    !m.live&&eq(order,['paper','aluminum','lead'].slice(0,n))&&eq(thick,[8,20,140].slice(0,n))&&eq(L.map(l=>l.reach),want)&&stops&&(n<3||gam.length===3&&stagger)&&
      c.pitch>=24&&c.pitch<=28&&(st!=='lead'||has(c.texts,'some get through'))&&m.caption===CAPTIONS.shields(st),m]});
/* body: the skin tracks end inside the outer layer; the radon atoms; the lung tracks end inside lining cells */
for(const st of ORDER.body)add('body',st,m=>{const c=m.cur||{},t=c.texts||[],S=c.skin||{},H=c.house,U=c.lung;
  const want={skin:['alpha source','the outer layer stops alpha','outer layer of skin','living cells'],house:['alpha source','the outer layer','stops alpha','living cells','rocks and soil with uranium','radon-222 gas','seeps up'],
    lung:['alpha source','the outer layer','stops alpha','living cells','cells that line the lung','alpha particles hit','living cells']}[st];
  return [`body ${st}: skin ${S.wide?'the whole room':'the left column'}, ${(S.tracks||[]).length} alpha tracks ending inside the outer layer (${(S.tracks||[]).filter(x=>x.inOuter).length}); ${H?H.atoms.length+' radon atoms, 60 px, centres '+H.apart+' px apart or more (two inside the room: '+H.inside+')':''}${U?U.tracks.length+' alpha tracks into lining cells ('+U.tracks.filter(x=>x.inCell).length+' end inside a cell)':''}; labels ${t.filter(x=>x!=='Rn').join(' | ')}`,
    !m.live&&(S.tracks||[]).length===4&&S.tracks.every(x=>x.inOuter)&&S.wide===(st==='skin')&&(st!=='house'||H&&H.atoms.length===4&&H.inside&&H.apart>=80)&&(st!=='lung'||U&&U.tracks.length===2&&U.tracks.every(x=>x.inCell))&&
      eq(t.filter(x=>x!=='Rn'),want)&&m.caption===CAPTIONS.body(st),m]});
/* decay: the real counts and names (recomputed), the discs drawn before and after, the chips */
const DECW={a:[NUC.u238,decayOf(NUC.u238,'a')],b:[NUC.i131,decayOf(NUC.i131,'b')],g:[NUC.tc99m,NUC.tc99]};
for(const st of ORDER.decay)add('decay',st,m=>{const c=m.cur||{},k=st[0]==='a'?'a':st[0]==='b'?'b':'g',[P,Dn]=DECW[k],after=/after$/.test(st),n=after?Dn:P,d=c.drawn||{};
  const drawnOK=k==='a'?(after?d.p===6&&d.n===11&&eq(d.out,{p:2,n:2}):d.p===8&&d.n===13):k==='b'?(after?d.p===9&&d.n===10:d.p===8&&d.n===11):d.p===8&&d.n===11;
  const t=c.texts||[];
  return [`decay ${st}: chips ${(c.chips||[]).join(', ')} (${n.name}: ${n.Z} protons, ${n.N} neutrons); drawn ${d.p} p + ${d.n} n${d.out?' + the alpha particle (2 p + 2 n)':''}${k==='b'&&after?'; the ring --'+c.ring.color+', the electron 60 px':''}${k==='g'?'; halo '+(c.halo||'none'):''}`,
    !m.live&&eq(c.chips,[n.name,n.Z+' protons',n.N+' neutrons'])&&m.parent.name===P.name&&m.parent.Z===P.Z&&m.parent.N===P.N&&m.daughter.name===Dn.name&&m.daughter.Z===Dn.Z&&m.daughter.N===Dn.N&&drawnOK&&
      (k!=='a'||!after||c.ring==='alpha'&&has(t,'alpha particle')&&has(t,'He'))&&(k!=='b'||(after?c.ring&&c.ring.color==='ink'&&has(t,'beta particle'):!c.ring&&!has(t,'beta particle')))&&
      (k!=='g'||(after?c.halo===null&&has(t,'gamma ray (\u03b3)'):c.halo==='gam'&&has(t,'extra energy')))&&m.caption===CAPTIONS.decay(st),m]});
/* series: the window, the path's cells and modes, each step's (ΔZ, ΔN) and its direction on the screen, the counts, radon, the alpha-only
   end, the stable cells drawn, the labels clear of every cell */
const SRS_TXT={start:['uranium-238'],step1:['uranium-238','alpha: 2 left, 2 down'],step2:['uranium-238','alpha: 2 left, 2 down','beta: 1 right, 1 down'],
  path:['lead-206: stable'],radon:['lead-206: stable','radon-222'],alphaonly:['alpha only: on to Z 76, N 130','too many neutrons','the band'],ends:['uranium-238:','A 238, Z 92','lead-206:','A 206, Z 82']};
for(const st of ORDER.series)add('series',st,m=>{const c=m.cur||{},close=['start','step1','step2'].includes(st),W=close?WIN.close:WIN.full,S=c.steps||[];
  const nSteps={start:0,step1:1,step2:2}[st]??SER_COUNT.steps;
  const stepsOK=S.length===nSteps&&S.every((s,i)=>s.mode===SER_STEPS[i].mode&&s.dZ===SER_STEPS[i].dZ&&s.dN===SER_STEPS[i].dN&&eq([s.dZ,s.dN],s.mode==='a'?[-2,-2]:[1,-1])&&s.screen[0]===Math.sign(s.dZ)&&s.screen[1]===-Math.sign(s.dN));
  const pathOK=(c.pathCells||[]).every(p=>SER_PATH[p.i].Z===p.Z&&SER_PATH[p.i].N===p.N&&(SER_PATH[p.i].mode||'S')===p.mode)&&(c.pathCells||[]).length===nSteps+(close?1:1);
  const stableWant=stable.filter(q=>inWin(q,W)).map(q=>[q.Z,q.N]),t=c.texts||[];
  const tall=st==='path'||st==='radon'||st==='alphaonly'?eq(c.tallies,['alpha decays: '+SER_COUNT.alpha,'beta decays: '+SER_COUNT.beta]):c.tallies===null;
  const only=st!=='alphaonly'||c.only&&eq(c.only.end,[ONLY.Z,ONLY.N])&&eq(c.only.edge,[80,134])&&STABLE_Z76.every(n=>n<ONLY.N);
  /* review 01 P1: each label within about 150 px of what it labels (160 px allowed), on its side (the alpha-only labels and "the band" left of
     the plot, uranium-238, radon-222 and the step labels right of it); no pointer enters a cell of the plot */
  const IT=c.items||[],PT=c.pointers||[],sideOf=q=>q.side,want={'alpha only: on to Z 76, N 130':'L','the band':'L','uranium-238':'R','uranium-238:':'R','radon-222':'R','alpha: 2 left, 2 down':'R','beta: 1 right, 1 down':'R'};
  const p1=IT.length>0&&IT.every(q=>q.near<=160&&(!want[q.lines[0]]||want[q.lines[0]]===q.side))&&PT.every(q=>q.crossed===0);
  const rad=st!=='radon'||(c.rings||[]).some(r=>r.Z===SER_PATH[RADON].Z&&r.N===SER_PATH[RADON].N);
  return [`series ${st}: window Z ${c.view.z0} to ${c.view.z1}, N ${c.view.n0} to ${c.view.n1} (${c.view.c} px square cells, Z across, N up); ${S.length} steps ${S.map(s=>s.mode+'('+s.dZ+','+s.dN+')').join(' ')}; stable cells drawn ${c.stableDrawn.length} (CHART ${stableWant.length}); rings ${(c.rings||[]).map(r=>r.name+' '+(2*r.r)+' px').join(', ')||'none'}${c.tallies?'; '+c.tallies.join(', '):''}${c.only?'; alpha only to Z '+c.only.edge.join(', N ')+' at the edge, then '+c.only.end.join(', ')+' (above Z 76\'s stable N '+STABLE_Z76.join(', ')+')':''}; least label to cell ${c.leastLabelToCell} px; labels ${IT.map(q=>q.lines[0]+' '+q.side+' '+q.near+' px').join(', ')}; pointers ${PT.length}, cells crossed ${PT.reduce((a,q)=>a+q.crossed,0)}`,
    !m.live&&c.view.z0===W.z0&&c.view.n0===W.n0&&c.view.z1===W.z1&&c.view.n1===W.n1&&c.squares&&stepsOK&&pathOK&&eq(c.stableDrawn,stableWant)&&tall&&only&&rad&&p1&&
      (c.rings||[]).every(r=>2*r.r>=60)&&c.leastLabelToCell>=2&&SRS_TXT[st].every(x=>has(t,x))&&m.counts.alpha===SER_COUNT.alpha&&m.counts.beta===SER_COUNT.beta&&m.counts.steps===SER_COUNT.steps&&
      m.radon.Z===86&&m.radon.N===136&&m.date===CHART_DATE&&m.caption===CAPTIONS.series(st),m]});
if(STAGES.length!==32)throw new Error('facts: '+STAGES.length+' stages');
const NO_MARKS=/…|\.\.\./;

module.exports={PAGE,READ,CHART,CHART_TEXT,CHART_DATE,E3,ELEM,SERIES_PAGE,PASS_PAGE,SHIELDS_PAGE,PARENTS_PAGE,RAYS_PAGE,LIVE,nuclide,NUC,PART,decayOf,sums,
  SER_PATH,SER_STEPS,SER_COUNT,RADON,ONLY,ONLY_PATH,cells,stable,mode,STABLE_Z76,WIN,inWin,count,TRACKS,SHIELD_THICK,passN,plain,roundDp,eq,near,contrast,PANEL,NB,MINUS,
  ORDER,MOVES,CAPTIONS,STAGES,NO_MARKS,FLAB,KLAB};
