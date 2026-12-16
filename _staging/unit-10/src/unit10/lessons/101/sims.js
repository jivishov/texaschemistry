/* ===== Lesson 10.1 simulations: energy, heat and the four laws.
   U2.u10Blocks  two iron blocks in contact: heat flows from the hotter to the cooler until their temperatures match.
                 data-probe="1" adds a thermometer touching block B (the zeroth law); data-pair="1" adds a second pair,
                 a small block against one three times as large. Insulated, or open to room air at 25 °C, so the energy
                 account can include the room (the first law).
   U2.u10AC      an air conditioner's energy account: heat removed indoors + electrical energy = heat released outdoors.
                 A stated model, 3 J removed for each 1 J of electrical energy, not a rating. Off, heat leaks in.
   U2.u10Ladder  temperatures from the Sun's surface to the coldest lab gas, in kelvins on a log scale.
   Iron 0.449 J/(g·°C) (OpenStax Table 5.1). How fast heat flows between the blocks is a model, chosen so each pair settles
   in about the same time; the time axis is not to scale. The thermometer is taken to be so small that the heat it takes
   from B does not change B's temperature. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED,ptr,arrow,spread}=U2;
const U10=U2.U10,TH=U2.thermo,fx=U10.fx,NB=' ';
const RED='#d64541',BLUE='#3d74c4',GOLD='#c9971c',ELEC='#d8a31a';

/* ---------- U2.u10Blocks ---------- */
const cFe=U10.spec('iron'),ROOM=25,TEND=100,TAU=10,LEAK=.25,TAUTH=2;
const PAIRS=[{name:'Equal blocks',A:{m:100,T:80},B:{m:100,T:20}},{name:'Small and large',A:{m:100,T:80},B:{m:300,T:20}}];
U2.u10Blocks=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');
  let pk=0,room=0,probe=false,run=false,S,hist;
  const ctl=el('div','ctl');const bP=btn('Play','btn primary'),bR=btn('Reset');ctl.append(bP,bR);
  if(o.pair==='1'){const s=seg(PAIRS.map(p=>p.name),i=>{pk=i;reset()},0);s.setAttribute('aria-label','Choose the pair of blocks');ctl.append(grp('Blocks',s))}
  const sR=seg(['Insulated','Open to room air'],i=>{room=i;reset()},0);sR.setAttribute('aria-label','Choose the surroundings');ctl.append(grp('Surroundings',sR));
  if(o.probe==='1'){const sT=seg(['Off','On block B'],i=>{probe=!!i;reset()},0);sT.setAttribute('aria-label','Thermometer');ctl.append(grp('Thermometer',sT))}
  root.append(ctl);
  const{c}=shell(root,+o.aspect||.66,'Two iron blocks, A and B, touching. A starts at 80 degrees Celsius and B at 20. When the model runs, an arrow shows heat flowing from A to B; A cools, B warms, and a graph below plots both temperatures against time until they meet. With the thermometer on, a thermometer touching B starts at room temperature and soon reads B.');
  const rA=ro('Block A',''),rB=ro('Block B',''),rT=ro('Thermometer',''),rE=ro('Energy account','');rE.classList.add('wide');
  const rs=el('div','ros');rs.append(rA,rB);if(o.probe==='1')rs.append(rT);rs.append(rE);root.append(rs);
  const say=el('p','simnote');say.setAttribute('role','status');root.append(say);
  root.append(el('p','simnote','Iron, c = 0.449 J/(g·°C). How fast heat crosses between the blocks is a model, and time is not to scale. Heat = mass × c × temperature change (Lesson 10.2).'));
  rE.hold&&rE.hold(['A lost 2,021 J = B gained 2,021 J','A lost 2,021 J = B gained 1,999 J + room 22 J','A lost 2,021 J = B gained 2,021 J − room 0 J']);
  function cap(){const P=PAIRS[pk];return[P.A.m*cFe,P.B.m*cFe]}
  function reset(){const P=PAIRS[pk];S={t:0,TA:P.A.T,TB:P.B.T,Th:ROOM};hist=[[0,S.TA,S.TB,S.Th]];run=false;L.run=false;bP.textContent='Play';show();L.kick()}
  function step(dt){const[CA,CB]=cap(),k=CA*CB/(TAU*(CA+CB)),h=.02;let n=Math.max(1,Math.round(dt/h));const d=dt/n;
    while(n--){const P=k*(S.TA-S.TB),la=room?LEAK*(S.TA-ROOM):0,lb=room?LEAK*(S.TB-ROOM):0;
      S.TA-=(P+la)*d/CA;S.TB+=(P-lb)*d/CB;S.Th+=(S.TB-S.Th)*d/TAUTH;S.t+=d}
    if(S.t-hist[hist.length-1][0]>=.25)hist.push([S.t,S.TA,S.TB,S.Th])}
  function account(){const P=PAIRS[pk],[CA,CB]=cap(),lost=Math.round(CA*(P.A.T-S.TA)),got=Math.round(CB*(S.TB-P.B.T)),rm=lost-got;
    if(!room)return`A lost ${fx(lost)}${NB}J = B gained ${fx(got)}${NB}J`;
    return`A lost ${fx(lost)}${NB}J = B gained ${fx(got)}${NB}J ${rm<0?'−':'+'} room ${fx(Math.abs(rm))}${NB}J`}
  function show(){rA.v.textContent=fx(S.TA,1)+NB+'°C';rB.v.textContent=fx(S.TB,1)+NB+'°C';rT.v.textContent=probe?fx(S.Th,1)+NB+'°C':'off';rE.v.textContent=account();
    const eq=Math.abs(S.TA-S.TB)<.05;let t='';
    if(S.t===0)t='Press Play. Heat will flow from the hotter block to the cooler one.';
    else if(eq)t=room?'A and B are at one temperature: no net heat flows between them. Both still trade heat slowly with the room air.':'Thermal equilibrium: A and B are at one temperature, so no net heat flows. Every joule A lost, B gained.';
    else t='Heat flows from A to B. The arrow thins as the temperatures draw together.';
    if(probe&&S.t>0){const mB=Math.abs(S.Th-S.TB)<.1,mA=Math.abs(S.Th-S.TA)<.1;
      if(mB&&mA)t+=' The thermometer matches B, and B matches A, so it reads A too: the zeroth law.';
      else if(mB)t+=' The thermometer has reached B’s temperature. It does not match A yet.';
      else t+=' The thermometer is still warming or cooling toward B.'}
    say.textContent=t}
  const L=loop(c,dt=>{if(run){if(REDUCED)step(TEND-S.t);else step(dt*10);if(S.t>=TEND){run=false;bP.textContent='Play'}show()}
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const fs=Math.max(10,Math.min(14,w/40)),P=PAIRS[pk],sh=h*.44;
    /* scene */
    const unit=w*.16,wa=unit*P.A.m/100,wb=unit*P.B.m/100,bh=Math.min(sh*.5,unit*.9),gap=0,tot=wa+wb,x0=(w-tot)/2,yb=sh*.78,yt=yb-bh;
    if(room){x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='left';x.textBaseline='top';x.fillText('room air, 25 °C',8,6)}
    else{x.setLineDash([5,4]);x.strokeStyle=css('--muted');x.lineWidth=1.5;x.strokeRect(x0-10,yt-26,tot+20,bh+26+fs+16);x.setLineDash([]);
      x.fillStyle=css('--muted');x.font=F(fs-2,600);x.textAlign='left';x.textBaseline='bottom';x.fillText('insulated',x0-8,yt-28)}
    [[x0,wa,S.TA,'A',P.A.m],[x0+wa+gap,wb,S.TB,'B',P.B.m]].forEach(([bx,bw,T,n,m])=>{x.fillStyle=U10.tcol(T,15,85);x.fillRect(bx,yt,bw,bh);
      x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(bx,yt,bw,bh);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
      x.font=F(fs+2,800);x.fillText(n,bx+bw/2,yt+bh*.36);x.font=F(fs-1,700);x.fillText(fx(T,1)+NB+'°C',bx+bw/2,yt+bh*.7);
      x.fillStyle=css('--muted');x.font=F(fs-2,600);x.textBaseline='top';x.fillText(m+NB+'g iron',bx+bw/2,yb+5)});
    /* heat arrow across the contact */
    const dT=S.TA-S.TB,xc=x0+wa;
    if(Math.abs(dT)>=.05){const lw=Math.max(1.5,Math.min(9,Math.abs(dT)/60*9));x.strokeStyle=RED;x.fillStyle=RED;x.lineWidth=lw;const ya=yt-12,dir=dT>0?1:-1;
      arrow(x,xc-dir*34,ya,xc+dir*34,ya,8+lw);x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('heat',xc,ya-lw/2-3)}
    else{x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('no net heat flow',xc,yt-6)}
    /* leaks to or from the room */
    if(room)[[x0,S.TA,-1],[x0+tot,S.TB,1]].forEach(([ex,T,s])=>{const d=T-ROOM;if(Math.abs(d)<.3)return;const out=d>0;x.strokeStyle=out?RED:BLUE;x.fillStyle=x.strokeStyle;x.lineWidth=1.5;
      const a=ex+s*6,b=ex+s*28,y=yt+bh*.5;if(out)arrow(x,a,y,b,y,7);else arrow(x,b,y,a,y,7)});
    /* the thermometer on B */
    if(probe){const tx=x0+wa+wb*.75,ty=yt;x.strokeStyle=css('--ink');x.lineWidth=1.5;x.fillStyle=css('--paper');
      x.beginPath();x.roundRect?x.roundRect(tx-4,ty-46,8,40,4):x.rect(tx-4,ty-46,8,40);x.fill();x.stroke();x.beginPath();x.arc(tx,ty-4,6,0,7);x.fillStyle=GOLD;x.fill();x.stroke();
      const lev=Math.max(0,Math.min(1,(S.Th-10)/80));x.fillStyle=GOLD;x.fillRect(tx-2,ty-8-lev*34,4,lev*34);
      x.font=F(fs-1,700);x.fillStyle=css('--ink');x.textAlign='left';x.textBaseline='middle';x.fillText(fx(S.Th,1)+NB+'°C',tx+10,ty-34)}
    /* graph */
    const gl=fs*3.2,gr=w-12,gt=sh+8,gb=h-fs*2.6,X=t=>gl+t/TEND*(gr-gl),lo=15,hi=85,Y=T=>gb-(T-lo)/(hi-lo)*(gb-gt);
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-2,600);x.fillStyle=css('--muted');x.textAlign='right';x.textBaseline='middle';
    for(let T=20;T<=80;T+=20){x.beginPath();x.moveTo(gl,Y(T));x.lineTo(gr,Y(T));x.stroke();x.fillText(T+NB+'°C',gl-4,Y(T))}
    x.strokeStyle=css('--muted');x.beginPath();x.moveTo(gl,gt);x.lineTo(gl,gb);x.lineTo(gr,gb);x.stroke();
    x.textAlign='center';x.textBaseline='top';x.fillText('time (not to scale) →',(gl+gr)/2,gb+4);
    if(room){x.setLineDash([3,4]);x.strokeStyle=css('--muted');x.beginPath();x.moveTo(gl,Y(ROOM));x.lineTo(gr,Y(ROOM));x.stroke();x.setLineDash([])}
    const line=(i,col,dash)=>{x.strokeStyle=col;x.lineWidth=2.4;if(dash)x.setLineDash([6,4]);x.beginPath();hist.forEach((p,j)=>{const px=X(p[0]),py=Y(p[i]);j?x.lineTo(px,py):x.moveTo(px,py)});x.lineTo(X(S.t),Y([0,S.TA,S.TB,S.Th][i]));x.stroke();x.setLineDash([])};
    if(probe)line(3,GOLD,1);line(1,RED);line(2,BLUE);
    /* legend, top right of the graph */
    x.font=F(fs-1,700);x.textAlign='right';x.textBaseline='top';let lx=gr-4;
    [[probe?'thermometer':'',GOLD],['B',BLUE],['A',RED]].forEach(([n,col])=>{if(!n)return;x.fillStyle=col;x.fillText(n,lx,gt+2);lx-=x.measureText(n).width+fs*1.2});
    if(room){x.fillStyle=css('--muted');x.textAlign='right';x.textBaseline='bottom';x.font=F(fs-2,600);x.fillText('room, 25 °C',gr-4,Y(ROOM)-2)}
    return run});
  bP.onclick=()=>{if(S.t>=TEND)reset();run=!run;L.run=run;bP.textContent=run?'Pause':'Play'};
  bR.onclick=reset;reset();return{root,state:()=>S}};
U2.u10Blocks.PAIRS=PAIRS;

/* ---------- U2.u10AC ---------- */
const AC=U10.AC,TIN=75,TOUT=100;
U2.u10AC=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');
  let on=true,rem=9,Tin=TIN,ph=0;
  const ctl=el('div','ctl');const sO=seg(['On','Off'],i=>{on=!i;show();L.run=true},0);sO.setAttribute('aria-label','Switch the air conditioner');ctl.append(grp('Unit',sO));
  const rg=el('label','rng');rg.innerHTML='<span>Heat removed</span>';const inp=el('input');inp.type='range';inp.min=3;inp.max=30;inp.step=3;inp.value=rem;const val=el('b');rg.append(inp,val);ctl.append(rg);
  root.append(ctl);
  const{c}=shell(root,+o.aspect||.56,'A house at 75 degrees Fahrenheit beside 100 degree outdoor air. With the unit on, a blue arrow carries heat out of the house to the outdoor unit, a yellow arrow brings electrical energy in, and a wider red arrow releases heat outdoors. With the unit off, red arrows show heat leaking in through the walls and the indoor temperature rises.');
  const rR=ro('Removed indoors',''),rE=ro('Electrical energy',''),rO=ro('Released outdoors',''),rI=ro('Indoors','');const rs=el('div','ros');rs.append(rR,rE,rO,rI);root.append(rs);
  const sum=el('p','simnote');sum.setAttribute('role','status');root.append(sum);
  root.append(el('p','simnote','A model unit: 3 J of heat removed for each 1 J of electrical energy. Real units differ with design and weather. The first law holds for all of them: released outdoors = removed indoors + electrical energy.'));
  inp.oninput=()=>{rem=+inp.value;show();L.kick()};
  function show(){const e=on?rem*AC.elec/AC.removed:0,r=on?rem:0,out=r+e;val.textContent=fx(rem,1)+NB+'kJ';inp.disabled=!on;
    rR.v.textContent=fx(r,1)+NB+'kJ';rE.v.textContent=fx(e,1)+NB+'kJ';rO.v.textContent=fx(out,1)+NB+'kJ';rI.v.textContent=fx(Tin,0)+NB+'°F';
    sum.textContent=on?`${fx(r,1)} kJ removed + ${fx(e,1)} kJ electrical = ${fx(out,1)} kJ released outdoors. Heat moves from cool to hot only while electrical energy is used.`:'Off: no electrical energy, so no heat is pumped out. Heat flows on its own from the hot outdoors into the cooler house, and the house warms.'}
  const L=loop(c,dt=>{const goal=on?TIN:TOUT;Tin+=(goal-Tin)*Math.min(1,dt*(on?.6:.12));if(Math.abs(goal-Tin)<.05)Tin=goal;if(!REDUCED)ph=(ph+dt*.6)%1;else ph=.5;
    rI.v.textContent=fx(Tin,0)+NB+'°F';
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(14,w/40));
    /* outdoors */
    x.fillStyle='rgba(214,69,65,.10)';x.fillRect(w*.56,0,w*.44,h);
    x.font=F(fs,700);x.fillStyle=css('--ink');x.textAlign='center';x.textBaseline='top';x.fillText('Outdoors, 100 °F',w*.8,8);
    /* the house */
    const hx=w*.06,hw=w*.42,hy=h*.32,hh=h*.56;x.fillStyle=U10.tcol((Tin-32)*5/9,20,40);x.globalAlpha=.25;x.fillRect(hx,hy,hw,hh);x.globalAlpha=1;
    x.strokeStyle=css('--ink');x.lineWidth=2;x.strokeRect(hx,hy,hw,hh);x.beginPath();x.moveTo(hx-8,hy);x.lineTo(hx+hw/2,hy-h*.2);x.lineTo(hx+hw+8,hy);x.stroke();
    x.fillStyle=css('--ink');x.fillText('Indoors, '+fx(Tin,0)+' °F',hx+hw/2,hy+8);
    /* the outdoor unit */
    const ux=w*.62,uy=h*.55,uw=w*.14,uh=h*.24;x.fillStyle=css('--paper');x.fillRect(ux,uy,uw,uh);x.strokeRect(ux,uy,uw,uh);
    x.beginPath();x.arc(ux+uw/2,uy+uh/2,Math.min(uw,uh)*.32,0,7);x.stroke();x.font=F(fs-2,600);x.fillStyle=css('--muted');x.textBaseline='top';x.fillText('outdoor unit',ux+uw/2,uy+uh+4);
    const W=v=>2+v/30*10,dots=(x0,y0,x1,y1,col)=>{if(REDUCED)return;x.fillStyle=col;for(let k=0;k<3;k++){const f=(ph+k/3)%1;x.beginPath();x.arc(x0+(x1-x0)*f,y0+(y1-y0)*f,3,0,7);x.fill()}};
    if(on){const e=rem*AC.elec/AC.removed,out=rem+e;
      /* heat removed: from the room to the unit */
      x.strokeStyle=BLUE;x.fillStyle=BLUE;x.lineWidth=W(rem);arrow(x,hx+hw*.55,uy+uh*.35,ux-4,uy+uh*.35,8+W(rem));
      x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('heat removed',hx+hw*.78,uy+uh*.35-W(rem)/2-3);
      /* electrical energy from below */
      x.strokeStyle=ELEC;x.fillStyle=ELEC;x.lineWidth=W(e);arrow(x,ux+uw/2,h-4,ux+uw/2,uy+uh+fs+6,8+W(e));
      x.textAlign='left';x.textBaseline='middle';x.fillText('electrical',ux+uw/2+W(e)/2+6,h-fs);
      /* heat released outdoors */
      x.strokeStyle=RED;x.fillStyle=RED;x.lineWidth=W(out);arrow(x,ux+uw+4,uy+uh*.35,w-10,uy-h*.18,8+W(out));
      x.textAlign='right';x.textBaseline='bottom';x.fillText('heat released',w-8,uy-h*.18-W(out)/2-6);
      dots(hx+hw*.55,uy+uh*.35,ux-4,uy+uh*.35,css('--paper'));dots(ux+uw+4,uy+uh*.35,w-10,uy-h*.18,css('--paper'))}
    else{x.strokeStyle=RED;x.fillStyle=RED;x.lineWidth=2.5;[.45,.65,.85].forEach(f=>{const y=hy+hh*f;arrow(x,hx+hw+44,y,hx+hw-14,y,10);dots(hx+hw+44,y,hx+hw-14,y,css('--paper'))});
      x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='top';x.fillText('heat leaks in through the walls',w*.78,8+fs*1.6)}
    return Math.abs((on?TIN:TOUT)-Tin)>.05||!REDUCED});
  show();return{root}};

/* ---------- U2.u10Ladder ---------- */
const LAD=U10.LADDER,SRC=U10.SRC;
const ladK=r=>r.dp[0]==null?'0.000 000 000 038'+NB+'K (38'+NB+'pK)':fx(r.K,r.dp[0])+NB+'K';
/* the 2021 atoms differ from 0 K only far past the last decimal shown, so say so instead of printing a value equal to 0 K's */
const ladC=r=>r.dp[0]==null?'just above −273.15'+NB+'°C':fx(r.K-273.15,r.dp[1])+NB+'°C';
const ladF=r=>r.dp[0]==null?'just above −459.67'+NB+'°F':fx((r.K-273.15)*9/5+32,r.dp[2])+NB+'°F';
U2.u10Ladder=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim','u10tall');let sel=Math.max(0,LAD.findIndex(r=>r.k===(o.start||'txlo')));
  const{c}=shell(root,+o.aspect||.95,'A vertical scale of temperature in kelvins, on a logarithmic scale from 10 thousand kelvins at the top to a trillionth of a kelvin at the bottom. Marked from the top: the surface of the Sun, 5,772 K; water boils, 373 K; the Texas record high, 322 K; a room, 298 K; ice melts, 273 K; the Texas record low, 243 K; dry ice, 195 K; liquid nitrogen, 77 K; and, far below, the coldest lab temperature, 38 picokelvins. Absolute zero is never reached and lies below the bottom of any log scale.');
  const rK=ro('Kelvin',''),rC=ro('Celsius',''),rF=ro('Fahrenheit',''),rS=ro('Source','');rS.classList.add('wide');const rs=el('div','ros');rs.append(rK,rC,rF,rS);root.append(rs);
  const ladS=r=>SRC[r.src]+(r.how?' ('+r.how+')':'');
  [[rK,ladK],[rC,ladC],[rF,ladF],[rS,ladS]].forEach(([r,f])=>r.hold&&r.hold(LAD.map(f)));
  root.append(el('p','simnote','Each gridline is one tenth of the temperature above it, in kelvins. 0 K would lie infinitely far down: it is approached, never reached.'));
  let geo=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/36));
    const t=fs+8,b=h-fs-10,ax=fs*4.2,lo=-12,hi=4,Y=v=>b-(v-lo)/(hi-lo)*(b-t);
    x.strokeStyle=css('--muted');x.lineWidth=1.5;x.beginPath();x.moveTo(ax,t);x.lineTo(ax,b);x.stroke();
    x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';
    const sup=n=>String(n).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
    for(let d=lo;d<=hi;d++){const y=Y(d);x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(ax,y);x.lineTo(w-6,y);x.stroke();
      if(d%2===0){x.fillStyle=css('--muted');x.fillText(d===0?'1 K':'10'+sup(d)+' K',ax-6,y)}}
    x.textAlign='left';x.fillStyle=css('--muted');x.textBaseline='bottom';x.fillText('↓ 0 K: never reached',ax+6,h-3);
    const items=LAD.map((r,i)=>({i,at:Y(Math.log10(r.K)),sz:fs+5}));spread(items,t,b,1);geo=items;
    const lx=ax+fs*3.2;
    items.forEach(it=>{const r=LAD[it.i],on=it.i===sel,y0=it.at;
      if(on){x.fillStyle='rgba(232,145,45,.18)';x.fillRect(lx-4,it.c-it.sz/2,w-lx-2,it.sz)}
      x.strokeStyle=on?css('--ink'):css('--muted');x.lineWidth=1;x.beginPath();x.moveTo(ax,y0);x.lineTo(lx-fs*1.4,y0);x.lineTo(lx-6,it.c);x.stroke();
      x.beginPath();x.arc(ax,y0,on?5:3.5,0,7);x.fillStyle=r.k==='txhi'||r.k==='txlo'?GOLD:BLUE;x.fill();
      x.font=F(fs,on?800:600);x.fillStyle=css('--ink');x.textAlign='left';x.textBaseline='middle';x.fillText(r.name+'  '+(r.dp[0]==null?'38 pK':fx(r.K,Math.min(r.dp[0],r.K<100?2:0))+' K'),lx,it.c)});
    return false});
  function pick(i){sel=Math.max(0,Math.min(LAD.length-1,i));const r=LAD[sel];rK.v.textContent=ladK(r);rC.v.textContent=ladC(r);rF.v.textContent=ladF(r);rS.v.textContent=ladS(r);L.kick()}
  c.addEventListener('click',e=>{if(!geo)return;const p=ptr(c,e);let best=null,d=1e9;geo.forEach(it=>{const dd=Math.abs(it.c-p.y);if(dd<d){d=dd;best=it}});if(best)pick(best.i)});
  c.tabIndex=0;c.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){pick(sel+1);e.preventDefault()}if(e.key==='ArrowUp'){pick(sel-1);e.preventDefault()}});
  pick(sel);return{root}};
U2.u10Ladder.fmt={K:ladK,C:ladC,F:ladF};
})();
