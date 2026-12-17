# R8.3 / R8.4 fact-check: solubility curves, rate of dissolving

Checked 2026-12-15. Every source listed here was downloaded and read. Some pages were fetched with curl and read in full, because WebFetch could not resolve hosts here even after the network was opened. Where a value could not be confirmed, the text says so.
Conversion used: g solute per 100 g water = 100·w/(100 − w), where w = mass percent. This is the CRC's own formula r2 = 100w2/(1 − w2).

---

## 0. Wikipedia "Solubility table": do NOT cite

**Verdict: not citable for this lesson.** The page does not cite CRC or Perry's for its rows. Its References list contains only "Chemicalc v4.0 - software", an Oregon State food-science page (web.archive.org), "Kaye and Laby Online" and "ChemBioFinder.com". The CRC Handbook appears only under External links ("Online resource ... (requires subscription)").
The page also says "Units of solubility are given in grams of substance per 100 millilitres of water (g/100 ml), unless shown otherwise". Yet its numbers follow CRC values in g per 100 g of water, so the unit label is unreliable. The rows are mostly within about 2% of the CRC values. The exceptions are listed in item 1.
URL: https://en.wikipedia.org/wiki/Solubility_table (raw wikitext read 2026-12-15)

---

## 1. Solubility vs temperature, 0–100 °C

**Verdict: confirmed for 10 of 11 salts from the CRC Handbook table.** Ce2(SO4)3 is not in the CRC table. Its values were confirmed from Seidell (1919), which reprints Koppel (1904).
- **CRC source:** CRC Handbook of Chemistry and Physics, 91st ed. (D. R. Lide, ed.; CRC Press/Taylor & Francis, 2010), table "Aqueous Solubility of Inorganic Compounds at Various Temperatures", pp. 8-112 to 8-117.
- **Copy read:** a PDF of those pages whose metadata gives the title "CRC Handbook of Chemistry and Physics, 91th Edition" and the subject "Aqueous Solubility of Inorganic Compounds at Various Temperatures": https://olympiads-xyz-bg.vercel.app/archive/chemistry/Разни/solubility%20of%20inorganic%20compounds.pdf
  - This is an unofficial repost on a student-olympiad archive. Cite the Handbook itself, not the repost URL.
- **Units:** the CRC gives mass percent. Quote: "All solubility values are expressed as mass percent of solute, 100·w2, where w2 = m2/(m1 + m2)". It also says: "An asterisk * ... indicates that the solid phase changes between those two temperatures".
- **Conditions:** saturated solution in equilibrium with the most stable solid phase, at about 1 atm.

### CRC rows as printed (mass %), with the CRC "Ref." code
| Compound | 0 | 10 | 20 | 25 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 °C | Ref |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KNO3 | 12.0 | 17.6 | 24.2 | 27.7 | 31.3 | 38.6 | 45.7 | 52.2 | 58.0 | 63.0 | 67.3 | 70.8 | 6 |
| NaNO3 | 42.2 | 44.4 | 46.6 | 47.7 | 48.8 | 51.0 | 53.2 | 55.3 | 57.5 | 59.6 | 61.7 | 63.8 | 6 |
| KCl | 21.74 | 23.61 | 25.39 | 26.22 | 27.04 | 28.59 | 30.04 | 31.40 | 32.66 | 33.86 | 34.99 | 36.05 | 1:47 |
| NaCl | 26.28 | 26.32 | 26.41 | 26.45 | 26.52 | 26.67 | 26.84 | 27.03 | 27.25 | 27.50 | 27.78 | 28.05 | 1:47 |
| NH4Cl | 22.92 | 25.12 | 27.27 | 28.34 | 29.39 | 31.46 | 33.50 | 35.49 | 37.46 | 39.40 | 41.33 | 43.24 | 1:47 |
| KClO3 | 3.03 | 4.67 | 6.74 | 7.93 | 9.21 | 12.06 | 15.26 | 18.78 | 22.65 | 26.88 | 31.53 | 36.65 | 1:30 |
| K2Cr2O7 | 4.30 | 7.12 | 10.9 | 13.1 | 15.5 | 20.8 | 26.3 | 31.7 | 36.9 | 41.5 | 45.5 | 48.9 | 6 |
| CuSO4 | 12.4 | 14.4 | 16.7 | 18.0 | 19.3 | 22.2 | 25.4 | 28.8 | 32.4 | 36.3 | 40.3 | 43.5 | 6 |
| Pb(NO3)2 | 28.46 | 32.13 | 35.67 | 37.38 | 39.05 | 42.22 | 45.17 | 47.90 | 50.42 | 52.72 | 54.82 | 56.75 | 2 |
| Na2SO4 | – | – | 16.13 | 21.94 | 29.22* | 32.35* | 31.55 | 30.90 | 30.39 | 30.02 | 29.79 | 29.67 | 8 |
| NaC2H3O2 | 26.5 | 28.8 | 31.8 | 33.5 | 35.5 | 39.9 | 45.1 | 58.3 | 59.3 | 60.5 | 61.7 | 62.9 | 6 |

Key to the reference codes:
- 1:47 and 1:30 = IUPAC Solubility Data Series vols. 47 and 30.
- 2 = Clever & Johnston, J. Phys. Chem. Ref. Data 9, 751 (1980).
- 6 = Söhnel & Novotny, *Densities of Aqueous Solutions of Inorganic Substances* (1985).
- 8 = Potter & Clynne, J. Res. USGS 6, 701 (1978).

### Converted to g anhydrous solute per 100 g water (for plotting)
| Compound | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 °C |
|---|---|---|---|---|---|---|---|---|---|---|---|
| KNO3 | 13.6 | 21.4 | 31.9 | 45.6 | 62.9 | 84.2 | 109.2 | 138.1 | 170.3 | 205.8 | 242.5 |
| NaNO3 | 73.0 | 79.9 | 87.3 | 95.3 | 104.1 | 113.7 | 123.7 | 135.3 | 147.5 | 161.1 | 176.2 |
| KCl | 27.8 | 30.9 | 34.0 | 37.1 | 40.0 | 42.9 | 45.8 | 48.5 | 51.2 | 53.8 | 56.4 |
| NaCl | 35.6 | 35.7 | 35.9 | 36.1 | 36.4 | 36.7 | 37.0 | 37.5 | 37.9 | 38.5 | 39.0 |
| NH4Cl | 29.7 | 33.5 | 37.5 | 41.6 | 45.9 | 50.4 | 55.0 | 59.9 | 65.0 | 70.4 | 76.2 |
| KClO3 | 3.1 | 4.9 | 7.2 | 10.1 | 13.7 | 18.0 | 23.1 | 29.3 | 36.8 | 46.0 | 57.9 |
| K2Cr2O7 | 4.5 | 7.7 | 12.2 | 18.3 | 26.3 | 35.7 | 46.4 | 58.5 | 70.9 | 83.5 | 95.7 |
| CuSO4 (anhydrous mass) | 14.2 | 16.8 | 20.0 | 23.9 | 28.5 | 34.0 | 40.4 | 47.9 | 57.0 | 67.5 | 77.0 |
| Pb(NO3)2 | 39.8 | 47.3 | 55.4 | 64.1 | 73.1 | 82.4 | 91.9 | 101.7 | 111.5 | 121.3 | 131.2 |
| Na2SO4 | 5.0† | 9.0† | 19.2 | 41.3 | 47.8 | 46.1 | 44.7 | 43.7 | 42.9 | 42.4 | 42.2 |
| NaC2H3O2 | 36.1 | 40.4 | 46.6 | 55.0 | 66.4 | 82.1 | 139.8 | 145.7 | 153.2 | 161.1 | 169.5 |
† The CRC has no 0 or 10 °C value for Na2SO4. These two values come from USGS Bulletin 717 (see item 2).

### Cross-checks against IUPAC-NIST Solubility Data Series volumes (NIST site)
- **NaCl, KCl, NH4Cl:** IUPAC SDS vol. 47, Cohen-Adad & Lorimer (eds.), *Alkali Metal and Ammonium Chlorides in Water and Heavy Water (Binary Systems)*, Pergamon, 1991. https://srdata.nist.gov/solubility/IUPAC/SDS-47/SDS-47.pdf
  - The "calc." column of the evaluators' Table 2 (mass %) matches the CRC values.
  - NaCl: 0 °C 26.27, 20 °C 26.41, 50 °C 26.84, 100 °C 28.06.
  - KCl: 0 °C "21.75", 100 °C 36.07.
  - NH4Cl: 0 °C 22.92, 100 °C 43.24.
  - Solid phase for NaCl: "according to the composition range, ice, the anhydrous salt or the dihydrate NaCl·2H2O". The dihydrate is stable only below 0.1 °C.
- **KClO3:** IUPAC SDS vol. 30, Miyamoto & Salomon (eds.), *Alkali Metal Halates, Ammonium Iodate and Iodic Acid*, Pergamon, 1987, pp. 105–107. https://srdata.nist.gov/solubility/IUPAC/SDS-30/SDS-30-pages_105.pdf
  - Quote: "no hydrates of KClO3 were reported ... the anhydrous salt is the solid phase over the temperature range of 273 - 578 K."
  - Table 2 "Recommended Solubilities at Rounded Temperatures": 273.2 K, m = 0.259 mol/kg, X = 0.00457; 373.2 K, m = 4.314, X = 0.07839.
  - The mole-fraction column matches the CRC (X = 0.07839 → 57.9 g/100 g at 100 °C).
  - The molality column comes from a separate equation and gives 52.9 g/100 g at 100 °C. The two smoothing equations diverge above about 70 °C.
- **NaCl, second check:** ACS Omega 2024, 9(18), 20176–20184, doi:10.1021/acsomega.4c00223, Table 1, "Maximum NaCl Solubility in 100 g of Water": 0 °C 35.65; 20 °C 35.89; 40 °C 36.37; 60 °C 37.04; 80 °C 37.93; 100 °C 38.99 g. https://pmc.ncbi.nlm.nih.gov/articles/PMC11079913/table/tbl1/
  - Only the table page could be read. The article page returned a CAPTCHA, so its source for the table is not confirmed.

### Hydrates (for the CuSO4 option)
- Seidell (1919) titles the section "COPPER SULFATE CuSO4.5H2O" and tabulates "Gms. CuSO4 per 100 Gms." of solution and of water, i.e. the anhydrous mass. The solid that crystallizes is the pentahydrate.
- **Caution:** Wikipedia's row is labelled CuSO4·5H2O and reads 23.1/32/44.6/61.8/83.8/114. That is about 1.5–1.6× the CRC anhydrous values, so it is on a different (hydrate) basis. Do not mix the two.
- K2Cr2O7 is the cleaner choice: no hydrate, and it is anhydrous in all sources.

### Ce2(SO4)3 (solubility falls as temperature rises): not in the CRC table
- **Source:** A. Seidell, *Solubilities of Inorganic and Organic Compounds*, 2nd ed., D. Van Nostrand, New York, 1919, p. 243, "CERIUM SULFATE Ce2(SO4)3. Solubility of the Several Hydrates in Water. (Koppel, 1904; the previous determinations by Muthman and Rolig, 1898, and by Wyrouboff, 1901, are shown by Koppel to be inaccurate.)"
  - Public-domain scan: https://archive.org/details/solubilitiesino04seidgoog
  - This is a pre-CRC compilation, not on the preferred-source list. No IUPAC, CRC or peer-reviewed table for this salt could be reached.
- **Units:** g Ce2(SO4)3 per 100 g *solution*, converted below.

| Solid phase (Koppel) | t °C → g/100 g soln (→ g/100 g water) |
|---|---|
| ·9H2O | 0 → 17.35 (21.0); 15 → 10.61 (11.9); 21 → 8.863 (9.7); 31.6 → 6.686 (7.2); 45.6 → 4.910 (5.2); 50 → 4.465 (4.7); 60 → 3.73 (3.9); 65 → 3.47 (3.6) |
| ·8H2O | 0 → 15.95 (19.0); 15 → 9.95 (11.1); 20.5 → 8.69 (9.5); 40 → 5.613 (6.0); 60 → 3.88 (4.0) |
| ·5H2O | 45 → 8.116 (8.8); 60 → 3.145 (3.2); 80 → 1.19 (1.2); 100.5 → 0.46 (0.46) |
| ·4H2O | 35 → 7.8 (8.5); 40 → 5.71 (6.1); 50 → 3.31 (3.4); 65 → 1.85 (1.9); 82 → 0.98 (1.0); 100.5 → 0.42 (0.42) |

- The Wikipedia row (21.4 at 0, 9.84 at 20, 7.24 at 30, 5.63 at 40, 3.87 at 60) roughly follows Koppel's 9-hydrate series. Wikipedia labels it "·2H2O", which is not supported.
- **For a curve:** use the 9-hydrate series from 0 to 65 °C. Do not give a single 70–100 °C value without naming the hydrate.

---

## 2. Na2SO4 solubility maximum and transition point

**Verdict.**
- **Confirmed:** the transition is at 32.38 °C (32.383 °C). Below it the solid is the decahydrate Na2SO4·10H2O (mirabilite, Glauber's salt); above it the solid is anhydrous Na2SO4 (thenardite).
- **Partly confirmed:** the solubility at the maximum is about 49–50 g per 100 g water. Sources differ, and none of the sources opened gives exactly 49.7.

**Source A:** R. C. Wells, *Sodium Sulphate: Its Sources and Uses*, USGS Bulletin 717, Government Printing Office, 1923, pp. 5–7. https://pubs.usgs.gov/bul/0717/report.pdf
- Quote (p. 6): "The point G ... intersection point of the solubility curve of the decahydrate and the anhydrous salt, is also the transition point of the decahydrate into anhydrous salt and its saturated solution. This transition ... takes place at 32.38° C. if the salts involved are pure".
- Table 2 row: "Na2SO4.10H2O, Na2SO4 ... 32.383  Richards and Wells".
- Table 1, "Grams anhydrous Na2SO4 to 100 grams H2O":

| t °C | 0 | 10 | 15 | 20 | 25 | 30 | 32.383 | 35 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| solid | Glauber's salt | " | " | " | " | " | Glauber's + Na2SO4 | Na2SO4 | " | " | " | " | " | " | " |
| g/100 g H2O | 5.0 | 9.0 | 13.2 | 19.4 | 28.0 | 40.0 | (no value printed) | 49.4 | 48.2 | 46.8 | 45.3 | 44.5 | 43.7 | 42.9 | 42.7 |

**Source B:** Seidell 1919 (above), p. 667, "very carefully determined values of Berkeley" [1904], g Na2SO4 per 100 g H2O:
- 31.95 °C → 47.98 (Na2SO4·10H2O)
- "32.5 tr. pt." (decahydrate + anhydrous)
- 33.5 °C → 49.39 (Na2SO4)
- 38.15 °C → 48.47
- An older composite table on the same page gives 32.75 °C → 50.65 and 33 °C → 50.6.

**Source C (CRC 91st ed.):** 30 °C 29.22* and 40 °C 32.35* mass %, i.e. 41.3 and 47.8 g/100 g. The asterisks mark the change of solid phase between 30 and 40 °C.

**Not confirmed:** "49.7 g at 32.384 °C". This figure appears in Wikipedia's Sodium sulfate article, which cites Linke & Seidell (1965). I did not open Linke & Seidell.
- Suggested lesson wording: "about 50 g per 100 g water at 32.4 °C".

---

## 3. Sodium acetate solubility and the reusable heat pack

**Solubility verdict: confirmed (CRC row NaC2H3O2, item 1).**
- In g per 100 g water: 36.1 (0 °C), 46.6 (20 °C), 66.4 (40 °C), 82.1 (50 °C), 139.8 (60 °C), 153.2 (80 °C), 169.5 (100 °C).
- The jump between 50 and 60 °C is the trihydrate → anhydrous change near 58 °C. The CRC prints no asterisk there.

**Melting at ~58 °C: confirmed.**
- University of Washington, Dept. of Chemistry, lecture demo "Supersaturation of Sodium Acetate" (undated). https://chem.washington.edu/lecture-demos/supersaturation-sodium-acetate
  - Quote: "When solid sodium acetate trihydrate is heated above 58ºC it loses its water of hydration and begins to dissolve in that water. The salt becomes completely dissolved at 79ºC. When the solution is cooled back down to 20ºC, it is unsaturated with respect to anhydrous sodium acetate, but it is supersaturated with respect to sodium acetate trihydrate. When a seed crystal ... is added, sodium acetate trihydrate crystallizes out. ... The crystallization is exothermic."
  - Note for the lesson: melting **starts** at 58 °C. Full dissolution is quoted at 79 °C, which is why packs are reset in boiling water.

**Metal-disc trigger and ~54 °C: confirmed by a peer-reviewed measurement.**
- F. B. Alp & D. Balköse, "Hand warmer types, silica and zeolite 4A as potential hand warmers", *Sigma Journal of Engineering and Natural Sciences* 42(2), 356–365 (2024), doi:10.14744/sigma.2024.00035, Yıldız Technical University Press, open access (CC BY-NC). https://dergipark.org.tr/en/download/article-file/3832355
  - Quote: "A commercial reusable warmer with 330 g mass was tested ... It was activated by flexing the metal disc inside the clear solution. As seen in Figure 6 temperature was increased to 51.8 °C in 1 minute and it reached to maximum 54.8 °C in 8 minutes. ΔTmax was 30.7 °C ... The temperature was 53.3 °C at the 60th minutes."
  - DSC result: "onset, peak and end set temperatures for the first peak which is the fusion endotherm of sodium acetate trihydrate are 58.55, 63.59 and 100.36 °C".

**Further support for the disc trigger:**
- Simon Fraser University Physics demo 4C20.60 "Heat Pack": "a supercooled solution of sodium acetate ... When a metal disc in the pouch is flexed, the sodium acetate nucleates on the disc, eventually crystallizing the entire pack and becoming hot." https://sfu.ca/physics/demos/demos-experiments/heatpackburnaby.html
- UW–Madison general-chemistry demo "Reusable Heat Pack": "By bending the metal disc in the bag, the sodium acetate crystalizes and gives off heat. Placing the bag in boiling water redissolves the sodium acetate". The page lists its source as "Journal of Chemical Education - Vol 68 ... 1991 page: 780". https://www2.chem.wisc.edu/deptfiles/genchem/demonstrations/Gen_Chem_Pages/06thermopage/reusable_heat_pack.htm

**Not opened (paywall, HTTP 403):** Pergler, Ragsdale & Richmond, J. Chem. Educ. 1995, 72(11), 1027, doi:10.1021/ed072p1027, and J. Chem. Educ. 1991, 68, 780.

---

## 4. Sucrose solubility

**Verdict: the lead values are confirmed.** 179.2 g per 100 g water at 0 °C and 487.2 at 100 °C come from Herzfeld (1892), as tabulated by NBS.
- **Source:** F. J. Bates and Associates, *Polarimetry, Saccharimetry and the Sugars*, NBS Circular C440, U.S. Government Printing Office, 1942, Table 134 "Herzfeld table of solubility of sucrose in water at different temperatures", p. 676. Original: Z. Ver. deut. Zucker-Ind. 42, 181 (1892). https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular440.pdf

| t °C | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| g sucrose / 100 g solution | 64.18 | 65.58 | 67.09 | 68.70 | 70.42 | 72.25 | 74.18 | 76.22 | 78.36 | 80.61 | 82.97 |
| g sucrose / 100 g water | 179.2 | 190.5 | 203.9 | 219.5 | 238.1 | 260.4 | 287.3 | 320.5 | 362.1 | 415.7 | 487.2 |

- Table 135 of the same Circular shows how far other workers disagree. At 100 °C: Flourens 471, Herzfeld 487.2, Horsin-Déon 485, Scott-Macfie 497.
- The Circular's text says the solubility results "are not in entirely satisfactory agreement".
- Wikipedia's table gives 181.9 at 0 °C and 476.0 at 100 °C. That is a different data set, so do not mix it with Herzfeld.

**Standard equation: not confirmed.**
- The current standard is ICUMSA Specification and Standard SPS-2 (1998), "Solubility of Sucrose in Water". It is a paywalled table covering −13 to +100 °C. https://www.icumsa.org/?p=6583 (summary page only)
- A Vavrinecz polynomial is often quoted. I found no source I could open that states its coefficients, so do not print an equation.

---

## 5. O2 solubility in fresh water at 760 mm Hg

**Verdict: confirmed.**

**Source A:** USGS Office of Water Quality Technical Memorandum 2011.03, "Change to Solubility Equations for Oxygen in Water", July 13, 2011 (D. N. Myers; analysis by S. A. Rounds). https://water.usgs.gov/water-resources/memos/documents/WQ.2011.03.pdf
- The memo adopts the equations of Benson and Krause (1980, 1984), noting they are "cited by Standard Methods (2005)".
- Equation 7 is the "baseline DO concentration at zero salinity and one atmosphere", in mg/L, with T in kelvin:
  DOo = exp[ −139.34411 + 1.575701×10^5/T − 6.642308×10^7/T² + 1.243800×10^10/T³ − 8.621949×10^11/T⁴ ]
- Benson & Krause references: Limnol. Oceanogr. 25(4), 662–671 (1980); 29(3), 620–632 (1984).

**Source B (the published table):** U.S. Geological Survey, 2020, *Dissolved oxygen*, Techniques and Methods 9-A6.2, Table 6.2–2 "Solubility of oxygen in freshwater at various temperatures and pressures", values "based on equations published by Benson and Krause (1980, 1984)". https://pubs.usgs.gov/tm/09/a6.2/tm9a6.2.pdf
- Values from the 760 mm Hg column, in mg/L:

| t °C | 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 |
|---|---|---|---|---|---|---|---|---|
| O2, mg/L | 14.62 | 12.77 | 11.29 | 10.08 | 9.09 | 8.26 | 7.56 | 6.95 |

- Equation 7 recomputed independently gives 14.621, 12.771, 11.288, 10.084, 9.092, 8.263, 7.559 and 6.949, the same values.
- The DOTABLES online tool (https://water.usgs.gov/water-resources/software/DOTABLES/) states that version 3.0 (2011) switched to Benson and Krause, valid for 0–40 °C.
- **Standard Methods 4500-O not opened:** it is paywalled. The USGS memo cites the 21st ed. (2005), pp. 2-49 and 4-139.

---

## 6. TCEQ dissolved-oxygen criteria (30 TAC §307.7(b)(3)(A)(i), Table 3)

**Verdict: confirmed.**
- **Source:** TCEQ, Docket No. 2021-0310-RUL, rule adoption package for 30 TAC Chapter 307, Texas Surface Water Quality Standards. Agenda date September 7, 2022; adopted text pp. 167–170. https://www.tceq.texas.gov/downloads/agency/decisions/agendas/backup/2021/2021-0310-rul-ado.pdf
- The package notes: "Figure: 30 TAC §307.7(b)(3)(A)(i) (No change to the figure as it currently exists in TAC.)"
- **Units:** mg/L. Each cell is "mean/minimum".

| Aquatic life use subcategory | Freshwater mean/min | Freshwater in spring mean/min | Saltwater mean/min |
|---|---|---|---|
| Exceptional | 6.0/4.0 | 6.0/5.0 | 5.0/4.0 |
| High | 5.0/3.0 | 5.5/4.5 | 4.0/3.0 |
| Intermediate | 4.0/3.0 | 5.0/4.0 | 3.0/2.0 |
| Limited | 3.0/2.0 | 4.0/3.0 | – |
| Minimal | 2.0/1.5 | – | – |

- Footnotes to the table, quoted:
  - "Dissolved oxygen means are applied as a minimum average over a 24-hour period."
  - "24-hour minimum dissolved oxygen concentrations are not to extend beyond eight hours per 24-hour day."
  - "Spring criteria to protect fish spawning periods are applied during that portion of the first half of the year when water temperatures are 63.0°F to 73.0°F."
- **Dates:**
  - The adoption package gives an "Anticipated effective date: September 29, 2022".
  - Cornell LII's history note for §307.7 reads: "adopted to be effective July 10, 1991, 16 TexReg 3400; ... amended ... eff. 3/1/2018; Amended by Texas Register, Volume 47, Number 38, September 23, 2022, TexReg 6216, eff. 9/29/2022; ... Number 40, October 7, 2022, TexReg 6590, eff. 9/29/2022". https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-307-7
  - Cornell LII shows Table 3 only as an "Attached Graphic", and its graphic link returned 404.
- **Not checked:** EPA approval status of the 2022 revision.

---

## 7. Daily oxygen cycle and fish kills in Texas ponds

**Verdict: confirmed qualitatively.** No Texas source opened gives a typical numeric early-morning low. The thresholds below are the closest available numbers.

**Texas Parks and Wildlife, "Kills and Spills – Determining Causes"** (undated web page). https://tpwd.texas.gov/landwater/water/environconcerns/kills_and_spills/kills.phtml
- "The most common cause of fish kills in Texas is low dissolved oxygen."
- "Daily variations in dissolved oxygen concentration are attributed to photosynthesis and aerobic respiration. Increased dissolved oxygen during the day is a result of photosynthesis which is driven by sunlight. Photosynthesis stops at night and may slow down on cloudy days, but plants and animals in the water continue to respire and consume free oxygen, decreasing the dissolved oxygen concentration. Often before a kill event occurs, fish can be seen trying to get oxygen by gulping at the surface of the water early in the morning."

**Texas A&M AgriLife Extension, AquaPlant, "Dissolved Oxygen"** (undated). https://aquaplant.tamu.edu/faq/dissolved-oxygen/
- "Dissolved oxygen concentrations below 3 ppm stress most warmwater species of fish and concentrations below 2 ppm will kill some species."
- "At night and on very cloudy days, algae and submerged plants remove oxygen from the water for respiration."
- "Most oxygen deletions [sic] occur in the summer months because 1) warm water holds less dissolved oxygen than cool or cold water, and 2) because the pond's oxygen demand is greater in warm water than in cold water."

**B. J. Higginbotham & T. D. Sink, "My Fish Are Dying!"**, Texas A&M AgriLife Extension (Aggie Extension Solutions; PDF uploaded 2013). https://fisheries.tamu.edu/wp-content/uploads/sites/8/2013/09/My-Fish-Are-Dying.pdf
- "Why the summer months? Because again, warm water cannot hold as much oxygen as cool water, yet the fish need more because their metabolism ... increases as water temperature increases. ... Remember, oxygen is usually lowest right at daylight".
- Listed triggers: "A couple of hot, still, cloudy days in succession that reduce photosynthesis and therefore oxygen production".
- Oxygen depletion "accounts for about 85% of all fish die-offs in Texas farm ponds".

**Supporting source (not Texas-authored, but hosted on the Texas A&M fisheries site):** R. Francis-Floyd, *Dissolved Oxygen for Fish Production*, UF/IFAS FA27 (1992, rev. 2003, reviewed 2011). https://fisheries.tamu.edu/wp-content/uploads/sites/8/2013/09/Dissolved-Oxygen-for-Fish-Production1.pdf
- "These predictable changes in DO that occur every 24 hours are called the diurnal oxygen cycle".
- "most species of fish are distressed when DO falls to 2-4 mg/L. Mortality usually occurs at concentrations less than 2 mg/L".
- Low-DO kills: "often during the night or in the pre-dawn hours".

---

## 8. CO2 solubility falls as temperature rises

**Verdict: confirmed.**
- **Source:** J. J. Carroll, J. D. Slupsky & A. E. Mather, "The Solubility of Carbon Dioxide in Water at Low Pressure", J. Phys. Chem. Ref. Data 20, 1201 (1991), doi:10.1063/1.555900, AIP for NIST. NIST reprint: https://srd.nist.gov/jpcrdreprint/1.555900.pdf
- **Correlation:** ln(H21/MPa) = −6.8346 + 1.2817×10⁴/T − 3.7668×10⁶/T² + 2.997×10⁸/T³, mole-fraction basis, "valid for 273 < T < 433 K".
- Table 4, "Calculated solubilities for carbon dioxide in water at various CO2 partial pressures", 101.325 kPa column (mole fraction × 1000). Converted to g per kg water using x/(1−x)·44.01/18.015:

| t °C | 0 | 10 | 20 | 25 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|---|---|
| x·1000 | 1.355 | 0.963 | 0.713 | 0.622 | 0.548 | 0.437 | 0.359 | 0.304 |
| g CO2 / kg water | 3.31 | 2.35 | 1.74 | 1.52 | 1.34 | 1.07 | 0.88 | 0.74 |

- **Cross-check:** NIST Chemistry WebBook, CO2, "Henry's Law data" (compiled by R. Sander): k°H = 0.034–0.035 mol/(kg·bar) at 298.15 K, d(ln kH)/d(1/T) = 2400 K. https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=10
- **Not available:** IUPAC SDS vol. 62 (CO2 in water, 1996) is not posted on the NIST site.

---

## 9. Lesson 8.4: factors that change the rate of dissolving

**Verdict: partly confirmed, with a correction needed.**
- Stirring and particle size (surface area) change the rate but not the amount that dissolves.
- **Temperature changes both the rate and the solubility.** The claim that all three factors "change the rate but not the solubility" is wrong for temperature.

**Source:** CK-12 Foundation, *Introductory Chemistry (CK-12)*, §16.2 "Rate of Dissolution", LibreTexts (CK-12 license; page last modified 14 Mar 2025). https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/16%3A_Solutions/16.02%3A_Rate_of_Dissolving
- "Anything that can be done to increase the frequency of those collisions and/or to give those collisions more energy will increase the rate of dissolution."
- "A given quantity of solute dissolves faster when it is ground into small particles, rather than in the form of large pieces, because more surface area is exposed."
- "Dissolving sugar in water will occur more quickly if the water is stirred. The stirring allows fresh solvent molecules to continually be in contact with the solute."
- "It is important to realize that neither stirring nor breaking up a solute affect the overall amount of solute that dissolves—these actions only affect the rate of dissolution."
- "a temperature change not only affects the rate of dissolution, but also affects the amount of solute that dissolves."

**Not found:** an OpenStax Chemistry 2e passage on this topic. Not searched further.

---

## 10. Saturation as a balance, supersaturation and gas bubbles (added for Lesson 8.3)

**Verdict: confirmed.** Read 2026-12-15 with curl; both pages read in full.

**CK-12 Foundation, *Introductory Chemistry (CK-12)*, §16.3 "Saturated and Unsaturated Solutions"**, LibreTexts. https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/16%3A_Solutions/16.03%3A_Saturated_and_Unsaturated_Solutions
- "At some point, the rate at which the solid salt is dissolving becomes equal to the rate at which the dissolved solute is recrystallizing. When that point is reached, the total amount of dissolved salt remains unchanged."
- "If more solute is added and it does not dissolve, then the original solution was saturated. If the added solute dissolves, then the original solution was unsaturated."
- Caution: the same page mixes "100 g" and "100 mL" of water for its NaCl example. Do not use its numbers.

**CK-12, §16.5 "Supersaturated Solutions".** https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/16%3A_Solutions/16.05%3A_Supersaturated_Solutions
- "Some solutes, such as sodium acetate, do not recrystallize easily."
- "The recrystallization of the excess dissolved solute in a supersaturated solution can be initiated by the addition of a tiny crystal of solute, called a seed crystal." "Recrystallization from a supersaturated solution is typically very fast."

**OpenStax Chemistry 2e, §11.3 "Solubility".** https://openstax.org/books/chemistry-2e/pages/11-3-solubility
- Limit: "no matter how long you stir the solution, undissolved sugar remains."
- Supersaturated solutions "are interesting examples of nonequilibrium states".
- "Precipitation of the excess solute can be initiated by adding a seed crystal ... or by mechanically agitating the solution."
- Gases: "gas solubility typically decreasing as temperature increases". Figure 11.9: "The small bubbles of air in this glass of chilled water formed when the water warmed to room temperature and the solubility of its dissolved air decreased."
- Solids: "a general trend of increasing solubility with temperature, although there are exceptions, as illustrated by the ionic compound cerium sulfate."

**Not found:** a source for "a crystal left in a saturated solution changes shape while its mass holds steady". The claim is dropped from the lesson and the blueprint. Also not used: a source for bubbles on the sides of a pot below boiling; the lesson uses OpenStax's glass of chilled water instead.

---

## 11. Why gases dissolve less when warm, and still weather (added in the 8.3 content review)

**Verdict: confirmed.** Read 2026-12-17.

**CK-12, §16.4 "How Temperature Influences Solubility".** https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/16%3A_Solutions/16.04%3A_How_Temperature_Influences_Solubility
- "The solubility of the majority of solid substances increases as the temperature increases. However, the effect is difficult to predict and varies widely from one solute to another."
- "When a solvent with a gas dissolved in it is heated, the kinetic energy of both the solvent and solute increase. As the kinetic energy of the gaseous solute increases, its molecules have a greater tendency to escape the attraction of the solvent molecules and return to the gas phase."
- CK-12 states the gas rule without a hedge; the lesson keeps OpenStax's "typically".

**OpenStax Chemistry 2e, §11.3** (same page as item 10): for a gas, "solute-solvent interactions are the sole energetic factor affecting solubility."

**R. Francis-Floyd, UF/IFAS FA27** (item 7's supporting source, on the Texas A&M fisheries site), section "Cloudy, Still Weather":
- "During cloudy weather, the intensity of light reaching surface waters is greatly diminished, resulting in a marked decrease in oxygen production from photosynthesis."
- "Oxygen transfer (from the atmosphere into the water) is minimal because there is little or no wind/wave action."
- Sources of oxygen: "1) direct diffusion from the atmosphere; 2) wind and wave action; and 3) photosynthesis. Of these, photosynthesis by aquatic plants and phytoplankton is the most important."

**UW wording at 58 °C, reread.** UW says the trihydrate "loses its water of hydration and begins to dissolve in that water" above 58 °C; it does not say "melts". Alp and Balköse's DSC calls the event at 58.55 °C "the fusion endotherm of sodium acetate trihydrate". The pages now give UW's wording when they cite UW, and say "breaks down" elsewhere.

---

## 12. Rules, saturation above 100%, and the heat of the hand warmer (added in the 8.3 content review)

**30 TAC §307.3(71), Definitions** (Cornell LII copy, read 2026-12-17): "Surface water in the state--Lakes, bays, ponds,
impounding reservoirs, springs, rivers, streams, creeks, estuaries, wetlands, marshes, inlets, canals ... natural or
artificial". So the criteria's scope includes ponds. Which aquatic life use, and so which criteria, a particular private
stock pond carries was not checked; the lesson uses the criteria as a benchmark and says so.

**USGS TM 9-A6.2 (2020)**: "the percentage of DO saturation in water can be greater than 100 as a result of
nonequilibrium conditions induced by photosynthesis and oxygen exchange with the atmosphere." The pond model is capped at
saturation and its note now says a real pond can go higher.

**UW lecture demonstration** (same page as item 3): "The heat of solution of sodium acetate trihydrate is 19.7 kJ/mole (an
endothermic process). The crystallization is exothermic."

**UF/IFAS FA27**: oxygen consumption rises with "death and decay of organic matter (i.e., plant or algae die-offs)".
