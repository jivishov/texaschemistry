/* ===== Lesson 8.3 simulations: saturation and solubility curves.
   U2.satBalance  particles leave and join a crystal; at saturation the two rates are equal (a model with chosen rates)
   U2.curveChart  the solubility curves of eleven salts, and sugar on its own scale
   U2.curveTool   one curve, a temperature, a mass of solute in 100 g of water, a beaker, and cooling to 20 °C
   U2.handWarmer  a sealed sodium acetate pouch: flex the disc, watch it crystallize, and the measured temperatures
   U2.o2Chart     oxygen in fresh water at sea-level pressure, 0 to 35 °C, against the TCEQ criteria as a benchmark
   U2.pondSim     a pond's oxygen over two days: a simulation from a stated model, not data. U2.pondModel(cloudy) gives
                  its numbers, which the missions page reads.
   Every number comes from U2.U8 (CURVES, NA2SO4, CE2SO43, SUCROSE, O2, o2, TCEQ, POND, HEATPACK), which carries its source.
   All six are 2D drawings. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED,ptr,spread}=U2;
const U8=U2.U8,S=U2.soln,NB=' ';
const rd=(v,dp=1)=>Number(U2.chem.round(v,dp)).toFixed(dp);
const DATAONLY='Potassium dichromate is toxic and a carcinogen, lead(II) nitrate is toxic, and potassium chlorate is a strong oxidizer: they appear here as data only, never in a student lab.';
const HYDRATE=' crystallizes with water in its crystals, which takes water out of the solution, so the simple difference of two readings is wrong for it.';

/* ---------- the eleven salts: CRC rows, sodium sulfate from USGS Bulletin 717, cerium(III) sulfate from Koppel (1904) ---------- */
const SALTS=[
 {k:'KNO3',t:'KNO₃',c:'#d64541',tb:U8.CURVES.KNO3,cool:1},
 {k:'NaNO3',t:'NaNO₃',c:'#e8912d',tb:U8.CURVES.NaNO3,cool:1},
 {k:'NaC2H3O2',t:'NaC₂H₃O₂',c:'#8a6a2a',tb:U8.CURVES.NaC2H3O2,hyd:'Sodium acetate (below about 58 °C)',jump:[50,60]},
 {k:'Pb(NO3)2',t:'Pb(NO₃)₂',c:'#6b7280',tb:U8.CURVES['Pb(NO3)2'],cool:1,data:1},
 {k:'K2Cr2O7',t:'K₂Cr₂O₇',c:'#c9622a',tb:U8.CURVES.K2Cr2O7,cool:1,data:1},
 {k:'NH4Cl',t:'NH₄Cl',c:'#2f7d8c',tb:U8.CURVES.NH4Cl,cool:1},
 {k:'KClO3',t:'KClO₃',c:'#b0306a',tb:U8.CURVES.KClO3,cool:1,data:1},
 {k:'KCl',t:'KCl',c:'#2fb35a',tb:U8.CURVES.KCl,cool:1},
 {k:'Na2SO4',t:'Na₂SO₄',c:'#4a7ab8',tb:U8.NA2SO4,hyd:'Sodium sulfate (below 32.4 °C)',peak:U8.NA2SO4.peak},
 {k:'NaCl',t:'NaCl',c:'#9a5ae6',tb:U8.CURVES.NaCl,cool:1},
 {k:'Ce2(SO4)3',t:'Ce₂(SO₄)₃',c:'#3d8f6a',tb:U8.CE2SO43,hyd:'Cerium(III) sulfate',old:1}];
SALTS.forEach(s=>{s.name=s.tb.name;s.Tmax=s.tb.T[s.tb.T.length-1]});
const SUGAR={k:'sucrose',t:'sugar (sucrose)',c:'#d9a520',tb:U8.SUCROSE};
/* a reading of a table, or NaN where the page does not read it: sodium acetate between 50 and 60 °C (a change of solid) and
   sodium sulfate between 30 and 35 °C (its peak) */
const sAt=(S,t)=>S.jump&&t>S.jump[0]&&t<S.jump[1]?NaN:S.peak&&t>30&&t<35?NaN:U2.soln.at(S.tb,t);
const srcOf=s=>s.k==='Na2SO4'?'USGS Bulletin 717 (1923)':s.k==='Ce2(SO4)3'?'Koppel (1904), in Seidell (1919): the 9-hydrate, 0 to 65 °C only':s.k==='sucrose'?'Herzfeld, in NBS Circular 440 (1942)':'CRC Handbook, 91st ed., converted from mass percent';
/* points to draw for a table: sodium sulfate passes through its peak, about 50 g at 32.4 °C */
function pts(s){const T=s.tb.T.slice(),v=s.tb.s.slice();if(s.peak){const i=T.findIndex(t=>t>s.peak.T);T.splice(i,0,s.peak.T);v.splice(i,0,s.peak.s)}return T.map((t,i)=>[t,v[i]])}
function drawCurve(x,s,X,Y,w,hi){const P=pts(s);x.strokeStyle=s.c;x.lineWidth=hi?3.2:1.8;x.globalAlpha=hi==null||hi?1:.35;
  for(let i=1;i<P.length;i++){const dash=s.jump&&P[i-1][0]===s.jump[0]&&P[i][0]===s.jump[1];x.setLineDash(dash?[5,4]:[]);x.beginPath();x.moveTo(X(P[i-1][0]),Y(P[i-1][1]));x.lineTo(X(P[i][0]),Y(P[i][1]));x.stroke()}
  x.setLineDash([]);if(s.peak){x.fillStyle=css('--sunk');x.lineWidth=2;x.beginPath();x.arc(X(s.peak.T),Y(s.peak.s),4,0,7);x.fill();x.stroke()}x.globalAlpha=1}
function axes(x,l,r,t,b,xmax,ymax,ystep,fs,ylab){x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
  for(let v=0;v<=ymax+1e-9;v+=ystep){const y=b-v/ymax*(b-t);x.beginPath();x.moveTo(l,y);x.lineTo(r,y);x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-5,y)}
  for(let v=0;v<=xmax;v+=10){const px=l+v/xmax*(r-l);x.beginPath();x.moveTo(px,t);x.lineTo(px,b);x.stroke();if(v%20===0){x.textAlign='center';x.textBaseline='top';x.fillText(String(v),px,b+4)}}
  x.strokeStyle=css('--ink');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();
  x.textAlign='center';x.textBaseline='top';x.fillText('temperature, °C',(l+r)/2,b+17);
  x.save();x.translate(11,(t+b)/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText(ylab,0,0);x.restore()}

/* ---------- U2.satBalance ----------
   A crystal (a stack of squares) sits in a solution of dissolved particles (dots). Each second a particle leaves the crystal
   at a steady rate while it has any surface, and dissolved particles join it at a rate that grows with how many there are.
   The two rates are equal when 16 particles are dissolved: that is "saturated" in this model. The rates are chosen for the
   picture; real numbers of particles are far larger. */
const LEAVE=1.2,JOIN=.075,NSAT=Math.round(LEAVE/JOIN);
const SB=[{name:'Unsaturated',n:4,cry:6,say:'fewer dissolved particles than the water can hold'},
 {name:'Saturated',n:NSAT,cry:10,say:'as many dissolved particles as the water can hold'},
 {name:'Supersaturated',n:26,cry:0,say:'more dissolved particles than the water can hold, and no crystal'}];
U2.satBalance=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let m=+o.mode||1;
  const ctl=el('div','ctl');const s=seg(SB.map(x=>x.name),i=>{m=i;reset()},m);s.setAttribute('aria-label','Choose a starting solution');ctl.append(grp('Start',s));
  const bAdd=btn('Add a crystal','btn');ctl.append(bAdd);const bRun=btn('Run 10 s','btn');if(REDUCED)ctl.append(bRun);root.append(ctl);
  const{c}=shell(root,+o.aspect||.56,'A beaker of solution with a crystal, drawn as a stack of squares, at the bottom. Dots are dissolved particles. Orange flashes mark particles leaving the crystal, blue flashes particles joining it. In the saturated solution the two happen equally often, so the crystal and the number of dots stay about the same. In the unsaturated solution the crystal dissolves away. In the supersaturated solution nothing joins until a crystal is added (in a real solution, a jolt can also start crystals); then the crystal grows until the dots fall to the saturated number.');
  const rL=ro('Left the crystal, last 20 s',''),rJ=ro('Joined it, last 20 s',''),rN=ro('Dissolved, in crystal','');const rs=el('div','ros');rs.append(rL,rJ,rN);root.append(rs);
  const say=el('p','simnote','');root.append(say);
  root.append(el('p','simnote','A model, not to scale: water is not drawn, each dot or square stands for a great many particles, and the rates are chosen for the picture. The idea it shows is from CK-12: at saturation, particles leave the crystal and return to it at the same rate.'));
  let seed=11;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  let N,cry,P,log,clock,flash;
  function spawn(fromCry){return{x:fromCry?.5+(rnd()-.5)*.16:.12+.76*rnd(),y:fromCry?.78:.2+.55*rnd(),vx:0,vy:fromCry?-.25:0}}
  function reset(){seed=11+m;N=SB[m].n;cry=SB[m].cry;P=[];for(let i=0;i<N;i++)P.push(spawn(0));log=[];clock=0;flash=[];paint();L.kick()}
  function step(dt){clock+=dt;
    if(cry>0&&rnd()<LEAVE*dt){cry--;N++;P.push(spawn(1));log.push([clock,'L']);flash.push({t:clock,k:'L'})}
    if(cry>0&&N>0&&rnd()<JOIN*N*dt){N--;let bi=0,bd=9;P.forEach((p,i)=>{const d=Math.hypot(p.x-.5,p.y-.8);if(d<bd){bd=d;bi=i}});P.splice(bi,1);cry++;log.push([clock,'J']);flash.push({t:clock,k:'J'})}
    log=log.filter(e=>clock-e[0]<=20);flash=flash.filter(f=>clock-f.t<.6)}
  bAdd.onclick=()=>{cry++;paint();L.kick()};
  bRun.onclick=()=>{for(let i=0;i<200;i++)step(.05);paint();L.kick()};
  function paint(){const l=log.filter(e=>e[1]==='L').length,j=log.filter(e=>e[1]==='J').length;rL.v.textContent=String(l);rJ.v.textContent=String(j);rN.v.textContent=N+' dots, '+cry+' squares';
    let t;if(cry===0&&N>NSAT+2)t='No crystal: nothing for the particles to join. Supersaturated: '+N+' dissolved, while this model’s water holds '+NSAT+'. Add a crystal.';
    else if(cry===0)t='The crystal has dissolved completely. '+N+' dissolved, fewer than the '+NSAT+' this water can hold: unsaturated.';
    else if(N<NSAT-2)t='Particles leave the crystal faster than they join it: the crystal shrinks. Unsaturated.';
    else if(N>NSAT+2)t='Particles join the crystal faster than they leave it: the crystal grows until '+NSAT+' are dissolved.';
    else t='About '+NSAT+' dissolved: particles leave and join at about the same rate, so the amounts hold steady. Saturated.';
    say.textContent=t}
  let acc=0;
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const sc=Math.max(.6,Math.min(1.4,w/560));
    if(!REDUCED&&dt){step(dt);for(const p of P){p.vx+=(rnd()-.5)*.6*dt;p.vy+=(rnd()-.5)*.6*dt;p.vx*=.96;p.vy*=.96;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.x<.1||p.x>.9)p.vx*=-1;if(p.y<.18||p.y>.72)p.vy*=-1;p.x=Math.max(.1,Math.min(.9,p.x));p.y=Math.max(.18,Math.min(.74,p.y))}
      acc+=dt;if(acc>.25){acc=0;paint()}}
    const bx=w*.2,bw=w*.6,by=h*.06,bh=h*.88,X=v=>bx+bw*v,Y=v=>by+bh*v;
    x.fillStyle='rgba(120,180,230,.2)';x.fillRect(bx,Y(.12),bw,bh*.88);
    x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    /* the crystal: rows of five squares from the bottom */
    const q=Math.min(bw*.05,22*sc);for(let i=0;i<cry;i++){const row=Math.floor(i/5),col=i%5,cx=X(.5)+(col-2)*q-q/2,cy=by+bh-q*(row+1)-2;
      x.fillStyle='#e9edf2';x.strokeStyle='#8a94a3';x.lineWidth=1;x.fillRect(cx,cy,q-1,q-1);x.strokeRect(cx,cy,q-1,q-1)}
    for(const p of P){x.fillStyle='#4a7ab8';x.beginPath();x.arc(X(p.x),Y(p.y),5*sc,0,7);x.fill()}
    const topY=by+bh-q*(Math.floor(Math.max(cry-1,0)/5)+1)-2;
    for(const f of flash){const a=1-(clock-f.t)/.6;x.globalAlpha=Math.max(0,a);x.strokeStyle=f.k==='L'?'#e8912d':'#2f6fd6';x.lineWidth=3;x.beginPath();x.arc(X(.5),topY,(10+20*(1-a))*sc,0,7);x.stroke();x.globalAlpha=1}
    x.fillStyle=css('--muted');x.font=F(11*sc,600);x.textAlign='left';x.textBaseline='top';x.fillText(SB[m].say,bx+6,by+4);
    return !REDUCED});
  reset();return{root}};

/* ---------- U2.curveChart ----------
   Every curve on one chart, in grams of solute per 100 g of water. Tap near a curve to read it at that temperature. Sugar
   dissolves so much more that it has its own scale. */
U2.curveChart=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8tall');let view=o.view==='sugar'?1:0,hi=-1,tap=null;
  const ctl=el('div','ctl');const s=seg(['Eleven salts','Sugar, own scale'],i=>{view=i;hi=-1;tap=null;paint()},view);s.setAttribute('aria-label','Choose a scale');ctl.append(grp('Show',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.74,'A chart of solubility, in grams of solute per 100 grams of water, against temperature from 0 to 100 degrees Celsius. Potassium nitrate rises steeply from 13.6 to 242.5 grams. Sodium chloride is almost flat, 35.6 to 39.0. Sodium sulfate rises to a peak of about 50 grams at 32.4 degrees and then falls slowly. Cerium(III) sulfate falls from 21.0 grams at 0 degrees to 3.6 at 65. Sodium acetate jumps between 50 and 60 degrees, drawn dashed. On its own scale, sugar rises from 179.2 grams at 0 degrees to 487.2 at 100.');
  const rT=ro('Tap a curve',''),rS=ro('Source','');const rs=el('div','ros');rs.append(rT,rS);root.append(rs);
  [[rT,['Na₂SO₄ at 100 °C: 42.7 g per 100 g of water']],[rS,[srcOf(SALTS[10]),srcOf(SALTS[0])]]].forEach(([r,t])=>r.hold&&r.hold(t));
  const note=el('p','simnote','');root.append(note);
  let geo=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));
    const l=44,r=w-Math.max(78,w*.16),t=10,b=h-36,list=view?[SUGAR,SALTS[0],SALTS[9]]:SALTS,ymax=view?500:250,ystep=view?100:50;
    const X=v=>l+v/100*(r-l),Y=v=>b-v/ymax*(b-t);geo={X,Y,l,r,t,b,list,ymax};
    axes(x,l,r,t,b,100,ymax,ystep,fs,'g per 100 g of water');
    list.forEach((S,i)=>drawCurve(x,S,X,Y,w,hi<0?null:i===hi));
    /* labels at each curve's end, pushed apart */
    x.font=F(fs,700);const lab=list.map((S,i)=>{const P=pts(S),e=P[P.length-1];return{i,at:Y(e[1]),sz:fs+2,ex:X(e[0]),ey:Y(e[1]),S,end:e[0]}});
    const right=lab.filter(q=>q.end>=100),inner=lab.filter(q=>q.end<100);spread(right,t,b,1);
    for(const q of right){x.strokeStyle=q.S.c;x.lineWidth=1;x.beginPath();x.moveTo(q.ex,q.ey);x.lineTo(r+8,q.c);x.stroke();x.fillStyle=q.S.c;x.textAlign='left';x.textBaseline='middle';x.globalAlpha=hi<0||q.i===hi?1:.45;x.fillText(q.S.t,r+10,q.c);x.globalAlpha=1}
    for(const q of inner){x.fillStyle=q.S.c;x.textAlign='left';x.textBaseline='bottom';x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');x.strokeText(q.S.t+' (1904)',q.ex+4,q.ey-4);x.fillText(q.S.t+' (1904)',q.ex+4,q.ey-4)}
    if(tap){x.strokeStyle=css('--ink');x.setLineDash([3,3]);x.lineWidth=1;x.beginPath();x.moveTo(X(tap.T),b);x.lineTo(X(tap.T),Y(tap.v));x.lineTo(l,Y(tap.v));x.stroke();x.setLineDash([]);
      x.fillStyle=css('--ink');x.beginPath();x.arc(X(tap.T),Y(tap.v),4,0,7);x.fill()}
    return false});
  function paint(){note.textContent=view?'Sugar (sucrose) dissolves so much that it needs a scale twice as tall: 179.2 g at 0 °C to 487.2 g at 100 °C. Potassium nitrate and sodium chloride are drawn on the same scale for comparison. Sources disagree by several percent for sugar near 100 °C.':
      'Dashed: sodium acetate changes from the trihydrate to the anhydrous salt between 50 and 60 °C, so the line there is not a reading. Open circle: sodium sulfate’s peak, about 50 g at 32.4 °C, where Glauber’s salt gives way to the anhydrous salt. Cerium(III) sulfate: data of 1904, 0 to 65 °C only. '+DATAONLY;
    if(!tap){rT.v.textContent='tap near a curve to read it';rS.v.textContent=''}L.kick()}
  function pick(px,py){if(!geo)return;const T=Math.round((px-geo.l)/(geo.r-geo.l)*100);if(T<0||T>100)return;let best=-1,bd=1e9,bv=0;
    geo.list.forEach((S,i)=>{const v=sAt(S,T);if(!isFinite(v))return;const d=Math.abs(geo.Y(v)-py);if(d<bd){bd=d;best=i;bv=v}});
    if(best<0||bd>40)return;hi=best;const S=geo.list[best];tap={T,v:bv};rT.v.textContent=S.t+' at '+T+' °C: '+rd(bv)+' g per 100 g of water';rS.v.textContent=srcOf(S);L.kick()}
  c.addEventListener('click',e=>{const p=ptr(c,e);pick(p.x,p.y)});
  paint();return{root}};

/* ---------- U2.curveTool ----------
   One salt's curve, a temperature and a mass of solute in 100 g of water. The point's place against the curve (within the
   ±2 g reading band) classifies the solution; the beaker shows the solid that stays undissolved when crystals are present.
   Cooling to 20 °C is offered only for the salts that crystallize without water. */
U2.curveTool=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8tall');
  let k=Math.max(0,SALTS.findIndex(s=>s.k===(o.salt||'KNO3'))),T=+o.t||40,g=+o.g||50,cooled=null,anim=null;
  const ctl=el('div','ctl');const s=seg(SALTS.map(x=>x.t),i=>{k=i;cooled=null;if(T>SALTS[k].Tmax)T=SALTS[k].Tmax;sync();paint()},k);s.setAttribute('aria-label','Choose a salt');s.classList.add('u8wrap');s.querySelectorAll('button').forEach(b=>b.classList.add('chem'));ctl.append(grp('Salt',s));root.append(ctl);
  const ctl2=el('div','ctl');const tIn=el('input');tIn.type='range';tIn.min=0;tIn.max=100;tIn.step=1;tIn.setAttribute('aria-label','Temperature in degrees Celsius');
  const gIn=el('input');gIn.type='range';gIn.min=0;gIn.max=250;gIn.step=1;gIn.setAttribute('aria-label','Grams of salt in 100 grams of water');
  const tL=el('span','',''),gL=el('span','','');const bCool=btn('Cool to 20 °C','btn');
  ctl2.append(grp('Temperature',tIn,tL),grp('Salt in 100 g of water',gIn,gL),bCool);root.append(ctl2);
  const{c}=shell(root,+o.aspect||.56,'Left: the chosen salt’s solubility curve, with a point for the solution at the chosen temperature and mass. Right: a beaker of 100 grams of water, with any solid that stays undissolved drawn at the bottom. A point below the curve is unsaturated, on the curve saturated, and above it holds more than the water can.');
  const rS=ro('Solubility here',''),rY=ro('This solution',''),rP=ro('The point',''),rC=ro('On cooling to 20 °C','');const rs=el('div','ros');rs.append(rS,rY,rP,rC);root.append(rs);
  [[rP,['below the curve: unsaturated','at the curve (±2 g): saturated, or nearly','above the curve: see the note']],[rC,['not offered: it forms a hydrate','127.9 g crystallize']]].forEach(([r,t])=>r.hold&&r.hold(t));
  const note=el('p','simnote','');root.append(note);
  function sync(){const S=SALTS[k];tIn.max=S.Tmax;tIn.value=T;gIn.value=g;tL.textContent=T+NB+'°C';gL.textContent=g+NB+'g';bCool.disabled=!S.cool||T<=20}
  tIn.oninput=()=>{T=+tIn.value;cooled=null;sync();paint()};gIn.oninput=()=>{g=+gIn.value;cooled=null;sync();paint()};
  bCool.onclick=()=>{const S=SALTS[k];if(!S.cool||T<=20)return;const T0=T;cooled={from:T0};
    if(REDUCED){T=20;sync();paint();return}anim={s:performance.now(),T0};L.run=true};
  function paint(){const S=SALTS[k],sv=sAt(S,T);
    rS.v.textContent=!isFinite(sv)?'not read here (see the note)':o.noread?'read it from the curve':rd(sv)+' g per 100 g of water';rY.v.textContent=g+' g in 100 g of water, '+T+' °C';
    const pl=isFinite(sv)?U2.soln.place(S.tb,T,g):null;
    rP.v.textContent=pl==='below'?'below the curve: unsaturated':pl==='on'?'at the curve (±2 g): saturated, or nearly':pl==='above'?'above the curve: see the note':'not read here';
    if(cooled&&S.cool){const s20=U2.soln.at(S.tb,20),x=Math.max(0,g-s20);rC.v.textContent=x>0?(o.noread?'solid forms':rd(x)+' g solid in all, if crystals form'):'none: still unsaturated'}
    else rC.v.textContent=S.cool?(T<=20?'already at or below 20 °C':'press Cool'):S.old?'not offered: none forms':'not offered: it forms a hydrate';
    let n='';if(pl==='above')n='Above the curve: more than 100 g of water holds at '+T+' °C'+(o.noread?'':', by '+rd(g-sv)+' g')+'. With crystals present, the extra stays solid; cooled with no crystals at all, the solution can hold it for a while, supersaturated (§8.3.3). ';
    else if(pl==='below')n='Below the curve: more could dissolve at '+T+' °C'+(o.noread?'':', about '+rd(sv-g)+' g')+'. ';
    if(!S.cool)n+=S.old?'Cooling is not offered: cerium(III) sulfate dissolves more as it cools, so a saturated solution of it crystallizes nothing on cooling. ':S.hyd+HYDRATE+' ';
    if(S.jump)n+='Between 50 and 60 °C the solid changes from the trihydrate to the anhydrous salt, so the curve is not read there. ';
    if(S.peak)n+='Near its peak, about 50 g at 32.4 °C, the curve is not read between 30 and 35 °C. ';
    if(S.old)n+='Data of 1904, 0 to 65 °C only: it dissolves less as it warms. ';
    if(S.data)n+=DATAONLY+' ';n+='Source: '+srcOf(S)+'. Readings are accepted within ±2 g, the band this tool counts as on the curve.';note.textContent=n;L.kick()}
  const L=loop(c,dt=>{const{x,w,h}=fit(c),S=SALTS[k];x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));
    if(anim){const f=Math.min(1,(performance.now()-anim.s)/1600);T=Math.round(anim.T0+(20-anim.T0)*f);tL.textContent=T+NB+'°C';if(f>=1){anim=null;L.run=false;sync();setTimeout(paint,0)}}
    const l=44,r=w*.6,t=10,b=h-36,ym=Math.max(50,Math.ceil(Math.max(...S.tb.s,g)*1.06/50)*50),ys=ym>150?50:ym>60?20:10;
    const X=v=>l+v/100*(r-l),Y=v=>b-v/ym*(b-t);axes(x,l,r,t,b,100,ym,ys,fs,'g per 100 g of water');
    if(isFinite(sAt(S,T))){const v=sAt(S,T);x.fillStyle='rgba(47,125,140,.12)';x.fillRect(X(T)-3,Y(v+2),6,Y(v-2)-Y(v+2))}
    drawCurve(x,S,X,Y,w,true);x.font=F(fs,700);x.fillStyle=S.c;x.textAlign='left';x.textBaseline='bottom';const e=pts(S).slice(-1)[0];x.fillText(S.t,Math.min(X(e[0])-40,r-60),Y(e[1])-6);
    if(cooled){x.strokeStyle=css('--muted');x.setLineDash([4,3]);x.beginPath();x.moveTo(X(cooled.from),Y(g));x.lineTo(X(T),Y(g));x.stroke();x.setLineDash([])}
    x.fillStyle=css('--ink');x.beginPath();x.arc(X(T),Y(g),5,0,7);x.fill();
    /* beaker */
    const sv=sAt(S,T),solid=isFinite(sv)&&g>sv+2?g-sv:0,bx=w*.68,bw=w*.26,by=h*.18,bh=h*.7;
    x.fillStyle='rgba(120,180,230,.22)';x.fillRect(bx,by+bh*.15,bw,bh*.85);
    x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    if(solid>0){const ph=Math.min(bh*.5,6+solid*.6);x.fillStyle='#e9edf2';x.strokeStyle='#8a94a3';x.beginPath();x.moveTo(bx+2,by+bh-1);x.quadraticCurveTo(bx+bw/2,by+bh-ph*2,bx+bw-2,by+bh-1);x.closePath();x.fill();x.stroke()}
    x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';x.fillText('100 g of water',bx+bw/2,by+bh+5);
    x.fillText(solid>0?(o.noread?'solid at the bottom':rd(solid)+' g solid'):isFinite(sv)&&g>=sv-2?'saturated (±2 g)':'all dissolved',bx+bw/2,by-fs-6);
    return false});
  sync();paint();return{root}};

/* ---------- U2.handWarmer ----------
   A sealed pouch of supersaturated sodium acetate solution at room temperature. Flexing the disc starts crystals that spread
   through the pouch; the chart then shows one tested pouch's temperatures (Alp and Balköse, 2024). Reset is the teacher's
   job: the sealed pouch is heated in boiling water until every crystal dissolves (fully dissolved at 79 °C, UW), then cooled
   undisturbed. */
const HP=U8.HEATPACK;
const HAND='The pouch stays sealed: it is never opened, cut or tasted. Only the teacher resets it in boiling water, using tongs, with no students at the pot.';
U2.handWarmer=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let st='clear',f=0;
  const ctl=el('div','ctl');const bFlex=btn('Flex the disc','btn primary'),bReset=btn('Reset (teacher)','btn');ctl.append(bFlex,bReset);root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'Left: a clear, sealed plastic pouch of liquid with a small metal disc inside. When the disc is flexed, white crystals spread out from it until the whole pouch is solid. Right: a chart of the pouch temperature against time from one tested pouch: 51.8 degrees Celsius after 1 minute, a maximum of 54.8 at 8 minutes, and 53.3 at 60 minutes, all below the dashed line at 58 degrees where sodium acetate trihydrate begins to break down.');
  const rS=ro('State',''),rT=ro('Pouch temperature',''),rW=ro('In the pouch','');const rs=el('div','ros');rs.append(rS,rT,rW);root.append(rs);
  [[rS,['supersaturated solution, clear','crystallizing from the disc','solid crystals and a little solution']],[rT,['room temperature','51.8 °C at 1 min; 54.8 °C at most']]].forEach(([r,t])=>r.hold&&r.hold(t));
  root.append(el('p','simnote','Temperatures from one tested pouch (Alp and Balköse, 2024); a pouch’s exact contents vary, so others differ. The 58 °C and 79 °C figures are for pure sodium acetate trihydrate, which above 58 °C loses its water of hydration and begins to dissolve in it (University of Washington). '+HAND));
  let seed=5;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const N=[];for(let i=0;i<70;i++)N.push({a:rnd()*7,d:rnd(),l:.04+.06*rnd()});
  bFlex.onclick=()=>{if(st!=='clear')return;st='grow';f=REDUCED?1:0;if(REDUCED)st='solid';paint();L.run=!REDUCED};
  bReset.onclick=()=>{st='clear';f=0;L.run=false;paint()};
  function paint(){bFlex.disabled=st!=='clear';rS.v.textContent=st==='clear'?'supersaturated solution, clear':st==='grow'?'crystallizing from the disc':'solid crystals and a little solution';
    rT.v.textContent=st==='clear'?'room temperature':'51.8 °C at 1 min; 54.8 °C at most';
    rW.v.textContent=st==='clear'?'more sodium acetate than the water holds at this temperature':'crystals of sodium acetate trihydrate; heat released';L.kick()}
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));
    if(st==='grow'){f=Math.min(1,f+dt/2.5);if(f>=1){st='solid';L.run=false;paint()}}
    /* pouch */
    const px=w*.05,pw=w*.36,py=h*.12,ph=h*.74,cx=px+pw*.32,cy=py+ph*.55;
    x.fillStyle=st==='clear'?'rgba(120,180,230,.22)':'rgba(120,180,230,.22)';x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();if(x.roundRect)x.roundRect(px,py,pw,ph,18);else x.rect(px,py,pw,ph);x.fill();x.stroke();
    if(st!=='clear'){const R=f*Math.hypot(pw,ph);x.save();x.beginPath();if(x.roundRect)x.roundRect(px+3,py+3,pw-6,ph-6,15);else x.rect(px+3,py+3,pw-6,ph-6);x.clip();
      x.fillStyle='rgba(240,243,247,.9)';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle='#9aa4b2';x.lineWidth=1;
      for(const n of N){const r0=n.d*R;const ex=cx+Math.cos(n.a)*r0,ey=cy+Math.sin(n.a)*r0,len=n.l*Math.min(pw,ph);x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(n.a+.6)*len,ey+Math.sin(n.a+.6)*len);x.stroke()}x.restore()}
    x.fillStyle='#b8bec6';x.strokeStyle='#6b7280';x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,Math.min(pw,ph)*.08,0,7);x.fill();x.stroke();
    x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';x.fillText('metal disc',cx,cy+Math.min(pw,ph)*.09+3);x.fillText('sealed pouch',px+pw/2,py+ph+5);
    /* chart: the measured points appear once the pouch is solid */
    const l=w*.52,r=w-12,t=12,b=h-34,X=m=>l+m/60*(r-l),Y=v=>b-(v-20)/40*(b-t);
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
    [20,30,40,50,60].forEach(v=>{x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-4,Y(v))});
    [0,15,30,45,60].forEach(m=>{x.textAlign='center';x.textBaseline='top';x.fillText(String(m),X(m),b+4)});
    x.strokeStyle=css('--ink');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();x.textAlign='center';x.fillText('minutes after the disc is flexed; °C',(l+r)/2,b+17);
    x.strokeStyle='#c8692a';x.setLineDash([5,4]);x.beginPath();x.moveTo(l,Y(HP.meltsFrom));x.lineTo(r,Y(HP.meltsFrom));x.stroke();x.setLineDash([]);
    x.fillStyle='#c8692a';x.textAlign='right';x.textBaseline='bottom';x.fillText('58 °C: trihydrate breaks down',r-2,Y(HP.meltsFrom)-2);
    if(st==='solid'){x.strokeStyle='#d64541';x.fillStyle='#d64541';x.lineWidth=2;x.beginPath();HP.trace.forEach(([m,v],i)=>i?x.lineTo(X(m),Y(v)):x.moveTo(X(m),Y(v)));x.stroke();
      HP.trace.forEach(([m,v])=>{x.beginPath();x.arc(X(m),Y(v),4,0,7);x.fill();x.textAlign='center';x.textBaseline='top';x.fillText(rd(v),X(m)+(m===60?-10:m===1?8:0),Y(v)+6)})}
    else{x.fillStyle=css('--muted');x.textAlign='center';x.textBaseline='middle';x.fillText(st==='clear'?'flex the disc to start':'crystallizing…',(l+r)/2,(t+b)/2)}
    return st==='grow'});
  paint();return{root}};
U2.handWarmer.HAND=HAND;

/* ---------- U2.o2Chart ----------
   Oxygen in fresh water in contact with air at sea-level pressure (760 mm Hg), from the USGS table, against TCEQ's freshwater
   criteria (a 24-hour mean and a minimum) and AgriLife's levels for pond fish. The TCEQ criteria are set for Texas surface
   waters such as rivers and lakes; here they are a benchmark. */
const CATS=[['Exceptional','exceptional'],['High','high'],['Intermediate','intermediate'],['Limited','limited']];
U2.o2Chart=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let cat=+o.cat||1,sel=6;
  const ctl=el('div','ctl');const s=seg(CATS.map(q=>q[0]),i=>{cat=i;paint()},cat);s.setAttribute('aria-label','Choose a TCEQ aquatic life use');s.classList.add('u8wrap');ctl.append(grp('TCEQ use',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.6,'A solubility curve of oxygen in fresh water at sea-level pressure, falling as the water warms: 14.62 milligrams per liter at 0 degrees Celsius, 12.77 at 5, 11.29 at 10, 10.08 at 15, 9.09 at 20, 8.26 at 25, 7.56 at 30 and 6.95 at 35. Horizontal lines mark the chosen TCEQ 24-hour mean and minimum, and the AgriLife levels of 3, which stresses most warmwater fish, and 2, which kills some.');
  const rB=ro('Tap a point',''),rC=ro('TCEQ mean, minimum','');const rs=el('div','ros');rs.append(rB,rC);root.append(rs);
  rB.hold&&rB.hold(['At 35 °C: 6.95 mg/L, 0.95 above the 24-hour mean']);
  root.append(el('p','simnote','Oxygen: the USGS table (dots) and the Benson and Krause equation it comes from (line), fresh water in contact with air at 760 mm Hg (sea-level pressure); a pond a few hundred meters up holds a few percent less. TCEQ: 30 TAC §307.7, Table 3, set for Texas surface waters, which include lakes, rivers and ponds, and shown here as a benchmark: “Dissolved oxygen means are applied as a minimum average over a 24-hour period.” AgriLife writes ppm; in fresh water 1 ppm is about 1 mg/L.'));
  let geo=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));
    const l=40,r=w-16,t=10,b=h-36,X=T=>l+T/35*(r-l),Y=v=>b-v/16*(b-t);geo={X,l,r};
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
    [0,4,8,12,16].forEach(v=>{x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-4,Y(v))});
    [0,5,10,15,20,25,30,35].forEach(T=>{x.beginPath();x.moveTo(X(T),t);x.lineTo(X(T),b);x.stroke();x.textAlign='center';x.textBaseline='top';x.fillText(String(T),X(T),b+4)});
    x.strokeStyle=css('--ink');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();
    x.fillStyle=css('--muted');x.textAlign='center';x.textBaseline='top';x.fillText('temperature, °C',(l+r)/2,b+18);
    /* the curve: the Benson-Krause equation the USGS table comes from; dots: the table's values */
    x.strokeStyle='#2f6fd6';x.lineWidth=2.6;x.beginPath();for(let T=0;T<=35.001;T+=.5){const px=X(T),py=Y(U8.o2(T));T?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    U8.O2.T.forEach((T,i)=>{const v=U8.O2.mgL[i];x.fillStyle=i===sel?'#d64541':'#2f6fd6';x.beginPath();x.arc(X(T),Y(v),i===sel?6:4,0,7);x.fill();
      x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');x.strokeText(v.toFixed(2),X(T)+(i===7?-10:6),Y(v)-6);x.fillStyle=css('--ink');x.fillText(v.toFixed(2),X(T)+(i===7?-10:6),Y(v)-6)});
    x.save();x.translate(10,(t+b)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.textBaseline='middle';x.fillStyle=css('--muted');x.fillText('O₂, mg/L',0,0);x.restore();
    const[mean,min]=U8.TCEQ[CATS[cat][1]];
    const line=(v,col,dash,lab,side)=>{x.strokeStyle=col;x.lineWidth=2;x.setLineDash(dash);x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.setLineDash([]);
      x.font=F(fs-1,700);x.textAlign=side;x.textBaseline='bottom';x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');const px=side==='right'?r-2:l+4;x.strokeText(lab,px,Y(v)-2);x.fillStyle=col;x.fillText(lab,px,Y(v)-2)};
    line(mean,'#d64541',[],'TCEQ mean '+mean.toFixed(1),'right');line(min,'#d64541',[6,4],'TCEQ minimum '+min.toFixed(1),'right');
    if(min!==3)line(U8.POND.stress,'#8a6a2a',[2,3],'AgriLife: 3 stresses','left');
    line(U8.POND.kills,'#8a6a2a',[2,3],'AgriLife: below 2 kills some','left');
    return false});
  function paint(){const[mean,min]=U8.TCEQ[CATS[cat][1]],T=U8.O2.T[sel],v=U8.O2.mgL[sel],d=v-mean;
    rB.v.textContent='At '+T+' °C: '+v.toFixed(2)+' mg/L, '+Math.abs(d).toFixed(2)+(d>=0?' above':' below')+' the 24-hour mean';
    rC.v.textContent=CATS[cat][0]+': '+mean.toFixed(1)+' and '+min.toFixed(1)+' mg/L'+(min===3?' (the minimum is also AgriLife’s 3)':'');L.kick()}
  c.addEventListener('click',e=>{if(!geo)return;const p=ptr(c,e);let bi=0,bd=1e9;U8.O2.T.forEach((T,i)=>{const d=Math.abs(geo.X(T)-p.x);if(d<bd){bd=d;bi=i}});sel=bi;paint()});
  c.tabIndex=0;c.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){sel=Math.min(U8.O2.T.length-1,sel+1);paint();e.preventDefault()}if(e.key==='ArrowLeft'){sel=Math.max(0,sel-1);paint();e.preventDefault()}});
  paint();return{root}};

/* ---------- U2.pondSim and U2.pondModel ----------
   A stated model, not data. Over each hour: oxygen made by photosynthesis, which follows the sunlight from 6 a.m. to 8 p.m.
   (cut to 30% on a cloudy day); oxygen used by respiration of fish, algae and other life, the same day and night; and mixing
   with the air, which moves the oxygen toward the saturation value o2(T) at sea-level pressure by 8% of the gap each hour.
   Water temperature swings from 27 °C before dawn to 31 °C in the afternoon. The model is simplified: it never lets the
   oxygen rise above saturation. It starts at midnight with 4.5 mg/L and is drawn from noon of day 1 to noon of day 3. */
const PM={Pmax:1.2,R:.6,k:.08,T0:29,dT:2,C0:4.5,cloud:.3,from:12,to:60,dt:.05};
function pondModel(cloudy){const out=[];let C=PM.C0;
  for(let i=0;i*PM.dt<=PM.to+1e-9;i++){const t=i*PM.dt,T=PM.T0+PM.dT*Math.sin(2*Math.PI*(t-10)/24),Cs=U8.o2(T),day=Math.floor(t/24);
    const sun=Math.max(0,Math.sin(Math.PI*((t%24)-6)/14))*(cloudy&&day===1?PM.cloud:1);
    if(t>=PM.from-1e-9)out.push({t,C,Cs,T});C+=PM.dt*(PM.Pmax*sun-PM.R+PM.k*(Cs-C));C=Math.max(0,Math.min(C,Cs))}
  const win=(a,b)=>out.filter(p=>p.t>=a&&p.t<=b),lo=(a,b)=>win(a,b).reduce((m,p)=>p.C<m.C?p:m),hi=(a,b)=>win(a,b).reduce((m,p)=>p.C>m.C?p:m);
  return{pts:out,dawn2:lo(24,36),aft2:hi(36,48),dawn3:lo(48,60)}}
U2.pondModel=pondModel;U2.pondModel.PM=PM;
const clock=t=>{const hh=((t%24)+24)%24,H=Math.floor(hh),M=Math.round((hh-H)*60)%60,h12=H%12||12;return h12+':'+String(M).padStart(2,'0')+(H<12?' a.m.':' p.m.')};
U2.pondSim=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let cl=o.cloudy?1:0;
  const ctl=el('div','ctl');const s=seg(['Two sunny days','Sunny, then cloudy'],i=>{cl=i;paint()},cl);s.setAttribute('aria-label','Choose the weather');ctl.append(grp('Weather',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.58,'A simulation, not data: dissolved oxygen in a warm pond from noon of day 1 to noon of day 3. Night hours are shaded. The oxygen rises through each sunny day toward the saturation line and falls all night, lowest around dawn. When day 2 is cloudy, it barely rises that day and falls lower before the next dawn, below 2 milligrams per liter.');
  const rD=ro('Low, day 2 morning',''),rA=ro('High, day 2 afternoon',''),rN=ro('Low, day 3 morning','');const rs=el('div','ros');rs.append(rD,rA,rN);root.append(rs);
  root.append(el('p','simnote','A simulation from a stated model, not measured data. Each hour: photosynthesis adds oxygen in daylight (30% of it on a cloudy day), respiration by fish, algae and other life removes the same amount day and night, and mixing with the air pulls the water toward its saturation value at sea-level pressure. The water warms from 27 °C before dawn to 31 °C in the afternoon. The model is simplified: it never lets the oxygen rise above saturation, though a real pond can on a sunny afternoon (USGS). Lines at 3 and 2 mg/L are AgriLife’s levels for pond fish.'));
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));const M=pondModel(cl);
    const l=40,r=w-12,t=22,b=h-34,X=v=>l+(v-PM.from)/(PM.to-PM.from)*(r-l),Y=v=>b-v/9*(b-t);
    /* night: 8 p.m. to 6 a.m. */
    x.fillStyle='rgba(60,70,110,.12)';[[20,30],[44,54]].forEach(([a,z])=>x.fillRect(X(a),t,X(z)-X(a),b-t));
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
    [0,3,6,9].forEach(v=>{x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-4,Y(v))});
    [[12,'noon'],[24,'midnight'],[36,'noon'],[48,'midnight'],[60,'noon']].forEach(([v,lab])=>{x.textAlign=v===60?'right':v===12?'left':'center';x.textBaseline='top';x.fillText(lab,X(v),b+4)});
    x.textAlign='center';x.fillText('day 1 → day 2 → day 3; O₂ in mg/L',(l+r)/2,b+17);
    if(cl){x.fillStyle='rgba(120,120,120,.10)';x.fillRect(X(30),t,X(44)-X(30),b-t);x.fillStyle=css('--muted');x.textBaseline='top';x.fillText('cloudy day',X(37),t+2)}
    [[U8.POND.stress,'AgriLife: below 3 stresses',1],[U8.POND.kills,'below 2 kills some',0]].forEach(([v,lab,up])=>{x.strokeStyle='#8a6a2a';x.setLineDash([2,3]);x.lineWidth=1.5;x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.setLineDash([]);
      const ly=up?Y(v)-2:Y(v)+2;x.font=F(fs-1,700);x.textAlign='left';x.textBaseline=up?'bottom':'top';x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');x.strokeText(lab,l+4,ly);x.fillStyle='#8a6a2a';x.fillText(lab,l+4,ly)});
    x.strokeStyle='#4a7ab8';x.setLineDash([6,4]);x.lineWidth=1.5;x.beginPath();M.pts.forEach((p,i)=>i?x.lineTo(X(p.t),Y(p.Cs)):x.moveTo(X(p.t),Y(p.Cs)));x.stroke();x.setLineDash([]);
    x.strokeStyle='#2f7d8c';x.lineWidth=2.6;x.beginPath();M.pts.forEach((p,i)=>i?x.lineTo(X(p.t),Y(p.C)):x.moveTo(X(p.t),Y(p.C)));x.stroke();
    [M.dawn2,M.dawn3].forEach(p=>{x.fillStyle='#d64541';x.beginPath();x.arc(X(p.t),Y(p.C),4,0,7);x.fill()});
    x.font=F(fs,700);x.textAlign='left';x.textBaseline='bottom';x.fillStyle='#4a7ab8';x.fillText('saturation, 1 atm',X(13),Y(M.pts[0].Cs)-3);
    x.fillStyle='#d64541';x.textAlign='right';x.textBaseline='top';x.fillText('SIMULATION, not data',r-4,4);
    return false});
  function paint(){const M=pondModel(cl);rD.v.textContent=rd(M.dawn2.C)+' mg/L near '+clock(M.dawn2.t);rA.v.textContent=rd(M.aft2.C)+' mg/L near '+clock(M.aft2.t);rN.v.textContent=rd(M.dawn3.C)+' mg/L near '+clock(M.dawn3.t);L.kick()}
  paint();return{root}};
})();
