/* ===== Lesson 8.2 simulations: electrolytes and nonelectrolytes.
   U2.condBench  a low-voltage conductivity meter on the bench, with seven sourced samples
   U2.condLog    the readings on a logarithmic scale, from pure water to seawater (and molten salt, marked apart)
   U2.ionDrift   ions between two electrodes: salt solution, sugar solution, solid salt, molten salt
   U2.condConc   Honors: conductivity against concentration, CRC data (25 °C molar; 20 °C by mass for acetic acid)
   Every number comes from U2.U8.COND, which carries its source. All four are 2D drawings. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED,ptr}=U2;
const U8=U2.U8,C=U8.COND,NB=' ';
const PUR='#9a5ae6',GRN='#2fb35a',SUG='#d9b26f',H3O='#e5484d';
const grouped=v=>{const s=String(v);const[i,d]=s.split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(d?'.'+d:'')};
/* a reading in µS/cm, shown the way a meter auto-ranges: µS/cm below 1,000, mS/cm above */
const show=(uS,dp)=>uS<1000?grouped(uS)+NB+'µS/cm':grouped(dp!=null?(uS/1000).toFixed(dp):uS/1000)+NB+'mS/cm';

/* ---------- U2.condBench ---------- */
const BENCH=[
 {k:'dist',name:'Distilled water',uS:C.distilled,txt:'1.1'+NB+'µS/cm',what:'distilled water left open to the air',carry:'water’s own few ions, plus ions from dissolved carbon dioxide',cls:'barely conducts',src:'CRC table of NIST data: pure water in equilibrium with the CO₂ in air',dots:1,acid:1},
 {k:'sugar',name:'Sugar water',uS:C.distilled,txt:'about 1'+NB+'µS/cm',what:'pure sucrose, lab-grade sugar, dissolved in that same distilled water',carry:'only the water’s few ions: sugar stays as molecules',cls:'nonelectrolyte',src:'EPA: organic compounds such as sugar “do not conduct electrical current very well”',dots:1,mol:1,acid:1},
 {k:'river',name:'River at Goliad',uS:C.goliad.median,txt:'1,160'+NB+'µS/cm',what:'San Antonio River at Goliad, median 2018 to 2026',carry:'dissolved ions',cls:'electrolytes dissolved',src:'USGS station 08188500; median computed for this course',dots:4},
 {k:'kcl',name:'KCl standard',uS:C.kclStd.uS,txt:'1,413'+NB+'µS/cm',what:'0.0100 M potassium chloride, the meter’s check standard',carry:'K⁺ and Cl⁻ ions',cls:'strong electrolyte',src:'EPA Method 120.1',dots:4},
 {k:'nacl',name:'NaCl, 0.100 M',uS:C.at0100.NaCl*1000,txt:'10.7'+NB+'mS/cm',what:'0.100 M sodium chloride',carry:'Na⁺ and Cl⁻ ions',cls:'strong electrolyte',src:'CRC Handbook, 25 °C',dots:7},
 {k:'hcl',name:'HCl, 0.100 M',uS:C.at0100.HCl*1000,txt:'39.1'+NB+'mS/cm',what:'0.100 M hydrochloric acid, prepared by the teacher',carry:'H₃O⁺ and Cl⁻ ions',cls:'strong electrolyte',src:'CRC Handbook, 25 °C',dots:7,acid:1},
 {k:'sea',name:'Seawater',uS:C.sea,txt:'53.1'+NB+'mS/cm',what:'seawater of salinity 35',carry:'mostly Na⁺ and Cl⁻ ions',cls:'electrolytes dissolved',src:'computed with TEOS-10, not measured',dots:10}];
U2.condBench=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let k=Math.max(0,BENCH.findIndex(s=>s.k===o.start));
  const ctl=el('div','ctl');const s=seg(BENCH.map(b=>b.name),i=>{k=i;paint()},k);s.setAttribute('aria-label','Choose a sample');s.classList.add('u8wrap');ctl.append(grp('Sample',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A conductivity meter on a lab bench. Its probe, with two electrodes near the tip, dips into a beaker of the chosen sample, and the meter display shows the reading at 25 degrees Celsius. Small circles in the liquid stand for dissolved ions; hexagons for sugar molecules.');
  const rR=ro('Reading at 25 °C',''),rC=ro('Charge carriers',''),rK=ro('Class','');const rs=el('div','ros');rs.append(rR,rC,rK);root.append(rs);
  [[rR,'txt'],[rC,'carry'],[rK,'cls']].forEach(([r,f])=>r.hold&&r.hold(BENCH.map(b=>b[f])));
  const note=el('p','simnote','');root.append(note);
  const L=loop(c,()=>{const{x,w,h}=fit(c),S=BENCH[k];x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const sc=Math.max(.7,Math.min(1.4,w/560));
    /* bench */
    x.fillStyle=css('--line');x.fillRect(0,h*.9,w,h*.1);
    /* beaker */
    const bx=w*.12,bw=Math.min(w*.34,190*sc),by=h*.3,bh=h*.6,top=by+bh*.18;
    x.fillStyle=S.k==='sea'||S.k==='river'?'rgba(110,170,200,.28)':'rgba(120,180,230,.2)';x.fillRect(bx,top,bw,by+bh-top);
    x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    /* particles: a sketch, more of them for a higher reading */
    let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
    const n=S.dots*4;for(let i=0;i<n;i++){const px=bx+bw*(.08+.84*rnd()),py=top+(by+bh-top)*(.12+.8*rnd());
      if(Math.abs(px-(bx+bw*.55))<12*sc)continue;const cat=i%2===0;x.fillStyle=cat?(S.acid?H3O:PUR):GRN;x.beginPath();x.arc(px,py,(cat?3.4:4.6)*sc,0,7);x.fill()}
    if(S.mol)for(let i=0;i<9;i++){const px=bx+bw*(.1+.8*rnd()),py=top+(by+bh-top)*(.15+.75*rnd());if(Math.abs(px-(bx+bw*.55))<14*sc)continue;
      x.fillStyle=SUG;x.strokeStyle='#8a6a2a';x.lineWidth=1;x.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3;x.lineTo(px+Math.cos(a)*6*sc,py+Math.sin(a)*5*sc)}x.closePath();x.fill();x.stroke()}
    /* probe */
    const px=bx+bw*.55;x.strokeStyle=css('--ink');x.lineWidth=7*sc;x.lineCap='round';x.beginPath();x.moveTo(px,h*.12);x.lineTo(px,by+bh*.78);x.stroke();x.lineCap='butt';
    x.fillStyle='#b8bec6';x.fillRect(px-5*sc,by+bh*.7,3*sc,bh*.1);x.fillRect(px+2*sc,by+bh*.7,3*sc,bh*.1);
    /* cable and meter */
    const mx=bx+bw+w*.08,mw=Math.min(w-mx-w*.04,230*sc),my=h*.22,mh=h*.5;
    x.strokeStyle=css('--muted');x.lineWidth=2;x.beginPath();x.moveTo(px,h*.12);x.bezierCurveTo(px,h*.04,mx-20,h*.04,mx,my+mh*.3);x.stroke();
    x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();if(x.roundRect)x.roundRect(mx,my,mw,mh,8);else x.rect(mx,my,mw,mh);x.fill();x.stroke();
    x.fillStyle='#1f2a1f';x.fillRect(mx+mw*.07,my+mh*.14,mw*.86,mh*.5);
    x.fillStyle='#9be29b';x.textAlign='center';x.textBaseline='middle';let fs=Math.min(24*sc,mw*.11);x.font=F(fs,700,'--mono');
    while(x.measureText(S.txt).width>mw*.8&&fs>9){fs-=1;x.font=F(fs,700,'--mono')}x.fillText(S.txt,mx+mw/2,my+mh*.39);
    x.fillStyle=css('--muted');x.font=F(11*sc,600);x.fillText('reported at 25 °C',mx+mw/2,my+mh*.8);
    x.fillStyle=css('--ink');x.font=F(12*sc,700);x.fillText('low-voltage meter',mx+mw/2,my-10*sc);
    return false});
  function paint(){const S=BENCH[k];rR.v.textContent=S.txt;rC.v.textContent=S.carry;rK.v.textContent=S.cls;
    note.textContent='Sample: '+S.what+'. Source: '+S.src+'.'+(S.k==='hcl'?' Even dilute acids irritate the eyes and skin: wear goggles and gloves. The teacher prepares every acid solution, and only the teacher tests hydrochloric acid.':'')+(S.k==='sugar'?' Table sugar holds traces of minerals, so its solution can read a few µS/cm higher.':'')+' Dots are a sketch, not to scale: purple for metal ions, red for H₃O⁺, green for negative ions'+(S.mol?', hexagons for sugar molecules':'')+'. Real solutions hold far more ions, and the number of dots does not follow the reading.';L.kick()}
  paint();return{root}};
U2.condBench.BENCH=BENCH;

/* ---------- U2.condLog ---------- */
const LOG=[
 {name:'Pure water (calc.)',v:C.pure,txt:'0.055 µS/cm, 25 °C',src:'calculated from water’s own ions (Hem: “would approach 0.05”)',calc:1},
 {name:'Distilled water',lo:C.distilledRange[0],hi:C.distilledRange[1],v:C.distilled,txt:'0.5 to 3 µS/cm; 1.1 with the CO₂ of air',src:'EPA (range); CRC table of NIST data (1.1)'},
 {name:'Tap water',lo:C.tap[0],hi:C.tap[1],txt:'about 50 to 800 µS/cm',src:'California Water Board; depends on the source'},
 {name:'U.S. rivers',lo:C.rivers[0],hi:C.rivers[1],txt:'generally 50 to 1,500 µS/cm',src:'EPA'},
 {name:'River at Goliad',lo:C.goliad.p10,hi:C.goliad.p90,v:C.goliad.median,txt:'median 1,160; 80% within 701 to 1,420 µS/cm',src:'USGS station 08188500, 2018 to 2026; computed for this course'},
 {name:'KCl standard',v:C.kclStd.uS,txt:'0.0100 M: 1,413 µS/cm, 25 °C',src:'EPA Method 120.1'},
 {name:'NaCl, 0.100 M',v:C.at0100.NaCl*1000,txt:'10.7 mS/cm, 25 °C',src:'CRC Handbook'},
 {name:'HCl, 0.100 M',v:C.at0100.HCl*1000,txt:'39.1 mS/cm, 25 °C',src:'CRC Handbook'},
 {name:'Seawater (calc.)',v:C.sea,txt:'53.1 mS/cm, salinity 35, 25 °C',src:'computed with TEOS-10',calc:1},
 {name:'Molten NaCl',v:C.moltenNaCl.Scm*1e6,txt:'3.60 S/cm at 807 °C: not a solution',src:'NSRDS-NBS 15 (1968)',hot:1}];
U2.condLog=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8tall');let sel=+o.sel||4;
  const{c}=shell(root,+o.aspect||.72,'A chart with a logarithmic scale from 0.01 microsiemens per centimeter to 10 million. Each row is a water or solution: pure water at 0.055 (calculated), distilled water 0.5 to 3, tap water 50 to 800, U.S. rivers 50 to 1,500, the river at Goliad 701 to 1,420 with a median of 1,160, the potassium chloride standard 1,413, 0.100 molar sodium chloride 10,700, 0.100 molar hydrochloric acid 39,100, seawater 53,100 (calculated), and molten sodium chloride 3,600,000 at 807 degrees Celsius.');
  const rV=ro('Value',''),rS=ro('Source','');const rs=el('div','ros');rs.append(rV,rS);root.append(rs);
  [[rV,'txt'],[rS,'src']].forEach(([r,f])=>r.hold&&r.hold(LOG.map(b=>b[f])));
  root.append(el('p','simnote','Each gridline is ten times the one before; labels mark every second line. Bars are ranges, dots single values; open dots are calculated, not measured. Readings at 25 °C, except the tap-water range, whose source gives no temperature, and molten salt at 807 °C, shown only for comparison.'));
  let geo=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const fs=Math.max(10,Math.min(13,w/42));x.font=F(fs,600);const lw=Math.max(...LOG.map(r=>x.measureText(r.name).width))+12;
    const l=lw+6,r=w-14,t=10,b=h-34,rh=(b-t)/LOG.length,lo=-2,hi=7,X=v=>l+(Math.log10(v)-lo)/(hi-lo)*(r-l);geo={t,rh};
    /* decades */
    x.textAlign='center';x.textBaseline='top';x.font=F(Math.max(9,fs-2),600);
    const lab={'-2':'0.01','0':'1','2':'100','4':'10,000','6':'10⁶'};
    for(let d=lo;d<=hi;d++){const px=X(Math.pow(10,d));x.strokeStyle=css('--line');x.lineWidth=1;x.beginPath();x.moveTo(px,t);x.lineTo(px,b);x.stroke();
      if(lab[d]!=null){x.fillStyle=css('--muted');x.fillText(lab[d],px,b+4)}}
    x.fillStyle=css('--muted');x.fillText('µS/cm (log scale)',(l+r)/2,b+18);
    LOG.forEach((R,i)=>{const cy=t+rh*(i+.5);if(i===sel){x.fillStyle='rgba(232,145,45,.16)';x.fillRect(0,t+rh*i,w,rh)}
      x.font=F(fs,i===sel?700:600);x.textAlign='right';x.textBaseline='middle';x.fillStyle=R.hot?css('--muted'):css('--ink');x.fillText(R.name,lw,cy);
      const col=R.hot?'#c8692a':R.calc?'#4a7ab8':'#2f7d8c';
      if(R.lo!=null){x.fillStyle=col;x.globalAlpha=.45;x.fillRect(X(R.lo),cy-rh*.18,X(R.hi)-X(R.lo),rh*.36);x.globalAlpha=1}
      if(R.v!=null){x.beginPath();x.arc(X(R.v),cy,Math.max(3.5,rh*.2),0,7);if(R.calc){x.fillStyle=css('--paper');x.fill();x.strokeStyle=col;x.lineWidth=2;x.stroke()}else{x.fillStyle=col;x.fill()}}});
    return false});
  function pick(i){sel=Math.max(0,Math.min(LOG.length-1,i));rV.v.textContent=LOG[sel].name+': '+LOG[sel].txt;rS.v.textContent=LOG[sel].src;L.kick()}
  c.addEventListener('click',e=>{if(!geo)return;const p=ptr(c,e);pick(Math.floor((p.y-geo.t)/geo.rh))});
  c.tabIndex=0;c.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){pick(sel+1);e.preventDefault()}if(e.key==='ArrowUp'){pick(sel-1);e.preventDefault()}});
  pick(sel);return{root}};
U2.condLog.LOG=LOG;

/* ---------- U2.ionDrift ----------
   Particles jiggle; with the meter on, charged particles that are free to move also drift: cations toward the negative
   electrode (left), anions toward the positive one (right). A particle that reaches an electrode fades out and another fades
   in at a random place, so the picture stays even: what happens at the electrodes is not shown. */
const MODES=[{name:'Salt solution',carry:'Na⁺ and Cl⁻ ions',move:'cations left, anions right',cur:'yes: ions carry it',ions:16,water:1},
 {name:'Sugar solution',carry:'none drawn: sugar forms no ions',move:'molecules jiggle; no drift',cur:'barely: water’s few ions only',mols:10,water:1},
 {name:'Solid salt',carry:'none: ions held in the crystal',move:'ions vibrate in place',cur:'no',solid:1},
 {name:'Molten salt',carry:'Na⁺ and Cl⁻ ions',move:'cations left, anions right',cur:'yes: ions carry it',ions:30,hot:1}];
U2.ionDrift=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let m=+o.mode||0,on=false,t=0;
  const ctl=el('div','ctl');const s=seg(MODES.map(x=>x.name),i=>{m=i;reset()},m);s.setAttribute('aria-label','Choose a sample');s.classList.add('u8wrap');ctl.append(grp('Sample',s));
  const bOn=btn('Switch on','btn primary');ctl.append(bOn);root.append(ctl);
  const{c}=shell(root,+o.aspect||.56,'Two electrodes dip into a sample, wired to a low-voltage source: the left electrode is negative, the right positive. With the meter switched on, in salt solution and molten salt the purple positive ions drift toward the negative electrode and the green negative ions toward the positive one. Sugar molecules only jiggle. In solid salt the ions vibrate in place.');
  const rC=ro('Charge carriers',''),rM=ro('Motion when on',''),rI=ro('Current','');const rs=el('div','ros');rs.append(rC,rM,rI);root.append(rs);
  [[rC,'carry'],[rM,'move'],[rI,'cur']].forEach(([r,f])=>r.hold&&r.hold(MODES.map(x=>x[f])));
  root.append(el('p','simnote','A sketch, not to scale: water molecules are left out, and a real solution holds far more ions. The source is a battery, so the voltage is steady; most meters reverse theirs many times a second. Electrons flow in the wires only. Reactions at the electrodes are not shown. Molten salt is a model only: it is far too hot for a school lab.'));
  let P=[];const R=()=>Math.random();
  function make(){P=[];const M=MODES[m];
    if(M.solid){for(let j=0;j<4;j++)for(let i=0;i<6;i++)P.push({x:.32+i*.072,y:.58+j*.1,z:(i+j)%2?-1:1,fix:1,a:1})}
    if(M.ions)for(let i=0;i<M.ions;i++)P.push({x:.24+.52*R(),y:.3+.6*R(),z:i%2?-1:1,a:1,ph:R()*7});
    if(M.mols)for(let i=0;i<M.mols;i++)P.push({x:.26+.48*R(),y:.32+.56*R(),z:0,a:1,ph:R()*7})}
  function reset(){on=false;bOn.textContent='Switch on';make();paint()}
  bOn.onclick=()=>{on=!on;bOn.textContent=on?'Switch off':'Switch on';paint()};
  function paint(){const M=MODES[m];rC.v.textContent=M.carry;rM.v.textContent=M.move;rI.v.textContent=on?M.cur:'switched off';L.kick()}
  const L=loop(c,dt=>{const{x,w,h}=fit(c),M=MODES[m];t+=dt;x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const sc=Math.max(.6,Math.min(1.4,w/560));
    const bx=w*.14,bw=w*.72,by=h*.2,bh=h*.74;
    if(M.water){x.fillStyle='rgba(120,180,230,.2)';x.fillRect(bx,by+bh*.08,bw,bh*.92)}
    if(M.hot){x.fillStyle='rgba(232,145,45,.18)';x.fillRect(bx,by+bh*.08,bw,bh*.92)}
    x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    /* electrodes, wires and the source */
    const e1=bx+bw*.1,e2=bx+bw*.9,ew=8*sc,ey=by-h*.06,eb=by+bh*.85;
    x.fillStyle='#6b7280';x.fillRect(e1-ew/2,ey,ew,eb-ey);x.fillRect(e2-ew/2,ey,ew,eb-ey);
    x.strokeStyle=css('--ink');x.lineWidth=1.5;const sy=h*.07;x.beginPath();x.moveTo(e1,ey);x.lineTo(e1,sy);x.lineTo(w/2-14,sy);x.moveTo(w/2+14,sy);x.lineTo(e2,sy);x.lineTo(e2,ey);x.stroke();
    /* the short plate is the negative terminal, wired to the left electrode */
    x.lineWidth=2.5;x.beginPath();x.moveTo(w/2-6,sy-5);x.lineTo(w/2-6,sy+5);x.moveTo(w/2+6,sy-9);x.lineTo(w/2+6,sy+9);x.stroke();
    x.font=F(13*sc,700);x.textAlign='center';x.textBaseline='middle';x.fillStyle=css('--ink');
    x.fillText('−',e1+16*sc,by+bh*.02);x.fillText('+',e2-16*sc,by+bh*.02);
    x.font=F(10.5*sc,600);x.fillStyle=css('--muted');x.fillText('battery',w/2,sy+18*sc);
    if(on&&M.ions){x.fillStyle=css('--muted');x.font=F(10.5*sc,600);x.textAlign='center';x.fillText('← e⁻',(e1+w/2)/2,sy-9*sc);x.fillText('← e⁻',(e2+w/2)/2,sy-9*sc)}
    /* particles */
    for(const p of P){const jig=p.fix?.004:.006;
      if(!p.fix&&!REDUCED){p.x+=(R()-.5)*jig;p.y+=(R()-.5)*jig;if(on&&p.z)p.x+=-p.z*dt*.06;
        p.y=Math.max(.24,Math.min(.92,p.y));
        if(p.x<.2||p.x>.8){p.a-=dt*3;if(p.a<=0){p.x=.25+.5*R();p.y=.3+.6*R();p.a=0;p.fresh=1}}else if(p.fresh){p.a=Math.min(1,p.a+dt*2);if(p.a>=1)p.fresh=0}
        p.x=Math.max(.19,Math.min(.81,p.x))}
      const X=bx+bw*(p.x-.1)/.8,Y=by+bh*(p.y-.1)/.9,wob=p.fix&&!REDUCED?Math.sin(t*12+p.x*40+p.y*30)*1.3:0;x.globalAlpha=Math.max(0,p.a);
      if(p.z===0){x.fillStyle=SUG;x.strokeStyle='#8a6a2a';x.lineWidth=1;x.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3;x.lineTo(X+Math.cos(a)*10*sc,Y+Math.sin(a)*8*sc)}x.closePath();x.fill();x.stroke()}
      else{const r=(p.z>0?6:9.5)*sc;x.fillStyle=p.z>0?PUR:GRN;x.beginPath();x.arc(X+wob,Y,r,0,7);x.fill();x.fillStyle='#fff';x.font=F(10*sc,700);x.textAlign='center';x.textBaseline='middle';x.fillText(p.z>0?'+':'−',X+wob,Y+.5)}
      x.globalAlpha=1}
    x.fillStyle=css('--muted');x.font=F(11.5*sc,600);x.textAlign='center';x.textBaseline='top';x.fillText(M.hot?'molten NaCl, 807 °C':M.solid?'dry salt crystal':M.mols?'sugar in water':'NaCl in water',bx+bw/2,by+bh*.1);
    return !REDUCED});
  reset();return{root}};

/* ---------- U2.condConc (Honors) ---------- */
const SER25=[['HCl','HCl','#d64541'],['KCl','KCl','#2f7d8c'],['NaCl','NaCl','#9a5ae6'],['CaCl2','CaCl₂','#c9a227'],['Na2SO4','Na₂SO₄','#4a7ab8']];
U2.condConc=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let tab=o.start==='acetic'?1:0;
  const ctl=el('div','ctl');const s=seg(['Strong, 25 °C','Acetic acid, 20 °C'],i=>{tab=i;paint()},tab);s.setAttribute('aria-label','Choose a data set');ctl.append(grp('Data',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.62,'Two charts of conductivity against concentration. First: five strong electrolytes at 25 degrees Celsius up to 0.1 moles per liter; each line rises almost straight, bending slightly, and hydrochloric acid rises far more steeply than the salts. Second: acetic acid at 20 degrees Celsius against mass percent from 0.5 to 50 percent; its reading rises to 1.7 millisiemens per centimeter near 15 to 20 percent, then falls.');
  const rA=ro('',''),rB=ro('','');const rs=el('div','ros');rs.append(rA,rB);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/44));
    const l=46,r=w-(tab?14:62),t=12,b=h-36;
    const pts=tab?[{c:'#2f7d8c',n:'acetic acid',xs:C.crc20.pct,ys:C.crc20.acetic}]:
      SER25.map(([f,n,col])=>{const xs=[],ys=[];C.crc25.c.forEach((cc,i)=>{const F=C.crc25.half.includes(f)?cc/2:cc;xs.push(F);ys.push(C.crc25[f][i]*cc)});return{c:col,n,xs,ys}});
    const xmax=tab?50:.1,ymax=tab?2:40,X=v=>l+v/xmax*(r-l),Y=v=>b-v/ymax*(b-t);
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
    const yt=tab?[0,.5,1,1.5,2]:[0,10,20,30,40],xt=tab?[0,10,20,30,40,50]:[0,.02,.04,.06,.08,.1];
    yt.forEach(v=>{x.beginPath();x.moveTo(l,Y(v));x.lineTo(r,Y(v));x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-5,Y(v))});
    xt.forEach(v=>{x.textAlign='center';x.textBaseline='top';x.fillText(String(v),X(v),b+4)});
    x.strokeStyle=css('--ink');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();
    x.fillStyle=css('--muted');x.textAlign='center';x.fillText(tab?'acetic acid, % by mass':'concentration, mol/L',(l+r)/2,b+18);
    x.save();x.translate(12,(t+b)/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText('mS/cm',0,0);x.restore();
    for(const S of pts){x.strokeStyle=S.c;x.fillStyle=S.c;x.lineWidth=2;x.beginPath();S.xs.forEach((v,i)=>{i?x.lineTo(X(v),Y(S.ys[i])):x.moveTo(X(v),Y(S.ys[i]))});x.stroke();
      S.xs.forEach((v,i)=>{x.beginPath();x.arc(X(v),Y(S.ys[i]),3,0,7);x.fill()});
      if(!tab){const i=S.xs.length-1;x.font=F(fs,700);x.textAlign='left';x.textBaseline='middle';const lx=X(S.xs[i])+6,ly=Y(S.ys[i])+(S.n==='KCl'?-6:S.n==='NaCl'?6:S.n==='CaCl₂'?-6:S.n==='Na₂SO₄'?7:0);
        /* a halo in the chart's color keeps a label readable where another line crosses it */
        x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');x.strokeText(S.n,lx,ly);x.fillText(S.n,lx,ly)}}
    if(!tab){/* NaCl's line from the origin through its 0.010 M point: the measured 0.100 M point falls below it */
      const k=C.crc25.NaCl[3];   /* mS/cm per mol/L at 0.010 M */x.setLineDash([4,4]);x.strokeStyle=css('--muted');x.lineWidth=1;x.beginPath();x.moveTo(X(0),Y(0));x.lineTo(X(.1),Y(k*.1));x.stroke();x.setLineDash([])}
    return false});
  function paint(){if(tab){rA.querySelector('small').textContent='Highest reading';rA.v.textContent='1.7 mS/cm, at 15% and 20%';rB.querySelector('small').textContent='At 50% by mass';rB.v.textContent='0.8 mS/cm';
      note.textContent='CRC Handbook, 20 °C, by mass. From 0.5% to 5%, ten times the acetic acid gives four times the reading; ten times the sodium chloride gives 8.5 times, 8.2 to 70.1 mS/cm. One reason: the more concentrated a weak acid is, the smaller the fraction of it that ionizes.'}
    else{rA.querySelector('small').textContent='NaCl, 0.010 → 0.100 M';rA.v.textContent='1.18 → 10.67 mS/cm: 9.0×';rB.querySelector('small').textContent='HCl against NaCl, 0.100 M';rB.v.textContent='39.1 against 10.7 mS/cm';
      note.textContent='CRC Handbook, 25 °C. The dashed line shows NaCl rising exactly in step with concentration from its 0.010 M reading; the measured points fall a little below it. CaCl₂ and Na₂SO₄ data stop at 0.05 M.'}
    L.kick()}
  paint();return{root}};
})();
