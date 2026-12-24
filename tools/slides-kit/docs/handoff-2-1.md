# Unit 2 deck 2.1: handoff

**Deck.** `unit2/slides-2-1.html`, Lesson 2.1 The development of atomic models (TEKS C.6(A)): 27 slides, 180 frames, 12 checks
(slides 6 to 13 and 16 to 19, answer letters B, C, A, C, A, B, A, C and B, A, C, B) and 3 Predict-now questions on slide 4 (B, C, A;
revisited on slide 25); slide 12 also has a class vote in pick mode (not graded; the click audit counts it with Predict now, "4
Predict-now questions"). Period 1 = slides 1 to 14 (46 min), period 2 = 15 to 27 (45.75 min), per-slide minutes in
`parts/lessons/2-1/budget.json` (period 1: 0.5, 3, 2, 2, 2.5, 5.25, 4.75, 4.75, 3, 5, 3.25, 4, 4.25, 1.75; period 2: 3.75, 6.25, 4.25,
4.25, 3.5, 5.5, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 2 1` from `parts/shared/` and `parts/lessons/2-1/` (markers
`01-head-21`, `css-21`, `02-runtime`, `02b-shared`, `sims-21`, `slides-21`); audited by `python3 suite.py 2 1 --theme both` (add `--matrix`
once per workshop; step 02's final run with it: 23 of 23 audits pass in both themes, xcheck 137 of 137, the zoom matrix 12 runs per theme of 250 zoomed
states each, 0 fails). The rejected older deck is `unit2/old-slides/slides-2-1.html`
(215,563 bytes), moved there unread by step 01 with its `unit2/old-slides/README.md` (report 01, B1). 2.1 is the first rebuilt Unit 2 deck: it sets the Unit 2 color
code, the drawn-atom conventions and the blueprint form that 2.2 to 2.5 start from (below, "What 2.2 to 2.5 reuse").

| # | Title | Frames | Minutes | Check (right) | Animation (stages shown) |
|---|---|---|---|---|---|
| 1 | The development of atomic models | 1 | 0.5 | – | – |
| 2 | The sealed box | 9 | 3 | – | sealedBox start, p3, fit3, p5, fit5 |
| 3 | Too small to see | 4 | 2 | – | atomRow bumps, hair |
| 4 | Predict now | 3 | 2 | (B, C, A) | – |
| 5 | Targets and words | 5 | 2.5 | – | – (the Unit 2 legend) |
| 6 | Weighing the evidence | 9 | 5.25 | B | – (the mass table, HTML) |
| 7 | Carbon and oxygen | 9 | 4.75 | C | daltonPair c/one, c/two, c/ratio, n/given, n/ratio, s/given |
| 8 | Dalton's answer | 8 | 4.75 | A | atomModels dalton, co |
| 9 | A beam in a tube | 6 | 3 | C | cathodeTube off, on, plates |
| 10 | Thomson's measurements | 10 | 5 | A | cathodeTube plates, balance, swap |
| 11 | Thomson's model | 7 | 3.25 | B | atomModels thomson/sphere, thomson/full |
| 12 | Gold foil | 9 | 4 | A (and the vote) | goldFoil lab, thomson, real100, real20k |
| 13 | Inside the gold atoms | 8 | 4.25 | C | goldFoil atoms/thomson, atoms/real |
| 14 | Three models so far | 4 | 1.75 | – | atomModels row3 |
| 15 | Warm-up | 8 | 3.75 | – | – |
| 16 | Hydrogen's light | 13 | 6.25 | B | bohrLadder lamp, lines, ladder, drop32, drop62, all |
| 17 | Pinning down an electron | 8 | 4.25 | A | uncertainty start, pin |
| 18 | Find the electron | 9 | 4.25 | C | cloud start, one, hundred, thousand, orbit |
| 19 | Putting the models in order | 6 | 3.5 | B | atomModels row5, row5/ev |
| 20 | Evidence court: I do, we do, you do | 8 | 5.5 | – | atomModels court/1, court/2, court/3 |
| 21 to 24 | Checkpoint routine, Checkpoints 1 to 3 | 6 each | 1, 3.25, 3.25, 3.25 | – | – |
| 25 | Predictions and exit ticket | 9 | 5.5 | – | – |
| 26 | Rate your learning | 2 | 1.5 | – | – |
| 27 | Next | 1 | 0.5 | – | – |

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 2.1 the timers are on slides 3 (60 s, the launch's starter "To learn what is inside an atom, I would ____." with its bank), 15 (60 s
on frame 1, the warm-up with its three frames and bank), 19 (30 s, think alone: what new evidence forced each change?), 20 (2 min, the
you-do in the notebook), 22 to 24 (30, 60 and 90 s each: think, talk, write) and 25 (3 min, the exit ticket). The registry's `keys_cfg`
drives slide 20's court (`s20-sim`, card `s20-w`), slide 15's timer, slide 3's blank-screen tests, slide 2's frame 1 and slide 7's notes;
`extras_cfg` is slide 9's `on` frame (`#9.1`, `#s09-sim canvas`, block `s09-p2` revealed with `plates`).

**Animations** (`parts/lessons/2-1/sims.html`, marker `sims-21`; the bench is `gen_scratch.py`, 47 scratch slides of 53 frames, one slide
per stage in the room the deck gives it and one frame more per extra room, checked by `scratch-check.js`: 535 assertions in light and dark, reduced motion and motion on;
the bench suite walk, back, fonts, render3d, zoom and layout 6 of 6, extras by hand). `chem.js` (97
checks, light; `suite.py` runs it once) checks every placed stage against the independent recomputation in `facts.js`, which reads the
reading's own data from `unit2/reading-2-1.html` (the sealed box's shapes, hit scan and 0.035 fit rule; the mass table; the worked
examples; the item bank and glossary; `U2.TARGETS` and `OPT`; the gold-foil constant; the Bohr constants; the 1s sampler) with its own
arithmetic. Nine animations, 47 stages, all placed (`chem.js`: "placed stages ... of the 47 stages", none left out):

| Animation | Stages | What it shows | Slides |
|---|---|---|---|
| sealedBox (5) | start, p3, fit3, p5, fit5 | the hook: a light sealed box with its aiming margin, four candidate outlines; probes 1 to 3 (`p3`, plays 2.4 s), the chips "fits" and "ruled out by probes 1 and 3"; probes 4 and 5 (`p5`, plays 1.8 s); `fit5`: only Circle fits, the triangle ruled out by 1, 3, 4 and 5 | 2 |
| atomRow (2) | bumps, hair | the launch: an illustration of a microscope image (neutral bumps, "An illustration of a microscope image."); the chip "1,000,000 atoms in a row ≈ the width of one hair" | 3 |
| daltonPair (6) | c/one, c/two, c/ratio, n/given, n/ratio, s/given | multiple proportions as mass bars, one scale per element, no formulas: 1.33 and 2.66 g O per 1.00 g C, 2 : 1; 0.571 and 1.14 g per 1.00 g N, 2 : 1; 0.998 and 1.497 g per 1.00 g S (the check's given) | 7 |
| atomModels (10) | co, dalton, thomson/sphere, thomson/full, row3, row5, row5/ev, court/1, court/2, court/3 | Dalton's CO and CO₂ (CPK spheres, count chips); Dalton's gray ball; Thomson's sphere, then with electrons; the three and the five models in a row (`row5/ev` adds each model's evidence); the court's pairs | 8, 11, 14, 19, 20 |
| cathodeTube (5) | off, on, plates, balance, swap | Thomson's tube: the beam on (1.4 s), bent toward the + plate (1.8 s), balanced by a magnet (1.8 s), the same in every metal and gas (`swap`, 4.2 s) | 9, 10 |
| goldFoil (6) | lab, thomson, real100, real20k, atoms/thomson, atoms/real | the lab view (source, foil, ring detector, four counters): Thomson's prediction (3 s), 100 fired (2.4 s), 20,000 fired (4.5 s: 19,869 / 130 / 1); the atoms view: Thomson's atoms (2.6 s), Rutherford's atoms with a near hit turned back (165°) and a near miss turned (12°) (3.2 s) | 12, 13 |
| bohrLadder (6) | lamp, lines, ladder, drop32, drop62, all | the lamp, the four lines on the dark strip (656.4, 486.2, 434.1, 410.2 nm, each with its color word), the ladder to scale from E = −13.6/n², the drops 3 → 2 (2.4 s) and 6 → 2 (3.4 s), all four drops | 16 |
| uncertainty (2) | start, pin | the two curves, position (Δx, `--accent`) and momentum (Δp, `--warm`); `pin` (2 s): Δx to a third, Δp three times, the product 1.000 on both | 17 |
| cloud (5) | start, one, hundred, thousand, orbit | the 1s cloud from the reading's sampler, seeded: one measurement (a 30 px marker), 100 (2.4 s), 1,000 (6.2 s), Bohr's ring with "inside the orbit: 33%" (the drawn sample's 33.2%; the closed form 32.3%) | 18 |

Every number on a canvas is computed in `sims-21` from the lesson data; `facts.js` works each one again from the reading (the shares past
90° and 10° from C = √(1/20,000), the bins by largest remainder; λ = 1239.84/ΔE; the cloud's peak at 0.96 a₀). Captions and status badges
are drawn on the canvas, not in the DOM ("Simulation only.", the not-to-scale captions, the model and illustration captions); `chem.js`
checks them frame by frame. The one DOM caption is slide 16's orbit caption (`s16-oc`).

**Motion, reduced motion.** No live stage in 2.1 (the layout audit's motion-on pass finds 0 live frames). Sixteen plays (above, with their
lengths); every other stage change is a 700 ms tween. A stage that moves opens at rest on its own frame and plays on the next press
(brief 02c of 6.2), and no play starts on a host the frame before did not show (`chem.js` checks all 28 stage changes on shown hosts, and
the at-rest picture at 150 ms, 1100 ms and 3 s after each press). A press during a play lets it finish, rests 0.3 s at its end, then goes
on (the play controller at the top of `sims-21`); two presses during a play show the skipped stage at once, then play the latest. Under
reduced motion every play is one jump to its end state (16 of 16), the cloud's 3D holds a fixed three-quarter view, and revealed blocks do
not fade; Back restores the state exactly.

**The drawn-atom conventions** (plan sections 3 and 4; step 02, R1).
- **Rutherford's model** (`atomModels` `row3`, `row5`, `row5/ev`, `court/2`, `court/3`; slides 14, 19 and 20): a dashed circle (2 px
  `--muted`, dashes 10 and 8 px) for the atom's edge, the nucleus a 30 px `--cat` disc with its "+" (3 px edge) at the center, and two
  electrons, `--an` discs of 30 px with "−", at 0.72 of the dashed radius, at 200° and 20° (`RUTH_E` in `sims-21`; the canvas's y points
  down). The meta reports it as `ruth`: the count, the fraction, the electrons' centers, the clear space between each electron and the
  nucleus (`gap`) and between each electron and the dashed circle (`edge`, negative where the disc crosses it). Slide 14 (radius 120 px):
  gap 23.4 px, edge 2.1 px; slide 19 (119.6 px, slide 14's size; the five columns' width keeps it under the 120 px cap): gap 23.1 px,
  edge 2.0 px; slide 20 (150 px): gap 45 px, edge 10.5 px.
- **Slide 13's gold atoms** (`goldFoil` `atoms/real`, the teacher's remark R1 at step 02): three identical atoms of 110 px dashed radius,
  each with Rutherford's count and fraction, two electrons at 0.72 × 110 = 79.2 px, out near the dashed edge and 16.2 px clear of the
  nucleus. Their angles, 270° and 350° (`GF_EA`), keep every electron's disc at least its own radius (30 px) clear of every alpha path
  (56.4 px or more), every head at rest (180.1 px or more) and every head moving along its path (33.4 px or more), with no two discs
  overlapping (closest pair 16.2 px). The straight path through the atoms runs 95 px below their centers (`GF_P1`); before R1 it ran 60 px
  above them, which left room for one electron only in the first atom (the near hit and the near miss pass through it). The paths' story
  is unchanged: two straight above and below, one straight through the atoms, the near hit turned back 165°, the near miss turned 12°;
  the caption "Not to scale. The real center is far too small to see."; the play 3.2 s. The meta reports the geometry as `geom`.
  Thomson's atoms (`atoms/thomson`) are unchanged: every mark on the middle row, so a head never covers a label.
- **Checks.** `facts.js` `goldAtoms(meta, refs)` asserts the count equal to Rutherford's (from every placed `ruth`), the three atoms the
  same, each electron 0.6 of the dashed radius or more from its center and at the model's fraction, the clear space to every path and
  head (at rest and moving) of 30 px or more, no two discs overlapping, and the near hit's and near miss's turns; `scratch-check.js` runs
  it on the bench and checks that the painter drew each disc where the meta puts it, and `chem.js` runs it on slide 13 frame 2.
  `facts.js` `ruthConvention(refs, gold)` (step 02a) asserts the convention on every drawing of Rutherford's model, worked from the
  centers and radii: 2 electrons, 16 px or more clear of the nucleus disc, and the edge −1 px or more (a disc may touch the dashed
  circle, as slide 13's top electron does at −0.7 px, but not cross it by more). `chem.js` runs it on slides 14, 19 (both stages) and 20 (both
  stages) and slide 13 frame 2 (6 checks; 97 in all), `scratch-check.js` on the bench's `row3`, `row5`, `row5/ev`, `court/2`, `court/3`
  and `atoms/real` (6 assertions; 535 in all).
- **The rest of the drawn atoms**: Dalton's atom a neutral gray shaded sphere (`#d9dbe6` to `#7b8097`, no symbol); Thomson's sphere the
  pale `--pos-tint` with fixed inks inside it ("+" `#8c2410`, electrons `#2b55b8`); Bohr's nucleus and one electron on the second of three
  `--ink` rings; the quantum model's nucleus in a soft `--an` cloud. Atoms of elements (slide 8's CO and CO₂) are CPK shaded discs with
  their symbol (C `#50565c`, O `#e3332a`), the symbol ink fixed by the fill's luminance. Every drawing with a nucleus carries a
  not-to-scale caption: "Not to scale. A real nucleus is far too small to see here." on the model rows (`row3`, `row5`, `row5/ev`) and
  the court's pairs with Rutherford's model (`court/2`, `court/3`; `court/1`, Dalton and Thomson, has none), and slide 13's own line above.

**The Unit 2 color code** (plan section 3 as built; 2.1 defines it for 2.2 to 2.5). The legend on slide 5 (`s05-leg`) prints six
entries, word for word: "+ positive charge", "− negative charge", "g mass", "# count or whole-number ratio", "probe, beam or alpha particle"
(an `--accent` arrow), "atom (CPK color = element)", with the caption "Atom colors show the element, not the charge." Color is never the
only cue: every charge carries its sign, every spectral line its nm and color word.

| Token | Light | Dark | 2.1 uses |
|---|---|---|---|
| `--cat` (positive charge) | `#c0391b` | `#ff8a6c` | the nucleus, every "+", the anode, the + plate |
| `--an` (negative charge, electrons) | `#2b55b8` | `#8fb3ff` | the electrons of the model drawings, the electron on the ladder, the cathode and its label, the cloud's dots and its one-measurement marker, every "−" |
| `--warm` (mass) | `#835811` | `#e6bd6c` | grams in the mass table and on slide 7's oxygen bars, the momentum curve Δp |
| `--e` (counts and whole-number ratios, bold) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, in `css-21`) | ratio chips ("2 : 1"), the count chips of Dalton's figure, the counters, probe numbers, measurement counts |
| `--accent` (probes, beams, alpha particles) | `#0b5951` | `#73c7b4` | the hook's probe lines, the cathode-ray beam, every alpha path, the position curve Δx |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas and symbols, labels, the energy levels, glass and plate outlines, keylines |
| `--muted` | `#4b5c57` | `#a9bab3` | captions, label lines, status badges and "Simulation only.", the dashed edge of Rutherford's atom |
| `--ok`, `--bad` | `#1f6e4f`, `#a8402f` | `#7fd1a6`, `#f39886` | check feedback only (the picked-option style) |
| `--pos-tint` (lesson) | `#fbe1d9` | `#f2c2b3` | Thomson's sphere (light in both themes, so the fixed inks inside it keep 3 : 1) |
| `--gold` (lesson) | `#9c7400` | `#e6c65c` | the gold foil |
| `--glow` (lesson) | `#6f8f00` | `#d4f542` | the tube's glowing screen, the detector's flashes (a yellow-green, hue 73° / 71°, apart from `--accent` and `--ok`) |
| `--h-glow` (lesson) | `#f3c6ec` | `#8a4a86` | the hydrogen lamp's glow |

Fixed colors in both themes: the alpha heads `#0b5951` discs (48 px) with a drawn white "+"; the spectral strip `#0b0b12` with labels
`#eef0f6` and a 2 px `#8d93a6` keyline on every line (434 and 410 nm alone are under 3 : 1 on the strip); symbols inside discs in a fixed
ink chosen by the fill's luminance (`#ffffff` or `#10201c`). The panel is `mix(--card, --slide, .5)`.

Contrast (WCAG ratio; `scratch-check.js` on the bench, both themes; text 4.5 : 1, marks and disc symbols 3 : 1). Light / dark:
- Text: labels `--ink` on the panel 13.80 / 14.38; captions `--muted` 7.02 / 8.23; counters and probe numbers `--e` 6.95 / 7.60; masses
  `--warm` 6.18 / 9.42; the cathode label `--an` 6.73 / 7.99; the "+" signs `--cat` 5.42 / 7.23; word chips `--ink` on `--card2` 12.65 /
  14.25; mixed chips `--e` on `--card2` 6.37 / 7.53; count chips `--e` on their fill 5.60 / 5.48; the status badge 6.13 / 6.30; the
  strip's labels 17.21.
- Marks: probes `--accent` on the box 7.45 / 8.31; alpha paths 8.13 / 8.38; the beam on the glass 7.75 / 8.12; the foil `--gold` 4.24 /
  10.00; flashes `--glow` 3.71 / 13.45; Thomson's sphere edge 3.21 / 8.17; the "+" marks inside the sphere 7.11 / 5.53 and its electrons
  5.45 / 4.25; cloud dots `--an` 6.73 / 7.99; the cloud marker's keyline 13.80 / 14.38; the levels and photon keylines `--ink` 13.80 /
  14.38; the strip lines' keyline 6.40.
- Symbols in discs: O 4.40 and C 7.43 in both; the electron "−" 6.79 / 8.08; the nucleus "+" 5.47 / 7.31; the alpha head "+" 8.20.
- Reported, carried by the keyline or the label: the strip lines alone, 656 nm 4.90, 486 nm 13.81, 434 nm 2.37, 410 nm 2.71.

**The Unit 2 cross-check form** (`audits/xcheck-unit2.js`, registry `blueprint.form` `"unit2"`; workshop plan 2-1 section 9).
- **What it reads** (`read(d)`), from `unit<U>/blueprint.html` and the reading next to it, no browser: inside the lesson's section
  (`section` to `next`) the line "Teacher deck, (about) N slides, P periods" and the objectives rows `<tr><td>2.1.k</td><td>…</td><td>TEKS /
  SEP</td></tr>` (three cells); in section `map` the lesson-map row whose first cell starts "2.1 " (its third cell: the periods); in section
  `matrix` the row whose first cell carries each `teks_rows` code and one of whose cells is "Deck 2.1" (its second cell: the reading
  sections, "§2.1.1 to §2.1.7"); and the item bank of `reading-<U>-<L>.html` (`id:"…",obj:"2.1.k",sec:"2.1.k"`), which maps each reading
  section to one objective.
- **What it asserts** (`run(...)`, items 1 to 9 of plan section 9): the deck line found, its N equal to the deck's slides ("about" passes
  when N equals the deck) and its P equal to the registry's and the deck's periods; the lesson map's periods equal to both; each
  objective's row found with its `teks_rows` code in the TEKS cell; the section map with one objective per section, and every footer's
  "§2.1.k" a mapped section; every objective reached by a footer and by a slide with a check; the matrix row with "Deck 2.1" and its
  reading cell equal to the sections the footers name; the routine order (Checkpoint routine, Checkpoints 1 to 3, Predictions and exit
  ticket, Rate your learning, Next) ending on the last slide; the registry's `checks` (12) and both period splits against the deck; the
  rate slide's review lines, one per objective, through the shared regex. Then it rewrites each slide's footer from "§2.1.k" to
  "Objective 2.1.m" and fills `matrix[o]` with the slides whose footer reaches o, so the shared assertions of `xcheck.js` (review lines,
  every "slide N" mention, the footer cues) run unchanged. Step 02's run: 137 of 137.
- **Its hooks in `xcheck.js`** (8 inserted lines, no line changed; `workshop/artifacts/01/xcheck/xcheck.js.diff`): a 5-line comment, the
  `require('./xcheck-unit2.js')`, the dry-run line `if(form(d)==='unit2'){bad+=U2.dry(d);continue}` and the run line `if(FM==='unit2'){U2.run(…)}else`
  in front of the Unit 5 and 6 branch. The other forms' dry runs are byte-identical with and without them.
- **The review-line check is circular by construction**: the shared check compares the rate slide's "Review: …" ranges with `matrix[o]`,
  and for this form `matrix[o]` is built from the same footers. It proves the rate slide agrees with the footers, not with the blueprint;
  the blueprint side is items 5 and 6 (each objective reached; the matrix row's reading cell equal to the footers' sections).
- **The dry run**: `XCHECK='[{"lesson": "2.1", …, "form": "unit2", …}]' node audits/xcheck.js --dry` (the README's 2.1 example) prints
  the reads and exits 1 if one is missing. Step 02 (blueprint "about 27 slides"): "deck 27 slides ("about"), 2 periods", every item found.
- **How 2.2 to 2.5 register.** A registry entry like 2.1's: `"blueprint": {"section": "<the lesson's section id>", "next": "<the id of
  the section after it>", "form": "unit2", "teks_rows": {"C.6(B)": ["2.2.1", …]}}` (each TEKS code of the matrix row naming "Deck 2.2" →
  the lesson's objectives in that row) and `matrix` the lesson's objectives; the reading `unit2/reading-2-2.html` must carry the item bank
  in the same form (`id:"…",obj:"2.2.k",sec:"2.2.k"`; it does today), one objective per section. The blueprint today has lesson sections
  `l21` and `l25` only: `l25` ("Lessons 2.2 to 2.5", to `case`) holds the objective rows 2.2.1 to 2.5.6 for all four lessons and no
  "Teacher deck, N slides, P periods" line, and the matrix rows already name "Deck 2.2" to "Deck 2.5". The form reads the first deck line
  in the slice, so each later deck needs its own section (`l22` and the like, with its deck line and its objective rows) before it can
  register, or a change to the form. The lesson-map rows "2.2 …" to "2.5 …" are there.

**Layout conventions decided in this workshop** (step 01 and its review; 6.6's patterns where they apply).
- **Cards cover the picture on `t-concept wide` slides**: a card, a rule card, a prediction with no picture, a talk step or a stacked
  check covers the picture area (`pcover`), one at a time, and the zoom treats each card as the unit; the picture keeps its full 1472 px
  room when it shows.
- **The side column only where a check's stem points at the picture**: slide 6 (the check beside the narrowed mass table), slide 12 (the
  r6 check and its answer beside the lab, the vote beside Thomson's prediction) and slide 18 (the r12 check and its answer beside the
  cloud at `thousand`, step 01a). `chem.js` asserts the card wholly right of the picture's room (32 px clear) and no cover showing there.
  One-row checks (slides 7, 9 and 16) stand in a band under the picture, so it stays for `s/given`, `plates`, `drop32` and `drop62`.
- **Answer frames step the stem back** (6.5's accepted deviation): on slides 6, 8, 10, 11, 12, 13, 17, 18 and 19 the stem hides and the
  options and the answer line stay; the wrong options stay visible (the zoom gate shows a zoomed check's options; the layout audit counts
  a hidden option as a wrap). The checkpoint prompts of slides 22 to 24 step back on their sample frames. Answer lines cut for the 35-word
  budget keep their full line in the notes.
- **Badges and captions are drawn on the canvas**, not as DOM `.sbadge` or caption elements (one exception: slide 16's orbit caption), so
  the layout audit's label checks and `chem.js` see them with the drawing.

**Known limitations** (reviews 01 and 01a, the teacher's gate at step 02; the 6.6 to 4.1/4.2 limitations also apply):
- **Slide 20's rows compact to their tags**: on the you-do answer frame the I do and we do rows of the court column compact to "I do" and
  "We do", not to their evidence lines as the plan describes (the runtime's accumulating column, `.cmp`, which a lesson may not change);
  slide 25's frame 8 compacts sample 1 the same way.
- **Slide 13 opens on `atoms/thomson` at rest**: the host first shows on frame 0, and a play may start only on a host already shown, so
  the alpha paths through Thomson's atoms appear already drawn. Showing their motion needs an extra at-rest frame before the plan's first
  frame (a change to the frame order and minutes).
- **A press during a long play**: the play goes on to its end (up to 6.2 s for the cloud's `thousand`, 4.5 s for `real20k`, 4.2 s for
  `swap`), rests 0.3 s, then the next stage shows; a teacher who presses early waits for the play. The walk audit waits 1100 ms after each
  press, so its shots and the contact sheets can catch a play in motion; the settled states are checked by layout (reduced motion),
  `chem.js` (at rest 3 s after the press), zoom and the bench.
- The bench `extras` runs by hand: the registry's `extras_cfg` names deck ids, so the suite's bench `extras` fails on configuration alone;
  by hand with `#37.0`, `#x37-sim canvas`, `x37-d1` it passes 7 of 7.
- Two lines are longer than the plan's, forced by the register gate (slide 16's rule card A, slide 25's sample card 1), and four answer
  lines are cut for the 35-word budget (slides 13, 17, 18, 19), each with its full line in the notes (report 01).

**What 2.2 to 2.5 reuse** (lessons never import each other: copy the parts).
- **The color code, legend and tokens**: the table above, the slide 5 legend's six entries and caption (`gen_slides.py` `LEG`, the
  sprite icons), the lesson tokens of `css-21` and 6.1's dark `--e`. 2.2's particles, isotopes and ions keep `--cat` for positive with
  "+" and `--an` for negative with "−"; `--e` for counts.
- **The drawn-atom conventions**: atoms of elements as CPK shaded discs with their symbol in a fixed ink chosen by the fill; a nucleus as
  a `--cat` disc with "+" and electrons as `--an` discs with "−", 30 px or more; Rutherford's picture as above (`RUTH_E`: two electrons
  at 0.72 of the dashed radius, out near the edge, and clear by their radius of anything moving through the atom), with the convention's
  numbers: each electron's disc 16 px or more clear of the nucleus disc and the edge −1 px or more (a disc may touch the dashed circle,
  not cross it by more), and slide 19 drawn at slide 14's size (119.6 px against 120 px);
  a not-to-scale caption on every drawing whose nucleus is drawn far too large ("Not to scale. A real nucleus is far too small to see
  here."); the `ruth` and `geom` metas and `facts.js` `goldAtoms` and `ruthConvention` as the pattern for checking drawn atoms.
- **The form**: `blueprint.form` `"unit2"` as above, once the blueprint gives each lesson its section and deck line.
- **The bench method**: animations first on `gen_scratch.py`'s bench (one scratch slide per stage, in the room the deck will give it),
  `scratch-check.js` with `facts.js` recomputing every value from the reading, the bench suite (`--deck <scratch> --only
  walk,back,fonts,layout,zoom,render3d`), extras by hand with bench ids; the sims split into parts outside the repo and joined into
  `sims.html` with a syntax check and a bench rebuild on every join, so the bench never runs on a stale `sims.html`.
