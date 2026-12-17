# Unit 7: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: `leaks.js` drives every model of the lesson's reading through each of its controls and compares every
number it shows with every number answer of the lesson's missions (cases, and activities whose own code names the
answers). A model "shows" an answer when the answer would be accepted and the two are one number to the coarser of their
precisions (widened after Unit 3, where the first rule, "the answer to the digits the model shows", missed 39.098 against
an answer written 39.1; Unit 7 scanned again with it: the same 21 matches). Whole numbers under 10 are left out. The first sort comes from the task's wording; the last column is my reading
of each case. Numbers drawn into a canvas are not seen. The case file's tasks are on their own page and are not scanned
here.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity.

## Lesson 7.1 The kinetic molecular theory

5 models driven, 68 distinct numbers shown, 6 number answers checked, 1 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Energy and speed, e-3: how many times faster hydrogen moves than oxygen | 3.984 times | four models show the whole number 4 | coincidence | **coincidence** |

## Lesson 7.2 Gas pressure

5 models driven, 54 distinct numbers shown, 12 number answers checked, 5 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Barometer readings, activity task 1: the pressure at Galveston, in kPa | 101.325 kPa | the reading's barometer (`baroSim`) at Galveston, 101.3 kPa; the can model's starting pressure | read off | **give-away**, of little weight. The activity's own barometer "hides its own conversions"; the reading's copy shows the converted pressure. Galveston's column reads 760 mm, and the activity's text already states 760 mm Hg = 101.325 kPa. |
| Barometer readings, activity task 3: the pressure at McDonald Observatory, in atm | 0.779 atm | the reading's barometer at McDonald Obs., 0.779 atm | read off | **give-away**. The task reads the column in mm and converts it; the reading's barometer shows the result in atm. |
| Gauge and absolute, g-1: the tire's absolute pressure | 49.7 psi | the gauge model (`gaugeSim`) as it opens | give-away | **give-away** |
| Gauge and absolute, g-3: what the gauge reads at the observatory | 38.22 psi | the gauge model at McDonald Obs., 38.2 psi | read off (the prompt says "read") | **give-away**. The case is a calculation (absolute pressure kept, new air pressure subtracted); "read" is the gauge's word. |
| Gauge and absolute, g-4: the pressure inside if the gas only cooled | 79.6 kPa | the collapsing-can model (`canSim`) after "Gas only cools" | give-away | **give-away** |

## Lesson 7.3 Pressure and volume: Boyle's law

4 models driven, 47 distinct numbers shown, 12 number answers checked, 4 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Syringe data, activity task 2: P × V at 10.0 mL | 1953 kPa·mL | the syringe model (`syringeSim`), after Record reading | give-away | **give-away in the activity itself**. The activity's own syringe has the same table, whose P × V column fills in for each reading recorded; the reading's copy adds nothing. |
| Boyle's law, b-2: the volume to push the plunger to | 20 mL | the piston and syringe models' 20 mL setting | coincidence | **coincidence** |
| Free or taut, t-1: the volume at the observatory if the film stretched freely | 1.921 L | the chip-bag model (`chipSim`) at McDonald Observatory, 1.92 L | give-away | **give-away** |
| Free or taut, t-2: the pressure of the gas inside at the observatory | 91.91 kPa | the same model, 91.9 kPa | give-away | **give-away** |

## Lesson 7.4 Temperature: Charles's and Gay-Lussac's laws

4 models driven, 70 distinct numbers shown, 12 number answers checked, 3 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Four baths, activity task 1: V/T for the hot bath | 1.018 mL/K | the bath model (`bathSim`), after Record reading | give-away | **give-away in the activity itself**. The activity's own bath model has the same table, whose V/T column fills in for each reading recorded; the reading's copy adds nothing. |
| A night in a norther, activity task 2: a 29 psi tire at midnight | 25.7 psi | the tire model (`tireSim`), 29 psi fill, at Midnight | read off | **read off, by design after Task 1**. The activity's tire model hides the night until Task 1 is solved ("The model now shows the night: compare it") and then shows this reading. The reading's tire model shows it before Task 1. |
| A night in a norther, activity task 3: the highest 4 PM reading that reaches the warning point by 6 AM | 30.0 psi | the tire model at 6 AM shows 30 | coincidence | **coincidence**: the 30 is the 6 AM temperature, 30 °F. The model's fills are 35, 32 and 29 psi. |

## Lesson 7.5 The ideal gas law

6 models driven, 182 distinct numbers shown, 12 number answers checked, 5 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Launch day, activity task 1: the balloon's volume at launch, in liters | 1767 L | the ideal-gas calculator (`idealSim`) as it opens: its "launch" preset fills in V = 1767 L | give-away | **give-away**. The reading's calculator opens on the mission's launch values. |
| Launch day, activity task 2: the moles of helium at launch | 74.74 mol | the same calculator, which solves n = 74.74 mol for that preset | give-away | **give-away**, as above. |
| Launch day, activity task 3: the volume factor at 15 km | 6.29 × launch | the reading's balloon model (`balloonSim`) at 15 km shows V/V₀ = 6.29 | read off | **give-away**. The task asks the student to read P and T in the model and work out the factor; the activity's own balloon hides V/V₀ until Task 4, but the reading's copy shows it. |
| Launch day, activity task 4: the balloon's width at 15 km | 2.77 m | the reading's balloon model at 15 km shows the diameter, 2.77 m | give-away | **give-away**, for the same reason. |
| Launch day, activity task 5: the volume factor at bursting | 101.6 × launch | the particle box (`avoBox`) reads 102 kPa | give-away | **coincidence**: a pressure in another model. |

The lock the plan mentions (the activity's balloon stays at launch size until Task 4) works on the mission page; the
reading's balloon is not locked. Locking it, or opening the calculator on another preset, would need a change in that
model's code and no text change; nothing was changed.

## Lesson 7.6 Dalton's law of partial pressures

4 models driven, 97 distinct numbers shown, 11 number answers checked, 3 matched.

| Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|
| Gas in the tube, activity task 1: the hydrogen's partial pressure at 30 °C | 94.95 kPa | the reading's tube model (`overWaterSim`) at 30 °C | read off | **give-away**. The activity's own tube model hides the hydrogen's partial pressure and moles until every task is worked out; the reading's copy shows them. |
| Gas in the tube, activity task 2: the moles of hydrogen | 0.00206 mol | the reading's tube model as it opens | read off | **give-away**, for the same reason. |
| Gas in the tube, activity task 3: the mass of magnesium that reacted | 0.0500 g | the reading's tube model shows 0.0500 as it opens | coincidence | **coincidence**: the 0.0500 g of magnesium is given in the activity's own text, and the task works back to it from the moles. |

## Unit 7 in short

21 matches in 6 lessons: 15 give-aways, 1 read off by design, 5 coincidences.

- 2 give-aways are in the activities themselves (7.3 syringe and 7.4 bath tables work out P × V and V/T as each reading
  is recorded). They are on the published mission pages today.
- 13 come from a model of the reading showing a value that a mission asks for: an activity that hides a value until it
  is worked out while the reading's copy shows it (7.2 barometer, 7.5 balloon and calculator, 7.6 tube), or a case whose
  numbers match a model's preset (7.2 gauge and can, 7.3 chip bag).

Each would need a change in the model's code (a lock, or another preset) and no text change. Nothing was changed.
