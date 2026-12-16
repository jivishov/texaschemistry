/* Lesson 8.4 missions. Every case carries an objective ID. Sugar's solubility (Herzfeld, NBS Circular 440), g per 100 g of
   water: 179.2 at 0 °C, 190.5 at 10, 219.5 at 30, 238.1 at 40, 260.4 at 50. The traces come from U2.soln.dissolve, the
   reading's model, and are labeled as simulations; the jar in a case hides its exact readouts (data-noread). Areas: a cube of
   edge E cut into n pieces along each edge makes n³ cubes with 6E² × n in all; any solid of volume V cut into cubes of edge
   e makes V ÷ e³ cubes with 6V ÷ e. No task asks for a worked example's or a reading item's answer.
   A num's wrong:[…] lists the values the usual wrong paths give; each lies outside the tolerance. A hidden .sslip in a prompt
   gives U2.soln.missions() the slips it names. Pick buttons keep their order on the page, so the answer's place varies from
   case to case; decide options are shuffled, and kept close in length. The fair-test cases have no number task: their plans
   carry no measured times, since the page gives none. */
(function(){
U2.soln.missions();
/* mount any simulation placed in a case's evidence, each time a case is drawn */
(function(){const body=document.getElementById('mbody');if(!body)return;const mount=()=>body.querySelectorAll('[data-sim]').forEach(d=>{if(d._m)return;d._m=1;const f=U2[d.dataset.sim];if(f)f(d)});
  mount();new MutationObserver(mount).observe(body,{childList:true,subtree:true})})();
const NB=' ',U8=U2.U8,S=U2.soln,sol=T=>S.at(U8.SUCROSE,T),f1=v=>Number(U2.chem.round(v,1)).toFixed(1);
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const jar=(g,t,pair)=>`<div data-sim="sugarJar" data-g="${g}" data-t="${t}" data-stir="1" data-noread="1"${pair?' data-pair="1"':''} data-aspect=".6"></div>`;
const SAMPLE=(g,t)=>`<p>${g}${NB}g of sugar (granulated) is stirred into 100${NB}g of water at ${t}${NB}°C. Sugar’s solubility at ${t}${NB}°C is <b>${f1(sol(t))}${NB}g</b> per 100${NB}g of water (Herzfeld). The trace is a simulation from the reading’s model; the dashed line marks the sugar added.</p>`;
const WHY=[['r','The sugar ran out',''],['s','The solution is saturated','']];
const why=(ans,first)=>({q:'Why does the trace stop rising?',ans,opts:first==='s'?[WHY[1],WHY[0]]:WHY,
  why:ans==='s'?'It levels off below the sugar added, at the solubility, with solid left: saturated.':'It levels off at the sugar added, below the solubility: all of it dissolved.',
  no:'Not quite. Compare the sugar added with the solubility at this temperature.'});
const plan=rows=>'<table class="sum u8plan"><thead><tr><th></th><th>Beaker A</th><th>Beaker B</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table>';
const LAB='In the lab nothing is tasted: the sugar water is in labeled lab glassware, and hot water is a burn hazard, handled with heat-resistant gloves or tongs.';

window.MISSIONS={order:['hold','cut','fair'],noCaseTab:true,
hold:{title:'How much it can hold',sub:'Did the trace stop because the sugar ran out, or because the solution is saturated?',intro:'Six cases of sugar stirred into water, each with a trace of the sugar dissolved against time. The traces are simulations from the reading’s model (§8.4.3), not measured data, and time is in model units. Compare the sugar added with the solubility at the jar’s temperature, then decide why the trace stops.',
 pickLabel:'Interpret',pickTeks:'C.11(C)',pickQ:'Why does the trace stop rising?',
 next:'Next: Cut it finer',
 cases:[
 {id:'h-1',obj:'8.4.3',ctx:'Ice water',title:'150 g of sugar at 0 °C',ev:SAMPLE(150,0)+jar(150,0),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(150,0.5,'179.2:notAll'),unit:'g',ans:150,tol:0.5,wrong:[179.2],why:`All 150${NB}g dissolves: it is below the 179.2${NB}g the water can hold at 0${NB}°C.`,hint:'Not yet. Is 150 g below or above the solubility at 0 °C?'},
  pick:why('r','r'),
  q:'How much more sugar could this water still take at 0 °C?',opts:[['About 29 g: 179.2 g minus the 150 g dissolved.',1,'Correct. 179.2 − 150 = 29.2 g: the solution is unsaturated.'],['About 179 g, the solubility of sugar at 0 °C.',0,'179.2 g is the most the water holds in all. 150 g of it is already dissolved.'],['None: the trace has stopped, so the water is now full.',0,'The trace stopped because the sugar ran out, not because the water is full.']]},
 {id:'h-2',obj:'8.4.3',ctx:'Cold water',title:'200 g of sugar at 10 °C',ev:SAMPLE(200,10)+jar(200,10),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(190.5,0.5,'200:capped'),unit:'g',ans:190.5,tol:0.5,wrong:[200],why:`The trace stops at the solubility, 190.5${NB}g.`,hint:'Not yet. Can 100 g of water at 10 °C hold all 200 g?'},
  pick:why('s','r'),
  q:'How much of the sugar stays solid on the bottom?',opts:[['About 9.5 g: 200 g minus the 190.5 g dissolved.',1,'Correct. 200 − 190.5 = 9.5 g stays solid.'],['About 190 g: the mass that the water holds at 10 °C.',0,'190.5 g is what stays dissolved. The solid is the rest.'],['None: stirring dissolves all of it in the end.',0,'The solution is saturated. Stirring longer adds nothing.']]},
 {id:'h-3',obj:'8.4.3',ctx:'Warm water',title:'260 g of sugar at 30 °C',ev:SAMPLE(260,30)+jar(260,30),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(219.5,0.5,'260:capped'),unit:'g',ans:219.5,tol:0.5,wrong:[260],why:`The trace stops at the solubility, 219.5${NB}g; the other 40.5${NB}g stays solid.`,hint:'Not yet. Can 100 g of water at 30 °C hold all 260 g?'},
  pick:why('s','r'),
  q:'A student says the trace stopped because the grains were too big. Which reply fits?',opts:[['No: grain size changes the time, not the level.',1,'Correct. The level is the solubility at 30 °C, whatever the grain size.'],['Yes: finer grains would have dissolved all 260 g.',0,'Finer grains dissolve sooner, but the water still holds only 219.5 g.'],['Yes: big grains have less area, so less dissolves.',0,'Less area means slower, not less in the end.']]},
 {id:'h-4',obj:'8.4.3',ctx:'Warmer water',title:'230 g of sugar at 40 °C',ev:SAMPLE(230,40)+jar(230,40),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(230,0.5,'238.1:notAll'),unit:'g',ans:230,tol:0.5,wrong:[238.1],why:`All 230${NB}g dissolves: it is below the 238.1${NB}g the water can hold.`,hint:'Not yet. Is 230 g below or above the solubility at 40 °C?'},
  pick:why('r','r'),
  q:'At which temperature could 100 g of water NOT dissolve all 230 g?',opts:[['30 °C, where the solubility is 219.5 g',1,'Correct. 230 g is above 219.5 g, so about 10.5 g would stay solid.'],['50 °C, where the solubility is 260.4 g',0,'260.4 g is more than 230 g, so all of it would dissolve.'],['None: 230 g dissolves at any temperature',0,'At 30 °C and below, the water holds less than 230 g.']]},
 {id:'h-5',obj:'8.4.3',ctx:'Hot water',title:'280 g of sugar at 50 °C',ev:SAMPLE(280,50)+jar(280,50),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(260.4,0.5,'280:capped'),unit:'g',ans:260.4,tol:0.5,wrong:[280],why:`The trace stops at the solubility, 260.4${NB}g; 19.6${NB}g stays solid.`,hint:'Not yet. Can 100 g of water at 50 °C hold all 280 g?'},
  pick:why('s','s'),
  q:'The jar, with its solid, cools to 40 °C (238.1 g). What happens, if crystals can form?',opts:[['About 22 g more sugar crystallizes.',1,'Correct. 260.4 − 238.1 = 22.3 g per 100 g of water comes out as the solubility falls (Lesson 8.3).'],['About 22 g more sugar dissolves.',0,'Cooling lowers sugar’s solubility, so sugar comes out, not in.'],['Nothing: the level stays at 260.4 g.',0,'At 40 °C the water holds only 238.1 g, so the extra crystallizes onto the solid.']]},
 {id:'h-6',obj:'8.4.3',ctx:'Stirred and not',title:'Two jars of 300 g at 60 °C',
  ev:`<p>Two jars, each with 300${NB}g of sugar (granulated) in 100${NB}g of water at 60${NB}°C. Sugar’s solubility at 60${NB}°C is <b>287.3${NB}g</b> per 100${NB}g of water (Herzfeld). The stirred jar is the solid teal line, the unstirred one the dashed teal line; the dashed brown line marks the sugar added. Both traces are simulations from the reading’s model. Hot water is a burn hazard.</p>`+jar(300,60,1),
  num:{p:'How many grams of sugar are dissolved when the unstirred jar levels off?'+slip(287.3,0.5,'300:capped'),unit:'g',ans:287.3,tol:0.5,wrong:[300],why:`287.3${NB}g, the same as the stirred jar: the solubility at 60${NB}°C. 12.7${NB}g stays solid in each.`,hint:'Not yet. Can 100 g of water at 60 °C hold all 300 g?'},
  pick:{q:'Compared with the stirred jar, the unstirred jar levels off…',ans:'l',opts:[['h','higher, and sooner',''],['s','at the same height, at the same time',''],['l','at the same height, but later','']],why:'Both stop at the solubility; without stirring it takes longer.',no:'Not quite. Compare where and when the two traces level off.'},
  q:'Without stirring, which change would make the unstirred jar dissolve more grams each minute?',opts:[['Use finer grains, with more surface area.',1,'Correct. More surface means more collisions with the water each second.'],['Put a lid on the jar to keep the water in.',0,'A lid keeps water from evaporating, but it does not bring fresh water to the sugar.'],['Read the trace more often as it rises.',0,'How often the trace is read does not change how fast the sugar dissolves.']]}
 ]},
cut:{title:'Cut it finer',sub:'Surface areas of cut cubes and of a crushed tablet',intro:'Four solids cut into smaller cubes. A cube of edge E cut into n pieces along each edge makes n³ cubes with n times its area; a box-shaped solid of volume V cut into cubes of edge e has an area of 6V ÷ e.',
 pickLabel:'Work it out',pickTeks:'C.11(C)',pickQ:'Work it out.',
 next:'Next: Is it fair?',
 cases:[
 {id:'c-1',obj:'8.4.2',ctx:'A sugar block',title:'A 3 cm cube cut into 5 mm cubes',
  ev:'<p>A 3 cm cube is cut into cubes 5 mm (0.5 cm) on an edge.</p>',
  num:{p:'What is the total surface area of the small cubes, in cm²?'+slip(324,1.6,'1.5:area|54:before|11664:count'),unit:'cm²',ans:324,tol:1.6,wrong:[1.5,54,11664],why:`Each small cube: 6 × (0.5${NB}cm)² = 1.5${NB}cm². 324${NB}cm² in all.`,hint:'Not yet. Find the pieces per edge, the number of cubes and the area of one.'},
  pick:{q:'How many small cubes does it make?',ans:'216',opts:[['36','36',''],['216','216',''],['18','18','']],why:'6 along each edge: 6 × 6 × 6 = 216.',no:'Not quite. Count the pieces along one edge, then cube that number.'},
  q:'Which gives the larger total area: these 5 mm cubes, or the same cube cut into 3 mm cubes?',opts:[['The 3 mm cubes: 10 per edge, 10 times the area.',1,'Correct. 10 pieces per edge: 540 cm², against 324 cm² for 6 per edge.'],['The 5 mm cubes: each larger piece has more area.',0,'Each piece is larger, but there are far fewer. The total grows with the pieces per edge.'],['Both the same, since the mass of sugar is the same.',0,'The mass is the same, but finer cutting adds faces.']]},
 {id:'c-2',obj:'8.4.2',ctx:'Square millimeters',title:'A 1.5 cm cube cut into 2.5 mm cubes',
  ev:'<p>A 1.5 cm cube is cut into cubes 2.5 mm on an edge. Give the area in mm².</p>',
  num:{p:'What is the total surface area of the small cubes, in mm²?'+slip(8100,40,'81:mm2|810:lenArea|37.5:area'),unit:'mm²',ans:8100,tol:40,wrong:[81,810,37.5],why:`In mm: each small cube is 6 × (2.5${NB}mm)² = 37.5${NB}mm²; in all 8,100${NB}mm², or 81${NB}cm².`,hint:'Not yet. Work in mm: the cube is 15 mm on an edge.'},
  pick:{q:'How many pieces lie along each edge?',ans:'6',opts:[['15','15',''],['6','6',''],['36','36','']],why:'15 mm ÷ 2.5 mm = 6.',no:'Not quite. Divide the edge by the small edge, in the same unit.'},
  q:'Why is 1 cm² equal to 100 mm², not 10 mm²?',opts:[['A square 1 cm on a side is 10 mm by 10 mm.',1,'Correct. 10 mm × 10 mm = 100 mm².'],['A millimeter is a hundredth of a centimeter.',0,'A millimeter is a tenth of a centimeter. The area factor is 10 × 10.'],['Areas use other metric prefixes than lengths.',0,'The prefixes are the same. An area multiplies two lengths, so the factor is squared.']]},
 {id:'c-3',obj:'8.4.2',ctx:'A crushed tablet',title:'A sugar tablet crushed to 1 mm grains',
  ev:'<p>A tablet of compressed sugar is a box 1.0 cm × 1.0 cm × 0.5 cm, so its area is 4.0 cm². It is crushed into grains, drawn here as identical cubes 1 mm (0.1 cm) on an edge.</p>',
  num:{p:'What is the total surface area of the grains, in cm²?'+slip(30,0.15,'0.06:area|4:before|2000:count'),unit:'cm²',ans:30,tol:0.15,wrong:[0.06,4,2000],why:`Volume 0.5${NB}cm³; 6 × 0.5${NB}cm³ ÷ 0.1${NB}cm = 30${NB}cm².`,hint:'Not yet. Use 6V ÷ e, or count the cubes and multiply by the area of one.'},
  pick:{q:'How many 1 mm cubes does the tablet make?',ans:'500',opts:[['1000','1,000',''],['50','50',''],['500','500','']],why:'0.5 cm³ ÷ (0.1 cm)³ = 500.',no:'Not quite. Divide the tablet’s volume by the volume of one cube.'},
  q:'A whole tablet and a crushed one go into two glasses of the same water. Which dissolves first?',opts:[['The crushed one: it has far more surface area.',1,'Correct. About 30 cm² against 4.0 cm²: more of the sugar meets the water each second.'],['The whole one: it holds together as one piece.',0,'Holding together does not help. Dissolving happens at the surface, and the whole tablet has less.'],['Both at once, since they have the same mass.',0,'The same mass, but not the same area. The crushed one dissolves first.']]},
 {id:'c-4',obj:'8.4.2',ctx:'Working backward',title:'100 times the area of a 1 cm cube',
  ev:'<p>A 1 cm cube is to be cut into equal smaller cubes whose total area is 100 times its own 6 cm².</p>',
  num:{p:'How long must each small cube’s edge be, in mm?'+slip(0.1,0.005,'2.15:pieces|0.01:unitLen|1:nSquared'),unit:'mm',ans:0.1,tol:0.005,wrong:[2.15,0.01,1],why:`100 times the area needs 100 pieces along each edge: 1${NB}cm ÷ 100 = 0.01${NB}cm = 0.1${NB}mm.`,hint:'Not yet. The total area grows by the number of pieces along each edge.'},
  pick:{q:'How many small cubes is that?',ans:'m',opts:[['t','10,000,000',''],['m','1,000,000',''],['h','100,000','']],why:'100 along each edge: 100³ = 1,000,000.',no:'Not quite. Cube the number along each edge.'},
  q:'Would this powder let the same water dissolve 100 times as much sugar?',opts:[['No: it dissolves sooner, but to the same solubility.',1,'Correct. Area changes the rate, not the amount the water can hold.'],['Yes: 100 times the area holds 100 times the sugar.',0,'The water, not the solid’s area, sets how much can dissolve.'],['Yes, but only if the water is also stirred hard.',0,'Stirring also changes only the rate. The amount is set by the solubility.']]}
 ]},
fair:{title:'Is it fair?',sub:'Planned tests with one flaw each',intro:'Four plans for testing what speeds up dissolving. Each has one flaw. Find it, then decide how to fix it. '+LAB,
 pickLabel:'Find the flaw',pickTeks:'SEP 1(B)',pickQ:'What is the one flaw in this plan?',
 next:'Next: Lesson 8.5, solubility rules and precipitates. The fair-test planner in the reading (§8.4.4) runs any plan you make.',
 cases:[
 {id:'f-1',obj:'8.4.4',ctx:'Testing stirring',title:'Does stirring speed it up?',
  ev:plan([['Sugar','5.0 g, granulated','5.0 g, granulated'],['Water','100 g at 20 °C','100 g at 50 °C'],['Stirring','stirred','not stirred'],['Measured','time until all dissolved','time until all dissolved'],['Trials','three','three']]),
  pick:{ans:'t',opts:[['m','The masses of sugar in A and B differ',''],['t','The temperature differs as well',''],['o','Only one trial is run','']],why:'Beaker B is warmer and unstirred: two variables change, so a difference cannot be traced to stirring.',no:'Not quite. Read across each row: which differ between A and B?'},
  q:'How should the plan be changed?',opts:[['Use water at 20 °C in beaker B as well.',1,'Correct. Then only stirring differs.'],['Stir beaker B as well as beaker A.',0,'The question is about stirring. Then stirring would no longer differ, and only temperature would be tested.'],['Use 10.0 g of sugar in beaker B instead.',0,'That changes a third variable. Make the temperatures the same.']]},
 {id:'f-2',obj:'8.4.4',ctx:'Testing grain size',title:'Do grains beat a cube?',
  ev:plan([['Sugar','5.0 g, one cube','8.0 g, granulated'],['Water','100 g at 20 °C','100 g at 20 °C'],['Stirring','not stirred','not stirred'],['Measured','time until all dissolved','time until all dissolved'],['Trials','three','three']]),
  pick:{ans:'m',opts:[['t','The water temperatures of A and B differ',''],['o','Only one trial is run',''],['m','The masses of sugar differ','']],why:'The form is the variable being tested; the mass should be controlled, but beaker B has 3.0 g more.',no:'Not quite. Besides the form of the sugar, which row differs?'},
  q:'Why does the extra 3.0 g in beaker B matter?',opts:[['It is a second variable, so a time difference cannot be traced to the form.',1,'Correct. Use 5.0 g in both, so only the form differs.'],['It raises the solubility of sugar in beaker B, so more of it can dissolve there.',0,'The solubility depends on the temperature, not on how much sugar is added.'],['It does not matter, since grains always dissolve faster than any sugar cube.',0,'Grains usually do, but a fair test must show it with only the form changed.']]},
 {id:'f-3',obj:'8.4.4',ctx:'Testing temperature',title:'Does warm water speed it up?',
  ev:plan([['Sugar','5.0 g, granulated','5.0 g, granulated'],['Water','100 g at 20 °C','100 g at 50 °C'],['Stirring','stirred the same way','stirred the same way'],['Measured','time until all dissolved','time until all dissolved'],['Trials','one','one']])+'<p>Beaker B finished a little sooner.</p>',
  pick:{ans:'o',opts:[['o','Only one trial is run',''],['s','Stirring differs as well',''],['w','The time is the wrong measurement','']],why:'With one trial each, a small difference could be chance.',no:'Not quite. Read the last row.'},
  q:'Which change to the plan fixes its flaw?',opts:[['Three trials for each beaker, then compare the means.',1,'Correct. Then the difference can be compared with the spread between repeats.'],['A second trial for beaker B only, since it was faster.',0,'Both beakers need repeats, or the spread of A is unknown.'],['Larger beakers, so that each time is longer.',0,'Longer times do not show how much repeated trials vary.']]},
 {id:'f-4',obj:'8.4.4',ctx:'Testing stirring again',title:'Weighing what is left',
  ev:plan([['Sugar','240 g, granulated','240 g, granulated'],['Water','100 g at 20 °C','100 g at 20 °C'],['Stirring','stirred','not stirred'],['Measured','solid left once nothing changes','solid left once nothing changes'],['Trials','three','three']])+'<p>Both beakers have the same mass of solid left. The student concludes that stirring does nothing.</p>',
  pick:{ans:'w',opts:[['t','The temperature differs as well',''],['w','Both are saturated before it is weighed',''],['o','Only one trial is run for each','']],why:'Once nothing changes, both are saturated: the solid left shows the solubility, which stirring does not change.',no:'Not quite. What does the solid left at the end tell you?'},
  q:'What should the student measure instead?',opts:[['The mass dissolved after a short, fixed time.',1,'Correct. Before either is saturated, the stirred beaker is ahead: that measures the rate.'],['The solid left after waiting even longer.',0,'That still measures how much can dissolve, which is the same for both.'],['The temperature of each beaker at the end.',0,'Both are at 20 °C. The flaw is that the end amount cannot show a rate.']]}
 ]}
};
})();
