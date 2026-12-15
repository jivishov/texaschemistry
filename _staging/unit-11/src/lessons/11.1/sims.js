/* ===== Lesson 11.1 simulations: the nucleus and its stability.
   U2.chemNuc   a chemical reaction (methane burning) beside a nuclear one (iodine-131 decaying): what changes, which elements,
                how much energy per mole
   U2.nucBuild  build a nucleus from protons and neutrons (Z 1 to 20, N 0 to 30): its symbol, name, N/Z, and what the IAEA
                chart says it does, with its place on a small chart
   U2.forceTug  two nucleons: the electric push between protons against the strong attraction, by distance (schematic); and a
                count of the proton pairs that push apart in a whole nucleus
   U2.nucChart  the chart of nuclides from the IAEA data, colored by main decay mode, light nuclei or all of them, with the
                band of stability and (data-labels="regions") the three ways off it
   All four are 2D drawings. Numbers come from U2.U11, U2.NUCDATA and U2.nuc. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,ptr}=U2;
const U=U2.U11,X=U2.nuc,NB=' ';
const shade=v=>css(v);

/* ---------- U2.chemNuc ---------- */
/* energies per mole: methane, OpenStax Table 5.2; iodine-131, its decay energy 0.9708 MeV (AME2020 via IAEA) × Avogadro */
const I131_MEV=0.9708;
U2.chemNuc=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let k=o.start==='nuc'?1:0;
  const ctl=el('div','ctl');ctl.append(grp('Reaction',seg(['Chemical: methane burns','Nuclear: iodine-131 decays'],i=>{k=i;paint()},k)));root.append(ctl);
  const{c}=shell(root,+o.aspect||.46,'Two reactions side by side. In the chemical one, a methane molecule and two oxygen molecules rearrange into carbon dioxide and two water molecules: the same carbon, hydrogen and oxygen atoms before and after, with unchanged nuclei. In the nuclear one, an iodine-131 nucleus with 53 protons and 78 neutrons becomes a xenon-131 nucleus with 54 protons and 77 neutrons and sends out a fast electron.');
  const rW=ro('What changes',''),rE=ro('Elements before → after',''),rJ=ro('Energy released per mole','');const rs=el('div','ros');rs.append(rW,rE,rJ);root.append(rs);
  const TXT=[['bonds: which atoms the electrons hold together','C, H, O → C, H, O',X.num(890.8,1)+NB+'kJ'],
    ['the nucleus: a neutron becomes a proton','iodine → xenon','about '+X.num(X.jPerMol(I131_MEV)/1e3/1e7,1)+NB+'× 10⁷'+NB+'kJ']];
  [rW,rE,rJ].forEach((r,i)=>r.hold&&r.hold(TXT.map(t=>t[i])));
  const note=el('p','simnote','');root.append(note);
  const atom=(x,px,py,s,col,r,ink)=>{x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=col;x.fill();x.strokeStyle=shade('--ink');x.lineWidth=1;x.stroke();x.fillStyle=ink||'#fff';x.font=F(r*.95,700);x.textAlign='center';x.textBaseline='middle';x.fillText(s,px,py+.5)};
  const CC='#4a4f55',HC='#f4f4f0',OC='#e5484d';
  const mol=(x,cx,cy,kind,s)=>{if(kind==='CH4'){atom(x,cx,cy,'C',CC,13*s);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>atom(x,cx+a*16*s,cy+b*14*s,'H',HC,8*s,'#222'))}
    if(kind==='O2'){atom(x,cx-9*s,cy,'O',OC,11*s);atom(x,cx+9*s,cy,'O',OC,11*s)}
    if(kind==='CO2'){atom(x,cx,cy,'C',CC,13*s);atom(x,cx-21*s,cy,'O',OC,11*s);atom(x,cx+21*s,cy,'O',OC,11*s)}
    if(kind==='H2O'){atom(x,cx,cy,'O',OC,11*s);atom(x,cx-13*s,cy+10*s,'H',HC,8*s,'#222');atom(x,cx+13*s,cy+10*s,'H',HC,8*s,'#222')}};
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.7,Math.min(1.25,w/600));
    x.fillStyle=css('--ink');x.font=F(13*s,700);x.textAlign='center';x.textBaseline='top';x.fillText('before',w*.25,10);x.fillText('after',w*.75,10);
    x.strokeStyle=css('--muted');x.fillStyle=css('--muted');x.lineWidth=2;U2.arrow(x,w*.45,h*.5,w*.55,h*.5,9);
    if(k===0){mol(x,w*.13,h*.5,'CH4',s);mol(x,w*.3,h*.36,'O2',s);mol(x,w*.3,h*.66,'O2',s);
      mol(x,w*.68,h*.42,'CO2',s);mol(x,w*.84,h*.36,'H2O',s);mol(x,w*.84,h*.68,'H2O',s);
      x.fillStyle=css('--muted');x.font=F(11.5*s,600);x.textBaseline='bottom';x.fillText('CH₄ + 2O₂',w*.25,h-8);x.fillText('CO₂ + 2H₂O',w*.75,h-8)}
    else{const R=Math.min(h*.33,w*.13);U.nucleus(x,w*.25,h*.5,53,78,R);U.nucleus(x,w*.72,h*.5,54,77,R);
      /* the electron leaves */
      x.fillStyle=css('--neg');x.beginPath();x.arc(w*.9,h*.24,5*s,0,7);x.fill();x.strokeStyle=css('--neg');x.lineWidth=1.5;U2.arrow(x,w*.8,h*.36,w*.885,h*.255,7);
      x.font=F(11.5*s,700);x.textAlign='left';x.textBaseline='middle';x.fillText('e⁻',w*.91,h*.16);
      x.fillStyle=css('--muted');x.font=F(11.5*s,600);x.textAlign='center';x.textBaseline='bottom';x.fillText('iodine-131: 53 p, 78 n',w*.25,h-8);x.fillText('xenon-131: 54 p, 77 n',w*.72,h-8)}
    return false});
  function paint(){const t=TXT[k];rW.v.textContent=t[0];rE.v.textContent=t[1];rJ.v.textContent=t[2];
    note.innerHTML=k===0?'Methane, CH₄, burns in oxygen: −890.8 kJ per mole of methane (OpenStax Table 5.2). Atoms trade partners; every nucleus is untouched, so the elements stay the same. Atoms are drawn as balls; the electrons that form the bonds are not shown.':
      'Iodine-131 decays on its own: a neutron in its nucleus becomes a proton, and a fast electron leaves. The nucleus is now xenon-131. The energy, 0.971 MeV per nucleus (IAEA), is computed per mole for comparison: about 100,000 times the methane value. Nuclei are drawn thousands of times too large for the atom around them, which is not shown.';L.kick()}
  paint();return{root}};

/* ---------- U2.nucBuild ---------- */
const ZMAX=20,NMAX=30;
U2.nucBuild=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');
  let Z=+o.z||6,Nn=o.n!=null?+o.n:6;
  const ctl=el('div','ctl');const mk=(t,f)=>{const b=btn(t);b.onclick=f;return b};
  const pM=mk('− proton',()=>{if(Z>1){Z--;paint()}}),pP=mk('+ proton',()=>{if(Z<ZMAX){Z++;paint()}}),nM=mk('− neutron',()=>{if(Nn>0){Nn--;paint()}}),nP=mk('+ neutron',()=>{if(Nn<NMAX){Nn++;paint()}});
  ctl.append(grp('Protons',pM,pP),grp('Neutrons',nM,nP));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'On the left, a nucleus drawn as red protons and grey neutrons packed together. On the right, a small chart of the light nuclei, protons across and neutrons up, with the stable ones in dark squares and the nucleus being built outlined.');
  const rS=ro('Nuclide',''),rR=ro('Neutrons per proton',''),rV=ro('What it does (IAEA)','');const rs=el('div','ros');rs.append(rS,rR,rV);root.append(rs);
  rV.hold&&rV.hold(['radioactive: positron emission or electron capture, half-life 1.248 × 10⁹ years']);
  const note=el('p','simnote','');root.append(note);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const R=Math.min(h*.34,w*.17);U.nucleus(x,w*.2,h*.45,Z,Nn,R);
    const e=X.nuclide(Z+Nn,Z);x.fillStyle=css('--ink');x.font=F(15,700);x.textAlign='center';x.textBaseline='top';x.fillText(e.label,w*.2,h*.45+R+10);
    x.fillStyle=css('--muted');x.font=F(12,600);x.fillText(Z+' p, '+Nn+' n',w*.2,h*.45+R+30);
    /* small chart */
    const box={x0:w*.47,y0:h*.08,w:w*.5,h:h*.78};const g=U.chart(x,box,{zMax:ZMAX,nMax:NMAX,step:5,zstep:5});
    x.strokeStyle=css('--accent');x.lineWidth=2.5;const s=g.cell*1.5;x.strokeRect(g.pz(Z)-s/2,g.pn(Nn)-s/2,s,s);
    x.fillStyle=css('--muted');x.font=F(11,600);x.textAlign='center';x.textBaseline='top';x.fillText('protons, Z',box.x0+box.w/2,box.y0+box.h+16);
    x.save();x.translate(box.x0-26,box.y0+box.h/2);x.rotate(-Math.PI/2);x.fillText('neutrons, N',0,0);x.restore();
    return false});
  function paint(){const e=X.nuclide(Z+Nn,Z),inf=X.info(Z,Nn);rS.v.innerHTML=X.isoHTML(e.A,e.Z,e.s)+' '+e.label;rR.v.textContent=Z?X.num(Nn/Z,2):'';
    let t;if(!inf)t='not observed: no such nucleus is known';else if(inf[0]==='S')t='stable'+(inf[2]!=null?', '+inf[2]+'% of natural '+e.name:'');
    else t='radioactive: '+U.modeName[inf[0]]+(inf[1]?', half-life '+X.sup(inf[1]):'');rV.v.textContent=t;
    pM.disabled=Z<=1;pP.disabled=Z>=ZMAX;nM.disabled=Nn<=0;nP.disabled=Nn>=NMAX;
    note.textContent='Change one particle at a time. Adding a proton makes a new element; adding a neutron makes a new isotope of the same element. "Not observed" means no one has detected that nucleus; it may not hold together at all. Data: IAEA chart of nuclides; nuclei are not to scale.';L.kick()}
  paint();return{root}};

/* ---------- U2.forceTug ---------- */
/* Schematic. Electric push between two protons ∝ 1/d²; the strong attraction is drawn large below about 2 fm and zero beyond
   about 3 fm. Neither curve is measured data, and the caption says so. */
const PAIRS=[['C-12',6,6],['Fe-56',26,30],['Sn-120',50,70],['Pb-208',82,126]];
U2.forceTug=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let mode=0,pair=0,d=1.2,big=3;
  const ctl=el('div','ctl');const sv=seg(['Two nucleons','A whole nucleus'],i=>{mode=i;paint()},0);
  const sp=seg(['proton + proton','proton + neutron','neutron + neutron'],i=>{pair=i;paint()},0);
  const rng=el('input');rng.type='range';rng.min=.8;rng.max=5;rng.step=.1;rng.value=d;rng.setAttribute('aria-label','Distance between centers, femtometers');rng.oninput=()=>{d=+rng.value;paint()};
  const sb=seg(PAIRS.map(p=>p[0]),i=>{big=i;paint()},big);sb.classList.add('u11wrap');
  const g1=grp('Pair',sp),g2=grp('Distance',rng),g3=grp('Nucleus',sb);ctl.append(grp('View',sv),g1,g2,g3);root.append(ctl);
  const{c}=shell(root,+o.aspect||.46,'Two nucleons a chosen distance apart, with arrows for the electric push between protons and the strong attraction between any two nucleons. In the whole-nucleus view, the number of proton pairs that push apart is compared for four nuclei.');
  const r1=ro('Electric push',''),r2=ro('Strong attraction',''),r3=ro('Result','');const rs=el('div','ros');rs.append(r1,r2,r3);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const strong=d=>d<2?1:d<3?(3-d):0, elec=d=>.06/(d*d);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.25,w/600));
    if(mode===0){const cy=h*.42,scale=w*.11,cx=w*.5,ax=cx-d*scale/2,bx=cx+d*scale/2,r=Math.min(22*s,scale*.42);
      const cols=[['--pos','--pos'],['--pos','--neu'],['--neu','--neu']][pair];
      [[ax,cols[0]],[bx,cols[1]]].forEach(([px,cl])=>{x.beginPath();x.arc(px,cy,r,0,7);x.fillStyle=css(cl);x.fill();x.strokeStyle=css('--paper');x.lineWidth=2;x.stroke()});
      const sE=pair===0?elec(d):0,sS=strong(d);
      x.lineWidth=3;if(sE>0){x.strokeStyle=css('--pos');x.fillStyle=css('--pos');const L1=Math.min(80*s,sE*900*s);U2.arrow(x,ax-r,cy-r*.6,ax-r-L1,cy-r*.6,9);U2.arrow(x,bx+r,cy-r*.6,bx+r+L1,cy-r*.6,9)}
      if(sS>0){x.strokeStyle=css('--ok');x.fillStyle=css('--ok');const L2=sS*70*s;U2.arrow(x,ax-r-L2,cy+r*.6,ax-r,cy+r*.6,9);U2.arrow(x,bx+r+L2,cy+r*.6,bx+r,cy+r*.6,9)}
      /* scale bar */
      x.strokeStyle=css('--muted');x.lineWidth=1.5;x.beginPath();x.moveTo(w*.08,h*.84);x.lineTo(w*.08+scale,h*.84);x.stroke();x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='left';x.textBaseline='top';x.fillText('1 fm = 10⁻¹⁵ m',w*.08,h*.86);
      x.textAlign='right';x.fillStyle=css('--pos');x.fillText('red arrows: electric push',w*.95,h*.78);x.fillStyle=css('--ok');x.fillText('green arrows: strong attraction',w*.95,h*.86)}
    else{const P=PAIRS[big],n=P[1]*(P[1]-1)/2;const R=Math.min(h*.36,w*.17);U.nucleus(x,w*.22,h*.48,P[1],P[2],R);
      x.fillStyle=css('--ink');x.font=F(14*s,700);x.textAlign='center';x.textBaseline='top';x.fillText(P[0]+': '+P[1]+' p, '+P[2]+' n',w*.22,h*.48+R+6);
      /* bars: proton pairs on a log-free scale, against the largest */
      const bx=w*.48,bw=w*.46,max=82*81/2;PAIRS.forEach((q,i)=>{const m=q[1]*(q[1]-1)/2,y=h*.16+i*h*.18,len=Math.max(2,bw*m/max);
        x.fillStyle=css(i===big?'--pos':'--line');x.fillRect(bx,y,len,h*.1);x.fillStyle=css('--ink');x.font=F(11.5*s,i===big?700:600);x.textAlign='left';x.textBaseline='middle';
        x.fillText(q[0]+': '+X.num(m)+' pairs',bx+Math.min(len+6,bw-110*s),y+h*.05)});
      x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='left';x.textBaseline='top';x.fillText('proton pairs pushing apart, Z(Z − 1)/2',bx,h*.88)}
    return false});
  function paint(){[g1,g2].forEach(g=>g.hidden=mode!==0);g3.hidden=mode!==1;
    if(mode===0){const sE=pair===0,sS=strong(d)>0;r1.v.textContent=sE?'yes, weaker with distance':'none: a neutron has no charge';r2.v.textContent=sS?(d<2?'strong':'weakening'):'essentially zero';
      r3.v.textContent=sS?'held together':(sE?'pushed apart':'no pull either way');}
    else{const P=PAIRS[big];r1.v.textContent=X.num(P[1]*(P[1]-1)/2)+' proton pairs';r2.v.textContent='only between near neighbors';r3.v.textContent=P[2]>P[1]?(P[2]-P[1])+' more neutrons than protons':'equal numbers'}
    note.textContent=mode===0?'Schematic: the arrow lengths are sketches, not measured forces. Within about 10⁻¹⁵ m the strong attraction is much stronger than the electric push (OpenStax 21.1); a little farther away it fades to nothing, while the push between protons fades slowly.':
      'Every proton pushes on every other proton, so the pushing pairs grow as Z(Z − 1)/2. The strong attraction reaches only a nucleon’s near neighbors. Extra neutrons add attraction with no push, and heavier stable nuclei have more of them. Each nucleus shown is its element’s most common stable isotope.';L.kick()}
  paint();return{root}};

/* ---------- U2.nucChart ---------- */
/* the chart keeps square cells, so it is tall and narrow; the space to its right holds callouts with leader lines: marked
   nuclei, or (data-labels="regions") the three ways off the band. Callout facts: IAEA (half-lives, abundances). */
const MARKS={light:[['C-12',6,6,'stable, 98.9% of carbon'],['C-14',6,8,'beta minus, half-life 5,700 years'],['O-16',8,8,'stable, N = Z'],['Ca-40',20,20,'stable: the heaviest with N = Z']],
  all:[['Fe-56',26,30,'stable, N/Z = 1.15'],['Pb-208',82,126,'stable: the heaviest stable nuclide, N/Z = 1.54'],['U-238',92,146,'alpha, half-life 4.47 billion years']]};
const REGIONS=[['--gold','Beyond lead','too big: alpha decay',88,136],['--neg','Above the band','too many neutrons: beta-minus decay',40,66],
  ['--ink','The band','stable nuclei',40,52],['--pos','Below the band','too many protons: positron emission or electron capture',60,66]];
function wrap(x,t,x0,y,mw,lh){const ws=t.split(' ');let line='',n=0;for(const w of ws){const tt=line?line+' '+w:w;if(x.measureText(tt).width>mw&&line){x.fillText(line,x0,y+n*lh);n++;line=w}else line=tt}
  if(line){x.fillText(line,x0,y+n*lh);n++}return n*lh}
U2.nucChart=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');
  let zoom=o.zoom==='light'?0:1,only=0,regions=o.labels==='regions',hov=null;
  const DEF=()=>zoom?{z:26,n:30}:{z:6,n:6};
  const ctl=el('div','ctl');ctl.append(grp('Show',seg(['Light nuclei, Z ≤ 20','All, Z ≤ 100'],i=>{zoom=i;hov=null;paint()},zoom)),grp('Nuclei',seg(['All known','Stable only'],i=>{only=i;paint()},0)));root.append(ctl);
  const{c}=shell(root,+o.aspect||.62,'A graph of every known nucleus: protons across, neutrons up. Each nucleus is a small square colored by what it does: dark for stable, blue for beta-minus decay, red for positron emission or electron capture, gold for alpha decay. The stable squares form a narrow band that starts along the line N = Z and bends upward, toward more neutrons, for heavier nuclei. Labels at the side point to marked nuclei or to the regions above, below and beyond the band.');
  const key=el('div','u11key');[['S','stable'],['b','beta minus'],['p','positron or electron capture'],['a','alpha'],['f','fission'],['n','emits a neutron or proton']].forEach(([m,t])=>{const s=el('span');s.innerHTML=`<i style="background:var(${U.MODECOL[m]})"></i>${t}`;key.append(s)});root.append(key);
  const rN=ro('Nuclide',''),rR=ro('N / Z',''),rM=ro('Main mode (IAEA)','');const rs=el('div','ros');rs.append(rN,rR,rM);root.append(rs);
  const note=el('p','simnote','Tap or point at a square. The dashed line is N = Z.');root.append(note);
  let G=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const zMax=zoom?100:20,nMax=zoom?160:30,bh=h-44,cell=Math.min((w-52)/(zMax+1),bh/(nMax+1)),bw=(zMax+1)*cell;
    const box={x0:38,y0:10,w:bw,h:bh};G=U.chart(x,box,{zMax,nMax,stableOnly:!!only});G.box=box;
    x.fillStyle=css('--muted');x.font=F(11,600);x.textAlign='center';x.textBaseline='bottom';x.fillText('protons, Z →',box.x0+bw/2,h-2);
    x.save();x.translate(11,box.y0+bh/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText('neutrons, N →',0,0);x.restore();
    /* callouts to the right of the chart */
    const px=box.x0+bw+22,pw=w-px-8;
    const items=regions&&zoom?REGIONS.map(([col,t,sub,z,n])=>({col,t,sub,z,n,ring:false})):MARKS[zoom?'all':'light'].map(([t,z,n,sub])=>({col:'--ink',t,sub,z,n,ring:true}));
    const fs=Math.max(10.5,Math.min(12.5,pw/22)),lh=fs+2,top=box.y0+2,bot=box.y0+bh;
    /* lay the callouts out top to bottom in the order of their targets, each as near its target's height as the others allow */
    items.forEach(it=>{it.tx=G.pz(it.z);it.ty=G.pn(it.n)});items.sort((a,b)=>a.ty-b.ty);
    x.font=F(fs-1,500);const lines=t=>{let n=1,line='';for(const w of t.split(' ')){const tt=line?line+' '+w:w;if(x.measureText(tt).width>pw&&line){n++;line=w}else line=tt}return n};
    let subs=true;const hgt=it=>fs+4+(subs?lines(it.sub)*lh:0);if(items.reduce((a,it)=>a+hgt(it)+6,0)>bh)subs=false;
    let prev=top;items.forEach(it=>{it.ly=Math.max(prev,it.ty-fs*.6);prev=it.ly+hgt(it)+6});
    let next=bot;for(let i=items.length-1;i>=0;i--){const it=items[i];it.ly=Math.min(it.ly,next-hgt(it));next=it.ly-6}
    items.forEach(it=>{const{tx,ty,ly}=it,s=Math.max(6,G.cell*2.2);
      if(it.ring){x.strokeStyle=css('--accent');x.lineWidth=1.5;x.strokeRect(tx-s/2,ty-s/2,s,s)}
      else{x.fillStyle=css('--paper');x.beginPath();x.arc(tx,ty,4.5,0,7);x.fill();x.fillStyle=css(it.col);x.beginPath();x.arc(tx,ty,3,0,7);x.fill()}
      if(pw<90)return;
      x.font=F(fs,700);x.textAlign='left';x.textBaseline='top';x.fillStyle=css(it.col);x.fillText(it.t,px,ly);
      if(subs){x.font=F(fs-1,500);x.fillStyle=css('--muted');wrap(x,it.sub,px,ly+fs+3,pw,lh)}
      x.strokeStyle=css(it.col==='--ink'?'--muted':it.col);x.lineWidth=1;x.beginPath();x.moveTo(px-4,ly+fs*.6);x.lineTo(tx+(it.ring?s/2:4.5),ty);x.stroke()});
    if(hov){x.strokeStyle=css('--ink');x.lineWidth=2;const s=Math.max(7,G.cell*1.8);x.strokeRect(G.pz(hov.z)-s/2,G.pn(hov.n)-s/2,s,s)}
    return false});
  const pick=e=>{if(!G)return;const p=ptr(c,e),b=G.box;const z=Math.round((p.x-b.x0)/G.cell-.5),n=Math.round((b.y0+b.h-p.y)/G.cell-.5);
    if(z<1||z>G.zMax||n<0||n>G.nMax)return;const m=X.chartMode(z,n);if(!m)return;hov={z,n};show(z,n,m);L.kick()};
  c.addEventListener('pointermove',pick);c.addEventListener('pointerdown',pick);
  function show(z,n,m){const e=X.nuclide(z+n,z);rN.v.innerHTML=X.isoHTML(e.A,e.Z,e.s)+' '+e.label;rR.v.textContent=X.num(n/z,2);const inf=X.info(z,n);
    rM.v.textContent=U.modeName[m]+(m!=='S'&&inf&&inf[1]?', half-life '+X.sup(inf[1]):'')}
  function paint(){if(!hov){hov=DEF();show(hov.z,hov.n,X.chartMode(hov.z,hov.n))}L.kick()}
  paint();return{root}};
})();
