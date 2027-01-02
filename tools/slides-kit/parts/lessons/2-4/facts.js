// Lesson 2.4: the facts the bench check asserts (scratch-check.js), recomputed here independently of sims-24, from the lesson sheet
// (workshop/lessons/2-4.md, "Data the deck may use") and the reading itself (unit2/reading-2-4.html): the reading's C and H, SPEC, SALTS,
// its wl2rgb, its E_n, the table "Light across the spectrum" and the drop table, read from its source; the sheet's fireworks colors, the
// sky, the false color for ultraviolet and its label, the burner's pale blue, the stove's flame cores and 2.1's strip colors. Worked here:
// every f, λ, E, ratio, gap, bar height, packet wavelength, line position and level height the drawings use, and the three-figure texts.
// Also the geometry plan section 4 asks of each drawing ("Physical sense"), worked from the coordinates meta() reports: the stove, the
// fireworks, the spectrum's bar, the two waves, the packets and lamps, the burner, the spectroscope, the ladder and the fingerprint
// strips; the panel margin (2.3's PANEL23, copied as PANEL24) and the WCAG contrast formula.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../../../../..');
const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8').replace(/\r\n/g,'\n');/* the readings have CRLF line ends */
const READ=rd('unit2/reading-2-4.html'),SHEET=rd('workshop/lessons/2-4.md');
const need=(src,re,what)=>{const m=re.exec(src);if(!m)throw new Error(what);return m};
const val=s=>new Function('return ('+s+');')();
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

/* ---------- the reading's data (read from its source) ---------- */
const CH=need(READ,/\nconst C=([\d.e+-]+),H=([\d.e+-]+);\nU2\.C=C;U2\.H=H;/,'reading: C and H');
const C=+CH[1],H=+CH[2];
const SPECR=val(need(READ,/\nconst SPEC=(\{[\s\S]*?\});\nU2\.SPEC=SPEC;/,'reading: SPEC')[1]);
const SPEC={hydrogen:SPECR.H.lines,helium:SPECR.He.lines,sodium:SPECR.Na.lines,mercury:SPECR.Hg.lines};
const SALTS=val(need(READ,/\nconst SALTS=(\[[\s\S]*?\]);\nU2\.SALTS=SALTS;/,'reading: SALTS')[1]);
const saltOf=metal=>SALTS.find(s=>s.m===metal);
const E1=+need(READ,/\nconst En=n=>(-[\d.]+e-\d+)\/\(n\*n\);U2\.En=En;/,'reading: En')[1];
const En=n=>E1/(n*n);
const wlR=new Function(need(READ,/\n(function wl2rgb\(nm\)\{[\s\S]*?\})\nU2\.wl2rgb=wl2rgb;/,'reading: wl2rgb')[1]+'\nreturn wl2rgb;')();
const rgbHex=s=>{const m=/rgb\((\d+),(\d+),(\d+)\)/.exec(s);return m?'#'+m.slice(1).map(v=>(+v).toString(16).padStart(2,'0')).join(''):String(s).toLowerCase()};
const wl=nm=>rgbHex(wlR(nm));
const SUPM={'−':'⁻','-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=s=>String(s).split('').map(ch=>SUPM[ch]).join('');
const TAB=need(READ,/<h3>Light across the spectrum<\/h3>([\s\S]*?)<\/tbody><\/table>/,'reading: the table')[1];
const TABLE=[...TAB.matchAll(/<tr><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([\d.]+) × 10<sup>(\d+)<\/sup><\/td><td>([\d.]+) × 10<sup>−(\d+)<\/sup><\/td><\/tr>/g)]
  .map(m=>({src:m[1],lam:m[2],fs:m[3]+' × 10'+sup(m[4]),Es:m[5]+' × 10'+sup('−'+m[6])}));
if(TABLE.length!==6)throw new Error('reading: the table has '+TABLE.length+' rows');
const DROPT=[...READ.matchAll(/<tr><td>n = (\d) → 2<\/td><td>([\d.]+) × 10<sup>−19<\/sup><\/td><td>([\d.]+) nm, ([\w-]+)<\/td><\/tr>/g)].map(m=>({n:+m[1],Es:m[2]+' × 10⁻¹⁹',nm:+m[3],word:m[4]}));
if(DROPT.length!==4)throw new Error('reading: the drop table has '+DROPT.length+' rows');

/* ---------- the lesson sheet's drawing data (parsed from its text) ---------- */
const FWS=need(SHEET,/Fireworks \(the opener's figure\): ([^\n]*?), on the sky `(#[0-9a-f]{6})`/,'sheet: fireworks');
const FIRE=[...FWS[1].matchAll(/(\w+) (\w+) `(#[0-9a-f]{6})`/g)].map(m=>({metal:m[1],word:m[2],col:m[3]})),SKY=FWS[2];
if(FIRE.length!==4)throw new Error('sheet: fireworks ('+FIRE.length+')');
const UVC=need(SHEET,/ultraviolet in false color `(#[0-9a-f]{6})`/,'sheet: false color')[1];
const FALSE=need(SHEET,/the label "(UV light, shown in false color)"/,'sheet: the false color label')[1];
const BURNER=need(SHEET,/burner's own flame pale blue `(#[0-9a-f]{6})`/,'sheet: the burner')[1];
const CORE=need(SHEET,/flame cores `(#[0-9a-f]{6})`/,'sheet: the stove\'s cores')[1];
const STR=need(SHEET,/2\.1's \(`(#[0-9a-f]{6})`, `(#[0-9a-f]{6})`, `(#[0-9a-f]{6})`\)/,'sheet: the strip');
const STRIP=STR[1],STRIP_INK=STR[2],STRIP_KEY=STR[3];
if(UVC!==wl(300))throw new Error('the sheet\'s false color is not the reading\'s wl2rgb below 380 nm');

/* ---------- worked here ---------- */
const fOf=nm=>C/(nm*1e-9),EofNm=nm=>H*fOf(nm),dE=(a,b)=>En(a)-En(b);
/* three figures in scientific notation, its power of ten in superscripts: "3.03 × 10⁻¹⁹" */
function sci3(v){let e=Math.floor(Math.log10(Math.abs(v))),m=(v/Math.pow(10,e)).toFixed(2);if(+m>=10){e++;m=(v/Math.pow(10,e)).toFixed(2)}return m+' × 10'+sup(e<0?'−'+(-e):String(e))}
const RED=656.3,BG=486.1,VIO=410.2,UV=254,NA=589.0;
const E_RED=EofNm(RED),E_BG=EofNm(BG),E_VIO=EofNm(VIO),E_UV=EofNm(UV);
const tab=k=>TABLE.find(t=>t.src.startsWith(k));
const BADGE='Simulation only.',ILL='Illustration.',NOSCALE='Not to scale.',WAVECAP='Slowed down. Not to scale.',SIMPL='Simplified.',SUNCAP='Simplified. The real Sun shows thousands of dark lines.';
const REGIONS=['radio waves','microwaves','infrared','visible light','ultraviolet','X-rays','gamma rays'];
const SOURCES=[['KUT radio',0],['microwave oven',1],['TV remote',2],['lamp',3],['UV lamp',4],['dental X-ray',5]];
const PK_RED=30;                                     /* the packet's inner wavelength for hydrogen's red (plan section 4: 60 px packet) */

/* ---------- helpers ---------- */
/* a label as the canvas draws it: its power of ten a raised run ("E = 3.03 × 10⁻¹⁹ J" is "E = 3.03 × 10", "−19", " J") */
const SUPR={'⁻':'−','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
const runs=s=>s.split(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/).filter(x=>x!=='').map(x=>/^[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(x)?x.split('').map(ch=>SUPR[ch]).join(''):x);
const has=(m,s)=>{const R=runs(s),T=m.texts||[];for(let i=0;i+R.length<=T.length;i++)if(R.every((r,j)=>T[i+j]===r))return true;return false};
const hasRe=(m,re)=>(m.texts||[]).some(t=>re.test(t));
const hits=(m,re)=>(m.texts||[]).filter(t=>re.test(t));
const lumH=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest distance of every recorded label and shape to the panel's inner edge (2.3's PANEL23, copied: the panel is the first shape;
   where a caption band sits in the top right corner, meta cut [x, y], the panel steps around it) */
const PANEL24=`window.__panel24=function(id,cut){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{let m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(cut){const nx=cut[0]-2,ny=cut[1]+2;if(b.x1>nx-100000)m=Math.min(m,Math.max(nx-b.x1,b.y0-ny))}if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* a point inside a polygon (even-odd) */
function inPoly(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const sepA=(a,b)=>Math.max(a[0]-b[2],b[0]-a[2],a[1]-b[3],b[1]-a[3]);

/* ---------- geometry (plan section 4, "Physical sense"), from meta() coordinates ---------- */
/* the stove in its oblique view: a point at radius r, angle θ and height h is drawn at y = yb − vk·k·h + tilt·k·r·sin θ */
function stoveGeo(m,st){const out=[],P=m.pot,G=m.grate,k=m.k,yAt=(r,deg,h)=>m.yb-m.vk*k*h+m.tilt*k*r*Math.sin(deg*Math.PI/180);
  out.push([`the pot's bottom rests on the grate (bottom height ${P.hBottom}, the grate's top ${G.h}: ${r1(Math.abs(P.hBottom-G.h)*k*m.vk)} px apart; within 2) and every grate arm reaches under the pot's bottom edge (arms ${G.arms.map(a=>a.r0+' to '+a.r1).join(', ')}; the pot's radius ${P.r})`,
    Math.abs(P.hBottom-G.h)*k*m.vk<=2&&G.arms.length===4&&G.arms.every(a=>a.r0<P.r&&a.r1>P.r)]);
  out.push([`every flame's base sits on its port (${m.flames.length} flames; off by ${r2(Math.max(...m.flames.map(f=>Math.hypot(f.base[0]-f.port[0],f.base[1]-f.port[1]))))} px) on the cap's rim (radius ${m.cap.r}), and its tip at or below the pot's bottom (tips at height ${Math.max(...m.flames.map(f=>f.tipH))}, the bottom ${P.hBottom})`,
    m.flames.length>=8&&m.flames.every(f=>Math.hypot(f.base[0]-f.port[0],f.base[1]-f.port[1])<=.5&&f.baseR===m.cap.r&&f.tipH<=P.hBottom)]);
  out.push([`the flame ring spans the pot's bottom (the ring ${m.ringR.join(' to ')}, the pot's radius ${P.r}), so every landing point lies over the ring`,m.ringR[1]>=P.r]);
  if(st==='start')out.push([`the water line below the rim (water at height ${P.hWater}, the rim ${P.hRim}); no drip has run, every flame blue`,P.hWater<P.hRim&&m.drips.every(d=>!d.run&&!d.fallQ)&&!m.orange.length]);
  else{const D=m.drips;
    out.push([`every drip runs down the outside of the pot's wall (radius ${D.map(d=>d.r).join(', ')}, the wall ${P.r}) from the rim (y ${D.map(d=>d.wall[0]).join(', ')}) to the bottom edge (y ${D.map(d=>d.wall[1]).join(', ')}; worked ${D.map(d=>r1(yAt(d.r,d.deg,P.hBottom))).join(', ')}) and falls from it (within 1 px)`,
      D.length>=1&&D.every(d=>d.r>P.r&&Math.abs(d.wall[0]-yAt(d.r,d.deg,P.hRim))<=1&&Math.abs(d.wall[1]-yAt(d.r,d.deg,P.hBottom))<=1&&Math.abs(d.fall[0]-d.wall[1])<=.5&&d.run===1&&d.fallQ===1)]);
    out.push([`every drip lands on a flame (landing heights ${D.map(d=>d.landH).join(', ')} within the flames' ${m.flames[0].baseH} to ${m.flames[0].tipH}; radius ${D.map(d=>d.r).join(', ')} within the ring ${m.ringR.join(' to ')}; landing y worked within 1 px)`,
      D.every(d=>{const F=m.flames.find(f=>f.deg===d.flame);return F&&d.flame===d.deg&&d.landH>=F.baseH&&d.landH<=F.tipH&&d.r>=m.ringR[0]&&d.r<=m.ringR[1]&&Math.abs(d.land[1]-yAt(d.r,d.deg,d.landH))<=1})]);
    out.push([`only the flames under a landing point are yellow-orange (${m.orange.join(', ')}°; the drips at ${D.map(d=>d.deg).join(', ')}°), the others not`,
      eq([...m.orange].sort((a,b)=>a-b),D.map(d=>d.flame).sort((a,b)=>a-b))&&m.flames.every(f=>(f.color===saltOf('sodium').col)===m.orange.includes(f.deg))])}
  return out}
function fireGeo(m){const out=[],B=m.bursts;let gap=Infinity;
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)gap=Math.min(gap,Math.hypot(B[i].cx-B[j].cx,B[i].cy-B[j].cy)-B[i].R-B[j].R);
  out.push([`no two bursts overlap (outer radii ${r1(gap)} px apart at the least; 24 or more), each ${2*B[0].R} px across (150 or more)`,gap>=24&&B.every(b=>2*b.R>=150)]);
  let worst=0;B.forEach(b=>b.rays.forEach(([x0,y0,x1,y1])=>{const d0=Math.hypot(x0-b.cx,y0-b.cy),d1=Math.hypot(x1-b.cx,y1-b.cy),a0=Math.atan2(y0-b.cy,x0-b.cx),a1=Math.atan2(y1-b.cy,x1-b.cx);
    let da=Math.abs(a1-a0);if(da>Math.PI)da=2*Math.PI-da;worst=Math.max(worst,d1>d0?da*180/Math.PI:999)}));
  out.push([`every ray points away from its burst's center (${B.reduce((a,b)=>a+b.rays.length,0)} rays; outer end farther out, off the radial line by ${r2(worst)}° at most; within 2)`,worst<=2]);
  return out}
function emGeo(m){const out=[],G=m.regions,V=m.visible;
  out.push([`the regions in the reading's order, left to right (${G.map(r=>r.name).join(', ')}), with no gap or overlap (joins within 0.5 px)`,eq(G.map(r=>r.name),REGIONS)&&G.slice(1).every((r,i)=>Math.abs(r.x0-G[i].x1)<=.5)]);
  out.push([`visible light ${r1(V.x1-V.x0)} px wide (160 or more), between infrared and ultraviolet, red (700 nm, ${V.leftColor}) toward infrared and violet (380 nm, ${V.rightColor}) toward ultraviolet (the reading's wl2rgb: ${wl(700)}, ${wl(380)})`,
    V.region===3&&V.x1-V.x0>=160&&Math.abs(V.x0-G[3].x0)<=.5&&Math.abs(V.x1-G[3].x1)<=.5&&V.leftNm===700&&V.rightNm===380&&V.leftColor===wl(700)&&V.rightColor===wl(380)]);
  const S=m.wave.samples;out.push([`the wave's local wavelength strictly decreases from left to right (${S.length} samples, ${r1(S[0])} to ${r1(S[S.length-1])} px)`,S.length===20&&S.every((v,i)=>!i||v<S[i-1])]);
  out.push([`each source under its own region (${m.sources.map(s=>s.name+' in '+G[s.region].name).join('; ')})`,eq(m.sources.map(s=>[s.name,s.region]),SOURCES)&&m.sources.every(s=>s.cx>=G[s.region].x0&&s.cx<=G[s.region].x1)]);
  return out}
/* the marker on h656, na589 and mw: inside its region; a wavelength at its computed place in the visible band (700 nm at the left) */
function markerGeo(m,nm){const M=m.marker,V=m.visible;if(!M)return [['the marker',false]];
  if(nm){const x=V.x0+(700-nm)/(700-380)*(V.x1-V.x0);return [[`the marker "${M.label}" at ${nm} nm inside the visible band (x ${M.x}, worked ${r1(x)}; within 1 px)`,M.region===3&&Math.abs(M.x-x)<=1&&M.x>V.x0&&M.x<V.x1&&M.nm===nm]]}
  const G=m.regions[1];return [[`the marker "${M.label}" inside the microwaves (x ${M.x} within ${r1(G.x0)} to ${r1(G.x1)})`,M.region===1&&M.x>G.x0&&M.x<G.x1]]}
function wavesGeo(m,st){const out=[],[A,B]=m.waves;
  out.push([`λA = 2 λB (${m.lambdaA} and ${m.lambdaB} px; within 1), the waves from the same left edge (${A.x0}, ${B.x0}) at the same height (amplitudes ${A.amp}, ${B.amp})`,Math.abs(m.lambdaA-2*m.lambdaB)<=1&&A.x0===B.x0&&A.amp===B.amp&&A.lambda===m.lambdaA&&B.lambda===m.lambdaB]);
  out.push([`both move the same distance, 4 λB (${m.fullDistance} px; 4 λB ${4*m.lambdaB}); the counts ${m.counts.join(' and ')} each the distance ÷ its wavelength (${m.fullDistance/m.lambdaA}, ${m.fullDistance/m.lambdaB}) and the crests that cross the point (${A.passedAtRest}, ${B.passedAtRest}; worked from the crests at rest: ${[A,B].map(w=>w.crests.filter(c=>c<m.point&&c+m.fullDistance>=m.point).length).join(', ')})`,
    Math.abs(m.fullDistance-4*m.lambdaB)<=1&&eq(m.counts,[2,4])&&m.fullDistance/m.lambdaA===2&&m.fullDistance/m.lambdaB===4&&[A,B].every((w,i)=>w.crests.filter(c=>c<m.point&&c+m.fullDistance>=m.point).length===m.counts[i]&&w.passedAtRest===m.counts[i])]);
  out.push([`each bracket over one wavelength (${A.bracket.join(' to ')}, ${B.bracket.join(' to ')})`,Math.abs(A.bracket[1]-A.bracket[0]-m.lambdaA)<=1&&Math.abs(B.bracket[1]-B.bracket[0]-m.lambdaB)<=1]);
  out.push([st==='pass'?`moved the full distance (${m.moved} px)`:`at rest (moved ${m.moved} px)`,st==='pass'?m.moved===m.fullDistance:m.moved===0]);
  return out}
/* packets in a straight line from each lamp's front to its own patch, one lane each */
function lampsGeo(m){const out=[],[Rb,Ub]=m.beams;
  out.push([`packets travel in a straight line from each lamp's front (x ${Rb.front}) to its own patch (x ${r1(Rb.patch[0])}): every packet on one of its lamp's lanes (${Rb.lanes.join(', ')}; ${Ub.lanes.join(', ')}), inside the lamp's mouth and the patch's height, between the front and the patch`,
    m.beams.every(b=>b.lanes.every(y=>y>b.mouth[0]&&y<b.mouth[1]&&y>b.patch[1]&&y<b.patch[3])&&b.packets.every(q=>b.lanes.includes(q.y)&&q.x>=b.front-60&&q.x+60<=b.patch[0]+.5))]);
  out.push([`12 red packets and 3 UV packets in view (${Rb.packets.filter(q=>q.seen).length} and ${Ub.packets.filter(q=>q.seen).length}): the red lamp's outnumber the UV lamp's; the same speed for both (${m.speed})`,
    Rb.packets.filter(q=>q.seen).length===12&&Ub.packets.filter(q=>q.seen).length===3&&m.counts.red===12&&m.counts.uv===3&&m.speed==='one']);
  return out}
/* the burner */
function flameGeo(m){const out=[],O=m.outline,bx=[O[0][0],O[O.length-1][0]],by=[O[0][1],O[O.length-1][1]],mid=(m.barrel[0]+m.barrel[1])/2;
  out.push([`the flame sits on the barrel's mouth: its base (y ${by.join(', ')}) within 2 px of the mouth (${m.mouth}), from ${bx.join(' to ')}, centered on the barrel (${m.barrel.join(' to ')}; off by ${r2(Math.abs((bx[0]+bx[1])/2-mid))} px)`,
    by.every(y=>Math.abs(y-m.mouth)<=2)&&Math.abs((bx[0]+bx[1])/2-mid)<=2&&Math.abs(bx[0]-m.barrel[0])<=2&&Math.abs(bx[1]-m.barrel[1])<=2]);
  const coneIn=m.cone.filter(([x,y])=>y<m.mouth-1).every(([x,y])=>inPoly(O,x,y));
  out.push([`the inner cone inside the outer flame (${m.cone.length} outline points; its tip at y ${m.coneTip[1]})`,coneIn&&inPoly(O,m.coneTip[0],m.coneTip[1])]);
  const L=m.loop;out.push([`the loop's center (${L.c.join(', ')}) inside the outer flame and the whole loop above the inner cone's tip (its bottom ${L.c[1]+L.r}, the tip ${m.coneTip[1]})`,inPoly(O,L.c[0],L.c[1])&&L.c[1]+L.r<m.coneTip[1]]);
  const g=m.handle.grip,minX=Math.min(...O.map(p=>p[0]));
  out.push([`the handle's grip outside the flame (the grip ${g[0]} to ${g[2]}, the flame from x ${r1(minX)}), the wire from the grip to the loop`,g[2]<minX&&!inPoly(O,g[0],g[1])&&!inPoly(O,g[2],g[3])&&Math.abs(m.handle.wire[1][0]-g[2])<=.5]);
  out.push([`the air hole on the barrel below the flame (x ${m.airHole.x}, y ${m.airHole.y0} to ${m.airHole.y1}; the mouth ${m.mouth}, the base ${m.base})`,m.airHole.x>m.barrel[0]&&m.airHole.x<m.barrel[1]&&m.airHole.y0>m.mouth&&m.airHole.y1<m.base]);
  return out}
/* the spectroscope */
function scopeGeo(m,st){const out=[],Pt=m.parts,y=m.axis,on=p=>!p||Math.abs(p[1]-y)<=2;
  out.push([`the source, ${Pt.cell?'the cell, ':''}the tube and the eye on one axis (y ${y}; centers ${[Pt.source,Pt.cell,Pt.tube,Pt.eye].filter(Boolean).map(p=>p[1]).join(', ')}; within 2 px)`,on(Pt.source)&&on(Pt.cell)&&on(Pt.tube)&&on(Pt.eye)]);
  out.push([`the slit end faces the source (source ${Pt.source[0]}, slit ${Pt.slit}, grating ${Pt.grating}, eye ${Pt.eye[0]})${Pt.cell?' and the cell between the source and the slit ('+Pt.cell[0]+')':''}`,
    Pt.source[0]<Pt.slit&&Pt.slit<Pt.grating&&Pt.grating<Pt.eye[0]&&(!Pt.cell||Pt.source[0]<Pt.cell[0]&&Pt.cell[0]<Pt.slit)]);
  return out}
/* every line or mark at its wavelength on its strip's scale (within 1 px) */
function stripLines(S,want){const X=nm=>S.x0+(nm-S.lo)/(S.hi-S.lo)*S.w,off=S.lines.map(L=>Math.abs(L.x-X(L.nm)));
  return {ok:eq(S.lines.map(L=>r2(L.nm)).sort((a,b)=>a-b),want.map(r2).sort((a,b)=>a-b))&&off.every(d=>d<=1),off:r2(Math.max(0,...off))}}
/* a list's marks: pairs closer than 3 nm one mark at their mean */
function marksOf(list){const s=[...list].sort((a,b)=>a-b),o=[];for(let i=0;i<s.length;i++){if(i+1<s.length&&s[i+1]-s[i]<3){o.push((s[i]+s[i+1])/2);i++}else o.push(s[i])}return o}
/* the ladder */
function ladderGeo(m,st){const out=[],L=m.levels,y=n=>L.find(l=>l.n===n).y,E2=En(2),E6=En(6),S=(y(2)-y(6))/(E6-E2),yw=n=>y(2)-(En(n)-E2)*S;
  out.push([`every level's y linear in E_n above the break (E_n = ${E1} J ÷ n², from the reading; n = 2 to 6 off by ${[3,4,5].map(n=>r2(Math.abs(y(n)-yw(n)))).join(', ')} px; within 1), each level's E the reading's`,
    [3,4,5].every(n=>Math.abs(y(n)-yw(n))<=1)&&L.every(l=>Math.abs(l.E-En(l.n))<1e-30)&&y(1)>y(2)]);
  const gaps=[2,3,4,5].map(n=>y(n)-y(n+1));out.push([`the gaps shrink upward (${gaps.map(r1).join(', ')} px)`,gaps.every((g,i)=>!i||g<gaps[i-1])]);
  const A=m.arrows;
  out.push([`every arrow starts and ends on a level line (${A.map(a=>a.from+' → '+a.to+': '+a.y0+' to '+a.y1).join('; ')||'no arrow'}; within 1 px)`,A.every(a=>Math.abs(a.y0-y(a.from))<=1&&Math.abs(a.y1-y(a.to))<=1)]);
  out.push([`every arrow that does not cross the break as long as its gap to scale (${A.filter(a=>!a.broken).map(a=>r1(Math.abs(a.y1-a.y0))+' px, worked '+r1(S*(En(a.from)-En(a.to)))).join('; ')||'none'}; within 1 px; up's broken arrow exempt)`,
    A.every(a=>a.broken?a.from===1&&st==='up':Math.abs(Math.abs(a.y1-a.y0)-S*(En(a.from)-En(a.to)))<=1)]);
  if(m.electron)out.push([`the electron's disc centered on its level (n = ${m.electron.level}, y ${m.electron.y}; the level ${y(m.electron.level)}), ${2*m.electron.r} px across (2.1's 30 px radius)`,Math.abs(m.electron.y-y(m.electron.level))<=.6&&m.electron.r===30]);
  return out}
function printsGeo(m,st){const out=[];
  m.strips.filter(S=>['hydrogen','helium','sodium','mercury','mystery lamp','street lamp'].includes(S.name)).forEach(S=>{const want=S.name==='mystery lamp'?marksOf(SPEC.mercury):S.name==='street lamp'?marksOf(SPEC.sodium):marksOf(SPEC[S.name]);const r=stripLines(S,want);
    out.push([`${S.name}: every line or pair mark at its wavelength on the shared scale (${S.lo} to ${S.hi} nm; ${S.lines.map(L=>L.pair?L.pair.join(' and ')+' as one mark at '+r2(L.nm):L.nm).join(', ')}; off by ${r.off} px at most)`,r.ok&&S.lo===380&&S.hi===720]);});
  const mr=m.strips.find(S=>S.name==='mercury'),my=m.strips.find(S=>S.name==='mystery lamp');
  if(my)out.push([`the mystery's lines coincide with mercury's (off by ${r2(Math.max(...my.lines.map((L,i)=>Math.abs(L.x-mr.lines[i].x))))} px; within 1)`,my.lines.length===mr.lines.length&&my.lines.every((L,i)=>Math.abs(L.x-mr.lines[i].x)<=1)]);
  if(m.inset){const I=m.inset,X=nm=>I.x0+(nm-I.lo)/(I.hi-I.lo)*I.w,sl=m.strips.find(S=>S.name==='street lamp'),Xm=nm=>sl.x0+(nm-sl.lo)/(sl.hi-sl.lo)*sl.w,d=Math.abs(I.lines[1].x-I.lines[0].x);
    out.push([`the inset (${I.lo} to ${I.hi} nm over ${I.w} px) shows sodium's two lines apart, 0.6 nm on its own scale (${r1(d)} px, worked ${r1(.6*I.w/(I.hi-I.lo))}; each line within 1 px)`,I.lines.length===2&&I.lines.every(L=>Math.abs(L.x-X(L.nm))<=1)&&Math.abs(d-.6*I.w/(I.hi-I.lo))<=1&&eq(I.lines.map(L=>L.nm),SPEC.sodium)]);
    out.push([`the inset's bracket on the main strip around 589 nm (${I.bracket.join(' to ')}; 589.3 nm at ${r1(Xm(589.3))})`,I.bracket[0]<Xm(589.0)&&I.bracket[1]>Xm(589.6)&&Math.abs((I.bracket[0]+I.bracket[1])/2-Xm(589.5))<=4])}
  if(st==='sun'){const S=m.strips[0],want=SPEC.hydrogen.concat(marksOf(SPEC.sodium)),r=stripLines(S,want);
    out.push([`the Sun's strip a full band with dark lines at hydrogen's four and sodium's pair (one mark at its mean; off by ${r.off} px at most) and no dark line at helium's 587.6 nm`,r.ok&&S.band&&S.lines.every(L=>L.dark)&&!S.lines.some(L=>Math.abs(L.nm-587.6)<.05)])}
  return out}
/* the zoom parts of brief 01a, from meta() and the host's sub-units U ({label, x, y, w, h, pad}, canvas px) on a slide SW × SH canvas px.
   A part shows its rect and its clip pad (the runtime's: pad ÷ the zoom scale, the scale capped at 4 with 24 px margins). At 1920 × 1080
   a canvas px is 1.2 px. Sources (slides 6, 8 and 12): one part each, no two rects intersecting, no part with its pad taking in another
   source's icon or label box; on two rows, 12 px or more at 1920 × 1080 from each first-row label to the second-row icon box under it.
   Drops (slide 17): no drop's part with its pad holds a level label of another level whose centre is within 30 px (at 1920 × 1080) of
   the drop's start line; each part holds its own energy label and its arrow */
const ZK=1920/1600;
const zRect=u=>({x0:u.x,y0:u.y,x1:u.x+u.w,y1:u.y+u.h}),zCrop=(u,SW,SH)=>{const p=u.pad||0,z=Math.max(1,Math.min(4,(SW-48-2*p)/u.w,(SH-48-2*p)/u.h)),P=p/z;return {x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P}};
const zMeet=(a,b,e)=>a.x0<b.x1-e&&b.x0<a.x1-e&&a.y0<b.y1-e&&b.y0<a.y1-e,zBox=a=>({x0:a[0],y0:a[1],x1:a[2],y1:a[3]}),zIn=(b,r)=>b.x0>=r.x0-.5&&b.x1<=r.x1+.5&&b.y0>=r.y0-.5&&b.y1<=r.y1+.5;
function srcPartsGeo(m,U,SW,SH){const S=m.sources||[];if(!S.length)return [];
  const P=S.map(s=>({s,u:U.find(u=>u.label==='the '+s.name)})),miss=P.filter(p=>!p.u).map(p=>p.s.name),R=P.filter(p=>p.u).map(p=>({n:p.s.name,r:zRect(p.u),c:zCrop(p.u,SW,SH),own:p.s}));
  const meet=[],take=[],lose=[];
  R.forEach((a,i)=>{R.forEach((b,j)=>{if(j>i&&zMeet(a.r,b.r,0))meet.push(a.n+' ∩ '+b.n)});
    S.forEach(s=>{if(s.name===a.n)return;if(zMeet(a.c,zBox(s.icon),.5))take.push(a.n+' takes in '+s.name+'\'s icon');if(zMeet(a.c,zBox(s.label),.5))take.push(a.n+' takes in '+s.name+'\'s label')});
    if(!zIn(zBox(a.own.icon),a.r)||!zIn(zBox(a.own.label),a.r))lose.push(a.n)});
  const two=!!m.layout&&m.layout.sources===2,gaps=[];
  S.forEach(a=>S.forEach(b=>{if(a===b)return;const I=zBox(a.icon),L=zBox(b.label);if(L.y1<=I.y0+.5&&L.x0<I.x1&&I.x0<L.x1)gaps.push({icon:a.name,label:b.name,px:r1((I.y0-L.y1)*ZK)})}));
  return [[`the sources' zoom parts: one each (${R.length} of ${S.length}), each holding its icon and its label, no two intersecting (${R.map(a=>a.n+' '+[a.r.x0,a.r.y0,a.r.x1,a.r.y1].map(Math.round).join(' ')).join('; ')}), none with its clip pad taking in another source's icon or label box`,
      !miss.length&&!lose.length&&!meet.length&&!take.length,{miss,lose,meet,take}],
    [two?`the second row of sources: from each first-row label to the second-row icon box under it ${gaps.map(g=>g.px).join(', ')} px at 1920 × 1080 (12 or more)`:'the sources on one row: no icon under a label',two?gaps.length>0&&gaps.every(g=>g.px>=12):!gaps.length,gaps]]}
function dropPartsGeo(m,U,SW,SH){const D=U.filter(u=>/^the drop from n = \d$/.test(u.label));if(!D.length)return [];
  const L=m.levelLabels||[],bad=[],seen=[];
  D.forEach(u=>{const n=+u.label.slice(-1),lv=(m.levels||[]).find(l=>l.n===n),c=zCrop(u,SW,SH),d=(m.dropLabels||[]).find(q=>q.n===n),a=(m.arrows||[]).find(q=>q.from===n);
    if(!lv||!d||!a){bad.push('the drop from n = '+n+': no level, label or arrow in meta()');return}
    const held=L.filter(l=>zMeet(c,zBox(l.box),0)).map(l=>({n:l.n,dy:r1(((l.box[1]+l.box[3])/2-lv.y)*ZK)}));
    held.filter(l=>l.n!==n&&Math.abs(l.dy)<30).forEach(l=>bad.push(`the drop from n = ${n} holds "n = ${l.n}" ${Math.abs(l.dy)} px from its start line`));
    if(!zIn(zBox(d.label),zRect(u))||a.x-13<u.x||a.x+13>u.x+u.w)bad.push(`the drop from n = ${n}: its energy label or its arrow outside its part`);
    seen.push(`${n}: ${held.length?held.map(l=>'"n = '+l.n+'" '+l.dy+' px').join(', '):'no level label'}`)});
  return [[`each drop's zoom part holds its energy label and its arrow, and no other level's label within 30 px (at 1920 × 1080) of its start line (${seen.join('; ')})`,!bad.length,bad]]}

/* brief 01b: the bar's, the visible band's and the marker's zoom parts (emSpectrum, slides 6, 8 and 12). The bar's part holds every
   region name box (a two-line name is one box); the visible band's holds the "visible light" box; the marker's holds the pointer, its
   value label and the name box of the region it points into; and no crop of the three (rect and clip pad) meets a name, value-label or
   caption box without holding it whole (the region names, the sources' labels, the arrows' labels, the marker's label, the caption);
   brief 02: the visible band's part absent with the names on one row, present with two or more */
function barPartsGeo(m,U,SW,SH){if(!(m.regions||[]).length)return [];/* the stages that draw the bar (not "visible", whose band part is the nm scale's) */
  const P=['the bar','the visible band','the marker'].map(n=>({n,u:U.find(u=>u.label===n)})).filter(p=>p.u);if(!P.length)return [];
  const RN=new Set(REGIONS),names=(m.labels||[]).filter(l=>RN.has(l.t)).map(l=>({t:l.t,b:zBox(l.box)}));
  const T=names.concat((m.labels||[]).filter(l=>!RN.has(l.t)).map(l=>({t:l.t,b:zBox(l.box)})),(m.sources||[]).map(s=>({t:s.name,b:zBox(s.label)})),
    m.marker&&m.marker.box?[{t:m.marker.label,b:zBox(m.marker.box)}]:[],m.captionBox?[{t:m.caption,b:zBox(m.captionBox)}]:[]);
  const out=[];
  P.forEach(({n,u})=>{const r=zRect(u),c=zCrop(u,SW,SH),bad=[];
    const need=n==='the bar'?names:n==='the visible band'?names.filter(x=>x.t==='visible light'):m.marker?names.filter(x=>x.t===REGIONS[m.marker.region]).concat([{t:m.marker.label,b:zBox(m.marker.box)},{t:'the pointer',b:zBox(m.marker.ptr)}]):[];
    if(n==='the bar'&&names.length!==7)bad.push(names.length+' region names in meta()');
    if(n==='the marker'&&!m.marker)bad.push('no marker in meta()');
    need.forEach(x=>{if(!zIn(x.b,r))bad.push(`"${x.t}" not inside the part`)});
    T.forEach(x=>{if(zMeet(x.b,c,.5)&&!zIn(x.b,c))bad.push(`the crop cuts "${x.t}"`)});
    out.push([`${n}'s zoom part holds ${n==='the bar'?'the seven region names':n==='the visible band'?'"visible light"':'the pointer, "'+(m.marker?m.marker.label:'')+'" and "'+(m.marker?REGIONS[m.marker.region]:'')+'"'} whole, and its crop (${[c.x0,c.y0,c.x1,c.y1].map(Math.round).join(' ')}) cuts no name, value label or caption`,!bad.length,bad])});
  /* brief 02, the teacher's judgment call 6: with the names on one row (slide 6) no visible band part (it would repeat the bar's);
     with the names on two or more rows (slides 8 and 12) the band part is there */
  const one=!!m.layout&&m.layout.names===1,band=U.filter(u=>u.label==='the visible band').length;
  out.push([one?`names on one row: no "the visible band" zoom part (it would give the bar's picture again; ${band} found)`:`names on ${m.layout?m.layout.names:'?'} rows: one "the visible band" zoom part (${band} found)`,one?band===0:band===1,{names:m.layout&&m.layout.names,band}]);
  return out}
const emPartsGeo=(m,U,SW,SH)=>srcPartsGeo(m,U,SW,SH).concat(barPartsGeo(m,U,SW,SH));
/* step 02's crop probe: the stove's "the pot" part holds the whole pot, the rim's top to the bottom's lowest point and handle to handle
   (the handles reach 30 px past the wall) */
function potPartsGeo(m,U,SW,SH){const P=m.pot,u=U.find(u=>u.label==='the pot');if(!P)return [];
  const b={x0:P.cx-P.rx-30,y0:P.rimY-P.ry,x1:P.cx+P.rx+30,y1:P.bottomY+P.ry},r=u?zRect(u):null;
  return [[`the pot's zoom part holds the whole pot, rim to bottom and handle to handle (the pot ${[b.x0,b.y0,b.x1,b.y1].map(Math.round).join(' ')}, the part ${r?[r.x0,r.y0,r.x1,r.y1].map(Math.round).join(' '):'none'})`,!!r&&zIn(b,r),{pot:b,part:r}]]}

/* ---------- per-stage facts (plan section 4 and brief A2) ---------- */
const STAGES=[];
const S=(sim,stage,fn)=>STAGES.push([sim,stage,fn]);
const NAC=saltOf('sodium').col;
S('stove','start',m=>[`stove start: "salty pasta water" and "blue flame", no "yellow-orange flame"; every flame's core ${CORE} (the sheet's); the caption "${ILL}"`,has(m,'salty pasta water')&&has(m,'blue flame')&&!has(m,'yellow-orange flame')&&m.caption===ILL,m.labels]);
S('stove','spill',m=>[`stove spill: the drips ran and the flames they land on turned ${NAC} (sodium chloride's yellow-orange, the reading's SALTS), labeled "yellow-orange flame" at one of them; the caption`,
  has(m,'yellow-orange flame')&&m.orange.length>=1&&m.labels.some(l=>l.t==='yellow-orange flame'&&m.orange.includes(l.flame))&&m.caption===ILL,m.orange]);
S('fireworks','sky',m=>[`fireworks sky: four bursts on the sky ${SKY} in the sheet's colors (${FIRE.map(f=>f.col).join(', ')}), no label; the caption "${ILL}"`,m.sky===SKY&&eq(m.bursts.map(b=>b.color),FIRE.map(f=>f.col))&&m.bursts.every(b=>!b.label)&&m.caption===ILL]);
S('fireworks','metals',m=>[`fireworks metals: each burst's label under it (${m.bursts.map(b=>'"'+b.label+'"').join(', ')}; label tops ${m.bursts.map(b=>b.labelBox[1]).join(', ')} below the bursts' rims, centered within each burst), the sheet's metals and words`,
  eq(m.bursts.map(b=>b.label),FIRE.map(f=>f.metal+': '+f.word))&&m.bursts.every(b=>b.labelBox[1]>b.cy+b.R&&(b.labelBox[0]+b.labelBox[2])/2>b.cx-b.R&&(b.labelBox[0]+b.labelBox[2])/2<b.cx+b.R&&has(m,b.label))&&m.caption===ILL]);
S('emSpectrum','visible',m=>[`emSpectrum visible: the band 700 nm at the left to 380 nm at the right, ticks every 50 nm labeled (${m.ticks.join(', ')}), "red, about 700 nm" and "violet, about 380 nm"; no region, no caption`,
  eq(m.ticks,[700,650,600,550,500,450,400])&&['700','650','600','550','500','450','400'].every(t=>has(m,t))&&has(m,'red, about 700 nm')&&has(m,'violet, about 380 nm')&&!m.regions.length&&m.caption==null]);
const EMC=(m,extra)=>m.regions.length===7&&REGIONS.every(r=>has(m,r)||r.split(' ').every(w=>has(m,w)))&&SOURCES.every(([s])=>has(m,s)||s.split(' ').every(w=>has(m,w)))&&has(m,'longer wavelength')&&has(m,'shorter wavelength')&&m.caption===NOSCALE&&extra;
S('emSpectrum','regions',m=>[`emSpectrum regions: the seven regions, the wave, the six sources, the two arrows, "${NOSCALE}"; no marker, no trend`,EMC(m,!m.marker&&!m.trends.length)]);
S('emSpectrum','h656',m=>[`emSpectrum h656: regions with one marker "656.3 nm"`,EMC(m,m.marker&&m.marker.label==='656.3 nm'&&has(m,'656.3 nm')&&!m.trends.length)]);
S('emSpectrum','na589',m=>[`emSpectrum na589: regions with one marker "589.0 nm"`,EMC(m,m.marker&&m.marker.label==='589.0 nm'&&has(m,'589.0 nm')&&!m.trends.length)]);
S('emSpectrum','mw',m=>[`emSpectrum mw: regions with one marker "${tab('Microwave').fs} Hz" (the reading's table) at the microwave oven`,EMC(m,m.marker&&m.marker.label===tab('Microwave').fs+' Hz'&&has(m,tab('Microwave').fs+' Hz')&&!m.trends.length)]);
S('emSpectrum','trends',m=>[`emSpectrum trends: three rows, each a label then its chip: wavelength → "longer → shorter", frequency → "lower → higher", energy per photon → "less → more"`,
  EMC(m,!m.marker&&eq(m.trends.map(t=>[t.label,t.chip]),[['wavelength','longer → shorter'],['frequency','lower → higher'],['energy per photon','less → more']])&&m.trends.every(t=>has(m,t.label)&&has(m,t.chip)))]);
S('waves','two',m=>[`waves two: "light A", "light B", two "one wavelength (λ)" brackets, "a point", no count chip; the caption "${WAVECAP}"`,has(m,'light A')&&has(m,'light B')&&m.texts.filter(t=>t==='one wavelength (λ)').length===2&&has(m,'a point')&&m.waves.every(w=>!w.chip)&&m.caption===WAVECAP]);
S('waves','pass',m=>[`waves pass: the chips "2 tops passed" (A) and "4 tops passed" (B), the arrow "same distance, same time" over ${m.arrow&&m.arrow.join(' to ')} (the distance ${m.fullDistance}); the caption`,
  eq(m.waves.map(w=>w.chip),['2 tops passed','4 tops passed'])&&has(m,'2 tops passed')&&has(m,'4 tops passed')&&has(m,'same distance, same time')&&m.arrow&&Math.abs(m.arrow[1]-m.arrow[0]-m.fullDistance)<=1&&m.caption===WAVECAP]);
/* photons */
const PH=(m,extra)=>m.caption===NOSCALE&&has(m,NOSCALE)&&extra;
const lamOK=m=>m.packets.every(q=>Math.abs(q.lam-PK_RED*q.nm/RED)/(PK_RED*q.nm/RED)<=.05);
const BEAMS=[['red',RED],['blue-green',BG],['violet',VIO]];
S('photons','packets',m=>[`photons packets: three beams, red ${RED}, blue-green ${BG} and violet ${VIO} nm, each a row of packets labeled with its color word and nm; the packets' inner wavelengths in the ratio of their λ (within 5%: ${[...new Set(m.packets.map(q=>q.nm+' nm '+q.lam+' px'))].join(', ')}); no energy`,
  PH(m,eq(m.beams.map(b=>[b.word,b.nm]),BEAMS)&&BEAMS.every(([w,nm])=>has(m,w+', '+nm+' nm'))&&lamOK(m)&&m.packets.length>=9&&!hasRe(m,/\bJ\b|×|10\^/))]);
S('photons','bars',m=>{const k=m.bars.map(b=>b.h/EofNm(b.nm)),k0=k[0];return [`photons bars: "energy per photon", one bar each for red, blue-green and violet, heights in proportion to E worked here (${m.bars.map(b=>b.word+' '+b.h+' px').join(', ')}; within 1 px), no number and no unit`,
  PH(m,m.title==='energy per photon'&&eq(m.bars.map(b=>[b.word,b.nm]),BEAMS)&&m.bars.every((b,i)=>Math.abs(b.h-k0*EofNm(b.nm))<=1&&b.value==null)&&!hasRe(m,/\d|\bJ\b/)),m.bars]});
const pairE={pair:['?','?'],'e-red':[sci3(E_RED)+' J','?'],'e-violet':[sci3(E_RED)+' J',sci3(E_VIO)+' J']};
for(const st of ['pair','e-red','e-violet'])S('photons',st,m=>[`photons ${st}: one red and one violet packet ("red, ${RED} nm", "violet, ${VIO} nm"; inner wavelengths ${m.packets.map(q=>q.lam).join(' and ')} px, the ratio ${r2(m.packets[0].lam/m.packets[1].lam)}, λ's ${r2(RED/VIO)}); E red ${pairE[st][0]}, E violet ${pairE[st][1]} (worked: ${sci3(E_RED)} and ${sci3(E_VIO)} J; the reading's table ${tab('Hydrogen red').Es} and ${tab('Hydrogen violet').Es})`,
  PH(m,m.packets.length===2&&eq(m.packets.map(q=>q.nm),[RED,VIO])&&lamOK(m)&&has(m,'red, '+RED+' nm')&&has(m,'violet, '+VIO+' nm')&&eq([m.energies.red,m.energies.violet],pairE[st])&&pairE[st].every(e=>has(m,'E = '+e))&&
    sci3(E_RED)===tab('Hydrogen red').Es&&sci3(E_VIO)===tab('Hydrogen violet').Es)]);
S('photons','uv-q',m=>[`photons uv-q: the UV lamp alone with one UV packet (${UV} nm, false color), "${UV} nm", "E = ? J", "${FALSE}"; no chart and no power of ten`,
  PH(m,m.packets.length===1&&m.packets[0].nm===UV&&lamOK(m)&&has(m,UV+' nm')&&has(m,'E = ? J')&&has(m,'UV lamp')&&m.falseColor===FALSE&&has(m,FALSE)&&!m.bars&&!hasRe(m,/×|^−\d/))]);
S('photons','uv',m=>{const k0=m.bars[0].h/EofNm(m.bars[0].nm);return [`photons uv: "energy per photon (J)", red ${sci3(E_RED)}, violet ${sci3(E_VIO)} and UV ${sci3(E_UV)} (worked; the table ${tab('Germicidal').Es}), each value above its bar, heights in proportion (within 1 px), UV in ${UVC}`,
  PH(m,m.title==='energy per photon (J)'&&has(m,'energy per photon (J)')&&eq(m.bars.map(b=>[b.word,b.nm,b.value]),[['red',RED,sci3(E_RED)],['violet',VIO,sci3(E_VIO)],['UV',UV,sci3(E_UV)]])&&m.bars.every(b=>Math.abs(b.h-k0*EofNm(b.nm))<=1&&has(m,b.value))&&
    m.bars[2].color===UVC&&sci3(E_UV)===tab('Germicidal').Es&&m.falseColor===FALSE),m.bars]});
const LAMPS=(m,st)=>{const P=m.patches;return PH(m,has(m,'bright red lamp')&&has(m,'dim UV lamp, 254 nm')&&m.falseColor===FALSE&&has(m,FALSE)&&(st==='lamps'?!P.red.faded&&!P.uv.faded&&!P.red.label&&!P.uv.label&&!has(m,'faded')&&!has(m,'no change'):
  !P.red.faded&&P.uv.faded===1&&P.red.label==='no change'&&P.uv.label==='faded'&&has(m,'faded')&&has(m,'no change')&&P.red.color!==P.uv.color))};
S('photons','lamps',m=>[`photons lamps: "bright red lamp" and "dim UV lamp, 254 nm", each aiming at its own patch of the dye card; no change yet (both patches ${m.patches.red.color})`,LAMPS(m,'lamps')]);
S('photons','fade',m=>[`photons fade: only the UV patch faded (${m.patches.uv.color}, "faded"), the red patch keeps its color (${m.patches.red.color}, "no change")`,LAMPS(m,'fade')]);
S('photons','each',m=>[`photons each: fade's end with the chips "many photons, each about 3 × 10⁻¹⁹ J" and "few photons, each ${sci3(E_UV)} J"`,LAMPS(m,'each')&&eq(m.chips,['many photons, each about 3 × 10⁻¹⁹ J','few photons, each '+sci3(E_UV)+' J'])&&m.chips.every(c=>has(m,c))]);
/* flame */
const FL={burner:[BURNER,'burner alone: pale blue',false],li:[saltOf('lithium').col,'lithium chloride: '+saltOf('lithium').name,true],na:[saltOf('sodium').col,'sodium chloride: '+saltOf('sodium').name,true],ba:[saltOf('barium').col,'barium chloride: '+saltOf('barium').name,true]};
for(const st of Object.keys(FL))S('flame',st,m=>[`flame ${st}: the outer flame ${FL[st][0]} (${st==='burner'?'the sheet\'s pale blue':'the reading\'s SALTS'}), "${FL[st][1]}", the loop ${FL[st][2]?'carries the white salt':'empty'}; the badge "${BADGE}", no caption`,
  m.color===FL[st][0]&&m.label===FL[st][1]&&(has(m,FL[st][1])||FL[st][1].split(': ').map((t,i)=>i?t:t+':').every(t=>has(m,t)))&&m.salt===FL[st][2]&&m.badge===BADGE&&!m.caption,{color:m.color,label:m.label}]);
/* scope */
const HL=SPEC.hydrogen;
const SC={cont:['light bulb',false,'band'],emis:['glowing hydrogen gas',false,'bright'],ask:['light bulb',true,'blank'],abs:['light bulb',true,'dark']};
for(const st of Object.keys(SC))S('scope',st,m=>{const [src,cell,kind]=SC[st],Sx=m.strips[0],r=stripLines(Sx,kind==='bright'||kind==='dark'?HL:[]);
  return [`scope ${st}: the ${src}${cell?' and the cell "cooler hydrogen gas"':''}, "slit", "grating"; the strip "what you see" 380 to 700 nm ${kind==='band'?'a full band':kind==='bright'?'dark with four bright lines':kind==='dark'?'a full band with four dark lines':'blank with "?"'}${r.off?' (lines off by '+r.off+' px)':''}${st==='emis'?'; each line labeled with its nm on two rows':''}; ${['ask','abs'].includes(st)?'the caption "'+SIMPL+'"':'no caption'}`,
    m.source===src&&has(m,src)&&(cell?m.cell==='cooler hydrogen gas'&&has(m,'cooler hydrogen gas'):!m.cell&&!has(m,'cooler hydrogen gas'))&&has(m,'slit')&&has(m,'grating')&&Sx.lo===380&&Sx.hi===700&&Sx.kind===kind&&r.ok&&
    (kind==='dark'?Sx.lines.every(L=>L.dark)&&Sx.band:kind==='bright'?Sx.lines.every(L=>!L.dark)&&!Sx.band:true)&&(st==='ask'?m.question===true&&has(m,'?'):!m.question)&&
    (st==='emis'?m.lineLabels&&eq(m.lineLabels.map(l=>l.t).sort(),HL.map(nm=>nm.toFixed(1)+' nm').sort())&&m.lineLabels.every(l=>!l.bad&&has(m,l.t))&&new Set(m.lineLabels.map(l=>l.row)).size===2:true)&&
    (['ask','abs'].includes(st)?m.caption===SIMPL&&has(m,SIMPL):!m.caption),{strip:Sx.kind,off:r.off}]});
S('scope','same',m=>{const [E,A]=m.strips,re=stripLines(E,HL),ra=stripLines(A,HL);return [`scope same: "glowing hydrogen gas" (bright lines) over "cooler hydrogen gas" (a band with dark lines), the lines at their wavelengths (off by ${re.off} and ${ra.off} px), each pair at the same x (${E.lines.map((L,i)=>r2(Math.abs(L.x-A.lines[i].x))).join(', ')} px apart; within 1) joined by a dashed line, "same wavelengths"; the caption "${SIMPL}"`,
  E.kind==='bright'&&A.kind==='dark'&&A.band&&re.ok&&ra.ok&&E.lines.every((L,i)=>!L.dark&&A.lines[i].dark&&Math.abs(L.x-A.lines[i].x)<=1&&m.joins.some(j=>Math.abs(j-L.x)<=1))&&m.joins.length===4&&has(m,'same wavelengths')&&m.caption===SIMPL&&has(m,SIMPL)]});
/* levels */
const DT=n=>DROPT.find(d=>d.n===n);
const dropOK=m=>m.drops.length===4&&m.drops.every(d=>{const t=DT(d.n),E=dE(d.n,2);return Math.abs(d.E-E)<1e-30&&d.shown===sci3(E)+' J'&&sci3(E)===t.Es&&d.nm===t.nm});
const LVC=m=>has(m,'energy')&&has(m,'n = 1, ground state')&&[2,3,4,5,6].every(n=>has(m,'n = '+n))&&dropOK(m)&&!m.caption;
S('levels','ladder',m=>[`levels ladder: the electron on n = 1, no arrow, no photon; the labels "energy", "n = 1, ground state", "n = 2" to "n = 6"`,LVC(m)&&m.electron&&m.electron.level===1&&!m.arrows.length&&!m.photon]);
S('levels','up',m=>[`levels up: the up arrow 1 → 3 (broken at the break), "energy from electricity", the electron on n = 3, "excited state"; no photon`,LVC(m)&&m.arrows.length===1&&m.arrows[0].from===1&&m.arrows[0].to===3&&m.arrows[0].broken&&m.electron&&m.electron.level===3&&has(m,'energy from electricity')&&has(m,'excited state')&&!m.photon]);
S('levels','drop32',m=>[`levels drop32: the electron on n = 2 at the end of a 3 → 2 arrow in ${wl(RED)} (the reading's wl2rgb), a red packet (${RED} nm, inner wavelength ${m.photon&&m.photon.lam} px), "photon: ${DT(3).Es} J" and "red line, ${RED} nm" (the reading's drop table: ${DT(3).Es} J, ${DT(3).nm} nm, ${DT(3).word})`,
  LVC(m)&&m.arrows.length===1&&m.arrows[0].from===3&&m.arrows[0].color===wl(RED)&&m.electron.level===2&&m.photon&&m.photon.nm===RED&&Math.abs(m.photon.lam-PK_RED)<=.1&&has(m,'photon: '+sci3(dE(3,2))+' J')&&has(m,'red line, '+RED+' nm')&&m.lineNamed==='red line, '+RED+' nm'&&DT(3).word==='red']);
S('levels','ask42',m=>[`levels ask42: no electron, no arrow, no line named; "photon: ${sci3(dE(4,2))} J" at the panel's top left`,LVC(m)&&!m.electron&&!m.arrows.length&&!m.photon&&!m.lineNamed&&has(m,'photon: '+sci3(dE(4,2))+' J')]);
S('levels','drop42',m=>[`levels drop42: the electron on n = 2 after a 4 → 2 arrow in ${wl(BG)}, a blue-green packet, "photon: ${sci3(dE(4,2))} J" and "blue-green line, ${BG} nm" (the drop table: ${DT(4).nm} nm, ${DT(4).word})`,
  LVC(m)&&m.arrows.length===1&&m.arrows[0].from===4&&m.arrows[0].color===wl(BG)&&m.electron.level===2&&m.photon&&m.photon.nm===BG&&has(m,'photon: '+sci3(dE(4,2))+' J')&&has(m,'blue-green line, '+BG+' nm')&&DT(4).word==='blue-green']);
const STILL={e32:3,e42:4,ask52:5};
for(const st of Object.keys(STILL))S('levels',st,m=>{const n=STILL[st];return [`levels ${st}: one --ink arrow ${n} → 2 labeled "${sci3(dE(n,2))} J" (worked; the drop table ${DT(n).Es} J)${n===3?', its electron on n = 3':', no electron'}; no line named`,
  LVC(m)&&m.arrows.length===1&&m.arrows[0].from===n&&m.arrows[0].color==='ink'&&eq(m.labels,[sci3(dE(n,2))+' J'])&&has(m,sci3(dE(n,2)).replace(/ × 10.*/,' ×'))&&(n===3?m.electron&&m.electron.level===3:!m.electron)&&!m.lineNamed&&!m.photon]});
S('levels','all',m=>{const P=m.strip;return [`levels all: the four drops 3, 4, 5, 6 → 2 side by side in their lines' colors (${m.arrows.map(a=>a.color).join(', ')}), each labeled with its energy (${m.labels.join(', ')}); under the ladder 2.1's strip 380 to 700 nm with the four lines at their wavelengths and their nm ("410.2", "434.0", "486.1", "656.3 nm")`,
  LVC(m)&&eq(m.arrows.map(a=>[a.from,a.to,a.color]),[3,4,5,6].map(n=>[n,2,wl(DT(n).nm)]))&&eq(m.labels,[3,4,5,6].map(n=>sci3(dE(n,2))+' J'))&&P&&P.lo===380&&P.hi===700&&stripLines(P,HL).ok&&
  eq(P.labels.map(l=>l.t).sort(),['410.2','434.0','486.1','656.3 nm'])&&P.labels.every(l=>!l.bad&&has(m,l.t))&&!m.electron]});
/* prints */
const REF=['hydrogen','helium','sodium','mercury'];
const PRC=(m,names)=>eq(m.strips.map(s=>s.name),names)&&names.every(n=>has(m,n))&&has(m,'nm')&&m.ticks&&eq(m.ticks.values,[400,450,500,550,600,650,700]);
S('prints','library',m=>[`prints library: the four reference strips (hydrogen, helium, sodium, mercury) on one scale, 380 to 720 nm, ticks every 50 nm, no per-line label, no fifth strip, no caption`,PRC(m,REF)&&!m.lineLabels&&!m.inset&&!m.caption]);
S('prints','mystery',m=>[`prints mystery: a fifth strip "mystery lamp" with mercury's lines labeled "404.7", "435.8", "546.1" and "577.0 and 579.1" on two rows; no join`,
  PRC(m,REF.concat(['mystery lamp']))&&m.lineLabels&&eq(m.lineLabels.map(l=>l.t).sort(),['404.7','435.8','546.1','577.0 and 579.1'])&&m.lineLabels.every(l=>!l.bad&&has(m,l.t))&&new Set(m.lineLabels.map(l=>l.row)).size===2&&!m.joins&&!m.caption]);
S('prints','match',m=>{const mr=m.strips.find(s=>s.name==='mercury');return [`prints match: the mercury and mystery strips joined by a dashed line through each line (${m.joins&&m.joins.join(', ')}), "all five lines match"`,
  PRC(m,REF.concat(['mystery lamp']))&&m.joins&&m.joins.length===mr.lines.length&&m.joins.every((x,i)=>Math.abs(x-mr.lines[i].x)<=1)&&has(m,'all five lines match')&&!m.caption]});
S('prints','lamp',m=>[`prints lamp: a street-lamp strip with one yellow pair mark (${SPEC.sodium.join(' and ')} nm at their mean), "589.0 and 589.6 nm", the inset 587 to 592 nm ("587 nm", "592 nm")`,
  PRC(m,REF.concat(['street lamp']))&&m.strips[4].lines.length===1&&eq(m.strips[4].lines[0].pair,SPEC.sodium)&&m.inset&&m.inset.pairLabel==='589.0 and 589.6 nm'&&(has(m,'589.0 and 589.6 nm')||has(m,'589.0 and')&&has(m,'589.6 nm'))&&has(m,'587 nm')&&has(m,'592 nm')&&!m.caption]);
S('prints','sun',m=>[`prints sun: the Sun's strip, "hydrogen" over its four dark lines (a bracket with a drop to each: ${m.brackets.hydrogen.drops.join(', ')}), "sodium" at its pair (x ${m.brackets.sodium.x}); the caption "${SUNCAP}"`,
  m.strips.length===1&&m.strips[0].name==='the Sun'&&has(m,'the Sun')&&has(m,'hydrogen')&&has(m,'sodium')&&m.brackets.hydrogen.drops.length===4&&m.brackets.hydrogen.drops.every((x,i)=>Math.abs(x-m.strips[0].lines[i].x)<=1)&&
  Math.abs(m.brackets.sodium.x-m.strips[0].lines[4].x)<=1&&m.caption===SUNCAP&&(has(m,SUNCAP)||SUNCAP.split(' ').every(w=>m.texts.join(' ').includes(w)))]);

/* ---------- no answer on a stage a check or prediction stands on (brief A2) ---------- */
const NO_ANSWER={
  'emSpectrum:visible':m=>hits(m,/radio|microwave|infrared|ultraviolet|X-ray|gamma/).concat(m.regions.length?['the regions']:[]),
  'emSpectrum:mw':m=>hits(m,/\d\s*(m|cm|nm)\b|0\.122|12\.2/).concat(m.marker&&m.marker.nm?['a wavelength marker']:[]),
  'waves:two':m=>hits(m,/tops? passed|\b[24]\b/).concat(m.waves.some(w=>w.chip)?['a count chip']:[]),
  'photons:packets':m=>hits(m,/\bJ\b|×|−\d|energy/),
  'photons:bars':m=>hits(m,/\d|\bJ\b/),
  'photons:pair':m=>hits(m,/×|^−\d+$|\d\s*J\b/).concat(m.energies.red!=='?'||m.energies.violet!=='?'?['an energy value']:[]),
  'photons:uv-q':m=>hits(m,/×|^−\d+$|\d\s*J\b/).concat(m.energies.uv!=='?'?['an energy value']:[],m.bars?['a chart']:[]),
  'photons:lamps':m=>hits(m,/faded|no change|many|few/).concat(m.patches.uv.faded||m.patches.red.faded?['a faded patch']:[]),
  'flame:na':m=>hits(m,/electron|energy|level|photon|metal|fuel|heat|chlorine gives|because/),
  'scope:ask':m=>hits(m,/\d\.\d nm|line|dark|bright/).concat(m.strips[0].lines.length?['a line']:[],m.strips[0].band?['a band']:[]),
  'levels:up':m=>hits(m,/photon|line|nm/).concat(m.photon?['a photon']:[],m.lineNamed?['a line named']:[]),
  'levels:ask42':m=>hits(m,/line|nm|blue|green|red|violet/).concat(m.electron?['the electron']:[],m.arrows.length?['an arrow']:[],m.lineNamed?['a line named']:[]),
  'levels:e32':m=>hits(m,/line|nm|red|blue|green|violet/).concat(m.lineNamed?['a line named']:[]),
  'levels:e42':m=>hits(m,/line|nm|red|blue|green|violet/).concat(m.lineNamed?['a line named']:[]),
  'levels:ask52':m=>hits(m,/line|nm|red|blue|green|violet/).concat(m.lineNamed?['a line named']:[]),
  'prints:mystery':m=>hits(m,/match|mercury lamp|is mercury|sodium lamp/).concat(m.joins?['the joins']:[],m.strips[4].name!=='mystery lamp'?['the strip named '+m.strips[4].name]:[]),
  'prints:lamp':m=>hits(m,/match|sodium lamp|is sodium|mercury lamp/).concat(m.strips[4].name!=='street lamp'?['the strip named '+m.strips[4].name]:[])};
/* words on every stage: no ellipsis, no raw power-of-ten marker, arithmetic with ×, ÷ and − only (plan section 7) */
const WORDS=t=>/…|\.\.\./.test(t)||/\^/.test(t)||/\d\s*[x*\/]\s*\d|\d\s+-\s+\d/.test(t);
const LAYOUT={};
/* ---------- the reading's two tables, recomputed: each row's f and E from its λ (or its λ and E from its f), the drops from E_n ---------- */
const unsup=s=>s.split('').map(ch=>SUPR[ch]).join('').replace('−','-');
function tableWork(){return TABLE.map(t=>{const nm=/^([\d.]+) nm$/.exec(t.lam);let f,lam;if(nm){lam=+nm[1]*1e-9;f=C/lam}else{const [mm,ee]=t.fs.split(' × 10');f=+mm*Math.pow(10,+unsup(ee));lam=C/f}
  const E=H*f,lamS=nm?t.lam:lam>=1?lam.toPrecision(3)+' m':(lam*100).toPrecision(3)+' cm';return {src:t.src,lam:lamS,f:sci3(f),E:sci3(E),ok:sci3(f)===t.fs&&sci3(E)===t.Es&&lamS===t.lam}})}
function dropWork(){return DROPT.map(d=>{const E=dE(d.n,2),nm=C/(E/H)*1e9;return {n:d.n,E:sci3(E),nm:r1(nm),line:d.nm,ok:sci3(E)===d.Es&&Math.abs(nm-d.nm)<=.5}})}
/* ---------- the reading's bank, glossary, objectives, anticipation guide and worked examples (for chem.js, P3) ---------- */
/* window.GLOSS, window.OBJ and window.ITEMS: the reading's data script, run in a sandbox with an empty window; LESSON.ag likewise */
const vm=require('vm');
const DATA=need(READ,/<script>\nwindow\.U2LESSON="24";\n([\s\S]*?\nwindow\.ITEMS=[\s\S]*?\n\]\);)\n/,'reading: the data script')[1];
const SB={window:{}};vm.runInNewContext(DATA,SB);
const GLOSS=SB.window.GLOSS,OBJ=SB.window.OBJ,ITEMS=SB.window.ITEMS;
const LSRC=need(READ,/\nwindow\.LESSON=(\{[\s\S]*?\n\});\n/,'reading: LESSON')[1];
const LB={window:{}};vm.runInNewContext('window.LESSON='+LSRC,LB);const AG=LB.window.LESSON.ag;
const item=id=>ITEMS.find(i=>i.id===id);
/* the worked examples' answers as the reading's inputs check them (data-ans), by example */
const WE=Object.fromEntries([...READ.matchAll(/<div class="we" id="(we\d)"[\s\S]*?(?=<div class="we" id=|<div data-item=)/g)].map(m=>[m[1],[...m[0].matchAll(/data-ans="([^"]+)"/g)].map(x=>x[1])]));
const WEQ=Object.fromEntries([...READ.matchAll(/<div class="we" id="(we\d)"[^>]*>\s*<p class="weh"><span class="lvl">[^<]+<\/span>([\s\S]*?)<\/p>/g)].map(m=>[m[1],m[2].replace(/<sup>([^<]+)<\/sup>/g,(_,e)=>sup(e)).replace(/<[^>]+>/g,'')]));
/* three figures as the slides print them (a plain number, or m × 10ⁿ), the half rounded up */
function fig3(v){if(v>=0.1&&v<1000){const d=Math.max(0,2-Math.floor(Math.log10(v)));return (Math.round(v*Math.pow(10,d)+1e-9)/Math.pow(10,d)).toFixed(d)}return sci3(v)}
/* the deck's numbers, worked here from C, H, the reading's E_n and its printed values (plan section 10 item 3) */
function deckNums(){const o={};
  /* slide 8: the microwave On your own (we3): 2.45 GHz; the slips f ÷ c and c ÷ 2.45 (GHz not changed to Hz) */
  const fMW=2.45e9;o.mw={right:fig3(C/fMW)+' m',slipFC:fig3(fMW/C)+' m',slipGHz:sci3(C/2.45)+' m',cm:r1(C/fMW*100)};
  /* slide 8: hydrogen's red line and the sodium lamp, f = c ÷ λ */
  o.fRed=sci3(C/656.3e-9);o.fNa=sci3(C/589.0e-9);o.mRed='6.563 × 10'+sup('−7');o.mNa='5.890 × 10'+sup('−7');
  /* slide 10: E = hf from the rounded f; the germicidal On your own (we6) and its slips: f itself, and 254 nm used as meters */
  const r3=v=>+sci3(v).split(' ')[0]*Math.pow(10,Math.floor(Math.log10(Math.abs(v)))+(+sci3(v).split(' ')[0]>=10?1:0));
  const fR=4.57e14,fV=7.31e14,fUV=C/254e-9,fUVr=+(fUV/1e15).toFixed(2)*1e15;
  o.eRed=sci3(H*fR);o.eVio=sci3(H*fV);o.uv={f:sci3(fUV),right:sci3(H*fUVr)+' J',slipF:sci3(fUV)+' J',slipNm:sci3(H*+(C/254/1e6).toFixed(2)*1e6)+' J'};
  o.uvRed=Math.round(H*fUVr/(H*fR)*10)/10;
  /* the warm-up (s-s2): KUT 90.5 MHz; the slip f ÷ c */
  const fK=90.5e6;o.kut={f:sci3(fK),right:fig3(C/fK)+' m',slip:fig3(fK/C)+' m'};
  o.uvKut=(H*fUVr)/(H*9.05e7);
  /* slide 17: the drops from the drop table's rounded energies; λ = c ÷ f in nm; the 5 → 2 you-do's slips (f ÷ c, f itself) */
  o.drops=DROPT.map(d=>{const E=+d.Es.split(' ')[0]*1e-19,f=E/H,fr=+(f/1e14).toFixed(2)*1e14,lam=C/fr;return {n:d.n,E:d.Es,f:sci3(f),lam:sci3(lam),nm:Math.round(lam*1e9),slipFC:sci3(fr/C),line:d.nm,word:d.word}});
  return o}
/* every check of the deck and the source it cuts (brief V2), with its right letter as built (brief B2) */
const CHECKS=[['s06','s-r1','B'],['s06s','s-s1','C'],['s07','s-r3','A'],['s08','we3','C'],['s09','s-r5','B'],['s10','we6','A'],['s11','s-r6','C'],
  ['s14','s-r7','B'],['s15','s-r8','C'],['s16','s-r10','A'],['s17','drop5','B'],['s18','s-r11','C'],['s18s','s-s7','A']];
/* Predict now (slide 4): ag2, ag1, ag4 in that order, answers B, C, A (brief B3) */
const PN=[['s04-q1',1,'B'],['s04-q2',0,'C'],['s04-q3',3,'A']];
module.exports={tableWork,dropWork,C,H,SPEC,SPECR,SALTS,saltOf,E1,En,wl,TABLE,DROPT,FIRE,SKY,UVC,FALSE,BURNER,CORE,STRIP,STRIP_INK,STRIP_KEY,fOf,EofNm,dE,sci3,sup,runs,E_RED,E_BG,E_VIO,E_UV,RED,BG,VIO,UV,NA,tab,
  BADGE,ILL,NOSCALE,WAVECAP,SIMPL,SUNCAP,REGIONS,SOURCES,PK_RED,r1,r2,eq,has,hasRe,hits,lumH,contrast,PANEL24,inPoly,sepA,marksOf,stripLines,
  stoveGeo,fireGeo,emGeo,markerGeo,wavesGeo,lampsGeo,flameGeo,scopeGeo,ladderGeo,printsGeo,srcPartsGeo,dropPartsGeo,barPartsGeo,emPartsGeo,potPartsGeo,STAGES,NO_ANSWER,WORDS,LAYOUT,
  GLOSS,OBJ,ITEMS,AG,item,WE,WEQ,fig3,deckNums,CHECKS,PN};
