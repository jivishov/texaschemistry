# Unit 6: mission answers that a model of the reading shows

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
| 6.1 Baking soda on a balance | 7 | 85 | 3 | 0 |
| 6.2 Types of reactions and the activity series | 10 | 98 | 0 | 0 |
| 6.3 Acid-base, precipitation and redox reactions | 6 | 90 | 0 | 0 |
| 6.4 Mole ratios and mass relationships | 4 | 102 | 13 | 8 |
| 6.5 Four balloons: limiting reactants | 3 | 107 | 10 | 8 |
| 6.6 Splitting water: gas volumes and percent yield | 4 | 68 | 11 | 5 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 6.4 | Mole to mole · r-4 | 18 mol H₂O | `stoichMap` `p.eqline`, "18" as it opens; `stoichMap` its text, "18" as it opens; `gallonScale` its source note, "18" as it opens; `gallonScale` its text, "18" as it opens; `gallonScale` its drawing (svg), "18" as it opens | coincidence | **read off**: by design: the answer is the coefficient of water in the octane equation, which the case gives itself | not needed |
| 6.4 | Mole to mole · r-4 | 18 mol H₂O | `molView` a button, "18" as it opens; `molView` readout "Molecule", "18" as it opens | coincidence | **coincidence**: octane's formula, C₈H₁₈ | not needed |
| 6.4 | Mole to mole · r-4 | 18 mol H₂O | `molView` readout "Molar mass", "18.02" after H2O | coincidence | **coincidence**: water's molar mass, 18.02 | not needed |
| 6.5 | Excess left over · x-2 | 5.99 g | `balloons` readout "Batches reacted", "6" after Run to the end; `balloons` readout "Left over", "6" after Run to the end; `balloons` its table, "6" after Run to the end; `balloons` its message line, "6," after Run to the end; `batches` its message line, "6" as it opens; `batches` its text, "6" as it opens; `batches` its drawing (canvas), "6" as it opens | coincidence | **coincidence**: the balloons model's batch counts | not needed |
| 6.5 | Product from the limit · p-2 | 1.466 g | `balloons` readout "Hydrogen made", "1.47" after Run to the end | give-away | **coincidence**: the balloons model is magnesium and hydrochloric acid; its hydrogen, not the case's CO₂ | not needed |
| 6.6 | Gas volumes · v-2 | 30 mL HCl | `hofmann` its drawing (canvas), "30" as it opens | coincidence | **coincidence**: a scale mark of the gas tubes | not needed |
| 6.6 | Percent yield · y-1 | 1.001 g CaCO₃ | `hofmann` `button.btn`, "1" as it opens; `hofmann` readout "Ratio H2 : O2", "1" after RunPause; `rxnAnim` `p.a3k`, "1" after Pause; `yieldLab` its message line, "1" after Next step → | coincidence | **coincidence**: the whole number 1 | not needed |

## Residual

None.

## Unit 6 in short

21 matches (one per task, model and place it shows the number): 0 give-away, 5 read off, 16 coincidence. Of the give-aways, 0 closed by 0 guards, 0 by a preset, 0 residual.
