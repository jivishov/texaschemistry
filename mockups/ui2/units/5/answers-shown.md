# Unit 5: mission answers that a model of the reading shows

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
| 5.1 Counting particles with the mole | 5 | 127 | 10 | 8 |
| 5.2 Molar mass | 6 | 145 | 13 | 3 |
| 5.3 Converting mass, moles and particles | 3 | 100 | 14 | 0 |
| 5.4 Percent composition | 3 | 144 | 21 | 13 |
| 5.5 Empirical and molecular formulas | 3 | 64 | 8 | 2 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 5.1 | Count by weighing · w-2 | 500 dimes | `siSphere` its text, "500" after Count the atoms | coincidence | **coincidence**: the silicon sphere's own count | not needed |
| 5.1 | Moles and particles · p-2 | 1.993 mol | `coinCount` its message line, "2" after New jar; `particleCounter` a button, "2" as it opens; `particleCounter` its message line, "2" as it opens; `particleCounter` its text, "2" as it opens; `particleCounter` its drawing (canvas), "2" as it opens | coincidence | **coincidence**: the whole number 2, an amount the models open on | not needed |
| 5.1 | Moles and particles · p-4 task 2 | 2,408,800,000,000,000,109,051,904 H atoms | `particleCounter` readout "Atoms of each element", "2.409 × 1024" as it opens; `particleCounter` its message line, "2.409 × 1024" after Atoms of each element | give-away | **give-away**: the particle counter opens on 2 mol of water: 2.409 × 10²⁴ H atoms, the case's own question | guard `5.1-p4` |
| 5.2 | The one-mole bench · b-1 | 9.99 cm³ | `amuToGram` its drawing (canvas), "10" as it opens | give-away | **coincidence**: another model's 10, a whole number | not needed |
| 5.2 | The one-mole bench · b-1 | 9.99 cm³ | `moleBench` readout "Volume", "9.99" after Aluminum; `moleBench` its message line, "9.99" after Aluminum | give-away | **give-away**: the one-mole bench set to aluminum shows exactly what the case asks for | guard `5.2-b1` |
| 5.4 | Atoms or mass · a-4 | 5.93 % H | `pctBar` readout "Hydrogen", "5.93" after H2O2; `pctBar` its message line, "5.93" after H2O2 | give-away | **give-away**: the percent bar shows the percent the case asks the student to work out (urea shows the same 6.71% hydrogen as glucose) | guard `5.4-a4` |
| 5.4 | Percent from a formula · f-3 | 30.06 % O | `pctBar` readout "Oxygen", "30.06" as it opens; `pctBar` its drawing (canvas), "30.06" as it opens | give-away | **give-away**: the percent bar shows the percent the case asks the student to work out (urea shows the same 6.71% hydrogen as glucose) | guard `5.4-f3` |
| 5.4 | Percent from a formula · f-4 task 1 | 40 % C | `pctBar` readout "Carbon", "40.00" after CH2O; `pctBar` its message line, "40.00" after CH2O; `pctBar` its drawing (canvas), "40.00" after CH2O | coincidence | **give-away**: the text says CH₂O and glucose are both 40.00% carbon | residual |
| 5.4 | Percent from a formula · f-4 task 2 | 6.71 % H | `pctBar` readout "Hydrogen", "6.71" after CH4N2O; `pctBar` its message line, "6.71" after CH4N2O | give-away | **give-away**: the percent bar shows the percent the case asks the student to work out (urea shows the same 6.71% hydrogen as glucose) | guard `5.4-f4h` |
| 5.4 | Percent from a formula · f-4 task 3 | 53.28 % O | `pctBar` readout "Oxygen", "53.28" after CH2O; `pctBar` its message line, "53.28" after CH2O; `pctBar` its drawing (canvas), "53.28" after CH2O | give-away | **give-away**: the percent bar shows the percent the case asks the student to work out (urea shows the same 6.71% hydrogen as glucose) | guard `5.4-f4o` |
| 5.4 | The crucible experiment · c-1 | 60.3 % Mg | `crucibleLab` its source note, "60.30" as it opens | give-away | **give-away**: the text says pure magnesium oxide is 60.30% magnesium | residual |
| 5.5 | Empirical formulas · r-4 | 12 atoms | `formulaFamily` `td.chem`, "12" as it opens; `empFinder` its message line, "12.011" after Next step → | coincidence | **coincidence**: carbon's atomic mass and a table's count, not caffeine's formula | not needed |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `5.1-p4` | 5.1 | `particleCounter` | readout "Atoms of each element", `p.say`, and any number it draws into its canvas, when it shows 2,408,800,000,000,000,109,051,904 H atoms | case p-4 task 2 (Moles and particles · p-4 task 2) |
| `5.2-b1` | 5.2 | `moleBench` | readout "Volume", `p.say`, and any number it draws into its canvas, when it shows 9.99 cm³ | case b-1 task 1 (The one-mole bench · b-1) |
| `5.4-f3` | 5.4 | `pctBar` | readout "Oxygen", `p.say`, and any number it draws into its canvas, when it shows 30.06 % O | case f-3 task 1 (Percent from a formula · f-3) |
| `5.4-f4h` | 5.4 | `pctBar` | readout "Hydrogen", `p.say`, and any number it draws into its canvas, when it shows 6.71 % H | case f-4 task 2 (Percent from a formula · f-4 task 2) |
| `5.4-f4o` | 5.4 | `pctBar` | readout "Oxygen", `p.say`, and any number it draws into its canvas, when it shows 53.28 % O | case f-4 task 3 (Percent from a formula · f-4 task 3) |
| `5.4-a4` | 5.4 | `pctBar` | readout "Hydrogen", `p.say`, and any number it draws into its canvas, when it shows 5.93 % H | case a-4 task 1 (Atoms or mass · a-4) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 5.4 Percent from a formula · f-4 task 1 (40 % C): the text says CH₂O and glucose are both 40.00% carbon.
- 5.4 The crucible experiment · c-1 (60.3 % Mg): the text says pure magnesium oxide is 60.30% magnesium.

Also left as they are:

- 5.4 f-3 and a-4: the percent bar still shows the other element's percent (iron 69.94% in Fe₂O₃, oxygen 94.07% in H₂O₂); the percent the case asks for is 100 minus it. That number is not the case's answer, so it is not masked.
- 5.1 p-4: the particle counter still shows 2 mol of water as 1.204 × 10²⁴ molecules; the case's hydrogen atoms are twice that. The molecules are the case's first step, not its answer.

## Masked with it

The match rule compares numbers of the same quantity, so a guard also masks another state of the same model that shows the same value. Accepted:

- 5.4: urea shows the same 6.71% hydrogen as glucose, so the percent bar's hydrogen for urea is masked too while case f-4 task 2 is unsolved.

## Unit 5 in short

26 matches (one per task, model and place it shows the number): 17 give-away, 0 read off, 9 coincidence. Of the give-aways, 13 closed by 6 guards, 0 by a preset, 4 residual.
