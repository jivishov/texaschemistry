/* Lesson 8.3 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'8.3 Saturation and solubility curves',
 weMsg:'Not yet. Write down what is given and what is asked. Read the curve from the right axis, and scale to 100 g of water before comparing.',
 ag:[["In a saturated solution, dissolving has stopped.",0,"Disagree. Particles keep leaving the solid and joining it, at equal rates, so the amounts stay the same (§8.3.1)."],
  ["Every solid dissolves better in hot water than in cold water.",0,"Disagree. Sodium sulfate dissolves less at 100 °C (42.7 g per 100 g of water) than at 35 °C (49.4 g), and cerium(III) sulfate falls from 21.0 g at 0 °C to 3.6 g at 65 °C. Even sodium chloride rises only slightly, from 35.6 to 39.0 g (§8.3.2)."],
  ["A supersaturated solution is a saturated solution with extra solid at the bottom.",0,"Disagree. A supersaturated solution holds more than its solubility with no solid at all; a seed crystal or a jolt makes the extra crystallize (§8.3.1, §8.3.3)."],
  ["Cooling a hot saturated solution of potassium nitrate can make crystals form.",1,"Agree. 100 g of water saturated at 60 °C holds 109.2 g; at 20 °C it holds 31.9 g, so 77.3 g can crystallize (§8.3.2)."],
  ["Warm water holds more dissolved oxygen than cold water.",0,"Disagree. At sea-level pressure, fresh water holds 14.62 mg/L at 0 °C but only 7.56 mg/L at 30 °C (§8.3.4)."]],
 init(){U2.soln.reading()}
};
