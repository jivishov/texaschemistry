/* Lesson 9.4 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'9.4 Strong and weak acids and bases',
 weMsg:'Not yet. Decide first: strong or weak? A strong acid gives [H₃O⁺] equal to its concentration; a weak one far less.',
 ag:[["A strong acid is the same as a concentrated acid.",0,"Disagree. Strong means it ionizes essentially completely; concentrated means much acid in each liter. 0.0010 M HCl is strong but dilute (§9.4.3)."],
  ["An acid with more H atoms in its formula is a stronger acid.",0,"Disagree. Phosphoric acid, H₃PO₄, has three H atoms and is weak; HCl has one and is strong (§9.4.1)."],
  ["At the same concentration, a strong acid has a lower pH than a weak acid.",1,"Agree. 0.10 M HCl has pH 1.00 and 0.10 M acetic acid about 2.9, because only about 1.3% of the acetic acid ionizes (§9.4.2)."],
  ["A weak acid always has a higher pH than a strong acid.",0,"Disagree. Concentration matters too: 1.0 M acetic acid, pH 2.37, is more acidic than 0.0010 M HCl, pH 3.00 (§9.4.3)."],
  ["A weak acid is safe to touch.",0,"Disagree. Weak describes how much ionizes, not danger. Even dilute acids irritate the eyes and skin: wear goggles and gloves (§9.4.3)."]],
 init(){U2.sci.reading();U2.U9.reading()}
};
