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
hold:{title:'How much it can hold',sub:'Did the trace stop because the sugar ran out, or because the solution is saturated?',intro:'Six jars of sugar and water, each with a trace of the sugar dissolved against time. The traces are simulations from the reading’s model (§8.4.3), not measured data, and time is in model units. Compare the sugar added with the solubility at the jar’s temperature, then decide why the trace stops.',
 pickLabel:'Explain',pickTeks:'C.11(C)',pickQ:'Why does the trace stop rising?',
 next:'Next: Cut it finer',
 cases:[
 {id:'h-1',obj:'8.4.3',ctx:'Ice water',title:'150 g of sugar at 0 °C',ev:SAMPLE(150,0)+jar(150,0),
  num:{p:'How many more grams of sugar could still dissolve in this water at 0 °C?'+slip(29.2,0.2,'179.2:room'),unit:'g',ans:29.2,tol:0.2,wrong:[179.2],why:`179.2 − 150 = 29.2${NB}g more could dissolve.`,hint:'Not yet. Subtract the sugar dissolved from the solubility.'},
  pick:why('r','r'),
  q:'The same jar is run again with the stirring turned off. What changes?',opts:[['It ends at the same 150 g, but later.',1,'Correct. Stirring changes only the time. All 150 g dissolves either way.'],['It ends lower, short of the 150 g line.',0,'150 g is below the solubility, so all of it dissolves in the end; it takes longer.'],['Nothing: the trace looks exactly the same.',0,'Without stirring, the water at the surface fills with sugar, so dissolving is slower.']]},
 {id:'h-2',obj:'8.4.3',ctx:'Cold water',title:'200 g of sugar at 10 °C',ev:SAMPLE(200,10)+jar(200,10),
  num:{p:'How many grams of sugar stay solid when the trace levels off?'+slip(9.5,0.2,'190.5:stays|200:allAdded'),unit:'g',ans:9.5,tol:0.2,wrong:[190.5,200],why:`200 − 190.5 = 9.5${NB}g stays solid.`,hint:'Not yet. Subtract what the water can hold from the sugar added.'},
  pick:why('s','r'),
  q:'What would dissolve the 9.5 g that is left?',opts:[['Warming the jar, which raises the solubility.',1,'Correct. At 20 °C the water holds 203.9 g, more than the 200 g added.'],['Stirring it for longer, until the grains are gone.',0,'The solution is saturated. More stirring changes nothing once the trace has leveled off.'],['Grinding the grains that are left into a powder.',0,'A powder dissolves sooner, but the water already holds all it can at 10 °C.']]},
 {id:'h-3',obj:'8.4.3',ctx:'Warm water',title:'260 g of sugar at 30 °C',ev:SAMPLE(260,30)+jar(260,30),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(219.5,0.5,'260:capped'),unit:'g',ans:219.5,tol:0.5,wrong:[260],why:`The trace stops at the solubility, 219.5${NB}g; the other 40.5${NB}g stays solid.`,hint:'Not yet. Can 100 g of water at 30 °C hold all 260 g?'},
  pick:why('s','r'),
  q:'A student says the trace stopped because the grains were too big. Which reply fits?',opts:[['No: grain size changes the time, not the level.',1,'Correct. The level is the solubility at 30 °C, whatever the grain size.'],['Yes: finer grains would have dissolved all 260 g.',0,'Finer grains dissolve sooner, but the water still holds only 219.5 g.'],['Yes: big grains have less area, so less dissolves.',0,'Less area means slower, not less in the end.']]},
 {id:'h-4',obj:'8.4.3',ctx:'Warmer water',title:'230 g of sugar at 40 °C',ev:SAMPLE(230,40)+jar(230,40),
  num:{p:'How many grams of sugar are dissolved when the trace levels off?'+slip(230,0.5,'238.1:notAll'),unit:'g',ans:230,tol:0.5,wrong:[238.1],why:`All 230${NB}g dissolves: it is below the 238.1${NB}g the water can hold.`,hint:'Not yet. Is 230 g below or above the solubility at 40 °C?'},
  pick:why('r','r'),
  q:'At which temperature could 100 g of water NOT dissolve all 230 g?',opts:[['30 °C, where the solubility is 219.5 g',1,'Correct. 230 g is above 219.5 g, so about 10.5 g would stay solid.'],['50 °C, where the solubility is 260.4 g',0,'260.4 g is more than 230 g, so all of it would dissolve.'],['None: 230 g dissolves at any temperature',0,'At 30 °C and below, the water holds less than 230 g.']]},
 {id:'h-5',obj:'8.4.3',ctx:'Hot water',title:'280 g of sugar at 50 °C',ev:SAMPLE(280,50)+jar(280,50),
  num:{p:'How many grams of sugar stay solid when the trace levels off?'+slip(19.6,0.2,'260.4:stays|280:allAdded'),unit:'g',ans:19.6,tol:0.2,wrong:[260.4,280],why:`280 − 260.4 = 19.6${NB}g stays solid.`,hint:'Not yet. Subtract what the water can hold from the sugar added.'},
  pick:why('s','r'),
  q:'The jar, with its solid, cools to 40 °C (238.1 g). What happens, if crystals can form?',opts:[['About 22 g more sugar crystallizes.',1,'Correct. 260.4 − 238.1 = 22.3 g per 100 g of water comes out as the solubility falls (Lesson 8.3).'],['About 22 g more sugar dissolves.',0,'Cooling lowers sugar’s solubility, so sugar comes out, not in.'],['Nothing: the level stays at 260.4 g.',0,'At 40 °C the water holds only 238.1 g, so the extra crystallizes onto the solid.']]},
 {id:'h-6',obj:'8.4.3',ctx:'Stirred and not',title:'Two jars of 250 g at 40 °C',
  ev:`<p>Two jars, each with 250${NB}g of sugar (granulated) in 100${NB}g of water at 40${NB}°C. Sugar’s solubility at 40${NB}°C is <b>238.1${NB}g</b> per 100${NB}g of water. One jar is stirred (solid line), the other not (dashed line). Both traces are simulations from the reading’s model.</p>`+jar(250,40,1),
  num:{p:'How many grams of sugar are dissolved when the unstirred jar levels off?'+slip(238.1,0.5,'250:capped'),unit:'g',ans:238.1,tol:0.5,wrong:[250],why:`238.1${NB}g, the same as the stirred jar: the solubility at 40${NB}°C. 11.9${NB}g stays solid in each.`,hint:'Not yet. Can 100 g of water at 40 °C hold all 250 g?'},
  pick:{q:'Compared with the stirred jar, the unstirred jar levels off…',ans:'l',opts:[['h','higher, and sooner',''],['s','at the same height, at the same time',''],['l','at the same height, but later','']],why:'Both stop at the solubility; without stirring it takes longer.',no:'Not quite. Compare where and when the two traces level off.'},
  q:'Without stirring it, how could the unstirred jar be made to level off sooner?',opts:[['Use finer grains, with more surface area.',1,'Correct. More surface means more collisions with the water each second.'],['Add more sugar, so more can dissolve at once.',0,'The water already holds all it can; extra sugar only stays solid.'],['Use less water, so the jar fills up faster.',0,'Less water holds less sugar in total. It does not make dissolving faster.']]}
 ]},
cut:{title:'Cut it finer',sub:'Surface areas of cut cubes and of a crushed tablet',intro:'Four solids cut into smaller cubes. A cube of edge E cut into n pieces along each edge makes n³ cubes with n times its area; any solid of volume V cut into cubes of edge e has an area of 6V ÷ e. Real grains are irregular, so these areas are a model of a powder.',
 pickLabel:'Count',pickTeks:'C.11(C)',pickQ:'How many pieces?',
 next:'Next: Is it fair?',
 cases:[
 {id:'c-1',obj:'8.4.2',ctx:'A sugar cube',title:'A 2 cm cube cut into 4 mm cubes',
  ev:'<p>A 2 cm cube is cut into cubes 4 mm (0.4 cm) on an edge.</p>',
  num:{p:'What is the total surface area of the small cubes, in cm²?'+slip(120,0.6,'0.96:area|24:before|3000:count'),unit:'cm²',ans:120,tol:0.6,wrong:[0.96,24,3000],why:`2 ÷ 0.4 = 5 per edge, 125 cubes of 6 × (0.4${NB}cm)² = 0.96${NB}cm²: 120${NB}cm², five times 24${NB}cm².`,hint:'Not yet. Find the pieces per edge, the number of cubes and the area of one.'},
  pick:{q:'How many small cubes does it make?',ans:'125',opts:[['25','25',''],['125','125',''],['5','5','']],why:'5 along each edge: 5 × 5 × 5 = 125.',no:'Not quite. Count the pieces along one edge, then cube that number.'},
  q:'By what factor did the area grow, and why?',opts:[['5 times: there are 5 pieces along each edge.',1,'Correct. Total area = 6E² × n, with n = 5.'],['125 times: there are 125 cubes in all.',0,'There are 125 cubes, but each is far smaller than the whole.'],['25 times: each face is cut into 25 squares.',0,'Each face is cut into 25 squares, but the new inside faces matter too. The total grows 5 times.']]},
 {id:'c-2',obj:'8.4.2',ctx:'Square millimeters',title:'A 1 cm cube cut into 2.5 mm cubes',
  ev:'<p>A 1 cm cube is cut into cubes 2.5 mm on an edge. Give the area in mm².</p>',
  num:{p:'What is the total surface area of the small cubes, in mm²?'+slip(2400,12,'24:mm2|240:lenArea|37.5:area'),unit:'mm²',ans:2400,tol:12,wrong:[24,240,37.5],why:`10${NB}mm ÷ 2.5${NB}mm = 4 per edge, 64 cubes of 6 × (2.5${NB}mm)² = 37.5${NB}mm²: 2,400${NB}mm², or 24${NB}cm².`,hint:'Not yet. Work in mm: the cube is 10 mm on an edge.'},
  pick:{q:'Each small cube’s edge, in cm, is…',ans:'b',opts:[['a','2.5 cm',''],['c','0.025 cm',''],['b','0.25 cm','']],why:'2.5 mm ÷ 10 = 0.25 cm.',no:'Not quite. 1 cm = 10 mm.'},
  q:'Why is 1 cm² equal to 100 mm², not 10 mm²?',opts:[['A square 1 cm on a side is 10 mm by 10 mm.',1,'Correct. 10 mm × 10 mm = 100 mm².'],['A millimeter is a hundredth of a centimeter.',0,'A millimeter is a tenth of a centimeter. The area factor is 10 × 10.'],['Areas use other metric prefixes than lengths.',0,'The prefixes are the same. An area multiplies two lengths, so the factor is squared.']]},
 {id:'c-3',obj:'8.4.2',ctx:'A crushed tablet',title:'A sugar tablet crushed to 1 mm grains',
  ev:'<p>A tablet of compressed sugar is a box 1.0 cm × 1.0 cm × 0.5 cm, so its area is 4.0 cm². It is crushed into grains, drawn here as identical cubes 1 mm (0.1 cm) on an edge.</p>',
  num:{p:'What is the total surface area of the grains, in cm²?'+slip(30,0.15,'0.06:area|4:before|2000:count'),unit:'cm²',ans:30,tol:0.15,wrong:[0.06,4,2000],why:`Volume 0.5${NB}cm³; 6 × 0.5${NB}cm³ ÷ 0.1${NB}cm = 30${NB}cm², or 500 cubes of 0.06${NB}cm².`,hint:'Not yet. Use 6V ÷ e, or count the cubes and multiply by the area of one.'},
  pick:{q:'How many 1 mm cubes does the tablet make?',ans:'500',opts:[['1000','1,000',''],['50','50',''],['500','500','']],why:'0.5 cm³ ÷ (0.1 cm)³ = 500.',no:'Not quite. Divide the tablet’s volume by the volume of one cube.'},
  q:'Why is 30 cm² only an estimate for real crushed sugar?',opts:[['Real grains are irregular, not identical cubes.',1,'Correct. The cube model shows the pattern, not a measured area.'],['Crushing changes the mass of the tablet itself.',0,'Crushing leaves the mass the same. The shape of the grains is the problem.'],['Sugar’s area grows as it dissolves in water.',0,'Dissolving shrinks the grains. The estimate is about the dry grains.']]},
 {id:'c-4',obj:'8.4.2',ctx:'Working backward',title:'100 times the area of a 1 cm cube',
  ev:'<p>A 1 cm cube is to be cut into equal smaller cubes whose total area is 100 times its own 6 cm².</p>',
  num:{p:'How long must each small cube’s edge be, in mm?'+slip(0.1,0.005,'2.15:pieces|0.01:unitLen'),unit:'mm',ans:0.1,tol:0.005,wrong:[2.15,0.01],why:`100 times the area needs 100 pieces along each edge: 1${NB}cm ÷ 100 = 0.01${NB}cm = 0.1${NB}mm.`,hint:'Not yet. The total area grows by the number of pieces along each edge.'},
  pick:{q:'How many small cubes is that?',ans:'m',opts:[['m','1,000,000',''],['h','100',''],['t','10,000','']],why:'100 along each edge: 100³ = 1,000,000.',no:'Not quite. Cube the number along each edge.'},
  q:'Would this powder let the same water dissolve 100 times as much sugar?',opts:[['No: it dissolves sooner, but the solubility is the same.',1,'Correct. Area changes the rate, not the amount the water can hold.'],['Yes: 100 times the area holds 100 times the sugar.',0,'The water, not the solid’s area, sets how much can dissolve.'],['Yes, but only if the water is also stirred hard.',0,'Stirring also changes only the rate. The amount is set by the solubility.']]}
 ]},
fair:{title:'Is it fair?',sub:'Planned tests with one flaw each',intro:'Four plans for testing what speeds up dissolving. Each has one flaw. Find it, then decide how to fix it. '+LAB,
 pickLabel:'Find the flaw',pickTeks:'SEP 1(B)',pickQ:'What is the one flaw in this plan?',
 next:'Next: Lesson 8.5, solubility rules and precipitates. The fair-test planner in the reading (§8.4.4) runs any plan you make.',
 cases:[
 {id:'f-1',obj:'8.4.4',ctx:'Testing stirring',title:'Does stirring speed it up?',
  ev:plan([['Sugar','5.0 g, granulated','5.0 g, granulated'],['Water','100 g at 20 °C','100 g at 50 °C'],['Stirring','stirred','not stirred'],['Measured','time until all dissolved','time until all dissolved'],['Trials','three','three']]),
  pick:{ans:'t',opts:[['m','The masses of sugar in A and B differ',''],['t','The temperature differs as well',''],['o','Only one trial is run','']],why:'Beaker B is warmer and unstirred: two variables change, so a difference cannot be traced to stirring.',no:'Not quite. Read across each row: which differ between A and B?'},
  q:'How should the plan be changed?',opts:[['Use water at 20 °C in beaker B as well.',1,'Correct. Then only stirring differs.'],['Stir beaker B as well as beaker A.',0,'Then stirring would no longer differ, and only temperature would be tested.'],['Use 10.0 g of sugar in beaker B instead.',0,'That changes a third variable. Make the temperatures the same.']]},
 {id:'f-2',obj:'8.4.4',ctx:'Testing grain size',title:'Do grains beat a cube?',
  ev:plan([['Sugar','5.0 g, one cube','8.0 g, granulated'],['Water','100 g at 20 °C','100 g at 20 °C'],['Stirring','not stirred','not stirred'],['Measured','time until all dissolved','time until all dissolved'],['Trials','three','three']]),
  pick:{ans:'m',opts:[['t','The water temperatures of A and B differ',''],['o','Only one trial is run',''],['m','The masses of sugar differ','']],why:'The form is the variable being tested; the mass should be controlled, but beaker B has 3.0 g more.',no:'Not quite. Besides the form of the sugar, which row differs?'},
  q:'Why does the extra 3.0 g in beaker B matter?',opts:[['More sugar takes longer to dissolve, hiding the effect.',1,'Correct. Use 5.0 g in both, so only the form differs.'],['More sugar raises sugar’s solubility in that beaker.',0,'The solubility depends on the temperature, not on how much is added.'],['More sugar makes the water warmer as it dissolves.',0,'The point is the mass itself: more sugar takes longer, whatever the form.']]},
 {id:'f-3',obj:'8.4.4',ctx:'Testing temperature',title:'Does warm water speed it up?',
  ev:plan([['Sugar','5.0 g, granulated','5.0 g, granulated'],['Water','100 g at 20 °C','100 g at 50 °C'],['Stirring','stirred the same way','stirred the same way'],['Measured','time until all dissolved','time until all dissolved'],['Trials','one','one']])+'<p>Beaker B finished a little sooner.</p>',
  pick:{ans:'o',opts:[['o','Only one trial is run',''],['s','Stirring differs as well',''],['w','The time is the wrong measurement','']],why:'With one trial each, a small difference could be chance.',no:'Not quite. Read the last row.'},
  q:'What would make the result convincing?',opts:[['Repeat each beaker and compare the spread.',1,'Correct. A difference counts if it is larger than the spread between repeats.'],['Time beaker B again, since it was faster.',0,'Both beakers need repeats, or the spread of A is unknown.'],['Use larger beakers, so the times are longer.',0,'Longer times do not show how much repeated trials vary.']]},
 {id:'f-4',obj:'8.4.4',ctx:'Testing stirring again',title:'Weighing what is left',
  ev:plan([['Sugar','240 g, granulated','240 g, granulated'],['Water','100 g at 20 °C','100 g at 20 °C'],['Stirring','stirred','not stirred'],['Measured','solid left once nothing changes','solid left once nothing changes'],['Trials','three','three']])+'<p>Both beakers have the same mass of solid left. The student concludes that stirring does nothing.</p>',
  pick:{ans:'w',opts:[['t','The temperature differs as well',''],['w','It measures how much, not how fast',''],['o','Only one trial is run for each','']],why:'Once nothing changes, both are saturated: the solid left shows the solubility, which stirring does not change.',no:'Not quite. What does the solid left at the end tell you?'},
  q:'What should the student measure instead?',opts:[['The mass dissolved after a short, fixed time.',1,'Correct. Before either is saturated, the stirred beaker is ahead: that measures the rate.'],['The solid left after waiting even longer.',0,'That still measures how much can dissolve, which is the same for both.'],['The temperature of each beaker at the end.',0,'Both are at 20 °C. The flaw is that the end amount cannot show a rate.']]}
 ]}
};
})();
