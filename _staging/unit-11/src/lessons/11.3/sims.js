/* ===== Lesson 11.3 simulations: half-life, imaging and therapy.
   U2.decayDice  a sample of 100, 400 or 1,600 nuclei; each half-life, every undecayed nucleus has an even chance of decaying.
                 A bar for what is left after each half-life, beside the exact halving
   U2.halfCurve  the decay curve of a medical or industrial isotope (IAEA half-lives), with a time slider, the halving marks,
                 and the time, the number of half-lives and the percent left
   U2.medPick    eight isotopes used in medicine (WNA, NCI, IAEA half-lives): what radiation each gives off, where it acts,
                 and why that suits a picture or a treatment
   All three are 2D drawings. Numbers come from U2.U11 and U2.nuc. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F}=U2;
const U=U2.U11,X=U2.nuc,NB=' ',RED=!!U2.REDUCED;
const fmt=(v,dp)=>X.num(v,dp);

/* ---------- U2.decayDice ---------- */
const SIZES=[100,400,1600];
U2.decayDice=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let si=1,N0=SIZES[1],alive=[],hist=[],flash=0;
  const sz=seg(SIZES.map(n=>X.num(n)+' nuclei'),i=>{si=i;reset()},1);
  const bH=btn('One half-life','btn primary'),bR=btn('Start over');bH.onclick=()=>step();bR.onclick=()=>reset();
  const ctl=el('div','ctl');ctl.append(grp('Sample',sz),grp('Time',bH,bR));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'On the left, a square grid of nuclei: undecayed ones colored, decayed ones pale. On the right, a bar chart of the number left after each half-life, with dots for exact halving.');
  const rN=ro('Half-lives passed',''),rL=ro('Undecayed nuclei',''),rE=ro('Exact halving would leave','');const rs=el('div','ros');rs.append(rN,rL,rE);root.append(rs);
  const note=el('p','simnote','Each nucleus has an even chance of decaying in each half-life, like a coin landing heads. No one can say which nucleus will go next, but a large sample loses very close to half each time. Small samples wander from the halving; this is a model, not a measurement.');root.append(note);
  function reset(){N0=SIZES[si];alive=new Array(N0).fill(1);hist=[N0];flash=0;paint()}
  function step(){if(hist.length>8)return;let k=0;alive=alive.map(a=>{if(a===1){if(Math.random()<.5)return 2;k++;return 1}return 0});hist.push(k);flash=1;paint()}
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const side=Math.sqrt(N0),gw=Math.min(w*.42,h-24),cs=gw/side,g0x=12,g0y=(h-gw)/2;flash=Math.max(0,flash-(dt||0)*1.2);
    alive.forEach((a,i)=>{const cx=g0x+(i%side+.5)*cs,cy=g0y+(Math.floor(i/side)+.5)*cs;x.fillStyle=css(a===1?'--accent':a===2&&flash>0?'--gold':'--line');x.globalAlpha=a===2?Math.max(.35,flash):1;x.beginPath();x.arc(cx,cy,cs*.38,0,7);x.fill()});x.globalAlpha=1;
    /* bars */
    const bx=w*.5,bw=w*.47,by=h-26,bh=h-48,n=9,cw=bw/n;x.strokeStyle=css('--ink');x.lineWidth=1;x.beginPath();x.moveTo(bx,by-bh);x.lineTo(bx,by);x.lineTo(bx+bw,by);x.stroke();
    x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='center';x.textBaseline='top';for(let i=0;i<n;i++)x.fillText(i,bx+(i+.5)*cw,by+3);
    x.textBaseline='bottom';x.fillText('half-lives',bx+bw/2,h-1);
    hist.forEach((v,i)=>{const hh=bh*v/N0;x.fillStyle=css('--accent');x.fillRect(bx+i*cw+cw*.18,by-hh,cw*.64,hh)});
    for(let i=0;i<n;i++){const e=N0/Math.pow(2,i),yy=by-bh*e/N0;x.fillStyle=css('--ink');x.beginPath();x.arc(bx+(i+.5)*cw,yy,2.6*s,0,7);x.fill()}
    x.textAlign='right';x.textBaseline='top';x.fillStyle=css('--muted');x.fillText('bars: left in this run',bx+bw,by-bh);x.fillText('dots: exact halving',bx+bw,by-bh+14*s);
    return flash>0&&!RED});
  function paint(){const k=hist.length-1;rN.v.textContent=String(k);rL.v.textContent=X.num(hist[k]);rE.v.textContent=X.num(N0/Math.pow(2,k),k>4?1:0);bH.disabled=hist.length>8;L.kick()}
  reset();return{root}};

/* ---------- U2.halfCurve ---------- */
const CURVE=[['technetium-99m','Tc-99m','hours',6.01],['fluorine-18','F-18','minutes',110],['iodine-131','I-131','days',8.02],['cobalt-60','Co-60','years',5.27]];
U2.halfCurve=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let ci=Math.max(0,CURVE.findIndex(c=>c[1]===(o.iso||'Tc-99m'))),f=0;
  const cs=seg(CURVE.map(c=>c[0]),i=>{ci=i;paint()},ci);cs.classList.add('u11wrap');
  const rng=el('input');rng.type='range';rng.min=0;rng.max=1;rng.step=.0025;rng.value=0;rng.setAttribute('aria-label','Time since the sample was made');rng.oninput=()=>{f=+rng.value;paint()};
  const ctl=el('div','ctl');ctl.append(grp('Isotope',cs),grp('Time',rng));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A decay curve: percent of the sample left against time, starting at 100% and falling by half in each half-life. Dashed lines mark each half-life, and a dot marks the time chosen with the slider.');
  const rT=ro('Time',''),rH=ro('Half-lives passed',''),rL=ro('Left','');const rs=el('div','ros');rs.append(rT,rH,rL);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const[,,un,T]=CURVE[ci],tMax=5*T,x0=48,y0=12,pw=w-x0-16,ph=h-y0-40;const px=t=>x0+pw*t/tMax,py=p=>y0+ph*(1-p/100);
    x.fillStyle=css('--paper');x.fillRect(x0,y0,pw,ph);
    x.strokeStyle=css('--line');x.lineWidth=1;for(let p=0;p<=100;p+=25){x.beginPath();x.moveTo(x0,py(p));x.lineTo(x0+pw,py(p));x.stroke()}
    x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='right';x.textBaseline='middle';for(let p=0;p<=100;p+=25)x.fillText(p+'%',x0-5,py(p));
    x.textAlign='center';x.textBaseline='top';for(let k=0;k<=5;k++){const t=k*T;x.fillText(X.num(t,T<10&&k?2:0).replace(/\.00$/,''),px(t),y0+ph+4)}
    x.textBaseline='bottom';x.fillText('time, '+un,x0+pw/2,h-1);
    /* halving marks */
    x.setLineDash([4,4]);x.strokeStyle=css('--muted');for(let k=1;k<=4;k++){const t=k*T,p=100/Math.pow(2,k);x.beginPath();x.moveTo(px(t),py(0));x.lineTo(px(t),py(p));x.lineTo(x0,py(p));x.stroke()}x.setLineDash([]);
    x.fillStyle=css('--ink');x.textAlign='left';x.textBaseline='bottom';x.font=F(11*s,700);['1/2','1/4','1/8','1/16'].forEach((l,k)=>{const t=(k+1)*T,p=100/Math.pow(2,k+1);x.fillText(l,px(t)+4,py(p)-3)});
    /* curve */
    x.strokeStyle=css('--accent');x.lineWidth=2.5*s;x.beginPath();for(let i=0;i<=200;i++){const t=tMax*i/200,p=100*Math.pow(.5,t/T);i?x.lineTo(px(t),py(p)):x.moveTo(px(t),py(p))}x.stroke();
    const t=f*tMax,p=100*Math.pow(.5,t/T);x.fillStyle=css('--pos');x.beginPath();x.arc(px(t),py(p),5*s,0,7);x.fill();
    return false});
  function paint(){const[name,,un,T]=CURVE[ci],t=f*5*T,n=t/T,p=100*Math.pow(.5,n);
    rT.v.textContent=X.num(t,t<10?2:1)+NB+un;rH.v.textContent=X.num(n,2);rL.v.textContent=X.num(p,p<10?2:1)+'%';
    note.textContent=`The half-life of ${name} is ${X.num(T,T<10?2:0)} ${un} (IAEA, rounded). Whatever is left, half of it decays in the next half-life: 100% to 50% takes as long as 50% to 25%.`;L.kick()}
  paint();return{root}};

/* ---------- U2.medPick ---------- */
const MEDX={'Tc-99m':['gamma rays','technetium-99m',43,99,'m'],'F-18':['positrons, which make gamma rays','fluorine-18',9,18,''],'I-131':['beta particles (and some gamma rays)','iodine-131',53,131,''],
  'Lu-177':['beta particles (and some gamma rays)','lutetium-177',71,177,''],'Ra-223':['alpha particles','radium-223',88,223,''],'I-125':['low-energy gamma rays and X-rays','iodine-125',53,125,''],
  'Ir-192':['gamma rays','iridium-192',77,192,''],'Co-60':['gamma rays, in a beam','cobalt-60',27,60,'']};
const HLTXT=k=>{const h=U.HL[k];const T=h.T;return(T>=100?X.num(T,0):T>=10?X.num(T,1):X.num(T,2))+NB+h.u};
U2.medPick=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let mi=0;const M=U.MED;
  const ms=seg(M.map(m=>MEDX[m.k][1]),i=>{mi=i;paint()},0);ms.classList.add('u11wrap');
  const ctl=el('div','ctl');ctl.append(grp('Isotope',ms));root.append(ctl);
  const{c}=shell(root,+o.aspect||.48,'A simple outline of a person. For an imaging isotope, rays leave the body and reach a camera beside it. For a treatment isotope, short tracks stay close to the target inside the body, or a beam comes in from a machine outside.');
  const rR=ro('Radiation',''),rH=ro('Half-life (IAEA)',''),rU=ro('Used for','');const rs=el('div','ros');rs.append(rR,rH,rU);root.append(rs);
  rR.hold&&rR.hold(Object.values(MEDX).map(v=>v[0]));rU.hold&&rU.hold(M.map(m=>m.what));
  const note=el('p','simnote','');root.append(note);
  let t0=0;
  const L=loop(c,dt=>{t0+=dt||0;const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));const m=M[mi],k=m.k;
    /* a person, lying down: head on the left */
    const cy=h*.52,bx=w*.2,bl=w*.5,bh=h*.26;x.fillStyle=css('--paper');x.strokeStyle=css('--muted');x.lineWidth=1.5;
    x.beginPath();x.arc(bx,cy,bh*.42,0,7);x.fill();x.stroke();
    x.beginPath();x.roundRect?x.roundRect(bx+bh*.5,cy-bh/2,bl,bh,bh*.35):x.rect(bx+bh*.5,cy-bh/2,bl,bh);x.fill();x.stroke();
    /* the target */
    const TG={'Tc-99m':[.62,'bone'],'F-18':[.35,'tumor'],'I-131':[.08,'thyroid'],'Lu-177':[.45,'tumor'],'Ra-223':[.7,'bone'],'I-125':[.8,'prostate'],'Ir-192':[-.05,'tumor'],'Co-60':[-.05,'brain tumor']}[k];
    const tx=TG[0]<0?bx:bx+bh*.5+bl*TG[0],ty=cy;x.fillStyle=css('--pos');x.globalAlpha=.85;x.beginPath();x.arc(tx,ty,6*s,0,7);x.fill();x.globalAlpha=1;
    x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='center';x.textBaseline='top';x.fillText(TG[1],tx,cy+bh/2+6);
    const ph=(t0*.8)%1;
    if(m.use==='imaging'){/* rays leave the body and reach a camera above it */
      x.fillStyle=css('--ink');x.fillRect(bx+bh*.3,h*.08,bl+bh*.4,8*s);x.fillStyle=css('--muted');x.textBaseline='bottom';x.fillText('camera',bx+bh*.5+bl/2,h*.08-2);
      x.strokeStyle=css('--accent');x.lineWidth=1.6*s;for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.22,L1=(cy-h*.1)/Math.cos(a+Math.PI/2)*(.25+.75*((ph+i*.2)%1));
        x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+Math.cos(a)*Math.abs(L1),ty+Math.sin(a)*Math.abs(L1));x.stroke()}
      if(k==='F-18'){x.beginPath();x.moveTo(tx,ty);x.lineTo(tx,h*.97);x.stroke();x.fillStyle=css('--ink');x.fillRect(bx+bh*.3,h*.95-4,bl+bh*.4,6*s);}}
    else if(k==='Co-60'){/* a beam from a machine outside */
      x.fillStyle=css('--neu');x.fillRect(bx-bh*.3,h*.04,bh*.6,h*.14);x.fillStyle=css('--muted');x.textBaseline='top';x.fillText('beam source',bx,h*.18+2);
      x.strokeStyle=css('--accent');x.lineWidth=3*s;x.setLineDash([6,5]);x.lineDashOffset=-ph*22;x.beginPath();x.moveTo(bx,h*.18);x.lineTo(tx,ty);x.stroke();x.setLineDash([])}
    else{/* short tracks near the target */
      const col=k==='Ra-223'?'--gold':k==='Ir-192'||k==='I-125'?'--accent':'--neg',len=(k==='Ra-223'?8:k==='Ir-192'?30:18)*s;x.strokeStyle=css(col);x.lineWidth=1.6*s;
      for(let i=0;i<10;i++){const a=i*.628+ph,r=len*(.4+.6*((ph+i*.13)%1));x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+Math.cos(a)*r,ty+Math.sin(a)*r);x.stroke()}}
    return !RED});
  function paint(){const m=M[mi],k=m.k,e=MEDX[k];rR.v.textContent=e[0];rH.v.textContent=HLTXT(k);rU.v.textContent=m.what;
    note.textContent=(m.use==='imaging'?'Imaging: ':'Treatment: ')+m.how+'. '+(m.use==='imaging'?'A picture needs radiation that gets out of the body, and a half-life short enough that little is left after a day or two.':
      k==='Co-60'?'The beam is aimed at the tumor, and shaped to spare the healthy tissue around it as far as possible.':
      k==='Ir-192'||k==='I-125'?'The source sits in or beside the tumor, and the dose falls off quickly with distance from it, so most of the energy lands nearby.':
      'Radiation that travels only a short way deposits its energy in the tissue around the source, where the cancer cells are.')+' Sources: WNA, NCI; half-lives IAEA.';L.kick()}
  paint();return{root}};
})();
