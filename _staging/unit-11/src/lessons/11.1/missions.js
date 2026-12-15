/* Lesson 11.1 missions. Every case carries an objective ID. Data: IAEA LiveChart (modes and half-lives: I-131 β− 8.02 d,
   F-18 β+/EC 110 min, Tc-99m 6.01 h, C-14 β− 5,700 y (5,730 in OpenStax), C-11 β+/EC 20.4 min, Po-210 α 138 d, Rn-222 α
   3.82 d, Co-60 β− 5.27 y; Co-60 decay energy 2.8228 MeV, 2.72 × 10⁸ kJ per mole, computed); methane −890.8 kJ/mol (OpenStax
   Table 5.2); I-131 for thyroid cancer (NCI); F-18 in PET (WNA). A num's wrong:[…] lists the values the usual wrong paths
   give; each lies outside the tolerance. A hidden .sslip in a prompt gives U2.nuc.missions() the slips it names. Pick
   buttons keep their order on the page, so the answer's place varies from case to case; decide options are shuffled, and
   kept close in length. */
(function(){
U2.nuc.missions();
const NB=' ',I=U2.nuc.isoHTML;
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const DECAY=[['b','Beta decay: a neutron becomes a proton',''],['p','A proton becomes a neutron: positron or capture',''],['a','Alpha decay: loses 2 protons and 2 neutrons',''],['s','Stable: it does not decay','']];
const ord=(...k)=>k.map(x=>DECAY.find(d=>d[0]===x));

window.MISSIONS={order:['read','stable','kind'],noCaseTab:true,
read:{title:'Read the nucleus',sub:'Protons, neutrons and the nuclide symbol',intro:'Four nuclides used in hospitals and power plants. For each, count the particles in the nucleus and choose its symbol: the mass number A at the upper left, the atomic number Z at the lower left. Neutrons = A − Z.',
 pickLabel:'Choose the symbol',pickTeks:'C.14(A)',pickQ:'Which symbol is this nuclide?',
 next:'Next: Stable or not',
 cases:[
 {id:'n-1',obj:'11.1.2',ctx:'A treatment capsule',title:'Iodine-131',
  ev:`<p>A patient with thyroid cancer swallows a capsule of <b>iodine-131</b>. Iodine’s atomic number is <b>53</b>. Ordinary iodine, in iodized salt, is iodine-127.</p>`,
  num:{p:'How many neutrons are in an iodine-131 nucleus?'+slip(78,0,'131:NfromA|53:protons|184:sumNZ'),unit:'neutrons',ans:78,tol:0,wrong:[131,53,184],why:`131 − 53 = 78 neutrons.`,hint:'Not yet. Neutrons = mass number − atomic number.'},
  pick:{ans:'a',opts:[['a',I(131,53,'I'),''],['b',I(53,131,'I'),''],['c',I(131,78,'I'),'']]},
  q:'Why does the thyroid take up iodine-131 just as it takes up iodine-127?',opts:[['Both have 53 protons and the same electrons, so they react alike.',1,'Correct. Chemistry depends on electrons, and isotopes of one element have the same electrons.'],['Both have 131 nucleons, so the gland cannot tell them apart.',0,'Iodine-127 has 127 nucleons. What they share is 53 protons and the same electrons.'],['The thyroid takes up only radioactive atoms, of any element.',0,'The thyroid collects iodine, any isotope of it, to make its hormones.']]},
 {id:'n-2',obj:'11.1.2',ctx:'A PET scan tracer',title:'Fluorine-18',
  ev:`<p>Fluorine-18 is the tracer in most PET scans. It is made fresh, close to the hospital, because half of it decays in about <b>110${NB}minutes</b>. Fluorine’s atomic number is <b>9</b>; its only stable isotope is fluorine-19.</p>`,
  num:{p:'How many neutrons are in a fluorine-18 nucleus?'+slip(9,0,'18:NfromA|27:sumNZ'),unit:'neutrons',ans:9,tol:0,wrong:[18,27],why:`18 − 9 = 9 neutrons, one fewer than fluorine-19.`,hint:'Not yet. Subtract the atomic number from the mass number.'},
  pick:{ans:'c',opts:[['a',I(9,18,'F'),''],['b',I(18,9,'Ar'),''],['c',I(18,9,'F'),'']]},
  q:'Fluorine-18 and fluorine-19 differ in which way?',opts:[['Fluorine-18 has one neutron fewer.',1,'Correct. Same 9 protons; 9 neutrons against 10.'],['Fluorine-18 has one proton fewer.',0,'Then it would not be fluorine. Both have 9 protons.'],['Fluorine-18 has one electron fewer.',0,'Electrons are outside the nucleus and do not set the mass number.']]},
 {id:'n-3',obj:'11.1.2',ctx:'Reactor fuel',title:'Uranium-235 and uranium-238',
  ev:`<p>Natural uranium is about <b>99.3%</b> uranium-238 and <b>0.7%</b> uranium-235 (IAEA abundances; World Nuclear Association). Reactor fuel is enriched toward <b>5%</b> uranium-235. Uranium’s atomic number is <b>92</b>.</p>`,
  num:{p:'How many neutrons are in a uranium-235 nucleus?'+slip(143,0,'235:NfromA|92:protons|327:sumNZ|146:otherIso'),unit:'neutrons',ans:143,tol:0,wrong:[235,92,327,146],why:`235 − 92 = 143, three fewer than uranium-238’s 146.`,hint:'Not yet. 235 − 92.'},
  pick:{ans:'b',opts:[['a',I(238,92,'U'),''],['b',I(235,92,'U'),''],['c',I(92,235,'U'),'']]},
  q:'What do uranium-235 and uranium-238 have in common?',opts:[['The same 92 protons, so the same element',1,'Correct. They differ only in neutrons: 143 against 146.'],['The same number of neutrons, 146',0,'Uranium-235 has 143 neutrons; uranium-238 has 146.'],['The same mass number, since both are uranium',0,'Their mass numbers differ, 235 and 238. The atomic number is what they share.']]},
 {id:'n-4',obj:'11.1.2',ctx:'A bone scan',title:'Technetium-99m',
  ev:`<p>About 80% of nuclear-medicine procedures use <b>technetium-99m</b> (World Nuclear Association). Technetium’s atomic number is <b>43</b>. The m stands for metastable.</p>`,
  num:{p:'How many neutrons are in a technetium-99m nucleus?'+slip(56,0,'99:NfromA|43:protons|142:sumNZ'),unit:'neutrons',ans:56,tol:0,wrong:[99,43,142],why:`99 − 43 = 56 neutrons.`,hint:'Not yet. The m does not change the count: 99 − 43.'},
  pick:{ans:'b',opts:[['a',I(43,'99m','Tc'),''],['b',I('99m',43,'Tc'),''],['c',I('99m',56,'Tc'),'']]},
  q:'What does the m in technetium-99m tell you about the nucleus?',opts:[['It holds extra energy that it will give off.',1,'Correct. A metastable nucleus later gives off its extra energy, as a gamma ray, with no change in its particles.'],['It has one more neutron than usual.',0,'The m adds no particle. Technetium-99m and technetium-99 both have 56 neutrons.'],['It is made by a medical machine.',0,'The m is about the nucleus: it holds extra energy.']]}
 ]},
stable:{title:'Stable or not',sub:'Neutrons per proton and the band of stability',intro:'Four nuclides. Find each one’s neutron-to-proton ratio, N/Z, and compare it with the band of stability: near 1 for light nuclei, rising to about 1.5 for lead. Then predict what the nucleus does. Every prediction is checked against the IAEA chart of nuclides.',
 pickLabel:'Predict',pickTeks:'C.14(C)',pickQ:'How is this nuclide likely to behave?',
 next:'Next: Nuclear or chemical',
 cases:[
 {id:'s-1',obj:'11.1.3',ctx:'Dating old wood',title:'Carbon-14',
  ev:`<p>${I(14,6,'C')} forms in the upper atmosphere and ends up in every living thing. Carbon’s stable isotopes, carbon-12 and carbon-13, have <b>6</b> and <b>7</b> neutrons.</p>`,
  num:{p:'What is the neutron-to-proton ratio of carbon-14?'+slip(1.333,0.007,'0.75:NZflip|2.333:AoverZ'),unit:'',ans:1.333,tol:0.007,wrong:[0.75,2.333],why:`N = 14 − 6 = 8; 8 ÷ 6 = 1.33, above carbon-13’s 1.17.`,hint:'Not yet. Find N = A − Z, then divide by Z.'},
  pick:{ans:'b',opts:ord('s','b','p','a')},
  q:'What does a carbon-14 nucleus become when it decays?',opts:[['Nitrogen-14: a neutron became a proton.',1,'Correct. 7 protons and 7 neutrons: stable nitrogen-14.'],['Boron-14: a proton became a neutron.',0,'That is the change for too many protons. Carbon-14 has too many neutrons.'],['Carbon-12: it lost two of its neutrons.',0,'A beta decay does not remove neutrons. It turns one neutron into a proton.']]},
 {id:'s-2',obj:'11.1.3',ctx:'The air you breathe',title:'Oxygen-16',
  ev:`<p>${I(16,8,'O')} makes up almost all of the oxygen in air and water. It has <b>8</b> protons and <b>8</b> neutrons.</p>`,
  num:{p:'What is the neutron-to-proton ratio of oxygen-16?'+slip(1,0.005,'2:AoverZ'),unit:'',ans:1,tol:0.005,wrong:[2],why:`8 ÷ 8 = 1.00.`,hint:'Not yet. Divide the neutrons by the protons.'},
  pick:{ans:'s',opts:ord('b','s','a','p')},
  q:'Why is oxygen-16 stable?',opts:[['It is light and has N = Z, right in the band.',1,'Correct. Light stable nuclei have about equal numbers. Both its numbers, 8 and 8, are also magic numbers.'],['Every nucleus with 16 nucleons is stable.',0,'Nitrogen-16 and fluorine-16 also have 16 nucleons and are radioactive.'],['Oxygen is a gas, and gases are not radioactive.',0,'Radon is a gas and is radioactive. Stability depends on the nucleus, not the state.']]},
 {id:'s-3',obj:'11.1.3',ctx:'A second PET tracer',title:'Carbon-11',
  ev:`<p>${I(11,6,'C')} has <b>6</b> protons and <b>5</b> neutrons. Carbon’s stable isotopes have 6 and 7 neutrons. Half of a sample decays in about <b>20${NB}minutes</b> (IAEA).</p>`,
  num:{p:'What is the neutron-to-proton ratio of carbon-11?'+slip(0.833,0.005,'1.2:NZflip|1.833:AoverZ'),unit:'',ans:0.833,tol:0.005,wrong:[1.2,1.833],why:`5 ÷ 6 = 0.83, below 1.00: too few neutrons.`,hint:'Not yet. N = 11 − 6 = 5; divide by 6.'},
  pick:{ans:'p',opts:ord('a','b','p','s')},
  q:'What does a carbon-11 nucleus become?',opts:[['Boron-11: a proton became a neutron.',1,'Correct. 5 protons and 6 neutrons: stable boron-11.'],['Nitrogen-11: a neutron became a proton.',0,'That adds a proton, the wrong way for a nucleus that already has too many.'],['Beryllium-7: it lost an alpha particle.',0,'Alpha decay is mainly for heavy nuclei beyond lead.']]},
 {id:'s-4',obj:'11.1.4',ctx:'A heavy radioisotope',title:'Polonium-210',
  ev:`<p>${I(210,84,'Po')} is one of the last steps in the natural decay of uranium. Polonium’s atomic number, <b>84</b>, is beyond lead’s <b>82</b>.</p>`,
  num:{p:'What is the neutron-to-proton ratio of polonium-210?'+slip(1.5,0.008,'0.667:NZflip|2.5:AoverZ'),unit:'',ans:1.5,tol:0.008,wrong:[0.667,2.5],why:`N = 210 − 84 = 126; 126 ÷ 84 = 1.50.`,hint:'Not yet. Find N, then divide by 84.'},
  pick:{ans:'a',opts:ord('s','p','b','a')},
  q:'Polonium-210 has the same 126 neutrons as stable lead-208. Why is it still radioactive?',opts:[['No element beyond lead has a stable isotope.',1,'Correct. With 84 protons it is too heavy. It sheds an alpha particle and becomes lead-206; the IAEA lists a half-life of 138 days.'],['It has too few neutrons for any nucleus.',0,'Its ratio, 1.50, is near lead-208’s 1.54. The problem is its size.'],['Its 126 neutrons make it unstable.',0,'Lead-208 has 126 neutrons and is stable. The 84 protons are the problem.']]}
 ]},
kind:{title:'Nuclear or chemical',sub:'What changes, and how much energy',intro:'Four changes. Decide whether each is nuclear, chemical or physical: does a nucleus change, do atoms trade partners, or does only the form change? Methane’s energy of burning, 890.8 kJ per mole (OpenStax), is the yardstick for energy.',
 pickLabel:'Classify',pickTeks:'C.14(A)',pickQ:'What kind of change is this?',
 next:'Next: the Unit 11 case file',
 cases:[
 {id:'k-1',obj:'11.1.1',ctx:'A fence in Galveston',title:'Iron rusting',
  ev:`<p>Over a summer, a steel fence near the beach rusts: iron reacts with oxygen and water to form a hydrated iron(III) oxide.</p>`,
  pick:{ans:'c',opts:[['n','Nuclear: a nucleus changes',''],['c','Chemical: atoms trade partners',''],['p','Physical: only the form changes','']]},
  q:'Which nuclei are in the rust?',opts:[['The same iron, oxygen and hydrogen nuclei as before',1,'Correct. A chemical reaction changes bonds, never nuclei.'],['New nuclei made from the iron and the oxygen',0,'Rusting rearranges atoms. Every nucleus stays the same.'],['Fewer nuclei, because the iron has worn away',0,'The iron is still there, in the rust. No nucleus is lost.']]},
 {id:'k-2',obj:'11.1.1',ctx:'A basement test',title:'Radon gas',
  ev:`<p>Radon-222, ${I(222,86,'Rn')}, seeps from soil into basements. Each radon nucleus that decays sends out an alpha particle, ${I(4,2,'He')}, and becomes polonium-218 (IAEA; half-life 3.82 days).</p>`,
  num:{p:'How many protons does the polonium-218 nucleus have?'+slip(84,0,'88:alphaAdd|82:alphaZ|86:gammaChange'),unit:'protons',ans:84,tol:0,wrong:[88,82,86],why:`86 − 2 = 84: the alpha particle carried off 2 protons.`,hint:'Not yet. An alpha particle carries 2 protons away.'},
  pick:{ans:'n',opts:[['c','Chemical: atoms trade partners',''],['p','Physical: only the form changes',''],['n','Nuclear: a nucleus changes','']]},
  q:'Could adding a chemical to the air stop radon nuclei from decaying?',opts:[['No: decay barely depends on the atom’s surroundings.',1,'Correct. A chemical could trap radon or remove it, but the nuclei decay at the same rate.'],['Yes: a chemical that bonds to radon would stop it.',0,'Radon hardly bonds at all, and bonding changes a decay rate very little.'],['Yes: cooling the air with a chemical would stop it.',0,'Temperature changes a decay rate very little. Radon is removed by venting it outside.']]},
 {id:'k-3',obj:'11.1.1',ctx:'A science fair',title:'Dry ice turning to gas',
  ev:`<p>A block of dry ice, solid carbon dioxide, slowly turns into carbon dioxide gas on a table.</p>`,
  pick:{ans:'p',opts:[['p','Physical: only the form changes',''],['n','Nuclear: a nucleus changes',''],['c','Chemical: atoms trade partners','']]},
  q:'What is the same before and after?',opts:[['The CO₂ molecules: only their arrangement changes.',1,'Correct. Solid to gas is a change of state. No bonds break inside the molecules, and no nucleus changes.'],['Nothing: the carbon dioxide becomes new elements.',0,'The molecules are still carbon dioxide. A change of state makes no new substance.'],['Only the mass: the molecules break into C and O.',0,'The molecules stay whole. Breaking them would be a chemical change.']]},
 {id:'k-4',obj:'11.1.1',ctx:'A radiation therapy source',title:'Cobalt-60',
  ev:`<p>Cobalt-60 decays by beta emission to nickel-60, which then gives off gamma rays. The decay of <b>one mole</b> of cobalt-60 nuclei releases <b>2.72${NB}×${NB}10⁸${NB}kJ</b>, a value computed from the IAEA’s 2.823${NB}MeV per decay. Burning one mole of methane releases <b>890.8${NB}kJ</b>.</p>`,
  num:{p:'How many times as much energy per mole does the decay release? Type the number without commas, or as 3.05e5.'+slip(305300,1600,'0.00000327:ratio'),unit:'times',ans:305300,tol:1600,wrong:[0.00000327],why:`2.72 × 10⁸ ÷ 890.8 = 3.05 × 10⁵: about 300,000 times.`,hint:'Not yet. Divide the larger energy by the smaller.'},
  pick:{ans:'n',opts:[['c','Chemical: atoms trade partners',''],['n','Nuclear: a nucleus changes',''],['p','Physical: only the form changes','']]},
  q:'Which fact best shows that this change is nuclear?',opts:[['Cobalt became nickel: the number of protons changed.',1,'Correct. Only a nuclear change turns one element into another.'],['It released energy, which nuclear changes always do.',0,'Chemical changes release energy too. The change of element is the sign.'],['It happened in a hospital, where nuclear work is done.',0,'Where a change happens does not decide its kind. What changed does.']]}
 ]}
};
})();
