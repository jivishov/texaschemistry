# Unit 9: mission answers that a model of the reading shows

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
| 9.1 What makes an acid or a base | 1 | 19 | 2 | 1 |
| 9.2 Naming acids and bases | 1 | 7 | 0 | 0 |
| 9.3 pH and the hydrogen-ion concentration | 3 | 338 | 13 | 23 |
| 9.4 Strong and weak acids and bases | 1 | 62 | 10 | 5 |
| 9.5 Neutralization and titration | 3 | 68 | 12 | 0 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 9.1 | Which definition fits · d-1 | 0.1 mol | `protonPass` its source note, "0.10" after Ammonia + water | coincidence | **coincidence**: the model's note on 0.10 M ammonia | not needed |
| 9.3 | Back to [H₃O⁺] · k-1 | 3.98 × 10⁻⁷ M | `phScale` readout "[H3O+]", "4 × 10−7" slider set to 6.4 | give-away | **give-away**: the pH scale set to 6.4 shows [H₃O⁺] = 4 × 10⁻⁷ M, the value the case asks for | guard `9.3-k1` |
| 9.3 | Back to [H₃O⁺] · k-3 | 3.16 × 10⁻² M | `phScale` readout "[H3O+]", "3 × 10−2" with Gastric juice, pH about 1.5 | give-away | **give-away**: the pH scale's gastric juice, pH about 1.5, shows [H₃O⁺] = 3 × 10⁻² M, the value the case asks for | guard `9.3-k3` |
| 9.3 | Back to [H₃O⁺] · k-4 | 3.98 × 10⁻³ M | `phScale` readout "[H3O+]", "4 × 10−3" with Vinegar, pH 2.4 | give-away | **coincidence**: vinegar's [H₃O⁺], 4 × 10⁻³ M: another quantity | not needed |
| 9.3 | Back to [H₃O⁺] · k-4 | 3.98 × 10⁻³ M | `phScale` readout "[OH−]", "4 × 10−3" slider set to 11.6 | give-away | **give-away**: the pH scale set to 11.6 shows [OH⁻] = 4 × 10⁻³ M, the value the case asks for | guard `9.3-k4` |
| 9.3 | How many times · t-3 | 10 times | `phScale` its source note, "10" as it opens; `phScale` its drawing (canvas), "10" as it opens; `phScale` readout "pH", "10.0" slider set to 10; `dilutionLadder` its drawing (canvas), "10" as it opens; `indicatorTray` its drawing (canvas), "10" as it opens; `indicatorTray` readout "Changes color", "10.0" after Phenolphthalein; `indicatorTray` its source note, "10.0" after Phenolphthalein | coincidence | **coincidence**: pH values and settings near 10 | not needed |
| 9.3 | pH from [H₃O⁺] · h-1 | 5.6 | `phScale` a list option, "5.6" as it opens; `phScale` its drawing (canvas), "5.6" as it opens; `phScale` readout "pH", "5.6" after Compare two; `phScale` its source note, "5.6" with 1.0 M hydrochloric acid, pH 0.; `indicatorTray` its drawing (canvas), "5.6" as it opens | coincidence | **give-away**: the text: normal rain has a pH of about 5.6 (and the scale drawing) | residual |
| 9.3 | pH from [H₃O⁺] · h-3 | 10.6 | `phScale` its source note, "10.6" slider set to 1 | give-away | **coincidence**: a difference of 10.6 pH units between two solutions | not needed |
| 9.3 | pH from [H₃O⁺] · h-4 | 8.1 | `phScale` a list option, "8.1" as it opens; `phScale` its drawing (canvas), "8.1" as it opens; `phScale` readout "pH", "8.1" with Surface ocean, pH 8.1; `indicatorTray` its drawing (canvas), "8.1" as it opens | coincidence | **give-away**: the text: the surface of the ocean averages about pH 8.1 | residual |
| 9.3 | pH from [H₃O⁺] · h-5 | 4.3 | `phScale` readout "pH", "4.3" with Acid rain, pH 4.2 to 4.4; `indicatorTray` its drawing (canvas), "4.3" as it opens | coincidence | **give-away**: the text: a quick check asks about "acid rain at pH 4.3" | residual |
| 9.4 | Strength against concentration · q-4 | 11 | `ionizeBox` its source note, "11" after NH3 | coincidence | **coincidence**: a ratio of the two beakers, 11 times | not needed |
| 9.4 | Strength against concentration · q-4 | 11 | `ionizeBox` readout "pH", "11.00" with NaOH and 0.0010 M in one beaker | found by hand | **give-away**: the ionization model with NaOH at 0.0010 M shows pH 11.00, the case's answer. The scan sets one control at a time and does not reach it; found by hand | guard `9.4-q4` |
| 9.4 | Strong or weak · s-2 | 1.3 | `ionizeBox` readout "Beaker B · ionized", "1.3" as it opens; `ionizeBox` readout "Beaker A · ionized", "1.3" after CH3COOH | coincidence | **coincidence**: the percent ionized of 0.10 M acetic acid, 1.3%; the case's 1.3 is a pH | not needed |
| 9.4 | Strong or weak · s-4 | 0.42 % | `ionizeBox` readout "Beaker A · ionized", "0.42" after 1.0 M; `ionizeBox` readout "Beaker B · ionized", "0.42" after 1.0 M | coincidence | **give-away**: the ionization model's 1.0 M ammonia shows 0.42% reacted (1.0 M acetic acid shows the same 0.42%, which the text's table gives, and is masked with it) | guard `9.4-s4` |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `9.3-k1` | 9.3 | `phScale` | readout "[H", and any number it draws into its canvas, when it shows 3.98 × 10⁻⁷ M | case k-1 task 1 (Back to [H₃O⁺] · k-1) |
| `9.3-k3` | 9.3 | `phScale` | readout "[H", and any number it draws into its canvas, when it shows 3.16 × 10⁻² M | case k-3 task 1 (Back to [H₃O⁺] · k-3) |
| `9.3-k4` | 9.3 | `phScale` | readout "[OH", and any number it draws into its canvas, when it shows 3.98 × 10⁻³ M | case k-4 task 1 (Back to [H₃O⁺] · k-4) |
| `9.4-s4` | 9.4 | `ionizeBox` | readout "Beaker A · ionized", readout "Beaker B · ionized", and any number it draws into its canvas, when it shows 0.42 % | case s-4 task 1 (Strong or weak · s-4) |
| `9.4-q4` | 9.4 | `ionizeBox` | readout "pH", and any number it draws into its canvas, when it shows 11 | case q-4 task 1 (Strength against concentration · q-4) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 9.3 pH from [H₃O⁺] · h-1 (5.6): the text: normal rain has a pH of about 5.6 (and the scale drawing).
- 9.3 pH from [H₃O⁺] · h-4 (8.1): the text: the surface of the ocean averages about pH 8.1.
- 9.3 pH from [H₃O⁺] · h-5 (4.3): the text: a quick check asks about "acid rain at pH 4.3".

Also left as they are:

- 9.4 q-4: with NaOH at 0.0010 M the ionization model still shows [H₃O⁺] = 1.0 × 10⁻¹¹ M; the pH the case asks for is its exponent. It is another quantity, so it is not masked.
- 9.3 k-4: at pH 11.6 the pH scale still shows [H₃O⁺] = 3 × 10⁻¹² M; the [OH⁻] the case asks for is 1.0 × 10⁻¹⁴ divided by it. The same holds for k-1 and k-3 with [OH⁻].

## Masked with it

The match rule compares numbers of the same quantity, so a guard also masks another state of the same model that shows the same value. Accepted:

- 9.4: 1.0 M acetic acid shows the same 0.42% ionized as 1.0 M ammonia, so it is masked too while case s-4 is unsolved, although the reading's table gives that value.

## Unit 9 in short

30 matches (one per task, model and place it shows the number): 17 give-away, 0 read off, 13 coincidence. Of the give-aways, 6 closed by 5 guards, 0 by a preset, 11 residual.
