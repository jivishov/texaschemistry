/* Lesson 11.2 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'11.2 Alpha, beta and gamma decay',
 weMsg:'Not yet. Add the mass numbers on each side, then the atomic numbers. Both sums must match.',
 ag:[["Gamma rays are a stream of tiny particles of matter.",0,"Disagree. A gamma ray is a photon of high-energy light: no mass and no charge (§11.2.1)."],
  ["A sheet of paper can stop alpha particles.",1,"Agree. Paper, the outer layer of skin or a few inches of air stop them (NRC). Inside the body they are dangerous (§11.2.1)."],
  ["After a nucleus emits an alpha particle, the atom is a different element.",1,"Agree. It loses 2 protons, so its atomic number drops by 2 (§11.2.2)."],
  ["In beta decay, one of the atom’s own electrons is thrown out of the atom.",0,"Disagree. The electron is made in the nucleus, as a neutron becomes a proton (§11.2.3)."],
  ["Uranium-238 decays straight into lead in a single step.",0,"Disagree. It takes 14 steps, 8 alpha and 6 beta decays, to reach lead-206 (§11.2.4)."]],
 init(){U2.nuc.reading();U2.U11.renderIso()}
};
