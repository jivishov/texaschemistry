# Unit 5: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Unit 7 (`units/7/answers-shown.md`). `leaks.js` drives every model of the lesson's reading through
each of its controls and compares every number it shows with every number answer of the lesson's missions. Whole numbers
under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not scanned. Scanned again with the
widened match rule of Unit 3 (one number to the coarser of the two precisions): the same matches.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity.

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 5.1 Counting particles with the mole | 5 | 59 | 10 | 2 |
| 5.2 Molar mass | 6 | 66 | 13 | 1 |
| 5.3 Converting mass, moles and particles | 3 | 48 | 14 | 0 |
| 5.4 Percent composition | 3 | 70 | 21 | 6 |
| 5.5 Empirical and molecular formulas | 3 | 45 | 8 | 1 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 5.1 | Moles and particles, p-2: the moles of carbon dioxide | 1.993 mol | the coin counter and the particle counter show 2 | coincidence | **coincidence** |
| 5.1 | Moles and particles, p-4 task 2: the hydrogen atoms in 2.00 mol of water | 2.4088 × 10²⁴ H atoms | the particle counter (`particleCounter`) opens on 2.409 × 10²⁴ | give-away | **give-away**: the counter's opening amount is the 4.00 mol of H atoms the case works out first. |
| 5.2 | The one-mole bench, b-1: the volume of one mole of aluminum | 9.99 cm³ | the one-mole bench (`moleBench`) set to Aluminum | give-away | **give-away**: the case asks for exactly what the bench shows. |
| 5.4 | Percent from a formula, f-3: the percent of oxygen in Fe₂O₃ | 30.06 % O | the percent bar (`pctBar`) opens on Fe₂O₃ | give-away | **give-away** |
| 5.4 | Percent from a formula, f-4: carbon, hydrogen and oxygen in glucose, C₆H₁₂O₆ | 40.00 % C, 6.71 % H, 53.28 % O | the percent bar set to CH₂O (the scan first met 6.71 under urea, CH₄N₂O) | coincidence, give-away, give-away | **give-away**, all three: CH₂O has glucose's empirical formula, so the bar shows glucose's own percentages. |
| 5.4 | Atoms or mass, a-4: the percent of hydrogen in H₂O₂ | 5.93 % H | the percent bar set to H₂O₂ | give-away | **give-away** |
| 5.4 | The crucible experiment, c-1: the percent of magnesium in the product | 60.3 % Mg | the crucible lab (`crucibleLab`) opens on 60.30 | give-away | **give-away**: the reading's crucible run gives the case's own result. |
| 5.5 | Empirical formulas, r-4: the atoms in one empirical formula unit of caffeine | 12 atoms | the formula family model shows 12 | coincidence | **coincidence** |

## Unit 5 in short

10 matches: 8 give-aways, 2 coincidences. The percent bar is the main source: five answers of 5.4 are on it, one setting
away. Each would need a change in the model's code (another starting formula, or a lock) and no text change. Nothing was
changed.
