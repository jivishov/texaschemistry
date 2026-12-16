/* Lesson 9.1 missions. Every case carries an objective ID. Reactions follow the reading's sources (OpenStax §14.1): HCl(g)
   + NH₃(g) → NH₄Cl(s) as a teacher demonstration in a fume hood; NH₃ takes H⁺ from water; about two water molecules in a
   billion are ionized at 25 °C. Hydrogen sulfide appears as an equation only. Mole arithmetic: 0.250 L × 0.40 M = 0.10 mol;
   0.200 L × 0.15 M = 0.030 mol. A num's wrong:[…] lists the values the usual wrong paths give; each lies outside the
   tolerance. A hidden .sslip in a prompt gives U2.U9.missions() the slips it names. Pick buttons keep their order on the page,
   so the answer's place varies from case to case; decide options are shuffled, and kept close in length. Ammonia is never
   keyed as an Arrhenius base. */
(function(){
U2.U9.missions();
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const ACID='Even dilute acids irritate the eyes and skin: wear goggles and gloves. The teacher prepares every acid solution, and only the teacher tests hydrochloric acid.';
const BASE='Bases such as sodium hydroxide also harm the eyes and skin, even when dilute.';
const eq=s=>`<p class="u9eq">${s}</p>`;
const BOTH='Arrhenius and Brønsted-Lowry',BL='Brønsted-Lowry only',NONE='Neither definition';

window.MISSIONS={order:['proton','define','conj'],noCaseTab:true,
proton:{title:'Who gives the proton',sub:'Brønsted-Lowry acids and bases, reaction by reaction',intro:'Five reactions, in water and out of it. For each one, follow the H⁺: the reactant that ends with one H fewer, and a charge one lower, gave the proton and is the acid; the reactant that ends with one H more took it and is the base.',
 pickLabel:'Identify',pickTeks:'C.12(B)',pickQ:'Which reactant is the Brønsted-Lowry acid?',
 next:'Next: Which definition fits',
 cases:[
 {id:'p-1',obj:'9.1.3',ctx:'The stockroom shelf',title:'Nitrous acid in water',
  ev:`<p>Nitrous acid, HNO₂, is a weak acid. In water it reacts:</p>${eq('HNO₂(aq) + H₂O(l) ⇌ H₃O⁺(aq) + NO₂⁻(aq)')}`,
  pick:{ans:'a',opts:[['a','HNO₂',''],['w','H₂O',''],['n','Neither: no H⁺ moves','']],why:'HNO₂ ends as NO₂⁻, one H fewer and a charge one lower: it gave the proton.',no:'Not quite. Compare each reactant with the product it becomes. Which one loses an H?'},
  q:'What part does water play in this reaction?',opts:[['It accepts the H⁺, so it is the base.',1,'Correct. H₂O becomes H₃O⁺, one H more and a charge one higher: the proton acceptor.'],['It gives up an H⁺, so it is the acid.',0,'Water ends as H₃O⁺, with one H more, so it took the H⁺.'],['It only dissolves the acid, unchanged.',0,'Water reacts here: it becomes H₃O⁺ by taking the H⁺.'],['It gives an OH⁻ ion to nitrous acid.',0,'No OH⁻ appears in the equation. Water takes an H⁺ and becomes H₃O⁺.']]},
 {id:'p-2',obj:'9.1.3',ctx:'Carbonate in water',title:'Sodium carbonate solution',
  ev:`<p>Sodium carbonate dissolves well in water. Its carbonate ions react with water:</p>${eq('CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq)')}<p>The solution turns red litmus blue.</p>`,
  pick:{ans:'w',opts:[['c','CO₃²⁻',''],['n','Neither: no H⁺ moves',''],['w','H₂O','']],why:'H₂O ends as OH⁻, one H fewer and a charge one lower: here water gave the proton.',no:'Not quite. Which reactant ends with one H fewer? Compare H₂O with OH⁻.'},
  q:'Why does this solution turn red litmus blue?',opts:[['Carbonate takes H⁺ from water, which leaves OH⁻.',1,'Correct. The OH⁻ is what is left of each water molecule that gave up an H⁺, as with ammonia in §9.1.3.'],['Carbonate ions hold OH⁻ groups that break off.',0,'CO₃²⁻ has no H at all. The OH⁻ is what is left of a water molecule.'],['Sodium ions take H⁺ from water and leave OH⁻.',0,'Na⁺ neither gives nor takes H⁺. Carbonate takes it.'],['Carbonate gives an H⁺ to water, forming OH⁻.',0,'Carbonate has no H to give. It takes an H⁺ and becomes HCO₃⁻.']]},
 {id:'p-3',obj:'9.1.3',ctx:'Two weak partners',title:'Acetic acid meets ammonia',
  ev:`<p>In water, acetic acid reacts with ammonia:</p>${eq('CH₃COOH(aq) + NH₃(aq) → NH₄⁺(aq) + C₂H₃O₂⁻(aq)')}<p>In CH₃COOH, the H that can move is the one written at the end.</p>`,
  pick:{ans:'a',opts:[['n','NH₃',''],['a','CH₃COOH',''],['x','NH₄⁺','']],why:'CH₃COOH ends as C₂H₃O₂⁻, one H fewer and a charge one lower: it gave the proton.',no:'Not quite. The acid is a reactant that loses an H. NH₄⁺ is a product.'},
  q:'Ammonia has no OH⁻ in its formula. Why is it a base here?',opts:[['It accepts an H⁺ from acetic acid.',1,'Correct. A Brønsted-Lowry base is a proton acceptor: NH₃ takes the H⁺ and becomes NH₄⁺.'],['It gives an OH⁻ ion to acetic acid.',0,'NH₃ has no OH⁻ to give. It takes an H⁺ instead.'],['It dissolves well in water, as bases do.',0,'Dissolving does not make a base: sugar dissolves well. NH₃ is a base because it takes H⁺.'],['It contains nitrogen, as bases do.',0,'Most bases in this course contain no nitrogen, such as NaOH. A base is defined by taking H⁺.']]},
 {id:'p-4',obj:'9.1.3',ctx:'Lesson 9.5 returns to this',title:'Hydronium meets hydroxide',
  ev:`<p>When hydrochloric acid and sodium hydroxide solution are mixed, the particles that react are H₃O⁺ and OH⁻:</p>${eq('H₃O⁺(aq) + OH⁻(aq) → 2H₂O(l)')}`,
  pick:{ans:'h',opts:[['w','H₂O',''],['o','OH⁻',''],['h','H₃O⁺','']],why:'H₃O⁺ ends as H₂O, one H fewer: it gave the proton to OH⁻.',no:'Not quite. Which reactant has one H more than the water it becomes?'},
  q:'Both products are water. Which statement fits them?',opts:[['One is H₃O⁺’s conjugate base; one is OH⁻’s conjugate acid.',1,'Correct. H₃O⁺ minus H⁺ is H₂O, and OH⁻ plus H⁺ is H₂O: water sits in both conjugate pairs.'],['Neither differs from a reactant by just one H⁺.',0,'Each water differs from a reactant by exactly one H⁺: H₃O⁺ and H₂O, H₂O and OH⁻.'],['Both are conjugate acids, both formed from OH⁻.',0,'Only one water came from OH⁻ taking an H⁺. The other is what is left of H₃O⁺.'],['Both are conjugate bases, since water is neutral.',0,'Being neutral does not decide it. One water formed when OH⁻ gained an H⁺: a conjugate acid.']]},
 {id:'p-5',obj:'9.1.4',ctx:'Baking soda and an acid',title:'Baking soda meets hydronium',
  ev:`<p>Baking soda is sodium hydrogen carbonate. With hydrochloric acid, its HCO₃⁻ ions react:</p>${eq('HCO₃⁻(aq) + H₃O⁺(aq) → H₂CO₃(aq) + H₂O(l)')}<p>In §9.1.3, HCO₃⁻ gave an H⁺ to OH⁻.</p>`,
  pick:{q:'In this reaction, what is HCO₃⁻?',ans:'b',opts:[['b','The base: it takes an H⁺',''],['a','The acid: it gives an H⁺',''],['n','Neither: it is a spectator','']],why:'HCO₃⁻ ends as H₂CO₃, one H more: it took the proton.',no:'Not quite. Compare HCO₃⁻ with H₂CO₃. Did it gain or lose an H?'},
  q:'HCO₃⁻ gives an H⁺ in one reaction and takes one in another. What does that make it?',opts:[['Amphiprotic: it can give or take a proton.',1,'Correct. Like water, HCO₃⁻ acts as an acid or as a base, depending on its partner.'],['A strong acid, since it gives up H⁺ easily.',0,'Here it takes an H⁺, so it is not acting as an acid at all.'],['A spectator ion, since it is in both reactions.',0,'A spectator is unchanged. HCO₃⁻ changes in both reactions.'],['An Arrhenius base, since it releases OH⁻.',0,'It releases no OH⁻ here; it takes H⁺ from H₃O⁺. That is the Brønsted-Lowry sense of base.']]}
 ]},

define:{title:'Which definition fits',sub:'Arrhenius, Brønsted-Lowry, or both',intro:'Four substances react. The Arrhenius definitions describe ions formed in water: an acid forms H₃O⁺ and a base forms OH⁻. The Brønsted-Lowry definitions describe a proton passing from a donor to an acceptor, with or without water.',
 pickLabel:'Classify',pickTeks:'C.12(B)',pickQ:'Which definitions describe this substance as an acid or a base?',
 next:'Next: Name the conjugate',
 cases:[
 {id:'d-1',obj:'9.1.2',ctx:'A teacher demonstration',title:'Hydrogen chloride dissolves',
  ev:`<p>Hydrogen chloride gas dissolves in water and ionizes:</p>${eq('HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)')}<p>The flask now holds <b>0.250 L</b> of <b>0.40 M</b> hydrochloric acid.</p><p class="u9note">${ACID}</p>`,
  num:{p:'How many moles of H₃O⁺ does the flask hold?'+slip(0.1,0.001,'0.4:molVol|1.6:divide|100:mL'),unit:'mol',ans:0.1,tol:0.001,wrong:[0.4,1.6,100],why:'0.250 L × 0.40 mol/L = 0.10 mol HCl, and each HCl gives one H₃O⁺: 0.10 mol.',hint:'Not yet. Moles = molarity × volume in liters.'},
  pick:{ans:'both',opts:[['bl',BL,''],['both',BOTH,''],['none',NONE,'']],why:'HCl forms H₃O⁺ in water (Arrhenius) by giving an H⁺ to a water molecule (Brønsted-Lowry).',no:'Not quite. Does HCl form H₃O⁺ in water? Does it give up an H⁺?'},
  q:'Chemists often write HCl(aq) → H⁺(aq) + Cl⁻(aq). What does H⁺(aq) stand for?',opts:[['An H⁺ bonded to water, as H₃O⁺',1,'Correct. A bare proton does not travel alone in water. H⁺(aq) is shorthand for H₃O⁺(aq).'],['A hydrogen atom with its electron',0,'H⁺ has lost its electron: it is a proton, carried by water as H₃O⁺.'],['A free proton moving on its own',0,'In water a proton is bonded to a water molecule, as H₃O⁺.'],['A dissolved molecule of H₂ gas',0,'H₂ is a neutral molecule. H⁺(aq) is a proton carried by water as H₃O⁺.']]},
 {id:'d-2',obj:'9.1.3',ctx:'Aqueous ammonia',title:'Ammonia in water',
  ev:`<p>Ammonia gas dissolves in water, and a little of it reacts:</p>${eq('NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)')}<p>The solution turns red litmus blue. At any moment only a small fraction of the NH₃ molecules hold an extra H⁺.</p>`,
  pick:{q:'Which particle accepts the H⁺?',ans:'n',opts:[['w','H₂O',''],['n','NH₃',''],['o','OH⁻','']],why:'NH₃ ends as NH₄⁺, one H more: it is the proton acceptor, a Brønsted-Lowry base.',no:'Not quite. Which reactant gains an H?'},
  q:'Why do chemists prefer the Brønsted-Lowry view of ammonia in water?',opts:[['It shows NH₃ taking H⁺, which explains the OH⁻.',1,'Correct. Arrhenius sees only the OH⁻ in the solution; Brønsted-Lowry shows that water gives the H⁺ that NH₃ takes.'],['It shows that NH₃ molecules hold hidden OH⁻.',0,'NH₃ has no O atom. The OH⁻ is what is left of water.'],['It shows that the solution holds no OH⁻ at all.',0,'The solution does contain OH⁻: that is why it turns red litmus blue.'],['It shows that NH₃ is an acid, as it reacts.',0,'Reacting with water does not make an acid. NH₃ takes an H⁺, so it is a base.']]},
 {id:'d-3',obj:'9.1.3',ctx:'A fume hood, teacher only',title:'Two gases meet',
  ev:`<p>Open bottles of concentrated hydrochloric acid and concentrated ammonia solution stand apart in a fume hood. Where the gases meet, a white cloud forms:</p>${eq('HCl(g) + NH₃(g) → NH₄Cl(s)')}<p class="u9note">A teacher demonstration in a fume hood only.</p>`,
  pick:{q:'Which definition describes this as an acid-base reaction?',ans:'bl',opts:[['both',BOTH,''],['none',NONE,''],['bl',BL,'']],why:'No water takes part, so the Arrhenius definitions, which describe ions in water, do not apply. Brønsted-Lowry sees HCl give H⁺ to NH₃.',no:'Not quite. The Arrhenius definitions are about ions formed in water. Is there water here?'},
  q:'The white solid, ammonium chloride, is made of which particles?',opts:[['NH₄⁺ and Cl⁻ ions',1,'Correct. The H⁺ joined NH₃ to make NH₄⁺, and Cl⁻ was left: the ions pack into a solid.'],['NH₄Cl molecules',0,'Ammonium chloride is an ionic compound: its solid is made of NH₄⁺ and Cl⁻ ions.'],['NH₃ and HCl molecules',0,'The H⁺ moved: no HCl or NH₃ molecules are left in the solid.'],['N³⁻, H⁺ and Cl⁻ ions',0,'Ammonium stays together as one polyatomic ion, NH₄⁺.']]},
 {id:'d-4',obj:'9.1.2',ctx:'A strong base',title:'Sodium hydroxide dissolves',
  ev:`<p>Solid sodium hydroxide dissolves in water:</p>${eq('NaOH(s) → Na⁺(aq) + OH⁻(aq)')}<p>A beaker holds <b>0.200 L</b> of <b>0.15 M</b> sodium hydroxide solution.</p><p class="u9note">${BASE} The teacher prepares the solution.</p>`,
  num:{p:'How many moles of OH⁻ does the beaker hold?'+slip(0.03,0.0002,'0.15:molVol|0.75:divide|30:mL'),unit:'mol',ans:0.03,tol:0.0002,wrong:[0.15,0.75,30],why:'0.200 L × 0.15 mol/L = 0.030 mol NaOH, and each gives one OH⁻: 0.030 mol.',hint:'Not yet. Moles = molarity × volume in liters.'},
  pick:{ans:'both',opts:[['both',BOTH,''],['bl',BL,''],['none',NONE,'']],why:'NaOH forms OH⁻ in water (Arrhenius), and each OH⁻ can take an H⁺ (Brønsted-Lowry).',no:'Not quite. Does NaOH form OH⁻ in water? Can OH⁻ accept an H⁺?'},
  q:'How does NaOH dissolving differ from HCl dissolving?',opts:[['NaOH dissociates; HCl ionizes by reacting with water.',1,'Correct. NaOH’s ions were already in the solid. HCl’s ions form when its molecules react with water (Unit 8).'],['NaOH forms H₃O⁺ in water, while HCl forms OH⁻.',0,'The other way round: HCl forms H₃O⁺, and NaOH forms OH⁻.'],['NaOH stays as molecules, while HCl forms ions.',0,'NaOH is ionic: it separates into Na⁺ and OH⁻ ions.'],['They are the same: each splits into its elements.',0,'Neither forms elements. Both form ions, by different routes.']]}
 ]},

conj:{title:'Name the conjugate',sub:'Pairs that differ by one H⁺',intro:'Four reactions. The conjugate base of an acid has one H fewer and a charge one lower; the conjugate acid of a base has one H more and a charge one higher. Enter a charge as a signed number, such as −3 for PO₄³⁻.',
 pickLabel:'Pair',pickTeks:'C.12(B)',pickQ:'Which is the conjugate base of the acid?',
 next:'Next: Lesson 9.2, Naming acids and bases.',
 cases:[
 {id:'c-1',obj:'9.1.4',ctx:'A weak acid in water',title:'Hydrogen sulfide',
  ev:`<p>Hydrogen sulfide is a weak acid in water:</p>${eq('H₂S(aq) + H₂O(l) ⇌ H₃O⁺(aq) + HS⁻(aq)')}<p class="u9note">Hydrogen sulfide is a toxic gas. This case uses its equation only.</p>`,
  num:{p:'What is the charge of the conjugate base of H₂S?'+slip(-1,0.01,'1:conjDir|-2:twoH'),unit:'',ans:-1,tol:0.01,wrong:[1,-2],why:'H₂S has charge 0. Removing one H⁺ lowers it by one: HS⁻, charge −1.',hint:'Not yet. Remove exactly one H⁺: the charge goes down by one.'},
  pick:{q:'Which product is the conjugate acid of water?',ans:'h',opts:[['s','HS⁻',''],['h','H₃O⁺',''],['o','OH⁻','']],why:'Water takes the H⁺ and becomes H₃O⁺: one H more, charge one higher.',no:'Not quite. Add one H⁺ to H₂O. Which product is that?'},
  q:'With a strong enough base, HS⁻ can give up its own H⁺. What would form?',opts:[['S²⁻, with a charge of −2',1,'Correct. One H fewer and a charge one lower: HS⁻ becomes S²⁻.'],['H₂S, with a charge of 0',0,'H₂S has one H more. That is what forms when HS⁻ takes an H⁺.'],['S⁻, with a charge of −1',0,'Removing H⁺ lowers the charge by one: from −1 to −2.'],['HS²⁻, with a charge of −2',0,'The H leaves, so the formula loses an H: S²⁻.']]},
 {id:'c-2',obj:'9.1.4',ctx:'A weak acid',title:'Hypochlorous acid',
  ev:`<p>Hypochlorous acid, HClO, is a weak acid:</p>${eq('HClO(aq) + H₂O(l) ⇌ H₃O⁺(aq) + ClO⁻(aq)')}`,
  pick:{ans:'o',opts:[['h2','H₂ClO⁺',''],['c','Cl⁻',''],['o','ClO⁻','']],why:'HClO minus one H⁺ is ClO⁻, the hypochlorite ion.',no:'Not quite. Remove one H⁺ only. The O stays.'},
  q:'ClO⁻ can take an H⁺ back from H₃O⁺. In that reverse step, what is ClO⁻?',opts:[['The base: it accepts the H⁺',1,'Correct. A conjugate base can act as a base in the reverse reaction.'],['The acid: it gives up an H⁺',0,'ClO⁻ has no H to give. It takes one.'],['A spectator: it does not react',0,'It reacts: in the reverse step it takes H⁺ and becomes HClO.'],['The conjugate acid of H₂O',0,'The conjugate acid of H₂O is H₃O⁺, which gives the H⁺ in the reverse step.']]},
 {id:'c-3',obj:'9.1.4',ctx:'Phosphate in water',title:'Phosphate takes a proton',
  ev:`<p>Sodium phosphate dissolves in water, and its phosphate ions react:</p>${eq('PO₄³⁻(aq) + H₂O(l) ⇌ HPO₄²⁻(aq) + OH⁻(aq)')}`,
  num:{p:'What is the charge of the conjugate acid of PO₄³⁻?'+slip(-2,0.01,'-4:chargeStep|-3:chargeStep|-1:twoH'),unit:'',ans:-2,tol:0.01,wrong:[-4,-3,-1],why:'PO₄³⁻ has charge −3. Adding one H⁺ raises it by one: HPO₄²⁻, charge −2.',hint:'Not yet. A conjugate acid has one H more, so its charge is one higher.'},
  pick:{q:'Which reactant gives the H⁺?',ans:'w',opts:[['p','PO₄³⁻',''],['h','HPO₄²⁻',''],['w','H₂O','']],why:'Water ends as OH⁻, one H fewer and a charge one lower: it gave the H⁺.',no:'Not quite. Compare each reactant with the product it becomes. Which one loses an H?'},
  q:'Which two particles in this equation form a conjugate pair?',opts:[['H₂O and OH⁻',1,'Correct. They differ by exactly one H⁺. The other pair is PO₄³⁻ and HPO₄²⁻.'],['PO₄³⁻ and H₂O',0,'These are the two reactants, one from each pair.'],['HPO₄²⁻ and OH⁻',0,'These are the two products, one from each pair.'],['PO₄³⁻ and OH⁻',0,'They differ in their elements, not by one H⁺.']]},
 {id:'c-4',obj:'9.1.4',ctx:'Water with itself',title:'Water’s own ions',
  ev:`<p>Water reacts with itself to a tiny extent:</p>${eq('H₂O(l) + H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq)')}<p>At 25 °C about two water molecules in every billion are ionized at any moment.</p>`,
  pick:{q:'Which ion is the conjugate base of water?',ans:'oh',opts:[['h','H₃O⁺',''],['o','O²⁻',''],['oh','OH⁻','']],why:'H₂O minus one H⁺ is OH⁻.',no:'Not quite. Remove one H⁺ from H₂O: one H fewer, charge one lower.'},
  q:'Pure water forms H₃O⁺ in this reaction. Why is it still neutral?',opts:[['It forms equal amounts of H₃O⁺ and OH⁻.',1,'Correct. Each transfer makes one ion of each, so neither is in excess (Lesson 9.3).'],['The ions react back so fast that none exist.',0,'Some always exist: about two molecules in a billion are ionized at any moment.'],['It forms H₃O⁺ only once an acid is added.',0,'Pure water forms a tiny amount on its own, as this equation shows.'],['H₃O⁺ loses its charge once it is in water.',0,'H₃O⁺ keeps its 1+ charge. An equal amount of OH⁻ balances it.']]}
 ]}
};
})();
