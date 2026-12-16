/* Lesson 8.6 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'8.6 Molarity and dilution',
 weMsg:'Not yet. Write down what is given and what is asked. Change grams to moles and milliliters to liters first; for a dilution, V₂ is the final volume of the solution.',
 ag:[["1.00 mol of a salt dissolved in 1.00 L of water makes a 1.00 M solution.",0,"Disagree. Molarity counts liters of solution. 1.000 mol of NaCl in 1.000 kg of water makes about 1.02 L of solution, so about 0.98 M (§8.6.2)."],
  ["In 0.25 M Na₂SO₄, the molarity of sodium ions is 0.25 M.",0,"Disagree. Each Na₂SO₄ gives two Na⁺, so [Na⁺] = 0.50 M (§8.6.3)."],
  ["Adding water to a solution leaves the moles of solute the same.",1,"Agree. Water adds no solute and removes none. The same moles spread through more volume, so the molarity falls (§8.6.4)."],
  ["In M₁V₁ = M₂V₂, V₂ is the volume of water added.",0,"Disagree. V₂ is the final volume of the whole diluted solution: 25.00 mL made up to 500.0 mL has V₂ = 500.0 mL (§8.6.4)."],
  ["When a concentrated acid is diluted, the order of mixing does not matter.",0,"Disagree. “Always dilute by adding acid to water and not water to acid” (University of Illinois Division of Research Safety, §8.6.4)."]],
 init(){U2.soln.reading()}
};
