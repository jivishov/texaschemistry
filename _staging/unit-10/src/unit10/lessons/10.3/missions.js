/* Lesson 10.3 missions. Every case carries an objective ID. q(process) = −q(solution) and q(metal) + q(water) = 0, if the
   cup absorbs no heat and none escapes (OpenStax 5.2). The solution is treated as water, c = 4.184 J/(g·°C), and its mass
   includes the solute. Enthalpies of solution, very dilute, 25 °C (CRC from NSRDS-NBS 2): NH4NO3 +25.69, NaCl +3.88,
   NaOH −44.51 kJ/mol; no value for CaCl2 is in that table, so its hot pack is described without a number. Neutralization:
   OpenStax 5.2. Course molar masses. A num's wrong:[…] lists the values the usual wrong paths give; each lies outside the
   tolerance. A hidden .sslip in a prompt gives U2.thermo.missions() the slips it names. Pick buttons keep their order on
   the page, so the answer's place varies from case to case; decide options are shuffled, and kept close in length. */
(function(){
U2.thermo.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const MET=(o)=>o.map(k=>[k,{al:'Aluminum (0.897)',fe:'Iron (0.449)',cu:'Copper (0.385)',au:'Gold or lead (0.129, 0.130)'}[k],'']);
const PACK=(o)=>o.map(k=>[k,{c:'Cold pack: the process absorbs heat',h:'Hot pack: the process releases heat'}[k],'']);
const DIR=(o)=>o.map(k=>[k,{s:'Too small',l:'Too large',n:'No change'}[k],'']);

window.MISSIONS={order:['metal','pack','wrong'],noCaseTab:true,
metal:{title:'Identify the metal',sub:'Heat lost by the metal = heat gained by the water',intro:'A school metal shop has a box of unlabeled blocks. Each was heated in boiling water and dropped into a foam-cup calorimeter. For each, use the water’s heat gain and the metal’s own temperature change to find its specific heat, then name the metal.',
 pickLabel:'Name the metal',pickTeks:'C.13(B) C.13(D)',pickQ:'Which metal is it most likely to be?',
 next:'Next: Hot pack or cold pack',
 cases:[
 {id:'m-1',obj:'10.3.2',ctx:'Metal shop, block A',title:'A gray block',
  ev:`<p>A <b>60.0${NB}g</b> block at <b>100.0${NB}°C</b> goes into <b>120.0${NB}g</b> of water at <b>21.0${NB}°C</b>. Both end at <b>25.0${NB}°C</b>, with the lid on.</p>`,
  num:{p:'Find c for the metal.'+slip(0.4463,0.0025,'2.241:ratio|2.789:dTfinal|8.368:partDT'),unit:'J/(g·°C)',ans:0.4463,tol:0.0025,wrong:[2.241,2.789,8.368],why:`q(water) = 120.0 × 4.184 × 4.0 = 2,008${NB}J. ΔT(metal) = 25.0 − 100.0 = −75.0${NB}°C. c = 2,008 ÷ (60.0 × 75.0) = 0.446${NB}J/(g·°C).`,hint:'Not yet. The metal’s ΔT is 75.0 °C; the water’s is 4.0 °C.'},
  pick:{ans:'fe',opts:MET(['al','fe','cu','au']),why:'0.446 is closest to iron’s 0.449.',no:'Not quite. Compare your c with each value.'},
  q:'Why did the water warm only 4.0 °C while the metal cooled 75.0 °C?',opts:[['The water’s m × c is far larger than the metal’s',1,'Correct. 120.0 × 4.184 = 502 J/°C for the water against 60.0 × 0.449 = 27 J/°C for the iron.'],['The water lost some of its heat to the metal',0,'Heat flowed the other way, from the hot metal into the water.'],['Water cannot warm more than a few degrees at a time',0,'Water can warm by any amount. It takes more energy per degree.']]},
 {id:'m-2',obj:'10.3.2',ctx:'Metal shop, block B',title:'A run with the lid off',
  ev:`<p>A <b>50.0${NB}g</b> reddish block at <b>100.0${NB}°C</b> goes into <b>100.0${NB}g</b> of water at <b>22.0${NB}°C</b>. The lid was left off. The water peaks at <b>25.2${NB}°C</b>.</p>`,
  num:{p:'Find c from these readings.'+slip(0.358,0.002,'2.793:ratio|8.368:partDT'),unit:'J/(g·°C)',ans:0.358,tol:0.002,wrong:[2.793,8.368],why:`q(water) = 100.0 × 4.184 × 3.2 = 1,339${NB}J; c = 1,339 ÷ (50.0 × 74.8) = 0.358${NB}J/(g·°C).`,hint:'Not yet. c = q(water) ÷ (m(metal) × ΔT(metal)), with ΔT(metal) = 100.0 − 25.2.'},
  pick:{ans:'cu',opts:MET(['fe','au','al','cu']),why:'0.358 is nearest copper’s 0.385, and lost heat pushes a measured c down, so the true value is above 0.358.',no:'Not quite. Name the nearest value, then ask which way the open lid pushed the result.'},
  q:'Why is 0.358 below copper’s table value?',opts:[['Heat escaped, so the water gained too little',1,'Correct. With the lid on, the model peaks at 25.4 °C, which gives 0.385.'],['Copper’s specific heat drops when it is hot',0,'The table value holds well over this range. The open lid is the problem.'],['The water absorbed more heat than the metal lost',0,'If anything the water gained less than the metal lost; the rest went to the room.']]},
 {id:'m-3',obj:'10.3.2',ctx:'Metal shop, a prediction',title:'Aluminum into water',
  ev:`<p>Before a run, a student predicts the final temperature: <b>200.0${NB}g</b> of aluminum at <b>95.0${NB}°C</b> into <b>250.0${NB}g</b> of water at <b>20.0${NB}°C</b>, with no heat lost.</p>`,
  num:{p:'Predict the final temperature.'+slip(30.98,0.15,'57.5:halfway|53.33:wrongC'),unit:'°C',ans:30.98,tol:0.15,wrong:[57.5,53.33],why:`200.0 × 0.897 × (Tf − 95.0) + 250.0 × 4.184 × (Tf − 20.0) = 0, so Tf = (17,043 + 20,920) ÷ (179.4 + 1,046) = 31.0${NB}°C.`,hint:'Not yet. Set q(aluminum) + q(water) = 0, with the same Tf in both, and solve.'},
  pick:{q:'Which part changes temperature the most?',ans:'al',opts:[['w','The water',''],['s','Both change the same',''],['al','The aluminum','']],why:'The aluminum falls 64 °C while the water rises 11 °C: its heat capacity is far smaller.',no:'Not quite. The part with the smaller m × c changes the most.'},
  q:'Why is the prediction not 57.5 °C, halfway?',opts:[['The water’s m × c is about six times the aluminum’s',1,'Correct. 1,046 J/°C against 179 J/°C pulls the result toward the water’s start.'],['Aluminum loses heat faster than water gains it',0,'They trade the same heat. The water’s larger heat capacity keeps its change small.'],['The masses differ, and only the masses matter here',0,'Specific heat matters too. Both enter through m × c.']]},
 {id:'m-4',obj:'10.3.2',ctx:'A jeweler’s question',title:'Is the ring gold?',
  ev:`<p>A <b>10.0${NB}g</b> ring at <b>100.0${NB}°C</b> goes into <b>20.0${NB}g</b> of water at <b>22.0${NB}°C</b>. The water peaks at <b>23.2${NB}°C</b>.</p>`,
  num:{p:'Find c for the ring.'+slip(0.1307,0.0015,'7.649:ratio|0.4328:dTfinal'),unit:'J/(g·°C)',ans:0.1307,tol:0.0015,wrong:[7.649,0.4328],why:`q(water) = 20.0 × 4.184 × 1.2 = 100.4${NB}J; c = 100.4 ÷ (10.0 × 76.8) = 0.131${NB}J/(g·°C).`,hint:'Not yet. The ring’s ΔT is 100.0 − 23.2 = 76.8 °C.'},
  pick:{ans:'au',opts:MET(['au','cu','fe','al']),why:'0.131 fits gold (0.129) and lead (0.130) alike.',no:'Not quite. Compare with the four values.'},
  q:'What can the student conclude?',opts:[['Specific heat alone cannot tell gold from lead here',1,'Correct. The two values differ by less than the error of a 1.2 °C reading. A density test would help.'],['The ring is gold, because 0.131 rounds to 0.129',0,'0.131 is as close to lead’s 0.130. This test cannot decide.'],['The ring is lead, because 0.131 is above gold’s value',0,'A reading of 1.2 °C is too rough to split 0.129 from 0.130.']]}
 ]},
pack:{title:'Hot pack or cold pack',sub:'Heat of dissolving and reacting, per mole',intro:'A sports trainer compares the solids in hot and cold packs, and a chemistry class measures them in foam cups. For each, decide whether the process absorbs or releases heat, then find the heat from the solution’s temperature change. Remember: the mass of the solution includes the solid.',
 pickLabel:'Hot or cold?',pickTeks:'C.13(B) C.13(C)',pickQ:'Which kind of pack could this process make?',
 next:'Next: What went wrong?',
 cases:[
 {id:'p-1',obj:'10.3.3',ctx:'Chemistry class',title:'Ammonium nitrate in a cup',
  ev:`<p><b>8.00${NB}g</b> of ammonium nitrate, NH<sub>4</sub>NO<sub>3</sub> (80.043${NB}g/mol), dissolves in <b>100.0${NB}g</b> of water. The temperature falls from <b>22.0${NB}°C</b> to <b>16.3${NB}°C</b>.</p>`,
  num:{p:'Find the heat of the process per mole of NH₄NO₃.'+slip(25.77,0.13,'23.86:soluteMass|-25.77:sign|2.576:perWhole'),unit:'kJ/mol',ans:25.77,tol:0.13,wrong:[23.86,-25.77,2.576],why:`q(solution) = 108.0 × 4.184 × (−5.7) = −2,576${NB}J, so q(process) = +2.576${NB}kJ; n = 8.00 ÷ 80.043 = 0.09995${NB}mol; +2.576 ÷ 0.09995 = +25.8${NB}kJ/mol. The table gives +25.69.`,hint:'Not yet. Use 108.0 g of solution, change the sign for the process, then divide by the moles.'},
  pick:{ans:'c',opts:PACK(['c','h']),why:'The water cooled, so the dissolving absorbed heat.',no:'Not quite. Which way did the water’s temperature go?'},
  q:'Where does the energy the dissolving absorbs come from?',opts:[['The water, and in a pack, your skin',1,'Correct. Heat flows from the warmer water and skin into the dissolving solid.'],['The solid itself, which was storing cold',0,'Cold is not stored or released. Heat flows into the solid as it dissolves.'],['The air above the cup, never the water',0,'The water is in direct contact and cools first. That is what the thermometer shows.']]},
 {id:'p-2',obj:'10.3.3',ctx:'A kitchen',title:'Salt in water',
  ev:`<p>Dissolving table salt, NaCl, absorbs <b>+3.88${NB}kJ/mol</b> (very dilute, 25${NB}°C). A cook stirs <b>5.84${NB}g</b> (0.0999${NB}mol) into <b>100.0${NB}g</b> of water at <b>22.0${NB}°C</b>.</p>`,
  num:{p:'What final temperature does the model predict, with no heat lost?'+slip(21.12,0.1,'22.88:sign'),unit:'°C',ans:21.12,tol:0.1,wrong:[22.88],why:`q(process) = 0.0999 × 3,880 = +388${NB}J, so the solution loses 388${NB}J: ΔT = −388 ÷ (105.84 × 4.184) = −0.88${NB}°C, and 22.0 − 0.88 = 21.1${NB}°C.`,hint:'Not yet. The solution loses the heat the process absorbs: ΔT = −q(process) ÷ (m × c).'},
  pick:{ans:'c',opts:PACK(['h','c']),why:'A positive enthalpy of solution means the dissolving absorbs heat.',no:'Not quite. Look at the sign of +3.88 kJ/mol.'},
  q:'Why are cold packs not made with table salt?',opts:[['It absorbs far less heat per mole',1,'Correct. +3.88 against +25.69 kJ/mol: the pack would barely cool.'],['Salt releases heat when it dissolves',0,'Its enthalpy of solution is positive: it absorbs a little heat.'],['Salt does not dissolve in water',0,'Salt dissolves readily. It just absorbs little heat doing so.']]},
 {id:'p-3',obj:'10.3.3',ctx:'Teacher demonstration',title:'Sodium hydroxide',
  ev:`<p>Behind a shield, the teacher dissolves <b>2.00${NB}g</b> of sodium hydroxide, NaOH, in <b>50.0${NB}g</b> of water. The temperature rises from <b>21.5${NB}°C</b> to <b>31.7${NB}°C</b>. Sodium hydroxide is corrosive: students only take the data.</p>`,
  num:{p:'Find q for the process, in kJ, with its sign.'+slip(-2.219,0.012,'2.219:sign|-2.134:soluteMass|-2219:kJ'),unit:'kJ',ans:-2.219,tol:0.012,wrong:[2.219,-2.134,-2219],why:`q(solution) = 52.0 × 4.184 × 10.2 = 2,219${NB}J, so q(process) = −2,219${NB}J = −2.22${NB}kJ.`,hint:'Not yet. The solution gained heat, so the process released it: change the sign, and use 52.0 g.'},
  pick:{ans:'h',opts:PACK(['c','h']),why:'The solution warmed, so the dissolving released heat.',no:'Not quite. The temperature rose.'},
  q:'Why is sodium hydroxide never used in a hot pack you hold?',opts:[['It is corrosive if the pack leaks',1,'Correct. A hot pack must be safe to handle even if it breaks.'],['It absorbs heat, so it would cool the pack',0,'It releases heat: −44.51 kJ/mol. The problem is safety.'],['It releases too little heat to notice',0,'It releases a lot, −44.51 kJ/mol. It is ruled out for safety.']]},
 {id:'p-4',obj:'10.3.3',ctx:'Chemistry class',title:'Acid meets base',
  ev:`<p><b>50.0${NB}mL</b> of 1.00${NB}M HCl and <b>50.0${NB}mL</b> of 1.00${NB}M NaOH, both at <b>22.0${NB}°C</b>, are mixed in a cup and reach <b>28.9${NB}°C</b>. The 100.0${NB}g of solution is treated as water. 0.0500${NB}mol of water forms.</p>`,
  num:{p:'Find the heat of the reaction per mole of water formed.'+slip(-57.74,0.3,'57.74:sign|-2.887:perWhole|-28.87:bothMoles'),unit:'kJ/mol',ans:-57.74,tol:0.3,wrong:[57.74,-2.887,-28.87],why:`q(solution) = 100.0 × 4.184 × 6.9 = 2,887${NB}J; q(reaction) = −2.887${NB}kJ; −2.887 ÷ 0.0500 = −57.7${NB}kJ/mol, about −58 (OpenStax 5.2).`,hint:'Not yet. Find q for the solution, change its sign, and divide by the 0.0500 mol of water formed.'},
  pick:{ans:'h',opts:PACK(['h','c']),why:'The solution warmed, so the reaction released heat.',no:'Not quite. The temperature rose.'},
  q:'The class repeats the run with 100.0 mL of each solution. What changes?',opts:[['ΔT and the heat per mole stay the same',1,'Correct. Twice the reaction warms twice the solution, so ΔT and the per-mole value hold.'],['ΔT doubles, to about 13.8 °C',0,'The heat doubles, but so does the mass of solution it warms.'],['The heat per mole doubles, to about −116 kJ',0,'Per mole is per mole. Doubling the amounts doubles the heat, not the heat per mole.']]},
 {id:'p-5',obj:'10.3.3',ctx:'A sports trainer’s kit',title:'A calcium chloride hot pack',
  ev:`<p>A hot pack holds water and a pouch of calcium chloride, CaCl<sub>2</sub>. When the pouch breaks, the pack warms within seconds. (The handbook table used in this lesson has no value for CaCl<sub>2</sub>, so none is given here.)</p>`,
  pick:{ans:'h',opts:PACK(['h','c']),why:'The pack warms, so the dissolving releases heat.',no:'Not quite. Which way does the pack’s temperature go?'},
  q:'Which statement about the pack is correct?',opts:[['q(process) < 0; the water and your hand gain it',1,'Correct. The dissolving releases heat; its surroundings absorb it.'],['q(process) is positive, because the pack feels warm',0,'Warm water means the water gained heat, so the process lost it: q(process) < 0.'],['The pouch held heat that leaks out',0,'The heat comes from the dissolving itself, not from stored heat.']]}
 ]},
wrong:{title:'What went wrong?',sub:'The direction of each error',intro:'Four lab groups report results that miss the table value. For each, decide which way the mistake pushed the reported heat: too small, too large, or not at all. Lost heat is never counted; an offset in both readings cancels.',
 pickLabel:'Which way?',pickTeks:'C.13(B) 2(B)',pickQ:'Which way does this mistake push the reported heat (its size)?',
 next:'Next: Lesson 10.4 names processes that absorb or release heat and draws their energy.',
 cases:[
 {id:'w-1',obj:'10.3.4',ctx:'Group 1',title:'The lid stayed off',
  ev:`<p>Group 1 analyzes a teacher's demonstration in which sodium hydroxide was dissolved in an open cup, and calculates <b>−40.1${NB}kJ/mol</b>. The table value is <b>−44.51${NB}kJ/mol</b>.</p>`,
  num:{p:'By what percent is the size of their value too small?'+slip(9.908,0.1,'0.09908:percent|90.09:share|11:ratio'),unit:'%',ans:9.908,tol:0.1,wrong:[0.09908,90.09,11],why:`(44.51 − 40.1) ÷ 44.51 × 100 = 9.9%.`,hint:'Not yet. The difference over the table value, times 100.'},
  pick:{ans:'s',opts:DIR(['s','l','n']),why:'Heat escaped from the warm solution and was never counted.',no:'Not quite. Where did the escaping heat go, and was it measured?'},
  q:'What single change would help most?',opts:[['Keep the lid on and read the peak promptly',1,'Correct. Less heat escapes, and less time means less loss.'],['Use a glass beaker instead of a foam cup',0,'Glass conducts heat far better than foam, so more would escape.'],['Start the water hotter than the room',0,'Warmer water loses heat to the room even faster.']]},
 {id:'w-2',obj:'10.3.4',ctx:'Group 2',title:'A thermometer that reads high',
  ev:`<p>Group 2 learns afterward that their thermometer reads <b>0.5${NB}°C too high</b> at every temperature. Their cold-pack readings were 25.4 and 20.8${NB}°C.</p>`,
  pick:{ans:'n',opts:DIR(['l','s','n']),why:'Both readings are 0.5 °C high, so ΔT = 20.8 − 25.4 = −4.6 °C is right.',no:'Not quite. Subtract the two readings with and without the offset.'},
  q:'Why does this error not matter?',opts:[['ΔT is a difference, so the same offset cancels',1,'Correct. (20.8 − 0.5) − (25.4 − 0.5) = 20.8 − 25.4.'],['0.5 °C is too small to matter',0,'A 0.5 °C error in only one reading would matter. It cancels because both share it.'],['The thermometer reads high only at room temperature',0,'It reads high at every temperature, which is why it cancels.']]},
 {id:'w-3',obj:'10.3.4',ctx:'Group 3',title:'The start from the wrong thermometer',
  ev:`<p>Group 3 records the starting temperature of their cold pack from the room thermometer, <b>25.4${NB}°C</b>; the water in the cup was really at <b>24.9${NB}°C</b>. The final reading, 20.3${NB}°C, came from the cup's thermometer.</p>`,
  pick:{ans:'l',opts:DIR(['n','l','s']),why:'The drop looks 5.1 °C instead of 4.6 °C, so the heat absorbed looks too large.',no:'Not quite. Is the drop they calculate larger or smaller than the real one?'},
  q:'Why does this error not cancel, as the offset thermometer did?',opts:[['Only one of the two readings is off',1,'Correct. An offset cancels only when both readings share it.'],['The room is always warmer than the water',0,'It happened to be here. The point is that only the start was misread.'],['Room thermometers read in °F',0,'Both read °C here. Only one reading came from the wrong place.']]},
 {id:'w-4',obj:'10.3.4',ctx:'Group 4',title:'Crystals at the bottom',
  ev:`<p>Group 4 weighs out <b>3.21${NB}g</b> of ammonium nitrate, but some crystals are still on the bottom of the cup when they take the final reading. They calculate the moles from all 3.21${NB}g.</p>`,
  pick:{ans:'s',opts:DIR(['l','n','s']),why:'Less solid dissolved, so less heat was absorbed, but they divided by the full moles.',no:'Not quite. Compare the heat measured with the moles they divided by.'},
  q:'What should Group 4 do next time?',opts:[['Stir until every crystal dissolves',1,'Correct. Then the heat and the moles match.'],['Use more solid, so some is sure to dissolve',0,'Undissolved solid still breaks the match between heat and moles.'],['Divide by the moles of water instead',0,'The heat per mole is per mole of the solid that dissolved.']]}
 ]}
};
})();
