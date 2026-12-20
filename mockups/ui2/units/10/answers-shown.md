# Unit 10: mission answers that a model of the reading shows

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
| 10.1 Energy, heat and the four laws | 4 | 86 | 8 | 0 |
| 10.2 Specific heat | 3 | 674 | 12 | 9 |
| 10.3 Calorimetry | 3 | 188 | 9 | 3 |
| 10.4 Exothermic and endothermic processes | 3 | 59 | 9 | 7 |
| 10.5 Thermochemical equations | 3 | 83 | 13 | 8 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 10.2 | Find the unknown · fu-1 | 0.385 J/(g·°C) | `u10SameHeat` its drawing (canvas), "0.385" as it opens; `u10Bench` its drawing (canvas), "0.385" after Copper | give-away | **give-away**: by the task's design: the metal is named by its specific heat. The reading's table lists copper at 0.385 J/(g·°C) | residual |
| 10.2 | Find the unknown · fu-2 | 0.8972 J/(g·°C) | `u10SameHeat` its drawing (canvas), "0.897" as it opens; `u10Bench` its drawing (canvas), "0.897" after Aluminum | give-away | **give-away**: by the task's design, as fu-1. The reading's table lists aluminum at 0.897 J/(g·°C), and a worked example compares 0.900 with it | residual |
| 10.2 | Find the unknown · fu-3 | 40 °C | `u10SameHeat` its drawing (canvas), "40" as it opens; `u10Bench` `label.rng`, "40" as it opens; `u10Bench` its drawing (canvas), "40" as it opens; `u10Bench` readout "ΔT = final − initial", "40" slider at 0; `u10Texas` its drawing (canvas), "40" as it opens | coincidence | **coincidence**: the bench's own temperatures | not needed |
| 10.3 | Hot pack or cold pack · p-2 | 21.12 °C | `u10Dissolve` its drawing (canvas), "21.1" as it opens | read off the model | **coincidence**: a passing reading of the thermometer while the model's own solid (ammonium nitrate) cools the water to 19.0 °C | not needed |
| 10.3 | What went wrong? · w-1 | 9.908 % | `u10Dissolve` its drawing (canvas), "10" as it opens; `u10Errors` readout "What happened", "10" after Some solid left | coincidence | **coincidence**: the whole number 10 in a list of errors | not needed |
| 10.4 | Read the diagram · d-1 | -571.6 kJ | `u10Diagram` readout "ΔH", "−571.6" after Hydrogen burns; `u10Diagram` its drawing (canvas), "−571.6" after Hydrogen burns | give-away | **give-away**: the energy diagram shows ΔH for the reaction the case asks about | guard `10.4-d1` |
| 10.4 | Read the diagram · d-2 | 571.6 kJ | `u10Diagram` readout "ΔH", "571.6" after Splitting water; `u10Diagram` its drawing (canvas), "571.6" after Splitting water | give-away | **give-away**: the energy diagram shows ΔH for the reaction the case asks about | guard `10.4-d2` |
| 10.4 | Which way does heat flow? · f-1 | 8.024 kJ | `u10Sorter` its source note, "8" as it opens | coincidence | **coincidence**: a note's or a curve's own number | not needed |
| 10.4 | Which way does heat flow? · f-4 | -20.01 kJ | `u10Curve` readout "Temperature", "−20.0" as it opens; `u10Curve` its drawing (canvas), "-20" as it opens | coincidence | **coincidence**: a note's or a curve's own number | not needed |
| 10.5 | Compare the fuels · u-2 | 29.67 kJ/g | `u10Fuels` its drawing (canvas), "29.7" after Per gram; `u10Fuels` readout "Heat per gram", "29.7" after Ethanol | give-away | **give-away**: the text's fuel table and a quick check: ethanol 29.7 kJ/g | residual |
| 10.5 | Compare the fuels · u-3 | 7.068 g | `u10Fuels` readout "Grams for 1,000 kJ", "7.1" after Hydrogen | coincidence | **give-away**: the fuel model shows the grams for 1,000 kJ, the value the case asks for (first sort: coincidence, a two-figure match) | guard `10.5-u3` |
| 10.5 | Compare the fuels · u-4 | 30.52 g | `u10Fuels` readout "Grams for 1,000 kJ", "30.5" after Carbon | give-away | **give-away**: the fuel model shows the grams for 1,000 kJ, the value the case asks for (first sort: coincidence, a two-figure match) | guard `10.5-u4` |
| 10.5 | Read the equation · e-4 | 285.8 kJ | `u10Fuels` its drawing (canvas), "285.8" as it opens; `u10Fuels` readout "Heat per mole", "285.8" after Hydrogen | give-away | **give-away**: the text: ΔH = −285.8 kJ per mole of hydrogen, and its table | residual |
| 10.5 | Read the equation · e-5 | -824.2 kJ | `u10Scale` readout "ΔH", "−824.2" after × ½; `u10Scale` its drawing (canvas), "−824.2" after × ½ | give-away | **give-away**: the text's sources: iron(III) oxide, −824.2 kJ/mol, the hand warmer | residual |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `10.4-d1` | 10.4 | `u10Diagram` | readout "ΔH", and any number it draws into its canvas, when it shows -571.6 kJ | case d-1 task 1 (Read the diagram · d-1) |
| `10.4-d2` | 10.4 | `u10Diagram` | readout "ΔH", and any number it draws into its canvas, when it shows 571.6 kJ | case d-2 task 1 (Read the diagram · d-2) |
| `10.5-u3` | 10.5 | `u10Fuels` | readout "Grams for 1,000 kJ", and any number it draws into its canvas, when it shows 7.068 g | case u-3 task 1 (Compare the fuels · u-3) |
| `10.5-u4` | 10.5 | `u10Fuels` | readout "Grams for 1,000 kJ", and any number it draws into its canvas, when it shows 30.52 g | case u-4 task 1 (Compare the fuels · u-4) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 10.2 Find the unknown · fu-1 (0.385 J/(g·°C)): by the task's design: the metal is named by its specific heat. The reading's table lists copper at 0.385 J/(g·°C).
- 10.2 Find the unknown · fu-2 (0.8972 J/(g·°C)): by the task's design, as fu-1. The reading's table lists aluminum at 0.897 J/(g·°C), and a worked example compares 0.900 with it.
- 10.5 Compare the fuels · u-2 (29.67 kJ/g): the text's fuel table and a quick check: ethanol 29.7 kJ/g.
- 10.5 Read the equation · e-4 (285.8 kJ): the text: ΔH = −285.8 kJ per mole of hydrogen, and its table.
- 10.5 Read the equation · e-5 (-824.2 kJ): the text's sources: iron(III) oxide, −824.2 kJ/mol, the hand warmer.

Also left as they are:

- 10.5 u-3 and u-4: the fuel model still shows the heat per gram (hydrogen 141.5 kJ/g, carbon 32.8 kJ/g); the grams for 1,000 kJ the case asks for are 1,000 divided by it. The heat per gram is another quantity, so it is not masked.

## Unit 10 in short

27 matches (one per task, model and place it shows the number): 16 give-away, 0 read off, 11 coincidence. Of the give-aways, 6 closed by 4 guards, 0 by a preset, 10 residual.
