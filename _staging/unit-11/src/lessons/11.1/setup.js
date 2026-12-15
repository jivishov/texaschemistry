/* Lesson 11.1 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'11.1 The nucleus and its stability',
 weMsg:'Not yet. Write down A and Z first. Neutrons = A − Z; the ratio is neutrons ÷ protons.',
 ag:[["When a radioactive atom decays, it is still the same element afterward.",0,"Disagree. A decay can change the number of protons. Iodine-131 becomes xenon-131 when a neutron in its nucleus turns into a proton (§11.1.1)."],
  ["Heating a radioactive sample makes its nuclei decay much faster.",0,"Disagree. Heating, cooling, squeezing or bonding the atom changes a decay rate very little, about 1% at most in the most sensitive case known (§11.1.1)."],
  ["Protons in a nucleus push each other apart.",1,"Agree. Like charges repel. The strong nuclear force, which attracts any two nucleons at very short range, holds the nucleus together anyway (§11.1.2)."],
  ["A stable nucleus always has equal numbers of protons and neutrons.",0,"Disagree. Light stable nuclei do, but heavier ones have more neutrons: lead-208 has 82 protons and 126 neutrons (§11.1.3)."],
  ["Every element has at least one stable isotope.",0,"Disagree. No element beyond lead has one, and neither do technetium and promethium (§11.1.4)."]],
 init(){U2.nuc.reading();U2.U11.renderIso()}
};
