// Lesson 3.2: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-32, from the reading itself (unit3/reading-3-2.html): the element table (const DATA: every covalent radius r and first ionization
// energy ie as the reading prints them), the anticipation guide (LESSON.ag, weMsg), the item bank (window.ITEMS, every u32 item with its
// options) and the glossary (window.GLOSS). The RSC layout is worked here from the period lengths, and the shells of a main-group
// element from its period and group (outer level = period; outer electrons = group 1 or 2, or group − 10, helium 2; inner = Z − outer);
// both are compared with the reading's own pos() and levels(), run here from their source as a second opinion. Every difference, ratio,
// range, rank, ramp weight, run maximum and minimum and dip is worked here from DATA; the lesson sheet's printed values are checked
// against them. Copied in pattern from parts/lessons/3-1/facts.js; written from the rules, not from sims-32.
const fs=require('fs'),path=require('path');
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit3/reading-3-2.html'),'utf8');
const grab=(re,what)=>{const m=re.exec(READ);if(!m)throw new Error('reading: no '+what);return m};
const lit=s=>Function('"use strict";return ('+s+')')();
/* ---------- the reading's data ---------- */
const DATA=JSON.parse(grab(/\nconst DATA=(\[[^\n]*\]);\r?\n/,'DATA')[1]);
const LESSON=(()=>{const a=READ.indexOf('\nwindow.LESSON={'),b=READ.indexOf('\n};',a);if(a<0||b<0)throw new Error('reading: LESSON');return lit(READ.slice(a+'\nwindow.LESSON='.length,b+2))})();
const GLOSS=(()=>{const o={},K='window.GLOSS=Object.assign(window.GLOSS||{},';let i=0;for(;;){const a=READ.indexOf(K,i);if(a<0)break;const b=READ.indexOf('\n});',a);if(b<0)throw new Error('reading: GLOSS');
  Object.assign(o,lit(READ.slice(a+K.length,b+2)));i=b}if(!Object.keys(o).length)throw new Error('reading: GLOSS');return o})();
const ITEMS=(()=>{const K='window.ITEMS=(window.ITEMS||[]).concat(',a=READ.indexOf(K),b=READ.indexOf('\n]);',a);if(a<0||b<0)throw new Error('reading: ITEMS');return lit(READ.slice(a+K.length,b+2))})();
const ITEM=id=>ITEMS.find(i=>i.id===id);
/* the reading's own pos() and levels(), from their source (a second opinion) */
const RF=(()=>{const a=READ.indexOf('\nfunction pos(z){'),b=READ.indexOf('\n',READ.indexOf('return{p:7,g:z-100}}',a));const c=READ.indexOf('\nconst ORDER='),d=READ.indexOf('\nconst outer=',c);
  if(a<0||b<0||c<0||d<0)throw new Error('reading: pos() or levels()');return Function('"use strict";'+READ.slice(a,b)+READ.slice(c,d)+';return {pos,levels}')()})();
const E=z=>DATA[z-1],SYM=z=>E(z).s,Z=s=>DATA.find(e=>e.s===s).z;
const RAD=z=>E(z)&&E(z).r!=null?E(z).r:null,IE=z=>E(z)&&E(z).ie!=null?E(z).ie:null;
/* the lesson sheet's values (workshop/lessons/3-2.md, "Data the deck may use"): if the reading differs, nothing below holds */
const SHEET_R={H:31,Li:128,Be:96,B:84,C:76,N:71,O:66,F:57,Na:166,Mg:141,Al:121,Si:111,P:107,S:105,Cl:102,K:203,Ca:176,Ga:122,Ge:120,As:119,Se:120,Br:120,Rb:220,Sr:195,In:142,Sn:139,Sb:139,Te:138,I:139,Cs:244,Ba:215};
const SHEET_I=[1312,2372,520,900,801,1086,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590,633,659,651,653,717,762,760,737,745,906,579,762,944,941,1140,1351,403,549,600,640,652,684,687,710,720,804,731,868,558,709,831,869,1008,1170,376,503];
{const bad=Object.entries(SHEET_R).filter(([s,v])=>RAD(Z(s))!==v).concat(SHEET_I.map((v,i)=>[SYM(i+1),v]).filter(([s,v])=>IE(Z(s))!==v));
  if(bad.length)throw new Error('reading differs from the lesson sheet: '+JSON.stringify(bad));
  if(DATA.filter(e=>e.r!=null).length!==31||DATA.filter(e=>e.ie!=null).length!==88||DATA.some(e=>e.z>88&&e.ie!=null))throw new Error('reading: radius or ionization energy counts differ from the lesson sheet')}
/* ---------- the RSC layout from the period lengths (periods end at 2, 10, 18, 36, 54, 86, 118) ---------- */
const ENDS=[2,10,18,36,54,86,118];
function rsc(z){const p=ENDS.findIndex(e=>z<=e)+1,start=p===1?1:ENDS[p-2]+1,i=z-start,len=ENDS[p-1]-start+1;
  if(p===1)return {p,g:z===1?1:18,f:null};if(len===8)return {p,g:i<2?i+1:i+11,f:null};if(len===18)return {p,g:i+1,f:null};
  if(i<3)return {p,g:i+1,f:null};if(i<17)return {p,g:null,f:i-2};return {p,g:i-13,f:null}}
const CELLS=DATA.map(e=>{const q=rsc(e.z);return {z:e.z,sym:e.s,p:q.p,g:q.g,f:q.f}});
const RDIFF=CELLS.filter(c=>{const q=RF.pos(c.z);return q.p!==c.p||(q.g==null?null:q.g)!==c.g||(q.f||null)!==c.f});
/* ---------- shells of a main-group element from the rules; the reading's levels() as a second opinion ---------- */
function shells(z){const q=rsc(z),outer=z===2?2:q.g<=2?q.g:q.g-10;return {level:q.p,outer,inner:z-outer}}
const MAIN=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,31,32,33,34,35,36,37,38,49,50,51,52,53,54,55,56];
const LDIFF=MAIN.filter(z=>{const l=RF.levels(z),s=shells(z);return l.length!==s.level||l[l.length-1]!==s.outer||l.reduce((a,b)=>a+b,0)!==z});
/* ---------- arithmetic ---------- */
const RANGE={r:{min:Math.min(...DATA.filter(e=>e.r!=null).map(e=>e.r)),max:Math.max(...DATA.filter(e=>e.r!=null).map(e=>e.r))},
  i:{min:Math.min(...DATA.filter(e=>e.ie!=null).map(e=>e.ie)),max:Math.max(...DATA.filter(e=>e.ie!=null).map(e=>e.ie))}};
const W=(k,v)=>v==null?null:.08+.72*(v-RANGE[k].min)/(RANGE[k].max-RANGE[k].min);
const ARGMAX=k=>DATA.filter(e=>e[k]!=null).reduce((a,e)=>e[k]>a[k]?e:a),ARGMIN=k=>DATA.filter(e=>e[k]!=null).reduce((a,e)=>e[k]<a[k]?e:a);
const CORNERS={rmax:ARGMAX('r').s,rmin:ARGMIN('r').s,imax:ARGMAX('ie').s};
const range2=(f,a,b)=>[Math.min(f(a),f(b)),Math.max(f(a),f(b))];
const RB=range2(RAD,19,55),BR=range2(IE,17,53);
const rank=(f,zs)=>zs.slice().sort((a,b)=>f(b)-f(a)).map(SYM).join(' > ');
const sci=n=>{const e=Math.floor(Math.log10(n)+1e-12);return (n/Math.pow(10,e)).toFixed(2)+' × 10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])+' m'};
const ARITH=[['166 − 102 (Na − Cl, pm)',RAD(11)-RAD(17),64],['128 − 57 (Li − F, pm)',RAD(3)-RAD(9),71],['141 − 105 (Mg − S, pm)',RAD(12)-RAD(16),36],
  ['203 ÷ 57 (K ÷ F), to one place',(RAD(19)/RAD(9)).toFixed(1),'3.6'],['2081 − 496 (Ne − Na, kJ/mol)',IE(10)-IE(11),1585],['1521 − 419 (Ar − K, kJ/mol)',IE(18)-IE(19),1102],
  ['520 − 376 (Li − Cs, kJ/mol)',IE(3)-IE(55),144],['128 pm in meters',sci(RAD(3)*1e-12),'1.28 × 10⁻¹⁰ m'],['200 pm ÷ 2',200/2,100],
  ['Rb from K and Cs (pm)',RB.join(' to '),'203 to 244'],['Br from Cl and I (kJ/mol)',BR.join(' to '),'1008 to 1251'],
  ['radius rank of Na, Mg, Cl',rank(RAD,[11,12,17]),'Na > Mg > Cl'],['ionization energy rank of Cl, P, Na',rank(IE,[17,15,11]),'Cl > P > Na'],
  ['largest radius',CORNERS.rmax,'Cs'],['smallest radius',CORNERS.rmin,'H'],['highest ionization energy',CORNERS.imax,'He'],
  ['radius range (pm)',RANGE.r.min+' to '+RANGE.r.max,'31 to 244'],['ionization energy range (kJ/mol)',RANGE.i.min+' to '+RANGE.i.max,'376 to 2372']];
/* the period runs of Z 1 to 56 (a period ends at its noble gas); maxima and minima found here */
const RUNS=[[3,10],[11,18],[19,36],[37,54]];
const argBy=(f,a,b,best)=>{let z0=null;for(let z=a;z<=b;z++){const v=f(z);if(v!=null&&(z0==null||best(v,f(z0))))z0=z}return z0};
const G1MAX=RUNS.map(([a,b])=>SYM(argBy(RAD,a,b,(v,w)=>v>w))),G1MIN=RUNS.concat([[55,56]]).map(([a,b])=>SYM(argBy(IE,a,b,(v,w)=>v<w))),NGMAX=[[1,2]].concat(RUNS).map(([a,b])=>SYM(argBy(IE,a,b,(v,w)=>v>w)));
const DIPS=(()=>{const o=[];for(let z=3;z<10;z++)if(IE(z+1)<IE(z))o.push([SYM(z+1),SYM(z)]);return o})();
/* ---------- the captions (plan section 4) ---------- */
const CAP={pom:'An everyday model.',scale:'Drawn to scale from covalent radii.',ill:'Illustration.',guide:'Lines guide the eye between real data points.',
  srcR:'Source: covalent radii, Cordero et al. 2008.',srcI:'Source: NIST, rounded to whole kJ/mol.',
  model:'Model, not a picture: the outer circle is to scale; the inner levels are not.',ion:"Model, not a picture: the ion's size is not drawn."};
/* ---------- colors ---------- */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return null;
  let x=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;x*=60;return x<0?x+360:x};
const hueD=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
const TC={s:'#4c78c8',p:'#3fae6e',d:'#e0a030',f:'#a070dc',metal:'#4c78c8',nonmetal:'#e8743b',metalloid:'#b49b2c',unknown:'#9a96a6'};
/* the panel margin (3.1's rule): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL32=`window.__panel32=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t)||(m.texts||[]).join(' ').includes(t);
const near=(a,b,t)=>Math.abs(a-b)<=(t==null?.6:t);
/* ---------- the meta() facts of plan section 4 and brief P1 item 2, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const F=m=>m.facts||{};
const STAGES=[];const S=(sim,stage,fn)=>STAGES.push([sim,stage,fn]);
/* pom */
['one','two','half'].forEach((st,i)=>S('pom',st,m=>{const f=F(m),ex=f.extents||[];
  const inRuler=ex.every(([a,b])=>a>=-.001&&b<=16.001),cen=i?eq(f.centers,[4,12]):eq(f.centers,[4]);
  const touch=i?f.touch===true&&near(ex[0][1],8,.001)&&near(ex[1][0],8,.001)&&ex[0][1]<=ex[1][0]+1e-9:ex.length===1;
  const arr=i?eq(f.arrow,[4,12]):!f.arrow,rad=i===2?eq(f.radius,[4,8])&&m.half===4&&m.between===8&&m.mid===8:!f.radius;
  return [`pom ${st}: centers over ${i?'4 and 12':'4'} cm, every pom-pom over the ruler from 0 to 16 cm (extents ${ex.map(e=>e.join(' to ')).join('; ')}), ${i?'touching at the 8 cm midpoint and not passing through, the arrow from center to center':'one pom-pom, no number'}${i===2?', the radius arrow from 4 to 8 cm, 8 ÷ 2 = 4':''}; "An everyday model."`,
    cen&&inRuler&&touch&&arr&&rad&&eq(f.ruler,[0,16])&&f.caption===CAP.pom&&has(m,CAP.pom)&&(i?true:!(m.texts||[]).some(t=>/\d+ cm/.test(t))),{f}]}));
/* trio */
const TRZ=[3,9,19];
['li','f','k'].forEach((st,i)=>S('trio',st,m=>{const f=F(m),A=f.atoms||[],k=A.length?A[0].rPx/A[0].pm:0;
  const vals=A.every((a,j)=>a.z===TRZ[j]&&a.pm===RAD(TRZ[j])&&a.sym===SYM(TRZ[j])),prop=A.every(a=>near(a.rPx/a.pm,k,1e-6)),base=A.every(a=>near(a.bottom,A[0].bottom,.15));
  const bar=f.bar&&near(f.bar.px,100*f.scale,1e-6)&&near(f.bar.px/100,k,1e-6);
  return [`trio ${st}: ${A.map(a=>a.sym+' '+a.pm+' pm').join(', ')} as disks ∝ pm on one scale (${k.toFixed(4)} px/pm), on one baseline; the scale bar exactly 100 pm (${f.bar&&f.bar.px} px); protons 3, 9, 19 (9 = 3 × 3; 57 < 128 ÷ 2); ${i<1?'no fluorine':i<2?'no potassium':'the chip "below lithium in group 1"'}; "Drawn to scale from covalent radii."`,
    A.length===i+1&&vals&&prop&&base&&bar&&9===3*3&&RAD(9)<RAD(3)/2&&f.caption===CAP.scale&&has(m,CAP.scale)&&(i===2?f.chip==='below lithium in group 1':!f.chip)&&
    (i<1?!(m.texts||[]).some(t=>/fluorine|57/.test(t)):true)&&(i<2?!(m.texts||[]).some(t=>/potassium|203/.test(t)):true),{atoms:A,bar:f.bar}]}));
/* bond */
['cloud','pair','half'].forEach((st,i)=>S('bond',st,m=>{const f=F(m),N=f.nuclei||[];
  const mid=i===2?near(f.mid,(N[0]+N[1])/2,.01)&&near(f.r,f.d/2,.01)&&f.mid>f.overlap[0]&&f.mid<f.overlap[1]:true;
  return [`bond ${st}: ${i?'two nuclei '+(f.d||'')+' px apart, the clouds overlapping':'one atom, the chip "no hard edge"'}${i===2?', the midpoint halfway between the nuclei and inside the overlap, r = d ÷ 2':''}; no element named; "Illustration."`,
    N.length===(i?2:1)&&(i?f.overlap[1]>f.overlap[0]:true)&&mid&&f.caption===CAP.ill&&has(m,CAP.ill)&&(i?!(m.texts||[]).includes('no hard edge'):f.chip==='no hard edge'&&!(m.texts||[]).some(t=>/^d:/.test(t)))&&
    !(m.texts||[]).some(t=>/\d/.test(t)&&!/d ÷ 2/.test(t)),{f}]}));
/* graph */
const GSTAGE={r23:[1,17,'r'],rall:[1,56,'r'],rteeth:[1,56,'r'],racross:[1,56,'r'],rjump:[1,56,'r'],iall:[1,56,'i'],ipeaks:[1,56,'i'],iacross:[1,56,'i'],idown:[1,56,'i'],idips:[1,56,'i'],iark:[16,21,'i']};
Object.entries(GSTAGE).forEach(([st,[a,b,q]])=>S('graph',st,m=>{const f=F(m),fn=q==='r'?RAD:IE,P=f.points||[],sc=f.scale||{};
  const want=[];for(let z=a;z<=b;z++)if(fn(z)!=null)want.push([z,fn(z)]);const gaps=[];for(let z=a;z<=b;z++)if(fn(z)==null)gaps.push(z);
  const X=z=>sc.x0+(z-sc.zspan[0])*(sc.x1-sc.x0)/(sc.zspan[1]-sc.zspan[0]),Y=v=>sc.y1-v*(sc.y1-sc.y0)/sc.ymax;
  const pts=eq(P.map(p=>[p.z,p.v]),want)&&P.every(p=>Number.isInteger(p.z)&&near(p.x,X(p.z),.02)&&near(p.y,Y(p.v),.02));
  const segs=(f.segments||[]).every(([u,v])=>v===u+1&&fn(u)!=null&&fn(v)!=null)&&(f.segments||[]).length===want.filter(([z])=>z>a&&fn(z-1)!=null).length;
  let stage=true;const T=(m.texts||[]).join(' | ');
  if(st==='rteeth')stage=eq(f.ringed,['Li','Na','K','Rb','Cs'])&&eq(f.labels,['Li','Na','K','Rb','Cs'])&&(f.chips||[]).includes('each tooth starts at a group 1 metal');
  if(st==='racross')stage=(f.chips||[]).includes('Na '+RAD(11)+' pm')&&(f.chips||[]).includes('Cl '+RAD(17)+' pm')&&f.band===3;
  if(st==='rjump')stage=eq(f.arrow,['Cl','K'])&&(f.chips||[]).includes('a new period: up to '+RAD(19)+' pm');
  if(st==='ipeaks')stage=eq(f.ringed,NOBLE())&&eq(f.labels,NOBLE().concat(['Li','Na','K','Rb','Cs']))&&(f.chips||[]).includes('highest: the noble gases')&&(f.chips||[]).includes('lowest: group 1');
  if(st==='iacross')stage=(f.chips||[]).includes('Na '+IE(11)+' kJ/mol')&&(f.chips||[]).includes('Ar '+IE(18)+' kJ/mol');
  if(st==='idown')stage=eq(f.guide,['Li','Na','K','Rb','Cs'])&&(f.chips||[]).includes('Li '+IE(3)+' kJ/mol')&&(f.chips||[]).includes('Cs '+IE(55)+' kJ/mol');
  if(st==='idips')stage=eq(f.ringed,DIPS.map(d=>d[0]))&&(f.chips||[]).includes('B '+IE(5)+' below Be '+IE(4))&&(f.chips||[]).includes('O '+IE(8)+' below N '+IE(7));
  if(st==='iark')stage=eq((f.labels||[]).slice().sort(),want.map(([z,v])=>SYM(z)+' '+v).sort())&&P.find(p=>p.z===18).y<P.find(p=>p.z===19).y;
  const meta=eq(m.g1max,G1MAX)&&eq(m.g1min,G1MIN)&&eq(m.nobleMax,NGMAX)&&eq(m.dips,DIPS);
  const noRbBr=!/\b220\b/.test(T)&&!new RegExp('\\b'+IE(35)+'\\b').test(T)&&!/\bBr\b/.test(T);
  return [`graph ${st}: ${q==='r'?'radius':'ionization energy'} Z ${a} to ${b} from DATA (${want.length} points), each at its value on the axis scale and at an integer Z; the gaps exactly the nulls (${gaps.join(', ')||'none'}); no segment across a gap; group 1 the radius maxima of periods 2 to 5 (${G1MAX.join(', ')}), group 1 the minima (${G1MIN.join(', ')}), the noble gases the maxima (${NGMAX.join(', ')}); the dips ${DIPS.map(d=>d.join(' below ')).join(', ')}; no rubidium radius, no bromine value; the source line and the guide line`,
    pts&&eq(f.gaps,gaps)&&segs&&meta&&stage&&noRbBr&&eq(f.caption,[q==='r'?CAP.srcR:CAP.srcI,CAP.guide])&&has(m,q==='r'?CAP.srcR:CAP.srcI)&&has(m,CAP.guide)&&f.yTitle===(q==='r'?'atomic radius (pm)':'first ionization energy (kJ/mol)'),{chips:f.chips,labels:f.labels,ringed:f.ringed,gaps:f.gaps,segs}]}));
function NOBLE(){return [2,10,18,36,54].map(SYM)}
/* ptable */
const PRAMP={plain:null,rcolor:'r',rcorner:'r',rsum:'r',rank:'r',icolor:'i',ihal:'i',ibr:'i',mgli:'i'};
Object.entries(PRAMP).forEach(([st,k])=>S('ptable',st,m=>{const f=F(m),C=f.cells||[],fn=k==='r'?RAD:IE;
  const place=C.length===118&&C.every(c=>{const q=rsc(c.z);return c.p===q.p&&(c.g||null)===q.g&&(c.f||null)===q.f});
  const wts=C.every(c=>{const hide=st==='ihal'&&c.z===35,v=k?fn(c.z):null,w=k&&!hide?W(k,v):null;return w==null?c.w==null:near(c.w,w,1e-9)});
  const nulls=k?C.filter(c=>c.w==null).map(c=>c.z):[];const wantNull=k?CELLS.filter(c=>fn(c.z)==null||(st==='ihal'&&c.z===35)).map(c=>c.z):[];
  let stage=true;const T=(m.texts||[]).join(' | '),ch=f.chips||[];
  if(st==='plain')stage=f.ramp==='neutral'&&ch.includes('in order of atomic number')&&!f.source;
  if(st==='rcolor'||st==='icolor')stage=f.legend&&eq(f.legend.ends,[RANGE[k].min,RANGE[k].max])&&f.legend.none==='no value in this data set'&&(st==='icolor'?ch.includes('the pattern reverses'):true);
  if(st==='rcorner')stage=eq(f.ringed,[CORNERS.rmax,CORNERS.rmin,'F'].map(Z).map(SYM))&&eq(f.values,[RAD(Z(CORNERS.rmax)),RAD(1),RAD(9)])&&ch.includes('largest: lower left')&&ch.includes('smallest: upper right');
  if(st==='rsum')stage=ch.includes('smaller: more protons, same shielding')&&ch.includes('larger: a new energy level')&&!!f.arrows;
  if(st==='rank')stage=eq(f.ringed,['Na','Mg','Cl'])&&f.rank===rank(RAD,[11,12,17]);
  if(st==='ihal')stage=eq(f.ringed,['F','Cl','I'])&&f.br==='hidden'&&!new RegExp('\\b'+IE(35)+'\\b').test(T)&&C.find(c=>c.z===35).w==null;
  if(st==='ibr')stage=f.br===IE(35)&&eq(f.estimate,BR)&&IE(35)>BR[0]&&IE(35)<BR[1]&&C.find(c=>c.z===35).w!=null;
  if(st==='mgli')stage=eq(f.ringed,['Mg','Li'])&&eq(f.mgli,{mg:[RAD(12),IE(12)],li:[RAD(3),IE(3)]})&&RAD(12)>RAD(3)&&IE(12)>IE(3);
  return [`ptable ${st}: 118 cells at the RSC places worked here and by the reading's pos() (${RDIFF.length} disagreements); ${k?'the '+(k==='r'?'radius':'ionization energy')+' ramp, every weight 0.08 + 0.72 × (v − '+RANGE[k].min+') ÷ '+(RANGE[k].max-RANGE[k].min)+', the plain cells exactly the nulls ('+wantNull.length+')':'neutral cells, no ramp'}${k?'; the source line':''}`,
    place&&!RDIFF.length&&wts&&eq(nulls,wantNull)&&stage&&(k?f.source===(k==='r'?CAP.srcR:CAP.srcI)&&has(m,f.source):true),{ramp:f.ramp,ringed:f.ringed,chips:ch,nulls:nulls.length}]}));
/* atom */
const AK={na:[11],nuc:[11],lvl:[11],shield:[11],ie0:[11],ie1:[11],p3cmp:[11,17],g1cmp:[11,19],cmpA:[11,17],cmpD:[11,19],p3:[11,12,13,14,15,16,17],g1:[3,11,19,37,55],g1rb:[3,11,19,37,55]};
const modelOK=(M,ion)=>{const sh=shells(M.z),R=M.R,ri=M.rings;return M.levels.length===sh.level&&M.levels[M.levels.length-1]===sh.outer&&M.inner===sh.inner&&eq(M.levels,RF.levels(M.z))&&
  ri.length===sh.level-1&&M.rn<ri[0]&&ri.every((r,i)=>!i||r>ri[i-1])&&ri[ri.length-1]<R&&(M.band==null||M.band<=ri[ri.length-1]+1e-9)&&
  M.electrons.length===sh.outer&&M.electrons.every(([x,y])=>near(Math.hypot(x-M.cx,y-M.cy),R,.02))&&near(M.leader[0],M.rn,.01)&&near(M.leader[1],R,.01)&&(ion?M.outerCircle===false:M.outerCircle===true)};
Object.entries(AK).forEach(([st,zs])=>S('atom',st,m=>{const f=F(m),Ms=f.models||[],row=st==='p3'||st[0]==='g'&&st!=='g1cmp';let ok=true,info={};
  if(!row){const ion=st==='ie1',k=Ms.length?Ms[0].R/Ms[0].pm:0;ok=Ms.length===zs.length&&Ms.every((M,i)=>M.z===zs[i]&&M.pm===RAD(zs[i])&&modelOK(M,ion)&&near(M.R/M.pm,k,2e-4*k+1e-4))&&new Set(Ms.map(M=>M.rn)).size===1&&
      Ms[0].rn===(zs.length===1?40:38)&&(st==='na'||st==='nuc'||st==='lvl'?Ms.every(M=>M.band==null):Ms.every(M=>M.band!=null));
    info={models:Ms.map(M=>({z:M.z,R:M.R,rings:M.rings,band:M.band,rn:M.rn}))}}
  else{const Dk=f.disks||[],hid=st==='g1';const kk=Dk.length?Dk[0].r/RAD(Dk[0].z):0;
    const vis=zs.filter(z=>!(hid&&z===37));ok=eq(Dk.map(d=>d.z),vis)&&Dk.every(d=>near(d.r/RAD(d.z),kk,2e-4*kk+1e-4)&&near(d.bottom,Dk[0].bottom,.01))&&Dk.every((d,i)=>!i||d.x-Dk[i-1].x>d.r+Dk[i-1].r+1)&&
      eq(f.rows[f.rows.length-1],zs.map(z=>hid&&z===37?'?':RAD(z)))&&eq(f.rows[f.rows.length-3],zs)&&eq(f.rows[f.rows.length-2],zs.map(z=>shells(z).inner))&&(st==='p3'?true:eq(f.rows[0],zs.map(z=>shells(z).level)));
    if(st==='g1rb')ok=ok&&eq(f.chips,['estimate: '+RB[0]+' to '+RB[1]+' pm',RAD(37)+' pm']);if(hid)ok=ok&&!(m.texts||[]).some(t=>/\b220\b/.test(t))&&!f.chips;info={disks:Dk}}
  const cap=st==='ie1'?CAP.ion:row?CAP.scale:CAP.model;
  return [`atom ${st}: ${zs.map(SYM).join(', ')}: levels from the rules and from the reading's levels() (${LDIFF.length} disagreements), inner = Z − outer${row?', disks ∝ pm on one scale and one baseline, no disk touching its neighbor, the rows from DATA'+(st==='g1'?', rubidium hidden':''):', the nucleus ('+(zs.length===1?80:76)+' px, one size) inside the first ring, rings strictly increasing inside the outer circle, the band inside the last inner ring, every outer electron on the outer circle, the leader from the nucleus edge to the outer circle, one scale'+(st==='ie1'?', no outer circle':'')}; "${cap}"`,
    ok&&!LDIFF.length&&f.caption===cap&&has(m,cap),info]}));
module.exports={READ,DATA,LESSON,GLOSS,ITEMS,ITEM,RF,SYM,Z,RAD,IE,CELLS,RDIFF,LDIFF,shells,RANGE,W,CORNERS,RB,BR,ARITH,G1MAX,G1MIN,NGMAX,DIPS,CAP,TC,contrast,hue,hueD,PANEL32,eq,has,near,STAGES};
