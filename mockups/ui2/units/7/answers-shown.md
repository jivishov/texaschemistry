# Unit 7: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: `leaks.js` drives every model of the lesson's reading through each of its controls and compares every
number it shows with every number answer of the lesson's missions (cases, and activities whose own code names the
answers). A model "shows" an answer when its number equals the answer to the digits it shows and the answer would be
accepted. Whole numbers under 10 are left out. The first sort comes from the task's wording; the last column is my reading
of each case. Numbers drawn into a canvas are not seen. The case file's tasks are on their own page and are not scanned
here.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity.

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
