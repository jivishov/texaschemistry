/* ===== Lesson 9.3 simulations: pH and the hydrogen-ion concentration.
   U2.phScale        a vertical pH scale from 0 to 14 with [H₃O⁺] beside it and sourced samples (U2.U9.SAMPLES). One solution:
                     drag the slider or choose a sample. Compare two: a bracket shows how many times one solution's [H₃O⁺] is
                     the other's. [H₃O⁺] is shown with as many significant figures as the pH has decimal places.
   U2.indicatorTray  nine solutions of known pH in test tubes, colored by one of four indicators (CRC color-change ranges).
   U2.dilutionLadder Honors: 0.10 M HCl diluted tenfold at a time. Bars give the pH with water's own ions counted; a dashed mark
                     gives −log C alone, which wrongly passes 7.
   All at 25 °C. Indicator colors are drawn approximations of the named colors. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,ptr}=U2;const U9=U2.U9;
const NB=' ';
const dec=v=>{const s=String(v);const i=s.indexOf('.');return i<0?0:s.length-i-1};
/* [H₃O⁺] from a pH typed with d decimal places: d significant figures (at least 1) */
const hText=(pH,d)=>U9.sci(Math.pow(10,-pH),Math.max(1,d))+NB+'M';
const ohText=(pH,d)=>U9.sci(Math.pow(10,pH-14),Math.max(1,d))+NB+'M';
const cls=pH=>Math.abs(pH-7)<1e-9?'neutral':pH<7?'acidic':'basic';
const fmt=(v,d)=>v.toFixed(d);
/* the scale's colors: red through a neutral grey to blue; not an indicator's colors */
function scaleCol(t){const a=[201,55,44],m=[150,150,150],b=[45,92,190];const mix=(p,q,u)=>p.map((v,i)=>Math.round(v+(q[i]-v)*u));
  const c=t<.5?mix(a,m,t*2):mix(m,b,(t-.5)*2);return`rgb(${c})`}

/* ---------- U2.phScale ---------- */
U2.phScale=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim','u9tall');
  const S=U9.SAMPLES;let mode=o.mode==='compare'?1:0,A={pH:+(o.ph||7),d:2,s:S.findIndex(x=>x.k==='water')},B={pH:5.6,d:1,s:S.findIndex(x=>x.k==='rain')};
  const ctl=el('div','ctl');const ms=seg(['One solution','Compare two'],i=>{mode=i;sync();paint()},mode);ms.setAttribute('aria-label','Choose a mode');ctl.append(grp('Mode',ms));root.append(ctl);
  const mk=(lab,P)=>{const r=el('div','ctl');const sel=el('select');sel.setAttribute('aria-label',lab+': choose a sample');
      sel.append(new Option('(slider)',''));S.forEach((s,i)=>sel.append(new Option(s.name+', pH '+(s.approx?'about ':'')+U9.pht(s),String(i))));
      const sl=el('input');sl.type='range';sl.min='0';sl.max='14';sl.step='0.1';sl.setAttribute('aria-label',lab+': pH');
      sl.oninput=()=>{P.pH=+sl.value;P.d=1;P.s=-1;sel.value='';paint()};sel.onchange=()=>{if(sel.value==='')return;const s=S[+sel.value];P.s=+sel.value;P.pH=s.pH;P.d=s.approx?0:dec(s.pH);sl.value=String(s.pH);paint()};
      r.append(grp(lab,sel),sl);r.sel=sel;r.sl=sl;return r};
  const ca=mk('Solution A',A),cb=mk('Solution B',B);root.append(ca,cb);
  const{c}=shell(root,+o.aspect||.95,'A vertical pH scale from 0 at the top to 14 at the bottom, colored from red through grey to blue. The hydrogen-ion concentration is written beside each whole pH. Samples are marked on the right. A pointer marks the chosen pH; in compare mode a bracket joins two pointers and gives the ratio of their hydronium concentrations.');
  const rP=ro('pH',''),rH=ro('[H₃O⁺]',''),rO=ro('[OH⁻]',''),rC=ro('At 25 °C','');const rs=el('div','ros');rs.append(rP,rH,rO,rC);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  function sync(){cb.hidden=!mode;ca.querySelector('.lab').textContent=mode?'Solution A':'Solution'}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const sc=Math.max(.8,Math.min(1.3,w/560)),top=h*.07,bot=h*.96,y=p=>top+(bot-top)*p/14;
    const bx=w*.25,bw=Math.max(16,w*.05);
    for(let i=0;i<60;i++){x.fillStyle=scaleCol(i/59);x.fillRect(bx,top+(bot-top)*i/60,bw,(bot-top)/60+1)}
    x.strokeStyle=css('--ink');x.lineWidth=1;x.strokeRect(bx,top,bw,bot-top);
    x.font=F(11*sc,600,'--mono');x.textBaseline='middle';
    for(let p=0;p<=14;p++){const yy=y(p);x.strokeStyle=css('--ink');x.beginPath();x.moveTo(bx-4,yy);x.lineTo(bx,yy);x.stroke();
      x.fillStyle=css('--ink');x.textAlign='right';x.fillText(String(p),bx-7,yy);
      x.fillStyle=css('--muted');x.fillText((p===0?'1':'10'+U9.sup(-p)),bx-30*sc,yy)}
    x.fillStyle=css('--muted');x.font=F(10*sc,700,'--display');x.textAlign='center';x.textBaseline='alphabetic';
    x.fillText('[H₃O⁺], M',bx-44*sc,top-14*sc);
    /* samples, spread so the labels do not overlap */
    const lx=bx+bw+w*.08,fs=10.5*sc;x.font=F(fs,600);
    const its=S.map((s,i)=>({at:y(s.pH),sz:fs*1.25,i}));U2.spread(its,top,bot,1);
    its.forEach(it=>{const s=S[it.i],on=it.i===A.s||(mode&&it.i===B.s);x.strokeStyle=on?css('--ink'):css('--line');x.lineWidth=on?1.5:1;
      x.beginPath();x.moveTo(bx+bw,it.at);x.lineTo(lx-6,it.c);x.stroke();
      x.fillStyle=on?css('--ink'):css('--muted');x.font=F(fs,on?700:500);x.textAlign='left';x.textBaseline='middle';
      x.fillText(s.name+'  '+(s.approx?'≈ ':'')+U9.pht(s),lx,it.c)});
    /* pointers */
    const ptrDraw=(P,lab,col)=>{const yy=y(P.pH);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2.5;x.beginPath();x.moveTo(bx-2,yy);x.lineTo(bx+bw+2,yy);x.stroke();
      x.beginPath();x.moveTo(bx+bw+3,yy);x.lineTo(bx+bw+12,yy-6);x.lineTo(bx+bw+12,yy+6);x.closePath();x.fill();
      x.font=F(12*sc,800,'--display');x.textAlign='right';x.textBaseline='middle';x.fillText(lab,bx-70*sc,yy)};
    ptrDraw(A,mode?'A':'▶',css('--accent'));if(mode)ptrDraw(B,'B',css('--warm'));
    if(mode&&Math.abs(A.pH-B.pH)>0.05){const ya=y(A.pH),yb=y(B.pH),xx=bx-88*sc;x.strokeStyle=css('--ink');x.lineWidth=1.2;
      x.beginPath();x.moveTo(xx+6,ya);x.lineTo(xx,ya);x.lineTo(xx,yb);x.lineTo(xx+6,yb);x.stroke()}
    return false});
  /* a tap on the scale moves the nearest pointer there */
  c.addEventListener('pointerdown',e=>{const{x:px,y:py}=ptr(c,e),h=c.clientHeight,w=c.clientWidth;if(px>w*.6)return;const top=h*.07,bot=h*.96;
    const v=Math.max(0,Math.min(14,Math.round(140*(py-top)/(bot-top))/10));const P=mode&&Math.abs(v-B.pH)<Math.abs(v-A.pH)?B:A;
    P.pH=v;P.d=1;P.s=-1;(P===A?ca:cb).sel.value='';(P===A?ca:cb).sl.value=String(v);paint()});
  function paint(){const d=Math.max(1,A.d);rP.v.textContent=fmt(A.pH,Math.max(A.d,1))+(mode?' and '+fmt(B.pH,Math.max(B.d,1)):'');
    rH.v.textContent=hText(A.pH,A.d)+(mode?' and '+hText(B.pH,B.d):'');rO.v.textContent=ohText(A.pH,A.d)+(mode?' and '+ohText(B.pH,B.d):'');
    rC.v.textContent=cls(A.pH)+(mode?' and '+cls(B.pH):'');
    let t='';const sA=S[A.s];
    if(mode){const dp=A.pH-B.pH,lo=dp>0?'B':'A',hi=dp>0?'A':'B',n=Math.pow(10,Math.abs(dp));
      t=Math.abs(dp)<0.05?'The two pH values are the same, so the two [H₃O⁺] are the same. ':`Solution ${lo} has the lower pH, so it has the higher [H₃O⁺]: ${n>=1000?U9.sci(n,2):n>=10?Math.round(n).toLocaleString('en-US'):n.toFixed(1)} times that of solution ${hi} (10 to the power ${Math.abs(dp).toFixed(1)}). `}
    else if(sA)t=`${sA.name}: pH ${sA.approx?'about ':''}${U9.pht(sA)}${sA.note&&!sA.t?' ('+sA.note+')':''}. Source: ${U9.SRC[sA.src]}${sA.approx?', a position read from a chart':''}. `;
    note.textContent=t+'Each step of 1 on the pH scale is a factor of 10 in [H₃O⁺]. At 25 °C, [H₃O⁺] × [OH⁻] = 1.0 × 10⁻¹⁴, so as one rises the other falls. [H₃O⁺] is shown with as many significant figures as the pH has decimal places.';
    ca.sl.value=String(A.pH);cb.sl.value=String(B.pH);L.kick()}
  ca.sel.value=String(A.s);cb.sel.value=String(B.s);sync();paint();return{root}};

/* ---------- U2.indicatorTray ---------- */
const TRAY=['hcl01','vinegar','acidrain','rain','water','ocean','mom','ammonia','naoh01'];
const SHORT={hcl01:'HCl',vinegar:'vinegar',acidrain:'acid rain',rain:'rain',water:'water',ocean:'ocean',mom:'Mg(OH)₂',ammonia:'ammonia',naoh01:'NaOH'};
U2.indicatorTray=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  const IND=U9.INDICATORS,T=TRAY.map(k=>U9.SAMPLES.find(s=>s.k===k));let ki=Math.max(0,IND.findIndex(i=>i.k===o.start)),sel=4;
  const ctl=el('div','ctl');const s=seg(IND.map(i=>i.name),i=>{ki=i;paint()},ki);s.setAttribute('aria-label','Choose an indicator');s.classList.add('u9wrap');ctl.append(grp('Indicator',s));root.append(ctl);
  const asp=+o.aspect||.5;let curAr=asp;const{cv,c}=shell(root,asp,'Nine test tubes in a rack, each holding a solution of known pH, from hydrochloric acid on the left to sodium hydroxide on the right. Each tube is colored by the chosen indicator. Tap a tube to read its pH and color.');
  const rR=ro('Changes color',''),rS=ro('Tube',''),rK=ro('Color here','');const rs=el('div','ros');rs.append(rR,rS,rK);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const geo=w=>{const n=T.length,pad=w*.04,gap=(w-2*pad)/n;return{pad,gap,tw:Math.min(34,gap*.55)}};
  const L=loop(c,()=>{const{x,w,h}=fit(c);const ar=w<480?Math.max(asp,.62):asp;if(ar!==curAr){curAr=ar;cv.style.aspectRatio=String(1/ar)}x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);const I=IND[ki],{pad,gap,tw}=geo(w);
    const sc=Math.max(.7,Math.min(1.2,w/560)),top=h*.12,bot=h*.68;
    x.fillStyle=css('--line');x.fillRect(pad*.5,h*.46,w-pad,6);
    T.forEach((t,i)=>{const cx=pad+gap*(i+.5),col=U9.indColor(I,t.pH),on=i===sel;
      x.fillStyle='rgba(160,190,215,.18)';x.beginPath();x.moveTo(cx-tw/2,top+(bot-top)*.25);x.lineTo(cx-tw/2,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(cx+tw/2,top+(bot-top)*.25);x.closePath();x.fill();
      x.fillStyle=col.rgba;x.fill();
      x.strokeStyle=on?css('--ink'):css('--muted');x.lineWidth=on?2.2:1.2;x.beginPath();x.moveTo(cx-tw/2,top);x.lineTo(cx-tw/2,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(cx+tw/2,top);x.stroke();
      x.fillStyle=on?css('--ink'):css('--muted');x.textAlign='center';x.textBaseline='alphabetic';
      x.font=F(Math.min(11.5*sc,gap*.2),on?700:600);x.fillText(SHORT[t.k],cx,bot+16*sc);
      x.font=F(Math.min(11*sc,gap*.2),600,'--mono');x.fillText((t.approx?'≈':'')+(t.calc?t.pH.toFixed(2):t.pH),cx,bot+31*sc)});
    /* the indicator's range on a pH strip under the rack */
    const sy=h*.9,sx0=pad,sx1=w-pad,X=p=>sx0+(sx1-sx0)*p/14;
    for(let i=0;i<=140;i++){const p=i/10;x.fillStyle=U9.indColor(I,p).rgba.replace(/[\d.]+\)$/,'1)');if(I.k==='php'&&p<I.lo)x.fillStyle=css('--paper');x.fillRect(X(p),sy-7,(sx1-sx0)/140+1,14)}
    x.strokeStyle=css('--line');x.strokeRect(sx0,sy-7,sx1-sx0,14);
    x.fillStyle=css('--ink');x.font=F(10*sc,600,'--mono');x.textAlign='center';[0,2,4,6,8,10,12,14].forEach(p=>x.fillText(String(p),X(p),sy+19));
    x.strokeStyle=css('--ink');x.lineWidth=1.5;[I.lo,I.hi].forEach(p=>{x.beginPath();x.moveTo(X(p),sy-11);x.lineTo(X(p),sy+9);x.stroke()});
    return false});
  c.addEventListener('pointerdown',e=>{const{x:px}=ptr(c,e),{pad,gap}=geo(c.clientWidth);const i=Math.floor((px-pad)/gap);if(i>=0&&i<T.length){sel=i;paint()}});
  function paint(){const I=IND[ki],t=T[sel],col=U9.indColor(I,t.pH);
    rR.v.textContent=`pH ${I.lo.toFixed(1)} to ${I.hi.toFixed(1)}, ${I.from} to ${I.to}`;rS.v.textContent=`${t.name}, pH ${t.approx?'about ':''}${U9.pht(t)}`;rK.v.textContent=col.word;
    const same=T.filter(u=>U9.indColor(I,u.pH).word===I.from).length,same2=T.filter(u=>U9.indColor(I,u.pH).word===I.to).length;
    note.textContent=`${I.name} is ${I.from} below about pH ${I.lo.toFixed(1)} and ${I.to} above about pH ${I.hi.toFixed(1)} (CRC Handbook). So ${same} of these tubes look ${I.from} and ${same2} look ${I.to}${T.length-same-same2?`; ${T.length-same-same2===1?'1 is':(T.length-same-same2)+' are'} inside the range, an in-between color`:''}: one indicator only tells you on which side of its range a solution lies. Colors are drawn approximations.`;L.kick()}
  paint();return{root}};

/* ---------- U2.dilutionLadder (Honors) ---------- */
U2.dilutionLadder=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  const N=9;let k=0;
  const ctl=el('div','ctl');const go=btn('Dilute tenfold','btn primary'),back=btn('Start over');ctl.append(go,back);root.append(ctl);
  go.onclick=()=>{if(k<N-1){k++;paint()}};back.onclick=()=>{k=0;paint()};
  const{c}=shell(root,+o.aspect||.55,'A bar chart. Each bar is one tenfold dilution of 0.10 molar hydrochloric acid, from 0.10 M on the left to one billionth of a molar on the right. Bar height is the pH counting water\'s own ions; a dashed mark shows the pH from the acid alone. A line marks pH 7.');
  const rC=ro('HCl concentration',''),rN=ro('pH from −log C',''),rW=ro('pH with water’s ions','');const rs=el('div','ros');rs.append(rC,rN,rW);root.append(rs);
  const note=el('p','simnote','');root.append(note);
  const C=i=>0.10*Math.pow(10,-i);
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const sc=Math.max(.75,Math.min(1.2,w/560)),l=w*.1,r=w*.97,t=h*.07,b=h*.8,Y=p=>b-(b-t)*p/10,gw=(r-l)/N;
    x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(10*sc,600,'--mono');x.fillStyle=css('--muted');x.textAlign='right';x.textBaseline='middle';
    for(let p=0;p<=10;p+=2){x.beginPath();x.moveTo(l,Y(p));x.lineTo(r,Y(p));x.stroke();x.fillText(String(p),l-6,Y(p))}
    x.save();x.translate(l-30*sc,(t+b)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText('pH',0,0);x.restore();
    x.strokeStyle=css('--ink');x.setLineDash([2,3]);x.beginPath();x.moveTo(l,Y(7));x.lineTo(r,Y(7));x.stroke();x.setLineDash([]);
    x.fillStyle=css('--ink');x.textAlign='left';x.textBaseline='bottom';x.fillText('7, neutral at 25 °C',l+4,Y(7)-2);
    for(let i=0;i<=k;i++){const cx=l+gw*(i+.5),pw=U9.pHof(U9.strongWithWater(C(i))),pn=-Math.log10(C(i));
      x.fillStyle=i===k?css('--accent'):css('--accent-soft');x.strokeStyle=css('--accent');x.fillRect(cx-gw*.3,Y(pw),gw*.6,b-Y(pw));x.strokeRect(cx-gw*.3,Y(pw),gw*.6,b-Y(pw));
      x.strokeStyle=css('--bad');x.lineWidth=2;x.setLineDash([4,3]);x.beginPath();x.moveTo(cx-gw*.4,Y(pn));x.lineTo(cx+gw*.4,Y(pn));x.stroke();x.setLineDash([]);x.lineWidth=1}
    x.fillStyle=css('--muted');x.font=F(Math.min(10*sc,gw*.22),600,'--mono');x.textAlign='center';x.textBaseline='top';
    for(let i=0;i<N;i++)x.fillText('10'+U9.sup(-(i+1)),l+gw*(i+.5),b+6);
    x.font=F(10*sc,700,'--display');x.fillText('HCl concentration, M',(l+r)/2,b+22*sc);
    return false});
  function paint(){const cc=C(k),pw=U9.pHof(U9.strongWithWater(cc)),pn=-Math.log10(cc);
    rC.v.textContent=U9.sci(cc,2)+NB+'M';rN.v.textContent=pn.toFixed(2);rW.v.textContent=pw.toFixed(2);go.disabled=k>=N-1;
    note.textContent=(pn>7?'The dashed mark has passed 7, which would make a dilute acid basic. It cannot be right: water\'s own ions add about 1.0 × 10⁻⁷ M of H₃O⁺, so the pH only creeps toward 7. ':Math.abs(pn-pw)>=.005?'Now water\'s own ions matter, and the two values part. ':pn>5?'Water\'s own ions are about to matter: one more dilution and the two values part. ':'Each tenfold dilution raises the pH by 1. ')+
      'Calculated for pure water at 25 °C. Real water open to the air already has a pH near 5.7 from dissolved carbon dioxide, so a real dilution levels off there first. Bars: pH with water\'s ions; dashes: −log C alone.';L.kick()}
  paint();return{root}};
})();
