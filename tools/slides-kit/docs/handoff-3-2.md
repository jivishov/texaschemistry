# Unit 3 deck 3.2: handoff

**Deck.** `unit3/slides-3-2.html`, Lesson 3.2 Atomic radius and ionization energy (TEKS C.5(C)): md5
3261d87c9b5ed29af976cc8ff689c1e9, 301,525 bytes, 2,649 lines, 25 slides, 169 frames, 10 checks (slides 6 to 11 and 14 to 17, answer
letters B, C, A, C, B, A, C, A, B, C) and 3 Predict-now questions on slide 4 (A, C, B; revisited on slide 23); period 1 = slides 1 to
12 (42.0 min: radius), period 2 = 13 to 25 (46.25 min: ionization energy, ranking, three checkpoints, the exit ticket, the
self-rating), per-slide minutes in `parts/lessons/3-2/budget.json` (period 1: 0.5, 2.5, 3.75, 2, 3, 4.5, 4.5, 3.75, 4.75, 4.5, 4.75,
3.5; period 2: 2.5, 4.5, 4.5, 4.25, 5.25, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 3 2` from
`parts/shared/` and `parts/lessons/3-2/` (markers `01-head-32`, `css-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`);
audited by `python3 suite.py 3 2 --theme both --strict-gaps --small-screens-warn` (add `--matrix` once per workshop).
The final run on this md5 is workshop 3.3's step 03a (the teacher's second fix, slide 17's option C feedback, now "Right. In period
3, ionization energy rises left to right: Cl 1251, P 1012, Na 496 kJ/mol."; `workshop/reports/03a-fix32-3-3.md`; `--theme both
--matrix --strict-gaps --small-screens-warn`, 2,354 s); step 01's fix of slide 17's answer line, now "C. Cl 1251, P 1012, Na 496
kJ/mol. In period 3, ionization energy rises left to right." (`workshop/reports/01-fix32-3-3.md`), was bd5dacca… (301,517 bytes;
2,285 s, the same results); the deck before the teacher's fix of 2026-12-25 was 2660c64d… (301,509 bytes), whose
step 02 final run took 2,358 s with the same results. **23 of 23 audits pass**: walk
169 states in each theme, at rest 169 of 169, 0 at the 6 s ceiling; back 169/169 in each theme; fonts; keys 48; readability; print (25
slides, 169 frame lines, 16 pages); render3d; extras; chem 183 assertions (183 again in the dark theme, run alone); timing 42 / 46.25
min; supgap 14; zoom 692 zoomed states per theme (re-flow 326, transform 366), min fill 61%, bare text 0 out of 1,922 re-flowed states,
and the matrix 12 of 12 cells per theme (1024 × 768 tablet, 1366 × 768 and 1536 × 864 laptop, 1920 × 1080 projector, each at ×1, ×1.25
and ×1.5), 202 zoomed states a cell, 2,424 per theme, 0 fails, 0 gap warnings; click 52 assertions; layout overlap 0 and clipped 0 in each
theme; xcheck 102 of 102; the contact and zoom sheets (`workshop/reports/02-final-3-2.md` for step 02's run). No small-screen finding to waive.
The rejected older deck is `unit3/old-slides/slides-3-2.html` (md5 9e32de26…, 247,506 bytes) and was never read. 3.2 is the second
Unit 3 deck: it starts from `docs/handoff-3-1.md` (the table, the Unit 3 color code, the bench) and the earlier handoffs that one names.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 3.2 the timers are on slides 3 (60 s, the launch's starter "I think more protons can make a smaller atom because ____."), 12
(90 s, the two write frames of the size summary with their bank; the end of period 1), 13 (90 s, the warm-up's three frames with the
bank), 18 (4 min, the you-do), 20 to 22 (30, 60 and 90 s each: think, talk, write) and 23 (3 min, the exit ticket's reasoning).

## Animations

`parts/lessons/3-2/sims.html`: six animations on 3.1's parts painter (`mkSim`, a `plan()` per animation whose parts fade in as a stage
adds them, `paintParts`), 42 stages; the deck places all 42 (`chem.js`). Each is a `Deck.sim` over `Deck.canvasSim` with named stages;
every stage is a full parameter set, so Back replays it exactly. No live stage, no 3D.

| Animation | Stages | Slides (hosts) |
|---|---|---|
| pom (3) | one, two, half (the hook, no chemistry: a 0 to 16 cm ruler, a fuzzy pom-pom in `--pom1` over 4 cm; a second in `--pom2` slides in from the 16 cm mark and presses against it at 8 cm, the arrow center to center; the radius arrow 4 to 8 cm, "8 ÷ 2 = 4"; "An everyday model.") | 2 (`s02-sim`) |
| trio (3) | li, f, k (the launch: lithium, fluorine and potassium as soft to-scale disks on one baseline, each with "N protons" in `--e`, "N pm" in `--rad` and a word chip; the 100 pm scale bar; "Drawn to scale from covalent radii.") | 3 (`s03-sim`) |
| bond (3) | cloud, pair, half (the covalent radius, unnumbered: one atom in a soft cloud with "no hard edge"; two bonded atoms with "d: distance between nuclei"; the `--rad` arrow from a nucleus to the midpoint, r = d ÷ 2; "Illustration.") | 6 (`s06-sim`) |
| graph (11) | r23, rall, rteeth, racross, rjump (radius against Z 1 to 17, then 1 to 56: the repeating teeth, across a period, the jump at group 1), iall, ipeaks, iacross, idown, idips (first ionization energy against Z 1 to 56: the noble gas peaks, across, down, the B and O dips), iark (Z 16 to 21, slide 18's we-do) | 7 (`s07-sim`: r23 to rjump); 15 (`s15-sim`: iall to idips); 18 (`s18-sim2`, the we-do picture: iark) |
| ptable (9) | plain, rcolor, rcorner (3.1's table, "in order of atomic number"; the radius ramp with its legend, 31 to 244 pm; Cs, H and F ringed, "largest: lower left", "smallest: upper right"), rsum (the size summary: "smaller: more protons, same shielding" across, "larger: a new energy level" down), rank, icolor, ihal, ibr, mgli (Na, Mg, Cl ringed and "Na > Mg > Cl" computed; the ionization energy ramp, "the pattern reverses"; group 17 with bromine plain and "Br ?"; the dashed estimate "Br: between 1008 and 1251 kJ/mol", then the solid "Br 1140 kJ/mol"; Mg and Li, "larger, yet a higher ionization energy") | 8 (`s08-sim`: plain to rcorner); 12 (`s12-sim`: rsum); 17 (`s17-sim`: rank to mgli) |
| atom (13) | na, nuc, lvl, shield (the sodium model and its three factors), p3, p3cmp (period 3 to scale, Na and Cl as models on one scale), g1, g1rb, g1cmp (group 1 to scale, rubidium's estimate then its disk, Na and K as models), ie0, ie1 (a gas atom; the outer electron leaves: Na⁺, "energy in: 496 kJ/mol"), cmpA, cmpD (Na and Cl, Na and K, with their energies) | 9 (`s09-sim`: na to shield); 10 (`s10-sim`: p3, p3cmp); 11 (`s11-sim`: g1 to g1cmp); 14 (`s14-sim`: ie0, ie1); 16 (`s16-sim`: cmpA, cmpD); 18 (`s18-sim`, the I-do picture: p3cmp) |

**The plays.** Two stages play a motion on their press, 900 ms each: pom `two` (the second pom-pom slides in) and atom `ie1` (the
outer electron moves out past the outer circle and off to the right; the outer circle, the leader and the radius chip fade out; the
symbol becomes Na⁺). Every other stage is a 700 ms reveal: the parts it adds fade in, the parts it drops fade out.
- **Opening at rest.** A stage that moves opens at rest on its own frame and plays on the next press (`one` before `two`, `ie0`
  before `ie1`); `chem.js` and the bench find every entry the same at 150 ms, 1,100 ms and 3 s after the press.
- **Reduced motion.** Every tween jumps to its end (the shared runtime's rule).

## 3.2's color additions (in `css-32`; both themes)

3.1's Unit 3 code holds unchanged (`docs/handoff-3-1.md`): protons `--e`, bands and rings `--accent`, word chips `--ink` on `--card2`
with a 2 px `--line` edge, labels `--ink`, captions and ticks `--muted`, predicted values dashed, measured values solid. 3.2 adds:

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--rad` | `#0a6680` | `#7fd3ec` | atomic radius: every "N pm" chip (text on its .86 tint, 3 px outline), the radius graph's points and y-axis title, the radius ramp, the radius leader and the dashed outer circle |
| `--ien` | `#a3306f` | `#f291c4` | first ionization energy: every "N kJ/mol" chip, the ionization energy graph's points and y-axis title, its ramp |
| `--pom1` | `#8c7b66` | `#b8a891` | the first pom-pom (the hook only) |
| `--pom2` | `#687c8a` | `#95a9b8` | the second pom-pom |

Electrons are `--an` (36 px discs with a drawn "−" in `--card`; count chips `--an` on `--card` with a 2 px `--an` edge); the nucleus
is `--e` mixed .86 with `--card` with a 3 px `--e` edge and "+Z" in `--e` bold 36 px; the shield band is `--muted` mixed .86 with
`--card`; pull arrows `--ink` 4 px. `--rad` and `--ien` each sit 15° or more in hue from every Unit 3 category color (19.4° and 41.3°
light, 25.0° and 41.5° dark).

**The ramps** (`ptable` `rcolor`, `rcorner`, `rsum`, `rank` for radius; `icolor`, `ihal`, `ibr`, `mgli` for ionization energy). A
cell's fill is the color mixed with `--card` by 1 − w, with w = 0.08 + 0.72 × (v − min) ÷ (max − min): from 0.08 at the data minimum to
0.80 at the maximum. The ends are 31 pm (H) and 244 pm (Cs) for radius (31 cells), 376 kJ/mol (Cs) and 2372 kJ/mol (He) for ionization
energy (88 cells). A ramped cell's symbol takes whichever of the two fixed inks `#000000` and `#ffffff` reads better on its fill; edges
are plain 1 px `--line`. A cell with no value stays plain (`--card2`, its symbol `--muted`), never hatched, never a zero: 87 plain cells
for radius, 30 for ionization energy (and bromine on `ihal`, hidden until students estimate it).

**The ring halo.** `--rad` sits close to the unit's `--accent`, and the shared `--accent` ring cannot reach 3 : 1 against the
strongest ramp fill (1.22 to 1.95 : 1). So every `--accent` ring on a ramped cell carries a 3 px `--card` halo inside and out: the
ring touches only `--card` (7.85 : 1 or more), and the halo stands off the strongest fill by 4.2 : 1 or more. Accepted by the teacher
at the gate (judgment call 3).

**Contrast**, measured on the final deck's parts in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text
4.5 : 1, shapes 3 : 1 or an outline that reaches it). Light / dark:

| Pair | Light | Dark | Gate |
|---|---|---|---|
| `--rad` text on the panel, `--card`, `--card2`, `--slide` | 5.92 to 6.51 | 9.24 to 10.49 | 4.5 |
| `--rad` text on its .86 chip tint | 5.29 | 6.72 | 4.5 |
| `--ien` text on the panel, `--card`, `--card2`, `--slide` | 5.95 to 6.54 | 7.15 to 8.12 | 4.5 |
| `--ien` text on its .86 chip tint | 5.25 | 5.54 | 4.5 |
| `--rad` and `--ien` marks (points, outer circle) on the panel | 6.46, 6.49 | 9.87, 7.64 | 3 |
| `--pom1`, `--pom2` on the panel | 4.05, 4.30 | 7.18, 6.86 | 3 |
| radius ramp: lowest symbol on its fill (31 cells) | 5.00 (Cs) | 4.98 (Na) | 4.5 |
| radius ramp ends: H (weakest) and Cs (strongest), fill and ink | `#ebf3f5` black 18.67; `#3b8599` black 5.00 | `#223433` white 13.07; `#6bb0c4` black 8.63 | 4.5 |
| ionization energy ramp: lowest symbol on its fill (88 cells) | 4.77 (He) | 4.99 (F) | 4.5 |
| ionization energy ramp ends: Cs (weakest) and He (strongest), fill and ink | `#f8eef3` black 18.52; `#b5598c` black 4.77 | `#2b2f30` white 13.53; `#c77ca4` black 6.85 | 4.5 |
| the `--accent` ring on its `--card` halo | 8.2 | 7.85 | 3 |
| the halo on the strongest fill (radius, ionization energy) | 4.2, 4.4 | 6.42, 5.09 | 3 |
| the ring on the strongest fill (no halo) | 1.95, 1.86 | 1.22, 1.54 | reported |
| "+Z" `--e` on the nucleus tint | 5.60 | 5.48 | 4.5 |
| count chips `--an` on `--card`, on the shield band | 6.79, 5.51 | 7.48, 5.60 | 4.5 |
| inner rings `--muted` on the panel, on the band | 7.02, 5.75 | 8.23, 5.77 | 3 |
| slide text (every visible text leaf of the 169 frames, plain backgrounds) | lowest 5.61 | lowest 6.96 | 4.5 |

The lowest gated canvas text is 5.51 light (count chips on the shield band) and 5.48 dark (+Z on the nucleus tint); the lowest
gated mark 5.75 / 5.77 (inner rings on the band); the lowest ramp symbol 4.77 light (He) and 4.98 dark (Na). `chem.js` (each theme)
and the bench's `scratch-check.js` (both themes) assert these minimums.

## The atom model (`atom`)

The reading's model with three factors, drawn projector-first.
- **Nucleus:** one size per stage, 80 px across on the single model (slides 9 and 14), 76 px on the pairs (slides 10, 11, 16, 18; "+19"
  fits inside); "+Z" in `--e`.
- **Levels:** inner rings 2 px `--muted`, evenly spaced and **not to scale**, strictly increasing inside the outer circle, with count
  chips at angles clear of the electrons and the leader; the levels come from the rules (period and group) and agree with the reading's
  `levels()` (0 disagreements); inner = Z − outer.
- **The outer circle** is dashed `--rad` and **to scale**: its radius is the element's covalent radius at the stage's px-per-pm scale,
  with both atoms of a comparison on one scale. The outer electrons sit on it; the radius leader runs from the nucleus edge to the outer
  circle, its chip ("166 pm") right of the model.
- **The shield band** is the disc inside the last inner ring (from `shield` on); the pull arrow on the outer electron stops at it.
- **Captions:** "Model, not a picture: the outer circle is to scale; the inner levels are not." on every stage with an outer circle;
  "Model, not a picture: the ion's size is not drawn." on `ie1` (no outer circle); "Drawn to scale from covalent radii." on `p3`, `g1`
  and `g1rb` (disks, not models).

## To scale

One px-per-pm scale per stage, the largest the stage's room allows (the pairs and the rows rounded down to 0.001 px/pm; the single
model's outer circle a whole number of px, so its scale is that radius ÷ 166 pm); every size in a stage uses it. Measured in the deck
(canvas px on the 1600 × 900 stage; step 02, `meta().facts`):

| Stage (slide) | Room | Scale | So |
|---|---|---|---|
| pom one, two, half (2) | 1440 × 487 | 42.6 px per cm | the pom-poms' 4 cm radius is 170 px |
| trio li, f, k (3) | 1440 × 474 | 0.556 px/pm | F 57 pm → 32 px radius (a 63 px disk), Li 128 pm → 71 px, K 203 pm → 113 px; the bar 100 pm = 55.6 px |
| atom na, nuc, lvl, shield (9); ie0, ie1 (14) | 717 × 655 | 1.006 px/pm | Na's outer circle 167 px |
| atom p3 (10) | 1488 × 607 | 0.591 px/pm | Na 166 pm → 98 px, Cl 102 pm → 60 px |
| atom p3cmp (10), cmpA (16) | 1488 × 607 | 1.135 px/pm | Na 188 px, Cl 116 px |
| atom p3cmp (18, the narrow picture) | 803 × 655 | 1.153 px/pm | Na 191 px, Cl 118 px |
| atom g1, g1rb (11) | 1488 × 607 | 0.436 px/pm | Li 128 pm → 56 px … Cs 244 pm → 106 px; Rb 220 pm → 96 px on g1rb |
| atom g1cmp (11), cmpD (16) | 1488 × 607 | 0.928 px/pm | Na 154 px, K 188 px |

The scale changes from stage to stage, so sizes compare only inside one stage; the captions say "to scale", never a scale across
slides. `bond` is unnumbered (no element, no number) and has no scale; `graph` and `ptable` are data plots, not sizes.

**The bench's geometry assertions** (`scratch-check.js`; `chem.js` repeats the deck's):
- `pom`: centers over 4 and 12 cm; every strand within the ruler's 0 to 16 cm; the two touch at the 8 cm midpoint and no strand crosses it
  (each pom-pom is clipped at the contact: the flattened face); the arrow ends on the centers; the radius arrow from 4 to 8 cm; 8 ÷ 2 = 4.
- `trio`: disk radii proportional to pm on one scale; the scale bar exactly 100 pm at that scale; one baseline; 9 = 3 × 3; 57 < 128 ÷ 2;
  fluorine's disk 60 px or more.
- `bond`: the midpoint halfway between the nuclei and inside both clouds' overlap; r = d ÷ 2; no element named, no number.
- `graph`: every point at its value on the axis scale and at an integer Z; the gaps exactly the nulls; no segment across a gap; group 1
  the radius maxima of periods 2 to 5 and the ionization energy minima; the noble gases the maxima; the dips B below Be and O below N
  found in code; no rubidium radius and no bromine value on any graph stage.
- `ptable`: 3.1's cell geometry unchanged (76 × 60 px on a 78 × 62 px pitch); every cell at its RSC place; every ramp weight linear;
  the plain cells exactly the nulls; corners Cs and H; rank Na > Mg > Cl; Br between Cl and I.
- `atom`: the nucleus inside the first ring; rings strictly increasing inside the outer circle; the shield band inside the last inner
  ring; every outer electron on the outer circle; the leader from the nucleus edge to the outer circle; both atoms of a comparison on one
  scale; rows of disks on one baseline, no disk touching its neighbor (`g1` on equal columns, so rubidium's empty column tells no size);
  no outer circle on `ie1`.

## Data rules

- **Every number comes from the reading** (`unit3/reading-3-2.html`) through `facts.js`: `DATA`, `LESSON`, `ITEMS` and `GLOSS`; the
  lesson sheet's 31 covalent radii and 88 first ionization energies are checked against `DATA` (it throws if they differ). `sims-32`
  computes every difference, ratio, range, rank, inner-electron count, ramp weight, run maximum and minimum, dip and point position.
- **Gaps, not zeros.** A null is a gap: never a zero, never interpolated, never drawn. The radius graph breaks where the data set has
  no value (2, 10, 18, 21 to 30, 36, 39 to 48, 54: the noble gases and the transition metals); the table leaves those cells plain.
  The flat stretch from gallium to bromine gets a card, "The model misses a detail"; the d-electron reason stays out.
- **Hidden until estimated.** Rubidium's radius (slide 11, `g1` a dashed "?" with no size; `g1rb` the estimate "203 to 244 pm", then
  220 pm) and bromine's ionization energy (slide 17, `ihal` plain; `ibr` the estimate, then the value) stay off every stage before their
  estimate. The ionization energy table appears only on slide 17, after the term is defined.
- No electronegativity value anywhere; "electronegativity" appears only as slide 25's chip.

## The cover (plan call 34)

The cover keeps the reading's 20-word driving question word for word, "Why do atomic size and the energy to remove an electron change in
a regular pattern across the periodic table?" Alone it was the slide's only prose and read at grade 12.3 by the readability audit's
counter (gate 8). One line goes under it, in the same `card dq reg` (34 px, weight 500): "Atoms differ in size. They differ in how
tightly they hold electrons. We find the pattern, then explain it." With it the slide reads at grade 6.7, and it gives no Predict-now
answer away. To make room, slide 1 alone has a 20 px body gap (was 30), 8/10 px key padding (was 16/18) and 120 × 94 px key icons (was
132 × 104).

## Layout lessons (steps 01 and 01a)

- **The cover's 10 px margin.** On the 1600 × 900 stage the key strip ends at y 802, inside the body, which ends at 812. It fits in DM
  Sans and with Arial forced; a much wider fallback font (DejaVu Sans) would push the strip under the footer. Leave the cover's spacing
  as is, or give back room before adding a line.
- **Slide 17's zoomed row.** The three rankings ("Na > P > Cl", "P > Cl > Na", "Cl > P > Na") stay on one line: `#s17 .opts
  .opt>span{white-space:nowrap}` (scoped to the slide: the zoom's clone has no ids, so an id selector inside the slide does not reach
  it). Unwrapped, the zoomed row reached the card's outer edge, because the runtime's zoom fit keeps each piece inside the card's
  border box only; so, zoomed only, the row is as wide as its options plus the card's right padding and border
  (`#s17 .zflow .check .opts{width:max-content;padding-right:50px}`), and the fit picks 1.59 in place of 1.68 at 1920.
- **The radius chip beside the model** (deviation 7): the single model's radius chip sits right of the model, and its symbol and name
  at its upper right, so slide 9's model is as large as the room allows with two chip rows under it.
- **The leader sliver at crop edges** (open item 4, left as is): in some zoomed atom views (e.g. 18.0, "sodium") a few pixels of the
  leader line to the radius chip show at the crop's edge. The atom itself is never cut; `fitCrops` leaves neighbor shapes out where it
  can and cannot here.
- **Crops take labels whole.** 8.3's crop fix is ported into 3.1's painter: the dry render's proxy (`drawn()`) has
  `mark(x0,y0,x1,y1,s)`, and `chip()`, `schip()`, the count chips, every run line of two or more runs and the zoom's two-line labels
  mark their whole box, so a crop takes a chip or a label line whole or leaves it out (a we-do crop on slide 18 once showed half of a
  neighbor's run label).
- **Ids.** A caption card once shared a check option's id, which hid the third option on slides 6, 9 and 14; every id is now unique.
- **On 14.3** the superscript minus in "e⁻ removed" looks thin, like a macron, at full size (open item 5): readable, left as is.

## The bench

`parts/lessons/3-2/gen_scratch.py` → `scratch.html` (marker `scratch-32`); `python3 build.py 3 2 --scratch --out
<scratch>/scratch32.html`; never in a repo deck. 43 scratch slides, one per stage in the room the deck gives it (`atom` `p3cmp` twice:
slide 10's wide room and slide 18's narrow picture). `DECK=<bench> OUT=<folder> node parts/lessons/3-2/scratch-check.js`:
426 assertions, all PASS (step 02, on a fresh bench build from the final parts, md5 8116782f…; the same count as in step 01). It checks every stage with reduced motion (labels 36 px or more, shapes 60 px or more, the 12 px panel margin, a zoom
sub-unit, no canvas text cut, the room), every `meta()` fact against `facts.js`, the geometry above, every stage change with motion on
(the layout audit's overlap check at six moments, every tween 1,000 ms or less, the two plays 900 ms), every stage opening at rest,
zoom crops whole in both themes at 1920 × 1080 and 1366 × 768, the colors in both themes, no ellipsis and no console errors. The
suite's `extras` fails on the bench by configuration alone (the registry's `extras_cfg` names deck ids); run it by hand with bench ids
(`#41.0`, `#x41-sim canvas`, block `x42-d1`, 43 slides), as for 3.1.

## Known limitations

- **The ring against the strongest ramp fill** is 1.22 to 1.95 : 1 (above); the halo carries it. Reported, accepted.
- **A dark-only suite run fails xcheck** (it reads `walk-light.json`, which a dark-only run does not write), as for 3.1 and 9.1; run
  `--theme both`, or light first.
- **The leader sliver** and **the thin superscript minus** (layout lessons above).
- **The cover's margin** depends on the font (above).
- The walk audit waits 1,100 ms after each press; the two 900 ms plays settle before it.

## For 3.3 and 3.4

- **What to reuse** (copied, never imported: lessons never import each other):
  - the atom model (`atom` in `sims-32`: the nucleus, the levels from `levels()`, the to-scale outer circle, the shield band, the
    captions) for any trend explained by nuclear charge, levels and shielding;
  - the ramps (the w formula, the fixed inks, plain cells for nulls, the ring halo) and 3.1's table under them;
  - the Unit 3 color code with 3.2's additions, unchanged: `--rad` for atomic radius and `--ien` for first ionization energy, in both
    themes. **3.3 reuses ionization energy, so keep `--ien`** (and its chips, its graph and its ramp); a new quantity (electronegativity,
    reactivity) gets its own token, 15° or more from every Unit 3 hue and from `--rad` and `--ien`.
- **Slide 25's line:** "Next: Lesson 3.3 uses the same model for two more trends." with the chips "electronegativity" and "reactivity".
- **xcheck's sections:** 3.3 `l33` to `l34`, 3.4 `l34` to `case`, form `"unit5"`, with `teks_rows` from the matrix rows that name
  "Deck 3.x". The C.5(C) ionization energy row reads "Deck 3.2, slides 14 to 17; Deck 3.3, slides 9 to 13": step 02 of 3.2 changed only
  the 3.2 part; 3.3's deck step rewrites its own part if its slides differ.

## Blueprint form

`unit3/blueprint.html`, registry `blueprint.form` `"unit5"` (`{"section": "l32", "next": "l33", "form": "unit5", "teks_rows":
{"C.5(C)": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}}`). Step 02 item 1 changed nine numbers on seven lines, the lines of step 01's
scratch blueprint (`workshop/artifacts/02/blueprint-diff.txt`): in section `l32` the Slides cells 3.2.1 "6 to 8", 3.2.2 "9 to 11",
3.2.3 "14 to 16", 3.2.4 "17"; the deck line "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23,
self-rating 24."; in section `matrix` "Deck 3.2, slides 6 to 11, 17" (C.5(C) atomic radius) and "Deck 3.2, slides 14 to 17; Deck 3.3,
slides 9 to 13" (C.5(C) ionization energy). The two C.5(C) rows read together: their 3.2 slides are the union of the four objectives'
slides. The dry run for `l32` is the README's 3.2 example. xcheck makes one assertion for every slide an objective cell or a matrix row names, so its count
follows the lines: on the old lines it ran 111 (102 pass, 9 fail); the new lines name 9 slides fewer (objective cells 14 → 10,
matrix rows 16 → 11), so it runs 102, all pass (step 01's scratch blueprint
gave the same 102 of 102).
