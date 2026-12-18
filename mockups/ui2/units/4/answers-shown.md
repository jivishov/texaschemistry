# Unit 4: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Unit 3 (`units/3/answers-shown.md`), with the widened match rule. `leaks.js` drives every model
of the lesson's reading through each of its controls and compares every number it shows with every number answer of the
lesson's missions. Whole numbers under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not
scanned.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity. The first sort is the scanner's
(from the task's wording and the digits the two numbers share); the last column is my reading of each case. Two first
sorts are wrong and are corrected in the reading: 4.1 a-3 (0.86 shares only two digits, but it is the same difference)
and 4.2 f-3 (its prompt says "Read", meaning the label, not a model).

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 4.1 Predicting bond type | 6 | 438 | 10 | 4 |
| 4.2 Ionic compounds: formulas and names | 7 | 40 | 1 | 1 |
| 4.3 Covalent compounds: names and Lewis structures | 7 | 75 | 8 | 5 |
| 4.4 Molecular shapes: the VSEPR model | 8 | 88 | 6 | 0 |
| 4.5 Bonds, forces and properties | 8 | 59 | 6 | 1 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 4.1 | Predict the bond, b-2: the electronegativity difference, oxygen and hydrogen | 1.24 | the bond explorer (`bondExplorer`) after oxygen shows 1.24 | give-away | **give-away**: the explorer shows the difference for the pair; the case gives both values for the subtraction. |
| 4.1 | Build the argument, a-3: the difference, oxygen and sulfur | 0.86 | the bond explorer set to S–O shows 0.86 | coincidence | **give-away**, as b-2. |
| 4.1 | Build the argument, a-4: the difference, fluorine and hydrogen | 1.78 | the bond explorer set to H–F shows 1.78 | give-away | **give-away**, as b-2. |
| 4.1 | Build the argument, a-5: the difference, chlorine and iron | 1.33 | the bond explorer set to Fe–Cl shows 1.33 | give-away | **give-away**, as b-2. |
| 4.2 | Find the error, f-3: the oxygen atoms in the label "CaNO32" read as written | 32 | the ion viewer (`molView`) shows 32 as it opens | read off | **coincidence** |
| 4.3 | Check the drawing, c-1 task 1: the valence electrons in N₂ | 10 electrons | the Lewis builder (`lewisBuilder`) set to N₂ counts 10 | coincidence | **give-away**: the builder counts N₂'s valence electrons. |
| 4.3 | Check the drawing, c-1 task 2: the electrons the student's drawing shows | 10 electrons | as task 1 | coincidence | **coincidence**: a count of the case's drawing. |
| 4.3 | Check the drawing, c-4 tasks 1 and 2: the valence electrons in CO, and in the drawing | 10 electrons | the Lewis builder set to N₂ counts 10 | coincidence | **coincidence**: N₂, not CO (the builder has no CO); the same count. |
| 4.3 | Check the drawing, c-5 task 1: the valence electrons in CS₂ | 16 electrons | the Lewis builder opens on CO₂, 16 | coincidence | **coincidence**: CO₂, not CS₂ (sulfur and oxygen share a group, so the count is the same). |
| 4.5 | Name the attraction, a-6: the electrons in one Cl₂ molecule | 34 electrons | the phase model (`phaseModel`, methane) shows 34 as it opens | coincidence | **coincidence** |

## Unit 4 in short

11 matches (c-4's two tasks in one row): 5 give-aways, 6 coincidences. The bond explorer of 4.1 is the main source: four
electronegativity differences are on it, one setting away, as the five Unit 5 percent-bar answers were. Each would need a
change in the model's code (no text change). Nothing was changed.
