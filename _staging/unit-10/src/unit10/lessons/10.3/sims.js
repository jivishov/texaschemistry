/* ===== Lesson 10.3 simulations: calorimetry.
   U2.u10Cup       a coffee-cup calorimeter: 50.0 g of metal at 100.0 °C dropped into 100.0 g of water at 22.0 °C, lid on or
                   off. Both temperatures are traced to the end; the specific heat a student would calculate from the water's
                   highest reading is shown beside the table value.
   U2.u10Dissolve  a solid dissolving in 100.0 g of water at 22.0 °C: the final temperature from its enthalpy of solution
   U2.u10Errors    the error bench: OpenStax's cold-pack run (3.21 g of NH4NO3 in 50.0 g of water, 24.9 to 20.3 °C) with
                   errors switched on one at a time, and the heat per mole a student would then report
   Models, stated on the page: with the lid on, no heat is lost and the cup absorbs none; with it off, the water loses heat to
   room air at 22.0 °C. Heat flow rates and time are not to scale. Enthalpies of solution are the very dilute values (CRC
   from NSRDS-NBS 2). The size of each error on the bench is a stated example, not a measurement. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED,arrow}=U2;
const U10=U2.U10,TH=U2.thermo,fx=U10.fx,NB=' ';
const RED='#d64541',BLUE='#3d74c4',GOLD='#c9971c';
const mm=f=>U2.chem.molarMass(f).g;
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* a foam cup with water, drawn at (x, y) with width w and height h; the water colored by its temperature */
function cup(x,X,Y,W,H,T,lid,lo=15,hi=35){x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.1,Y+H);x.lineTo(X+W*.9,Y+H);x.lineTo(X+W,Y);x.closePath();x.fill();x.stroke();
  x.fillStyle=U10.tcol(T,lo,hi);x.globalAlpha=.45;x.beginPath();x.moveTo(X+W*.04,Y+H*.3);x.lineTo(X+W*.1+2,Y+H-2);x.lineTo(X+W*.9-2,Y+H-2);x.lineTo(X+W*.96,Y+H*.3);x.closePath();x.fill();x.globalAlpha=1;
  if(lid){x.fillStyle=css('--line');x.fillRect(X-6,Y-8,W+12,9);x.strokeRect(X-6,Y-8,W+12,9)}}
function thermo(x,X,Y,H,T,lo,hi,fs){x.strokeStyle=css('--ink');x.lineWidth=1.3;x.fillStyle=css('--paper');x.beginPath();x.rect(X-4,Y,8,H);x.fill();x.stroke();x.beginPath();x.arc(X,Y+H+5,7,0,7);x.fillStyle=RED;x.fill();x.stroke();
  const k=Math.max(0,Math.min(1,(T-lo)/(hi-lo)));x.fillStyle=RED;x.fillRect(X-2,Y+H-k*H,4,k*H+2);x.fillStyle=css('--ink');x.font=F(fs,700);x.textAlign='left';x.textBaseline='middle';x.fillText(fx(T,1)+NB+'°C',X+10,Y+8)}

/* ---------- U2.u10Cup ---------- */
const METALS=['aluminum','iron','copper'],MM=50,TM0=100,MW=100,TW0=22,ROOM=22,TEND=60,TAU=5,LEAK=1.2;
U2.u10Cup=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let k=1,lid=true,run=false,S,hist;
  const ctl=el('div','ctl');const bP=btn('Play','btn primary'),bR=btn('Reset');ctl.append(bP,bR);
  const sM=seg(METALS.map(m=>cap(m)),i=>{k=i;reset()},k);sM.setAttribute('aria-label','Choose the metal');ctl.append(grp('Metal',sM));
  const sL=seg(['Lid on','Lid off'],i=>{lid=!i;reset()},0);sL.setAttribute('aria-label','Lid');ctl.append(grp('Lid',sL));root.append(ctl);
  const{c}=shell(root,+o.aspect||.66,'A foam cup of water with a thermometer, and a block of metal heated to 100 degrees Celsius. When the metal is dropped in, a graph traces the metal cooling and the water warming until they meet at a final temperature a few degrees above 22. With the lid off, the water then drifts back down as heat escapes to the room.');
  const rW=ro('Water',''),rM=ro('Metal',''),rQ=ro('Heat account',''),rC=ro('c from the highest reading','');rQ.classList.add('wide');const rs=el('div','ros');rs.append(rW,rM,rC,rQ);root.append(rs);
  rQ.hold&&rQ.hold(['metal lost 1,662 J; water gained 1,662 J','metal lost 1,662 J; water gained 1,600 J; room 62 J']);
  const say=el('p','simnote');say.setAttribute('role','status');root.append(say);
  root.append(el('p','simnote','A model. Lid on: the cup absorbs no heat and none escapes. Lid off: the water loses heat to room air at 22.0 °C. The rates and the time axis are not to scale. Specific heats from OpenStax Table 5.1.'));
  const cm=()=>U10.spec(METALS[k]);
  function reset(){S={t:0,in:false,Tw:TW0,Tm:TM0,max:TW0,room:0};hist=[];run=false;L.run=false;bP.textContent='Play';show();L.kick()}
  function step(dt){const CM=MM*cm(),CW=MW*4.184,kk=CM*CW/(TAU*(CM+CW)),h=.02;let n=Math.max(1,Math.round(dt/h));const d=dt/n;
    while(n--){const P=kk*(S.Tm-S.Tw),l=lid?0:LEAK*(S.Tw-ROOM);S.Tm-=P*d/CM;S.Tw+=(P-l)*d/CW;S.room+=l*d;S.t+=d;if(S.Tw>S.max)S.max=S.Tw}
    if(!hist.length||S.t-hist[hist.length-1][0]>=.4)hist.push([S.t,S.Tm,S.Tw])}
  function show(){const CM=MM*cm(),CW=MW*4.184,lost=CM*(TM0-S.Tm),got=CW*(S.Tw-TW0);rW.v.textContent=fx(S.Tw,1)+NB+'°C';rM.v.textContent=fx(S.Tm,1)+NB+'°C';
    rQ.v.textContent=!S.in?'not dropped yet':lid?`metal lost ${fx(lost)} J; water gained ${fx(got)} J`:`metal lost ${fx(lost)} J; water gained ${fx(got)} J; room ${fx(lost-got)} J`;
    const cMeas=S.in&&S.max>TW0+.05?TH.metalC({mMetal:MM,Tmetal:TM0,mWater:MW,Twater:TW0,Tf:S.max}):null;
    rC.v.textContent=cMeas==null?'–':`${fx(cMeas,3)} (table ${fx(cm(),3)})`;
    say.textContent=!S.in?'Press Play to drop the metal. It starts at 100.0 °C, the water at 22.0 °C.':S.t<TEND?'Heat flows from the metal into the water.':lid?'The metal and the water reached one temperature, far nearer the water’s start. Every joule the metal lost, the water gained.':'With the lid off the water peaked lower and is cooling, so the c calculated from its highest reading is too small.'}
  const L=loop(c,dt=>{if(run){S.in=true;if(REDUCED)step(TEND-S.t);else step(dt*6);if(S.t>=TEND){run=false;bP.textContent='Play'}show()}
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42)),sh=h*.42;
    /* scene: the cup, and the metal above it or in it */
    const cw=w*.22,cx=w*.2,cy=sh*.32,chh=sh*.6;cup(x,cx,cy,cw,chh,S.Tw,lid);
    const bs=cw*.28,bx=cx+cw*.36,by=S.in?cy+chh*.55:cy-bs-18;x.fillStyle=U10.tcol(S.Tm,20,100);x.fillRect(bx,by,bs,bs*.7);x.strokeStyle=css('--ink');x.strokeRect(bx,by,bs,bs*.7);
    x.fillStyle=css('--ink');x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='bottom';if(!S.in)x.fillText(`${MM}.0 g ${METALS[k]}, 100.0 °C`,bx+bs/2,by-3);
    thermo(x,cx+cw*.75,cy-26,chh*.7,S.Tw,15,40,fs);
    if(!lid&&S.in&&S.Tw>ROOM+.2){x.strokeStyle=RED;x.fillStyle=RED;x.lineWidth=2;[.3,.55].forEach(f=>arrow(x,cx+cw*f,cy-4,cx+cw*f-6,cy-24,7));x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='bottom';x.fillText('heat escapes',cx-4,cy-28)}
    x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='left';x.textBaseline='top';x.fillText(`${MW}.0 g water`,cx+cw+28,cy+chh*.55);x.fillText(lid?'lid on':'lid off',cx+cw+28,cy+chh*.55+fs+4);
    /* graph */
    const gl=fs*3.4,gr=w-12,gt=sh+10,gb=h-fs*2.4,X=t=>gl+t/TEND*(gr-gl),Y=T=>gb-(T-20)/80*(gb-gt);
    x.font=F(fs-2,600);x.textAlign='right';x.textBaseline='middle';
    for(let T=20;T<=100;T+=20){x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(gl,Y(T));x.lineTo(gr,Y(T));x.stroke();x.fillStyle=css('--muted');x.fillText(T+NB+'°C',gl-4,Y(T))}
    x.strokeStyle=css('--muted');x.beginPath();x.moveTo(gl,gt);x.lineTo(gl,gb);x.lineTo(gr,gb);x.stroke();x.textAlign='center';x.textBaseline='top';x.fillText('time after the drop (not to scale) →',(gl+gr)/2,gb+4);
    if(hist.length){[[1,RED],[2,BLUE]].forEach(([i,col])=>{x.strokeStyle=col;x.lineWidth=2.4;x.beginPath();hist.forEach((p,j)=>{j?x.lineTo(X(p[0]),Y(p[i])):x.moveTo(X(p[0]),Y(p[i]))});x.lineTo(X(S.t),Y(i===1?S.Tm:S.Tw));x.stroke()});
      if(S.max>TW0+.05){x.setLineDash([4,4]);x.strokeStyle=GOLD;x.lineWidth=1.2;x.beginPath();x.moveTo(gl,Y(S.max));x.lineTo(gr,Y(S.max));x.stroke();x.setLineDash([]);x.fillStyle=GOLD;x.font=F(fs-1,700);x.textAlign='right';x.textBaseline='bottom';x.fillText('highest: '+fx(S.max,2)+' °C',gr-2,Y(S.max)-2)}}
    x.font=F(fs-1,700);x.textAlign='right';x.textBaseline='top';x.fillStyle=RED;x.fillText('metal',gr-60,gt+2);x.fillStyle=BLUE;x.fillText('water',gr-4,gt+2);
    return run});
  bP.onclick=()=>{if(S.t>=TEND)reset();run=!run;L.run=run;bP.textContent=run?'Pause':'Play'};bR.onclick=reset;reset();return{root,state:()=>S}};

/* ---------- U2.u10Dissolve ---------- */
const SOLS=['NH4NO3','KCl','NaCl','NaOH'],MWAT=100,TW=22;
U2.u10Dissolve=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let k=0,n=+o.n||.05,shown=TW,t0=0;
  const ctl=el('div','ctl u10wrap');const s=seg(SOLS.map(f=>U10.F(f)),i=>{k=i;restart()},0);s.setAttribute('aria-label','Choose the solid');ctl.append(grp('Solid',s));
  const r=el('label','rng');r.innerHTML='<span>Amount</span>';const inp=el('input');inp.type='range';inp.min=.01;inp.max=.2;inp.step=.01;inp.value=n;const out=el('b');r.append(inp,out);inp.oninput=()=>{n=+inp.value;restart()};ctl.append(r);root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A foam cup holding 100 grams of water at 22 degrees Celsius, with a thermometer. A chosen solid dissolves in it. Ammonium nitrate, potassium chloride and sodium chloride make the water colder; sodium hydroxide makes it warmer. A bar beside the cup shows the temperature change.');
  const rS=ro('Solid',''),rT=ro('Final temperature',''),rQ=ro('q, solution → process',''),rK=ro('It is','');const rs=el('div','ros');rs.append(rS,rT,rQ,rK);root.append(rs);
  rK.hold&&rK.hold(['endothermic: absorbs heat, as in a cold pack','exothermic: releases heat; teacher demonstration only (corrosive)']);rS.hold&&rS.hold(['20.0 g, 0.200 mol (ΔH +25.69 kJ/mol)']);
  root.append(el('p','simnote','100.0 g of water at 22.0 °C, no heat lost; the solution is treated as water, c = 4.184 J/(g·°C), and its mass includes the solid. Enthalpies of solution for very dilute solution, 25 °C (CRC Handbook): at these concentrations the real values differ a little.'));
  const fin=()=>{const f=SOLS[k],g=n*mm(f);return TW+TH.solnDT(n,U10.SOLH[f].dH,MWAT,g)};
  function restart(){shown=TW;t0=0;show();L.run=true}
  function show(){const f=SOLS[k],S=U10.SOLH[f],g=n*mm(f),Tf=fin(),qs=TH.qSolution(MWAT+g,TW,Tf);out.textContent=fx(n,3)+NB+'mol';
    rS.v.textContent=`${fx(g,2)} g, ${fx(n,3)} mol (ΔH ${S.dH>0?'+':'−'}${fx(Math.abs(S.dH),2)} kJ/mol)`;rT.v.textContent=fx(Tf,1)+NB+'°C';
    rQ.v.textContent=`${qs>0?'+':'−'}${fx(Math.abs(qs))} J → ${qs>0?'−':'+'}${fx(Math.abs(qs))} J`;rK.v.textContent=S.dH>0?'endothermic: absorbs heat, as in a cold pack':'exothermic: releases heat; teacher demonstration only (corrosive)'}
  const L=loop(c,dt=>{const Tf=fin();t0+=dt;shown=REDUCED?Tf:Tf+(TW-Tf)*Math.exp(-t0*1.6);if(Math.abs(shown-Tf)<.01)shown=Tf;
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42));
    const cw=w*.26,cx=w*.1,cy=h*.22,chh=h*.62;cup(x,cx,cy,cw,chh,shown,true,10,45);thermo(x,cx+cw*.7,cy-30,chh*.72,shown,0,50,fs);
    /* undissolved crystals fade as the temperature settles */
    const left=Math.abs(Tf-TW)>1e-6?Math.abs(shown-Tf)/Math.abs(Tf-TW):0;x.fillStyle=css('--muted');x.globalAlpha=Math.min(1,left*1.2);for(let i=0;i<8;i++)x.fillRect(cx+cw*.25+i*cw*.05,cy+chh-10-(i%3)*4,6,5);x.globalAlpha=1;
    /* ΔT bar on a fixed scale */
    const ax=w*.62,top=h*.12,bot=h*.88,Y=v=>bot-(v+20)/40*(bot-top),z=Y(0);x.strokeStyle=css('--muted');x.lineWidth=1.2;x.beginPath();x.moveTo(ax,top);x.lineTo(ax,bot);x.stroke();
    x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';for(let v=-20;v<=20;v+=5){x.fillStyle=css('--muted');x.fillText((v>0?'+':v<0?'−':'')+Math.abs(v)+' °C',ax-5,Y(v));x.strokeStyle=css('--line');x.beginPath();x.moveTo(ax,Y(v));x.lineTo(w-10,Y(v));x.stroke()}
    const d=shown-TW,dc=Math.max(-20,Math.min(20,d));x.fillStyle=d<0?BLUE:RED;x.fillRect(ax+14,Math.min(z,Y(dc)),w*.12,Math.abs(Y(dc)-z));
    x.fillStyle=css('--ink');x.font=F(fs,700);x.textAlign='left';x.fillText('ΔT = '+(d>0?'+':d<0?'−':'')+fx(Math.abs(d),1)+' °C',ax+18+w*.12,Y(dc));
    return!REDUCED&&Math.abs(shown-Tf)>.01});
  show();return{root}};

/* ---------- U2.u10Errors ---------- */
const CP=U10.CUP.coldPack,NCP=CP.g/mm(CP.f),MSOL=CP.water+CP.g;
const ERR=[{k:'lid',name:'Lid off',what:'heat from the room leaks in: the lowest reading is 0.4 °C higher'},
 {k:'mass',name:'Solute mass left out',what:'the student uses 50.0 g, the water alone'},
 {k:'early',name:'Read too early',what:'read before the lowest point: a drop of 4.0 °C, not 4.6'},
 {k:'undis',name:'Some solid left',what:'10% of the solid never dissolves, but its moles are still counted'},
 {k:'start',name:'Start read high',what:'the starting temperature is read 0.5 °C too high, the final one correctly'},
 {k:'offset',name:'Offset thermometer',what:'every reading is 0.5 °C too high'}];
/* the student's result, kJ/mol, with the switched-on errors: on = {lid, mass, ...} */
function errResult(on){const dT0=CP.Tf-CP.Ti,qTrue=-MSOL*4.184*dT0;let q=qTrue*(on.undis?.9:1);
  let drop=q/(MSOL*4.184);if(on.lid)drop-=.4;if(on.early)drop*=4.0/4.6;
  let Ti=CP.Ti,Tf=CP.Ti-drop;if(on.start)Ti+=.5;if(on.offset){Ti+=.5;Tf+=.5}
  const m=on.mass?CP.water:MSOL;return{Ti,Tf,m,dH:TH.qProcess(m,Ti,Tf)/1000/NCP}}
U2.u10Errors=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');const on={};
  const ctl=el('div','ctl u10wrap');const bs=ERR.map(e=>{const b=btn(e.name,'btn');b.setAttribute('aria-pressed','false');b.onclick=()=>{on[e.k]=!on[e.k];b.setAttribute('aria-pressed',String(!!on[e.k]));show()};return b});
  ctl.append(grp('Errors',...bs));root.append(ctl);
  const{c}=shell(root,+o.aspect||.36,'Two horizontal bars: the heat per mole of ammonium nitrate calculated from a careful run, about plus 25.5 kilojoules per mole, and the value a student would report with the chosen errors switched on. Most errors make the reported bar shorter; reading only the start temperature too high makes it longer; a constant thermometer offset changes nothing.');
  const rR=ro('Readings used',''),rD=ro('Reported ΔH',''),rE=ro('Effect',''),rW=ro('What happened','');rW.classList.add('wide');const rs=el('div','ros');rs.append(rR,rD,rE,rW);root.append(rs);
  rW.hold&&rW.hold([ERR.map(e=>e.what).join('; ')]);
  root.append(el('p','simnote','OpenStax’s cold-pack run (5.2): 3.21 g of NH₄NO₃ in 50.0 g of water, 24.9 to 20.3 °C. The size of each error is an example chosen for this bench, not a measurement.'));
  const base=errResult({}).dH;
  function show(){const r=errResult(on),pc=(r.dH-base)/base*100,any=ERR.filter(e=>on[e.k]);
    rR.v.textContent=`${fx(r.Ti,1)} → ${fx(r.Tf,1)} °C; ${fx(r.m,2)} g`;rD.v.textContent='+'+fx(r.dH,1)+NB+'kJ/mol';
    rE.v.textContent=Math.abs(pc)<.05?'no change':`${pc<0?'too small':'too large'} by ${fx(Math.abs(pc),0)}%`;
    rW.v.textContent=any.length?any.map(e=>e.what).join('; '):'no errors: the careful run';L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/42)),r=errResult(on);
    const l=fs*8.5,rr=w-fs*6,X=v=>l+v/32*(rr-l),bh=h*.22;
    x.font=F(fs-1,600);x.textAlign='center';x.textBaseline='top';for(let v=0;v<=32;v+=8){x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(X(v),h*.12);x.lineTo(X(v),h-fs*1.8);x.stroke();x.fillStyle=css('--muted');x.fillText((v?'+':'')+v,X(v),h-fs*1.6)}
    [[base,'careful run',css('--muted'),h*.18],[r.dH,'reported',r.dH<base-.01?BLUE:r.dH>base+.01?RED:'#2f7d8c',h*.18+bh*1.5]].forEach(([v,lab,col,y])=>{x.fillStyle=col;x.fillRect(l,y,X(v)-l,bh);
      x.fillStyle=css('--ink');x.font=F(fs,700);x.textAlign='right';x.textBaseline='middle';x.fillText(lab,l-8,y+bh/2);x.textAlign='left';x.fillText('+'+fx(v,1),X(v)+6,y+bh/2)});
    x.fillStyle=css('--muted');x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='top';x.fillText('kJ/mol',rr+fs*5.5,h-fs*1.6);return false});
  show();return{root}};
U2.u10Errors.result=errResult;
})();
