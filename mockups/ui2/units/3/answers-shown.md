# Unit 3: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Unit 7 (`units/7/answers-shown.md`). `leaks.js` drives every model of the lesson's reading through
each of its controls and compares every number it shows with every number answer of the lesson's missions. Whole numbers
under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not scanned. A shown number matches when
the answer would be accepted and the two are one number to the coarser of their precisions. That rule was widened here:
the first rule ("the answer to the digits the model shows") missed the explorer's potassium mass, 39.098, against an
answer written 39.1. Units 5 to 8 were scanned again with it (one new match, in Unit 8, a coincidence).

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity. The first sort is the scanner's
(from the task's wording and the digits the two numbers share); the last column is my reading of each case.

The periodic table models (`ptExplorer`, `tableHunt`, `periodBuilder`) show every atomic number from 1 to 118 as they
open, so most whole-number answers under 119 "match" an element's atomic number. Those are listed as found.

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 3.1 Building the table from evidence | 7 | 582 | 12 | 9 |
| 3.2 Atomic radius and ionization energy | 7 | 204 | 10 | 2 |
| 3.3 Electronegativity and reactivity | 5 | 137 | 9 | 0 |
| 3.4 Predicting family properties | 10 | 167 | 11 | 3 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 3.1 | History detective, h-m1: the average of the sulfur and tellurium masses | 79.83 u | the table explorer and table hunt show 80 as they open | coincidence | **coincidence**: mercury's atomic number. |
| 3.1 | History detective, h-m3: the percent error of Mendeleev's mass for gallium | 2.5 % | the explorer shows 2.55 after carbon, 2.54 after gold | coincidence | **coincidence**: electronegativities. |
| 3.1 | History detective, h-m4: the percent error of the predicted mass of scandium | 2.1 % | the explorer shows 2.1 after tellurium | coincidence | **coincidence**: tellurium's electronegativity. |
| 3.1 | History detective, h-m5: the average of Mendeleev's silicon and tin | 73 u | the explorer and table hunt show 73 as they open | coincidence | **coincidence**: tantalum's atomic number. |
| 3.1 | Mass or number?, o-m2: the average atomic mass of potassium from its two isotopes | 39.1 u | the explorer after potassium and the period builder as it opens show 39.098 | give-away | **give-away**: the table shows potassium's average atomic mass, the value the case works out from the isotopes (tolerance 0.02). Found by the widened scan. |
| 3.1 | Mass or number?, o-m3 task 1: the neutrons in cobalt-59 | 32 | the explorer and table hunt show 32 as they open; the explorer and period builder show sulfur's 32.06 | coincidence | **coincidence**: germanium's atomic number, sulfur's mass. |
| 3.1 | Mass or number?, o-m3 task 2: the neutrons in nickel-58 | 30 | the explorer and table hunt show 30 as they open | coincidence | **coincidence**: zinc's atomic number. |
| 3.1 | Mass or number?, o-m4 task 1: the neutrons in tellurium-130 | 78 | the explorer and table hunt show 78 as they open | coincidence | **coincidence**: platinum's atomic number. |
| 3.1 | Mass or number?, o-m4 task 2: the neutrons in iodine-127 | 74 | the explorer and table hunt show 74 as they open | coincidence | **coincidence**: tungsten's atomic number. |
| 3.2 | Data detective, d-1: how much larger a sodium atom's radius is than a silicon atom's | 55 pm | the explorer shows 55 as it opens | coincidence | **coincidence**: cesium's atomic number. |
| 3.2 | Explain the model, m-2: how much larger a potassium atom's radius is than a lithium atom's | 75 pm | the explorer shows 75 as it opens | coincidence | **coincidence**: rhenium's atomic number. |
| 3.4 | Predict the unknown, p-1: rubidium's melting point as the average of its neighbors' | 45.9 °C | the explorer shows 46 as it opens | coincidence | **coincidence**: palladium's atomic number. |
| 3.4 | Predict the unknown, p-3: bromine's boiling point as the average of its neighbors' | 75.2 °C | the explorer shows 75 as it opens | coincidence | **coincidence**: rhenium's atomic number. |
| 3.4 | Gas, liquid or solid, s-3: how many degrees below chlorine's boiling point −78 °C is | 44 °C | the explorer shows 44 as it opens | coincidence | **coincidence**: ruthenium's atomic number. |

## Unit 3 in short

14 matches: 1 give-away, 13 coincidences. The give-away is 3.1's banana case: the periodic table shows potassium's
average atomic mass, 39.098 u, which the case asks the student to calculate from the two isotopes. That is how a periodic
table works; hiding it would need a change in the explorer's code (no text change). Nothing was changed.
