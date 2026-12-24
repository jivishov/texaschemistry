// Lesson 3.1: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-31, from the reading itself (unit3/reading-3-1.html): the element table (const DATA: every mass as the table prints it), the
// densities and melting points (const PHYS), the hydrogen compounds (HFORM, HN), the gaps (GAPS), the lists (METALLOIDS, NONMETALS),
// Moseley's model (MZ0, MZ1, EMPTY, sq), the Mendeleev figure (the table "Part of Mendeleev's 1871 table", cell for cell), the isotope
// table, the anticipation guide (LESSON.ag) and the item bank (the data-item ids). The RSC layout is worked here from the period lengths
// (2, 8, 8, 18, 18, 32, 32) and compared with the reading's own pos(), block() and region(), run here from their source. Every sum,
// average, difference and slope is worked here in whole units of the last printed digit and rounded half away from zero to the digits
// the lesson sheet prints; every column match and inversion is found here from the counts and masses.
const fs=require('fs'),path=require('path');
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit3/reading-3-1.html'),'utf8');
const grab=(re,what)=>{const m=re.exec(READ);if(!m)throw new Error('reading: no '+what);return m};
const lit=s=>Function('"use strict";return ('+s+')')();
/* ---------- the reading's data ---------- */
const DATA=JSON.parse(grab(/\nconst DATA=(\[[^\n]*\]);\r?\n/,'DATA')[1]);
const PHYS=JSON.parse(grab(/\nconst PHYS=(\{[^\n]*\});\r?\n/,'PHYS')[1]);
const HFORM=lit(grab(/\nconst HFORM=(\{[^\n]*\});/,'HFORM')[1]),HN=lit(grab(/\nconst HN=(\{[^\n]*\});/,'HN')[1]),HCOL=lit(grab(/\nconst HCOL=(\{[^\n]*\});/,'HCOL')[1]);
const LISTS=grab(/\nconst METALLOIDS=(\[[^\]]*\]),NONMETALS=(\[[^\]]*\]);/,'METALLOIDS');const METALLOIDS=JSON.parse(LISTS[1]),NONMETALS=JSON.parse(LISTS[2]);
const GAPS=lit(grab(/\nconst GAPS=(\[[\s\S]*?\]);\r?\n/,'GAPS')[1]);
const MOS=grab(/\nconst MZ0=(\d+),MZ1=(\d+),EMPTY=(\[[^\]]*\]);/,'MZ0');const MZ0=+MOS[1],MZ1=+MOS[2],EMPTY=JSON.parse(MOS[3]);
const sq=lit(grab(/\nconst sq=(z=>[^;]*);/,'sq')[1]);
/* the reading's own pos(), block() and region(), from their source (a second opinion on the layout worked below) */
const RF=(()=>{const a=READ.indexOf('\nfunction pos(z){'),b=READ.indexOf('\nfunction family(z)');if(a<0||b<0)throw new Error('reading: pos()');
  return Function('"use strict";'+READ.slice(a,b).replace(/\nconst METALLOIDS=[^\n]*/,'\nconst METALLOIDS='+LISTS[1]+',NONMETALS='+LISTS[2]+';')+';return {pos,block,region}')()})();
const LESSON=(()=>{const a=READ.indexOf('\nwindow.LESSON={'),b=READ.indexOf('\n};',a);if(a<0||b<0)throw new Error('reading: LESSON');return lit(READ.slice(a+'\nwindow.LESSON='.length,b+2))})();
/* the glossary (window.GLOSS, every part of it on the page): term -> {d, es} */
const GLOSS=(()=>{const o={},K='window.GLOSS=Object.assign(window.GLOSS||{},';let i=0;for(;;){const a=READ.indexOf(K,i);if(a<0)break;const b=READ.indexOf('\n});',a);if(b<0)throw new Error('reading: GLOSS');
  Object.assign(o,lit(READ.slice(a+K.length,b+2)));i=b}if(!Object.keys(o).length)throw new Error('reading: GLOSS');return o})();
const ITEMS=[...new Set([...READ.matchAll(/data-item="(u31-[a-z0-9-]+)"/g)].map(m=>m[1]))];
/* the Mendeleev figure: every row of the table "Part of Mendeleev's 1871 table", cells as printed (subscripts as ₀ to ₉) */
const SUBD='₀₁₂₃₄₅₆₇₈₉';
const cellTxt=h=>h.replace(/<sub>(\d+)<\/sub>/g,(m,d)=>[...d].map(c=>SUBD[+c]).join('')).replace(/<[^>]+>/g,'').trim();
const FIG=(()=>{const a=READ.indexOf('aria-label="Part of Mendeleev\'s 1871 table"'),b=READ.indexOf('</table>',a);if(a<0||b<0)throw new Error('reading: the 1871 figure');
  return [...READ.slice(a,b).matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m=>[...m[1].matchAll(/<t([hd])([^>]*)>([\s\S]*?)<\/t[hd]>/g)].map(c=>({h:c[1]==='h',gap:/class="gap"/.test(c[2]),t:cellTxt(c[3])})))})();
/* the isotope table: [element, Z, main isotopes, average mass] */
const ISO=(()=>{const a=READ.indexOf('<th>Main isotopes in nature</th>'),b=READ.indexOf('</table>',a);if(a<0)throw new Error('reading: the isotope table');
  return [...READ.slice(a,b).matchAll(/<tr><td>(\w+) \(Z = (\d+)\)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)].map(m=>({el:m[1],z:+m[2],iso:m[3],mass:m[4]}))})();
const E=z=>DATA[z-1],SYM=z=>E(z).s,MASS=z=>E(z).mass==null?null:String(E(z).mass),DENS=z=>{const v=(PHYS[SYM(z)]||{}).Density;return v==null?null:String(v)};
const Z=s=>DATA.find(e=>e.s===s).z;
/* the lesson sheet's own values: if the reading differs, nothing below holds */
const SHEET={H:'1.008',He:'4.0026',Li:'6.94',Be:'9.0122',B:'10.81',C:'12.011',N:'14.007',O:'15.999',F:'18.998',Ne:'20.180',Na:'22.990',Mg:'24.305',Al:'26.982',Si:'28.085',P:'30.974',
  S:'32.06',Cl:'35.45',Ar:'39.95',K:'39.098',Ca:'40.078',Sc:'44.956',Ti:'47.867',Co:'58.933',Ni:'58.693',Zn:'65.38',Ga:'69.723',Ge:'72.630',As:'74.922',Se:'78.971',Br:'79.904',
  Sr:'87.62',Y:'88.906',In:'114.82',Sn:'118.71',Te:'127.60',I:'126.90',Ba:'137.33',Th:'232.04',Pa:'231.04'};
const SHEET_D={Al:'2.7',Si:'2.3296',Zn:'7.134',Ga:'5.91',Ge:'5.323',As:'5.776',In:'7.31',Sn:'7.287'};
{const bad=Object.entries(SHEET).filter(([s,m])=>MASS(Z(s))!==m).concat(Object.entries(SHEET_D).filter(([s,d])=>DENS(Z(s))!==d));if(bad.length)throw new Error('reading differs from the lesson sheet: '+JSON.stringify(bad))}

/* ---------- arithmetic in whole units of the last digit; rounding half away from zero ---------- */
const dp=t=>{const i=String(t).indexOf('.');return i<0?0:String(t).length-i-1};
const units=(t,d)=>{const [a,b='']=String(t).split('.');return BigInt(a+(b+'0'.repeat(d)).slice(0,d))};
const show=(n,d)=>{const neg=n<0n,s=(neg?-n:n).toString().padStart(d+1,'0');return (neg?'-':'')+(d?s.slice(0,-d)+'.'+s.slice(-d):s)};
/* round a/b (BigInt, b>0) to k decimals from d decimals, half away from zero */
const rnd=(n,d,k)=>{if(k>=d)return show(n*10n**BigInt(k-d),k);const q=10n**BigInt(d-k),neg=n<0n,a=neg?-n:n,r=(a+q/2n)/q;return show(neg?-r:r,k)};
const plain=v=>{const x=Math.round(v*1e9)/1e9;return String(x)};
const fix=(v,k)=>{const m=Math.pow(10,k),x=Math.round(Math.abs(v)*m+1e-9)/m;return (v<0?'-':'')+x.toFixed(k)};
/* the triad (Finish it, §3.1.1): Cl and I, the average, bromine's difference */
const TRI=(()=>{const a=MASS(17),b=MASS(53),m=MASS(35),d=Math.max(dp(a),dp(b)),S=units(a,d)+units(b,d),A2=S*10n/2n,dm=Math.max(d+1,dp(m));
  const avg=show(A2,d+1),dif=A2*10n**BigInt(dm-d-1)-units(m,dm);return {a,b,m,sum:show(S,d),avg,diff:show(dif,dm),diff1:rnd(dif,dm,1),setup:a+' u + '+b+' u = '+show(S,d)+' u; ÷ 2 = '+avg+' u'}})();
/* the eka-silicon cross (§3.1.2): the reading's GAPS entry, the known neighbors' modern mass and density averaged */
const GSI=GAPS.find(g=>g.name==='eka-silicon'),NB=['up','down','right'].map(k=>GSI.nb[k]);
const NBAVG={m:fix(NB.map(z=>+MASS(z)).reduce((a,b)=>a+b,0)/3,1),d:fix(NB.map(z=>+DENS(z)).reduce((a,b)=>a+b,0)/3,1),
  mRaw:NB.map(z=>+MASS(z)).reduce((a,b)=>a+b,0)/3,dRaw:NB.map(z=>+DENS(z)).reduce((a,b)=>a+b,0)/3};
/* inversions: every Z whose next element is lighter, in Z 1 to 56 and over the whole table */
const INV=(lo,hi)=>{const o=[];for(let z=lo;z<hi;z++){const a=MASS(z),b=MASS(z+1);if(a!=null&&b!=null&&+b<+a)o.push([z,z+1])}return o};
const INV56=INV(1,56),INVALL=INV(1,DATA.length);
const SLOPES=[[1,20],[20,56]].map(([a,b])=>({a,b,v:(+MASS(b)-+MASS(a))/(b-a)}));
/* the deal: the 16 elements of HFORM (known in 1869), with Ne and Ar (HN 0) on noble8 and byz8 */
const KNOWN=Object.keys(HFORM).map(Number).filter(z=>HN[z]>0),NOBLE=Object.keys(HN).map(Number).filter(z=>HN[z]===0);
const DEAL=Object.fromEntries([['six',6,KNOWN,'mass'],['seven',7,KNOWN,'mass'],['noble8',8,KNOWN.concat(NOBLE),'mass'],['byz8',8,KNOWN.concat(NOBLE),'Z']].map(([s,n,set,by])=>{
  const order=set.slice().sort((a,b)=>by==='Z'?a-b:+MASS(a)-+MASS(b)),cols=[];order.forEach((z,i)=>{(cols[i%n]=cols[i%n]||[]).push(z)});
  return [s,{n,by,order:order.map(SYM),hform:order.map(z=>HFORM[z]||'none'),hn:order.map(z=>HN[z]),cols:cols.map(c=>({sym:c.map(SYM),h:c.map(z=>HN[z]),match:c.length<2?null:c.every(z=>HN[z]===HN[c[0]])}))}]}));
/* the RSC layout worked from the period lengths: periods end at 2, 10, 18, 36, 54, 86, 118; in periods 6 and 7 the third element sits in
   group 3 and the next 14 in the f rows */
const ENDS=[2,10,18,36,54,86,118];
function rsc(z){const p=ENDS.findIndex(e=>z<=e)+1,start=p===1?1:ENDS[p-2]+1,i=z-start,len=ENDS[p-1]-start+1;
  if(p===1)return {p,g:z===1?1:18,f:null};if(len===8)return {p,g:i<2?i+1:i+11,f:null};if(len===18)return {p,g:i+1,f:null};
  if(i<3)return {p,g:i+1,f:null};if(i<17)return {p,g:null,f:i-2};return {p,g:i-13,f:null}}
const blockOf=z=>{const q=rsc(z);return q.g===null?'f':(z===2||q.g<=2)?'s':q.g>=13?'p':'d'};
const regionOf=z=>z===85||z>=104?'unknown':METALLOIDS.includes(z)?'metalloid':NONMETALS.includes(z)?'nonmetal':'metal';
const CELLS=DATA.map(e=>{const q=rsc(e.z);return {z:e.z,sym:e.s,p:q.p,g:q.g,f:q.f,block:blockOf(e.z),region:regionOf(e.z)}});
const PLEN=[1,2,3,4,5,6,7].map(p=>CELLS.filter(c=>c.p===p).length);
/* the reading's own functions agree with the layout worked here, cell for cell */
const RDIFF=CELLS.filter(c=>{const q=RF.pos(c.z);return q.p!==c.p||(q.g==null?null:q.g)!==c.g||(q.f||null)!==c.f||RF.block(c.z)!==c.block||RF.region(c.z)!==c.region});
/* the staircase: in periods 2 to 6, the first group from 13 on whose element is not a metal */
const STAIR=[2,3,4,5,6].map(p=>{for(let g=13;g<=18;g++){const c=CELLS.find(x=>x.p===p&&x.g===g);if(c&&c.region!=='metal')return g}return null});
/* the Unit 3 colors (plan section 3; the readings' palette) */
const TC={s:'#4c78c8',p:'#3fae6e',d:'#e0a030',f:'#a070dc',metal:'#4c78c8',nonmetal:'#e8743b',metalloid:'#b49b2c',unknown:'#9a96a6'};
/* the captions of plan section 4 */
const CAP={ill:'Illustration.',deal:'Masses are modern values, not 1869 measurements.',r:'R stands for any element of the group.',
  dash:'A dash marks a gap: an element he predicted but no one had found.',nb:'Neighbor values are modern. Mendeleev had less precise values in 1871.',
  mos:"Computed from Moseley's law: a teaching model, not his 1913 to 1914 data.",graph:'Lines guide the eye between real data points.'};
/* WCAG contrast of two #rrggbb colors */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (6.6's rule): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL31=`window.__panel31=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t);
const usd=c=>'$'+(c/100).toFixed(2);
/* ---------- the meta() facts of plan section 4 and brief A1 to A3, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const F=m=>m.facts||{};
const STAGES=[];const S=(sim,stage,fn)=>STAGES.push([sim,stage,fn]);
/* slot: the prices of plan section 4; the row and the column rules both give $2.00; no price in the slot before found */
const PR=[[100,150,200],[125,175,225],[150,null,250]];
['start','rows','found'].forEach((st,i)=>S('slot',st,m=>{const want=PR.map(r=>r.map(v=>v==null?null:usd(v))),row=usd((PR[2][0]+PR[2][2])/2),col=usd(PR[1][1]+(PR[1][1]-PR[0][1]));
  const inSlot=(F(m).slots||[]).find(q=>q.row==='drinks'&&q.col==='medium');
  return [`slot ${st}: the prices as plan section 4 lists them, the empty slot drinks/medium, the row rule ${row} and the column rule ${col} both $2.00; ${i<2?'no price in the slot':'the slot filled at $2.00 with a ✓'}${i?', the two rule chips shown':''}`,
    eq(m.prices,want)&&eq(m.empty,['drinks','medium'])&&m.rowRule==='$2.00'&&m.colRule==='$2.00'&&m.price==='$2.00'&&(i<2?inSlot&&inSlot.price===null&&!F(m).tick:inSlot&&inSlot.price==='$2.00'&&F(m).tick===true)&&(i?(F(m).rules||[]).length===2:!F(m).rules),
    {prices:m.prices,row:m.rowRule,col:m.colRule,slot:inSlot,tick:F(m).tick,rules:F(m).rules}]}));
/* spoon */
const GA=GAPS.find(g=>g.name==='eka-aluminum'),GAF=GA.found.split(',')[0],GMP=fix(PHYS.Ga.MeltingPoint,1),GMD=fix(+DENS(31),1);
['start','melt','story','match'].forEach((st,i)=>S('spoon',st,m=>{const f=F(m);
  return [`spoon ${st}: "Illustration." drawn; melting point ${GMP} °C${i?' shown, the spoon melted':', no melt yet'}${i>=2?'; the timeline "eka-aluminum, predicted 1871" (dashed), "'+(GAF-1871)+' years", "gallium, found '+GAF+'" (solid)':''}${i>=3?'; "Predicted density: about '+GA.pd+' g/cm³" (dashed) and "Measured: '+GMD+' g/cm³" (solid)':''}`,
    m.mp===GMP&&has(m,CAP.ill)&&m.diff===+GAF-1871&&m.years[1]===GAF&&(i?f.melted===true&&has(m,'Gallium melts at '+GMP+' °C.'):f.melted===false&&!has(m,'Gallium melts at '+GMP+' °C.'))&&
    (i>=2?eq(f.timeline,['eka-aluminum, predicted 1871',(GAF-1871)+' years','gallium, found '+GAF])&&f.dashed==='eka-aluminum, predicted 1871':!f.timeline)&&
    (i>=3?eq(f.match,['Predicted density: about '+GA.pd+' g/cm³','Measured: '+GMD+' g/cm³']):!f.match),{mp:m.mp,f}]}));
/* triad */
['cl','mid','br'].forEach((st,i)=>S('triad',st,m=>{const f=F(m),X=f.x||{},k=(X.I-X.Cl)/(+TRI.b-+TRI.a),prop=Object.entries(X).every(([s,x])=>Math.abs((x-X.Cl)-k*(+MASS(Z(s))-+TRI.a))<1);
  return [`triad ${st}: Cl ${TRI.a} u and I ${TRI.b} u${i>=2?', Br '+TRI.m+' u':''} placed ∝ mass; ${i?'the setup line "'+TRI.setup+'" and "average '+TRI.avg+' u"':'no average'}${i>=2?'; "'+TRI.diff1+' u from the average" (from '+TRI.diff+')':''}; "Illustration."`,
    m.masses.Cl===TRI.a&&m.masses.I===TRI.b&&m.masses.Br===TRI.m&&m.sum===TRI.sum&&m.avg===TRI.avg&&m.diffT===TRI.diff1&&prop&&has(m,CAP.ill)&&Object.keys(X).length===(i>=2?3:2)&&
    (i?f.setup===TRI.setup&&f.avg==='average '+TRI.avg+' u':!f.setup&&!f.avg)&&(i>=2?f.diff===TRI.diff1+' u from the average':!f.diff),{f,setup:m.setup}]}));
/* deal */
['six','seven','noble8','byz8'].forEach(st=>S('deal',st,m=>{const D=DEAL[st],f=F(m),marks=D.cols.map(c=>c.match),want={six:c=>c===false,seven:c=>c===true,byz8:c=>c===true}[st];
  const kc=D.cols.findIndex(c=>c.sym.includes('K')),ac=D.cols.findIndex(c=>c.sym.includes('Ar'));
  const markOK=st==='noble8'?marks.every((c,i)=>(i===kc||i===ac)?c===false:c===true):marks.every(c=>c===null||want(c));
  return [`deal ${st}: rows of ${D.n} by ${D.by}, the order ${D.order.join(' ')}; formulas and H counts as HFORM and HN; marks ${marks.map(c=>c==null?'–':c?'✓':'✗').join(' ')}${st==='noble8'?' (K in column '+(kc+1)+' with '+D.cols[kc].sym.join(', ')+'; Ar in column '+(ac+1)+' with '+D.cols[ac].sym.join(', ')+'), K and Ar outlined':''}${st==='byz8'?', Ar (18) before K (19), Z chips on both':''}; the caption`,
    m.n===D.n&&eq(m.order,D.order)&&eq(m.hform,D.hform)&&eq(m.hn,D.hn)&&eq(m.cols,D.cols)&&eq(f.cols,D.cols)&&markOK&&f.caption===CAP.deal&&(m.texts||[]).join(' ').includes(CAP.deal)&&
    (st==='seven'?m.hchip==='H atoms: '+D.cols.map(c=>c.h[0]).join(', ')&&f.hchip===m.hchip:!f.hchip&&!has(m,'H atoms: 1, 2, 3, 4, 3, 2, 1'))&&
    (st==='noble8'?eq(f.bad.slice().sort(),['Ar','K']):eq(f.bad,[]))&&(st==='noble8'||st==='byz8'?m.masses&&D.order.every(s=>m.masses[s]===MASS(Z(s))):!m.masses)&&
    (st==='byz8'?eq(m.zChips,{Ar:18,K:19})&&D.order.indexOf('Ar')<D.order.indexOf('K'):!m.zChips),{order:m.order,marks,bad:f.bad,kc,ac}]}));
/* mendeleev: the figure cell for cell; the gaps; the cross */
const FIGROWS=FIG.slice(3).map(r=>[r[0].t,r.slice(1).map(c=>c.t)]),FIGGAPS=FIG.slice(3).flatMap((r,i)=>r.slice(1).map((c,j)=>c.gap?{row:r[0].t,group:FIG[0][j+1].t,mass:c.t.replace('– ','')}:null)).filter(Boolean);
const EKA={[GAPS.find(g=>g.name==='eka-boron').pm]:'eka-boron',[GA.pm]:'eka-aluminum',[GSI.pm]:'eka-silicon'};
['table','oxides','tei','gaps','cross','avg','pred','found'].forEach((st,i)=>S('mendeleev',st,m=>{const f=F(m);
  const fig=eq(m.header,FIG[0].slice(1).map(c=>c.t))&&eq(m.oxide,FIG[1].slice(1).map(c=>c.t))&&eq(m.hydride.map(t=>t||'–'),FIG[2].slice(1).map(c=>c.t||'–'))&&eq(m.rows,FIGROWS)&&
    eq(m.gaps,FIGGAPS.map(q=>Object.assign({},q,{name:EKA[q.mass]})));
  const nb=GSI.nb,cross=m.neighbors.up===SYM(nb.up)&&m.neighbors.down===SYM(nb.down)&&m.neighbors.right===SYM(nb.right)&&m.neighbors.left===SYM(nb.left)&&eq(m.unknown,GSI.unknown.map(SYM));
  const avg=eq(m.avgT,[NBAVG.m,NBAVG.d])&&Math.abs(m.nbMass-NBAVG.mRaw)<1e-9&&Math.abs(m.nbDens-NBAVG.dRaw)<1e-9;
  const pred=eq(m.pred,[String(GSI.pm),GSI.pd,'EsO₂']),found=eq(m.found,[GSI.found.split(',')[0],MASS(32),DENS(32),'GeO₂']);
  const capOK=i<4?(eq(f.caption,i===3?[CAP.r,CAP.dash]:[CAP.r])&&(i===3||!has(m,CAP.dash))):eq(f.caption,[CAP.nb])&&has(m,CAP.nb);
  let stage=true;if(st==='oxides')stage=f.band==='Oxide'&&eq(f.ringed,['F','Cl','Br','I'])&&eq(f.chips,['same oxide formula, same column']);
  if(st==='tei')stage=eq(f.ringed,['Te','I'])&&eq(f.chips,['Measured masses: Te heavier than I.','Iodine is like chlorine and bromine.']);
  if(st==='gaps')stage=eq(f.gaps,m.gaps);
  if(i>=4){const G=f.groups||[],labels=G.map(q=>q.label);stage=f.gapCell===(st==='found'?'Ge':'eka-silicon')&&f.neighbors.left.unknown===true&&
    ['up','down','right'].every(k=>f.neighbors[k].mass===MASS(nb[k])&&f.neighbors[k].density===DENS(nb[k]))&&
    eq(labels,['Average of 3 neighbors:','Mendeleev, 1871:','Germanium, found '+GSI.found.split(',')[0]+':'].slice(0,i-4))&&
    (i<5||eq(G[0].chips,[NBAVG.m+' u',NBAVG.d+' g/cm³'])&&G[0].dashed)&&(i<6||eq(G[1].chips,[String(GSI.pm),GSI.pd+' g/cm³','oxide EsO₂'])&&G[1].dashed)&&
    (i<7||eq(G[2].chips,[MASS(32)+' u',DENS(32)+' g/cm³','oxide GeO₂'])&&!G[2].dashed)}
  return [`mendeleev ${st}: the figure cell for cell as the reading's (gaps ${FIGGAPS.map(q=>q.mass+' '+EKA[q.mass]).join(', ')}); the cross Si above, Sn below, As right, Ga left unknown; the average ${NBAVG.m} u and ${NBAVG.d} g/cm³ (from ${NBAVG.mRaw.toFixed(4)} and ${NBAVG.dRaw.toFixed(4)}); predicted ${GSI.pm}, ${GSI.pd} g/cm³, EsO₂; found ${MASS(32)} u, ${DENS(32)} g/cm³, GeO₂; caption ${i<3?'"R stands …" only':i===3?'with the dash line':'the neighbor note'}`,
    fig&&cross&&avg&&pred&&found&&capOK&&stage,{caption:f.caption,groups:f.groups,gapCell:f.gapCell,ringed:f.ringed,chips:f.chips}]}));
/* moseley */
const MZ=[25,26,27,28,29,30];
['cnmass','cnz','allz','gaps'].forEach((st,i)=>S('moseley',st,m=>{const f=F(m),zs=i<2?MZ:Array.from({length:MZ1-MZ0+1},(_,k)=>MZ0+k).filter(z=>!EMPTY.includes(z));
  const pts=eq(m.points.map(p=>p.z),zs)&&m.points.every(p=>Math.abs(p.sqf-sq(p.z))<1e-4&&p.sym===SYM(p.z));
  const back=i===0?(m.backward&&m.backward.from==='Co'&&m.backward.to==='Ni'&&+MASS(28)<+MASS(27)&&eq(f.ringed,['Co','Ni'])):!m.backward&&!f.ringed;
  const shape=i===0?!f.equal&&!f.straight:i===1?f.equal===true:f.equal===true&&f.straight===true;
  return [`moseley ${st}: √f from the reading's sq for ${i<2?'Mn to Zn':'Al to Au without 43, 61, 72 and 75'}; ${i===0?'against mass, Co then Ni steps backward (ringed, "steps backward"), no straight line':i===1?'against atomic number, equal x and y steps, "equal steps"':'one straight line, equal x steps'}${i===3?'; the four gaps 43, 61, 72, 75 with "missing in 1914"':''}; the model caption`,
    pts&&back&&shape&&f.caption===CAP.mos&&has(m,CAP.mos)&&f.xLabel===(i===0?'atomic mass (u)':'atomic number')&&(i===3?eq(f.gaps,EMPTY)&&f.chip==='missing in 1914':!f.gaps),{f:Object.assign({},f,{points:undefined})}]}));
/* ptable */
['plain','period','group','blocks','regions','metalloids','hydrogen'].forEach((st,i)=>S('ptable',st,m=>{const f=F(m);
  const cells=eq(m.elements,CELLS),fill=i<3?'neutral':i===3?'block':'region';
  let stage=true;if(st==='plain')stage=f.chip==='in order of atomic number';if(st==='period')stage=f.band&&f.band.period===4&&f.label==='period 4';
  if(st==='group')stage=f.band&&f.band.group===17&&f.label==='group 17: the halogens';
  if(st==='blocks')stage=eq(f.letters,['s','p','d','f'])&&eq(f.legend,['s block','p block','d block','f block'])&&f.chip==='belongs in periods 6 and 7'&&!!f.arrow;
  if(i>=4)stage=stage&&eq(f.stair,STAIR)&&eq(f.legend,['metal','nonmetal','metalloid','too little data']);
  if(st==='metalloids')stage=stage&&eq(f.ringed,METALLOIDS.map(SYM))&&f.chip==='6 metalloids';
  if(st==='hydrogen')stage=stage&&eq(f.ringed,['H','At'])&&eq(f.chips,['nonmetal gas, placed in group 1','too little data']);
  return [`ptable ${st}: 118 cells, each one's period, group, block and region as worked here and as the reading's pos(), block() and region() (${RDIFF.length} disagreements); period lengths ${PLEN.join(', ')}; the six metalloids; the fill ${fill}${i<3?' (no block or region color)':''}; ${st==='plain'?'"in order of atomic number"':st==='period'?'period 4 banded':st==='group'?'group 17 banded':st==='blocks'?'s p d f, the legend, the f-row arrow':'the staircase ('+STAIR.join(', ')+') and the legend'}`,
    cells&&!RDIFF.length&&eq(m.periodLengths,[2,8,8,18,18,32,32])&&eq(PLEN,[2,8,8,18,18,32,32])&&eq(m.metalloids,METALLOIDS.map(SYM))&&m.fill===fill&&f.fill===fill&&stage,{fill:m.fill,f}]}));
/* massGraph */
const NUC=ISO.map(r=>{const q=/^(\w+)-(\d+): ([\d.]+)%/.exec(r.iso),A=+q[2];return {name:q[1]+'-'+q[2],p:r.z,n:A-r.z,A}});
['all','slope','steps','ark','pn','coni'].forEach((st,i)=>S('massGraph',st,m=>{const f=F(m);
  const pts=m.points.length===56&&m.points.every(p=>p.mass===MASS(p.z)&&p.sym===SYM(p.z));
  const inv=eq(m.inversions,INV56.map(([a,b])=>[SYM(a),SYM(b)]))&&INV56.length===3&&eq(INV56,[[18,19],[27,28],[52,53]]);
  const sl=m.slopes.every((q,k)=>Math.abs(q.v-SLOPES[k].v)<1e-9);
  let stage=true;
  if(st==='all')stage=f.chip==='rises steadily'&&f.points===55&&eq(f.gap,[43]);
  if(st==='slope')stage=eq(f.slopes,SLOPES.map(q=>Math.round(q.v*100)/100))&&eq(f.chips,['about 2 u per element','closer to 3 u'])&&Math.round(SLOPES[0].v)===2&&Math.round(SLOPES[1].v)===3;
  if(st==='steps')stage=eq(f.inversions,INV56.map(([a,b])=>[SYM(a),SYM(b)]))&&f.th==='Th 90 → Pa 91: off this graph'&&eq(INVALL.find(p=>p[0]===90),[90,91])&&
    INV56.every(([a,b])=>has(m,SYM(a)+' '+a+' → '+SYM(b)+' '+b))&&has(m,'steps down');
  if(st==='ark'||st==='coni'){const [a,b]=st==='ark'?[16,21]:[25,30],P=f.points||[];stage=eq(P.map(p=>p.z),Array.from({length:b-a+1},(_,k)=>a+k))&&P.every(p=>p.mass===MASS(p.z)&&p.placed)&&
    eq(f.above,INV56.filter(([x,y])=>x>=a&&y<=b).map(([x,y])=>[SYM(x),SYM(y)]))&&INV56.filter(([x,y])=>x>=a&&y<=b).every(([x,y])=>{const px=P.find(p=>p.z===x),py=P.find(p=>p.z===y);return px.y<py.y})&&!f.bars}
  if(st==='pn')stage=eq((f.bars||[]).map(q=>[q.name,q.protons,q.neutrons,q.boxes]),NUC.map(q=>[q.name,q.p,q.n,q.A]))&&Math.abs(f.bars[0].length/f.bars[1].length-NUC[0].A/NUC[1].A)<1e-9&&
    f.chip==='one more proton, two fewer neutrons'&&NUC[1].p-NUC[0].p===1&&NUC[0].n-NUC[1].n===2;
  return [`massGraph ${st}: the reading's masses for Z 1 to 56 (no point for 43); inversions in Z 1 to 56 ${INV56.map(p=>p.join('/')).join(', ')} (and over the table ${INVALL.map(p=>p.join('/')).join(', ')}); slopes ${SLOPES.map(q=>q.v.toFixed(4)).join(' and ')}${st==='pn'?'; the bars '+NUC.map(q=>q.name+' '+q.p+' + '+q.n).join(', '):''}${st==='ark'||st==='coni'?'; every zoom point labeled, the heavier of the pair above':''}; ${st==='pn'?'no caption':'the caption'}`,
    pts&&inv&&sl&&stage&&(st==='pn'?!has(m,CAP.graph):has(m,CAP.graph)),{f:Object.assign({},f,{points:Array.isArray(f.points)?f.points.length:f.points})}]}));
/* the printed values of the lesson sheet and the brief, each from the computation here */
const ARITH=[['the triad sum',TRI.sum,'162.35'],['the triad average',TRI.avg,'81.175'],['bromine from the average',TRI.diff1,'1.3'],['the raw difference',TRI.diff,'1.271'],
  ['the s-tri average (Li and K)',fix((+MASS(3)+ +MASS(19))/2,3),'23.019'],['the s-tri answer',fix((+MASS(3)+ +MASS(19))/2,1),'23.0'],['Sr triad average',fix((+MASS(20)+ +MASS(56))/2,3),'88.704'],['Sr below the average',fix((+MASS(20)+ +MASS(56))/2-+MASS(38),1),'1.1'],
  ['eka-silicon mass average',NBAVG.m,'73.9'],['eka-silicon density average',NBAVG.d,'5.1'],['Ar − K',fix(+MASS(18)-+MASS(19),3),'0.852'],['Ar − K to two places',fix(+MASS(18)-+MASS(19),2),'0.85'],
  ['Na below the Li-K average',fix((+MASS(3)+ +MASS(19))/2-+MASS(11),3),'0.029'],['Co − Ni',fix(+MASS(27)-+MASS(28),3),'0.240'],['Te − I',fix(+MASS(52)-+MASS(53),2),'0.70'],['slope Z 1 to 20',SLOPES[0].v.toFixed(2),'2.06'],['slope Z 20 to 56',SLOPES[1].v.toFixed(2),'2.70']];
module.exports={GLOSS,READ,DATA,PHYS,HFORM,HN,HCOL,METALLOIDS,NONMETALS,GAPS,MZ0,MZ1,EMPTY,sq,RF,LESSON,ITEMS,FIG,ISO,SYM,MASS,DENS,Z,TRI,NBAVG,INV56,INVALL,SLOPES,DEAL,CELLS,PLEN,RDIFF,STAIR,
  TC,CAP,NUC,ARITH,contrast,PANEL31,eq,has,fix,STAGES};
