/* Lesson 10.4 missions. Every case carries an objective ID. Water: c ice 2.09, water 4.184 J/(g·°C); ΔH fusion 6.01 kJ/mol
   at 0 °C, vaporization 40.67 kJ/mol at 100 °C (OpenStax 10.3); vaporization at 37 °C, 43.46 kJ/mol (r10-sources.md).
   Ammonium nitrate dissolving +25.69 kJ/mol (CRC, very dilute, 25 °C). Diagrams d-1 and d-2 mark only the gap between the
   levels: 2H₂O(l) lies 571.6 kJ below 2H₂(g) + O₂(g) (OpenStax 5.3). Course molar masses. A num's wrong:[…] lists the values the usual
   wrong paths give; each lies outside the tolerance. A hidden .sslip in a prompt gives U2.thermo.missions() the slips it
   names. Pick buttons keep their order on the page, so the answer's place varies from case to case; decide options are
   shuffled, and kept close in length. The diagrams are sketches: neither the gap nor the hump is to scale. */
(function(){
U2.thermo.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const EXO=(o)=>o.map(k=>[k,{x:'Exothermic: the system releases heat',n:'Endothermic: the system absorbs heat'}[k],'']);
const SEG=(o)=>o.map(k=>[k,{iw:'Ice warming',m:'Ice melting',ww:'Water warming',b:'Water boiling',sw:'Steam warming'}[k],'']);
/* an energy diagram as an SVG string: reactants on the left, products on the right, a hump between them. The two levels sit
   80 px apart whatever ΔH is: a sketch, with neither the gap nor the hump to scale. o: {r, p, up, vr, vp, dH} */
const DIAG=(o)=>{const yR=o.up?140:60,yP=o.up?60:140,T='font:600 12px var(--body);fill:var(--ink)',S='font:600 11px var(--body);fill:var(--muted)';
  const lab=(x,y,t,st)=>`<text x="${x}" y="${y}" text-anchor="middle" style="${st}">${t}</text>`;
  const aria=`Energy diagram. ${o.r}${o.vr?' at '+o.vr:''} on the left; a hump; ${o.p}${o.vp?' at '+o.vp:''} on the right, ${o.up?'higher':'lower'} than the reactants.`;
  return`<svg class="u10d" viewBox="0 0 320 180" role="img" aria-label="${aria}"><rect width="320" height="180" rx="8" style="fill:var(--sunk)"/>`+
   `<path d="M30 168 V14" style="stroke:var(--muted);stroke-width:1.5;fill:none"/><path d="M30 10 l-4 8 h8 z" style="fill:var(--muted)"/>`+
   `<text x="20" y="96" text-anchor="middle" transform="rotate(-90 20 96)" style="${S}">Enthalpy</text>`+
   `<path d="M45 ${yR} H120 C145 ${yR} 145 30 160 30 C175 30 175 ${yP} 200 ${yP} H290" style="stroke:var(--accent);stroke-width:2.5;fill:none"/>`+
   `<path d="M45 ${yR} H120 M200 ${yP} H290" style="stroke:var(--ink);stroke-width:3;fill:none"/>`+
   `<path d="M120 ${yR} H306" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3;fill:none"/>`+
   `<path d="M300 ${yR} V${yP+(o.up?7:-7)}" style="stroke:var(--ink);stroke-width:1.8"/><path d="${o.up?`M300 ${yP} l-5 9 h10 z`:`M300 ${yP} l-5 -9 h10 z`}" style="fill:var(--ink)"/>`+
   lab(82,yR-7,o.r,T)+lab(238,yP-7,o.p,T)+(o.vr?lab(82,yR+15,o.vr,S):'')+(o.vp?lab(238,yP+15,o.vp,S):'')+
   lab(160,22,'sketch, not to scale',S)+`<text x="294" y="${(yR+yP)/2+4}" text-anchor="end" style="${T}">ΔH${o.dH?' = '+o.dH:''}</text></svg>`};

window.MISSIONS={order:['flow','curve','diagram'],noCaseTab:true,
flow:{title:'Which way does heat flow?',sub:'Name the system, read the surroundings',intro:'Six moments from a Texas year: a track meet, a summer run, a porch in August, a glass of iced tea, a pecan orchard and a kitchen stove. For each, name the system, decide from what its surroundings do whether it absorbs or releases heat, and give the sign. A thermometer sits in the surroundings, so it shows the opposite of what the system does.',
 pickLabel:'Exo or endo?',pickTeks:'C.13(C)',pickQ:'How do you classify the process?',
 next:'Next: Read the heating curve',
 cases:[
 {id:'f-1',obj:'10.4.1',ctx:'A track meet',title:'An instant cold pack',
  ev:`<p>A trainer squeezes an instant cold pack and holds it on a sprinter’s ankle. Inside, <b>25.0${NB}g</b> of ammonium nitrate, NH<sub>4</sub>NO<sub>3</sub> (80.043${NB}g/mol), dissolves in water. Dissolving it absorbs <b>+25.69${NB}kJ/mol</b>.</p>`,
  num:{p:'How much heat does the dissolving absorb, in kJ?'+slip(8.024,0.04,'642.3:grams|-8.024:sign|8024:kJ'),unit:'kJ',ans:8.024,tol:0.04,wrong:[642.3,-8.024,8024],why:`n = 25.0 ÷ 80.043 = 0.3123${NB}mol; q = 0.3123 × 25.69 = +8.02${NB}kJ, absorbed from the water and the ankle.`,hint:'Not yet. Change grams to moles first, then multiply by 25.69 kJ/mol.'},
  pick:{ans:'n',opts:EXO(['x','n']),why:'The pack and the ankle cool, so the dissolving absorbs heat: ΔH > 0.',no:'Not quite. Name the system, then ask what the surroundings do.'},
  q:'Which describes the system and the heat flow?',opts:[['The dissolving solid; heat flows into it from the ankle',1,'Correct. The ankle is in the surroundings: it loses the heat the dissolving absorbs.'],['The ankle; cold flows into it from the dissolving crystals',0,'Cold does not flow. Heat leaves the ankle and goes into the dissolving solid.'],['The pack’s water; heat flows out of it into the ankle',0,'The ankle cools, so heat cannot be flowing into it.']]},
 {id:'f-2',obj:'10.4.1',ctx:'A summer run',title:'Sweat on a long run',
  ev:`<p>On a humid July morning in San Antonio, a runner sweats through a 40-minute run. Suppose <b>300${NB}g</b> of the sweat evaporates from the skin. At 37${NB}°C, evaporating water absorbs <b>43.46${NB}kJ/mol</b>, or 2.412${NB}kJ per gram.</p>`,
  num:{p:'Find q for the runner’s body, in kJ, with its sign, if all of that heat came from the body.'+slip(-723.7,3.6,'723.7:sign|-13038:grams|-723730:kJ'),unit:'kJ',ans:-723.7,tol:3.6,wrong:[723.7,-13038,-723730],why:`300 × 2.412 = 723.7${NB}kJ absorbed by the evaporating sweat, so the body loses it: q = −724${NB}kJ.`,hint:'Not yet. The sweat absorbs the heat, so the body loses it. Multiply the grams by 2.412 kJ/g, then give the body’s sign.'},
  pick:{ans:'n',opts:EXO(['n','x']),why:'The sweat is the system. It takes heat from the skin as it evaporates: ΔH > 0.',no:'Not quite. Is the system the sweat or the skin? The skin cools.'},
  q:'Why does the same run cool the runner less on a very humid day?',opts:[['Sweat evaporates more slowly in very humid air',1,'Correct. Sweat that does not evaporate carries no heat away, and sweat that drips off cools nothing.'],['Humid air makes sweat release heat as it forms',0,'Forming sweat is not the cooling step. Evaporation is, and it slows in humid air.'],['Water in humid air absorbs the body’s heat instead',0,'The cooling comes from the sweat evaporating. Humid air slows that down.']]},
 {id:'f-3',obj:'10.4.1',ctx:'A porch in August',title:'Dew on a cold can',
  ev:`<p>A can of soda straight from the refrigerator sits on a porch table on an August evening in Corpus Christi. Within a minute, drops of water bead on its outside. The water comes from the humid air.</p>`,
  pick:{ans:'x',opts:EXO(['x','n']),why:'Water vapor condenses on the can, and condensing releases heat into the can: ΔH < 0.',no:'Not quite. The system is the water vapor that turns to liquid. Does condensing absorb or release heat?'},
  q:'How does the dew change how fast the can warms?',opts:[['It speeds the warming: condensing releases heat into the can',1,'Correct. Each gram that condenses releases the heat it absorbed when it evaporated.'],['It slows the warming: the water film shields the can from warm air',0,'A thin film of water does not shield the can. The condensing water heats it.'],['No effect: dew is just water that leaked through the can',0,'The water comes from the air. Its condensing releases heat into the can.']]},
 {id:'f-4',obj:'10.4.1',ctx:'Iced tea',title:'Ice in a glass of tea',
  ev:`<p>Three ice cubes, <b>60.0${NB}g</b> in all, are dropped into a glass of sweet tea. Once the ice has warmed to 0${NB}°C, it melts. Melting ice absorbs <b>6.01${NB}kJ/mol</b>.</p>`,
  num:{p:'Find q for the tea while the ice melts, in kJ, if all the heat comes from the tea.'+slip(-20.02,0.1,'20.02:sign|-360.6:grams|-135.5:fusVap|-20017:kJ'),unit:'kJ',ans:-20.02,tol:0.1,wrong:[20.02,-360.6,-135.5,-20017],why:`n = 60.0 ÷ 18.015 = 3.331${NB}mol; 3.331 × 6.01 = 20.0${NB}kJ absorbed by the ice, so q(tea) = −20.0${NB}kJ.`,hint:'Not yet. Moles of ice × 6.01 kJ/mol is the heat the ice absorbs. The tea loses that much.'},
  pick:{ans:'n',opts:EXO(['x','n']),why:'The ice is the system. It absorbs heat from the tea as it melts: ΔH > 0.',no:'Not quite. Which cools, the tea or the ice?'},
  q:'Why does the ice stay at 0 °C while it melts in the warm tea?',opts:[['Melting ice absorbs heat without getting warmer',1,'Correct. Until the ice is gone, the heat it takes from the tea goes into melting it.'],['Ice releases cold into the tea until it melts',0,'Cold is not released. The ice takes heat from the tea.'],['Tea cannot be cooled far below room temperature',0,'It can, and it is: the melting ice takes heat from it.']]},
 {id:'f-5',obj:'10.4.1',ctx:'A pecan orchard',title:'Leaves in sunlight',
  ev:`<p>In a pecan orchard near San Saba, the leaves make sugar from carbon dioxide and water in sunlight: photosynthesis. Making one mole of glucose this way stores about <b>2,800${NB}kJ</b>.</p>`,
  pick:{ans:'n',opts:[['n','Endothermic: it absorbs energy from light',''],['x','Exothermic: it releases energy as heat','']],why:'The reacting carbon dioxide and water are the system. They absorb energy from light, not heat from their surroundings: ΔH > 0.',no:'Not quite. Does the reaction store energy or give it off?'},
  q:'Where does the energy stored in the sugar come from?',opts:[['The light that the leaves absorb',1,'Correct. Light supplies the energy; the products end up higher in energy than the reactants.'],['Heat released as bonds in carbon dioxide break',0,'Breaking a bond absorbs energy. It never releases it.'],['The warm air around the orchard',0,'Warm air does not drive photosynthesis. The energy comes from light.']]},
 {id:'f-6',obj:'10.4.3',ctx:'A kitchen',title:'A gas stove needs a spark',
  ev:`<p>A cook turns the knob of a gas stove. The natural gas, mostly methane, does not burn until the igniter clicks and makes a spark. Then the flame burns steadily, and a pot of water heats up. Burning methane releases <b>890.8${NB}kJ</b> per mole.</p>`,
  pick:{ans:'x',opts:EXO(['n','x']),why:'The burning methane is the system. The pot and the water warm: ΔH < 0.',no:'Not quite. What happens to the pot?'},
  q:'The gas needs a spark to start. Does that make burning endothermic?',opts:[['No: the spark only starts it; burning then releases far more',1,'Correct. The spark supplies the activation energy. Once some molecules react, the heat they release starts the next ones.'],['Yes: a reaction that needs energy to start is endothermic',0,'Every reaction must climb its hump first. The sign of ΔH depends on the levels.'],['Yes: the flame takes in heat from the spark and from the pan',0,'The pan warms, so heat flows from the flame into it.']]}
 ]},
curve:{title:'Read the heating curve',sub:'Sloped parts change temperature; flat parts change phase',intro:'A science class heats 100.0 g of ice in a covered pan on a hot plate at a steady rate and logs the temperature with a probe. Each heat below is for all 100.0 g, as on the model heating curve; in class the teacher turns the hot plate off before the pan boils dry. For each stretch of the log, name the part of the heating curve, then find its heat. Sloped parts: q = mcΔT. Flat parts: q = moles × ΔH.',
 pickLabel:'Name the part',pickTeks:'C.13(C)',pickQ:'Which part of the heating curve is this?',
 next:'Next: Read the diagram',
 cases:[
 {id:'c-1',obj:'10.4.2',ctx:'The first flat part',title:'Stuck at zero',
  ev:`<p>The pan holds <b>100.0${NB}g</b> of ice that started at −20${NB}°C. After the probe reaches <b>0.0${NB}°C</b>, it stays there for several minutes, though the hot plate never turns off.</p>`,
  num:{p:'How much heat goes in during this flat part, in kJ?'+slip(33.36,0.17,'601.0:grams|225.8:fusVap|33361:kJ'),unit:'kJ',ans:33.36,tol:0.17,wrong:[601.0,225.8,33361],why:`n = 100.0 ÷ 18.015 = 5.551${NB}mol; q = 5.551 × 6.01 = +33.4${NB}kJ.`,hint:'Not yet. A flat part at 0 °C is melting: moles × 6.01 kJ/mol.'},
  pick:{ans:'m',opts:SEG(['iw','m','ww','b','sw']),why:'A flat part at 0 °C: the ice is melting.',no:'Not quite. The temperature is not changing. What happens to water at 0 °C?'},
  q:'Why does the temperature stay at 0.0 °C while heat keeps going in?',opts:[['The heat pulls molecules apart instead of speeding them up',1,'Correct. Temperature tracks the molecules’ average kinetic energy, which does not change while the ice melts.'],['The probe cannot give a true reading while ice touches it',0,'The probe reads fine. The temperature really holds steady.'],['Heat stops flowing into the pan until all the ice has melted',0,'The hot plate keeps heating. The heat melts the ice.']]},
 {id:'c-2',obj:'10.4.2',ctx:'The second flat part',title:'The longest stretch',
  ev:`<p>Later, the same <b>100.0${NB}g</b> of water reaches <b>100.0${NB}°C</b> and holds there. This flat part lasts almost seven times as long as the one at 0.0${NB}°C.</p>`,
  num:{p:'How much heat goes in during this flat part, in kJ?'+slip(225.8,1.1,'4067:grams|33.36:fusVap|-225.8:sign'),unit:'kJ',ans:225.8,tol:1.1,wrong:[4067,33.36,-225.8],why:`q = 5.551${NB}mol × 40.67${NB}kJ/mol = +225.8${NB}kJ.`,hint:'Not yet. A flat part at 100 °C is boiling: moles × 40.67 kJ/mol.'},
  pick:{ans:'b',opts:SEG(['iw','m','ww','b','sw']),why:'A flat part at 100 °C: the water is boiling.',no:'Not quite. What happens to water at 100 °C at 1 atm?'},
  q:'Why is this flat part so much longer than the melting part?',opts:[['Boiling takes 40.67 kJ/mol; melting only 6.01 kJ/mol',1,'Correct. At a steady heating rate, the time is set by the heat each part needs: 40.67 ÷ 6.01 = 6.8.'],['Liquid water has a larger specific heat than solid ice',0,'Specific heat sets the slope of a sloped part, not the length of a flat one.'],['Hot water takes in heat more slowly than ice at 0 °C does',0,'The hot plate supplies heat at a steady rate. Boiling simply needs more of it.']]},
 {id:'c-3',obj:'10.4.2',ctx:'Between the flat parts',title:'A sloped stretch',
  ev:`<p>Between the two flat parts, the probe shows the <b>100.0${NB}g</b> of liquid water warming steadily from <b>0.0${NB}°C</b> to <b>100.0${NB}°C</b>.</p>`,
  num:{p:'How much heat goes in during this sloped part, in kJ?'+slip(41.84,0.21,'41840:kJ|20.90:wrongC|18.60:wrongC'),unit:'kJ',ans:41.84,tol:0.21,wrong:[41840,20.90,18.60],why:`q = 100.0 × 4.184 × 100.0 = 41,840${NB}J = 41.8${NB}kJ.`,hint:'Not yet. Use q = mcΔT with liquid water’s c, 4.184 J/(g·°C), then change J to kJ.'},
  pick:{ans:'ww',opts:SEG(['iw','m','ww','b','sw']),why:'Liquid water whose temperature rises: water warming.',no:'Not quite. The temperature is changing, and the sample is liquid.'},
  q:'Why does the ice-warming part rise more steeply than this one?',opts:[['Ice has a smaller c, so each joule warms it more',1,'Correct. 2.09 against 4.184 J/(g·°C): the same heat raises the ice’s temperature about twice as much.'],['Ice starts out colder, so at first it warms faster',0,'The starting temperature does not set the slope. The specific heat does.'],['Ice absorbs heat while liquid water releases it',0,'Both absorb heat on the sloped parts. Only the slope differs.']]},
 {id:'c-4',obj:'10.4.2',ctx:'A cooling run',title:'The curve in reverse',
  ev:`<p>For a cooling run, <b>50.0${NB}g</b> of water at 25.0${NB}°C goes into a freezer. The probe falls to <b>0.0${NB}°C</b> and holds there while the water turns to ice, then falls again.</p>`,
  num:{p:'Find q for the water during the flat part, in kJ, with its sign.'+slip(-16.68,0.09,'16.68:sign|-300.5:grams|-112.9:fusVap'),unit:'kJ',ans:-16.68,tol:0.09,wrong:[16.68,-300.5,-112.9],why:`n = 50.0 ÷ 18.015 = 2.775${NB}mol; 2.775 × 6.01 = 16.7${NB}kJ, released: q = −16.7${NB}kJ.`,hint:'Not yet. Freezing is melting in reverse: the same size, the opposite sign.'},
  pick:{q:'What happens during the flat part?',ans:'f',opts:[['m','The ice melts and absorbs heat',''],['f','The water freezes and releases heat',''],['b','The water boils and absorbs heat','']],why:'A flat part at 0 °C on the way down: the water freezes and releases heat.',no:'Not quite. The water is cooling and turning to ice.'},
  q:'Why must the freezer keep removing heat while the probe holds at 0.0 °C?',opts:[['Freezing water releases heat that must be carried away',1,'Correct. Until that heat is removed, the water cannot finish freezing.'],['The water must be cooled below 0 °C before any ice can form',0,'Ice forms at 0 °C. The heat it releases is what the freezer removes.'],['Freezing absorbs heat, so the freezer must replace it',0,'Freezing releases heat. Melting is the process that absorbs it.']]}
 ]},
diagram:{title:'Read the diagram',sub:'Energy diagrams: levels, ΔH, the hump and bonds',intro:'Four energy diagrams. On each, ΔH = products − reactants: products below the reactants mean heat was released, products above mean heat was absorbed. The hump is the activation energy. These diagrams are sketches: neither the gap nor the hump is drawn to scale. Read each diagram, then explain it.',
 pickLabel:'Exo or endo?',pickTeks:'C.13(C)',pickQ:'How do you classify the reaction?',
 next:'Next: Lesson 10.5 writes ΔH into equations and scales it with moles.',
 cases:[
 {id:'d-1',obj:'10.4.3',ctx:'Hydrogen as a fuel',title:'Hydrogen burns',
  ev:`<p>Hydrogen burns in oxygen to make liquid water. The diagram marks how far the products sit from the reactants.</p>`+DIAG({r:'2H₂(g) + O₂(g)',p:'2H₂O(l)',vp:'571.6 kJ lower',up:false}),
  num:{p:'What is ΔH, in kJ?'+slip(-571.6,1,'571.6:sign'),unit:'kJ',ans:-571.6,tol:1,wrong:[571.6],why:`The products sit 571.6${NB}kJ below the reactants, so ΔH = products − reactants = −571.6${NB}kJ.`,hint:'Not yet. Products below the reactants mean the system lost energy: ΔH is negative.'},
  pick:{ans:'x',opts:EXO(['n','x']),why:'The products sit below the reactants: ΔH < 0, exothermic.',no:'Not quite. Are the products above or below the reactants?'},
  q:'What does the hump between the two levels show?',opts:[['The energy the reactants must gain before they can react',1,'Correct. That is the activation energy. Hydrogen needs a spark or a flame to start burning.'],['The heat that the reaction releases to the room around it',0,'The heat released is the drop from reactants to products, ΔH.'],['The energy stored in the bonds of the water it makes',0,'The hump is between the levels. It is the barrier the reactants must cross.']]},
 {id:'d-2',obj:'10.4.3',ctx:'Splitting water',title:'The reaction in reverse',
  ev:`<p>Electricity can split liquid water into hydrogen and oxygen. Here is its diagram.</p>`+DIAG({r:'2H₂O(l)',p:'2H₂(g) + O₂(g)',vp:'571.6 kJ higher',up:true}),
  num:{p:'What is ΔH, in kJ?'+slip(571.6,1,'-571.6:sign'),unit:'kJ',ans:571.6,tol:1,wrong:[-571.6],why:`The products sit 571.6${NB}kJ above the reactants, so ΔH = +571.6${NB}kJ.`,hint:'Not yet. Products above the reactants mean the system gained energy: ΔH is positive.'},
  pick:{ans:'n',opts:EXO(['n','x']),why:'The products sit above the reactants: ΔH > 0, endothermic.',no:'Not quite. Are the products above or below the reactants?'},
  q:'How does this diagram compare with the one for burning hydrogen?',opts:[['Same levels read backward: same size, opposite sign',1,'Correct. Reversing a reaction swaps its reactants and products, so ΔH changes sign.'],['It has the same ΔH, because the same bonds are involved',0,'The same bonds break in one and form in the other, so the sign flips.'],['Its ΔH is half as large, because only water reacts here',0,'The levels are the same two, so the size of ΔH is the same.']]},
 {id:'d-3',obj:'10.4.3',ctx:'Chemistry class',title:'Which diagram fits the cup?',
  ev:`<p>In a foam cup, ammonium nitrate dissolves in water and the temperature falls from 22.0${NB}°C to 16.3${NB}°C. Which diagram shows the dissolving?</p><div class="u10pair"><figure>${DIAG({r:'reactants',p:'products',up:false})}<figcaption>Diagram A</figcaption></figure><figure>${DIAG({r:'reactants',p:'products',up:true})}<figcaption>Diagram B</figcaption></figure></div>`,
  pick:{q:'Which diagram fits the cup?',ans:'b',opts:[['a','Diagram A: products lower',''],['b','Diagram B: products higher','']],why:'The water cooled, so the dissolving absorbed heat: products above reactants, ΔH > 0.',no:'Not quite. The water cooled. Did the dissolving gain or lose energy?'},
  q:'On diagram B, what does the gap between the two levels stand for?',opts:[['The heat the dissolving absorbs: +25.69 kJ per mole',1,'Correct. ΔH for dissolving ammonium nitrate, very dilute, is +25.69 kJ/mol.'],['The activation energy the dissolving solid must gain',0,'The activation energy is the hump, measured from the reactants to the top.'],['The cold that is stored in the water at the end',0,'Cold is not a substance that is stored. The gap is the energy the dissolving absorbed.']]},
 {id:'d-4',obj:'10.4.4',ctx:'A gas stove',title:'Bonds in a flame',
  ev:`<p>Burning methane, CH<sub>4</sub>(g) + 2O<sub>2</sub>(g) → CO<sub>2</sub>(g) + 2H<sub>2</sub>O(l), breaks four C–H bonds and two O=O bonds, and forms two C=O bonds and four O–H bonds.</p>`+DIAG({r:'CH₄(g) + 2O₂(g)',p:'CO₂(g) + 2H₂O(l)',up:false,dH:'−890.8 kJ'}),
  pick:{q:'Which is larger for burning methane?',ans:'f',opts:[['b','Energy absorbed breaking bonds',''],['s','Neither: the two are equal',''],['f','Energy released forming bonds','']],why:'ΔH is negative, so the bonds formed release more energy than the bonds broken absorb.',no:'Not quite. The reaction releases heat. Which side of the bond account must be larger?'},
  q:'Which statement about bonds is correct?',opts:[['Breaking any bond absorbs energy',1,'Correct. Forming a bond releases energy; the balance of the two sets the sign of ΔH.'],['Breaking strong bonds releases stored energy',0,'Breaking a bond always absorbs energy. The heat comes from forming stronger bonds.'],['Forming bonds absorbs heat from the flame',0,'Forming a bond releases energy. That is where the flame’s heat comes from.']]}
 ]}
};
})();
