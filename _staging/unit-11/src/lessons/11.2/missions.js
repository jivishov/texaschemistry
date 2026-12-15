/* Lesson 11.2 missions. Every case carries an objective ID. Data: EPA and NRC Radiation Basics (what stops alpha, beta and
   gamma radiation); OpenStax 21.3 (radiation in an electric field; the uranium-238 series); IAEA LiveChart (modes and
   half-lives: U-234 α 245,500 y, I-131 β− 8.02 d, Cs-137 β− 30.1 y, Tc-99m 6.01 h, Th-234 β− 24.1 d, Ra-226 α 1,600 y,
   Rn-222 α 3.82 d, Pb-210 β− 22.2 y, Bi-210 β− 5.01 d, Po-210 α 138 d, Th-232 α 1.40 × 10¹⁰ y). A num's wrong:[…] lists the
   values the usual wrong paths give; each lies outside the tolerance. A hidden .sslip in a prompt gives U2.nuc.missions() the
   slips it names. Pick buttons keep their order on the page, so the answer's place varies from case to case; decide options
   are shuffled, and kept close in length. */
(function(){
U2.nuc.missions();
const NB=' ',I=(A,Z,s)=>U2.nuc.isoHTML(A,String(Z).replace('-','−'),s);
const slip=(ans,tol,s)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${s}"></span>`;
const R={a:['a','Alpha: a helium-4 nucleus',''],b:['b','Beta: a fast electron',''],g:['g','Gamma: a high-energy photon','']};
const rays=(...k)=>k.map(x=>R[x]);

window.MISSIONS={order:['name','balance','chain'],noCaseTab:true,
name:{title:'Name the radiation',sub:'Charge, mass and what stops it',intro:'Four tests on four sources. Read what the detector shows, decide which radiation it is, and say what that means for working safely. What stops each kind follows the EPA and NRC.',
 pickLabel:'Identify',pickTeks:'C.14(A)',pickQ:'Which radiation is this?',
 next:'Next: Balance the equation',
 cases:[
 {id:'r-1',obj:'11.2.1',ctx:'A classroom detector',title:'Stopped by paper',
  ev:`<p>A detector held close to a sealed source clicks quickly. With one sheet of paper between them, the clicks drop to the slow background rate. Without the paper, but 30${NB}cm away, the clicks also drop to background.</p>`,
  num:{p:'How many protons does one particle of this radiation carry?'+slip(2,0,'4:nucleons'),unit:'protons',ans:2,tol:0,wrong:[4,0],why:`An alpha particle is a helium-4 nucleus: 2 protons and 2 neutrons.`,hint:'Not yet. An alpha particle is a helium-4 nucleus.'},
  pick:{ans:'a',opts:rays('a','b','g'),why:'Only alpha particles are stopped by a sheet of paper or a few inches of air.',no:'Not quite. Use what stops it and how it bends: paper stops alpha; thin metal stops beta; gamma passes both, and only alpha and beta bend near charged plates.'},
  q:'Why does 30 cm of air also stop the clicks?',opts:[['Alpha particles stop within a few inches of air.',1,'Correct. They are heavy and doubly charged, so they lose their energy quickly (NRC).'],['Air absorbs every kind of radiation within 30 cm.',0,'Beta particles travel a few feet in air, and gamma rays much farther.'],['The source stops decaying when it is moved away.',0,'Moving a source does not change how fast it decays. The radiation just does not reach the detector.']]},
 {id:'r-2',obj:'11.2.1',ctx:'A lab badge',title:'Through paper, not metal',
  ev:`<p>A worker’s badge has three windows over its film: open, paper, and a thin aluminum sheet. After a week the film is dark under the open and paper windows, but clear under the aluminum.</p>`,
  pick:{ans:'b',opts:rays('g','b','a'),why:'Beta particles pass through paper but are stopped by a thin sheet of metal.',no:'Not quite. Use what stops it and how it bends: paper stops alpha; thin metal stops beta; gamma passes both, and only alpha and beta bend near charged plates.'},
  q:'If the source gave off alpha particles instead, which windows would darken?',opts:[['Only the open window',1,'Correct. Paper stops alpha particles, and so does the aluminum.'],['The open and paper windows',0,'That is the beta pattern on this badge. Paper stops alpha particles.'],['All three windows',0,'That would take gamma rays, which pass thin aluminum.']]},
 {id:'r-3',obj:'11.2.1',ctx:'A hospital storeroom',title:'Through a metal door',
  ev:`<p>Behind a 1${NB}cm steel door the detector still clicks well above background. Behind 5${NB}cm of lead the rate is much lower, but still above background.</p>`,
  pick:{ans:'g',opts:rays('a','g','b'),why:'Only gamma rays get through a metal door; thick lead or concrete reduces them.',no:'Not quite. Use what stops it and how it bends: paper stops alpha; thin metal stops beta; gamma passes both, and only alpha and beta bend near charged plates.'},
  q:'What does the lead result tell the staff?',opts:[['Lead reduces gamma rays but does not stop every one.',1,'Correct. Several inches of lead or a few feet of concrete may be needed (EPA), and thicker shields let less through.'],['Lead has no effect on gamma rays, so they need concrete.',0,'The rate dropped a lot behind the lead. Lead is one of the best gamma shields.'],['The source is alpha, which lead slows but cannot stop.',0,'Paper stops alpha particles. Nothing that passes 1 cm of steel is alpha.']]},
 {id:'r-4',obj:'11.2.1',ctx:'A physics demonstration',title:'Bent toward the positive plate',
  ev:`<p>Radiation from a source passes between two charged plates. Its beam bends sharply toward the <b>positive</b> plate and spreads out into a fan.</p>`,
  num:{p:'What is the charge of one particle in this beam? Type it with its sign.',unit:'',ans:-1,tol:0,wrong:[1,2,0],why:`Pulled toward the positive plate, so negative: a beta particle, charge −1.`,hint:'Not yet. Opposite charges attract: it moves toward the positive plate.'},
  pick:{ans:'b',opts:rays('b','a','g'),why:'A negative particle is pulled toward the positive plate: beta, charge −1.',no:'Not quite. Use what stops it and how it bends: paper stops alpha; thin metal stops beta; gamma passes both, and only alpha and beta bend near charged plates.'},
  q:'Why does this beam bend so much more than an alpha beam?',opts:[['Each particle is very light, so it turns easily.',1,'Correct. A beta particle has about 1/1,836 of a proton’s mass; an alpha particle has about 4 u.'],['Each particle has a much larger charge than alpha.',0,'Its charge is −1; an alpha particle’s is +2. The difference is mass.'],['It is made of light, which bends in any field.',0,'Gamma rays are light, and they do not bend at all. This beam is charged.']]}
 ]},
balance:{title:'Balance the equation',sub:'Alpha, beta and gamma in nuclear equations',intro:'Four decays from mines, hospitals and reactors. For each, find the missing number, choose the daughter, and decide what the equation shows. Mass numbers and atomic numbers must each add to the same total on both sides.',
 pickLabel:'Choose the daughter',pickTeks:'C.14(A)',pickQ:'Which nuclide completes the equation?',
 next:'Next: Follow the chain',
 cases:[
 {id:'b-1',obj:'11.2.2',ctx:'Uranium ore',title:'Uranium-234',
  ev:`<p>Uranium ore holds a little uranium-234, made in the uranium-238 series. It decays by alpha emission, with a half-life of about 245,500 years (IAEA).</p><p class="u11eq">${I(234,92,'U')} → ? + ${I(4,2,'He')}</p>`,
  num:{p:'What is the mass number of the daughter?'+slip(230,0,'232:alphaA|238:alphaAdd|234:unchanged'),unit:'',ans:230,tol:0,wrong:[232,238,234],why:`234 − 4 = 230.`,hint:'Not yet. Subtract the alpha particle’s mass number.'},
  pick:{ans:'c',opts:[['a',I(230,92,'U'),''],['b',I(232,90,'Th'),''],['c',I(230,90,'Th'),'']],why:'Alpha decay: 234 − 4 = 230 and 92 − 2 = 90, so thorium-230.',no:'Not quite. The top numbers must add up to the same total on both sides, and so must the bottom numbers. Then name the element from its atomic number.'},
  q:'What makes the daughter a different element?',opts:[['It has 2 fewer protons than the uranium did.',1,'Correct. Z goes from 92 to 90: thorium.'],['It has 4 fewer nucleons than the uranium did.',0,'Fewer nucleons alone would make another isotope. The change of element comes from the protons.'],['It has gained the 2 electrons of the alpha particle.',0,'An alpha particle carries no electrons. The element changes because 2 protons leave.']]},
 {id:'b-2',obj:'11.2.3',ctx:'A thyroid treatment',title:'Iodine-131',
  ev:`<p>Iodine-131 decays by beta emission, with a half-life of 8.02 days (IAEA). The beta particles destroy the thyroid cells that take it up.</p><p class="u11eq">${I(131,53,'I')} → ? + ${I(0,-1,'e')}</p>`,
  num:{p:'What is the atomic number of the daughter?'+slip(54,0,'52:betaZ|53:unchanged'),unit:'',ans:54,tol:0,wrong:[52,53],why:`53 = ? + (−1), so ? = 54: xenon.`,hint:'Not yet. The beta particle’s bottom number is −1: 53 = ? + (−1).'},
  pick:{ans:'a',opts:[['a',I(131,54,'Xe'),''],['b',I(131,52,'Te'),''],['c',I(130,53,'I'),'']],why:'Beta decay keeps the mass number, 131, and raises the atomic number to 54: xenon-131.',no:'Not quite. The top numbers must add up to the same total on both sides, and so must the bottom numbers. Then name the element from its atomic number.'},
  q:'Why is the mass number still 131?',opts:[['A neutron became a proton; the nucleon count is unchanged.',1,'Correct. One neutron fewer and one proton more: still 131 nucleons.'],['The electron that leaves has a mass number of 1.',0,'An electron is not a nucleon: its mass number is 0.'],['Beta decay changes no part of the nucleus at all.',0,'It changes a neutron into a proton, and so the element.']]},
 {id:'b-3',obj:'11.2.3',ctx:'Spent reactor fuel',title:'Cesium-137',
  ev:`<p>Cesium-137, a product of fission in reactors, decays by beta emission with a half-life of 30.1 years (IAEA). Most of its decays leave the daughter with extra energy, which it gives off as a gamma ray.</p><p class="u11eq">${I(137,55,'Cs')} → ? + ${I(0,-1,'e')}</p>`,
  num:{p:'What is the atomic number of the daughter?'+slip(56,0,'54:betaZ|55:unchanged'),unit:'',ans:56,tol:0,wrong:[54,55],why:`55 = ? + (−1), so ? = 56: barium.`,hint:'Not yet. In beta decay Z goes up by 1.'},
  pick:{ans:'b',opts:[['a',I(137,54,'Xe'),''],['b',I(137,56,'Ba'),''],['c',I(133,53,'I'),'']],why:'The mass number stays 137 and the atomic number rises from 55 to 56: barium-137.',no:'Not quite. The top numbers must add up to the same total on both sides, and so must the bottom numbers. Then name the element from its atomic number.'},
  q:'What does the gamma ray that follows change?',opts:[['Only the energy of the barium nucleus',1,'Correct. A gamma ray has no mass number and no charge.'],['Barium back into cesium, one element back',0,'A gamma ray has no charge, so Z does not change.'],['The mass number of barium, down by 1',0,'A gamma ray has no mass number, so A does not change.']]},
 {id:'b-4',obj:'11.2.3',ctx:'A bone scan',title:'Technetium-99m',
  ev:`<p>Technetium-99m gives off its extra energy as a gamma ray; half of a sample does so in 6.01 hours (IAEA). A camera outside the body records the gamma rays.</p><p class="u11eq">${I('99m',43,'Tc')} → ? + γ</p>`,
  num:{p:'What is the mass number of the daughter?'+slip(99,0,'95:gammaChange|98:gammaChange'),unit:'',ans:99,tol:0,wrong:[95,98],why:`A gamma ray has mass number 0: 99 = ? + 0.`,hint:'Not yet. What is the mass number of a gamma ray?'},
  pick:{ans:'c',opts:[['a',I(99,44,'Ru'),''],['b',I(95,41,'Nb'),''],['c',I(99,43,'Tc'),'']],why:'A gamma ray carries no mass number and no charge: the nucleus stays technetium-99, with less energy.',no:'Not quite. The top numbers must add up to the same total on both sides, and so must the bottom numbers. Then name the element from its atomic number.'},
  q:'Why are gamma rays, not alpha or beta particles, used to make the image?',opts:[['They pass out of the body to reach the camera.',1,'Correct. Gamma rays can pass through the body (EPA); alpha and beta radiation would stop inside it.'],['They are the only radiation with any charge.',0,'Gamma rays have no charge. Their value here is that they get out of the body.'],['They change technetium into a stable element.',0,'Gamma emission leaves technetium as technetium.']]}
 ]},
chain:{title:'Follow the chain',sub:'Decay series, one step or many',intro:'Four pieces of natural decay series. Track each nucleus as it decays, count alpha and beta decays, and name what comes out at the end. Each alpha decay lowers A by 4 and Z by 2; each beta decay raises Z by 1.',
 pickLabel:'Choose the nuclide',pickTeks:'C.14(A)',pickQ:'Which nuclide is it?',
 next:'Next: the Unit 11 case file',
 cases:[
 {id:'c-1',obj:'11.2.4',ctx:'The second step',title:'Thorium-234',
  ev:`<p>Uranium-238’s first daughter, thorium-234 (Z${NB}=${NB}90), decays by beta emission with a half-life of 24.2 days (IAEA).</p>`,
  num:{p:'What is the atomic number of the next nuclide in the series?'+slip(91,0,'89:betaZ|90:unchanged|88:notAlpha'),unit:'',ans:91,tol:0,wrong:[89,90,88],why:`90 + 1 = 91: protactinium-234.`,hint:'Not yet. Beta decay raises Z by 1.'},
  pick:{ans:'b',opts:[['a',I(230,88,'Ra'),''],['b',I(234,91,'Pa'),''],['c',I(234,89,'Ac'),'']],why:'Beta decay: the mass number stays 234 and the atomic number rises from 90 to 91, protactinium-234.',no:'Not quite. Apply each decay in turn: alpha takes 4 from the mass number and 2 from the atomic number; beta keeps the mass number and adds 1 to the atomic number.'},
  q:'Uranium-238 lasts billions of years, but thorium-234 only weeks. What does that mean for ore?',opts:[['Thorium-234 is always present, made as fast as it decays.',1,'Correct. The long-lived parent keeps feeding each short-lived daughter in the series.'],['Thorium-234 has all decayed since the ore formed.',0,'It decays quickly, but uranium-238 keeps making more.'],['Uranium-238 must decay faster in ore than elsewhere.',0,'Surroundings barely change a decay rate. The parent simply keeps making thorium.']]},
 {id:'c-2',obj:'11.2.4',ctx:'Under a house',title:'Radium to polonium',
  ev:`<p>Radium-226 (Z${NB}=${NB}88) in soil decays by alpha emission to radon-222, which decays by alpha emission again (IAEA).</p>`,
  num:{p:'What is the mass number after both alpha decays?'+slip(218,0,'222:oneStep|230:alphaAdd|224:alphaA'),unit:'',ans:218,tol:0,wrong:[222,230,224],why:`226 − 4 − 4 = 218: polonium-218.`,hint:'Not yet. Each alpha decay removes 4.'},
  pick:{ans:'a',opts:[['a',I(218,84,'Po'),''],['b',I(218,86,'Rn'),''],['c',I(222,84,'Po'),'']],why:'Two alpha decays: 226 − 8 = 218 and 88 − 4 = 84, polonium-218.',no:'Not quite. Apply each decay in turn: alpha takes 4 from the mass number and 2 from the atomic number; beta keeps the mass number and adds 1 to the atomic number.'},
  q:'Why does radon reach a basement when radium stays in the soil?',opts:[['Radon is a gas, and it seeps up through the ground.',1,'Correct. Radium is a solid metal in rock; its daughter, radon, is a gas (NCI).'],['Radon is lighter than air, so it floats up.',0,'Radon is a heavy gas. It seeps up through cracks because it is a gas.'],['Alpha decay launches radon atoms out of the soil.',0,'The recoil is tiny. Radon moves because it is a gas.']]},
 {id:'c-3',obj:'11.2.4',ctx:'Thorium in granite',title:'Thorium-232 to lead-208',
  ev:`<p>Thorium-232, ${I(232,90,'Th')}, has a half-life of 1.40${NB}×${NB}10¹⁰ years (IAEA). Its series ends at lead-208, ${I(208,82,'Pb')}, after 6 alpha decays.</p>`,
  num:{p:'How many beta decays are in the series?'+slip(4,0,'8:zOnly|6:countSwap'),unit:'',ans:4,tol:0,wrong:[8,6,12],why:`6 alpha decays take Z from 90 to 78; 4 beta decays bring it to 82.`,hint:'Not yet. Find Z after the 6 alpha decays, then count up to 82.'},
  pick:{ans:'b',opts:[['a',I(206,82,'Pb'),''],['b',I(208,82,'Pb'),''],['c',I(207,82,'Pb'),'']],why:'Only alpha decays change the mass number: 232 − 6 × 4 = 208, and Z ends at 82: lead-208.',no:'Not quite. Apply each decay in turn: alpha takes 4 from the mass number and 2 from the atomic number; beta keeps the mass number and adds 1 to the atomic number.'},
  q:'Why must a series that ends at lead contain beta decays at all?',opts:[['Alpha decays alone leave too many neutrons for the band.',1,'Correct. Each alpha decay removes 2 protons and 2 neutrons, so neutrons per proton rise; six alone would give 78 protons and 130 neutrons. Four beta decays turn neutrons into protons, reaching lead-208.'],['Beta decays are needed to change the mass number.',0,'Beta decay leaves the mass number unchanged. It changes a neutron into a proton.'],['Every series alternates alpha and beta, one each.',0,'The uranium-238 series has 8 alpha and 6 beta decays in an uneven order.']]},
 {id:'c-4',obj:'11.2.4',ctx:'The end of the uranium series',title:'Lead-210',
  ev:`<p>Lead-210 (Z${NB}=${NB}82) decays by beta emission, its daughter by beta emission again, and that daughter by alpha emission (IAEA).</p>`,
  num:{p:'What is the mass number at the end of these three steps?'+slip(206,0,'210:unchanged'),unit:'',ans:206,tol:0,wrong:[210,202,198],why:`Beta decays keep A at 210; the alpha decay takes it to 206.`,hint:'Not yet. Only the alpha decay changes the mass number.'},
  pick:{ans:'c',opts:[['a',I(206,80,'Hg'),''],['b',I(210,84,'Po'),''],['c',I(206,82,'Pb'),'']],why:'Two beta decays take Z from 82 to 84; the alpha decay takes it back to 82 and A from 210 to 206: lead-206, stable.',no:'Not quite. Apply each decay in turn: alpha takes 4 from the mass number and 2 from the atomic number; beta keeps the mass number and adds 1 to the atomic number.'},
  q:'Why does the series stop here?',opts:[['Lead-206 is stable: it lies in the band.',1,'Correct. With 82 protons and 124 neutrons it does not decay.'],['Lead-206 has run out of alpha particles.',0,'A nucleus does not store alpha particles. Lead-206 is simply stable.'],['The series stops at any element in group 14.',0,'Lead-210 is lead too, and it decays. Stability depends on the nucleus.']]}
 ]}
};
})();
