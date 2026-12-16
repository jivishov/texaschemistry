/* ===== Lesson 10.2 simulations: specific heat.
   U2.u10SameHeat  the same heat into 100.0 g each of six substances: how far each warms, ΔT = q ÷ (m × c)
   U2.u10Bench     the q = mcΔT bench: a substance, a mass and two temperatures give q, with its sign and the setup written out
   U2.u10Texas     Texas temperature ranges: NOAA 1991–2020 normals for four cities (year or July, °F), and a week of hourly
                   water and air temperature at Galveston Pier 21 (August 5 to 11, 2024, °C)
   Specific heats from OpenStax Table 5.1 (U2.U10.SPEC); every number is computed by U2.thermo. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,ptr,arrow}=U2;
const U10=U2.U10,TH=U2.thermo,fx=U10.fx,NB=' ';
const RED='#d64541',BLUE='#3d74c4',SAND='#c8692a';
const rng=(label,min,max,step,val,on)=>{const r=el('label','rng');r.innerHTML=`<span>${label}</span>`;const i=el('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;const b=el('b');r.append(i,b);i.oninput=()=>on(+i.value);r.inp=i;r.out=b;return r};
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- U2.u10SameHeat ---------- */
const SH=['water','ethanol','aluminum','iron','copper','gold'],M0=100,T0=20;
U2.u10SameHeat=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let q=+o.q||1000,sel=0,geo=null;
  const ctl=el('div','ctl');const r=rng('Heat added',200,4000,200,q,v=>{q=v;show()});ctl.append(r);root.append(ctl);
  const{c}=shell(root,+o.aspect||.6,'Six columns, one for each of water, ethanol, aluminum, iron, copper and gold, 100 grams each, all starting at 20 degrees Celsius. The same heat goes into each, and each column rises by its temperature change: water the least, then ethanol, aluminum, iron, copper, and gold the most. At 1,000 joules water rises 2.39 degrees and gold 77.5.');
  const rS=ro('Substance',''),rC=ro('Specific heat',''),rD=ro('Temperature change',''),rT=ro('Final temperature','');const rs=el('div','ros');rs.append(rS,rC,rD,rT);root.append(rs);
  root.append(el('p','simnote','100.0 g of each, from 20.0 °C, with no heat lost. ΔT = q ÷ (m × c). Tap a column to read it. Specific heats from OpenStax Table 5.1.'));
  const dT=k=>TH.dTFrom(q,M0,U10.spec(k));
  function show(){r.out.textContent=fx(q)+NB+'J';const k=SH[sel],d=dT(k);rS.v.textContent=`${cap(U10.SPEC[k].name)}, 100.0${NB}g`;rC.v.textContent=fx(U10.spec(k),3)+NB+'J/(g·°C)';
    rD.v.textContent='+'+TH.fmt(d,3)+NB+'°C';rT.v.textContent=TH.fmt(T0+d,3)+NB+'°C';L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/40));
    const l=fs*3.6,r2=w-10,t=fs+14,b=h-fs*2.4,top=Math.max(...SH.map(dT)),step=[1,2,5,10,20,25,50,100].find(s=>top/s<=6)||100,ymax=Math.ceil(top/step)*step,Y=v=>b-v/ymax*(b-t);
    x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';
    for(let v=0;v<=ymax+1e-9;v+=step){x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(l,Y(v));x.lineTo(r2,Y(v));x.stroke();x.fillStyle=css('--muted');x.fillText((v>0?'+':'')+fx(v),l-5,Y(v))}
    x.save();x.translate(fs*.8,(t+b)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText('temperature change, °C',0,0);x.restore();
    const cw=(r2-l)/SH.length;geo={l,cw};
    SH.forEach((k,i)=>{const d=dT(k),cx=l+cw*(i+.5),bw=Math.min(cw*.5,44);if(i===sel){x.fillStyle='rgba(232,145,45,.16)';x.fillRect(l+cw*i,t-fs-8,cw,b-t+fs*2.4+8)}
      x.fillStyle=U10.tcol(d,0,ymax);x.fillRect(cx-bw/2,Y(d),bw,b-Y(d));x.strokeStyle=css('--ink');x.lineWidth=1;x.strokeRect(cx-bw/2,Y(d),bw,b-Y(d));
      x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('+'+TH.fmt(d,3),cx,Y(d)-3);
      x.textBaseline='top';x.font=F(fs-1,i===sel?800:600);x.fillText(U10.SPEC[k].name,cx,b+4);x.fillStyle=css('--muted');x.font=F(fs-2,600);x.fillText('c = '+U10.spec(k),cx,b+4+fs)});
    return false});
  c.addEventListener('click',e=>{if(!geo)return;const p=ptr(c,e);const i=Math.floor((p.x-geo.l)/geo.cw);if(i>=0&&i<SH.length){sel=i;show()}});
  c.tabIndex=0;c.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){sel=Math.min(SH.length-1,sel+1);show();e.preventDefault()}if(e.key==='ArrowLeft'){sel=Math.max(0,sel-1);show();e.preventDefault()}});
  show();return{root}};

/* ---------- U2.u10Bench ---------- */
const BS=['water','ethanol','aluminum','iron','copper'];
U2.u10Bench=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let k=0,m=200,Ti=20,Tf=40;
  const ctl=el('div','ctl u10wrap');const s=seg(BS.map(b=>cap(U10.SPEC[b].name)),i=>{k=i;show()},0);s.setAttribute('aria-label','Choose the substance');ctl.append(grp('Substance',s));
  const rM=rng('Mass',10,1000,10,m,v=>{m=v;show()}),rI=rng('Initial',0,100,1,Ti,v=>{Ti=v;show()}),rF=rng('Final',0,100,1,Tf,v=>{Tf=v;show()});ctl.append(rM,rI,rF);root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A sample on a bench with a thermometer. An arrow shows heat going into the sample when it warms, or out of it when it cools, and the equation q equals m times c times delta T is written out with the chosen numbers.');
  const rD=ro('ΔT = final − initial',''),rQ=ro('q',''),rW=ro('The sample','');const rs=el('div','ros');rs.append(rD,rQ,rW);root.append(rs);
  rW.hold&&rW.hold(['absorbed heat: it warmed','released heat: it cooled','no heat: no temperature change','above ethanol’s boiling point: it would boil, and q = mcΔT alone no longer applies']);
  root.append(el('p','simnote','q = m × c × ΔT, with no heat lost to the air and no change of state. At 1 atm water boils at 100 °C and ethanol near 78 °C; at a boiling point, heat goes into boiling, not warming (Lesson 10.4). Blue: heat absorbed, q > 0. Red: heat released, q < 0.'));
  function show(){const sp=BS[k],cc=U10.spec(sp),d=Tf-Ti,qJ=TH.q(m,cc,d);rM.out.textContent=m+NB+'g';rI.out.textContent=Ti+NB+'°C';rF.out.textContent=Tf+NB+'°C';
    rD.v.textContent=(d>0?'+':'')+fx(d)+NB+'°C';rQ.v.textContent=(qJ>0?'+':'')+fx(qJ)+NB+'J = '+(qJ>0?'+':'')+(qJ?TH.fmt(qJ/1000,3):'0')+NB+'kJ';
    rW.v.textContent=BS[k]==='ethanol'&&Math.max(Ti,Tf)>78?'above ethanol’s boiling point: it would boil, and q = mcΔT alone no longer applies':d>0?'absorbed heat: it warmed':d<0?'released heat: it cooled':'no heat: no temperature change';L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(14,w/40));
    const sp=BS[k],cc=U10.spec(sp),d=Tf-Ti,qJ=TH.q(m,cc,d);
    /* the sample */
    const sx=w*.12,sw=w*.2*Math.cbrt(m/200),sh2=sw*.7,sy=h*.62-sh2;x.fillStyle=U10.tcol(Tf,0,100);x.globalAlpha=.85;x.fillRect(sx,sy,sw,sh2);x.globalAlpha=1;x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(sx,sy,sw,sh2);
    x.fillStyle='#fff';x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='middle';x.fillText(m+NB+'g',sx+sw/2,sy+sh2/2);
    x.fillStyle=css('--ink');x.textBaseline='top';x.fillText(cap(U10.SPEC[sp].name),sx+sw/2,sy+sh2+6);
    x.fillStyle=css('--muted');x.font=F(fs-2,600);x.fillText(`${fx(Ti)} → ${fx(Tf)} °C`,sx+sw/2,sy+sh2+8+fs);
    /* heat arrow */
    if(d){const into=d>0,col=into?BLUE:RED,lw=Math.max(2,Math.min(10,Math.abs(qJ)/40000*10)),ax0=sx+sw+70,ax1=sx+sw+8,y=sy+sh2/2;x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;
      if(into)arrow(x,ax0,y,ax1,y,8+lw);else arrow(x,ax1,y,ax0,y,8+lw);x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='bottom';x.fillText(into?'heat in':'heat out',(ax0+ax1)/2,y-lw/2-4)}
    /* the setup, written out */
    const ex=w*.5;x.textAlign='left';x.textBaseline='middle';x.fillStyle=css('--ink');x.font=F(fs+1,700,'--mono');
    const L1='q = m × c × ΔT',L2=`  = ${m} g × ${fx(cc,3)} J/(g·°C)`,L3=`    × (${d>0?'+':''}${fx(d)} °C)`,L4=`  = ${qJ>0?'+':''}${fx(qJ)} J`;
    const sz=Math.min(fs+1,(w-ex-8)/(L2.length*.62));x.font=F(sz,700,'--mono');[L1,L2,L3,L4].forEach((t,i)=>{x.fillStyle=i===3?(d>0?BLUE:d<0?RED:css('--ink')):css('--ink');x.fillText(t,ex,h*.2+i*(sz*1.7))});
    return false});
  show();return{root}};

/* ---------- U2.u10Texas ---------- */
const NOR=U10.NORMALS,PIER=U10.PIER;
U2.u10Texas=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u10sim');let mode=o.start==='pier'?1:0,july=0,sel=0,geo=null;
  const ctl=el('div','ctl');const sM=seg(['Four cities, year','Four cities, July','Pier 21, one week'],i=>{mode=i===2?1:0;july=i===1?1:0;sel=0;show()},mode?2:0);sM.setAttribute('aria-label','Choose the data');ctl.append(grp('Data',sM));root.append(ctl);
  const{c}=shell(root,+o.aspect||.62,'Floating bars of daily temperature range. Four cities: each bar runs from the average daily low to the average daily high, NOAA 1991 to 2020 normals: Galveston 65.8 to 78.8, Houston 60.5 to 80.4, El Paso 53.8 to 78.6, Amarillo 44.9 to 72.5 degrees Fahrenheit. Pier 21: for each day of August 5 to 11, 2024, a narrow bar for the water, about 1 to 2 degrees Celsius tall, beside a taller bar for the air, about 3 to 6 degrees.');
  const rA=ro('Selected',''),rB=ro('Low to high',''),rC=ro('Daily range',''),rD=ro('Note','');const rs=el('div','ros');rs.append(rA,rB,rC,rD);root.append(rs);
  const src=el('p','simnote');root.append(src);
  rD.hold&&rD.hold(NOR.map(n=>`${n.note}; elevation ${fx(n.elev,n.elev<10?1:0)} m`).concat(['water: the channel at the pier; air: the sensor on the pier']));
  const rows=()=>mode?PIER.days.map((d,i)=>({name:d,bars:[[...PIER.water[i],BLUE,'water'],[...PIER.air[i],SAND,'air']]})):NOR.map(n=>{const lo=july?n.jul[1]:n.min,hi=july?n.jul[0]:n.max;return{name:n.name,bars:[[lo,hi,n.k==='galv'?BLUE:n.k==='hou'?'#6a63b5':SAND]]}});
  function show(){const R=rows()[sel];
    if(mode){const w=PIER.water[sel],a=PIER.air[sel];rA.v.textContent=PIER.days[sel]+', 2024';rB.v.textContent=`water ${fx(w[0],1)}–${fx(w[1],1)}; air ${fx(a[0],1)}–${fx(a[1],1)} °C`;
      rC.v.textContent=`water ${fx(w[1]-w[0],1)} °C; air ${fx(a[1]-a[0],1)} °C`;rD.v.textContent='water: the channel at the pier; air: the sensor on the pier';
      src.textContent='NOAA Tides and Currents, Galveston Pier 21 (station 8771450): the lowest and highest hourly reading each day. Tap a day.'}
    else{const n=NOR[sel],lo=july?n.jul[1]:n.min,hi=july?n.jul[0]:n.max;rA.v.textContent=`${n.name} (${july?'July':'whole year'})`;rB.v.textContent=`${fx(lo,1)}–${fx(hi,1)} °F`;
      rC.v.textContent=`${fx(hi-lo,1)} °F`;rD.v.textContent=`${n.note}; elevation ${fx(n.elev,n.elev<10?1:0)} m`;
      src.textContent='NOAA NCEI U.S. Climate Normals 1991–2020: average daily high and low. Tap a city.'}
    L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(13,w/40)),R=rows();
    const vals=R.flatMap(r=>r.bars.flatMap(b=>[b[0],b[1]])),lo=Math.floor(Math.min(...vals)/(mode?1:10))*(mode?1:10),hi=Math.ceil(Math.max(...vals)/(mode?1:10))*(mode?1:10);
    const l=fs*4.6,r2=w-10,t=mode?fs*2+10:fs+8,b=h-fs*2.2,Y=v=>b-(v-lo)/(hi-lo)*(b-t),stp=mode?1:10;
    x.font=F(fs-1,600);x.textAlign='right';x.textBaseline='middle';
    for(let v=lo;v<=hi+1e-9;v+=stp){x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(l,Y(v));x.lineTo(r2,Y(v));x.stroke();x.fillStyle=css('--muted');x.fillText(fx(v)+(mode?' °C':' °F'),l-5,Y(v))}
    const cw=(r2-l)/R.length;geo={l,cw};
    R.forEach((row,i)=>{const cx=l+cw*(i+.5),n=row.bars.length,bw=Math.min(cw*.34,46);if(i===sel){x.fillStyle='rgba(232,145,45,.16)';x.fillRect(l+cw*i,t,cw,b-t)}
      row.bars.forEach(([a,z,col,lab],j)=>{const bx=cx+(j-(n-1)/2)*bw*1.15-bw/2;x.fillStyle=col;x.globalAlpha=.85;x.fillRect(bx,Y(z),bw,Y(a)-Y(z));x.globalAlpha=1;
        if(!mode){x.fillStyle=css('--ink');x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='middle';const rgH=Y(a)-Y(z);if(rgH>fs*1.4){x.fillStyle='#fff';x.fillText(fx(z-a,1),bx+bw/2,(Y(a)+Y(z))/2)}}});
      x.fillStyle=css('--ink');x.font=F(fs-1,i===sel?800:600);x.textAlign='center';x.textBaseline='top';x.fillText(row.name,cx,b+5)});
    if(mode){x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='top';x.fillStyle=BLUE;x.fillText('water',l+6,4);x.fillStyle=SAND;x.fillText('air',l+6+x.measureText('water  ').width,4)}
    return false});
  c.addEventListener('click',e=>{if(!geo)return;const p=ptr(c,e);const i=Math.floor((p.x-geo.l)/geo.cw);if(i>=0&&i<rows().length){sel=i;show()}});
  c.tabIndex=0;c.addEventListener('keydown',e=>{const n=rows().length;if(e.key==='ArrowRight'){sel=Math.min(n-1,sel+1);show();e.preventDefault()}if(e.key==='ArrowLeft'){sel=Math.max(0,sel-1);show();e.preventDefault()}});
  show();return{root}};
})();
