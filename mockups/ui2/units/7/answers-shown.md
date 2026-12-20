# Unit 7: mission answers that a model of the reading shows

Decision (taken in the teacher's place; it replaces D5, "carried over unchanged, list only"): every mission question
stays as it is. A model of the reading does not show a mission's answer while the student has not solved that task.
The fix is display only and lives in the lesson page (guard.js, with this unit's `guards.json`): no question, given
value, answer, tolerance, reading text or model code is changed.

How the list is made: `leaks.js` drives every model of the lesson's reading the way a student can (each button, each
list option, each slider to its ends and between, then each number the lesson's missions give dialed in) with the
guards off, and compares every number the model shows (readouts, text, number boxes, and the text it draws into a
canvas or svg) with every number answer of the missions. A match: the answer would be accepted, and the two are one
number to the coarser of their precisions. Whole numbers under 10 are left out. The data is `answers-shown.json`; this
page is written from it (`leaklist.py`). The build fails when a match is not classified there, or when a closed one
is still on screen (`leaks.js --gate`, run by `build.sh`).

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the
task asks the student to work out; **coincidence** the same digits, a different quantity. Closed: **guard** the
readout (and any canvas label) shows a note in place of the number until that task is solved, naming the task
("Solve Launch day, task 3 first") where that fits on one line, else "Solve the mission first" with the name as its tooltip;
**preset** the model opens on another of its own presets; **residual** left as it is, reason given.

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 7.1 The kinetic molecular theory | 5 | 94 | 6 | 4 |
| 7.2 Gas pressure | 5 | 115 | 12 | 10 |
| 7.3 Pressure and volume: Boyle’s law | 4 | 92 | 12 | 10 |
| 7.4 Temperature: Charles’s and Gay-Lussac’s laws | 4 | 141 | 12 | 4 |
| 7.5 The ideal gas law | 6 | 326 | 12 | 10 |
| 7.6 Dalton’s law of partial pressures | 4 | 152 | 11 | 6 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 7.1 | Energy and speed · e-3 | 3.984 times | `postSort` `button.btn`, "4" as it opens; `pathBox` its source note, "4" as it opens; `diffuseBox` its source note, "4" as it opens | coincidence | **coincidence**: the whole number 4 | not needed |
| 7.1 | Energy and speed · e-3 | 3.984 times | `realBox` any readout (its particles move), "4" after 80 K (Touching a neighbor) | coincidence | **coincidence**: the real-gas box's count of particles touching a neighbor, which changes as they move; the case asks for a ratio of speeds | not needed |
| 7.2 | Barometer readings · activity task 1 | 101.3 kPa | `canSim` readout "Inside the can", "101.3" as it opens; `canSim` readout "Outside: the air", "101.3" as it opens; `canSim` its message line, "101.3" as it opens; `baroSim` readout "Pressure", "101.3" as it opens | read off the model | **give-away**: the reading's table of places gives Galveston 101.3 kPa (760 mm Hg, 1.000 atm), the standard pressure the models start at | residual |
| 7.2 | Barometer readings · activity task 3 | 0.7789 atm | `baroSim` readout "Atmospheres", "0.779" after McDonald Obs. | read off the model | **give-away**: the reading's table of places gives McDonald Observatory 78.9 kPa, 592 mm Hg, 0.779 atm | residual |
| 7.2 | Gauge and absolute · g-1 | 49.7 psi | `gaugeSim` readout "Absolute, inside", "49.7" as it opens | give-away | **give-away**: worked example: 35 psi + 14.70 psi = 49.7 psi absolute, the case's own tire | residual |
| 7.2 | Gauge and absolute · g-3 | 38.22 psi | `gaugeSim` readout "Gauge reading", "38.2" after McDonald Obs.; `gaugeSim` its message line, "38.2" after McDonald Obs. | read off the model | **give-away**: the case is a calculation (absolute pressure kept, the new air pressure subtracted); the gauge model at McDonald Obs. shows the result | guard `7.2-g3` |
| 7.2 | Gauge and absolute · g-4 | 79.6 kPa | `canSim` readout "Inside the can", "79.6" after Gas only cools; `canSim` its message line, "79.6" after Gas only cools | give-away | **give-away**: worked example 1: 101.325 kPa × 293.15 K ÷ 373.15 K = 79.6 kPa, and a quick check offers about 79.6 kPa | residual |
| 7.3 | Boyle’s law · b-2 | 20 mL | `pistonBox` its source note, "20" as it opens; `syringeSim` a button, "20" as it opens; `syringeSim` its drawing (canvas), "20" as it opens | coincidence | **coincidence**: the syringe's 20 mL setting | not needed |
| 7.3 | Free or taut · t-1 | 1.921 L | `chipSim` its message line, "1.92" after McDonald Observatory; `chipSim` its drawing (canvas), "1.92" after McDonald Observatory; `chipSim` readout "Volume of the gas", "1.92" after If it could stretch | give-away | **give-away**: the text: 1.92 L for gas that filled 1.50 L in Houston, and a quick check | residual |
| 7.3 | Free or taut · t-2 | 91.91 kPa | `chipSim` readout "Gas inside", "91.9" after McDonald Observatory; `chipSim` its message line, "91.9" after McDonald Observatory; `chipSim` its drawing (canvas), "91.9" after McDonald Observatory | give-away | **give-away**: the text's figure: taut at 1.65 L, 91.9 kPa inside | residual |
| 7.3 | Free or taut · t-2 | 91.91 kPa | `pistonBox` readout "Volume", "92" after + (Volume) | give-away | **coincidence**: the piston box's volume, in percent of full, read while its piston still moves after Play; the case asks for a pressure in kPa | not needed |
| 7.3 | Syringe data · activity task 2 | 1953 kPa·mL | `syringeSim` its table, "1953" after Record reading | give-away | **give-away**: the text's worked example 1 works it out (195.3 kPa × 10.0 mL = 1,953 kPa·mL), and the text and a quick check repeat it; the reading's syringe and the activity's own work out P × V as each reading is recorded | residual |
| 7.4 | A night in a norther · activity task 2 | 25.73 psi | `tireSim` readout "Gauge reading", "25.7" after Midnight | read off the model | **give-away**: was read off, by design after Task 1: the activity's own tire model shows the night only once Task 1 is solved, but the reading's copy shows it from the start | guard `7.4-night2` |
| 7.4 | A night in a norther · activity task 3 | 30.01 psi | `tireSim` its drawing (canvas), "30" as it opens; `tireSim` readout "Air and tire", "30" after 6 AM | coincidence | **coincidence**: the 6 AM temperature, 30 °F | not needed |
| 7.4 | Four baths · activity task 1 | 1.018 mL/K | `bathSim` its table, "1.018" after Record reading | give-away | **give-away**: the reading's bath model works out V/T as each reading is recorded (the activity's own bath model does too: see Residual) | guard `7.4-bath1` |
| 7.5 | Launch day · activity task 1 | 1767 L | `idealSim` `p.u7eq`, "1767" as it opens; `idealSim` a number box, "1767" as it opens; `idealSim` readout "Answer", "1767" after V | give-away | **give-away**: the text's worked example 4 works out the launch balloon: 1,767 L of helium at 101.325 kPa and 15 °C is 74.7 mol, and the text gives the 1,767 L. The calculator opens on that example (its launch preset), so the preset stays as published | residual |
| 7.5 | Launch day · activity task 2 | 74.74 mol | `idealSim` readout "Answer", "74.74" as it opens; `idealSim` `p.u7eq`, "74.74" as it opens; `idealSim` a number box, "74.74" after P | give-away | **give-away**: the text's worked example 4 works out the launch balloon: 1,767 L of helium at 101.325 kPa and 15 °C is 74.7 mol, and the text gives the 1,767 L. The calculator opens on that example (its launch preset), so the preset stays as published | residual |
| 7.5 | Launch day · activity task 3 | 6.29 × launch | `balloonSim` readout "V / V0", "6.29" after 15; `balloonSim` its message line, "6.29" after 15 | read off the model | **give-away**: was read off: the task asks the student to read P and T in the model and work out the factor; the reading's balloon shows the factor itself | guard `7.5-launch3` |
| 7.5 | Launch day · activity task 4 | 2.769 m | `balloonSim` readout "Diameter", "2.77" after 15; `balloonSim` its text, "2.77" after 15 | give-away | **give-away**: the reading's balloon shows the width at 15 km; the activity's own balloon stays at launch size until this task | guard `7.5-launch4` |
| 7.5 | Launch day · activity task 5 | 101.6 × launch | `avoBox` any readout (its particles move), "102" after 30 (Pressure) | give-away | **coincidence**: a pressure or volume in Avogadro's box while its particles move; the task asks for a volume factor | not needed |
| 7.6 | Gas in the tube · activity task 1 | 94.95 kPa | `vpTable` its source note, "95" as it opens; `overWaterSim` its source note, "95" as it opens | read off the model | **coincidence**: the 95 of IAPWS-95, the name of a source | not needed |
| 7.6 | Gas in the tube · activity task 1 | 94.95 kPa | `overWaterSim` readout "Hydrogen, P", "94.95" after 30 °C; `overWaterSim` its message line, "94.95" after 30 °C | read off the model | **give-away**: was read off: the activity's own tube model hides the hydrogen's partial pressure until it is worked out; the reading's copy shows it | guard `7.6-tube1` |
| 7.6 | Gas in the tube · activity task 2 | 0.002057 mol | `overWaterSim` readout "Hydrogen", "0.00206" as it opens | read off the model | **give-away**: was read off: the activity's own tube model hides the moles until they are worked out; the reading's copy shows them at every temperature | guard `7.6-tube2` |
| 7.6 | Gas in the tube · activity task 3 | 0.05 g | `overWaterSim` its source note, "0.0500" as it opens | coincidence | **coincidence**: the 0.0500 g of magnesium the activity's text gives; the task works back to it | not needed |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `7.2-g3` | 7.2 | `gaugeSim` | readout "Gauge reading", `p.say`, and any number it draws into its canvas, when it shows 38.22 psi | case g-3 task 1 (Gauge and absolute · g-3) |
| `7.4-bath1` | 7.4 | `bathSim` | `td`, and any number it draws into its canvas, when it shows 1.018 mL/K | activity task 1 (`u74bath`) (Four baths · activity task 1) |
| `7.4-night2` | 7.4 | `tireSim` | readout "Gauge reading", `p.say`, and any number it draws into its canvas, when it shows 25.73 psi | activity task 2 (`u74night`) (A night in a norther · activity task 2) |
| `7.5-launch3` | 7.5 | `balloonSim` | readout "V / V", `p.say`, and any number it draws into its canvas, when it shows 6.29 × launch | activity task 3 (`u75launch`) (Launch day · activity task 3) |
| `7.5-launch4` | 7.5 | `balloonSim` | readout "Diameter", `p.say`, `.v3lab b`, and any number it draws into its canvas, when it shows 2.769 m | activity task 4 (`u75launch`) (Launch day · activity task 4) |
| `7.6-tube1` | 7.6 | `overWaterSim` | readout "Hydrogen, P", `p.say`, and any number it draws into its canvas, when it shows 94.95 kPa | activity task 1 (`u76tube`) (Gas in the tube · activity task 1) |
| `7.6-tube2` | 7.6 | `overWaterSim` | readout "Hydrogen", `p.say`, and any number it draws into its canvas, when it shows 0.002057 mol | activity task 2 (`u76tube`) (Gas in the tube · activity task 2) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 7.2 Barometer readings · activity task 1 (101.3 kPa): the reading's table of places gives Galveston 101.3 kPa (760 mm Hg, 1.000 atm), the standard pressure the models start at.
- 7.2 Barometer readings · activity task 3 (0.7789 atm): the reading's table of places gives McDonald Observatory 78.9 kPa, 592 mm Hg, 0.779 atm.
- 7.2 Gauge and absolute · g-1 (49.7 psi): worked example: 35 psi + 14.70 psi = 49.7 psi absolute, the case's own tire.
- 7.2 Gauge and absolute · g-4 (79.6 kPa): worked example 1: 101.325 kPa × 293.15 K ÷ 373.15 K = 79.6 kPa, and a quick check offers about 79.6 kPa.
- 7.3 Free or taut · t-1 (1.921 L): the text: 1.92 L for gas that filled 1.50 L in Houston, and a quick check.
- 7.3 Free or taut · t-2 (91.91 kPa): the text's figure: taut at 1.65 L, 91.9 kPa inside.
- 7.3 Syringe data · activity task 2 (1953 kPa·mL): the text's worked example 1 works it out (195.3 kPa × 10.0 mL = 1,953 kPa·mL), and the text and a quick check repeat it; the reading's syringe and the activity's own work out P × V as each reading is recorded.
- 7.5 Launch day · activity task 1 (1767 L): the text's worked example 4 works out the launch balloon: 1,767 L of helium at 101.325 kPa and 15 °C is 74.7 mol, and the text gives the 1,767 L. The calculator opens on that example (its launch preset), so the preset stays as published.
- 7.5 Launch day · activity task 2 (74.74 mol): the text's worked example 4 works out the launch balloon: 1,767 L of helium at 101.325 kPa and 15 °C is 74.7 mol, and the text gives the 1,767 L. The calculator opens on that example (its launch preset), so the preset stays as published.

Also left as they are:

- A guard hides the asked number only; the numbers the task's own work starts from stay on screen. 7.2 g-3: the gauge model at McDonald Obs. still shows the absolute pressure (49.7 psi) and the air outside (11.4 psi); the gauge reading is their difference. 7.4 activity task 1: the bath model's table still shows T and V (353.15 K, 359.5 mL); V/T is their quotient. 7.4 activity task 2: at midnight the tire model still shows the absolute pressure (40.4 psi); the gauge reading is that less 14.7 psi. 7.5 activity task 3: the balloon at 15 km still shows the air's pressure and temperature, which the task tells the student to read there.
- 7.6 activity task 1: at 30 °C the reading's tube model still shows the barometer (99.2 kPa) and the water vapor (4.247 kPa); the hydrogen's pressure the task asks for is their difference, as in the activity's own tube model.
- 7.4 activity task 1: the activity's own bath model, on the Missions tab, works out V/T in its record table as each reading is recorded. That is the activity as published (activity code stays as it is), so it stays. Only the reading's copy is guarded.

## Unit 7 in short

46 matches (one per task, model and place it shows the number): 32 give-away, 0 read off, 14 coincidence. Of the give-aways, 11 closed by 7 guards, 0 by a preset, 21 residual.
