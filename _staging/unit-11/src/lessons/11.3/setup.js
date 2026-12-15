/* Lesson 11.3 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'11.3 Half-life, imaging and therapy',
 weMsg:'Not yet. Count the half-lives first (time ÷ half-life, same units), then halve once for each one.',
 ag:[["After two half-lives, a radioactive sample is all gone.",0,"Disagree. Each half-life halves what is left: after two, a quarter remains (§11.3.1)."],
  ["A larger sample of a radioactive isotope has a longer half-life.",0,"Disagree. A half-life is the same for any amount of the nuclide (§11.3.1)."],
  ["Heating a radioactive sample shortens its half-life a lot.",0,"Disagree. Heat, pressure and chemical form change a half-life very little, about 1% at most in the most sensitive case known (§11.3.1)."],
  ["Isotopes used for medical scans give off radiation that leaves the body.",1,"Agree. Imaging uses gamma rays, which reach a camera outside the body (§11.3.4)."],
  ["A CT scan puts radioactive material into the patient.",0,"Disagree. A CT scan uses X-rays from a machine. Nuclear medicine is different: it uses radioisotopes (§11.3.4)."]],
 init(){U2.nuc.reading();U2.U11.renderIso()}
};
