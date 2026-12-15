/* Lesson 10.3 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'10.3 Calorimetry',
 weMsg:'Not yet. Heat lost by one part equals heat gained by the other. Use each part’s own mass, specific heat and ΔT.',
 ag:[["A cold pack works by releasing cold.",0,"Disagree. The dissolving solid absorbs heat from the water around it and then from your skin: q(process) > 0 (§10.3.3)."],
  ["When hot metal is dropped into cool water, the final temperature is halfway between the two.",0,"Disagree. 50.0 g of iron at 100.0 °C in 100.0 g of water at 22.0 °C ends at 26.0 °C, because water's heat capacity is far larger (§10.3.2)."],
  ["The mass in q = mcΔT for a solution is the mass of the water alone.",0,"Disagree. The solute is part of the solution: 50.0 g of water + 3.21 g of salt = 53.21 g (§10.3.3)."],
  ["Heat lost to the air makes a calorimeter's measured heat too large.",0,"Disagree. Heat that escapes is never counted, so the measured heat comes out too small (§10.3.4)."],
  ["If the water in a calorimeter gets colder, the process in it absorbed heat.",1,"Agree. The water lost heat, so the process gained it: q(process) = −q(water) > 0 (§10.3.3)."]],
 init(){U2.thermo.reading()}
};
