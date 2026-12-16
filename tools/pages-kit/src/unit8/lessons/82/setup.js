/* Lesson 8.2 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'8.2 Electrolytes and nonelectrolytes',
 weMsg:'Not yet. Write down what is given and what is asked. Put readings in one unit; use the subscripts to count ions.',
 ag:[["Pure water is a good conductor of electricity.",0,"Disagree. Pure water barely conducts: about 0.055 µS/cm, calculated from its own few ions. Tap and river water conduct because of the ions dissolved in them (§8.2.2)."],
  ["Every substance that dissolves in water forms ions.",0,"Disagree. Sugar and ethanol dissolve as whole molecules. Their solutions read about the same as the water they were made with (§8.2.1)."],
  ["In salt water, electrons flow through the water from one electrode to the other.",0,"Disagree. In a solution the ions carry the charge: with a steady voltage, cations drift toward the negative electrode and anions toward the positive one (§8.2.2)."],
  ["One formula unit of CaCl₂ gives three ions in water.",1,"Agree. CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq): one calcium ion and two chloride ions (§8.2.3)."],
  ["A solution of a strong electrolyte always conducts better than a solution of a weak one.",0,"Disagree. Concentration matters too. At 20 °C, 0.010 M potassium chloride, a strong electrolyte, reads 1.28 mS/cm, while 10% acetic acid, a weak one about 170 times as concentrated in moles per liter, reads 1.5 (§8.2.4)."]],
 init(){U2.soln.reading()}
};
