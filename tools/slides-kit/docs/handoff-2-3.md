# Unit 2 deck 2.3: handoff

**Deck.** `unit2/slides-2-3.html`, Lesson 2.3 Average atomic mass (TEKS C.6(D)): md5 `a79b1c777fd90221c2c0d9db35c74053`, 276,223 bytes,
2,464 lines, 19 slides, 95 frames, one period of 46.5 minutes (the lesson map's "1"; per-slide minutes in `parts/lessons/2-3/budget.json`: 0.5, 2, 1,
1.5, 1.5, 3.5, 4.25, 4.5, 4, 4.75, 3, 0.75, 0.5, 3.25, 3.25, 3.25, 4, 0.5, 0.5). Built by `python3 build.py 2 3` from `parts/shared/` and
`parts/lessons/2-3/` (markers `01-head-23`, `css-23`, `02-runtime`, `02b-shared`, `sims-23`, `slides-23`); audited by `python3 suite.py
2 3 --theme both --strict-gaps --small-screens-warn` (add `--matrix` once per workshop). Step 02's final run with the matrix:
**23 of 23 pass** in both themes (1,722.9 s; walk 95 of 95 at rest in each theme, 0 at the ceiling; zoom 407 states a theme, bare text
0 out in 1,286 re-flowed states; layout overlap 0 over 2,577 boxes; xcheck 61 of 61; `chem.js` 149); the zoom matrix, 12 cells a theme
(tablet 3, laptop 6, projector 3), 2,208 zoomed states, **0 fails, 0 warnings** in each theme (`workshop/artifacts/02/`). The rejected older deck is `unit2/old-slides/slides-2-3.html`, moved there unread by step 00 with two lines in
`unit2/old-slides/README.md`. 2.3 is the third rebuilt Unit 2 deck: it keeps 2.1's color code and 2.2's drawn-atom conventions, play
controller and form, and adds what 2.4 and 2.5 can start from (below, "What 2.4 and 2.5 reuse").

| # | Title | Frames | Minutes | Check (right) | Animation (stages shown) |
|---|---|---|---|---|---|
| 1 | Average atomic mass | 1 | 0.5 | – | – (the driving question) |
| 2 | Points per basket | 5 | 2 | – (a prediction said aloud) | baskets start, tally, avg |
| 3 | Why 35.45? | 3 | 1 | – | tile tile, parts |
| 4 | Predict now | 3 | 1.5 | (B, A, C) | – |
| 5 | Targets and words | 5 | 1.5 | – | – (2.1's legend; the targets; the word cards) |
| 6 | Weighing atoms | 6 | 3.5 | B | amu c12, parts (the isotope table, HTML) |
| 7 | The mass spectrometer | 8 | 4.25 | A | massSpec parts, beam, count; spectrum cl, cu |
| 8 | The weighted average | 7 | 4.5 | C, B | isoJar jar, sort, avg |
| 9 | Average atomic mass: I do, we do, you do | 10 | 4 | C | spectrum cl, cl-avg, mg, mg-avg, b, b-avg |
| 10 | Why the table shows a decimal | 7 | 4.75 | B, A | massLine cl-avg, cu-q, cu |
| 11 | Isotope ratios at work | 4 | 3 | C | – |
| 12 | Average atomic mass | 2 | 0.75 | – | massLine sum |
| 13 | Checkpoint routine | 6 | 0.5 | – | – |
| 14 to 16 | Checkpoints 1 to 3 | 6 each | 3.25 each | – (written: `m-r3`, `m-r6`, the reading's notebook prompt) | – |
| 17 | Predictions and exit ticket | 7 | 4 | – (slide 4's three answers; the CER exit ticket) | – |
| 18 | Rate your learning | 2 | 0.5 | – | – |
| 19 | Next | 1 | 0.5 | – | – (the three missions; "Next lesson: Light and the quantized atom") |

**The checks.** Eight graded checks on six slides: slide 6 `m-s-mn` (B), slide 7 `m-s-read` (A), slide 8 `m-s-mean` (C) and `m-r5` (B),
slide 9 the boron On your own (C), slide 10 `m-r9` (B) and `m-r10` (A), slide 11 `m-s-ratio` (C): the letters B, A, C, B, C, B, A, C.
Every right option's feedback starts with "Right." (2.2's convention); the answer frame hides the stem; `chem.js` checks every stem, option,
letter and feedback against the reading's item bank. Predict now (slide 4) asks the reading's anticipation guide ag4, ag1 and ag2, answers
B, A, C, revisited on slide 17. Slide 9's boron options are numbers only (10.51, 10.80, 10.81 and 1,081 u) in a 2 × 2 grid, with a 60 s
notebook timer, so students must calculate. **The registry says `"checks": 6`** because the cross-check counts the slides that hold a
check (`xcheck-unit2.js`: "slides with a check are 6, 7, 8, 9, 10, 11"), not the checks; slides 8 and 10 hold two each.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys. The
timers: slide 2 (30 s, think alone: no basket is worth 2.25 points, so how can the average be 2.25?), slide 3 (30 s, the starter "I
think the decimal comes from ____." with its bank), slide 9 (60 s, the boron You do in the notebook), slides 14 to 16 (30, 60 and 90 s
each: think, talk, write) and slide 17 (150 s, the exit ticket). The registry's `keys_cfg` drives slide 9's column (`s09-sim`, card
`s09-i`), slide 14's timer, slide 6's blank-screen tests, slide 7's frame 1 and slide 7's notes; `extras_cfg` is slide 7's `beam` frame
(`#7.2`, `#s07-sim canvas`, block `s07-p3`).

**Animations** (`parts/lessons/2-3/sims.html`, marker `sims-23`; the bench is `gen_scratch.py`, 25 scratch slides of 27 frames, each stage
in the room its slide gives it, checked by `scratch-check.js`: 550 assertions in light and dark, reduced motion and motion on; the bench
suite walk, back, fonts, layout, zoom and render3d 6 of 6, extras by hand with `#22.0`, `#x22-sim canvas`, `x22-side`). `chem.js` (149
checks; `suite.py` runs it once, in light; run alone in dark at step 02 on the final deck: PASS 149) checks every placed stage against the
independent recomputation in `facts.js`, which reads the reading's own data from `unit2/reading-2-3.html` (`ISO23`, `JAR`, the item bank,
the anticipation guide, `GLOSS`, `OBJ`, the worked examples) with its own arithmetic. Seven animations, 24 stages, all placed:

| Animation | Stages | What it shows | Slides |
|---|---|---|---|
| baskets (3) | start, tally, avg | the hook: a basketball hoop in front view with the chips "2-point basket" and "3-point basket"; `tally`: two rows of 60 px balls, "2-point baskets: 9" and "3-point baskets: 3", the point value under each ball, no total; `avg`: [27 points] ÷ [12 baskets] = 2.25 and a number line 2 to 3 (ticks every 0.25) with the dashed "halfway: 2.5" and the solid pointer "average: 2.25 points per basket" | 2 |
| tile (2) | tile, parts | chlorine's periodic-table tile ("17", "Cl", "Chlorine", "35.45"); `parts`: the tile moves left and two count discs (2.2's) appear, "chlorine-35" (17 protons, 18 neutrons) and "chlorine-37" (17 protons, 20 neutrons), with "Not to scale. A real nucleus is far too small to see." | 3 |
| amu (2) | c12, parts | carbon-12 drawn with 2.2's `atom()` and, under it, the 12 u bar: 12 segments, the last one marked, "1 u: one twelfth of the atom's mass" and "the whole carbon-12 atom: exactly 12 u"; `parts`: proton "about 1 u", neutron "about 1 u", electron "almost 0 u" | 6 |
| massSpec (3) | parts, beam, count | the mass spectrometer, left to right: the chamber "1 ionize", the plates "2 accelerate", the magnet "3 bend", the detector "4 detect", the badge "Simulation only." and the caption "Simplified. The bend is exaggerated, and the real beam is invisible."; `beam` plays 1 s: the beam, the two paths, the ions, the two spots, "chlorine-37 bends less" and "chlorine-35 bends more"; `count`: "10,000 ions counted", "7,576 chlorine-35" and "2,424 chlorine-37" | 7 |
| spectrum (7) | cl, cu, cl-avg, mg, mg-avg, b, b-avg | a mass spectrum: "mass (u)" (each mass in two decimals and the name under its bar), "abundance (%)" 0 to 100, one `--e` bar per isotope with its percent above; the `-avg` stages add a solid `--warm` arrow above the axis, tip on the axis, with "average 35.45 u", "average 24.31 u" or "average 10.81 u" | 7, 9 |
| isoJar (3) | jar, sort, avg | a jar of 100 chlorine atoms (48 px discs), 24 of them ringed (chlorine-37), with the key naming both and the chips "76 chlorine-35" and "24 chlorine-37"; `sort` plays 1 s: the discs glide to sorted rows; `avg`: "76 × 34.968853 u = 2,657.63 u", "24 × 36.965903 u = 887.18 u", "2,657.63 u + 887.18 u = 3,544.81 u", "3,544.81 u ÷ 100 atoms = 35.45 u" | 8 |
| massLine (4) | cl-avg, cu-q, cu, sum | a mass line with each isotope's CPK dot (area in proportion to its abundance) and its name, mass and percent above; the dashed "plain mean 35.97 u" and the pointer "average atomic mass 35.45 u"; `cu-q`: copper's dots and "average = ?" at the top left; `cu`: copper's plain mean 63.93 u and average 63.55 u; `sum`: the three callouts (isotopic masses → "read from the mass spectrum"; each mass × its fraction, then add → "a weighted average"; 35.45 u → "a decimal that describes the mix") | 10, 12 |

Every number on a canvas is computed in `sims-23` from the reading's `ISO23` and `JAR` (fractions, products, sums, averages, plain means,
the counts of 10,000, the hook's 27, 12 and 2.25); `facts.js` works each one again. No stage shows an answer before its frame: `baskets`
`start` and `tally`, `tile` `tile`, `massSpec` `parts`, `spectrum` `cl`, `cu`, `mg` and `b`, `isoJar` `jar` and `sort`, and `massLine`
`cu-q` carry no average, weight or outcome (`facts.js` `NO_ANSWER`, run on the bench and in the deck).

**Motion, reduced motion and the rest-capture rule** (kept from 2.2).
- **Two plays of 1 s** (`PLAY_MS`): `massSpec` `beam` (from `parts`; measured 1014 ms) and `isoJar` `sort` (from `jar`; 1013 ms). Each
  holds still for its last 50 ms, so it is at rest before the controller ends it. A play stage entered from any other stage is a tween;
  every other stage change is a 700 ms tween (measured 705 to 721 ms). No live stage.
- **2.2's play controller**: a press during a play lets it finish, rests 0.3 s, then goes on; a double press shows the skipped stage at
  once, then plays the latest; Back ends a play at once (the bench asserts each).
- **The rest-capture rule** (2.2's R1): every play ends before the walk's capture (1 s against 1.1 s), so every walk shot and every
  contact sheet shows its frame at rest. `chem.js` check 16 (2.2's) samples every stage change on a shown host 1100 ms after its
  PageDown with motion on and asserts that no play runs or waits and that the drawing is the one at 3 s. The walk itself reports 95 of
  95 frames at rest in both themes (longest 1,106 ms; 0 at the ceiling).
- **Reduced motion**: each play is one jump to its end state (2 of 2 on the bench); revealed blocks do not fade; Back restores the state.

**The color code** (2.1's Unit 2 code, `docs/handoff-2-1.md`, with 2.2's `--neu` and `--glow`, unchanged; 2.3 adds no token).
- **What 2.3 adds**: lesson constants, not tokens: the CPK fills of chlorine `#35c635`, copper `#c88033`, magnesium `#86b81e` (the
  Unit 4 to 8 decks') and boron `#ffb5b5` (Jmol), each with its symbol in the ink its fill needs (`inkOn`, switch point at relative
  luminance 0.207: copper takes the dark ink, 5.29 : 1, not white at 3.19 : 1). Masses are `--warm`, counts and percents `--e`, the beam
  `--accent`, the spots `--glow`, the plain mean dashed `--muted`.
- **Isotopes of one element share its color.** Chlorine-37 is a ringed chlorine disc (a 4 px `--ink` ring), not a second color, so color
  keeps meaning "element" (2.1's legend: "Atom colors show the element, not the charge."). Every picture that shows both isotopes has a key
  naming both: the jar's key (a plain disc "chlorine-35", a ringed one "chlorine-37") and the spectrometer's labels.
- **Slide 5's legend** keeps 2.1's six entries and caption word for word (`chem.js` reads them from `unit2/slides-2-1.html`).

Contrast (WCAG ratio; `scratch-check.js` on the bench for the canvas, a scripted pass over every frame of the deck for the slide text,
1,254 text boxes a theme; text 4.5 : 1, marks 3 : 1; the full list is `workshop/artifacts/02/contrast.txt`). Light / dark:

| What | Light | Dark |
|---|---|---|
| slide text, lowest of each color: `--ink` / `--muted` / `--accent` / `--e` / `--warm` / `--ok` | 11.60 / 6.43 / 6.98 / 7.01 / 6.23 / 6.17 | 12.16 / 7.70 / 7.09 / 7.11 / 8.82 / 8.60 |
| check feedback, wrong (`--bad`) / right (`--ok`) | 6.11 / 6.17 | 7.17 / 8.60 |
| canvas labels `--ink` / `--muted` / `--e` / `--warm` on the panel | 13.80 / 7.02 / 6.95 / 6.18 | 14.38 / 8.23 / 7.60 / 9.42 |
| count chips / mass chips / word chips / the badge / "magnet" on the magnet | 5.60 / 5.12 / 12.65 / 6.13 / 5.22 | 5.48 / 6.50 / 14.25 / 6.30 / 5.02 |
| element symbols on their CPK fill (ink `#10201c`): Cl / Cu / Mg / B | 7.45 / 5.29 / 7.14 / 10.06 | the same |
| "+" on `--cat` / "−" on `--an` (canvas and legend) | 5.47 / 6.79 | 7.31 / 8.08 |
| marks: the beam / the `--e` bars / the dashed plain mean / the average pointer / outlines and walls | 8.13 / 6.95 / 7.02 / 6.18 / 13.80 | 8.38 / 7.60 / 8.23 / 9.42 / 14.38 |
| the chlorine-37 ring on `--card2` / the 12 u bar's lines on the marked segment / the spots on the detector | 12.65 / 3.87 / 3.40 | 14.25 / 3.68 / 13.33 |

Under the targets, both known: the chlorine fill `#35c635` on the jar's `--card2` is 2.06 : 1 in light (each disc's edge is its keyline,
3.03, or its ring, 12.65); the legend's oxygen swatch "O" (2.1's legend, the same rule in 2.1 and 2.2: white on `#e3332a`, 34 px bold) is
4.40 : 1 in both themes. Faded wrong options after a reveal (opacity 0.4) are left out, as in 2.2.

**The drawings and their physical sense** (plan section 4; each assertion runs on the bench at every stage and room, and in the deck through
`chem.js` check 2; the coordinates come from each animation's `meta()`).
- **The hoop, in front view** (`hoopGeo`, six assertions on every `baskets` stage): the board 500 × 292 px with its inner rectangle 228 ×
  171 px (the real 24 in × 18 in); the rim a flat ellipse 0.34 of the board's width (asserted 0.2 to 0.35; a real rim is 18 in on a 72 in
  board, 0.25, widened so the ball can be 90 px), centered on the board and under the inner rectangle (within 2 px), its top edge at the
  rectangle's bottom edge (within 4 px), in front of the board's lower half; the net hanging from the rim's center line, inside its width,
  narrowing downward (171, 133, 94 px); the rim 1.9 times the ball's diameter (asserted 1.6 to 2.2; the real ratio is 1.9), the ball 90
  px, above the rim and centered over it, 8.5 px clear.
- **The spectrometer** (`specGeo`, nine assertions on `beam` and `count`, and the ions on their paths during the play, 14 samples within
  1.2 px): the beam starts inside the chamber and runs straight at one height through the chamber's hole and both plates' slits; positive
  ions run from the "+" plate toward the "−" plate, left to right; both paths enter the magnet at one point on its edge, each on a
  circular arc whose center is straight below the entry (so the arcs are tangent to the incoming beam); **the paths curve only inside the
  magnet** (every arc inside the magnet's region; every drawn sample on its path within 0.6 px: straight before, arc inside, straight after);
  each leaves along its arc's tangent (within 1°) and runs straight to the detector's face, where both hit between its ends; the lighter
  isotope bends more (**radii 560 px for chlorine-35 and 1,000 px for chlorine-37**: the split is exaggerated, the real ratio of the radii
  being 37 : 35, and the caption says so); the two paths never meet after they split; the spots 107.8 px apart (80 or more); the chamber,
  plates, magnet and detector apart. The reading's own figure curves the paths beyond the magnet; the deck draws them as the instrument
  works (gate judgment call 5).
- **The jar** (`jarGeo`, on all three stages and at 0, 0.25, 0.5, 0.75 and 1 s of the sort): one closed outline from the left lip down,
  round the bottom and up to the right lip, no break wider than 6 px, the only opening the mouth; every 48 px disc 4 px or more clear of
  the 3 px wall's inner edge and below the neck; no two discs touching at rest (2 px); the sort keeps 76 plain and 24 ringed discs.
- **The carbon-12 bar** (`amu`): carbon-12 is 2.2's drawing (12 nucleons at the reading's `nucleons()` positions, each 92.4% or more
  visible; 6 electrons 65.9 px or more apart and 20 px or more from the nucleus); the bar sits under the atom and is as wide as it (555 px
  in the bench's room), 12 segments of 46.3 px against a nucleon's 60 px, so no segment reads as a particle; the last segment is a
  stronger `--warm` tint with a bracket and the leader to "1 u: one twelfth of the atom's mass"; "the whole carbon-12 atom: exactly
  12 u" beside the bar; the same atom on `c12` and `parts`.

**The data and its sources** (all from the reading `unit2/reading-2-3.html`, `ISO23` and `JAR`; `facts.js` reads them there and works
every printed value again).

| Element | Isotope: isotopic mass (u), abundance (%) | Average (printed) | Plain mean |
|---|---|---|---|
| chlorine | chlorine-35: 34.968853, 75.76; chlorine-37: 36.965903, 24.24 | 35.45294 (35.45 u) | 35.97 u |
| magnesium | magnesium-24: 23.985042, 78.99; magnesium-25: 24.985837, 10.00; magnesium-26: 25.982593, 11.01 | 24.30505 (24.31 u) | – |
| boron | boron-10: 10.012937, 19.9; boron-11: 11.009305, 80.1 | 10.81103 (10.81 u) | 10.51 u |
| copper | copper-63: 62.929598, 69.15; copper-65: 64.927790, 30.85 | 63.54604 (63.55 u) | 63.93 u |

- **The jar's 100 atoms**: `JAR.Cl` = 76 and 24 (the abundances rounded to whole atoms); 76 × 34.968853 u = 2,657.63 u, 24 × 36.965903 u
  = 887.18 u, 3,544.81 u ÷ 100 atoms = 35.45 u.
- **The spectrometer's counts**: 10,000 ions × 0.7576 = 7,576 chlorine-35 and × 0.2424 = 2,424 chlorine-37.
- **The worked examples** (slide 9): chlorine 26.4924 u + 8.9605 u = 35.4529 u; magnesium 18.9458 u + 2.4986 u + 2.8607 u = 24.3051 u;
  boron 1.9926 u + 8.8185 u = 10.8111 u. The boron options' wrong values: 10.51 u (the plain mean), 10.80 u (the mass numbers), 1,081 u
  (the percents not divided by 100); the swapped value 10.21 u is computed and printed nowhere.
- **The hook**: 9 × 2 + 3 × 3 = 27 points in 12 baskets, 2.25 points per basket; halfway 2.5. The mix is 3 to 1, as in chlorine.

**The Unit 2 form** (`audits/xcheck-unit2.js`, `blueprint.form` `"unit2"`; 2.2's handoff, "The Unit 2 form for the shared section").
2.3's registry entry: `"blueprint": {"section": "l25", "next": "case", "form": "unit2", "teks_rows": {"C.6(D)": ["2.3.1", "2.3.2",
"2.3.3"]}}`, `matrix` 2.3.1 to 2.3.3, `periods` [[1, 19]]. The form reads 2.3's block of `l25` ("Lesson 2.3 · Average atomic mass ·
C.6(D)" to the next `<h3>`), its line "Deck: 19 slides" (written at step 02, one line, one number; it was "Deck: 21 slides"), one period
from the lesson map, the objectives 2.3.1 to 2.3.3 (C.6(D)), the reading's section map (§2.3.1 → 2.3.1, §2.3.2 → 2.3.2, §2.3.3 →
2.3.3) and the matrix row C.6(D) with its chapter cell "§2.3". Step 02: 61 of 61. The 2.4 and 2.5 dry runs still find every item
("Deck: 25 slides", "Deck: 23 slides"; each block's number is set in that lesson's last step).

**The layout lessons** (fix round 01a and the readability audit).
- **Cognates and isotope names are held whole.** `css-23` sets `.es,.isn{white-space:nowrap}`; `content23.py` `nb_text()` wraps every
  isotope name in DOM text in `<span class="isn">`, a possessive "'s" inside the span (the readability audit joins text nodes with a
  space, so an "'s" outside would count as a word); feedback lines (`data-fb`) get the same joins as characters (`nb_fb()`). A whole
  cognate may move to the next line (slides 7 and 8's rule cards). `chem.js` check 17 asserts one line box for every visible `.es` and
  `.isn` on every frame at 1920 × 1080, and that no isotope name in visible text stands outside a span (a negative test copy fails at
  exactly the frames the review named).
- **A span inside a word-bank chip is not a chip** (step 02). The kit's `.bank span` rule styles every span in a bank, the nested one
  too, so the 01a `.isn` spans drew a second pill inside the chips of slides 14, 15 and 17 (no audit sees it: the pill sits inside its
  own chip). `css-23` now resets `.bank .isn` (padding, border, background, font size) for the bank and its `#s14` to `#s17` variants;
  words, rows and line breaks unchanged. A lesson that puts spans inside bank words needs the same reset.
- **A zoomed row of options keeps the card's margin** (step 02). A row of options cannot shrink (each option nowrap, the row flex
  nowrap), and the runtime's fit test for a re-flowed unit keeps every piece inside the card's border box, padding included, so in four
  zoomed cards (slide 4's question 1, slide 8's second check, slide 17's revisited answers) the last option ran to the card's border
  and slide 17's tick stood across it, at every laptop and projector size; no audit sees it. `css-23` gives the clone's rows
  `width:max-content` and a 32 px right padding (`.zflow .opts:not(.col1):not(.g22)`), so the fit test lowers the zoom a little
  instead; unzoomed frames are byte-identical. 2.2 has four such zoomed units (s10f6, s10f7, s15f9, s15f10), left as they are.
- **Numbers kept with their units and nouns.** `nb_text()` joins with a no-break space: a number and its unit ("1 u", "35.45 u"); a
  standing number and the short noun after it (an isotope name, atoms, protons, neutrons, baskets, points and others; the "35" of
  "chlorine-35" is never joined forward); a sentence's last short number (six characters or fewer) and the word before it, chaining
  through short function words at most twice ("add up to 1.", "a mass of 35.45 u?"). `chem.js` check 17 also asserts no plain space
  between a number and " u" in any frame's text, the cue or the feedback lines.
- **One isotope per line on slide 9.** `statement_lines()` makes each isotope's sentence of the I do, we do and you do a block line
  (`.il`); the text keeps its spaces. Magnesium's line needs 659 px at 36 px bold against a 608 px column, so the I do's and we do's data
  lines are 34 px (the fonts floor), semibold, tracked −0.02 em (widest 593 px).
- **Wording cut for the 35-word budget and the grade-8 limit** (the readability audit: `.reg` FK 8 or less, sentences of 14 words or
  fewer, 35 prose words a frame). The rule cards of slides 8 and 11 are split into short sentences; slide 8's card says "The table
  shows the average atomic mass (masa atómica promedio)." because "The periodic table lists…" scored 8.1; target 2.3.1 reads "from a
  mass spectrum"; stems and options were cut on slides 7, 8, 10, 11 and 17 (slide 10's option C takes the bank's "Yes. Some atoms have
  18.45 neutrons." to stay at 35 words). A token counts as a word if it holds a letter, so "u" counts.
- **Left as they are (the teacher's word):** a few boxes end with one word alone on their last line (slides 1, 3, 6, 8, 10, 12, 14 to
  16); no number, name or cognate is cut.

**For the kit's owner: nowrap text the zoom audit does not measure**

2.3 holds text that must not wrap: every cognate (`.es`), every isotope name (`.isn`), the equation parts (`.nw`) and every option
(`.opt` is `white-space:nowrap`). Such text cannot re-flow, so in a zoomed unit it could run past the unit at a laptop size.
- **What the audit measures today.** `audits/zoom.js` (`textOut`, "gap B") walks every visible text node of the re-flowed clone
  (`.zflow`), line by line, and fails a line that runs past the slide edge (any side) or out of the zoomed unit sideways. Bare text in
  nowrap spans is therefore measured in re-flow mode: 218 re-flowed states a theme in the main pass, 1,286 with the matrix, 0 out.
- **What it does not measure.** (1) `textOut` runs only when `zoomMode` is `reflow` (`zoom.js` lines 60 and 121): the 189 transform
  states a theme (animations, their parts, columns) are not measured. (2) It measures against the unit's border box, so text, or a
  nowrap option, that runs into the card's padding up to its border passes (the case fixed in step 02 above: the runtime's fit test
  accepts it too). (3) Vertically it measures only against the slide edge, not the unit.
- **Checked by hand for 2.3** at 1366 × 768, 1536 × 864 and 1920 × 1080 on the final deck, 1,221 zoomed states (407 at each size,
  `zoomhand02.js` in the step's scratch): every nowrap element of the zoomed unit, in both modes, has one line box, lies inside the
  window and, in re-flow, inside the unit sideways. Nowrap text was measured 684 times, in 258 re-flowed states; no transform state
  holds DOM nowrap text (2.3's transform units are canvases, whose labels the hand zoom checks against the crop: 4,762 labels, the same
  77 em-box flags as step 01, none a cut). 0 nowrap flags on the final deck; on the deck before step 02's second fix the check found the
  option rows of four zoomed cards running into the card's padding, now fixed.
- **A one-line test for `audits/zoom.js`** (not added: the audit is the kit owner's), for every zoomed state in both modes, counting
  nowrap boxes outside the window:

  ```js
  const nwOut=await page.evaluate(()=>{const z=document.querySelector('.zflow')||document.querySelector('.slide.current .zoomed');return z?[...z.querySelectorAll('*')].filter(e=>getComputedStyle(e).whiteSpace==='nowrap'&&e.textContent.trim()&&!e.closest('.sim')).flatMap(e=>[...e.getClientRects()]).filter(r=>r.width&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)).length:0});
  ```

  (fail when `nwOut>0`; for (2), the same filter with the card's content box, `right - paddingRight - borderRightWidth` scaled by the
  zoom, in place of `innerWidth`).

**Known limitations.**
- **The bend is exaggerated** (radii 560 and 1,000 px against a real ratio of 37 : 35); the caption says so, and the badge says
  "Simulation only.".
- **Two zoom crops take in a neighbour's label whole** rather than cut their own pointer (slide 9's chlorine average; slide 10's plain
  mean in the side room): nothing is cut, the crop is wider.
- **The caption band in the top-right corner** (`.ptrow.dr`) on slides 6 and 8, so the atom with its bar and the jar keep the panel's
  full height; every label keeps 12 px from the notch.
- The bench `extras` runs by hand (the registry's `extras_cfg` names deck ids): `#22.0`, `#x22-sim canvas`, `x22-side`, 7 of 7.

**What 2.4 and 2.5 reuse** (lessons never import each other: copy the parts).
- **The helpers**: `nb_text()`, `nb_fb()` and `statement_lines()` in `content23.py` (no-break joins, isotope-name spans, one statement per
  line) and `eqline()` (8.6's: a working breaks only after "="), all in `content23.py`; `cpkDisc()` with `inkOn` (a CPK disc with its symbol ink, the
  ringed variant for a second isotope); `fitCrops` (a unit's own pointer or dashed line is never cut); 2.2's `atom()`, `nucleons()`,
  count disc and play controller with `PLAY_MS`; `chem.js` checks 16 (rest capture) and 17 (one line box per nowrap span; number and unit
  joined) as patterns.
- **Step 02's two rules in `css-23`**: the `.bank .isn` reset (a span inside a bank word is not a chip) and the zoom clone's
  `.zflow .opts:not(.col1):not(.g22)` margin (a zoomed row of options keeps the card's margin); copy both with the isotope spans.
- **The form**: the `"unit2"` form above, an entry like 2.3's with `"section": "l25"`, `"next": "case"` and the lesson's `teks_rows`
  (2.4 `{"C.6(C)": ["2.4.1", … "2.4.6"]}`, two periods; 2.5 `{"C.6(E)": ["2.5.1", … "2.5.4"], "C.5(B)": ["2.5.5", "2.5.6"]}`, two
  periods); write the block's "Deck: N slides" in the lesson's last step.
- **The bench method**: `gen_scratch.py` (every stage in the room its slide gives it), `scratch-check.js` with `facts.js` (both themes,
  reduced motion and motion on, the per-stage facts, the no-answer list, the geometry assertions of every apparatus drawn), the bench
  suite (`--only walk,back,fonts,layout,zoom,render3d`) and extras by hand; then the hand zoom of every frame at 1366 × 768, 1536 × 864
  and 1920 × 1080.
