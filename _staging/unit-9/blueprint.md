# Unit 9 · Acids and Bases: staged blueprint

Status: **staged draft for Phase 2.** Nothing here is linked from the site. The plan follows Unit 8's blueprint
(`unit8/blueprint.html` on branch `claude/cool-dijkstra-7gok8j`), section for section, in Markdown.
Every number traces to `research/r9-sources.md`.

## 1. The package

Five lessons, each a reading chapter and a missions page, built later with `tools/pages-kit` (Unit 8's kit). Staged now:
the reading text of every lesson (`src/lessons/9N/reading.html`), the anticipation guides (`setup.js`), the glossary
(`src/glossary-N.js`), the unit's data and arithmetic (`src/common.js`), nine simulations (`src/lessons/9N/sims.js`),
and, since 2026-12-16, the item banks (`items.js`) and missions (`missions.js`) of every lesson, written to section 9's
plan and reviewed. Not staged: the hub page, the slides and the case file. Section 9 lists what those should contain.

## 2. Standards

19 TAC §112.43(c)(12): "The student understands and applies various rules regarding acids and bases."

| SE | Text (verbatim) | Lesson |
|---|---|---|
| C.12(A) | name and write the chemical formulas for acids and bases using IUPAC nomenclature rules | 9.2 |
| C.12(B) | define acids and bases and distinguish between Arrhenius and Bronsted-Lowry definitions | 9.1 |
| C.12(C) | differentiate between strong and weak acids and bases | 9.4 |
| C.12(D) | predict products in acid-base reactions that form water | 9.5 |
| C.12(E) | define pH and calculate the pH of a solution using the hydrogen ion concentration | 9.3 |

Practices (SEP) carried through: 1(A) questions, 1(B) and 2(A) investigations (indicators, a titration), 2(D) and 3(A)
explanations from data (pH and conductivity evidence), 4(A) relevance (rain, ocean, soil, antacids).

## 3. Lesson map and pacing

| Lesson | Title | SE | Days (50 min) |
|---|---|---|---|
| 9.1 | What makes an acid or a base | C.12(B) | 2 |
| 9.2 | Naming acids and bases | C.12(A) | 1.5 |
| 9.3 | pH and the hydrogen-ion concentration | C.12(E) | 2 |
| 9.4 | Strong and weak acids and bases | C.12(C) | 2 |
| 9.5 | Neutralization and titration | C.12(D) | 2.5 |

**Order decision for the teacher.** Unit 8 follows SE order (A to F). This plan does not: definitions (B) come first,
because a name ("hydrochloric acid") only makes sense once "acid" is defined; pH (E) comes before strength (C), so that
9.4 can use pH as its evidence (0.10 M HCl at pH 1.00 against 0.10 M acetic acid at about pH 2.9). If the teacher prefers
SE order, swap the folder numbers: the texts refer back by lesson number in about ten places (search `§9.`).

Boundaries with other units:
- Unit 4 (C.7(B)): ionic names and the six polyatomic ions. 9.2 adds nitrite and sulfite, and names acetate, C₂H₃O₂⁻ (met in Unit 6 as NaCH₃COO; this course now writes NaC₂H₃O₂, as Unit 8 does).
- Unit 6 (C.9(B)): an acid-base reaction "passes H⁺ from an acid to a base"; "salt" is defined there. 9.1 and 9.5 build on it.
- Unit 8 (C.11(B)): HCl ionizes; acetic acid is a weak electrolyte, 1.3% ionized at 0.10 M; net ionic equations and
  spectator ions (8.5); molarity and M₁V₁ = M₂V₂ (8.6). 9.4 and 9.5 reuse these.
- Unit 10 (C.13): the heat of neutralization is only mentioned ("the mixture warms").
- Equilibrium constants are not taught. Ka appears only in an Honors box in 9.4, as a number that ranks weak acids.

## 4. Lesson 9.1 · What makes an acid or a base (C.12(B))

**Objectives.** 9.1.1 Describe the properties of acidic and basic solutions that chemists use to recognize them.
9.1.2 Classify substances with the Arrhenius definitions: acids give H₃O⁺ (H⁺) in water, bases give OH⁻ in water.
9.1.3 Identify the Brønsted-Lowry acid and base in a reaction as the proton donor and acceptor, including reactions
outside water and bases without OH⁻. 9.1.4 Identify conjugate acid-base pairs, and explain why water can act as either.

**Evidence and model.** The white cloud of NH₄Cl where HCl and NH₃ vapors meet (teacher demonstration in a fume hood):
an acid-base reaction with no water, so Arrhenius cannot describe it and Brønsted-Lowry can. Indicator colors
(litmus, qualitative only). Unit 8's conductivity of HCl. Model: `protonPass`, an animated proton transfer for five reactions.

**Misconceptions.** "H⁺ floats free in water" (it is bonded to water as H₃O⁺); "a base must contain OH⁻" (NH₃);
"acids and bases need water to react" (the gas-phase reaction); "the conjugate base is the base in the reaction" (it is
the acid minus H⁺); "water is neutral, so it is neither acid nor base" (it can be either).

**Surfaces.** Opener (two bottles and a white ring), 4 sections, about 18 dual paragraphs, 9 worked examples in three
sets (classify by Arrhenius; label donor and acceptor; write the conjugate), Honors box (Lewis acids, one paragraph,
not assessed), review, sources.

## 5. Lesson 9.2 · Naming acids and bases (C.12(A))

**Objectives.** 9.2.1 Name binary acids (hydro- + root + -ic acid) and tell HCl(g), hydrogen chloride, from HCl(aq),
hydrochloric acid. 9.2.2 Name oxyacids from their anions (-ate to -ic, -ite to -ous), with the sulfur and phosphorus
roots. 9.2.3 Write an acid's formula from its name by balancing H⁺ against the anion's charge. 9.2.4 Name and write
bases: metal hydroxides by Unit 4's ionic rules (with Stock numbers), and ammonia.

**Evidence and model.** Model: `acidNamer`, the naming decision path, both directions (anion to name, name to formula).

**Misconceptions.** "HCl is always hydrochloric acid" (only in water); "hydro- means it contains oxygen";
"sulfate gives sulfic acid"; "H₂SO₃ and H₂SO₄ are the same acid"; "nitrite is the same as nitrate"; "NH₃ must be named
as a hydroxide".

**Surfaces.** Opener (three labels on a stockroom shelf), 4 sections, about 14 dual paragraphs, 9 worked examples,
Honors table (the chlorine series: perchloric, chloric, chlorous, hypochlorous), review, sources.

## 6. Lesson 9.3 · pH and the hydrogen-ion concentration (C.12(E))

**Objectives.** 9.3.1 Classify a solution as acidic, neutral or basic from [H₃O⁺] at 25 °C, using
[H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴. 9.3.2 Define pH and calculate it from [H₃O⁺], with the significant-figure rule.
9.3.3 Calculate [H₃O⁺] from pH, and compare two solutions (each pH unit is a factor of 10).
9.3.4 Measure pH with indicators and a meter, and interpret real values (rain, blood, ocean, soil).

**Evidence and model.** EPA rain (5.6; acid rain 4.2 to 4.4), MedlinePlus blood (7.38 to 7.42), NOAA ocean (8.1, down
0.1), OpenStax worked values (stomach acid 2.92, vinegar 2.4). Models: `phScale` (the scale with [H₃O⁺] and sourced
samples, and a compare mode), `indicatorTray` (four CRC indicators across chosen pH values), `dilutionLadder` (Honors:
diluting HCl tenfold at a time approaches pH 7 and never passes it).

**Misconceptions.** "pH 4 is twice as acidic as pH 8" (10,000 times the [H₃O⁺]); "a base has no H₃O⁺"; "pH 7 is
neutral at every temperature"; "the pH scale stops at 0 and 14"; "diluting an acid enough makes it basic".

**Surfaces.** Opener (rain, ocean and blood readings), 4 sections, about 18 dual paragraphs, 12 worked examples
(pH from [H₃O⁺]; [H₃O⁺] from pH; how many times; [H₃O⁺] for a base from Kw), Honors box (pOH and pH + pOH = 14.00 at
25 °C), review, sources.

## 7. Lesson 9.4 · Strong and weak acids and bases (C.12(C))

**Objectives.** 9.4.1 Define strong and weak acids and bases by how completely they ionize, and recall the six strong
acids and the strong bases. 9.4.2 Compare a strong and a weak acid at the same concentration using pH and conductivity.
9.4.3 Distinguish strength from concentration. 9.4.4 Compare strong and weak bases (NaOH and NH₃).

**Evidence and model.** Calculated pH: 0.10 M HCl 1.00 against 0.10 M acetic acid 2.88 (OpenStax 2.87 and 2.89);
1.0 M acetic acid 2.37 against 0.0010 M HCl 3.00. Unit 8's conductivity (CRC). Model: `ionizeBox`, two beakers side by
side, each with its own acid or base and concentration, drawn per 100 dissolved units, with percent ionized and pH
computed exactly from Ka.

**Misconceptions.** "Strong means concentrated"; "a weak acid is safe"; "a strong acid has more H atoms" (H₃PO₄ is
weak); "weak acids do not react completely with a base" (they do: 9.5); "all six strong acids are equally strong in
every sense" (leveling, Honors only).

**Surfaces.** Opener (two beakers, same molarity, different pH and meter readings), 4 sections, about 16 dual paragraphs,
9 worked examples, Honors box (percent ionization changes with concentration; Ka ranks weak acids), review, sources.

## 8. Lesson 9.5 · Neutralization and titration (C.12(D))

**Objectives.** 9.5.1 Predict the products of an acid with a metal hydroxide (a salt and water), and balance and name
them. 9.5.2 Write the net ionic equation H₃O⁺ + OH⁻ → 2H₂O and name the spectator ions. 9.5.3 Predict the products of an
acid with a carbonate or hydrogen carbonate (a salt, water and CO₂), and contrast acid + ammonia (a salt, no water).
9.5.4 Use titration data to find an unknown concentration.

**Evidence and model.** The antacid equation (OpenStax §4.2); East Texas soil at pH 5.2 one month after liming and 6.4 at six months (AgriLife, one
unreplicated trial); OpenStax Table 14.2 titration curves. Models: `saltMaker` (any acid with any base: the balanced
equation, the salt's name and the net ionic equation), `neutralMix` (particles: H₃O⁺ and OH⁻ pair up; Na⁺ and Cl⁻
stay), `titrate` (a buret, an indicator and the live curve, exact pH; for the acid of unknown concentration the pH and the curve stay
hidden until the indicator has changed color).

**Misconceptions.** "Neutralization always gives pH 7" (acetic acid with NaOH ends at 8.72); "the salt is always NaCl";
"spectator ions are used up"; "the end point and the equivalence point are the same thing"; "equal volumes always
neutralize".

**Surfaces.** Opener (an antacid and stomach acid, or a limed pasture), 4 sections, about 18 dual paragraphs, 12 worked
examples (products; net ionic; carbonates; titration arithmetic), Honors box (why the weak-acid curve ends above 7),
review, sources.

## 9. To build in Phase 2

Items and missions below are now staged (2026-12-16); the plan is kept as the record of what they cover. Still to build:
the hub, slides and the case file.

**Items (per lesson, 20: 12 reading, 8 slides).** The reading texts already hold 12 `data-item` slots each
(`u9N-r1` to `u9N-r12`). Write each item against the objective and section of its slot. Apply Unit 8's item rules:
key first, key the longest option in no more than about a quarter of the items, distractors read against the stem.

**Missions (3 tabs per lesson, `noCaseTab:true` until the case file exists).**
- 9.1: Who gives the proton (5 reactions); Which definition fits (4: HCl in water, NH₃ in water, HCl + NH₃ gas, NaOH);
  Name the conjugate (4).
- 9.2: Name it (6); Write the formula (6); Name the base (4).
- 9.3: pH from [H₃O⁺] (6, including rain and the soil trial); Back to [H₃O⁺] (4); How many times (4, including the ocean).
- 9.4: Strong or weak (4); Same molarity, different pH (4); Strength against concentration (4).
- 9.5: Predict the products (6); Net ionic and spectators (4); Titrate the unknown (4, from `titrate`).

**Case file (optional, last).** Proposal: "Lime for an East Texas hay meadow." The AgriLife result demonstration gives
real soil pH values after treatment (5.2 at one month, 5.9 at two, 6.4 at six months and one year with 2 tons/acre of
ground limestone; liquid lime stayed at 5.2). The pH before liming is not reported: do not invent one.
Files: naming (calcium carbonate, calcium hydroxide), Brønsted roles of carbonate, pH arithmetic (16-fold fall in
[H₃O⁺]), strong versus weak, products of acid + carbonate. Name no products or prices.

## 10. Access, simpler language and Honors

Every paragraph is `<p class="dual">` with a standard and a simpler version. The simpler version may cut detail, never a
qualifier (Unit 8 rule). Honors boxes are not assessed in the reading checks. Every pH is at 25 °C unless marked.

## 11. Data and accuracy notes

- pH values for HCl, NaOH, acetic acid, HF and NH₃ are calculated from concentration (no activity correction) and are
  labelled "calculated".
- Approximate positions from OpenStax Figure 14.2 (gastric juice, lime juice, coffee, a magnesium hydroxide antacid, household
  ammonia) are labelled "about".
- Acetic acid's Ka is OpenStax's 1.8 × 10⁻⁵. CRC's pKa 4.756 (1.75 × 10⁻⁵) would shift the calculated pH values by
  about 0.01 (2.38, 3.39, 3.91 instead of 2.37, 3.38, 3.90); pages use OpenStax's value throughout.
- H₂SO₄ is strong in its first step only; no page computes the pH of a sulfuric acid solution.
