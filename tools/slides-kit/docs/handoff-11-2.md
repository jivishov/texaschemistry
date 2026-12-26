# Unit 11 deck 11.2: handoff (brief 01, part A written; part B and the last step complete it)

**Deck (as planned; the deck step builds it).** `unit11/slides-11-2.html`, Lesson 11.2 Alpha, beta and gamma decay (TEKS C.14(A)): 25 slides
in two periods (period 1 = slides 1 to 12, 43.25 min; period 2 = slides 13 to 25, 45.75 min), 9 checks and 3 Predict-now questions on
slide 4, as `workshop/plan/11-2.md` revision 2 section 5 lists them (the checks' slides and answer letters come with part B). Built by `python3 build.py 11 2` from `parts/shared/` and `parts/lessons/11-2/` (markers `01-head-112`, `css-112`,
`02-runtime`, `02b-shared`, `sims-112`, `slides-112`). The registry entry is in place with `built: false` until the deck step. 11.2 is the
second rebuilt Unit 11 deck: it keeps 11.1's color code (`docs/handoff-11-1.md`) and adds the alpha particle and gamma (below). The
deck facts table, the timers, the checks and the final suite numbers come with part B and the last step.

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

Contrast (measured on the bench by `scratch-check.js`, the canvas colors; part B adds the deck's DOM colors from `chem.js`):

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

## The bench (part A)

`parts/lessons/11-2/gen_scratch.py` → `scratch.html`; `python3 build.py 11 2 --scratch --out <scratchpad>/scratch112.html` (never in a
repo deck). 34 scratch slides: one per stage (32) in the room the deck gives it, `field` `on` and `shields` `lead` in two rooms. The rooms:
the hook (slide 2: two lines and the model caption, 1440 × 429); the launch (slide 3, 1440 × 427); a wide concept slide over the band b11
(one caption row and the model caption, 1440 × 549: slides 6, 8, 11) or b21 (two caption rows, 1440 × 487: slides 7, 9, 10, 14, 16, 17,
whose longest captions take two rows); slide 12's summary column (808 × 567); slide 18's example column, 58 : 42, the data line under both
columns (803 × 608). Every drawing computes its layout from its room.
`DECK=<bench> OUT=<folder> node parts/lessons/11-2/scratch-check.js`: 395 assertions (brief A2: floors, margins, crops, rooms, captions,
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
| series (7) | start, step1, step2, path, radon, alphaonly, ends | step1, step2 0.7 s (the arrow draws); path 1.2 s view change then 3.0 s steps; alphaonly 1.2 s | 17, 18 |

## Known limitations and deviations (part A)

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
- **bounds()** is each drawing's own content rect; the drawings spread across their rooms (the label columns of the series end at the room's
  right margin), so the bench walk's emptiness is 26% at most with the gate off.
