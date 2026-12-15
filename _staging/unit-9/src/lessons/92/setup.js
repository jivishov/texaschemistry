/* Lesson 9.2 reading setup: running head, anticipation guide, worked-example fallback message */
window.LESSON={
 ch:'9.2 Naming acids and bases',
 weMsg:'Not yet. Find the anion first, then match its ending: -ide, -ate or -ite.',
 ag:[["HCl is always called hydrochloric acid.",0,"Disagree. HCl(g) is hydrogen chloride. Only its solution in water, HCl(aq), is hydrochloric acid (§9.2.1)."],
  ["The prefix hydro- in an acid's name means that the acid contains oxygen.",0,"Disagree. Hydro- marks a binary acid: hydrogen and one other element, with no oxygen at all (§9.2.1)."],
  ["Sulfuric acid and sulfurous acid are the same acid.",0,"Disagree. Sulfuric acid, H₂SO₄, comes from sulfate. Sulfurous acid, H₂SO₃, comes from sulfite, which has one O fewer (§9.2.2)."],
  ["An oxyacid has one acidic H for each negative charge on its anion.",1,"Agree. The acidic H⁺ ions balance the anion's charge: phosphate, PO₄³⁻, gives H₃PO₄. Acetic acid, CH₃COOH, has four H atoms but only one acidic H, for acetate's 1− charge (§9.2.3)."],
  ["Ammonia, NH₃, should be named as a hydroxide.",0,"Disagree. Ammonia is a molecular base with no OH in its formula. It keeps the name ammonia, and its solution is written NH₃(aq) (§9.2.4)."]],
 init(){U2.sci.reading();U2.U9.reading()}
};
