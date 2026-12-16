/* Lesson 10.2 missions. Every case carries an objective ID. q = m × c × ΔT, ΔT = final − initial; specific heats from
   OpenStax Table 5.1 (water 4.184, ethanol 2.376, aluminum 0.897, iron 0.449, copper 0.385 J/(g·°C)); steel is treated as
   iron, which it mostly is. NOAA 1991–2020 normals (°F) and Galveston Pier 21, August 2024 (°C), from U2.U10. A num's
   wrong:[…] lists the values the usual wrong paths give (a final temperature for ΔT, a lost sign, J for kJ, water's c for
   the metal's, a ratio upside down); each lies outside the tolerance. A hidden .sslip in a prompt gives
   U2.thermo.missions() the slips it names. Pick buttons keep their order on the page, so the answer's place varies from case
   to case; decide options are shuffled, and kept close in length. */
(function(){
U2.thermo.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const AR=(o)=>o.map(k=>[k,{a:'Absorbs heat: q is positive',r:'Releases heat: q is negative'}[k],'']);
const MET=(o)=>o.map(k=>[k,{al:'Aluminum (0.897)',fe:'Iron (0.449)',cu:'Copper (0.385)',au:'Gold (0.129)'}[k],'']);

window.MISSIONS={order:['heat','unknown','coast'],noCaseTab:true,
heat:{title:'Heat it up',sub:'q = mcΔT, with its sign',intro:'Five objects from a Texas kitchen, driveway and backyard warm up or cool down. For each, find ΔT as final minus initial, then q = m × c × ΔT, and say whether the object absorbed or released heat.',
 pickLabel:'Absorbed or released?',pickTeks:'C.13(D)',pickQ:'Does the object absorb or release heat?',
 next:'Next: Find the unknown',
 cases:[
 {id:'hu-1',obj:'10.2.2',ctx:'A kitchen',title:'Water for pasta',
  ev:`<p>A cook heats <b>1,500${NB}g</b> of water in a pot from <b>22${NB}°C</b> to its boiling point, <b>100${NB}°C</b>. Water's specific heat is 4.184${NB}J/(g·°C).</p>`,
  num:{p:'How much heat does the water absorb, in kJ?'+slip(489.5,2.5,'489528:kJ|627.6:dTfinal|-489.5:sign'),unit:'kJ',ans:489.5,tol:2.5,wrong:[489528,627.6,-489.5],why:`ΔT = 100 − 22 = 78${NB}°C; 1,500 × 4.184 × 78 = 489,528${NB}J = 490${NB}kJ.`,hint:'Not yet. ΔT = 100 − 22. Multiply m × c × ΔT, then divide by 1,000.'},
  pick:{ans:'a',opts:AR(['a','r']),why:'The water warms, so ΔT and q are positive: it absorbs heat.',no:'Not quite. A rising temperature means energy came in.'},
  q:'The same burner heats 3,000 g of water over the same range. How much heat does that take?',opts:[['Twice as much, about 979 kJ',1,'Correct. q is proportional to m: twice the mass, twice the heat.'],['The same, because the burner is the same',0,'The burner only supplies the heat. Twice the water needs twice the heat for the same ΔT.'],['Half as much, because the heat is shared',0,'More water needs more heat, not less. q = mcΔT grows with m.']]},
 {id:'hu-2',obj:'10.2.2',ctx:'A driveway in July',title:'A car hood in the sun',
  ev:`<p>A <b>12.0${NB}kg</b> steel car hood warms in the sun from <b>25${NB}°C</b> to <b>65${NB}°C</b>. Treat the steel as iron: <i>c</i> = 0.449${NB}J/(g·°C).</p>`,
  num:{p:'How much heat does the hood absorb, in kJ?'+slip(215.5,1.1,'215520:kJ|350.2:dTfinal|2008:waterC'),unit:'kJ',ans:215.5,tol:1.1,wrong:[215520,350.2,2008],why:`12.0${NB}kg = 12,000${NB}g; ΔT = 40${NB}°C; 12,000 × 0.449 × 40 = 215,520${NB}J = 216${NB}kJ.`,hint:'Not yet. Change kg to g first, and use iron’s specific heat.'},
  pick:{ans:'a',opts:AR(['r','a']),why:'The hood warms, so q is positive.',no:'Not quite. Its temperature rises, so it gains energy.'},
  q:'Why would the same sunlight warm 12.0 kg of water in a tub far less?',opts:[['Each gram of water needs about nine times the energy',1,'Correct. 4.184 ÷ 0.449 is about 9.3, so the same heat gives water about a ninth of the ΔT.'],['Water reflects the sunlight that the steel absorbs',0,'Water absorbs most of the sunlight that reaches it. Its large c is what keeps ΔT small.'],['Water has less mass than steel, even at the same 12.0 kg',0,'12.0 kg is 12.0 kg. The difference is the specific heat.']]},
 {id:'hu-3',obj:'10.2.2',ctx:'A backyard grill',title:'A cast-iron skillet cools',
  ev:`<p>A <b>1,800${NB}g</b> cast-iron skillet comes off the grill at <b>200${NB}°C</b> and cools on a rack to <b>30${NB}°C</b>.</p>`,
  num:{p:'Find q for the skillet, in kJ, with its sign.'+slip(-137.4,0.7,'137.4:sign|-137394:kJ|24.25:dTfinal'),unit:'kJ',ans:-137.4,tol:0.7,wrong:[137.4,-137394,24.25],why:`ΔT = 30 − 200 = −170${NB}°C; 1,800 × 0.449 × (−170) = −137,394${NB}J = −137${NB}kJ.`,hint:'Not yet. ΔT is negative when the skillet cools. Keep the sign.'},
  pick:{ans:'r',opts:AR(['a','r']),why:'It cools, so ΔT and q are negative: it releases heat to the air.',no:'Not quite. A falling temperature means energy left.'},
  q:'Where does the 137 kJ go?',opts:[['Into the rack and the nearby air, which gain it',1,'Correct. The first law: what the skillet releases, its surroundings absorb.'],['Nowhere: it is destroyed as the skillet cools',0,'Energy is never destroyed. It warms the surroundings.'],['Back into the grill\'s fuel, which stores it again',0,'Heat flows from the hot skillet to the cooler air around it, not back into fuel.']]},
 {id:'hu-4',obj:'10.2.2',ctx:'A backyard grill',title:'An aluminum pan',
  ev:`<p>A <b>350${NB}g</b> aluminum pan on the grill warms from <b>25${NB}°C</b> to <b>180${NB}°C</b>. Aluminum's specific heat is 0.897${NB}J/(g·°C).</p>`,
  num:{p:'How much heat does the pan absorb, in kJ?'+slip(48.66,0.25,'48661:kJ|56.51:dTfinal|227:waterC'),unit:'kJ',ans:48.66,tol:0.25,wrong:[48661,56.51,227],why:`ΔT = 155${NB}°C; 350 × 0.897 × 155 = 48,661${NB}J = 48.7${NB}kJ.`,hint:'Not yet. ΔT = 180 − 25, and use aluminum’s c.'},
  pick:{q:'For the same 155 °C rise, which needs more heat?',ans:'w',opts:[['p','The 350 g pan',''],['w','350 g of water',''],['s','Both need the same','']],why:'Water’s c is about 4.7 times aluminum’s, so the same mass and ΔT take about 4.7 times the heat.',no:'Not quite. Compare the specific heats: 4.184 against 0.897.'},
  q:'The cook moves the pan to a hotter spot, and it warms twice as far, by 310 °C. What happens to q?',opts:[['It doubles, to about 97 kJ',1,'Correct. q is proportional to ΔT.'],['It stays at 48.7 kJ, since the pan is the same',0,'The same pan takes more heat to warm further. q grows with ΔT.'],['It halves, since the pan heats faster',0,'How fast it heats does not change how much heat it took.']]},
 {id:'hu-5',obj:'10.2.2',ctx:'A lab bench',title:'Ethanol on your hands',
  ev:`<p>Model a few drops of liquid on your hands as <b>5.0${NB}g</b> of ethanol warming from <b>20${NB}°C</b> to <b>32${NB}°C</b>. Ethanol's specific heat is 2.376${NB}J/(g·°C).</p>`,
  num:{p:'How much heat does the ethanol absorb, in J?'+slip(142.6,3,'0.1426:kJ|380.2:dTfinal|251:wrongC'),unit:'J',ans:142.6,tol:3,wrong:[0.1426,380.2,251],why:`ΔT = 12${NB}°C; 5.0 × 2.376 × 12 = 142.6${NB}J, about 1.4 × 10²${NB}J.`,hint:'Not yet. Use ethanol’s c, 2.376, and ΔT = 32 − 20.'},
  pick:{ans:'a',opts:AR(['a','r']),why:'The ethanol warms, so it absorbs heat, and your hand releases the same amount.',no:'Not quite. The ethanol’s temperature rises.'},
  q:'Which statement about your hand is correct?',opts:[['It releases the 143 J that the ethanol absorbs',1,'Correct. Heat flows from your warmer hand into the cooler ethanol. (Evaporation, Lesson 10.4, takes more.)'],['It absorbs 143 J of cold from the ethanol',0,'Cold does not flow. Heat leaves your hand and enters the ethanol.'],['It gains energy, because the ethanol is a liquid',0,'Your hand is warmer, so heat flows out of it into the ethanol.']]}
 ]},
unknown:{title:'Find the unknown',sub:'Solve for c, ΔT or m; name the metal',intro:'Four samples from a metal shop and a home. Solve q = mcΔT for the unknown before you put in numbers. When you find a specific heat, compare it with the table and name the closest metal.',
 pickLabel:'Name it',pickTeks:'C.13(D)',pickQ:'Which metal is it most likely to be?',
 next:'Next: Coast and desert',
 cases:[
 {id:'fu-1',obj:'10.2.3',ctx:'A metal shop',title:'A reddish block',
  ev:`<p>A <b>40.0${NB}g</b> block of an unknown metal absorbs <b>462${NB}J</b> as it warms from <b>20.0${NB}°C</b> to <b>50.0${NB}°C</b>.</p>
   <table class="dt"><thead><tr><th>Metal</th><th><i>c</i>, J/(g·°C)</th></tr></thead><tbody><tr><td>Aluminum</td><td>0.897</td></tr><tr><td>Iron</td><td>0.449</td></tr><tr><td>Copper</td><td>0.385</td></tr><tr><td>Gold</td><td>0.129</td></tr></tbody></table>`,
  num:{p:'Find c for the metal.'+slip(0.385,0.002,'2.597:ratio|0.231:dTfinal'),unit:'J/(g·°C)',ans:0.385,tol:0.002,wrong:[2.597,0.231],why:`c = 462 ÷ (40.0 × 30.0) = 462 ÷ 1,200 = 0.385${NB}J/(g·°C).`,hint:'Not yet. c = q ÷ (m × ΔT).'},
  pick:{ans:'cu',opts:MET(['al','fe','cu','au']),why:'0.385 J/(g·°C) matches copper.',no:'Not quite. Compare the c you found with each value.'},
  q:'Why does c identify the metal whatever the size of the block?',opts:[['c is per gram, so it belongs to the substance',1,'Correct. A larger block absorbs more heat, but per gram per degree the value is the same.'],['Every block of a given metal has the same mass',0,'Blocks differ in mass. Dividing by m makes c independent of it.'],['A larger block would warm by the same ΔT',0,'A larger block warms less for the same heat. c stays the same.']]},
 {id:'fu-2',obj:'10.2.3',ctx:'A kitchen',title:'A light, silvery pan',
  ev:`<p>A <b>1.20${NB}kg</b> pan absorbs <b>64.6${NB}kJ</b> as it warms from <b>20.0${NB}°C</b> to <b>80.0${NB}°C</b>.</p>`,
  num:{p:'Find c for the pan.'+slip(0.8972,0.005,'0.000897:kJ|1.115:ratio|0.6729:dTfinal'),unit:'J/(g·°C)',ans:0.8972,tol:0.005,wrong:[0.000897,1.115,0.6729],why:`c = 64,600${NB}J ÷ (1,200${NB}g × 60.0${NB}°C) = 0.897${NB}J/(g·°C).`,hint:'Not yet. Change kJ to J and kg to g, then c = q ÷ (m × ΔT).'},
  pick:{ans:'al',opts:MET(['fe','cu','au','al']),why:'0.897 J/(g·°C) matches aluminum.',no:'Not quite. Compare your c with the four values.'},
  q:'A student forgot to change 64.6 kJ to joules. What would they have concluded?',opts:[['c = 0.000897, which matches no metal',1,'Correct. A value a thousand times too small is a units slip, not a new metal.'],['c = 897, close to aluminum after rounding',0,'Leaving kJ unconverted makes c a thousand times too small, not too large.'],['The same c, since kJ and J cancel',0,'Only J cancels J. Mixing kJ with J/(g·°C) gives a wrong number.']]},
 {id:'fu-3',obj:'10.2.3',ctx:'A rooftop',title:'A copper roof panel',
  ev:`<p>On a summer morning, a <b>2.00${NB}kg</b> copper roof panel absorbs <b>30.8${NB}kJ</b> of sunlight beyond what it loses to the air.</p>`,
  num:{p:'By how much does the panel\'s temperature rise?'+slip(40,0.2,'3.681:wrongC|0.04:kJ'),unit:'°C',ans:40,tol:0.2,wrong:[3.681,0.04],why:`ΔT = 30,800 ÷ (2,000 × 0.385) = 30,800 ÷ 770 = 40.0${NB}°C.`,hint:'Not yet. ΔT = q ÷ (m × c), with q in J and m in g.'},
  pick:{q:'The same 30.8 kJ goes into 2.00 kg of water. Which ends hotter?',ans:'c',opts:[['w','The water',''],['s','Both rise by the same amount',''],['c','The copper panel','']],why:'Copper’s c is less than a tenth of water’s, so its ΔT is over ten times larger.',no:'Not quite. The smaller the specific heat, the larger the ΔT.'},
  q:'Why must "beyond what it loses to the air" be in the evidence?',opts:[['Only the heat the panel keeps raises its temperature',1,'Correct. q in q = mcΔT is the net heat the panel absorbs.'],['Copper loses heat to the air only in the morning',0,'Copper loses heat to cooler air at any time. Only the net heat sets ΔT.'],['All sunlight that falls on copper is lost to the air',0,'Most is absorbed; some is lost. The net amount is what counts.']]},
 {id:'fu-4',obj:'10.2.3',ctx:'A winter night',title:'A hot-water bottle',
  ev:`<p>A hot-water bottle releases <b>125${NB}kJ</b> into a bed as its water cools from <b>60.0${NB}°C</b> to <b>35.0${NB}°C</b>. So for the water, <i>q</i> = −125${NB}kJ.</p>`,
  num:{p:'What mass of water is in the bottle, in grams?'+slip(1195,6,'1.195:kJ|-1195:sign'),unit:'g',ans:1195,tol:6,wrong:[1.195,-1195],why:`m = q ÷ (c × ΔT) = (−125,000${NB}J) ÷ (4.184 × (−25.0)) = 1,195${NB}g, about 1.2${NB}kg.`,hint:'Not yet. m = q ÷ (c × ΔT). Both q and ΔT are negative, so m comes out positive.'},
  pick:{q:'Why fill the bottle with water rather than the same mass of iron pellets?',ans:'b',opts:[['a','Iron cannot be heated',''],['b','Water releases more heat per degree it cools',''],['c','Water stays hot because it is a liquid','']],why:'Water’s large specific heat means more energy released for each degree it cools.',no:'Not quite. Compare how much heat each releases per gram per degree.'},
  q:'The bottle is filled with half as much water, from the same starting temperature. What changes?',opts:[['It releases half as much heat over the same 25 °C drop',1,'Correct. q is proportional to m.'],['It releases the same heat, but faster',0,'Half the mass releases half the heat for the same ΔT.'],['It releases twice the heat, since less water warms the bed better',0,'Less water holds less thermal energy and releases less.']]}
 ]},
coast:{title:'Coast and desert',sub:'Water’s large specific heat in Texas weather data',intro:'Galveston sits on the Gulf of America (formerly Gulf of Mexico); El Paso and Amarillo sit high on dry land. Use NOAA climate normals (1991–2020) and a week of readings from Galveston’s Pier 21 to decide what water’s specific heat explains, and what it cannot explain alone.',
 pickLabel:'Read the data',pickTeks:'C.13(D) 3(A)',pickQ:'Which value shows the difference best?',
 next:'Next: Lesson 10.3 measures heat in a calorimeter.',
 cases:[
 {id:'cd-1',obj:'10.2.4',ctx:'NOAA climate normals',title:'Same afternoon, different night',
  ev:`<table class="dt"><thead><tr><th>City</th><th>Average high</th><th>Average low</th><th>Daily range</th></tr></thead><tbody><tr><td>Galveston</td><td>78.8${NB}°F</td><td>65.8${NB}°F</td><td>13.0${NB}°F</td></tr><tr><td>El Paso</td><td>78.6${NB}°F</td><td>53.8${NB}°F</td><td>24.8${NB}°F</td></tr></tbody></table><p>NOAA 1991–2020 annual normals.</p>`,
  num:{p:'How many times larger is El Paso\'s daily range than Galveston\'s?'+slip(1.908,0.01,'0.5242:ratio'),unit:'times',ans:1.908,tol:0.01,wrong:[0.5242],why:`24.8 ÷ 13.0 = 1.91: El Paso's average day swings almost twice as far.`,hint:'Not yet. Divide El Paso’s range by Galveston’s.'},
  pick:{ans:'r',opts:[['h','The average high',''],['l','The average low',''],['r','The daily range','']],why:'The highs are nearly equal; the range shows how far each city cools from its high.',no:'Not quite. Look for the value that compares day with night.'},
  q:'Which explanation fits the data best?',opts:[['Gulf water slows Galveston’s cooling; dry, thin air speeds El Paso’s',1,'Correct. Several factors point the same way, and water’s specific heat is one of them.'],['El Paso is hotter all day, so it has more heat to lose at night',0,'Its average high is no higher than Galveston’s. Its nights are cooler.'],['Galveston’s air itself has a larger specific heat than El Paso’s air',0,'Air’s specific heat is about the same in both. The water nearby is what differs.']]},
 {id:'cd-2',obj:'10.2.4',ctx:'Galveston Pier 21',title:'Water and air on August 8',
  ev:`<p>On August 8, 2024, the hourly readings at Pier 21 ran from <b>32.3 to 33.3${NB}°C</b> for the water and from <b>29.0 to 33.7${NB}°C</b> for the air (NOAA station 8771450).</p>`,
  num:{p:'How many times larger was the air\'s daily range than the water\'s?'+slip(4.7,0.05,'0.2128:ratio'),unit:'times',ans:4.7,tol:0.05,wrong:[0.2128],why:`Air: 33.7 − 29.0 = 4.7${NB}°C. Water: 33.3 − 32.3 = 1.0${NB}°C. 4.7 ÷ 1.0 = 4.7.`,hint:'Not yet. Find each range, high minus low, then divide the air’s by the water’s.'},
  pick:{q:'Which changed less during the day?',ans:'w',opts:[['a','The air',''],['w','The water','']],why:'The water’s range was about 1 °C; the air’s was 4.7 °C.',no:'Not quite. Compare the two ranges.'},
  q:'Why did the water change so little?',opts:[['Its large c, and mixing through a deep layer',1,'Correct. Each degree costs water more energy, and the moving water spreads the energy through a deep layer.'],['The water got almost no sunlight on that day',0,'August sunlight on the water is strong. The water needs more energy per degree.'],['Water’s specific heat is smaller than air’s',0,'Water’s, 4.184, is about four times air’s, 1.007.']]},
 {id:'cd-3',obj:'10.2.4',ctx:'NOAA climate normals',title:'Four cities in a row',
  ev:`<table class="dt"><thead><tr><th>City</th><th>Daily range</th><th>Setting</th></tr></thead><tbody><tr><td>Galveston</td><td>13.0${NB}°F</td><td>on the Gulf, 1.5${NB}m up</td></tr><tr><td>Houston (airport)</td><td>19.9${NB}°F</td><td>inland, 29${NB}m up</td></tr><tr><td>El Paso</td><td>24.8${NB}°F</td><td>dry desert, 1,194${NB}m up</td></tr><tr><td>Amarillo</td><td>27.6${NB}°F</td><td>high plains, 1,093${NB}m up</td></tr></tbody></table><p>NOAA 1991–2020 annual normals.</p>`,
  pick:{q:'Which city has the smallest daily range?',ans:'g',opts:[['h','Houston',''],['a','Amarillo',''],['g','Galveston','']],why:'Galveston’s 13.0 °F is the smallest; it sits on the Gulf.',no:'Not quite. Find the smallest range in the table.'},
  q:'Which conclusion do these four normals support?',opts:[['Ranges grow inland, but the causes are not separated',1,'Correct. The far cities are also drier and higher, so these data cannot split the causes.'],['Water’s specific heat alone sets every city’s daily range',0,'El Paso and Amarillo also differ in humidity, clouds and elevation.'],['Elevation alone sets every city’s daily temperature range',0,'Houston and Galveston are both low, yet their ranges differ by 6.9 °F.']]},
 {id:'cd-4',obj:'10.2.4',ctx:'NOAA climate normals',title:'July at the coast',
  ev:`<p>In July, Galveston's average high is 91.3${NB}°F and its average low 79.7${NB}°F: <b>11.6${NB}°F</b> apart. Amarillo's July range is 92.9 − 66.4 = <b>26.5${NB}°F</b>.</p>`,
  num:{p:'Express Galveston\'s July daily range, 11.6 °F, in °C.'+slip(6.444,0.04,'-11.33:diff32|20.88:ratio'),unit:'°C',ans:6.444,tol:0.04,wrong:[-11.33,20.88],why:`A temperature difference converts with 5/9 alone: 11.6 × 5/9 = 6.44${NB}°C. The 32 cancels when one reading is subtracted from the other.`,hint:'Not yet. A range is a difference: multiply by 5/9, and do not subtract 32.'},
  pick:{q:'Which city has the larger July daily range?',ans:'a',opts:[['a','Amarillo',''],['g','Galveston','']],why:'Amarillo’s 26.5 °F is more than twice Galveston’s 11.6 °F.',no:'Not quite. Compare 26.5 with 11.6.'},
  q:'Why does the 32 drop out when a range is converted?',opts:[['Both readings carry it, so it cancels',1,'Correct. (H − 32) × 5/9 − (L − 32) × 5/9 = (H − L) × 5/9.'],['Ranges are always given in kelvins',0,'These ranges are in °F. The 32 cancels in the subtraction.'],['The 32 applies only to temperatures below freezing',0,'The formula °C = (°F − 32) × 5/9 applies to every reading.']]}
 ]}
};
})();
