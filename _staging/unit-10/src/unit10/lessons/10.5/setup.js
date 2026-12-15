/* Lesson 10.5 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'10.5 Thermochemical equations',
 weMsg:'Not yet. ΔH belongs to the moles in the equation as written. Change grams to moles first, and check the coefficient and the sign.',
 ag:[["The ΔH of a thermochemical equation is the heat for one molecule.",0,"Disagree. The coefficients count moles: −890.8 kJ is for 1 mol of CH₄ with 2 mol of O₂ (§10.5.1)."],
  ["Doubling every coefficient in an equation leaves ΔH unchanged.",0,"Disagree. Twice the moles release twice the heat: 2CH₄ + 4O₂ → 2CO₂ + 4H₂O(l) has ΔH = −1,781.6 kJ (§10.5.2)."],
  ["Running a reaction in reverse keeps the sign of its ΔH.",0,"Disagree. Burning hydrogen releases 571.6 kJ per 2 mol; splitting the water back absorbs 571.6 kJ (§10.5.2)."],
  ["Whether the water formed is a liquid or a gas makes no difference to ΔH.",0,"Disagree. Per mole of H₂, forming liquid water releases 285.8 kJ and forming vapor 241.8 kJ (§10.5.1)."],
  ["The fuel that releases more heat per mole also releases more heat per gram.",0,"Disagree. Propane releases 2,219.2 kJ/mol but 50.3 kJ/g; methane 890.8 kJ/mol but 55.5 kJ/g (§10.5.4)."]],
 init(){U2.thermo.reading()}
};
