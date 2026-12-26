// Lesson 3.3: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-33, from the readings themselves: unit3/reading-3-3.html (the element table const DATA with every electronegativity en as the
// reading prints it, the first ionization energies ie and the covalent radii r; OBS, the metals in cold water; ION, the second ionization
// energies of sodium and magnesium; HAL, SALT and MIX, the halogen displacement grid; window.LESSON with the anticipation guide ag and
// weMsg; window.ITEMS, the item bank; window.GLOSS, the glossary; pos(), the RSC layout) and unit3/reading-3-2.html (levels(), which the
// 3.3 reading does not carry). The RSC layout is worked here from the period lengths and the shells of a main-group element from its
// period and group, and both are compared with the readings' pos() and levels(), run here from their source as a second opinion. Every
// difference, sum, ratio, range, ramp weight, run maximum and minimum, count and order is worked here from the data; the lesson sheet's
// printed values are checked against them. Copied in pattern from parts/lessons/3-2/facts.js; written from the rules, not from sims-33.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../../../../..');
const READ=fs.readFileSync(path.join(ROOT,'unit3/reading-3-3.html'),'utf8'),READ2=fs.readFileSync(path.join(ROOT,'unit3/reading-3-2.html'),'utf8');
const grab=(re,what,src)=>{const m=re.exec(src||READ);if(!m)throw new Error('reading: no '+what);return m};
const lit=s=>Function('"use strict";return ('+s+')')();
const between=(a0,b0,what,src)=>{src=src||READ;const a=src.indexOf(a0);if(a<0)throw new Error('reading: no '+what);const b=src.indexOf(b0,a+a0.length);if(b<0)throw new Error('reading: no end of '+what);return src.slice(a+a0.length,b+b0.length)};
/* ---------- the reading's data ---------- */
const DATA=JSON.parse(grab(/\nconst DATA=(\[[^\n]*\]);\r?\n/,'DATA')[1]);
const OBS=lit(between('\nconst OBS=','}};','OBS').slice(0,-1));
const ION=lit(grab(/\nconst ION=(\{[^\n]*\});\r?\n/,'ION')[1]);
const HAL=lit(grab(/\nconst HAL=(\[[^\n]*\]);\r?\n/,'HAL')[1]);
const SALT=lit(grab(/\nconst SALT=(\[[^\n]*\]);\r?\n/,'SALT')[1]);
const MIX=lit(between('\nconst MIX=',']];','MIX').slice(0,-1));
const LESSON=lit(between('\nwindow.LESSON=','\n};','LESSON').slice(0,-1));
const GLOSS=(()=>{const o={},K='window.GLOSS=Object.assign(window.GLOSS||{},';let i=0;for(;;){const a=READ.indexOf(K,i);if(a<0)break;const b=READ.indexOf('\n});',a);if(b<0)throw new Error('reading: GLOSS');
  Object.assign(o,lit(READ.slice(a+K.length,b+2)));i=b}if(!Object.keys(o).length)throw new Error('reading: GLOSS');return o})();
const ITEMS=(()=>{const K='window.ITEMS=(window.ITEMS||[]).concat(',a=READ.indexOf(K),b=READ.indexOf('\n]);',a);if(a<0||b<0)throw new Error('reading: ITEMS');return lit(READ.slice(a+K.length,b+2))})();
const ITEM=id=>ITEMS.find(i=>i.id===id);
/* the readings' own pos() (3.3) and levels() (3.2), from their source (a second opinion) */
const RF=(()=>{const a=READ.indexOf('\nfunction pos(z){'),b=READ.indexOf('\n',READ.indexOf('return{p:7,g:z-100}}',a));const c=READ2.indexOf('\nconst ORDER='),d=READ2.indexOf('\nconst outer=',c);
  if(a<0||b<0||c<0||d<0)throw new Error('reading: pos() or levels()');return Function('"use strict";'+READ.slice(a,b)+READ2.slice(c,d)+';return {pos,levels}')()})();
const E=z=>DATA[z-1],SYM=z=>E(z).s,Z=s=>DATA.find(e=>e.s===s).z;
const RAD=z=>E(z)&&E(z).r!=null?E(z).r:null,IE=z=>E(z)&&E(z).ie!=null?E(z).ie:null;
/* electronegativity: the reading's string (its digits, "1.6", "2.20"), its number, and its hundredths (exact differences) */
const ENS=z=>E(z)&&E(z).en!=null?String(E(z).en):null,EN=z=>ENS(z)==null?null:+ENS(z),ENH=z=>Math.round(EN(z)*100);
/* ---------- the lesson sheet's values (workshop/lessons/3-3.md, "Data the deck may use"): if the reading differs, nothing below holds ---------- */
const SHEET_EN={H:'2.20',Li:'0.98',Be:'1.57',B:'2.04',C:'2.55',N:'3.04',O:'3.44',F:'3.98',Na:'0.93',Mg:'1.31',Al:'1.61',Si:'1.90',P:'2.19',S:'2.58',Cl:'3.16',
  K:'0.82',Ca:'1.00',Sc:'1.36',Ti:'1.54',V:'1.63',Cr:'1.66',Mn:'1.55',Fe:'1.83',Co:'1.88',Ni:'1.91',Cu:'1.90',Zn:'1.65',Ga:'1.81',Ge:'2.01',As:'2.18',Se:'2.55',Br:'2.96',
  Rb:'0.82',Sr:'0.95',Y:'1.22',Zr:'1.33',Nb:'1.6',Mo:'2.16',Tc:'1.9',Ru:'2.2',Rh:'2.28',Pd:'2.20',Ag:'1.93',Cd:'1.69',In:'1.78',Sn:'1.96',Sb:'2.05',Te:'2.1',I:'2.66',
  Cs:'0.79',Ba:'0.89',La:'1.10',At:'2.2',Ra:'0.9',Ac:'1.1',No:'1.3'};
const SHEET_I={Li:520,Na:496,K:419,Rb:403,Cs:376,Be:900,Mg:738,Ca:590,Sr:549,Ba:503,F:1681,Cl:1251,Br:1140,I:1008,Ne:2081,Ar:1521};
const SHEET_R={F:57,Cl:102,Br:120,I:139,Li:128,Na:166,K:203,Rb:220,Cs:244,Be:96,Mg:141,Ca:176,Sr:195,Ba:215,H:31,O:66};
const SHEET_ION={11:[496,4562],12:[738,1451]};
const NULL_EN=[2,10,18,36,54,86,87].concat(Array.from({length:16},(_,i)=>103+i));
{const bad=[].concat(Object.entries(SHEET_EN).filter(([s,v])=>ENS(Z(s))!==v),Object.entries(SHEET_I).filter(([s,v])=>IE(Z(s))!==v),Object.entries(SHEET_R).filter(([s,v])=>RAD(Z(s))!==v),
    Object.entries(SHEET_ION).filter(([z,v])=>JSON.stringify(ION[z].ies)!==JSON.stringify(v)||ION[z].ies[0]!==IE(+z)));
  if(bad.length)throw new Error('reading differs from the lesson sheet: '+JSON.stringify(bad));
  const nulls=DATA.filter(e=>e.en==null).map(e=>e.z);
  if(DATA.length!==118||DATA.filter(e=>e.en!=null).length!==95||JSON.stringify(nulls)!==JSON.stringify(NULL_EN))throw new Error('reading: electronegativity counts or nulls differ from the lesson sheet: '+JSON.stringify(nulls))}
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
/* ---------- the halogen grid in words, from the reading's MIX sentences ("Turns yellow-orange: bromine forms.") ---------- */
const MIXW=MIX.map(row=>row.map(c=>{if(!c)return null;const m=/^(Turns|Stays) ([a-z-]+): (.+)\.$/.exec(c[2]);if(!m)throw new Error('reading: MIX sentence '+c[2]);
  return {reacts:c[0]===1,color:m[2],result:m[3],turns:m[1]==='Turns'}}));
const HCOUNT=MIXW.map(row=>row.filter(c=>c&&c.reacts).length);
const HSYM=['Cl','Br','I'],HORDER=HCOUNT.map((n,i)=>({n,i})).sort((a,b)=>b.n-a.n).map(q=>HSYM[q.i]).join(' > ');
/* ---------- arithmetic ---------- */
const vals=k=>DATA.filter(e=>(k==='n'?e.en:k==='r'?e.r:e.ie)!=null).map(e=>({z:e.z,v:k==='n'?+e.en:k==='r'?e.r:e.ie}));
const RANGE=Object.fromEntries(['n','r','i'].map(k=>{const a=vals(k);return [k,{min:Math.min(...a.map(q=>q.v)),max:Math.max(...a.map(q=>q.v)),n:a.length,
  zmin:a.reduce((b,q)=>q.v<b.v?q:b).z,zmax:a.reduce((b,q)=>q.v>b.v?q:b).z}]}));
const W=(k,v)=>v==null?null:.08+.72*(v-RANGE[k].min)/(RANGE[k].max-RANGE[k].min);
const dEN=(a,b)=>((ENH(a)-ENH(b))/100).toFixed(2);
const one=(a,b)=>(Math.round(a/b*10)/10).toFixed(1),two=(a,b)=>(a/b).toFixed(2);
const MG2=ION[12].ies[0]+ION[12].ies[1];
const ARITH=[['3.98 − 2.20 (F − H)',dEN(9,1),'1.78'],['3.16 − 2.20 (Cl − H)',dEN(17,1),'0.96'],['3.44 − 2.20 (O − H)',dEN(8,1),'1.24'],
  ['3.98 − 0.98 (F − Li)',dEN(9,3),'3.00'],['3.98 − 2.66 (F − I), notes',dEN(9,53),'1.32'],['3.16 − 0.93 (Cl − Na), notes',dEN(17,11),'2.23'],
  ['496 − 419 (Na − K, kJ/mol)',IE(11)-IE(19),77],['900 − 738 (Be − Mg, kJ/mol)',IE(4)-IE(12),162],['520 − 403 (Li − Rb, kJ/mol)',IE(3)-IE(37),117],
  ['738 + 1451 (Mg first + second, kJ/mol)',MG2,2189],['2189 ÷ 496, two places',two(MG2,ION[11].ies[0]),'4.41'],['2189 ÷ 496, shown',one(MG2,ION[11].ies[0]),'4.4'],
  ['4562 ÷ 496, two places',two(ION[11].ies[1],ION[11].ies[0]),'9.20'],['4562 ÷ 496, shown',one(ION[11].ies[1],ION[11].ies[0]),'9.2'],['1451 ÷ 738 ("about twice")',two(ION[12].ies[1],ION[12].ies[0]),'1.97'],
  ['the halogen order from the grid\'s counts',HORDER,'Cl > Br > I'],['the counts per halogen added',HCOUNT.join(', '),'2, 1, 0'],
  ['highest electronegativity',SYM(RANGE.n.zmax)+' '+ENS(RANGE.n.zmax),'F 3.98'],['lowest electronegativity',SYM(RANGE.n.zmin)+' '+ENS(RANGE.n.zmin),'Cs 0.79'],
  ['the tie',ENS(19)===ENS(37)?'K = Rb '+ENS(19):'none','K = Rb 0.82'],['the pair offset HF against HCl',dEN(9,1)>dEN(17,1)?'HF larger':'HCl larger','HF larger']];
/* the period runs Z 1 to 56: the halogens the maxima of periods 2 to 5, group 1 the minima (a tie, K and Rb 0.82, sits in different runs) */
const RUNS=[[3,10],[11,18],[19,36],[37,54]];
const argBy=(f,a,b,best)=>{let z0=null;for(let z=a;z<=b;z++){const v=f(z);if(v!=null&&(z0==null||best(v,f(z0))))z0=z}return z0};
const PEAKS=RUNS.map(([a,b])=>SYM(argBy(EN,a,b,(v,w)=>v>w))),LOWS=RUNS.concat([[55,56]]).map(([a,b])=>SYM(argBy(EN,a,b,(v,w)=>v<w)));
/* ---------- the captions (plan section 3) ---------- */
const CAP={comb:'An everyday model.',share:'Model, not a picture.',water:'Illustration of reported observations. Shown in class by video only.',
  halo:'Illustration of results reported by RSC Education. Shown in class by video only.',ions:'Model: energy levels are schematic. Both bars share one scale, in kJ/mol.',
  guide:'Lines guide the eye between real data points.',srcE:'Source: Pauling scale (Allred 1961). No unit.',srcR:'Source: covalent radii, Cordero et al. 2008.',srcI:'Source: NIST, rounded to whole kJ/mol.',
  model:'Model, not a picture: the outer circle is to scale; the inner levels are not.',ion:"Model, not a picture: the ion's size is not drawn."};
/* ---------- colors ---------- */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return null;
  let x=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;x*=60;return x<0?x+360:x};
const hueD=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
/* the panel margin (3.1's rule): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL33=`window.__panel33=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t)||(m.texts||[]).join(' ').includes(t);
const near=(a,b,t)=>Math.abs(a-b)<=(t==null?.6:t);
const T=m=>(m.texts||[]).join(' | ');
/* ---------- the meta() facts of plan section 4 and the geometry of plan section 10 item 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const F=m=>m.facts||{};
const STAGES=[];const S=(sim,stage,fn)=>STAGES.push([sim,stage,fn]);
/* comb */
['far','near'].forEach(st=>S('comb',st,m=>{const f=F(m),B=f.bits||[],near_=st==='near',cl=B.filter(b=>b.state==='clings'),rs=B.filter(b=>b.state==='rests');
  const size=B.length>=8&&B.length<=10&&B.every(b=>b.x1-b.x0>=18&&b.x1-b.x0<=32&&b.bottom-b.top>=16&&b.bottom-b.top<=30);
  const rest=rs.every(b=>near(b.bottom,f.table,.01));
  const cling=cl.every(b=>near(b.top,f.tip,2)&&b.top>=f.tip-2&&f.teeth[b.tooth]>b.x0&&f.teeth[b.tooth]<b.x1&&b.top>=f.spine[1]);
  const tips=f.tip<f.table&&(near_?near(f.table-f.tip,40,.01)&&cl.length>=4&&cl.length<=5:f.table-f.tip>=200&&!cl.length);
  return [`comb ${st}: ${B.length} paper bits 18 to 30 px (with their skew), ${rs.length} resting with the bottom on the table top (y ${f.table})${near_?', '+cl.length+' clinging, each top edge within 2 px of its tooth tip (y '+f.tip+') under that tooth and none inside the comb':', none clinging'}; the tooth tips ${f.table-f.tip} px above the table top${near_?' (40)':' (200 or more)'}; the chip "${near_?'close':'far'}"; "${CAP.comb}"`,
    size&&rest&&cling&&tips&&f.chip===(near_?'close':'far')&&f.caption===CAP.comb&&has(m,CAP.comb)&&f.comb.teeth>=20,{table:f.table,tip:f.tip,bits:B}]}));
/* water */
const WSETZ={li:[3],cs:[3,55],g1a:[3,11],g1k:[3,11,19],g1rc:[3,11,19,37,55],g2a:[3,11,19,37,55,4,12],g2b:[3,11,19,37,55,4,12,20,38,56],bemg:[4,12,20,38,56]};
Object.entries(WSETZ).forEach(([st,zs])=>S('water',st,m=>{const f=F(m),Bk=f.beakers||[],bad=[];
  const fill=b=>(b.bottom-b.water)/(b.bottom-b.rim);
  Bk.forEach(b=>{const o=OBS[SYM(b.z)],sink=!!o.sink,p=b.piece;
    if(b.word!==o.word)bad.push(b.sym+': word '+b.word);if(b.sink!==sink)bad.push(b.sym+': sink');
    if(!(b.water>b.rim&&b.rim>b.lip))bad.push(b.sym+': water above the lip');if(!near(fill(b),.7,.01))bad.push(b.sym+': fill '+fill(b).toFixed(3));
    if(sink?!near(p.y1,b.bottom,.01):!(p.y0<b.water&&p.y1>b.water))bad.push(b.sym+': piece '+(sink?'not on the bottom':'not across the surface'));
    if(!(p.x0>b.x0&&p.x1<b.x1))bad.push(b.sym+': piece outside the walls');
    b.bubbles.forEach(q=>{if(!(q.x-q.r>b.x0&&q.x+q.r<b.x1&&q.y-q.r>b.water&&q.y+q.r<b.bottom))bad.push(b.sym+': a bubble outside the water')});
    b.drops.forEach(q=>{if(!(q.x-q.r>b.x0&&q.x+q.r<b.x1&&q.y+q.r<b.water&&q.y-q.r>b.rim))bad.push(b.sym+': a droplet outside the beaker above the water')});
    if(!!o.flame!==!!b.flame)bad.push(b.sym+': flame');if(b.flame&&!(b.flame.y1<=b.water&&near(b.flame.over,p.cx,.01)))bad.push(b.sym+': the flame not above the surface over the piece');
    if(!!o.boom!==!!b.spray)bad.push(b.sym+': spray');if(!!o.spit!==!!b.drops.length)bad.push(b.sym+': droplets');
    if(b.spray&&!(b.sprayBox&&b.sprayBox.y0<b.rim&&b.sprayBox.x0<b.x0&&b.sprayBox.x1>b.x1))bad.push(b.sym+': the spray not around the rim');if(!!o.cloud!==!!b.cloudy)bad.push(b.sym+': cloudy');
    if(!!o.ball!==(p.kind==='ball'))bad.push(b.sym+': piece kind');
    const nb=b.bubbles.length;if(o.word==='no reaction'?nb!==0:nb<3)bad.push(b.sym+': bubbles '+nb)});
  const same=Bk.every(b=>near(b.water-b.rim,Bk[0].water-Bk[0].rim,.01)&&near(b.bottom-b.rim,Bk[0].bottom-Bk[0].rim,.01));
  const more=['g1rc','g2a','g2b'].includes(st)?[3,11,19,37,55].map(z=>Bk.find(b=>b.z===z).bubbles.length).every((n,i,a)=>!i||n>=a[i-1]):true;
  const ring=st==='bemg'?eq(f.ringed,['Be','Mg']):!f.ringed;
  return [`water ${st}: ${zs.map(SYM).join(', ')}, each word from OBS (${Bk.map(b=>b.word).join('; ')}), the water at 70% under the lip and the same in every beaker, the floaters (Li, Na, K) across the surface, the sinkers on the inner bottom, every bubble inside the water, droplets inside the beaker, potassium's flame above the surface over its piece, cesium's spray, the cloudy water of Ca, Sr and Ba, more bubbles down group 1${st==='bemg'?', Be and Mg ringed':''}; no energy chip; "${CAP.water}"`,
    eq(Bk.map(b=>b.z),zs)&&!bad.length&&same&&more&&ring&&!/kJ/.test(T(m))&&f.caption===CAP.water&&has(m,CAP.water),{bad,set:Bk.map(b=>b.sym)}]}));
/* share */
const SHZ={pair:[1,9],pull:[1,9],values:[1,9],diff:[1,9],hcl:[1,17]};
Object.entries(SHZ).forEach(([st,[za,zb]])=>S('share',st,m=>{const f=F(m),N=f.nuclei||[],mid=(N[0]+N[1])/2,moved=st!=='pair',dif=dEN(zb,za),k=f.k;
  const between_=f.pairDiscs&&f.pairDiscs[0]-18>N[0]+14&&f.pairDiscs[1]+18<N[1]-14;
  const off=moved?near(f.pairX-f.halfway,k*(+dif),.02)&&f.pairX>f.halfway:near(f.pairX,f.halfway,.01);
  const vals=['values','diff','hcl'].includes(st)?eq(f.values,[ENS(za),ENS(zb)]):!f.values;
  const arr=moved?f.arrows&&f.arrows.toward===SYM(zb)&&f.arrows.width[SYM(zb)]>f.arrows.width[SYM(za)]:!f.arrows;
  const words=st==='pair'?f.chip==='shared pair'&&!/\d\.\d/.test(T(m)):true;
  return [`share ${st}: ${SYM(za)} and ${SYM(zb)}, the halfway tick at the midpoint of the nuclei (${f.halfway}), the pair between the nuclei${moved?', its offset from halfway k × '+dif+' = '+(k*dif).toFixed(2)+' px toward '+SYM(zb)+', the pull arrow toward '+SYM(zb)+' thicker':' at halfway, the chip "shared pair", no value'}${vals&&f.values?', the values '+f.values.join(' and '):''}; "${CAP.share}"`,
    N.length===2&&near(f.halfway,mid,.01)&&near(f.tick,mid,.01)&&between_&&off&&vals&&arr&&words&&f.diff===dif&&eq(f.atoms,[SYM(za),SYM(zb)])&&f.caption===CAP.share&&has(m,CAP.share)&&(st==='diff'?eq(f.bracket,[f.halfway,f.pairX]):!f.bracket),{f}]}));
/* graph */
const GSTAGE={e17:[1,17],eall:[1,56],ehal:[1,56],eg1:[1,56]};
Object.entries(GSTAGE).forEach(([st,[a,b]])=>S('graph',st,m=>{const f=F(m),P=f.points||[],sc=f.scale||{};
  const want=[];for(let z=a;z<=b;z++)if(EN(z)!=null)want.push([z,EN(z)]);const gaps=[];for(let z=a;z<=b;z++)if(EN(z)==null)gaps.push(z);
  const X=z=>sc.x0+(z-sc.zspan[0])*(sc.x1-sc.x0)/(sc.zspan[1]-sc.zspan[0]),Y=v=>sc.y1-v*(sc.y1-sc.y0)/sc.ymax;
  const pts=eq(P.map(p=>[p.z,p.v]),want)&&P.every(p=>Number.isInteger(p.z)&&near(p.x,X(p.z),.02)&&near(p.y,Y(p.v),.02));
  const segs=(f.segments||[]).every(([u,v])=>v===u+1&&EN(u)!=null&&EN(v)!=null)&&(f.segments||[]).length===want.filter(([z])=>z>a&&EN(z-1)!=null).length;
  const H=['F','Cl','Br','I'],G=['Li','Na','K','Rb','Cs'];
  const ring=st==='ehal'?eq(f.ringed,H)&&eq(f.labels,H):st==='eg1'?eq(f.ringed,H.concat(G))&&eq(f.labels,H.concat(G)):!(f.ringed&&f.ringed.length)&&!(f.labels&&f.labels.length);
  const noVal=!/\d\.\d/.test(T(m));
  return [`graph ${st}: electronegativity Z ${a} to ${b} from DATA (${want.length} points), each at its value on the axis scale (0 to ${sc.ymax}) and at an integer Z; the gaps exactly the nulls (${gaps.join(', ')}); no segment across a gap; the halogens the maxima of periods 2 to 5 (${PEAKS.join(', ')}), group 1 the minima (${LOWS.join(', ')})${st==='ehal'||st==='eg1'?'; ringed with their symbols only':''}; no value printed; the source line and the guide line`,
    pts&&eq(f.gaps,gaps)&&segs&&ring&&noVal&&eq(m.peaks,PEAKS)&&eq(m.lows,LOWS)&&eq(f.caption,[CAP.srcE,CAP.guide])&&has(m,CAP.srcE)&&has(m,CAP.guide)&&f.yTitle==='electronegativity (no unit)'&&eq(f.chips,['no value: noble gas']),{ringed:f.ringed,labels:f.labels,gaps:f.gaps}]}));
/* ptable */
const PRAMP={encolor:'n',icolor:'i',rcolor:'r',ensum:'n',two:null};
const fnOf=k=>k==='n'?EN:k==='r'?RAD:IE;
Object.entries(PRAMP).forEach(([st,k])=>S('ptable',st,m=>{const f=F(m),C=f.cells||[],fn=k?fnOf(k):null;
  const place=C.length===118&&C.every(c=>{const q=rsc(c.z);return c.p===q.p&&(c.g||null)===q.g&&(c.f||null)===q.f});
  const wts=C.every(c=>{const w=k?W(k,fn(c.z)):null;return w==null?c.w==null:near(c.w,w,.005+1e-9)});
  const nulls=k?C.filter(c=>c.w==null).map(c=>c.z):[],wantNull=k?CELLS.filter(c=>fn(c.z)==null).map(c=>c.z):[];
  let stage=true;const ch=f.chips||[];
  if(st==='encolor'||st==='icolor'||st==='rcolor'){const ends=k==='n'?[ENS(RANGE.n.zmin),ENS(RANGE.n.zmax)]:[String(RANGE[k].min),String(RANGE[k].max)];
    stage=f.legend&&eq(f.legend.ends,ends)&&f.legend.none==='no value in this data set'&&f.legend.name===(k==='n'?'electronegativity (no unit)':k==='r'?'atomic radius (pm)':'first ionization energy (kJ/mol)')}
  if(st==='ensum')stage=!!f.arrows&&eq(f.arrows.words,['rises','falls'])&&eq(f.band,[1,2])&&eq(ch,['metals: faster down the group']);
  if(st==='two')stage=f.ramp==='categories'&&!!f.arrows&&f.arrows.down&&f.arrows.up&&f.arrows.down.to>f.arrows.down.from&&f.arrows.up.to<f.arrows.up.from&&
    eq(ch.slice().sort(),['halogens gain one','metals lose electrons','react faster down the group','react faster up the group'])&&!f.source;
  const src=k?f.source===(k==='n'?CAP.srcE:k==='r'?CAP.srcR:CAP.srcI)&&has(m,f.source):true;
  return [`ptable ${st}: 118 cells at the RSC places worked here and by the reading's pos() (${RDIFF.length} disagreements); ${k?'the '+({n:'electronegativity',i:'first ionization energy',r:'radius'})[k]+' ramp, every weight 0.08 + 0.72 × (v − '+RANGE[k].min+') ÷ '+(+(RANGE[k].max-RANGE[k].min).toFixed(2))+', the plain cells exactly the nulls ('+wantNull.length+'); the source line':'the category colors (groups 1, 2 and 17), no ramp'}${st==='ensum'?'; the arrows "rises" and "falls", groups 1 and 2 bracketed, "metals: faster down the group"':''}${st==='two'?'; the arrow down by groups 1 and 2, up by group 17, the four chips':''}`,
    place&&!RDIFF.length&&wts&&eq(nulls,wantNull)&&stage&&src,{ramp:f.ramp,chips:ch,nulls:nulls.length,legend:f.legend}]}));
/* atom */
const AZ={enLF:[3,9],enLF2:[3,9],enCI:[17,53],lose0:[3,55],lose1:[3,55],gain0:[9,53],gain1:[9,53]};
const modelOK=(M,ion)=>{const sh=shells(M.z),R=M.R,ri=M.rings;return M.levels.length===sh.level&&M.outer===sh.outer&&M.inner===sh.inner&&eq(M.levels,RF.levels(M.z))&&
  ri.length===sh.level-1&&M.rn<ri[0]&&ri.every((r,i)=>!i||r>ri[i-1])&&ri[ri.length-1]<R&&(ion?M.outerCircle===false:M.outerCircle===true)};
Object.entries(AZ).forEach(([st,zs])=>S('atom',st,m=>{const f=F(m),Ms=f.models||[],grp=st.slice(0,2)==='en'?'en':st.slice(0,4)==='lose'?'lose':'gain',bad=[];
  const k=Ms.length?Ms[0].R/Ms[0].pm:0,on=(M,p)=>near(Math.hypot(p[0]-M.cx,p[1]-M.cy),M.R,.05);
  Ms.forEach((M,i)=>{if(M.z!==zs[i]||M.pm!==RAD(zs[i]))bad.push(M.sym+': z or pm');if(!modelOK(M,st==='lose1'))bad.push(M.sym+': model');if(!near(M.R/M.pm,k,1e-3))bad.push(M.sym+': scale');
    const nOn=grp==='en'?M.outer+(M.z===3?0:0):grp==='gain'?M.outer:0;
    if(!M.electrons.every(p=>on(M,p)))bad.push(M.sym+': an outer electron off its circle');
    if(grp==='en'&&!(M.electrons.length===(M.outer===1?2:M.outer+1)&&M.pair.every(p=>on(M,p))))bad.push(M.sym+': the shared pair');
    if(grp==='gain'&&M.electrons.length!==M.outer)bad.push(M.sym+': outer electrons');
    if(grp==='lose'){const d=Math.hypot(M.moved[0]-M.cx,M.moved[1]-M.cy);if(st==='lose0'?!near(d,M.R,.05):!(d>M.R+18+18))bad.push(M.sym+': the moving electron '+d.toFixed(1))}
    if(grp==='gain'){const d=Math.hypot(M.moved[0]-M.cx,M.moved[1]-M.cy);if(st==='gain1'?!near(d,M.R,.05):!(d>M.R+18+18))bad.push(M.sym+': the coming electron '+d.toFixed(1))}
    if(st==='gain1'&&!(M.marker&&eq(M.marker.from,[M.cx,M.cy])&&near(M.marker.to[0],M.moved[0],.02)&&near(M.marker.to[1],M.moved[1],.02)))bad.push(M.sym+': the distance marker');
    const want=[[M.inner+' inner electrons']];if(st==='enLF2'||st==='enCI')want.push([M.z+' protons',ENS(M.z)]);if(st==='lose1')want.push([IE(M.z)+' kJ/mol']);if(st==='gain1')want.push([RAD(M.z)+' pm']);
    if(!eq(M.chips.filter(r=>r.length),want))bad.push(M.sym+': chips '+JSON.stringify(M.chips))});
  /* the shared pair's chip (review 02, plan call 24): on each en stage the chip "shared pair" and a leader from under it to each atom's
     pair, ending 0 to 6 px off the edge of one of that atom's pair discs (18 px) and crossing no electron; on no other stage */
  const sp=f.sharedPair,segD=(a,b,p)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])};
  if(grp==='en'){if(!(sp&&sp.chip==='shared pair'&&has(m,'shared pair')&&Array.isArray(sp.box)&&sp.leaders&&sp.leaders.length===2))bad.push('the "shared pair" chip');
    else sp.leaders.forEach((l,i)=>{const M=Ms[i]||{},d=Math.hypot(l.to[0]-l.disc[0],l.to[1]-l.disc[1]),onPair=(M.pair||[]).some(p=>near(p[0],l.disc[0],.02)&&near(p[1],l.disc[1],.02));
      const under=l.from[1]>=sp.box[3]&&l.from[0]>=sp.box[0]&&l.from[0]<=sp.box[2],clear=Ms.every(N=>(N.electrons||[]).every(e=>segD(l.from,l.to,e)>=18-.01));
      if(!(l.atom===M.sym&&onPair&&d>=18&&d<=24&&under&&clear))bad.push(M.sym+': the shared pair leader '+JSON.stringify({l,d,onPair,under,clear}))})}
  else if(sp)bad.push('a "shared pair" chip off the en stages');
  const heavy=zs[EN(zs[0])>EN(zs[1])?0:1],arrows=st==='enLF2'||st==='enCI'?f.arrows&&f.arrows[SYM(heavy)]>f.arrows[SYM(zs.find(z=>z!==heavy))]:st==='gain1'?f.arrows&&f.arrows.F>f.arrows.I:!f.arrows;
  const ion=st==='lose1'?'+':st==='gain1'?'−':null,cap=st==='lose1'?CAP.ion:CAP.model;
  const noOut=(st==='enLF'?!/\d\.\d|protons/.test(T(m)):true)&&(st==='lose0'?!/kJ|⁺|\^\+/.test(T(m)):true)&&(st==='gain0'?!/pm|⁻|\^−/.test(T(m)):true);
  return [`atom ${st}: ${zs.map(z=>SYM(z)+' '+RAD(z)+' pm').join(' and ')} on one px-per-pm scale (${k.toFixed(4)}); levels from the rules and the reading's levels() (${LDIFF.length} disagreements), inner = Z − outer; the nucleus inside the first ring, the rings increasing inside the outer circle; every outer electron on its circle${grp==='en'?', the shared pair on each circle; the chip "shared pair" with a leader from under it to each atom\'s pair, ending 0 to 6 px off a pair disc and crossing no electron':''}${st==='lose1'?'; each electron outside its old circle, no outer circle (ions)':''}${st==='gain1'?'; each new electron on the outer circle, the distance marker from the nucleus centre to it':''}; the chips from DATA${arrows&&(st==='enLF2'||st==='enCI'||st==='gain1')?'; the stronger pull thicker':''}; "${cap}"`,
    Ms.length===2&&!bad.length&&!LDIFF.length&&arrows&&noOut&&f.ion===!!ion&&f.caption===cap&&has(m,cap),{bad}]}));
/* ions */
const IOS=['na1','mg1','mg2','sum','na2'];
IOS.forEach((st,iS)=>S('ions',st,m=>{const f=F(m),A=f.atoms||[],Bs=f.bars||[],s=f.scale,bad=[];
  A.forEach(a=>{const lv=RF.levels(a.z);if(!eq(a.levels,lv)||!eq(a.counts,lv.slice(0,2))||a.rings.length!==3)bad.push(a.sym+': levels');
    const gone=a.z===11?1:iS===0?0:iS===1?1:2;if(a.removed.length!==gone||a.outer.length!==lv[2]-gone)bad.push(a.sym+': electrons');
    if(!a.removed.every(e=>e.from===3)||!a.outer.every(e=>e.level===3))bad.push(a.sym+': not level 3');
    if(!a.outer.every(e=>near(e.r,a.rings[2],.01)&&near(Math.hypot(e.xy[0]-a.cx,e.xy[1]-a.cy),a.rings[2],.05)))bad.push(a.sym+': an outer electron off level 3');
    if(!a.removed.every(e=>Math.hypot(e.xy[0]-a.cx,e.xy[1]-a.cy)>a.rings[2]+36))bad.push(a.sym+': a removed electron not outside the atom');
    const want=gone?a.sym+(a.z===11?'+':gone===2?'2+':'+'):null;if(a.ion!==want)bad.push(a.sym+': ion '+a.ion)});
  const na=A.find(a=>a.z===11);if(st==='na2'?!(na.next&&na.next.level===2&&near(na.next.r,na.rings[1],.01)&&near(Math.hypot(na.next.xy[0]-na.cx,na.next.xy[1]-na.cy),na.rings[1],.05)&&f.ringed&&f.ringed.level===2&&eq(f.ringed.xy,na.next.xy)&&f.l2==='level 2: close in'):na&&na.next)bad.push('Na: the next electron');
  const want=[{atom:'Na',which:'first',v:[0,ION[11].ies[0]]}];if(st==='na2')want.push({atom:'Na',which:'second',v:[0,ION[11].ies[1]]});
  if(iS===1||iS===2)want.push({atom:'Mg',which:'first',v:[0,ION[12].ies[0]]});if(iS===2)want.push({atom:'Mg',which:'second',v:[0,ION[12].ies[1]]});
  if(iS>=3)want.push({atom:'Mg',which:'first',v:[0,ION[12].ies[0]]},{atom:'Mg',which:'second',v:[ION[12].ies[0],MG2]});
  const got=Bs.map(b=>({atom:b.atom,which:b.which,v:[b.v0,b.v1]}));if(!eq(got.slice().sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:1),want.slice().sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:1)))bad.push('bars '+JSON.stringify(got));
  if(!Bs.every(b=>near(b.len,(b.v1-b.v0)*s,.02)&&near(b.x1-b.x0,b.len,.02)&&b.light===(b.which==='second')))bad.push('bar lengths or shades');
  if(iS>=3&&!(f.stacked&&f.stacked.sum===MG2&&near(f.stacked.len,MG2*s,.02)&&f.stacked.chip==='Mg²⁺: '+ION[12].ies[0]+' + '+ION[12].ies[1]+' = '+MG2+' kJ/mol'))bad.push('the stacked bar');
  if(iS<3&&f.stacked)bad.push('stacked too soon');
  const chips=Bs.filter(b=>b.chip).map(b=>b.chip),wc=[(iS>=3?'Na⁺: ':'first: ')+ION[11].ies[0]+' kJ/mol'];if(st==='na2')wc.push('second: '+ION[11].ies[1]+' kJ/mol');if(iS===1||iS===2)wc.push('first: '+ION[12].ies[0]+' kJ/mol');if(iS===2)wc.push('second: '+ION[12].ies[1]+' kJ/mol');
  if(!eq(chips.map(c=>c.replace(/ +/g,' ')).sort(),wc.sort()))bad.push('chips '+JSON.stringify(chips));
  if(!(f.axis&&f.axis.max===5000&&f.axis.step===1000&&f.axis.title==='energy needed (kJ/mol)'))bad.push('axis');
  const pred=(st==='mg1'?!/1451/.test(T(m)):true)&&(st!=='na2'?!/4562|level 2/.test(T(m)):true)&&!/÷/.test(T(m));
  return [`ions ${st}: sodium ${RF.levels(11).join(', ')} and magnesium ${RF.levels(12).join(', ')} (count chips 2 and 8), the electrons removed from level 3; the bars on one scale (${s} px per kJ/mol), each length ∝ its value${iS>=3?', the stacked bar = '+MG2+' kJ/mol':''}${st==='na2'?', sodium\'s next electron on the level 2 ring, ringed, "level 2: close in", the second bar 4562 kJ/mol':''}; the axis 0 to 5000 every 1000; "${CAP.ions}"`,
    A.length===2&&!bad.length&&pred&&f.caption===CAP.ions&&has(m,CAP.ions),{bad}]}));
/* halo */
['before','cl','br','i','rank'].forEach((st,iS)=>S('halo',st,m=>{const f=F(m),Tb=f.tubes||[],bad=[],shown=[0,1,2].filter(r=>iS>=r+1);
  if(Tb.length!==6)bad.push('tubes '+Tb.length);
  Tb.forEach(t=>{if(t.row===t.col)bad.push('a tube on the diagonal');const w=MIXW[t.row][t.col],on=shown.includes(t.row);
    if(on?!(t.color===w.color&&t.result===w.result&&t.reacts===w.reacts):!(t.color==='colorless'&&t.result==null))bad.push('tube '+t.row+t.col+' '+t.color);
    if(t.added!==HAL[t.row].n.toLowerCase()||t.salt!==SALT[t.col].n)bad.push('tube '+t.row+t.col+' labels');
    if(!(t.liquid>t.top&&t.liquid<t.bottom&&near((t.bottom-t.liquid)/(t.bottom-t.top),.45,.01)))bad.push('tube '+t.row+t.col+' liquid');
    if(!(t.x1-t.x0>=40))bad.push('tube width');if(t.tint!==({colorless:'salt','yellow-orange':'brw',brown:'iw'})[t.color])bad.push('tube '+t.row+t.col+' tint '+t.tint)});
  const lvl=Tb.every(t=>near(t.liquid-t.top,Tb[0].liquid-Tb[0].top,.01));
  if(!eq(f.diag,[[0,0],[1,1],[2,2]]))bad.push('diag');
  const rank=st==='rank'?eq(f.counts,HCOUNT)&&f.order===HORDER:!f.counts&&!f.order&&!/Cl > Br/.test(T(m));
  const pred=st==='before'?!/forms|no reaction/.test(T(m)):st==='cl'?!/no reaction/.test(T(m)):true;
  return [`halo ${st}: six upright tubes (none on the diagonal: "same halogen"), each liquid at 45% of its height, one level in every tube; ${shown.length?'rows '+shown.map(r=>r+1).join(', ')+' colored from MIX ('+shown.map(r=>MIXW[r].filter(Boolean).map(c=>c.color+', '+c.result).join('; ')).join(' | ')+')':'every tube colorless'}${st==='rank'?'; the counts '+HCOUNT.join(', ')+' and the order '+HORDER+' from the grid':''}; "${CAP.halo}"`,
    !bad.length&&lvl&&rank&&pred&&eq(f.shown,shown)&&f.caption===CAP.halo&&has(m,CAP.halo),{bad}]}));
module.exports={READ,READ2,DATA,OBS,ION,HAL,SALT,MIX,MIXW,HCOUNT,HORDER,LESSON,GLOSS,ITEMS,ITEM,RF,SYM,Z,RAD,IE,ENS,EN,ENH,dEN,CELLS,RDIFF,LDIFF,shells,RANGE,W,ARITH,PEAKS,LOWS,
  NULL_EN,CAP,contrast,hue,hueD,PANEL33,eq,has,near,STAGES};
