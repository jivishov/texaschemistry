/* Lesson 10.1 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'10.1 Energy, heat and the four laws',
 weMsg:'Not yet. Write down what is given and what is asked. Energy is conserved: the parts must add up to the whole.',
 ag:[["Heat and temperature are two words for the same thing.",0,"Disagree. Temperature measures how hot something is and tracks the average kinetic energy of its particles. Heat is energy that moves because two temperatures differ (§10.1.1)."],
  ["An ice cube cools a drink by giving its cold to the drink.",0,"Disagree. Nothing called cold flows. Heat flows out of the warmer drink into the ice (§10.1.1)."],
  ["A thermometer reads its own temperature.",1,"Agree. Once its reading holds steady it is in thermal equilibrium with what it touches, so it reads that temperature too (§10.1.2)."],
  ["A car engine uses up most of the energy in its fuel.",0,"Disagree. Energy is never used up. Most of the fuel's energy ends as thermal energy in the engine, the exhaust and the air (§10.1.3)."],
  ["With good enough equipment, matter could be cooled to exactly 0 K.",0,"Disagree. Absolute zero can be approached ever more closely, but no method of cooling reaches it (§10.1.4)."]],
 init(){U2.thermo.reading()}
};
