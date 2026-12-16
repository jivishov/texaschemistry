/* Lesson 11.4 missions. Every case carries an objective ID. Data: OpenStax 21.4 (fission and fusion equations, control rods,
   critical mass, 15,000,000 K); World Nuclear Association, Physics of Nuclear Energy (2.5 neutrons per fission, 82 TJ/kg,
   moderator, 0.7% and 5% uranium-235); NASA (the Sun); ERCOT Fact Sheet, December 2026 (shares; 43,283 MW of solar); EIA
   (two Texas plants, two reactors each). Methane 5.55 × 10⁷ J/kg computed from OpenStax Table 5.2. A num's wrong:[…] lists
   the values the usual wrong paths give; each lies outside the tolerance. A hidden .sslip in a prompt gives
   U2.nuc.missions() the slips it names. Pick buttons keep their order on the page, so the answer's place varies from case to
   case; decide options are shuffled, and kept close in length. */
(function(){
U2.nuc.missions();
const NB=' ',I=(A,Z,s)=>U2.nuc.isoHTML(A,String(Z).replace('-','−'),s);
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const K={f:['f','Fission: a heavy nucleus splits',''],u:['u','Fusion: light nuclei join',''],d:['d','Radioactive decay: one nucleus changes on its own','']};
const kinds=(...k)=>k.map(x=>K[x]);

window.MISSIONS={order:['kind','reactor','texas'],noCaseTab:true,
kind:{title:'Split or join',sub:'Fission, fusion or decay',intro:'Four nuclear equations. Balance each one, then decide what kind of reaction it is: a heavy nucleus splitting, light nuclei joining, or a single nucleus decaying on its own.',
 pickLabel:'Classify',pickTeks:'C.14(B)',pickQ:'What kind of nuclear reaction is this?',
 next:'Next: Inside the reactor',
 cases:[
 {id:'k-1',obj:'11.4.1',ctx:'Inside a reactor core',title:'Uranium-235 and a neutron',
  ev:`<p class="u11eq">${I(1,0,'n')} + ${I(235,92,'U')} → ${I(140,54,'Xe')} + ${I(94,38,'Sr')} + ? ${I(1,0,'n')}</p>`,
  num:{p:'How many neutrons are freed?'+slip(2,0,'1:neutrons'),unit:'neutrons',ans:2,tol:0,wrong:[1,3],why:`1 + 235 = 236; 236 − 140 − 94 = 2.`,hint:'Not yet. Start from 1 + 235 = 236 on the left.'},
  pick:{ans:'f',opts:kinds('u','f','d'),why:'A neutron strikes uranium-235 and it splits into two smaller nuclei: fission.',no:'Not quite. Fission splits a heavy nucleus, usually after a neutron strikes it; fusion joins light nuclei; decay is one nucleus changing on its own.'},
  q:'Why does it matter that more than one neutron is freed?',opts:[['Each freed neutron can split another nucleus.',1,'Correct. That is what makes a chain reaction possible.'],['The extra neutrons carry away all the energy.',0,'Most of the energy goes to the two fragments. The neutrons matter because they cause more fissions.'],['Neutrons turn the fragments into stable nuclei.',0,'The fragments are radioactive; the freed neutrons go on to split more uranium.']]},
 {id:'k-2',obj:'11.4.2',ctx:'An experiment on Earth',title:'Deuterium and tritium',
  ev:`<p class="u11eq">${I(2,1,'H')} + ${I(3,1,'H')} → ? + ${I(1,0,'n')}</p>`,
  num:{p:'What is the mass number of the missing nuclide?'+slip(4,0,'5:leftOnly|6:addRight'),unit:'',ans:4,tol:0,wrong:[5,6,3],why:`2 + 3 = 5; 5 − 1 = 4: helium-4.`,hint:'Not yet. Add the left side, then take away the neutron.'},
  pick:{ans:'u',opts:kinds('f','d','u'),why:'Two light nuclei join into helium-4: fusion.',no:'Not quite. Fission splits a heavy nucleus, usually after a neutron strikes it; fusion joins light nuclei; decay is one nucleus changing on its own.'},
  q:'What must the experiment reach before this reaction runs?',opts:[['A temperature of millions of degrees',1,'Correct. Hydrogen-2 and hydrogen-3 are heated to 150 million °C or more (ITER), about ten times the Sun’s core.'],['A large piece of fuel, the critical mass',0,'Critical mass belongs to fission chain reactions. Fusion needs extreme temperature.'],['Control rods pulled out of the fuel',0,'Control rods are for fission reactors.']]},
 {id:'k-3',obj:'11.4.3',ctx:'A medical isotope',title:'Molybdenum-99',
  ev:`<p class="u11eq">${I(99,42,'Mo')} → ${I(99,43,'Tc')} + ?</p><p>Molybdenum-99 is itself made by fission in reactors.</p>`,
  num:{p:'What is the bottom number (charge) of the missing particle? Type it with its sign.'+slip(-1,0,'1:sign'),unit:'',ans:-1,tol:0,wrong:[1,0],why:`42 = 43 + ?, so ? = −1: a beta particle.`,hint:'Not yet. 42 = 43 + ?'},
  pick:{ans:'d',opts:kinds('d','f','u'),why:'One nucleus changes on its own, with nothing striking it: beta decay.',no:'Not quite. Fission splits a heavy nucleus, usually after a neutron strikes it; fusion joins light nuclei; decay is one nucleus changing on its own.'},
  q:'How is this different from fission, though both happen in reactors?',opts:[['One nucleus changes on its own and stays the same size.',1,'Correct. Beta decay keeps the mass number; fission splits a nucleus into two much smaller ones.'],['It needs a neutron to strike the nucleus before it can happen.',0,'Decay needs no trigger. Fission of uranium-235 does.'],['It joins two smaller nuclei into a single larger one.',0,'That would be fusion. Here one nucleus changes on its own.']]},
 {id:'k-4',obj:'11.4.2',ctx:'In the Sun',title:'Helium-3 and helium-3',
  ev:`<p>One step of the Sun's fusion joins two helium-3 nuclei:</p><p class="u11eq">${I(3,2,'He')} + ${I(3,2,'He')} → ${I(4,2,'He')} + 2 ?</p>`,
  num:{p:'Each of the two identical particles has what mass number?'+slip(1,0,'2:perEach'),unit:'',ans:1,tol:0,wrong:[2,0],why:`6 = 4 + 2 × 1, and 4 = 2 + 2 × 1: two protons, ${I(1,1,'H')}.`,hint:'Not yet. 3 + 3 = 4 + 2 × ?'},
  pick:{ans:'u',opts:kinds('u','d','f'),why:'Two helium-3 nuclei join into helium-4: fusion, one of the Sun’s steps.',no:'Not quite. Fission splits a heavy nucleus, usually after a neutron strikes it; fusion joins light nuclei; decay is one nucleus changing on its own.'},
  q:'Why can this happen in the Sun’s core but not in a room?',opts:[['The core is hot enough to push nuclei together.',1,'Correct. At about 15 million °C (NASA), nuclei move fast enough to overcome their push.'],['Helium is a gas only in the Sun, not on Earth.',0,'Helium is a gas on Earth too. Temperature is what matters.'],['The Sun contains uranium that splits the helium.',0,'The Sun runs on fusion of light nuclei, not on uranium.']]}
 ]},
reactor:{title:'Inside the reactor',sub:'Chain reactions and their control',intro:'Four questions an operator in a Texas control room thinks about. Each fission frees about 2.5 neutrons on average (World Nuclear Association). How many of them cause a new fission decides whether the chain grows, holds steady or dies out.',
 pickLabel:'Predict',pickTeks:'C.14(B)',pickQ:'What happens to the chain reaction?',
 next:'Next: Power for Texas',
 cases:[
 {id:'c-1',obj:'11.4.1',ctx:'A thought experiment',title:'If each fission led to two',
  ev:`<p>Suppose each fission led to <b>2</b> new fissions on average. A real reactor is never run like this: even while its power is rising, each fission leads to only slightly more than 1.</p>`,
  num:{p:'Starting from 1 fission, how many fissions are in the 6th generation after it?'+slip(64,0,'12:chainAdd|36:powSwap|32:offByOne|128:offByOne'),unit:'fissions',ans:64,tol:0,wrong:[12,36,32,128],why:`2⁶ = 64.`,hint:'Not yet. Multiply by 2 once for each generation.'},
  pick:{ans:'g',opts:[['s','It holds steady',''],['g','It grows',''],['d','It dies out','']],why:'Each fission leads to 2 more, so each generation doubles: the chain grows.',no:'Not quite. Count new fissions per fission: more than 1, the chain grows; exactly 1, it holds steady; less than 1, it dies out.'},
  q:'What do operators do once the power reaches the level they want?',opts:[['Move the rods in until each fission leads to one more.',1,'Correct. A steady chain is the normal running state.'],['Pull the rods out the rest of the way to hold it.',0,'That would make the chain grow further.'],['Add more uranium-235 to the core to cool it.',0,'More fuel would speed it up. Rods hold it steady.']]},
 {id:'c-2',obj:'11.4.1',ctx:'Normal running',title:'Steady power',
  ev:`<p>Of the 2.5 neutrons each fission frees, on average 0.6 escape the core and some are absorbed by the control rods and other materials. The rest cause new fissions.</p>`,
  num:{p:'How many must be absorbed, per fission, to keep the chain exactly steady?'+slip(0.9,0.01,'1.9:keepOne|1.5:escape'),unit:'neutrons',ans:0.9,tol:0.01,wrong:[1.9,1.5,1],why:`2.5 − 0.6 − 1 = 0.9: exactly one neutron is left to cause the next fission.`,hint:'Not yet. Steady means exactly 1 neutron per fission goes on to cause another.'},
  pick:{ans:'s',opts:[['g','It grows',''],['d','It dies out',''],['s','It holds steady','']],why:'Exactly 1 neutron per fission goes on to cause another fission: the chain holds steady.',no:'Not quite. Count new fissions per fission: more than 1, the chain grows; exactly 1, it holds steady; less than 1, it dies out.'},
  q:'What does the moderator, often water, do?',opts:[['Slows neutrons, so uranium-235 splits more readily.',1,'Correct (World Nuclear Association).'],['Absorbs neutrons to stop the chain reaction at once.',0,'That is the control rods’ job.'],['Turns the uranium-238 in the fuel into helium.',0,'A moderator only slows neutrons down.']]},
 {id:'c-3',obj:'11.4.1',ctx:'A research question',title:'A small sample',
  ev:`<p>A lab holds a few grams of uranium-235, far below the critical mass. Of each fission's 2.5 neutrons, 2.0 escape through the surface.</p>`,
  num:{p:'On average, how many new fissions does each fission cause?'+slip(0.5,0.01,'4.5:addEscape|2:escapeOnly|2.5:escape'),unit:'',ans:0.5,tol:0.01,wrong:[4.5,2,2.5],why:`2.5 − 2.0 = 0.5: fewer than one, so the chain dies out.`,hint:'Not yet. Take away the escaping neutrons.'},
  pick:{ans:'d',opts:[['d','It dies out',''],['s','It holds steady',''],['g','It grows','']],why:'Each fission leads to only 0.5 more, so each generation halves: the chain dies out.',no:'Not quite. Count new fissions per fission: more than 1, the chain grows; exactly 1, it holds steady; less than 1, it dies out.'},
  q:'What does “critical mass” mean, then?',opts:[['Enough fuel that the chain keeps going on its own.',1,'Correct. With more fuel, fewer neutrons escape before they hit a nucleus.'],['The mass at which uranium nuclei start to decay.',0,'Uranium-235 decays in any amount. Critical mass is about fission chains.'],['The most uranium a lab is allowed by law to hold.',0,'It is a physical amount set by escaping neutrons, not a rule.']]},
 {id:'c-4',obj:'11.4.1',ctx:'Fuel delivery',title:'Enriched fuel',
  ev:`<p>Natural uranium is <b>0.7%</b> uranium-235. Reactor fuel is enriched toward <b>5%</b> (World Nuclear Association).</p>`,
  num:{p:'How many times the natural share of uranium-235 is 5%?'+slip(7.14,0.05,'0.14:ratio|4.3:diff'),unit:'times',ans:7.14,tol:0.05,wrong:[0.14,4.3],why:`5 ÷ 0.7 = 7.1.`,hint:'Not yet. Divide 5 by 0.7.'},
  pick:{ans:'g',opts:[['x','It must grow without limit',''],['d','It still dies out',''],['g','It can be kept going','']],q:'Natural uranium cannot keep a chain going in reactors like the ones in Texas. With fuel enriched toward 5%, the chain…',why:'With more uranium-235, enough neutrons cause new fissions, and the control rods then hold the chain steady.',no:'Not quite. Count new fissions per fission: more than 1, the chain grows; exactly 1, it holds steady; less than 1, it dies out.'},
  q:'Why is the uranium enriched at all?',opts:[['Only uranium-235 splits readily with slow neutrons.',1,'Correct. Most natural uranium is uranium-238, which does not keep a chain going in such reactors.'],['Uranium-238 is too radioactive to handle safely.',0,'Uranium-238 has a half-life of 4.47 billion years: very weakly radioactive.'],['Enriching makes the fuel lighter and easier to ship.',0,'Enrichment raises the share of uranium-235; it is not about weight.']]}
 ]},
texas:{title:'Power for Texas',sub:'Nuclear plants and solar farms on the ERCOT grid',intro:'Four questions about where Texas electricity comes from, using the ERCOT Fact Sheet of December 2026 and the EIA. ERCOT serves about 90% of the state’s electric load.',
 pickLabel:'Choose',pickTeks:'C.14(C)',pickQ:'Which nuclear process is behind it?',
 next:'Next: the Unit 11 case file',
 cases:[
 {id:'t-1',obj:'11.4.4',ctx:'Somervell County',title:'Comanche Peak',
  ev:`<p>Comanche Peak, near Glen Rose, has two reactors (EIA). In 2025 nuclear plants made <b>8.6%</b> of ERCOT’s energy from <b>2.9%</b> of its capacity (ERCOT).</p>`,
  num:{p:'How many times its capacity share is nuclear’s energy share?'+slip(2.97,0.03,'0.337:capFactor|5.7:diff'),unit:'times',ans:2.97,tol:0.03,wrong:[0.337,5.7],why:`8.6 ÷ 2.9 = 3.0.`,hint:'Not yet. Divide the energy share by the capacity share.'},
  pick:{ans:'f',opts:[['u','Fusion, in the plant',''],['f','Fission, in the plant',''],['n','None: it burns fuel','']],why:'The reactors split uranium-235 nuclei: fission.',no:'Not quite. Ask where the energy comes from: splitting uranium is fission, joining nuclei in the Sun is fusion, and burning fuel is a chemical change.'},
  q:'Why is the energy share so much larger than the capacity share?',opts:[['The reactors run near full power almost all the time.',1,'Correct. Few sources run so steadily.'],['Uranium releases more energy at night than by day.',0,'Fission does not depend on the time of day.'],['The plant makes extra energy from its control rods.',0,'Control rods absorb neutrons; they make no energy.']]},
 {id:'t-2',obj:'11.4.4',ctx:'West Texas',title:'A solar farm',
  ev:`<p>Solar was <b>19.7%</b> of ERCOT capacity in 2026 and made <b>13.9%</b> of its energy in 2025 (ERCOT).</p>`,
  num:{p:'How many times its capacity share is solar’s energy share?'+slip(0.706,0.01,'1.42:capFactor|5.8:diff'),unit:'times',ans:0.706,tol:0.01,wrong:[1.42,5.8],why:`13.9 ÷ 19.7 = 0.71: less than its capacity share.`,hint:'Not yet. Divide 13.9 by 19.7.'},
  pick:{ans:'u',opts:[['f','Fission, in the panel',''],['n','None at all',''],['u','Fusion, in the Sun','']],why:'Sunlight carries energy from fusion in the Sun; the panel itself has no nuclear reaction.',no:'Not quite. Ask where the energy comes from: splitting uranium is fission, joining nuclei in the Sun is fusion, and burning fuel is a chemical change.'},
  q:'Why does solar make less than its capacity share?',opts:[['It makes electricity only while the Sun is up.',1,'Correct. At night and under heavy clouds, solar cells make little or none.'],['Fusion in the Sun stops for part of each day.',0,'The Sun shines all the time; Texas turns away from it at night.'],['Its cells use up their nuclear fuel quickly.',0,'A solar cell has no nuclear fuel. It needs sunlight.']]},
 {id:'t-3',obj:'11.4.3',ctx:'Fuel per kilogram',title:'Uranium against natural gas',
  ev:`<p>A kilogram of uranium-235 releases <b>8.2${NB}×${NB}10¹³${NB}J</b> by fission (WNA). A kilogram of methane, the main part of natural gas, releases <b>5.55${NB}×${NB}10⁷${NB}J</b> when it burns (computed from OpenStax).</p>`,
  num:{p:'How many kilograms of methane release as much energy as 1 kg of uranium-235? Type it without commas, or as 1.48e6.'+slip(1477000,10000,'0.000000677:ratio|4.55e21:multiplied'),unit:'kg',ans:1477000,tol:10000,wrong:[0.000000677,4.55e21],why:`8.2 × 10¹³ ÷ 5.55 × 10⁷ = 1.48 × 10⁶ kg: about 1.5 million kilograms.`,hint:'Not yet. Divide the uranium energy by the methane energy.'},
  pick:{ans:'f',opts:[['f','Fission',''],['u','Fusion',''],['n','None: burning','']],q:'Which process releases the uranium’s energy?',why:'Uranium-235 releases its energy by fission.',no:'Not quite. Ask where the energy comes from: splitting uranium is fission, joining nuclei in the Sun is fusion, and burning fuel is a chemical change.'},
  q:'Where does the energy of burning methane come from?',opts:[['Bonds between atoms: a chemical change.',1,'Correct. No nucleus changes when methane burns.'],['A tiny bit of fission in the carbon nuclei.',0,'Carbon nuclei come through burning unchanged.'],['Fusion of the hydrogen in the methane.',0,'Burning rearranges atoms; fusion needs millions of degrees.']]},
 {id:'t-4',obj:'11.4.4',ctx:'Matagorda County',title:'The South Texas Project',
  ev:`<p>The South Texas Project, near Bay City, has two reactors; Comanche Peak has two more (EIA). As of 2026, Texas has no other nuclear power plant.</p>`,
  num:{p:'How many power reactors does Texas have in all?',unit:'reactors',ans:4,tol:0,wrong:[2,1],why:`2 plants × 2 reactors = 4.`,hint:'Not yet. Two plants, two reactors each.'},
  pick:{ans:'f',opts:[['u','Fusion',''],['n','None: burning',''],['f','Fission','']],q:'Which nuclear process runs these reactors?',why:'Both Texas plants run on fission of uranium-235.',no:'Not quite. Ask where the energy comes from: splitting uranium is fission, joining nuclei in the Sun is fusion, and burning fuel is a chemical change.'},
  q:'What happens to the reactors’ used fuel?',opts:[['It is radioactive, so it is shielded and stored for a long time.',1,'Correct. Fission fragments such as strontium-90 and cesium-137 have half-lives near 30 years.'],['It is stable lead, so it can go to an ordinary landfill.',0,'Lead ends a decay series, but used fuel holds many radioactive fragments.'],['It is burned with natural gas to finish using its energy.',0,'Burning cannot touch nuclear energy; the fuel is stored and shielded.']]}
 ]}
};
})();
