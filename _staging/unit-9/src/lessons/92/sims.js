/* ===== Lesson 9.2 simulation: naming acids and bases.
   U2.acidNamer  three modes. "From the anion": pick an anion and watch the rule build the acid's name and formula.
                 "From the name": pick an acid's name and work back to the anion and the formula. "Bases": a hydroxide is
                 named like any ionic compound (Unit 4), and ammonia keeps its own name.
   The three naming rules stay on screen, and the one that applies lights up. Data: U2.U9.ANIONS, HYDROXIDES (OpenStax §2.7).
   A DOM model: no canvas, so it reflows at any width. ===== */
(function(){
const U2=window.U2;const{el,seg,ro,grp}=U2;const U9=U2.U9;
const KEYS=Object.keys(U9.ANIONS);
const RULES=[{k:'ide',t:'<b>-ide</b> anion → <b>hydro-</b> + root + <b>-ic acid</b>',ex:'chloride → hydrochloric acid'},
  {k:'ate',t:'<b>-ate</b> anion → root + <b>-ic acid</b>',ex:'nitrate → nitric acid'},
  {k:'ite',t:'<b>-ite</b> anion → root + <b>-ous acid</b>',ex:'nitrite → nitrous acid'}];
const nH=z=>{const n=-z;return n+' H⁺'+(n>1?' ions':'')};

U2.acidNamer=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u9sim');
  let mode=0,ka=Math.max(0,KEYS.indexOf(o.start||'NO3')),kb=0;
  const ctl=el('div','ctl');root.append(ctl);
  const ms=seg(['From the anion','From the name','Bases'],i=>{mode=i;build();paint()},0);ms.setAttribute('aria-label','Choose a mode');
  ctl.append(grp('Mode',ms));
  const pickBox=el('div','ctl');root.append(pickBox);
  const rules=el('ol','u9steps');RULES.forEach(r=>{const li=el('li','',r.t+' <span class="muted">('+r.ex+')</span>');li.dataset.k=r.k;rules.append(li)});root.append(rules);
  const steps=el('ol','u9steps');root.append(steps);
  const rF=ro('Formula',''),rN=ro('Name','');const rs=el('div','ros');rs.append(rF,rN);root.append(rs);
  rF.hold&&rF.hold(KEYS.map(k=>U9.acidFormula(k)).concat(U9.HYDROXIDES.map(h=>h.f)));
  rN.hold&&rN.hold(KEYS.map(k=>U9.ANIONS[k].acid).concat(U9.HYDROXIDES.map(h=>h.name)));
  const note=el('p','simnote','');root.append(note);
  function build(){pickBox.innerHTML='';let s;
    if(mode===0)s=seg(KEYS.map(k=>U9.ANIONS[k].name+(U9.ANIONS[k].honors?' (H)':'')),i=>{ka=i;paint()},ka);
    else if(mode===1)s=seg(KEYS.map(k=>U9.ANIONS[k].acid+(U9.ANIONS[k].honors?' (H)':'')),i=>{ka=i;paint()},ka);
    else s=seg(U9.HYDROXIDES.map(h=>h.f),i=>{kb=i;paint()},kb);
    s.classList.add('u9wrap');s.setAttribute('aria-label',mode===0?'Choose an anion':mode===1?'Choose an acid':'Choose a base');
    pickBox.append(grp(mode===0?'Anion':mode===1?'Acid':'Base',s));rules.hidden=mode===2}
  const li=(lab,html)=>{const e=el('li','on','<b>'+lab+'</b>'+html);steps.append(e)};
  function paint(){steps.innerHTML='';
    if(mode<2){const k=KEYS[ka],a=U9.ANIONS[k],f=U9.acidFormula(k);
      rules.querySelectorAll('li').forEach(e=>e.classList.toggle('on',e.dataset.k===a.kind));
      const ox=a.kind!=='ide';
      const ending=a.kind==='ide'?'-ide':a.kind==='ate'?'-ate':'-ite';
      const built=a.kind==='ide'?'hydro + '+a.root+' + ic':a.root+' + '+(a.kind==='ate'?'ic':'ous');
      if(mode===0){
        li('1 · The anion',`${a.name}, ${a.ion}: ${ox?'it contains oxygen, and its name ends in '+ending:'no oxygen, and its name ends in -ide'}.`);
        li('2 · The rule',a.kind==='ide'?'hydro- + root + -ic acid':a.kind==='ate'?'drop -ate, add -ic acid':'drop -ite, add -ous acid');
        li('3 · The name',`${built} → <b>${a.acid}</b>`+(a.note?' <span class="muted">'+a.note+'</span>':''));
        li('4 · The formula',`a ${-a.z}− charge needs ${nH(a.z)}: <b>${f}</b>`+(k==='CH3COO'?' (HC₂H₃O₂ in the rule\'s order)':''));
      }else{
        li('1 · The name',`${a.acid}: ${a.kind==='ide'?'hydro- … -ic, so the anion ends in -ide':a.kind==='ate'?'-ic with no hydro-, so the anion ends in -ate':'-ous, so the anion ends in -ite'}.`);
        li('2 · The anion',`${a.name}, <b>${a.ion}</b>`+(a.fresh&&!a.honors?' <span class="muted">(new in this lesson)</span>':''));
        li('3 · The charge',`${-a.z}− means ${nH(a.z)} balance it.`);
        li('4 · The formula',`<b>${f}</b>`+(k==='CH3COO'?' (also written HC₂H₃O₂)':''));
      }
      rF.v.textContent=f;rN.v.textContent=a.acid;
      note.textContent=(a.honors?'(H) Honors: the chlorine series is not assessed. ':'')+'An acid name describes the compound dissolved in water. '+(a.kind==='ide'?`As a pure gas, ${f} is named hydrogen ${a.name}.`:`Oxyacids are named by their anion; the word hydrogen is not used.`)}
    else{const b=U9.HYDROXIDES[kb];rules.querySelectorAll('li').forEach(e=>e.classList.remove('on'));
      if(b.molecular){li('1 · The compound','NH₃ is molecular: it has no metal and no hydroxide ion.');li('2 · The name','It keeps its common name, <b>ammonia</b>.');
        li('3 · Why it is a base','In water it takes H⁺ from water molecules, leaving OH⁻ (Lesson 9.1).')}
      else{const m=b.f.match(/^([A-Z][a-z]?)/)[1],n=(b.f.match(/\)(.)$/)||[])[1];const cnt=n?'₂₃'.indexOf(n)+2:1;const stock=/\(I/.test(b.name);
        li('1 · The ions',`one ${m}${U9.chg(cnt)} ion (${b.name.replace(' hydroxide','')}) and ${cnt} hydroxide ion${cnt>1?'s':''}, OH⁻.`);
        li('2 · The name',`cation name + hydroxide${stock?', with a Roman numeral for the metal\'s charge (Unit 4)':''}: <b>${b.name}</b>`);
        li('3 · The formula',`${cnt} OH⁻ balance a ${cnt}+ ion${cnt>1?'; parentheses keep each hydroxide ion whole':''}: <b>${b.f}</b>`)}
      rF.v.textContent=b.f;rN.v.textContent=b.name;
      note.textContent='Bases that are metal hydroxides are named by the same rules as any ionic compound from Unit 4.'}}
  build();paint();return{root}};
})();
