/* ===== Lesson 9.5 simulations: neutralization and titration.
   U2.saltMaker   any of five acids with any of seven bases (hydroxides, ammonia, two carbonates): the balanced equation with
                  states, the salt's formula and name, what the products are, and the net ionic equation with its spectator
                  ions (shown for the acids that give one H⁺). From U2.U9.neutralize; states by Unit 8's solubility rules.
   U2.neutralMix  particles: twelve H₃O⁺ and twelve Cl⁻ stand for hydrochloric acid. Each press adds two Na⁺ and two OH⁻; each
                  OH⁻ meets an H₃O⁺ and the pair becomes two water molecules. Na⁺ and Cl⁻ stay: spectators.
   U2.titrate     25.00 mL of acid, 0.100 M NaOH from a buret, an indicator, and the pH curve as it is measured. The pH is
                  solved exactly (U2.U9.titrationPH), which reproduces OpenStax Table 14.2 for the two known acids. For the
                  unknown acid the pH, the plotted points and the calculated curve stay hidden until the indicator has
                  changed color: any one pH with its volume gives the concentration without a titration. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED}=U2;const U9=U2.U9;
const NB=' ';

/* ---------- U2.saltMaker ---------- */
U2.saltMaker=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  const AK=U9.MIX_ACIDS,BK=Object.keys(U9.MIX_BASES);let a=Math.max(0,AK.indexOf(o.acid||'HCl')),b=Math.max(0,BK.indexOf(o.base||'NaOH'));
  const r1=el('div','ctl'),sa=seg(AK.map(k=>U9.ACIDS[k].f),i=>{a=i;paint()},a);sa.classList.add('u9wrap');sa.setAttribute('aria-label','Choose an acid');r1.append(grp('Acid',sa));
  const r2=el('div','ctl'),sb=seg(BK.map(k=>U9.MIX_BASES[k].f),i=>{b=i;paint()},b);sb.classList.add('u9wrap');sb.setAttribute('aria-label','Choose a base');r2.append(grp('Base',sb));root.append(r1,r2);
  const lab1=el('p','label','Balanced equation'),eq=el('p','u9eq','');root.append(lab1,eq);
  const rS=ro('Salt',''),rK=ro('Products',''),rX=ro('Spectator ions','');const rs=el('div','ros');rs.append(rS,rK,rX);root.append(rs);
  const lab2=el('p','label','Net ionic equation'),net=el('p','u9eq','');root.append(lab2,net);
  const note=el('p','simnote','');root.append(note);
  const all=[];AK.forEach(x=>BK.forEach(y=>all.push(U9.neutralize(x,y))));
  U9.hold(rS,all.map(r=>r.salt+', '+r.saltName));U9.hold(rK,all.map(r=>r.kind));U9.hold(rX,all.map(r=>r.spect.join(', ')||'none'));
  function paint(){const R=U9.neutralize(AK[a],BK[b]),B=R.base,A=R.acid;
    eq.textContent=R.eq;rS.v.textContent=R.salt+', '+R.saltName;rK.v.textContent=R.kind;
    rX.v.textContent=R.net?(R.spect.join(', ')||'none'):'not shown';
    net.textContent=R.net||'Shown here only for acids that give one H⁺ (HCl, HNO₃, CH₃COOH).';
    const bits=[];if(B.note)bits.push(B.f+' is '+B.note+'.');
    if(R.saltState==='s')bits.push(R.salt+' is written (s): by Unit 8\'s solubility rules it does not dissolve.');
    if(B.k==='nh3')bits.push('Ammonia takes the H⁺ itself and becomes NH₄⁺, so no water molecule forms in the molecular equation. This is an acid-base reaction, but not one that forms water.');
    if(AK[a]==='CH3COOH')bits.push('Acetic acid is weak, so the net ionic equation keeps it as a molecule.');
    if(AK[a]==='H3PO4')bits.push(['nh3','hco3'].includes(B.k)?'Phosphoric acid gives its three H⁺ one at a time. The equation is written for all three, but in water a weak base such as this one takes the third H⁺ only partly: HPO₄²⁻ gives it up very reluctantly (Ka 4.2 × 10⁻¹³, OpenStax).':'Phosphoric acid is weak and gives its three H⁺ one at a time; with enough base, all three react, as the equation shows.');
    if(A.firstOnly)bits.push('Sulfuric acid gives both of its H⁺ to a base, although only the first is given up completely in water alone.');
    if(R.co2)bits.push('The carbonic acid formed breaks down into water and carbon dioxide gas, which bubbles out.');
    note.textContent=bits.join(' ')+' The salt is named cation first, then anion, as in Unit 4.'}
  paint();return{root}};

/* ---------- U2.neutralMix ---------- */
U2.neutralMix=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  const N0=12,STEP=2,MAX=20;let P=[],waters=[],added=0,formed=0;
  const ctl=el('div','ctl');const add=btn('Add 2 OH⁻ (as NaOH)','btn primary'),rst=btn('Start over');ctl.append(add,rst);root.append(ctl);
  const{c}=shell(root,+o.aspect||.6,'A beaker of hydrochloric acid drawn as twelve hydronium ions and twelve chloride ions. Each press drops in two sodium ions and two hydroxide ions; each hydroxide ion moves to a hydronium ion and the pair turns into two water molecules, which fade into the water. Sodium and chloride ions stay where they are.');
  const rH=ro('H₃O⁺ left',''),rO=ro('OH⁻ left',''),rW=ro('Water formed',''),rC=ro('Solution','');const rs=el('div','ros');rs.append(rH,rO,rW,rC);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  let seed=5;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  const slots=[];for(let i=0;i<6;i++)for(let j=0;j<10;j++)slots.push([(j+.5+(rnd()-.5)*.6)/10,(i+.5+(rnd()-.5)*.6)/6,false]);
  const free=()=>{const f=slots.filter(s=>!s[2]);const s=f[Math.floor(rnd()*f.length)];s[2]=true;return s};
  function reset(){slots.forEach(s=>s[2]=false);seed=5;P=[];waters=[];added=0;formed=0;
    for(let i=0;i<N0;i++){const s=free();P.push({k:'h3o',u:s[0],v:s[1],s});const t=free();P.push({k:'cl',u:t[0],v:t[1],s:t})}paint()}
  add.onclick=()=>{if(added>=MAX)return;added+=STEP;
    for(let i=0;i<STEP;i++){const s=free();P.push({k:'na',u:s[0],v:-.15,tu:s[0],tv:s[1],t:0,s});
      const h=P.find(p=>p.k==='h3o'&&!p.taken);
      if(h){h.taken=true;P.push({k:'oh',u:.3+.4*rnd(),v:-.15,tu:h.u,tv:h.v,t:0,pair:h})}
      else{const t=free();P.push({k:'oh',u:t[0],v:-.15,tu:t[0],tv:t[1],t:0,s:t})}}
    if(REDUCED)P.forEach(p=>{if(p.tu!=null)p.t=1});L.run=true;paint()};
  rst.onclick=reset;
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const bx=w*.1,bw=w*.8,by=h*.12,bh=h*.82,X=u=>bx+bw*(.04+.92*u),Y=v=>by+bh*(.08+.88*v),r=Math.max(5,Math.min(10,bw/44));
    x.fillStyle='rgba(120,180,230,.18)';x.fillRect(bx,by+bh*.04,bw,bh*.96);x.strokeStyle=css('--ink');x.lineWidth=1.6;
    x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    let busy=false;
    P.forEach(p=>{if(p.tu!=null&&p.t<1){p.t=Math.min(1,p.t+dt/0.9);busy=true}});
    /* a pair that has met becomes two water molecules */
    let met=false;P=P.filter(p=>{if(p.k==='oh'&&p.pair&&p.t>=1){p.pair.s[2]=false;waters.push({u:p.tu,v:p.tv,age:0});formed+=2;p.pair.gone=true;met=true;return false}return true});P=P.filter(p=>!p.gone);if(met)paint(true);
    waters.forEach(wt=>{wt.age+=dt;});waters=waters.filter(wt=>wt.age<(REDUCED?0:1.4));if(waters.length)busy=true;
    const pos=p=>{if(p.tu==null)return[X(p.u),Y(p.v)];const e=p.t<.5?2*p.t*p.t:1-Math.pow(-2*p.t+2,2)/2;return[X(p.u+(p.tu-p.u)*e),Y(p.v+(p.tv-p.v)*e)]};
    const dot=(cx,cy,col,sg,rr=r)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,rr,0,7);x.fill();x.fillStyle='#fff';x.font=F(rr*1.4,800,'--mono');x.textAlign='center';x.textBaseline='middle';x.fillText(sg,cx,cy+.5)};
    P.forEach(p=>{const[px,py]=pos(p);if(p.k==='h3o')dot(px,py,'#e5484d','+');else if(p.k==='cl')dot(px,py,'#2fb35a','−',r*1.15);else if(p.k==='na')dot(px,py,'#9a5ae6','+',r*.9);else dot(px,py,'#2f6fd1','−')});
    waters.forEach(wt=>{const a=Math.max(0,1-wt.age/1.4),cx=X(wt.u),cy=Y(wt.v);x.globalAlpha=a;
      [[-r*.9,0],[r*.9,0]].forEach(([dx,dy])=>{x.fillStyle='#e5484d';x.beginPath();x.arc(cx+dx,cy+dy,r*.55,0,7);x.fill();x.fillStyle='#f2f4f3';x.strokeStyle='#7d8a86';x.lineWidth=.8;
        [[-.45,.5],[.45,.5]].forEach(([hx,hy])=>{x.beginPath();x.arc(cx+dx+hx*r,cy+dy+hy*r,r*.3,0,7);x.fill();x.stroke()})});
      x.fillStyle=css('--ink');x.font=F(r*1.2,700,'--mono');x.textAlign='center';x.fillText('2H₂O',cx,cy-r*1.4);x.globalAlpha=1});
    if(!busy&&L)paint(true);
    return busy});
  function paint(quiet){const H=P.filter(p=>p.k==='h3o').length,O=P.filter(p=>p.k==='oh'&&!p.pair).length;
    rH.v.textContent=String(H);rO.v.textContent=String(O);rW.v.textContent=String(formed);rC.v.textContent=H>O?'acidic':H===O?'neutral':'basic';
    add.disabled=added>=MAX;
    note.textContent=`Added: ${added} OH⁻ and ${added} Na⁺. Each OH⁻ takes an H⁺ from an H₃O⁺: H₃O⁺ + OH⁻ → 2H₂O. The ${P.filter(p=>p.k==='cl').length} Cl⁻ and ${P.filter(p=>p.k==='na').length} Na⁺ ions are spectators: they are in the solution before and after. `+
      (H===0&&O===0?'Every H₃O⁺ has reacted and no OH⁻ is left over: this is the equivalence point. What remains is salt water, NaCl(aq). ':'')+
      'Twelve H₃O⁺ stand for a vast number; real hydrochloric acid also holds a few OH⁻ from water itself.';
    if(!quiet)L.kick()}
  reset();return{root}};

/* ---------- U2.titrate ---------- */
const SAMP=[{k:'hcl',name:'0.100 M HCl',acid:'HCl',C:0.100},{k:'ac',name:'0.100 M acetic acid',acid:'CH3COOH',C:0.100},{k:'unk',name:'HCl, unknown',acid:'HCl',C:U9.TITRATION.unknownHCl,unk:true}];
const IND3=['php','btb','mo'].map(k=>U9.INDICATORS.find(i=>i.k===k));
U2.titrate=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim','u9tall');
  const T=U9.TITRATION;let ks=Math.max(0,SAMP.findIndex(s=>s.k===o.start)),ki=0,v=0,pts=[],curve=false,seen=false;/* v in 0.01 mL */
  /* The unknown's pH is not shown before its end point. At the start, 10 to the power −pH is the concentration itself (pH 1.07
     is 0.085 M, inside the answer's tolerance, and lesson 9.3 teaches that step); later, a pH with the volume added gives it
     by arithmetic; and the calculated curve shows where the jump is. So the readout, the points and that curve wait until the
     indicator has left its acid color once (seen), and then stay shown until Start over or another flask. */
  const hidden=()=>!!SAMP[ks].unk&&!seen;
  const r1=el('div','ctl');const s1=seg(SAMP.map(s=>s.name),i=>{ks=i;reset()},ks);s1.classList.add('u9wrap');s1.setAttribute('aria-label','Choose the acid in the flask');
  const s2=seg(IND3.map(i=>i.name),i=>{ki=i;paint()},ki);s2.classList.add('u9wrap');s2.setAttribute('aria-label','Choose an indicator');r1.append(grp('In the flask, 25.00 mL',s1),grp('Indicator',s2));root.append(r1);
  const r2=el('div','ctl');const b5=btn('+5.00 mL','btn primary'),b1=btn('+1.00 mL'),b01=btn('+0.10 mL'),bc=btn('Show the calculated curve'),br=btn('Start over');
  r2.append(grp('Add 0.100 M NaOH',b5,b1,b01),bc,br);root.append(r2);
  const addv=d=>{v=Math.min(5000,v+d);pts.push([v/100,ph()]);paint()};b5.onclick=()=>addv(500);b1.onclick=()=>addv(100);b01.onclick=()=>addv(10);
  bc.onclick=()=>{curve=!curve;bc.textContent=curve?'Hide the calculated curve':'Show the calculated curve';paint()};br.onclick=()=>reset();
  const{c}=shell(root,+o.aspect||.62,'On the left, a buret marked from 0 to 50 milliliters drips sodium hydroxide into a flask of acid colored by the chosen indicator. On the right, a graph of pH against the volume of sodium hydroxide added, with a point for every addition. For the acid of unknown concentration, the pH and the points are shown only after the indicator has changed color.');
  const rV=ro('NaOH added',''),rP=ro('pH',''),rK=ro('Flask','');const rs=el('div','ros');rs.append(rV,rP,rK);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const ph=(vol=v/100)=>{const S=SAMP[ks];return U9.titrationPH(S.acid,S.C,T.Va,T.Cb,vol)};
  function reset(){v=0;seen=false;pts=[[0,ph(0)]];paint()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const sc=Math.max(.7,Math.min(1.25,w/600)),I=IND3[ki],p=ph();
    /* buret */
    const bx=w*.11,bw=Math.max(12,w*.03),bt=h*.06,bb=h*.5,Yb=m=>bt+(bb-bt)*m/50;
    x.fillStyle='rgba(120,180,230,.3)';x.fillRect(bx,Yb(v/100),bw,bb-Yb(v/100));x.strokeStyle=css('--ink');x.lineWidth=1.3;x.strokeRect(bx,bt,bw,bb-bt);
    x.font=F(9*sc,600,'--mono');x.fillStyle=css('--muted');x.textAlign='right';x.textBaseline='middle';
    for(let m=0;m<=50;m+=10){x.beginPath();x.moveTo(bx,Yb(m));x.lineTo(bx+bw*.45,Yb(m));x.stroke();x.fillText(String(m),bx-4,Yb(m))}
    x.beginPath();x.moveTo(bx+bw*.35,bb);x.lineTo(bx+bw*.35,bb+h*.06);x.lineTo(bx+bw*.65,bb+h*.06);x.lineTo(bx+bw*.65,bb);x.stroke();
    /* flask */
    const fx=bx+bw/2,fy=h*.66,fw=w*.11,fh=h*.28,col=U9.indColor(I,p);
    const flask=()=>{x.beginPath();x.moveTo(fx-fw*.18,fy);x.lineTo(fx-fw*.18,fy+fh*.25);x.lineTo(fx-fw,fy+fh);x.lineTo(fx+fw,fy+fh);x.lineTo(fx+fw*.18,fy+fh*.25);x.lineTo(fx+fw*.18,fy);};
    x.save();flask();x.clip();x.fillStyle='rgba(160,190,215,.2)';x.fillRect(fx-fw,fy+fh*.45,2*fw,fh);x.fillStyle=col.rgba;x.fillRect(fx-fw,fy+fh*.45,2*fw,fh);x.restore();
    flask();x.strokeStyle=css('--ink');x.lineWidth=1.5;x.stroke();
    /* graph */
    const gl=w*.32,gr=w*.97,gt=h*.06,gb=h*.84,GX=m=>gl+(gr-gl)*m/50,GY=q=>gb-(gb-gt)*q/14;
    x.strokeStyle=css('--line');x.lineWidth=1;x.fillStyle=css('--muted');x.font=F(10*sc,600,'--mono');
    for(let q=0;q<=14;q+=2){x.beginPath();x.moveTo(gl,GY(q));x.lineTo(gr,GY(q));x.stroke();x.textAlign='right';x.fillText(String(q),gl-5,GY(q))}
    x.textAlign='center';x.textBaseline='top';for(let m=0;m<=50;m+=10)x.fillText(String(m),GX(m),gb+5);
    x.font=F(10*sc,700,'--display');x.fillText('NaOH added, mL',(gl+gr)/2,gb+19*sc);x.save();x.translate(gl-27*sc,(gt+gb)/2);x.rotate(-Math.PI/2);x.fillText('pH',0,0);x.restore();
    /* the indicator's range as a band */
    x.fillStyle=css('--warm-soft');x.globalAlpha=.7;x.fillRect(gl,GY(I.hi),gr-gl,GY(I.lo)-GY(I.hi));x.globalAlpha=1;
    x.fillStyle=css('--warm');x.textAlign='right';x.textBaseline='bottom';x.font=F(9.5*sc,700,'--display');x.fillText(I.name+' changes here',gr-4,GY(I.hi)-1);
    if(hidden()){/* no point and no curve yet: say why the graph is empty, between the grid lines at pH 0 and 2, under every indicator's band */
      x.fillStyle=css('--muted');x.textAlign='center';x.textBaseline='middle';x.font=F(10.5*sc,700,'--display');
      ['The pH of the unknown stays hidden','until the indicator changes color.'].forEach((t,i)=>x.fillText(t,(gl+gr)/2,GY(1.5-i),gr-gl-12));return false}
    if(curve){x.strokeStyle=css('--muted');x.lineWidth=1.2;x.beginPath();for(let m=0;m<=50;m+=.05){const q=ph(m);m===0?x.moveTo(GX(m),GY(q)):x.lineTo(GX(m),GY(q))}x.stroke()}
    x.fillStyle=css('--accent');pts.forEach(([m,q])=>{x.beginPath();x.arc(GX(m),GY(q),3.2*sc,0,7);x.fill()});
    return false});
  function paint(){const S=SAMP[ks],I=IND3[ki],p=ph(),col=U9.indColor(I,p),Veq=S.C*T.Va/T.Cb;
    if(S.unk&&col.t>0)seen=true;const hide=hidden();
    rV.v.textContent=(v/100).toFixed(2)+NB+'mL';rP.v.textContent=hide?'not shown yet':p.toFixed(2);rK.v.textContent=col.word;
    [b5,b1,b01].forEach(b=>b.disabled=v>=5000);bc.disabled=hide;
    let t=S.unk?'The flask holds 25.00 mL of hydrochloric acid of unknown concentration. '+
        (hide?'Its pH and the curve stay hidden until the indicator changes color, so the color is your only signal. Add base until the indicator changes for good, then use the volume: '
          :'The indicator has changed color, so the pH and the points you measured are now shown. Use the volume at the first lasting color change: ')+
        'moles of NaOH = 0.100 M × V; at the end point, moles of HCl are the same; divide by 0.02500 L. ':
      `At the equivalence point, ${Veq.toFixed(2)} mL, the moles of NaOH added equal the moles of acid that were in the flask. `;
    if(!S.unk&&S.acid==='CH3COOH')t+='The pH there is 8.72, not 7: the acetate ion left in the flask is a weak base. ';
    if(!S.unk&&S.acid==='HCl')t+='The pH there is 7.00. ';
    t+=`The end point is where the indicator changes color; ${I.name.toLowerCase()} changes between pH ${I.lo.toFixed(1)} and ${I.hi.toFixed(1)} (CRC). Near the equivalence point, add 0.10 mL at a time.`;
    note.textContent=t+' Calculated at 25 °C.';L.kick()}
  reset();return{root}};
})();
