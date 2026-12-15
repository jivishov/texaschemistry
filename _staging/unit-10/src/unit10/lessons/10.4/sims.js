/* ===== Lesson 10.4 simulations: exothermic and endothermic processes.
   U2.u10Sorter   eight everyday processes to sort as exothermic or endothermic, each answer explained by its system and
                  what its surroundings do
   U2.u10Curve    the heating curve of water: heat added at a steady rate to ice at −20 °C until it is steam at 120 °C, at
                  1 atm, with each part named and its heat given
   U2.u10Diagram  energy diagrams for five reactions with sourced ΔH, and a bonds view: energy absorbed breaking bonds, energy
                  released forming them
   Water's data from OpenStax 10.3 (U2.U10.WATER); ΔH values from U2.U10.RXN. Every energy diagram draws ΔH to one scale shared by all
   five reactions (2,800 kJ spans 55% of the height); the activation-energy hump is not to scale. In the bonds view only
   the difference, ΔH, is to scale. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED,arrow}=U2;
const U10=U2.U10,TH=U2.thermo,fx=U10.fx,NB=' ';
const RED='#d64541',BLUE='#3d74c4',GOLD='#c9971c',GREEN='#2f7d8c';

/* ---------- U2.u10Sorter ---------- */
U2.u10Sorter=function(root,opts={}){root.classList.add('sim','u10sim');let right=0,done=0;
  const P=U10.PROCESSES,score=el('p','simnote');score.setAttribute('role','status');
  const grid=el('div','sortgrid');P.forEach(p=>{const card=el('div','sortcard');card.append(el('p','',`<b>${p.name}</b>`));
    const fb=el('small','');fb.hidden=true;let answered=false;
    const s=seg(['Exothermic','Endothermic'],i=>{const ok=(i===1)===!!p.endo;card.classList.toggle('ok',ok);card.classList.toggle('no',!ok);fb.hidden=false;
      fb.innerHTML=`${ok?'Yes.':'Not quite.'} System: ${p.sys}. ${p.light?'It absorbs energy':p.endo?'It absorbs heat':'It releases heat'}: ${p.t}. ΔH ${p.endo?'&gt;':'&lt;'} 0.`;
      if(!answered){answered=true;done++;if(ok)right++}score.textContent=`${done} of ${P.length} sorted, ${right} right on the first try.`},-1);
    s.setAttribute('aria-label','Classify: '+p.name);card.append(s,fb);grid.append(card)});
  root.append(grid,score);score.textContent=`0 of ${P.length} sorted.`;
  root.append(el('p','simnote','Name the system first. When heat is what is exchanged, a thermometer in the surroundings shows the opposite of what the system does.'));return{root}};

/* ---------- U2.u10Curve ---------- */
const W=U10.WATER,T1=-20,T2=120;
const SEGN={ice:'ice warms',melt:'ice melts at 0 °C',water:'water warms',boil:'water boils at 100 °C',steam:'steam warms'};
/* the Part readout, kept short so it fits its box; the short label for a part of the curve too narrow for its full name */
const RON={ice:'ice warms',melt:'melting, 0 °C',water:'water warms',boil:'boiling, 100 °C',steam:'steam warms'},SHORT={melt:'melts',boil:'boils'};
U2.u10Curve=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let m=+o.m||18,qa=0,run=false;
  const ctl=el('div','ctl');const bP=btn('Play','btn primary'),bR=btn('Reset');ctl.append(bP,bR);
  const sM=seg(['18.0 g (1 mol)','100.0 g'],i=>{m=i?100:18;reset()},0);sM.setAttribute('aria-label','Mass of water');ctl.append(grp('Sample',sM));root.append(ctl);
  const{c}=shell(root,+o.aspect||.62,'A heating curve for water at 1 atmosphere: temperature against heat added. It rises from minus 20 degrees Celsius as the ice warms, stays flat at 0 while the ice melts, rises to 100 as the water warms, stays flat at 100 for a long stretch while the water boils, then rises again as the steam warms to 120.');
  const rP=ro('Part',''),rT=ro('Temperature',''),rQ=ro('Heat added so far',''),rS=ro('This part needs','');const rs=el('div','ros');rs.append(rP,rT,rQ,rS);root.append(rs);
  rP.hold&&rP.hold(Object.values(RON));
  root.append(el('p','simnote','At 1 atm, heat added at a steady rate. c: ice 2.09, water 4.184, steam 1.86 J/(g·°C); ΔH fusion 6.01, vaporization 40.67 kJ/mol (OpenStax 10.3). Flat parts: q = moles × ΔH. Sloped parts: q = mcΔT.'));
  const cv=()=>TH.curve(m,T1,T2,W);
  function at(q){const C=cv();let s=0;for(const g of C.seg){if(q<=s+g.q||g===C.seg[C.seg.length-1]){const f=Math.max(0,Math.min(1,(q-s)/g.q));return{g,T:g.T0+(g.T1-g.T0)*f}}s+=g.q}return{g:C.seg[0],T:T1}}
  function reset(){qa=0;run=false;L.run=false;bP.textContent='Play';show();L.kick()}
  function show(){const p=at(qa);rP.v.textContent=RON[p.g.kind];rT.v.textContent=fx(p.T,1)+NB+'°C';rQ.v.textContent=fx(qa/1000,2)+NB+'kJ';
    rS.v.textContent=fx(p.g.q/1000,2)+NB+'kJ'+(p.g.kind==='melt'||p.g.kind==='boil'?` (${fx(m/W.M,3)} mol × ${p.g.kind==='melt'?W.fus:W.vap})`:` (${fx(m,1)} g × ${p.g.kind==='ice'?W.ice:p.g.kind==='water'?W.water:W.steam} × ${fx(p.g.T1-p.g.T0)} °C)`)}
  const L=loop(c,dt=>{const C=cv();if(run){qa=REDUCED?C.total:Math.min(C.total,qa+C.total*dt/8);if(qa>=C.total){run=false;bP.textContent='Play'}show()}
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const l=fs*3.6,r=w-12,t=fs+6,b=h-fs*2.6,X=q=>l+q/C.total*(r-l),Y=T=>b-(T-T1)/(T2-T1)*(b-t);
    x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';
    for(const T of[-20,0,20,40,60,80,100,120]){x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(l,Y(T));x.lineTo(r,Y(T));x.stroke();x.fillStyle=css('--muted');x.fillText(T+NB+'°C',l-4,Y(T))}
    x.strokeStyle=css('--muted');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();x.textAlign='center';x.textBaseline='top';x.fillText(`heat added, kJ (total ${fx(C.total/1000,1)} kJ) →`,(l+r)/2,b+fs+6);
    let s=0;C.seg.forEach(g=>{const x0=X(s),x1=X(s+g.q);x.textBaseline='top';x.fillStyle=css('--muted');x.font=F(fs-2,600);if(x1-x0>fs*2.4)x.fillText(fx((s+g.q)/1000,1),x1,b+3);
      const flat=g.kind==='melt'||g.kind==='boil';x.strokeStyle=css('--line');x.lineWidth=1;x.setLineDash([2,3]);x.beginPath();x.moveTo(x1,t);x.lineTo(x1,b);x.stroke();x.setLineDash([]);
      x.strokeStyle=flat?GOLD:g.kind==='ice'||g.kind==='water'?BLUE:RED;x.lineWidth=3;x.beginPath();x.moveTo(x0,Y(g.T0));x.lineTo(x1,Y(g.T1));x.stroke();
      const lb=x1-x0>fs*5?SEGN[g.kind].replace(/ at .*/,''):x1-x0>fs*2.6?SHORT[g.kind]:null;
      if(lb){x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText(lb,(x0+x1)/2,Math.min(Y(g.T0),Y(g.T1))-4)}
      s+=g.q});
    const p=at(qa);x.beginPath();x.arc(X(qa),Y(p.T),6,0,7);x.fillStyle=css('--ink');x.fill();x.strokeStyle=css('--paper');x.lineWidth=2;x.stroke();
    return run});
  bP.onclick=()=>{if(qa>=cv().total)qa=0;run=!run;L.run=run;bP.textContent=run?'Pause':'Play'};bR.onclick=reset;reset();return{root}};

/* ---------- U2.u10Diagram ---------- */
const DR=[{k:'methane',name:'Methane burns'},{k:'warmer',name:'Hand warmer'},{k:'hydrogen',name:'Hydrogen burns'},{k:'split',name:'Splitting water'},{k:'photo',name:'Photosynthesis'}];
U2.u10Diagram=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let k=0,bonds=false;
  const ctl=el('div','ctl u10wrap');const s=seg(DR.map(d=>d.name),i=>{k=i;show()},0);s.setAttribute('aria-label','Choose the reaction');ctl.append(grp('Reaction',s));
  const sV=seg(['Energy diagram','Bonds view'],i=>{bonds=!!i;show()},0);sV.setAttribute('aria-label','Choose the view');ctl.append(grp('View',sV));root.append(ctl);
  const{c}=shell(root,+o.aspect||.56,'An energy diagram: the reactants on a level at the left, a hump in the middle, and the products on a level at the right. For an exothermic reaction the products sit lower and a downward arrow marks a negative delta H; for an endothermic reaction they sit higher. In the bonds view, an upward arrow shows energy absorbed breaking the reactants’ bonds and a downward arrow energy released forming the products’ bonds.');
  const rE=ro('Equation',''),rH=ro('ΔH',''),rK=ro('It is','');rE.classList.add('wide');const rs=el('div','ros');rs.append(rE,rH,rK);root.append(rs);
  rE.hold&&rE.hold(DR.map(d=>U10.RXN[d.k].eq));rK.hold&&rK.hold(['exothermic: products below reactants','endothermic: products above reactants']);
  const note=el('p','simnote');root.append(note);
  function show(){const R=U10.RXN[DR[k].k];rE.v.textContent=R.eq;rH.v.textContent=(R.about?'about ':'')+(R.dH>0?'+':'−')+fx(Math.abs(R.dH),R.about?0:1)+NB+'kJ';rK.v.textContent=R.dH<0?'exothermic: products below reactants':'endothermic: products above reactants';
    note.textContent=bonds?'Bonds view: the up and down arrows are not to scale; only their difference, ΔH, is. Breaking bonds always absorbs energy; forming bonds always releases it.':'ΔH is drawn to one scale for all five reactions; the hump, the activation energy, is not to scale. '+(DR[k].k==='photo'?'Light supplies the energy photosynthesis absorbs.':DR[k].k==='split'?'Electrical energy can supply it, as in electrolysis.':'A spark or flame gets the reactants over the hump.');L.kick()}
  const L=loop(c,()=>{const R=U10.RXN[DR[k].k],exo=R.dH<0;const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const l=fs*2.4,r=w-12,t=fs*2.2,b=h-fs*2.4,span=b-t;
    x.strokeStyle=css('--muted');x.lineWidth=1.5;x.beginPath();x.moveTo(l,t-8);x.lineTo(l,b);x.lineTo(r,b);x.stroke();x.fillStyle=css('--muted');arrow(x,l,t,l,t-10,7);
    x.save();x.translate(fs*.9,(t+b)/2);x.rotate(-Math.PI/2);x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='middle';x.fillText('energy',0,0);x.restore();
    x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';x.fillText(bonds?'reactants → separated atoms → products':'reaction progress →',(l+r)/2,b+5);
    const lo=b-span*.12,gap=span*.55*Math.abs(R.dH)/2800,yR=exo?lo-gap:lo,yP=exo?lo:lo-gap;
    const xR0=l+(r-l)*.06,xR1=l+(r-l)*.3,xP0=l+(r-l)*.7,xP1=l+(r-l)*.94;
    const lvl=(a,z,y,txt,dn)=>{x.strokeStyle=css('--ink');x.lineWidth=3;x.beginPath();x.moveTo(a,y);x.lineTo(z,y);x.stroke();x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline=dn?'top':'bottom';x.fillText(txt,(a+z)/2,dn?y+5:y-5)};
    lvl(xR0,xR1,yR,'reactants');lvl(xP0,xP1,yP,'products',exo);
    if(!bonds){const top=t+span*.02;x.strokeStyle=GREEN;x.lineWidth=2.5;x.beginPath();x.moveTo(xR1,yR);x.bezierCurveTo(xR1+(xP0-xR1)*.3,yR,(xR1+xP0)/2-(xP0-xR1)*.12,top,(xR1+xP0)/2,top);x.bezierCurveTo((xR1+xP0)/2+(xP0-xR1)*.12,top,xP0-(xP0-xR1)*.3,yP,xP0,yP);x.stroke();
      const ex=(xR1+xP0)/2-(xP0-xR1)*.22;x.strokeStyle=GREEN;x.fillStyle=GREEN;x.lineWidth=1.5;x.setLineDash([4,3]);x.beginPath();x.moveTo(xR0,yR);x.lineTo(xR1+20,yR);x.stroke();x.setLineDash([]);
      arrow(x,ex,yR-2,ex,top+6,7);arrow(x,ex,top+6,ex,yR-2,7);x.font=F(fs-1,700);x.textAlign='right';x.textBaseline='middle';x.fillText('activation',ex-6,(yR+top)/2-fs*.6);x.fillText('energy',ex-6,(yR+top)/2+fs*.6)}
    else{const ya=t+fs+4,xa=(xR1+xP0)/2;x.setLineDash([4,3]);x.strokeStyle=css('--muted');x.lineWidth=1.5;x.beginPath();x.moveTo(xa-(xP0-xR1)*.22,ya);x.lineTo(xa+(xP0-xR1)*.22,ya);x.stroke();x.setLineDash([]);
      x.fillStyle=css('--muted');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('separated atoms',xa,ya-3);
      x.strokeStyle=RED;x.fillStyle=RED;x.lineWidth=3;arrow(x,xR1-8,yR-4,xR1-8,ya+2,9);x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='middle';x.fillText('break bonds:',xR1-2,(yR+ya)/2-fs*.6);x.fillText('absorbs',xR1-2,(yR+ya)/2+fs*.6);
      x.strokeStyle=BLUE;x.fillStyle=BLUE;arrow(x,xP0+8,ya+2,xP0+8,yP-4,9);x.textAlign='right';x.fillText('form bonds:',xP0+2,(yP+ya)/2-fs*.6);x.fillText('releases',xP0+2,(yP+ya)/2+fs*.6)}
    /* ΔH */
    const xh=xP1+2;x.strokeStyle=exo?RED:BLUE;x.fillStyle=x.strokeStyle;x.lineWidth=2;x.setLineDash([4,3]);x.beginPath();x.moveTo(xR1,yR);x.lineTo(xP1,yR);x.stroke();x.setLineDash([]);
    arrow(x,xh-8,yR,xh-8,yP,8);x.font=F(fs,800);x.textAlign='right';x.textBaseline='middle';x.fillText('ΔH '+(R.about?'≈':'=')+' '+(R.dH>0?'+':'−')+fx(Math.abs(R.dH),R.about?0:1)+' kJ',xh-14,(yR+yP)/2);
    return false});
  show();return{root}};
})();
