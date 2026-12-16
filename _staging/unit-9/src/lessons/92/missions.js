/* Lesson 9.2 missions. Every case carries an objective ID. Naming rules from OpenStax §2.7 and Unit 4. Ions that the reading
   does not teach are given in the evidence: iodate IO₃⁻, bromite BrO₂⁻, oxalate C₂O₄²⁻, borate BO₃³⁻, selenide Se²⁻,
   selenite SeO₃²⁻, bromate BrO₃⁻, molybdate MoO₄²⁻, permanganate MnO₄⁻; and the metal ions Sr²⁺, Mn²⁺ and Ni²⁺. No case asks for
   a worked example's or a reading item's answer. A num's wrong:[…] lists the values the usual wrong paths give; each lies
   outside the tolerance. A hidden .sslip in a prompt gives U2.U9.missions() the slips it names. Pick buttons keep their order
   on the page, so the answer's place varies from case to case; decide options are shuffled, and kept close in length.
   Hydrogen sulfide is a toxic gas: its case uses names and formulas only. */
(function(){
U2.U9.missions();
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const fm=s=>`<p class="u9eq">${s}</p>`;
const B=['b','Binary acid',''],O=['o','Oxyacid',''],N=['n','Not an acid',''];
const IDE=['ide','an -ide ion',''],ATE=['ate','an -ate ion',''],ITE=['ite','an -ite ion',''];

window.MISSIONS={order:['name','formula','base'],noCaseTab:true,
name:{title:'Name it',sub:'From an acid’s formula to its name',intro:'Six acids. Decide first whether each is binary (hydrogen and one other element) or an oxyacid, find the anion it forms in water, then build the name: hydro- + root + -ic acid for a binary acid; -ate to -ic and -ite to -ous for an oxyacid.',
 pickLabel:'Classify',pickTeks:'C.12(A)',pickQ:'What kind of acid is this?',
 next:'Next: Write the formula',
 cases:[
 {id:'n-1',obj:'9.2.1',ctx:'A bottle in a supply room',title:'HF(aq)',
  ev:`${fm('HF(aq)')}<p>In water it forms H₃O⁺ and fluoride ions, F⁻.</p>`,
  pick:{ans:'b',opts:[B,O,N],why:'Hydrogen and one other element, fluorine: a binary acid.',no:'Not quite. Count the elements in HF. Is there any oxygen?'},
  q:'What is the name of HF(aq)?',opts:[['hydrofluoric acid',1,'Correct. hydro- + fluor + -ic + acid.'],['hydrogen fluoride',0,'That names the pure compound. In water, (aq), it takes the acid name.'],['fluoric acid',0,'A binary acid needs the hydro- prefix: hydrofluoric acid.'],['hydrofluorous acid',0,'Binary acids always end in -ic. The -ous ending is for -ite ions.']]},
 {id:'n-2',obj:'9.2.2',ctx:'An oxyanion of iodine',title:'HIO₃',
  ev:`${fm('HIO₃(aq)')}<p>In water it forms H₃O⁺ and the iodate ion, IO₃⁻.</p>`,
  num:{p:'What is the charge of the iodate ion? Enter a signed number, such as −2.'+slip(-1,0.01,'1:chargeStep'),unit:'',ans:-1,tol:0.01,wrong:[1],why:'IO₃⁻ carries a 1− charge, balanced by one H⁺ in HIO₃.',hint:'Not yet. One H⁺ balances the anion, so its charge is the opposite of +1.'},
  pick:{ans:'o',opts:[N,O,B],why:'Hydrogen, oxygen and a third element, iodine: an oxyacid.',no:'Not quite. HIO₃ contains oxygen as well as hydrogen and iodine.'},
  q:'What is the name of HIO₃?',opts:[['iodic acid',1,'Correct. Iodate is an -ate ion, so the acid ends in -ic.'],['hydroiodic acid',0,'Hydroiodic acid is HI(aq), a binary acid. HIO₃ contains oxygen.'],['iodous acid',0,'-ous comes from an -ite ion. Iodate is an -ate ion.'],['hydroiodous acid',0,'Oxyacids take no hydro- prefix, and iodate gives -ic.']]},
 {id:'n-3',obj:'9.2.2',ctx:'An oxyanion of bromine',title:'HBrO₂',
  ev:`${fm('HBrO₂(aq)')}<p>Its anion is bromite, BrO₂⁻. Bromate, BrO₃⁻, has one O more.</p>`,
  pick:{ans:'o',opts:[O,B,N],why:'It contains oxygen and a third element, bromine: an oxyacid.',no:'Not quite. Look for oxygen in the formula.'},
  q:'What is the name of HBrO₂?',opts:[['bromous acid',1,'Correct. Bromite is an -ite ion, so the acid ends in -ous.'],['bromic acid',0,'Bromic acid, HBrO₃, comes from bromate, which has one O more.'],['hydrobromous acid',0,'Oxyacids take no hydro- prefix.'],['hydrobromic acid',0,'Hydrobromic acid is HBr(aq), with no oxygen.']]},
 {id:'n-4',obj:'9.2.2',ctx:'An oxyanion of carbon',title:'H₂C₂O₄',
  ev:`${fm('H₂C₂O₄(aq)')}<p>Its anion is oxalate, C₂O₄²⁻.</p>`,
  num:{p:'How many H⁺ ions balance one oxalate ion?'+slip(2,0.01,'1:chargeBal|4:chargeBal'),unit:'H⁺',ans:2,tol:0.01,wrong:[1,4],why:'Oxalate is C₂O₄²⁻: two H⁺ balance a 2− charge.',hint:'Not yet. One H⁺ for each negative charge on the anion.'},
  pick:{ans:'o',opts:[B,N,O],why:'Hydrogen, oxygen and a third element, carbon: an oxyacid.',no:'Not quite. Count the elements: H, C and O.'},
  q:'What is the name of H₂C₂O₄?',opts:[['oxalic acid',1,'Correct. Oxalate is an -ate ion, so the acid ends in -ic.'],['oxalous acid',0,'-ous comes from an -ite ion. Oxalate is an -ate ion.'],['hydrooxalic acid',0,'Oxyacids take no hydro- prefix.'],['dihydrogen oxalic',0,'Acids in water take an acid name: -ate gives -ic, so oxalic acid.']]},
 {id:'n-5',obj:'9.2.1',ctx:'Two labels, one formula',title:'H₂S(g) and H₂S(aq)',
  ev:`<p>One cylinder is labeled <b>H₂S(g)</b>; a solution of the same compound in water is labeled <b>H₂S(aq)</b>.</p><p class="u9note">Hydrogen sulfide is a toxic gas. This case uses names and formulas only.</p>`,
  pick:{q:'Which state takes an acid name?',ans:'aq',opts:[['g','H₂S(g)',''],['aq','H₂S(aq)',''],['both','Both of them','']],why:'The acid name belongs to the solution in water, (aq).',no:'Not quite. The state symbol decides: the acid name is for the solution in water.'},
  q:'What are the names of H₂S(g) and H₂S(aq), in that order?',opts:[['hydrogen sulfide; hydrosulfuric acid',1,'Correct. The gas is hydrogen sulfide. In water it is a binary acid, and sulfur keeps its whole name.'],['hydrosulfuric acid; hydrogen sulfide',0,'Reversed. The acid name belongs to the solution in water.'],['hydrogen sulfide; sulfuric acid',0,'Sulfuric acid is H₂SO₄. A binary acid needs hydro-: hydrosulfuric acid.'],['hydrogen sulfate; hydrosulfuric acid',0,'Sulfate is SO₄²⁻. H₂S contains sulfide, S²⁻.']]},
 {id:'n-6',obj:'9.2.2',ctx:'An oxyanion of boron',title:'H₃BO₃',
  ev:`${fm('H₃BO₃(aq)')}<p>Its name is built on the borate ion, BO₃³⁻.</p>`,
  num:{p:'What is the charge of the borate ion? Enter a signed number.'+slip(-3,0.01,'3:chargeStep|-1:chargeBal'),unit:'',ans:-3,tol:0.01,wrong:[3,-1],why:'Three H⁺ balance it, so borate is BO₃³⁻, charge −3.',hint:'Not yet. Three H⁺ balance one borate ion. What charge do they cancel?'},
  pick:{ans:'o',opts:[N,B,O],why:'Hydrogen, oxygen and a third element, boron: an oxyacid.',no:'Not quite. Look for oxygen in the formula.'},
  q:'What is the name of H₃BO₃?',opts:[['boric acid',1,'Correct. Borate is an -ate ion, so the acid ends in -ic.'],['borous acid',0,'-ous comes from an -ite ion. Borate is an -ate ion.'],['hydroboric acid',0,'Oxyacids take no hydro- prefix.'],['boron acid',0,'The name takes the -ic ending from borate: boric acid.']]}
 ]},

formula:{title:'Write the formula',sub:'From an acid’s name back to its formula',intro:'Six names. Work back to the anion: hydro-…-ic acid comes from an -ide ion, …-ic acid from an -ate ion, and …-ous acid from an -ite ion. Then add one H⁺ for each negative charge on the anion, and write the H first.',
 pickLabel:'Trace',pickTeks:'C.12(A)',pickQ:'Which kind of anion does the name point to?',
 next:'Next: Name the base',
 cases:[
 {id:'f-1',obj:'9.2.3',ctx:'Selenium, below sulfur',title:'Hydroselenic acid',
  ev:`<p>Selenium is in the same group as sulfur. It forms the selenide ion, <b>Se²⁻</b>.</p>`,
  num:{p:'How many H atoms are in the formula of hydroselenic acid?'+slip(2,0.01,'1:chargeBal'),unit:'H',ans:2,tol:0.01,wrong:[1],why:'Selenide is Se²⁻: two H⁺ balance it, H₂Se.',hint:'Not yet. One H⁺ for each negative charge.'},
  pick:{ans:'ide',opts:[IDE,ATE,ITE],why:'Hydro-…-ic acid is a binary acid, from an -ide ion: selenide.',no:'Not quite. What does the hydro- prefix tell you?'},
  q:'What is the formula of hydroselenic acid?',opts:[['H₂Se(aq)',1,'Correct. Two H⁺ for one Se²⁻, and no oxygen.'],['HSe(aq)',0,'One H⁺ leaves a charge of 1−. Selenide needs two.'],['H₂SeO₄(aq)',0,'Hydro- means a binary acid: no oxygen.'],['H₂SeO₃(aq)',0,'Hydro- means a binary acid: no oxygen.']]},
 {id:'f-2',obj:'9.2.3',ctx:'Selenium again',title:'Selenous acid',
  ev:`<p>Selenium forms two oxyanions: selenate, <b>SeO₄²⁻</b>, and selenite, <b>SeO₃²⁻</b>.</p>`,
  num:{p:'How many O atoms are in the formula of selenous acid?'+slip(3,0.01,'4:ateIte'),unit:'O',ans:3,tol:0.01,wrong:[4],why:'-ous acid comes from the -ite ion, selenite, SeO₃²⁻: three O atoms, H₂SeO₃.',hint:'Not yet. Which ion does an -ous acid come from?'},
  pick:{ans:'ite',opts:[ATE,ITE,IDE],why:'-ous acid comes from an -ite ion: selenite.',no:'Not quite. -ic goes with -ate; -ous goes with -ite.'},
  q:'What is the formula of selenous acid?',opts:[['H₂SeO₃',1,'Correct. Selenite is SeO₃²⁻; two H⁺ balance it.'],['H₂SeO₄',0,'That is selenic acid, from selenate, with one O more.'],['HSeO₃',0,'One H⁺ leaves a charge of 1−. A 2− anion needs two.'],['H₂Se',0,'That is hydroselenic acid, with no oxygen.']]},
 {id:'f-3',obj:'9.2.3',ctx:'An oxyanion of bromine',title:'Bromic acid',
  ev:`<p>Bromine forms bromate, <b>BrO₃⁻</b>, and bromite, <b>BrO₂⁻</b>.</p>`,
  num:{p:'How many O atoms are in the formula of bromic acid?'+slip(3,0.01,'2:ateIte'),unit:'O',ans:3,tol:0.01,wrong:[2],why:'-ic acid comes from the -ate ion, bromate, BrO₃⁻: HBrO₃.',hint:'Not yet. Which ion does an -ic acid with no hydro- come from?'},
  pick:{ans:'ate',opts:[IDE,ITE,ATE],why:'-ic acid with no hydro- comes from an -ate ion: bromate.',no:'Not quite. No hydro- prefix, and the ending is -ic.'},
  q:'What is the formula of bromic acid?',opts:[['HBrO₃',1,'Correct. Bromate is BrO₃⁻; one H⁺ balances it.'],['HBrO₂',0,'That is bromous acid, from bromite.'],['HBr',0,'That is hydrobromic acid, a binary acid.'],['H₃BrO₃',0,'Bromate carries a 1− charge, so one H⁺ is enough.']]},
 {id:'f-4',obj:'9.2.3',ctx:'An oxyanion of molybdenum',title:'Molybdic acid',
  ev:`<p>Molybdenum forms the molybdate ion, <b>MoO₄²⁻</b>.</p>`,
  num:{p:'How many H atoms are in the formula of molybdic acid?'+slip(2,0.01,'1:chargeBal|4:chargeBal'),unit:'H',ans:2,tol:0.01,wrong:[1,4],why:'Molybdate is MoO₄²⁻: two H⁺ balance it, H₂MoO₄.',hint:'Not yet. One H⁺ for each negative charge, not for each O.'},
  pick:{ans:'ate',opts:[ATE,IDE,ITE],why:'-ic acid with no hydro- comes from an -ate ion: molybdate.',no:'Not quite. No hydro- prefix, and the ending is -ic.'},
  q:'What is the formula of molybdic acid?',opts:[['H₂MoO₄',1,'Correct. Two H⁺ for one MoO₄²⁻, and the anion stays whole.'],['HMoO₄',0,'One H⁺ leaves a charge of 1−. Molybdate needs two.'],['H₄MoO₄',0,'One H⁺ for each negative charge: two, not one per O atom.'],['H₂(MoO₄)₂',0,'The anion stays whole, with no parentheses: H₂MoO₄.']]},
 {id:'f-5',obj:'9.2.3',ctx:'From the reading',title:'Sulfurous acid',
  ev:`<p>Sulfur forms sulfate, <b>SO₄²⁻</b>, and sulfite, <b>SO₃²⁻</b>. In acid names, sulfur keeps its -ur-.</p>`,
  num:{p:'How many O atoms are in the formula of sulfurous acid?'+slip(3,0.01,'4:ateIte'),unit:'O',ans:3,tol:0.01,wrong:[4],why:'-ous acid comes from sulfite, SO₃²⁻: H₂SO₃.',hint:'Not yet. Which ion does an -ous acid come from?'},
  pick:{ans:'ite',opts:[IDE,ITE,ATE],why:'-ous acid comes from an -ite ion: sulfite.',no:'Not quite. -ous goes with -ite.'},
  q:'What is the formula of sulfurous acid?',opts:[['H₂SO₃',1,'Correct. Sulfite is SO₃²⁻; two H⁺ balance it.'],['H₂SO₄',0,'That is sulfuric acid, from sulfate.'],['H₂S',0,'That is hydrosulfuric acid, a binary acid.'],['HSO₃',0,'One H⁺ leaves a charge of 1−. Sulfite needs two.']]},
 {id:'f-6',obj:'9.2.3',ctx:'An oxyanion of manganese',title:'Permanganic acid',
  ev:`<p>Manganese forms the permanganate ion, <b>MnO₄⁻</b>. Its name already starts with per-; only the ending changes.</p>`,
  pick:{ans:'ate',opts:[ITE,ATE,IDE],why:'-ic acid with no hydro- comes from an -ate ion: permanganate.',no:'Not quite. The name keeps the anion’s root and changes -ate to -ic.'},
  q:'What is the formula of permanganic acid?',opts:[['HMnO₄',1,'Correct. Permanganate is MnO₄⁻; one H⁺ balances it.'],['H₂MnO₄',0,'Permanganate carries a 1− charge, so one H⁺ is enough.'],['HMnO₃',0,'The -ic acid keeps the whole -ate ion, with all four O atoms.'],['HMn',0,'Permanganic acid has no hydro- prefix: it is an oxyacid.']]}
 ]},

base:{title:'Name the base',sub:'Metal hydroxides and ammonia',intro:'Four bases. A metal hydroxide is named like any ionic compound: the metal, with a Roman numeral if it forms more than one ion, then hydroxide. Balance the charges to write the formula, with hydroxide in parentheses when there is more than one. Ammonia keeps its own name.',
 pickLabel:'Decide',pickTeks:'C.12(A)',pickQ:'Does the name need a Roman numeral?',
 next:'Next: Lesson 9.3, pH and the hydrogen-ion concentration.',
 cases:[
 {id:'b-1',obj:'9.2.4',ctx:'A group 2 metal',title:'Sr(OH)₂',
  ev:`${fm('Sr(OH)₂')}<p>Strontium is in group 2, with calcium and barium. It forms only one ion.</p>`,
  num:{p:'What is the charge of the strontium ion? Enter a signed number.'+slip(2,0.01,'-2:chargeStep|1:chargeBal'),unit:'',ans:2,tol:0.01,wrong:[-2,1],why:'Two OH⁻ carry 2−, so strontium is Sr²⁺, charge +2.',hint:'Not yet. The two OH⁻ ions carry 2−. What charge balances them?'},
  pick:{q:'Does the name need a Roman numeral?',ans:'no',opts:[['yes','Yes: strontium(II)',''],['no','No: strontium forms one ion',''],['dep','Only in water','']],why:'Strontium forms only Sr²⁺, so the Stock system adds no numeral.',no:'Not quite. Roman numerals are only for metals that form more than one ion.'},
  q:'What is the name of Sr(OH)₂?',opts:[['strontium hydroxide',1,'Correct. Metal name, then hydroxide, with no numeral for a group 2 metal.'],['strontium(II) hydroxide',0,'Strontium forms only one ion, so no Roman numeral is needed.'],['strontium oxide',0,'An oxide holds O²⁻. Sr(OH)₂ holds hydroxide ions.'],['hydrostrontic acid',0,'Sr(OH)₂ is a base, a metal hydroxide, not an acid.']]},
 {id:'b-2',obj:'9.2.4',ctx:'A metal with more than one ion',title:'Mn(OH)₂',
  ev:`${fm('Mn(OH)₂')}<p>Manganese forms several ions, including Mn²⁺ and Mn³⁺.</p>`,
  num:{p:'What is the charge of the manganese ion here? Enter a signed number.'+slip(2,0.01,'-2:chargeStep|1:chargeBal'),unit:'',ans:2,tol:0.01,wrong:[-2,1],why:'Two OH⁻ carry 2−, so manganese is Mn²⁺.',hint:'Not yet. Count the OH⁻ ions: their total charge is balanced by the metal.'},
  pick:{q:'Does the name need a Roman numeral?',ans:'yes',opts:[['dep','Only in water',''],['no','No: it is a hydroxide',''],['yes','Yes: manganese has more than one ion','']],why:'Manganese forms more than one ion, so the name gives its charge: manganese(II).',no:'Not quite. Does manganese form only one ion?'},
  q:'What is the name of Mn(OH)₂?',opts:[['manganese(II) hydroxide',1,'Correct. Mn²⁺ with two OH⁻: manganese(II) hydroxide.'],['manganese hydroxide',0,'Manganese forms more than one ion, so the name needs its charge.'],['manganese(III) hydroxide',0,'Two OH⁻ carry 2−, so the ion is Mn²⁺, not Mn³⁺.'],['magnesium hydroxide',0,'Magnesium is Mg, a different element. Mn is manganese.']]},
 {id:'b-3',obj:'9.2.4',ctx:'From a name to a formula',title:'Nickel(II) hydroxide',
  ev:`<p>The name tells you the ion: nickel(II) is <b>Ni²⁺</b>.</p>`,
  num:{p:'How many OH⁻ ions balance one Ni²⁺ ion?'+slip(2,0.01,'1:chargeBal'),unit:'OH⁻',ans:2,tol:0.01,wrong:[1],why:'(+2) + 2(−1) = 0: two OH⁻.',hint:'Not yet. Each OH⁻ carries 1−. How many balance 2+?'},
  pick:{q:'How is the hydroxide written in the formula?',ans:'par',opts:[['par','In parentheses, (OH)₂',''],['flat','As OH₂, with no parentheses',''],['two','As two separate OH groups','']],why:'Two whole OH⁻ ions: Ni(OH)₂, with the 2 outside the parentheses.',no:'Not quite. Without parentheses, OH₂ would mean one O and two H.'},
  q:'What is the formula of nickel(II) hydroxide?',opts:[['Ni(OH)₂',1,'Correct. One Ni²⁺ and two OH⁻, with hydroxide in parentheses.'],['NiOH₂',0,'Without parentheses the 2 applies to H only.'],['Ni₂OH',0,'The subscript belongs on the hydroxide: one Ni²⁺, two OH⁻.'],['NiOH',0,'One OH⁻ leaves a charge of 1+. Ni²⁺ needs two.']]},
 {id:'b-4',obj:'9.2.4',ctx:'An old label',title:'"Ammonium hydroxide"',
  ev:`<p>An old bottle of household-strength ammonia solution is labeled "ammonium hydroxide". Most of the dissolved ammonia is in fact NH₃ molecules; only a small fraction has taken an H⁺ from water (Lesson 9.1).</p>`,
  pick:{q:'What kind of compound is ammonia, NH₃?',ans:'mol',opts:[['ion','An ionic compound',''],['mol','A molecular compound',''],['acid','A binary acid','']],why:'NH₃ is a molecule of nitrogen and hydrogen, so it keeps its common name, ammonia.',no:'Not quite. NH₃ is made of two nonmetals, bonded covalently.'},
  q:'How does this course write and name the contents of the bottle?',opts:[['NH₃(aq), aqueous ammonia',1,'Correct. The solution is mostly NH₃ molecules, so this course writes NH₃(aq).'],['NH₄OH, ammonium hydroxide',0,'That is the old label. Most of the ammonia is NH₃ molecules, not NH₄⁺ and OH⁻.'],['NH₄⁺(aq), ammonium ion',0,'Only a small fraction is NH₄⁺. Most is NH₃.'],['N(OH)₃, nitrogen hydroxide',0,'Ammonia has no hydroxide in its formula. It is NH₃.']]}
 ]}
};
})();
