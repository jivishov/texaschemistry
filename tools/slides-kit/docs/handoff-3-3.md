# Unit 3 deck 3.3: handoff

**Deck.** `unit3/slides-3-3.html`, Lesson 3.3 Electronegativity and reactivity (TEKS C.5(C)): md5
64841afce448bf52a89e70287960ae89, 328,288 bytes, 2,870 lines, 25 slides, 175 frames, 10 checks (slides 6 to 11 and 14 to 17, answer
letters C, A, B, A, C, B, A, B, C, A) and 3 Predict-now questions on slide 4 (C, B, A; revisited on slide 23); period 1 = slides 1 to
12 (41.75 min: electronegativity, the metals in water, why metals react faster down a group), period 2 = 13 to 25 (46.5 min: the
second ionization energy, the halogens, the I do / we do / you do, three checkpoints, the exit ticket, the self-rating), per-slide
minutes in `parts/lessons/3-3/budget.json` (period 1: 0.5, 2.5, 3.75, 2, 3, 4.5, 4.25, 4.25, 4.75, 4.5, 4.75, 3; period 2: 2.5, 4.5,
4.75, 4.75, 4.75, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 3 3` from `parts/shared/` and
`parts/lessons/3-3/` (markers `01-head-33`, `css-33`, `02-runtime`, `02b-shared`, `sims-33`, `slides-33`); audited by
`python3 suite.py 3 3 --theme both --strict-gaps --small-screens-warn` (add `--matrix` once per workshop).
The final suite on this md5 (step 03b, `--theme both --matrix --strict-gaps --small-screens-warn`, 2,315 s) passed 23 of 23: walk
175 states per theme, 0 at the ceiling; back 175/175; keys 48; chem 197; timing 41.75 and 46.5 min; supgap 17; zoom 676 states per
theme, min fill 61% (slide 15 frame 5's "level 2" unit, 71% before step 03b; the gate is 60%), bare text 0 out of 1,877; the matrix
12 cells per theme (tablet, laptop and projector at ×1, ×1.25 and ×1.5), 2,292 states, 0 fails and 0 warns, so no small-screen
waiver; click 51; layout 0 intersections over 5,869 boxes in each theme; xcheck 105 of 105 (`workshop/reports/03b-ring-3-3.md`,
`workshop/artifacts/03b/suite/`; step 03's run on md5 0aa6500f… is in `workshop/reports/03-final-3-3.md`).
The rejected older deck is `unit3/old-slides/slides-3-3.html` (md5 25947058…, 256,809 bytes) and was never read. 3.3 is the third
Unit 3 deck: it starts from `docs/handoff-3-2.md` (the atom model, the ramps, `--rad` and `--ien`) and `docs/handoff-3-1.md` (the
table, the Unit 3 color code, the bench).

**History.** Step 02 built the deck (md5 67e48219…); step 02a made review 02's three fixes (slide 18's step 3 "Keep the unit, if there
is one.", slide 9's "shared pair" chip, slide 17's "react faster up the group"; md5 623eb48a…, 327,777 bytes); the teacher accepted it
at the gate. Step 03 (the final step) dashed `share`'s halfway guide and "shared pair" leader on slides 6 and 18 (the md5 above), set
the blueprint's 3.3 numbers, turned on the 3.3 Slides links and ran the final suite (md5 0aa6500f…, 328,132 bytes).
Step 03b moved slide 15 frame 5's "level 2: close in" chip 13 px right, clear of the `--accent` ring, with a bench assertion (the md5 above).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 3.3 the timers are on slides 3 (60 s, the launch's starter "I think reactivity changes down a group because ____."), 12 (2 min,
the two write frames of the summary with their bank; the end of period 1), 13 (90 s, the warm-up's three questions with the bank), 18
(4 min, the you-do), 20 to 22 (30, 60 and 90 s each: think, talk, write) and 23 (3 min, the exit ticket's reasoning). The notes on
slides 3, 10 and 16 say when to show a video of the reactions (they are never done in class; the blueprint's Safety note names slide 3
and §3.3.2).

## Animations

`parts/lessons/3-3/sims.html`: eight animations on 3.2's parts painter (`mkSim`, a `plan()` per animation whose parts fade in as a
stage adds them, `paintParts`, with 8.3's crop fix), 41 stages; the deck places all 41 (`chem.js`). Each is a `Deck.sim` over
`Deck.canvasSim` with named stages; every stage is a full parameter set, so Back replays it exactly. No live stage, no 3D.

| Animation | Stages | Slides (hosts) |
|---|---|---|
| comb (2) | far, near (the hook, no chemistry: a table top with nine paper bits 18 to 30 px resting on it; a plastic comb, 24 teeth pointing down and a grip; `far` the tooth tips 256 px above the table, the chip "far"; `near` plays: the comb lowers to 40 px above the table, five bits rise and cling to the tooth tips, four stay; the chip "close"; "An everyday model.") | 2 (`s02-sim`) |
| water (8) | li, cs (the launch: lithium, then cesium), g1a, g1k, g1rc (group 1's row: Li and Na, then K, then Rb and Cs), g2a, g2b (group 2's row: Be and Mg, then Ca, Sr and Ba), bemg (group 2 alone, Be and Mg ringed: slide 18's narrow picture). Open beakers on one bench line, water at 70% of the inner height in every beaker, the symbol, the name and the reading's observation word over each; floaters (Li, Na, K) at the surface, sinkers on the inner bottom; bubbles only in the water, more for a faster reaction; potassium's lilac flame above the surface; Rb's droplets inside the beaker; Cs's spray above an intact beaker; Ca, Sr and Ba cloudy. No ionization energy chip on any beaker. "Illustration of reported observations. Shown in class by video only." | 3 (`s03-sim`: li, cs); 10 (`s10-sim`: g1a to g2b); 18 (`s18-sim2`: bemg) |
| share (5) | pair, pull, values, diff (hydrogen fluoride: two soft clouds, the nuclei with "+1" and "+9", the bond line and the "halfway" tick with its dashed guide; `pair` the pair at halfway with the chip "shared pair" and its dashed leader; `pull` the pair 30 × (3.98 − 2.20) = 53.4 px toward fluorine, two `--eng` pull arrows, fluorine's thicker; `values` "electronegativity" over the chips 2.20 and 3.98; `diff` the offset bracketed), hcl (hydrogen chloride, 2.20 and 3.16, the offset 30 × 0.96 = 28.8 px). "Model, not a picture." | 6 (`s06-sim`: pair to diff); 18 (`s18-sim`, the I-do picture: hcl) |
| graph (4) | e17, eall, ehal, eg1 (electronegativity, no unit, 0 to 4, against Z 1 to 56: H to Cl, then all, the halogens ringed, then group 1 ringed; the noble gases are gaps with "no value: noble gas"; no value printed) | 7 (`s07-sim`) |
| ptable (5) | encolor, icolor, rcolor (3.2's table with the electronegativity ramp, 95 cells, 23 plain; then 3.2's ionization energy and radius ramps), ensum (the ramp with "rises" across and "falls" down, groups 1 and 2 banded, "metals: faster down the group"), two (slide 17's wide picture: groups 1, 2 and 17 in 3.1's category colors, "react faster down the group", "react faster up the group", "metals lose electrons", "halogens gain one") | 8 (`s08-sim`: encolor to rcolor); 12 (`s12-sim`: ensum); 17 (`s17-sim2`: two) |
| atom (7) | enLF, enLF2, enCI (slide 9: lithium and fluorine with their shared pairs and the chip "shared pair" with a dashed leader to each pair; the pull arrows with "3 protons", "9 protons", 0.98 and 3.98; chlorine and iodine, 3.16 and 2.66, iodine's band brighter), lose0, lose1 (slide 11: lithium and cesium; `lose1` plays: each outer electron leaves 56 px past its outer circle, the outer circles fade, Li⁺ and Cs⁺, 520 and 376 kJ/mol), gain0, gain1 (slide 17: fluorine and iodine each with an electron outside; `gain1` plays: it moves onto the outer circle, F⁻ and I⁻, no new circle; an `--accent` distance marker from each nucleus to the new electron, "57 pm" and "139 pm", and a pull arrow outside it, fluorine's thicker) | 9 (`s09-sim`); 11 (`s11-sim`); 17 (`s17-sim`) |
| ions (5) | na1, mg1, mg2 (sodium's and magnesium's electrons leave, first 496 and 738 kJ/mol, second 1451 kJ/mol), sum (Mg's two bars stacked: "Mg²⁺: 738 + 1451 = 2189 kJ/mol" beside "Na⁺: 496 kJ/mol"), na2 (sodium's next electron on level 2, ringed, "level 2: close in", "second: 4562 kJ/mol") | 14 (`s14-sim`: na1 to mg2); 15 (`s15-sim`: sum, na2) |
| halo (5) | before, cl, br, i, rank (the displacement grid: three rows of halogen solution against three columns of salt solution, upright tubes in holder plates, no tube on the diagonal ("same halogen"); colors only from the reported results with "bromine forms" / "iodine forms" ✓ and "no reaction" ✗; `rank` the counts 2, 1, 0 from the grid and "Cl > Br > I"). "Illustration of results reported by RSC Education. Shown in class by video only." | 16 (`s16-sim`) |

**The plays.** Three stages play a motion on their press, 900 ms each: comb `near`, atom `lose1` and atom `gain1`. Every other stage
is a 700 ms reveal. A stage that moves opens at rest on its own frame and plays on the next press (`far` before `near`, `lose0` before
`lose1`, `gain0` before `gain1`); the bench finds every entry the same at 150 ms, 1,100 ms and 3 s after the press. Under reduced
motion every tween jumps to its end (the shared runtime's rule).

**Dashed lines.** The runtime's `g.line(x0,y0,x1,y1,col,lw,dash)` sets the dash from its own 7th argument and resets it to solid when
none is given, so a `setLineDash` before the call does nothing. Every dashed line in 3.3 passes `[8,7]` as the 7th argument: slide 9's
"shared pair" leaders (step 02a) and, since step 03, `share`'s halfway guide and "shared pair" leader (slides 6 and 18). `share`'s
`meta().facts.dashes` records those two lines (from, to, dash), and the bench reads the dash of the real strokes (below).

## 3.3's color additions (in `css-33`; both themes)

3.1's Unit 3 code and 3.2's additions hold unchanged (`docs/handoff-3-1.md`, `docs/handoff-3-2.md`): protons `--e`, bands and rings
`--accent`, word chips `--ink` on `--card2` with a 2 px `--line` edge, labels `--ink`, captions and ticks `--muted`, atomic radius
`--rad`, first ionization energy `--ien`, electrons `--an` with their drawn "−". 3.3 adds:

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--eng` | `#56700a` (hue 75°) | `#c5e06a` (hue 74°) | electronegativity: every value chip (text on its .86 tint, 3 px outline), the graph's points and y-axis title, the table's ramp, the pull arrows of the shared pair |
| `--h2o` | `#d9e6ef` | `#2d4352` | water (a fill only) |
| `--glass` | `#6b7d87` | `#90a4ae` | the walls of beakers and tubes, the paper bits' edges |
| `--comb` | `#3d4650` | `#8d99a6` | the comb |
| `--paper` | `#ffffff` | `#e6ecee` | the paper bits |
| `--lilac` | `#c9a3ec` | `#c4a2ea` | potassium's flame |
| `--clw`, `--brw`, `--iw` | `#e4eeb6`, `#f0b13c`, `#8a4b1c` | `#c9d58f`, `#d99d34`, `#a8632e` | chlorine water, the yellow-orange (bromine) and the brown (iodine) solutions |

The metal pieces use the shared `--metal` (`#68707a` light, `#aab2ad` dark) mixed .5 with `--card`, with a 3 px `--metal` edge. The
second ionization energy bar is `--ien` mixed .55 with `--card`, outlined 3 px in `--ien`, always labelled "second"; the first bars are
solid `--ien`. **Reactivity has no color and no number anywhere: words only.** `--eng` is 26° (light) and 25° (dark) in hue from the
closest Unit 3 hue (c-metalloid; 15° or more needed).

**Contrast**, measured on the final deck's parts in both themes (WCAG ratio; text 4.5 : 1, shapes 3 : 1). The light and dark columns
were measured in step 02 (`workshop/artifacts/02/deck/contrast-table.txt`) and measured again in step 03 on the final deck and bench
(`workshop/artifacts/03/contrast-table.txt`; the dark theme as the final suite ran it).

| Pair | Light | Dark | Gate |
|---|---|---|---|
| `--eng` text on the panel, `--card`, `--card2`, `--slide` | 5.13 to 5.65 | 10.59 to 12.02 | 4.5 |
| `--eng` text on its .86 chip tint (the value chips) | 4.66 | 7.47 | 4.5 |
| `--eng` marks (points, arrows) on the panel | 5.60 | 11.31 | 3 |
| pull arrows `--eng` on the clouds (`--rad` .36 over the panel, at worst) | 3.15 | 4.65 | 3 |
| `--h2o` against `--an` (water never reads as electrons) | 5.34 | 4.94 | 3 |
| `--glass` walls on the panel, on `--h2o` | 4.24, 3.36 | 6.44, 3.98 | 3 |
| `--metal` edge on the panel, on `--h2o` | 4.97, 3.94 | 7.69, 4.75 | 3 |
| `--comb` on the panel | 9.51 | 5.75 | 3 |
| `--lilac` flame edge (mixed .35 with black) on the panel | 4.64 | 3.47 | 3 |
| energy chips `--ien` on its tint, inside the second bar | 5.25 | 5.54 | 4.5 |
| count chips `--an` on its tint | 5.48 | 5.64 | 4.5 |
| "+Z" `--e` on the nucleus tint | 5.60 | 5.48 | 4.5 |
| electronegativity ramp: lowest symbol on its fill (95 cells) | 5.67 (F) | 4.70 (Au) | 4.5 |
| electronegativity ramp ends: Cs (w 0.08) and F (w 0.80), fill and ink | `#f1f4eb` black 18.88; `#788d3b` black 5.67 | `#283529` white 12.87; `#a3bb5c` black 9.82 | 4.5 |
| ionization energy and radius ramps (3.2's): lowest symbol | 4.77 (He), 5.00 (Cs) | 4.99 (F), 4.98 (Na) | 4.5 |

The lowest gated canvas text is 4.66 light (the `--eng` value chips on their tint) and 5.48 dark; the lowest gated mark 3.15 light (the
pull arrows on the cloud) and 3.47 dark (the flame edge). `chem.js` and the bench's `scratch-check.js` (both themes) assert these
gates. The electronegativity ramp is 3.2's formula: w = 0.08 + 0.72 × (v − 0.79) ÷ 3.19, the fill `--eng` mixed with `--card` by
1 − w, the ink whichever of `#000000` and `#ffffff` reads better.

## The drawings: geometry and the to-scale rules

- **Atom (`atom`, 3.2's model).** The nucleus disc with "+Z", inner rings evenly spaced and **not to scale**, the shield band, the
  outer electrons on the dashed `--rad` outer circle drawn **to scale**: its radius is the covalent radius at the stage's px-per-pm
  scale, both atoms of a stage on one scale. Levels from the rules, checked against the reading's `levels()` (0 disagreements);
  inner = Z − outer. Scales (canvas px per pm, the 717 × 655 room of the 52/48 slide): enLF and enLF2 1.277 (Li 163 px, F 73 px),
  enCI 1.017 (Cl 104 px, I 141 px; a 20 px band over the titles makes room for the "shared pair" chip), lose0 and lose1 0.711 (Li 91 px,
  Cs 173 px), gain0 and gain1 1.176 (F 67 px, I 163 px). On the en stages the shared pair takes the place of the atom's own outer
  electron; on lose1 the outer circles fade (an ion's size is not drawn); on gain1 no new circle is drawn.
- **Ions (`ions`).** Schematic atoms, **not to scale** (no covalent radius drawn; rings 58, 76, 96 px), Na 2, 8, 1 and Mg 2, 8, 2;
  electrons leave level 3, and na2's from level 2. The bars share one scale for the whole animation, 0.11 px per kJ/mol from 0 (0 to
  5000 kJ/mol, ticks every 1000), each bar ∝ its value; the stacked Mg²⁺ bar is 738 + 1451 = 2189 kJ/mol long. Ions are drawn
  without an outer circle: their sizes are not in the data. On na2 (slide 15 frame 5) the "level 2: close in" chip is right-aligned
  7 px left of the Na⁺ symbol's right edge (`cx1=A.cx+Ra+ZN-7`, step 03b): at 1920 × 1080 in DM Sans its box is [220.94, 18, 376,
  118] canvas px, 9.68 px clear of the `--accent` ring (r 27, 4 px stroke) and 20.68 px of the electron, between the two atoms' outer
  rings (3.94 px from sodium's, 5.00 px from magnesium's), 23.19 px from magnesium's count chip "2", 40 px above "Na⁺", 27.99 px from
  the removed electron (`workshop/artifacts/03b/s15f5-na2-chip-clearance.txt`). The chip is the gap's width less 9 px, so it cannot
  move further either way. With the fallback font it is 10.25 px wider and its left edge reaches 0.57 px into the ring.
- **Water (`water`).** Beakers open, on one bench line per row; the water at 70% of the inner height, the same in every beaker;
  floaters across the surface (half above, half below), sinkers on the inner bottom; bubbles only inside the water; potassium's
  flame above the surface over its ball; cesium's beaker stays whole. The bench asserts all of it (plan section 10 item 4).
- **Share (`share`).** Hydrogen fluoride as two overlapping soft clouds (`--rad` at .36, where 3.2's bond cloud used .46, so the
  `--eng` pull arrows over it keep 3 : 1), not as circles at the two radii, which would put the pair inside fluorine. The nuclei 258 px apart, the halfway tick
  at their midpoint; the pair's offset from halfway is k × the difference, k = 30 px per unit for the deck (53.4 px for HF, 28.8 px for
  HCl, so HF's is larger); the pull arrows end before each nucleus, the higher value's twice as thick (8 px against 4).
- **Halo (`halo`).** Six upright tubes in a 3 × 3 grid (none on the diagonal), each in a holder plate on a base line; the liquid at
  45% of each tube, one level; colors only from the reported results.
- **Comb (`comb`).** The teeth point down; the far tips 256 px above the table top (200 or more); on `near` only the bits under the
  teeth lift, each top edge on a tooth tip.
- **Graph and table.** Data plots, not sizes: each point at its value (0 to 4) and integer Z; the table's 118 cells at the RSC places
  (0 disagreements with the reading's `pos()`), 3.1's cell geometry (76 × 60 px on a 78 × 62 pitch; 73 px on `two`).

The scale changes from stage to stage, so sizes compare only inside one stage; the captions say "to scale" or "Model, not a picture",
never a scale across slides.

## Data rules

- **Every number comes from the reading** (`unit3/reading-3-3.html`: `DATA`, `ION`, `OBS`, `MIX`; the lesson sheet
  `workshop/lessons/3-3.md`) through `facts.js`, which recomputes every fact. `sims-33` computes every difference, sum, ratio, ramp
  weight, pair offset, bar length, inner-electron count, point position and the halogen order.
- **No reactivity number.** Reactivity is told in words and in reported observations only: no scale, no rank number, no color.
  `chem.js` and the bench search every text for a number next to "reactiv".
- **Gaps, not zeros.** A null is a gap: never a zero, never interpolated, never drawn. The graph breaks at the noble gases (He 2, Ne 10,
  Ar 18, Kr 36, Xe 54) with the chip "no value: noble gas"; the table leaves the 23 null cells plain (`--card2`, symbol `--muted`).
- **Second ionization energy only for Na and Mg** (the reading's `ION`: Na 496 and 4562, Mg 738 and 1451 kJ/mol), always labelled
  "second" and drawn as the lighter bar.
- **No outcome before a prediction.** No stage a prediction stands on shows its answer (13 prediction frames; the bench's Forbidden
  list and `chem.js`). The beakers carry no ionization energy chip (slide 11 asks for the link); slide 15 prints no ratio (slide 18 asks
  for it); slide 16's word equation comes after the chlorine reveal.
- Electronegativity values keep the reading's printed digits ("2.20", "3.98"; strings, never re-rounded) and carry no unit.

## Layout lessons (steps 02, 02a and 03)

- **The wide picture's zoom stacking.** Slide 17's `ptable` `two` sits in a `.pwide` container (a positioned box with a z-index, its
  own stacking context). Zoomed, its nine units showed a blank screen under the zoom backdrop. The fix in `css-33` is
  `.slide.zooming .pwide{z-index:auto}`. The zoom audit did not see it (the section for the kit's owner, below).
- **Slide 13's warm-up.** The question column is 55% wide, so the long third question keeps two lines; the bank chips are 34 px with
  8 px padding and 6 px gaps, so the five words stay on one line beside the 90 s timer (at 32 px the fonts audit failed them).
- **Slide 15 frame 5** hides caption line l1, which otherwise stayed visible under l2 and l3.
- **Slide 9's "shared pair" chip** (step 02a): one chip in the gap above the two pairs, found by a search (the lowest place above the
  pairs, then the nearest the middle) 12 px or more from every mark and outside each atom's zoom box, with one dashed leader to each
  atom's pair that ends 4 px off the pair disc. `enCI` needs a 20 px band over the titles, so its atoms are drawn a little smaller
  (scale 1.017 px/pm); `enLF` and `enLF2` are unchanged.
- **The zoom caption left out.** Slide 16 frame 7's "Iodine changes neither." is `data-zoom="none"`: zoomed it filled 57% at the
  2.2 ceiling (60% needed), and the plan's three words stay; `zoomchecks.js` asserts it is not a unit and that every other caption row is.
- **Neighbor slivers.** Some zoomed chips show a sliver of a neighbor (s02f3's "close" chip and the comb's grip; the arrow chips on s12f1
  and s17f6 and the cells under them; slide 6's "shared pair" chip with the end of its leader): context the crop rule allows.
- **Wording cuts for the 35-word frame budget** (report 02, "Wording as built"): five checks were cut, never a rule card or a feedback
  line.
- **Fonts.** The layouts do not depend on DM Sans; the suite's fonts audit measured the smallest text at 34 px.

## The bench

`parts/lessons/3-3/gen_scratch.py` → `scratch.html` (marker `scratch-33`); `python3 build.py 3 3 --scratch --out
<scratch>/scratch33.html`; never in a repo deck. 41 scratch slides, one per stage in the room the deck gives it.
`MATRIX=0 STRICT_GAPS=1 SMALL_SCREENS_WARN=1 EMPTY_MAX=1 DECK=<bench> OUT=<folder> node parts/lessons/3-3/scratch-check.js`:
**417 assertions, all PASS** (step 03b; 404 in step 02, 407 in step 02a, 412 in step 03). It checks every stage with reduced motion (labels 36 px or
more, shapes 60 px or more, the 12 px panel margin, a zoom sub-unit, no canvas text cut, the room), every `meta()` fact against
`facts.js` (the 41 stage facts), the geometry above, HF's offset larger than HCl's, the Forbidden list on the prediction stages, slide 9's
"shared pair" chip and leaders against every other mark (3 assertions, step 02a), `share`'s dashed lines (5 assertions, step 03,
below), `ions`' chips against its rings and electrons (5 assertions, step 03b, below), the arithmetic, the RSC places and `levels()`, no ellipsis and no reactivity number, the colors in both themes, every stage
change with motion on (the layout audit's overlap check at six moments, every tween 1,000 ms or less, the three plays 900 ms), every stage
opening at rest, zoom crops whole in both themes at 1920 × 1080 and 1366 × 768, and no console errors.

**The dash assertion** (step 03). The check records every stroke on the stage's own canvas (the path from `moveTo` and `lineTo`, and
`ctx.getLineDash()` at the moment of `stroke()`); for each `share` stage the guide (and on `pair` and `pull` the leader) from
`meta().facts.dashes` must be among the strokes, every time with the dash `[8,7]`; on `values`, `diff` and `hcl` there must be no
leader; the solid bond line is the control and must stroke with no dash. Proof that it bites: on a bench with the 7th argument
removed (the drawing before step 03) the same check fails exactly these 5 (`workshop/artifacts/03/item1/scratch-check-mutated.txt`).

**The ions chip assertion** (step 03b). On each of the 5 `ions` stages every chip (an rrect the painter recorded that holds a label,
at most 420 × 170 px: the count chips, the value chips and na2's "level 2: close in") must clear every ring and electron disc the
painter recorded by 4 px or more (centre to the box's nearest point, less the radius with the stroke; a centre inside the box counts
as minus the radius). The nuclei are left out: the count chips "2" sit 2.69 px beside them on the level 1 ring by design. On na2 the
chip and the r 29 ring must both be found. On the bench before step 03b it failed only na2 (the chip 3.32 px into the ring;
`workshop/artifacts/03b/scratch-check-before.txt`); after, na2's chip is 9.68 px clear.

The suite's `extras` fails on the bench by configuration alone (the registry's `extras_cfg` names deck ids); run it by hand with bench
ids, as for 3.1 and 3.2.

## Known limitations

- **Slide 18, the we-do working.** "900 kJ/mol − 738 kJ/mol = 162 kJ/mol." wraps after "=" in the narrow column. It reads clearly,
  and nothing overlaps (the teacher: it stays).
- **Footer wrap.** On the last frames of slides 2 and 6 the footer's reference goes to two lines inside the footer, beside a long
  next-slide cue (on slide 2 also in every zoom state). It is the shared footer; 3.2's slide 17 does the same (it stays).
- **Readability of slides 23 and 25.** Their whole-slide grades are 6.7 and 6.4, above the plan's estimate of 6.1 and under the audit's
  8 (it stays).
- **The zoom audit cannot see a blank zoom** (below).
- **A dark-only suite run fails xcheck** (it reads `walk-light.json`), as for 3.1 and 3.2; run `--theme both`, or light first.
- **Neighbor slivers** at some crop edges (layout lessons above).
- The walk audit waits 1,100 ms after each press; the three 900 ms plays settle before it.

## For 3.4

- **What to reuse** (copied, never imported: lessons never import each other):
  - the atom model (3.2's, as 3.3 uses it: two atoms on one scale, the shared pair, an electron lost or gained, the "shared pair" chip
    search) for any property explained by nuclear charge, levels and shielding;
  - the table with its ramps (electronegativity, ionization energy, radius) and the category fills of `two` for the families;
  - the water beakers and the halogen tubes for reported observations, with their captions ("Illustration of … Shown in class by video
    only.") and the safety rule: no reaction is done in class;
  - the Unit 3 color code with 3.2's and 3.3's additions, unchanged: `--rad`, `--ien`, `--eng` and the illustration tints, in both
    themes; a new quantity gets its own token, 15° or more from every Unit 3 hue and from `--rad`, `--ien` and `--eng`;
  - dashed lines through `g.line`'s 7th argument (`[8,7]`), never `setLineDash` before the call.
- **Slide 25's line:** "Next: Lesson 3.4 uses these trends to predict whole families.", with the three missions of 3.3 (Pull on
  electrons, Metals in water, Mystery halogen).
- **xcheck's section for 3.4:** `l34` to `case`, form `"unit5"`, `teks_rows` `{"C.5(B)": ["3.4.1", "3.4.2", "3.4.3", "3.4.4"]}` (the
  matrix row "Deck 3.4, slides 5 to 15"); the dry run on the current blueprint finds every item
  (`workshop/artifacts/03/xcheck/xdry-3.4.txt`). The 3.4 deck step rewrites its own numbers if its slides differ.

## Blueprint form

`unit3/blueprint.html`, registry `blueprint.form` `"unit5"` (`{"section": "l33", "next": "l34", "form": "unit5", "teks_rows":
{"C.5(C)": ["3.3.1", "3.3.2", "3.3.3", "3.3.4"]}}`). Step 03 item 2 changed the numbers on nine lines, plan section 5's eight lines
with step 02's patch script (`workshop/artifacts/02/deck/xcheck/patch-blueprint.py`) and the Safety note
(`workshop/artifacts/03/blueprint-diff.txt`): in section `l33` the Slides cells 3.3.1 "6 to 9", 3.3.2 "10, 11", 3.3.3 "14, 15", 3.3.4
"16, 17"; the deck line "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24."; the
Safety note "Show a short video from a trusted source at slide 3 and in §3.3.2." (was slide 2); in section `matrix` the three C.5(C)
rows: ionization energy "Deck 3.2, slides 14 to 17; Deck 3.3, slides 11, 14, 15" (only the 3.3 part changed), electronegativity
"Deck 3.3, slides 6 to 9", reactivity "Deck 3.3, slides 10, 11, 14 to 17". The three rows read together: their 3.3 slides (6 to 11, 14
to 17) are the union of the four objectives' slides. On the old lines xcheck ran 113 (101 pass, 12 fail); on the new lines it runs 105,
all pass, and 3.2's 102 of 102 still pass. The `l31` and `l32` dry runs read as before.

## For the kit's owner: the zoom audit cannot see a blank zoom

- **The fault.** The zoom audit measures the zoomed rect, not the painted pixels. In step 02, slide 17 frame 6's nine zoom units
  (the wide `ptable` `two`, a canvas inside a `.pwide` container, which is positioned with a z-index and so has its own stacking
  context) were painted under the zoom backdrop: the screen was blank. The audit still passed all nine, at fill 0.96 to 0.97, because
  the rect it measures was where it should be and the right size.
- **How it was found.** By eye, on the by-hand sheets of step 02 (`workshop/artifacts/02/deck/byhand-1920-3.jpg` after the fix); no
  audit flagged it. A scan of all 676 zoom screenshots for an empty screen followed (`workshop/artifacts/02/deck/logs/blankscan.txt`).
- **The fix, in the lesson's CSS (`css-33`):** `.slide.zooming .pwide{z-index:auto}`. While a unit is zoomed, the container stops
  forming its own stacking context, so the zoomed canvas paints above the backdrop. No shared part and no audit changed.
- **The risk for other decks.** Any deck whose animation sits inside a positioned container with a z-index (a wide picture, a cover, a
  card lifted above its neighbors) may zoom to a blank screen and still pass. Other decks were not checked.
- **A suggested check** (not made; it needs the teacher's word): in each zoomed state, count the painted pixels inside the zoomed rect
  in the screenshot (pixels that differ from the backdrop color by more than a small threshold) and fail a unit whose painted share is
  near zero, or below a floor such as 2%, naming slide, frame and unit.
