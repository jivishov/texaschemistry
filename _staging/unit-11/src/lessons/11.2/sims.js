/* ===== Lesson 11.2 simulations: alpha, beta and gamma decay.
   U2.fieldBend    a beam from a radioactive source passes between charged plates: alpha bends a little toward the negative
                   plate, beta bends a lot toward the positive plate and fans out, gamma goes straight (OpenStax 21.3, Fig. 21.6)
   U2.rayShield    alpha, beta or gamma radiation meets paper, thin aluminum or lead; what gets through (EPA and NRC, Radiation
                   Basics). Counts are a sketch of "none, most, some", not measurements.
   U2.decayEq      choose a parent nuclide and a kind of decay: the nucleus before and after, the balanced nuclear equation and
                   its two sums, and whether that nuclide really decays that way (IAEA)
   U2.decaySeries  uranium-238 to lead-206 in 14 steps on a piece of the chart of nuclides, protons across and neutrons up
   All four are 2D drawings. Numbers come from U2.U11, U2.NUCDATA and U2.nuc. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F}=U2;
const U=U2.U11,X=U2.nuc,NB=' ',RED=!!U2.REDUCED;
const RCOL={alpha:'--gold',beta:'--neg',gamma:'--accent'};

/* stacked nuclide symbol on a canvas: A over Z, right-aligned, left of the symbol */
function isoC(x,A,Z,s,px,py,fs,col){x.fillStyle=css(col||'--ink');x.textBaseline='alphabetic';x.font=F(fs,700);const sw=x.measureText(s).width;
  x.font=F(fs*.55,600);const nw=Math.max(x.measureText(String(A)).width,x.measureText(String(Z)).width);const tot=nw+2+sw,l=px-tot/2;
  x.textAlign='right';x.fillText(String(A),l+nw,py-fs*.42);x.fillText(String(Z),l+nw,py+fs*.12);x.textAlign='left';x.font=F(fs,700);x.fillText(s,l+nw+2,py+fs*.12);return tot}

/* ---------- U2.fieldBend ---------- */
/* d: how far a beam bends, toward the top (negative) plate when positive. Alpha small, beta large and spread, gamma none.
   The sizes are a sketch of direction and order only; the note says so. */
U2.fieldBend=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let on=1,show=3;
  const ctl=el('div','ctl');ctl.append(grp('Field',seg(['Off','On'],i=>{on=i;paint()},1)),grp('Show',seg(['Alpha','Beta','Gamma','All three'],i=>{show=i;paint()},3)));root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A lead block with a narrow opening sends radiation to the right, between two charged plates: negative on top, positive below, and on to a screen. With the field on, the alpha beam bends a little toward the negative plate, the beta beam bends much more toward the positive plate and spreads out, and the gamma beam goes straight.');
  const rC=ro('Charge',''),rB=ro('In the field',''),rT=ro('So it must be','');const rs=el('div','ros');rs.append(rC,rB,rT);root.append(rs);
  const TX={alpha:['+2','bends a little toward the negative plate','positive and heavy'],beta:['−1','bends a lot toward the positive plate','negative and light'],gamma:['0','goes straight','uncharged']};
  [0,1,2].forEach(i=>{const r=[rC,rB,rT][i];r.hold&&r.hold(['+2, −1 and 0','alpha a little up, beta a lot down, gamma straight',...Object.values(TX).map(t=>t[i])])});
  const note=el('p','simnote','');root.append(note);
  const KIND=['alpha','beta','gamma'];let parts=[],tAcc=0;
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const y0=h*.5,a=w*.27,b=w*.6,sx=w*.9,H=h*.12;
    /* path: y at position px for bend d */
    const yAt=(px,d)=>{if(!on||px<=a)return y0;if(px<=b){const u=(px-a)/(b-a);return y0-d*H*u*u}return y0-d*H-2*d*H*(px-b)/(b-a)};
    /* plates */
    x.fillStyle=css('--neg');x.fillRect(a,h*.12,b-a,6*s);x.fillStyle=css('--pos');x.fillRect(a,h*.88-6*s,b-a,6*s);
    if(!on){x.fillStyle=css('--line');x.fillRect(a,h*.12,b-a,6*s);x.fillRect(a,h*.88-6*s,b-a,6*s)}
    x.font=F(14*s,700);x.textAlign='center';x.textBaseline='bottom';x.fillStyle=css(on?'--ink':'--muted');
    for(let i=0;i<5;i++){const px=a+(i+.5)*(b-a)/5;x.textBaseline='bottom';x.fillText(on?'−':'',px,h*.12-2);x.textBaseline='top';x.fillText(on?'+':'',px,h*.88+2)}
    x.font=F(11*s,600);x.fillStyle=css('--muted');x.textAlign='left';x.textBaseline='bottom';x.fillText(on?'negative plate':'plates not charged',b+8,h*.12+6*s);x.textBaseline='top';x.fillText(on?'positive plate':'',b+8,h*.88-6*s);
    /* source: a lead block with a slit */
    x.fillStyle=css('--neu');x.fillRect(w*.05,y0-h*.16,w*.08,h*.32);x.fillStyle=css('--sunk');x.fillRect(w*.09,y0-3*s,w*.04,6*s);
    x.fillStyle=css('--pos');x.beginPath();x.arc(w*.085,y0,5*s,0,7);x.fill();
    x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='center';x.textBaseline='top';x.fillText('radioactive source',w*.09,y0+h*.16+4);x.fillText('in a lead block',w*.09,y0+h*.16+18*s);
    /* screen */
    x.strokeStyle=css('--ink');x.lineWidth=3*s;x.beginPath();x.moveTo(sx,h*.1);x.lineTo(sx,h*.9);x.stroke();x.fillStyle=css('--muted');x.textAlign='center';x.textBaseline='top';x.fillText('screen',sx,h*.9+3);
    const want=k=>show===3||KIND[show]===k;
    const bend={alpha:[.17,.17],beta:[-1.15,-.62],gamma:[0,0]};
    /* faint beam paths */
    KIND.forEach(k=>{if(!want(k))return;const[d1,d2]=bend[k];x.strokeStyle=css(RCOL[k]);x.globalAlpha=.28;x.lineWidth=k==='beta'?1:2*s;
      const ds=k==='beta'?[d1,(d1+d2)/2,d2]:[d1];ds.forEach(d=>{x.beginPath();for(let px=w*.13;px<=sx;px+=4){const py=yAt(px,d);px===w*.13?x.moveTo(px,py):x.lineTo(px,py)}x.stroke()});x.globalAlpha=1;
      /* where it lands */
      x.fillStyle=css(RCOL[k]);const ya=yAt(sx,d1),yb=yAt(sx,d2);x.fillRect(sx-5*s,Math.min(ya,yb)-3*s,10*s,Math.abs(yb-ya)+6*s);
      x.font=F(12*s,700);x.textAlign='left';x.textBaseline='middle';x.fillText(k==='alpha'?'α':k==='beta'?'β':'γ',sx+9*s,(ya+yb)/2+(k==='gamma'&&want('alpha')&&on?6*s:0)+(k==='alpha'&&!on?-12*s:0)+(k==='beta'&&!on?12*s:0))});
    /* moving particles */
    if(!RED){tAcc+=dt;while(tAcc>.09){tAcc-=.09;const k=KIND[Math.floor(Math.random()*3)];if(want(k)){const[d1,d2]=bend[k];parts.push({k,px:w*.13,d:d1+(d2-d1)*Math.random()})}}
      parts.forEach(p=>{p.px+=dt*w*(p.k==='gamma'?.9:p.k==='beta'?.7:.35)});parts=parts.filter(p=>p.px<sx&&want(p.k));
      parts.forEach(p=>{const py=yAt(p.px,p.d);x.fillStyle=css(RCOL[p.k]);x.beginPath();x.arc(p.px,py,(p.k==='alpha'?4:p.k==='beta'?2.6:2.2)*s,0,7);x.fill()})}
    return !RED});
  function paint(){parts=[];const k=show<3?KIND[show]:null;
    rC.v.textContent=k?TX[k][0]:'+2, −1 and 0';rB.v.textContent=!on?'no field: every beam goes straight':k?TX[k][1]:'alpha a little up, beta a lot down, gamma straight';rT.v.textContent=!on?'(turn the field on)':k?TX[k][2]:'three different kinds of radiation';
    note.textContent='Opposite charges attract. Alpha particles bend toward the negative plate, so they are positive; they bend only a little because they are heavy. Beta particles bend the other way, much more, and leave the nucleus at many speeds, so the beam spreads. Gamma rays do not bend: they have no charge (OpenStax 21.3). The sizes of the bends are a sketch.';L.kick()}
  paint();return{root}};

/* ---------- U2.rayShield ---------- */
/* fraction of a stream that gets past each shield: a sketch of the EPA and NRC descriptions ("stopped", "most", "some") */
const PASS={alpha:[1,0,0,0],beta:[1,.8,0,0],gamma:[1,1,.97,.3]};
const SHIELDS=['No shield','Paper','Thin aluminum','Lead, a few inches'];
const SAY={alpha:['all of it, over this short gap of air','none: a sheet of paper stops it','none','none'],
  beta:['all of it','most of it','none: thin metal stops it','none'],
  gamma:['all of it','almost all of it','almost all of it','some: lead reduces it but does not stop all of it']};
U2.rayShield=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');let k=0,sh=1;const K=['alpha','beta','gamma'];
  const ctl=el('div','ctl');ctl.append(grp('Radiation',seg(['Alpha','Beta','Gamma'],i=>{k=i;paint()},0)),grp('Shield',seg(SHIELDS,i=>{sh=i;paint()},1)));root.append(ctl);
  const{c}=shell(root,+o.aspect||.42,'A radioactive source on the left sends one kind of radiation toward a detector on the right. A shield can be placed between them: paper, thin aluminum, or a thick lead block. Dots show the radiation stopping at the shield or getting through, and a bar on the detector shows how much arrives.');
  const rW=ro('What it is',''),rS=ro('What stops it',''),rG=ro('Gets through this shield','');const rs=el('div','ros');rs.append(rW,rS,rG);root.append(rs);
  rW.hold&&rW.hold(K.map(q=>U.RAYS[q].what));rS.hold&&rS.hold(K.map(q=>U.RAYS[q].stop));rG.hold&&rG.hold([].concat(...Object.values(SAY)));
  const note=el('p','simnote','');root.append(note);
  let parts=[],tAcc=0,meter=0;
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620));
    const y0=h*.48,src=w*.1,shx=w*.52,det=w*.86,q=K[k],col=css(RCOL[q]);
    x.fillStyle=css('--neu');x.fillRect(src-w*.05,y0-h*.18,w*.06,h*.36);x.fillStyle=css('--pos');x.beginPath();x.arc(src-w*.02,y0,5*s,0,7);x.fill();
    x.fillStyle=css('--muted');x.font=F(11*s,600);x.textAlign='center';x.textBaseline='top';x.fillText('source',src-w*.02,y0+h*.18+4);
    /* shield */
    const tw=[0,2*s,6*s,w*.08][sh];if(sh){x.fillStyle=css(sh===1?'--paper':sh===2?'--line':'--neu');x.strokeStyle=css('--ink');x.lineWidth=1;x.fillRect(shx-tw/2,h*.12,tw,h*.72);x.strokeRect(shx-tw/2,h*.12,tw,h*.72);
      x.fillStyle=css('--muted');x.fillText(SHIELDS[sh].toLowerCase(),shx,h*.86)}
    /* detector */
    x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.fillRect(det,y0-h*.2,w*.08,h*.4);x.strokeRect(det,y0-h*.2,w*.08,h*.4);
    const target=PASS[q][sh];meter+=(target-meter)*Math.min(1,dt*3||1);const mh=h*.36*meter;x.fillStyle=col;x.fillRect(det+w*.02,y0+h*.18-mh,w*.04,mh);
    x.fillStyle=css('--muted');x.textAlign='center';x.fillText('detector',det+w*.04,y0+h*.2+4);
    if(!RED){tAcc+=dt;while(tAcc>.05){tAcc-=.05;parts.push({px:src+4,py:y0+(Math.random()-.5)*h*.1,pass:Math.random()<target,stop:shx-tw/2-2-Math.random()*(q==='gamma'?0:3)})}
      parts.forEach(p=>{p.px+=dt*w*(q==='gamma'?.8:q==='beta'?.6:.3);if(!p.pass&&sh&&p.px>=p.stop){p.px=p.stop;p.dead=(p.dead||0)+dt}});parts=parts.filter(p=>p.px<det&&(p.dead||0)<.25);
      parts.forEach(p=>{x.globalAlpha=p.dead?Math.max(0,1-p.dead*4):1;x.fillStyle=col;x.beginPath();x.arc(p.px,p.py,(q==='alpha'?4:q==='beta'?2.6:2.2)*s,0,7);x.fill()});x.globalAlpha=1}
    else{x.strokeStyle=col;x.lineWidth=2*s;U2.arrow(x,src+6,y0,sh&&target===0?shx-tw/2-4:det-4,y0,8)}
    return !RED||Math.abs(meter-target)>.01});
  function paint(){parts=[];const q=K[k],R=U.RAYS[q];rW.v.textContent=R.what;rS.v.textContent=R.stop;rG.v.textContent=SAY[q][sh];
    note.textContent=(q==='alpha'?'Alpha particles also stop within a few inches of air, so the detector here sits close to the source. ':'')+'Outside the body: '+R.inside+'. What gets through is a sketch of the EPA and NRC descriptions, not a measurement.';L.kick()}
  paint();return{root}};

/* ---------- U2.decayEq ---------- */
/* parents and their real main mode (IAEA); Tc-99m gives off its extra energy as a gamma ray */
const PARENTS=[['uranium-238',238,92,'','a'],['radium-226',226,88,'','a'],['radon-222',222,86,'','a'],['polonium-210',210,84,'','a'],['americium-241',241,95,'','a'],
  ['carbon-14',14,6,'','b'],['iodine-131',131,53,'','b'],['strontium-90',90,38,'','b'],['cobalt-60',60,27,'','b'],['technetium-99m',99,43,'m','g'],
  ['fluorine-18',18,9,'','p'],['iodine-125',125,53,'','ec']];
const MNAME={a:'alpha decay',b:'beta decay',g:'gamma emission',p:'positron emission',ec:'electron capture'};
U2.decayEq=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');
  const honors=o.honors!=null;const ML=honors?['a','b','g','p','ec']:['a','b','g'];
  const list=PARENTS.filter(p=>honors||!['p','ec'].includes(p[4]));let pi=Math.max(0,list.findIndex(p=>p[0]===(o.parent||'uranium-238'))),mi=0;
  const ps=seg(list.map(p=>p[0].replace(/-(\d+m?)$/,'-$1')),i=>{pi=i;paint()},pi);ps.classList.add('u11wrap');
  const ctl=el('div','ctl');ctl.append(grp('Parent nuclide',ps),grp('Decay',seg(ML.map(m=>MNAME[m]),i=>{mi=i;paint()},0)));root.append(ctl);
  const{c}=shell(root,+o.aspect||.38,'The parent nucleus on the left, an arrow, and on the right the daughter nucleus with the particle or gamma ray that leaves. Protons are red and neutrons grey.');
  const eq=el('div','u11eq');root.append(eq);
  const tb=el('table','u11tbl');root.append(tb);
  const rR=ro('Does it really decay this way? (IAEA)','');const rs=el('div','ros');rs.append(rR);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  let cur=null;
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);if(!cur)return false;const s=Math.max(.75,Math.min(1.2,w/620));
    const{P,D,m}=cur,R=Math.min(h*.36,w*.13);
    U.nucleus(x,w*.17,h*.46,P.Z,P.A-P.Z,R);isoC(x,P.A,P.Z,X.el(P.Z).s+(cur.mm||''),w*.17,h*.46+R+22*s,15*s);
    x.strokeStyle=css('--muted');x.fillStyle=css('--muted');x.lineWidth=2;U2.arrow(x,w*.33,h*.46,w*.45,h*.46,9);
    if(m==='ec'){x.fillStyle=css('--neg');x.beginPath();x.arc(w*.39,h*.28,5*s,0,7);x.fill();x.font=F(12*s,700);x.textAlign='center';x.textBaseline='bottom';x.fillText('e⁻ in',w*.39,h*.28-7*s)}
    U.nucleus(x,w*.6,h*.46,D.Z,D.A-D.Z,R);isoC(x,D.A,D.Z,X.el(D.Z).s,w*.6,h*.46+R+22*s,15*s);
    /* what leaves */
    const ex=w*.86,ey=h*.3;
    if(m==='a'){U.nucleus(x,ex,ey,2,2,13*s);isoC(x,4,2,'He',ex,ey+34*s,13*s,'--gold')}
    else if(m==='b'||m==='p'){x.fillStyle=css(m==='b'?'--neg':'--pos');x.beginPath();x.arc(ex,ey,6*s,0,7);x.fill();isoC(x,0,m==='b'?'−1':'+1','e',ex,ey+30*s,13*s,m==='b'?'--neg':'--pos')}
    else if(m==='g'){x.strokeStyle=css('--accent');x.lineWidth=2*s;x.beginPath();for(let i=0;i<=40;i++){const px=ex-26*s+i*1.3*s,py=ey+Math.sin(i*.9)*5*s;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
      x.fillStyle=css('--accent');x.font=F(15*s,700);x.textAlign='center';x.textBaseline='top';x.fillText('γ',ex,ey+16*s)}
    if(m!=='ec'){x.strokeStyle=css('--muted');x.fillStyle=css('--muted');x.lineWidth=1.5;U2.arrow(x,w*.6+R*.8,h*.46-R*.5,ex-20*s,ey+4*s,7)}
    return false});
  function paint(){const p=list[pi],m=ML[mi],P={A:p[1],Z:p[2]};const d=X.decay(P.A,P.Z,m),D={A:d.A,Z:d.Z};cur={P,D,m,mm:p[3]};
    const lhs=[P],rhs=[D];
    if(m==='a')rhs.push('alpha');if(m==='b')rhs.push('beta');if(m==='p')rhs.push('positron');if(m==='g')rhs.push('gamma');if(m==='ec')lhs.push('electron');
    const sym=(A,Z,mm)=>X.isoHTML(A,String(Z).replace('-','−'),X.el(Z).s)+(mm?'<sup style="font-size:.6em">m</sup>':'');
    const term=t=>typeof t==='string'?X.termHTML(t):sym(t.A,t.Z,t===P&&p[3]?'m':'');
    eq.innerHTML=lhs.map(term).join(' + ')+NB+'→ '+rhs.map(term).join(' + ');
    const sA=X.sums(lhs),sB=X.sums(rhs);const parts=side=>side.map(t=>typeof t==='string'?X.PART[t]:t);
    const show=(side,f)=>parts(side).map(t=>String(t[f]).replace('-','−')).join(' + ');
    tb.innerHTML=`<thead><tr><th></th><th>Left side</th><th>Right side</th><th></th></tr></thead><tbody><tr><td>Mass numbers</td><td>${show(lhs,'A')} = ${sA.A}</td><td>${show(rhs,'A')} = ${sB.A}</td><td>${sA.A===sB.A?'equal':'not equal'}</td></tr><tr><td>Atomic numbers</td><td>${show(lhs,'Z')} = ${String(sA.Z).replace('-','−')}</td><td>${show(rhs,'Z')} = ${String(sB.Z).replace('-','−')}</td><td>${sA.Z===sB.Z?'equal':'not equal'}</td></tr></tbody>`;
    const real=p[4];const nm=p[0],dn=X.label(D.A,D.Z);
    rR.v.textContent=real===m?`Yes: ${nm} decays by ${MNAME[m]}, to ${m==='g'?'technetium-99':dn}.`:`No: ${nm} decays mainly by ${MNAME[real]}. This equation balances, but it is not how this nuclide mainly decays.`;
    note.textContent=m==='a'?'Alpha decay: the nucleus loses 2 protons and 2 neutrons. The mass number drops by 4 and the atomic number by 2, so the element changes.':
      m==='b'?'Beta decay: a neutron becomes a proton and the electron leaves. The mass number stays the same and the atomic number rises by 1.':
      m==='g'?'Gamma emission: the nucleus gives off extra energy as a gamma ray. Neither number changes, so the nuclide stays the same element and isotope.':
      m==='p'?'Positron emission: a proton becomes a neutron and a positron leaves. The mass number stays the same and the atomic number drops by 1.':
      'Electron capture: the nucleus pulls in one of its atom’s inner electrons, and a proton becomes a neutron. The electron is on the left side of the equation.';
    L.kick()}
  paint();return{root}};

/* ---------- U2.decaySeries ---------- */
U2.decaySeries=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u11sim');const S=U.SERIES,last=S.length-1;let k=0;
  const bB=btn('Back'),bN=btn('Next step','btn primary'),bR=btn('Start over');bB.onclick=()=>{if(k>0){k--;paint()}};bN.onclick=()=>{if(k<last){k++;paint()}};bR.onclick=()=>{k=0;paint()};
  const ctl=el('div','ctl');ctl.append(grp('Step',bB,bN,bR));root.append(ctl);
  const{cv,c}=shell(root,+o.aspect||.6,'A piece of the chart of nuclides, protons across from 80 to 93 and neutrons up from 122 to 147. The path from uranium-238 to lead-206 is drawn step by step: each alpha decay moves 2 squares left and 2 down, each beta decay 1 square right and 1 down.');
  const eq=el('div','u11eq');root.append(eq);
  const rN=ro('Nuclide',''),rM=ro('Decays by',''),rC=ro('So far','');const rs=el('div','ros');rs.append(rN,rM,rC);root.append(rs);
  rM.hold&&rM.hold(S.map(r=>(r[3]==='a'?'alpha':'beta')+', half-life '+r[4]).concat(['stable: the series ends']));
  const note=el('p','simnote','Each square is one nuclide. Gold arrows are alpha decays and blue arrows beta decays. The half-lives along the way run from 163 microseconds to 4.47 billion years (IAEA).');root.append(note);
  const Z0=80,Z1=93,N0=122,N1=147;
  /* on a narrow screen the chart takes the whole width, the box grows taller, and the label sits in the chart's empty corner */
  const AR=()=>String(cv.clientWidth<480?1/1.1:1/(+o.aspect||.6));
  let ar=null;const L=loop(c,()=>{const want=AR();if(ar!==want){ar=want;cv.style.aspectRatio=want;return true}
    const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const s=Math.max(.75,Math.min(1.2,w/620)),nar=w<480;
    const cell=Math.min(((nar?w:w*.62)-44)/(Z1-Z0+1),(h-40)/(N1-N0+1)),x0=36,yb=h-26;const pz=z=>x0+(z-Z0+.5)*cell,pn=n=>yb-(n-N0+.5)*cell;
    x.fillStyle=css('--paper');x.fillRect(x0,yb-(N1-N0+1)*cell,(Z1-Z0+1)*cell,(N1-N0+1)*cell);
    for(let z=Z0;z<=Z1;z++)for(let n=N0;n<=N1;n++){const m=X.chartMode(z,n);if(!m)continue;x.fillStyle=css(U.MODECOL[m]||'--line');x.globalAlpha=m==='S'?.9:.16;const q=cell*.86;x.fillRect(pz(z)-q/2,pn(n)-q/2,q,q)}x.globalAlpha=1;
    x.fillStyle=css('--muted');x.font=F(10.5*s,600);x.textAlign='center';x.textBaseline='top';for(let z=Z0;z<=Z1;z+=2)x.fillText(z,pz(z),yb+3);
    x.textAlign='right';x.textBaseline='middle';for(let n=N0;n<=N1;n+=5)x.fillText(n,x0-4,pn(n));
    x.textAlign='center';x.textBaseline='bottom';x.fillText('protons, Z →',x0+(Z1-Z0+1)*cell/2,h-1);
    x.save();x.translate(10,yb-(N1-N0+1)*cell/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText('neutrons, N →',0,0);x.restore();
    /* the path so far */
    for(let i=0;i<k;i++){const[A,Z,,m]=S[i],[A2,Z2]=S[i+1];x.strokeStyle=x.fillStyle=css(m==='a'?'--gold':'--neg');x.lineWidth=2.2*s;
      const ax=pz(Z),ay=pn(A-Z),bx=pz(Z2),by=pn(A2-Z2),dx=bx-ax,dy=by-ay,L2=Math.hypot(dx,dy),r=cell*.32;U2.arrow(x,ax+dx/L2*r,ay+dy/L2*r,bx-dx/L2*r,by-dy/L2*r,Math.max(5,cell*.35))}
    S.forEach((r,i)=>{if(i>k)return;const[A,Z]=r;x.strokeStyle=css(i===k?'--ink':'--muted');x.lineWidth=i===k?2.5:1;const q=cell*(i===k?1.15:.9);x.strokeRect(pz(Z)-q/2,pn(A-Z)-q/2,q,q)});
    /* the current nuclide, large, on the right */
    const[A,Z,mm,m,hl]=S[k];const cx=nar?pz(82.5):w*.81,cy=nar?pn(143.5):h*.3,s2=nar?.62:1;isoC(x,A,Z,X.el(Z).s+(mm||''),cx,cy,30*s*s2);
    x.fillStyle=css('--ink');x.font=F(14*s*s2,700);x.textAlign='center';x.textBaseline='top';x.fillText(X.label(A,Z,mm),cx,cy+18*s*s2);
    x.fillStyle=css('--muted');x.font=F(12*s*s2,600);x.fillText(k===last?'after all 14 decays':'after '+k+' of 14 decays',cx,cy+38*s*s2);
    x.fillStyle=css(m==='a'?'--gold':m==='b'?'--neg':'--ink');x.font=F(13*s*s2,700);x.fillText(m==='a'?'next: alpha decay':m==='b'?'next: beta decay':'stable: the end',cx,cy+58*s*s2);
    return false});
  function paint(){const r=S[k],[A,Z,mm,m,hl]=r;let na=0,nb=0;for(let i=0;i<k;i++){if(S[i][3]==='a')na++;else nb++}
    rN.v.innerHTML=X.isoHTML(A,Z,X.el(Z).s+(mm||''))+' '+X.label(A,Z,mm);rM.v.textContent=m?(m==='a'?'alpha':'beta')+', half-life '+hl:'stable: the series ends';
    rC.v.textContent=na+' alpha and '+nb+' beta decays';
    if(m){const d=X.decay(A,Z,m);eq.innerHTML=X.isoHTML(A,Z,X.el(Z).s+(mm||''))+NB+'→ '+X.isoHTML(d.A,d.Z,X.el(d.Z).s)+' + '+X.termHTML(m==='a'?'alpha':'beta')}
    else eq.innerHTML='Lead-206: 82 protons and 124 neutrons, stable.';
    bB.disabled=k===0;bN.disabled=k===last;L.kick()}
  paint();return{root}};
})();
