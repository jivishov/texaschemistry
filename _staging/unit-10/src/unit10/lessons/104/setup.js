/* Lesson 10.4 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'10.4 Exothermic and endothermic processes',
 weMsg:'Not yet. Name the system first. A process that absorbs heat has a positive q and ΔH; one that releases heat, a negative one.',
 ag:[["A cold pack feels cold because it releases cold into your skin.",0,"Disagree. The dissolving solid is the system, and it absorbs heat from your skin: the process is endothermic (§10.4.1)."],
  ["The temperature of ice keeps rising while it melts on a hot plate.",0,"Disagree. The heating curve is flat at 0 °C while the ice melts: the energy separates the molecules instead of speeding them up (§10.4.2)."],
  ["Boiling is exothermic because it needs heat.",0,"Disagree. Boiling absorbs 40.67 kJ per mole of water, so it is endothermic. Condensing releases the same amount (§10.4.2)."],
  ["A reaction that releases heat needs no energy to get started.",0,"Disagree. A gas stove needs a spark: every reaction must climb its activation-energy hump first, whatever the sign of ΔH (§10.4.3)."],
  ["Breaking a chemical bond releases energy.",0,"Disagree. Breaking any bond absorbs energy. A reaction releases heat when the bonds it forms release more than the bonds it breaks absorb (§10.4.4)."]],
 init(){U2.thermo.reading()}
};
