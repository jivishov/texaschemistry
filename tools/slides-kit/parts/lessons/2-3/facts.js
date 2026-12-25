// Lesson 2.3: the facts the bench check asserts (scratch-check.js), recomputed here independently of sims-23, from the lesson sheet
// (workshop/lessons/2-3.md, "Data the deck may use" and the hook's game) and the reading itself (unit2/reading-2-3.html): the reading's
// ISO23 (chlorine, magnesium, boron, copper: masses, percents, printed averages) and JAR; the sheet's particle masses, averages, plain
// means, worked products and jar average (parsed from its text and checked against the reading's numbers); the hook's 9 and 3 baskets.
// Worked here: every fraction, average, plain mean, count of 10,000, product, sum and the hook's 27, 12 and 2.25. Also the geometry
// plan section 4 asks of each drawing ("Physical sense"), worked from the coordinates meta() reports (the hoop, the spectrometer, the
// jar, the chart, the mass line, the count discs, the 12 u bar), the visible share of each packed nucleon, the electrons' clear space,
// the packing against 2.2's reading's nucleons() (the reference of 2.2's atom checks), the panel margin with the caption band's notch
// (2.2's PANEL22, copied and extended) and the WCAG contrast formula.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../../../../..');
const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8').replace(/\r\n/g,'\n');/* the readings have CRLF line ends */
const READ=rd('unit2/reading-2-3.html'),READ22=rd('unit2/reading-2-2.html'),SHEET=rd('workshop/lessons/2-3.md');
const need=(src,re,what)=>{const m=re.exec(src);if(!m)throw new Error(what);return m};
const val=s=>new Function('return ('+s+');')();
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

/* ---------- the reading's data ---------- */
const ISO=val(need(READ,/\nconst ISO=U2\.ISO23=(\{[\s\S]*?\n\});\n/,'reading: ISO23')[1]);
const JAR=val(need(READ,/\nconst JAR=(\{[^\n]*\});\n/,'reading: JAR')[1]);
need(READ,/data-tile="17\|Cl\|Chlorine\|35\.45"/,'reading: the opener\'s tile');
const TILE={Z:17,sym:'Cl',name:'Chlorine',mass:'35.45'};
/* the packing of a drawn nucleus: 2.2's reading's nucleons(), read from its source and run here (2.2's atom checks) */
const nucleonsR=new Function(need(READ22,/\n(function nucleons\(p,n,rb\)\{[^\n]*\n[^\n]*\})\n/,'reading 2.2: nucleons()')[1]+'\nreturn nucleons;')();

/* ---------- the lesson sheet's numbers (parsed from its text) ---------- */
const S1=(re,what)=>need(SHEET,re,'lesson sheet: '+what).slice(1);
const [MP,MN,ME]=S1(/proton ([\d.]+) u, neutron ([\d.]+) u, electron ([\d.]+) u/,'particle masses').map(Number);
const ISOS=(name,a)=>S1(new RegExp(name+'-'+a+' ([\\d.]+) u ([\\d.]+)%'),name+'-'+a).map(Number);
const SHEET_ISO={Cl:[ISOS('chlorine',35),ISOS('chlorine',37)],Mg:[ISOS('magnesium',24),ISOS('magnesium',25),ISOS('magnesium',26)],B:[ISOS('boron',10),ISOS('boron',11)],Cu:[ISOS('copper',63),ISOS('copper',65)]};
const SHEET_AVG={Cl:S1(/chlorine-37 [\d.]+ u [\d.]+% \(average ([\d.]+) u; plain mean ([\d.]+) u/,'chlorine averages'),Mg:S1(/magnesium-26 [\d.]+ u [\d.]+% \(products [\d., ]+; average ([\d.]+) u\)/,'magnesium average'),
  B:S1(/boron-11 [\d.]+ u [\d.]+% \(products [\d., ]+; average ([\d.]+) u; plain mean ([\d.]+) u/,'boron averages'),Cu:S1(/copper-65 [\d.]+ u [\d.]+% \(average ([\d.]+) u, standard [\d.]+; plain mean ([\d.]+) u\)/,'copper averages')};
const SHEET_JAR=S1(/chlorine (\d+) and (\d+) of 100 atoms \(jar average from those counts ([\d.]+), printed ([\d.]+) u\)/,'the jar');
const GAME_S=S1(/a player scores only (\d)-point and (\d)-point baskets, (\w+) and (\w+) in one game; (\d+) points in (\d+) baskets is ([\d.]+) points per basket, not the halfway ([\d.]+)/,'the hook\'s game');
const WORDN={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const GAME=[[+GAME_S[0],WORDN[GAME_S[2]]],[+GAME_S[1],WORDN[GAME_S[3]]]];

/* ---------- worked here ---------- */
const EL=['Cl','Cu','Mg','B'];
const frac=i=>i.p/100;
const avgOf=s=>ISO[s].iso.reduce((a,i)=>a+frac(i)*i.m,0);
const meanOf=s=>ISO[s].iso.reduce((a,i)=>a+i.m,0)/ISO[s].iso.length;
const isoName=(s,i)=>ISO[s].name.toLowerCase()+'-'+ISO[s].iso[i].a;
const f2=v=>v.toFixed(2);
const fmtN=v=>v.toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:v%1?2:0});
const pctText=i=>(i.ps||String(i.p))+'%';
const COUNTS=ISO.Cl.iso.map(i=>Math.round(10000*frac(i)));
const JAR_PROD=JAR.Cl.map((n,i)=>n*ISO.Cl.iso[i].m),JAR_SUM=JAR_PROD[0]+JAR_PROD[1],JAR_AVG=JAR_SUM/100;
const GAME_TOTAL=GAME.reduce((a,[v,n])=>a+v*n,0),GAME_N=GAME.reduce((a,[,n])=>a+n,0),GAME_AVG=GAME_TOTAL/GAME_N,GAME_HALF=(GAME[0][0]+GAME[1][0])/2;
const JAR_LINES=[`${JAR.Cl[0]} × ${ISO.Cl.iso[0].m} u = ${fmtN(r2(JAR_PROD[0]))} u`,`${JAR.Cl[1]} × ${ISO.Cl.iso[1].m} u = ${fmtN(r2(JAR_PROD[1]))} u`,
  `${fmtN(r2(JAR_PROD[0]))} u + ${fmtN(r2(JAR_PROD[1]))} u = ${fmtN(r2(JAR_SUM))} u`,`${fmtN(r2(JAR_SUM))} u ÷ 100 atoms = ${f2(JAR_AVG)} u`];
const BADGE='Simulation only.',NOSCALE='Not to scale. A real nucleus is far too small to see.',JARCAP='Not to scale. A real sample has far more atoms.',
  MSCAP='Simplified. The bend is exaggerated, and the real beam is invisible.';

/* ---------- helpers ---------- */
const has=(m,t)=>(m.texts||[]).includes(t);
const hasRe=(m,re)=>(m.texts||[]).some(t=>re.test(t));
const lumH=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest distance of every recorded label and shape to the panel's inner edge (2.2's PANEL22, copied: the panel is the first shape);
   2.3: where a caption band sits in the top right corner (meta cut [x, y]), the panel steps around it, and its border there counts too */
const PANEL23=`window.__panel23=function(id,cut){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{let m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(cut){const nx=cut[0]-2,ny=cut[1]+2;if(b.x1>nx-100000)m=Math.min(m,Math.max(nx-b.x1,b.y0-ny))}if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the visible share of each disc of a packed nucleus, the later ones drawn on top (a 1 px grid) */
function visible(N){return N.map((q,i)=>{let t=0,v=0;for(let dx=-q.r;dx<=q.r;dx++)for(let dy=-q.r;dy<=q.r;dy++){if(dx*dx+dy*dy>q.r*q.r)continue;t++;const x=q.x+dx,y=q.y+dy;
  if(!N.some((o,j)=>j>i&&(x-o.x)**2+(y-o.y)**2<=o.r*o.r))v++}return v/t})}
/* the drawn atom's geometry, worked from its centres: electrons' least clear space to each other and to the nucleus's outer edge */
function atomGaps(A,p,n){const E=A.electrons,ee=[],en=[],dR=30+1.5;const nR=nucleonsR(p,n,A.rb).R;
  E.forEach((a,i)=>{E.forEach((b,j)=>{if(j>i)ee.push(Math.hypot(a[0]-b[0],a[1]-b[1])-2*dR)});en.push(Math.hypot(a[0]-A.x,a[1]-A.y)-nR-1.5-dR)});
  return {ee:ee.length?r1(Math.min(...ee)):null,en:en.length?r1(Math.min(...en)):null,nR:r1(nR)}}
/* the packing the meta reports against the reading's nucleons() (relative positions within 0.6 px; the protons' flags) */
function packing(A,p,n,rb){const R=nucleonsR(p,n,rb).list,M=A.nucleons.map(q=>[q.x-A.x,q.y-A.y,q.p]);const pos=M.length===R.length&&M.every((q,i)=>Math.hypot(q[0]-R[i].x,q[1]-R[i].y)<=.6);
  return {pos,flags:M.map(q=>q[2]),readingFlags:R.map(q=>q.pr?1:0),n:M.length}}
const inside=(b,o,m)=>b.x0>=o.x0+(m||0)-.01&&b.x1<=o.x1-(m||0)+.01&&b.y0>=o.y0+(m||0)-.01&&b.y1<=o.y1-(m||0)+.01;
const box=(x,y,w,h)=>({x0:x,y0:y,x1:x+w,y1:y+h});

/* ---------- geometry (plan section 4, "Physical sense"), from meta() coordinates ---------- */
/* the hoop in front view */
function hoopGeo(H){const out=[],B=H.board,Rt=H.rect,rim=H.rim,net=H.net,ball=H.ball,bc=B.x0+B.w/2,rw=2*rim.rx,bd=2*ball.r;
  out.push([`the rim centered on the board (rim ${r1(rim.cx)}, board ${r1(bc)}; within 2 px) and under the inner rectangle (its center ${r1(Rt.x0+Rt.w/2)})`,Math.abs(rim.cx-bc)<=2&&Math.abs(rim.cx-(Rt.x0+Rt.w/2))<=2]);
  out.push([`the rim's top edge (${r1(rim.top)}) at the inner rectangle's bottom edge (${r1(Rt.y0+Rt.h)}; within 4 px), in front of the board's lower half`,Math.abs(rim.top-(Rt.y0+Rt.h))<=4&&rim.cy>B.y0+B.h/2&&rim.cy<B.y0+B.h]);
  out.push([`the rim ${r2(rw/B.w)} of the board's width (0.2 to 0.35; a real rim is 18 in on a 72 in board)`,rw/B.w>=.2&&rw/B.w<=.35]);
  out.push([`the net hangs from the rim (its top at the rim's center line ${r1(net.y0)}, ${r1(rim.cy)}), inside the rim's width (${net.top.map(r1).join(' to ')} within ${r1(rim.cx-rim.rx)} to ${r1(rim.cx+rim.rx)}) and narrows downward (${r1(net.top[1]-net.top[0])}, ${r1(net.mid[1]-net.mid[0])}, ${r1(net.bottom[1]-net.bottom[0])} px)`,
    Math.abs(net.y0-rim.cy)<=.5&&net.top[0]>=rim.cx-rim.rx-.5&&net.top[1]<=rim.cx+rim.rx+.5&&net.mid[1]-net.mid[0]<net.top[1]-net.top[0]&&net.bottom[1]-net.bottom[0]<net.mid[1]-net.mid[0]&&net.y1>net.y0]);
  out.push([`the rim ${r2(rw/bd)} times the ball's diameter (1.6 to 2.2; a real one is 1.9), the ball ${bd} px (90 or more)`,rw/bd>=1.6&&rw/bd<=2.2&&bd>=90]);
  const clear=(rim.top-rim.lw/2)-(ball.cy+ball.r);
  out.push([`the ball above the rim and centered over it (${r1(ball.cx)}), clear of the rim and the net by ${r1(clear)} px`,clear>0&&Math.abs(ball.cx-rim.cx)<=1&&ball.cy+ball.r<net.y0]);
  return out}
/* the spectrometer's paths: a path is straight to the magnet's entry E, a circular arc about C of radius r inside the magnet, straight
   from the exit X along dir to the hit H on the detector's face */
function pathY(P,x,yb){if(x<=P.E[0])return yb;if(x<=P.X[0]){const dx=x-P.C[0],s=Math.sign(P.E[1]-P.C[1]);return P.C[1]+s*Math.sqrt(Math.max(0,P.r*P.r-dx*dx))}return P.X[1]+(x-P.X[0])*P.dir[1]/P.dir[0]}
function onPath(P,q,yb){return Math.abs(pathY(P,q[0],yb)-q[1])}
function specGeo(m){const out=[],[a,b]=m.paths,M=m.magnet,D=m.detector,yb=m.beamY;
  out.push([`both paths enter the magnet at the same point (${a.E.join(', ')} and ${b.E.join(', ')}) at its edge (${M.x0}) in the same direction (along the beam: each center straight below the entry, at its radius)`,
    eq(a.E,b.E)&&Math.abs(a.E[0]-M.x0)<=.5&&Math.abs(a.E[1]-yb)<=.5&&[a,b].every(P=>Math.abs(P.C[0]-P.E[0])<=.5&&Math.abs(Math.abs(P.C[1]-P.E[1])-P.r)<=.5)]);
  const r35=m.paths.find(P=>P.a===35),r37=m.paths.find(P=>P.a===37);
  out.push([`the lighter isotope bends more: chlorine-35's radius ${r35.r} px, chlorine-37's ${r37.r} px`,r35.r<r37.r]);
  out.push([`each arc inside the magnet region (${M.x0} to ${M.x1}, ${M.y0} to ${M.y1}): arcs ${m.paths.map(P=>P.arcBox.map(r1).join(',')).join(' and ')}`,m.paths.every(P=>P.arcBox[0]>=M.x0-.5&&P.arcBox[2]<=M.x1+.5&&P.arcBox[1]>=M.y0&&P.arcBox[3]<=M.y1&&Math.abs(P.X[0]-M.x1)<=.5)]);
  const tang=m.paths.map(P=>{const nx=P.X[0]-P.C[0],ny=P.X[1]-P.C[1],t=[-ny,nx],L=Math.hypot(...t),c=Math.abs((t[0]*P.dir[0]+t[1]*P.dir[1])/L/Math.hypot(...P.dir));return {onC:Math.abs(Math.hypot(nx,ny)-P.r),deg:Math.acos(Math.min(1,c))*180/Math.PI}});
  out.push([`each path leaves the magnet along its arc's tangent (${tang.map(t=>r2(t.deg)+'°').join(', ')}; within 1°), from a point on its circle (off by ${tang.map(t=>r2(t.onC)).join(', ')} px)`,tang.every(t=>t.deg<=1&&t.onC<=.6)]);
  const off=m.paths.map(P=>Math.max(...P.samples.map(q=>onPath(P,q,yb))));
  out.push([`each path straight before the magnet (y ${yb}), an arc inside it and straight after it: every drawn sample on its path (worst ${off.map(r2).join(', ')} px; within 0.6)`,off.every(v=>v<=.6)&&m.paths.every(P=>P.samples.filter(q=>q[0]<=M.x0).every(q=>Math.abs(q[1]-yb)<=.5))]);
  let cross=0;for(let x=a.E[0]+1;x<=D.face;x+=2){if(pathY(r35,x,yb)-pathY(r37,x,yb)<=0)cross++}
  out.push([`the two paths do not meet after they split (chlorine-35's below chlorine-37's at every x from ${a.E[0]+1} to the detector, ${cross} meetings)`,cross===0]);
  const hole=m.chamber.hole,slits=m.plates.map(P=>P.slit);
  out.push([`the beam leaves the chamber through its hole (${hole.join(' to ')}) and passes each plate inside its slit (${slits.map(s=>s.join(' to ')).join('; ')}) at y ${yb}, starting inside the chamber (${m.start.join(', ')})`,
    yb-6>=hole[0]&&yb+6<=hole[1]&&slits.every(s=>yb-6>=s[0]&&yb+6<=s[1])&&m.start[0]>m.chamber.x0&&m.start[0]<m.chamber.x1&&m.start[1]>m.chamber.y0&&m.start[1]<m.chamber.y1]);
  out.push([`both paths end on the detector's face (x ${D.face}; hits ${m.paths.map(P=>P.H.map(r1).join(', ')).join(' and ')}, the face ${D.y0} to ${D.y1}), never crossing its ends; the spots ${r1(m.spotGap)} px apart (80 or more)`,
    m.paths.every(P=>Math.abs(P.H[0]-D.face)<=.5&&P.H[1]>=D.y0+20&&P.H[1]<=D.y1-20&&Math.abs(pathY(P,D.face,yb)-P.H[1])<=.6)&&m.spotGap>=80&&Math.abs(Math.abs(a.H[1]-b.H[1])-m.spotGap)<=.5]);
  out.push([`positive ions run from the "+" plate (${m.plates[0].x0}) toward the "−" plate (${m.plates[1].x0}): the beam goes left to right from the chamber`,
    m.plates[0].sign==='+'&&m.plates[1].sign==='−'&&m.plates[0].x1<m.plates[1].x0&&m.start[0]<m.plates[0].x0&&m.plates[1].x1<M.x0&&M.x1<D.face]);
  out.push([`the magnet, the plates, the chamber and the detector apart (no part drawn over another)`,m.chamber.x1<m.plates[0].x0&&m.plates[1].x1<M.x0&&M.x1<D.x0]);
  return out}
/* a rounded rectangle's signed distance (negative inside) */
function sdRR(px,py,b){const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,hx=(b.x1-b.x0)/2-b.rc,hy=(b.y1-b.y0)/2-b.rc,qx=Math.abs(px-cx)-hx,qy=Math.abs(py-cy)-hy;
  return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-b.rc}
/* the jar's outline sampled from its commands (M, L, Q, A) */
function jarPoly(cmds){const P=[];let cur=null;const add=(x,y)=>{P.push([x,y]);cur=[x,y]};
  cmds.forEach(([k,...a])=>{if(k==='M')add(a[0],a[1]);else if(k==='L'){const [x0,y0]=cur,n=Math.max(1,Math.ceil(Math.hypot(a[0]-x0,a[1]-y0)/3));for(let i=1;i<=n;i++)add(x0+(a[0]-x0)*i/n,y0+(a[1]-y0)*i/n)}
    else if(k==='Q'){const [x0,y0]=cur;for(let i=1;i<=40;i++){const t=i/40,u=1-t;add(u*u*x0+2*u*t*a[0]+t*t*a[2],u*u*y0+2*u*t*a[1]+t*t*a[3])}}
    else{const [cx,cy,r,a0,a1]=a;for(let i=1;i<=30;i++){const t=a0+(a1-a0)*i/30;add(cx+r*Math.cos(t),cy+r*Math.sin(t))}}});return P}
function jarGeo(m,label){const J=m.jar,out=[],P=jarPoly(J.outline),R=m.discR,I=J.interior;
  const first=P[0],last=P[P.length-1],gaps=P.slice(1).map((q,i)=>Math.hypot(q[0]-P[i][0],q[1]-P[i][1]));
  out.push([`${label}: the jar's walls closed but at the mouth: one outline from the left lip (${first.map(r1).join(', ')}) down, round the bottom and up to the right lip (${last.map(r1).join(', ')}), no break wider than 6 px (widest ${r1(Math.max(...gaps))}), the only opening the mouth at the top (${J.mouth.join(' to ')})`,
    Math.abs(first[1]-J.yTop)<=.5&&Math.abs(last[1]-J.yTop)<=.5&&first[0]<J.mouth[0]&&last[0]>J.mouth[1]&&Math.max(...gaps)<=6&&P.every(q=>q[1]>=J.yTop-.5)&&Math.max(...P.map(q=>q[1]))>=J.yBot-.5]);
  /* every disc inside the walls: 4 px clear of the outline's inner edge (the 3 px wall), inside the interior's rounded box, below the neck */
  const dmin=m.discs.map(d=>Math.min(...P.map(q=>Math.hypot(q[0]-d[0],q[1]-d[1])))-J.wall/2-R),inb=m.discs.map(d=>-sdRR(d[0],d[1],I)-R);
  out.push([`${label}: every disc (${R} px radius) inside the jar's inner walls with 4 px clear (least ${r1(Math.min(...dmin))} px to the wall's inner edge; ${r1(Math.min(...inb))} px inside the body), below the mouth and the neck (highest disc top ${r1(Math.min(...m.discs.map(d=>d[1]-R)))}; the neck's foot ${J.yNeck})`,
    Math.min(...dmin)>=4-.15&&Math.min(...inb)>=4-.15&&m.discs.every(d=>d[1]-R>J.yNeck)]);
  return out}
function noOverlap(ds,R){let worst=Infinity;for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++)worst=Math.min(worst,Math.hypot(ds[i][0]-ds[j][0],ds[i][1]-ds[j][1])-2*R);return r1(worst)}

/* ---------- per-stage facts (plan section 4 and brief A2) ---------- */
const N=(m,k)=>(m&&m[k]);
const STAGES=[];
const S=(sim,stage,fn)=>STAGES.push([sim,stage,fn]);
const baskRows=m=>m.rows.map(r=>[r.label,r.balls,r.each,r.ballD]);
const ROWS=GAME.map(([v,n])=>[v+'-point baskets: '+n,n,v,60]);
S('baskets','start',m=>[`baskets start: the hoop and the chips "2-point basket" and "3-point basket", no tally, total, average or number line`,eq(m.shown,['2-point basket','3-point basket'])&&!m.rows.length&&m.total==null&&m.avg==null&&m.line==null&&!m.numberLine,m.shown]);
S('baskets','tally',m=>[`baskets tally: the rows ${ROWS.map(r=>'"'+r[0]+'" ('+r[1]+' balls of '+r[2]+', 60 px)').join(' and ')}, no total`,eq(baskRows(m),ROWS)&&m.total==null&&m.avg==null&&!m.numberLine,baskRows(m)]);
S('baskets','avg',m=>{const L=m.numberLine,xv=v=>L.x0+(v-L.from)*(L.x1-L.x0)/(L.to-L.from);
  return [`baskets avg: ${GAME_TOTAL} points in ${GAME_N} baskets = ${GAME_AVG} (worked here from the sheet's 9 and 3), halfway ${GAME_HALF}; the line "${m.line}"; the number line ${L.from} to ${L.to}, ticks every 0.25, the pointer at ${GAME_AVG} (x ${r1(L.pointerX)}, worked ${r1(xv(GAME_AVG))}) and the halfway mark at ${GAME_HALF} (x ${r1(L.halfX)}; within 1 px)`,
    m.total===GAME_TOTAL&&m.baskets===GAME_N&&m.avg===GAME_AVG&&m.half===GAME_HALF&&GAME_TOTAL===+GAME_S[4]&&GAME_N===+GAME_S[5]&&GAME_AVG===+GAME_S[6]&&GAME_HALF===+GAME_S[7]&&m.line===`${GAME_TOTAL} points ÷ ${GAME_N} baskets = ${GAME_AVG}`&&
    eq(L.ticks,['2','2.25','2.5','2.75','3'])&&Math.abs(L.pointerX-xv(GAME_AVG))<=1&&Math.abs(L.halfX-xv(GAME_HALF))<=1&&has(m,'27 points')&&has(m,'12 baskets')&&has(m,'halfway: 2.5')&&L.avgLines.join(' ')==='average: '+GAME_AVG+' points per basket'&&L.avgLines.every(t=>has(m,t)),m.numberLine]});
S('tile','tile',m=>[`tile tile: chlorine's tile ${m.tile.w} × ${m.tile.h} px (300 or more): "${m.tile.Z}" (--e), "${m.tile.sym}" at ${m.tile.px.sym} px (120 or more), "${m.tile.name}", "${m.tile.mass}" (the reading's tile); no count disc`,
  m.tile.Z===TILE.Z&&m.tile.sym===TILE.sym&&m.tile.name===TILE.name&&m.tile.mass===TILE.mass&&TILE.mass===ISO.Cl.avg&&m.tile.w>=300&&m.tile.h>=300&&m.tile.px.sym>=120&&!m.discs.length,m.tile]);
S('tile','parts',m=>{const W=ISO.Cl.iso.map(i=>({p:TILE.Z,n:i.a-TILE.Z,A:i.a}));
  return [`tile parts: two count discs, chlorine-35 and chlorine-37: ${W.map(w=>w.p+' protons and '+w.n+' neutrons (A '+w.A+')').join('; ')}; the --cat part of each in the proportion of the counts (${m.discs.map(d=>r1(d.catDeg)+'°').join(', ')}; worked ${W.map(w=>r1(360*w.p/w.A)+'°').join(', ')}); the chips; the caption`,
    m.discs.length===2&&m.discs.every((d,i)=>d.p===W[i].p&&d.n===W[i].n&&d.A===W[i].A&&d.p+d.n===d.A&&Math.abs(d.catDeg-360*W[i].p/W[i].A)<=.2&&d.name===isoName('Cl',i)&&eq(d.chips,[W[i].p+' protons',W[i].n+' neutrons'])&&2*d.r>=60)&&m.caption===NOSCALE,m.discs]});
const amuCommon=m=>{const A=m.atom,b=m.bar,nucX=A.nucleons.map(q=>q.x),nw=Math.max(...nucX)-Math.min(...nucX)+2*A.rb;
  return {ok:m.p===6&&m.n===6&&m.e===6&&b.segments===12&&Math.abs(b.w-m.atomW)<=4&&Math.abs(b.x0-(A.x-A.Rc))<=4&&Math.abs(b.x1-(A.x+A.Rc))<=4&&b.y0>A.y+A.Rc&&Math.abs(b.segW-60)/60>.15&&nw<.6*b.w&&b.bracket[1]-b.bracket[0]>=b.segW-1&&Math.abs(b.bracket[1]-b.x1)<=1&&
    has(m,'the whole carbon-12 atom: exactly 12 u')&&has(m,"1 u: one twelfth of the atom's mass")&&has(m,'nucleus (drawn far too large)')&&m.caption===NOSCALE,nw}};
S('amu','c12',m=>{const c=amuCommon(m);return [`amu c12: carbon-12 (6 protons, 6 neutrons, 6 electrons); the bar of 12 equal segments as wide as the atom (${m.bar.w} and ${m.atomW} px; within 4 px), under it; no segment lines up with a nucleon (a segment ${m.bar.segW} px against a nucleon's 60 px; the nucleus spans ${r1(c.nw)} px of the bar's ${m.bar.w}); the bracket over one segment; the labels and the caption; no particle row`,c.ok&&!m.parts.length,m.bar]});
S('amu','parts',m=>{const c=amuCommon(m),want=[['proton','about 1 u',MP],['neutron','about 1 u',MN],['electron','almost 0 u',ME]];
  return [`amu parts: the three particles, each a disc then a chip: proton "about 1 u" (${MP} u, within 1%), neutron "about 1 u" (${MN} u), electron "almost 0 u" (${ME} u); the discs 60 px; the bar as on c12`,
    c.ok&&m.parts.length===3&&m.parts.every((q,i)=>q.name===want[i][0]&&q.chip===want[i][1]&&Math.abs(q.mass-want[i][2])<1e-9&&q.disc[2]===30)&&Math.abs(MP-1)<.01&&Math.abs(MN-1)<.01&&ME<.001,m.parts]});
const MS_CAP=m=>m.badge===BADGE&&m.caption===MSCAP&&has(m,BADGE)&&has(m,MSCAP);
S('massSpec','parts',m=>[`massSpec parts: the instrument at rest: no beam, no path, no ions, no spot, no path label, no count; the badge and the caption`,!m.beamShown&&!m.paths.length&&!m.ions.length&&!m.spots.length&&!m.pathLabels.length&&m.counts==null&&MS_CAP(m)&&!hasRe(m,/bends (more|less)|chlorine-3[57]/)]);
S('massSpec','beam',m=>[`massSpec beam: two paths (radii ${m.paths.map(P=>P.r).join(' and ')}), two spots, the labels "chlorine-35 bends more" and "chlorine-37 bends less", no count; the badge and the caption`,m.beamShown&&m.paths.length===2&&m.spots.length===2&&eq(m.pathLabels,['chlorine-35 bends more','chlorine-37 bends less'])&&has(m,'chlorine-35 bends more')&&has(m,'chlorine-37 bends less')&&m.counts==null&&!hasRe(m,/counted/)&&MS_CAP(m)]);
S('massSpec','count',m=>[`massSpec count: the counts of 10,000 ions worked here (${COUNTS.join(' and ')}): the chips "${fmtN(COUNTS[0])} chlorine-35", "${fmtN(COUNTS[1])} chlorine-37" and "10,000 ions counted"; the paths and their labels kept; the badge and the caption`,
  m.counts&&m.counts['chlorine-35']===COUNTS[0]&&m.counts['chlorine-37']===COUNTS[1]&&m.counts.total===10000&&COUNTS[0]+COUNTS[1]===10000&&has(m,fmtN(COUNTS[0])+' chlorine-35')&&has(m,fmtN(COUNTS[1])+' chlorine-37')&&has(m,'10,000 ions counted')&&m.paths.length===2&&m.pathLabels.length===2&&MS_CAP(m),m.counts]);
const SPEC={cl:'Cl',cu:'Cu',mg:'Mg',b:'B'};
for(const st of ['cl','cu','cl-avg','mg','mg-avg','b','b-avg']){const s=SPEC[st.replace('-avg','')],withAvg=st.endsWith('-avg');
  S('spectrum',st,m=>{const A=m.axis,xm=v=>A.x0+(v-A.u0)*A.pxu,I=ISO[s].iso,ms=I.map(i=>i.m),av=avgOf(s);
    const bars=m.bars.map((b,i)=>({dx:Math.abs(b.cx-xm(I[i].m)),dh:Math.abs(b.h-I[i].p/100*A.H),dt:Math.abs(b.top-(A.ya-b.h)),w:b.w,ok:b.name===isoName(s,i)&&b.pct===pctText(I[i])&&b.mass===f2(I[i].m)+' u'}));
    const apart=m.bars.slice(1).every((b,i)=>b.cx-b.w/2-(m.bars[i].cx+m.bars[i].w/2)>=12);
    const okA=withAvg?m.avg&&Math.abs(m.avg.x-xm(av))<=1&&m.avg.label==='average '+f2(av)+' u'&&has(m,m.avg.label)&&f2(av)===ISO[s].avg:m.avg==null&&!hasRe(m,/average/);
    return [`spectrum ${st}: ${ISO[s].name.toLowerCase()}'s ${I.length} bars at their masses (off by ${bars.map(b=>r2(b.dx)).join(', ')} px) and heights (off by ${bars.map(b=>r2(b.dh)).join(', ')} px; within 1 px), ${bars.map(b=>b.w).join(', ')} px wide (60 or more) and ${apart?'apart':'touching'}; the axis ${r2(A.u0)} to ${r2(A.u1)} u (0.5 u past the masses), ticks every 1 u, 0 to 100%; the names, masses and percents; ${withAvg?'the average pointer at '+f2(av)+' u (x '+r1(m.avg&&m.avg.x)+', worked '+r1(xm(av))+'; the reading prints '+ISO[s].avg+')':'no average'}`,
      m.el===s&&m.bars.length===I.length&&bars.every(b=>b.dx<=1&&b.dh<=1&&b.dt<=1&&b.w>=60&&b.ok)&&apart&&Math.abs(A.u0-(Math.min(...ms)-.5))<=1e-6&&Math.abs(A.u1-(Math.max(...ms)+.5))<=1e-6&&okA&&has(m,'mass (u)')&&has(m,'abundance (%)')&&['0','20','40','60','80','100'].every(t=>has(m,t)),{bars,avg:m.avg}]})}
for(const st of ['jar','sort','avg'])S('isoJar',st,m=>{const ring=m.discs.filter(d=>d[2]).length;
  return [`isoJar ${st}: the same 100 discs, ${100-ring} plain and ${ring} ringed (the reading's JAR ${JAR.Cl.join(' and ')}), counts ${m.counts['chlorine-35']} and ${m.counts['chlorine-37']}; ${st==='jar'?'mixed':'sorted: the chlorine-35 fill the grid first, the chlorine-37 the last rows'}; the key and its chips; the caption; ${st==='avg'?'the four lines worked here: '+JAR_LINES.join(' | '):'no average'}`,
    m.discs.length===100&&ring===JAR.Cl[1]&&m.counts['chlorine-35']===JAR.Cl[0]&&m.counts['chlorine-37']===JAR.Cl[1]&&eq(JAR.Cl,SHEET_JAR.slice(0,2).map(Number))&&
    (st==='jar'?m.discs.slice(0,76).some(d=>d[2]):m.discs.map(d=>[d[1],d[0],d[2]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).every((d,i)=>d[2]===(i>=76?1:0)))&&
    eq(m.key.map(k=>[k.name,k.ring,k.chip]),[['chlorine-35',false,'76 chlorine-35'],['chlorine-37',true,'24 chlorine-37']])&&m.caption===JARCAP&&has(m,JARCAP)&&
    (st==='avg'?eq(m.lines,JAR_LINES)&&JAR_LINES.every(t=>m.texts.join('').includes(t))&&Math.abs(m.avg-JAR_AVG)<.005&&r2(JAR_AVG)===+SHEET_JAR[3]&&Math.abs(JAR_AVG-+SHEET_JAR[2])<.0005:m.lines==null),{counts:m.counts,lines:m.lines}]});
const ML={'cl-avg':'Cl','cu-q':'Cu',cu:'Cu',sum:'Cl'};
for(const st of Object.keys(ML)){const s=ML[st];
  S('massLine',st,m=>{const A=m.axis,xm=v=>A.x0+(v-A.u0)*A.pxu,I=ISO[s].iso,av=avgOf(s),mn=meanOf(s);
    const dots=m.dots.map((d,i)=>({dx:Math.abs(d.cx-xm(I[i].m)),k:d.area/I[i].p,d:d.d,on:d.cy+d.r<=A.ya+.5&&d.cy+d.r>=A.ya-4}));const k0=dots[0].k,big=Math.max(...m.dots.map(d=>d.d));
    const sides=m.mean&&m.avg?(m.mean.labelBox[1]<A.ya&&m.avg.labelBox[0]>A.ya)||(m.mean.labelBox[0]>A.ya&&m.avg.labelBox[1]<A.ya):null;
    const marks=st==='cu-q'?m.mean==null&&m.avg==null&&m.q===true&&has(m,'average = ?')&&!hasRe(m,/plain mean|average atomic|63\.55|63\.93/):
      m.mean&&m.avg&&Math.abs(m.mean.x-xm(mn))<=1&&Math.abs(m.avg.x-xm(av))<=1&&m.mean.label==='plain mean '+f2(mn)+' u'&&m.avg.label==='average atomic mass '+f2(av)+' u'&&has(m,m.mean.label)&&has(m,m.avg.label)&&sides&&!has(m,'average = ?');
    const co=st==='sum'?eq(m.callouts.map(c=>[c.label,c.chip]),[['isotopic masses','read from the mass spectrum'],['each mass × its fraction, then add','a weighted average'],[f2(av)+' u','a decimal that describes the mix']]):!m.callouts||!m.callouts.length;
    return [`massLine ${st}: ${ISO[s].name.toLowerCase()}'s dots at their masses (off by ${dots.map(d=>r2(d.dx)).join(', ')} px; within 1), sitting on the axis, their areas in proportion to the abundance (area per percent ${dots.map(d=>r1(d.k)).join(', ')}; within 2%), the larger ${big} px, the smaller ${Math.min(...m.dots.map(d=>d.d))} px (60 or more); ${st==='cu-q'?'"average = ?" and no marker':'the plain mean at '+f2(mn)+' u and the average at '+f2(av)+' u (within 1 px), their labels on opposite sides of the axis'}${st==='sum'?'; the three callouts':''}`,
      m.el===s&&m.dots.length===I.length&&dots.every(d=>d.dx<=1&&Math.abs(d.k-k0)/k0<=.02&&d.on&&d.d>=60)&&Math.abs(big-120)<=.5&&m.dots.every((d,i)=>d.name===isoName(s,i)&&has(m,f2(I[i].m)+' u')&&has(m,pctText(I[i])))&&marks&&co,{dots,mean:m.mean,avg:m.avg}]})}

/* ---------- no answer on a stage a check or prediction stands on (brief A3) ---------- */
const hits=(m,re)=>(m.texts||[]).filter(t=>re.test(t));
const NO_ANSWER={
  'baskets:start':m=>hits(m,/27|12 baskets|2\.25|2\.5|average|halfway|points per/).concat(m.numberLine?['the number line']:[]),
  'baskets:tally':m=>hits(m,/27|12 baskets|2\.25|2\.5|average|halfway|points per|total/).concat(m.numberLine?['the number line']:[],m.line?['the line']:[]),
  'tile:tile':m=>hits(m,/average|weight|abundance|%|isotope|neutron/).concat(m.discs.length?['count discs']:[]),
  'massSpec:parts':m=>hits(m,/bends (more|less)|chlorine|counted/).concat(m.beamShown?['the beam']:[],m.paths.length?['paths']:[],m.spots.length?['spots']:[]),
  'spectrum:cl':m=>hits(m,/average|35\.45|35\.97/).concat(m.avg?['the pointer']:[]),
  'spectrum:cu':m=>hits(m,/average|63\.55|63\.93/).concat(m.avg?['the pointer']:[]),
  'spectrum:mg':m=>hits(m,/average|24\.31/).concat(m.avg?['the pointer']:[]),
  'spectrum:b':m=>hits(m,/average|10\.81|10\.51/).concat(m.avg?['the pointer']:[]),
  'isoJar:jar':m=>hits(m,/average|35\.45|2,657|887|3,544|×|÷/).concat(m.lines?['the lines']:[]),
  'isoJar:sort':m=>hits(m,/average|35\.45|2,657|887|3,544|×|÷/).concat(m.lines?['the lines']:[]),
  'massLine:cu-q':m=>hits(m,/63\.55|63\.93|plain mean|average atomic/).concat(m.avg?['the average marker']:[],m.mean?['the plain-mean marker']:[])};
/* words on every stage: no ellipsis, never "Cl-35", arithmetic with ×, ÷ and − (plan section 7) */
const WORDS=t=>/…|\.\.\./.test(t)||/\b(Cl|Cu|Mg|B)-\d/.test(t)||(/=/.test(t)&&/\d\s*[x*\/]\s*\d|\d\s+-\s+\d/.test(t));

/* ---------- the labels' places, in every room a stage is shown in (review 01-bench: fixes 1 to 4) ---------- */
/* boxes as [x0, y0, x1, y1]: the clear space between two (negative where they overlap) and their horizontal clear space alone */
const sepA=(a,b)=>Math.max(a[0]-b[2],b[0]-a[2],a[1]-b[3],b[1]-a[3]);
const xgap=(a,b)=>Math.max(a[0]-b[2],b[0]-a[2]);
const LAYOUT={
  /* fix 2: the hook's two labels side by side at one height, sharing no horizontal extent, neither over the other's mark */
  'baskets:avg':m=>{const L=m.numberLine;if(!L)return [['the number line and its labels',false]];const A=L.avgBox,H=L.halfBox,ay=L.y;
    return [[`"${L.avgLines.join(' ')}" (${L.avgLines.length} lines) and "halfway: ${GAME_HALF}" side by side above the number line (both under ${ay}; their tops ${A[1]} and ${H[1]}), sharing no horizontal extent (${A[0]} to ${A[2]} and ${H[0]} to ${H[2]}: ${r1(xgap(A,H))} px apart; 24 or more)`,
        A[3]<ay&&H[3]<ay&&Math.abs(A[1]-H[1])<=1&&xgap(A,H)>=24&&L.avgLines.join(' ')===`average: ${GAME_AVG} points per basket`,{A,H}],
      [`neither label crosses the other's mark: the halfway mark (x ${L.halfX}) ${r1(Math.min(Math.abs(L.halfX-A[0]),Math.abs(L.halfX-A[2])))} px outside the average's label, the pointer (x ${L.pointerX}) ${r1(Math.min(Math.abs(L.pointerX-H[0]),Math.abs(L.pointerX-H[2])))} px outside "halfway" (16 or more)`,
        (L.halfX<A[0]-16||L.halfX>A[2]+16)&&(L.pointerX<H[0]-16||L.pointerX>H[2]+16)],
      [`each label at its own mark: the pointer (x ${L.pointerX}, from ${L.pointer[0]}) under the average's label (${A[0]} to ${A[2]}, its foot ${A[3]}; 8 px or less above the pointer), the halfway mark's top (${L.mark[0]}) level with "halfway" (${H[1]} to ${H[3]}), the label ${r1(H[0]-L.halfX)} px right of its mark (8 to 24)`,
        L.pointerX>A[0]&&L.pointerX<A[2]&&L.pointer[0]>=A[3]&&L.pointer[0]-A[3]<=8&&L.mark[0]>=H[1]&&L.mark[0]<=H[3]&&H[0]-L.halfX>=8&&H[0]-L.halfX<=24],
      [`no tick label hidden or crossed by a pointer: the ${L.tickBoxes.length} tick labels under the line (tops ${L.tickBoxes.map(t=>t[1]).join(', ')}), both marks above it (the pointer ${L.pointer.join(' to ')}, the halfway mark ${L.mark.join(' to ')}), each tick label 16 px or more from both labels`,
        L.tickBoxes.length===5&&L.tickBoxes.every(t=>t[1]>ay&&sepA(t,A)>=16&&sepA(t,H)>=16)&&L.pointer[1]<=ay&&L.mark[1]<=ay]]},
  /* fix 3 and 4: the mass line's labels 24 px apart between items; copper's question at the panel's top left, outside the axis */
  ...Object.fromEntries(['cl-avg','cu-q','cu','sum'].map(st=>['massLine:'+st,m=>{const Lb=m.labels||[];let g=Infinity,w=null;
    for(let i=0;i<Lb.length;i++)for(let j=i+1;j<Lb.length;j++)if(Lb[i].item!==Lb[j].item){const s=sepA(Lb[i].box,Lb[j].box);if(s<g){g=s;w=Lb[i].item+' and '+Lb[j].item}}
    const rows=[[`every label 24 px or more from each label of another item (${Lb.length} labels; least ${r1(g)} px, ${w})`,Lb.length>=9&&g>=24,{g,w}]];
    if(st==='cu-q'){const q=m.qBox,A=m.axis,others=Lb.filter(l=>l.item!=='the question').map(l=>l.box);
      rows.push([`"average = ?" at the panel's top left (${q.join(', ')}; left of and above every other label), outside the axis's span (the axis ${A.x0} to ${A.x1}: ${r1(A.x0-q[2])} px clear; 16 or more), so its place names no value`,
        !!q&&q[2]<=A.x0-16&&others.every(b=>q[0]<=b[0]+.5&&q[3]<=b[1])])}
    return rows}])),
  /* fix 1: the spectrum's average above the axis, inside the plot */
  ...Object.fromEntries(['cl-avg','mg-avg','b-avg'].map(st=>['spectrum:'+st,m=>{const a=m.avg,A=m.axis;if(!a)return [['the average',false]];const L=a.labelBox;
    const bars=m.bars.map(b=>[b.cx-b.w/2,b.top,b.cx+b.w/2,A.ya]),pcts=m.bars.map(b=>b.pctBox);
    const gB=Math.min(...bars.map(b=>sepA(L,b))),gP=Math.min(...pcts.map(p=>sepA(L,p))),gT=Math.min(...m.titles.map(t=>sepA(L,t))),ac=Math.min(...m.bars.map(b=>Math.abs(a.x-b.cx)-b.w/2-12));
    return [[`the average's arrow above the axis inside the plot (x ${a.x} within ${A.x0} to ${A.x1}), its tip on the axis (${a.tip}; the axis ${A.ya}), ${a.len} px long (100 or more), crossing no bar (its 24 px head ${r1(ac)} px clear of the nearest; 8 or more)`,
        Math.abs(a.tip-A.ya)<=3&&a.len>=100&&a.top<A.ya-100+.5&&a.top>=A.yt-18&&a.x>A.x0&&a.x<A.x1&&ac>=8],
      [`"${a.label}" beside the arrow's top (the top ${a.top} within the label's ${L[1]} to ${L[3]}, the label ${a.side} of the arrow by ${r1(a.side==='right'?L[0]-a.x:a.x-L[2])} px), above the axis inside the plot, clear of every bar by ${r1(gB)} px, every percent by ${r1(gP)} px and the axis titles by ${r1(gT)} px (16 or more)`,
        L[3]<A.ya&&L[1]<=a.top&&L[3]>=a.top&&L[0]>=A.x0&&L[2]<=A.x1&&L[1]>=A.yt-18&&(a.side==='right'?L[0]-a.x:a.x-L[2])>=14&&(a.side==='right'?L[0]-a.x:a.x-L[2])<=24&&gB>=16&&gP>=16&&gT>=16],
      [`"${a.label}" stands in no column with a percent (where their columns meet, 48 px or more apart in height: ${pcts.map(p=>xgap(L,p)>=16?'apart':r1(Math.max(L[1]-p[3],p[1]-L[3]))+' px').join(', ')})`,
        pcts.every(p=>xgap(L,p)>=16||Math.max(L[1]-p[3],p[1]-L[3])>=48)]]}]))};

/* ---------- the deck's sources (chem.js, brief 01 V2): the reading's item bank, anticipation guide, glossary, objectives and worked
   examples, read from its source; the worked numbers recomputed here ---------- */
const ITEMS=[].concat(...[...READ.matchAll(/\nwindow\.ITEMS=\(window\.ITEMS\|\|\[\]\)\.concat\((\[[\s\S]*?\n ?\])\);\n/g)].map(m=>val(m[1]))).filter(i=>/^m-/.test(i.id));
if(ITEMS.length!==17)throw new Error('reading: the 2.3 items ('+ITEMS.length+')');
const item=id=>{const it=ITEMS.find(i=>i.id===id);if(!it)throw new Error('no item '+id);return it};
const AG=val(need(READ,/\n ag:(\[\[[\s\S]*?\]\]),\n init\(/,'reading: LESSON.ag')[1]);
const GLOSS={};for(const m of READ.matchAll(/\nwindow\.GLOSS=Object\.assign\(window\.GLOSS\|\|\{\},(\{[\s\S]*?\n\})\);/g))Object.assign(GLOSS,val(m[1]));
const OBJ=val(need(READ,/\nwindow\.OBJ=Object\.assign\(window\.OBJ\|\|\{\},(\{[\s\S]*?\n\})\);/,'reading: OBJ')[1]);
const WE=[1,2,3].map(k=>need(READ,new RegExp('<div class="we" id="we'+k+'"[^>]*>\\s*<p class="weh">([\\s\\S]*?)</p>'),'reading: we'+k)[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim());
const WE3X=need(READ,/<p class="wex" hidden>([\s\S]*?)<\/p>/,'reading: we3 answer')[1].replace(/<[^>]+>/g,'');
/* the worked rows: fractions to 4 places (as the reading prints 0.7576, 0.1000, 0.199), products to 4, sums to 4, averages to 2 */
const fr4=s=>ISO[s].iso.map(i=>(i.p/100).toFixed(String(i.p).includes('.')&&String(i.ps||i.p).split('.')[1].length===1?3:4));
const prod=s=>ISO[s].iso.map(i=>frac(i)*i.m);
const fmt4=v=>v.toFixed(4);
const AVGS={Cl:avgOf('Cl'),Mg:avgOf('Mg'),B:avgOf('B'),Cu:avgOf('Cu')};
const B_MASSNUM=ISO.B.iso.reduce((a,i)=>a+frac(i)*i.a,0),B_UNDIV=ISO.B.iso.reduce((a,i)=>a+i.p*i.m,0);
/* boron with its fractions swapped (the lesson sheet: "swapped fractions give 10.21 u, computed"): each mass times the other isotope's fraction */
const B_SWAP=ISO.B.iso.reduce((a,i,k)=>a+frac(ISO.B.iso[1-k])*i.m,0);
module.exports={ISO,JAR,TILE,MP,MN,ME,SHEET_ISO,SHEET_AVG,SHEET_JAR,GAME,GAME_TOTAL,GAME_N,GAME_AVG,GAME_HALF,COUNTS,JAR_PROD,JAR_SUM,JAR_AVG,JAR_LINES,EL,frac,avgOf,meanOf,isoName,f2,r1,r2,eq,
  BADGE,NOSCALE,JARCAP,MSCAP,has,hasRe,lumH,contrast,PANEL23,visible,atomGaps,packing,nucleonsR,hoopGeo,specGeo,pathY,onPath,jarGeo,jarPoly,sdRR,noOverlap,STAGES,NO_ANSWER,WORDS,LAYOUT,sepA,inside,box,
  ITEMS,item,AG,GLOSS,OBJ,WE,WE3X,fr4,prod,fmt4,fmtN,pctText,AVGS,B_MASSNUM,B_UNDIV,B_SWAP};
