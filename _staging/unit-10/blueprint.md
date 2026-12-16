# Unit 10 blueprint: Thermochemistry (staged)

Status: plan for Phase 2, written with the staged lessons. Every number traces to `research/r10-sources.md`. Phase 2 turns
this file into `unit10/blueprint.html` in the format of `unit8/blueprint.html`.

Grade 10 on-level, Honors optional. 19 TAC §112.43(c)(13). About 11 class periods: five lessons of two periods and one
for the case file. Units: J, kJ, °C, K, g, mol; °F only where the source reports it (Texas weather), with °C beside it.

## 1. The package

Five readings, five mission sets, one case file (approved, written in Phase 2 once its data is sourced), this blueprint and the unit index. Each lesson's
item bank holds 20 items: 12 in the reading and 8 kept for the later slide deck. Writing happens in notebooks; pages offer
choices, numbers, sliders and reveals, never text boxes. No worksheets.

Design rules, as in Unit 8:
- Every number is computed by one module, `U2.thermo` (`src/unit10/thermo.js`), from data in `src/unit10/common.js`, so
  the same value appears on every surface. `tests/unit10.test.js` recomputes every printed value.
- Every numeric task lists its common wrong numbers, each named by a slip (`U2.thermo.SLIP`): ΔT taken as a final
  temperature, a missing minus sign, kilojoules and joules mixed, the solute's mass left out of the solution, the metal's
  specific heat used for the water, a heat divided where it should be multiplied, a ΔH not scaled by the moles, a reversed
  equation that kept its sign. A test checks that none falls inside the answer's tolerance.
- Sign convention throughout: q is positive when the named object or system gains energy. For a process in a calorimeter,
  q(process) = −q(solution). ΔH < 0 exothermic, ΔH > 0 endothermic.
- Every specific heat names its substance and state; every ΔH names the equation it belongs to.

## 2. Standards

Exact wording of 19 TAC §112.43(c)(13): "The student understands the energy changes that occur in chemical reactions."

| Student expectation | Mastery evidence | Where |
|---|---|---|
| C.13(A) explain everyday examples that illustrate the four laws of thermodynamics; | Tells heat from temperature and thermal energy and names the system and surroundings. Explains thermal equilibrium and why a thermometer works (zeroth law); traces energy through an everyday change and balances the account (first law); explains why heat flows on its own from hot to cold and why an air conditioner needs electricity and no engine turns all its fuel energy into motion (second law); explains why no process reaches 0 K, using the coldest lab temperature, and states the entropy form (third law). | 10.1; case file |
| C.13(B) investigate the process of heat transfer using calorimetry; | Describes a coffee-cup calorimeter and states its assumptions. Uses q(lost) = −q(gained) to find a metal's specific heat and identify it, and the heat of dissolving or neutralization per gram and per mole. Names sources of error and the direction each biases the result. | 10.3; case file |
| C.13(C) classify processes as exothermic or endothermic and represent energy changes that occur in chemical reactions using thermochemical equations or graphical analysis; and | Classifies physical and chemical processes from the temperature change of the surroundings. Reads a heating curve. Draws and reads energy diagrams with ΔH and activation energy. Explains exo and endo with bonds broken and formed. Reads, scales and reverses thermochemical equations and uses them with mole ratios to find heat from a mass. | 10.4, 10.5; case file |
| C.13(D) perform calculations involving heat, mass, temperature change, and specific heat. | Uses q = mcΔT for q, m, c or ΔT, with the sign of q; compares substances from specific heats; explains everyday effects of water's high specific heat with Texas climate data, naming the other factors. | 10.2, 10.3; case file |

Practices used most: 1(C) safety (cold packs and hot packs sealed; sodium hydroxide only as data or a teacher
demonstration; nothing tasted; hot plates and boiling water handled with tongs and goggles); 1(D), 1(E) thermometers,
balances and calorimeters in SI units; 1(F), 2(B) temperature–time traces and their errors; 2(A) models and their limits
(the block model, energy diagrams not to scale); 2(C) every calculation; 3(A) explanations from data (Texas normals,
calorimetry); 3(C) the summaries and the case file; 4(A) critique of a claim (an air conditioner "makes cold"); 4(B) the
coldest temperature and how fuel energy is used.

Boundaries. Enthalpy of formation tables, Hess's law and bond-energy arithmetic are not in C.13: Hess's law appears only in
an Honors box in 10.5, bond energies only qualitatively in 10.4. Entropy appears only in words ("energy spreads out"), and
the entropy form of the third law is stated once. Gibbs energy, ΔU = q + w and bomb calorimetry are not taught; a bomb
calorimeter appears in one Honors note. Phase-change calculations (q = nΔHfus) are core only in the heating-curve worked
examples of 10.4, since C.13(C) names graphical analysis; the full five-step heating-curve sum is Honors. Reaction rates and
catalysts are not taught; activation energy appears only as the hump on an energy diagram. Nuclear energy is Unit 11.

## 3. Lesson map and pacing

| Lesson | TEKS | Periods | Core interactives | Mission tabs |
|---|---|---|---|---|
| 10.1 Energy, heat and the four laws | C.13(A) | 2 | Two blocks in contact (heat flow, equilibrium, energy account); the air conditioner's energy ledger; the temperature ladder from the Sun to 38 pK | Heat or temperature?, Which law?, Follow the energy |
| 10.2 Specific heat | C.13(D) | 2 | Same heat, different substances; the q = mcΔT bench; Texas temperature ranges (NOAA normals) | Heat it up, Find the unknown, Coast and desert |
| 10.3 Calorimetry | C.13(B) C.13(D) | 2 | Coffee-cup calorimeter with a hot metal (lid on or off); dissolving in a calorimeter (cold pack, salts); the error bench | Identify the metal, Hot pack or cold pack, What went wrong? |
| 10.4 Exothermic and endothermic | C.13(C) | 2 | The process sorter; heating curve of water; energy diagrams | Which way does heat flow?, Read the heating curve, Read the diagram |
| 10.5 Thermochemical equations | C.13(C) C.9(C) | 2 | Scale and reverse an equation; the fuel calculator; Hess's staircase (Honors) | Read the equation, Heat from a mass, Compare the fuels |
| Case file (Phase 2) | All | 1 | see section 9 | case file |

Teach in order: 10.1 names heat and the laws; 10.2 puts a number on heat; 10.3 measures it; 10.4 classifies and draws it;
10.5 writes it into equations and scales it with moles. Reading sections carry their objective's number (§10.1.1 to
§10.5.4).

## 4. Lesson 10.1 · Energy, heat and the four laws of thermodynamics

**Driving question.** On a 100 °F Texas afternoon, an air conditioner keeps a house at 75 °F. Heat flows on its own from
hot to cold, so how does the unit push heat out of the cool house into the hotter air outside, and what does it cost?

| ID | Students will | TEKS | Reading |
|---|---|---|---|
| 10.1.1 | Distinguish heat, temperature and thermal energy, name the system and the surroundings, and convert among J, kJ, cal and Cal. | C.13(A) 1(E) | §10.1.1 |
| 10.1.2 | Explain thermal equilibrium and the zeroth law with everyday examples, such as why a thermometer works. | C.13(A) | §10.1.2 |
| 10.1.3 | Explain the first law with everyday energy conversions, accounting for energy that leaves the system. | C.13(A) 2(C) | §10.1.3 |
| 10.1.4 | Explain the second law (heat flows on its own from hot to cold; no engine turns all its fuel energy into work) and the third law (0 K can be approached but not reached) with everyday examples. | C.13(A) 4(B) | §10.1.4 |

Evidence and model. Definitions follow OpenStax Chemistry 2e 5.1 and 5.2; the zeroth law follows OpenStax University
Physics 2, 1.1; the second and third laws OpenStax Chemistry 2e 16.3. 1 cal = 4.184 J exactly; 1 Cal = 1 kcal. Cars: DOE says
only 12 to 30% of a conventional car's fuel energy moves it (combined driving: 16 to 25% to the wheels, engine losses 68 to
72%). The air conditioner ledger is a stated model (3 J removed per 1 J of electricity, 4 J released outdoors). Temperature
ladder: the Sun's surface 5,772 K (IAU), Texas's record high 120 °F (322 K) and low −23 °F (243 K) (Office of the Texas State
Climatologist), dry ice −78.5 °C (Unit 4), liquid nitrogen about 77 K (NIST), and the coldest lab temperature, an effective
38 pK (Deppner and others, 2021).

| Misconception | Evidence that corrects it |
|---|---|
| Heat and temperature are the same thing. | A bathtub of warm water holds far more thermal energy than a cup of boiling water; touch each to a cold object and the tub can transfer more heat. Temperature measures the average kinetic energy (Unit 7). |
| Cold flows into things; an air conditioner makes cold. | Only heat (energy) flows. The unit moves heat out of the house and releases it, plus the electrical energy, outdoors. |
| A thermometer measures its own temperature, so it cannot be trusted. | Zeroth law: once the thermometer stops changing, it is at the temperature of what it touches. |
| Energy gets used up. | First law: the energy of a car's fuel ends as motion and thermal energy in the engine, exhaust and air; none disappears. |
| A better engine could turn all of its fuel's energy into motion. | Second law: some heat must always flow to the cooler surroundings. Real cars use 12 to 30%. |
| With good enough equipment, scientists could reach absolute zero. | The record is an effective 38 pK, not 0 K; every cooling step removes a smaller share of what is left (third law). |

Surfaces. Reading §10.1, about 20 paragraphs, each with a simpler version: Energy, heat and temperature; System and
surroundings; Units of energy; Thermal equilibrium (zeroth law); Energy is conserved (first law); Heat flows downhill
(second law); The air conditioner; No one reaches 0 K (third law); Review. About nine worked examples in three sets (energy
units; balancing an energy account; the air conditioner's ledger). Honors box: entropy, the spreading of energy.

Models: two blocks in contact; the air conditioner ledger; the temperature ladder.
Missions: Heat or temperature? (5 cases); Which law? (5 cases, one per law plus a car engine); Follow the energy (5 cases).

## 5. Lesson 10.2 · Specific heat

**Driving question.** Galveston and El Paso have almost the same average daily high, 78.8 °F and 78.6 °F (NOAA 1991–2020
normals), yet El Paso's nights are much cooler: its average daily range is 24.8 °F against Galveston's 13.0 °F. Why does
the coast cool off so little at night?

| ID | Students will | TEKS | Reading |
|---|---|---|---|
| 10.2.1 | Define specific heat and use it to compare how substances warm, from data in a table. | C.13(D) | §10.2.1 |
| 10.2.2 | Calculate heat with q = mcΔT, using the sign of q to tell heat absorbed from heat released. | C.13(D) 2(C) | §10.2.2 |
| 10.2.3 | Rearrange q = mcΔT to find a mass, a specific heat or a temperature change, and identify a metal from its specific heat. | C.13(D) 2(C) | §10.2.3 |
| 10.2.4 | Explain everyday effects of water's high specific heat, using Texas climate data, and name the other factors at work. | C.13(D) 3(A) | §10.2.4 |

Evidence and model. Specific heats from OpenStax Table 5.1 (water 4.184, ethanol 2.376, ice 2.093, air 1.007, aluminum
0.897, iron 0.449, copper 0.385, lead 0.130, gold 0.129 J/(g·°C)). A change of 1 °C equals a change of 1 K, so ΔT has the
same number in both. Climate: NOAA NCEI 1991–2020 annual normals, Galveston, Houston, El Paso and Amarillo, with July values;
the page names dry air, clear skies and elevation (El Paso 1,194 m) as other reasons for the desert's wide range, so the
specific heat of water is one reason, not the only one.

| Misconception | Evidence that corrects it |
|---|---|
| The same heat raises every substance's temperature by the same amount. | 1,000 J raises 100 g of water 2.4 °C, 100 g of aluminum 11.1 °C and 100 g of copper 26.0 °C. |
| A substance with a high specific heat is hotter. | Specific heat says how much energy a degree costs, not how hot something is. |
| Metal feels colder than wood at the same temperature because it is colder. | Both are at room temperature; metal conducts heat away from the hand faster. (Conductivity is named, not taught.) |
| ΔT is the final temperature. | ΔT = Tfinal − Tinitial; the slips name this mistake. |
| Water's specific heat alone explains coastal weather. | El Paso is also dry, clear and high; the page lists the factors and asks which the data can and cannot separate. |

Surfaces. Reading §10.2, about 20 paragraphs: What specific heat measures; Comparing substances; q = mcΔT; The sign of q;
Solving for m, c or ΔT; Identify the metal; Water's large specific heat; Coast and desert; Review. Nine worked examples in
three sets (heat absorbed or released, with sign; finding c and naming the metal; finding ΔT or a mass). Honors box:
molar heat capacity, and why metals line up near 25 J/(mol·°C).

Models: same heat, different substances; the q = mcΔT bench; Texas temperature ranges.
Missions: Heat it up (5 cases); Find the unknown (4 cases); Coast and desert (4 cases, including the Galveston Pier 21 week
of August 2024 from NOAA CO-OPS).

## 6. Lesson 10.3 · Calorimetry

**Driving question.** An instant cold pack holds no ice and plugs into nothing, yet squeezing it makes it cold enough to
soothe a sprain. Where does its "cold" come from, and how do chemists measure the heat a process absorbs or releases?

| ID | Students will | TEKS | Reading |
|---|---|---|---|
| 10.3.1 | Describe a coffee-cup calorimeter and explain why the heat lost by one part equals the heat gained by the other, stating the assumptions. | C.13(B) | §10.3.1 |
| 10.3.2 | Measure a metal's specific heat in a calorimetry investigation and identify the metal. | C.13(B) C.13(D) 2(C) | §10.3.2 |
| 10.3.3 | Find the heat of dissolving or of neutralization from the temperature change of the solution, per gram and per mole. | C.13(B) C.13(C) 2(C) | §10.3.3 |
| 10.3.4 | Identify sources of error in a coffee-cup calorimeter and the direction each biases the result. | C.13(B) 2(B) | §10.3.4 |

Evidence and model. OpenStax 5.2: q(process) = −q(solution) only if the calorimeter absorbs no heat and exchanges none with
the outside; the solution is treated as water (c 4.184, density 1.0 g/mL); coffee-cup calorimeters are less accurate.
Enthalpies of solution at infinite dilution, 25 °C (CRC from NSRDS-NBS 2): NH₄NO₃ +25.69, KCl +17.22, NaCl +3.88,
NaOH −44.51 kJ/mol. OpenStax's cold-pack example (3.21 g NH₄NO₃ in 50.0 g water, 24.9 to 20.3 °C) gives +26 kJ/mol (25.5 before rounding).
Neutralization: about −58 kJ per mole of water formed (OpenStax). The calorimeter simulation is a model with a stated heat
leak when the lid is off.

| Misconception | Evidence that corrects it |
|---|---|
| A cold pack releases cold. | It absorbs heat from the water in it, and then from your skin: q(process) > 0, q(water) < 0. |
| The final temperature is halfway between the starting temperatures. | 50.0 g of iron at 100.0 °C in 100.0 g of water at 22.0 °C ends near 26 °C, because water's specific heat is about nine times iron's. |
| The mass of the solution is the mass of the water. | Add the solute's mass: 50.0 g water + 3.21 g salt = 53.2 g. |
| Heat lost to the air makes the measured heat too large. | Heat that escapes is not counted, so the measured heat of an exothermic process comes out too small. |
| A temperature drop means the process released heat. | The solution lost heat to the process: the process absorbed it. |

Surfaces. Reading §10.3, about 20 paragraphs: The coffee-cup calorimeter; System and surroundings in the cup; Heat lost equals
heat gained; Identify the metal; Investigate: identify a metal (a student investigation planned in the notebook,
with safety, procedure, data and error analysis; not a worksheet); Cold packs and hot packs; Per gram and per mole; Neutralization; What can go wrong; Review.
Nine worked examples in three sets (final temperature of a mix and c of a metal; heat of dissolving per mole; error
direction). Honors box: the bomb calorimeter and why its heat is not quite ΔH.

Safety. Students dissolve only ammonium nitrate, potassium chloride and sodium chloride, in small amounts, with goggles;
ammonium nitrate is an oxidizer and is never heated. Sodium hydroxide is corrosive and appears only as data or a teacher
demonstration. Commercial hot and cold packs stay sealed. Nothing is tasted.

Models: coffee-cup calorimeter with a hot metal; dissolving in a calorimeter; the error bench.
Missions: Identify the metal (4 cases); Hot pack or cold pack (5 cases); What went wrong? (4 cases).

## 7. Lesson 10.4 · Exothermic and endothermic processes

**Driving question.** On an August afternoon in Houston, sweat cools a runner as it evaporates. In December at a Panhandle
football game, an iron hand warmer heats a fan's hands. Both happen at the skin. Which process absorbs heat, which releases
it, and how can a graph show the difference?

| ID | Students will | TEKS | Reading |
|---|---|---|---|
| 10.4.1 | Classify physical and chemical processes as exothermic or endothermic from the temperature change of the surroundings, naming the system and the direction of heat flow. | C.13(C) | §10.4.1 |
| 10.4.2 | Explain why melting and vaporizing absorb energy and freezing and condensing release it, and read a heating curve: sloped parts change temperature, flat parts change phase. | C.13(C) 2(C) | §10.4.2 |
| 10.4.3 | Draw and read energy diagrams showing reactants, products, ΔH and activation energy for exothermic and endothermic reactions. | C.13(C) 2(A) | §10.4.3 |
| 10.4.4 | Explain with bonds why a reaction is exothermic or endothermic: breaking bonds absorbs energy and forming bonds releases it. | C.13(C) | §10.4.4 |

Evidence and model. Water: ΔHfus 6.01 kJ/mol (333.5 J/g), ΔHvap 40.67 kJ/mol at 100 °C (2,256.9 J/g); c ice 2.09, water
4.184, steam 1.86 (OpenStax 10.3); OpenStax's example of 1.5 L of sweat in a day in a very hot climate, ΔHvap 43.46 kJ/mol at 37 °C. Iron hand
warmer 4Fe + 3O₂ → 2Fe₂O₃, ΔH = −1648.4 kJ; methane −890.8; decomposing water +571.6; ammonium nitrate dissolving +25.69;
photosynthesis about +2,800 kJ per mole of glucose. Energy diagrams: in the simulation ΔH is drawn to one scale shared by all five reactions; mission diagrams are sketches; activation energy not
to scale.

| Misconception | Evidence that corrects it |
|---|---|
| Temperature keeps rising while ice melts on a hot plate. | The heating curve is flat at 0 °C: the energy goes into separating molecules, not into speeding them up. |
| Boiling is exothermic because it involves heat. | Boiling absorbs 40.67 kJ per mole; condensing releases the same. |
| Breaking bonds releases energy. | Breaking any bond absorbs energy; a reaction is exothermic when the bonds formed release more than the bonds broken absorb. |
| An exothermic reaction needs no energy to start. | Methane needs a spark: the activation-energy hump comes first, whatever the sign of ΔH. |
| A process that feels cold is exothermic because heat leaves you. | Heat leaves your skin because the process (the system) absorbs it: endothermic. |

Surfaces. Reading §10.4, about 20 paragraphs: System, surroundings and the sign; Classify by the thermometer; Phase changes;
The heating curve; Energy diagrams; Activation energy; Bonds broken, bonds formed; Review. Nine worked examples in three sets
(classify and sign; heating-curve segments; reading a diagram). Honors box: the full heating-curve sum, ice at −10 °C to steam
at 110 °C.

Models: the process sorter; the heating curve of water; energy diagrams.
Missions: Which way does heat flow? (6 cases); Read the heating curve (4 cases); Read the diagram (4 cases).

## 8. Lesson 10.5 · Thermochemical equations

**Driving question.** Texas cities pipe natural gas, which is mostly methane, while many rural homes burn propane from a
tank. Per mole, propane releases about two and a half times as much heat as methane. Does that make it the better fuel per
gram?

| ID | Students will | TEKS | Reading |
|---|---|---|---|
| 10.5.1 | Read a thermochemical equation: the sign of ΔH, the moles it refers to, and why states matter. | C.13(C) | §10.5.1 |
| 10.5.2 | Change ΔH when an equation is multiplied, divided or reversed. | C.13(C) | §10.5.2 |
| 10.5.3 | Calculate the heat released or absorbed by a given mass of reactant or product, using ΔH and mole ratios. | C.13(C) C.9(C) 2(C) | §10.5.3 |
| 10.5.4 | Compare fuels by the heat released per mole and per gram, using thermochemical data. | C.13(C) 2(C) 4(B) | §10.5.4 |

Evidence and model. ΔH values from OpenStax Table 5.2 (methane −890.8, hydrogen −285.8, ethanol −1366.8, carbon −393.5, CO
−283.0, isooctane −5465.5 kJ/mol) and NIST (propane −2219.2 kJ/mol); H₂O(l) against H₂O(g), −285.8 against −241.8 kJ per mole of
hydrogen. Per gram (course molar masses): methane 55.5, propane 50.3, isooctane 47.8, ethanol 29.7, hydrogen 141.8 kJ/g.
Hess staircase (Honors): C → CO, −110.5 kJ.

| Misconception | Evidence that corrects it |
|---|---|
| ΔH belongs to one molecule. | ΔH is per mole of reaction as written: −890.8 kJ for 1 mol CH₄ with 2 mol O₂. |
| Doubling the equation leaves ΔH unchanged. | ΔH is extensive: 2CH₄ + 4O₂ → … has ΔH = −1781.6 kJ. |
| Reversing a reaction keeps the sign. | Decomposing water is +571.6 kJ, the reverse of burning hydrogen. |
| The fuel with the larger ΔH per mole gives more heat per gram. | Propane 2219.2 kJ/mol but 50.3 kJ/g; methane 890.8 kJ/mol but 55.5 kJ/g. |
| The state of water does not matter. | Forming H₂O(g) releases 241.8 kJ per mole of H₂, forming H₂O(l) 285.8. |

Surfaces. Reading §10.5, about 20 paragraphs: Reading a thermochemical equation; States matter; Scaling ΔH; Reversing;
Heat from a mass; Heat to make a mass; Per mole and per gram; Review. Twelve worked examples in four sets (read and scale;
reverse; heat from grams; per gram). Honors box: Hess's law, the staircase from carbon to carbon dioxide.

Safety. Gas appliances: a gas smell means leave and call from outside. Fuels appear only as data and simulations.

Models: scale and reverse; the fuel calculator; Hess's staircase (Honors).
Missions: Read the equation (5 cases); Heat from a mass (4 cases); Compare the fuels (4 cases).

## 9. Case file (approved; written in Phase 2)

Working title: **"Ice for August practice."** A high school athletic trainer prepares a cold-water immersion tub for
two-a-day practices in August. Six files: (1) the laws, heat flowing from a hot athlete into the water (C.13(A));
(2) the tub's water warming, q = mcΔT (C.13(D)); (3) how much ice to add, calorimetry with melting (C.13(B)); (4) ice melting
and sweat evaporating, endothermic, and a heating curve (C.13(C)); (5) the body's heat from glucose, a thermochemical
equation (C.13(C)); (6) a recommendation written in the notebook. **Decision (Emil, 2026-12-16):** approved if its source data is found in
Phase 2. The medical facts (water temperature range for immersion, cooling rates, Texas rules) are not yet sourced; it stays
an outline until they are. Alternative if they cannot be sourced: "Propane or natural gas for the field house."

## 10. Alignment matrix (items per objective per surface)

| Objective | Reading checks | Slide items | Mission cases |
|---|---|---|---|
| 10.1.1 to 10.1.4 | 3 + 3 + 3 + 3 | 2 each | 15 |
| 10.2.1 to 10.2.4 | 3 each | 2 each | 13 |
| 10.3.1 to 10.3.4 | 3 each | 2 each | 13 |
| 10.4.1 to 10.4.4 | 3 each | 2 each | 14 |
| 10.5.1 to 10.5.4 | 3 each | 2 each | 13 |

Counts are targets; `items.js` and `missions.js` hold the final numbers (see README).

## 11. Data and accuracy

Every value and its source: `research/r10-sources.md`. Rounding is fixed once per quantity in `common.js` and used everywhere.
Values that could not be confirmed (calcium chloride's heat of solution, glucose's combustion to better than "about 2,800 kJ",
the USDA poultry temperature) are not printed.
