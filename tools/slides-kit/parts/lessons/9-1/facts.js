// Lesson 9.1 facts (brief 01 B2 and C4): an independent recomputation from the lesson page, never from sims.html. It reads the page
// (unit9/lesson-9-1.html): window.LIVE (items, objectives, glossary, agree statements, worked examples, missions, next) and the model
// Pass the proton (U2.protonPass: each reaction's donor, acceptor and products). From them: the species' formulas, hydrogen counts and
// charges (its own formula parser), the roles by the page's rule (one H fewer and a charge one lower gave the proton) held against the
// page's own words (the model's readouts, we4 to we6), each pass stage's expected species, tags, ring, arrow, brackets and badges, the
// other four animations' expected facts (plan section 4), the captions, the contrast function, the panel-margin probe (7.1's
// PANEL71), the forbidden words. Used by scratch-check.js (the bench) and chem.js (the deck).
const fs=require('fs'),path=require('path');
const PAGE=fs.readFileSync(path.join(__dirname,'../../../../../unit9/lesson-9-1.html'),'utf8');
const LIVE=JSON.parse((/window\.LIVE=(\{.*?\});\s*$/m.exec(PAGE)||[])[1]||'null');
if(!LIVE)throw new Error('facts 9.1: window.LIVE not found in the lesson page');
const NB='\u00a0';
const strip=s=>String(s).replace(/<sub>(.*?)<\/sub>/g,(m,d)=>d.replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c])).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
const norm=s=>String(s).replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();

/* ---------- formulas (own parser): "H3O+", "CO3^2-", "CH3NH3+", "Ba(OH)2", "2OH-"; unicode forms "H₃O⁺", "CO₃²⁻" ---------- */
const SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
function ascii(f){return String(f).replace(/[₀-₉]/g,c=>SUBD.indexOf(c)).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/,(m,d,s)=>'^'+[...d].map(c=>SUPD.indexOf(c)).join('')+(s==='⁺'?'+':'-')).replace(/\^([+-])$/,'$1')}
function parseF(f0){let f=ascii(f0).trim(),coef=1,q=0;const c=/^(\d+)(?=[A-Z(])/.exec(f);if(c){coef=+c[1];f=f.slice(c[1].length)}
  const h=/\^(\d*)([+-])$/.exec(f);if(h){q=(h[1]?+h[1]:1)*(h[2]==='+'?1:-1);f=f.slice(0,-h[0].length)}else{const t=/([+-])$/.exec(f);if(t){q=t[1]==='+'?1:-1;f=f.slice(0,-1)}}
  const el={};const group=(s,m)=>{const re=/([A-Z][a-z]?|\((.*?)\))(\d*)/g;let x;while((x=re.exec(s))){const n=(x[3]?+x[3]:1)*m;if(x[2]!==undefined)group(x[2],n);else el[x[1]]=(el[x[1]]||0)+n}};
  group(f,1);return {coef,el,q,H:el.H||0}}
const uni=f0=>{const f=ascii(f0);const h=/\^(\d*)([+-])$/.exec(f)||/()([+-])$/.exec(f);let core=h?f.slice(0,-h[0].length):f;
  return core.replace(/(^|[^\d])(\d+)(?=[A-Z(])/g,(m,a,d)=>a+d).replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+[...d].map(c=>SUBD[c]).join(''))+(h?[...(h[1]||'')].map(c=>SUPD[c]).join('')+(h[2]==='+'?'⁺':'⁻'):'')};
/* the bench's species keys to formulas (a, d, b and s, s2, L, R mark one species drawn in another pose) */
const SPF=k=>({H2Oa:'H2O',H2Od:'H2O',H2Ob:'H2O','OH-d':'OH-','OH-a':'OH-','OH-s':'OH-','OH-s2':'OH-','OH-L':'OH-','OH-R':'OH-'})[k]||k;

/* ---------- the page's reactions (U2.protonPass) and roles in its words ---------- */
const RXP={};for(const m of PAGE.matchAll(/\{k:'(\w+)',name:'[^']*',eq:'([^']*)',d:'([^']+)',a:'([^']+)',cb:'([^']+)',ca:'([^']+)'/g))RXP[m[1]]={eq:m[2],d:SPF(m[3]),a:SPF(m[4]),cb:SPF(m[5]),ca:SPF(m[6])};
['hcl','nh3','gas','water'].forEach(k=>{if(!RXP[k])throw new Error('facts 9.1: the model reaction '+k+' not found')});
const WE=LIVE.we;
const we4=strip(WE.we4.steps.find(s=>s[0]==='Result')[1]),we5=strip(WE.we5.wex),we6=strip(WE.we6.wex);
const m4=/^(\S+) is the acid; (\S+) is the base\.$/.exec(we4),m5=/^(\S+) loses H⁺ and becomes (\S+), so it is the acid; (\S+) takes the H⁺ and becomes (\S+), so it is the base\.$/.exec(we5),
  m6=/^(\S+), methylamine, takes H⁺ and becomes (\S+): it is the base\. Water gives the H⁺ and is left as (\S+),/.exec(we6);
if(!m4||!m5||!m6)throw new Error('facts 9.1: the worked examples we4 to we6 changed');
/* each scene's donor, acceptor and products, from the page (model readouts and worked examples) */
const SCENES={
  hcl:{D:RXP.hcl.d,A:RXP.hcl.a,CB:RXP.hcl.cb,CA:RXP.hcl.ca,src:'model hcl'},gas:{D:RXP.gas.d,A:RXP.gas.a,CB:RXP.gas.cb,CA:RXP.gas.ca,src:'model gas'},
  nh3w:{D:RXP.nh3.d,A:RXP.nh3.a,CB:RXP.nh3.cb,CA:RXP.nh3.ca,src:'model nh3'},ww:{D:RXP.water.d,A:RXP.water.a,CB:RXP.water.cb,CA:RXP.water.ca,src:'model water'},
  hf:{D:ascii(m4[1]),A:ascii(m4[2]),CB:'F-',CA:'H3O+',src:'we4'},hco3:{D:ascii(m5[1]),A:ascii(m5[3]),CB:ascii(m5[2]),CA:ascii(m5[4]),src:'we5'},
  mea:{D:'H2O',A:ascii(m6[1]),CB:ascii(m6[3]),CA:ascii(m6[2]),src:'we6'}};
/* the page's rule, applied: the reactant whose product has one H fewer and a charge one lower gave the proton (the acid) */
function rule(sc){const S=SCENES[sc],d=parseF(S.D),a=parseF(S.A),cb=parseF(S.CB),ca=parseF(S.CA);
  const gave=d.H-cb.H===1&&d.q-cb.q===1,took=ca.H-a.H===1&&ca.q-a.q===1;
  const tot=(...xs)=>{const t={};xs.forEach(x=>Object.entries(x.el).forEach(([k,n])=>{t[k]=(t[k]||0)+n}));return JSON.stringify(Object.entries(t).sort())};
  return {acid:gave?uni(S.D):null,base:took?uni(S.A):null,cb:uni(S.CB),ca:uni(S.CA),pairs:[[uni(S.D),uni(S.CB)],[uni(S.A),uni(S.CA)]],atoms:tot(d,a)===tot(cb,ca),charge:d.q+a.q===cb.q+ca.q}}
const ROLES=Object.fromEntries(Object.keys(SCENES).map(k=>[k,rule(k)]));
Object.entries(ROLES).forEach(([k,r])=>{if(!r.acid||!r.base||!r.atoms||!r.charge)throw new Error('facts 9.1: the rule fails on '+k)});

/* ---------- plan section 4: stages, names, captions ---------- */
const CAP={pass:'A model of single particles. Atom colors show the element, not acid or base.',cloud:'A teacher demonstration in a fume hood only.',
  tests:'A drawing of a lab test. The teacher prepares every solution.',lamp0:'A drawing of a conductivity tester.',lamp:'A drawing. Ions carry the current; whole molecules do not.'};
const WW_CHIP='About 2 in every billion are ionized at 25'+NB+'°C.';
const ORDER={catch:['still','pass','back'],cloud:['bottles','gases','cloud','solid'],tests:['two','blue','red','zinc','carb'],lamp:['acid','base','sugar','ions'],
  pass:['hcl/start','hcl/pass','hcl/ions','naoh/crystal','naoh/apart','ba/start','ba/apart','gas/start','gas/pass','gas/ions','gas/solid','gas/sum',
    'nh3w/start','nh3w/pass','nh3w/ions','nh3w/back','hf/start','hf/roles','hf/pass','hf/pairs','hf/back','ww/start','ww/pass','ww/ions','hco3/start','hco3/pass','mea/start','mea/pass']};
const KEYS={hcl:['start','pass','ions'],gas:['start','pass','ions','solid'],nh3w:['start','pass','ions','back'],hf:['start','roles','pass','pairs','back'],ww:['start','pass','ions'],
  hco3:['start','pass'],mea:['start','pass'],naoh:['crystal','apart'],ba:['start','apart']};
/* the product names (plan section 4; "carbonate ion" and "water molecule" the page's words); CH₃NH₃⁺ keeps its formula */
const NAME={'H3O+':'hydronium ion','Cl-':'chloride ion','NH4+':'ammonium ion','OH-':'hydroxide ion','F-':'fluoride ion','CO3^2-':'carbonate ion','H2O':'water molecule'};
const nameOf=(sc,f)=>sc==='mea'&&f==='CH3NH3+'?uni(f):(sc==='hco3'||NAME[f]&&f!=='H2O')?NAME[f]||uni(f):uni(f);
/* the durations (ms): pass and back 2.0 s, ions 0.8 s, naoh and ba apart 1.5 s (plan section 4); the block 2.0 s and tags 0.7 s (the
   plan names none: the bench's choice) */
const MS={pass:2000,back:2000,ions:800,apart:1500,solid:2000,roles:700,pairs:700};
/* the expected tag lines of a pass stage: [left lines, right lines] as [text, color] */
function tagsFor(sc,k){const S=SCENES[sc];if(!S)return null;const T=(t,c)=>[t,c||'ink'];
  if(k==='start')return [[T(uni(S.D))],[T(uni(S.A))]];
  if(k==='sum')return [[T('acid: gives H⁺','cat')],[T('base: takes H⁺','an')]];
  if(k==='roles')return [[T(uni(S.D)),['acid','cat','one H fewer, charge 0 → 1−','e']],[T(uni(S.A)),['base','an','one H more, charge 0 → 1+','e']]];   // the step marks after the role tags, on their row
  if(k==='pairs')return [[T(nameOf(sc,S.CB)),T('conjugate base','an')],[T(nameOf(sc,S.CA)),T('conjugate acid','cat')]];
  if(k==='back')return sc==='hf'?[[T(uni(S.CB)+' → '+uni(S.D)),T('base','an')],[T(uni(S.CA)+' → '+uni(S.A)),T('acid','cat')]]:[[T(uni(S.D))],[T(uni(S.A))]];
  if(k==='solid')return null;
  const conj=k==='pass'&&(sc==='hco3'||sc==='mea');
  return [[T(nameOf(sc,S.CB))].concat(conj?[T('conjugate base','an')]:[]),[T(nameOf(sc,S.CA))].concat(conj?[T('conjugate acid','cat')]:[])]}
const CONJ_ON=['hf/pairs','hco3/pass','mea/pass'],ROLE_ON=['hf/roles','gas/sum','hf/back'];

/* ---------- small helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL91=`window.__panel91=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* never on screen (brief 01 and the lesson sheet's boundaries): an ellipsis, "pH", "strong acid", "weak acid", "1.3%", "sour", "Lewis" */
const FORBID=[/…/,/\.\.\./,/\bpH\b/,/strong acid/i,/weak acid/i,/1\.3\s?%/,/\bsour\b/i,/\bLewis\b/];
const forbidden=t=>FORBID.filter(re=>re.test(t)).map(String);
const NUM=/\d/;
const CHEM=/acid|base|\bH⁺|\bH\+|proton|ion\b|water|litmus/i;

/* ---------- the stage facts (44): [animation, stage, meta => [name, pass, info]] ---------- */
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const CATCH={still:{at:'left',tags:[['has the ball'],[]]},pass:{at:'right',tags:[['gave the ball'],['took the ball']]},back:{at:'left',tags:[['took it back'],['gave it back']]}};
for(const st of ORDER.catch)add('catch',st,m=>{const E=CATCH[st],tx=[].concat(...m.tags);return [`catch ${st}: the ball at the ${m.ballAt} player (${E.at}), tags ${JSON.stringify(m.tags)}, heads ${m.headPx} px, ball ${m.ballPx} px, ${m.apartPx} px apart; no chemistry, no caption`,
  m.ballAt===E.at&&eq(m.tags,E.tags)&&m.headPx===90&&m.ballPx===80&&m.apartPx===700&&m.chemistry===false&&m.caption===null&&!tx.some(t=>CHEM.test(t))&&m.ms===(st==='still'?0:1600),m]});
const CLOUDL=['concentrated hydrochloric acid','concentrated ammonia solution'],CLOUDX={bottles:[],gases:['hydrogen chloride gas','ammonia gas'],cloud:['white cloud'],solid:['ammonium chloride, a white solid']};
const CLOUDMS={bottles:0,gases:2000,cloud:1500,solid:1500};
for(const st of ORDER.cloud)add('cloud',st,m=>[`cloud ${st}: labels ${JSON.stringify(m.labels)}; wisps ${m.wisps}, cloud ${m.cloud}, solid ${m.solid}; ${m.ms} ms; no number; the caption`,
  eq(m.labels,CLOUDL.concat(CLOUDX[st]))&&m.numbers===0&&m.wisps===(st!=='bottles')&&m.cloud===(st==='cloud')&&m.solid===(st==='solid')&&m.ms===CLOUDMS[st]&&m.caption===CAP.cloud&&
  !((m.cur&&m.cur.texts)||[]).some(t=>NUM.test(t)),m]);
const TESTX={two:{s:{blue:'blue, ready',red:'red, ready'},t:['solution 1','solution 2'],gas:null,z:0,b:2},blue:{s:{blue:'red at its wet end',red:'red, ready'},t:['solution 1','solution 2','acidic'],gas:null,z:0,b:2},
  red:{s:{blue:'red at its wet end',red:'blue at its wet end'},t:['solution 1','solution 2','acidic','basic'],gas:null,z:0,b:2},zinc:{s:{blue:null,red:'blue at its wet end'},t:['solution 1','solution 2','acidic','basic'],gas:'hydrogen gas',z:3,b:2},
  carb:{s:{blue:null,red:'blue at its wet end'},t:['solution 1','solution 2','solution 1','acidic','basic'],gas:'carbon dioxide gas',z:3,b:3}};
for(const st of ORDER.tests)add('tests',st,m=>{const E=TESTX[st];return [`tests ${st}: strips ${JSON.stringify(m.strips)}, tags ${JSON.stringify(m.tags)} (acidic --${m.tagColors.acidic}, basic --${m.tagColors.basic}), zinc ${m.zinc}, gas ${m.gas}, ${m.beakers} beakers; the caption`,
  eq(m.strips,E.s)&&eq(m.tags,E.t)&&m.tagColors.acidic==='cat'&&m.tagColors.basic==='an'&&m.zinc===E.z&&m.gas===E.gas&&m.beakers===E.b&&m.bubbles===(E.z>0)&&m.caption===CAP.tests&&m.ms===(st==='two'?0:1200),m]});
const LAMPX={acid:{at:'hydrochloric acid',bulb:'lights'},base:{at:'sodium hydroxide solution',bulb:'lights'},sugar:{at:'sugar water',bulb:'dark'},ions:{at:null,bulb:null}};
for(const st of ORDER.lamp)add('lamp',st,m=>{const E=LAMPX[st],ions=st==='ions';return [`lamp ${st}: the tester at ${m.at}, the bulb ${m.bulb}; close-ups ${m.closeUps?JSON.stringify(m.closeUps):'none'}; no number; the caption "${m.caption}"`,
  m.at===E.at&&m.bulb===E.bulb&&eq(m.closeUps,ions?{acid:['H₃O⁺','Cl⁻'],base:['Na⁺','OH⁻'],sugar:['sugar','sugar']}:null)&&m.numbers===0&&m.caption===(ions?CAP.lamp:CAP.lamp0)&&
  /* each close-up badge touches its own ion (its edge at most 0 px and at least 8 px into it), stands 20 px or more from the other ion,
     and inside the close-up circle; its mark is its ion's charge (review 01, R4) */
  (ions?Array.isArray(m.badges)&&m.badges.length===4&&m.badges.every(b=>b.own<=0&&b.own>=-8&&b.other>=20&&b.inside>=4&&b.mark===(/⁺$/.test(b.ion)?'+':'−')):m.badges==null)&&
  !((m.cur&&m.cur.texts)||[]).some(t=>NUM.test(t)&&!/^H₃O⁺$/.test(t)),m]});
/* pass: species, roles, tags, ring, arrow, brackets, badges, caption, chip, labels, counts, motion facts */
for(const st of ORDER.pass)add('pass',st,m=>{const [sc0,k]=st==='gas/sum'?['gas','sum']:st.split('/'),sc=sc0,S=SCENES[sc],ionic=sc==='naoh'||sc==='ba',bad=[];
  const reac=['start','sum','roles','back'].includes(k);
  if(!ionic){const want=(k==='solid'?['NH4+','Cl-']:reac?[S.D,S.A]:[S.CB,S.CA]).map(f=>{const p=parseF(f);return {formula:uni(f),H:p.H,charge:p.q}});
    const got=(m.species||[]).map(x=>({formula:x.formula,H:x.H,charge:x.charge}));if(!eq(got,want))bad.push('species '+JSON.stringify(got)+' vs '+JSON.stringify(want));
    const R=ROLES[sc],r=m.reaction||{};['acid','base','cb','ca'].forEach(f=>{if(r[f]!==R[f])bad.push('role '+f+' '+r[f]+' vs '+R[f])});if(!eq(r.pairs,R.pairs))bad.push('pairs');if(!r.atoms||!r.charge)bad.push('balance')}
  const T=tagsFor(sc,k),got=(m.tags||[]).map(g=>g.lines.map(l=>l.t2?[l.t,l.c,l.t2,l.c2]:[l.t,l.c]));
  if(T&&!eq(got,T))bad.push('tags '+JSON.stringify(got)+' vs '+JSON.stringify(T));
  if(k==='solid'&&got.some(x=>x.length))bad.push('tags on the block');
  const flat=[].concat(...got).map(x=>x[0]+(x[2]?' '+x[2]:''));
  if(!CONJ_ON.includes(st)&&flat.some(t=>/conjugate/.test(t)))bad.push('a conjugate tag off its stages');
  if(!ROLE_ON.includes(st)&&!CONJ_ON.includes(st)&&flat.some(t=>/^(acid|base)\b/.test(t)))bad.push('a role tag off its stages');
  if(k==='start'&&flat.some(t=>/acid|base/.test(t)))bad.push('a role tag on a start');
  const i=KEYS[sc].indexOf(k),prev=KEYS[sc][i-1];
  const ring=!ionic&&(k==='pass'||k==='back'||(prev==='pass'&&k!=='solid'));if(!!m.ring!==ring)bad.push('ring '+m.ring);
  const arrow=k==='roles'||k==='sum'||k==='pass'?'fwd':k==='back'?'back':null;if(!ionic&&m.arrow!==arrow)bad.push('arrow '+m.arrow);
  if(!!m.brackets!==CONJ_ON.includes(st))bad.push('brackets '+m.brackets);
  /* badges: one per ion drawn, its mark from the formula's charge */
  if(!m.badges.every(b=>b.placed))bad.push('a badge without a place');
  if(m.caption!==CAP.pass)bad.push('caption');
  if((m.chip||null)!==(st==='ww/ions'?WW_CHIP:null))bad.push('chip '+m.chip);
  const lbl={'naoh/crystal':'solid NaOH: the ions are already there','gas/solid':'ammonium chloride, a white solid','ba/start':'Ba(OH)₂ one formula unit'}[st]||null;if((m.label||null)!==lbl)bad.push('label '+m.label);
  if(sc==='naoh'&&!(m.ions&&m.ions.oh===2&&m.ions.na===2&&m.ions.perUnit===1))bad.push('naoh ions');
  if(sc==='ba'&&!(m.ions&&m.ions.oh===2&&m.ions.ba===1&&m.ions.perUnit===2))bad.push('ba ions');
  if((m.eqHi||null)!==(st==='ba/apart'?'2OH-':null))bad.push('eqHi');
  if(!!m.water!==(ionic&&k==='apart'))bad.push('water flag');
  if(k==='solid'&&!(m.block&&m.block.cells===6&&m.block.nh4===3&&m.block.cl===3))bad.push('block');
  const mv=m.move;if(i>0){const ms=MS[k];if(!mv||mv.ms!==ms)bad.push('duration '+(mv&&mv.ms)+' vs '+ms);else{if(mv.least<0)bad.push('least gap '+mv.least);if(mv.vPeak>400)bad.push('peak '+mv.vPeak);if(mv.hGap!=null&&mv.hGap<8&&(k==='pass'||k==='back'))bad.push('H gap '+mv.hGap)}}
  if(!m.inLayout)bad.push('the stage is left out of its room\'s layout');
  return [`pass ${st}: ${ionic?'':'species '+(m.species||[]).map(x=>x.formula+' ('+x.H+' H, '+x.charge+')').join(', ')+'; roles acid '+(m.reaction||{}).acid+', base '+(m.reaction||{}).base+' (the rule, '+S.src+'); '}tags ${JSON.stringify(got.map(g=>g.map(x=>x[0])))}; ring ${!!m.ring}, arrow ${m.arrow}, brackets ${!!m.brackets}, badges ${m.badges.map(b=>b.mark).join(' ')||'none'}${m.chip?', chip':''}${m.label?', label "'+m.label+'"':''}${mv?'; '+mv.ms+' ms, peak '+mv.vPeak+' px/s, least gap '+mv.least+' px'+(mv.hGap!=null?', H clear by '+mv.hGap+' px':''):''}`,!bad.length,{bad}]});
if(STAGES.length!==44)throw new Error('facts 9.1: '+STAGES.length+' stages');

module.exports={PAGE,LIVE,NB,strip,norm,ascii,parseF,uni,SPF,RXP,SCENES,ROLES,rule,CAP,WW_CHIP,ORDER,KEYS,NAME,MS,tagsFor,CONJ_ON,ROLE_ON,eq,near,contrast,PANEL91,FORBID,forbidden,STAGES};
