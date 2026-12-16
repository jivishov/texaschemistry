/* ===== Lesson 8.5 simulations: solubility rules and precipitates.
   U2.rulesTable  OpenStax Chemistry 2e, Table 4.1, row for row: pick a cation and an anion, and the table marks the row and
                  the exception that decide the compound, with U2.soln.ruleText's verdict
   U2.wellPlate   a 4 × 4 well plate: four cation solutions (nitrates) down, four anion solutions (sodium salts) across.
                  Its pairs avoid every solid and compound the missions ask about (AgCl, BaSO4, CaCO3, PbBr2, MgF2 and the rest)
                  Predict each well, then mix. The results follow Table 4.1 (U2.soln.precipitation), not measurements
   U2.agclForm    silver chloride forming from its ions, in 3D: four Ag+ and four Cl- come together into a small block
   U2.soapScum    soap in soft and in hard water, in 2D: Ca2+ and Mg2+ join the soap's stearate ions as a solid
   Ionic radii are Shannon's (U2.U8.RADII). The rules come only from U2.soln; this file restates none of them. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED}=U2;
const U8=U2.U8,S=U2.soln,NB=' ';
const sub=f=>f.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);

/* ---------- U2.rulesTable ----------
   The ion lists leave out pairs that the table would name but that do not form as simple ionic solids (silver and ammonium
   with hydroxide), by leaving hydroxide out of the picker; its row still shows in the table. */
const CATS=['Na+','K+','NH4+','Ag+','Mg2+','Ca2+','Ba2+','Zn2+','Pb2+'];
const ANS=['F-','Cl-','Br-','I-','NO3-','C2H3O2-','SO42-','CO32-','PO43-','S2-'];
const GROUP=['Soluble','Soluble','Soluble','Soluble','Soluble','Insoluble','Insoluble'];
const ROWIONS=['NH₄⁺; group 1 cations: Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺','Cl⁻, Br⁻, I⁻','F⁻','C₂H₃O₂⁻, HCO₃⁻, NO₃⁻, ClO₃⁻','SO₄²⁻','CO₃²⁻, CrO₄²⁻, PO₄³⁻, S²⁻','OH⁻'];
const ROWEX=['none','compounds with Ag⁺, Hg₂²⁺, and Pb²⁺','compounds with group 2 metal cations, Pb²⁺, and Fe³⁺','none',
  'compounds with Ag⁺, Ba²⁺, Ca²⁺, Hg₂²⁺, Pb²⁺ and Sr²⁺','compounds with group 1 cations and NH₄⁺','compounds with group 1 cations and Ba²⁺'];
U2.rulesTable=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8rules');
  let ci=Math.max(0,CATS.indexOf(o.cat||'Pb2+')),ai=Math.max(0,ANS.indexOf(o.an||'I-'));
  const mk=(list,i,lab)=>{const s=el('select');s.setAttribute('aria-label',lab);list.forEach((k,j)=>{const op=el('option');op.value=String(j);op.textContent=S.ionText(k);if(j===i)op.selected=true;s.append(op)});return s};
  const sC=mk(CATS,ci,'Cation'),sA=mk(ANS,ai,'Anion');const ctl=el('div','ctl');ctl.append(grp('Cation',sC),grp('Anion',sA));root.append(ctl);
  const rF=ro('Compound',''),rN=ro('Name',''),rV=ro('Table 4.1 says','');const rs=el('div','ros');rs.append(rF,rN,rV);root.append(rs);
  const why=el('p','u8why');why.setAttribute('role','status');root.append(why);
  const tbl=el('table','sum u8rt');tbl.innerHTML='<thead><tr><th></th><th>Contain these ions</th><th>Exceptions</th></tr></thead><tbody>'+
    ROWIONS.map((r,i)=>`<tr data-r="${i}"><td>${GROUP[i]}</td><td>${r}</td><td>${ROWEX[i]}</td></tr>`).join('')+'</tbody>';root.append(tbl);
  root.append(el('p','simnote','OpenStax Chemistry 2e, Table 4.1, row for row; the table has no title. The rows marked "Soluble" list ions whose compounds dissolve, the rows marked "Insoluble" ions whose compounds do not, each with its exceptions. A compound of NH₄⁺ or a group 1 cation dissolves whatever its anion, which the carbonate and hydroxide rows’ own exceptions agree with. “Insoluble” is a cutoff, not zero.'));
  function paint(){const c=CATS[ci],a=ANS[ai],x=S.compose(c,a),v=S.solubility(x.f);
    rF.v.textContent=sub(x.f);rN.v.textContent=S.nameOf(x.f);rV.v.textContent=v.soluble?'soluble':'insoluble';rV.v.className=v.soluble?'u8sol':'u8ins';
    why.textContent=S.ruleText(x.f);
    tbl.querySelectorAll('tbody tr').forEach(tr=>{const r=+tr.dataset.r;tr.classList.toggle('u8hit',r===v.row);tr.classList.toggle('u8exc',r===v.row&&v.exception)})}
  sC.onchange=()=>{ci=+sC.value;paint()};sA.onchange=()=>{ai=+sA.value;paint()};
  paint();return{root}};

/* ---------- U2.wellPlate ----------
   Rows: silver, barium, zinc and lead(II) nitrate. Columns: sodium iodide, carbonate, phosphate and fluoride. By Table 4.1,
   12 wells form a solid; AgF, BaI2, ZnI2 and ZnF2 stay clear. Each well gets
   a drop of each. Predictions are the student's; results are U2.soln.precipitation's. Every solid is drawn in one neutral gray
   except lead(II) iodide, "a bright yellow solid" (OpenStax 4.2). */
const ROWS=['AgNO3','Ba(NO3)2','Zn(NO3)2','Pb(NO3)2'],COLS=['NaI','Na2CO3','Na3PO4','NaF'];
const YELLOW={PbI2:'#e8c21a'};
U2.wellPlate=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  const R=ROWS.map(a=>COLS.map(b=>{const p=S.precipitation(a,b),sol=p.products.find(q=>q.state==='s');return{a,b,p,solid:sol?sol.f:null}}));
  let ri=0,cj=0,mixed=o.mixed==='1';const pred=ROWS.map(()=>COLS.map(()=>null));
  const ctl=el('div','ctl');
  const sR=seg(ROWS.map(sub),i=>{ri=i;paint()},0);sR.setAttribute('aria-label','Row: cation solution');sR.classList.add('u8wrap');
  const sCl=seg(COLS.map(sub),i=>{cj=i;paint()},0);sCl.setAttribute('aria-label','Column: anion solution');sCl.classList.add('u8wrap');
  ctl.append(grp('Row',sR),grp('Column',sCl));root.append(ctl);
  const ctl2=el('div','ctl');const bS=btn('Predict: a solid','btn'),bN=btn('Predict: no solid','btn'),bM=btn('Mix all 16','btn'),bE=btn('Empty the plate','btn');
  ctl2.append(grp('This well',bS,bN),bM,bE);root.append(ctl2);
  const{c}=shell(root,+o.aspect||.62,'A simulation, not data. A well plate with four rows, silver nitrate, barium nitrate, zinc nitrate and lead(II) nitrate, and four columns, sodium iodide, sodium carbonate, sodium phosphate and sodium fluoride. Each well mixes one of each. Before mixing, the wells hold clear solutions and the predictions made. After mixing, a solid forms in twelve wells, by the solubility rules: all eight carbonate and phosphate wells, silver iodide, lead(II) iodide, barium fluoride and lead(II) fluoride. Four wells stay clear: silver fluoride, barium iodide, zinc iodide and zinc fluoride. Lead(II) iodide is drawn yellow; every other solid is gray.');
  const rM=ro('This well',''),rP=ro('Products',''),rE=ro('Result',''),rS=ro('Predictions right','');const rs=el('div','ros');rs.append(rM,rP,rE,rS);root.append(rs);
  root.append(el('p','simnote','A simulation that follows OpenStax Chemistry 2e, Table 4.1, for “reasonably concentrated solutions” (OpenStax, Example 4.3), not measured results. “Insoluble” is a cutoff, not zero, so a dilute mixture may stay clear where the table predicts a solid. Every solid is drawn in one neutral gray except lead(II) iodide, which OpenStax describes as a bright yellow solid; the real colors of the others are not shown. Barium and lead compounds appear in this course only in simulations and data.'));
  const geo=(w,h)=>{const left=Math.min(110,w*.2),top=34,cw=(w-left-10)/4,ch=(h-top-8)/4,r=Math.min(cw,ch)*.36;return{left,top,cw,ch,r}};
  c.addEventListener('click',e=>{const b=c.getBoundingClientRect(),g=geo(b.width,b.height),x=e.clientX-b.left,y=e.clientY-b.top;
    const j=Math.floor((x-g.left)/g.cw),i=Math.floor((y-g.top)/g.ch);if(i>=0&&i<4&&j>=0&&j<4){ri=i;cj=j;sR.set(i);sCl.set(j);paint()}});
  bS.onclick=()=>{pred[ri][cj]=true;paint()};bN.onclick=()=>{pred[ri][cj]=false;paint()};
  bM.onclick=()=>{mixed=true;paint()};bE.onclick=()=>{mixed=false;pred.forEach(r=>r.fill(null));paint()};
  function paint(){const w=R[ri][cj],p=w.p;rM.v.textContent=sub(w.a)+' + '+sub(w.b);
    rP.v.textContent=mixed?p.products.map(q=>sub(q.f)+'('+q.state+')').join(' + '):'mix to see';
    rE.v.textContent=mixed?(w.solid?'solid '+sub(w.solid):'no reaction: all ions stay dissolved'):(pred[ri][cj]==null?'no prediction yet':pred[ri][cj]?'you predict a solid':'you predict no solid');
    let n=0,right=0;R.forEach((row,i)=>row.forEach((x,j)=>{if(pred[i][j]!=null){n++;if(pred[i][j]===!!x.solid)right++}}));
    rS.v.textContent=mixed?(n?right+' of '+n:'none made'):(n+' made');L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const g=geo(w,h),fs=Math.max(10,Math.min(12.5,w/52));
    x.font=F(fs,700);x.fillStyle=css('--ink');x.textAlign='center';x.textBaseline='middle';
    COLS.forEach((b,j)=>x.fillText(sub(b),g.left+g.cw*(j+.5),g.top/2));x.textAlign='right';
    ROWS.forEach((a,i)=>x.fillText(sub(a),g.left-8,g.top+g.ch*(i+.5)));
    R.forEach((row,i)=>row.forEach((cell,j)=>{const cx=g.left+g.cw*(j+.5),cy=g.top+g.ch*(i+.5);
      x.beginPath();x.arc(cx,cy,g.r,0,2*Math.PI);x.fillStyle='rgba(120,180,230,.28)';x.fill();
      if(mixed&&cell.solid){const col=YELLOW[cell.solid]||'#b9bcc2';x.fillStyle=col;x.globalAlpha=.55;x.beginPath();x.arc(cx,cy,g.r,0,2*Math.PI);x.fill();x.globalAlpha=1;
        for(let k=0;k<14;k++){const a=k*2.4,rr=g.r*.75*Math.sqrt((k+.5)/14);x.beginPath();x.arc(cx+rr*Math.cos(a),cy+rr*Math.sin(a),Math.max(1.5,g.r*.09),0,2*Math.PI);x.fillStyle=col;x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.6;x.stroke()}}
      x.lineWidth=(i===ri&&j===cj)?3:1.2;x.strokeStyle=(i===ri&&j===cj)?'#2f7d8c':css('--ink');x.beginPath();x.arc(cx,cy,g.r,0,2*Math.PI);x.stroke();
      const pr=pred[i][j];if(pr!=null){x.font=F(fs-1,700);x.textAlign='center';x.textBaseline='middle';
        const ok=mixed?(pr===!!cell.solid):null;x.fillStyle=ok===false?'#d64541':ok?'#1f8a4c':css('--ink');
        const tx=(pr?'solid':'clear')+(ok===null?'?':ok?' ✓':' ✗'),tw=x.measureText(tx).width+10,ty=cy+g.r*.55;const fc=x.fillStyle;x.fillStyle=css('--paper');x.beginPath();x.roundRect?x.roundRect(cx-tw/2,ty-fs*.7,tw,fs*1.4,5):x.rect(cx-tw/2,ty-fs*.7,tw,fs*1.4);x.fill();x.fillStyle=fc;x.fillText(tx,cx,ty)}}));
    x.fillStyle='#d64541';x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='top';x.fillText('SIMULATION',4,4);
    return false});
  paint();return{root}};

/* ---------- U2.agclForm (3D) ----------
   Four Ag+ and four Cl- from mixed silver nitrate and potassium chloride solutions come together into a 2 × 2 × 2 block.
   Shannon's six-coordinate radii: Ag+ 115 pm, Cl- 181 pm. No source in this course gives silver chloride's ion spacing, so
   neighbors are placed at the sum of the radii, 296 pm, and the caption says so. The water and the K+ and NO3- ions,
   which stay dissolved, are not drawn. */
const AG={el:'Ag',r:U8.RADII['Ag+'],color:'#a9b0ba'},CL={el:'Cl',r:U8.RADII['Cl-'],color:'#2fb35a'};
function agclScene(){const d=U8.RADII['Ag+']+U8.RADII['Cl-'],h=d/2;const fin=[],kinds=[];
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){kinds.push((i+j+k)%2?'Cl':'Ag');fin.push([(i-.5)*d,(j-.5)*d,(k-.5)*d])}
  const atoms=kinds.map(k=>Object.assign({},k==='Ag'?AG:CL));
  /* dissolved: the same eight ions 1.5 times as far apart, each nudged a little off the grid; then four Ag+ Cl- pairs, each
     pair touching, the pairs still that far apart; then the block. The frame holds the first key, so the spread is kept
     small enough that the block still fills much of it */
  const SP=1.5,jit=[[30,-20,10],[-25,15,20],[15,30,-25],[-20,-30,15],[25,10,-30],[-15,25,30],[20,-15,-20],[-30,20,-10]];
  const p0=fin.map((p,i)=>[p[0]*SP+jit[i][0],p[1]*SP+jit[i][1],p[2]*SP+jit[i][2]]);
  /* pairs along x: ions (i,j,k) and (1-i,j,k) */
  const pairs=[];fin.forEach((p,i)=>{if(p[0]<0)pairs.push([i,fin.findIndex(q=>q[0]>0&&q[1]===p[1]&&q[2]===p[2])])});
  const p1=p0.slice();pairs.forEach(([a,b])=>{const c=[0,fin[a][1]*SP,fin[a][2]*SP];p1[a]=[c[0]-h,c[1],c[2]];p1[b]=[c[0]+h,c[1],c[2]]});
  /* label the Ag+ and the Cl- nearest the viewer in the block, so neither label sits on an ion behind it */
  const V={yaw:20,pitch:25},yr=V.yaw*Math.PI/180,pr=V.pitch*Math.PI/180,dir=[Math.cos(pr)*Math.sin(yr),Math.sin(pr),Math.cos(pr)*Math.cos(yr)];
  const front=k=>{let best=-1,bv=-1e9;fin.forEach((q,i)=>{if(kinds[i]!==k)return;const v=q[0]*dir[0]+q[1]*dir[1]+q[2]*dir[2];if(v>bv){bv=v;best=i}});return best};
  const iAg=front('Ag'),iCl=front('Cl');const lab={[iAg]:'Ag⁺',[iCl]:'Cl⁻'};
  return{atoms,view:V,scale:{len:200,unit:'pm'},fill:.85,
    aria:'A particle model in three steps. Four silver ions, gray, and four chloride ions, green, move about separately in the mixed solution; then each silver ion meets a chloride ion; then all eight pack together into a small cube of solid silver chloride, each ion beside ions of the other kind. The water and the potassium and nitrate ions are not drawn.',
    caption:'A model, not a film. Balls are drawn smaller than the real ions, with Ag⁺ and Cl⁻ in their true size ratio, 115 to 181 pm (Shannon). Neighbors in the solid are placed 296 pm apart, the sum of the two radii, as if the ions touched: no source in this course gives silver chloride’s real spacing. The water, and the K⁺ and NO₃⁻ ions that stay dissolved, are not drawn. A real precipitate holds countless ions.',
    keys:[{p:p0,b:[],lab,say:'Just after silver nitrate and potassium chloride solutions are mixed. Ag⁺ ions (gray) and Cl⁻ ions (green) move about separately, each surrounded by water (not drawn). K⁺ and NO₃⁻ are there too (not drawn).'},
      {p:p1,b:[],lab,say:'Opposite charges attract. Ag⁺ and Cl⁻ ions meet. Silver chloride is insoluble, so the water seldom pulls them apart again.'},
      {p:fin,b:[],lab,say:'More ions join. Each Ag⁺ sits beside Cl⁻ ions and each Cl⁻ beside Ag⁺ ions: a tiny piece of solid silver chloride, the white precipitate. K⁺ and NO₃⁻ stay dissolved: they are the spectator ions.'}]}}
U2.agclForm=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8dis');
  return U2.anim3d.mount(root,agclScene(),{aspect:+o.aspect||(root.closest('.slide')?.5:.56),at:o.at})};
U2.agclForm.scene=agclScene;

/* ---------- U2.soapScum (2D) ----------
   Twelve stearate ions (C17H35CO2-, each drawn as a head and a tail; 18 carbon atoms in all) with their Na+ ions. Soft water:
   one Ca2+. Hard water: four Ca2+ and one Mg2+. Each Ca2+ or Mg2+ takes two stearate ions, and the clumps gather as a solid,
   scum (OpenStax: soaps "form insoluble calcium and magnesium compounds in hard water"). No source here says where scum
   collects in the water, so the clumps gather in the middle of the drawing and the caption says so. Opens at its end state. */
const NST=12;
U2.soapScum=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let hard=o.start==='soft'?0:1,t=1,run=false;
  const ctl=el('div','ctl');const sW=seg(['Soft water','Hard water'],i=>{hard=i;t=1;run=false;L.run=false;paint()},hard);sW.setAttribute('aria-label','Water');
  const bGo=btn('Replay','btn');ctl.append(grp('Water',sW),bGo);root.append(ctl);
  const{c}=shell(root,+o.aspect||.6,'A sketch of soap in water. Soap ions, each a charged head with a long tail, move among sodium ions. In soft water there is one calcium ion: it joins two soap ions, and most of the soap stays dissolved. In hard water there are four calcium ions and one magnesium ion: each joins two soap ions, and the clumps gather as a solid, soap scum.');
  const rC=ro('Calcium and magnesium ions',''),rB=ro('Soap ions in the solid',''),rF=ro('Soap ions still dissolved','');const rs=el('div','ros');rs.append(rC,rB,rF);root.append(rs);
  root.append(el('p','simnote','A sketch, not to scale, and not a simulation of real amounts. The soap is sodium stearate, C₁₇H₃₅CO₂Na (OpenStax); its stearate ion has 18 carbon atoms in a chain. In hard water, calcium and magnesium ions join stearate ions as insoluble calcium and magnesium salts, for example calcium stearate: soap scum (OpenStax). Where the scum collects in a real tub is not shown. Table 4.1 has no row for stearate, so this comes from OpenStax’s account of soaps, not from the table.'));
  const rnd=(s=>()=>(s=(s*9301+49297)%233280)/233280)(11);
  const start=Array.from({length:NST},(_,i)=>({x:.1+.8*rnd(),y:.3+.6*rnd(),a:rnd()*6.28}));
  const na=Array.from({length:NST},()=>({x:.08+.84*rnd(),y:.28+.64*rnd()}));
  const ionStart=Array.from({length:5},()=>({x:.12+.76*rnd(),y:.35+.55*rnd()}));
  function plan(){const nI=hard?5:1,ions=ionStart.slice(0,nI).map((p,k)=>({p,el:hard&&k===4?'Mg':'Ca'}));
    /* each ion takes two stearates, in the order of the list; the clumps end side by side in the middle of the water */
    return{nI,ions,end:ions.map((_,k)=>({x:.5+(k-(nI-1)/2)*.075,y:.58+(k%2?.07:0)}))}}
  let P=plan();
  function paint(){P=plan();rC.v.textContent=String(P.nI);rB.v.textContent=String(2*P.nI)+' of '+NST;rF.v.textContent=String(NST-2*P.nI);L.kick()}
  bGo.onclick=()=>{if(REDUCED){t=1;L.kick();return}t=0;run=true;L.run=true};
  const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    if(run&&dt){t+=dt/3;if(t>=1){t=1;run=false;L.run=false}}const u=ease(Math.min(1,t));const fs=Math.max(10,Math.min(12.5,w/48));
    const wl=h*.2;x.fillStyle=hard?'rgba(150,180,200,.22)':'rgba(120,180,230,.22)';x.fillRect(0,wl,w,h-wl);x.strokeStyle=css('--ink');x.lineWidth=1.2;x.beginPath();x.moveTo(0,wl);x.lineTo(w,wl);x.stroke();
    const L0=Math.min(w,h)*.11;
    const drawSt=(px,py,ang)=>{x.strokeStyle='#8a6a2a';x.lineWidth=2;x.beginPath();x.moveTo(px,py);for(let k=1;k<=6;k++){const s=k*L0/6;x.lineTo(px+Math.cos(ang)*s+Math.sin(ang)*(k%2?3:-3),py+Math.sin(ang)*s-Math.cos(ang)*(k%2?3:-3))}x.stroke();
      x.beginPath();x.arc(px,py,5,0,6.29);x.fillStyle='#d64541';x.fill();x.fillStyle='#fff';x.font=F(9,800);x.textAlign='center';x.textBaseline='middle';x.fillText('−',px,py)};
    /* the solid: a faint outline around the joined clumps once they have gathered */
    if(P.nI>1&&u>.6){const xs=P.end.map(e=>e.x*w),ys=P.end.map(e=>e.y*h),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
      x.globalAlpha=Math.min(1,(u-.6)/.4)*.5;x.fillStyle='#e9e4d6';x.beginPath();x.ellipse(cx,cy,(Math.max(...xs)-Math.min(...xs))/2+L0*1.1,(Math.max(...ys)-Math.min(...ys))/2+L0*.8,0,0,6.29);x.fill();x.globalAlpha=1}
    na.forEach(p=>{x.beginPath();x.arc(p.x*w,p.y*h*.95+h*.05,4.5,0,6.29);x.fillStyle='#9a5ae6';x.fill();x.fillStyle='#fff';x.font=F(8,800);x.textAlign='center';x.textBaseline='middle';x.fillText('+',p.x*w,p.y*h*.95+h*.05)});
    start.forEach((s,i)=>{const k=Math.floor(i/2),bound=k<P.nI;let px=s.x*w,py=s.y*h,ang=s.a;
      if(bound){const e=P.end[k],side=i%2?1:-1;const tx=e.x*w+side*7,ty=e.y*h,ta=side>0?-.35:Math.PI+.35;
        const ion=P.ions[k].p;const mx=ion.x*w,my=ion.y*h;const u1=Math.min(1,u*2),u2=Math.max(0,u*2-1);
        const ax=px+(mx+side*7-px)*u1,ay=py+(my-py)*u1;px=ax+(tx-ax)*u2;py=ay+(ty-ay)*u2;ang=ang+(ta-ang)*u}
      drawSt(px,py,ang)});
    P.ions.forEach((ion,k)=>{const e=P.end[k],u1=Math.min(1,u*2),u2=Math.max(0,u*2-1);const px=ion.p.x*w+(e.x*w-ion.p.x*w)*u2,py=ion.p.y*h+(e.y*h-ion.p.y*h)*u2;
      x.beginPath();x.arc(px,py,7,0,6.29);x.fillStyle=ion.el==='Mg'?'#4a9a8a':'#c9a227';x.fill();x.strokeStyle=css('--ink');x.lineWidth=.8;x.stroke();
      x.fillStyle='#fff';x.font=F(8,800);x.textAlign='center';x.textBaseline='middle';x.fillText('2+',px,py)});
    if(u>.98&&P.nI>1){x.fillStyle=css('--muted');x.font=F(fs,700);x.textAlign='left';x.textBaseline='top';x.fillText('scum: a solid',P.end[0].x*w-L0*1.2,Math.min(...P.end.map(e=>e.y))*h-L0*1.6)}
    x.font=F(fs-1,600);x.textBaseline='bottom';x.textAlign='right';x.fillStyle=css('--muted');
    const key=[['#d64541','stearate ion'],['#9a5ae6','Na⁺'],['#c9a227','Ca²⁺'],['#4a9a8a','Mg²⁺']];let kx=w-8;
    for(const[col,name]of key.slice().reverse()){x.fillStyle=css('--muted');x.fillText(name,kx,h-6);const tw=x.measureText(name).width;x.beginPath();x.arc(kx-tw-8,h-12,4.5,0,6.29);x.fillStyle=col;x.fill();kx-=tw+26}
    return run});
  paint();return{root}};
})();
