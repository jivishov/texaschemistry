# Unit 11 deck 11.1: handoff (draft: part A of brief 01; part B and the last step complete it)

**Deck (as far as known).** `unit11/slides-11-1.html`, Lesson 11.1 The nucleus and its stability (TEKS C.14(A), C.14(C)): 26 slides
in two periods (period 1 = slides 1 to 12, about 39.75 min; period 2 = slides 13 to 26, about 46 min), 9 checks (slides 6, 7, 9, 10,
11, 14, 16, 17 and 18; answer letters B, C, A, C, B, A, C, B, A) and 3 Predict-now questions on slide 4 (B, A, B; revisited on slide 24),
as `workshop/plan/11-1.md` revision 2 section 5 lists them. Built by `python3 build.py 11 1` from `parts/shared/` and `parts/lessons/11-1/`
(markers `01-head-111`, `css-111`, `02-runtime`, `02b-shared`, `sims-111`, `slides-111`); audited by `python3 suite.py 11 1`. The registry
entry carries `built: false` until the deck step writes the deck. 11.1 is the first rebuilt Unit 11 deck: it sets the Unit 11 color code
(below) and the Unit 11 cross-check form (`unit6`; ASSIGNMENT call 6). No older deck exists at the path. The deck facts, the timers, the
checks and their wording, the slides' rooms and the suite's numbers are added in part B; the blueprint form and the final suites in the
last step.

**Animations** (`parts/lessons/11-1/sims.html`): eight animations, 39 stages, none live; all are scripted drawings over `Deck.canvasSim`.

| Animation | Stages | Moves (from rest, ending at rest) | Slides (planned) |
|---|---|---|---|
| eggs (3) | still, spin, open | spin 4.0 s (egg 2 stops by 2.0 s) | 2 |
| iodine (3) | salt, nuclei, fate | nuclei 0.7 s (the shaker and the capsule move to the top corners) | 3 |
| change (4) | chem/before, chem/after; nuc/before, nuc/after | chem/after 1.5 s; nuc/after 0.7 s, then 1.2 s | 6; 7 |
| nucleus (4) | i131, i131/AZ, u238, tc99m | none | 9 |
| tug (5) | push, pull, far, pn, sum | far 1.5 s | 10; 11 (second host); 12 |
| pairs (3) | c12, bars, neutrons | c12 3.0 s (lines one by one, from the entry of its slide); bars 0.7 s + 1.5 s | 11 |
| chart (14) | light/all, light/stable, light/line, all/stable, carbon, carbon/14, regions, arrows, lead, gaps, na24, na24/mode, f18, f18/mode | light/stable 0.7 s (fade); all/stable 1.2 s (view change) | 14 to 17, 19 |
| evens (3) | all, split, oo | split 1.2 s | 18 |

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

| Token | Light | Dark | Means | 11.1 uses |
|---|---|---|---|---|
| `--prot` (the page's `--pos`) | `#c0391b` | `#ff9a6c` | protons, and the push between protons | every proton disc with its "+"; "53 protons", "atomic number Z: protons"; the push arrows (dashed) and the word "push"; on the chart from `regions`, the cells of "a proton becomes a neutron" and its arrow; slide 19's fluorine-18 cell on `f18/mode` and "p → n" |
| `--neut` (the page's `--neu`) | `#6b7176` | `#9ba49f` | neutrons | every neutron disc (no mark); "78 neutrons", "neutrons: N = A − Z", "+ 4 neutrons", the neutron chips of `pairs`, "44 more neutrons than protons", "no charge: no push" |
| `--beta` (the page's `--neg`; equal to the shared `--an` in light) | `#2b55b8` | `#8eb1ff` | the electron of beta decay, and beta decay | the fast electron (a 60 px disc with "−") and its 4 px arrow, "fast electron (e⁻)"; on the chart from `regions`, beta-decay cells and the beta arrow; slide 19's sodium-24 cell on `na24/mode` and "beta decay" |
| `--alpha` (the page's `--gold`) | `#9c7400` | `#e6c65c` | alpha decay | on the chart from `regions`, alpha cells and the alpha arrow; the underline of "beyond lead"; in 11.2 the alpha particle. Never text: on the light panel it reads 4.24 : 1 (a shape needs 3 : 1, text 4.5 : 1) |
| `--pull` (the page's `--ok`) | `#1f6e4f` | `#6fcf9c` | the strong nuclear force's pull | the pull arrows (solid) and the word "pull", "beyond its reach: no pull", the near-neighbour links of `tug` `sum`, "pull: only near neighbors", the legend's pull swatch |
| `--fis` (the page's `--u11fis`) | `#7a4ea3` | `#c6a4ee` | fission (11.4) | defined, never drawn in 11.1 (plan call 20) |
| `--ink` | shared | shared | stable nuclei; mass number, nucleons, energy; outlines and labels | the chart's stable cells (the band), "mass number A: protons + neutrons", N/Z values, the name chips, every energy value with its unit, every disc's 3 px outline, rings (4 px), frames, the region notes' text, labels |
| `--muted` | shared | shared | captions, label lines, the N = Z line, "other" chart cells | the dashed N = Z line (4 px), the leaders (3 px), the known cells' 1 px edge before `regions`, every n, q, f and ? cell from `regions` drawn as one "other", the scale bar "1 fm = 10⁻¹⁵ m", the motion lines of the eggs, the arrow between "before" and "after" |
| `--card2` | shared | shared | a neutral | the known non-stable cells before `regions`, the shade "no stable nuclei" past lead, the eggs' shells, the shaker and the capsule |

- **Marks.** "+" on every drawn proton, "−" on every drawn electron (and the positron's "+" in 11.2), none on a neutron (RULES 8's marks rule
  carried into Unit 11). The mark's ink is chosen on its fill: white on the light theme's `--prot` and `--beta`, `#10201c` on the dark
  theme's (5.47 : 1 and 6.79 : 1 in light on the bench). Every disc has a 3 px `--ink` outline, so color is never the only cue.
- **Arrows carry a second cue** (plan call 21): push arrows dashed (6 px, 14 px dashes), with the word "push" beside every arrow; pull arrows
  solid (6 px) with the word "pull"; every head 60 px long and 60 px across. `--prot` and `--pull` have nearly equal luminance, so the dash
  and the word carry the difference.
- **The chart's modes and "other".** Before slide 16's rule card (`regions`), the chart draws known cells in one neutral (`--card2` with a
  1 px `--muted` edge) and stable cells `--ink`, so no decay color answers a check before it is asked; on slide 19 a mode color appears only
  on `na24/mode` and `f18/mode`. From `regions` on, each cell in its mode's color: S `--ink`, b `--beta`, p `--prot`, a `--alpha`, and n, q, f,
  ? (neutron emission, proton emission, spontaneous fission, other) as one "other" `--muted` (the page draws n and q gray and f violet; on
  the projector those 112 cells and the 42 "?" cells read as one unexplained color: plan call 20). The key (60 px swatches, `--ink` text)
  reads "stable", "beta decay", "a proton becomes a neutron", "alpha decay", "other". Stable cells in the all window are drawn 1.6 times
  their cell so the band reads at 10 m; the cells are a texture (plan call 8).
- **The region notes** ("too many neutrons", "too many protons", "beyond lead") are `--ink` text underlined 6 px in their mode's color,
  not text in the mode's color: `--alpha` text would be 4.24 : 1 on the light panel.
- **Atoms of a chemical reaction** (slide 6 only): the page's ball colors, fixed in both themes, carbon `#4a4f55`, hydrogen `#f4f4f0`,
  oxygen `#e5484d`, with the element symbol on every sphere (36 px or more: white on carbon, `#10201c` on hydrogen, black on oxygen, for
  4.5 : 1 on the fill and on the renderer's lighter centre) and a 3 px `--ink` outline; the caption "Atom colors show the element. Electrons
  are not drawn." Sizes from van der Waals radii (Alvarez 2013: H 1.20, C 1.77, O 1.50 Å) scaled so hydrogen is 60 px across: carbon
  88.5 px, oxygen 75 px (RULES 8). The balls are drawn with the deck's sphere renderer (`Deck.spheres`), one scene per molecule (one scene
  while they move), placed as the page's figure places them: bond lengths are not to scale, so every symbol shows. No slide of 11.1 puts
  atoms and nucleons in one picture; one that does adds "Nucleus colors show the particle."
- **Energy is not a code color** (no legend entry): `--ink` with its unit, labelled in words ("Energy released per mole"), so it never meets
  `--alpha`'s gold or `--fis`'s violet in 11.4.
- **The picked option** of Predict now: 7.1's style (`--accent` fill), copied from `css-71` in part B; a wrong value `--bad` only in the
  graded-check style.
- **The dark theme.** The lesson tokens switch to the page's dark values; every mark and label inside a tinted fill keeps 3 : 1 (shapes) or
  4.5 : 1 (text) against that fill in both themes; the atom balls, the egg white and the yolk keep fixed colors with their `--ink` outlines.
  The contrast numbers (both themes, 7.1's form) are measured on the deck in part B and recorded here then; the bench's measurements are in
  `workshop/artifacts/01/bench/logs/scratch-check.log` (its lines that begin "contrast light" and "contrast dark").
- **For 11.2 to 11.4.** Copy `css-111`'s tokens (`--prot`, `--neut`, `--beta`, `--alpha`, `--pull`, `--fis`, light and dark) and the legend's
  six entries; 11.2 adds the alpha particle in `--alpha` and gamma in a color it sets and records here; 11.4 draws fission in `--fis`.

## The bench (part A)

`parts/lessons/11-1/gen_scratch.py` → `scratch.html`; `python3 build.py 11 1 --scratch --out <scratchpad>/scratch111.html` (never in a repo
deck). 40 scratch slides: one per stage in the room the deck gives it (the hook; the launch with its two-line band and caption; a wide
concept slide over its band b11; beside slide 9's 600 px side column over b11, `nucleus` `i131` also in the full room; slide 12's
summary column left of a 600 px review column; slide 19's example column, 58 : 42). `DECK=<bench> OUT=<folder> node
parts/lessons/11-1/scratch-check.js`: 384 assertions (A2's list; the motion checks under the test clock, installed and then paused, so only
`runFor` moves time). The bench suite: `python3 suite.py 11 1 --deck <bench> --only walk,back,fonts,layout,extras,zoom --theme light`;
`extras` stops on configuration alone (the registry's `extras_cfg` names deck ids) and runs by hand with
`EXTRAS_CFG='{"hash":"#8.0","canvas":"#x08-sim canvas","block":"x09-b11","slides":40}'` (7.1's and 7.4's limitation).
