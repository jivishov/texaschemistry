/* ===== Lesson 11.4 simulations: fission, fusion and power.
   U2.chain      a chain reaction, generation by generation: each fission frees 2 or 3 neutrons (2.5 on average, WNA); some
                 escape the fuel, control rods absorb some, the rest cause new fissions. Small or large fuel; rods out, part
                 way or deep. A model: the escape and absorption shares are chosen to show the three cases, not measured
   U2.energyKg   energy per kilogram of fuel for burning methane (OpenStax Table 5.2), uranium-235 fission (WNA, 82 TJ/kg) and
                 deuterium-tritium fusion (computed from AME2020 masses), on a scale of powers of ten; the mass lost per
                 reaction for the two nuclear ones
   U2.bindCurve  binding energy per nucleon against mass number (IAEA; the largest value for each mass number), with the peak
                 near iron and nickel: fusion climbs from the left, fission from the right
   U2.ercotMix   the ERCOT grid: share of capacity (2026) and of energy made (2025) by source (ERCOT Fact Sheet, December 2026)
   All four are 2D drawings. Numbers come from U2.U11, U2.NUCDATA and U2.nuc. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,ptr}=U2;
const U=U2.U11,X=U2.nuc,NB=' ',RED=!!U2.REDUCED;
/* a × 10^b with superscripts */
const sci=(v,dp=2)=>{const e=Math.floor(Math.log10(Math.abs(v)));const m=v/Math.pow(10,e);return X.num(m,dp)+NB+'×'+NB+'10'+X.sup('^'+e)};
/* 10 with a raised exponent, drawn on a canvas centered at x; canvas fonts render superscript digits unevenly */
const pow10=(x,e,cx,y,s)=>{const f1=F(10.5*s,600),f2=F(8*s,600);x.font=f1;const w1=x.measureText('10').width;x.font=f2;const w2=x.measureText(String(e)).width;
  const l=cx-(w1+w2)/2;x.textAlign='left';x.font=f1;x.fillText('10',l,y);x.font=f2;x.fillText(String(e),l+w1+1,y-3*s);x.textAlign='center';x.font=f1};

/* ---------- U2.chain ---------- */
/* chance that a freed neutron causes another fission: (1 − escape) × (1 − absorbed by rods) */
const ESC=[.65,.3],ROD=[0,.43,.7],NU=2.5;
U2.chain=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let big=1,rod=0,gen=[],tracks=[],t=0,pts=[];
  const ctl=el('div','ctl');ctl.append(grp('Fuel',seg(['Small piece','Large piece'],i=>{big=i;reset()},1)),grp('Control rods',seg(['Out','Part way in','Deep in'],i=>{rod=i;reset()},0)));
  const bS=btn('Next generation','btn primary'),bR=btn('Start over');bS.onclick=()=>step();bR.onclick=()=>reset();ctl.append(grp('Run',bS,bR));root.append(ctl);
  const{c}=shell(root,+o.aspect||.62,'On the left, a round piece of uranium fuel seen from above, with control rods as dark bars. Each generation, the nuclei that split flash and send neutron tracks to new nuclei, out of the fuel, or into a rod. On the right, a bar for the number of fissions in each generation.');
  const rK=ro('Each fission leads to',''),rN=ro('Fissions this generation, on average',''),rS=ro('The chain reaction is','');const rs=el('div','ros');rs.append(rK,rN,rS);root.append(rs);
  rS.hold&&rS.hold(['growing: more fissions each generation','steady: about the same each generation','dying out: fewer each generation']);
  const note=el('p','simnote','');root.append(note);
  const k=()=>NU*(1-ESC[big])*(1-ROD[rod]);
  function reset(){gen=[1];tracks=[];pts=[];paint()}
  function step(){if(gen.length>=12)return;gen.push(gen[gen.length-1]*k());tracks=[];t=0;
    /* tracks for the picture: up to 14 neutrons from up to 6 fissions */
    const nf=Math.min(6,Math.max(1,Math.round(gen[gen.length-2])));for(let i=0;i<nf;i++){const n=Math.random()<.5?2:3;for(let j=0;j<n;j++){const r=Math.random();
      tracks.push({a:Math.random()*6.283,r0:Math.sqrt(Math.random())*.8,ang:Math.random()*6.283,fate:r<ESC[big]?'out':r<ESC[big]+(1-ESC[big])*ROD[rod]?'rod':'hit'})}}
    paint()}
  const L=loop(c,dt=>{t=Math.min(1,t+(dt||0)*1.4);const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const RM=Math.max(30,Math.min((h-64*s)/2,w*.22)),cx=w*.25,cy=8+RM,R=RM*(big?1:.55);
    x.fillStyle=css('--paper');x.strokeStyle=css('--muted');x.lineWidth=1.5;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.stroke();
    /* nuclei, fixed pattern */
    if(!pts.length)for(let i=0;i<(big?220:70);i++){const rr=Math.sqrt((i+.5)/(big?220:70)),a=i*2.39996;pts.push([rr*Math.cos(a),rr*Math.sin(a)])}
    x.fillStyle=css('--gold');pts.forEach(([px,py])=>{x.globalAlpha=.55;x.beginPath();x.arc(cx+px*R*.92,cy+py*R*.92,2.4*s,0,7);x.fill()});x.globalAlpha=1;
    /* rods */
    const rl=[0,.55,1][rod];if(rl){x.fillStyle=css('--ink');[-.45,0,.45].forEach(f=>{const rx=cx+f*R;x.fillRect(rx-3*s,cy-R,6*s,2*R*rl)})}
    x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='center';x.textBaseline='top';x.fillText(big?'large piece of fuel':'small piece of fuel',cx,cy+RM+4);
    /* neutron tracks */
    tracks.forEach(tr=>{const x0=cx+Math.cos(tr.a)*tr.r0*R,y0=cy+Math.sin(tr.a)*tr.r0*R;const pu=tr.r0*Math.cos(tr.ang-tr.a),toEdge=R*(Math.sqrt(pu*pu-tr.r0*tr.r0+1)-pu);let len=tr.fate==='out'?toEdge+R*.12:Math.min(toEdge,tr.fate==='rod'?R*.35:R*.45);const ex=x0+Math.cos(tr.ang)*len*t,ey=y0+Math.sin(tr.ang)*len*t;
      x.strokeStyle=css(tr.fate==='hit'?'--pos':tr.fate==='rod'?'--muted':'--neg');x.lineWidth=1.4*s;x.beginPath();x.moveTo(x0,y0);x.lineTo(ex,ey);x.stroke();
      if(t>=1){x.fillStyle=x.strokeStyle;x.beginPath();x.arc(ex,ey,(tr.fate==='hit'?4:2.4)*s,0,7);x.fill()}});
    /* key */
    x.textAlign='left';x.textBaseline='middle';x.font=F(10.5*s,600);[['--pos','causes a new fission'],['--neg','escapes the fuel'],['--muted','absorbed by a rod']].forEach(([col,tx],i)=>{const yy=h-8*s-i*13*s,kx=Math.max(6,cx-62*s);x.fillStyle=css(col);x.fillRect(kx,yy-1.5,14,3);x.fillStyle=css('--muted');x.fillText(tx,kx+18,yy)});
    /* bars */
    const bx=w*.54,bw=w*.43,by=h-24,bh=by-14-16*s,n=12,cw=bw/n,top=Math.max(4,...gen);x.strokeStyle=css('--ink');x.lineWidth=1;x.beginPath();x.moveTo(bx,by-bh);x.lineTo(bx,by);x.lineTo(bx+bw,by);x.stroke();
    gen.forEach((v,i)=>{const hh=bh*v/top;x.fillStyle=css('--pos');x.fillRect(bx+i*cw+cw*.15,by-hh,cw*.7,hh)});
    x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='center';x.textBaseline='top';for(let i=0;i<n;i+=2)x.fillText(i+1,bx+(i+.5)*cw,by+3);
    x.textBaseline='bottom';x.fillText('generation',bx+bw/2,h-1);x.textAlign='left';x.textBaseline='top';x.fillText('fissions (to scale within this run)',bx,4);
    return t<1&&!RED});
  function paint(){const kk=k(),v=gen[gen.length-1];rK.v.textContent=X.num(kk,2)+' more, on average';rN.v.textContent=v>=10?X.num(v,0):X.num(v,2);
    rS.v.textContent=kk>1.05?'growing: more fissions each generation':kk>.95?'steady: about the same each generation':'dying out: fewer each generation';
    bS.disabled=gen.length>=12;
    note.textContent='Each fission frees 2 or 3 neutrons, 2.5 on average (World Nuclear Association). In a small piece many escape; control rods absorb more. When each fission leads to exactly one more, the reaction is steady: that is how a power reactor runs. The shares that escape or are absorbed here are chosen for the model, not measured.';
    if(RED)t=1;L.kick()}
  reset();return{root}};

/* ---------- U2.energyKg ---------- */
U2.energyKg=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let pick=1;const E=U.ENERGY;
  const ROWS=[['Burning methane',E.methaneJkg,'--neu','OpenStax Table 5.2: 890.8 kJ per mole of methane'],['Fission of uranium-235',E.fissionJkg,'--pos','World Nuclear Association: about 82 TJ per kg of uranium-235'],['Fusion of deuterium and tritium',E.dtJkg,'--gold','Computed from the masses of the nuclei (AME2020)']];
  const ctl=el('div','ctl');ctl.append(grp('Compare',seg(['Burning methane','Fission','Fusion'],i=>{pick=i;paint()},1)));root.append(ctl);
  const{cv,c}=shell(root,+o.aspect||.42,'Three bars on a scale of powers of ten: the energy from one kilogram of fuel for burning methane, for fission of uranium-235 and for fusion of deuterium and tritium. Each step on the scale is ten times the one before.');
  const rE=ro('Energy per kilogram',''),rM=ro('Compared with methane',''),rL=ro('Mass lost per reaction','');const rs=el('div','ros');rs.append(rE,rM,rL);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const AR=()=>String(cv.clientWidth<480?1/.8:1/(+o.aspect||.42));let ar=null;
  const L=loop(c,()=>{const want=AR();if(ar!==want){ar=want;cv.style.aspectRatio=want;return true}
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const x0=Math.min(200,w*.36),x1=w-20,e0=7,e1=15,px=v=>x0+(x1-x0)*(Math.log10(v)-e0)/(e1-e0),bh=Math.min(30,h*.16);
    x.strokeStyle=css('--line');x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='center';x.textBaseline='top';
    for(let e=e0;e<=e1;e++){const xx=px(Math.pow(10,e));x.beginPath();x.moveTo(xx,10);x.lineTo(xx,h-26);x.stroke();if(w>480||e%2===1)pow10(x,e,xx,h-22,s)}
    x.textBaseline='bottom';x.fillText('joules per kilogram of fuel (each line is 10 times the last)',w<480?w/2:(x0+x1)/2,h-1);
    ROWS.forEach(([nm,v,col],i)=>{const y=18+i*(bh+18);x.fillStyle=css(col);x.globalAlpha=i===pick?1:.45;x.fillRect(x0,y,px(v)-x0,bh);x.globalAlpha=1;
      x.fillStyle=css('--ink');x.font=F(11.5*s,i===pick?700:600);x.textAlign='right';x.textBaseline='middle';
      const lines=nm.split(' of ');x.fillText(lines[0]+(lines[1]?' of':''),x0-6,y+bh/2-(lines[1]?7*s:0));if(lines[1])x.fillText(lines[1],x0-6,y+bh/2+7*s)});
    return false});
  function paint(){const[nm,v,,src]=ROWS[pick];rE.v.textContent=sci(v,1)+NB+'J';rM.v.textContent=pick?'about '+X.num(Math.round(v/E.methaneJkg/1e5)/10,1)+' million times as much':'the yardstick';
    rL.v.textContent=pick===0?'too small to measure':pick===1?X.num(E.splitLoss,4)+' u for the split into barium-141 and krypton-92':X.num(E.dtLoss,4)+' u for D + T → helium-4 + n';
    note.textContent=src+'. Per kilogram, fusion of deuterium and tritium gives about 4 times as much as fission, and fission about 1.5 million times as much as burning methane. In both nuclear reactions the energy comes from mass that is lost.';L.kick()}
  paint();return{root}};

/* ---------- U2.bindCurve ---------- */
U2.bindCurve=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');const B=U2.NUCDATA.BEA;let A=56;
  const ctl=el('div','ctl');const rng=el('input');rng.type='range';rng.min=2;rng.max=240;rng.step=1;rng.value=A;rng.setAttribute('aria-label','Mass number');rng.oninput=()=>{A=+rng.value;paint()};
  ctl.append(grp('Mass number',rng));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A graph of binding energy per nucleon against mass number. It rises steeply from hydrogen to a peak near iron and nickel, around mass number 60, then falls slowly toward uranium. Arrows show fusion moving up from the left and fission moving up from the right.');
  const rA=ro('Mass number',''),rB=ro('Binding energy per nucleon',''),rW=ro('Toward the peak by','');const rs=el('div','ros');rs.append(rA,rB,rW);root.append(rs);
  const note=el('p','simnote','Binding energy per nucleon tells how tightly each nucleon is held. Any change that moves nuclei toward the peak, around iron and nickel, releases energy: joining light nuclei, or splitting heavy ones. For each mass number the most tightly bound nucleus is shown (IAEA). Helium-4 sits well above its neighbors.');root.append(note);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const x0=46,y0=12,pw=w-x0-14,ph=h-y0-40,px=a=>x0+pw*a/250,py=v=>y0+ph*(1-v/10000);
    x.fillStyle=css('--paper');x.fillRect(x0,y0,pw,ph);x.strokeStyle=css('--line');x.lineWidth=1;
    for(let v=0;v<=10;v+=1){x.beginPath();x.moveTo(x0,py(v*1000));x.lineTo(x0+pw,py(v*1000));x.stroke()}
    x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='right';x.textBaseline='middle';for(let v=0;v<=9;v+=3)x.fillText(v,x0-5,py(v*1000));
    x.textAlign='center';x.textBaseline='top';for(let a=0;a<=250;a+=50)x.fillText(a,px(a),y0+ph+3);x.textBaseline='bottom';x.fillText('mass number, A',x0+pw/2,h-1);
    x.save();x.translate(11,y0+ph/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText('MeV per nucleon',0,0);x.restore();
    x.fillStyle=css('--accent');for(let a=2;a<=250;a++){const v=B[a-1];if(!v)continue;x.beginPath();x.arc(px(a),py(v),1.8*s,0,7);x.fill()}
    /* arrows */
    x.lineWidth=2.5*s;x.strokeStyle=x.fillStyle=css('--gold');U2.arrow(x,px(8),py(5600),px(40),py(8300),9);x.font=F(12*s,700);x.textAlign='left';x.textBaseline='middle';x.fillText('fusion',px(14),py(5200));
    x.strokeStyle=x.fillStyle=css('--pos');U2.arrow(x,px(235),py(7250),px(120),py(8200),9);x.textAlign='center';x.fillText('fission',px(190),py(6900));
    x.fillStyle=css('--ink');x.textBaseline='bottom';x.fillText('peak: iron and nickel',px(62),py(8795)-8);
    const v=B[A-1];if(v){x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();x.arc(px(A),py(v),5*s,0,7);x.stroke()}
    return false});
  function paint(){const v=B[A-1];rA.v.textContent=String(A);rB.v.textContent=v?X.num(v/1000,2)+NB+'MeV':'no data';rW.v.textContent=A<56?'fusion: joining light nuclei':A>62?'fission: splitting a heavy nucleus':'neither: this is the peak';L.kick()}
  paint();return{root}};

/* ---------- U2.ercotMix ---------- */
U2.ercotMix=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let view=0;const E=U.ERCOT;
  const ctl=el('div','ctl');ctl.append(grp('Show',seg(['Energy made, 2025','Capacity, 2026','Both']  ,i=>{view=i;paint()},2)));root.append(ctl);
  const{cv,c}=shell(root,+o.aspect||.5,'Horizontal bars for each source of electricity on the ERCOT grid: the percent of energy it made in 2025 and its percent of the grid’s generating capacity in 2026. Nuclear has a short capacity bar and a much longer energy bar.');
  const rN=ro('Nuclear',''),rS=ro('Solar',''),rG=ro('Natural gas','');const rs=el('div','ros');rs.append(rN,rS,rG);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const SRCS=['Natural gas','Wind','Solar','Coal','Nuclear','Storage','Hydro'];
  const get=(arr,k)=>{const r=arr.find(a=>a[0]===k);return r?r[1]:null};
  const AR=()=>String(cv.clientWidth<480?1/.95:1/(+o.aspect||.5));let ar=null;
  const L=loop(c,()=>{const want=AR();if(ar!==want){ar=want;cv.style.aspectRatio=want;return true}const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const x0=Math.min(110,w*.26),x1=w-46,px=v=>x0+(x1-x0)*v/45,top=view===2?32*s:10,rowH=(h-20-top)/SRCS.length;
    x.strokeStyle=css('--line');x.lineWidth=1;x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='center';x.textBaseline='bottom';
    for(let v=0;v<=40;v+=10){x.beginPath();x.moveTo(px(v),top-2);x.lineTo(px(v),h-20);x.stroke();x.fillText(v+'%',px(v),h-6)}
    SRCS.forEach((k,i)=>{const y=top+i*rowH,en=get(E.energy2025,k),cp=get(E.capacity2026,k),hl=k==='Nuclear'||k==='Solar';
      x.fillStyle=css(hl?'--ink':'--muted');x.font=F(11.5*s,hl?700:600);x.textAlign='right';x.textBaseline='middle';x.fillText(k,x0-6,y+rowH*.45);
      const bh=view===2?rowH*.32:rowH*.55;let yy=y+(view===2?rowH*.1:rowH*.18);
      const bar=(v,col,lab)=>{if(v==null){x.fillStyle=css('--muted');x.font=F(10*s,600);x.textAlign='left';x.fillText(lab,x0+4,yy+bh/2);yy+=bh+2;return}
        x.fillStyle=css(col);x.fillRect(x0,yy,px(v)-x0,bh);x.fillStyle=css('--ink');x.font=F(10.5*s,700);x.textAlign='left';x.fillText(X.num(v,1)+'%',px(v)+4,yy+bh/2);yy+=bh+2};
      if(view!==1)bar(en,k==='Nuclear'?'--pos':k==='Solar'?'--gold':'--accent',k==='Storage'?'stores energy; not listed':'not listed');
      if(view!==0)bar(cp,'--neu','not listed')});
    if(view===2){x.textAlign='left';x.textBaseline='top';x.font=F(10.5*s,600);x.fillStyle=css('--accent');x.fillRect(x0,6,14,8*s);x.fillText('upper bar: energy made, 2025',x0+20,4);x.fillStyle=css('--neu');x.fillRect(x0,6+14*s,14,8*s);x.fillText('lower bar: capacity, 2026',x0+20,4+14*s)}
    return false});
  function paint(){const en=k=>get(E.energy2025,k),cp=k=>get(E.capacity2026,k);
    rN.v.textContent=`${X.num(en('Nuclear'),1)}% of energy, ${X.num(cp('Nuclear'),1)}% of capacity`;rS.v.textContent=`${X.num(en('Solar'),1)}% of energy, ${X.num(cp('Solar'),1)}% of capacity`;rG.v.textContent=`${X.num(en('Natural gas'),1)}% of energy, ${X.num(cp('Natural gas'),1)}% of capacity`;
    note.textContent='ERCOT runs the grid that serves about 90% of Texas’s electric load. Capacity is how much a source could make at full power; energy is what it actually made. The years differ, so compare shares roughly. Nuclear plants run almost all the time, so they make a much larger share of the energy than of the capacity. Data: ERCOT Fact Sheet, December 2026.';L.kick()}
  paint();return{root}};
})();
