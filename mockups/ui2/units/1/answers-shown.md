# Unit 1: mission answers that a model of the reading shows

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
| 1.1 A cloudy aquarium | 7 | 153 | 3 | 4 |
| 1.2 Salt from seawater | 4 | 44 | 2 | 0 |
| 1.3 A lost Mars orbiter | 7 | 169 | 10 | 0 |
| 1.4 Three ways to measure water | 6 | 146 | 7 | 0 |
| 1.5 Two cans in water | 5 | 178 | 8 | 22 |
| 1.6 Checking a balance | 2 | 41 | 6 | 1 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 1.1 | Observe and question · o-2 | 27 percentage points | `aquaBench` readout "Water temperature", "26.5" after Day 5; `aquaBench` its message line, "26.5" after Day 5; `aquaBench` its text, "26.5" after Day 5; `sorter` `p.ot`, "26.5" after 7 | coincidence | **coincidence**: the thermometer's 26.5 °C on Day 5 | not needed |
| 1.5 | Find the density · c-1 | 2.7 g/cm³ | `massPlot` its message line, "2.7" after Add a sample | coincidence | **coincidence**: the models' aluminum, 2.70 g/cm³; the case does not name the block's metal | not needed |
| 1.5 | Find the density · c-3 | 50.1 mL | `displace` its text, "50" as it opens; `displace` its drawing (svg), "50" as it opens; `massPlot` its text, "50" as it opens; `massPlot` its drawing (svg), "50" as it opens; `twoCans` its text, "50" as it opens | coincidence | **coincidence**: a scale mark | not needed |
| 1.5 | Find the density · c-4 | 1.04 g/mL | `twoCans` readout "Regular can", "1.04" as it opens | give-away | **coincidence**: another liquid with the same density: regular soda, 1.04 g/mL, which the reading's text also gives | not needed |
| 1.5 | Name the metal · i-1 | 7.87 g/cm³ | `massPlot` its message line, "7.9" after Add a sample; `densLine` its text, "7.87" after Sample B; `densLine` readout "Measured", "7.9" after Sample B; `densLine` its message line, "7.9" after Sample B; `densLine` its drawing (svg), "7.87" after Sample B | give-away | **give-away**: by the task's design: naming the metal means matching a reference density. The reading's own density table lists iron at 7.87 g/cm³ | residual |
| 1.5 | Name the metal · i-2 | 8.96 g/cm³ | `displace` readout "Density", "8.96" after In the water; `displace` its message line, "8.96" after In the water; `densLine` readout "Measured", "9.0" as it opens; `densLine` its text, "8.96" as it opens; `densLine` its message line, "9.0" as it opens; `densLine` its drawing (svg), "9.0" as it opens | give-away | **give-away**: by the task's design, as i-1. The reading's density table lists copper at 8.96 g/cm³, and a worked example ends on 8.96 | residual |
| 1.5 | Name the metal · i-4 | 19.3 g/cm³ | `densLine` its message line, "19.3" after Sample C; `densLine` its text, "19.3" after Sample C; `densLine` its drawing (svg), "19.3" after Sample C; `densLine` readout "Measured", "19.3" after Three figures | give-away | **give-away**: by the task's design, as i-1. The reading's density table and a worked example give gold at 19.3 g/cm³ | residual |
| 1.6 | Judge the data · j-3 | 0.7 mL | `calib` readout "Std. dev. (Honors)", "0.72" after Take five readings | coincidence | **coincidence**: the model's own readings | not needed |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 1.5 Name the metal · i-1 (7.87 g/cm³): by the task's design: naming the metal means matching a reference density. The reading's own density table lists iron at 7.87 g/cm³.
- 1.5 Name the metal · i-2 (8.96 g/cm³): by the task's design, as i-1. The reading's density table lists copper at 8.96 g/cm³, and a worked example ends on 8.96.
- 1.5 Name the metal · i-4 (19.3 g/cm³): by the task's design, as i-1. The reading's density table and a worked example give gold at 19.3 g/cm³.

## Unit 1 in short

27 matches (one per task, model and place it shows the number): 15 give-away, 0 read off, 12 coincidence. Of the give-aways, 0 closed by 0 guards, 0 by a preset, 15 residual.
