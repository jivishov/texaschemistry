/* ===== Lesson 9.1 simulations: what makes an acid or a base.
   U2.protonPass  one proton passes from a donor to an acceptor, in five reactions: HCl and water, ammonia and water,
                  hydrogen chloride and ammonia gases, acetic acid and water, water and water. Labels name the Brønsted-Lowry
                  acid and base before the transfer and the conjugates after it; a readout says what the Arrhenius definition
                  can say about the same reaction. "Pass it back" runs the reverse step, so the conjugates act as acid and base.
   A 2D sketch: one pair of particles, not a solution. Shapes are schematic (bond angles are not to scale). ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED}=U2;
const COL={H:'#f2f4f3',O:'#e5484d',N:'#3d6fd6',Cl:'#2fb35a',C:'#5b6470'};
const RAD={H:8,O:14,N:14,Cl:17,C:13};
/* species: atoms {e,x,y} in px at scale 1, with the transferable H marked mv (donors) and the docking point site (acceptors).
   +x points toward the partner on the right; donors sit on the left. */
const SP={
  HCl:{f:'HCl',atoms:[{e:'Cl',x:0,y:0},{e:'H',x:24,y:0,mv:1}]},
  'Cl-':{f:'Cl⁻',z:'−',atoms:[{e:'Cl',x:0,y:0}]},
  H2Oa:{f:'H₂O',atoms:[{e:'O',x:0,y:0},{e:'H',x:11,y:-13},{e:'H',x:11,y:13}],site:[-22,0]},
  'H3O+':{f:'H₃O⁺',z:'+',atoms:[{e:'O',x:0,y:0},{e:'H',x:11,y:-13},{e:'H',x:11,y:13},{e:'H',x:-22,y:0,mv:1}]},
  H2Od:{f:'H₂O',atoms:[{e:'O',x:0,y:0},{e:'H',x:-9,y:15},{e:'H',x:22,y:0,mv:1}]},
  'OH-':{f:'OH⁻',z:'−',atoms:[{e:'O',x:0,y:0},{e:'H',x:-9,y:15}],site:[22,0]},
  NH3:{f:'NH₃',atoms:[{e:'N',x:0,y:0},{e:'H',x:10,y:-15},{e:'H',x:10,y:15},{e:'H',x:19,y:1}],site:[-22,0]},
  'NH4+':{f:'NH₄⁺',z:'+',atoms:[{e:'N',x:0,y:0},{e:'H',x:10,y:-15},{e:'H',x:10,y:15},{e:'H',x:19,y:1},{e:'H',x:-22,y:0,mv:1}]},
  AcOH:{f:'CH₃COOH',atoms:[{e:'C',x:-40,y:-4,lab:'CH₃',r:15},{e:'C',x:-14,y:0},{e:'O',x:-6,y:-22},{e:'O',x:8,y:10},{e:'H',x:28,y:10,mv:1}]},
  'AcO-':{f:'C₂H₃O₂⁻',z:'−',atoms:[{e:'C',x:-40,y:-4,lab:'CH₃',r:15},{e:'C',x:-14,y:0},{e:'O',x:-6,y:-22},{e:'O',x:8,y:10}],site:[28,10]}};
/* the reactions: donor and acceptor before; their conjugates after */
const RX=[
  {k:'hcl',name:'HCl + water',eq:'HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)',d:'HCl',a:'H2Oa',cb:'Cl-',ca:'H3O+',
   pairs:'HCl/Cl⁻ · H₂O/H₃O⁺',ar:'HCl: an acid',
   arr:'By Arrhenius, HCl is an acid: in water it forms H₃O⁺.',
   ext:'In water, almost every HCl molecule gives its H⁺ to a water molecule, so the single arrow is used.',
   rev:'In water this reverse step hardly happens: HCl is a strong acid, so Cl⁻ almost never takes the H⁺ back (Lesson 9.4).'},
  {k:'nh3',name:'Ammonia + water',eq:'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)',d:'H2Od',a:'NH3',cb:'OH-',ca:'NH4+',
   pairs:'H₂O/OH⁻ · NH₃/NH₄⁺',ar:'NH₃: a base, but how?',
   arr:'By Arrhenius, ammonia counts as a base because its solution contains OH⁻, but that definition cannot say where the OH⁻ comes from: NH₃ has none of its own.',
   ext:'Only a small fraction of the NH₃ molecules take an H⁺ at any moment: about 1.3% at 0.10 M (calculated).'},
  {k:'gas',name:'HCl + NH₃ gases',eq:'HCl(g) + NH₃(g) → NH₄Cl(s)',d:'HCl',a:'NH3',cb:'Cl-',ca:'NH4+',
   pairs:'HCl/Cl⁻ · NH₃/NH₄⁺',ar:'does not apply',
   arr:'The Arrhenius definitions do not apply: there is no water.',
   ext:'The ions NH₄⁺ and Cl⁻ pack into a solid, the white cloud of ammonium chloride. A teacher demonstration in a fume hood only.',
   rev:'At room temperature this reverse step hardly happens; it is shown only to name the conjugates.'},
  {k:'acetic',name:'Acetic acid + water',eq:'CH₃COOH(aq) + H₂O(l) ⇌ H₃O⁺(aq) + C₂H₃O₂⁻(aq)',d:'AcOH',a:'H2Oa',cb:'AcO-',ca:'H3O+',
   pairs:'CH₃COOH/C₂H₃O₂⁻ · H₂O/H₃O⁺',ar:'CH₃COOH: an acid',
   arr:'By Arrhenius, acetic acid is an acid: in water it forms some H₃O⁺.',
   ext:'Only the H on the O atom is given. In 0.10 M acetic acid only about 1.3% of the molecules have given it at any moment (OpenStax).'},
  {k:'water',name:'Water + water',eq:'H₂O(l) + H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq)',d:'H2Od',a:'H2Oa',cb:'OH-',ca:'H3O+',
   pairs:'H₂O/OH⁻ · H₂O/H₃O⁺',ar:'neither',
   arr:'By Arrhenius, water is neither: it forms equal amounts of H₃O⁺ and OH⁻.',
   ext:'At 25 °C only about two water molecules in a billion are ionized at any moment (OpenStax).'}];

function drawSp(x,sp,cx,cy,s,skipMv,label,role,roleCol){
  const atoms=sp.atoms.filter(a=>!(skipMv&&a.mv));
  /* bonds: every atom to the nearest heavier neighbour */
  x.strokeStyle=css('--muted');x.lineWidth=2.2*s;
  atoms.forEach((a,i)=>{if(a.e==='H'||a.lab){/* H or a CH₃ group bonds to its nearest other atom */
      let best=null,bd=1e9;atoms.forEach((b,j)=>{if(j===i||b.e==='H')return;const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<bd){bd=d;best=b}});
      if(best){x.beginPath();x.moveTo(cx+a.x*s,cy+a.y*s);x.lineTo(cx+best.x*s,cy+best.y*s);x.stroke()}}
    else if(a.e==='O'&&sp.atoms.some(b=>b.e==='C'&&!b.lab)){const c=sp.atoms.find(b=>b.e==='C'&&!b.lab);x.beginPath();x.moveTo(cx+a.x*s,cy+a.y*s);x.lineTo(cx+c.x*s,cy+c.y*s);x.stroke()}});
  atoms.forEach(a=>{const r=(a.r||RAD[a.e])*s;x.fillStyle=COL[a.e];x.strokeStyle=a.e==='H'?'#7d8a86':'rgba(0,0,0,.35)';x.lineWidth=1.2;
    x.beginPath();x.arc(cx+a.x*s,cy+a.y*s,r,0,7);x.fill();x.stroke();
    x.fillStyle=a.e==='H'?'#2a3634':'#fff';x.font=F((a.lab?9.5:a.e==='H'?8.5:10.5)*s,700,'--display');x.textAlign='center';x.textBaseline='middle';
    x.fillText(a.lab||a.e,cx+a.x*s,cy+a.y*s+.5)});
  const xs=sp.atoms.map(a=>a.x),mid=(Math.min(...xs)+Math.max(...xs))/2;
  x.fillStyle=css('--ink');x.font=F(14*s,700,'--mono');x.textAlign='center';x.textBaseline='alphabetic';
  x.fillText(label,cx+mid*s,cy-40*s);
  if(role){x.fillStyle=roleCol;x.font=F(12.5*s,700,'--display');x.fillText(role,cx+mid*s,cy+48*s)}}

U2.protonPass=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  let k=Math.max(0,RX.findIndex(r=>r.k===o.start)),p=0,dir=0,last=0;
  const ctl=el('div','ctl');const s=seg(RX.map(r=>r.name),i=>{k=i;p=0;dir=0;last=0;paint()},k);s.setAttribute('aria-label','Choose a reaction');s.classList.add('u9wrap');
  const go=btn('Pass the proton','btn primary');ctl.append(grp('Reaction',s),go);root.append(ctl);
  const eqp=el('p','u9eq','');root.append(eqp);
  const{c}=shell(root,+o.aspect||.48,'Two particles side by side. The one on the left holds a hydrogen atom that it can give away as H plus; the one on the right can take it. Pressing the button moves the H plus across and relabels the particles as the conjugate base and the conjugate acid.');
  const rA=ro('H⁺ donor (acid)',''),rB=ro('H⁺ acceptor (base)',''),rP=ro('Conjugate pairs',''),rR=ro('Arrhenius','');
  const rs=el('div','ros');rs.append(rA,rB,rP,rR);root.append(rs);
  U2.U9.hold(rA,RX.flatMap(x=>[SP[x.d].f,SP[x.ca].f]));U2.U9.hold(rB,RX.flatMap(x=>[SP[x.a].f,SP[x.cb].f]));[[rP,'pairs'],[rR,'ar']].forEach(([r,f])=>U2.U9.hold(r,RX.map(x=>x[f])));
  const note=el('p','simnote','');root.append(note);
  go.onclick=()=>{if(dir)return;dir=p<.5?1:-1;last=dir;if(REDUCED){p=dir>0?1:0;dir=0;paint();return}L.run=true};
  const L=loop(c,dt=>{if(dir){p=Math.max(0,Math.min(1,p+dir*dt/1.4));if((dir>0&&p>=1)||(dir<0&&p<=0)){dir=0;L.run=false;paint()}}
    const{x,w,h}=fit(c),R=RX[k];x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const sc=Math.max(.75,Math.min(2,Math.min(w/400,h/190)));
    const dx=w*.3,ax=w*.7,cy=h*.52;const done=p>=.5;
    const D=SP[R.d],A=SP[R.a],CB=SP[R.cb],CA=SP[R.ca];
    const warm=css('--warm'),acc=css('--accent');
    /* left: donor, or its conjugate base; right: acceptor, or its conjugate acid */
    drawSp(x,done?CB:D,dx,cy,sc,true,done?CB.f:D.f,done?'conjugate base':'acid',warm);
    drawSp(x,done?CA:A,ax,cy,sc,true,done?CA.f:A.f,done?'conjugate acid':'base',acc);
    /* the moving H⁺: from the donor's H to the acceptor's docking point, along an arc */
    const hd=D.atoms.find(a=>a.mv),st=A.site;const x0=dx+hd.x*sc,y0=cy+hd.y*sc,x1=ax+st[0]*sc,y1=cy+st[1]*sc;
    const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;const hx=x0+(x1-x0)*e,hy=y0+(y1-y0)*e-Math.sin(Math.PI*e)*h*.22;
    if(p===0||p===1){const f=p===0,ax0=f?x0:x1,ay0=(f?y0:y1)-11*sc,ax1=f?x1:x0,ay1=(f?y1:y0)-11*sc,qx=(x0+x1)/2,qy=Math.min(y0,y1)-h*.34;
      x.strokeStyle=css('--muted');x.fillStyle=css('--muted');x.lineWidth=1.4;x.setLineDash([5,4]);
      x.beginPath();x.moveTo(ax0,ay0);x.quadraticCurveTo(qx,qy,ax1,ay1);x.stroke();x.setLineDash([]);
      /* the head follows the curve's last tangent */
      const tx=ax1-qx,ty=ay1-qy,tl=Math.hypot(tx,ty);U2.arrow(x,ax1-tx/tl*12,ay1-ty/tl*12,ax1,ay1,8);
      x.font=F(12*sc,700,'--mono');x.textAlign='center';x.fillText(f?'H⁺':'H⁺ back',qx,qy+h*.1)}
    x.fillStyle=COL.H;x.strokeStyle='#7d8a86';x.lineWidth=1.2;x.beginPath();x.arc(hx,hy,RAD.H*sc,0,7);x.fill();x.stroke();
    x.fillStyle='#2a3634';x.font=F(8.5*sc,700,'--display');x.textAlign='center';x.textBaseline='middle';x.fillText('H',hx,hy+.5);x.textBaseline='alphabetic';
    if(p>0&&p<1){x.fillStyle=css('--warm');x.font=F(12*sc,700,'--mono');x.textAlign='center';x.fillText('H⁺',hx,hy-14*sc)}
    if(dir===0&&p>0&&p<1)p=Math.round(p);
    return!!dir});
  function paint(){const R=RX[k],back=p>=.5;eqp.textContent=R.eq;go.textContent=back?'Pass it back':'Pass the proton';
    rA.v.textContent=back?SP[R.ca].f:SP[R.d].f;rB.v.textContent=back?SP[R.cb].f:SP[R.a].f;rP.v.textContent=R.pairs;rR.v.textContent=R.ar;
    const ca=SP[R.ca].f,cb=SP[R.cb].f,rv=R.rev?R.rev+' ':'';
    note.textContent=(back?'After the transfer, '+ca+' and '+cb+' are the conjugates. Press "Pass it back": in that step '+ca+' gives the H⁺ and '+cb+' takes it, so the conjugates act as an acid and a base. '+rv
      :last<0?'Passed back: '+ca+' gave the H⁺ and '+cb+' took it, so the conjugates acted as an acid and a base. '+rv:'')+R.arr+' '+R.ext+' One pair of particles is shown; a solution holds enormous numbers of them. Shapes are a sketch.';L.kick()}
  paint();return{root}};
U2.protonPass.RX=RX;
})();
