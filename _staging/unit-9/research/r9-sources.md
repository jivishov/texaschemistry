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
- (A) says "IUPAC nomenclature rules". The names taught (hydrochloric acid, sulfuric acid, sodium hydroxide) are the ones
  OpenStax uses. Whether IUPAC 2005 lists each of these as an "acceptable" name was NOT CHECKED (Red Book not opened); the
  pages do not claim it.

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
| Nitrous acid | 3.25 | 5.6 × 10⁻⁴ | naming example only |
| Carbonic acid, step 1 | 6.35 | 4.5 × 10⁻⁷ | rain, soda water (qualitative) |
| Phosphoric acid, step 1 | 2.16 | 6.9 × 10⁻³ | naming example only |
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
Ion formulas for the new ions (standard): nitrite NO2⁻, sulfite SO3²⁻, acetate CH3COO⁻, perchlorate ClO4⁻, chlorate ClO3⁻,
chlorite ClO2⁻, hypochlorite ClO⁻.

## 7. Real-world pH values used on pages

| Value | Source and wording | Verdict |
|---|---|---|
| Normal rain about pH 5.6; acid rain usually 4.2 to 4.4 | EPA, "What is Acid Rain?": "Normal rain has a pH of about 5.6; it is slightly acidic because carbon dioxide (CO2) dissolves into it forming weak carbonic acid. Acid rain usually has a pH between 4.2 and 4.4." https://www.epa.gov/acidrain/what-acid-rain | confirmed |
| Arterial blood pH 7.38 to 7.42 | MedlinePlus, Blood gases: "Arterial blood pH: 7.38 to 7.42" (normal values may vary slightly between labs, per the same page). https://medlineplus.gov/ency/article/003855.htm | confirmed |
| Ocean average pH around 8.1; down 0.1 unit since the industrial revolution; "approximately a 30 percent increase in acidity" | NOAA Education, Ocean acidification. https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification | confirmed. Calculated: 10^0.1 = 1.26, a 26% rise in [H3O+]; pages say "about 26%, which NOAA rounds to about 30%". |
| East Texas soils "naturally acidic"; soil pH 5.2 rose to 6.4 one year after 2 tons/acre of ground agricultural limestone | Texas A&M AgriLife Extension, 2019-2020 Liming Material Study, result demonstration (Smith, Rains, Gregg and Henderson County agents), Tables I and II. https://agrilifeextension.tamu.edu/wp-content/uploads/2026/05/2020-Liming-Study.pdf | confirmed. A single unreplicated strip trial: pages say so. Product brand names and prices in the report are not used. Calculated: 10^1.2 = 16, so [H3O+] in the soil water fell about 16-fold. |
| Stomach acid example pH 2.92; vinegar pH 2.4; air-saturated water 5.70 | OpenStax §14.2 worked examples (§3) | confirmed |

UNCONFIRMED and not used: the USGS Water Science School pH chart; any Texas pool pH rule (25 TAC §265.204 is repealed);
pH values for specific Texas rivers; measured pH of 0.10 M HCl; the IUPAC Red Book's status for each traditional acid name.

## 8. Safety wording (write once, copy everywhere)

- Acids: "Even dilute acids irritate the eyes and skin: wear goggles and gloves, and the teacher prepares any acid
  solution." (Unit 8, 8.2, word for word.)
- Bases: "Bases such as sodium hydroxide also harm the eyes and skin, even when dilute: wear goggles and gloves."
- Ammonia and hydrogen chloride vapor (the white-cloud reaction): "a teacher demonstration in a fume hood only."
- Nothing in the lab is tasted or touched to test it. Sour taste appears only as history (§2).
