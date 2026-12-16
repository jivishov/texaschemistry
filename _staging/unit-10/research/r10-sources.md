# Unit 10 fact check: every number the staged pages use, with its source and a verdict

Checked December 15, 2026. Verdicts: **CONFIRMED** (read in the source named), **COMPUTED** (derived here from confirmed
values; the arithmetic is in `tests/unit10.test.js`), **MODEL** (a stated model, labelled on the page), **UNCONFIRMED**
(must not appear on a student page until checked). Nothing below is marked UNCONFIRMED and used.

## Standards

| Item | Value | Source | Verdict |
|---|---|---|---|
| C.13 wording | "(13) Science concepts. The student understands the energy changes that occur in chemical reactions. The student is expected to: (A) explain everyday examples that illustrate the four laws of thermodynamics; (B) investigate the process of heat transfer using calorimetry; (C) classify processes as exothermic or endothermic and represent energy changes that occur in chemical reactions using thermochemical equations or graphical analysis; and (D) perform calculations involving heat, mass, temperature change, and specific heat." | 19 TAC §112.43(c)(13), Cornell LII copy; notes: adopted 46 TexReg 2729 (April 23, 2021), effective 4/28/2021 | CONFIRMED |
| Practices used | 1(C), 1(D), 1(E), 1(F), 2(A), 2(B), 2(C), 3(A), 3(C), 4(A), 4(B) | same section, (c)(1) to (4) | CONFIRMED |

Note: the Unit 8 blueprint says "19 TAC §112.43(c), adopted 2020". The TAC notes give the Texas Register adoption of
April 2021. Phase 2 should use one wording for both units.

## Definitions (OpenStax Chemistry 2e)

| Claim | Source | Verdict |
|---|---|---|
| Thermal energy is kinetic energy of the random motion of atoms and molecules; temperature is a quantitative measure of hot or cold; heat (q) is "the transfer of thermal energy between two bodies at different temperatures" | OpenStax Chem 2e, 5.1 | CONFIRMED |
| Exothermic process releases heat; endothermic absorbs heat; a cold pack (water and ammonium nitrate) is endothermic | 5.1 | CONFIRMED |
| 1 cal = 4.184 J (set by definition); food Calorie = kilocalorie; the original calorie depends on pressure and starting temperature | 5.1 | CONFIRMED |
| Specific heat: heat to raise 1 g by 1 °C (or 1 K); intensive. Heat capacity: extensive | 5.1 | CONFIRMED |
| q = c × m × ΔT, ΔT = Tfinal − Tinitial; q positive when the substance gains thermal energy | 5.1 | CONFIRMED |
| Law of conservation of energy, "one version of the first law of thermodynamics" | 5.1 | CONFIRMED |
| System: "the substance or substances undergoing the chemical or physical change"; surroundings: all other matter, including the apparatus | 5.2 | CONFIRMED |
| Coffee-cup calorimeters "allow more heat exchange with the outside environment, and therefore produce less accurate energy values" | 5.2 | CONFIRMED |
| q_reaction = −q_solution, holding only if the calorimeter absorbs no heat and exchanges none with the outside | 5.2, Example 5.5 | CONFIRMED |
| ΔH < 0 exothermic, ΔH > 0 endothermic; reversing an equation changes the sign of ΔH; multiplying coefficients multiplies ΔH; states must be shown (H₂O(l) −286 kJ, H₂O(g) −242 kJ per mol H₂) | 5.3 | CONFIRMED |
| Heat at constant pressure (open to the air) equals ΔH; a bomb calorimeter's heat is not ΔH | 5.3 | CONFIRMED (used only in an Honors note) |
| Second law: "all spontaneous changes cause an increase in the entropy of the universe"; heat flows spontaneously from the hotter to the cooler object, "never observed" the other way | OpenStax Chem 2e, 16.3 | CONFIRMED |
| Third law: "the entropy of a pure, perfect crystalline substance at 0 K is zero" | 16.3 | CONFIRMED |
| Zeroth law: if A is in thermal equilibrium with B and B with C, then A is with C; named "zeroth" by Ralph Fowler in the 1930s | OpenStax University Physics vol. 2, 1.1 | CONFIRMED |
| Unattainability of 0 K as a form of the third law | Masanes and Oppenheim, "A general derivation and quantification of the third law of thermodynamics", Nature Communications 8, 14538 (2017), doi 10.1038/ncomms14538 (metadata checked through Crossref) | CONFIRMED: absolute zero cannot be reached in a finite number of steps. OpenStax 16.3 gives only the entropy form, which the Honors box quotes. |

## Specific heats, J/(g·°C), at 25 °C and 1 bar unless noted (OpenStax Chem 2e, Table 5.1): CONFIRMED

water(l) 4.184 · ethanol(l) 2.376 · ice 2.093 (at −10 °C) · water vapor 1.864 · nitrogen 1.040 · air 1.007 · oxygen 0.918 ·
aluminum 0.897 · carbon dioxide 0.853 · silicon 0.712 · iron 0.449 · copper 0.385 · lead 0.130 · gold 0.129 · helium 5.193 ·
argon 0.522. The text rounds water to "about 4.2" and ice to 2.09.

Worked examples copied as models (numbers recomputed in the tests):
- 5.1 Example 5.1: 8.0 × 10² g water, 21 to 85 °C, q = 2.1 × 10⁵ J.
- 5.1 Example 5.2: 348 g metal absorbs 6.64 kJ, 22.4 to 43.6 °C, c = 0.900 J/(g·°C), aluminum. Check: 217 g, 1.43 kJ, 24.5 to 39.1 °C, c = 0.451, iron.
- 5.1 Check: 502 g iron skillet 25 to 250 °C, 5.07 × 10⁴ J.

The staged pages use their own numbers (not OpenStax's) for worked examples, computed with `U2.thermo`.

## Phase changes of water (OpenStax Chem 2e, 10.3): CONFIRMED

ΔHfus = 6.01 kJ/mol at 0 °C (melting endothermic; freezing −6.01). ΔHvap = 40.67 kJ/mol at 100 °C ("used here instead of
the value at standard temperature (44.01 kJ/mol)"); 43.46 kJ/mol at 37 °C (sweat example). Heating-curve example uses
c(ice) 2.09, c(water) 4.18, c(steam) 1.86 J/(g·°C). "While a substance is undergoing a change in state, its temperature
remains constant." Sweat: "In very hot climates, we can lose as much as 1.5 L of sweat per day."

Staged choice: the heating-curve model uses 2.09, 4.184, 1.86, 6.01 kJ/mol, 40.67 kJ/mol and M(H₂O) = 18.02 g/mol
(course molar masses, two decimals). Per gram: 6010/18.02 = 333.5 J/g; 40,670/18.02 = 2,256.9 J/g (COMPUTED).

## Enthalpies of solution at infinite dilution, 25 °C, kJ/mol: CONFIRMED

CRC Handbook table "Enthalpy of Solution of Electrolytes" (from Parker, NSRDS-NBS 2, 1965), as reproduced by Colorado
State University: NH₄NO₃ +25.69, KCl +17.22, NH₄Cl +14.78, KNO₃ +34.89, NaCl +3.88, NaOH −44.51, LiCl −37.03, KOH −57.61.
The table covers uni-univalent electrolytes only: **no CaCl₂ value is in it**, so hot packs with calcium chloride are
described without a number.

OpenStax Example 5.6 (instant ice pack): 3.21 g NH₄NO₃ in 50.0 g water at 24.9 °C falls to 20.3 °C; q = +1.0 kJ. Per mole
(COMPUTED): 1.0 kJ / (3.21/80.043 mol) = +25 kJ/mol, consistent with +25.69.

Model note on the dissolving simulation (MODEL): final temperature from q = −n·ΔsolH absorbed by solution of mass
(water + solute) with c = 4.184 J/(g·°C), no heat lost. Real solutions at finite concentration have slightly different ΔsolH
and specific heat; the page says the simulation assumes infinite-dilution values.

Neutralization (OpenStax Example 5.5): 50.0 mL 1.00 M HCl + 50.0 mL 1.00 M NaOH, 22.0 to 28.9 °C, q = −2.9 kJ for 0.0500 mol,
about −58 kJ/mol (5.3 thermochemical-equation example). CONFIRMED.

## Enthalpies of combustion and formation: CONFIRMED

OpenStax Table 5.2 (kJ/mol at 25 °C): C −393.5; H₂ −285.8 (to H₂O(l)); Mg −601.6; S −296.8; CO −283.0; CH₄ −890.8;
C₂H₂ −1301.1; C₂H₅OH −1366.8; CH₃OH −726.1; isooctane −5465.5 in the table, "−5460" in the worked example's text.
NIST Chemistry WebBook: CH₄ ΔcH°gas −890.7 ± 0.4 (Pittam and Pilcher 1972), consistent with OpenStax; C₃H₈ ΔcH°gas
−2219.2 ± 0.46 kJ/mol (Pittam and Pilcher 1972); H₂O ΔfH° liquid −285.830, gas −241.826 (CODATA).
OpenStax Appendix G: Fe₂O₃(s) −824.2; NH₄NO₃(s) −365.56; CO₂(g) −393.51; H₂O(l) −285.83; CH₄(g) −74.6; C₃H₈(g) −103.8.

Staged choices:
- Methane: −890.8 kJ/mol (OpenStax). Propane: −2219.2 kJ/mol (NIST). Isooctane: −5465.5 (OpenStax table value; the page
  uses the table, not the rounded text value). Hydrogen −285.8; ethanol −1366.8; carbon −393.5; CO −283.0.
- Iron hand warmer: 4Fe(s) + 3O₂(g) → 2Fe₂O₃(s), ΔH = 2 × (−824.2) = −1648.4 kJ (COMPUTED from Appendix G). OpenStax 5.2
  gives the simplified reaction 2Fe(s) + 3/2 O₂(g) → Fe₂O₃(s) for this kind of hand warmer.
- Decomposing water: 2H₂O(l) → 2H₂(g) + O₂(g), ΔH = +571.6 kJ (COMPUTED: reverse of 2 × −285.8).
- Glucose: OpenStax 5.2 bomb-calorimeter example, 3.12 g releases 48.7 kJ, 15.6 kJ/g (COMPUTED 15.61); per mole about
  2,810 kJ (COMPUTED 15.61 × 180.156). The pages say "about 2,800 kJ per mole" and that photosynthesis stores about that
  much, as the reverse. No NIST value for glucose combustion was opened, so no more precise value is printed.
- Hess staircase (Honors): C(s) + ½O₂(g) → CO(g), ΔH = −393.5 − (−283.0) = −110.5 kJ (COMPUTED from Table 5.2).
- **Not used:** OpenStax Appendix G gives calcite CaCO₃ as −1220.0 kJ/mol, which disagrees with other tables
  (about −1207); the lime-kiln example was dropped.

Per gram (COMPUTED with course molar masses): CH₄ 890.8/16.04 = 55.54 kJ/g; C₃H₈ 2219.2/44.10 = 50.32; isooctane
5465.5/114.23 = 47.85; ethanol 1366.8/46.07 = 29.67; H₂ 285.8/2.02 = 141.49; C 393.5/12.01 = 32.76.

## Everyday and Texas data

| Item | Value | Source | Verdict |
|---|---|---|---|
| Texas highest temperature | 120 °F, Seymour, August 12, 1936; Monahans, June 28, 1994 | Office of the Texas State Climatologist (Texas A&M), Texas Extreme Records table | CONFIRMED |
| Texas lowest temperature | −23 °F, Tulia, February 12, 1899; Seminole, February 8, 1933 | same table | CONFIRMED |
| 1991–2020 annual normals (°F): max / min / mean daily range | Galveston Scholes Field 78.8 / 65.8 / 13.0; Houston Intercontinental 80.4 / 60.5 / 19.9; El Paso Intl 78.6 / 53.8 / 24.8; Amarillo 72.5 / 44.9 / 27.6 | NOAA NCEI, dataset normals-annualseasonal-1991-2020, stations USW00012923, USW00012960, USW00023044, USW00023047 (ANN-TMAX-NORMAL, ANN-TMIN-NORMAL, ANN-DUTR-NORMAL) | CONFIRMED (API read) |
| July normals (°F) max/min | Galveston 91.3/79.7; El Paso 95.8/73.0; Amarillo 92.9/66.4; Houston 94.5/75.7 | NCEI normals-monthly-1991-2020 | CONFIRMED |
| Elevations | Galveston 1.5 m; El Paso 1,194 m; Amarillo 1,093 m | NCEI station metadata | CONFIRMED |
| Galveston Pier 21, Aug 5–11, 2024, hourly | water 31.3–33.5 °C, daily ranges 0.8–1.9 °C; air 27.9–33.9 °C, daily ranges 3.1–6.0 °C | NOAA CO-OPS station 8771450, products water_temperature and air_temperature, metric, LST/LDT | CONFIRMED (API read); used only in a mission |
| Car fuel use | "only 12–30% of the energy put into a conventional car is used" to move it; combined city/highway: engine losses 68–72%, power to wheels 16–25% | U.S. DOE Vehicle Technologies Office, Fact of the Week #1044 (August 27, 2018), from the DOE/EPA Fuel Economy Guide | CONFIRMED at https://www.energy.gov/cmei/vehicles/articles/fotw-1044-august-27-2018-12-30-energy-put-conventional-car-used-move-car (the older URL returns 404) |
| Natural gas | methane is its largest component; odorants (mercaptan) are added so leaks can be detected | U.S. EIA, Natural gas explained, https://www.eia.gov/energyexplained/natural-gas/ | CONFIRMED |
| Propane | stored and carried as a liquid in pressurized containers; many rural homes have no natural gas service; mercaptan is added | U.S. EIA, Energy Kids: Propane, https://www.eia.gov/kids/energy-sources/propane/ | CONFIRMED |
| Sea breeze | light reaches 150 to 200 m into clear tropical water, but the sun's rays are confined to a few inches of dry ground; mixing spreads heat through the water | NOAA NWS JetStream, Sea breeze, as hosted at https://cimss.ssec.wisc.edu/sage/oceanography/lesson3/ocean/seabreezes.htm | CONFIRMED |
| Ethanol boils | 351.5 K (78.4 °C) | NIST Chemistry WebBook, ethanol, phase change data | CONFIRMED |
| Sweat in a day | OpenStax 10.3: "In very hot climates, we can lose as much as 1.5 L of sweat per day." Physiology sources report rates above 1 L per hour in heat | OpenStax 10.3; the reviewers' sources (NCBI NBK236237; Sports Med. 2015, doi 10.1007/s40279-015-0395-7, not opened here) | The page now calls 1.5 L OpenStax's example, not a maximum |
| Steam versus water at 100 °C | 1 g of steam condensing releases 2.26 kJ; 1 g of water cooling from 100 to 37 °C releases 0.26 kJ | computed from OpenStax 10.3 values | COMPUTED; the page states only the comparison, not a medical claim |
| Methane's 890.8 kJ and condensing | 2 mol of H₂O(g) condensing at 25 °C releases 88.0 kJ (2 × 44.0) | OpenStax 5.3 (−571.6 and −483.6 kJ for 2H₂O(l) and 2H₂O(g)) | COMPUTED |
| Coldest lab temperature | effective 38 pK (rubidium Bose–Einstein condensate, Bremen drop tower) | Deppner and others, Phys. Rev. Lett. 127, 100401 (2021), DOI checked with Crossref | CONFIRMED; the page says "effective" temperature, from how slowly the atoms move |
| Sun's surface | 5,772 K, nominal effective temperature | Prša and others, IAU 2015 Resolution B3, Astron. J. 152, 41 (2016), DOI checked | CONFIRMED |
| Liquid nitrogen boils | 77.3 K (77.34, TRC) | NIST Chemistry WebBook, nitrogen, phase change data | CONFIRMED; page says "about 77 K" |
| Dry ice sublimes | −78.5 °C | Unit 4 glossary "sublimation" (copied) | CONFIRMED as course value |
| Kelvin conversion | K = °C + 273.15; K = (°F − 32) × 5/9 + 273.15 | Unit 7 reading 7.4 | course value |
| USDA poultry | 165 °F safe minimum internal temperature | USDA FSIS chart | **NOT OPENED in this session**: not used on a page |

## Models (labelled on the pages)

- Two blocks in contact (10.1): heat flow proportional to the temperature difference (Newton's law form), no heat lost to
  the room unless the "room" switch is on. MODEL.
- Air conditioner ledger (10.1): an illustrative unit that removes 3 J from the house for every 1 J of electrical energy
  and releases 4 J outdoors. MODEL, not measured data; the page says so. The first-law sum is exact.
- Coffee-cup calorimeter (10.3): mixing to the computed final temperature, with an optional heat leak to the room at a
  stated rate so students see how an open cup biases the result. MODEL.
- Energy diagrams (10.4): ΔH values are sourced. The simulation draws ΔH to one scale for all five reactions (2,800 kJ spans
  55% of the height); the activation-energy hump is not to scale. Mission diagrams are labelled sketches, not to scale.
- Dissolving (10.3): the final temperature from the very dilute enthalpy of solution; the page says real values differ a
  little at these concentrations. MODEL.
- Heating curve (10.4): constant heater power, no heat lost; values from OpenStax 10.3. MODEL.

## Course molar masses (U2.chem, CIAAW abridged, rounded to two decimals), COMPUTED

Emil's decision (2026-12-16): print and compute with two decimals, as Units 5 and 6 do (water 18.02). `U2.thermo.mm` rounds
U2.chem's value to two decimals, and every page uses it.

H₂O 18.02 · CH₄ 16.04 · C₃H₈ 44.10 · C₈H₁₈ 114.23 · C₂H₅OH 46.07 · H₂ 2.02 · C 12.01 · NH₄NO₃ 80.04 ·
KCl 74.55 · NaCl 58.44 · NaOH 40.00 · Fe 55.85 · Fe₂O₃ 159.69 · C₆H₁₂O₆ 180.16 · O₂ 32.00 · CO₂ 44.01
