/* Lesson 9.4 missions. Every case carries an objective ID. Strong acids and bases: OpenStax §14.3 (Figure 14.6). Values at
   25 °C, calculated from the unit data (U2.U9.solve; Ka for HNO₂ from the CRC pKa 3.25; acetic acid 1.8 × 10⁻⁵; NH₃ Kb
   1.8 × 10⁻⁵), water's own ions ignored: 0.10 M HNO₂ [H₃O⁺] 7.2 × 10⁻³ M, pH 2.14; 0.050 M HClO₄ pH 1.30; 0.10 M H₃PO₄
   first step [H₃O⁺] 2.3 × 10⁻² M, pH 1.64; 1.0 M NH₃ [OH⁻] 4.2 × 10⁻³ M (0.42%), pH 11.63; 0.050 M acetic acid [H₃O⁺]
   9.4 × 10⁻⁴ M, pH 3.03; 0.10 M acetic acid pH 2.88; 0.050 M NaOH pH 12.70; 0.050 M NH₃ pH 10.97; 0.0050 M Ba(OH)₂ pH 12.00
   and KOH pH 11.70; 0.0010 M HNO₃ pH 3.00; 0.0010 M NaOH pH 11.00. At 20 °C by mass (CRC, as in Unit 8): 0.5% HCl, about
   0.14 M, 45.1 mS/cm; 5% acetic acid, about 0.83 M, 1.2 mS/cm. No case asks for a worked example's or a reading item's
   answer. A num's wrong:[…] lists the values the usual wrong paths give; each lies outside the tolerance. A hidden .sslip in
   a prompt gives U2.U9.missions() the slips it names. Pick buttons keep their order on the page; decide options are
   shuffled, and kept close in length. */
(function(){
U2.U9.missions();
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const fm=s=>`<p class="u9eq">${s}</p>`;
const ACID='Even dilute acids irritate the eyes and skin: wear goggles and gloves. The teacher prepares every acid solution, and only the teacher tests hydrochloric acid.';
const BASE='Bases such as sodium hydroxide also harm the eyes and skin, even when dilute.';
const S=['s','Strong',''],W=['w','Weak',''],X=['x','Cannot tell from the data',''];

window.MISSIONS={order:['sw','same','conc'],noCaseTab:true,
sw:{title:'Strong or weak',sub:'How completely each one ionizes',intro:'Four solutions at 25 °C. A strong acid or base ionizes essentially completely in water; a weak one ionizes only partly. Use the list of strong acids and bases, and the data: percent ionized = ([H₃O⁺] formed ÷ starting concentration) × 100%.',
 pickLabel:'Classify',pickTeks:'C.12(C)',pickQ:'Is the solute strong or weak?',
 next:'Next: Same molarity, different pH',
 cases:[
 {id:'s-1',obj:'9.4.2',ctx:'The stockroom shelf',title:'0.10 M nitrous acid',
  ev:`<p>In 0.10 M nitrous acid, HNO₂, the calculated <b>[H₃O⁺] = 7.2 × 10⁻³ M</b>.</p><p class="u9note">${ACID}</p>`,
  num:{p:'What percent of the nitrous acid is ionized?'+slip(7.2,0.1,'0.072:pct'),unit:'%',ans:7.2,tol:0.1,wrong:[0.072],why:'(7.2 × 10⁻³ ÷ 0.10) × 100% = 7.2%. The other 92.8% stays as HNO₂ molecules.',hint:'Not yet. Divide [H₃O⁺] by 0.10 M, then multiply by 100.'},
  pick:{ans:'w',opts:[S,W,X],why:'Only 7.2% ionizes: a weak acid.',no:'Not quite. Does nitrous acid ionize essentially completely?'},
  q:'Nitric acid, HNO₃, has one O more than nitrous acid. Which of the two is strong?',opts:[['Nitric acid: it is on the list of strong acids.',1,'Correct. HNO₃ is one of the six strong acids; HNO₂ ionizes only partly.'],['Nitrous acid: fewer O atoms hold the H less tightly.',0,'Use the list of strong acids: HNO₃ is on it, HNO₂ is not.'],['Both: acids of the same elements share a strength.',0,'Same elements, different acids. HNO₃ is strong and HNO₂ weak.'],['Neither: acids of nitrogen are all weak in water.',0,'Nitric acid, HNO₃, is on the list of strong acids.']]},
 {id:'s-2',obj:'9.4.1',ctx:'A bottle on the shelf',title:'0.050 M perchloric acid',
  ev:`<p>Perchloric acid, HClO₄, is on OpenStax’s list of six strong acids. A solution is <b>0.050 M</b>.</p><p class="u9note">${ACID}</p>`,
  num:{p:'What is the pH of the solution?'+slip(1.30,0.006,'-1.3:sign|3.0:ln|2:exp'),unit:'',ans:1.30,tol:0.006,wrong:[-1.3,3.0,2],why:'Strong: [H₃O⁺] = 0.050 M = 5.0 × 10⁻² M, and −log(5.0 × 10⁻²) = 1.30.',hint:'Not yet. A strong acid gives [H₃O⁺] equal to its concentration. Then take −log.'},
  pick:{ans:'s',opts:[W,X,S],why:'Perchloric acid is on the list of strong acids: it ionizes essentially completely.',no:'Not quite. Check the list of six strong acids.'},
  q:'What does the solution hold?',opts:[['H₃O⁺ and ClO₄⁻ ions, with almost no HClO₄ left',1,'Correct. Essentially every molecule has given its H⁺ to water.'],['Mostly HClO₄ molecules, with a few ions',0,'That describes a weak acid. HClO₄ is strong.'],['ClO₄⁻ ions and free H atoms, with no water involved',0,'The H⁺ is taken by water, as H₃O⁺.'],['Equal amounts of HClO₄ molecules and ions',0,'A strong acid ionizes essentially completely.']]},
 {id:'s-3',obj:'9.4.1',ctx:'Three hydrogens',title:'0.10 M phosphoric acid',
  ev:`<p>Phosphoric acid, H₃PO₄, has three H atoms that can ionize, one at a time. In 0.10 M phosphoric acid, the first step gives a calculated <b>[H₃O⁺] = 2.3 × 10⁻² M</b>; the later steps add very little.</p><p class="u9note">${ACID}</p>`,
  num:{p:'What is the pH of the solution?'+slip(1.64,0.006,'-1.64:sign|3.77:ln|2:exp|1:weakFull'),unit:'',ans:1.64,tol:0.006,wrong:[-1.64,3.77,2,1],why:'−log(2.3 × 10⁻²) = 1.64. 0.10 M HCl, a strong acid, would be 1.00.',hint:'Not yet. Use the [H₃O⁺] given: −log(2.3 × 10⁻²).'},
  pick:{ans:'w',opts:[S,X,W],why:'Even the first step is far from complete: [H₃O⁺] is under a quarter of 0.10 M. Weak.',no:'Not quite. Compare [H₃O⁺] with the acid’s 0.10 M.'},
  q:'Phosphoric acid has three H atoms and HCl only one. Why is HCl the strong acid?',opts:[['Strength is how completely it ionizes, not its H count.',1,'Correct. HCl ionizes essentially completely; H₃PO₄ only partly, even in its first step.'],['HCl has fewer H atoms, so each one leaves more easily.',0,'H count does not decide strength. What matters is how completely the acid ionizes.'],['H₃PO₄ is a base, because it holds a phosphate ion.',0,'H₃PO₄ is an acid: it gives H⁺ to water. It is a weak one.'],['HCl is always the more concentrated of the two solutions.',0,'Concentration is a separate question. At the same molarity, HCl still ionizes more.']]},
 {id:'s-4',obj:'9.4.4',ctx:'A 1.0 M solution',title:'1.0 M ammonia',
  ev:`<p>In 1.0 M aqueous ammonia, the calculated <b>[OH⁻] = 4.2 × 10⁻³ M</b>.</p>${fm('NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)')}<p class="u9note">${BASE}</p>`,
  num:{p:'What percent of the ammonia has reacted?'+slip(0.42,0.01,'0.0042:pct'),unit:'%',ans:0.42,tol:0.01,wrong:[0.0042],why:'(4.2 × 10⁻³ ÷ 1.0) × 100% = 0.42%. More than 99% stays as NH₃ molecules.',hint:'Not yet. Divide [OH⁻] by 1.0 M, then multiply by 100.'},
  pick:{ans:'w',opts:[W,S,X],why:'Under half of one percent reacts: a weak base.',no:'Not quite. Does ammonia react essentially completely?'},
  q:'The solution is concentrated. Why is ammonia still called weak?',opts:[['Weak means it reacts only partly, at any molarity.',1,'Correct. Strength and concentration are separate questions.'],['Weak means the solution has little ammonia in it.',0,'That would be dilute. This solution is 1.0 M, concentrated.'],['Weak means it reacts slowly, taking hours to form any ions.',0,'Weak describes how much reacts, not how fast. Only a small fraction of the ammonia reacts.'],['Weak means it holds no OH⁻ ions at all.',0,'It holds some OH⁻: 4.2 × 10⁻³ M. Weak means only a small fraction reacts.']]}
 ]},

same:{title:'Same molarity, different pH',sub:'Comparing solutes at one concentration',intro:'Four pairs, each at one molarity and 25 °C. At the same concentration, a strong acid gives more H₃O⁺, and a lower pH, than a weak one; a strong base gives more OH⁻, and a higher pH. The number of H⁺ or OH⁻ each unit gives matters too.',
 pickLabel:'Compare',pickTeks:'C.12(C)',pickQ:'Which solution has the lower pH?',
 next:'Next: Strength against concentration',
 cases:[
 {id:'m-1',obj:'9.4.2',ctx:'Two beakers, 0.050 M each',title:'Hydrochloric acid against acetic acid',
  ev:`<p>Calculated at 25 °C: 0.050 M HCl has <b>[H₃O⁺] = 5.0 × 10⁻² M</b>; 0.050 M acetic acid has <b>[H₃O⁺] = 9.4 × 10⁻⁴ M</b>.</p>`,
  num:{p:'How many times as much H₃O⁺ does the HCl hold?'+slip(53.2,0.6,'0.0188:flip|0.049:subRatio'),unit:'times',ans:53.2,tol:0.6,wrong:[0.0188,0.049],why:'(5.0 × 10⁻²) ÷ (9.4 × 10⁻⁴) = 53 times.',hint:'Not yet. Divide the HCl’s [H₃O⁺] by the acetic acid’s.'},
  pick:{ans:'h',opts:[['a','Acetic acid',''],['h','HCl',''],['e','Both the same','']],why:'More H₃O⁺, lower pH: HCl, at pH 1.30, against about 3.03.',no:'Not quite. The solution with more H₃O⁺ has the lower pH.'},
  q:'Both solutions are 0.050 M. Why do they differ by about 53 times?',opts:[['HCl ionizes fully; acetic acid only about 2%.',1,'Correct. Same amount dissolved, different fraction ionized: 9.4 × 10⁻⁴ ÷ 0.050 is about 1.9%.'],['The HCl solution holds 53 times as much acid.',0,'Both hold 0.050 mol of acid per liter. Only the fraction ionized differs.'],['Acetic acid gives up all four of its H atoms.',0,'Acetic acid gives up only one H, and only from a small fraction of its molecules.'],['HCl molecules each give up 53 H⁺ ions.',0,'Each HCl gives one H⁺. Nearly every HCl does; few acetic acid molecules do.']]},
 {id:'m-2',obj:'9.4.2',ctx:'Two weak acids, 0.10 M each',title:'Nitrous acid against acetic acid',
  ev:`<p>Calculated at 25 °C: 0.10 M nitrous acid has <b>[H₃O⁺] = 7.2 × 10⁻³ M</b>; 0.10 M acetic acid has pH <b>2.88</b>.</p>`,
  num:{p:'What is the pH of the nitrous acid?'+slip(2.14,0.006,'-2.14:sign|4.93:ln|3:exp|1:weakFull'),unit:'',ans:2.14,tol:0.006,wrong:[-2.14,4.93,3,1],why:'−log(7.2 × 10⁻³) = 2.14.',hint:'Not yet. Use the [H₃O⁺] given: −log(7.2 × 10⁻³).'},
  pick:{ans:'n',opts:[['e','Both the same',''],['a','Acetic acid',''],['n','Nitrous acid','']],why:'2.14 is lower than 2.88: nitrous acid.',no:'Not quite. Compare 2.14 with 2.88.'},
  q:'Both are weak acids. What does the difference in pH show?',opts:[['Nitrous acid ionizes a larger fraction.',1,'Correct. About 7.2% against 1.3%: both weak, but nitrous acid is the stronger of the two.'],['Nitrous acid is a strong acid after all.',0,'7.2% is far from complete. It is weak, but less weak than acetic acid.'],['The nitrous acid solution is more concentrated.',0,'Both are 0.10 M. The difference is in the fraction ionized.'],['Acetic acid forms no H₃O⁺ at all.',0,'It forms some: pH 2.88 means [H₃O⁺] = 1.3 × 10⁻³ M.']]},
 {id:'m-3',obj:'9.4.4',ctx:'Two bases, 0.050 M each',title:'Sodium hydroxide against ammonia',
  ev:`<p>A strong base and a weak base, both <b>0.050 M</b> at 25 °C. The ammonia calculates to pH <b>10.97</b>.</p><p class="u9note">${BASE}</p>`,
  num:{p:'What is the pH of 0.050 M NaOH?'+slip(12.70,0.006,'1.3:ohAsH|-12.7:sign'),unit:'',ans:12.70,tol:0.006,wrong:[1.3,-12.7],why:'[OH⁻] = 0.050 M, so [H₃O⁺] = (1.0 × 10⁻¹⁴) ÷ 0.050 = 2.0 × 10⁻¹³ M and pH = 12.70.',hint:'Not yet. Find [H₃O⁺] = (1.0 × 10⁻¹⁴) ÷ [OH⁻], then take −log.'},
  pick:{q:'Which solution has the higher pH?',ans:'s',opts:[['s','Sodium hydroxide',''],['a','Ammonia',''],['e','Both the same','']],why:'NaOH makes far more OH⁻, so its pH is higher: 12.70 against 10.97.',no:'Not quite. Which base makes more OH⁻?'},
  q:'Why does the same molarity give such different pH values?',opts:[['NaOH gives OH⁻ from every unit; NH₃ from very few.',1,'Correct. Strong against weak: about 53 times as much OH⁻ in the NaOH.'],['NH₃ holds more water, which lowers its pH.',0,'Both are dilute water solutions. The difference is how much OH⁻ each base makes.'],['NaOH is more concentrated than the ammonia.',0,'Both are 0.010 M. The difference is strength.'],['Ammonia is an acid, so its pH must be the lower one.',0,'Ammonia is a base: its pH is above 7, but lower than NaOH’s.']]},
 {id:'m-4',obj:'9.4.4',ctx:'Two strong bases, 0.0050 M each',title:'Barium hydroxide against potassium hydroxide',
  ev:`<p>Both are strong bases at <b>0.0050 M</b> and 25 °C. The KOH solution has pH <b>11.70</b>.</p><p class="u9note">${BASE}</p>`,
  num:{p:'What is the pH of 0.0050 M Ba(OH)₂?'+slip(12.00,0.006,'11.7:noSub|2:ohAsH'),unit:'',ans:12.00,tol:0.006,wrong:[11.7,2],why:'Each Ba(OH)₂ gives two OH⁻: [OH⁻] = 0.010 M, [H₃O⁺] = 1.0 × 10⁻¹² M, pH 12.00.',hint:'Not yet. How many OH⁻ does each Ba(OH)₂ give?'},
  pick:{q:'Which solution has the higher pH?',ans:'b',opts:[['e','Both the same: both strong',''],['k','KOH',''],['b','Ba(OH)₂','']],why:'Ba(OH)₂ gives twice the OH⁻ at the same molarity: pH 12.00 against 11.70.',no:'Not quite. Count the OH⁻ each formula unit gives.'},
  q:'Both bases are strong. Why do their pH values differ?',opts:[['Each Ba(OH)₂ gives two OH⁻; each KOH gives one.',1,'Correct. Same molarity and strength, but twice the OH⁻ per liter.'],['Ba(OH)₂ is a stronger base than KOH.',0,'Both dissociate completely. The difference is the number of OH⁻ per unit.'],['KOH is a weak base, so it makes less OH⁻ per liter.',0,'KOH is on the list of strong bases.'],['Barium ions raise the pH by themselves.',0,'Ba²⁺ is a spectator. The OH⁻ ions set the pH.']]}
 ]},

conc:{title:'Strength against concentration',sub:'Two questions about every solution',intro:'Four comparisons. Concentration says how much is dissolved in each liter; strength says what fraction of it ionizes. A pH or a conductivity reading depends on both.',
 pickLabel:'Compare',pickTeks:'C.12(C)',pickQ:'Which solution has more solute per liter?',
 next:'Next: Lesson 9.5, Neutralization and titration.',
 cases:[
 {id:'q-1',obj:'9.4.3',ctx:'CRC data at 20 °C, as in Unit 8',title:'A conductivity meter',
  ev:`<p>At 20 °C, 0.5% hydrogen chloride by mass, about <b>0.14 M</b>, reads <b>45.1 mS/cm</b>. 5% acetic acid by mass, about as concentrated as vinegar and about <b>0.83 M</b>, reads <b>1.2 mS/cm</b>.</p><p class="u9note">${ACID}</p>`,
  num:{p:'How many times as well does the HCl solution conduct?'+slip(37.6,0.5,'0.0266:flip|43.9:subRatio'),unit:'times',ans:37.6,tol:0.5,wrong:[0.0266,43.9],why:'45.1 ÷ 1.2 = 37.6, about 38 times.',hint:'Not yet. Divide the HCl reading by the acetic acid reading.'},
  pick:{ans:'a',opts:[['h','The HCl solution',''],['a','The acetic acid',''],['e','About the same','']],why:'About 0.83 M against 0.14 M: about six times as much acetic acid per liter.',no:'Not quite. Compare the molarities, not the readings.'},
  q:'Which statement fits both readings?',opts:[['A dilute strong acid outconducts a concentrated weak one.',1,'Correct. HCl ionizes fully; most acetic acid stays as molecules, which carry no current.'],['The more concentrated solution always conducts the better.',0,'Here the more concentrated solution conducts about 38 times less.'],['Acetic acid is a nonelectrolyte, since it reads so low.',0,'It reads well above water, so it forms some ions: a weak electrolyte.'],['HCl conducts better because it is more concentrated.',0,'HCl is the less concentrated one here. It conducts better because it is strong.']]},
 {id:'q-2',obj:'9.4.3',ctx:'Calculated at 25 °C',title:'A weak acid with the lower pH',
  ev:`<p>0.10 M acetic acid calculates to pH <b>2.88</b>. The other beaker holds <b>0.0010 M</b> nitric acid, a strong acid.</p><p class="u9note">${ACID}</p>`,
  num:{p:'What is the pH of the 0.0010 M nitric acid?'+slip(3.00,0.006,'-3:sign|6.91:ln'),unit:'',ans:3.00,tol:0.006,wrong:[-3,6.91],why:'Strong: [H₃O⁺] = 1.0 × 10⁻³ M, so pH = 3.00.',hint:'Not yet. A strong acid gives [H₃O⁺] equal to its concentration.'},
  pick:{q:'Which solution has the lower pH?',ans:'a',opts:[['n','The nitric acid',''],['e','Both the same',''],['a','The acetic acid','']],why:'2.88 is below 3.00: the acetic acid, though weak.',no:'Not quite. Compare 2.88 with 3.00.'},
  q:'How can the weak acid have the lower pH?',opts:[['It holds a hundred times as much acid per liter.',1,'Correct. Only about 1.3% ionizes, but 1.3% of 0.10 M is more than all of 0.0010 M.'],['Acetic acid becomes a strong acid when it is concentrated.',0,'Strength does not change with concentration here; acetic acid is still weak.'],['Nitric acid is weak when it is this dilute.',0,'Nitric acid is strong at any concentration in this course: it ionizes fully.'],['The pH values must have been mixed up.',0,'They are right. pH depends on concentration as well as strength.']]},
 {id:'q-3',obj:'9.4.3',ctx:'Four labels',title:'Two words for every bottle',
  ev:`<p>Four bottles are labeled: <b>12 M hydrochloric acid</b>, <b>0.010 M hydrochloric acid</b>, <b>6.0 M acetic acid</b> and <b>0.010 M acetic acid</b>.</p><p class="u9note">${ACID}</p>`,
  pick:{q:'Which bottle is concentrated and weak?',ans:'c',opts:[['a','0.010 M hydrochloric acid',''],['c','6.0 M acetic acid',''],['b','12 M hydrochloric acid','']],why:'A lot of acid per liter, and acetic acid ionizes only partly.',no:'Not quite. Concentrated: a lot per liter. Weak: ionizes only partly.'},
  q:'Which statement about the two hydrochloric acid bottles is true?',opts:[['Same strength, different concentrations',1,'Correct. Same acid, so the same strength; only the amount per liter differs.'],['Same concentration, different strengths',0,'12 M and 0.010 M are very different concentrations. The acid, and so its strength, is the same.'],['The 12 M bottle holds the stronger acid',0,'It holds more acid per liter: more concentrated, not stronger.'],['The 0.010 M bottle holds a weak acid',0,'Dilute is not weak. HCl ionizes essentially completely at any molarity.']]},
 {id:'q-4',obj:'9.4.4',ctx:'Calculated at 25 °C',title:'A weak base with the higher pH',
  ev:`<p>1.0 M ammonia calculates to pH <b>11.63</b>. The other beaker holds <b>0.0010 M</b> sodium hydroxide, a strong base.</p><p class="u9note">${BASE}</p>`,
  num:{p:'What is the pH of the 0.0010 M NaOH?'+slip(11.00,0.006,'3:ohAsH|-11:sign'),unit:'',ans:11.00,tol:0.006,wrong:[3,-11],why:'[OH⁻] = 1.0 × 10⁻³ M, so [H₃O⁺] = 1.0 × 10⁻¹¹ M and pH = 11.00.',hint:'Not yet. Find [H₃O⁺] from Kw, then take −log.'},
  pick:{q:'Which solution has the higher pH?',ans:'a',opts:[['a','The ammonia',''],['n','The sodium hydroxide',''],['e','Both the same','']],why:'11.63 is above 11.00: the ammonia, though weak.',no:'Not quite. Compare 11.63 with 11.00.'},
  q:'Why does the weak base have the higher pH here?',opts:[['It holds a thousand times as much base per liter.',1,'Correct. Only 0.42% reacts, but 0.42% of 1.0 M is more than all of 0.0010 M.'],['Ammonia is a strong base when concentrated.',0,'Ammonia is weak at any concentration: only 0.42% reacts here.'],['Sodium hydroxide is weak when dilute.',0,'NaOH is strong: it dissociates completely at any concentration in this course.'],['Ammonia releases OH⁻ ions straight from its own molecules.',0,'NH₃ has no OH⁻. It takes H⁺ from water, leaving OH⁻.']]}
 ]}
};
})();
