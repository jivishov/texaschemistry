# Unit 9 fact-check: acids and bases (TEKS C.12(A) to (E))

Checked 2026-12-15. Every source below was downloaded with curl and read as text (pdftotext for PDFs), except where a
section says NOT OPENED. Quotes are short and verbatim. Numbers marked "calculated" were computed for this course from the
constants given here; `src/common.js` holds them and `tests/unit9.test.js` recomputes them.

Access notes: texreg.sos.state.tx.us does not resolve from this session, so the TEKS were read on Cornell LII.
www.usgs.gov was not tried (Unit 8 found it blocks scripts). The Texas pool rule (25 TAC §265.204) is repealed and is
not used.

Rule carried from Unit 8: every number on a page traces to a line in this file. Do not use anything marked UNCONFIRMED.

---

## 1. The standard

**Verdict: confirmed (verbatim).** 19 TAC §112.43(c)(12), Chemistry, adopted 2021 (Texas Register 46(17), eff. 4/28/2021).
Source: https://www.law.cornell.edu/regulations/texas/19-Tex-Admin-Code-SS-112-43

> "(12) Science concepts. The student understands and applies various rules regarding acids and bases. The student is
> expected to: (A) name and write the chemical formulas for acids and bases using IUPAC nomenclature rules; (B) define
> acids and bases and distinguish between Arrhenius and Bronsted-Lowry definitions; (C) differentiate between strong and
> weak acids and bases; (D) predict products in acid-base reactions that form water; and (E) define pH and calculate the pH
> of a solution using the hydrogen ion concentration."

Scope notes drawn from the wording:
- (E) asks for pH from the hydrogen-ion concentration. pOH and Kw are not named. Kw is still needed to explain why a basic
  solution has a low [H3O+]; the unit teaches it as a fact at 25 °C and keeps pOH in an Honors box.
- (D) asks for products of reactions "that form water": acid + hydroxide gives a salt and water; acid + carbonate gives a
  salt, water and carbon dioxide. Acid + ammonia gives a salt and no water: a contrast case only.
- Titration is not named in C.12. It is the standard laboratory use of (D) and the course map lists it, so it appears in
  Lesson 9.5 as an investigation (SEP 1, 2).
- (A) says "IUPAC nomenclature rules". Checked in review against IUPAC, Nomenclature of Inorganic Chemistry,
  Recommendations 2005 (the Red Book), https://iupac.org/wp-content/uploads/2016/07/Red_Book_2005.pdf. Verdict: confirmed
  for oxyacids, with a caveat for binary acids.
  > IR-8.1: "the use of the word 'acid' in any new name in inorganic nomenclature is discouraged. However, a number of the
  > existing 'acid' names are so commonly used (sulfuric acid, perchloric acid, etc.) that it would be unrealistic to
  > suggest replacing them altogether by systematic alternatives."
  > Table IR-8.1, "Acceptable common names and systematic (additive) names for oxoacid and related structures", lists
  > carbonic, nitric, nitrous, phosphoric, sulfuric ("H2SO4 = [SO2(OH)2] sulfuric acid dihydroxidodioxidosulfur"),
  > sulfurous, perchloric, chloric, chlorous and hypochlorous acid.
  > IR-8.1: "names which do not denote compounds of a definite composition, such as hydrochloric acid ... are outside the
  > scope of the systematic nomenclature presented here. However, the chemical systems involved can always be discussed
  > using systematic names such as hydrogen chloride".
  > IR-1.5 and IR-5: prefix names are acceptable for binary compounds: "iron dichloride for the substance FeCl2";
  > "HgCl2 mercury dichloride, or mercury(II) chloride". Unit 4 (4.2) already says IUPAC accepts "calcium dichloride".
  Pages (9.2 key box) say this: oxyacid names are IUPAC-acceptable; hydrochloric acid names a solution, and IUPAC names
  the compound hydrogen chloride; copper dihydroxide is acceptable, the course uses the Stock name.

## 2. Definitions: Arrhenius, Brønsted-Lowry, conjugate pairs, water

**Verdict: confirmed.** OpenStax Chemistry 2e, §14.1 Brønsted-Lowry Acids and Bases (2019).
https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases

> "...in 1884 when Svante Arrhenius defined an acid as a compound that dissolves in water to yield hydrogen cations (now
> recognized to be hydronium ions) and a base as a compound that dissolves in water to yield hydroxide anions."

> "A compound that donates a proton to another compound is called a Brønsted-Lowry acid, and a compound that accepts a
> proton is called a Brønsted-Lowry base."

> "When an acid donates H+, the species that remains is called the conjugate base of the acid ... Likewise, when a base
> accepts H+, it is converted to its conjugate acid."

> "Species capable of either donating or accepting protons are called amphiprotic"

> "at 25 °C, approximately two out of every billion water molecules are ionized." ... "at 25 °C, Kw has a value of
> 1.0 × 10−14." ... "at 100 °C, the value for Kw is about 5.6 × 10−13"

> History: "In the eighteenth century, it was recognized that acids have a sour taste, react with limestone to liberate a
> gaseous substance (now known to be CO2), and interact with alkalis to form neutral substances."
> Pages state the sour taste only as history. Nothing is tasted.

Worked numbers (OpenStax Examples 14.1, 14.2): pure water [H3O+] = [OH−] = 1.0 × 10⁻⁷ M at 25 °C; an acid solution with
[H3O+] = 2.0 × 10⁻⁶ M has [OH−] = 5.0 × 10⁻⁹ M.

Course consistency (checked in the published pages):
- Unit 6 glossary: "acid" = "A substance that gives hydrogen ions, H⁺, to another substance in a reaction."; "base" = "A
  substance that accepts hydrogen ions, H⁺, from an acid. Many bases, such as sodium hydroxide, give hydroxide ions, OH⁻,
  in water."; "acid-base reaction" and "salt" also exist. Unit 9 reuses these word for word and adds the Arrhenius and
  Brønsted-Lowry terms as new entries.
- Unit 6 blueprint: an acid-base reaction is recognized as "H⁺ passes from an acid to a base".
- Unit 8 (8.2, branch claude/cool-dijkstra-7gok8j): HCl ionizes, HCl(g) + H2O(l) → H3O⁺(aq) + Cl⁻(aq); acetic acid is a
  weak electrolyte, about 1.3% ionized at 0.10 M; "ionization" vs "dissociation" glossary entries. Unit 9 must agree.

## 3. pH

**Verdict: confirmed.** OpenStax §14.2 pH and pOH. https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh

> "pH=−log[H3O+]" and "[H3O+]=10−pH"

> "A solution is neutral if it contains equal concentrations of hydronium and hydroxide ions; acidic if it contains a
> greater concentration of hydronium ions than hydroxide ions; and basic if it contains a lesser concentration..."

> Significant figures: "When taking the log of a value, keep as many decimal places in the result as there are
> significant figures in the value."

> Temperature: neutral pH at 80 °C is 6.31; "Unless otherwise noted, references to pH values are presumed to be those at
> 25 °C". Pages state 25 °C for every pH.

> pH meters: "A research-grade pH meter ... accuracy of ± 0.002 pH units"; "A portable pH meter has lower resolution
> (0.01 pH units), lower accuracy (± 0.2 pH units)". Prices in the same sentence are not used.

Worked values from OpenStax used on pages:
- Stomach acid example: [H3O+] = 1.2 × 10⁻³ M gives pH 2.92 (Example 14.4).
- Air-saturated water: [H3O+] = 2.0 × 10⁻⁶ M from dissolved CO2, pH 5.70 (Check Your Learning, 14.4).
- Vinegar: [H3O+] ≈ 4 × 10⁻³ M, pH 2.4 (Check Your Learning, 14.6).
- Blood pH 7.3 gives [H3O+] = 5 × 10⁻⁸ M (Example 14.5). Pages use MedlinePlus for the normal range instead (§8).
- Figure 14.2 marks "1 M HCl" at pH 0, gastric juices about 1.5, lime juice about 2, coffee just past 5, milk of magnesia
  just past 10.5, household ammonia just before 12 (read from the figure's alt text: approximate positions, not data).
  Pages may say "about" for these and must label them as approximate.
- Rain: "Normal rainwater has a pH between 5 and 6 due to the presence of dissolved CO2"; "Acid rain is rainwater that has
  a pH of less than 5".

## 4. Strong and weak acids and bases

**Verdict: confirmed.** OpenStax §14.3. https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases

> "If the ionization reaction is essentially complete, the acid or base is termed strong; if relatively little ionization
> occurs, the acid or base is weak."

> Figure 14.6 table (alt text): "6 Strong Acids": HClO4 perchloric acid, HCl hydrochloric acid, HBr hydrobromic acid,
> HI hydroiodic acid, HNO3 nitric acid, H2SO4 sulfuric acid. "6 Strong Bases": LiOH, NaOH, KOH, Ca(OH)2, Sr(OH)2, Ba(OH)2.

> "Unlike the Ka value, the percent ionization of a weak acid varies with the initial concentration of acid, typically
> decreasing as concentration increases."

> 0.100 M acetic acid: "percent ionization = 1.3%" with Ka = 1.8 × 10⁻⁵ (Check Your Learning). A second example gives
> 0.10 M acetic acid "with a pH of 2.89" and 1.3% ionized.

> Leveling: "the sole acid species present in an aqueous solution of any strong acid is H3O+(aq)".

> "there are many more weak acids and bases than strong ones."

Sulfuric acid: only its first ionization is complete. CRC (below) gives pKa 1.99 for the second step (HSO4⁻), so HSO4⁻ is
a weak acid. Pages treat H2SO4 as strong in its first step only and avoid pH arithmetic with it.

Ionization constants (CRC Handbook, "Dissociation Constants of Inorganic Acids and Bases" and "... of Organic Acids and
Bases", 25 °C, as reproduced by Colorado State University):
https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/dissociation%20constants%20of%20inorganic%20acids%20and%20bases.pdf
https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/dissociation%20constants%20of%20organic%20acids%20and%20bases.pdf

| Acid (25 °C) | pKa (CRC) | Ka | Used as |
|---|---|---|---|
| Acetic acid | 4.756 | 1.75 × 10⁻⁵ | pages use OpenStax's 1.8 × 10⁻⁵ (same to 2 s.f.) |
| Hydrofluoric acid | 3.20 | 6.3 × 10⁻⁴ | weak acid example |
| Nitrous acid | 3.25 | 5.6 × 10⁻⁴ | 9.4 missions s-1, m-2 and 9.5 n-2: 0.10 M, [H₃O⁺] 7.2 × 10⁻³ M, pH 2.14 (calculated) |
| Carbonic acid, step 1 | 6.35 | 4.5 × 10⁻⁷ | rain, soda water (qualitative) |
| Phosphoric acid, step 1 | 2.16 | 6.9 × 10⁻³ | 9.4 mission s-3: 0.10 M, [H₃O⁺] 2.3 × 10⁻² M, pH 1.64 (calculated) |
| Sulfuric acid, step 2 | 1.99 | 1.0 × 10⁻² | the note on H2SO4 above |
| Formic acid | 3.75 | 1.8 × 10⁻⁴ | not used |
| Ammonium ion (for NH3) | 9.25 | Kb = 1.8 × 10⁻⁵ | weak base example (OpenStax also gives 1.8 × 10⁻⁵) |
| Water | 13.995 | | Kw = 1.01 × 10⁻¹⁴ in CRC; pages use OpenStax's 1.0 × 10⁻¹⁴ |

Calculated for this course with Ka = 1.8 × 10⁻⁵ (exact quadratic, 25 °C, water's own ions ignored):

| Acetic acid | [H3O+] | pH | % ionized |
|---|---|---|---|
| 1.0 M | 4.2 × 10⁻³ M | 2.37 | 0.42% |
| 0.10 M | 1.33 × 10⁻³ M | 2.88 | 1.3% |
| 0.010 M | 4.15 × 10⁻⁴ M | 3.38 | 4.2% |
| 0.0010 M | 1.25 × 10⁻⁴ M | 3.90 | 13% |

OpenStax prints 2.87 (14.7, by the x << C shortcut) and 2.89 (a given pH) for 0.10 M; the exact value is 2.875. Pages say
"about 2.9" in running text and 2.88 in the calculated table, and note that OpenStax gives 2.87.

HF (Ka 6.3 × 10⁻⁴): 0.10 M, pH 2.12, 7.6% ionized. NH3 (Kb 1.8 × 10⁻⁵): 0.10 M, [OH−] 1.33 × 10⁻³ M, pH 11.12, 1.3%.
Strong acid, complete ionization: 0.10 M HCl pH 1.00; 0.010 M 2.00; 0.0010 M 3.00. Strong base: 0.10 M NaOH, [OH−] = 0.10 M,
[H3O+] = 1.0 × 10⁻¹³ M, pH 13.00.

Key contrast (calculated): 1.0 M acetic acid, pH 2.37, is more acidic than 0.0010 M HCl, pH 3.00. A weak acid can give
the lower pH when it is concentrated enough.

Activity caveat: these are concentration-based values. A real meter in 0.10 M HCl reads a little above 1.00 because ions
do not behave ideally at that concentration. Pages call these pH values "calculated" and do not quote meter readings for
them. (No source opened for a measured value: UNCONFIRMED, not used.)

Dilution of a strong acid (Honors, calculated with water's own ions, [H3O+] = C/2 + √(C²/4 + Kw)): C = 1.0 × 10⁻⁶ M,
pH 6.00; 1.0 × 10⁻⁷ M, pH 6.79; 1.0 × 10⁻⁸ M, pH 6.98. Diluting an acid never makes it basic. Real water open to air already
sits near pH 5.7 (§3), so a real dilution series levels off there first.

Conductivity evidence reused from Unit 8 (8.2 research note r82, CRC): 0.100 M HCl 39.1 mS/cm at 25 °C; at 20 °C, 0.5% by
mass HCl (about 0.14 M) 45.1 mS/cm and 0.5% acetic acid (about 0.083 M) 0.3 mS/cm. Units 8 and 9 must quote these the same way.
Also from the same CRC row, as Unit 8's r82 records it: 5% acetic acid (about 0.83 M) 1.2 mS/cm at 20 °C (9.4 mission q-1:
45.1 ÷ 1.2 = 37.6).

## 5. Indicators and titration

**Indicator ranges. Verdict: confirmed.** CRC Handbook, "Acid-Base Indicators" (A. K. Covington), as reproduced by
Colorado State University. https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/acid-base%20indicators.pdf

| Indicator | pH range | Color change |
|---|---|---|
| Methyl orange | 3.2-4.4 | red to yellow |
| Methyl red | 4.8-6.0 | red to yellow |
| Bromothymol blue | 6.0-7.6 | yellow to blue |
| Phenolphthalein | 8.2-10.0 | colorless to pink |

OpenStax §14.7 states phenolphthalein is colorless below pH 8.3 and "red or pink" above, and its figure bars differ a
little from CRC. Pages use the CRC ranges and say "about".
Litmus: OpenStax §14.7 says litmus changes color in the steep part of a strong acid titration; the figure shows its range
as roughly 4.6 to 8. Pages say only "red in acidic solutions, blue in basic ones" with no numbers.

**Titration. Verdict: confirmed.** OpenStax §14.7. https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations
- 25.00 mL of 0.100 M HCl titrated with 0.100 M NaOH: pH 1.00 at 0 mL; 7.00 at 25.00 mL (equivalence); 12.30 at 37.50 mL.
  Table 14.2: 24.9 mL, 3.70; 25.1 mL, 10.30 (a jump of 6.6 pH units across 0.2 mL).
- 25.00 mL of 0.100 M acetic acid: pH 2.87 at 0 mL; 4.74 at 12.50 mL (half-way, pH = pKa); 8.72 at equivalence; 12.30 at
  37.50 mL.
- "only phenolphthalein is suitable for use in the weak acid titration" (of the three shown).
- `U2.U9.titrationPH` in common.js solves the charge balance exactly; the test checks it against Table 14.2 within 0.02.

**Neutralization. Verdict: confirmed.** OpenStax §4.2 Classifying Chemical Reactions.
https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions
> "A neutralization reaction is a specific type of acid-base reaction in which the reactants are an acid and a base (but
> not water), and the products are often a salt and water"
> Antacid: "Mg(OH)2(s)+2HCl(aq)⟶MgCl2(aq)+2H2O(l)". Pages call it "a magnesium hydroxide antacid", no brand.

## 6. Names of acids and bases

**Verdict: confirmed.** OpenStax §2.7 Chemical Nomenclature. https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature

Binary acids: "The word 'hydrogen' is changed to the prefix hydro-"; "The other nonmetallic element name is modified by
adding the suffix -ic"; "The word 'acid' is added as a second word". Table 2.12: HF(aq) hydrofluoric acid, HCl(aq)
hydrochloric acid, HBr(aq) hydrobromic acid, HI(aq) hydroiodic acid, H2S(aq) hydrosulfuric acid; the gases are hydrogen
fluoride, and so on.

Oxyacids: "Omit 'hydrogen'"; "Start with the root name of the anion"; "Replace –ate with –ic, or –ite with –ous";
"Add 'acid'". Exceptions: "H2SO4 is called sulfuric acid, not sulfic acid, and H2SO3 is sulfurous, not sulfous, acid".
Table 2.13: HC2H3O2 acetic, HNO3 nitric, HNO2 nitrous, HClO4 perchloric, H2CO3 carbonic, H2SO4 sulfuric, H2SO3 sulfurous,
H3PO4 phosphoric.

Bases: OpenStax §2.7 names hydroxides as ionic compounds (NaOH sodium hydroxide, Mg(OH)2 magnesium hydroxide,
Al(OH)3 aluminum hydroxide). Ammonia keeps its common name.

Course consistency: Unit 4 (4.2) teaches six polyatomic ions: ammonium, hydroxide, nitrate, carbonate, sulfate,
phosphate ("Learn the six"). Unit 9 introduces nitrite, sulfite and acetate as new ions, and the chlorine series
(perchlorate, chlorate, chlorite, hypochlorite) only in an Honors table. Acetic acid is written CH3COOH, as Unit 8 writes it;
OpenStax writes HC2H3O2 and CH3CO2H, and pages mention that these are the same acid.
Ion formulas for the new ions (standard): nitrite NO2⁻, sulfite SO3²⁻, acetate C2H3O2⁻ (also written CH3COO⁻), perchlorate ClO4⁻, chlorate ClO3⁻,
chlorite ClO2⁻, hypochlorite ClO⁻.

## 7. Real-world pH values used on pages

| Value | Source and wording | Verdict |
|---|---|---|
| Normal rain about pH 5.6; acid rain usually 4.2 to 4.4 | EPA, "What is Acid Rain?": "Normal rain has a pH of about 5.6; it is slightly acidic because carbon dioxide (CO2) dissolves into it forming weak carbonic acid. Acid rain usually has a pH between 4.2 and 4.4." https://www.epa.gov/acidrain/what-acid-rain | confirmed |
| Arterial blood pH 7.38 to 7.42 | MedlinePlus, Blood gases: "Arterial blood pH: 7.38 to 7.42" (normal values may vary slightly between labs, per the same page). https://medlineplus.gov/ency/article/003855.htm | confirmed |
| Ocean average pH around 8.1; down 0.1 unit since the industrial revolution; "approximately a 30 percent increase in acidity" | NOAA Education, Ocean acidification. https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification | confirmed. Calculated: 10^0.1 = 1.26, a 26% rise in [H3O+]; pages say "about 26%, which NOAA rounds to about 30%". |
| East Texas soils "naturally acidic"; with 2 tons/acre of ground agricultural limestone, soil pH 5.2 at 1 month after treatment, 5.9 at 2 months, 6.4 at 6 months and 6.4 at 1 year | Texas A&M AgriLife Extension, 2019-2020 Liming Material Study, result demonstration (Smith, Rains, Gregg and Henderson County agents), Tables I and II. https://agrilifeextension.tamu.edu/wp-content/uploads/2026/05/2020-Liming-Study.pdf. Quotes: "East Texas soils are naturally acidic"; "Nutrient availability is soil pH dependent"; "The result demonstration was a strip trial that was not replicated"; "A soil test was taken before the liming applications to determine the initial soil pH" (the value is NOT reported); Table II columns "Soil pH 1 MAT, 2 MAT, 6 MAT, 1 YAT": ground limestone 1 ton/acre 5.2, 5.7, 6.0, 6.2; pelleted lime 400 lbs/acre 5.2, 5.4, 5.7, 5.5; ground limestone 2 tons/acre 5.2, 5.9, 6.4, 6.4; liquid lime 2.5 gallons/acre 5.2, 5.2, 5.2, 5.2. | confirmed (corrected in review: 5.2 is the 1-month value, not a before-liming value). Pages say 5.2 "one month after liming" and that the starting value is not given. Product brand names and prices in the report are not used. Calculated: 10^1.2 = 16, so from 1 month to 6 months [H3O+] in the soil water fell about 16-fold. |
| Stomach acid example pH 2.92; vinegar pH 2.4; air-saturated water 5.70 | OpenStax §14.2 worked examples (§3) | confirmed |

UNCONFIRMED and not used: the USGS Water Science School pH chart; any Texas pool pH rule (25 TAC §265.204 is repealed);
pH values for specific Texas rivers; measured pH of 0.10 M HCl; the AgriLife soil pH before liming.

## 8. Safety wording (write once, copy everywhere)

- Acids: "Even dilute acids irritate the eyes and skin: wear goggles and gloves. The teacher prepares every acid
  solution, and only the teacher tests hydrochloric acid." (Unit 8, 8.2, word for word, as revised on its branch at
  commit 73a342e.) A student titration of hydrochloric acid in 9.5 needs the teacher's decision (README).
- Bases: "Bases such as sodium hydroxide also harm the eyes and skin, even when dilute." (Follows the acid sentence, so
  the goggles and gloves are already stated.)
- Ammonia and hydrogen chloride vapor (the white-cloud reaction): "a teacher demonstration in a fume hood only."
- Nothing in the lab is tasted or touched to test it. Sour taste appears only as history (§2).

## 9. Added in review (numbers the pages use that earlier sections did not quote)

- 1923: OpenStax §14.1: "Johannes Brønsted and Thomas Lowry proposed a more general description in 1923". Confirmed.
- 0.100 M NaCl 10.67 mS/cm at 25 °C (CRC, as quoted in Unit 8's research note r82 and in reading 8.2: "At 0.100 M, HCl
  reads 39.1 mS/cm and NaCl 10.7, because the H3O⁺ ions that HCl forms move through water much faster than Na⁺ ions").
  39.1 / 10.67 = 3.7: pages say "more than three times" and give Unit 8's reason.
- OpenStax §14.3: "the conjugate bases of these strong acids" are very weak; pages say Cl⁻ "hardly takes H⁺ back".
- titrationPH reproduces OpenStax Table 14.2 to within 0.01 at every row (2.88 against 2.87 at 0 mL of acetic acid;
  4.75 against OpenStax's 4.74 at half-way). Pages quote OpenStax's printed values.
- Acetic acid notation across units: Unit 6 writes sodium acetate NaCH3COO (reading 6.1 and 6.3); Unit 8 writes
  NaC2H3O2. Decision (Emil, 2026-12-16): the common US textbook form, NaC2H3O2, site-wide. Unit 9 writes the ion C2H3O2⁻
  and the salt NaC2H3O2, and keeps acetic acid as CH3COOH, as Units 6 and 8 do; 9.2 says HC2H3O2 and CH3COO⁻ are the same
  acid and ion, and that Unit 6 wrote NaCH3COO.

## 10. Added for the item banks and missions (2026-12-16)

- OpenStax Chemistry 2e §4.2, Stomach Antacids box: "Several antacids have aluminum hydroxide, Al(OH)3, as an active
  ingredient." and "One of the most common antacids is calcium carbonate, CaCO3." The box calls milk of magnesia "a
  suspension of the sparingly soluble base magnesium hydroxide"; the main text, "an aqueous suspension of solid Mg(OH)2".
  Pages say "a magnesium hydroxide antacid", no brand. Culinary Aspects of Chemistry box (same section): "NaHCO3 is a base."
  https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions (9.5 missions p-1, p-2, n-3).
- U.S. FDA Compliance Policy Guide Sec. 525.825, Vinegar: "Each of the varieties of vinegar listed below should contain 4
  grams of acetic acid per 100 mL.(20oC)"; for diluted vinegar, "in no case should it be less than 4 percent".
  https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
  (9.5 mission t-3: the textbook sample, 0.830 M × 60.05 g/mol, holds about 5.0 g per 100 mL).
- OpenStax Chemistry 2e Appendix H: phosphoric acid Ka1 7.5 × 10⁻³, Ka2 6.2 × 10⁻⁸, HPO₄²⁻ Ka3 4.2 × 10⁻¹³; carbonic acid
  Ka1 4.3 × 10⁻⁷, HCO₃⁻ Ka2 4.7 × 10⁻¹¹. https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids
  With NH₃ Kb 1.8 × 10⁻⁵ (NH₄⁺ Ka 5.6 × 10⁻¹⁰), HPO₄²⁻ + NH₃ ⇌ PO₄³⁻ + NH₄⁺ has K of about 8 × 10⁻⁴: ammonia, or a hydrogen
  carbonate, takes phosphoric acid's third H⁺ only partly in water. The salt maker says so for those pairs, and no item or
  mission uses H₃PO₄ with NH₃ or a carbonate.
- Molar masses, two decimals (project decision): NaHCO₃ 84.01, CH₃COOH 60.05, H₂O 18.02 g/mol.
- The titration missions are textbook examples (Emil, 2026-12-16): no student lab with hydrochloric acid is implied.
