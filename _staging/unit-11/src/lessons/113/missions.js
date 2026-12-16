/* Lesson 11.3 missions. Every case carries an objective ID. Data: IAEA LiveChart half-lives (I-131 8.02 d, F-18 110 min,
   Co-60 5.27 y, Rn-222 3.82 d, Tc-99m 6.01 h, Na-24 15.0 h, Mo-99 66 h, P-32 14.3 d, Ra-223 11.4 d); World Nuclear
   Association, Radioisotopes in Medicine; National Cancer Institute, Radiation Therapy. The decay curves are drawn from
   (1/2)^(t/T) with the half-life given in each case. A num's wrong:[…] lists the values the usual wrong paths give; each lies
   outside the tolerance. A hidden .sslip in a prompt gives U2.nuc.missions() the slips it names. Pick buttons keep their
   order on the page, so the answer's place varies from case to case; decide options are shuffled, and kept close in length. */
(function(){
U2.nuc.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const HL=(n,t)=>[String(n),n+' half-li'+(n===1?'fe':'ves'),''];
/* a decay curve as an SVG figure: percent left against time, gridlines every tStep */
function curve(T,unit,tMax,tStep,lab){const W=420,H=210,x0=46,y0=10,pw=360,ph=160,px=t=>x0+pw*t/tMax,py=p=>y0+ph*(1-p/100);let g='',l='';
  for(let t=0;t<=tMax+1e-9;t+=tStep/2)g+=`<line x1="${px(t).toFixed(1)}" y1="${y0}" x2="${px(t).toFixed(1)}" y2="${y0+ph}" style="stroke:var(--line)"/>`;
  for(let p=0;p<=100;p+=10)g+=`<line x1="${x0}" y1="${py(p).toFixed(1)}" x2="${x0+pw}" y2="${py(p).toFixed(1)}" style="stroke:var(--line)"/>`;
  for(let t=0;t<=tMax+1e-9;t+=tStep)l+=`<text x="${px(t).toFixed(1)}" y="${y0+ph+15}" text-anchor="middle" style="font:600 11px var(--body);fill:var(--muted)">${+t.toFixed(2)}</text>`;
  for(let p=0;p<=100;p+=20)l+=`<text x="${x0-5}" y="${(py(p)+4).toFixed(1)}" text-anchor="end" style="font:600 11px var(--body);fill:var(--muted)">${p}</text>`;
  let pts='';for(let i=0;i<=160;i++){const t=tMax*i/160;pts+=`${px(t).toFixed(1)},${py(100*Math.pow(.5,t/T)).toFixed(1)} `}
  return `<figure class="stm"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}"><rect width="${W}" height="${H}" style="fill:var(--sunk)"/><rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" style="fill:var(--paper)"/>${g}${l}<polyline points="${pts}" style="fill:none;stroke:var(--accent);stroke-width:3"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0+ph}" style="stroke:var(--ink)"/><line x1="${x0}" y1="${y0+ph}" x2="${x0+pw}" y2="${y0+ph}" style="stroke:var(--ink)"/><text x="${x0+pw/2}" y="${H-4}" text-anchor="middle" style="font:600 12px var(--body);fill:var(--muted)">time, ${unit}</text><text transform="translate(13 ${y0+ph/2}) rotate(-90)" text-anchor="middle" style="font:600 12px var(--body);fill:var(--muted)">percent left</text></svg></figure>`}
const ISO=(k,l)=>[k,l,''];

window.MISSIONS={order:['count','curve','choose'],noCaseTab:true,
count:{title:'Count the half-lives',sub:'Amounts left and times',intro:'Four isotopes at work in hospitals and labs. For each, count the half-lives, then find what is left or how long it takes. Put the time and the half-life in the same unit first. Half-lives from the IAEA.',
 pickLabel:'Count',pickTeks:'Supports C.14(C)',pickQ:'How many half-lives is this?',
 next:'Next: Read the curve',
 cases:[
 {id:'h-1',obj:'11.3.2',ctx:'A thyroid treatment',title:'Iodine-131 after 24 days',
  ev:`<p>A patient swallows a capsule of iodine-131, half-life <b>8.02${NB}days</b>. Ignore the iodine the body gets rid of, and count only decay.</p>`,
  num:{p:'What percent of the iodine-131 is left after 24.06 days?'+slip(12.5,0.1,'50:once|87.5:decayed|33.3:divN'),unit:'%',ans:12.5,tol:0.1,wrong:[50,87.5,33.3],why:`24.06 ÷ 8.02 = 3 half-lives: 100% ÷ 8 = 12.5%.`,hint:'Not yet. Count the half-lives, then halve 100% that many times.'},
  pick:{ans:'3',opts:[HL(2),HL(3),HL(8)],why:'24.06 ÷ 8.02 = 3 half-lives.',no:'Not quite. Divide the time by the half-life, with both in the same unit. For a fraction left, count how many times you halve to reach it.'},
  q:'In the real patient, less than 12.5% is left. Why?',opts:[['The body also gets rid of some iodine, besides decay.',1,'Correct. Decay is one way the iodine-131 goes; the body excretes some as well. The half-life covers decay only.'],['The body heat speeds up the decay of the iodine.',0,'Heat changes a half-life very little. The body excretes some of the iodine as well.'],['Iodine-131 has a shorter half-life inside the body.',0,'A half-life does not change in the body. Some iodine leaves the body, too.']]},
 {id:'h-2',obj:'11.3.2',ctx:'A PET tracer on the road',title:'Fluorine-18 in transit',
  ev:`<p>Fluorine-18, half-life <b>110${NB}minutes</b>, is made at 6:00 a.m. and reaches a hospital at 9:40 a.m.</p>`,
  num:{p:'What percent of the fluorine-18 is left when it arrives?'+slip(25,0.2,'50:once|75:decayed|97.7:units'),unit:'%',ans:25,tol:0.2,wrong:[50,75,97.7],why:`3 h 40 min = 220 minutes = 2 half-lives: 25% is left.`,hint:'Not yet. Change the trip to minutes first: 3 h 40 min.'},
  pick:{ans:'2',opts:[HL(1),HL(2),HL(4)],why:'6:00 to 9:40 is 220 minutes, and 220 ÷ 110 = 2 half-lives.',no:'Not quite. Divide the time by the half-life, with both in the same unit. For a fraction left, count how many times you halve to reach it.'},
  q:'What does this mean for where fluorine-18 can be made?',opts:[['Close to the hospital, so little decays on the way.',1,'Correct. With a 110-minute half-life, a long trip loses most of the tracer.'],['Anywhere: the dose can be made bigger to make up.',0,'Some extra is possible, but every 110 minutes halves it. Distance matters.'],['Only inside the scanner, at the moment of the scan.',0,'It is made nearby and brought in; a few hours of travel is possible.']]},
 {id:'h-3',obj:'11.3.2',ctx:'A cancer clinic',title:'A cobalt-60 source',
  ev:`<p>In this example, a cobalt-60 beam source, half-life <b>5.27${NB}years</b>, treats patients until only <b>1/8</b> of its cobalt-60 is left.</p>`,
  num:{p:'How many years is that?'+slip(15.81,0.1,'42.16:denomN|3:nHalf|1.76:perHalf'),unit:'years',ans:15.81,tol:0.1,wrong:[42.16,3,1.76],why:`1/8 = (1/2)³: 3 × 5.27 = 15.8 years.`,hint:'Not yet. Write 1/8 as a power of ½.'},
  pick:{ans:'3',opts:[HL(8),HL(3),HL(4)],why:'1/8 = 1/2 × 1/2 × 1/2: three half-lives.',no:'Not quite. Divide the time by the half-life, with both in the same unit. For a fraction left, count how many times you halve to reach it.'},
  q:'Why does a weaker source mean longer treatment sessions?',opts:[['Fewer nuclei decay each second, so the dose builds more slowly.',1,'Correct. With 1/8 of the cobalt-60, the beam is about 1/8 as strong.'],['The gamma rays it gives off are each weaker than they were before.',0,'Each gamma ray has the same energy. There are simply fewer each second.'],['Its half-life gets longer as the cobalt-60 in it runs low.',0,'The half-life stays 5.27 years. Fewer nuclei are left to decay.']]},
 {id:'h-4',obj:'11.3.2',ctx:'A sealed jar of air',title:'Radon-222',
  ev:`<p>A sealed jar holds <b>80.0${NB}ng</b> of radon-222, half-life <b>3.82${NB}days</b>, and no radium to make more.</p>`,
  num:{p:'How much radon-222 is left after 15.28 days?'+slip(5,0.05,'40:once|75:decayed|20:divN|0:linear'),unit:'ng',ans:5,tol:0.05,wrong:[40,75,20,0],why:`15.28 ÷ 3.82 = 4 half-lives: 80.0 ÷ 16 = 5.00 ng.`,hint:'Not yet. Halve 80.0 ng once for each half-life.'},
  pick:{ans:'4',opts:[HL(4),HL(2),HL(15)],why:'15.28 ÷ 3.82 = 4 half-lives.',no:'Not quite. Divide the time by the half-life, with both in the same unit. For a fraction left, count how many times you halve to reach it.'},
  q:'Why does radon keep returning to a basement even though it decays in days?',opts:[['Radium in the soil keeps making more radon.',1,'Correct. Radium-226, half-life 1,600 years, decays to radon-222 all the time.'],['Radon’s half-life is far longer in soil than in air.',0,'A half-life does not depend on surroundings. The radon is resupplied.'],['The decayed radon turns back into radon later.',0,'Decay goes one way. The new radon comes from radium.']]}
 ]},
curve:{title:'Read the curve',sub:'Half-lives and amounts from decay curves',intro:'Four decay curves measured from four samples. Read each one carefully from the gridlines. Each curve belongs to one isotope in the choices; half-lives from the IAEA.',
 pickLabel:'Match the isotope',pickTeks:'Supports C.14(C)',pickQ:'Which isotope matches this curve?',
 next:'Next: Choose the isotope',
 cases:[
 {id:'v-1',obj:'11.3.3',ctx:'A sample from a lab',title:'Curve A',
  ev:curve(8.02,'days',40,5,'Decay curve A: percent left against time in days, from 100% at 0 days, 50% at about 8 days, 25% at about 16 days.'),
  num:{p:'What is the half-life, in days?'+slip(8,0.5,'50:readAxis|16:twoHalves'),unit:'days',ans:8,tol:0.5,wrong:[50,16],why:`The curve crosses 50% at about 8 days.`,hint:'Not yet. Find 50% on the left axis, go across to the curve, then down to the time.'},
  pick:{ans:'b',opts:[ISO('a','phosphorus-32, 14.3 days'),ISO('b','iodine-131, 8.02 days'),ISO('c','radon-222, 3.82 days')],why:'The curve falls to 50% at about 8 days: iodine-131, 8.02 days.',no:'Not quite. Read the time where the curve crosses 50%. That is the half-life; match it to the list.'},
  q:'Why is it easier to read the half-life at 50% than at 3%?',opts:[['The curve is steep there, so its crossing is sharp.',1,'Correct. Near the bottom the curve is nearly flat, and a small error in percent is a large error in time.'],['The half-life is only defined from 100% to 50%.',0,'Any halving works: 50% to 25% takes the same time. It is just easier to read where the curve is steep.'],['Below 10% the sample stops decaying altogether.',0,'It keeps decaying; the amount is just small and the curve flat.']]},
 {id:'v-2',obj:'11.3.3',ctx:'A bone-scan dose',title:'Curve B',
  ev:curve(6.01,'hours',30,6,'Decay curve B: percent left against time in hours, from 100% at 0, 50% at about 6 hours, 25% at about 12 hours.'),
  num:{p:'What percent is left at 18 hours?'+slip(12.5,1.5,'87.5:decayed|33.3:divN'),unit:'%',ans:12.5,tol:1.5,wrong:[87.5,33.3,50],why:`18 hours is 3 half-lives of 6 hours: 12.5%.`,hint:'Not yet. Find 18 hours on the time axis and go up to the curve.'},
  pick:{ans:'a',opts:[ISO('a','technetium-99m, 6.01 hours'),ISO('b','sodium-24, 15.0 hours'),ISO('c','fluorine-18, 110 minutes')],why:'Half is left at about 6 hours: technetium-99m, 6.01 hours.',no:'Not quite. Read the time where the curve crosses 50%. That is the half-life; match it to the list.'},
  q:'A scan is planned 3 hours after the dose is made. About what share is left?',opts:[['About 70%, between 100% and 50%.',1,'Correct. Half a half-life leaves (1/2)^0.5 ≈ 71%, which the curve shows.'],['Exactly 75%, halfway to 50%.',0,'The curve is not a straight line: after half a half-life, about 71% is left.'],['About 50%, since 3 hours is a half-life.',0,'The half-life here is about 6 hours, not 3.']]},
 {id:'v-3',obj:'11.3.3',ctx:'An industrial tracer',title:'Curve C',
  ev:curve(14.96,'hours',60,10,'Decay curve C: percent left against time in hours, from 100% at 0, 50% at about 15 hours, 25% at about 30 hours.'),
  num:{p:'At what time is 25% left, in hours?'+slip(30,1.5,'15:halfOnly|60:denomN'),unit:'hours',ans:30,tol:1.5,wrong:[15,60],why:`25% is two halvings: 2 × 15 = 30 hours.`,hint:'Not yet. Find 25% on the left axis, across to the curve, then down.'},
  pick:{ans:'c',opts:[ISO('a','molybdenum-99, 66 hours'),ISO('b','technetium-99m, 6.01 hours'),ISO('c','sodium-24, 15.0 hours')],why:'The curve reaches 50% at about 15 hours: sodium-24, 15.0 hours.',no:'Not quite. Read the time where the curve crosses 50%. That is the half-life; match it to the list.'},
  q:'Why is a short half-life useful for a tracer in a water pipe?',opts:[['Little radioactivity is left in the water days later.',1,'Correct. After 10 half-lives, about 6 days here, less than 0.1% is left.'],['It makes the tracer flow faster through the pipe.',0,'Half-life has nothing to do with how fast water flows.'],['It means the radiation cannot be detected outside.',0,'A tracer must be detected; the short half-life means it fades afterward.']]},
 {id:'v-4',obj:'11.3.3',ctx:'A hospital supply',title:'Curve D',
  ev:curve(65.92,'hours',300,50,'Decay curve D: percent left against time in hours, from 100% at 0, 50% at about 66 hours, 25% at about 132 hours.'),
  num:{p:'What percent is left at 132 hours?'+slip(25,1.5,'50:once|75:decayed'),unit:'%',ans:25,tol:1.5,wrong:[50,75,2],why:`132 hours is 2 half-lives of about 66 hours: 25%.`,hint:'Not yet. Find 132 hours on the time axis, up to the curve, then across.'},
  pick:{ans:'b',opts:[ISO('a','iodine-131, 8.02 days'),ISO('b','molybdenum-99, 66 hours'),ISO('c','cobalt-60, 5.27 years')],why:'The curve reaches 50% at about 66 hours: molybdenum-99.',no:'Not quite. Read the time where the curve crosses 50%. That is the half-life; match it to the list.'},
  q:'This isotope decays into technetium-99m. Why ship it instead of technetium-99m?',opts:[['It lasts days, and makes technetium-99m on site.',1,'Correct. Molybdenum-99 survives the trip, and technetium-99m is drawn from it at the hospital (WNA).'],['It gives better pictures than technetium-99m.',0,'The pictures are made with the technetium-99m. Molybdenum-99 is its long-lived source.'],['Technetium-99m cannot be made anywhere at all.',0,'It is made from molybdenum-99, at the hospital, as needed.']]}
 ]},
choose:{title:'Choose the isotope',sub:'Imaging and therapy',intro:'Four patients, four jobs. Choose the isotope that fits each job, then check how much of it is left when it matters. Uses from the World Nuclear Association and the National Cancer Institute; half-lives from the IAEA.',
 pickLabel:'Choose',pickTeks:'C.14(C)',pickQ:'Which isotope fits this job?',
 next:'Next: the Unit 11 case file',
 cases:[
 {id:'m-1',obj:'11.3.4',ctx:'A bone scan',title:'Finding a fracture',
  ev:`<p>A runner has pain in her foot that an X-ray image does not explain. The doctor orders a bone scan: a tracer that collects in growing bone, and a camera outside the body.</p>`,
  num:{p:'The isotope for this job has a half-life of 6.01 hours. What percent of a dose is left 24.04 hours after it is made?'+slip(6.25,0.1,'25:divN|93.75:decayed|50:once'),unit:'%',ans:6.25,tol:0.1,wrong:[25,93.75,50],why:`24.04 ÷ 6.01 = 4 half-lives: 100% ÷ 16 = 6.25%.`,hint:'Not yet. Count half-lives, then halve 100% that many times.'},
  pick:{ans:'b',opts:[ISO('a','iodine-131: beta particles'),ISO('b','technetium-99m: gamma rays'),ISO('c','radium-223: alpha particles')],why:'Its gamma rays leave the body and reach the camera, and with a 6-hour half-life little is left a day later.',no:'Not quite. A scan needs rays that leave the body and reach a camera. A treatment needs radiation that gives up its energy in the target, from an isotope that gets there.'},
  q:'Why does a bone scan use technetium-99m and not radium-223, which also goes to bone?',opts:[['Its gamma rays reach the camera; alpha particles stay in bone.',1,'Correct. A picture needs radiation that leaves the body.'],['Radium-223 cannot reach bone from the blood, so it would miss.',0,'Radium-223 does settle in bone; that is how it treats cancer there.'],['Technetium-99m gives off no radiation at all in the body.',0,'It gives off gamma rays: that is what the camera records.']]},
 {id:'m-2',obj:'11.3.4',ctx:'Thyroid cancer',title:'A treatment by mouth',
  ev:`<p>After surgery for thyroid cancer, some thyroid cells remain. The doctor wants a treatment the patient can swallow, which collects in those cells and destroys them.</p>`,
  num:{p:'The isotope for this job has a half-life of 8.02 days. What percent is left, by decay alone, after 16.04 days?'+slip(25,0.2,'50:once|75:decayed'),unit:'%',ans:25,tol:0.2,wrong:[50,75,12.5],why:`16.04 ÷ 8.02 = 2 half-lives: 25%.`,hint:'Not yet. 16.04 days is how many half-lives?'},
  pick:{ans:'c',opts:[ISO('a','technetium-99m: gamma rays'),ISO('b','fluorine-18: positrons'),ISO('c','iodine-131: beta particles')],why:'The thyroid collects iodine, and the beta particles of iodine-131 destroy the cells that hold it.',no:'Not quite. A scan needs rays that leave the body and reach a camera. A treatment needs radiation that gives up its energy in the target, from an isotope that gets there.'},
  q:'Why do family members keep some distance for a few days afterward?',opts:[['The patient’s body gives off radiation for a while.',1,'Correct. After a radioactive drug, the body "will give off radiation for a while" (NCI).'],['Iodine-131 can spread from person to person like an infection.',0,'Radiation is not an infection. The patient’s body is a source while the iodine-131 decays.'],['The thyroid cells it destroys release alpha particles into the air.',0,'Iodine-131 gives off beta particles and some gamma rays. Some gamma rays leave the body.']]},
 {id:'m-3',obj:'11.3.4',ctx:'Cancer in bone',title:'Prostate cancer that has spread',
  ev:`<p>A man’s prostate cancer has spread to his bones. The treatment should go to bone by itself and deliver its energy over a very short distance.</p>`,
  num:{p:'The isotope for this job has a half-life of 11.4 days. What percent is left after 34.2 days?'+slip(12.5,0.15,'50:once|87.5:decayed|33.3:divN'),unit:'%',ans:12.5,tol:0.15,wrong:[50,87.5,33.3],why:`34.2 ÷ 11.4 = 3 half-lives: 12.5%.`,hint:'Not yet. Count the half-lives first.'},
  pick:{ans:'a',opts:[ISO('a','radium-223: alpha particles'),ISO('b','cobalt-60: an outside beam'),ISO('c','fluorine-18: positrons')],why:'Radium is in the same group as calcium, so it settles in bone; its alpha particles stop within a tiny distance.',no:'Not quite. A scan needs rays that leave the body and reach a camera. A treatment needs radiation that gives up its energy in the target, from an isotope that gets there.'},
  q:'Why does radium go to bone?',opts:[['It is in calcium’s group, and the body treats it like calcium.',1,'Correct. Radium is in group 2 with calcium, so it behaves alike chemically.'],['Its alpha particles are attracted to the electric charge of bone.',0,'It is the radium atom, not its radiation, that the body carries to bone, as it does calcium.'],['Bone absorbs every radioactive element equally well, from any source.',0,'Iodine goes to the thyroid, not bone. Radium goes to bone because it acts like calcium.']]},
 {id:'m-4',obj:'11.3.4',ctx:'A tumor search',title:'Where is the tumor?',
  ev:`<p>A patient needs a scan that shows which tissues are using sugar fastest, as many cancers do. The tracer is a sugar-like molecule, FDG, carrying a radioisotope.</p>`,
  num:{p:'The isotope for this job has a half-life of 110 minutes. What percent is left after a 5.5-hour trip?'+slip(12.5,0.15,'96.6:units|50:once|87.5:decayed'),unit:'%',ans:12.5,tol:0.15,wrong:[96.6,50,87.5],why:`5.5 h = 330 min = 3 half-lives: 12.5%.`,hint:'Not yet. Change 5.5 hours to minutes first.'},
  pick:{ans:'c',opts:[ISO('a','cobalt-60: an outside beam'),ISO('b','iodine-125: seeds'),ISO('c','fluorine-18: positrons')],why:'FDG carries fluorine-18, and its positrons make gamma rays that the PET scanner detects.',no:'Not quite. A scan needs rays that leave the body and reach a camera. A treatment needs radiation that gives up its energy in the target, from an isotope that gets there.'},
  q:'Why must FDG be made close to the hospital?',opts:[['Its fluorine-18 has a half-life of under two hours.',1,'Correct. After a 5.5-hour trip only 12.5% would be left.'],['FDG is a sugar, so it spoils quickly in warm air.',0,'Spoiling is not the problem; decay is. The half-life of fluorine-18 is 110 minutes.'],['Fluorine-18 decays faster while it is being moved.',0,'Moving it does not change its decay. Its half-life, 110 minutes, is simply short.']]}
 ]}
};
})();
