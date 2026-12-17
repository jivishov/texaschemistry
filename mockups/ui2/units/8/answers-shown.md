# Unit 8: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Unit 7 (`units/7/answers-shown.md`). `leaks.js` drives every model of the lesson's reading through
each of its controls and compares every number it shows with every number answer of the lesson's missions. Whole numbers
under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not scanned. A shown number matches when
the answer would be accepted and the two are one number to the coarser of their precisions (so 0.201 matches an answer
written 0.2; widened after Unit 3, where the scan first missed 39.098 against 39.1).

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity.

Source: `origin/claude/cool-dijkstra-7gok8j` at `4a72ae8`.

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 8.1 Water as a solvent | 5 | 36 | 3 | 0 |
| 8.2 Electrolytes and nonelectrolytes | 4 | 46 | 11 | 2 |
| 8.3 Saturation and solubility curves | 6 | 127 | 11 | 2 |
| 8.4 How fast a solid dissolves | 4 | 79 | 10 | 2 |
| 8.5 Solubility rules and precipitates | 4 | 34 | 8 | 0 |
| 8.6 Molarity and dilution | 5 | 104 | 14 | 3 |

| Lesson | Task | Answer | Shown by | Reading |
|---|---|---|---|---|
| 8.2 | Read the meter, m-1: the reading is how many times the calculated value | 20 times | the conductivity model (`condConc`) shows 20 as it opens | **coincidence** |
| 8.2 | Count the ions, c-1: the moles of ions in all | 0.5 mol | `condConc` shows 0.5 after Acetic acid, 20 °C | **coincidence** |
| 8.3 | Reading the curves, r-4: the solubility of potassium chloride at 70 °C | 48.5 g | the curve tool's slider at 49 | **coincidence**: the slider's own setting. The mission reads the curves on purpose; the scanner did not set the tool to KCl at 70 °C. |
| 8.3 | Reading the curves, r-6: the solubility of cerium(III) sulfate at 50 °C | 4.7 g | the pond model (`pondSim`) shows 5 as it opens | **coincidence** |
| 8.4 | Cut it finer, c-3: the total surface area of the grains | 30 cm² | three models show 30 as they open (`teaGlasses`, `sugarJar`, `fairTest`) | **coincidence** |
| 8.4 | Cut it finer, c-4: the edge of each small cube | 0.1 mm | the cube cutter (`cubeCutter`) at 10 cuts shows an edge of 0.1, in cm | **coincidence**: 0.1 cm for 10 pieces along an edge; the case needs 100 pieces, 0.1 mm. |
| 8.6 | Make the standard, m-2: the molarity of the KI solution in the bottle | 0.100 M | the dilution bench (`dilutionBench`) opens on a KCl dilution reading 0.100 M | **coincidence**: another solution, the same molarity. |
| 8.6 | Make the standard, m-6: the moles of KBr weighed | 0.0500 mol | the same bench, 0.0500 mol of KCl taken | **coincidence**, as above. |
| 8.6 | Molarity, mo-3: the chloride molarity of 0.10 M CaCl₂ | 0.2 M | the molarity solver (`molaritySolver`) at 500.0 mL shows 0.201 M | **coincidence**: the solver's own solution. Found by the widened scan. |

## Unit 8 in short

9 matches, all coincidences. No model of a Unit 8 reading shows a mission's answer.
