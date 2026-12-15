/* Lesson 10.5 missions. Every case carries an objective ID. ΔH values (kJ, 25 °C, products CO2(g) and H2O(l) unless
   named): CH4 −890.8, H2 −285.8 (to H2O(l)) and −241.8 (to H2O(g)), C −393.5, C2H5OH −1366.8, isooctane −5465.5 (OpenStax
   Table 5.2; H2O(g) from NIST); C3H8 −2219.2 (NIST); 4Fe + 3O2 → 2Fe2O3 −1648.4 (Appendix G). Course molar masses. A num's
   wrong:[…] lists the values the usual wrong paths give; each lies outside the tolerance. A hidden .sslip in a prompt gives
   U2.thermo.missions() the slips it names. Pick buttons keep their order on the page, so the answer's place varies from
   case to case; decide options are shuffled, and kept close in length. */
(function(){
U2.thermo.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const eq=s=>`<p class="eqn">${s}</p>`;

window.MISSIONS={order:['read','mass','fuel'],noCaseTab:true,
read:{title:'Read the equation',sub:'Moles, states, scaling and reversing',intro:'Five thermochemical equations from Texas homes, a lab and a hand warmer. For each, read what the ΔH belongs to, then change the equation and ΔH together. Multiply the coefficients and ΔH is multiplied; reverse the equation and ΔH changes sign.',
 pickLabel:'Read it',pickTeks:'C.13(C)',pickQ:'What does the equation say?',
 next:'Next: Heat from a mass',
 cases:[
 {id:'e-1',obj:'10.5.1',ctx:'A city gas line',title:'Methane in a furnace',
  ev:`<p>A home furnace burns natural gas, mostly methane:</p>`+eq(`CH<sub>4</sub>(g) + 2O<sub>2</sub>(g) → CO<sub>2</sub>(g) + 2H<sub>2</sub>O(l)<br>ΔH${NB}=${NB}−890.8${NB}kJ`),
  num:{p:'What is ΔH when 3 mol of CH₄ burns, in kJ?'+slip(-2672.4,3,'-890.8:notScaled|2672.4:sign'),unit:'kJ',ans:-2672.4,tol:3,wrong:[-890.8,2672.4],why:`Three times the moles: 3 × (−890.8) = −2,672.4${NB}kJ.`,hint:'Not yet. ΔH is for 1 mol of CH₄. Three moles release three times as much.'},
  pick:{q:'What do the coefficients 1 and 2 count?',ans:'m',opts:[['g','Grams of each substance',''],['m','Moles of each substance',''],['a','Atoms in each formula','']],why:'Coefficients count moles: 1 mol CH₄ with 2 mol O₂.',no:'Not quite. ΔH is for amounts large enough to measure.'},
  q:'Why is ΔH written after the whole equation, not after one formula?',opts:[['It belongs to the reaction as written',1,'Correct. It is −890.8 kJ per 1 mol CH₄, per 2 mol O₂, per 1 mol CO₂ and per 2 mol H₂O.'],['It belongs only to the methane that burns',0,'It makes a ratio with every substance, through each coefficient.'],['It is the heat stored in the products',0,'ΔH is the heat the reaction releases or absorbs, not a stored amount.']]},
 {id:'e-2',obj:'10.5.1',ctx:'A rural propane tank',title:'Propane and its oxygen',
  ev:`<p>A farmhouse heater burns propane from the tank in the yard:</p>`+eq(`C<sub>3</sub>H<sub>8</sub>(g) + 5O<sub>2</sub>(g) → 3CO<sub>2</sub>(g) + 4H<sub>2</sub>O(l)<br>ΔH${NB}=${NB}−2,219.2${NB}kJ`),
  num:{p:'What is ΔH per mole of O₂ used, in kJ?'+slip(-443.84,2.2,'-2219.2:coef|443.84:sign'),unit:'kJ',ans:-443.84,tol:2.2,wrong:[-2219.2,443.84],why:`−2,219.2${NB}kJ / 5${NB}mol O₂ = −443.8${NB}kJ per mole of O₂.`,hint:'Not yet. Five moles of O₂ share the 2,219.2 kJ.'},
  pick:{q:'How many moles of O₂ share the 2,219.2 kJ?',ans:'5',opts:[['1','1 mol',''],['3','3 mol',''],['5','5 mol','']],why:'The coefficient of O₂ is 5.',no:'Not quite. Read the coefficient in front of O₂.'},
  q:'Methane gives −445.4 kJ per mole of O₂. What does the comparison show?',opts:[['Per mole of O₂, the two are almost equal',1,'Correct. −443.8 against −445.4 kJ: per mole of oxygen used, these fuels are close.'],['Propane gives 2.5 times as much per mole of O₂',0,'That holds per mole of fuel. Propane also uses 2.5 times the oxygen.'],['Methane gives twice as much per mole of O₂',0,'The two values differ by less than 1%.']]},
 {id:'e-3',obj:'10.5.1',ctx:'A school lab',title:'Hydrogen to vapor',
  ev:`<p>In a lab, hydrogen burns and the water leaves as hot vapor:</p>`+eq(`H<sub>2</sub>(g) + ½O<sub>2</sub>(g) → H<sub>2</sub>O(g)<br>ΔH${NB}=${NB}−241.8${NB}kJ`),
  num:{p:'What is ΔH when 4 mol of H₂ burns to vapor, in kJ?'+slip(-967.2,3,'-1143.2:state|-241.8:notScaled|967.2:sign'),unit:'kJ',ans:-967.2,tol:3,wrong:[-1143.2,-241.8,967.2],why:`4 × (−241.8) = −967.2${NB}kJ. Liquid water would give 4 × (−285.8) = −1,143.2${NB}kJ.`,hint:'Not yet. Use the vapor value, −241.8 kJ per mole of H₂, four times.'},
  pick:{q:'Which state symbol must the water carry here?',ans:'g',opts:[['l','(l)',''],['aq','(aq)',''],['g','(g)','']],why:'The water leaves as vapor: H₂O(g).',no:'Not quite. The water leaves as hot vapor.'},
  q:'Why must the equation name the water’s state?',opts:[['Liquid water would add 44.0 kJ per mole',1,'Correct. Condensing releases 44.0 kJ/mol at 25 °C: −285.8 against −241.8.'],['Vapor and liquid have different formulas',0,'Both are H₂O. Only the state symbol differs.'],['States matter only for solids',0,'Every state matters. Here it changes ΔH by 44.0 kJ.']]},
 {id:'e-4',obj:'10.5.2',ctx:'A science fair',title:'Splitting water',
  ev:`<p>A student splits water with a battery. Burning hydrogen is:</p>`+eq(`2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(l)<br>ΔH${NB}=${NB}−571.6${NB}kJ`)+`<p>The student wants ΔH for H<sub>2</sub>O(l) → H<sub>2</sub>(g) + ½O<sub>2</sub>(g).</p>`,
  num:{p:'What is ΔH for the student’s equation, in kJ?'+slip(285.8,1,'-285.8:reverseSign|571.6:notScaled'),unit:'kJ',ans:285.8,tol:1,wrong:[-285.8,571.6],why:`Reversed and halved: −½ × (−571.6) = +285.8${NB}kJ.`,hint:'Not yet. Reverse the equation (change the sign), then halve it.'},
  pick:{q:'Does splitting water release or absorb heat?',ans:'n',opts:[['n','It absorbs heat',''],['x','It releases heat','']],why:'It is burning hydrogen reversed: ΔH > 0.',no:'Not quite. Reverse an exothermic reaction and you get…'},
  q:'Why does splitting 2 mol of water take exactly 571.6 kJ?',opts:[['It is burning hydrogen run backward',1,'Correct. Same size, opposite sign: energy is conserved around the loop.'],['Splitting always takes twice as much',0,'Then a loop of the two would make energy from nothing.'],['Water’s bonds hold 571.6 kJ of stored heat',0,'Bonds do not store heat. The value comes from reversing the burning.']]},
 {id:'e-5',obj:'10.5.2',ctx:'A hand warmer',title:'Rust per mole of Fe₂O₃',
  ev:`<p>A hand warmer’s iron rusts:</p>`+eq(`4Fe(s) + 3O<sub>2</sub>(g) → 2Fe<sub>2</sub>O<sub>3</sub>(s)<br>ΔH${NB}=${NB}−1,648.4${NB}kJ`)+`<p>OpenStax writes it per mole of rust: 2Fe(s) + <sup>3</sup>⁄<sub>2</sub>O<sub>2</sub>(g) → Fe<sub>2</sub>O<sub>3</sub>(s).</p>`,
  num:{p:'What is ΔH for the OpenStax equation, in kJ?'+slip(-824.2,1,'-1648.4:notScaled|824.2:sign'),unit:'kJ',ans:-824.2,tol:1,wrong:[-1648.4,824.2],why:`Halved: ½ × (−1,648.4) = −824.2${NB}kJ, the enthalpy of formation of Fe₂O₃.`,hint:'Not yet. Every coefficient was halved, and the direction is the same.'},
  pick:{q:'What turns the first equation into the second?',ans:'h',opts:[['r','Reverse it',''],['h','Multiply by ½',''],['2','Multiply by 2','']],why:'4 → 2, 3 → 3/2, 2 → 1: every coefficient is halved.',no:'Not quite. Compare each coefficient.'},
  q:'Why may an equation have 3/2 O₂ in it?',opts:[['Coefficients count moles; 1.5 mol is fine',1,'Correct. Half a mole is real; half a molecule is not.'],['Oxygen molecules react in halves in this reaction',0,'Molecules do not split in halves. Coefficients count moles.'],['ΔH does not depend on the coefficients at all',0,'It does: halving the coefficients halves ΔH.']]}
 ]},
mass:{title:'Heat from a mass',sub:'Grams to moles, then the mole ratio with ΔH',intro:'Four jobs that start from a mass. For each, change grams to moles with the molar mass, then use ΔH over the substance’s own coefficient. Heat from an exothermic reaction is negative; when a mass is asked for, run the route backward.',
 pickLabel:'Plan it',pickTeks:'C.13(C) C.9(C)',pickQ:'Plan the route.',
 next:'Next: Compare the fuels',
 cases:[
 {id:'m-1',obj:'10.5.3',ctx:'A camp stove',title:'Propane for a pot of tea',
  ev:`<p>A camp stove burns <b>25.0${NB}g</b> of propane, C<sub>3</sub>H<sub>8</sub> (44.097${NB}g/mol).</p>`+eq(`C<sub>3</sub>H<sub>8</sub>(g) + 5O<sub>2</sub>(g) → 3CO<sub>2</sub>(g) + 4H<sub>2</sub>O(l)<br>ΔH${NB}=${NB}−2,219.2${NB}kJ`),
  num:{p:'Find q for the burning, in kJ, with its sign.'+slip(-1258.1,6.3,'-55480:grams|1258.1:sign'),unit:'kJ',ans:-1258.1,tol:6.3,wrong:[-55480,1258.1],why:`25.0 ÷ 44.097 = 0.5669${NB}mol; 0.5669 × (−2,219.2) = −1,258${NB}kJ.`,hint:'Not yet. Change 25.0 g to moles first, then multiply by −2,219.2 kJ per mole.'},
  pick:{q:'What is the first step?',ans:'m',opts:[['h','Multiply the grams by ΔH',''],['m','Change grams to moles',''],['c','Divide ΔH by the grams','']],why:'ΔH is per mole, so the mass must become moles first.',no:'Not quite. ΔH is in kJ per mole as written.'},
  q:'Why does less than 1,258 kJ reach the pot?',opts:[['Some heat goes into the air and the stove',1,'Correct. ΔH counts all the heat released; the pot catches part of it.'],['ΔH counts only the heat that reaches the pot',0,'ΔH counts all the heat the reaction releases.'],['The flame absorbs part of the heat itself',0,'The flame’s gases carry heat away into the air.']]},
 {id:'m-2',obj:'10.5.3',ctx:'A gas range',title:'Methane for a pot of soup',
  ev:`<p>Warming a pot of soup on a gas range takes <b>150${NB}kJ</b> of heat into the soup. Burning methane, CH<sub>4</sub> (16.043${NB}g/mol), releases <b>890.8${NB}kJ</b> per mole.</p>`,
  num:{p:'What mass of methane releases 150 kJ, in g?'+slip(2.701,0.014,'0.1684:molesOnly|8329:multiply'),unit:'g',ans:2.701,tol:0.014,wrong:[0.1684,8329],why:`150 ÷ 890.8 = 0.1684${NB}mol; 0.1684 × 16.043 = 2.70${NB}g.`,hint:'Not yet. Divide the heat by 890.8 kJ/mol to get moles, then multiply by 16.043 g/mol.'},
  pick:{q:'Which ratio turns kJ into moles of CH₄?',ans:'a',opts:[['b','890.8 kJ / 1 mol CH₄',''],['a','1 mol CH₄ / 890.8 kJ',''],['c','1 mol CH₄ / 16.043 kJ','']],why:'kJ must cancel, so kJ goes on the bottom.',no:'Not quite. Which ratio cancels kJ?'},
  q:'Not all of the flame’s heat reaches the soup. How does the real mass of methane compare?',opts:[['More than 2.70 g is needed',1,'Correct. Heat lost to the air must be made up by burning more fuel.'],['Exactly 2.70 g is needed',0,'That assumes every joule reaches the soup.'],['Less than 2.70 g is needed',0,'Lost heat means more fuel, not less.']]},
 {id:'m-3',obj:'10.5.3',ctx:'A hand warmer',title:'Heat from the rust made',
  ev:`<p>After a hand warmer cools, its pouch holds <b>8.00${NB}g</b> of Fe<sub>2</sub>O<sub>3</sub> (159.687${NB}g/mol) formed by the reaction.</p>`+eq(`4Fe(s) + 3O<sub>2</sub>(g) → 2Fe<sub>2</sub>O<sub>3</sub>(s)<br>ΔH${NB}=${NB}−1,648.4${NB}kJ`),
  num:{p:'Find q for the reaction, in kJ, with its sign.'+slip(-41.29,0.21,'-82.58:coef|-13187:grams|41.29:sign'),unit:'kJ',ans:-41.29,tol:0.21,wrong:[-82.58,-13187,41.29],why:`8.00 ÷ 159.687 = 0.05010${NB}mol Fe₂O₃; 0.05010 × (−1,648.4 ÷ 2) = −41.3${NB}kJ.`,hint:'Not yet. The −1,648.4 kJ goes with 2 mol of Fe₂O₃.'},
  pick:{q:'Which coefficient goes with Fe₂O₃?',ans:'2',opts:[['4','4',''],['3','3',''],['2','2','']],why:'2Fe₂O₃: the −1,648.4 kJ is per 2 mol of Fe₂O₃ formed.',no:'Not quite. Read the number in front of Fe₂O₃.'},
  q:'If the iron were a single nail rusting for months, how would the total heat compare?',opts:[['The same, just released more slowly',1,'Correct. ΔH depends on the amounts and states, not on how fast the reaction runs.'],['More: a slow reaction releases more in the end',0,'The speed changes how fast heat comes out, not how much.'],['Less: a nail holds less energy than powder',0,'The same mass of iron forming the same rust releases the same heat.']]},
 {id:'m-4',obj:'10.5.3',ctx:'A science fair',title:'Energy to split water',
  ev:`<p>The student’s electrolysis cell splits <b>9.00${NB}g</b> of water, H<sub>2</sub>O (18.015${NB}g/mol).</p>`+eq(`2H<sub>2</sub>O(l) → 2H<sub>2</sub>(g) + O<sub>2</sub>(g)<br>ΔH${NB}=${NB}+571.6${NB}kJ`),
  num:{p:'Find q for the splitting, in kJ, with its sign.'+slip(142.8,0.71,'285.6:coef|-142.8:sign|5144:grams'),unit:'kJ',ans:142.8,tol:0.71,wrong:[285.6,-142.8,5144],why:`9.00 ÷ 18.015 = 0.4996${NB}mol; 0.4996 × (571.6 ÷ 2) = +142.8${NB}kJ.`,hint:'Not yet. The +571.6 kJ goes with 2 mol of water.'},
  pick:{q:'Is heat absorbed or released?',ans:'n',opts:[['x','Released',''],['n','Absorbed','']],why:'ΔH is positive: splitting water absorbs energy.',no:'Not quite. Look at the sign of ΔH.'},
  q:'The hydrogen is later burned back to liquid water. What heat comes back?',opts:[['142.8 kJ, released',1,'Correct. The reverse reaction releases what the forward one absorbed.'],['More, because flames are hot',0,'Energy is conserved: the same amounts give the same heat.'],['None: it was used up',0,'Energy is not used up. Burning the hydrogen releases it again.']]}
 ]},
fuel:{title:'Compare the fuels',sub:'Per mole, per gram, and grams for the job',intro:'Four fuel questions from Texas homes, cars and backyards. For each, turn heat per mole into heat per gram by dividing by the molar mass, then compare. Products are CO₂(g) and H₂O(l) at 25 °C; gasoline is modeled as isooctane and charcoal as carbon.',
 pickLabel:'Compare',pickTeks:'C.13(C)',pickQ:'Which fuel?',
 next:'That completes Lesson 10.5 and the five lessons of Unit 10.',
 cases:[
 {id:'u-1',obj:'10.5.4',ctx:'Gas or propane?',title:'The same heat from methane',
  ev:`<p>A family compares fuels. Propane releases <b>50.3${NB}kJ/g</b>; methane <b>55.5${NB}kJ/g</b> (2,219.2 and 890.8${NB}kJ/mol).</p>`,
  num:{p:'What mass of methane releases as much heat as 1.00 kg (1,000 g) of propane, in g?'+slip(906.3,4.5,'1103:ratio|2491:perMolGram'),unit:'g',ans:906.3,tol:4.5,wrong:[1103,2491],why:`1,000 × 50.33 = 50,330${NB}kJ; 50,330 ÷ 55.53 = 906${NB}g of methane.`,hint:'Not yet. Find the heat from 1,000 g of propane, then divide by methane’s kJ per gram.'},
  pick:{q:'Per gram, which releases more heat?',ans:'m',opts:[['p','Propane',''],['s','Both the same',''],['m','Methane','']],why:'55.5 against 50.3 kJ/g: methane, though propane wins per mole.',no:'Not quite. Compare the kJ/g values.'},
  q:'Why might a rural home still choose propane?',opts:[['A tank can hold it as a liquid under pressure',1,'Correct. Methane stays a gas at room temperature, so it usually comes by pipeline.'],['Propane releases more heat per gram than methane',0,'It releases less: 50.3 against 55.5 kJ/g.'],['Methane will not burn well in cold weather',0,'Methane burns in any weather. Storage is the difference.']]},
 {id:'u-2',obj:'10.5.4',ctx:'At the pump',title:'Ethanol in the blend',
  ev:`<p>Model gasoline as isooctane, <b>47.8${NB}kJ/g</b>. Ethanol, C<sub>2</sub>H<sub>5</sub>OH (46.069${NB}g/mol), releases <b>1,366.8${NB}kJ/mol</b>. Suppose a blend is 10% ethanol by mass.</p>`,
  num:{p:'How much heat does ethanol release per gram, in kJ/g?'+slip(29.67,0.15,'1366.8:perMolGram|0.03371:ratio'),unit:'kJ/g',ans:29.67,tol:0.15,wrong:[1366.8,0.03371],why:`1,366.8 ÷ 46.069 = 29.7${NB}kJ/g.`,hint:'Not yet. Divide kJ per mole by grams per mole.'},
  pick:{q:'Per gram, which releases more heat?',ans:'i',opts:[['i','Isooctane',''],['e','Ethanol','']],why:'47.8 against 29.7 kJ/g.',no:'Not quite. Compare the kJ/g values.'},
  q:'Compared with pure isooctane, how much heat does a gram of the blend release?',opts:[['A little less: about 46.0 kJ',1,'Correct. 0.90 × 47.8 + 0.10 × 29.7 = 46.0 kJ/g.'],['A little more: about 49.6 kJ',0,'Ethanol releases less per gram, so mixing it in lowers the value.'],['Much less: about 4.8 kJ',0,'Only 10% of the mass is ethanol, so the drop is small.']]},
 {id:'u-3',obj:'10.5.4',ctx:'A hydrogen car',title:'The lightest fuel',
  ev:`<p>Hydrogen, H<sub>2</sub> (2.016${NB}g/mol), releases <b>285.8${NB}kJ/mol</b> as it burns to liquid water: <b>141.8${NB}kJ/g</b>, the most of any fuel in the table.</p>`,
  num:{p:'What mass of hydrogen releases 1,000 kJ, in g?'+slip(7.054,0.035,'3.499:molesOnly|141766:multiply'),unit:'g',ans:7.054,tol:0.035,wrong:[3.499,141766],why:`1,000 ÷ 285.8 = 3.499${NB}mol; 3.499 × 2.016 = 7.05${NB}g.`,hint:'Not yet. Moles from the heat, then grams from the molar mass.'},
  pick:{q:'Per mole, which releases more heat?',ans:'m',opts:[['m','Methane, 890.8 kJ',''],['h','Hydrogen, 285.8 kJ','']],why:'Methane, per mole. Per gram, hydrogen leads by far.',no:'Not quite. Compare the kJ/mol values.'},
  q:'Hydrogen leads per gram. What is its main drawback in a car?',opts:[['A gram of the gas takes up a lot of space',1,'Correct. It must be stored at high pressure or as a very cold liquid.'],['It releases less heat per gram than gasoline',0,'It releases about three times as much per gram.'],['Burning hydrogen forms carbon dioxide gas',0,'Hydrogen burns to water only. It has no carbon.']]},
 {id:'u-4',obj:'10.5.4',ctx:'A backyard cookout',title:'Charcoal or propane?',
  ev:`<p>Model charcoal as carbon, C (12.011${NB}g/mol), releasing <b>393.5${NB}kJ/mol</b>. A propane grill’s fuel needs 19.9${NB}g for 1,000${NB}kJ.</p>`,
  num:{p:'What mass of carbon releases 1,000 kJ, in g?'+slip(30.52,0.15,'2.541:molesOnly|32762:multiply'),unit:'g',ans:30.52,tol:0.15,wrong:[2.541,32762],why:`1,000 ÷ 393.5 = 2.541${NB}mol; 2.541 × 12.011 = 30.5${NB}g.`,hint:'Not yet. Divide by 393.5 kJ/mol, then multiply by 12.011 g/mol.'},
  pick:{q:'For the same heat, which fuel has less mass?',ans:'p',opts:[['c','Charcoal',''],['p','Propane','']],why:'19.9 g of propane against 30.5 g of carbon.',no:'Not quite. Compare the two masses.'},
  q:'Why does carbon give less heat per gram than propane?',opts:[['Propane’s hydrogen adds heat but little mass',1,'Correct. Hydrogen releases 141.8 kJ/g, so it lifts propane’s value.'],['Carbon atoms are heavier than propane molecules',0,'A carbon atom, 12.011 g/mol, is far lighter than propane, 44.097.'],['Carbon absorbs heat as it burns',0,'It releases 393.5 kJ per mole.']]}
 ]}
};
})();
