# Unit 1: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Unit 3 (`units/3/answers-shown.md`), with the widened match rule. `leaks.js` drives every model
of the lesson's reading through each of its controls and compares every number it shows with every number answer of the
lesson's missions. Whole numbers under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not
scanned.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity. The first sort is the scanner's; the
last column is my reading of each case.

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 1.1 A cloudy aquarium | 7 | 76 | 3 | 1 |
| 1.2 Salt from seawater | 4 | 25 | 2 | 0 |
| 1.3 A lost Mars orbiter | 7 | 62 | 10 | 0 |
| 1.4 Three ways to measure water | 6 | 66 | 7 | 0 |
| 1.5 Two cans in water | 5 | 85 | 8 | 6 |
| 1.6 Checking a balance | 2 | 27 | 6 | 1 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 1.1 | Observe and question, o-2: the fall in light passing through, Day 1 to Day 5 | 27 percentage points | the aquarium bench (`aquaBench`) and the sorter show 26.5 | coincidence | **coincidence**: the thermometer's 26.5 °C on Day 5. |
| 1.5 | Find the density, c-1: the density of a 5.00 x 2.00 x 2.00 cm block of 54.0 g | 2.7 g/cm³ | the mass plot (`massPlot`) after one sample shows a slope of 2.7; the displacement model's aluminum piece reads 2.70 | coincidence | **coincidence**: the models' aluminum. The case does not name the block's metal; its numbers give aluminum's density. |
| 1.5 | Find the density, c-3: the volume to measure out | 50.1 mL | the displacement model and mass plot show 50 as they open | coincidence | **coincidence**: a scale mark. |
| 1.5 | Find the density, c-4: the density of a liquid (52.00 g in 50.0 mL) | 1.04 g/mL | the two cans (`twoCans`) show regular soda at 1.04 g/mL as they open | give-away | **coincidence**: another liquid, the same density. The reading's text gives 1.04 g/mL for regular soda too. |
| 1.5 | Name the metal, i-1: the density of a gray bolt, 157.4 g and 20.0 cm³ | 7.87 g/cm³ | the density line (`densLine`) lists iron at 7.87; the displacement model's iron bolt reads 7.87 g/cm³ | give-away | **give-away, by the task's design**: naming the metal means matching a reference density, and the models show the references. The student who guesses "iron" can type 7.87 without the division. |
| 1.5 | Name the metal, i-2: mass over rise for a reddish cylinder, 71.7 g and 8.0 mL | 8.96 g/cm³ | the displacement model's copper slug reads 8.96 in the water; the density line's sample A measures 8.96 | give-away | **give-away, by the task's design**, as i-1 (copper). |
| 1.5 | Name the metal, i-4: the density of a small yellow bar, 96.5 g and 5.00 cm³ | 19.3 g/cm³ | the density line's sample C measures 19.3 (gold and tungsten, 19.3, in its band) | give-away | **give-away, by the task's design**, as i-1 (gold). |
| 1.6 | Judge the data, j-3: the range of five readings | 0.7 mL | the calibration model (`calib`) shows a range of 0.72 after "Take five readings" | coincidence | **coincidence**: the model's own readings. |

## Unit 1 in short

8 matches: 3 give-aways, 5 coincidences. The three give-aways are 1.5's "Name the metal" cases, whose answers are the
reference densities of iron, copper and gold: the reading's models show those references, as the task needs them to name
the metal. Hiding them would change what the reading teaches; changing the case numbers would not help, since a pure
metal's density is fixed. Nothing was changed.
