# Unit 4: mission answers that a model of the reading shows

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
| 4.1 Predicting bond type | 6 | 857 | 10 | 13 |
| 4.2 Ionic compounds: formulas and names | 7 | 130 | 1 | 3 |
| 4.3 Covalent compounds: names and Lewis structures | 7 | 258 | 8 | 23 |
| 4.4 Molecular shapes: the VSEPR model | 8 | 308 | 6 | 0 |
| 4.5 Bonds, forces and properties | 8 | 190 | 6 | 2 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 4.1 | Build the argument · a-3 | 0.86 | `bondExplorer` readout "Difference", "0.86" after S–O; `bondExplorer` its drawing (canvas), "0.86" after S–O | coincidence | **give-away**: the bond explorer set to S–O shows the difference the case asks the student to work out, in its readout and on its scale bar | guard `4.1-a3` |
| 4.1 | Build the argument · a-4 | 1.78 | `bondExplorer` readout "Difference", "1.78" after H–F; `bondExplorer` its message line, "1.78" after H–F; `bondExplorer` its drawing (canvas), "1.78" after H–F | give-away | **give-away**: the text says hydrogen fluoride has a difference of 1.78, and its chart lists H–F 1.78 | residual |
| 4.1 | Build the argument · a-4 | 1.78 | `bondExplorer` `p.ptinfo`, "1.78" after 49In; `bondExplorer` readout "Electronegativity", "1.78" after 49In | give-away | **coincidence**: indium's electronegativity, 1.78 | not needed |
| 4.1 | Build the argument · a-5 | 1.33 | `bondExplorer` `p.ptinfo`, "1.33" after 40Zr; `bondExplorer` readout "Electronegativity", "1.33" after 40Zr | give-away | **coincidence**: zirconium's electronegativity, 1.33 | not needed |
| 4.1 | Build the argument · a-5 | 1.33 | `bondExplorer` readout "Difference", "1.33" after Fe–Cl; `bondExplorer` its drawing (canvas), "1.33" after Fe–Cl | give-away | **give-away**: the text says iron(III) chloride, FeCl₃, has a difference of 1.33 | residual |
| 4.1 | Predict the bond · b-2 | 1.24 | `bondExplorer` readout "Difference", "1.24" after 8O; `bondExplorer` its drawing (canvas), "1.24" after 8O | give-away | **give-away**: the text says oxygen and hydrogen differ by 1.24, and its chart and a quick check list O–H 1.24 | residual |
| 4.2 | Find the error · f-3 | 32 | `molView` a button, "32" as it opens; `molView` its message line, "32" after NO3−; `molView` readout "Ion", "32" after CO32− | read off the model | **coincidence**: the ion viewer's own numbers (its CO₃²⁻ and NO₃⁻ labels) | not needed |
| 4.3 | Check the drawing · c-1 task 1 | 10 electrons | `nameLab` a button, "10" as it opens | coincidence | **coincidence**: a number in the naming lab's own list | not needed |
| 4.3 | Check the drawing · c-1 task 1 | 10 electrons | `lewisBuilder` readout "Valence electrons", "10" with N₂, nitrogen; `lewisBuilder` readout "Placed", "10" with N₂, nitrogen; `lewisBuilder` its drawing (canvas), "10" with N₂, nitrogen; `lewisBuilder` its message line, "10" after  | coincidence | **give-away**: the Lewis builder set to N₂ counts N₂'s 10 valence electrons, in its count, its placed total and its prompt line | guard `4.3-c1` |
| 4.3 | Check the drawing · c-1 task 2 | 10 electrons | `nameLab` a button, "10" as it opens; `lewisBuilder` readout "Valence electrons", "10" with N₂, nitrogen; `lewisBuilder` readout "Placed", "10" with N₂, nitrogen; `lewisBuilder` its drawing (canvas), "10" with N₂, nitrogen; `lewisBuilder` its message line, "10" after  | coincidence | **coincidence**: a count of the case's own drawing | not needed |
| 4.3 | Check the drawing · c-4 task 1 | 10 electrons | `nameLab` a button, "10" as it opens; `lewisBuilder` readout "Valence electrons", "10" with N₂, nitrogen; `lewisBuilder` readout "Placed", "10" with N₂, nitrogen; `lewisBuilder` its drawing (canvas), "10" with N₂, nitrogen; `lewisBuilder` its message line, "10" after  | coincidence | **coincidence**: N₂, not CO (the builder has no CO); the same count | not needed |
| 4.3 | Check the drawing · c-4 task 2 | 10 electrons | `nameLab` a button, "10" as it opens; `lewisBuilder` readout "Valence electrons", "10" with N₂, nitrogen; `lewisBuilder` readout "Placed", "10" with N₂, nitrogen; `lewisBuilder` its drawing (canvas), "10" with N₂, nitrogen; `lewisBuilder` its message line, "10" after  | coincidence | **coincidence**: N₂, not CO (the builder has no CO); the same count | not needed |
| 4.3 | Check the drawing · c-5 task 1 | 16 electrons | `lewisBuilder` readout "Valence electrons", "16" as it opens; `lewisBuilder` readout "Placed", "16" as it opens; `lewisBuilder` its drawing (canvas), "16" as it opens | coincidence | **coincidence**: CO₂, not CS₂ (sulfur and oxygen share a group, so the count is the same) | not needed |
| 4.5 | Name the attraction · a-5 | 32 electrons | `phaseModel` readout "Attractions drawn", "32" after Pause | coincidence | **coincidence**: the phase model's count of attractions drawn, as it runs | not needed |
| 4.5 | Name the attraction · a-6 | 34 electrons | `phaseModel` readout "Attractions drawn", "34" after 2 · Melting | coincidence | **coincidence**: the phase model's count for methane | not needed |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `4.1-a3` | 4.1 | `bondExplorer` | readout "Difference", and any number it draws into its canvas, when it shows 0.86 | case a-3 task 1 (Build the argument · a-3) |
| `4.3-c1` | 4.3 | `lewisBuilder` | readout "Valence electrons", readout "Placed", `p.say`, and any number it draws into its canvas, when it shows 10 electrons | case c-1 task 1 (Check the drawing · c-1 task 1) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 4.1 Build the argument · a-4 (1.78): the text says hydrogen fluoride has a difference of 1.78, and its chart lists H–F 1.78.
- 4.1 Build the argument · a-5 (1.33): the text says iron(III) chloride, FeCl₃, has a difference of 1.33.
- 4.1 Predict the bond · b-2 (1.24): the text says oxygen and hydrogen differ by 1.24, and its chart and a quick check list O–H 1.24.

Also left as they are:

- 4.1 a-3: with S–O chosen, the bond explorer still shows both electronegativities (S 2.58, O 3.44); the difference the case asks for is one subtraction away. Masking them would hide values the case's own work starts from.

## Masked with it

The match rule compares numbers of the same quantity, so a guard also masks another state of the same model that shows the same value. Accepted:

- 4.3: HCN also has 10 valence electrons, so the Lewis builder's count for HCN is masked too while case c-1 is unsolved. The match rule cannot tell the two apart; the reading's text does not state HCN's count.

## Unit 4 in short

41 matches (one per task, model and place it shows the number): 13 give-away, 0 read off, 28 coincidence. Of the give-aways, 6 closed by 2 guards, 0 by a preset, 7 residual.
