# Unit 11 deck 11.2: handoff (brief 01; the last step adds the blueprint form and the final suite numbers)

**Deck.** `unit11/slides-11-2.html`, Lesson 11.2 Alpha, beta and gamma decay (TEKS C.14(A)): 25 slides, 171 frames, in two periods
(period 1 = slides 1 to 12, 43.25 min; period 2 = slides 13 to 25, 45.75 min), 9 checks and 3 Predict-now questions on slide 4, as
`workshop/plan/11-2.md` revision 2 section 5 lists them. Built by `python3 build.py 11 2` from `parts/shared/` and `parts/lessons/11-2/`
(markers `01-head-112`, `css-112`, `02-runtime`, `02b-shared`, `sims-112`, `slides-112`); registry `built: true`, `checks: 9`, `mentions`
from `mentions.json` (59). Generator `gen_slides.py` → `slides.html` (it also writes `budget.json` and `mentions.json`); audits `chem.js`
(with `facts.js`) and `zoomchecks.js`. 11.2 is the second rebuilt Unit 11 deck: it keeps 11.1's color code (`docs/handoff-11-1.md`)
and adds the alpha particle and gamma (below).

| Slide | Title | Template | Footer reference | Min | Frames | Check |
|---|---|---|---|---|---|---|
| 1 | Alpha, beta and gamma decay | `t-cover` | Reading §11.2 | 0.5 | 1 | |
| 2 | A smoke detector | `t-hook` | Reading §11.2 (smoke detector) | 2.25 | 5 | |
| 3 | Three beams | `t-launch` | Reading §11.2 opener | 3.25 | 6 | |
| 4 | Predict now | `t-routine pn` | Reading §11.2 Before you read | 2 | 3 | ag1, ag3, ag5: B, A, B |
| 5 | Targets and words | `t-words` | Reading §11.2 Vocabulary | 3.5 | 5 | |
| 6 | Three beams | `t-concept wide` | Reading §11.2.1 | 4 | 8 | u112-r1, B |
| 7 | What each one is | `t-concept wide` | Reading §11.2.1 | 3 | 6 | |
| 8 | What stops each kind | `t-concept wide` | Reading §11.2.1 | 5.5 | 10 | u112-r2, C |
| 9 | Danger inside the body | `t-concept wide` | Reading §11.2.1 | 4.25 | 8 | u112-r3, A |
| 10 | Balancing a nuclear equation | `t-concept wide` | Reading §11.2.2 | 5.75 | 13 | u112-r4, C (one row) |
| 11 | Alpha decay at home | `t-concept wide` | Reading §11.2.2 | 5.5 | 12 | u112-r5, B |
| 12 | One picture: three kinds of radiation | `t-summary tfill` | Reading §11.2 Review | 3.75 | 8 | |
| 13 | Warm-up | `t-turn two` | Reading §11.2.1 to §11.2.2 | 2.5 | 5 | |
| 14 | Beta decay | `t-concept wide` | Reading §11.2.3 | 4.25 | 9 | u112-r6, A |
| 15 | Writing beta equations | `t-concept wide` (no picture) | Reading §11.2.3 | 4 | 10 | u112-r7, C |
| 16 | Gamma emission | `t-concept wide` | Reading §11.2.3 | 4.5 | 8 | u112-r8, B |
| 17 | A chain of decays | `t-concept wide` | Reading §11.2.4 | 5.75 | 12 | u112-r10, C |
| 18 | Counting the steps: I do, we do, you do | `t-example w58` | Reading §11.2.4 | 7 | 12 | |
| 19 | Checkpoint routine | `t-routine` | Objectives 11.2.1 to 11.2.4 | 1 | 1 | |
| 20 to 22 | Checkpoint 1, 2, 3 | `t-routine` | Objective 11.2.1, 11.2.2, 11.2.4 | 3.25 each | 6 each | |
| 23 | Predictions and exit ticket | `t-routine t-exit` | Objectives 11.2.1 to 11.2.4 | 5.5 | 9 | |
| 24 | Rate your learning | `t-routine` | All objectives | 1 | 1 | |
| 25 | Next | `t-summary tnext` | Missions 11.2 | 0.5 | 1 | |

**Checks and letters**: slides 6, 8, 9, 10, 11 → B, C, A, C, B; slides 14, 15, 16, 17 → A, C, B, C (A 2, B 3, C 4; no letter twice in a
row); Predict now B, A, B. Each check stands alone (no picture, no band), its subject in its stem; the answer frame keeps the options
with the marked one and the reason line, the question stepping back; options stacked except slide 10 (one row). **Timers**: slide 3 60 s;
slide 12 90 s; slide 13 90 s; slide 18 240 s; slides 20 to 22 30, 60 and 90 s; slide 23 180 s.

## The teacher's screen rule (for every Unit 11 deck)

Quoted exactly (brief 01):

> "A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."

## What 11.2 adds to the Unit 11 color code (plan section 3)

`css-112` copies `css-111`'s six tokens with their source lines (`unit11/lesson-11-2.html` lines 636 and 637 for `--pos`, `--neu`,
`--neg`, `--gold`; lines 17 and 24 for `--ok`; lines 3026 to 3028 for `--u11fis`) and 11.1's legend and icon classes, and adds one token:
`--gam`, gamma rays, the page's `--accent` (line 16, light `#0b5951`; line 23, dark `#5cc4b0`), the color the page's own models give gamma
(`RCOL`, line 3068), so the projector matches the reading. Everything 11.1 set stays as it was: `--prot`, `--neut`, `--pull`, `--fis`,
`--ink`, `--muted`, `--card2` and their uses; "+" on every proton, "−" on every electron, no mark on a neutron, the mark's ink chosen on its
fill; a 3 px `--ink` outline on every disc; energy is not a code color.

The legend on slide 5 prints eight entries, word for word (11.1's six and two new ones, which name the thing only, so the words slide
answers no check): "proton (+)", "neutron (no charge)", "electron (−)", "alpha particle", "gamma ray", "pull arrow", "push arrow", "stable
nucleus". In two columns of four: left "proton (+)", "electron (−)", "alpha particle" (two protons and two neutrons, discs of 36 px or more
with their marks, in a 4 px `--alpha` ring, about 96 px), "gamma ray" (a `--gam` wave); right "neutron (no charge)", "pull arrow", "push
arrow", "stable nucleus". The gamma wave and the pull arrow stand in different columns and rows (`--gam` and `--pull` are both greens).

| Token | Light | Dark | Source | Means | 11.2 uses |
|---|---|---|---|---|---|
| `--alpha` (11.1's; the page's `--gold`) | `#9c7400` | `#e6c65c` | lines 636, 637 | alpha decay and the alpha particle | the alpha particle drawn as 2 protons and 2 neutrons (11.1's discs and marks) inside a 4 px `--alpha` ring; alpha tracks 8 px solid (the field, the shields, the smoke detector's chamber, the skin, the lung); the alpha step arrows and cells of the series; the underline (6 px) of an alpha label. Never text: 4.24 : 1 on the light panel |
| `--beta` (11.1's; the page's `--neg`) | `#2b55b8` | `#8eb1ff` | lines 636, 637 | the electron of beta decay, and beta decay | the beta particle (a 60 px disc with "−"); beta tracks 4 px solid (the field's fan of four, the shields); the beta step arrows and cells of the series; the label "beta (β)"; the negative plate's fill. Text allowed (6.73 : 1 light) |
| `--gam` (new; the page's `--accent`) | `#0b5951` | `#5cc4b0` | lines 16, 23 (RCOL line 3068) | gamma rays | always a wave, never a disc (a photon is not a particle of matter): the field's gamma track (5 px, an arrowhead at the screen), the shields' gamma lane (low 4 px waves), the wave packet of `kinds` and `decay` (6 px, an arrowhead); the dashed 4 px "extra energy" halo of technetium-99m; the labels "gamma (γ)", "gamma ray (γ)", "extra energy", "some get through" (text 8.13 : 1 light, 7.92 dark) |

- **Three radiations, three cues each.** Alpha: the gold ring and the thick solid track, and the word "alpha". Beta: the blue disc with "−",
  the thin track, and the word "beta". Gamma: the teal wave, and the word "gamma". No radiation is told by color alone.
- **The plates** (slides 3 and 6): the negative plate on top, filled `--beta`, with five "−" marks; the positive plate below, filled `--prot`,
  with five "+" marks (white on the light theme's fills, `#10201c` on the dark theme's, 11.1's mark rule); each 60 px thick with a 3 px
  `--ink` outline and its `--ink` label "negative plate", "positive plate". Uncharged (`off`): `--card2`, no marks, each labelled "plate".
- **The field's neutral stages** (`off`, `on`; plan call 8): the tracks `--ink`, all 6 px, unlabeled, so neither color nor width nor a word
  names a beam before slide 6's check; the code styles and names come on `alpha`, `beta`, `gamma`, `all`.
- **Objects** (the lead block, the screen, the shields, the smoke detector, the house, the skin, the lung's lining cells, the radon atoms):
  `--card2` or `--card` with 3 to 4 px `--ink` outlines and `--ink` labels; lead is `--card2` with a 2 px `--muted` cross-hatch; paper is a
  `--card` sheet 8 px thick, thin aluminum a `--card2` sheet 20 px thick, lead 140 px. No object takes a code color (the smoke detector's
  speck has an `--alpha` ring: it is the alpha source).
- **Nuclide chips** (11.1's): the name `--ink`, "92 protons" `--prot`, "146 neutrons" `--neut`, on their 7% tints. Nuclide symbols on the
  canvas are stacked as the page writes them (`iso()`: the numbers 36 px, the symbol 52 px; "alpha particle (⁴₂He)" with parentheses as tall
  as the stack).
- **For 11.3 and 11.4.** Copy `css-112`'s seven tokens and the legend's eight entries; gamma is `--gam`, drawn as a wave, never a disc; 11.4
  draws fission in `--fis` (violet). `--gam` equals the shared `--accent` in the light theme (plan call 17, left to the teacher): keep the
  wave shape and the word with it wherever gamma is drawn.

Contrast in the deck (`chem.js`, each theme): text and chips 4.5 : 1 or more, lowest the `--neut` chip 4.53 (light) and 5.42 (dark);
`--muted` on the cards (the Spanish, slide 4's question line) 7.08 and 7.70; `--gam` as text 8.13 and 7.92; shapes, icons, swatches and
marks 3 : 1 or more, lowest the alpha tracks on `--card2` 3.89 (light) and the neutron on the panel 6.51 (dark); the icons and swatches on
the cards (`--prot`, `--neut`, `--beta`, `--alpha`, `--gam`, `--pull`) 4.28 and 6.10; `--alpha` colors no DOM text.
Contrast on the canvas (measured on the bench by `scratch-check.js`):

| Pair (against what it meets) | Light | Dark | Need |
|---|---|---|---|
| labels `--ink`, `--muted` on the panel | 13.80, 7.02 | 14.38, 8.23 | 4.5 |
| "beta (β)" `--beta` on the panel | 6.73 | 7.85 | 4.5 |
| "gamma (γ)", "extra energy", "some get through" `--gam` on the panel | 8.13 | 7.92 | 4.5 |
| chips: `--ink`, `--prot`, `--neut` on their 7% tints | 12.27, 4.93, 4.53 | 11.14, 6.64, 5.42 | 4.5 |
| the gamma wave `--gam` on the panel | 8.13 | 7.92 | 3 |
| the alpha ring and tracks `--alpha` on the panel; on `--card`; on `--card2` | 4.24; 4.28; 3.89 | 10.00; 9.36; 9.92 | 3 |
| discs: proton, neutron, electron on the panel | 5.42, 4.90, 6.73 | 8.01, 6.51, 7.85 | 3 |
| "+" on a proton and on the positive plate; "−" on the electron and on the negative plate | 5.47; 6.79 | 8.10; 7.94 | 3 |
| reported only: `--alpha` as text (never drawn) | 4.24 | 10.00 | |

## Fix round 01a (review 01, brief 01a)

- **F1.** A stacked symbol keeps the punctuation after it on its line (`hold_punct` in `gen_slides.py`: the symbol and a following , . ; :
  ? or ! in one no-break span; in an equation the mark moves inside the equation's span). Every card with a stacked symbol: 30 hosts at
  rest, 0 lines that start with punctuation; zoomed on slides 10, 11, 13 to 16, 18, 21 and 23, 281 states, 0.
- **F2.** Slide 18's you-do row 2 frame reads "____ alpha" (its answer line unchanged).
- **F3.** Slide 23's word banks: the chips are inline blocks whose rows balance (2 and 3 chips a row, at rest and zoomed), each row a
  chip and its 2 px margins (47 px), so the starters card keeps the stack's height (the walk's container check).
- **F4.** Slide 24 zoomed: a rating row's review reference stands under its text, which is read at 0.82 of the zoomed size: no zoomed line
  under four words. At rest unchanged.
- **F5. Zoom: the clip rule** (10.1's, `handoff-10-1.md`): a clip edge never passes through a drawn object; only ground lines and joining
  objects cross one, each only the edge it travels through, its head and label whole where they show. The crop probe (deck 1.2's, through
  10.1: `parts/lessons/11-2/cropprobe.js` and `cropprobe.py`, which `build.py` does not read) found on `a9b0799f` (light, 106 clipped
  states, 66 with ink at an edge) edges through the shields, the lead and the detector (the lanes ran the room's width), the alpha ring's
  arc at slide 12's beta lane, the lead cut by slide 12's shields part, slide 16's halo and a disc cut by the nucleus's part, and
  uranium-238's ring, the axis's end, the underlines and alpha/after's discs 1 to 3 px from an edge. The parts that must hold shapes are
  now **fixed clips** (`fx4`; `crops()` passes them through as 10.1's FIX: pad 0, no `enclose`, no `fitCrops`), 8 px clear of what each
  holds, or in the middle of a narrower gap two parts share:
  - **shields** (slides 8, 12): a lane holds its label, its particle (the ring whole) and the start of its tracks, and ends 8 px before
    the first shield that stands (the detector at `none`) and before any label level with it; the shields' part holds the shields that
    stand with their labels; a new part, "the detector with its label", holds the detector, its label and, at `lead`, "some get through".
    On slide 12 the detector's label stands over the lead, so the shields' part takes them in ("the shields and the detector with their
    labels"). Slide 8 has 4 parts at `none` (3 before), 5 from `paper` on (4); slide 12 keeps 4. Slide 12's tracks are now 25 px apart
    (28): the plan keeps the ring's lowest point 8 px above the beta lane's top track (they met, 0.25 px), so an edge passes between.
  - **decay**: gamma/before (slide 16) has one part, the nucleus with its chips, the whole dashed halo and "extra energy" (the particle
    part held "extra energy" and an arc of the halo); alpha/after (slide 10): the nucleus's part 8 px clear of the 17 discs and the chips.
  - **series** (slides 17, 18): the chart (the N numbers, the axes with their round ends, the Z numbers, "neutrons, N", uranium-238's ring
    on the last column); the labels right of it (the stacks and their underlines, "protons, Z", the tallies, the key); the labels left.

  After (deck `0f4cc46f`, light and dark): 505 zoomed states, 124 clipped, 98 with ink at an edge, the same 98 in each theme, each a
  joining object or a ground line: the detector's ceiling line and its two lines to the inset (2.2 to 2.4, 11.6; 8); the field's tracks
  out of the source's part and into the screen's (3.0 to 3.3, 6.0, 6.4 to 6.7; 18); the shields' tracks out of each lane, through the
  shields' part and into the detector's (8.0, 8.2, 8.6, 8.8, 12.0 to 12.4; 39); the alpha track and the beta arrow from the nucleus's
  part to the particle's (10.2, 14.4; 4); the series' pointers from the label parts into the chart's (17.0 to 17.11, 18.0 to 18.7; 29).
  The report lists every state; montages and edge lists: `workshop/artifacts/01a/crops/`.
- **F6. Line contrast.** Every thin line meant to be read, against each fill it meets, in both themes (the bench's "lines" group,
  `scratch-check.js`). Four fixes: in the full view the path's cells lie over the step polyline and the alpha-only path (a line over a path
  cell of the other mode met it at 1.59 : 1 light, 1.27 : 1 dark; the last step into lead-206's --ink cell 1.44 : 1 dark), so those lines
  meet only the neutral cells; a 2 px rim in the panel's colour under the chart's rings and the band's frame (--ink over a stable cell
  1 : 1, over --beta 2.05 and 1.83, over --alpha 1.44 dark), under the close view's step arrows (their --ink casing and head edge over
  the cells) and under beta/after's ring (over the neighbouring discs: --ink on a proton 2.55 and 1.79, on a neutron 2.81 and 2.21).

  | Pair (against what it meets) | Light | Dark | Need |
  |---|---|---|---|
  | tracks, rings, underline `--alpha` on the panel (shields, field, decay, body, kinds, the speck) | 4.24 | 10.00 | 3 |
  | `--alpha` tracks on the chamber and the paper's face (`--card`) | 4.28 | 9.36 | 3 |
  | `--alpha` into the lung cells, the screen's spot, the step polyline and the alpha-only path on the neutral cells (`--card2`) | 3.89 | 9.92 | 3 |
  | `--alpha` tracks into the outer layer of skin (`--card2` with 12% `--muted`) | 3.28 | 7.84 | 3 |
  | tracks, arrow, underline, key `--beta` on the panel; across the paper (`--card`); spots and polyline on `--card2` | 6.73; 6.79; 6.17 | 7.85; 7.35; 7.78 | 3 |
  | waves and halo `--gam` on the panel; across the paper (`--card`); across the aluminum and the lead (`--card2`) | 8.13; 8.20; 7.45 | 7.92; 7.42; 7.85 | 3 |
  | leaders and pointers `--muted` (3 px) on the panel; the americium leader on the inset (`--card`) and the case (`--card2`) | 7.02; 7.08, 6.43 | 8.23; 7.70, 8.16 | 3 |
  | hatching `--muted` (2 px) of the lead block and the lead shield, the detector's vents, the chart's 1 px cell edges, on `--card2` | 6.43 | 8.16 | 3 |
  | hatching and radon's wavy arrows `--muted` on the soil (`--card2` with 15% `--muted`); the outer layer's cell lines on the outer layer | 5.19; 5.43 | 6.02; 6.45 | 3 |
  | axes, ticks, outlines `--ink` (2 to 4 px: plates, shields, detectors, house, soil, cells, discs, lead block, screen) on the panel; on `--card`; on `--card2` | 13.80; 13.92; 12.65 | 14.38; 13.46; 14.25 | 3 |
  | rings, the band's frame, the step arrows' casing `--ink` on their rim (the panel's colour) | 13.80 | 14.38 | 3 |
  | the rim on what it crosses: `--alpha`, `--beta`, stable `--ink` cells, `--prot` and `--neut` discs (lowest) | 4.24 | 6.51 | 3 |
  | exempt, listed: the field's stepped-back tracks at 30% on the panel, `--ink`, `--alpha`, `--beta`, `--gam` | 1.83, 1.45, 1.61, 1.66 | 2.49, 2.09, 1.90, 1.89 | |
  | exempt, listed: the chart's neutral cells `--card2` on the panel (their 1 px edge carries them) | 1.09 | 1.01 | |
  | reported: the body's divider `--line` (3 px), a separator between the two scenes, as the panel's own border | 1.54 | 1.78 | |

## Fix round 01b (review 01a, brief 01b)

- **G1.** The word banks of slides 20 to 22 take F3's rule (chips as no-wrap inline blocks whose rows balance, each row a chip and its
  2 px margins); zoomed, "Word bank:" stands on its own line over the chips (`#s2x .zflow .bank>b`), since beside the label balance left
  one chip with it. Slide 12's write-row bank keeps its flex rows: in its 462 px column any two of "mass number", "atomic number" and "new
  element" are wider than the row, so one of them stands alone whatever the rule (left for the review).
- **G2 and G3.** A number stays with its label and its noun (`nb_text` in `gen_slides.py`: "Charge +2", "A 238", "mass number 4",
  "Pu (94)", "about 4 u", "4.47 billion years", "14 steps", "2 fewer"; not with a joining word: "by 4 and", "11.3 asks"); slide 14's
  "(−1). Balanced." holds together. Table cells (slide 12's review rows, slide 13), the word cards' meanings, the routine's step texts and
  the hands-up line balance their lines. The sweep (every frame at rest and every re-flowed zoom state, by the rendered lines): 21
  distinct faults before (11 one-word last lines, 2 numbers torn from a label, 6 from a noun, 2 single chips), 1 after (slide 12's bank,
  above).

## The bench (part A)

`parts/lessons/11-2/gen_scratch.py` → `scratch.html`; `python3 build.py 11 2 --scratch --out <scratchpad>/scratch112.html` (never in a
repo deck). 34 scratch slides: one per stage (32) in the room the deck gives it, `field` `on` and `shields` `lead` in two rooms. The rooms:
the hook (slide 2: two lines and the model caption, 1440 × 429); the launch (slide 3, 1440 × 427); a wide concept slide over the band b11
(one caption row and the model caption, 1440 × 549: slides 6, 8, 11) or b21 (two caption rows, 1440 × 487: slides 7, 9, 10, 14, 16, 17,
whose longest captions take two rows); slide 12's summary column (808 × 567); slide 18's example column, 58 : 42, the data line under both
columns (803 × 608). Every drawing computes its layout from its room.
`DECK=<bench> OUT=<folder> node parts/lessons/11-2/scratch-check.js`: 431 assertions (429 before fix round 01a, whose F6 adds the line contrast in each theme; brief A2 and review 01's P1 and P2: floors, margins, crops, rooms, captions,
bounds; the meta() facts and the physical sense of every stage in every room; the page's CHART byte for byte, SERIES, PASS, SHIELDS, the
element names; the counts; contrast in both themes; reduced-motion end states; every move under the paused test clock). The bench suite:
`python3 suite.py 11 2 --deck <bench> --only walk,back,fonts,layout,extras,zoom --theme light --strict-gaps --small-screens-warn`;
`extras` stops on configuration alone (the registry's `extras_cfg` names deck ids) and runs by hand with
`EXTRAS_CFG='{"hash":"#6.0","canvas":"#x06-sim canvas","block":"x07-band","slides":34}'` (11.1's limitation).

| Animation | Stages | Moves (from rest, ending at rest) | Slides |
|---|---|---|---|
| detector (3) | ceiling, open, alpha | open 0.7 s (the detector to the left third; the inset fades in over the last quarter) | 2, 11 |
| field (6) | off, on, alpha, beta, gamma, all | on 1.5 s (the plates charge, 0 to 0.5 s; the one beam bends apart into three, 0.3 to 1.5 s); alpha, beta, gamma, all 0.5 s | 3, 6 |
| kinds (3) | alpha, beta, gamma | none | 7 |
| shields (4) | none, paper, aluminum, lead | each 0.7 s drop (the sheet's lower edge descends from the rail), then 0.5 s while the tracks it stops draw back to it | 8, 12 |
| body (3) | skin, house, lung | none | 9 |
| decay (6) | alpha/before, alpha/after, beta/before, beta/after, gamma/before, gamma/after | alpha/after 1.2 s (0.55 s gathering, 0.65 s leaving); beta/after the ring at the press, 0.7 s then 1.2 s; gamma/after 1.2 s | 10, 14, 16 |
| series (7) | start, step1, step2, path, radon, alphaonly, ends | step1, step2 0.7 s (the arrow draws); path 1.2 s view change (E7) then 3.0 s steps (E5); alphaonly 1.2 s | 17, 18 |

## Known limitations and deviations

- **The shields' track counts** follow plan sections 2 and 4 (5 tracks a lane, round(5 × share): alpha 0 after paper; beta 4 after paper,
  0 after aluminum; gamma 5, 5 and 2 after lead). Brief A2's "round(10 × share)" would need 10 tracks a lane, against its own A1 ("5 tracks
  a lane").
- **The series' close view** is Z 88 to 93 by N 142 to 147 (the plan's N 140 to 147 has 8 rows): slide 17's long captions take two rows
  (band b21), and 6 rows give 60 px cells, so the Z numbers every 1 at 36 px fit one under each cell. The full view is the page's window
  (Z 80 to 93, N 122 to 147, 13.9 px cells in slide 17's room).
- **The lead's label** is "lead", as plan section 4 and brief A1 have it ("thin" and "several inches" are in the caption); plan section
  3's object line says "lead, several inches".
- **The field's `on`**: the three tracks grow out of the one beam as the plates charge (their bends grow from zero), so the move starts from
  `off`'s drawn beam (brief A1's rule), rather than three new tracks growing from the slit.
- **bounds()** is each drawing's own content rect. The series' close view (slide 17's first frames) is the narrowest drawing: 33% of the
  slide body empty in the walk (the gate is one third, 0.326 measured): a wider room for it would need the 44 px labels larger.
- **The series' labels** (review 01, P1): the plot about a third in from the left; each label within about 150 px of what it labels, on its
  own side: the alpha-only labels, "the band" and lead-206 (two columns from the plot's left edge, so its label stands left) left of the
  N numbers, level with no number; uranium-238, radon-222 and the step labels right of the plot; the tallies and the key at the right. A
  pointer never enters a cell: it ends at its own ring, or 4 px before the first cell on its way (then it points along the target's row).
  The full view numbers N every 10 (ticks every 5; the plan: every 5) so that the left labels stand level with no number. Bench
  assertions: each label's distance and side, each pointer against the plot's cell rectangles (0 crossed).
- **The shields' caption** names thin aluminum and lead only from `aluminum` on ("A sketch. Amounts are not measured." on `none` and
  `paper`): the plan's caption on every stage would show "aluminum" before slide 8's check answers it (plan section 10 item 2).
- **Captions that need two lines** break between their sentences (each sentence an inline block; review 01, P2): slide 12's column reads
  "A sketch: thin aluminum, inches of lead." / "Amounts are not measured."; a bench assertion: no caption line of two words or fewer.

## The data and its sources

Everything the slides and the drawings print comes from `unit11/lesson-11-2.html` (read by `facts.js` in place, never copied by hand):
`U2.NUCDATA.CHART` (line 2349, the IAEA chart of nuclides, data file 2023-10-18) and `U2.E3`'s element table (line 1856) in `sims-112`,
byte for byte; `SERIES` (lines 2940 to 2943; thorium-234 24.1 days), `PASS` and `SHIELDS` (lines 3120, 3121), `RAYS`, `PARENTS`;
`window.LIVE` (the item bank u112-r1 to u112-r12, the anticipation guide, the worked examples we1 to we12, the glossary, the missions).
Computed in code from those: every A, Z and N, every sum, the series' 14 steps (8 alpha, 6 beta), radon-222's place, the alpha-only end,
the counts from the two ends, the shields' tracks (round(5 × share)). The page's own sources: OpenStax Chemistry 2e 21.2 and 21.3; the IAEA
LiveChart; the EPA and the NRC; the National Cancer Institute (cover notes).

## Layout lessons

- A wide slide's band holds two caption rows (b21) where any caption of the slide needs two lines; the picture's room never changes on the
  slide. Captions in a b21 band balance their two lines (`text-wrap: balance`).
- A nuclide's name never breaks at its hyphen (`name_span` in `gen_slides.py`); a nuclear equation breaks, if at all, only after its
  arrow (`eqn`); a symbol is 11.1's stacked `.isn`, its spoken label the page's ("e, mass number 0, atomic number -1").
- Card text, rule lines, steps, write frames and rating lines balance their lines, so no last line is one word.
- Short footer section labels ("Radiation", "Equations", "Series"), so a long cue to the next slide never wraps the footer.
- A table over a wide slide's picture zooms row by row when its card is no zoom unit (`data-zoom="none"`); a model caption under 30
  characters is read at 34 px and is no zoom unit of its own (it would fill a quarter of the screen).
- The checks' answer frames and slide 23's samples keep every frame at 35 words of prose or fewer: the "I can" lines, slide 14's option
  A, slide 21's prompt and slide 11's On your own were tightened (the report lists every cut).

## What 11.3 and 11.4 reuse

- `css-112`'s seven tokens, the legend's eight entries and their swatches, the icon classes (`.f-gam`, `.k-gam`, `.k-alpha`).
- From `sims-112`: `iso()` (a stacked symbol on the canvas), `wave()` (a gamma packet), `alphaP()` (the alpha particle), `stepArrow()`,
  the series' `view()` (cells eased between two windows), the pointer rule (`enterAt`, a leader that never enters a cell), the
  stage-dependent caption (`captions()` with sentence blocks).
- From `gen_slides.py`: `eqn()`, `name_span()`, `caps2()`; from `chem.js`: the equation and working checks (every printed sum
  recomputed), the leak table (what no frame may show before a check's answer or a prediction's outcome).
- 11.3 draws half-lives as numbers the page prints; 11.4 draws fission in `--fis`.

## For the kit's owner

- `extras` cannot run on a scratch deck from the registry (its `extras_cfg` names deck ids): it runs by hand with `EXTRAS_CFG` (11.1's
  note, unchanged).
- No audit was changed. A lesson audit that reads a host's drawn boxes right after `Deck.go` should first call the host's `resize()` and
  `redraw()`: a host whose room changed since its last draw (slide 12's column) still holds the boxes of its earlier size.
