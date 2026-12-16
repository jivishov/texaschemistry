/* ===== Lesson 9.4 simulation: strong and weak acids and bases.
   U2.ionizeBox  two beakers side by side. Each has its own substance (HCl, HNO₃, CH₃COOH, HF, NaOH, NH₃) and concentration
                 (1.0, 0.10, 0.010 or 0.0010 M). Each beaker draws 100 dissolved formula units, whatever the concentration,
                 as whole molecules or as ions in the calculated proportion; the readouts carry the concentration, the percent
                 ionized, [H₃O⁺] and the pH, from U2.U9.solve (exact for one weak acid or base, water's own ions ignored).
   Water molecules are not drawn. 25 °C. Ka: acetic acid 1.8 × 10⁻⁵ (OpenStax), HF 6.3 × 10⁻⁴ (CRC); Kb for NH₃ 1.8 × 10⁻⁵. ===== */
(function(){
const U2=window.U2;const{el,seg,ro,grp,shell,fit,loop,css,F}=U2;const U9=U2.U9;
const NB=' ';
const SUBS=['HCl','HNO3','CH3COOH','HF','NaOH','NH3'];
const CONC=[1.0,0.10,0.010,0.0010],CTXT=['1.0 M','0.10 M','0.010 M','0.0010 M'];
const COL={h3o:'#e5484d',an:'#2fb35a',mol:'#b9a3e8',na:'#9a5ae6',oh:'#2f6fd1',nh4:'#e08a2c',nh3:'#7fa6e6'};
const label=k=>(U9.ACIDS[k]||U9.BASES[k]).f;
const pct=f=>f>=0.9995?'100%':f>=0.1?(100*f).toFixed(0)+'%':f>=0.01?(100*f).toFixed(1)+'%':(100*f).toFixed(2)+'%';

U2.ionizeBox=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim','u9tall');
  const S=[{s:Math.max(0,SUBS.indexOf(o.a||'HCl')),c:+(o.ca||1)},{s:Math.max(0,SUBS.indexOf(o.b||'CH3COOH')),c:+(o.cb||1)}];
  const rows=[];
  S.forEach((P,j)=>{const r=el('div','ctl');const s1=seg(SUBS.map(label),i=>{P.s=i;paint()},P.s);s1.classList.add('u9wrap');s1.setAttribute('aria-label','Beaker '+'AB'[j]+': substance');
    const s2=seg(CTXT,i=>{P.c=i;paint()},P.c);s2.setAttribute('aria-label','Beaker '+'AB'[j]+': concentration');r.append(grp('Beaker '+'AB'[j],s1),grp('',s2));root.append(r);rows.push(r)});
  const{c}=shell(root,+o.aspect||.62,'Two beakers. Each shows one hundred dissolved formula units of the chosen acid or base, drawn either as whole molecules or as the ions they form, in the calculated proportion. Water molecules are not drawn.');
  const RO=S.map((P,j)=>{const a=ro('Beaker '+'AB'[j]+' · ionized',''),b=ro('[H₃O⁺]',''),d=ro('pH','');const rs=el('div','ros');rs.append(a,b,d);root.append(rs);return{a,b,d}});
  const note=el('p','simnote','');root.append(note);
  /* fixed, well-spread slots for up to 200 glyphs in each beaker */
  const slots=[];{let seed=11;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const cols=20,rowsN=10;
    for(let i=0;i<rowsN;i++)for(let j=0;j<cols;j++)slots.push([(j+.5+(rnd()-.5)*.7)/cols,(i+.5+(rnd()-.5)*.7)/rowsN]);
    for(let i=slots.length-1;i>0;i--){const k=Math.floor(rnd()*(i+1));[slots[i],slots[k]]=[slots[k],slots[i]]}}
  const glyph=(x,kind,px,py,r)=>{
    const dot=(cx,cy,rr,col,sg)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,rr,0,7);x.fill();if(sg){x.fillStyle='#fff';x.font=F(rr*1.5,800,'--mono');x.textAlign='center';x.textBaseline='middle';x.fillText(sg,cx,cy+.5)}};
    if(kind==='mol'){dot(px-r*.55,py,r*.95,COL.mol);dot(px+r*.6,py,r*.6,'#eef0ef');x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;x.beginPath();x.arc(px+r*.6,py,r*.6,0,7);x.stroke()}
    else if(kind==='nh3')dot(px,py,r*1.05,COL.nh3);
    else dot(px,py,r,COL[kind],kind==='h3o'||kind==='na'||kind==='nh4'?'+':'−')};
  const L=loop(c,()=>{const{x,w,h}=fit(c);x.fillStyle=css('--paper2');x.fillRect(0,0,w,h);
    const sc=Math.max(.7,Math.min(1.3,w/560));
    S.forEach((P,j)=>{const k=SUBS[P.s],C=CONC[P.c],R=U9.solve(k,C),acid=!!U9.ACIDS[k],A=U9.ACIDS[k]||U9.BASES[k];
      const bx=w*(j?.53:.04),bw=w*.43,by=h*.14,bh=h*.74;
      x.fillStyle='rgba(120,180,230,.16)';x.fillRect(bx,by+bh*.06,bw,bh*.94);x.strokeStyle=css('--ink');x.lineWidth=1.6;
      x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
      x.fillStyle=css('--ink');x.font=F(13*sc,800,'--display');x.textAlign='center';x.textBaseline='alphabetic';
      x.fillText('AB'[j]+' · '+A.f+', '+CTXT[P.c],bx+bw/2,by-8*sc);
      const ion=A.strong?100:Math.round(100*R.frac),whole=100-ion;const g=[];
      const ionKinds=acid?['h3o','an']:k==='NH3'?['nh4','oh']:['na','oh'];
      for(let i=0;i<ion;i++)g.push(ionKinds[0],ionKinds[1]);for(let i=0;i<whole;i++)g.push(acid?'mol':'nh3');
      const r=Math.max(2.4,Math.min(5.5,bw/58))*1;
      g.forEach((kind,i)=>{const s=slots[i];glyph(x,kind,bx+bw*(.04+.92*s[0]),by+bh*(.1+.86*s[1]),r)});
      x.fillStyle=css('--muted');x.font=F(10.5*sc,600);x.fillText(ion+' of 100 units ionized'+(ion===0&&R.frac>0?' (fewer than 1)':''),bx+bw/2,by+bh+15*sc)});
    return false});
  function paint(){const R=S.map(P=>U9.solve(SUBS[P.s],CONC[P.c]));
    S.forEach((P,j)=>{const k=SUBS[P.s],r=R[j];RO[j].a.v.textContent=pct(r.frac);RO[j].b.v.textContent=U9.sci(r.h,2)+NB+'M';RO[j].d.v.textContent=r.pH.toFixed(2)});
    const k0=SUBS[S[0].s],k1=SUBS[S[1].s],ratio=R[0].h/R[1].h;
    const cmp=Math.abs(Math.log10(ratio))<0.01?'The two beakers have the same [H₃O⁺].':`Beaker ${ratio>1?'A':'B'} has ${(ratio>1?ratio:1/ratio)>=100?U9.sci(ratio>1?ratio:1/ratio,2):(ratio>1?ratio:1/ratio)>=10?Math.round(ratio>1?ratio:1/ratio):(ratio>1?ratio:1/ratio).toFixed(1)} times the [H₃O⁺] of beaker ${ratio>1?'B':'A'}.`;
    const both=[k0,k1].every(k=>U9.ACIDS[k]);
    const weakLow=both&&R[0].pH<R[1].pH&&!U9.ACIDS[k0].strong&&U9.ACIDS[k1].strong?' The weak acid has the lower pH here: it is far more concentrated.':both&&R[1].pH<R[0].pH&&!U9.ACIDS[k1].strong&&U9.ACIDS[k0].strong?' The weak acid has the lower pH here: it is far more concentrated.':'';
    note.textContent=cmp+weakLow+' Each beaker shows 100 dissolved units whatever its concentration; water molecules are not drawn. Red +: H₃O⁺; green −: the acid\'s anion; lilac pair: a whole acid molecule; purple +: Na⁺; blue −: OH⁻; orange +: NH₄⁺; pale blue: NH₃. Calculated at 25 °C, water\'s own ions ignored.';L.kick()}
  paint();return{root}};
})();
