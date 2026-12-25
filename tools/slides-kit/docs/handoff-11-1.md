# Unit 11 deck 11.1: handoff (brief 01: parts A and B; fix round 01a; step 02: the blueprint form, the links and the final suites)

**Deck.** `unit11/slides-11-1.html`, Lesson 11.1 The nucleus and its stability (TEKS C.14(A), C.14(C)): 26 slides in two periods
(period 1 = slides 1 to 12, 40 min; period 2 = slides 13 to 26, 46 min), 168 frames, 9 checks (slides 6, 7, 9, 10, 11, 14, 16, 17 and 18;
answer letters B, C, A, C, B, A, C, B, A) and 3 Predict-now questions on slide 4 (B, A, B; their answers on slide 24, each under its statement word for word, 7.1's form), as
`workshop/plan/11-1.md` revision 2 section 5 lists them (slide 11 as amended at review 01: `c12/still` opens it; 4.75 min). Built by
`python3 build.py 11 1` from `parts/shared/` and `parts/lessons/11-1/` (markers `01-head-111`, `css-111`, `02-runtime`, `02b-shared`,
`sims-111`, `slides-111`; `gen_slides.py` writes `slides.html`, `budget.json` and `mentions.json`, the registry's `mentions`); audited by
`python3 suite.py 11 1 --strict-gaps --small-screens-warn` (with `--matrix --theme both` once per workshop). 11.1 is the first rebuilt Unit 11 deck: it sets the Unit 11 color code (below) and uses the cross-check form
`unit6` (ASSIGNMENT call 6). No older deck existed at the path.

| Slide | Title | Template | Footer | Min | Frames | Check |
|---|---|---|---|---|---|---|
| 1 | The nucleus and its stability | t-cover | Reading §11.1 | 0.5 | 1 | |
| 2 | Two eggs | t-hook | Reading §11.1 opener (a kitchen test) | 2.25 | 6 | |
| 3 | Two iodines | t-launch | Reading §11.1 opener | 3.25 | 7 (60 s timer) | |
| 4 | Predict now | t-routine | Reading §11.1 Before you read | 2 | 3 | ag1, ag3, ag5 (pick) |
| 5 | Targets and words | t-words | Reading §11.1 Vocabulary | 3.25 | 5 | |
| 6 | Methane burns | t-concept wide | Reading §11.1.1 | 3.25 | 6 | u111-r1, B |
| 7 | A nuclear change | t-concept wide | Reading §11.1.1 | 3.25 | 6 | u111-r2, C |
| 8 | Energy on two scales | t-concept wide (no picture) | Reading §11.1.1 | 4.25 | 10 | |
| 9 | Counting nucleons | t-concept wide, side column 600 px | Reading §11.1.2 | 5.75 | 13 | u111-r3, A (one row) |
| 10 | What holds a nucleus together | t-concept wide | Reading §11.1.2 | 3.75 | 7 | u111-r4, C |
| 11 | Every proton pushes | t-concept wide, two hosts | Reading §11.1.2 | 4.75 | 10 | u111-r5, B |
| 12 | One picture: a short pull against a long push | t-summary tfill | Reading §11.1 Review | 3.75 | 8 (90 s) | |
| 13 | Warm-up | t-turn two | Reading §11.1.1 to §11.1.2 | 2.5 | 5 (90 s) | |
| 14 | Which nuclei are stable? | t-concept wide | Reading §11.1.3 | 4 | 8 | u111-r6, A |
| 15 | Neutrons per proton | t-concept wide | Reading §11.1.3 | 3.75 | 10 | |
| 16 | Off the band: which way to decay | t-concept wide | Reading §11.1.3 | 4 | 7 | u111-r7, C |
| 17 | Past lead | t-concept wide | Reading §11.1.4 | 3 | 6 | u111-r11, B |
| 18 | Even or odd? | t-concept wide | Reading §11.1.4 | 3.75 | 7 | u111-r10, A |
| 19 | Predict a decay: I do, we do, you do | t-example w58 | Reading §11.1.3 | 7.25 | 13 (240 s) | |
| 20 | Checkpoint routine | t-routine | Objectives 11.1.1 to 11.1.3 | 1 | 1 | |
| 21 to 23 | Checkpoint 1, 2, 3 | t-routine | Objective 11.1.1, 11.1.2, 11.1.3 | 3.25 each | 6 each (30, 60, 90 s) | |
| 24 | Predictions and exit ticket | t-routine t-exit | Objectives 11.1.1 to 11.1.4 | 5.5 | 9 (180 s) | answers B, A, B |
| 25 | Rate your learning | t-routine | All objectives | 1 | 1 | |
| 26 | Next | t-summary tnext | Missions 11.1 | 0.5 | 1 | |

**Timers**: slide 3 60 s; 12 90 s; 13 90 s; 19 240 s; 21 to 23 30, 60 and 90 s; 24 180 s; each at most its frame's minutes.
**Checks**: 7.4's `check()` (`right`, the reason line `ans`, one feedback line per option from the page's bank, cut, "Right." first on the
right one); every check stands alone with its picture hidden (`pcover pchk`) and its subject in its stem; on the answer frame the stem
steps back. Each check is cut to three of the bank's four options; the cut option and its feedback are said in the answer frame's note.
**Rooms**: every placed stage stands in a room the bench proved (gen_scratch.py ROOMS): the hook; the launch's band; b11 under a wide
picture (one caption row 44 px, or 40 px past 60 characters, and the model caption 34 px); beside slide 9's 600 px side column; slide 12's
summary column (808 × 608); slide 19's 58 : 42 column. Since fix round 01a (review 01, F3) slide 19's data line runs under both
columns, as on the other chart slides, so the chart's room in the deck is 803 × 608, 41 px taller than the bench's 803 × 567 (`chem.js`
checks its four stages there); on the you do the picture and its line leave the grid. Slide 8 has no picture: its energy strip stands with the Watch and Finish-it cards.

**Animations** (`parts/lessons/11-1/sims.html`): eight animations, 40 stages, none live; all are scripted drawings over `Deck.canvasSim`.
Every moving stage opens at rest on its own frame and plays on the next press (the standing rule; review 01 refused the own-clock reveal).

| Animation | Stages | Moves (from rest, ending at rest) | Slides |
|---|---|---|---|
| eggs (3) | still, spin, open | spin 4.0 s (egg 2 stops by 2.0 s) | 2 |
| iodine (3) | salt, nuclei, fate | nuclei 0.7 s (the shaker and the capsule move to the top corners; septic ease) | 3 |
| change (4) | chem/before, chem/after; nuc/before, nuc/after | chem/after 1.5 s; nuc/after 0.7 s, then 1.2 s | 6; 7 |
| nucleus (4) | i131, i131/AZ, u238, tc99m | none | 9 |
| tug (5) | push, pull, far, pn, sum | far 1.5 s | 10; 11 (second host, pn); 12 (sum) |
| pairs (4) | c12/still, c12, bars, neutrons | c12 3.0 s from c12/still (15 lines one by one, then the chip); bars 0.7 s (septic ease) + 1.5 s | 11 |
| chart (14) | light/all, light/stable, light/line, all/stable, carbon, carbon/14, regions, arrows, lead, gaps, na24, na24/mode, f18, f18/mode | light/stable 0.7 s (fade); all/stable 1.2 s (view change) | 14 to 17, 19 |
| evens (3) | all, split, oo | split 1.2 s | 18 |

Review 01's items, as built: P1 the chart's axis titles beside their axes ("neutrons, N" above the N axis's top end, "protons, Z" centred
under the Z numbers; nothing right of the plot but the label column); P2 the "other" cells and their key swatch in the pre-16 neutral;
P3 `tug` `sum`: the ringed proton the one nearest the centre, its pull links 8 px solid `--pull` over the discs (on a 14 px casing of the
panel's color), the push lines 4 px dashed `--prot` (on an 8 px casing), the discs 104 px (as large as the 808 × 608 column allows with its
two labels); P4 every leader line ends 8 px or more short of the number's glyphs (measured from the glyphs, not the em box); P5 the
pictures scaled up, never the type: the eggs 300 × 224 px at a quarter and three quarters of the room, slide 6's molecules 1.28 times
(hydrogen 77 px, carbon 113 px, oxygen 96 px across, the Alvarez proportion kept), the pairs bars 72 px thick 110 px apart and the hexagon's
ring 175 px, the evens bars 96 px thick 160 px apart and the four odd-odd nuclei with 88 px discs across the room (the bars step back on
`oo`), the light chart's labels at 44 px in a 520 px column with the composition centred (its plot is set by the room's height: 31 rows of
13.3 px cells under the axis titles).

The data are constants at the top of `sims-111` with their source lines: the page's `U2.NUCDATA.CHART` copied byte for byte (line 2338,
IAEA LiveChart of Nuclides, data file 2023-10-18), the element symbols and names of the page's `U2.E3` (line 1845), the energies of the
lesson sheet (methane 890.8 kJ/mol; iodine-131 0.9708 MeV per decay, the page's `I131_MEV`, times 1.602176634 × 10⁻¹³ J and
6.02214076 × 10²³, the page's `U2.nuc` constants: 9.37 × 10⁷ kJ/mol). Every N, N/Z, pair count, chart count and energy ratio is computed
in `NUC`, `CH` and `EN`; `facts.js` recomputes them from the page itself.

## The teacher's screen rule (for every Unit 11 deck)

Relayed in brief 01's addendum (2026-12-24), quoted exactly:

> "A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."

For 11.2 to 11.4: the suites run unchanged; a fail that occurs only at a phone-size or tablet-size viewport is listed in the report
under "small screen, waived by the teacher's rule" (deck, slide, frame, the cell, the audit line) and not fixed; fails at laptop or
projector sizes are fixed.

## The Unit 11 color code (set by 11.1; plan section 3)

The page draws its models in one palette; the deck takes the same colors, so a student sees the same red protons, gray neutrons, blue
beta and gold alpha on the projector as in the reading's models (3.1's choice for Unit 3). The tokens are lesson tokens in `css-111`,
copied from the page's tokens with their source lines: `--pos`, `--neu`, `--neg`, `--gold` from `unit11/lesson-11-1.html` lines 636 (light)
and 637 (dark); `--ok` from lines 17 and 24; `--u11fis` from lines 3015 to 3017.

The legend on slide 5 prints six entries, word for word: "proton (+)" (a `--prot` disc with "+"), "neutron (no charge)" (a `--neut`
disc), "electron (−)" (a `--beta` disc with "−"), "pull arrow" (a solid `--pull` arrow), "push arrow" (a dashed `--prot` arrow), "stable
nucleus" (an `--ink` chart square). The arrows' meanings are slide 10's: the legend names them "pull arrow" and "push arrow", not what
pushes, so it does not answer Predict-now Q2 (plan call 19).
On the slide the legend is a card of two equal columns. Zoomed (re-flow), its columns take their widths from their entries and the right
column's entries carry the right margin, so the zoom stops where the widest row, "neutron (no charge)", fits (about 1.56 times at
1920 × 1080; fix round 01a, F4: the equal columns had let the zoomed text run off the slide). Copy that `.zflow` rule with the legend.

| Token | Light | Dark | Means | 11.1 uses |
|---|---|---|---|---|
| `--prot` (the page's `--pos`) | `#c0391b` | `#ff9a6c` | protons, and the push between protons | every proton disc with its "+"; "53 protons", "atomic number Z: protons"; the push arrows (dashed) and the word "push"; on the chart from `regions`, the cells of "a proton becomes a neutron" and its arrow; slide 19's fluorine-18 cell on `f18/mode` and "p → n" |
| `--neut` (the page's `--neu`) | `#6b7176` | `#9ba49f` | neutrons | every neutron disc (no mark); "78 neutrons", "neutrons: N = A − Z", "+ 4 neutrons", the neutron chips of `pairs`, "44 more neutrons than protons", "no charge: no push" |
| `--beta` (the page's `--neg`; equal to the shared `--an` in light) | `#2b55b8` | `#8eb1ff` | the electron of beta decay, and beta decay | the fast electron (a 60 px disc with "−") and its 4 px arrow, "fast electron (e⁻)"; on the chart from `regions`, beta-decay cells and the beta arrow; slide 19's sodium-24 cell on `na24/mode` and "beta decay" |
| `--alpha` (the page's `--gold`) | `#9c7400` | `#e6c65c` | alpha decay | on the chart from `regions`, alpha cells and the alpha arrow; the underline of "beyond lead"; in 11.2 the alpha particle. Never text: on the light panel it reads 4.24 : 1 (a shape needs 3 : 1, text 4.5 : 1) |
| `--pull` (the page's `--ok`) | `#1f6e4f` | `#6fcf9c` | the strong nuclear force's pull | the pull arrows (solid) and the word "pull", "beyond its reach: no pull", the near-neighbour links of `tug` `sum`, "pull: only near neighbors", the legend's pull swatch |
| `--fis` (the page's `--u11fis`) | `#7a4ea3` | `#c6a4ee` | fission (11.4) | defined, never drawn in 11.1 (plan call 20) |
| `--ink` | shared | shared | stable nuclei; mass number, nucleons, energy; outlines and labels | the chart's stable cells (the band), "mass number A: protons + neutrons", N/Z values, the name chips, every energy value with its unit, every disc's 3 px outline, rings (4 px), frames, the region notes' text, labels |
| `--muted` | shared | shared | captions, label lines, the N = Z line, the neutral cells' edge | the dashed N = Z line (4 px), the leaders (3 px), the 1 px edge of the known cells before `regions` and of the "other" cells and their key swatch from `regions` on, the scale bar "1 fm = 10⁻¹⁵ m", the motion lines of the eggs, the arrow between "before" and "after" |
| `--card2` | shared | shared | a neutral: known, or "other" | the known non-stable cells before `regions`; from `regions` on every n, q, f and ? cell as one "other" and its key swatch (review 01 P2: a `--muted` fill read almost like the stable `--ink`); the shade "no stable nuclei" past lead, the eggs' shells, the shaker and the capsule |

- **Marks.** "+" on every drawn proton, "−" on every drawn electron (and the positron's "+" in 11.2), none on a neutron (RULES 8's marks rule
  carried into Unit 11). The mark's ink is chosen on its fill: white on the light theme's `--prot` and `--beta`, `#10201c` on the dark
  theme's (5.47 : 1 and 6.79 : 1 in light on the bench). Every disc has a 3 px `--ink` outline, so color is never the only cue.
- **Arrows carry a second cue** (plan call 21): push arrows dashed (6 px, 14 px dashes), with the word "push" beside every arrow; pull arrows
  solid (6 px) with the word "pull"; every head 60 px long and 60 px across. `--prot` and `--pull` have nearly equal luminance, so the dash
  and the word carry the difference.
- **The chart's modes and "other".** Before slide 16's rule card (`regions`), the chart draws known cells in one neutral (`--card2` with a
  1 px `--muted` edge) and stable cells `--ink`, so no decay color answers a check before it is asked; on slide 19 a mode color appears only
  on `na24/mode` and `f18/mode`. From `regions` on, each cell in its mode's color: S `--ink`, b `--beta`, p `--prot`, a `--alpha`, and n, q, f,
  ? (neutron emission, proton emission, spontaneous fission, other) as one "other" in the pre-16 neutral, `--card2` with a 1 px `--muted`
  edge (review 01 P2; the page draws n and q gray and f violet; on the projector those 112 cells and the 42 "?" cells read as one
  unexplained color: plan call 20). The key (60 px swatches, `--ink` text; the "other" swatch `--card2` with its 1 px `--muted` edge)
  reads "stable", "beta decay", "a proton becomes a neutron", "alpha decay", "other". Stable cells in the all window are drawn 1.6 times
  their cell so the band reads at 10 m; the cells are a texture (plan call 8).
- **The region notes** ("too many neutrons", "too many protons", "beyond lead") are `--ink` text underlined 6 px in their mode's color,
  not text in the mode's color: `--alpha` text would be 4.24 : 1 on the light panel.
- **Atoms of a chemical reaction** (slide 6 only): the page's ball colors, fixed in both themes, carbon `#4a4f55`, hydrogen `#f4f4f0`,
  oxygen `#e5484d`, with the element symbol on every sphere (36 px or more: white on carbon, `#10201c` on hydrogen, black on oxygen, for
  4.5 : 1 on the fill and on the renderer's lighter centre) and a 3 px `--ink` outline; the caption "Atom colors show the element. Electrons
  are not drawn." Sizes from van der Waals radii (Alvarez 2013: H 1.20, C 1.77, O 1.50 Å), scaled so hydrogen is 60 px across and then
  1.28 times (review 01 P5): hydrogen 77 px, carbon 113 px, oxygen 96 px (RULES 8's 60 px floor kept, the proportion kept). The balls are drawn with the deck's sphere renderer (`Deck.spheres`), one scene per molecule (one scene
  while they move), placed as the page's figure places them: bond lengths are not to scale, so every symbol shows. No slide of 11.1 puts
  atoms and nucleons in one picture; one that does adds "Nucleus colors show the particle."
- **Energy is not a code color** (no legend entry): `--ink` with its unit, labelled in words ("Energy released per mole"), so it never meets
  `--alpha`'s gold or `--fis`'s violet in 11.4.
- **The picked option** of Predict now: 7.1's style (`--accent` fill), copied through `css-74`; a wrong value `--bad` only in the
  graded-check style. The legend's and the icons' "+" and "−" marks take the canvas's ink: white on the light theme's `--prot` and `--beta`,
  `#10201c` on the dark theme's (`.k-onprot`, `.k-onbeta` in `css-111`).
- **The dark theme.** The lesson tokens switch to the page's dark values; every mark and label inside a tinted fill keeps 3 : 1 (shapes) or
  4.5 : 1 (text) against that fill in both themes; the atom balls, the egg white and the yolk keep fixed colors with their `--ink` outlines.
  The contrast numbers, measured (7.1's form; the canvas colors by `scratch-check.js`, the deck's DOM colors by `chem.js` in each theme):

  | Pair (against what it meets) | Light | Dark | Need |
  |---|---|---|---|
  | labels `--ink` on the panel | 13.80 | 14.38 | 4.5 |
  | labels `--muted` on the panel | 7.02 | 8.23 | 4.5 |
  | "push", "53 protons", "atomic number Z" `--prot` on the panel | 5.42 | 8.01 | 4.5 |
  | "no charge: no push", "neutrons: N = A − Z" `--neut` on the panel | 4.90 | 6.51 | 4.5 |
  | "fast electron (e⁻)", "beta decay" `--beta` on the panel | 6.73 | 7.85 | 4.5 |
  | "pull", "pull: only near neighbors" `--pull` on the panel | 6.12 | 8.80 | 4.5 |
  | chips: `--ink`, `--prot`, `--neut` on their 7% tints | 12.27, 4.93, 4.53 | 11.14, 6.64, 5.42 | 4.5 |
  | discs: proton, neutron, electron on the panel | 5.42, 4.90, 6.73 | 8.01, 6.51, 7.85 | 3 |
  | "+" on a proton; "−" on the electron (canvas and legend) | 5.47; 6.79 | 8.10; 7.94 | 3 |
  | arrows: push `--prot`, pull `--pull` | 5.42, 6.12 | 8.01, 8.80 | 3 |
  | chart: stable `--ink`; alpha `--alpha`; the neutral cells' and the "other" swatch's 1 px `--muted` edge | 13.80; 4.24; 7.02 | 14.38; 10.00; 8.23 | 3 |
  | the atom symbols on their balls (fill; the renderer's lighter centre) | C 8.27, 4.77; H 15.29, 15.57; O 5.37, 6.92 | the same (fixed colors) | 4.5 |
  | reported only: `--card2` neutral cells on the panel (their edge carries them); `--fis` (not drawn) | 1.09; 6.04 | 1.01; 7.90 | |
- **For 11.2 to 11.4.** Copy `css-111`'s tokens (`--prot`, `--neut`, `--beta`, `--alpha`, `--pull`, `--fis`, light and dark) and the legend's
  six entries (`.f-prot`, `.k-prot`, `.f-neut`, `.f-beta`, `.f-pull`, `.k-pull`, `.k-onprot`, `.k-onbeta` for icons and swatches); 11.2 adds the alpha particle in `--alpha` and gamma in a color it sets and records here; 11.4 draws fission in `--fis`.

## The bench (parts A and B)

`parts/lessons/11-1/gen_scratch.py` → `scratch.html`; `python3 build.py 11 1 --scratch --out <scratchpad>/scratch111.html` (never in a repo
deck). 41 scratch slides: one per stage (40) in the room the deck gives it (the hook; the launch with its two-line band and caption; a
wide concept slide over its band b11; beside slide 9's 600 px side column over b11, `nucleus` `i131` also in the full room; slide 12's
summary column left of a 600 px review column; slide 19's example column, 58 : 42). `DECK=<bench> OUT=<folder> node
parts/lessons/11-1/scratch-check.js`: 395 assertions (A2's list and review 01's: the axis titles, the "other" style, the sum's links and
lines, the leader gaps, `c12/still`; the motion checks under the test clock, installed and then paused, so only `runFor` moves time;
`pairs` `c12/still` → `c12` checked as a move: no line at 150 ms, the lines one by one, 15 lines and the chip by 3.3 s). The bench suite:
`python3 suite.py 11 1 --deck <bench> --only walk,back,fonts,layout,extras,zoom --theme light`; `extras` stops on configuration alone (the
registry's `extras_cfg` names deck ids) and runs by hand with
`EXTRAS_CFG='{"hash":"#8.0","canvas":"#x08-sim canvas","block":"x09-b11","slides":41}'` (7.1's and 7.4's limitation).

## The deck's audits (part B)

- `chem.js` (with `facts.js`): every frame with a picture (floors, margin, crop rule, room); every stage fact of plan section 4 at each
  placed instance, all 40 placed in the plan's order; the lesson sheet's printed values, the page's `we` numbers and every number printed
  on the slides, recomputed; plan section 10 item 2's forbidden list and every answer-leak and prediction-outcome assertion; the nine checks
  against the page's bank (`window.LIVE.items`: the stem, which bank option each of A, B and C is, the right one the bank's correct one,
  each feedback line the bank's for its option, cut); the words slide against `window.LIVE.gloss`; the captions, timers, notes, minutes,
  ids, titles, templates, references and the registry; reduced motion and Back; the colors of its theme; fix round 01a's four items
  (slide 24's slide-4 statements word for word above the picked chips; every "N = A − Z" in student text in a no-wrap span, and
  no-break spaces in its feedback line; slide 19's data line on one line under both columns; slide 5's legend zoomed, every entry inside
  the card and the slide). Run once per theme
  (`node parts/lessons/11-1/chem.js light|dark` with `DECK` and `OUT`).
- `zoomchecks.js`: the hosts and their sub-units by stage, the cover frames, the caption rows and model captions, the rule cards, the
  cards, the predictions, the routines and the checks, each a unit filling 60% or more.
- `registry.json`: `keys_cfg` `{"cr": "s19", "sim": "s19-sim", "card": "s19-i", "tm": "s13", "ex": "s03", "hk": "s02", "notes": ["s07", 0]}`;
  `extras_cfg` `{"hash": "#6.0", "canvas": "#s06-sim canvas", "block": "s06-cq", "slides": 26}`; `mentions` written by `gen_slides.py`
  (`mentions.json`, 70 mentions, the cross-check's own regex and ranges) and copied into the entry.

## Blueprint form, README and links (step 02)

- **Blueprint** (`unit11/blueprint.html`; form `unit6`, read by the unchanged `audits/xcheck.js`). In `l111`:
  - a "Slides" header, with one Slides cell per objective row (the reader takes the row's last cell): 11.1.1 "6 to 8", 11.1.2 "9 to 11",
    11.1.3 "14 to 16", 11.1.4 "17, 18";
  - in the card "Models and missions", the line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24,
    self-rating 25.".

  In the matrix:
  - a Slides column, with "Deck 11.1, slides …" in the four 11.1 rows and "No deck yet" in every other row;
  - its note now reads "The Slides column lists the slides of each deck that exists (Lesson 11.1 so far)."

  Elsewhere in the blueprint:
  - the lesson map's 11.1 Periods cell is "2", and the periods note adds "Lesson 11.1 takes two, as its deck plans them: slides 1 to 12,
    then 13 to 26.";
  - the Teach line and the meta pill name the 11.1 deck.

  xcheck passes 111 of 111. Slide 19 (I do, we do, you do) stays out of the objective cells and the rate slide's review lines, as 7.4's
  practice slide does.
- **The next Unit 11 deck** (11.2 to 11.4) adds the same in its own section after its gate:
  - its Slides cells and deck line;
  - its matrix rows' "Deck 11.k, slides …" in place of "No deck yet";
  - its lesson map Periods cell;
  - its lesson in the Teach line, the pill and the matrix note.

  Run `xcheck.js --dry` on a scratch copy first (the README's example for 11.1).
- **README.** The deck sentence, the `gen_scratch.py` row, this handoff's row, the build line, the markers line and the `xcheck --dry`
  example for 11.1.
- **Links.** The Unit 11 page's 11.1 tile and the lesson page's top bar open `slides-11-1.html`. `mockups/ui2/units/11/unit.json` has
  `"slides": {"11.1": "slides-11-1.html"}`, so a rebuild of the pages from `staging/unit-11` keeps the links.

  Commit 649aba8's two lesson-page fixes (lesson 11.2's c-1, protactinium-234m; lesson 11.4's k-3, technetium-99m) are made only in
  `unit11/`. The staging source is unchanged (the teacher's reply: left as it is), so a rebuild from it would bring the old c-1 and k-3
  back.

## Final suites (step 02)

`suite.py 11 1 --theme both --matrix --strict-gaps --small-screens-warn` passes 23 of 23 on the deck md5
1b309975632f690c2756662783817784:
- **walk:** 168 of 168 frames at rest in each theme;
- **zoom:** 550 states in each theme, bare text 0 out; the matrix's 12 cells have 235 states each, with 0 fails and 0 warnings in both
  themes;
- **layout:** 0 overlaps;
- **chem:** 190 in each theme;
- **xcheck:** 111 of 111.

No small-screen finding to waive, and no change at laptop or projector size.

## Known limitations

- **For the kit's owner: `audits/xcheck.js` crashes instead of failing.** When a unit6 objective cell has no slide numbers (a
  blueprint before its deck's lines, e.g. "§11.1.k"), the audit stops with a TypeError at `range(matrix[ob])` (line 136, the rate slide's
  review lines) and prints no FAIL lines. In 11.1's build step, a copy of the audit kept outside the repo, with that one guard, listed 8
  FAIL lines, all of them blueprint items. Once step 02 wrote the blueprint lines, the unchanged audit passes 111 of 111.
  The audit is not changed here: teacher note 4 forbids editing it, and the teacher's reply says to note it here for the kit's owner.
  Every later deck whose blueprint has no Slides cells yet meets the same crash in its build step.
- **The light chart's plot** is set by its room's height: 31 rows of square cells between the axis titles (review 01 P1) are 13.3 px
  (15.2 px in slide 19's column since fix round 01a; 13.8 px before), under the plan's "about 20 px"; the labels were scaled up instead (44 px).
- **Bounds.** Most 11.1 animations report their whole room as their drawn rect (`bounds()`), as part A did; the emptiness gate is then
  met by the room, and review 01 P5's fill was judged on the sheets.
