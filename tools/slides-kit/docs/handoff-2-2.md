# Unit 2 deck 2.2: handoff

**Deck.** `unit2/slides-2-2.html`, Lesson 2.2 Inside the atom: particles, isotopes, ions (TEKS C.6(B)): 22 slides, 140 frames, 8 checks
(slides 6 to 12 and 15, answer letters B, C, A, B, C, A, C, B) and 3 Predict-now questions on slide 4 (B, A, C: the reading's
anticipation guide ag1, ag4 and ag2; revisited on slide 20). One and a half periods (the lesson map's "1.5"): period 1 = slides 1 to 13
(43.75 min), period 2 = slides 14 to 22 (25.75 min, the half period), per-slide minutes in `parts/lessons/2-2/budget.json` (period 1:
0.5, 3, 2, 2, 2.5, 6, 4.25, 5, 4, 4.25, 3.25, 5.5, 1.5; period 2: 3, 4.5, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by
`python3 build.py 2 2` from `parts/shared/` and `parts/lessons/2-2/` (markers `01-head-22`, `css-22`, `02-runtime`, `02b-shared`,
`sims-22`, `slides-22`); audited by `python3 suite.py 2 2 --theme both` (add `--matrix` once per workshop; step 02's final run with it:
23 of 23 in both themes, the matrix 0 fails at 4 screens × 3 browser zooms, deck md5 aecc460e5d5383ed31a5e8ee85fe8108). The rejected older deck is `unit2/old-slides/slides-2-2.html`, moved there unread by step 01 with two lines in
`unit2/old-slides/README.md`. 2.2 is the second rebuilt Unit 2 deck: it keeps 2.1's color code, drawn-atom conventions and form and adds
what 2.3 to 2.5 start from (below, "What 2.3 to 2.5 reuse").

| # | Title | Frames | Minutes | Check (right) | Animation (stages shown) |
|---|---|---|---|---|---|
| 1 | Inside the atom: particles, isotopes, ions | 1 | 0.5 | – | – |
| 2 | Two kinds of iodine | 6 | 3 | – | iodinePair start, same |
| 3 | What was known by 1920 | 4 | 2 | – | atomScale known |
| 4 | Predict now | 3 | 2 | (B, A, C) | – |
| 5 | Targets and words | 5 | 2.5 | – | – (the Unit 2 legend; the targets in two cards, 2 then 3) |
| 6 | Finding the neutron | 12 | 6 | B | chadwick helium, setup, fire, fields, knock (the particle table, HTML) |
| 7 | Where the particles are | 8 | 4.25 | C | atomScale c12, scale, mass |
| 8 | Atomic number and mass number | 8 | 5 | A | buildAtom c12, addp, addn |
| 9 | Counting particles: I do, we do, you do | 12 | 4 | B | buildAtom f19q, f19, al27q, al27, fe56q, fe56 |
| 10 | Isotopes | 9 | 4.25 | C | isoSymbol pair, notation |
| 11 | Isotopes at work | 7 | 3.25 | A | iodinePair same, inside |
| 12 | Ions: gaining and losing electrons | 9 | 5.5 | C | ionMeter na, na+, cl-q, cl-, proton |
| 13 | The three particles | 2 | 1.5 | – | atomScale sum |
| 14 | Warm-up | 5 | 3 | – | – |
| 15 | Ions: I do, we do, you do | 13 | 4.5 | B | ionMeter mg, mg2+, o, o2-, al-q, al3+ |
| 16 to 19 | Checkpoint routine, Checkpoints 1 to 3 | 6 each | 1, 3.25, 3.25, 3.25 | – | – |
| 20 | Predictions and exit ticket | 9 | 5.5 | – | – |
| 21 | Rate your learning | 2 | 1.5 | – | – (the five targets in two frames, 2 then 3) |
| 22 | Next | 1 | 0.5 | – | – (the three missions; "Next lesson: Average atomic mass") |

The checks are the reading's bank items and worked examples (b-s-chad, b-r4, b-s-z, the iron-56 On your own, b-r8, b-r9, b-r11, the
Al³⁺ On your own); slide 10's options are drawn isotope symbols (the symbol 92 px, A and Z 49.68 px, one row).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 2.2 the timers are on slides 2 (30 s, think alone: what could be different deep inside the two atoms?), 3 (60 s, the starter "I think
an atom's element depends on its ____." with its bank), 14 (60 s, the warm-up with its frames and bank), 17 to 19 (30, 60 and 90 s each:
think, talk, write) and 20 (3 min, the exit ticket). The registry's `keys_cfg` drives slide 9's column (`s09-sim`, card `s09-i`), slide
14's timer, slide 3's blank-screen tests, slide 7's frame 1 and slide 7's notes; `extras_cfg` is slide 6's `fire` frame (`#6.3`,
`#s06-sim canvas`, block `s06-p4`).

**Animations** (`parts/lessons/2-2/sims.html`, marker `sims-22`; the bench is `gen_scratch.py`, 36 scratch slides of 40 frames, one slide
per stage in the room the deck gives it, checked by `scratch-check.js`: 780 assertions in light and dark, reduced motion and motion
on; the bench suite walk, back, fonts, render3d, zoom and layout 6 of 6, extras by hand with `#2.0`, `#x02-sim canvas`, `x03-d1`).
`chem.js` (128 checks; `suite.py` runs it once, in light) checks every placed stage against the independent recomputation in
`facts.js`, which reads the reading's own data from `unit2/reading-2-2.html` (`EL`, the particle masses, the charge texts and kinds,
`nucleons()`, the item bank, the anticipation guide, `GLOSS`, the two On your own examples) with its own arithmetic. Six animations, 35
stages, all placed:

| Animation | Stages | What it shows | Slides |
|---|---|---|---|
| iodinePair (3) | start, same, inside | the hook: a salt shaker ("iodized table salt") and a capsule ("treatment capsule"), each beside an iodine atom (CPK `#940094`, "I"); `same`: "53 protons" and "iodine" under each; `inside`: each atom becomes its nucleus as a count disc, "53 protons" with "74 neutrons" (iodine-127, "stable") or "78 neutrons" (iodine-131, "radioactive"), and the not-to-scale caption | 2, 11 |
| atomScale (5) | known, c12, scale, mass, sum | `known`: Rutherford's model as 2.1 draws it (`RUTH_E`); `c12`: carbon-12 (6 protons, 6 neutrons, 6 electrons in the cloud), "Not to scale."; `scale`: the nucleus shrinks to its true size (900 ms) and a dashed marker stands where it is; `mass`: the share bars ("nucleus: more than 99.9%", the computed 99.97% in `meta()` only; "electron cloud: almost all" of the space); `sum`: the three callouts (protons → the element, neutrons → the isotope, electrons → the charge) | 3, 7, 13 |
| chadwick (5) | helium, setup, fire, fields, knock | the reading's "Chadwick's 1932 experiment, simplified": helium's nucleus (2 protons, "charge +2", "mass: about 4 times a proton's", a dashed "?" where more mass must be); the apparatus (alpha source, beryllium, paraffin wax, detector; "Simulation only."); `fire`: alphas to the beryllium, the dashed "unknown radiation" across the gap, protons knocked out to the detector, which flashes; `fields`: the charged plates and a magnet, the line drawn again, "not bent" (bend 0 from charge 0); `knock`: "neutral radiation, not bent by fields" and a zoom panel where one `--neu` particle stops and the struck proton leaves at its speed ("like one billiard ball hitting another") | 6 |
| buildAtom (9) | c12, addp, addn, f19q, f19, al27q, al27, fe56q, fe56 | the reading's "Build an atom" as a readout panel: carbon 6, 6, 6; `addp` one proton and one electron (nitrogen 7, 6, 7); `addn` one neutron (carbon-13); the worked examples with their "?" stages: fluorine-19 (9, 10, 9), aluminum-27 (13, 14, 13, 48 px nucleons), iron-56 (26, 30, 26, a count disc) | 8, 9 |
| isoSymbol (2) | pair, notation | carbon-12 and carbon-14 nuclei side by side; then ¹²₆C, ¹³₆C, ¹⁴₆C with the leader labels "mass number A: protons + neutrons" and "atomic number Z: protons" | 10 |
| ionMeter (11) | na, na+, cl-q, cl-, proton, mg, mg2+, o, o2-, al-q, al3+ | the reading's "Ion charge meter": a dial from 3− to 3+, two tally rows (protons, electrons), unmatched discs ringed, the line "1 unmatched proton: charge +1" or "every proton is matched: no charge", the element, symbol and kind chips; `cl-q` and `al-q` ask ("charge ?", "Compare the two rows."); `proton` adds a proton to sodium: "12 protons: a different element, not a sodium ion", the chip "magnesium" alone, the needle at +1 | 12, 15 |

Every number on a canvas is computed in `sims-22` from the lesson sheet's data and the reading's `EL` (counts, Z, A, A − Z, charges,
kinds, symbols, the nucleus share, the needle's angle, the bend, the speeds); `facts.js` works each one again. Captions and badges are drawn
on the canvas ("Simulation only.", "Not to scale. A real nucleus is far too small to see here.", carbon-12's "Not to scale."); `chem.js`
checks them frame by frame. Before slide 6's answer frame no stage says "neutral", "no charge" or "neutron" or draws a `--neu` disc; before
slide 12's rule card the meter shows no "anion" or "cation" (`na+`'s kind chip reads "ion").

**Motion, reduced motion and the rest-capture rule** (step 02, the teacher's remark R1).
- **Nine plays, each 1 s** (`PLAY_MS` in `sims-22`): `chadwick` `fire` (from `setup`), `fields` (from `fire`) and `knock` (from
  `fields`); `buildAtom` `addp` and `addn` (from `c12`); `ionMeter` `na+` and `proton` (from `na`), `mg2+` (from `mg`) and `o2-` (from
  `o`). Step 01 built them at 2.4, 1.8, 2.4, 1.6, 1.6, 1.6, 1.6, 1.6 and 1.6 s. A play stage entered from any other stage is a 700 ms
  tween; every other stage change is a 700 ms tween (atomScale's `scale` 900 ms). No live stage.
- **The deck shows eight of the plays playing** (slide 6 f3, f5, f9; slide 8 f2; slide 12 f2, f7; slide 15 f1, f5). `addn` is set on
  slide 8's answer frame while its host is hidden and enters at rest on the next frame.
- **A stage that moves opens at rest on its own frame and plays on the next press** (brief 02c of 6.2), and no play starts on a host the
  frame before did not show (`chem.js`: 20 stage changes on shown hosts, 18 entries at rest at 150 ms, 1100 ms and 3 s). A press during a
  play lets it finish, rests 0.3 s at its end, then goes on (the play controller at the top of `sims-22`); two presses during a play show
  the skipped stage at once, then play the latest; Back ends a play at once.
- **The rest-capture rule.** The kit's walk audit (`audits/walk.js`) captures each frame a fixed 1100 ms after its press, and the
  contact sheets are made from those shots. In step 01 every play was longer (1.6 to 2.4 s), so all eight played frames were captured in
  motion; slide 12 f7 showed 12 protons beside sodium's texts ("11 protons (+) in the nucleus", "sodium", "Na", "neutral atom", "every
  proton is matched: no charge", "charge 0"), because the meter swaps its texts at 0.9 of a play. The rest state was always right. The rule
  since step 02: **every play ends before the walk's capture** (1 s against 1.1 s), so every shot and every sheet shows its frame at rest.
  `chem.js` check 16 asserts it: each of the 20 stage changes on a shown host, reached by PageDown with motion on and sampled 1100 ms after
  the press, runs or waits no play (`playing()`) and draws what it draws at 3 s; slide 12 f7 shows "12 protons (+) in the nucleus",
  "12 protons: a different element, not a sodium ion", the chip "magnesium" alone and "charge +1" with the needle at +1. The same check on
  step 01's deck fails on exactly the eight played frames. `walk.js` is unchanged: any deck whose plays run past 1.1 s is still captured
  mid-play (the 1.1 and 2.1 handoffs list that as a limitation; 2.1's longest play is 6.2 s).
- **Reduced motion**: every play is one jump to its end state (9 of 9 on the bench), revealed blocks do not fade; Back restores the state
  exactly.

**The Unit 2 color code** (2.1's, `docs/handoff-2-1.md`, unchanged, with one addition).
- **`--neu`, no charge (the neutron)**: a lesson token in `css-22`, the reading's own gray: light `#6b7176`, dark `#9ba49f`. Plain discs with
  no sign, the size of the protons beside them; a proton and a neutron always differ by the "+" as well as by color.
- **Not in slide 5's legend**: the legend keeps 2.1's six entries and caption word for word ("+ positive charge", "− negative charge", "g
  mass", "# count or whole-number ratio", "probe, beam or alpha particle", "atom (CPK color = element)"; "Atom colors show the element, not
  the charge."). A gray "no charge" swatch there would answer slide 6's check (what the unknown radiation is).
- **Its entry**: the neutron row of slide 6's particle table, whose three rows each open with their particle's disc (`.pd-p`, `.pd-n`,
  `.pd-e`), after the check's answer; `knock` draws the first `--neu` disc on the canvas. `chem.js` asserts no `--neu` disc, DOM or canvas,
  before slide 6's answer frame.
- **Other lesson colors**: `--glow` (2.1's token, the detector's flash), iodine's CPK `#940094` (a lesson constant), the meter's arc tints
  (`--an`, `--muted`, `--cat` at alpha 0.24, so the tick labels keep 4.5 : 1).

Contrast (WCAG ratio; `scratch-check.js` on the bench, both themes; text 4.5 : 1, marks and disc symbols 3 : 1). Light / dark:
- Text: labels `--ink` on the panel 13.80 / 14.38; captions and tick labels `--muted` 7.02 / 8.23; A and Z `--e` 6.95 / 7.60; "anion"
  `--an` 6.73 / 7.99; "cation" `--cat` 5.42 / 7.23; count chips 5.60 / 5.48; the charge chip 4.85 / 5.95; the mass chip 5.12 / 6.50; word
  chips 12.65 / 14.25; the badge 6.13 / 6.30; tick labels on the arc tints 4.81 to 4.87 / 4.92 to 5.30 (the lowest text in each theme:
  4.81 light, the `--an` arc; 4.92 dark, the `--muted` arc).
- Signs and symbols in discs: "+" on `--cat` 5.47 (white) / 7.31 (`#10201c`); "−" on `--an` 6.79 / 8.08; iodine's "I" (white) on `#940094`
  7.82 in both (3.18 on the sphere's highlight, 10.34 on its shade, reported); the alpha "+" 8.20.
- `--neu`: discs on the panel 8.19 / 6.51 (fill 4.90 / 6.51, keyline 8.19 / 3.44).
- Marks: the dashed radiation 8.04 / 8.91 on the slide; the scale marker on the cloud 4.91 / 3.84; the flash 3.71 / 13.45.
- Slide 10's drawn options (DOM): A and Z `--e` on the option fill 6.37 / 7.53; the symbol `--ink` 12.65 / 14.25 (impl01's `ctr10.js`).
- Reported, not gated (marks inside fills, carried by their keylines): dark `--an` keyline on the cloud 1.37, alpha fill 2.03, iodine fill
  2.13; light `--an` fill on the cloud 3.28.

**The drawn-atom conventions added by 2.2** (2.1's conventions hold: `--cat` protons with "+", `--an` electrons with "−", 30 px or
more, the not-to-scale caption on every enlarged nucleus).
- **Nucleons** at the reading's `nucleons()` positions (sunflower packing, protons and neutrons interleaved evenly), 60 px discs (48 px
  for aluminum-27, plan call 12), each 85% or more visible.
- **Electrons spread over the cloud, never on rings**: a golden-angle sunflower over the whole band from the nucleus (16 px clear) to the
  cloud's edge, the radii stepping evenly (`ePos` in `sims-22`); 12 px or more between electrons. The spread assertion (`facts.js`
  `eSpread`, run by `scratch-check.js` and `chem.js`): an atom of 8 or more electrons spreads their distances from the center over 40% or
  more of the band, and no radius has more than 5 electrons within ±10 px (iron-56 in rings failed it in step 01's first draft).
- **Count discs for nuclei over 30 particles** (iron-56, iodine-127, iodine-131): one disc split into a `--cat` and a `--neu` part with
  the count chips ("26 protons", "30 neutrons"; "53 protons", "74 neutrons" or "78 neutrons").
- **One drawing per atom**: the same atom has the same counts, layout and size in every copy; carbon-12 on slides 7, 8 and 13 is one
  drawing (`chem.js` compares the three).
- **Iodine's CPK color `#940094`** (Jmol), a lesson constant because the shared table has no iodine; its "I" white.

**The Unit 2 form for the shared section** (`audits/xcheck-unit2.js`, `blueprint.form` `"unit2"`).
- **What changed in step 01** (`xcheck-unit2.js` only, +65 −12 lines; `xcheck.js` and every other audit unchanged), six branches 2.1's
  blueprint (`l21`) never takes:
  1. the lesson block: if the section holds an `<h3>` "Lesson <L> …", the deck line and the objective rows are read from that heading to
     the next `<h3>`;
  2. the deck line: failing "Teacher deck, (about) N slides, P periods", the block's "Deck: (about) N slides", P from the lesson map;
  3. fractional periods: a lesson-map value with a fraction (2.2's 1.5) asks for ⌈P⌉ period markers, "1.5 periods: two period markers,
     the second a half period";
  4. the chapter cell: a matrix reading cell "§2.2" stands for the sections the reading's item bank maps to that row's objectives;
  5. any number of periods (one for 2.3, three or more);
  6. the dry run prints the block, the deck line, the periods rule and the chapter's sections when a new branch is taken.
- **2.1's result is byte-identical**: `suite.py 2 1 --only walk,xcheck` gives `xcheck.log` and `xcheck.json` equal to the reference run
  in `workshop/artifacts/00/xcheck-ref-2-1/` (137 of 137; step 02 again: the same 137 of 137, `xcheck.json` and `xcheck.log` byte-identical); the other forms' dry runs are unchanged.
- **2.2's run**: 92 of 92 with the blueprint's "Deck: 22 slides".
- **How 2.3, 2.4 and 2.5 register**: an entry like 2.2's, `"blueprint": {"section": "l25", "next": "case", "form": "unit2", "teks_rows":
  {…}}` (2.3 `{"C.6(D)": ["2.3.1", "2.3.2", "2.3.3"]}`; 2.4 `{"C.6(C)": ["2.4.1", … "2.4.6"]}`; 2.5 `{"C.6(E)": ["2.5.1", … "2.5.4"],
  "C.5(B)": ["2.5.5", "2.5.6"]}`), `matrix` the lesson's objectives, `periods` as the lesson map gives (2.3 one, 2.4 and 2.5 two). Each
  block of `l25` carries its own deck line ("Deck: 21 slides", "Deck: 25 slides", "Deck: 23 slides" today); the dry runs of the three
  entries find every item (block, deck line, lesson map, objectives, section map, matrix rows with the chapter cell; 2.5's two rows each
  with its own objectives' sections).
- **Each block's deck number is set in that lesson's last step**, as 2.2's was ("Deck: 23 slides" → "Deck: 22 slides", step 02, one line,
  one number); until then the lesson's xcheck fails on that line alone.

**Known limitations** (reviews 01 and 02; the 2.1 and 4.1/4.2 limitations also apply).
- **The re-flow zoom checks child elements but not bare text**: `zoomReflow` (`parts/shared/02-runtime.html`) keeps each child element
  inside the zoomed copy, but a `nowrap` text node in a zoom unit can run past the screen and the zoom audit (fill only) passes it. 2.2
  fixes its own case with a lesson CSS rule, `.zflow .ptrow.d0 .caprow{white-space:normal}` (slides 7 and 8's caption rows; only the zoomed
  copy changes). Other decks are unchecked; the shared part and the audit are unchanged.
- **Checkpoints at 3.25 min each** (plan 3): their timers fill 3.0 and every frame needs minutes, so period 2 is 25.75 min.
- **The font's hyphen in isotope names**: the deck font draws "-" nearly as wide as "−", so "carbon-12" can read like a subtraction on the
  sheets; the names keep the reading's hyphen, and every formula, charge and difference uses "−" (`chem.js` check 14).
- **The 1.5-period split**: period 2 is a half period (slides 14 to 22, 25.75 min); the form asserts two period markers for "1.5".
- **The plays are 1 s** (the rest-capture rule): Chadwick's `fire` packs the alphas, the radiation, the knocked-out protons and the flash
  into one second; the rest picture keeps every part drawn and labeled, and Back then Next replays it.
- The bench `extras` runs by hand (the registry's `extras_cfg` names deck ids): `#2.0`, `#x02-sim canvas`, `x03-d1`, 7 of 7.

**What 2.3 to 2.5 reuse** (lessons never import each other: copy the parts).
- **The color code with `--neu`**: 2.1's table and legend unchanged, `--neu` (light `#6b7176`, dark `#9ba49f`) for any neutron, entered
  the way slide 6 enters it when a check depends on it; the meter's tints; iodine's `#940094` if iodine returns.
- **The drawn-atom helpers** in `sims-22`: `nucleons()`, `ePos` (the sunflower electrons), the count disc, `atom()`, the not-to-scale
  caption, and `facts.js` `eSpread` with the checks of `chem.js` (packing, visibility, electron gaps, the spread, one drawing per atom).
- **`ionMeter`** (2.5: ions and their charges) and **`isoSymbol`** (2.3: isotope notation before average atomic mass), with their
  `meta()` and `facts.js` stage checks.
- **The play controller** with `PLAY_MS` and the rest-capture rule, and `chem.js` check 16 as the pattern for asserting it.
- **The bench method and the form**: 2.1's bench method (`gen_scratch.py`, `scratch-check.js` with `facts.js`, the bench suite, extras by
  hand), and the `"unit2"` form above.
