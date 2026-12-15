/* ===== Lesson 10.5 simulations: thermochemical equations.
   U2.u10Scale   three thermochemical equations, multiplied by ½, 1, 2 or 3 and run forward or reversed: the coefficients and
                 ΔH change together, drawn as an energy-level arrow beside the original's
   U2.u10Fuels   six fuels' heat released per mole and per gram, as bars that change places, and the grams of the picked
                 fuel that release 1,000 kJ
   U2.u10Hess    Honors: Hess's staircase from carbon to carbon dioxide, in two steps or one
   ΔH values from U2.U10.COMB, U2.U10.RXN and U2.U10.HESS (OpenStax Table 5.2 and Appendix G; propane NIST); course molar
   masses from U2.chem. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,arrow}=U2;
const U10=U2.U10,TH=U2.thermo,fx=U10.fx,NB=' ';
const RED='#d64541',BLUE='#3d74c4',GOLD='#c9971c',GREEN='#2f7d8c';
const sgn=v=>(v>0?'+':v<0?'−':'')+fx(Math.abs(v),1);

/* ---------- U2.u10Scale ---------- */
const SC=[
  {name:'Methane burns',re:[[1,'CH₄(g)'],[2,'O₂(g)']],pr:[[1,'CO₂(g)'],[2,'H₂O(l)']],dH:U10.RXN.methane.dH},
  {name:'Hydrogen burns',re:[[2,'H₂(g)'],[1,'O₂(g)']],pr:[[2,'H₂O(l)']],dH:U10.RXN.hydrogen.dH},
  {name:'Iron rusts',re:[[4,'Fe(s)'],[3,'O₂(g)']],pr:[[2,'Fe₂O₃(s)']],dH:U10.RXN.warmer.dH}];
const FAC=[.5,1,2,3];
/* a coefficient as printed: 1 is left out, halves as ½ or n/2 */
const coef=v=>v===1?'':Number.isInteger(v)?String(v):v===.5?'½':`${v*2}/2 `;
const side=(sp,f)=>sp.map(([n,s])=>coef(n*f)+s).join(' + ');
U2.u10Scale=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let k=0,fi=1,rev=false;
  const ctl=el('div','ctl u10wrap');const sR=seg(SC.map(s=>s.name),i=>{k=i;show()},0);sR.setAttribute('aria-label','Choose the reaction');ctl.append(grp('Reaction',sR));
  const sF=seg(FAC.map(f=>f===.5?'× ½':'× '+f),i=>{fi=i;show()},1);sF.setAttribute('aria-label','Multiply the coefficients by');ctl.append(grp('Multiply by',sF));
  const sD=seg(['Forward','Reversed'],i=>{rev=!!i;show()},0);sD.setAttribute('aria-label','Direction');ctl.append(grp('Direction',sD));root.append(ctl);
  const{c}=shell(root,+o.aspect||.46,'Two energy-level arrows side by side. The faint one on the left is the equation as first written; the solid one on the right is the equation after it is multiplied and perhaps reversed. A downward arrow is a negative delta H, an upward arrow a positive one, and its length is to scale with delta H.');
  const rE=ro('Equation',''),rH=ro('ΔH',''),rK=ro('Heat','');rE.classList.add('wide');const rs=el('div','ros');rs.append(rE,rH,rK);root.append(rs);
  rE.hold&&rE.hold(SC.flatMap(s=>FAC.map(f=>side(s.re,f)+' → '+side(s.pr,f))));rH.hold&&rH.hold(['−4,945.2 kJ']);rK.hold&&rK.hold(['released, exothermic','absorbed, endothermic']);
  root.append(el('p','simnote','ΔH is multiplied by the same factor as the coefficients, and reversing an equation changes its sign. Arrow lengths are to scale within each reaction.'));
  const now=()=>{const s=SC[k],f=FAC[fi];return{s,f,dH:(rev?-1:1)*s.dH*f,eq:rev?side(s.pr,f)+' → '+side(s.re,f):side(s.re,f)+' → '+side(s.pr,f)}};
  function show(){const n=now();rE.v.textContent=n.eq;rH.v.textContent=sgn(n.dH)+NB+'kJ';rK.v.textContent=n.dH<0?'released, exothermic':'absorbed, endothermic';L.kick()}
  const L=loop(c,()=>{const n=now(),{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const t=fs*2,b=h-fs*1.6,mid=(t+b)/2,unit=(b-t)/2/(3*Math.abs(n.s.dH));
    /* a zero line through the middle: the reactants of each arrow start on it */
    x.strokeStyle=css('--line');x.lineWidth=1;x.setLineDash([4,3]);x.beginPath();x.moveTo(fs,mid);x.lineTo(w-fs,mid);x.stroke();x.setLineDash([]);
    const bar=(cx,dH,col,lab,faint)=>{const y1=mid-dH*unit;x.globalAlpha=faint?.45:1;x.strokeStyle=css('--ink');x.lineWidth=3;
      x.beginPath();x.moveTo(cx-w*.09,mid);x.lineTo(cx+w*.09,mid);x.moveTo(cx-w*.09,y1);x.lineTo(cx+w*.09,y1);x.stroke();
      x.strokeStyle=col;x.fillStyle=col;x.lineWidth=faint?2:3;arrow(x,cx,mid,cx,y1+(dH<0?-1:1)*2,faint?7:10);
      x.fillStyle=css('--ink');x.font=F(fs,700);x.textAlign='left';x.textBaseline='middle';x.fillText('ΔH = '+sgn(dH)+' kJ',cx+w*.1,(mid+y1)/2);
      x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline=dH<0?'bottom':'top';x.fillText(lab,cx,dH<0?mid-5:mid+5);x.globalAlpha=1};
    bar(w*.16,n.s.dH,n.s.dH<0?RED:BLUE,'as first written',true);
    bar(w*.6,n.dH,n.dH<0?RED:BLUE,(n.f===1?'× 1':n.f===.5?'× ½':'× '+n.f)+(rev?', reversed':''),false);
    return false});
  show();return{root}};

/* ---------- U2.u10Fuels ---------- */
const FU=U10.FUELS.map(f=>{const C=U10.COMB[f];return{f,name:C.name,mol:-C.dH,g:TH.fuelPerGram(C.dH,f),M:U2.chem.molarMass(f).g}});
U2.u10Fuels=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let per=0,pick=0;
  const ctl=el('div','ctl u10wrap');const sV=seg(['Per mole','Per gram'],i=>{per=i;show()},0);sV.setAttribute('aria-label','Compare per mole or per gram');ctl.append(grp('Compare',sV));
  const sP=seg(FU.map(u=>u.name[0].toUpperCase()+u.name.slice(1)),i=>{pick=i;show()},0);sP.setAttribute('aria-label','Pick a fuel');ctl.append(grp('Fuel',sP));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'Horizontal bars for six fuels: methane, propane, isooctane, ethanol, hydrogen and carbon. Per mole, isooctane has the longest bar and hydrogen the shortest; per gram, hydrogen has by far the longest bar and ethanol the shortest. The picked fuel is outlined.');
  const rM=ro('Heat per mole',''),rMM=ro('Molar mass',''),rG=ro('Heat per gram',''),rK=ro('Grams for 1,000 kJ','');const rs=el('div','ros');rs.append(rM,rMM,rG,rK);root.append(rs);
  root.append(el('p','simnote','Products CO₂(g) and H₂O(l), 25 °C (OpenStax Table 5.2; propane, NIST). Isooctane models gasoline; carbon models charcoal and coal. Per gram = kJ per mol ÷ g per mol.'));
  function show(){const u=FU[pick];rM.v.textContent=fx(u.mol,1)+NB+'kJ';rMM.v.textContent=fx(u.M,3)+NB+'g/mol';rG.v.textContent=fx(u.g,1)+NB+'kJ/g';rK.v.textContent=fx(1000/u.g,1)+NB+'g';L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const val=u=>per?u.g:u.mol,max=Math.max(...FU.map(val)),rank=FU.map(val).slice().sort((a,b)=>b-a);
    const l=fs*7.2,r=w-fs*8.5,t=fs*.8,row=(h-t*2)/FU.length;
    FU.forEach((u,i)=>{const y=t+row*i,bh=row*.58,v=val(u),bw=(r-l)*v/max,on=i===pick;
      x.fillStyle=css('--ink');x.font=F(fs,on?800:600);x.textAlign='right';x.textBaseline='middle';x.fillText(u.name,l-8,y+row/2);
      x.fillStyle=per?GOLD:GREEN;x.globalAlpha=on?1:.7;x.fillRect(l,y+(row-bh)/2,bw,bh);x.globalAlpha=1;
      if(on){x.strokeStyle=css('--ink');x.lineWidth=2;x.strokeRect(l-1,y+(row-bh)/2-1,bw+2,bh+2)}
      x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='left';x.fillText(fx(v,1)+(per?' kJ/g':' kJ/mol'),l+bw+6,y+row/2);
      x.fillStyle=css('--muted');x.font=F(fs-2,700);x.textAlign='right';x.fillText('#'+(rank.indexOf(v)+1),l-8,y+row/2+fs*.95)});
    return false});
  show();return{root}};

/* ---------- U2.u10Hess (Honors) ---------- */
U2.u10Hess=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let mode=2;
  const H=U10.HESS;const ctl=el('div','ctl');const sM=seg(['Two steps','One step','Both'],i=>{mode=i;show()},2);sM.setAttribute('aria-label','Show the route');ctl.append(grp('Route',sM));root.append(ctl);
  const{c}=shell(root,+o.aspect||.56,'A staircase of three energy levels. Top: carbon and oxygen. Middle, 110.5 kilojoules lower: carbon monoxide and half a mole of oxygen. Bottom, 393.5 kilojoules below the top: carbon dioxide. Two downward arrows step from top to middle to bottom; one long arrow goes straight from top to bottom. The two steps add up to the one.');
  const rS=ro('Sum of the steps','');rS.classList.add('wide');const rs=el('div','ros');rs.append(rS);root.append(rs);
  root.append(el('p','simnote','Measured: C → CO₂, −393.5 kJ, and CO → CO₂, −283.0 kJ (OpenStax Table 5.2). Hess’s law gives the step that is hard to measure: C → CO, −110.5 kJ. Levels to scale.'));
  function show(){rS.v.textContent=`(${sgn(H.CtoCO)}) + (${sgn(H.COtoCO2)}) = ${sgn(H.CtoCO2)} kJ`;L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const t=fs*2.2,b=h-fs*1.4,Y=v=>t+(-v)/(-H.CtoCO2)*(b-t);
    const lvl=(a,z,v,txt)=>{x.strokeStyle=css('--ink');x.lineWidth=3;x.beginPath();x.moveTo(a,Y(v));x.lineTo(z,Y(v));x.stroke();x.fillStyle=css('--ink');x.font=F(fs,700);x.textAlign='left';x.textBaseline='bottom';x.fillText(txt,a+2,Y(v)-5)};
    lvl(w*.06,w*.94,0,'C(s) + O₂(g)');lvl(w*.36,w*.94,H.CtoCO,'CO(g) + ½O₂(g)');lvl(w*.06,w*.94,H.CtoCO2,'CO₂(g)');
    const lab=(cx,v0,v1,txt,col)=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=3;arrow(x,cx,Y(v0)+2,cx,Y(v1)-2,10);x.font=F(fs,800);x.textAlign='left';x.textBaseline='middle';x.fillText(txt,cx+8,(Y(v0)+Y(v1))/2)};
    if(mode!==1){lab(w*.62,0,H.CtoCO,sgn(H.CtoCO)+' kJ',GOLD);lab(w*.8,H.CtoCO,H.CtoCO2,sgn(H.COtoCO2)+' kJ',RED)}
    if(mode!==0)lab(w*.3,0,H.CtoCO2,sgn(H.CtoCO2)+' kJ',BLUE);
    return false});
  show();return{root}};
})();
