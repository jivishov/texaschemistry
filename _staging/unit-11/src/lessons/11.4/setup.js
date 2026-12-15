/* Lesson 11.4 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'11.4 Fission, fusion and power',
 weMsg:'Not yet. Count every particle on both sides, the neutron that starts a fission included; for “how many times”, divide the larger by the smaller.',
 ag:[["Fission and fusion are two names for the same process.",0,"Disagree. Fission splits a heavy nucleus; fusion joins light nuclei (§11.4.1, §11.4.2)."],
  ["A nuclear power plant makes electricity from steam, like a coal plant.",1,"Agree. Fission heats water into steam, which turns a turbine and generator (§11.4.4)."],
  ["The Sun is a giant ball of burning gas, like a fire.",0,"Disagree. The Sun runs on fusion of hydrogen into helium; no fire could last 4.6 billion years (§11.4.2)."],
  ["Per kilogram, nuclear fuel releases millions of times more energy than gas or coal.",1,"Agree. Uranium-235 fission gives about 1.5 million times the energy of burning methane, per kilogram (§11.4.3)."],
  ["Solar cells contain nuclear reactions.",0,"Disagree. A solar cell turns light into electricity; the nuclear process is fusion in the Sun, which made the light (§11.4.4)."]],
 init(){U2.nuc.reading();U2.U11.renderIso()}
};
