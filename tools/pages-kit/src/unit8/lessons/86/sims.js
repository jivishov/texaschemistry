/* ===== Lesson 8.6 simulations: molarity and dilution. All 2D.
   U2.molaritySolver  pick a solute, a mass and a flask: moles, molarity, and the molarity of each ion (U2.soln)
   U2.flaskPrep       a solution made in a 250.0 mL volumetric flask, step by step; and, for contrast, 1.000 mol of NaCl
                      stirred into 1.000 kg of water, which makes 1.021 L of solution (USGS Bulletin 1421-C)
   U2.dilutionIons    the same ions before and after a dilution: the count stays, the volume grows
   U2.dilutionBench   a pipette and a volumetric flask: M1V1 = M2V2. A concentrated acid appears here only as a simulation of
                      the order of mixing, with the Illinois rule quoted; it carries no numbers
   U2.serialDilution  EPA Method 9214's fluoride stock (5.8) and its tenfold dilution (5.9), then the course's three standards
   The solutes and stocks offered avoid every compound the missions use (NaNO3, KI, ZnSO4, MgCl2, KBr, NaCl, CuSO4, CaCl2, NaF,
   NH4Cl, HCl), so no setting reproduces a mission's answer; tests/unit8.test.js checks the two lists. Every number shown is
   computed by U2.soln from U2.U8 data. Each model opens at its end state. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED}=U2;
const U8=U2.U8,S=U2.soln,C=U2.chem,NB=' ';
/* subscripts for a formula; a hydrate's leading count after the dot stays full size: AlCl3·6H2O -> AlCl₃·6H₂O */
const SUB=s=>s.replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
const sub=f=>f.split('·').map((p,i)=>i?p.replace(/^(\d*)(.*)$/,(m,n,r)=>n+SUB(r)):SUB(p)).join('·');
const sig=(v,n=3)=>String(C.roundSig(v,n));
const mm=f=>C.molarMass(f).g;
/* a volumetric flask: a round bulb and a long neck with one mark. (cx, base) is the bottom centre; R the bulb radius; returns
   the geometry, so the liquid can be drawn to any level */
function flaskGeo(cx,base,R){const nw=R*.28,neckTop=base-R*3.6,mark=base-R*2.75,bulbC=base-R*.95;return{cx,base,R,nw,neckTop,mark,bulbC}}
function drawFlask(x,g,level,tint,o={}){const{cx,base,R,nw,neckTop,mark,bulbC}=g;
  const path=()=>{x.beginPath();x.moveTo(cx-nw,neckTop);x.lineTo(cx-nw,bulbC-R*.92);x.bezierCurveTo(cx-R*1.25,bulbC-R*.55,cx-R*1.2,base,cx-R*.6,base);
    x.lineTo(cx+R*.6,base);x.bezierCurveTo(cx+R*1.2,base,cx+R*1.25,bulbC-R*.55,cx+nw,bulbC-R*.92);x.lineTo(cx+nw,neckTop)};
  if(level!=null){x.save();path();x.clip();x.fillStyle=tint;x.fillRect(cx-R*1.5,level,R*3,base-level+2);
    if(level<bulbC-R*.92){x.strokeStyle='rgba(40,90,140,.6)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx-nw,level+3);x.quadraticCurveTo(cx,level+8,cx+nw,level+3);x.stroke()}x.restore()}
  path();x.strokeStyle=css('--ink');x.lineWidth=1.6;x.stroke();
  x.strokeStyle='#d64541';x.lineWidth=1.4;x.beginPath();x.moveTo(cx-nw-4,mark);x.lineTo(cx+nw+4,mark);x.stroke();
  if(o.label){x.fillStyle=css('--muted');x.font=F(o.fs||11,600);x.textAlign='center';x.textBaseline='top';x.fillText(o.label,cx,base+4)}}
/* level heights: fraction 0 (empty) to 1 (bulb full), then into the neck; 'mark' is exactly on the line */
function levelY(g,f){const top=g.bulbC-g.R*.92;return f<=1?g.base-(g.base-top)*f:top-(top-g.mark)*(f-1)}

/* ---------- U2.molaritySolver ----------
   Solutes: none of them is a mission compound. Mass 0.50 to 20.00 g by 0.50 g; flasks of 100.0, 250.0, 500.0 and 1000.0 mL. */
const SOLUTES=[{f:'KCl',name:'potassium chloride'},{f:'KNO3',name:'potassium nitrate'},{f:'Na2SO4',name:'sodium sulfate'},
  {f:'AlCl3·6H2O',name:'aluminum chloride hexahydrate'},{f:'K3PO4',name:'potassium phosphate'},{f:'C6H12O6',name:'glucose',mol:1},{f:'C12H22O11',name:'sucrose',mol:1}];
const FLASKS=[100.0,250.0,500.0,1000.0];
U2.molaritySolver=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  let si=0,g=7.50,vi=1;
  const sel=el('select');sel.setAttribute('aria-label','Solute');SOLUTES.forEach((s,i)=>{const op=el('option');op.value=String(i);op.textContent=s.name+', '+sub(s.f);sel.append(op)});
  const inp=el('input');inp.type='range';inp.min='0.5';inp.max='20';inp.step='0.5';inp.value=String(g);inp.setAttribute('aria-label','Mass of solute in grams');
  const lab=el('span','lab','');const sV=seg(FLASKS.map(v=>v.toFixed(1)+' mL'),i=>{vi=i;paint()},vi);sV.setAttribute('aria-label','Volumetric flask');sV.classList.add('u8wrap');
  const ctl=el('div','ctl');ctl.append(grp('Solute',sel),grp('Mass',inp,lab));root.append(ctl);const ctl2=el('div','ctl');ctl2.append(grp('Flask',sV));root.append(ctl2);
  const{c}=shell(root,+o.aspect||.5,'A volumetric flask filled to its mark with a solution. Controls choose the solute, its mass and the flask. The readouts give the molar mass, the moles of solute, the molarity, and the molarity of each ion the solute gives in water.');
  const rM=ro('Molar mass',''),rN=ro('Moles of solute',''),rC=ro('Molarity',''),rI=ro('Each ion','');const rs=el('div','ros');rs.append(rM,rN,rC,rI);root.append(rs);
  root.append(el('p','simnote','Molarity = moles of solute ÷ liters of solution (OpenStax 3.3). The flask is drawn larger for a larger volume, so the same moles spread out. The solid is dissolved first and the flask is then filled to the mark, so the volume is the volume of the solution. Molar masses are the course’s. Glucose and sucrose dissolve as whole molecules, so they give no ions. The dots stand for the amount of solute; they are not to scale.'));
  let st={};
  function paint(){const s=SOLUTES[si],V=FLASKS[vi],M0=mm(s.f),n=g/M0,M=S.molarity(n,{v:V,u:'mL'});lab.textContent=g.toFixed(2)+' g';
    rM.v.textContent=M0.toFixed(2)+NB+'g/mol';rN.v.textContent=sig(n)+NB+'mol';rC.v.textContent=sig(M)+NB+'M';
    rI.v.textContent=s.mol?'none: whole molecules':S.ionMolarities(s.f,M).map(x=>S.ionText(x.ion)+' '+sig(x.M)+NB+'M').join(', ');
    st={s,V,n,M};L.kick()}
  sel.onchange=()=>{si=+sel.value;paint()};inp.oninput=()=>{g=+inp.value;paint()};
  const rnd=(q=>()=>(q=(q*9301+49297)%233280)/233280)(5);const DOTS=Array.from({length:160},()=>[rnd(),rnd()]);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/46));
    const R=Math.min(h*.2,w*.12)*Math.cbrt(st.V/1000),G=flaskGeo(w*.28,h-22,R);
    drawFlask(x,G,G.mark,'rgba(120,180,230,.30)',{label:st.V.toFixed(1)+' mL flask',fs});
    /* dots: their number grows with the moles, drawn inside the bulb */
    const nd=Math.max(1,Math.min(DOTS.length,Math.round(st.n*400)));x.fillStyle=st.s.mol?'#8a6a2a':'#2f7d8c';
    for(let i=0;i<nd;i++){const[a,b]=DOTS[i];const ang=a*6.283,rr=Math.sqrt(b)*R*.82;x.beginPath();x.arc(G.cx+rr*Math.cos(ang),G.bulbC+rr*Math.sin(ang)*.9,2.2,0,6.29);x.fill()}
    x.fillStyle=css('--ink');x.textAlign='left';x.textBaseline='middle';const tx=w*.5;
    x.font=F(fs+2,700);x.fillText('M = mol ÷ L',tx,h*.22);
    x.font=F(fs,600);x.fillText(sig(st.n)+' mol ÷ '+(st.V/1000).toFixed(4)+' L',tx,h*.42);
    x.font=F(fs+1,700);x.fillText('= '+sig(st.M)+' M',tx,h*.6);
    x.font=F(fs-1,600);x.fillStyle=css('--muted');x.fillText(st.V.toFixed(1)+' mL = '+(st.V/1000).toFixed(4)+' L',tx,h*.78);return false});
  paint();return{root}};

/* ---------- U2.flaskPrep ----------
   Making 250.0 mL of 0.150 M potassium nitrate (3.79 g; worked example 7), in four steps; opens at the last step. A second
   mode stirs 1.000 mol of NaCl into 1.000 kg of water in a beaker: the solution's volume follows from its density at 25 °C,
   1.03621 g/cm³ (USGS Bulletin 1421-C, Table 1), 1021 mL, so its molarity is 0.979 M. */
const PREP={f:'KNO3',M:0.150,mL:250.0};
U2.flaskPrep=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  const g=S.massFor(PREP.M,{v:PREP.mL,u:'mL'},PREP.f);const n1=U8.NACL1M,Vs=(n1.g+1000*n1.kgWater)/n1.rho;
  const STEPS=[['Weigh the solid','Weigh '+g.toFixed(2)+' g of KNO₃ on a balance: 0.150 mol/L × 0.2500 L × 101.10 g/mol.'],
    ['Dissolve in part of the water','Put the solid in the 250.0 mL flask with about half its volume of distilled water, and swirl until it has all dissolved.'],
    ['Fill to the mark','Add water to just below the mark, then drop by drop until the bottom of the meniscus sits on the mark.'],
    ['Stopper and mix','Stopper the flask and turn it upside down several times. It now holds 250.0 mL of 0.150 M KNO₃.']];
  let mode=0,k=STEPS.length-1,shown=k,t=1,run=false;
  const sM=seg(['In a volumetric flask','1 mol NaCl in 1 kg of water'],i=>{mode=i;paint()},0);sM.setAttribute('aria-label','Method');sM.classList.add('u8wrap');
  const bB=btn('Back','btn'),bN=btn('Next step','btn'),bR=btn('Start again','btn');const ctl=el('div','ctl');ctl.append(grp('',sM));root.append(ctl);
  const ctl2=el('div','ctl');ctl2.append(bR,bB,bN);root.append(ctl2);
  const{c}=shell(root,+o.aspect||.56,'Making a solution in a volumetric flask, in four steps: weighing the solid, dissolving it in about half the water, filling to the mark until the bottom of the meniscus sits on the line, and mixing. A second view shows 1 mole of sodium chloride stirred into 1 kilogram of water in a beaker, which makes about 1.02 liters of solution, not 1 liter.');
  const rS=ro('Step',''),rV=ro('Volume of solution',''),rC=ro('Molarity','');const rs=el('div','ros');rs.append(rS,rV,rC);root.append(rs);
  const say=el('p','u8why');say.setAttribute('role','status');root.append(say);
  root.append(el('p','simnote','A drawing, not to scale. The 1.02 L comes from the density of 1.000 mol of NaCl in 1.000 kg of water at 25 °C, 1.03621 g/cm³ (USGS Bulletin 1421-C, 1977): 1058.44 g ÷ 1.03621 g/mL = 1021 mL.'));
  function paint(){bB.disabled=mode===1||k===0;bN.disabled=mode===1||k===STEPS.length-1;bR.disabled=mode===1;
    if(mode===0){rS.v.textContent=(k+1)+' of '+STEPS.length+': '+STEPS[k][0];say.textContent=STEPS[k][1];
      rV.v.textContent=k>=2?'250.0 mL':k===1?'less than 250.0 mL':'none yet';rC.v.textContent=k>=2?'0.150 M':'not yet known'}
    else{rS.v.textContent='58.44 g NaCl + 1.000 kg of water';say.textContent='The solid takes up room, and the volumes do not simply add (Lesson 8.1). The solution is about 1.02 L, so 1.000 mol in it is about 0.98 M, not 1.00 M. To make 1.00 M, dissolve the solid and fill a 1 L flask to the mark.';
      rV.v.textContent=Math.round(Vs)+' mL';rC.v.textContent=sig(1/(Vs/1000))+' M'}L.kick()}
  const go=d=>{shown=k;k=Math.max(0,Math.min(STEPS.length-1,k+d));if(REDUCED){t=1}else{t=0;run=true;L.run=true}paint()};
  bN.onclick=()=>go(1);bB.onclick=()=>go(-1);bR.onclick=()=>{k=0;shown=0;t=1;paint()};
  const lvl=[0,.55,null,null];
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/48));
    if(run&&dt){t+=dt/1.2;if(t>=1){t=1;run=false;L.run=false}}
    if(mode===0){const R=Math.min(h*.19,w*.11),G=flaskGeo(w*.55,h-24,R);
      const yOf=s=>s===0?null:s===1?levelY(G,lvl[1]):G.mark;const a=yOf(shown),b=yOf(k);
      const y=b==null?(a==null||t>=1?null:a+(G.base-a)*t):a==null?G.base-(G.base-b)*t:a+(b-a)*t;
      drawFlask(x,G,y,'rgba(120,180,230,.30)',{label:'250.0 mL',fs});
      /* the balance, step 1 */
      const bx=w*.18,by=h-40;x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.3;x.fillRect(bx-55,by,110,26);x.strokeRect(bx-55,by,110,26);
      x.fillStyle=css('--ink');x.font=F(fs,700,'--mono');x.textAlign='center';x.textBaseline='middle';x.fillText(k===0?g.toFixed(2)+' g':'0.00 g',bx,by+13);
      x.fillStyle=css('--line');x.fillRect(bx-40,by-6,80,6);
      if(k===0){x.fillStyle='#f3f1ea';x.beginPath();x.moveTo(bx-22,by-6);x.quadraticCurveTo(bx,by-30,bx+22,by-6);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.stroke()}
      if(k===1){for(let i=0;i<14;i++){const a=i*2.4,r=R*.6*Math.sqrt((i+.5)/14);x.beginPath();x.arc(G.cx+r*Math.cos(a),G.base-R*.35+r*Math.sin(a)*.3,2,0,6.29);x.fillStyle=t<1?'#c8c2b2':'rgba(200,194,178,.25)';x.fill()}}
      if(k===2){/* the meniscus, enlarged */const zr=Math.min(w*.11,h*.25),zx=w-zr-Math.max(60,w*.09),zy=h*.36;x.save();x.beginPath();x.arc(zx,zy,zr,0,6.29);x.fillStyle=css('--paper');x.fill();x.clip();
        x.fillStyle='rgba(120,180,230,.40)';x.beginPath();x.moveTo(zx-zr*.5,zy-zr*.12);x.quadraticCurveTo(zx,zy+zr*.2,zx+zr*.5,zy-zr*.12);x.lineTo(zx+zr*.5,zy+zr);x.lineTo(zx-zr*.5,zy+zr);x.fill();
        x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();x.moveTo(zx-zr*.5,zy-zr);x.lineTo(zx-zr*.5,zy+zr);x.moveTo(zx+zr*.5,zy-zr);x.lineTo(zx+zr*.5,zy+zr);x.stroke();
        x.strokeStyle='#d64541';x.beginPath();x.moveTo(zx-zr*.62,zy+zr*.08);x.lineTo(zx+zr*.62,zy+zr*.08);x.stroke();x.restore();
        x.strokeStyle=css('--ink');x.lineWidth=1.2;x.beginPath();x.arc(zx,zy,zr,0,6.29);x.stroke();x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';x.fillText('meniscus on the mark',zx,zy+zr+4)}
      if(k===3){x.fillStyle=css('--ink');x.fillRect(G.cx-G.nw-2,G.neckTop-12,G.nw*2+4,12);x.fillStyle=css('--muted');x.font=F(fs,600);x.textAlign='center';x.textBaseline='bottom';x.fillText('stoppered; turned over to mix',G.cx,G.neckTop-16)}}
    else{/* a beaker: 1.000 kg of water, then the salt stirred in; the level rises past the 1 L line */
      const bw=Math.min(w*.3,h*.55),bh=bw*1.15,bx=w*.3-bw/2,by=h-20-bh,L1=by+bh*.18;
      const lv=by+bh*.18-(bh*.82)*(Vs/1000-1)/1;x.fillStyle='rgba(120,180,230,.30)';x.fillRect(bx,lv,bw,by+bh-lv);
      x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
      x.strokeStyle='#d64541';x.lineWidth=1.3;x.beginPath();x.moveTo(bx-6,L1);x.lineTo(bx+16,L1);x.stroke();
      x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';x.fillText('1.000 L',bx-8,L1);x.textAlign='left';x.fillText(Math.round(Vs)+' mL',bx+bw+6,lv);
      x.fillStyle=css('--ink');x.font=F(fs+1,700);x.textAlign='left';const tx=w*.56;
      x.fillText('1.000 mol NaCl (58.44 g)',tx,h*.25);x.fillText('+ 1.000 kg of water',tx,h*.25+fs*1.6);
      x.font=F(fs,600);x.fillText('→ '+Math.round(Vs)+' mL of solution',tx,h*.25+fs*3.4);x.fillText('1.000 mol ÷ '+(Vs/1000).toFixed(3)+' L = '+sig(1/(Vs/1000))+' M',tx,h*.25+fs*5.2)}
    return run});
  paint();return{root}};

/* ---------- U2.dilutionIons ----------
   0.300 M sodium sulfate, 4 formula units drawn (8 Na+ and 4 SO4 2-), diluted 2, 4 or 10 times. The same 12 ions are drawn on
   both sides; only the volume changes. */
const DIL=[2,4,10];
U2.dilutionIons=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let di=1;
  const sD=seg(DIL.map(d=>d+' times the volume'),i=>{di=i;paint()},di);sD.setAttribute('aria-label','Final volume');sD.classList.add('u8wrap');
  const ctl=el('div','ctl');ctl.append(grp('Dilute to',sD));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'Two containers of sodium sulfate solution. On the left, 8 sodium ions and 4 sulfate ions in a small volume. On the right, after dilution, the same 8 sodium ions and 4 sulfate ions spread through a larger volume. A control sets the final volume to 2, 4 or 10 times the first.');
  const rB=ro('Ions before',''),rA=ro('Ions after',''),rM=ro('Molarity, was 0.300 M','');const rs=el('div','ros');rs.append(rB,rA,rM);root.append(rs);
  root.append(el('p','simnote','A sketch: a real solution holds far more ions, and water molecules are not drawn. The area of each square stands for its volume. 10.0 mL of 0.300 M Na₂SO₄ is diluted. The number of ions, and so the moles, is the same before and after; only the volume grows, so the molarity falls by the same factor.'));
  /* the ions sit on a 4 × 3 grid, nudged a little, so none overlap however small the square; Na+ and SO4 2- mixed */
  const rnd=(q=>()=>(q=(q*9301+49297)%233280)/233280)(17);const ORDER=[0,8,1,2,9,3,4,10,5,6,11,7];
  const P=ORDER.map(i=>{const cI=i%4,rI=Math.floor(i/4);return[(cI+.5+(rnd()-.5)*.35)/4,(rI+.5+(rnd()-.5)*.35)/3]});
  function paint(){const d=DIL[di];rB.v.textContent='8 Na⁺, 4 SO₄²⁻ in 10.0 mL';rA.v.textContent='8 Na⁺, 4 SO₄²⁻ in '+(10*d).toFixed(1)+' mL';rM.v.textContent=sig(0.300/d)+' M';L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const d=DIL[di],fs=Math.max(10,Math.min(12.5,w/48));
    /* each liquid is drawn as a square whose area stands for its volume: the diluted one is d times the area */
    const base=h-26,big=Math.min(h-60,w*.4),s1=big*Math.sqrt(d/10),s0=s1/Math.sqrt(d),maxH=big;
    const box=(cx,side,lab)=>{const x0=cx-side/2,y0=base-side;x.fillStyle='rgba(120,180,230,.28)';x.fillRect(x0,y0,side,side);x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(x0,y0,side,side);
      x.fillStyle=css('--muted');x.font=F(fs,600);x.textAlign='center';x.textBaseline='top';x.fillText(lab,cx,base+5);return{x0,y0,hh:side,ww:side}};
    const ions=(b)=>P.forEach(([a,q],i)=>{const px=b.x0+a*b.ww,py=b.y0+q*b.hh;const na=i<8;x.beginPath();x.arc(px,py,na?4.5:6.5,0,6.29);x.fillStyle=na?'#9a5ae6':'#c9a227';x.fill();
      x.fillStyle='#fff';x.font=F(7.5,800);x.textAlign='center';x.textBaseline='middle';x.fillText(na?'+':'2−',px,py)});
    const L0=box(w*.22,s0,'10.0 mL, before'),R0=box(w*.66,s1,(10*d).toFixed(1)+' mL, after');ions(L0);ions(R0);
    const ay=base-s0*.5,ax0=w*.22+s0/2+10,ax1=w*.66-s1/2-12;x.strokeStyle=css('--muted');x.lineWidth=2;x.beginPath();x.moveTo(ax0,ay);x.lineTo(ax1,ay);x.stroke();
    x.beginPath();x.moveTo(ax1,ay);x.lineTo(ax1-8,ay-5);x.lineTo(ax1-8,ay+5);x.fillStyle=css('--muted');x.fill();
    x.textAlign='right';x.textBaseline='top';x.font=F(fs-1,600);let kx=w-8;for(const[col,nm]of[['#c9a227','SO₄²⁻'],['#9a5ae6','Na⁺']]){x.fillStyle=css('--muted');x.fillText(nm,kx,6);const tw=x.measureText(nm).width;x.beginPath();x.arc(kx-tw-8,12,4.5,0,6.29);x.fillStyle=col;x.fill();kx-=tw+24}
    return false});
  paint();return{root}};

/* ---------- U2.dilutionBench ----------
   Stocks avoid the missions' compounds and numbers. Pipettes 5.00, 10.00, 25.00 mL; flasks 100.0, 250.0, 500.0 mL.
   The acid view carries no numbers: it shows the order of mixing, as a simulation, with the Illinois rule quoted. */
const STOCKS=[{f:'KCl',M:2.00},{f:'Na2SO4',M:0.500},{f:'KNO3',M:1.50},{acid:true}];
const PIP=[5.00,10.00,25.00],VOL=[100.0,250.0,500.0];
U2.dilutionBench=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let si=0,pi=2,vi=2,way=0;
  const sS=seg(STOCKS.map(s=>s.acid?'Concentrated acid':s.M.toFixed(s.M<1?3:2)+' M '+sub(s.f)),i=>{si=i;paint()},si);sS.setAttribute('aria-label','Stock solution');sS.classList.add('u8wrap');
  const sP=seg(PIP.map(v=>v.toFixed(2)+' mL'),i=>{pi=i;paint()},pi);sP.setAttribute('aria-label','Pipette');
  const sV=seg(VOL.map(v=>v.toFixed(1)+' mL'),i=>{vi=i;paint()},vi);sV.setAttribute('aria-label','Flask');
  const sW=seg(['Acid into water','Water into acid'],i=>{way=i;paint()},0);sW.setAttribute('aria-label','Order of mixing');
  const ctl=el('div','ctl');ctl.append(grp('Stock',sS));root.append(ctl);const ctl2=el('div','ctl');const gP=grp('Pipette',sP),gV=grp('Flask',sV),gW=grp('Order',sW);ctl2.append(gP,gV,gW);root.append(ctl2);
  const{c}=shell(root,+o.aspect||.5,'A dilution bench: a pipette takes a measured volume of a stock solution into a volumetric flask, which is then filled with water to the mark. The readouts give the moles taken and the new molarity. A separate view, a simulation only, shows the order of mixing for a concentrated acid: acid poured into water, or water poured into acid, which can boil violently and splash.');
  const rN=ro('Moles taken',''),rM=ro('New molarity, M₂',''),rW=ro('Water added, about','');const rs=el('div','ros');rs.append(rN,rM,rW);root.append(rs);
  const say=el('p','u8why');say.setAttribute('role','status');root.append(say);
  root.append(el('p','simnote','A simulation. M₁V₁ = M₂V₂, with V₂ the volume of the whole diluted solution: the flask is filled to the mark, so the water added is only about V₂ − V₁. The acid view is not a procedure to carry out. In this course, a concentrated acid is diluted only on paper and in the dilution-bench simulation.'));
  function paint(){const s=STOCKS[si];gP.hidden=gV.hidden=!!s.acid;gW.hidden=!s.acid;
    if(s.acid){rN.v.textContent='not shown';rM.v.textContent='not shown';rW.v.textContent='not shown';
      say.textContent=way?'Simulation: water poured into a concentrated acid. “Adding water to concentrated acid may cause violent boiling of the solution and splashing” (University of Illinois Division of Research Safety).':'Simulation: the acid is poured slowly into the water. “Always dilute by adding acid to water and not water to acid” (University of Illinois Division of Research Safety).'}
    else{const V1=PIP[pi],V2=VOL[vi];rN.v.textContent=sig(S.moles(s.M,{v:V1,u:'mL'}))+NB+'mol';rM.v.textContent=sig(S.dilute({M1:s.M,V1,V2}))+NB+'M';rW.v.textContent=(S.waterAdded(V1,V2)).toFixed(1)+NB+'mL';
      say.textContent=s.M.toFixed(s.M<1?3:2)+' M × '+V1.toFixed(2)+' mL = M₂ × '+V2.toFixed(1)+' mL'}L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=STOCKS[si],fs=Math.max(10,Math.min(12.5,w/48));
    x.fillStyle='#d64541';x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='top';x.fillText('SIMULATION',6,6);
    if(!s.acid){const V1=PIP[pi],V2=VOL[vi],M2=S.dilute({M1:s.M,V1,V2});
      /* stock beaker, pipette, flask */
      const bw=w*.15,bh=h*.35,bx=w*.08,by=h-26-bh;x.fillStyle='rgba(47,125,140,.45)';x.fillRect(bx,by+bh*.3,bw,bh*.7);x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(bx,by,bw,bh);
      x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';x.fillText('stock',bx+bw/2,h-22);
      const px=w*.36,pt=h*.12,pb=h*.62;x.strokeStyle=css('--ink');x.lineWidth=1.3;x.beginPath();x.moveTo(px,pt);x.lineTo(px,pt+(pb-pt)*.35);x.moveTo(px,pb);x.lineTo(px,pb-(pb-pt)*.3);x.stroke();
      x.beginPath();x.ellipse(px,pt+(pb-pt)*.5,7,(pb-pt)*.15,0,0,6.29);x.fillStyle='rgba(47,125,140,.45)';x.fill();x.stroke();x.fillStyle=css('--muted');x.fillText(V1.toFixed(2)+' mL pipette',px,pb+6);
      const R=Math.min(h*.17,w*.1),G=flaskGeo(w*.66,h-24,R);const a=Math.min(.9,.15+.75*Math.min(1,M2/s.M*4));
      drawFlask(x,G,G.mark,`rgba(47,125,140,${(.45*M2/s.M+.08).toFixed(3)})`,{label:V2.toFixed(1)+' mL flask',fs});
      x.fillStyle=css('--ink');x.font=F(fs+1,700);x.textAlign='right';x.textBaseline='top';x.fillText('M₂ = '+sig(M2)+' M',w-8,8)}
    else{/* acid view: a flask of water and a beaker of acid; the order chosen; splashes for water into acid */
      const bw=w*.2,bh=h*.42,base=h-26;const A=[w*.22,'acid'],Wt=[w*.62,'water'];const recv=way?A:Wt,pour=way?Wt:A;
      x.strokeStyle=css('--ink');x.lineWidth=1.5;const cup=(cx,lab,fill,tint)=>{x.fillStyle=tint;x.fillRect(cx-bw/2,base-bh*fill,bw,bh*fill);x.strokeRect(cx-bw/2,base-bh,bw,bh);x.fillStyle=css('--muted');x.font=F(fs,600);x.textAlign='center';x.textBaseline='top';x.fillText(lab,cx,base+4)};
      cup(recv[0],recv[1]==='acid'?'concentrated acid':'water',.55,recv[1]==='acid'?'rgba(230,170,60,.35)':'rgba(120,180,230,.30)');
      const sx=pour[0],sy=base-bh*1.25;x.save();x.translate(sx,sy);x.rotate(way?-.5:.5);x.strokeRect(-bw*.3,-bh*.3,bw*.6,bh*.5);x.restore();
      x.strokeStyle=pour[1]==='acid'?'rgba(230,170,60,.8)':'rgba(120,180,230,.9)';x.lineWidth=3;x.beginPath();x.moveTo(sx+(way?-bw*.25:bw*.25),sy);x.quadraticCurveTo((sx+recv[0])/2,sy-10,recv[0],base-bh*.55);x.stroke();
      if(way){x.fillStyle='rgba(230,170,60,.85)';for(let i=0;i<9;i++){const a=-Math.PI*(.15+.7*i/8),r=bh*.3+((i*37)%11);x.beginPath();x.arc(recv[0]+Math.cos(a)*r,base-bh*.55+Math.sin(a)*r,3,0,6.29);x.fill()}
        x.fillStyle='#d64541';x.font=F(fs+1,700);x.textAlign='center';x.fillText('may boil violently and splash',recv[0],base-bh-38)}
      else{x.fillStyle='#1f8a4c';x.font=F(fs+1,700);x.textAlign='center';x.fillText('acid into water, slowly',recv[0],base-bh-38)}}
    return false});
  paint();return{root}};

/* ---------- U2.serialDilution ----------
   EPA Method 9214: 5.8, 0.2210 g of NaF made up to 100 mL is 1,000 mg/L of F-; 5.9, 10.0 mL of that made up to 100 mL is 100
   mg/L. The course's standards: 1.00, 2.00 or 4.00 mL of the 100 mg/L solution, made up to 100.0 mL. The stock's mass is not
   shown (a mission asks for it). */
U2.serialDilution=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  const Fd=U8.FLUORIDE,st=Fd.standards,mid=S.dilute({M1:Fd.stock.mgL,V1:Fd.steps[0].take,V2:Fd.steps[0].to});let ti=st.take.length-1;
  const sT=seg(st.take.map(v=>v.toFixed(2)+' mL'),i=>{ti=i;paint()},ti);sT.setAttribute('aria-label','Volume of the 100 mg/L solution taken for the standard');
  const ctl=el('div','ctl');ctl.append(grp('Step 2 takes',sT));root.append(ctl);
  const{c}=shell(root,+o.aspect||.46,'Three volumetric flasks in a row. The first holds the fluoride stock, 1000 milligrams per liter. 10.0 milliliters of it, made up to 100 milliliters, give 100 milligrams per liter. Then 1, 2 or 4 milliliters of that, made up to 100 milliliters, give a standard of 1, 2 or 4 milligrams per liter.');
  const r1=ro('Stock (EPA 9214, 5.8)',''),r2=ro('Step 1 (EPA 9214, 5.9)',''),r3=ro('Step 2: the standard','');const rs=el('div','ros');rs.append(r1,r2,r3);root.append(rs);
  root.append(el('p','simnote','The stock and step 1 follow U.S. EPA Method 9214, a method for fluoride in water samples, drinking water and groundwater among them. The 1, 2 and 4 mg/L standards are chosen for this lesson to reach up to 4 mg/L, the federal standard; the method lists its own series. mol/L uses fluoride’s molar mass, 18.998 g/mol.'));
  const lab=v=>sig(v)+' mg/L, '+sig(S.mgLtoM(v,'F'))+' M';
  function paint(){const v=st.take[ti],fin=S.dilute({M1:mid,V1:v,V2:st.to});r1.v.textContent=lab(Fd.stock.mgL);r2.v.textContent=lab(mid);r3.v.textContent=lab(fin);L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(9.5,Math.min(12,w/52));const v=st.take[ti],fin=S.dilute({M1:mid,V1:v,V2:st.to});
    const R=Math.min(h*.17,w*.075),cx=[w*.16,w*.5,w*.84],vals=[Fd.stock.mgL,mid,fin];
    cx.forEach((X,i)=>{const G=flaskGeo(X,h-34,R);drawFlask(x,G,G.mark,`rgba(47,125,140,${(.08+.5*Math.log10(vals[i]+1)/3).toFixed(3)})`,{label:(i?'100.0':'100')+' mL',fs});
      x.fillStyle=css('--ink');x.font=F(fs+1,700);x.textAlign='center';x.textBaseline='top';x.fillText(sig(vals[i])+' mg/L',X,h-18)});
    const arrow=(a,b,txt)=>{const y=h*.3;x.strokeStyle=css('--muted');x.lineWidth=2;x.beginPath();x.moveTo(a+R*1.4,y);x.lineTo(b-R*1.4,y);x.stroke();x.beginPath();x.moveTo(b-R*1.4,y);x.lineTo(b-R*1.4-8,y-5);x.lineTo(b-R*1.4-8,y+5);x.fillStyle=css('--muted');x.fill();
      x.font=F(fs,600);x.textAlign='center';x.textBaseline='bottom';const[t1,t2]=txt.split(' → ');if(w<620){x.font=F(fs-1,600);x.fillText(t1,(a+b)/2,y-5-fs*1.15);x.fillText('→ '+t2,(a+b)/2,y-5)}else x.fillText(txt,(a+b)/2,y-5)};
    arrow(cx[0],cx[1],Fd.steps[0].take.toFixed(1)+' mL → 100 mL');arrow(cx[1],cx[2],v.toFixed(2)+' mL → '+st.to.toFixed(1)+' mL');return false});
  paint();return{root}};
})();
