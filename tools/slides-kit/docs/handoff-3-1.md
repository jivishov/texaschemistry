# Unit 3 deck 3.1: handoff

**Deck.** `unit3/slides-3-1.html`, Lesson 3.1 Building the table from evidence (TEKS C.5(A) and C.5(C)): 26 slides, 181 frames, 11
checks (slides 6 to 12 and 15 to 18, answer letters B, C, A, C, B, A, C, B, A, C, B) and 3 Predict-now questions on slide 4 (C, A, B;
revisited on slide 24); period 1 = slides 1 to 13 (45.75 min), period 2 = 14 to 26 (46.25 min), per-slide minutes in
`parts/lessons/3-1/budget.json` (period 1: 0.5, 2.5, 3.5, 2, 3, 4.25, 4.5, 4.75, 4.5, 4, 4.75, 4, 3.5; period 2: 2.5, 4.75, 5, 4.5,
4.25, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 3 1` from `parts/shared/` and `parts/lessons/3-1/` (markers
`01-head-31`, `css-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`); audited by `python3 suite.py 3 1 --theme both` (add
`--matrix` once per workshop). Step 02's final run (`--theme both --matrix`) on the deck md5 fc71d7c28273a4482df585531946a64c (331,448
bytes): 23 of 23 audits pass: walk 181 states in each theme, back 181/181, fonts, keys 48, readability, print (26 slides, 17 pages),
render3d, extras, chem 164 checks (164 again in the dark theme, run alone), timing 45.75 / 46.25 min, supgap, zoom 840 zoomed states
per theme (min fill 61%) and the matrix 12 of 12 runs, 2,640 zoomed states per theme, 0 fails, click 55 assertions, layout overlap 0
over 7,117 boxes per theme, xcheck 131 of 131, the contact and zoom sheets (`workshop/reports/02-final-3-1.md`). The rejected older
deck is `unit3/old-slides/slides-3-1.html` (md5 642cba5b96fe11cc02745dff770351fe, 249,839 bytes) and was never read;
`unit3/old-slides/README.md` ends with the active-deck line "The active rebuilt deck lives in `unit3/` (`unit3/slides-3-1.html`). The
decks `unit3/slides-3-2.html` to `unit3/slides-3-4.html` are still the earlier versions; each moves here when it is rebuilt." 3.1 is
the first Unit 3 deck: 3.2 to 3.4 start from this file (the table, the color code, the bench) and from `docs/handoff-6-6.md` and the
earlier handoffs it names (templates, the routines, the zoom crops, the motion rules).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 3.1 the timers are on slides 3 (60 s, the launch's starter "I think a table can predict a missing element because ____."), 13
(90 s, the write step "The table changed when ____ showed ____." with its bank "triads, gaps, noble gases, X-rays, atomic number"; the
end of period 1), 14 (90 s, the warm-up's three frames with the bank "not yet found, atomic number, 18, 19"), 19 (4 min, the you-do,
with the bank "fits, does not fit, tellurium, iodine, chlorine, p"), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min,
the exit ticket).

**Animations** (`parts/lessons/3-1/sims.html`): eight animations on one parts painter (6.6's pattern, made generic: `mkSim`, a
`plan()` per animation whose parts fade in as a stage adds them), 39 stages on 15 hosts and 56 host-frames. The deck places all 39
(`chem.js`: every stage placed, at 43 placed instances).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| slot (3) | start, rows, found (the hook, no chemistry: a vending machine of 3 by 3 slots, rows chips, cookies, drinks, columns small, medium, large, made-up prices; the empty slot "?"; the row and the column banded with their rules; a medium drink slides into the slot, "$2.00" and a ✓) | 2 (`s02-sim`) |
| spoon (4) | start, melt, story, match (the launch: a gallium spoon over a cup of hot tea; it melts, "Gallium melts at 29.8 °C."; the timeline "eka-aluminum, predicted 1871", "4 years", "gallium, found 1875"; the predicted and measured densities, 5.9 and 5.9 g/cm³; "Illustration.") | 3 (`s03-sim`) |
| triad (3) | cl, mid, br (the mass line 0 to 140 u; chlorine and iodine with their illustrations; the setup "35.45 u + 126.90 u = 162.35 u; ÷ 2 = 81.175 u" and the dashed average marker; bromine lands, "1.3 u from the average") | 6 (`s06-sim`) |
| deal (4) | six, seven, noble8, byz8 (the reading's period builder: the 16 elements known in 1869 as cards with their hydrogen compound and H count, dealt by modern mass in rows of 6 (every column ✗), of 7 (every column ✓), then Ne and Ar in rows of 8 by mass (K and Ar break their columns, ✗) and by atomic number (every column ✓); "Masses are modern values, not 1869 measurements.") | 7 (`s07-sim`: six, seven); 10 (`s10-sim`: seven, noble8); 12 (`s12-sim`: byz8) |
| mendeleev (8) | table, oxides, tei, gaps (the reading's figure of the 1871 table, "his 1871 masses"; the oxide row; Te 125 and I 127; the gaps – 44, – 68, – 72 named); cross, avg, pred, found (eka-silicon's neighbors Si, Sn, As with modern masses and densities, Ga "? not yet found in 1871"; "Average of 3 neighbors:" 73.9 u and 5.1 g/cm³ dashed; "Mendeleev, 1871:" 72, 5.5 g/cm³, EsO₂ dashed; "Germanium, found 1886:" 72.630 u, 5.323 g/cm³, GeO₂ solid) | 8 (`s08-sim`: table to gaps); 9 (`s09-sim`: cross to found) |
| moseley (4) | cnmass, cnz, allz, gaps (Mn to Zn against mass, Co and Ni "steps backward"; against atomic number "equal steps"; Al to Au, one straight line; the four elements missing in 1914, 43, 61, 72 and 75, dashed "?" and "missing in 1914") | 11 (`s11-sim`: cnmass, cnz, allz); 12 (`s12-mos`: allz, gaps) |
| ptable (7) | plain, period, group, blocks, regions, metalloids, hydrogen (below, "The table") | 15 (`s15-sim`: plain, period, group, blocks); 16 (`s16-sim`: plain, regions, metalloids, hydrogen) |
| massGraph (6) | all, slope, steps, ark, pn, coni (average atomic mass against Z 1 to 56, no point for Tc; "rises steadily"; "about 2 u per element" then "closer to 3 u"; the three inversions found in code ringed "steps down" and "Th 90 → Pa 91: off this graph"; the zoom Z 16 to 21, Ar 39.95 u above K 39.098 u; the nucleus bars of argon-40 and potassium-39; the zoom Z 25 to 30, Co 58.933 u above Ni 58.693 u) | 17 (`s17-sim`: all, slope, steps); 18 (`s18-sim`: ark, pn); 19 (`s19-sim`: ark, coni) |

**The plays.** Ten stages play a motion on their press (tween lengths): slot `found` (900 ms, the drink slides down), spoon `melt`
(2 s) and `story` (900 ms), triad `mid` (900 ms, the average marker drops) and `br` (900 ms), deal `seven`, `noble8` and `byz8`
(900 ms each), moseley `cnz` (900 ms) and massGraph `all` (1.5 s, the line draws). Every other stage is a 700 ms reveal: the parts it
adds fade in, the parts it drops fade out. mendeleev and ptable have no plays.
- **Phased glides** (report 01, deviation 7). The deal's cards glide in three phases: their words fade out where they stand (the
  first 15%), the blank cards glide, the words fade back in at the new places; moseley `cnz`: the mass ticks and the symbols fade out
  (the first 40% and 20%), the points slide (20% to 80%), the number ticks and the symbols fade in. No label crosses another label
  mid-glide (the bench's overlap check at 20, 40, 60, 75 and 90% of every stage change). The triad's bromine marker drops 24 px.
- **Opening at rest.** Every animation that enters a frame opens at rest; its outcome plays on a later press, on a host already
  shown. `chem.js` reaches all 17 entries by PageDown with motion on and finds each drawing equal at 150 ms, 1,100 ms and 3 s. Where a
  slide's first visible stage would play, the stage is set while the picture is hidden: slide 10's frame 0 sets `seven` behind the
  card, slides 15 and 16 set `plain`; slide 17's graph enters as `all` at rest (its default), so the line-draw tween never plays in the
  deck. Slide 12's `byz8` is a reveal at rest (the plan calls it a reveal).
- **Reduced motion.** Every tween jumps to its end (the shared runtime's rule); the layout, chem and zoom audits read the settled
  pictures that way.

**The bench** (`parts/lessons/3-1/gen_scratch.py` → `scratch.html`; `python3 build.py 3 1 --scratch --out <scratch>/scratch31.html`;
never in a repo deck). 40 scratch slides: every stage in every room the deck gives it (`massGraph` `ark` twice, in the band room `d1`
and in slide 19's `ex` room; `coni` only in `ex`). `DECK=<bench> OUT=<folder> node parts/lessons/3-1/scratch-check.js`: 353
assertions, all PASS. It checks every stage with reduced motion (labels 36 px or more, shapes 60 px or more, nothing cut, the 12 px
panel margin, a sub-unit, the room), every `meta()` fact of plan section 4, the NO list of brief 01 A3, every stage change with motion
on at 20, 40, 60, 75 and 90% of its length with the layout audit's overlap check, every start and moving stage opening at rest (150 ms,
1,100 ms and 3 s after the press), both themes' contrast, no ellipsis and no console errors. The bench suite (`suite.py 3 1 --deck
<bench> --only walk,back,fonts,zoom,layout,extras --theme light`) passes walk (40 states), back, fonts, zoom (337 zoomed states) and
layout (0 overlaps over 3,819 boxes); `extras` runs by hand (below).

## The table (`ptable`): the geometry 3.2 reuses

3.2 (trends in atomic radius and ionization energy) draws its trends on this table. Lessons never import each other: a 3.2 deck copies
`ptable` (with `geo()`, the fill helpers `tfill` and `tedge`, `hatch`, `ring`, `legend`, the chips and the crop helpers) into its own
`parts/lessons/3-2/sims.html`, and the wide layout into its own `css.css`.
- **The wide layout** (report 01, deviation 1; a lesson CSS variant, not a shared rule): `css-31` sets
  `.slide.t-concept.wide{padding:6px 40px 4px;gap:10px}` in place of the shared `padding:26px 64px 24px;gap:22px`, a body of 1520 × 739 px.
  Under the picture sits the two-line caption band `d1` (100 px, 40 px lines); the picture's room is 1488 × 607 px. Slides 6 to 12 and
  15 to 18 use it.
- **Cells** 76 × 60 px on a 78 × 62 px pitch (`PW=78, PH=62, CW=76, CHh=60`), each with its symbol (36 px bold `--ink`); the group
  numbers 1 to 18 over the columns in a 36 px header (`HD`) and the period numbers 1 to 7 in a 44 px column at the left (`PC`), both
  36 px `--muted`. The table is 1,446 × 602 px (`TW`, `TH`), centred in the room; `geo()` reports `fits`.
- **The f rows** (Ce to Lu, Th to Lr) sit 10 px (`FG`) below period 7, under groups 4 to 17. **La and Ac** are in group 3, as the
  reading's `pos()` places them (RSC layout).
- **The hole** in periods 1 to 3 (groups 3 to 12, and groups 2 to 17 in period 1; `geo().hole`) holds each stage's words: the legend
  chips, "in order of atomic number", "6 metalloids", hydrogen's chip.
- **The stages.** `plain`: neutral cells (`--card2`, 1 px `--line`), the chip "in order of atomic number". `period`: period 4 banded
  (`--accent` 4 px), "period 4". `group`: group 17 banded, "group 17: the halogens". `blocks`: the cells filled by block with a 3 px
  edge (the fill mix below), the letters s, p, d, f (48 px) over their blocks, the legend chips, and an arrow from the f rows up the 3|4
  gutter to periods 6 and 7 with "belongs in periods 6 and 7". `regions`: the cells filled by region; the staircase a 4 px `--ink` line
  between the metals and the rest in periods 2 to 6, computed (the first group from 13 on that is not a metal); astatine and Z 104 to
  118 hatched ("too little data": 2 px lines, `--muted` mixed .35 with `--card`, every 14 px), each hatched cell's symbol on an 8 px halo
  of the cell's fill (step 02 item 4: `--ink` against a hatch line is 3.29 : 1 in the dark theme, so no line may touch a symbol); the
  legend chips. `metalloids`: the six metalloids (B, Si, Ge, As, Sb, Te) ringed, "6 metalloids".
  `hydrogen`: H ringed with "nonmetal gas, placed in group 1"; At ringed with "too little data" and its leader down the 17|18 gutter.
- **From the reading.** Every cell's place, block and region comes from the reading's own `pos()`, `block()` and `region()`
  (`unit3/reading-3-1.html`; `METALLOIDS`, `NONMETALS`; astatine and Z 104 to 118 too little data). `facts.js` runs the three functions
  in the reading's page and compares all 118 cells with the deck's: 0 disagreements.

## The Unit 3 color code (set by 3.1; every Unit 3 deck uses it unchanged)

The legend on slide 5 (its last frame, the card "The Unit 3 color code") prints three rows, word for word: "Quantities" (the chips "atomic mass
(u)" in `--warm`, "atomic number (protons)" in `--e`, "predicted value" dashed), "Regions" ("metal", "nonmetal", "metalloid", "too
little data") and "Blocks" ("s block", "p block", "d block", "f block"), each chip filled with its color by the fill mix below. Color
is never the only cue: every fill has an edge and a word chip, every quantity its unit.

**Category colors** (the Unit 3 readings' palette, the same in both themes; `css-31` and `sims-31`'s `TC`):

| Token | Value | Token | Value |
|---|---|---|---|
| `--c-s` | `#4c78c8` | `--c-metal` | `#4c78c8` |
| `--c-p` | `#3fae6e` | `--c-nonmetal` | `#e8743b` |
| `--c-d` | `#e0a030` | `--c-metalloid` | `#b49b2c` |
| `--c-f` | `#a070dc` | `--c-unknown` (too little data, hatched) | `#9a96a6` |
| `--c-alkali` | `#e05d5d` | `--c-alkaline` | `#e0a030` |
| `--c-transition` | `#4c78c8` | `--c-halogen` | `#3fae6e` |
| `--c-noble` | `#a070dc` | `--c-other`, `--c-hydrogen` | `#b6ae9c` |

3.1 draws only the blocks and the regions; the family tokens (alkali to hydrogen) are defined for later decks.

**The fill mix and the edge rule.** A cell or chip fill is `Deck.mix(color, --card, --tmix)`, with `--tmix` 0.7 in both themes (30%
color). A cell edge is 3 px, `Deck.mix(color, #000, --tedge)`: `--tedge` is 0.4 in the light theme (the full colors are under 3 : 1
on the light panel, report 01 deviation 2) and 0 in the dark theme, where the edge is the full color. The panel is `mix(--card,
--slide, .5)`: `#fefefe` light, `#16201e` dark.

**The H-count colors** (`HCOL`, the reading's period builder): 0 H `#a070dc`, 1 H `#e05d5d`, 2 H `#e0a030`, 3 H `#3fae6e`, 4 H
`#4c78c8`; the deal's count chips are `--ink` on the HCOL fill (the same mix) with the HCOL edge.

**Quantity colors** (the site's tokens): atomic mass `--warm` (light `#835811`, dark `#e6bd6c`); atomic number and protons `--e` (light
`#7a2fc0`, dark `#cc99ff`, 6.6's dark value, set in `css-31`); neutrons `--muted` (light `#4b5c57`, dark `#a9bab3`); labels and
symbols `--ink`. A mass chip is `--warm` text on `--warm` mixed with `--card` (.86 or .88) with a 3 px `--warm` outline; a Z chip the
same in `--e`. **Predicted values are dashed chips, measured values solid chips** (the spoon's densities, the cross's average and
Mendeleev's predictions against germanium as found, the triad's average). Word chips ("steps down", "equal steps") are `--ink` on
`--card2` with a 2 px `--line` edge. The ✓ and ✗ are `--ok` and `--bad` on a 60 px disc of their color mixed .88 with `--card`; a
card that breaks a column is outlined 4 px dashed `--bad`. Bands and rings are `--accent`.

**Illustration tints** (always named in words, never a quantity):

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--cl2` | `#e3efb4` | `#5c6a2c` | chlorine's gas in its jar |
| `--br2` | `#9c3b1f` | `#a0452a` | bromine's liquid |
| `--i2` | `#4f4563` | `#6c5f86` | iodine's crystals |
| `--ga` | `#b9c1c9` | `#8d969f` | the gallium spoon |
| `--tea` | `#a8703f` | `#8a5a32` | the tea |
| `--snack1` to `--snack3` | `#e9dcc0`, `#d8bf9a`, `#c9d3db` | `#6d6250`, `#7a6448`, `#56636d` | the vending machine's snacks |

**Contrast**, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5 : 1,
shapes, strokes and edges 3 : 1 on the panel). Light / dark:

| Pair | Light | Dark | Gate |
|---|---|---|---|
| `--ink` symbol on each category fill (s, p, d, f, metal, nonmetal, metalloid, unknown) | 9.58 to 11.05 | 7.48 to 9.35 | 4.5 |
| each category edge on the panel | 5.62 to 9.00 | 3.83 to 7.34 | 3 |
| each category edge on its own fill | 4.50 to 6.24 | 2.49 to 3.82 | reported |
| each category fill on the panel | 1.25 to 1.44 | 1.54 to 1.92 | reported |
| hatched cells: the symbol on its halo (the unknown fill) | 10.59 | 8.07 | 4.5 |
| hatched cells: the hatch lines on the unknown fill | 2.35 | 2.46 | reported |
| hatched cells: `--ink` against a hatch line (the halo keeps every line 4 px clear of a symbol) | 4.50 | 3.29 | reported |
| H-count chips: `--ink` on the HCOL fill | 9.58 to 11.05 | 7.48 to 9.35 | 4.5 |
| H-count chip edges on `--card2` | 5.15 to 8.25 | 3.80 to 7.27 | 3 |
| `--ink` on the panel, `--card` and `--card2` | 12.65 to 13.92 | 13.46 to 14.38 | 4.5 |
| `--muted` on the panel | 7.02 | 8.23 | 4.5 |
| `--warm` text on the panel, `--card`, `--card2` and `--slide` | 5.66 to 6.23 | 8.82 to 10.01 | 4.5 |
| `--e` text on the panel, `--card` and `--slide` | 6.88 to 7.01 | 7.11 to 8.08 | 4.5 |
| mass chips: `--warm` on its .86 and .88 tints | 5.12, 5.25 | 6.50, 6.83 | 4.5 |
| Z chips: `--e` on its .86 tint | 5.60 | 5.48 | 4.5 |
| `--ink` chips (predicted dashed, measured solid) on their tint | 10.68 | 8.99 | 4.5 |
| chip outlines `--warm` and `--e` on the panel | 6.18, 6.95 | 9.42, 7.60 | 3 |
| ✓ `--ok` on the panel, on its disc | 6.12, 5.21 | 9.19, 6.59 | 3 |
| ✗ `--bad` on the panel, on its disc | 6.05, 5.11 | 7.66, 5.75 | 3 |
| the out-of-place card's `--bad` outline on `--card2` | 5.55 | 7.59 | 3 |
| bands and rings `--accent` on the panel | 8.13 | 8.38 | 3 |
| the staircase `--ink` on the lightest region fill | 10.60 | 8.02 | 3 |
| proton boxes `--e`, neutron box edges `--muted`, on the panel | 6.95, 7.02 | 7.60, 8.23 | 3 |
| graph points `--warm`, graph line `--muted`, on the panel | 6.18, 7.02 | 9.42, 8.23 | 3 |
| a picked wrong option (slide 6, A): text on its fill, letter badge, ✗ | 11.55, 5.99, 5.07 | 13.12, 8.14, 6.99 | 4.5, 4.5, 3 |
| a picked right option (slide 6, B): text on its fill, letter badge, ✓ | 11.60, 6.17, 5.14 | 12.19, 9.13, 7.79 | 4.5, 4.5, 3 |
| Predict now's picked option (slide 4): text on `--accent`, the inverted badge | 8.04, 8.04 | 8.91, 8.91 | 4.5 |
| word chip edge `--line` on `--card2` (the chip is its text) | 1.41 | 1.77 | reported |

The lowest gated text is 5.12 (light, the mass chip on its .86 tint) and 5.48 (dark, the Z chip); the lowest gated edge 3.80 (dark,
the "4 H" chip edge on `--card2`) and 3.83 (dark, the s and metal edges on the panel). `chem.js` (each theme) and the bench's
`scratch-check.js` (both themes) assert the same minimums.

## Data rules

- **Every number comes from the reading** (`unit3/reading-3-1.html`) through `facts.js`, which reads it the way the reading's own page
  does: `DATA` (every mass as the reading's table prints it, its digits kept), `PHYS` (densities and melting points), `HFORM` and `HN`
  (the hydrogen compounds and H counts), the 1871 figure cell for cell, `GAPS` (eka-boron, eka-aluminum, eka-silicon, their
  predictions and finds), `METALLOIDS` and `NONMETALS`, the Moseley model `sq` (√f = 4.967 × 10⁷ × (Z − 1) Hz^½, Al to Au without 43,
  61, 72 and 75), `LESSON.ag` (the Predict-now answers), the item bank and `GLOSS` (63 terms; slide 5's cognates). `sims-31` computes
  every average, difference, slope, match, inversion and neighbor average from those values; `chem.js` checks every printed and drawn
  number against `facts.js` (300-odd "X u" numbers, 76 element and mass pairs, 31 element and Z pairs, 53 densities, the printed
  arithmetic).
- **Modern masses, said so.** The deal and the cross use modern masses; their captions say "Masses are modern values, not 1869
  measurements." and "Neighbor values are modern. Mendeleev had less precise values in 1871."; the 1871 figure prints "his 1871
  masses" as the reading's figure does.
- **The reading's rounding** (review 01a, F2): a difference rounds to the fewer decimal places (0.85 u, 0.240 u, 0.70 u, 1.3 u); an
  average is printed as the reading prints it (81.175 u and 88.704 u not rounded; the eka-silicon average 73.906 u and 5.131 g/cm³ shown
  as 73.9 u and 5.1 g/cm³). Slide 19's step 3 reads "Round a difference to the fewer decimal places."
- **Germanium is a metalloid** (review 01, F1; fix round 01a). Slide 22 reads "His gaps were filled by ____ elements, such as gallium
  and germanium." (bank word "predicted"); `chem.js` fails any sentence of the deck, its notes or its feedback that pairs germanium or
  eka-silicon with "metal". The reading's, the missions page's and the lesson page's item feedback now say the same (step 02 item 8).
- **No reactivity scores and no astatine property values** anywhere (`chem.js`); astatine is "too little data", as are Z 104 to 118.

## Readability, checks and answers

**Answer letters** (plan section 5): B, C, A, C, B, A, C, B, A, C, B in slide order (A 3, B 4, C 4, never twice in a row); Predict now
C, A, B, checked against the reading's `ag`. `click` grades all 11 checks and the 3 Predict-now questions (55 assertions). Option
layouts: slide 4 three stacked lists of 3 (pick mode, nothing marked); slide 6 one row (46 u / 23 u / 32 u); slides 7 to 12 and 15 to
18 stacked; slide 24 each answer its picked option alone. The picked option of Predict now is `css-66`'s style (copied into `css-31`):
filled solid `--accent` with `--slide` text, its letter badge inverted, the other options at 0.4; graded checks keep the shared green
and red style.

**The 35-word gate** (at most 35 words of prose visible per frame; no sentence over 14 words; rule, prompt and sample lines at grade 8
or less): the highest frames are 35 words (s8f7, s8f8, s10f5, s10f6, s16f8, s18f6); slide 22's write frame is 26 after round 01a.
- **The answer frames hide the question** on slides 6 to 12 and 15 to 18 (6.6's pattern): the answer line takes the question's place;
  the frame note starts "The question steps back for the answer line (the 35-word budget)".
- **The two "I can" cards**: slide 5's five targets come in two cards, period 1 (3.1.1 to 3.1.3) and period 2 (3.1.4 and 3.1.5), one
  frame each, so slide 5 has 7 frames; slide 25 splits the same way into two lists with no heading (a heading between them hid
  3.1.3's review line from xcheck).
- **The 15 text cuts of report 01** (accepted in review 01; each keeps the claim; `chem.js` lists exactly these against the plan):
  slide 4 "A = 1 finger, B = 2, C = 3."; slide 5's block card "the s, p, d or f region, named for the sublevel filling"; slide 6's rule
  "… is near the average …"; slide 7's answer "C. With no gaps, the repeat fell out of step."; slide 8's stem "… though tellurium is
  heavier?"; slide 9's options B "A new element found in one of his gaps" and C "An element in the eka-silicon gap, near 120 u, unlike
  silicon" and its answer "C. A failed prediction counts against a model."; slide 10's stem "… not join any existing group?" and answer
  "B. Groups share chemical properties. These gases matched no group."; slide 16's stem "Sulfur is yellow, brittle and does not
  conduct. Where is it in the table?"; slides 21 to 23's read phases ("Read the question. Were the gaps an accident?", "… What filled
  his gaps?", "… Which is heavier, argon or potassium?"); slide 26's "Next: Lesson 3.2 reads two trends in the table." with two chips.
- Slide 13's six steps are a table (year chips in the first column; table cells do not count toward the budget). Slide 24's
  Predict-now stems are said, not shown.

**Zoom.** Every animation host is a zoom unit on every frame that shows it (56 host-frames), with 6.6's crop rule (`fitCrops`, copied;
`docs/handoff-6-6.md`, "Zoom crops and re-flow"); `zoomchecks.js` adds 18 explicit checks (the table's sub-units, the deal's cards,
rows and columns, the 1871 figure's rows, chips and gaps, the cross, each graph's axes, line and ringed pairs, the two zoom panels, the
nucleus bars, the slot, spoon and triad parts, the word cards, the "I can" cards and the legend, slide 13's rows, the warm-up and
you-do rows, every caption row and band, rule card, routine prompt and check card). The crop scan (report 01; a workshop script, not
an audit) found 0 sliced labels over 412 canvas zooms at four viewports and in both themes.

## Known limitations

(Reviews 01 and 01a; the 6.6 to 4.1/4.2 limitations also apply.)
- **Dark-theme edges against their own fills** read 2.49 to 3.82 (review 01, open question 3): reported, not gated. The edge separates
  the cell from the panel, where it reads 3.83 or more, and the symbol carries the cell's text contrast.
- **Dense graphs count as one shape** (deviation 3): Moseley `allz` and `gaps` and massGraph `all`, `slope` and `steps` draw 14 px dots on
  one line inside the plot frame; the frame is the shape for the 60 px rule.
- **No tick numbers on Moseley's y axis** (deviation 4): the axis is labeled "√(X-ray frequency)" only; the points are the reading's
  model, and the caption says so.
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids (`#s03-sim canvas`, `s03-l3`) that the 40-slide bench
  does not have, so the suite's bench `extras` stops on configuration alone (as 6.6's and 7.1's did). By hand on bench slides 5, 12 and
  34: 7 of 7 PASS. The deck's own `extras` passes.
- **The runtime's act growth on slide 19**: on a forward press from frame 0 to frame 2, `fitLayout`'s act growth with the fadeUp
  translate can compact the steps card for a moment (as in 6.6). Shared runtime behavior; no change.
- **The crop rule has no audit**: `audits/zoom.js` does not check canvas crops, so the crop scan stays a workshop script
  (`workshop/artifacts/01/crops/scan.js`), as in 6.6 round 03.
- **Slide 24's stems are said, not shown**: each answer shows its picked option and the reason line with "Hands up if you predicted
  this."; the notes give each stem.
- **A dark-only suite run stops at xcheck** (ENOENT on `walk-light.json`: xcheck reads the light walk), as 7.1's did; run `--theme
  both`, or light first. Step 02's dark run passed the other 16 audits with no lesson change; the one lesson change of step 02 is the
  hatched cells' halo, from the contrast table (above).
- **The hatch itself is under 3 : 1 against its fill** (2.35 light, 2.46 dark; reported, not gated: the brief's 3 : 1 is against the
  panel, where the unknown edge reads 5.79 or more). The legend's "too little data" chip is not hatched (its fill and its words carry
  it). Step 02 reported both as an open question.
- The walk audit waits 1,100 ms after each press, so its shots (and the contact sheets) can catch a play in motion (spoon `melt`, 2 s);
  the settled states are checked by layout (reduced motion), chem, zoom and the bench.

## For the next work (3.2 to 3.4)

- **Slide 26's line**: "Next: Lesson 3.2 reads two trends in the table." with the chips "atomic radius" and "ionization energy".
- **The reading's item feedback** (`u31-r6`, the option "They filled the gaps Mendeleev had left for eka-aluminum and eka-silicon.")
  called germanium a metal. Brief 01 reported it to the teacher and left it; on the teacher's word (2026-12-24, "Fix reading 3.1"), step
  02 item 8 changed that one sentence to "Those gaps were filled by predicted elements, such as gallium and germanium." in
  `unit3/reading-3-1.html` line 824, `unit3/missions-3-1.html` line 405 and `unit3/lesson-3-1.html` lines 1580 and 3357 (the
  `window.LIVE` data). Nothing under `mockups/ui2/` changed: a Unit 3 UI build (`mockups/ui2/build.sh 3`) would bring the old sentence
  back from its v1 source (the orchestrator reports this).
- **The blueprint's two corrected sentences** (step 02): in section `l31` the misconception row "Those gaps were filled by predicted
  elements, such as gallium and germanium. The noble gases needed a new column."; in section `assess` the unit-wide sentence "The three
  predictions from the Predict now slide are revisited near the end, and the CER exit ticket returns to the driving question." (it named
  slide 3, the old deck's Predict now). Both now hold for every Unit 3 deck; 3.2 to 3.4 keep them.
- **xcheck's sections**: each 3.x registry entry sets `blueprint.form` `"unit5"`, `section` its lesson's section and `next` the one
  after it: 3.2 `l32` to `l33`, 3.3 `l33` to `l34`, 3.4 `l34` to `case`, with `teks_rows` from the `matrix` rows that name "Deck 3.x".
  The deck lines of `l32` to `l34` still describe the old decks; each deck step rewrites its own line, objective cells and matrix
  ranges, as step 02 did for `l31`.
- The table is copied, not imported (above). The deal, the 1871 figure, the Moseley plot and the mass graph are 3.1's; later decks may
  copy them.

## Blueprint form

`unit3/blueprint.html`, registry `blueprint.form` `"unit5"` (`{"section": "l31", "next": "l32", "form": "unit5", "teks_rows":
{"C.5(A)": ["3.1.1", "3.1.2", "3.1.3", "3.1.4"], "C.5(C)": ["3.1.5"]}}`): Unit 3's blueprint prints the Unit 5 form. Nine edits on
nine lines (step 02 item 2; `git diff --numstat` 9 9; LF kept; md5 fcfea34ef6ba8990c33a027b4123d573, 47,536 bytes): in section `l31` the Slides cells of the objectives
table (3.1.1 "6, 7"; 3.1.2 "8, 9"; 3.1.3 "10 to 12" unchanged; 3.1.4 "15, 16"; 3.1.5 "17, 18"; the objective wording stays); the
misconception row's "Those gaps were filled by predicted elements, such as gallium and germanium."; the deck line "Deck: 26 slides.
Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the old lines of `l32` to `l34` stay); in section
`matrix` "Deck 3.1, slides 6 to 12, 15, 16" (C.5(A)) and "Deck 3.1, slides 17, 18" (C.5(C) atomic mass); in section `assess` the
unit-wide sentence above (xcheck does not read `assess`). No xcheck change: each matrix row's slides equal the union of its objectives'
slides, and its objectives cell names them ("§3.1.1 to §3.1.4", "§3.1.5"). Slide 25's review lines name the same ranges. The blueprint
prints no check count or period split: xcheck asserts those against the registry and the deck (131 of 131 in step 02's final run). The dry run for `l31` is
the README's 3.1 example.
