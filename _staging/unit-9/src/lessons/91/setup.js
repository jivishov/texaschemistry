/* Lesson 9.1 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'9.1 What makes an acid or a base',
 weMsg:'Not yet. Write down what is given and what is asked. Follow the H⁺: the acid loses one, the base gains one.',
 ag:[["Acidic solutions turn blue litmus paper red.",1,"Agree. Litmus is an indicator: acids turn blue litmus red, and bases turn red litmus blue (§9.1.1)."],
  ["In water, an H⁺ ion travels alone, as a bare proton.",0,"Disagree. In water, an H⁺ ion does not stay bare: it bonds to a water molecule as the hydronium ion, H₃O⁺. H⁺(aq) is shorthand for it (§9.1.2)."],
  ["A base must have hydroxide, OH, in its formula.",0,"Disagree. Ammonia, NH₃, has no OH, yet it is a base: it takes an H⁺ from water, and that leaves OH⁻ ions behind (§9.1.3)."],
  ["An acid-base reaction can happen without any water.",1,"Agree. Hydrogen chloride gas passes an H⁺ to ammonia gas and forms solid ammonium chloride. The Brønsted-Lowry definition covers it; the Arrhenius definition does not (§9.1.3)."],
  ["Water can act as an acid in one reaction and as a base in another.",1,"Agree. Water takes an H⁺ from HF and gives an H⁺ to NH₃. A substance that can do both is amphiprotic (§9.1.4)."]],
 init(){U2.sci.reading();U2.U9.reading()}
};
