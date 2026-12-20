# Unit 8: mission answers that a model of the reading shows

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
| 8.1 Water as a solvent | 5 | 39 | 3 | 0 |
| 8.2 Electrolytes and nonelectrolytes | 4 | 85 | 11 | 7 |
| 8.3 Saturation and solubility curves | 6 | 420 | 11 | 11 |
| 8.4 How fast a solid dissolves | 4 | 173 | 10 | 7 |
| 8.5 Solubility rules and precipitates | 4 | 61 | 8 | 0 |
| 8.6 Molarity and dilution | 5 | 267 | 14 | 7 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 8.2 | Count the ions · c-1 | 0.5 mol | `condConc` its source note, "0.5" after Acetic acid, 20 °C; `condConc` its drawing (canvas), "0.5" after Acetic acid, 20 °C | coincidence | **coincidence**: a note of the conductivity model, 0.5 | not needed |
| 8.2 | Count the ions · c-4 | 0.06 mol | `condConc` its drawing (canvas), "0.06" as it opens | coincidence | **coincidence**: a scale label of the conductivity model | not needed |
| 8.2 | Read the meter · m-1 | 20 times | `condConc` a button, "20" as it opens; `condConc` its drawing (canvas), "20" as it opens; `condConc` readout "Highest reading", "20" after Acetic acid, 20 °C; `condConc` its source note, "20" after Acetic acid, 20 °C | coincidence | **coincidence**: the conductivity model's own readings and settings | not needed |
| 8.3 | Ponds and hand warmers · p-2 | 4.3 mg/L | `curveTool` readout "Solubility here", "4.3" slider set to 55 | coincidence | **coincidence**: cerium(III) sulfate's solubility at 55 °C; the case's 4.3 is a rise in oxygen | not needed |
| 8.3 | Reading the curves · r-2 | 36.8 g | `curveTool` readout "This solution", "37" slider set to 37; `curveTool` its source note, "37" slider set to 37; `curveTool` its text, "37" slider set to 37 | coincidence | **coincidence**: the slider's own setting | not needed |
| 8.3 | Reading the curves · r-4 | 48.5 g | `curveTool` readout "This solution", "49" slider at 49; `curveTool` its source note, "49" slider at 49; `curveTool` its text, "49" slider at 49 | coincidence | **coincidence**: the slider's own setting | not needed |
| 8.3 | Reading the curves · r-5 | 45.3 g | `handWarmer` its drawing (canvas), "45" as it opens | coincidence | **coincidence**: a scale label of the hand-warmer model | not needed |
| 8.3 | Reading the curves · r-6 | 4.7 g | `curveTool` readout "Solubility here", "4.7" slider set to 50 | coincidence | **read off**: the case says "Choose Ce₂(SO₄)₃ and set 50 °C": the curve tool on purpose | not needed |
| 8.3 | Reading the curves · r-6 | 4.7 g | `o2Chart` its drawing (canvas), "5" as it opens; `pondSim` readout "High, day 2 afternoon", "5" as it opens | coincidence | **coincidence**: the pond model's oxygen, 5 mg/L | not needed |
| 8.4 | Cut it finer · c-3 | 30 cm² | `teaGlasses` its source note, "30" as it opens; `teaGlasses` its drawing (canvas), "30" as it opens; `cubeCutter` readout "Total area", "30" slider set to 5; `sugarJar` its source note, "30" as it opens; `fairTest` its source note, "30" as it opens | coincidence | **coincidence**: another 30 (a time, a mass, a cube's area at another cut) | not needed |
| 8.4 | Cut it finer · c-4 | 0.1 mm | `cubeCutter` readout "Edge of each", "0.1" slider at 10 | coincidence | **coincidence**: 0.1 cm for 10 pieces along an edge; the case needs 100 pieces, 0.1 mm | not needed |
| 8.4 | How much it can hold · h-1 | 150 g | `sugarJar` its drawing (canvas), "150" as it opens | coincidence | **coincidence**: a scale label, 150 g; the case's 150 g is the sugar it adds, all of which dissolves | not needed |
| 8.6 | Make the standard · m-2 | 0.1 M | `molaritySolver` its drawing (canvas), "0.1000" after 100.0 mL; `dilutionBench` readout "New molarity, M2", "0.100" as it opens; `dilutionBench` its drawing (canvas), "0.100" as it opens | coincidence | **coincidence**: another solution (KCl), the same number | not needed |
| 8.6 | Make the standard · m-6 | 0.05 mol | `dilutionBench` readout "Moles taken", "0.0500" as it opens | coincidence | **coincidence**: another solution (KCl), the same number | not needed |
| 8.6 | Molarity · mo-3 | 0.2 M | `molaritySolver` readout "Molarity", "0.201" after 500.0 mL; `molaritySolver` readout "Each ion", "0.201" after 500.0 mL; `molaritySolver` its drawing (canvas), "0.201" after 500.0 mL | coincidence | **coincidence**: the molarity solver's own solution | not needed |

## Residual

None.

## Unit 8 in short

32 matches (one per task, model and place it shows the number): 0 give-away, 1 read off, 31 coincidence. Of the give-aways, 0 closed by 0 guards, 0 by a preset, 0 residual.
