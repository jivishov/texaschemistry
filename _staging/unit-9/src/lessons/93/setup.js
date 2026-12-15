/* Lesson 9.3 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'9.3 pH and the hydrogen-ion concentration',
 weMsg:'Not yet. Write down what is given and what is asked. pH = −log[H₃O⁺], and [H₃O⁺] = 10 to the −pH.',
 ag:[["A basic solution contains no H₃O⁺ ions at all.",0,"Disagree. Every water solution has both ions, because [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C. A basic solution simply has less H₃O⁺ than OH⁻ (§9.3.1)."],
  ["Pure water has a pH of 7.00 at every temperature.",0,"Disagree. Pure water is always neutral, but Kw grows as water warms: at 80 °C neutral water has a pH of about 6.31. pH 7.00 is neutral at 25 °C (§9.3.1)."],
  ["A lower pH means a higher concentration of H₃O⁺.",1,"Agree. pH = −log[H₃O⁺]; because of the minus sign, more H₃O⁺ gives a lower pH (§9.3.2)."],
  ["The pH scale cannot go below 0 or above 14.",0,"Disagree. 1.0 M HCl calculates to pH 0.00, and a more concentrated acid calculates to below 0. Most solutions do fall between 0 and 14 (§9.3.2)."],
  ["A solution at pH 4 is twice as acidic as one at pH 8.",0,"Disagree. The pH values differ by 4 units, so the pH 4 solution has 10⁴ = 10,000 times the [H₃O⁺] (§9.3.3)."]],
 init(){U2.sci.reading();U2.U9.reading()}
};
