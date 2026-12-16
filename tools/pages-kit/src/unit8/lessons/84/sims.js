/* ===== Lesson 8.4 simulations: how fast a solid dissolves.
   U2.teaGlasses  three glasses of tea at 0, 20 and 80 °C, each with 5 g of sugar per 100 g of water; stirring and the form of
                  the sugar (one lump, or the lump cut into 1,000 grains) apply to all three; a trace of dissolved sugar
                  against time for each
   U2.sugarJar    one jar of sugar and water and its trace. In the reading: 250 g of sugar in 100 g of water, more than can
                  dissolve, at 20 or 40 °C, stirred or not. In the missions: one sample (data-g, data-t), or a stirred and an
                  unstirred jar side by side (data-pair), with the exact readouts hidden (data-noread)
   U2.cubeCutter  a 1 cm cube cut into n × n × n smaller cubes, with the number of cubes and their area
   U2.fairTest    two beakers, the variables of each, what is measured and how many trials, and what the plan can show
   Every trace and every time is from U2.soln.dissolve, a stated model, not data: the rate grows with the exposed area, with
   stirring and with temperature (CK-12, 16.2), and falls to zero as the solution nears saturation. Its factors are chosen
   to show the pattern, and its time is in model units. Solubilities are U2.U8.SUCROSE (Herzfeld, NBS Circular 440).
   All four are 2D drawings or forms. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,css,F,REDUCED}=U2;
const U8=U2.U8,S=U2.soln,NB=' ';
const rd=(v,dp=1)=>Number(U2.chem.round(v,dp)).toFixed(dp);
const sg=(v,n=2)=>{const s=U2.chem.roundSig(v,n);return String(s)};
const cs=T=>S.at(U8.SUCROSE,T);
const GRAINS=1000;   /* the lump cut into 1,000 equal cubes, as a 1 cm cube cut into 1 mm cubes: ten times the area */
const MODEL='A simulation from a stated model, not measured data. The rate grows with the area of sugar the water touches, is four times as fast when stirred, doubles for every 30 °C, and falls to zero as the solution nears saturation. These factors are chosen to show the pattern, not measured, and time is in model units: the page gives no real times.';

/* a chart of dissolved sugar against model time. series: [{pts, color, label}] */
function chart(x,l,r,t,b,series,tmax,ymax,ystep,fs,lines,tnow){
  x.strokeStyle=css('--line');x.lineWidth=1;x.font=F(fs-1,600);x.fillStyle=css('--muted');
  for(let v=0;v<=ymax+1e-9;v+=ystep){const y=b-v/ymax*(b-t);x.beginPath();x.moveTo(l,y);x.lineTo(r,y);x.stroke();x.textAlign='right';x.textBaseline='middle';x.fillText(String(v),l-4,y)}
  const tstep=niceStep(tmax);for(let v=0;v<=tmax+1e-9;v+=tstep){const px=l+v/tmax*(r-l);x.textAlign=v===0?'left':'center';x.textBaseline='top';x.fillText(String(+v.toFixed(2)),px,b+4)}
  x.strokeStyle=css('--ink');x.beginPath();x.moveTo(l,t);x.lineTo(l,b);x.lineTo(r,b);x.stroke();
  x.textAlign='center';x.textBaseline='top';x.fillText('time, model units',(l+r)/2,b+16);
  x.save();x.translate(Math.max(10,l-34),(t+b)/2);x.rotate(-Math.PI/2);x.textBaseline='middle';x.fillText('g dissolved per 100 g of water',0,0);x.restore();
  for(const ln of lines||[]){const y=b-ln.v/ymax*(b-t);x.strokeStyle=ln.c;x.setLineDash([5,4]);x.lineWidth=1.4;x.beginPath();x.moveTo(l,y);x.lineTo(r,y);x.stroke();x.setLineDash([]);
    x.font=F(fs-1,700);x.textAlign='right';x.textBaseline=ln.below?'top':'bottom';x.lineJoin='round';x.lineWidth=4;x.strokeStyle=css('--sunk');const ly=ln.below?y+2:y-2;x.strokeText(ln.label,r-4,ly);x.fillStyle=ln.c;x.fillText(ln.label,r-4,ly)}
  for(const s of series){x.strokeStyle=s.color;x.lineWidth=2.6;x.setLineDash(s.dash||[]);x.beginPath();let first=true;
    let ly=b;for(const[pt,pc]of s.pts){if(tnow!=null&&pt>tnow)break;if(pt>tmax)break;const px=l+pt/tmax*(r-l),py=b-pc/ymax*(b-t);first?x.moveTo(px,py):x.lineTo(px,py);first=false;ly=py}
    /* a finished trace stays level to the end of the axis */
    if(tnow==null&&!first)x.lineTo(r,ly);
    x.stroke();x.setLineDash([])}
  x.fillStyle='#d64541';x.font=F(fs-1,700);x.textAlign='left';x.textBaseline='bottom';x.fillText('SIMULATION, not data',l+4,t-3)}
function niceStep(m){const raw=m/5,p=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/p;return(f<1.5?1:f<3?2:f<7?5:10)*p}
/* a glass or jar with water and the solid left in it. frac: the solid left as a fraction of the start; grains: drawn as
   many small squares or one block; stir: a spoon and a swirl */
function vessel(x,cx,top,w,h,o){const{frac,grains,stir,label,sub,tint,start,lc}=o;
  x.fillStyle=tint||'rgba(120,180,230,.22)';x.fillRect(cx-w/2,top+h*.12,w,h*.88);
  x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(cx-w/2,top);x.lineTo(cx-w/2,top+h);x.lineTo(cx+w/2,top+h);x.lineTo(cx+w/2,top);x.stroke();
  if(o.ice){x.fillStyle='rgba(235,245,252,.85)';x.strokeStyle='#9fbfd6';x.lineWidth=1;const q=Math.min(w*.2,16);[[-.3,.16],[.05,.2],[.22,.14]].forEach(([dx,dy])=>{x.fillRect(cx+dx*w,top+h*dy,q,q);x.strokeRect(cx+dx*w,top+h*dy,q,q)})}
  const base=top+h-2,full=Math.min(w*.42,h*.42)*(start||1),side=full*Math.cbrt(Math.max(0,frac));
  if(frac>1e-4){x.fillStyle='#f4ecd8';x.strokeStyle='#a8915a';x.lineWidth=1;
    if(!grains){x.fillRect(cx-side/2,base-side,side,side);x.strokeRect(cx-side/2,base-side,side,side)}
    else{const n=Math.max(3,Math.round(26*Math.cbrt(frac))),q=Math.max(2.5,side/3.2);let k=0;
      for(let row=0;k<n;row++){const per=Math.max(1,Math.round((w*.7)/(q*1.15))-row*2);for(let i=0;i<per&&k<n;i++,k++){const px=cx-per*q*1.15/2+i*q*1.15,py=base-q*(row+1)*1.05;x.fillRect(px,py,q,q);x.strokeRect(px,py,q,q)}if(row>12)break}}}
  if(stir){x.strokeStyle=css('--muted');x.lineWidth=2;x.beginPath();x.moveTo(cx+w*.32,top-h*.12);x.lineTo(cx+w*.08,top+h*.75);x.stroke();
    x.lineWidth=1.3;x.beginPath();x.ellipse(cx,top+h*.5,w*.28,h*.07,0,0.3,5.6);x.stroke()}
  x.fillStyle=lc||css('--ink');x.font=F(12,700);x.textAlign='center';x.textBaseline='top';x.fillText(label,cx,top+h+5);
  if(sub){x.fillStyle=css('--muted');x.font=F(11,600);x.fillText(sub,cx,top+h+20)}}

/* ---------- U2.teaGlasses ---------- */
const GL=[{T:0,name:'Iced',c:'#4a7ab8'},{T:20,name:'Room',c:'#2fb35a'},{T:80,name:'Hot',c:'#d64541'}];
U2.teaGlasses=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let stir=+o.stir||0,gr=+o.grains||0,tnow=null,run=false;
  const ctl=el('div','ctl');const sS=seg(['Not stirred','Stirred'],i=>{stir=i;reset()},stir);sS.setAttribute('aria-label','Stirring');
  const sG=seg(['One lump','Grains'],i=>{gr=i;reset()},gr);sG.setAttribute('aria-label','Form of the sugar');
  const bGo=btn('Replay','btn');ctl.append(grp('Stirring',sS),grp('Sugar',sG),bGo);root.append(ctl);
  const{c}=shell(root,+o.aspect||.9,'A simulation, not data. Three glasses of tea, iced at 0 degrees Celsius, at room temperature, 20 degrees, and hot, 80 degrees, each with 5 grams of sugar per 100 grams of water. Below them, a chart of the sugar dissolved against time. All three traces rise to the same 5 grams and stop, because all the sugar dissolves; the hot glass gets there first and the iced glass last. Stirring, or using grains in place of one lump, makes every trace finish sooner.');
  const R=GL.map(g=>ro(g.name+', '+g.T+NB+'°C, finished',''));const rs=el('div','ros');R.forEach(r=>rs.append(r));root.append(rs);
  root.append(el('p','simnote','Trace colors match the labels under the glasses. “Grains” is the lump cut into 1,000 equal cubes, ten times its area. Each glass: 5 g of sugar in 100 g of water, far below sugar’s solubility (179.2 g at 0 °C). “Finished” is when the trace comes within 1% of its final level. '+MODEL));
  let M;function model(){M=GL.map(g=>S.dissolve(U8.TEA.sugar,cs(g.T),{T:g.T,stir,n:gr?GRAINS:1}))}
  const tmax=()=>Math.max(...M.map(m=>m.tEnd))*1.15;
  function readouts(done){R.forEach((r,i)=>{r.v.textContent=done?sg(M[i].tEnd,2)+' units':'…'})}
  /* each setting opens at its end state, so the traces are always readable; Start replays them from time zero */
  function reset(){model();run=false;L.run=false;tnow=null;readouts(true);bGo.textContent='Replay';L.kick()}
  bGo.onclick=()=>{if(REDUCED){tnow=null;readouts(true);L.kick();return}tnow=0;run=true;readouts(false);L.run=true};
  const L=loop(c,dt=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46)),tm=tmax();
    if(run&&dt){tnow+=dt*tm/5;if(tnow>=tm){tnow=null;run=false;L.run=false;readouts(true)}}
    const gw=Math.min(w*.17,90),gh=Math.min(h*.26,130);GL.forEach((g,i)=>{const cx=w*(.2+.3*i),m=M[i],tt=tnow==null?tm:tnow;
      vessel(x,cx,10,gw,gh,{ice:g.T===0,lc:g.c,frac:Math.max(0,1-m.at(tt)/m.g-.015),grains:gr,stir,label:g.name+', '+g.T+NB+'°C',tint:g.T===80?'rgba(214,120,90,.18)':g.T===0?'rgba(120,170,230,.3)':undefined,start:.5})});
    chart(x,46,w-10,gh+58,h-34,GL.map((g,i)=>({pts:M[i].pts,color:g.c})),tm,6,1,fs,[{v:U8.TEA.sugar,label:'5 g added',c:'#8a6a2a'}],tnow);
    return run});
  reset();return{root}};

/* ---------- U2.sugarJar ---------- */
U2.sugarJar=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  const fixed=o.g!=null,noread=!!o.noread,pair=!!o.pair;let g=fixed?+o.g:250,T=o.t!=null?+o.t:20,stir=o.stir!=null?+o.stir:1;
  const TS=[20,40];
  if(!fixed){const ctl=el('div','ctl');const sT=seg(TS.map(v=>v+NB+'°C'),i=>{T=TS[i];paint()},TS.indexOf(T));sT.setAttribute('aria-label','Temperature');
    const sS=seg(['Not stirred','Stirred'],i=>{stir=i;paint()},stir);sS.setAttribute('aria-label','Stirring');ctl.append(grp('Water',sT),grp('Stirring',sS));root.append(ctl)}
  const desc=pair?`A simulation, not data. Two jars, each with ${g} grams of sugar in 100 grams of water at ${T} degrees Celsius, one stirred and one not. Both traces level off at the same height with solid left in each jar; the stirred one gets there sooner.`
    :`A simulation, not data. A jar with ${fixed?g:'250'} grams of sugar in 100 grams of water and a chart of the sugar dissolved against time. The trace rises and levels off; a dashed line marks the sugar added.`+(fixed?'':' Below the line, solid is left in the jar: the solution is saturated. Warming the water to 40 degrees raises the level; stirring only makes it level off sooner.');
  const{c}=shell(root,+o.aspect||.56,desc);
  let rF,rL,rW,rT;if(!noread){rF=ro('Dissolved at the end','');rL=ro('Solid left','');rW=ro('The trace stops because','');rT=ro('Finished at','');const rs=el('div','ros');rs.append(rF,rL,rW,rT);root.append(rs)}
  root.append(el('p','simnote',(noread?'Read the trace from the chart. The sugar is granulated: 1,000 equal grains in the model. ':'Solubility of sugar: 203.9 g at 20 °C and 238.1 g at 40 °C per 100 g of water (Herzfeld, NBS Circular 440). The sugar is granulated: 1,000 equal grains in the model. ')+MODEL));
  let M;function paint(){M=pair?[S.dissolve(g,cs(T),{T,stir:1,n:GRAINS}),S.dissolve(g,cs(T),{T,stir:0,n:GRAINS})]:[S.dissolve(g,cs(T),{T,stir,n:GRAINS})];
    if(!noread){const m=M[0];rF.v.textContent=rd(m.final)+NB+'g';rL.v.textContent=rd(m.left)+NB+'g';rW.v.textContent=m.why==='saturated'?'the solution is saturated':'the sugar ran out';rT.v.textContent=sg(m.tEnd,2)+' units'}
    L.kick()}
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);const fs=Math.max(10,Math.min(12.5,w/46));
    const nj=M.length,jw=Math.min(w*.13,70),jh=h*.42,left=nj*(jw+22)+16;
    M.forEach((m,i)=>vessel(x,14+jw/2+i*(jw+22),h*.2,jw,jh,{frac:m.left/m.g,grains:1,stir:pair?i===0:stir,label:pair?(i===0?'stirred':'not stirred'):T+NB+'°C',sub:g+NB+'g added',start:.9}));
    const ymax=Math.ceil((g*1.12)/50)*50,lines=[{v:g,label:'sugar added',c:'#8a6a2a',below:false}];
    if(!noread&&cs(T)<g)lines.push({v:cs(T),label:'solubility at '+T+NB+'°C',c:'#4a7ab8',below:true});
    chart(x,left+44,w-10,24,h-34,M.map((m,i)=>({pts:m.pts,color:'#2f7d8c',dash:i?[6,4]:[]})),Math.max(...M.map(m=>m.tEnd))*1.6,ymax,50,fs,lines,null);
    return false});
  paint();return{root}};

/* ---------- U2.cubeCutter ---------- */
U2.cubeCutter=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let n=+o.n||2;
  const ctl=el('div','ctl');const inp=el('input');inp.type='range';inp.min='1';inp.max='10';inp.step='1';inp.value=String(n);inp.setAttribute('aria-label','Cuts: pieces along each edge');
  const lab=el('span','lab','');ctl.append(grp('Pieces along each edge',inp,lab));root.append(ctl);
  const{c}=shell(root,+o.aspect||.6,'A 1 centimeter cube drawn in three dimensions, with lines showing it cut into smaller equal cubes. A slider sets how many pieces lie along each edge, from 1 to 10. The readouts give the number of small cubes, the edge and area of each, and the total area, which grows in proportion to the number of pieces along each edge.');
  const rN=ro('Small cubes',''),rE=ro('Edge of each',''),rA=ro('Area of one small cube',''),rT=ro('Total area',''),rX=ro('Times the area of 1 cube','');
  const rs=el('div','ros');rs.append(rN,rE,rA,rT,rX);root.append(rs);
  root.append(el('p','simnote','The volume, and so the mass, stays the same: 1 cm³. Each cut adds new faces. Real grains are not perfect cubes, so their area differs.'));
  const fmt=v=>String(Number(U2.chem.roundSig(v,3)));
  function paint(){const r=S.cubeArea(1,1/n);lab.textContent=String(n);rN.v.textContent=r.n.toLocaleString('en-US');rE.v.textContent=fmt(1/n)+NB+'cm = '+fmt(10/n)+NB+'mm';
    rA.v.textContent=fmt(6/(n*n))+NB+'cm²';rT.v.textContent=fmt(r.area)+NB+'cm² = '+Math.round(r.area*100).toLocaleString('en-US')+NB+'mm²';rX.v.textContent=fmt(r.area/r.before)+' ×';L.kick()}
  inp.oninput=()=>{n=+inp.value;paint()};
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const s=Math.min(w*.4,h*.56),cx=w*.42,cy=h*.6,dx=s*.5,dy=s*.3;   /* front square, plus a receding depth */
    const P=(u,v,d)=>[cx-s/2+u*s+d*dx,cy+s/2-v*s-d*dy];
    const face=(pts,fill)=>{x.fillStyle=fill;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill()};
    face([P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],'#f4ecd8');face([P(0,1,0),P(1,1,0),P(1,1,1),P(0,1,1)],'#fbf6ea');face([P(1,0,0),P(1,0,1),P(1,1,1),P(1,1,0)],'#e8dcc0');
    x.strokeStyle='#a8915a';x.lineWidth=n>6?.8:1.1;const ln=(a,b)=>{x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()};
    for(let i=0;i<=n;i++){const f=i/n;ln(P(f,0,0),P(f,1,0));ln(P(0,f,0),P(1,f,0));ln(P(f,1,0),P(f,1,1));ln(P(0,1,f),P(1,1,f));ln(P(1,0,f),P(1,1,f));ln(P(1,f,0),P(1,f,1))}
    x.strokeStyle=css('--ink');x.lineWidth=1.6;[[P(0,0,0),P(1,0,0)],[P(1,0,0),P(1,1,0)],[P(1,1,0),P(0,1,0)],[P(0,1,0),P(0,0,0)],[P(0,1,0),P(0,1,1)],[P(1,1,0),P(1,1,1)],[P(1,0,0),P(1,0,1)],[P(0,1,1),P(1,1,1)],[P(1,1,1),P(1,0,1)]].forEach(([a,b])=>ln(a,b));
    x.fillStyle=css('--muted');x.font=F(12,700);x.textAlign='center';x.textBaseline='top';x.fillText('1 cm',cx,cy+s/2+6);
    x.textAlign='left';x.textBaseline='top';x.fillText(n===1?'one whole cube':n+' × '+n+' × '+n+' = '+(n*n*n).toLocaleString('en-US')+' cubes',8,8);
    return false});
  paint();return{root}};

/* ---------- U2.fairTest ----------
   Two beakers of 100 g of water. For each: the temperature, stirring, the form of the sugar and its mass. The plan also sets
   what is measured and how many trials each beaker gets. Run gives each trial's model time, with a scatter of up to ±10% that
   stands in for the small differences between real trials, then says what the plan can show. */
const VARS=[{k:'T',name:'temperature',opts:[[20,'20 °C'],[50,'50 °C']]},{k:'stir',name:'stirring',opts:[[0,'not stirred'],[1,'stirred']]},
  {k:'form',name:'form of the sugar',opts:[[0,'one lump'],[1,'grains']]},{k:'g',name:'mass of sugar',opts:[[5,'5 g'],[10,'10 g']]}];
const MEAS=[['time','time until all of it dissolves'],['end','mass dissolved at the end']];
U2.fairTest=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8fair');
  const B=[{T:20,stir:0,form:1,g:5},{T:50,stir:0,form:1,g:5}];let meas='time',trials=3,seed=7;
  const tbl=el('table','sum u8plan');const head=el('tr');head.append(el('th','','Variable'),el('th','','Beaker A'),el('th','','Beaker B'));const th=el('thead');th.append(head);tbl.append(th);const tb=el('tbody');tbl.append(tb);
  VARS.forEach(v=>{const tr=el('tr');tr.append(el('td','',v.name));B.forEach((b,bi)=>{const td=el('td');const s=seg(v.opts.map(p=>p[1]),i=>{b[v.k]=v.opts[i][0];clear()},v.opts.findIndex(p=>p[0]===b[v.k]));s.setAttribute('aria-label',v.name+', beaker '+'AB'[bi]);td.append(s);tr.append(td)});tb.append(tr)});
  root.append(tbl);
  const ctl=el('div','ctl');const sM=seg(MEAS.map(m=>m[1]),i=>{meas=MEAS[i][0];clear()},0);sM.setAttribute('aria-label','What is measured');sM.classList.add('u8wrap');
  const sT=seg(['1 trial','3 trials'],i=>{trials=i?3:1;clear()},1);sT.setAttribute('aria-label','Trials for each beaker');
  const bRun=btn('Run the test','btn');ctl.append(grp('Measure',sM),grp('Trials',sT),bRun);root.append(ctl);
  const out=el('div','u8out');out.setAttribute('role','status');root.append(out);
  root.append(el('p','simnote','Each beaker holds 100 g of water. Hot water is a burn hazard; nothing is tasted. Times are model times with a random scatter of up to ±10% from trial to trial, which stands in for the small differences between real trials. '+MODEL));
  const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  function clear(){out.innerHTML='<p class="simnote">Set up both beakers, then run the test.</p>'}
  function verdict(){const diff=VARS.filter(v=>B[0][v.k]!==B[1][v.k]).map(v=>v.name);const say=[];
    if(diff.length===0)say.push('Nothing differs between the beakers, so the test cannot show the effect of any variable.');
    else if(diff.length>1)say.push('Not a fair test: '+diff.length+' variables differ ('+diff.join(', ')+'), so a difference in the results cannot be traced to one of them.');
    else say.push('One variable differs: '+diff[0]+'. It is the independent variable; the others are controlled.');
    if(meas==='end')say.push('The mass dissolved at the end measures how much dissolves, not how fast. Each beaker’s sugar is far below the solubility, so it all dissolves either way.');
    if(trials===1)say.push('One trial each: the scatter between repeated trials, up to ±10% here, could make a small difference look real or hide a real one. Repeat each trial.');
    return say}
  bRun.onclick=()=>{seed=7;const rows=B.map((b,bi)=>{const m=S.dissolve(b.g,cs(b.T),{T:b.T,stir:b.stir,n:b.form?GRAINS:1});
      const vals=[];for(let i=0;i<trials;i++)vals.push(meas==='time'?m.tEnd*(1+.2*(rnd()-.5)):m.final);return{name:'Beaker '+'AB'[bi],vals}});
    const unit=meas==='time'?' units':NB+'g',f=v=>meas==='time'?sg(v,2):rd(v,1);
    out.innerHTML='<table class="sum"><thead><tr><th></th>'+Array.from({length:trials},(_, i)=>'<th>Trial '+(i+1)+'</th>').join('')+(trials>1?'<th>Mean</th>':'')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr><td>'+r.name+'</td>'+r.vals.map(v=>'<td>'+f(v)+unit+'</td>').join('')+(trials>1?'<td>'+f(r.vals.reduce((a,b)=>a+b,0)/r.vals.length)+unit+'</td>':'')+'</tr>').join('')+'</tbody></table>'+
      '<ul class="u8say">'+verdict().map(s=>'<li>'+s+'</li>').join('')+'</ul>'};
  clear();return{root}};
})();
