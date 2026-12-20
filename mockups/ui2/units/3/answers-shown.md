# Unit 3: mission answers that a model of the reading shows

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
| 3.1 Building the table from evidence | 7 | 888 | 12 | 29 |
| 3.2 Atomic radius and ionization energy | 7 | 593 | 10 | 5 |
| 3.3 Electronegativity and reactivity | 5 | 334 | 9 | 0 |
| 3.4 Predicting family properties | 10 | 522 | 11 | 12 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 3.1 | History detective · h-m1 | 79.83 u | `moseleyPlot` its drawing (canvas), "80" after Atomic number; `ptExplorer` `button.pc`, "80" as it opens; `ptExplorer` `p.ptinfo`, "80" after 80Hg; `tableHunt` `button.pc`, "80" as it opens | coincidence | **coincidence**: mercury's atomic number, 80 | not needed |
| 3.1 | History detective · h-m3 | 2.5 % | `ptExplorer` `p.ptinfo`, "2.55" after 6C | coincidence | **coincidence**: electronegativities (carbon 2.55, gold 2.54) | not needed |
| 3.1 | History detective · h-m4 | 2.1 % | `ptExplorer` `p.ptinfo`, "2.1" after 52Te | coincidence | **coincidence**: tellurium's electronegativity, 2.1 | not needed |
| 3.1 | History detective · h-m5 | 73 u | `ptExplorer` `button.pc`, "73" as it opens; `ptExplorer` `p.ptinfo`, "73" after 73Ta; `tableHunt` `button.pc`, "73" as it opens | coincidence | **coincidence**: tantalum's atomic number, 73 | not needed |
| 3.1 | Mass or number? · o-m2 | 39.1 u | `periodBuilder` its text, "39.098" as it opens; `periodBuilder` its message line, "39.098" as it opens; `ptExplorer` `p.ptinfo`, "39.098" after 19K | give-away | **give-away**: the reading's triad table and its table of reversed pairs list K 39.098, and worked example 1 adds 39.098 u | residual |
| 3.1 | Mass or number? · o-m2 | 39.1 u | `ptExplorer` `button.pc`, "39" as it opens; `tableHunt` `button.pc`, "39" as it opens | give-away | **coincidence**: yttrium's atomic number, 39 | not needed |
| 3.1 | Mass or number? · o-m3 task 1 | 32 | `periodBuilder` its text, "32.06" as it opens; `ptExplorer` `button.pc`, "32" as it opens; `ptExplorer` `p.ptinfo`, "32.06" after 16S; `tableHunt` `button.pc`, "32" as it opens | coincidence | **coincidence**: germanium's atomic number, 32, and sulfur's mass, 32.06 | not needed |
| 3.1 | Mass or number? · o-m3 task 2 | 30 | `moseleyPlot` its drawing (canvas), "30" as it opens; `ptExplorer` `button.pc`, "30" as it opens; `ptExplorer` `p.ptinfo`, "30" after 30Zn; `tableHunt` `button.pc`, "30" as it opens; `trendPlot` its drawing (canvas), "30" as it opens | coincidence | **coincidence**: zinc's atomic number, 30 | not needed |
| 3.1 | Mass or number? · o-m4 task 1 | 78 | `ptExplorer` `button.pc`, "78" as it opens; `ptExplorer` `p.ptinfo`, "78" after 78Pt; `tableHunt` `button.pc`, "78" as it opens | coincidence | **coincidence**: platinum's atomic number, 78 | not needed |
| 3.1 | Mass or number? · o-m4 task 2 | 74 | `ptExplorer` `button.pc`, "74" as it opens; `ptExplorer` `p.ptinfo`, "74" after 74W; `tableHunt` `button.pc`, "74" as it opens | coincidence | **coincidence**: tungsten's atomic number, 74 | not needed |
| 3.2 | Data detective · d-1 | 55 pm | `trendPlot` its drawing (canvas), "55" as it opens; `ptExplorer` `button.pc`, "55" as it opens; `ptExplorer` `p.ptinfo`, "55" after 55Cs | coincidence | **coincidence**: cesium's atomic number, 55 | not needed |
| 3.2 | Explain the model · m-2 | 75 pm | `ptExplorer` `button.pc`, "75" as it opens; `ptExplorer` `p.ptinfo`, "75" after 75Re | coincidence | **coincidence**: rhenium's atomic number, 75 | not needed |
| 3.4 | Gas, liquid or solid · s-3 | 44 °C | `ptExplorer` `button.pc`, "44" as it opens; `ptExplorer` `p.ptinfo`, "44" after 44Ru | coincidence | **coincidence**: ruthenium's atomic number, 44 | not needed |
| 3.4 | Predict the unknown · p-1 | 45.9 °C | `ptExplorer` `button.pc`, "46" as it opens; `ptExplorer` `p.ptinfo`, "46" after 46Pd | coincidence | **coincidence**: palladium's atomic number, 46 | not needed |
| 3.4 | Predict the unknown · p-3 | 75.2 °C | `ptExplorer` `button.pc`, "75" as it opens; `ptExplorer` `p.ptinfo`, "75" after 75Re | coincidence | **coincidence**: rhenium's atomic number, 75 | not needed |
| 3.4 | Predict the unknown · p-3 | 75.2 °C | `groupPlot` its message line, "75" slider set to 75; `groupPlot` its text, "75" slider set to 75; `groupPlot` its drawing (canvas), "75" slider set to 75; `stateFinder` its message line, "75" slider set to 75; `stateFinder` its text, "75" slider set to 75; `stateFinder` its drawing (canvas), "75" slider set to 75 | coincidence | **coincidence**: the slider's own setting, 75 °C | not needed |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 3.1 Mass or number? · o-m2 (39.1 u): the reading's triad table and its table of reversed pairs list K 39.098, and worked example 1 adds 39.098 u.

## Unit 3 in short

46 matches (one per task, model and place it shows the number): 3 give-away, 0 read off, 43 coincidence. Of the give-aways, 0 closed by 0 guards, 0 by a preset, 3 residual.
