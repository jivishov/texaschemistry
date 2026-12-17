# Unit 6: mission answers that a model of the reading shows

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
| 6.1 Baking soda on a balance | 7 | 41 | 3 | 0 |
| 6.2 Types of reactions and the activity series | 10 | 45 | 0 | 0 |
| 6.3 Acid-base, precipitation and redox reactions | 6 | 41 | 0 | 0 |
| 6.4 Mole ratios and mass relationships | 4 | 54 | 13 | 1 |
| 6.5 Four balloons: limiting reactants | 3 | 48 | 10 | 2 |
| 6.6 Splitting water: gas volumes and percent yield | 4 | 26 | 11 | 1 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 6.4 | Mole to mole, r-4: the moles of water from 2.00 mol of octane | 18 mol H₂O | three models show the octane equation's coefficient 18 as they open (`stoichMap`, `gallonScale`, `molView`) | coincidence | **read off, by design**: the answer is the equation's coefficient, since 2.00 mol of octane is the equation's own 2; the case shows the same equation, and its hint says so ("2 mol of octane makes 18 mol of water, by the coefficients"). |
| 6.5 | Product from the limit, p-2: the mass of CO₂ from 4.20 g of baking soda and 2.00 g of acetic acid | 1.4658 g | the balloons model (`balloons`) shows 1.47 after Run to the end | give-away | **coincidence**: the balloons model is magnesium and hydrochloric acid; its 1.47 is another quantity of another reaction. |
| 6.5 | Excess left over, x-2: the mass of methane left over | 5.99 g | `balloons` and `batches` show 6 | coincidence | **coincidence** |
| 6.6 | Percent yield, y-1: the theoretical yield of calcium carbonate | 1.0011 g | three models show the whole number 1 (`hofmann`, `rxnAnim`, `yieldLab`) | coincidence | **coincidence** |

## Unit 6 in short

4 matches: 1 read off by design (a coefficient the case shows itself), 3 coincidences. No model of a Unit 6 reading gives
away a mission's answer.
