# Unit 2: mission answers that a model of the reading shows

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
| 2.1 The development of atomic models | 9 | 110 | 4 | 1 |
| 2.2 Inside the atom | 3 | 122 | 12 | 15 |
| 2.3 Average atomic mass | 2 | 143 | 12 | 15 |
| 2.4 Light and the quantized atom | 6 | 253 | 11 | 5 |
| 2.5 Arranging electrons | 3 | 224 | 5 | 25 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 2.1 | Evidence court · m1-3 | 1836 electrons | `cathode` its source note, "1,836" as it opens | give-away | **give-away**: the case's own evidence gives the number: the ratio is 1,836 times a hydrogen ion's and the charges are the same size; the task is the step from that ratio to the mass. The cathode-ray tube's source note says electrons are about 1,836 times lighter | residual |
| 2.2 | Atoms at work · b-m3-2 | 56 neutrons | `isoDecoder` a number box, "56" after Show how | coincidence | **give-away**: was sorted a coincidence: the nuclide decoder set to technetium-99m fills in its 56 neutrons after Show how. The reading's text says technetium-99m has 43 protons and 56 neutrons | residual |
| 2.2 | Atoms at work · b-m3-6 task 1 | 20 neutrons | `ionMeter` readout "Protons", "20" with calcium (Ca); `ionMeter` readout "Electrons", "20" with calcium (Ca); `ionMeter` readout "Charge = p − e", "20" with calcium (Ca); `ionMeter` its message line, "20" with calcium (Ca); `ionMeter` its drawing (canvas), "20" with calcium (Ca) | coincidence | **coincidence**: calcium's 20 protons and electrons in the ion meter; the case asks for chlorine-37's neutrons | not needed |
| 2.2 | Evidence file · b-m1-3 | 99.97 % | `atomBuilder` readout "Mass in nucleus", "99.97" as it opens | give-away | **give-away**: the atom builder opens on helium-4 and shows the percent of its mass in the nucleus, the case's own atom and quantity; the reading's text says only "more than 99.9%", which is not the same number to two decimals | guard `2.2-bm13` |
| 2.2 | Evidence file · b-m1-5 | 12 neutrons | `isoDecoder` `button.btn`, "12" as it opens; `isoDecoder` its message line, "12" as it opens; `isoDecoder` its text, "12" as it opens; `ionMeter` readout "Protons", "12" with magnesium (Mg); `ionMeter` readout "Electrons", "12" with magnesium (Mg); `ionMeter` readout "Charge = p − e", "12" with magnesium (Mg); `ionMeter` its message line, "12" with magnesium (Mg); `ionMeter` its drawing (canvas), "12" with magnesium (Mg) | coincidence | **coincidence**: a mass number and a proton count: the nuclide decoder's carbon-12 and the ion meter's magnesium, 12 protons; the case asks for neon-22's neutrons | not needed |
| 2.3 | Isotopes at work · m23-9 | 79.9 u | `isotopeJar` its text, "80" after Boron; `isotopeJar` its drawing (canvas), "80" after Boron | coincidence | **coincidence**: a count of atoms: 80 boron-11 atoms in the isotope jar | not needed |
| 2.3 | Spectrum lab · m23-1 | 35.45 u | `isotopeJar` readout "Weighted average", "35.45" as it opens; `isotopeJar` its message line, "35.45" as it opens; `isotopeJar` its drawing (canvas), "35.45" as it opens | give-away | **give-away**: the reading's text gives chlorine's 35.45 u, on its element tile and in its heading "Why 35.45?" | residual |
| 2.3 | Spectrum lab · m23-4 task 1 | 0.801 | `isotopeJar` readout "Fractions add to", "0.80" after Boron; `isotopeJar` its message line, "0.80" after Boron | coincidence | **give-away**: was sorted a coincidence: the isotope jar set to boron shows the same fraction rounded to its 100 atoms (0.80). A quick check of the reading lists 0.199 and 0.801 | residual |
| 2.3 | Spectrum lab · m23-4 task 2 | 10.81 u | `isotopeJar` readout "Weighted average", "10.81" after Boron; `isotopeJar` its message line, "10.81" after Boron; `isotopeJar` its drawing (canvas), "10.81" after Boron | give-away | **give-away**: a quick check of the reading says boron's average atomic mass is 10.81 u | residual |
| 2.3 | Spectrum lab · m23-5 | 63.55 u | `massSpec` its message line, "63.55" after Show the average; `massSpec` its drawing (canvas), "63.55" after Show the average; `isotopeJar` readout "Weighted average", "63.55" after Copper; `isotopeJar` its message line, "63.55" after Copper; `isotopeJar` its drawing (canvas), "63.55" after Copper | give-away | **give-away**: the reading's text gives copper's 63.55 u, in a quick check and in a worked example | residual |
| 2.4 | Light by the numbers · s-m1 | 3.31 m | `emExplorer` readout "Wavelength λ", "3.31" after FM radio 90.5 MHz | give-away | **give-away**: the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon | residual |
| 2.4 | Light by the numbers · s-m2 task 1 | 12.2 cm | `emExplorer` readout "Wavelength λ", "12.2" after Microwave oven | give-away | **give-away**: the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon | residual |
| 2.4 | Light by the numbers · s-m2 task 2 | 1.62 × 10⁻²⁴ J | `emExplorer` readout "Energy per photon E", "1.62 × 10−24" after Microwave oven | give-away | **give-away**: the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon | residual |
| 2.4 | Light by the numbers · s-m3 | 3.19 × 10¹⁴ Hz | `emExplorer` readout "Frequency f", "3.19 × 1014" after TV remote | give-away | **give-away**: the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon | residual |
| 2.4 | Light by the numbers · s-m5 | 7.82 × 10⁻¹⁹ J | `emExplorer` readout "Energy per photon E", "7.82 × 10−19" after UV lamp | give-away | **give-away**: the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon | residual |
| 2.5 | Family files · f-m1 | 10 electrons | `orbitalBoard` a list option, "10" as it opens; `orbitalBoard` its message line, "10" with 10 Ne Neon; `orbitalBoard` its drawing (canvas), "10" with 10 Ne Neon; `orbitalBoard` `p`, "10" with 29 Cu Copper; `familyPredictor` its text, "10" as it opens; `familyPredictor` `p`, "10" after Ni | coincidence | **coincidence**: an element's atomic number in the orbital board's list or the family predictor (neon 10, argon 18, cobalt 27, vanadium 23); the case asks for the electrons of an ion of another element | not needed |
| 2.5 | Family files · f-m2 | 10 electrons | `orbitalBoard` a list option, "10" as it opens; `orbitalBoard` its message line, "10" with 10 Ne Neon; `orbitalBoard` its drawing (canvas), "10" with 10 Ne Neon; `orbitalBoard` `p`, "10" with 29 Cu Copper; `familyPredictor` its text, "10" as it opens; `familyPredictor` `p`, "10" after Ni | coincidence | **coincidence**: an element's atomic number in the orbital board's list or the family predictor (neon 10, argon 18, cobalt 27, vanadium 23); the case asks for the electrons of an ion of another element | not needed |
| 2.5 | Family files · f-m3 | 18 electrons | `orbitalBoard` a list option, "18" as it opens; `orbitalBoard` its message line, "18" with 18 Ar Argon; `orbitalBoard` its drawing (canvas), "18" with 18 Ar Argon; `familyPredictor` its text, "18" as it opens; `familyPredictor` `p`, "18" after He | coincidence | **coincidence**: an element's atomic number in the orbital board's list or the family predictor (neon 10, argon 18, cobalt 27, vanadium 23); the case asks for the electrons of an ion of another element | not needed |
| 2.5 | Family files · f-m6 | 27 electrons | `orbitalBoard` a list option, "27" as it opens; `orbitalBoard` its message line, "27" with 27 Co Cobalt; `orbitalBoard` its drawing (canvas), "27" with 27 Co Cobalt; `familyPredictor` its text, "27" after Co | coincidence | **coincidence**: an element's atomic number in the orbital board's list or the family predictor (neon 10, argon 18, cobalt 27, vanadium 23); the case asks for the electrons of an ion of another element | not needed |
| 2.5 | Family files · f-m7 | 23 electrons | `orbitalBoard` a list option, "23" as it opens; `orbitalBoard` its message line, "23" with 23 V Vanadium; `orbitalBoard` its drawing (canvas), "23" with 23 V Vanadium; `familyPredictor` its text, "23" after V | coincidence | **coincidence**: an element's atomic number in the orbital board's list or the family predictor (neon 10, argon 18, cobalt 27, vanadium 23); the case asks for the electrons of an ion of another element | not needed |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `2.2-bm13` | 2.2 | `atomBuilder` | readout "Mass in nucleus", and any number it draws into its canvas, when it shows 99.97 % | case b-m1-3 task 1 (Evidence file · b-m1-3) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 2.1 Evidence court · m1-3 (1836 electrons): the case's own evidence gives the number: the ratio is 1,836 times a hydrogen ion's and the charges are the same size; the task is the step from that ratio to the mass. The cathode-ray tube's source note says electrons are about 1,836 times lighter.
- 2.2 Atoms at work · b-m3-2 (56 neutrons): was sorted a coincidence: the nuclide decoder set to technetium-99m fills in its 56 neutrons after Show how. The reading's text says technetium-99m has 43 protons and 56 neutrons.
- 2.3 Spectrum lab · m23-1 (35.45 u): the reading's text gives chlorine's 35.45 u, on its element tile and in its heading "Why 35.45?".
- 2.3 Spectrum lab · m23-4 task 1 (0.801): was sorted a coincidence: the isotope jar set to boron shows the same fraction rounded to its 100 atoms (0.80). A quick check of the reading lists 0.199 and 0.801.
- 2.3 Spectrum lab · m23-4 task 2 (10.81 u): a quick check of the reading says boron's average atomic mass is 10.81 u.
- 2.3 Spectrum lab · m23-5 (63.55 u): the reading's text gives copper's 63.55 u, in a quick check and in a worked example.
- 2.4 Light by the numbers · s-m1 (3.31 m): the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon.
- 2.4 Light by the numbers · s-m2 task 1 (12.2 cm): the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon.
- 2.4 Light by the numbers · s-m2 task 2 (1.62 × 10⁻²⁴ J): the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon.
- 2.4 Light by the numbers · s-m3 (3.19 × 10¹⁴ Hz): the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon.
- 2.4 Light by the numbers · s-m5 (7.82 × 10⁻¹⁹ J): the reading's table "Light across the spectrum" lists the same source with its wavelength, frequency and energy per photon.

Also left as they are:

- 2.2 b-m1-3: with helium-4 the atom builder still shows its particles (Z = 2, A = 4); the percent the case asks for comes from the particle masses the case gives. Those counts are not the case's answer, so they are not masked.

## Unit 2 in short

61 matches (one per task, model and place it shows the number): 21 give-away, 0 read off, 40 coincidence. Of the give-aways, 1 closed by 1 guard, 0 by a preset, 20 residual.
