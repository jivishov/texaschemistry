/* Lesson 10.2 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'10.2 Specific heat',
 weMsg:'Not yet. Find ΔT first, as final minus initial, then solve q = mcΔT for the quantity asked.',
 ag:[["The same heat raises every substance's temperature by the same amount.",0,"Disagree. 1,000 J warms 100 g of water by 2.39 °C but 100 g of copper by 26.0 °C. Each substance has its own specific heat (§10.2.1)."],
  ["A substance with a high specific heat is hotter.",0,"Disagree. Specific heat says how much energy each degree costs, not how hot something is (§10.2.1)."],
  ["A metal bench feels colder than a wooden one because the metal really is colder.",0,"Disagree. Both are at the air temperature. Metal carries heat away from your hand faster (§10.2.1)."],
  ["When an object cools, q for the object is negative.",1,"Agree. ΔT is negative when the temperature falls, so q = mcΔT is negative: the object released heat (§10.2.2)."],
  ["Water's specific heat alone explains why coastal nights are warmer than desert nights.",0,"Disagree. It is one reason. Dry air, clear skies, elevation and mixing in the Gulf matter too, and the normals cannot separate them (§10.2.4)."]],
 init(){U2.thermo.reading()}
};
