# Unit 11: mission answers that a model of the reading shows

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
| 11.1 The nucleus and its stability | 5 | 123 | 8 | 6 |
| 11.2 Alpha, beta and gamma decay | 4 | 181 | 7 | 15 |
| 11.3 Half-life, imaging and therapy | 3 | 106 | 10 | 8 |
| 11.4 Fission, fusion and power | 4 | 122 | 7 | 4 |

| Lesson | Task | Answer | Shown by | First sort | Class | Closed |
|---|---|---|---|---|---|---|
| 11.1 | Read the nucleus · n-1 | 78 neutrons | `chemNuc` its drawing (canvas), "78" after Nuclear: iodine-131 decays | coincidence | **give-away**: the text: iodine-131 has 53 protons and 131 − 53 = 78 neutrons, worked out, and the opening drawing labels it 53 p, 78 n | residual |
| 11.1 | Read the nucleus · n-4 | 56 neutrons | `forceTug` a button, "56" after A whole nucleus; `forceTug` its drawing (canvas), "56" after A whole nucleus; `nucChart` readout "Nuclide", "56" as it opens; `nucChart` its drawing (canvas), "56" as it opens | coincidence | **coincidence**: iron-56: a mass number, not a neutron count | not needed |
| 11.1 | Stable or not · s-3 | 0.833 | `nucBuild` readout "Neutrons per proton", "0.83" after − neutron | coincidence | **give-away**: the nucleus builder after "− neutron" is carbon-11: N/Z = 0.83, the ratio the case asks for (first sort: coincidence, a two-figure match) | guard `11.1-s3` |
| 11.2 | Balance the equation · b-3 | 56 | `decayEq` its table, "56" after cobalt-60; `decayEq` its text, "56" after cobalt-60; `decayEq` its drawing (canvas), "56" after cobalt-60 | coincidence | **coincidence**: cobalt-60's alpha product, manganese-56: another reaction | not needed |
| 11.2 | Balance the equation · b-4 | 99 | `decayEq` a button, "99" as it opens; `decayEq` its table, "99" after technetium-99m; `decayEq` readout "Does it really decay this way? (IAEA)", "99" after technetium-99m; `decayEq` its text, "99" after technetium-99m; `decayEq` its drawing (canvas), "99" after technetium-99m | coincidence | **give-away**: the text: technetium-99m decays by gamma emission to technetium-99, written out as an equation | residual |
| 11.2 | Follow the chain · c-1 | 91 | `decaySeries` its text, "91" after Next step | coincidence | **give-away**: the decay series at its second step shows thorium-234 becoming protactinium-234 with Z = 91 (first sort: coincidence) | guard `11.2-c1` |
| 11.2 | Follow the chain · c-2 | 218 | `decayEq` its table, "218" after radon-222; `decayEq` its text, "218" after radon-222; `decayEq` its drawing (canvas), "218" after radon-222 | give-away | **give-away**: the text: radon-222 decays by alpha emission to polonium-218, worked out in an example | residual |
| 11.2 | Follow the chain · c-4 | 206 | `decayEq` its table, "206" after polonium-210; `decayEq` its text, "206" after polonium-210; `decayEq` its drawing (canvas), "206" after polonium-210 | give-away | **give-away**: the text: the series ends at stable lead-206 | residual |
| 11.3 | Choose the isotope · m-2 | 25 % | `halfCurve` its source note, "25" as it opens; `halfCurve` its drawing (canvas), "25" as it opens | coincidence | **coincidence**: a source note's 25, or a scale label | not needed |
| 11.3 | Count the half-lives · h-2 | 25 % | `halfCurve` its source note, "25" as it opens; `halfCurve` its drawing (canvas), "25" as it opens | coincidence | **coincidence**: a source note's 25, or a scale label | not needed |
| 11.3 | Count the half-lives · h-3 | 15.81 years | `halfCurve` its drawing (canvas), "15.81" after cobalt-60 | give-away | **give-away**: the half-life curve set to cobalt-60 labels its time axis at each half-life: 15.81 years at 1/8, the time the case asks for | guard `11.3-h3` |
| 11.3 | Read the curve · v-3 | 30 hours | `halfCurve` its drawing (canvas), "30.05" as it opens | coincidence | **coincidence**: cesium-137's half-life, 30.05 years; the case asks for 30 hours | not needed |
| 11.3 | Read the curve · v-4 | 25 % | `halfCurve` its source note, "25" as it opens; `halfCurve` its drawing (canvas), "25" as it opens | coincidence | **coincidence**: a source note's 25, or a scale label | not needed |
| 11.4 | Power for Texas · t-1 | 2.97 times | `chain` its source note, "3" as it opens; `chain` its drawing (canvas), "3" as it opens; `bindCurve` its drawing (canvas), "3" as it opens; `bindCurve` readout "Mass number", "3" slider at 3 | coincidence | **coincidence**: the whole number 3 | not needed |

## Closed

| Guard | Lesson | Model | Masks | Until solved |
|---|---|---|---|---|
| `11.1-s3` | 11.1 | `nucBuild` | readout "Neutrons per proton", and any number it draws into its canvas, when it shows 0.833 | case s-3 task 1 (Stable or not · s-3) |
| `11.2-c1` | 11.2 | `decaySeries` | `.isn-az > span`, and any number it draws into its canvas, when it shows 91 | case c-1 task 1 (Follow the chain · c-1) |
| `11.3-h3` | 11.3 | `halfCurve` | readout "Time", and any number it draws into its canvas, when it shows 15.81 years | case h-3 task 1 (Count the half-lives · h-3) |

## Held sentences

A wrong-answer message of an earlier step that states the key of a later step. While the earlier step is on screen
and the later one is unsolved, that one sentence is not shown (guard.js, span.ui2held); the rest of the message is.
Since the earlier step always comes first, the sentence is in effect held for the case's first run.

| Lesson | Case | Step | Sentence held | Until | Why |
|---|---|---|---|---|---|
| 11.1 | k-1 | pick | Ask what changes: a new element means a nucleus changed; new substances from the same atoms mean a chemical change; the same substance in a new form is physical. | decide is solved | it states the decide key, "The same iron, oxygen and hydrogen nuclei as before" (new substances from the same atoms) |
| 11.1 | k-3 | pick | Ask what changes: a new element means a nucleus changed; new substances from the same atoms mean a chemical change; the same substance in a new form is physical. | decide is solved | it states the decide key, "The CO₂ molecules: only their arrangement changes" (the same substance in a new form) |
| 11.1 | k-4 | pick | Ask what changes: a new element means a nucleus changed; new substances from the same atoms mean a chemical change; the same substance in a new form is physical. | decide is solved | it states the decide key, "Cobalt became nickel: the number of protons changed" (a new element means a nucleus changed) |
| 11.1 | s-4 | pick | Find N/Z and compare it with the band: too many neutrons means beta decay, too few means a proton becomes a neutron, and beyond lead nuclei often lose alpha particles. | decide is solved | it states the decide key, "No element beyond lead has a stable isotope" (beyond lead nuclei often lose alpha particles) |
| 11.2 | r-1 | n1 | An alpha particle is a helium-4 nucleus. | pick is solved | it names the pick key, "Alpha: a helium-4 nucleus" |
| 11.2 | r-2 | pick | Use what stops it and how it bends: paper stops alpha; thin metal stops beta; gamma passes both, and only alpha and beta bend near charged plates. | decide is solved | it gives the rules the decide key, "Only the open window", is read from (what stops each kind) |
| 11.2 | b-2 | n1 | Beta-minus decay turns a neutron into a proton, so Z goes up by 1. | decide is solved | it states the decide key, "A neutron became a proton; the nucleon count is unchanged" |
| 11.2 | b-4 | n1 | Gamma emission leaves both numbers unchanged. | pick is solved | it gives the pick key: the nuclide with both numbers unchanged, technetium-99 |
| 11.3 | h-3 | n1 | Write the fraction as a power of ½: 1/8 = (1/2)³ is three half-lives, 1/4 = (1/2)² is two. | pick is solved | it states the pick key, "3 half-lives" (1/8 = (1/2)³) |
| 11.3 | m-1 | pick | A scan needs rays that leave the body and reach a camera. | decide is solved | it states the decide key, "Its gamma rays reach the camera" |
| 11.4 | k-3 | pick | Fission splits a heavy nucleus, usually after a neutron strikes it; fusion joins light nuclei; decay is one nucleus changing on its own. | decide is solved | it states the decide key, "One nucleus changes on its own and stays the same size" |
| 11.4 | c-1 | pick | Count new fissions per fission: more than 1, the chain grows; exactly 1, it holds steady; less than 1, it dies out. | decide is solved | it states the decide key, "Move the rods in until each fission leads to one more" (exactly 1, it holds steady) |
| 11.4 | t-3 | pick | Ask where the energy comes from: splitting uranium is fission, joining nuclei in the Sun is fusion, and burning fuel is a chemical change. | decide is solved | it states the decide key, "Bonds between atoms: a chemical change" (burning fuel is a chemical change) |

## Residual

Give-aways left as they are, each with its reason. Most often the reading's own text states the value, so a guard would close nothing.

- 11.1 Read the nucleus · n-1 (78 neutrons): the text: iodine-131 has 53 protons and 131 − 53 = 78 neutrons, worked out, and the opening drawing labels it 53 p, 78 n.
- 11.2 Balance the equation · b-4 (99): the text: technetium-99m decays by gamma emission to technetium-99, written out as an equation.
- 11.2 Follow the chain · c-2 (218): the text: radon-222 decays by alpha emission to polonium-218, worked out in an example.
- 11.2 Follow the chain · c-4 (206): the text: the series ends at stable lead-206.

Also left as they are:

- 11.1 s-3: the nucleus builder still labels carbon-11 "6 p, 5 n" in its drawing; the N/Z the case asks for is 5 ÷ 6. The counts are not the case's answer, so they are not masked.
- 11.3 h-3: with cobalt-60 the half-life curve still marks 5.27, 10.54 and 21.08 years on its time axis (1/2, 1/4, 1/16); only the 1/8 mark is drawn as "?". The time the case asks for is three half-lives, 3 × 5.27 years.
- 11.2 case c-1: the decay series gives each nuclide a spoken label (aria-label) that names its atomic number, 91 at the second step. It is not on screen, but a screen reader says it. Changing it would change the model's code.

## Unit 11 in short

33 matches (one per task, model and place it shows the number): 15 give-away, 0 read off, 18 coincidence. Of the give-aways, 3 closed by 3 guards, 0 by a preset, 12 residual. 13 sentences held.
