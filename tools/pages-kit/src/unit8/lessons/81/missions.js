/* Lesson 8.1 missions. Every case carries an objective ID. Masses add when a solute dissolves. Water: δ− on O, δ+ on each H.
   Na⁺ is hydrated by six water molecules, O 243 pm from the ion (Mähler and Persson 2012); Cl⁻ by about six, each pointing one
   H at it (Powell and others 1988). Shannon radii: Na⁺ 102, Ca²⁺ 100, Cl⁻ 181 pm. A num's wrong:[…] lists the values the usual
   wrong paths give (one part only, subtracting, adding the radius); each lies outside the tolerance. A hidden .sslip in a
   prompt gives U2.soln.missions() the slips it names. Pick buttons keep their order on the page, so the answer's place varies
   from case to case; decide options are shuffled, and kept close in length. */
(function(){
U2.soln.missions();
const NB=' ';
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
/* a free water molecule with its partial charges beside an ion: the student decides which end turns toward the ion */
const ionPic=(sym,r,col,aria)=>`<svg class="u81pic" viewBox="0 0 320 120" role="img" aria-label="${aria}">
 <circle cx="80" cy="60" r="${r}" style="fill:${col};stroke:var(--ink);stroke-width:1"/><text x="80" y="65" text-anchor="middle" style="font:700 15px var(--body);fill:#fff">${sym}</text>
 <g transform="translate(230 62)"><path d="M0 0 L-31 22 M0 0 L31 22" style="stroke:var(--muted);stroke-width:4"/>
  <circle cx="0" cy="0" r="17" style="fill:#e5484d;stroke:var(--ink);stroke-width:1"/><circle cx="-31" cy="22" r="10" style="fill:#f4f4f0;stroke:var(--ink);stroke-width:1"/><circle cx="31" cy="22" r="10" style="fill:#f4f4f0;stroke:var(--ink);stroke-width:1"/>
  <text x="0" y="5" text-anchor="middle" style="font:700 12px var(--body);fill:#fff">O</text><text x="-31" y="26" text-anchor="middle" style="font:700 10px var(--body);fill:#222">H</text><text x="31" y="26" text-anchor="middle" style="font:700 10px var(--body);fill:#222">H</text>
  <text x="0" y="-24" text-anchor="middle" style="font:700 13px var(--body);fill:var(--ink)">δ−</text><text x="-52" y="40" text-anchor="middle" style="font:700 13px var(--body);fill:var(--ink)">δ+</text><text x="52" y="40" text-anchor="middle" style="font:700 13px var(--body);fill:var(--ink)">δ+</text></g></svg>`;
const WHERE=[['w','Well in water',''],['h','Well in a nonpolar solvent such as hexane',''],['n','Well in neither: it barely dissolves','']];
const END=[['o','The O end (δ−)',''],['h','An H end (δ+)','']];

window.MISSIONS={order:['parts','sort','ions'],noCaseTab:true,
parts:{title:'Parts of a solution',sub:'Solute, solvent and the mass of the whole',intro:'Six everyday solutions. In each, find the solvent, the substance the others dissolve in, and the solutes dissolved in it. When a solute dissolves, its mass still counts: the masses of the parts add.',
 pickLabel:'Name the solvent',pickTeks:'C.11(A)',pickQ:'Which is the solvent?',
 next:'Next: Sort the substances',
 cases:[
 {id:'p-1',obj:'8.1.1',ctx:'A kitchen',title:'Brine for a turkey',
  ev:`<p>A cook stirs <b>60.0${NB}g</b> of table salt into <b>2,000.0${NB}g</b> of water until no crystals are left. The brine is clear and colorless.</p>`,
  num:{p:'What is the mass of the brine?'+slip(2060,0.5,'1940:subtract|60:solute|2000:solute'),unit:'g',ans:2060,tol:0.5,wrong:[1940,60,2000],why:`60.0${NB}g + 2,000.0${NB}g = 2,060.0${NB}g. The dissolved salt still has mass.`,hint:'Not yet. Add the mass of the salt to the mass of the water.'},
  pick:{ans:'a',opts:[['b','Salt',''],['a','Water',''],['c','The brine','']],why:'Water is the substance the salt dissolves in, and there is far more of it.',no:'Not quite. The solvent is the substance the others dissolve in, usually the one present in the larger amount.'},
  q:'The salt can no longer be seen. Where is it?',opts:[['Spread through the water as Na⁺ and Cl⁻ ions',1,'Correct. Each ion is surrounded by water molecules. The ions are too small to see, and they stay spread evenly through the brine.'],['Gone: it was destroyed, or it turned into water',0,'Evaporate the water and the 60.0 g of salt comes back. It was there all along.'],['Settled to the bottom as grains too small to see',0,'A solution does not settle. The salt is spread evenly through all of the water.']]},
 {id:'p-2',obj:'8.1.1',ctx:'A can of soda',title:'Bubbles in a soda',
  ev:`<p>A soda is water with dissolved sugar, flavorings and carbon dioxide. When the can is opened, bubbles of gas rise through the liquid.</p>`,
  pick:{ans:'a',opts:[['b','Carbon dioxide',''],['c','Sugar',''],['a','Water','']],why:'Water is the solvent. Sugar and carbon dioxide are solutes dissolved in it.',no:'Not quite. Find the substance that all the others are dissolved in.'},
  q:'What are the bubbles?',opts:[['Carbon dioxide, a solute, leaving the solution',1,'Correct. A gas can be a solute. Some of it leaves once the can is open.'],['Water boiling, as it does in a heated pot',0,'The soda is far below the boiling point of water, 100 °C.'],['Air that was trapped in the sugar crystals',0,'The gas dissolved in a soda is carbon dioxide, added under pressure when it was made.']]},
 {id:'p-3',obj:'8.1.1',ctx:'The air in a room',title:'A solution of gases',
  ev:`<p>Dry air is about <b>78%</b> nitrogen, <b>21%</b> oxygen and <b>0.9%</b> argon by volume, with traces of carbon dioxide and other gases. Its makeup is the same in every corner of the room.</p>`,
  pick:{ans:'a',opts:[['a','Nitrogen',''],['b','Oxygen',''],['c','Argon','']],why:'Nitrogen, about 78% of the air, is present in the largest amount.',no:'Not quite. The solvent is usually the substance present in the largest amount.'},
  q:'Why is air a solution?',opts:[['It is a mixture that is the same all the way through.',1,'Correct. A solution is a homogeneous mixture, whatever its state.'],['Its gases have reacted to form one compound.',0,'The gases keep their own properties, and their amounts can vary, so air is a mixture.'],['It holds some water vapor, and every solution contains water.',0,'Water is the solvent only in aqueous solutions. Dry air is a solution too.']]},
 {id:'p-4',obj:'8.1.4',ctx:'A pitcher',title:'Sweet tea',
  ev:`<p>A pitcher of sweet tea is made by stirring <b>150${NB}g</b> of sugar into <b>2,000${NB}g</b> of brewed tea until it dissolves.</p>`,
  num:{p:'What is the mass of the sweet tea?'+slip(2150,1,'1850:subtract|150:solute|2000:solute'),unit:'g',ans:2150,tol:1,wrong:[1850,150,2000],why:`150${NB}g + 2,000${NB}g = 2,150${NB}g.`,hint:'Not yet. Add the mass of the sugar to the mass of the tea.'},
  pick:{ans:'a',opts:[['b','Sugar',''],['c','The sweet tea',''],['a','Water','']],why:'Water, nearly all of the brewed tea, is the solvent. Sugar and the substances from the tea leaves are solutes.',no:'Not quite. Brewed tea is mostly water. What do the sugar and the flavor dissolve in?'},
  q:'A student says the sugar stops counting toward the mass once it dissolves. Which reply is correct?',opts:[['The sugar still counts: it is there as molecules among the water.',1,'Correct. Mass is conserved. Dissolving is a physical change: nothing is created or destroyed.'],['The student is right: once dissolved, the sugar has no mass.',0,'A balance under the pitcher reads 150 g more after the sugar goes in, dissolved or not.'],['The sugar counts only until it has been stirred in.',0,'Stirring makes the sugar dissolve faster. It does not change the mass.']]},
 {id:'p-5',obj:'8.1.1',ctx:'A door handle',title:'A solid solution',
  ev:`<p>A brass door handle is a solid solution of zinc in copper. A common kind of brass is about <b>70%</b> copper and <b>30%</b> zinc by mass.</p>`,
  pick:{ans:'a',opts:[['b','Zinc',''],['a','Copper',''],['c','Neither: a solid has no solvent','']],why:'Copper, about 70% of the brass, is the solvent, and zinc is dissolved in it.',no:'Not quite. A solid solution has a solvent too: the metal present in the larger amount.'},
  q:'How can brass be a solution when it is a solid?',opts:[['A solution is any homogeneous mixture: solid, liquid or gas.',1,'Correct. Brass is the same all the way through, so it is a solution.'],['It was a solution only while the two metals were melted together.',0,'The zinc stays spread evenly through the copper in the solid, so the solid is a solution.'],['Brass is not a solution: it is a compound of copper and zinc.',0,'The proportions of copper and zinc in brass can vary, so it is a mixture, not a compound.']]},
 {id:'p-6',obj:'8.1.1',ctx:'A kitchen shelf',title:'Vinegar',
  ev:`<p>Household vinegar is a solution of acetic acid in water, about <b>5%</b> acetic acid. Pure acetic acid is a liquid at room temperature.</p>`,
  pick:{ans:'a',opts:[['a','Water',''],['b','Acetic acid',''],['c','The vinegar','']],why:'Water is the solvent. Acetic acid, the smaller part, is the solute.',no:'Not quite. About 95% of vinegar is water. What is the acetic acid dissolved in?'},
  q:'Which statement does vinegar illustrate?',opts:[['A solute can be a solid, a liquid or a gas before it dissolves.',1,'Correct. Acetic acid starts as a liquid, carbon dioxide in a soda as a gas, salt as a solid.'],['Two liquids cannot form a solution; they always separate.',0,'Many liquids mix completely. Acetic acid and water do, and so do ethanol and water.'],['Vinegar is not aqueous, because its solute is a liquid.',0,'Aqueous means water is the solvent. The state of the solute does not matter.']]}
 ]},

sort:{title:'Sort the substances',sub:'Like dissolves like, and where it fails',intro:'Polar and ionic substances tend to dissolve in polar solvents such as water; nonpolar substances in nonpolar solvents such as hexane. For each substance, use its particles and the evidence to decide where it dissolves well. Safety: hexane is flammable and its vapor is harmful, and iodine stains and irritates: both are handled only by a teacher, in a fume hood.',
 pickLabel:'Use the evidence',pickTeks:'C.11(A)',pickQ:'Where does it dissolve well?',
 next:'Next: Water around ions',
 cases:[
 {id:'s-1',obj:'8.1.4',ctx:'Ionic',title:'Table salt',
  ev:`<p>Table salt, NaCl, is an ionic compound: a lattice of Na⁺ and Cl⁻ ions. At 20${NB}°C, 100${NB}g of water dissolves 35.9${NB}g of it.</p>`,
  pick:{ans:'w',opts:WHERE,why:'Salt is ionic, and the partial charges of water molecules attract its ions.',no:'Not quite. Which solvent has partial charges that can attract ions?'},
  q:'Why does salt not dissolve in hexane?',opts:[['Nonpolar hexane cannot attract the ions enough to pull them out.',1,'Correct. Hexane molecules have no partial charges, so nothing in hexane makes up for the strong attractions between the ions.'],['Hexane is denser than water, so the ions cannot sink into it.',0,'Hexane is less dense than water, and density does not decide what dissolves.'],['The ions are too large to fit in the spaces between hexane molecules.',0,'Size is not the reason. Hexane has no partial charges to attract the ions.']]},
 {id:'s-2',obj:'8.1.4',ctx:'Molecular and polar',title:'Table sugar',
  ev:`<p>Table sugar, sucrose, C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>, is a molecular compound. Each molecule has eight O–H groups.</p>`,
  pick:{ans:'w',opts:WHERE,why:'The O–H groups make sugar polar, and they form hydrogen bonds with water.',no:'Not quite. Sugar has many O–H groups. Which solvent can form hydrogen bonds with them?'},
  q:'What holds dissolved sugar molecules among the water molecules?',opts:[['Hydrogen bonds between the sugar’s O–H groups and water molecules',1,'Correct. Sugar is molecular, so it dissolves as whole molecules, and hydrogen bonds hold each one among the water molecules: about 204 g dissolves in 100 g of water at 20 °C.'],['Attractions between the ions that sugar forms in water',0,'Sugar forms no ions. Sugar water conducts about as poorly as plain water.'],['New covalent bonds joining each sugar molecule to water',0,'The sugar molecules stay whole and unchanged. Evaporate the water and the sugar is left.']]},
 {id:'s-3',obj:'8.1.4',ctx:'Nonpolar',title:'Cooking oil',
  ev:`<p>Cooking oil is made of large molecules built mostly from long chains of carbon and hydrogen atoms. Shaken with water, it separates again into a layer on top.</p>`,
  pick:{ans:'h',opts:WHERE,why:'Oil is nonpolar, and it mixes with hexane in any amount.',no:'Not quite. Its chains of carbon and hydrogen are nonpolar. Which solvent is like it?'},
  q:'Why does the oil form a separate layer on water?',opts:[['Water attracts itself far more than oil, and oil is less dense.',1,'Correct. The water molecules hold together and push the oil out, and the oil floats.'],['Oil is ionic, and its ions repel the water molecules.',0,'Oil is made of nonpolar molecules, with no ions.'],['The oil dissolves at first, then comes back out as a solid.',0,'The oil never dissolves. It stays a liquid in its own layer.']]},
 {id:'s-4',obj:'8.1.4',ctx:'Nonpolar, a teacher demonstration',title:'Iodine',
  ev:`<p>Iodine, I<sub>2</sub>, is a molecule of two identical atoms. In a fume hood, a teacher drops a few crystals into water and into hexane. The water turns pale brown; the hexane turns violet.</p>`,
  pick:{ans:'h',opts:WHERE,why:'Iodine is nonpolar, and it dissolves readily in hexane, a nonpolar solvent; in water only a little dissolves.',no:'Not quite. Two identical atoms share their electrons equally. Which solvent is like that?'},
  q:'The water turns only pale brown. What does that show?',opts:[['A little iodine dissolves: the rule says which solvent is better.',1,'Correct. The rule predicts which solvent is better, not that nothing dissolves. Iodine dissolves only slightly in water, and much more in hexane.'],['No iodine dissolves; the color is light reflected from the crystals.',0,'The liquid itself is colored, so some iodine has dissolved in it.'],['Iodine forms brown ions in water, so it is really ionic.',0,'Iodine dissolves as I₂ molecules. The rule says why so few of them do.']]},
 {id:'s-5',obj:'8.1.4',ctx:'Ionic, an exception',title:'Limestone',
  ev:`<p>Limestone is mostly calcium carbonate, CaCO<sub>3</sub>, an ionic compound of Ca²⁺ and CO<sub>3</sub>²⁻ ions. A chip of it left in pure water for a week looks unchanged: well under 0.01${NB}g dissolves in 100${NB}g of water.</p>`,
  pick:{ans:'n',opts:WHERE,why:'Calcium carbonate is ionic, so it does not dissolve in hexane, and it barely dissolves in water either.',no:'Not quite. Read the evidence: does the chip dissolve in water?'},
  q:'What does limestone show about "like dissolves like"?',opts:[['It is a rule of thumb: some ionic compounds barely dissolve.',1,'Correct. Many ionic compounds dissolve in water, but some barely do, and data decide. Lesson 8.5 gives the rules that predict which.'],['Calcium carbonate cannot be ionic, since it does not dissolve.',0,'It is ionic: Ca²⁺ and CO₃²⁻. Its ions simply hold each other more strongly than water can pull them apart.'],['Limestone must dissolve in hexane instead, since water fails.',0,'Hexane cannot dissolve ions at all. Limestone dissolves well in neither.']]}
 ]},

ions:{title:'Water around ions',sub:'Which end faces the ion',intro:'A water molecule has no overall charge, but its O end carries a partial negative charge, δ−, and each H end a partial positive charge, δ+. When an ion leaves a crystal, water molecules turn their oppositely charged end toward it and surround it: hydration.',
 pickLabel:'Interpret',pickTeks:'C.11(A)',pickQ:'Which end of each water molecule turns toward the ion?',
 next:'Next: Lesson 8.2, Electrolytes and nonelectrolytes. The 3D model in the reading (§8.1.3) shows Na⁺ and Cl⁻ leaving a crystal with their water.',
 cases:[
 {id:'i-1',obj:'8.1.3',ctx:'Salt dissolving',title:'A sodium ion',
  ev:`<p>A crystal of table salt dissolves. A sodium ion, Na⁺, leaves a corner of the crystal.</p>`+ionPic('Na⁺',26,'#9a5ae6','A sodium ion, Na⁺, beside a water molecule. The O atom carries δ−; each H atom carries δ+.'),
  pick:{ans:'o',opts:END,why:'The partly negative O end is attracted to the positive ion.',no:'Not quite. Opposite charges attract. Which end of water is partly negative?'},
  q:'Why does the O end of water face Na⁺?',opts:[['The O end is partly negative, so it attracts the positive ion.',1,'Correct. Six water molecules point their O atoms at each Na⁺ ion.'],['The O atom is the largest atom, so it reaches the ion first.',0,'Size does not decide it. The charges do.'],['The O atom shares a pair of electrons with Na⁺, a covalent bond.',0,'The water is held by attraction between charges, not a shared pair of electrons.']]},
 {id:'i-2',obj:'8.1.3',ctx:'Salt dissolving',title:'A chloride ion',
  ev:`<p>Next, a chloride ion, Cl⁻, leaves the crystal. It is the larger ion: its radius is 181${NB}pm, against 102${NB}pm for Na⁺.</p>`+ionPic('Cl⁻',46,'#2fb35a','A chloride ion, Cl⁻, drawn larger, beside a water molecule. The O atom carries δ−; each H atom carries δ+.'),
  pick:{ans:'h',opts:END,why:'A partly positive H end is attracted to the negative ion.',no:'Not quite. The O end is partly negative, so it would be repelled. Which end is partly positive?'},
  q:'Which statement about the water around Cl⁻ is accurate?',opts:[['About six water molecules each point one H atom at the ion.',1,'Correct. Each H is about 220 to 230 pm from the ion, and its O about 320 pm.'],['Both H atoms of every water molecule touch the ion.',0,'Measurements show one H of each molecule pointing at the ion, not both.'],['The water molecules face it with their O ends, as they do Na⁺.',0,'Water faces each ion with its oppositely charged end: H ends toward a negative ion.']]},
 {id:'i-3',obj:'8.1.3',ctx:'Hard water',title:'A calcium ion',
  ev:`<p>Water from the Edwards Aquifer is hard: it holds calcium ions, Ca²⁺, that groundwater has slowly dissolved from the aquifer’s limestone over thousands of years. A Ca²⁺ ion is nearly the same size as Na⁺ (100${NB}pm against 102${NB}pm) but carries twice the charge.</p>`+ionPic('Ca²⁺',25,'#c9a227','A calcium ion, Ca²⁺, beside a water molecule. The O atom carries δ−; each H atom carries δ+.'),
  pick:{ans:'o',opts:END,why:'Ca²⁺ is positive, so water turns its partly negative O end toward it, as for Na⁺.',no:'Not quite. Is the ion positive or negative? Then which end of water is attracted to it?'},
  q:'How would you expect water to hold a Ca²⁺ ion, compared with a Na⁺ ion of nearly the same size?',opts:[['More strongly, since a larger charge pulls harder on the O ends',1,'Correct. A 2+ ion pulls harder on the water around it than a 1+ ion of the same size.'],['Less strongly, because a calcium ion is heavier than a sodium ion',0,'Mass does not decide the attraction. Charge and size do.'],['With their H ends toward it, because the ion’s charge is larger',0,'The sign of the charge decides which end faces the ion. Ca²⁺ is positive, so the O end faces it.']]},
 {id:'i-4',obj:'8.1.3',ctx:'Measuring the model',title:'How close the water sits',
  ev:`<p>X-ray and neutron studies of salt water find <b>six</b> water molecules in the first layer around each Na⁺ ion, each O atom <b>243${NB}pm</b> from the center of the ion. The radius of Na⁺ is <b>102${NB}pm</b>.</p>`,
  num:{p:'How far is the center of each O atom from the edge of the ion?',unit:'pm',ans:141,tol:1,wrong:[345,243,102],why:`243${NB}pm − 102${NB}pm = 141${NB}pm.`,hint:'Not yet. Subtract the radius of the ion from the distance between the centers.'},
  pick:{q:`The radius of a water molecule is about 140${NB}pm. What does the 141${NB}pm show?`,ans:'t',opts:[['g','A gap about one water molecule wide lies between them',''],['t','Each water molecule touches the ion',''],['p','Each water molecule overlaps the ion by half its width','']],why:'The center of each O atom is one water radius from the edge of the ion, so the molecule just touches it. The 3D model is built from these numbers.',no:'Not quite. The 141 pm runs from the edge of the ion to the center of the O atom. How does it compare with the radius of the water molecule itself?'},
  q:'The 3D model shows six water molecules around one Na⁺ ion. What does it leave out?',opts:[['The further layers of water, and the constant motion of every molecule',1,'Correct. The model freezes one moment and shows only the first layer.'],['Nothing: a real Na⁺ ion has exactly six water molecules and no others nearby',0,'Six is the first layer. Many more water molecules surround it further out, all moving.'],['The ion’s charge, which water cancels completely',0,'The ion keeps its charge. Water weakens its pull on ions far away, but does not remove it.']]}
 ]}
};
})();
