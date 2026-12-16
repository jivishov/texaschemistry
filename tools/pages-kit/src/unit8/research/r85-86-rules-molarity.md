# Fact-check: Lesson 8.5 (solubility rules, precipitates) and Lesson 8.6 (molarity, dilution)

Checked 2026-12-15.

**Access limits.** The session's network policy blocked every agency and university site (openstax.org, usgs.gov, saws.org, epa.gov, cdc.gov, twdb.texas.gov and others; proxy 403). A request to allow these hosts was not approved: the approval came from a notification button, which cannot confirm what was approved. So:
- **OPENED** means I read the text myself. This covers the OpenStax items only: OpenStax's official book source files on GitHub (openstax/osbooks-chemistry-bundle, commit 78b742a, 2026-11-12, and openstax/osbooks-organic-chemistry, commit 72cb625, 2026-10-23). The text matches the web book's wording; table numbering is inferred from the book's structure.
- **SNIPPET** means the quote comes from search-engine extracts of the official page. I did not open the page. These are probably verbatim but should be re-checked against the live page before publishing.
- **NOT CONFIRMED** means no authoritative quote was found.

---

## 1. OpenStax Chemistry 2e, Table 4.1 (solubility rules)

**Verdict:** OPENED. The rows below are confirmed.

**Title caveat:** The source table has no title or caption. The phrase "Solubilities of Common Ionic Compounds in Water" does not appear anywhere in the book source. Call it "Table 4.1" (it is the first numbered table in Chapter 4; all 7 tables in section 4.1 are unnumbered) and do not quote that title as OpenStax's.

**Introducing sentence (quoted):** "For purposes of predicting the identities of solids formed by precipitation reactions, one may simply refer to patterns of solubility that have been observed for many ionic compounds (Table 4.1)."

**Rows, exact wording (headers: "contain these ions" | "exceptions"):**

| Group | Contain these ions | Exceptions |
|---|---|---|
| **Soluble Ionic Compounds** | NH4+; group I cations: Li+, Na+, K+, Rb+, Cs+ | none |
| | Cl−, Br−, I− | compounds with Ag+, Hg2^2+, and Pb2+ |
| | F− | compounds with group 2 metal cations, Pb2+, and Fe3+ |
| | C2H3O2−, HCO3−, NO3−, ClO3− | none |
| | SO4^2− | compounds with Ag+, Ba2+, Ca2+, Hg2^2+, Pb2+ and Sr2+ |
| **Insoluble Ionic Compounds** | CO3^2−, CrO4^2−, PO4^3−, S^2− | compounds with group 1 cations and NH4+ |
| | OH− | compounds with group 1 cations and Ba2+ |

**Notes:**
- The table makes Ca(OH)2 and Sr(OH)2 insoluble. It does not list perchlorate.
- Related text in section 4.2:
  - "The solubility guidelines indicate all nitrate salts are soluble but that AgCl is one of insoluble." (The typo is OpenStax's.)
  - "A vivid example of precipitation is observed when solutions of potassium iodide and lead nitrate are mixed, resulting in the formation of solid lead iodide".
  - Example (a): "BaSO4 is insoluble".

**Source:** OpenStax, *Chemistry 2e*, Flowers, Theopold, Langley and Robinson. Rice University, 2019. Section 4.2 "Classifying Chemical Reactions", subsection "Precipitation Reactions and Solubility Rules" (module m68710).
- https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions
- Source file opened: github.com/openstax/osbooks-chemistry-bundle/modules/m68710/index.cnxml

## 2. Ksp at 25 °C (OpenStax Chemistry 2e, Appendix J)

**Verdict:** OPENED, with two caveats below.

**Table title:** "Solubility Products". Column headers: "Substance" | "Ksp at 25 °C".

**Rows, exact:**

| Substance | Ksp at 25 °C |
|---|---|
| AgCl | 1.6 × 10−10 |
| CaCO3 | 8.7 × 10−9 |
| CaSO4·2H2O | 6.1 × 10−5 |
| BaSO4 | 1.08 × 10−10 |
| PbI2 | 1.4 × 10−8 |
| Mg(OH)2 | 8.9 × 10−12 |

**Caveats:**
1. Appendix J does not say which CaCO3 polymorph (calcite or aragonite) the value is for. Do not label 8.7 × 10−9 as "calcite" on OpenStax's authority. Appendix G does label the calcite entry, but only with thermodynamic data, no Ksp.
2. Appendix J has no anhydrous CaSO4 row. The only calcium sulfate entry is the dihydrate (gypsum), 6.1 × 10−5.

**Erratum in OpenStax:** Section 15.1 prints "the Ksp of barium sulfate is 10.08 × 10–10". This conflicts with Appendix J (1.08 × 10−10). Use 1.08 × 10−10.

**CRC:** Not reachable, so I did not check CRC values.

**Source:** OpenStax, *Chemistry 2e*, 2019, Appendix J "Solubility Products" (module m68868).
- https://openstax.org/books/chemistry-2e/pages/j-solubility-products

## 3. USGS hardness classes

**Verdict:** SNIPPET. The page is blocked, but the search extract and a USGS FAQ agree.

**Classes (mg/L as calcium carbonate):**
- 0 to 60 mg/L: soft
- 61 to 120 mg/L: moderately hard
- 121 to 180 mg/L: hard
- more than 180 mg/L: very hard

**Quote (search extract):** "0 to 60 mg/L (milligrams per liter) as calcium carbonate is classified as soft; 61 to 120 mg/L as moderately hard; 121 to 180 mg/L as hard; and more than 180 mg/L as very hard."

The USGS FAQ adds that EPA has not set a legal limit or standard for hardness.

**Sources:**
- USGS Water Science School, "Hardness of Water". U.S. Geological Survey, page date not verified. https://www.usgs.gov/water-science-school/science/hardness-water
- USGS FAQ, "Do you have information about water hardness in the United States?" https://www.usgs.gov/faqs/do-you-have-information-about-water-hardness-united-states

## 4. San Antonio (SAWS) hardness, plus Austin

**SAWS verdict:** SNIPPET. SAWS's FAQ, undated, possibly old:
- "The typical hardness in the water provided by SAWS ranges from 15 to 20 gpg (grains per gallon)."
- "Hardness is defined as the concentration of calcium and magnesium in the water, which is expressed in terms of calcium carbonate."
- "Calcium Carbonate in water from the Edwards and the Trinity Aquifers is naturally occurring."

Conversion (my arithmetic, at 1 gpg ≈ 17.1 mg/L): 15–20 gpg ≈ 257–342 mg/L as CaCO3, which is "very hard" on the USGS scale.

The annual SAWS reports (2025, 2026) do not list hardness. They say secondary constituents "are not required to be reported in this document" and point to TCEQ Texas Drinking Water Watch.

Older dated SAWS figure: the 2012 Water Quality Report gives "Total Hardness as Calcium Carbonate" of 198–316 mg/L (main system). This is from a snippet and is dated.

The 2026 SAWS report notes that SAWS water now also comes from the Carrizo, Simsboro, Trinity and Wilcox aquifers and from Canyon Lake. Not all of it is Edwards water.

**SAWS sources:**
- SAWS, "Water Quality FAQs". https://www.saws.org/your-water/water-quality/saws-water-quality-concerns/faqs/
- SAWS 2012 Water Quality Report. https://www.saws.org/wp-content/uploads/2019/03/2012_WaterQualityReport.pdf
- SAWS 2026 Water Quality Report. https://www.saws.org/wp-content/uploads/2026/05/2026-SAWS-Water-Quality-Report.pdf

**Austin verdict:** SNIPPET. Austin Water, 2025 Water Quality Report, table row:

"Total Hardness (as CaCO3) (ppm) [gpg] | Not applicable | 70 [4.1] | 126 [7.4] | 93 [5.4]"

That is low, high and average: 70–126 mg/L, average 93 mg/L, which is "moderately hard". The page also says one grain per gallon is about 17.1 ppm.

**Austin source:** City of Austin, Austin Water, "Water Quality Reports" (2025 report). https://www.austintexas.gov/water/programs/water-quality-reports

## 5. Soap scum and scale

**Soap scum verdict:** OPENED (OpenStax), with SNIPPET support from USGS and NDSU.
- OpenStax *Organic Chemistry* (McMurry), OpenStax 2023, section 27.2 "Soap" (module m00266): "In hard water, which contains metal ions, soluble sodium carboxylates are converted into insoluble magnesium and calcium salts, leaving the familiar ring of scum around bathtubs and a gray tinge on white clothes." https://openstax.org/books/organic-chemistry/pages/27-2-soap
- OpenStax *Chemistry 2e*, 2019, section 11.5 "Colloids", feature "Soaps and Detergents" (m68784):
  - "The salts of fatty acids are called soaps. The sodium salt of stearic acid, sodium stearate, has the formula C17H35CO2Na"
  - "Soaps form insoluble calcium and magnesium compounds in hard water; detergents form water-soluble products—a definite advantage for detergents."
- USGS, "Hardness of Water" (SNIPPET): soap "reacts with the calcium (which is relatively high in hard water) to form 'soap scum'".
- NDSU Extension, "White deposits, soap scum" / "Hard water issues" (SNIPPET): "Soap curds or soap scum will form as regular soaps combine with dissolved calcium and magnesium." https://www.ag.ndsu.edu/waterquality/documents/white-deposits-soap-scum

**Calcium stearate caveat:** None of the authoritative sources found uses the term "calcium stearate". It follows directly from OpenStax: sodium stearate is the soap, and it forms the calcium salt in hard water. Only Wikipedia names it outright, and Wikipedia is not authoritative. Suggested wording: "calcium and magnesium salts of fatty acids (for example calcium stearate)".

**Scale verdict:** SNIPPET.
- USGS "Hardness of Water": "when hard water is heated, such as in a home water heater, solid deposits of calcium carbonate can form."
- USGS (WRIR 02-4045, Table 3): "Bicarbonates of calcium and magnesium decompose in steam boilers and hot-water facilities to form scale and release corrosive carbon dioxide gas." https://pubs.usgs.gov/wri/wri024045/htms/table3.htm
- NDSU: "the calcium and magnesium carbonate precipitate and coat the heating elements in electric hot water heaters".
- None of these mentions kettles or faucets specifically.

## 6. Silver chloride

**Verdict:** SNIPPET (PubChem) and OPENED (OpenStax).
- PubChem, Silver Chloride (CID 24561), Experimental Properties > Physical Description: "White solid; Darkened by light". PubChem cites the Merck Index. NIH/NLM. https://pubchem.ncbi.nlm.nih.gov/compound/Silver-Chloride
- OpenStax *Chemistry 2e*, section 1.2 (m68667): "You can also view an example of the photochemical decomposition of silver chloride (AgCl), the basis of early photography."
- OpenStax section 15.1, figure caption: "Silver chloride is a sparingly soluble ionic solid."

## 7. Fluoride stock solution (Standard Methods 4500-F− C, or EPA)

**Standard Methods 4500-F− C verdict:** NOT CONFIRMED. The full text is paywalled and not reachable. I found no quote of the "221.0 mg ... 1.00 mL = 100 µg F−" recipe. NEMI has a method summary only: https://www.nemi.gov/methods/method_summary/5709/

**Chemistry check (my arithmetic):** 221.0 mg NaF contains 221.0 × 18.998/41.988 = 100.0 mg F. Diluted to 1000 mL, that is 100 mg/L, or 1.00 mL = 100 µg F−. The lesson's recipe is chemically consistent.

**EPA alternative verdict:** SNIPPET, partial. EPA SW-846 Method 9214, "Potentiometric Determination of Fluoride in Aqueous Samples with Ion-Selective Electrode", Revision 0, Dec 1996:
- 5.8: "Fluoride calibration stock solution (1,000 mg/L F−): Dissolve 0.2210 g of sodium-..." The extract is cut off before the final volume. For 1,000 mg/L it must be 100 mL (my inference).
- 5.9: "Dilute 10.0 mL of 1,000 mg/L fluoride-calibration stock solution to 100 mL with reagent water in a polyethylene volumetric flask."
- This is a different recipe from Standard Methods: the same 221 mg NaF, but made to 100 mL to give 1,000 mg/L, then diluted 10×.
- https://www.epa.gov/sites/production/files/2015-12/documents/9214.pdf

**Corroborating method, close to the lesson recipe:** NIOSH Method 8308 (SNIPPET): "Dissolve 0.2211 g dry sodium fluoride in distilled water. Make 1000 mL solution." This gives 100 µg F−/mL. CDC/NIOSH. https://www.cdc.gov/niosh/docs/2014-151/pdfs/methods/8308.pdf

**Recommendation:** Cite the recipe as "a standard method (for example NIOSH 8308)" or show it as a worked calculation. Do not quote it as Standard Methods 4500-F− C wording until someone with access checks it.

## 8. Fluoride levels and policy, 2025–2026 (time-sensitive)

**Verdict:** SNIPPET from official pages unless noted.

**Federal recommendation and standards:**
- **PHS 0.7 mg/L (2015).** "For community water systems that add fluoride ... PHS now recommends an optimal fluoride concentration of 0.7 milligrams/liter (mg/L)."
  - It replaced the 1962 range of 0.7–1.2 mg/L.
  - Federal Register, May 1, 2015: https://www.federalregister.gov/documents/2015/05/01/2015-10201/public-health-service-recommendation-for-fluoride-concentration-in-drinking-water-for-prevention-of
  - Public Health Reports 2015;130(4):318–331.
- **CDC page.** It still read: "CDC continues to recommend community water fluoridation at the concentration recommended by the PHS guidelines as a cornerstone strategy". The page was last updated around mid-2024 according to its metadata. https://www.cdc.gov/fluoridation/about/community-water-fluoridation-recommendations.html
- **EPA standards.** Quotes are from EPA's 2026 fluoride materials (snippet). https://www.epa.gov/sdwa/fluoride-drinking-water
  - The MCL and MCLG are 4 mg/L, "established in 1986 ... to protect against crippling (stage III) skeletal fluorosis".
  - The secondary MCL is 2 mg/L, set "to protect against cosmetically objectionable (i.e., moderate to severe) dental fluorosis in children". It is non-enforceable.
  - Systems over 2 mg/L but under 4.0 mg/L must give public notice within 12 months (40 CFR 141.208).

**Federal actions, 2025–2026:**
- **2025-04-07.** EPA Administrator Zeldin announced that EPA "will expeditiously review new science on fluoride in drinking water". The announcement was made in Salt Lake City with HHS Secretary Kennedy. https://www.epa.gov/newsreleases/epa-will-expeditiously-review-new-science-fluoride-drinking-water
  - The same month, Kennedy said he would tell CDC to stop recommending fluoridation. This comes from news reports only; no official CDC change was found.
- **2025-05-13.** FDA began action on ingestible fluoride prescription products for children.
- **2025-10-31.** FDA said these products should not be used in children under 3, or in older children not at high risk of tooth decay. It sent notices to four companies. https://www.fda.gov/news-events/public-health-focus/ingestible-fluoride-drug-products
- **2026-01-22.** EPA released its Preliminary Assessment Plan and Literature Survey for the fluoride toxicity assessment, with comments due 2026-02-27. A Federal Register notice followed on 2026-01-28.
- **2026-08-03.** EPA released the "Protocol for Developing the Fluoride Human Health Toxicity Assessment". This sets up a reference dose (RfD) covering neurodevelopment, including IQ, and dental fluorosis. EPA says the results will inform future MCL decisions and CDC recommendations. https://www.epa.gov/system/files/documents/2026-08/ow-epa-fluoride-protocol_august2026final_508c.pdf

**Pending as of 2026-12-15:**
- No draft EPA toxicity assessment found.
- No change to the 4.0 or 2.0 mg/L standards.
- No published CDC or PHS change to 0.7 mg/L.

**States:**
- **Utah HB 81, "Fluoride Amendments" (2025).** It bans adding fluoride to public water systems and took effect May 7, 2025 (enrolled bill; Utah DEQ). https://le.utah.gov/Session/2025/bills/enrolled/HB0081.pdf
- **Florida SB 700 (2025 "Farm Bill").** Signed May 15, 2025; effective July 1, 2025 (Florida Senate bill analysis; ADA News).
  - The law does not name fluoride. It bans water "additives" that do not meet specified requirements, which in practice ends fluoridation.
  - https://www.flsenate.gov/Session/Bill/2025/700
- As of late 2026, no other statewide bans were found. This comes from secondary sources and is not verified.

**Texas:**
- **SB 2653 (89th Legislature, Sen. Hall), "relating to the prohibition on water fluoridation".** It was "left pending in committee" on 04/15/2025 and died when the session ended. https://capitol.texas.gov/BillLookup/History.aspx?Bill=SB2653&LegSess=89R
- **Companion bill HB 3429.** Also died in committee, per news reports.
- **Texas law.** No Texas statewide ban exists.
- **Texas cities.** News reports say Abilene suspended fluoridation (Sept 2024) and Marshall stopped. Not verified from city sources. A claim that Houston stopped fluoridating is unverified (Substack only); do not use it.

## 9. Natural fluoride above 4 mg/L in Texas groundwater

**Verdict:** SNIPPET.
- **USGS OFR 80-349** (Bassett, Perkins and Waddell, 1980), abstract: the Texas Ogallala "has historically been known for elevated fluoride concentration, with many areas in excess of 4 milligrams per liter." https://pubs.usgs.gov/publication/ofr80349
- **USGS OFR 03-345**, southern High Plains aquifer, TX–NM, 2001 data: "fluoride concentrations in 16 samples, mostly in the southern part of the study area, were larger than the public drinking-water standard of 4 milligrams per liter." https://pubs.usgs.gov/of/2003/0345/ofr03345.pdf
- **TWDB-funded report** (Reedy, Scanlon, Walden and Strassberg, BEG, 2011), "Naturally Occurring Groundwater Contamination in Texas", TWDB contract report 1004831125:
  - "fluoride contamination is also high in the southern Ogallala Aquifer"
  - "if the MCL for fluoride were reduced from 4 to 2 milligrams/Liter ... MCL exceedances (in wells) would increase from 4 to 47 percent in the Ogallala"
  - http://www.twdb.texas.gov/publications/reports/contracted_reports/doc/1004831125.pdf
- **BEG 2020 report for TCEQ** (Reedy and Scanlon), "Assessment of Fluoride in Groundwater and Public Water Supply Systems in Texas":
  - Ogallala: 1,135 of 6,123 samples were above 4 mg/L (18.5%), "by far the greatest percentage". The median was 2.1 mg/L and the 95th percentile 5.3 mg/L.
  - 34 of 44 non-compliant public water systems drew from the Ogallala.
  - https://www.beg.utexas.edu/files/content/beg/research/water/2020%20Assessment%20of%20Fluoride%20in%20Groundwater%20and%20Public%20Water%20Supply.pdf
- **Older TWDB figures:** Report 342 (Hopkins, 1993) and HA-10 (1998) give about 40–49% of southern Ogallala wells above 4.0 mg/L. These are secondary citations and conflict with each other, so do not use them.

## 10. "Add acid to water" and heat of dilution

**Rule verdict:** SNIPPET.
- Illinois Division of Research Safety, "Mineral Acids": "Always dilute by adding acid to water and not water to acid. Adding water to concentrated acid may cause violent boiling of the solution and splashing." https://www.drs.illinois.edu/Page/SafetyLibrary/MineralAcids
- Princeton EHS, "Corrosive Materials": "To avoid a flash steam explosion due to the large amount of heat evolved, always add acids or bases to water (and not the reverse)." https://ehs.princeton.edu/laboratory-research/chemical-safety/corrosive-materials
- Stanford EHS, LCSS Sulfuric Acid: "Water should never be added to sulfuric acid because splattering may result; always add acid to water." https://web.stanford.edu/dept/EHS/cgi-bin/lcst/lcss/lcss82.html
- ACS, *Safety in Academic Chemistry Laboratories*, 8th ed. (2017), notes that the heat of solution during sulfuric acid dilution "can be severe enough" that the work is often done on ice "to prevent the solution from boiling and splattering". https://www.acs.org/content/dam/acsorg/about/governance/committees/chemicalsafety/publications/safety-in-academic-chemistry-laboratories-students.pdf

**Heat of dilution verdict:** OPENED data, computed by me. From OpenStax *Chemistry 2e*, Appendix G:
- ΔHf°: H2SO4(l) = –813.989 kJ/mol
- ΔHf°: SO4^2–(aq) = –909.3 kJ/mol
- ΔHf°: H+(aq) = 0

So H2SO4(l) → 2H+(aq) + SO4^2–(aq) at infinite dilution has ΔH ≈ −95 kJ per mol H2SO4, or about −0.97 kJ per gram. That figure is my calculation; no source states it directly. A University of Sydney exam key gives "about 95 kJ/mol", but it is not authoritative.

## 11. Density of about 1 mol/kg NaCl, and solution volume

**Verdict:** NOT CONFIRMED from CRC or a peer-reviewed table. CRC (paywalled) and USGS Bulletin 1421-C (Potter and Brown, 1977; blocked) both have the data but could not be opened.

**Best available value:** 1.03621 g/cm³ for 1.0 mol/kg NaCl at 25.0 °C. This comes from a search snippet of AdvancedThermo, "Density of NaCl(aq)" (2021), described as consistent with IAPWS-95. It is not an authoritative source. https://advancedthermo.com/electrolytes/density_NaCl_Jun2021.html

**Computed (my arithmetic):**
- Mass: 58.44 g + 1000 g = 1058.44 g. This is 5.52 mass % NaCl.
- Volume: 1058.44 / 1.03621 = **1021 mL (1.021 L)**, more than 1.000 L.
- Molarity: 1.000 mol / 1.0215 L = **0.979 M**, not 1.000 M.

**Better source to confirm:** USGS Bulletin 1421-C, Table 4 (1.0 molal), 25 °C. https://pubs.usgs.gov/bul/1421c/report.pdf

## 12. Copper(II) sulfate pentahydrate

**Verdict:** SNIPPET (PubChem, CIAAW) and OPENED (OpenStax, naming only).

**PubChem CID 24463:**
- Formula CuSO4·5H2O; "Molecular Weight 249.69 g/mol (Computed by PubChem 2.2, release 2025.09.15)".
- Appearance: blue crystalline granules or powder; turns white when dehydrated.
- Anhydrous CuSO4 (CID 24462) is a white or off-white solid; Wikipedia gives "gray-white".
- https://pubchem.ncbi.nlm.nih.gov/compound/Copper-sulfate-pentahydrate

**Molar mass check:**
- CIAAW abridged standard atomic weights (based on Atomic Weights 2021): Cu 63.546, S 32.06, O 15.999, H 1.0080. https://www.ciaaw.org/abridged-atomic-weights.htm
- Sum (my arithmetic): 63.546 + 32.06 + 9(15.999) + 10(1.0080) = **249.68 g/mol**. Anhydrous CuSO4 is 159.60 g/mol.
- 249.69 also appears, from PubChem and from 4-figure textbook values (Cu 63.55, O 16.00). Either is defensible. Say "249.7 g/mol", or state which atomic weights you used.

**Solution color:** OpenStax *Chemistry 2e*:
- Section 17.2 "Galvanic Cells": "copper(II) ions, Cu2+(aq), which impart a blue color to the solution".
- Section 4.2: "the resulting Cu2+ ions dissolve in the solution to yield a characteristic blue color".

**Naming:** OpenStax section 2.7: "the anhydrous compound copper(II) sulfate also exists as a hydrate containing five water molecules and named copper(II) sulfate pentahydrate."

## Addendum, 2026-12-16: items 7 to 12 opened

The network allowed these sources on 2026-12-16. Each was read in full; HANDOFF.md section 5 quotes them.
- **Item 7.** NIOSH 8308 (Issue 3, 2016) OPENED: the recipe is "Reagents, 8", not "step 8", and the method is for urine.
  EPA SW-846 Method 9214 (Revision 0, December 1996) OPENED: 5.8 "Dissolve 0.2210 g of sodium fluoride ... and dilute to 100
  mL" (1,000 mg/L F⁻), 5.9 "Dilute 10.0 mL ... to 100 mL" (100 mg/L), 5.10 a series of standards in 50.0 mL. It covers
  drinking water and groundwater. Standard Methods 4500-F⁻ C is still not opened.
- **Item 8.** EPA "Fluoride in Drinking Water" OPENED (last updated August 3, 2026); eCFR 40 CFR 141.62 OPENED (version of
  2026-12-14): fluoride MCL 4.0 mg/L.
- **Item 9.** USGS OFR 03-345 OPENED: abstract "larger than" 4 mg/L; body "4.0 mg/L (USEPA MCL) or larger", 16 of 48;
  range 0.4 to 8.3, median 2.4 mg/L; primarily domestic wells. BEG 2020 report for TCEQ OPENED (EPA rules apply to public
  systems only; Ogallala 1,134 of 6,163 samples above the MCL, 18.4%, median of detections 2.11 mg/L). TWDB contract report
  1004831125 (2011) OPENED ("naturally occurring ... meteoric sources (precipitation), soils, and/or geologic sources").
- **Item 10.** Illinois DRS "Acids - Mineral Acids" OPENED (last updated 5/22/2026); the quote is verbatim.
- **Item 11.** USGS Bulletin 1421-C OPENED (scan, read from the page image): Table 1, 1.0 molal, 25 °C, 1.03621 g/cm³. So
  1.021 L and 0.979 M, as computed above.
- **Item 12.** PubChem did not answer (HTTP 503). OpenStax 2.7 OPENED (naming). Colors: Unit 5, Lesson 5.4, already teaches
  "Blue copper(II) sulfate pentahydrate" and "white, anhydrous CuSO4".
- OpenStax 3.3 OPENED: "Molarity is defined as the number of moles of solute in exactly 1 liter (1 L) of the solution";
  "C1V1 = C2V2". OpenStax 3.4 OPENED: saline "0.9% mass/volume (m/v) ... 0.9 g of solute per 100 mL of solution"; ppm by mass.
