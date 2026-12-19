# Unit 2: mission answers that a model of the reading shows

Decision D5 (decided in the teacher's place): everything moves unchanged; this list is for the teacher, who decides per
case (keep it, hide the value in the model until the task is solved, which needs no text change, or change the numbers).

How it was made: as for Units 3 and 4 (`units/4/answers-shown.md`). `leaks.js` drives every model of the lesson's reading
through each of its controls and compares every number it shows with every number answer of the lesson's missions.
Whole numbers under 10 are left out. Numbers drawn into a canvas are not seen. The case file is not scanned. Answers that
are not numbers (2.1's models to build and their evidence, 2.5's dot structures) are not scanned either.

Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the task
asks the student to work out; **coincidence** the same digits, a different quantity. The first sort is the scanner's
(from the task's wording and the digits the two numbers share); the last column is my reading of each case. One first sort
is wrong and is corrected in the reading: 2.3 m23-4 task 1 (0.80 is the same fraction, rounded by the jar's 100 atoms).

| Lesson | Models driven | Numbers shown | Number answers | Matched |
|---|---|---|---|---|
| 2.1 The development of atomic models | 9 | 62 | 4 | 1 |
| 2.2 Inside the atom | 3 | 48 | 12 | 3 |
| 2.3 Average atomic mass | 2 | 55 | 12 | 5 |
| 2.4 Light and the quantized atom | 6 | 90 | 11 | 2 |
| 2.5 Arranging electrons | 3 | 101 | 5 | 5 |

| Lesson | Task | Answer | Shown by | First sort | Reading |
|---|---|---|---|---|---|
| 2.1 | Evidence court, m1-3: electrons to equal the mass of one hydrogen ion | 1836 | the cathode-ray tube's note (`cathode`): "about 1,836 times smaller", as it opens | give-away | **give-away**, mild: the case's own evidence gives the same 1,836; the task is the step from charge-to-mass ratio to mass. |
| 2.2 | Evidence file, b-m1-3: percent of a helium-4 atom's mass in its nucleus | 99.97 % | the atom builder (`atomBuilder`) opens on helium-4 and shows "Mass in nucleus 99.97%" | give-away | **give-away**: the same atom and the same quantity. |
| 2.2 | Evidence file, b-m1-5: neutrons in a neon-22 atom | 12 | the nuclide decoder's carbon-12 (`isoDecoder`) and the ion meter's magnesium protons (`ionMeter`) | coincidence | **coincidence**: a mass number and a proton count. |
| 2.2 | Atoms at work, b-m3-6 task 1: neutrons in a chlorine-37 atom | 20 | the ion meter set to calcium shows 20 protons (`ionMeter`) | coincidence | **coincidence**. |
| 2.3 | Spectrum lab, m23-1: average atomic mass of chlorine | 35.45 u | the isotope jar (`isotopeJar`) opens on chlorine, weighted average 35.45 u | give-away | **give-away**: the jar's opening example is the task. |
| 2.3 | Spectrum lab, m23-4 task 1: fraction of boron atoms that are boron-11 | 0.801 | the isotope jar set to boron: "0.20 + 0.80 = 1.00" | coincidence | **give-away**: the same fraction, rounded to the jar's 100 atoms. |
| 2.3 | Spectrum lab, m23-4 task 2: average atomic mass of boron | 10.81 u | the isotope jar set to boron | give-away | **give-away**. |
| 2.3 | Spectrum lab, m23-5: average atomic mass of copper from isotopic masses | 63.55 u | the mass spectrum (`massSpec`) after "Show the average"; the isotope jar set to copper | give-away | **give-away**. |
| 2.3 | Isotopes at work, m23-9: average atomic mass of bromine | 79.9 u | the isotope jar set to boron shows 80 boron-11 atoms | coincidence | **coincidence**: a count of atoms. |
| 2.4 | Light by the numbers, s-m1: wavelength of KUT's signal | 3.31 m | the spectrum explorer (`emExplorer`) after "FM radio 90.5 MHz" | give-away | **give-away**: the same station's frequency, the same wavelength. |
| 2.4 | Light by the numbers, s-m2 task 1: a microwave oven's wavelength in centimeters | 12.2 cm | the spectrum explorer after "Microwave oven" | give-away | **give-away**. |
| 2.5 | Family files, f-m1: electrons in one Na⁺ ion | 10 | the orbital board's element list and the family predictor's group numbers, as they open | coincidence | **coincidence**: an atomic number and a group number. |
| 2.5 | Family files, f-m2: electrons in one Mg²⁺ ion | 10 | as f-m1 | coincidence | **coincidence**. |
| 2.5 | Family files, f-m3: electrons in one Cl⁻ ion | 18 | as f-m1 | coincidence | **coincidence**. |
| 2.5 | Family files, f-m6: electrons in one Cu²⁺ ion | 27 | the orbital board's element list; the family predictor set to cobalt (atomic number 27) | coincidence | **coincidence**: cobalt's atomic number, not copper's ion. |
| 2.5 | Family files, f-m7: electrons in one Fe³⁺ ion | 23 | the orbital board's element list; the family predictor set to vanadium (atomic number 23) | coincidence | **coincidence**. |

Totals: 16 matches, 8 give-aways (2.1 one, 2.2 one, 2.3 four, 2.4 two), 8 coincidences, none read off.
