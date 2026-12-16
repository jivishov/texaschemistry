# Lesson 8.2 fact-check: conductivity numbers (TEKS C.11(B))

Checked 2026-12-15. Every source below was downloaded and read (curl + pdftotext), except where a section says "NOT OPENED".
Access notes: WebFetch could not resolve any host in this session, so pages were opened with curl. www.usgs.gov and waterdata.usgs.gov return a CloudFront 403 to automated requests, so the USGS Water Science School page could not be opened. pmc.ncbi.nlm.nih.gov shows a reCAPTCHA. iopscience.iop.org and pubs.acs.org return 403. Standard Methods 2510 and the full ASTM D1125 text were not opened.
Units: 1 µmho/cm = 1 µS/cm. 1 mS/cm = 1000 µS/cm. κ (mS/cm) = Λ (S cm² mol⁻¹) × c (mol/L) / 1000.

---

## 1. Pure water at 25 °C (lead: 0.055 µS/cm, 18.2 MΩ·cm)

**Verdict: confirmed in substance, but the primary paper was NOT OPENED.** The 0.055 µS/cm value follows from sourced constants, and USGS (Hem) says the purest water "would approach 0.05". I could not open the exact-value paper (0.05501 µS/cm, 18.18 MΩ·cm).

- Hem (USGS), p. 67. Temperature not stated in this sentence; the book gives 25 °C as the standard on p. 66.
  > "The specific conductance of the purest water that can be made would approach 0.05 µmho/cm, but ordinary single-distilled water or water passed through a deionizing exchange unit normally has a conductance of at least 1.0 µmho/cm. Carbon dioxide from the air in the laboratory dissolves in distilled water that is open to the air, and the resulting bicarbonate and hydrogen ions impart most of the observed conductivity."
  Source: Hem, J.D., *Study and Interpretation of the Chemical Characteristics of Natural Water*, 3rd ed., USGS Water-Supply Paper 2254, 1985. https://pubs.usgs.gov/wsp/wsp2254/pdf/wsp2254a.pdf
- Derivation from sourced constants:
  - Limiting ionic conductances are H⁺ 349.8 and OH⁻ 197.8 S cm²/equiv (USGS WSP 2311 Table 5, data from Harned and Owen 1964; this table does not state the temperature).
  - Kw = 1.0 × 10⁻¹⁴ at 25 °C (OpenStax), so [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M.
  - κ = (349.8 + 197.8) × 1.0 × 10⁻⁷ / 1000 = 5.5 × 10⁻⁸ S/cm = **0.055 µS/cm**, so ρ = 1/κ = **18.2 MΩ·cm**. This is my calculation.
- OpenStax 2e §11.2:
  > "Pure water is an extremely poor conductor of electricity because it is only very slightly ionized—only about two out of every 1 billion molecules ionize at 25 °C."
  Source: OpenStax, *Chemistry 2e*, 2019. https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes
- Air-exposed water at 25 °C, from the CRC table of NIST data (column "H2O (CO2 sat.)"), row "25 | 1 408.23 | 12 824.6 | 108 620 | 1.10". So **CO2-saturated pure water = 1.10 µS/cm at 25 °C**. Source details are in item 5.
- ASTM D1193 (abstract page; the numeric Table 1 was not in the page text):
  > "Type II grade of reagent water shall be prepared by distillation using a still designed to produce a distillate having a conductivity of less than 1.0 µS/cm at 298 K (25°C)."
  Source: ASTM D1193-06(2018), *Standard Specification for Reagent Water*. https://store.astm.org/d1193-06r18.html
- NOT OPENED (publisher blocks automated access; metadata confirmed via Crossref): Light, T.S., Licht, S., Bevilacqua, A.C., Morash, K.R., "The Fundamental Conductivity and Resistivity of Water," *Electrochemical and Solid-State Letters* 8(1), E16 (2005), doi:10.1149/1.1836121. Its 0.05501 µS/cm and 18.18 MΩ·cm come from search snippets only. Cite it only after someone opens it.
- **Recommendation:** show "about 0.055 µS/cm (18.2 MΩ·cm) at 25 °C, theoretical". For real distilled water a meter shows about 1 µS/cm because of dissolved CO2 (Hem; CRC/NIST 1.10 µS/cm).

## 2. Typical ranges (distilled, tap, rivers, seawater)

**Verdict: confirmed from EPA, the California Water Board and USGS (Hem). The USGS Water Science School page was NOT OPENED.**

- EPA. The page says readings are reported at 25 °C.
  > "Organic compounds like oil, phenol, alcohol, and sugar do not conduct electrical current very well and therefore have a low conductivity when in water. Conductivity is also affected by temperature: the warmer the water, the higher the conductivity. For this reason, conductivity is reported as conductivity at 25 degrees Celsius (25 C)."
  > "Distilled water has a conductivity in the range of 0.5 to 3 µmhos/cm. The conductivity of rivers in the United States generally ranges from 50 to 1500 µmhos/cm. … Industrial waters can range as high as 10,000 µmhos/cm."
  Source: US EPA, *Volunteer Stream Monitoring: A Methods Manual*, §5.9 Conductivity (EPA 841-B-97-003, 1997; web page last updated 2012-03-06). https://archive.epa.gov/water/archive/web/html/vms59.html
- California State Water Resources Control Board. The table gives no temperature; the text says "specific conductivity" means a value corrected for temperature.
  > "The useful unit for seawater is milimhos/cm (mS); ocean waters are around 55 mS. The useful unit for freshwater is micromhos/cm (umhos/cm, or uS); tap water ranges between 50 and 800 uS (depending on the source)."
  > Table rows: "Distilled water 0.5 - 3.0 | Melted snow 2 - 42 | Potable water in U.S. 30 - 1500 | Freshwater streams 100-2000" (umhos/cm)
  Source: Clean Water Team (CWT) 2004, *Electrical conductivity/salinity Fact Sheet*, FS-3.1.3.0(EC), California SWRCB. https://www.waterboards.ca.gov/water_issues/programs/swamp/docs/cwt/guidance/3130en.pdf
- Hem (USGS), p. 68:
  > "The conductance of surface and ground waters has a wide range, of course, and in some areas may be as low as 50 µmho/cm where precipitation is low in solutes and rocks are resistant to attack. In other areas, conductances of 50,000 µmho/cm or more may be reached; this is the approximate conductance of seawater."
  Source: USGS WSP 2254, 1985 (URL in item 1).
- USGS reporting convention:
  > "The USGS reports conductivity in microsiemens per centimeter at 25 degrees Celsius (μS/cm at 25°C)."
  Source: Radtke, Davis and Wilde, *Specific Electrical Conductance*, USGS TWRI Book 9 Chapter A6.3, ver. 1.2, 2005. https://pubs.usgs.gov/twri/twri9a6/twri9a63/twri9a63.pdf
- NOT OPENED: the USGS Water Science School page "Conductivity (Electrical Conductance) and Water". CloudFront blocks automated access, so do not cite figures from it without a manual check.

## 3. Seawater, salinity 35, 25 °C (lead: about 53 mS/cm)

**Verdict: confirmed, 53.1 mS/cm at 25 °C.** I computed this with the official TEOS-10 algorithm; no source states the 25 °C number as a sentence.

- TEOS-10 Manual (IOC/UNESCO), §2.3. Defined at 15 °C.
  > "Practical Salinity S_P is defined on the Practical Salinity Scale of 1978 (UNESCO (1981, 1983)) in terms of the conductivity ratio K15 which is the electrical conductivity of the sample at temperature t68 = 15 °C and pressure equal to one standard atmosphere … divided by the conductivity of a standard potassium chloride (KCl) solution at the same temperature and pressure. The mass fraction of KCl … in the standard solution is 32.4356 × 10−3. When K15 = 1, the Practical Salinity S_P is by definition 35."
  > Function list: "gsw_C3515 conductivity of SSW at SP=35, t_68=15, p=0; 42.9140 mS/cm"
  Source: IOC, SCOR and IAPSO, *The international thermodynamic equation of seawater – 2010*, IOC Manuals and Guides No. 56, UNESCO, 2010. https://www.teos-10.org/pubs/TEOS-10_Manual.pdf
- Computed with GSW-Python 3.6.23 (`gsw.C_from_SP(SP, t, p=0)`):
  - S_P 35 at 25 °C: **53.07 mS/cm**
  - S_P 34 at 25 °C: 51.72 mS/cm
  - S_P 36 at 25 °C: 54.42 mS/cm
  - S_P 35 at 15 °C: 42.92 mS/cm (matches the 42.914 reference)
- Cross-checks: the California SWRCB says "ocean waters are around 55 mS" (no temperature given), and Hem gives about 50,000 µmho/cm (item 2).
- **Note for the page:** seawater conductivity depends strongly on temperature, so the label should say "at 25 °C".

## 4. San Antonio River at Goliad, TX (USGS 08188500); Gulf water near Texas

**Verdict: value confirmed, attribution corrected.** 1,160 µS/cm is the median of the USGS 15-minute record, but USGS OFR 2015-1213 is not the source.

- **The attribution is wrong.** OFR 2015-1213 is: Downing-Kunz, M.A., Work, P.A., and Shellenbarger, G.G., 2015, *Record-high specific conductance and temperature in San Francisco Bay during water year 2014*, USGS Open-File Report 2015-1213, 4 p. It covers San Francisco Bay and does not mention the San Antonio River. https://pubs.usgs.gov/publication/ofr20151213
- **USGS NWIS data.** The data-file header reads "232047 00095 Specific conductance, water, unfiltered, microsiemens per centimeter at 25 degrees Celsius", "USGS 08188500 San Antonio Rv at Goliad, TX". Sample rows:
  - First: "USGS 08188500 2018-05-23 07:15 CDT 1180 A"
  - Latest: "USGS 08188500 2026-12-14 22:00 CST 1230 P"
  Source: USGS National Water Information System, instantaneous values, retrieved 2026-12-14. https://nwis.waterdata.usgs.gov/tx/nwis/uv/?cb_00095=on&format=rdb&site_no=08188500&begin_date=2018-05-23&end_date=2026-12-14
  - My statistics on all 249,876 values (2018-05-23 to 2026-12-14, 25 °C basis):
    - **median 1,160 µS/cm**
    - 10th to 90th percentile 701 to 1,420
    - minimum 122 (flood dilution), maximum 1,750
    - approved values only: median 1,170
  - Water-year medians: WY2019 932, WY2022 1,210, WY2023 1,340, WY2025 1,340.
  - **These are my calculations.** USGS publishes the data but not this median, so cite it as "median of USGS NWIS 15-minute data, May 2018 to Dec 2026, computed by author". Recent values are provisional.
- Historical USGS statistic for the same station, 1962–66 water years (Table 2, row "SC 777 264 186 1290 218"; columns mean, SD, n, max, min; units micromhos per centimeter). So mean 777 µmho/cm, range 218 to 1,290, n = 186.
  Source: Blakey, J.F., Hawkinson, R.O., and Steele, T.D., 1972, *An evaluation of water-quality records for Texas streams*, USGS Open-File Report 72-37. https://pubs.usgs.gov/of/1972/0037/report.pdf
- **Gulf of Mexico near the Texas coast (lead 52,000 µS/cm): UNCONFIRMED.** I found no opened USGS, NOAA or TWDB source with a site-specific Gulf conductivity.
  - Best alternative: use standard seawater, 53,000 µS/cm at 25 °C (S = 35, TEOS-10, item 3).
  - 52,000 µS/cm corresponds to S ≈ 34.2 at 25 °C.
  - TPWD (no number given) says Laguna Madre "salinities there frequently exceed that of average seawater". https://tpwd.texas.gov/education/resources/aquatic-science/tas/chapters/chapter-11

## 5. KCl standards at 25 °C (0.0100 M = 1413 µS/cm; 0.100 M = 12.88 mS/cm)

**Verdict: both confirmed** (EPA, USGS, NIST).

- EPA Method 120.1. Calibration table "Conductivity 0.01 m KCl", row "25 | 1413" (Micromhos/cm). The reagent section says:
  > "Standard potassium chloride solutions, 0.01 M: Dissolve 0.7456 gm of pre-dried (2 hour at 105°C) KCl in distilled water and dilute to 1 liter at 25°C."
  The method also says to add or subtract 2% of the reading per degree from 25 °C.
  Source: US EPA, *Method 120.1: Conductance (Specific Conductance, µmhos at 25°C) by Conductivity Meter*, editorial revision 1982; it cites ASTM D1125-64 and Standard Methods 205. https://www.epa.gov/sites/default/files/2015-08/documents/method_120-1_1982.pdf
- USGS WSP 2311, Table 1, "Conductivity of secondary standard potassium chloride (KCl) solutions", in µS/cm (SI-corrected):
  - "0.1 N … 7150.8 [0 °C] 11186.4 [18 °C] 11661.8 [20 °C] 12879.8 [25 °C]"
  - "0.01 N … 774.74 1222.08 1275.09 1410.75"
  Source: Miller, R.L., Bradford, W.L., and Peters, N.E., *Specific Conductance: Theoretical Considerations and Application to Analytical Quality Control*, USGS Water-Supply Paper 2311, 1988. https://pubs.usgs.gov/wsp/2311/report.pdf
- Hem (USGS), p. 66. Context: "the specific conductance at 25°C of potassium chloride solutions".
  > "for a concentration of 7,460 mg/L, the conductance is 12,880 µmho/cm rather than near 14,000"
  7,460 mg/L KCl is 0.100 M.
- NIST primary standards (molal basis):
  > "Values at 25 °C for 0.01 and 0.1 m are 0.00140823 and 0.0128246 S/cm, respectively."
  That is 1408.23 µS/cm and 12,824.6 µS/cm.
  Source: Wu, Y.C., Koch, W.F., and Pratt, K.W., "Proposed New Electrolytic Conductivity Primary Standards for KCl Solutions," *J. Res. NIST* 96, 191 (1991). https://nvlpubs.nist.gov/nistpubs/jres/096/jresv96n2p191_A1b.pdf
  - The same values appear in CRC "Standard KCl Solutions for Calibrating Conductivity Cells", p. 5-73 (row 25 °C: 1 408.23 and 12 824.6, in 10⁻⁴ S/m = µS/cm), as reproduced at https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/
- **Why 1413 and 1408 differ:** 1413 µS/cm is for 0.01 mol/L (molar). 1408 is for 0.01 mol/kg (molal) or 0.01 demal. Both are right for their own concentration scale. For a classroom page, "0.0100 M KCl = 1413 µS/cm at 25 °C" (EPA 120.1) and "0.100 M KCl = 12.88 mS/cm" (USGS WSP 2311 and Hem) are safe.

## 6. 0.100 M solutions at 25 °C: NaCl, HCl, NaOH, CH3COOH, sucrose

Main source: CRC table "Equivalent Conductivity of Electrolytes in Aqueous Solution" (P. Vanýsek), p. 5-74, as reproduced on a Colorado State University course page. Header quote: "This table gives the equivalent (molar) conductivity Λ at 25 °C for some common electrolytes in aqueous solution at concentrations up to 0.1 mol/L. The units of Λ are 10–4 m2 S mol–1." The reproduced pages do not print the edition; their print-file stamp "4/29/05" suggests the 86th ed. (2005). https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/equivalent%20conductivity%20of%20electrolytes.pdf

Rows list Λ° then Λ at 0.0005, 0.001, 0.005, 0.01, 0.02, 0.05 and 0.1 mol/L.

- **HCl: confirmed, 39.1 mS/cm.**
  - CRC row: "HCl 425.95 422.53 421.15 415.59 411.80 407.04 398.89 391.13", so Λ(0.1) = 391.13 and κ = 39.1 mS/cm.
  - Independent NIST check, Table 11 "Equivalent conductances of aqueous solutions of HCl", 25 °C column: 0.1 mol/L 391.1; 0.01 mol/L 411.9. Source: Hamer, W.J. and DeWane, H.J., *Electrolytic Conductance and the Conductances of the Halogen Acids in Water*, NSRDS-NBS 33, National Bureau of Standards, 1970. https://nvlpubs.nist.gov/nistpubs/Legacy/NSRDS/nbsnsrds33.pdf
- **NaCl: confirmed, 10.7 mS/cm.** CRC row: "NaCl 126.39 124.44 123.68 120.59 118.45 115.70 111.01 106.69", so κ(0.1 M) = 10.67 mS/cm and κ(0.01 M) = 1.18 mS/cm.
- **NaOH at 0.1 M and 25 °C: UNCONFIRMED.** The CRC row stops at 0.01 M: "NaOH 247.7 245.5 244.6 240.7 237.9 — — —", so κ(0.010 M) = 2.38 mS/cm.
  - Alternatives:
    - CRC 20 °C table (item 7 source), "Sodium hydroxide NaOH 24.8 [0.5 %] 48.6 [1 %]". 0.5 % NaOH is about 0.125 M.
    - Analog: KOH at 0.1 M and 25 °C, CRC row "KOH 271.5 — 234 230 228 — 219 213", so κ = 21.3 mS/cm.
  - Use "about 20 mS/cm" only with the caveat that it is an estimate.
- **Acetic acid at 0.1 M and 25 °C: measured value UNCONFIRMED** (not in the CRC 25 °C table; the MacInnes and Shedlovsky 1932 JACS paper could not be opened).
  - Measured at 20 °C: CRC row "Acetic acid CH3COOH 0.3 [0.5 %] 0.6 [1 %] 0.8 [2 %] 1.2 [5 %] 1.5 [10 %] …" (mS/cm). 0.5 % is about 0.083 M; 1 % is about 0.17 M.
  - Estimate at 25 °C (my calculation): α ≈ 1.3 % × Λ° 390.6, so Λ ≈ 5.1 and **κ ≈ 0.5 mS/cm**. That is about 1/20 of NaCl and 1/75 of HCl at the same concentration. Label it as an estimate.
  - **Ka at 25 °C:**
    - NBS RP1537 says "Harned and Ehlers have given 4.756 for the pK of acetic acid at 25° C". So **Ka = 1.754 × 10⁻⁵**.
    - The same paper's own result, Table 8 "Mean (25° C) … 4.754 1.77", gives Ka = 1.77 × 10⁻⁵.
    - Source: Bates, R.G., Siegel, G.L., and Acree, S.F., *J. Res. NBS* 30, 347 (1943), RP1537. https://nvlpubs.nist.gov/nistpubs/jres/30/jresv30n5p347_A1b.pdf
    - OpenStax 2e Appendix H, row "acetic | CH3CO2H | 1.8 × 10−5" under "Ka at 25 °C". https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids
  - **Percent ionized at 0.10 M: confirmed, 1.3 %.** OpenStax 2e §14.3, Check Your Learning:
    > "What is the percent ionization of a 0.100-M solution of acetic acid, CH3CO2H? … Ka=1.8×10−5 … Answer: percent ionization = 1.3%"
    https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases
    Solving the quadratic with Ka = 1.754 × 10⁻⁵ gives 1.32 % (my check).
  - **Limiting molar conductivity: 390.6 S cm² mol⁻¹ at 25 °C**, calculated from CRC Λ° values: HCl 425.95 + NaOOCCH3 91.0 − NaCl 126.39 = 390.56. NSRDS-NBS 33 describes this Kohlrausch route for acetic acid: "(b) Determine the equivalent conductance of sodium acetate (NaAc), HCl, and NaCl also at a series of concentrations, (c) Calculate Λi(HAc) …"
- **Sucrose: qualitative claim confirmed; no number found.** EPA (item 2): "Organic compounds like … sugar do not conduct electrical current very well and therefore have a low conductivity when in water." OpenStax 2e §11.2: "Solutions of nonelectrolytes such as ethanol do not contain dissolved ions and cannot conduct electricity."
  - No opened source gives a number for a sucrose solution. Use the water baseline: air-exposed pure water 1.10 µS/cm at 25 °C (CRC/NIST, item 5) and distilled water 0.5–3 µS/cm (EPA).

## 7. "Strong is not the same as concentrated"

**Verdict: confirmed with measured data at 20 °C from one CRC table; the 25 °C pairing is partly calculated.**

- CRC table "Electrical Conductivity of Aqueous Solutions", p. 5-71: "All values refer to 20 °C." Units are mS/cm by mass percent. Source: https://diverdi.colostate.edu/all_courses/CRC%20reference%20data/electrical%20conductivity%20of%20aqueous%20solutions.pdf (cites CRC 70th ed., 1989, p. D-221).
  - "Acetic acid CH3COOH 0.3 0.6 0.8 1.2 1.5 …"
  - "Sodium chloride NaCl 8.2 16.0 30.2 70.1 …"
  - "Hydrogen chloride HCl 45.1 92.9 183"
  - Columns are 0.5 %, 1 %, 2 %, 5 %, 10 %.
- Pair 1 (both at 20 °C): **5 % acetic acid (about 0.83 M) = 1.2 mS/cm versus 0.5 % NaCl (about 0.086 M) = 8.2 mS/cm.** Acetic acid at about 10 times the concentration conducts about 7 times less. Molarities are approximate conversions from mass %.
- Pair 2 (mixed basis):
  - 1.0 M acetic acid is about 6 % by mass, so about 1.3 mS/cm at 20 °C (interpolated between 1.2 and 1.5).
  - 0.010 M NaCl = 1.18 mS/cm and 0.010 M HCl = 4.12 mS/cm at 25 °C (CRC p. 5-74; NIST Table 11 gives HCl 411.9).
  - Message: **100 times more concentrated acetic acid conducts about the same as 0.01 M NaCl, and about 1/3 as well as 0.01 M HCl.**
  - Caveat: the temperatures differ. Correcting NaCl to 20 °C with the KCl ratio (WSP 2311: 1275.09/1410.75 = 0.90) gives about 1.07 mS/cm, so the conclusion still holds.

## 8. 2-ion versus 3-ion salts at 25 °C: KCl, NaCl, CaCl2, Na2SO4, MgSO4

**Verdict: confirmed for KCl, NaCl, CaCl2 and Na2SO4 (CRC p. 5-74, 25 °C). MgSO4 at 25 °C is UNCONFIRMED.**

- **How to read the table:** the CRC lists "1/2CaCl2" and "1/2Na2SO4", so c is the concentration of ½CaCl2 units. 0.02 mol/L of ½CaCl2 equals 0.01 M CaCl2. This reading is confirmed because Λ°(½CaCl2) = 135.77 = λ°(½Ca²⁺) + λ°(Cl⁻). The κ values below are my arithmetic from the CRC rows.
- CRC rows:
  - "KCl 149.79 147.74 146.88 143.48 141.20 138.27 133.30 128.90"
  - "NaCl 126.39 … 118.45 115.70 111.01 106.69"
  - "1/2CaCl2 135.77 131.86 130.30 124.19 120.30 115.59 108.42 102.41"
  - "1/2Na2SO4 129.8 125.68 124.09 117.09 112.38 106.73 97.70 89.94"

| Formula concentration | KCl (2 ions) | NaCl (2 ions) | CaCl2 (3 ions) | Na2SO4 (3 ions) |
|---|---|---|---|---|
| 0.010 M | 1.41 mS/cm | 1.18 mS/cm | 2.31 mS/cm | 2.13 mS/cm |
| 0.050 M | 6.67 mS/cm | 5.55 mS/cm | 10.24 mS/cm | 8.99 mS/cm |
| 0.100 M | 12.89 mS/cm | 10.67 mS/cm | not in table | not in table |

- Molar conductivity per formula unit at 0.010 M:
  - CaCl2 2 × 115.59 = 231 S cm² mol⁻¹, versus NaCl 118.45, so about 2 times.
  - Na2SO4 2 × 106.73 = 213 S cm² mol⁻¹.
- MgSO4 at 25 °C (molar basis) is UNCONFIRMED; it is not in the CRC 5-74 table. Alternative: CRC 20 °C row "Magnesium sulfate MgSO4 4.1 [0.5 %] 7.6 [1 %] 13.3 [2 %] 27.4 [5 %] …" (mS/cm). 0.5 % is about 0.042 M; 1 % is about 0.084 M. MgSO4 is a 2:2 salt that ion-pairs, so it is a poor example of "more ions, more conductivity". Use CaCl2 or Na2SO4 for the 3-ion case.

## 9. Solid and molten NaCl

**Verdict: molten value corrected; solid qualitative claim confirmed; solid numeric value unconfirmed.**

- **Molten NaCl:** NSRDS-NBS 15, Table 20 "Sodium chloride", "mp 800 °C (1073 °K)". κ in ohm⁻¹ cm⁻¹ (= S/cm). Rows (T in K, Λ, κ, ρ):
  - "1080 135.4 3.596 1.553" → **κ = 3.60 S/cm at 807 °C**, just above the melting point
  - "1120 142.1 3.723 1.531" → κ = 3.72 S/cm at 847 °C
  - Equation: "κ = − 2.4975 + 8.0431·10⁻³ T − 2.2227·10⁻⁶ T²" (valid 1080–1294 K) gives **3.73 S/cm at 850 °C** (1123 K).
  - **Correction:** "about 3.6 S/cm" belongs to about 807 °C. At 850 °C it is about 3.7 S/cm.
  - Source: Janz, G.J., Dampier, F.W., Lakshminarayanan, G.R., Lorenz, P.K., and Tomkins, R.P.T., *Molten Salts: Volume 1, Electrical Conductance, Density, and Viscosity Data*, NSRDS-NBS 15, National Bureau of Standards, October 1968. https://nvlpubs.nist.gov/nistpubs/Legacy/NSRDS/nbsnsrds15.pdf
  - Comparison: molten NaCl at 3.6 S/cm is about 340 times 0.1 M NaCl(aq) at 25 °C (0.0107 S/cm).
- **Solid NaCl:**
  - OpenStax 2e §10.5: "Ionic solids do not conduct electricity; however, they do conduct when molten or dissolved because their ions are free to move." https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter
  - OpenStax 2e §7.1: "Ionic solids are also poor conductors of electricity for the same reason—the strength of ionic bonds prevents ions from moving freely in the solid state. … Once dissolved or melted, ionic compounds are excellent conductors of electricity and heat because the ions can move about freely." https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding
  - NSRDS-NBS 33 (p. 2): "Ionophores— Substances, like sodium chloride, which exist only as ionic lattices in the pure crystalline form".
  - **A numeric room-temperature conductivity for solid NaCl is UNCONFIRMED**; no opened source gives one. Describe it qualitatively as "an insulator" and give no number.

## Temperature stated? (quick reference)
- States 25 °C: EPA 120.1, EPA 5.9, USGS TWRI 6.3, WSP 2311 Table 1, NIST JRes 96, CRC 5-73 and 5-74, NSRDS-33 Table 11, NBS RP1537, OpenStax (Ka, Kw), USGS NWIS (data at 25 °C).
- States 20 °C: CRC 5-71 (mass-% table).
- Gives temperature through equations: TEOS-10 (15 °C definition; 25 °C values computed); NSRDS-15 (molten, K given).
- No temperature: California SWRCB ranges table; WSP 2311 Table 5 caption; Hem's "approach 0.05" sentence (25 °C standard stated nearby).

## Addendum, while building Lesson 8.2 (2026-12-15)

Both CRC tables were downloaded again from the Colorado State University pages and read with pdftotext. Every row quoted above matches. The lesson also uses these further values, read from the same tables:

- CRC p. 5-71 (20 °C, mS/cm), full rows by mass percent 0.5, 1, 2, 5, 10, 15, 20, 25, 30, 40, 50:
  - "Acetic acid CH3COOH 0.3 0.6 0.8 1.2 1.5 1.7 1.7 1.6 1.4 1.1 0.8"
  - "Sodium chloride NaCl 8.2 16.0 30.2 70.1 126 171 204 222"
  - The table's reference line reads "CRC Handbook of Chemistry, and Physics, 70th Edition, Weast, R. C., Ed., CRC Press, Boca Raton, FL, 1989, p. D-221."
  - Used: the Honors chart of acetic acid (rises to 1.7 mS/cm at 15 to 20 %, then falls) and worked example 12 (1 % NaCl 16.0 against 10 % acetic acid 1.5). Molarities from mass percent assume 1 L of solution weighs about 1,000 g, so they are given as "about".
- CRC p. 5-74 (25 °C): all seven concentrations of the HCl, KCl, NaCl, ½CaCl2 and ½Na2SO4 rows, for the Honors chart (κ = Λ × c). From them: NaCl 0.010 M 1.18 and 0.100 M 10.67 mS/cm, a ratio of 9.0; molar conductivity 118.45 and 106.69 S cm² mol⁻¹.
- Not used, because no source gives them: a measured conductivity of 0.10 M acetic acid at 25 °C, any value for Gulf water near Texas, MgSO4 at 25 °C, NaOH at 0.1 M, and any number for solid NaCl.
- The blueprint's "CRC Handbook, 91st ed." for these tables was corrected: the 25 °C table's edition is not printed on the reproduced pages, and the 20 °C table cites the 70th edition.

## Addendum, review of Lesson 8.2 (2026-12-15)

- **Goliad statistics rechecked.** The same NWIS query, downloaded again, gives 249,883 values: median 1,160, 10th percentile 701, 90th percentile 1,420, minimum 122, maximum 1,750 µS/cm. These match the figures above.
- **The minimum came during a flood: confirmed.** The record reads 122 µS/cm at 13:30 and 13:45 CDT on 2023-04-08. The USGS daily mean discharge at the same station (parameter 00060) was 248 to 265 ft³/s from 2023-04-02 to 04-06, then 5,450 on 04-07, 8,100 on 04-08 and 9,010 on 04-09, and back down to 825 by 04-13. That is about 35 times the flow of the week before. Source: https://waterservices.usgs.gov/nwis/dv/?format=rdb&sites=08188500&parameterCd=00060&startDT=2023-03-25&endDT=2023-04-20
- **OpenStax's sentence on nonelectrolytes is not quoted on the pages.** It reads in full "Solutions of nonelectrolytes such as ethanol do not contain dissolved ions and cannot conduct electricity." The lesson teaches that such a solution reads about like its water, so mission s-2 paraphrases the first half: ethanol adds no ions.
- **The 1962 to 1966 mean is at 25 °C.** OFR 72-37, downloaded again and read with pdftotext: the figure axes read "Specific conductance, in micromhos/cm at 25°C" (seven figures). Only the Table 2 footnote leaves the temperature out. The reading now gives the mean as 777 µS/cm at 25 °C.
- **"Saturated with CO2" was the wrong phrase.** Wu, Koch and Pratt (1991) describe water left to reach equilibrium with the CO2 of the atmosphere. Water saturated under CO2 gas would read far higher. The pages now say "in equilibrium with the CO2 in air".
- **CRC p. 5-71 (20 °C), calcium chloride row, read from the same PDF:** "Calcium chloride CaCl2 8.1 15.7 29.4 67.0 117 157 177 183 172 106" (0.5 to 40 % by mass). Concentrated strong electrolytes also pass a peak, so the Honors box no longer says only a weak electrolyte does. It contrasts the dilute end instead: tenfold acetic acid, 0.5 to 5 %, gives 0.3 to 1.2 mS/cm (4 times); tenfold NaCl gives 8.2 to 70.1 (8.5 times).
- **A strong electrolyte reading below a weak one, both at 20 °C.** USGS WSP 2311 Table 1 (quoted above): 0.01 N KCl, 1,275.09 µS/cm at 20 °C, which is 1.28 mS/cm. CRC p. 5-71: 10 % acetic acid, 1.5 mS/cm. 10 % acetic acid is about 1.7 M (100 g per liter), about 170 times 0.010 M. Used in §8.2.4, the anticipation guide and item r11. The earlier pair, 0.5 % NaCl against 5 % acetic acid, shows the strong one conducting better, so it could not refute "a strong electrolyte always conducts better".
- **Sugar water.** No source gives a number for a sucrose solution. Table sugar carries traces of minerals: sugar refiners grade white sugar by "conductivity ash", measured with a conductivity meter (ICUMSA method GS2/3-17; not opened here, so no number is used). The pages specify pure sucrose (lab-grade) for the "about the same as its water" result, and add that table sugar can read a few µS/cm higher.
- **New sourced values in the missions.** 0.0500 M NaCl, 111.01 × 0.0500 = 5.55 mS/cm; 0.010 M HCl, 411.80 × 0.010 = 4.12 mS/cm (CRC p. 5-74, 25 °C). Slide item s7: 2 % NaCl, 30.2 mS/cm, and 20 % acetic acid, 1.7 mS/cm (CRC p. 5-71, 20 °C); molarities about 0.34 and 3.3 M on the 1,000 g per liter basis used above.
