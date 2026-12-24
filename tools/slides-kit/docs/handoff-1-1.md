# Unit 1 deck 1.1: handoff

**Deck.** `unit1/slides-1-1.html`, Lesson 1.1 Scientific investigations (TEKS C.1(A), C.1(B), C.1(C), C.1(H)): 26 slides, 173 frames, 11
checks (slides 6 to 12 and 15 to 18, answer letters B, C, A, B, A, C, B, C, A, B, C) and 3 Predict-now questions on slide 4 (B, A, C;
revisited on slide 24); period 1 = slides 1 to 13 (45.5 min), period 2 = 14 to 26 (46.5 min), per-slide minutes in
`parts/lessons/1-1/budget.json` (period 1: 0.5, 2.5, 3.5, 2, 3.25, 4.5, 4, 4, 4.25, 5, 3.5, 5, 3.5; period 2: 2.5, 5.25, 5.25, 4.75, 4,
6.5, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). The checkpoint routine is slide 20, checkpoints 1 to 3 are slides 21 to 23 (objectives 1.1.1,
1.1.3 and 1.1.4), the predictions revisited and the CER exit ticket slide 24, the self-rating slide 25, Next slide 26. Built by `python3
build.py 1 1` from `parts/shared/` and `parts/lessons/1-1/` (markers `01-head-11`, `css-11`, `02-runtime`, `02b-shared`, `sims-11`,
`slides-11`); audited by `python3 suite.py 1 1 --theme both` (add `--matrix` once per workshop; step 02's run with it: 23 of 23 audits
pass in both themes, 3116.5 s, xcheck 120 of 120). The rejected older deck is `unit1/old-slides/slides-1-1.html` (md5
a23bf02bf6ebb2e3951f01b75a00d7d9, 958,277 bytes) and was never read; `unit1/old-slides/README.md` says so and ends with "The decks
`unit1/slides-1-2.html` to `unit1/slides-1-6.html` are still the earlier versions; each moves here when it is rebuilt." 1.1 is the first
rebuilt Unit 1 deck. The 1.2 to 1.6 workshops start from this file (the Unit 1 color code, the bench, the lesson's patterns) and from
`docs/handoff-6-6.md` and `docs/handoff-6-5.md` (the engine, the templates, the side column, the bench and the motion rules, which 1.1
copied).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys. In 1.1
the timers are on slides 3 (60 s, the launch's starter "I think the water turned cloudy because ____."), 13 (90 s, the write step with its
two frames and bank; the thread steps back), 14 (90 s, the warm-up, "Answer in your notebook."), 19 (3 min, the you do, label "timer 3
min"), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min, the exit ticket, label "write 3 min"). The registry's `keys_cfg`
reads slide 19 (`s19-sim`, card `s19-i3`), the warm-up `s14`, the launch `s03`, the hook `s02` and the notes of `s07` frame 0;
`extras_cfg` is `#3.2`, `#s03-sim canvas`, block `s03-dq`.

**Animations** (`parts/lessons/1-1/sims.html`; the bench is `gen_scratch.py`, 41 scratch slides of one frame each, one per stage in the
room the deck gives it, checked by `scratch-check.js` (354 assertions in light and dark, reduced motion and motion on; report 01, rerun at
01a; the bench suite's walk, back, fonts, render3d, zoom and layout pass, 6 of 6, extras by hand, below). `chem.js` (224 checks; it opens
the theme given as its first argument and keeps it after its color section (step 02; it had switched back to light there), but `suite.py` runs it once with none, so a suite run checks it light, and `DECK=<deck>
OUT=<folder> node parts/lessons/1-1/chem.js dark` runs it dark: 224 of 224 in light and in dark, step 02) checks every placed stage
against the independent recomputation in `facts.js`, which reads the reading's own data from `unit1/reading-1-1.html` (its page script and
page text: `DAYS`, the class log, the jar test, `SORTS`, `SPOTS`, `SDS`, `GHSN`, `MEANS`, `ITEMS`, `LESSON.ag`, `GLOSS` and the box "Rules
from the Texas Safety Standards"). Nine animations, 36 stages:

| Animation | Stages | Slides |
|---|---|---|
| phone (3) | am, noon, warm (the hook, no chemistry: a phone, its clock and battery, "feels warm") | 2 |
| aquarium (3) | day1, day5, ask (the reading's class tank, its thermometer and light probe, day 1 and day 5; `ask` tags the food and the probe) | 3, 6, 8 |
| studies (3) | desc, comp, exp (the reading's three kinds of investigation, one lane each) | 9 |
| jarTest (10) | setup, iv, dv, ctrl, control, window, sun, days, results, trend (the reading's jar test) | 10, 11, 12 |
| lawTheory (3) | law, inside, theory (law against theory, the deck's own model) | 15 |
| safetyLab (3) | scene, equip, hazards (the reading's drawn lab, eight numbered spots) | 16 |
| sds (4) | grid, s2, s9, s4 (the reading's sample sheet for ethanol) | 17 |
| ghs (3) | nine, corrosion, ethanol (the nine pictograms) | 18 |
| plan (4) | warm, pour, gear, tank (slide 19's I do, we do and you do, one host) | 19 |

The deck places all 36 stages (`chem.js` checks them at their 41 placed frames, by slide id and stage, with every `meta()` fact of
`scratch-check.js`; the phone on slide 2 only). Every reading, bar height and beam strength is computed in `sims-11` from the lesson's
constants at the top of `sims.html`, copied from the lesson sheet ("The models' data"); nothing is typed twice. The check frames stand
alone (the slide's rule cards hidden): slide 10's check returns `jarTest` to `setup` (no role label names options A and B), slide 11's
check holds `sun`'s end state with no chip, slide 17's returns `sds` to `grid`, slide 18's returns `ghs` to `nine` (no ring, no meaning);
`chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame and no outcome on a prediction frame (14
prediction frames, the footer cue included): no reading on `days`, no frame of slide 11 saying which jar ends up cloudiest, no film sorted
before slide 6's check, section 2 not open before slide 17's prediction, no atom on `law`, no definition chip on `studies`.

**Motion, reduced motion.** No live stage in 1.1. Every stage that moves opens at rest on its own frame and plays on the next press (brief
02c of 6.2); `scratch-check.js` reaches every start stage and every moving stage by PageDown from the slide before it, with motion on, and
finds the same picture at 150 ms, 1100 ms and 3 s after the press, the picture the stage gives when set at once. The five plays, measured
by `scratch-check.js` (each play's moving points sampled at every paint, the layout audit's overlap check at five moments of every stage
change, all 0 overlaps; report 01):

| Play | Duration | Peak speed (gate 400 px/s) | Paints sampled | At rest |
|---|---|---|---|---|
| phone am → noon | 2410 ms | 108 px/s | 144 | noon opens at rest: the same picture at 150 ms, 1100 ms and 3 s |
| aquarium day1 → day5 | 3018 ms | 7 px/s | 180 | day1 and day5 open at rest |
| jarTest window → sun | 1718 ms | 387 px/s | 102 | window and sun open at rest |
| jarTest control → days | 2518 ms | 219 px/s | 150 | control and days open at rest |
| lawTheory inside → theory | 2017 ms | 373 px/s | 120 | inside and theory open at rest |

Every other stage change is a tween of 707 to 720 ms (the check's window 500 to 900 ms); `gear` is a fade. A press during a play (at 40%)
ends it at once at its end state (5 of 5). Under reduced motion each play shows its end state on the first paint after the press (5 of 5),
and Back restores the state exactly. The phone's `am` also opens at rest when reached by PageUp from slide 3. A frame that sets the stage
already showing is drawn at rest (`mk` in `sims.html`), so nothing fades in or plays again when the runtime re-sets the same stage. The
layout audit's motion-on pass samples live stages only, so the glides are checked on the bench (34 of 34 stage changes). The deck's
`extras` audit runs the aquarium's `day5` reduced-motion pass (`#3.2`).

**The phone hook** (`phone`, slide 2; plan call 3: an everyday model, no chemistry). A phone in portrait (`--ink` outline on `--card2`),
its clock line at the top, the label line "Battery" (`--muted`), a large battery icon with its level bar (`--batt`, one neutral tint at
every level, height ∝ the percent: no red at 20%, since red marks a wrong answer) and the percent (`--ink`, 48 px). `am` "7:00 a.m.",
"100%"; `noon` plays 2.4 s (the clock steps hour by hour to "12:00 p.m.", the bar drains to "20%", eased from rest to rest); `warm` adds
three wavy heat marks (`--ink`) and "feels warm" (`--muted`, 36 px). The cards split what was seen ("20% at noon. The phone feels warm.")
from what is thought ("A game ran all morning. The battery is old."), and the last card says "What you saw and why it happened are
different things." Slide 6 names the two jobs; slide 7 comes back to the 20% (a number) and "warm" (a feeling). No caption: the phone is
not data.

**The aquarium** (`aquarium`, slides 3, 6 and 8; the reading's model of the class tank).
- The tank as a side view drawn for the projector: a dark frame with open glass, gravel `--gravel`, a filter in the back corner with its
  top above the water (`--metal`), three plants (`--plant`: long strap leaves, a broad-leaf rosette, a stem with paired leaves), a strip
  thermometer on the front glass (`#10201c` on white, 40 px: "25.0 °C", "26.5 °C"); no fish. The day label top left ("Day 1 (Monday)",
  "Day 5 (Friday)", 36 px).
- **The light probe**, to scale: a clip-on pair at the tank's front-left corner, an emitter and a sensor 10 cm apart (about one sixth of
  the tank's width), the bracket "10 cm" on the gap, the beam `--beam` across that gap only, its strength ∝ the reading; the readout under
  the label line "Light passing through" ("98%", "71%", `--ink` 44 px).
- `day1` clear water (`--water`), sharp plants, 25.0 °C, 98%. `day5` plays 3 s from `day1`: the water clouds toward `--cloud`, the back
  plants blur, a white film (`--film`, its edge a fixed `#10201c`) forms on the gravel; the readouts step to 26.5 °C and 71% as it comes
  to rest; a later slide that opens on `day5` sets it at once. `ask` adds a food container at the top tagged "change: the food" (`--iv`)
  and the probe's readout tagged "measure: the light" (`--dv`).
- Layouts: a tall room (the side column's picture) stacks the day label, the tank, the readout and the caption; a wide room (the launch,
  slide 6's check band) puts the tank left and the day label and readout right, the caption under both.
- The caption on every stage (`--muted`): "Fictional classroom data. The probe shines light through 10 cm of water." Slide 7's class log
  (an HTML table, heading "Class log", the reading's three rows) carries "Fictional classroom data." (`.simcap`).

**The studies lanes** (`studies`, slide 9; report 01a). Three lanes, "Descriptive", "Comparative" and "Experimental", stand at their final
places with their headings (36 px `--ink`) from `desc` on; each stage adds its lane's drawing, scaled to fill its lane; earlier ones stay.
`desc` one tank beside a calendar "every morning" and a notebook; `comp` five small tanks, each with a different filter (each 60 px or
more tall); `exp` four jars with the pinch chips "0", "1", "2", "4" (`--iv`). No definition chip on the canvas: the definitions are the
slide's three cards, which hide on the check frame. Two rooms: the tall room beside the side column stacks the lanes (the tank, calendar
and notebook in one row, the five tanks in one row, the four jars in one row); the wide room of slide 9's check band sets them side by
side (the tank over its calendar and notebook, the five tanks in rows of 3 and 2, the jars in one row). At `exp` the drawings fill 95%
(side) and 90% (band) of the canvas height, shapes 79 px or more. No motion.

**The jar test** (`jarTest`, slides 10 to 12; the reading's jar test).
- Four jars 150 px wide of clean tank water on one shelf, a "500 mL" line on each, a pinch chip above each ("0 pinches", "1 pinch", "2
  pinches", "4 pinches"), a readout slot "?" under each until `results`; the caption "Fictional classroom data." on every stage. Rows top
  to bottom: the independent variable's label line, the chips, the jars, the dependent variable's label line (a `--dv` leader joins it to
  the probe), the readout slots, two rows of "=" chips, the control chip, the caption.
- `setup` has no role label and no role color (the chips `--ink`): slide 10's check frame returns to it. `iv` turns the chips `--iv` and
  adds "independent variable: pinches of food" (`--iv`, 36 px). `dv` adds one light probe clipped on jar 1 and "dependent variable: light
  passing through" (`--dv`); the reading has one probe measure each jar after two days, and the bench draws it beside jar 1 (accepted,
  review 01). `ctrl` adds the four "=" chips of `SORTS.jar` (`--muted`): "500 mL each", "same shelf, out of the sun", "same kind of food",
  "two days". `control` rings the 0-pinch jar with a 3 px dashed `--ink` outline and adds the chip "control group: no food".
- `window`: the jars on the shelf in shade, a window with the sun at the right, its sill reaching left with a pale sunlit band. `sun`
  plays about 1.7 s: jar 4 with its chip rises off the shelf and moves onto the sill along a curved path (eased by its length); no chip on
  the canvas (slide 11's rule card carries "Jar 4 now gets more food and more sun." and hides on the check frame).
- `days` plays 2.5 s from `control`: a "2 days" clock turns and the jars cloud by their food (jar 0 clear, jar 4 the cloudiest: each jar's
  cloud is its fall in light, scaled); the readouts stay "?". `results`: "97%", "90%", "82%", "64%" (`--ink`, 40 px) under "Light passing
  through after two days" (`--dv`), a bar under each (100 px for 100%; `--ink` mixed into `--card`); the dashed ring stays. `trend` adds
  an arrow under the bars and the chip "more food, less light".

**The law-and-theory model** (`lawTheory`, slide 15; plan call 11: the reading says only "A reaction moves atoms around but does not make
or destroy them. That explains why mass stays the same."; the kinds, the count of four and the pairs are the deck's).
- Two boxes side by side, "Before (reactants)" and "After (products)" (`--ink`, 36 px), the chip "total mass: the same" (`--ink`) under
  the gap between them on every stage (its 376 px do not fit between two 270 px boxes).
- `law`: both boxes closed (a plain tint, `--ink` edge), no atom: the law states the pattern only. Slide 15's frame 0 shows `law` beside
  the predict card "A theory gets more and more evidence. Does it become a law?" (01a); frame 1 swaps the card for the law's rule card.
- `inside`: the before box opens on two like pairs (A–A over B–B), at rest; the predict "Inside, are any atoms made or lost?" stands on
  it. Discs 76 px: `--atomA` plain with an `--ink` edge, `--atomB` with an `--ink` ring inside its edge (told apart by tint and ring).
- `theory` plays 2 s: the after box opens, the four atoms move along curved paths (the upper ones arc up, the lower ones down, so no two
  discs meet) and regroup as two mixed pairs; the tally "Atoms before: 4. Atoms after: 4." and the chip "the same atoms, rearranged" fade
  in at rest. `meta()` gives the atom map (none made, none lost). No element symbols and no mass value: the 1.1 reading gives none.
- The caption on every stage: "A model drawn for this lesson. The two colors are two kinds of atoms." (it stands on `law` with the boxes
  closed, the teacher's word). On the answer frame the side column spans the body (the picture hidden) with the check and the reading's
  table (hypothesis, law, theory) as an HTML table.

**The lab** (`safetyLab`, slide 16; the reading's drawn lab `LAB`, 640 × 320 units). Drawn as paths at the room's scale (868 × 461 px
beside the 540 px column, 768 × 408 beside the 640 px check column), its eight items left to right: a safety shower with its pull handle,
a fire extinguisher, an eyewash station, a hot plate with an uncapped bottle labeled "ethanol", a student pouring with goggles pushed up,
a drink cup, a backpack in the aisle, a fume hood. `scene`: markers 1 to 8 beside their items, never over another item's outline (60 px
circles, `--card` with a 3 px `--ink` edge, the number `--ink`). `equip`: 1, 2, 3 and 8 become green square signs (`--safe`, white
number). `hazards`: 4, 5, 6 and 7 become yellow warning triangles (`--warnY`, black edge and number). The names are in the side column's
cards (the `SPOTS` names), with the key "green sign: safety equipment" and "yellow sign: hazard"; the six rules of the reading's box
follow one per press in an accumulating column. The caption (`--muted`): "A drawing of a school lab."

**The SDS and the pictograms.**
- `sds` (slide 17; the reading's sample sheet, drawn for the projector as its `sdsReader`): the banner "Safety Data Sheet · Ethanol" (40
  px) and the line "A sample sheet made for this lesson." (`--muted`); sixteen section chips "1" to "16" (60 px squares, numbers only) in
  two rows of eight; the panel under them. `grid`: no section open, "16 sections, in the same order on every sheet." `s2`, `s9`, `s4`:
  that chip pressed (`--ink`, its number `--card`), the heading "Section N · <OSHA's name>" and the sheet's lines or the reported cuts
  (report 01, `facts.js` `SDSCUT`); `s2` adds the Flame and Exclamation mark pictograms (120 px) beside "Signal word: Danger". A long line
  wraps at its words.
- `ghs` (slide 18): the nine pictograms drawn as the reading's `ghs()` draws them (a white diamond, a fixed `#d8231f` border, a black
  symbol), 120 px, 3 × 3 in the chart's order (Flame, Flame over circle, Exclamation mark, Corrosion, Skull and crossbones, Health hazard,
  Gas cylinder, Exploding bomb, Environment), each name under its diamond (36 px `--ink`). `nine`: no ring, no meaning (the check frame
  returns to it). `corrosion`: Corrosion ringed (3 px `--ink`) and "Corrosion: burns skin, eyes or metal" (`--muted`) under the grid.
  `ethanol`: Flame and Exclamation mark ringed with their meanings. The caption: "Drawn in code, simplified for the screen."

**The plan** (`plan`, slide 19 only: one host, `s19-sim`, because 6.6's keys audit reads one animation host on slide 19; drawn with the
painters of `jarTest`, `safetyLab`, `ghs` and `aquarium`). `warm` (I do; the reading's temperature study, `SORTS.kind`): four jars with
thermometers, the chips "20 °C", "20 °C", "30 °C", "30 °C" (`--iv`) under "independent variable: temperature", "dependent variable: light
after two days" (`--dv`), readout slots "?" (the reading gives no results), the chip "= same food" (`--muted`), "Fictional classroom
data.". `pour` (we do; `u11-r12`'s task): the lab's student drawn large, pouring ethanol into a beaker with no goggles and no gloves, the
bottle's two pictograms (200 px) and "Signal word: Danger"; "A drawing of a school lab.". `gear`: the same picture with splash goggles and
gloves (a fade). `tank` (you do): the aquarium's `day5` picture with its readouts and caption. The slide is 6.6's slide 19 layout
(`t-example w58`: the picture left, an accumulating column right; a steps card first; the you-do rows never touch).

**Captions, and no status badges** (plan call 10). Captions name what a picture is, on every stage that shows it: "Fictional classroom
data." on the aquarium (with "The probe shines light through 10 cm of water."), the class log, the jar test and `plan` `warm` (the
blueprint: they "are fictional data and say so"); "A sample sheet made for this lesson." on the SDS; "A drawing of a school lab." on the
lab and `plan` `pour` and `gear`; "Drawn in code, simplified for the screen." on the pictograms; "A model drawn for this lesson. The two
colors are two kinds of atoms." on the law-and-theory picture. The phone carries none. `chem.js` checks each caption on every host frame.
There are no status badges in 1.1 (6.2's `.sbadge` rule needs a reaction or a lab activity on screen): the jar test is a planned
experiment with fictional data, nothing is run, and slides 16 to 18 are the safety content itself (`chem.js`: no badge on any frame).

**The Unit 1 color code** (plan section 3, as built; set by 1.1, kept by 1.2 to 1.6). Roles get colors; values never do. A reading, a
count or a percent is always `--ink` (or the readout's own ink); only the chip, bin, tag or label line that names a role carries the
role's color, always with its word. The legend on slide 5 (four entries, with the word cards, `.legend` with a dot per role): "observation
(seen or measured)", "inference (a possible reason)", "independent variable (changed)", "dependent variable (measured)".

| Role | Token | Light | Dark | Its word on screen, and where |
|---|---|---|---|---|
| observation (what is seen or measured) | `--accent` (shared) | `#0b5951` | `#73c7b4` | the "Observation" bin (slide 6), the tag "observation" (slide 13), the legend; also the Predict-now picked option |
| inference, hypothesis, a possible reason to test | `--e` | `#7a2fc0` | `#cc99ff` (set in `css-11`, as `css-51` and `css-61`; the shared dark `--e` is amber) | the "Inference" bin, the tag "a possible reason" (slide 13), the legend |
| independent variable (changed on purpose) | `--iv` (new, `css-11`) | `#a35200` | `#ffb25e` | its label lines ("independent variable: pinches of food", "...: temperature"), the pinch chips from `iv` on, "change:" chips, slide 10's rule card border and tag, the legend |
| dependent variable (measured) | `--dv` (new, `css-11`) | `#2b55b8` | `#8fb3ff` | its label lines, the probe's tag and leader, "measure:" chips, slide 10's rule card, the legend |
| controlled variables (kept the same) | `--muted` (shared) with "=" | `#4b5c57` | `#a9bab3` | the "=" chips ("500 mL each", "= same food", "= volume, place, time"); the mark, not the color, carries the meaning |
| control group | `--ink`, a 3 px dashed ring | `#1b302e` | `#e8f0ec` | the dashed ring round the 0-pinch jar and the chip "control group: no food" (canvas), the dashed chip "control group: no food" (slide 13) |
| check feedback only | `--ok`, `--bad` (shared) | `#1f6e4f`, `#a8402f` | `#7fd1a6`, `#f39886` | right and wrong options and their feedback; never a role color in Unit 1 (slide 13's tag "supported" is `--ok`: the result of a test, not a role) |

`--iv` replaces the shared `--dplus` (#b45f06, 4.2 : 1 on `--card2`, too low for text); `--dv` carries the values of the shared `--an`
under a Unit 1 name. **Reserved for 1.2 to 1.6** (so later plans keep the code whole): mass `--warm` (balance readings, as Units 5 and 6);
volume `--ink` with an outlined vessel (Unit 6); a conversion factor `--muted` and a cancelled unit struck with a 3 px `--bad` line (1.3,
as Units 5 and 6); particles drawn by 1.2's plan within this code. The variable colors stay on role labels: a graph's axis (1.5) is
labeled with its quantity; its role, if named, is a word chip.

**Real-world symbols keep their own colors**, fixed in both themes, outside the unit code (plan call 9; `css-11`
`:root,:root[data-theme="dark"]`): the GHS pictograms (`--ghsred` `#d8231f` border, a white field, a black symbol, as OSHA Appendix C and
the reading's `ghs()`); the lab's markers as safety signs, safety equipment a green square `--safe` `#1f7a4d` with a white number, a
hazard a yellow triangle `--warnY` `#f7c600` with a black edge and number. Slide 16 prints their key; slide 5's legend does not.

**Lesson tints** (`css-11`, shapes only, never a role color, each named in words where it matters; pale in the light theme, deep in the
dark one, whose `--ink` is light, so the `--ink` edges and labels inside them keep 3 : 1 in both):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--water` | `#e9f1f0` | `#1f2d2c` | the tank water and the jars' water (clear) |
| `--cloud` | `#c3c8c4` | `#4c534f` | the clouded water (mixed into `--water` as it clouds) |
| `--plant` | `#437f41` | `#64a35f` | the tank's plants |
| `--gravel` | `#b9ab94` | `#6e6455` | the gravel |
| `--film` | `#fbfbf4` | `#d9d9cf` | the white film on day 5 (its edge a fixed `#10201c`) |
| `--beam` | `#f3dc6a` | `#857428` | the probe's beam, strength ∝ the reading |
| `--glass` | `#e4eef2` | `#263840` | the jars' glass (an `--ink` edge) and, mixed with `--beam`, the window pane |
| `--batt` | `#a7b7b1` | `#5c6d67` | the phone's battery level, one tint at every level |
| `--atomA`, `--atomB` | `#ece4d2`, `#b9c6d2` | `#6e6656`, `#4e5c6a` | the two kinds of atoms (`--atomB` with an `--ink` ring) |
| `--metal` | `#8a929b` | `#626b68` | the filter and the probe (lighter than the shared value in light, deeper in dark) |

The panel is `mix(--card, --slide, .5)`: `#fefefe` light, `#16201e` dark. The picked option (`css-11`, copied from `css-61` and `css-66`):
in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the other options at 0.4, no ✓
or ✗; graded checks keep the shared style (a right pick `--ok` border on `--ok-soft` with a ✓, a wrong pick `--bad` on `--bad-soft` with a
✗, the feedback line under the options).

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5 : 1, large bold
text 3 : 1, shapes 3 : 1 or an outline that does). Light / dark:
- Text (4.5 : 1), the roles on the deck's surfaces (`--card`, `--card2`, `--slide`): `--iv` 5.58, 5.07, 5.47 / 8.76, 9.27, 9.94; `--dv`
  6.79, 6.17, 6.66 / 7.48, 7.92, 8.49; `--e` 7.01, 6.37, 6.88 / 7.11, 7.53, 8.08; `--accent` 8.20, 7.45, 8.04 / 7.85, 8.31, 8.91;
  `--muted` 7.08, 6.43, 6.94 / 7.70, 8.16, 8.75. As placed: the legend's words on `--slide` (observation 8.04 / 8.91, inference 6.88 /
  8.08, independent variable 5.47 / 9.94, dependent variable 6.66 / 8.49); slide 13's tags on `--card` ("observation" 8.20 / 7.85, "a
  possible reason" 7.01 / 7.11, "supported" `--ok` 6.17 / 8.60) and chips on `--card2` ("change: food" 5.07 / 9.27, "measure: light" 6.17
  / 7.92, "= volume, place, time" 6.43 / 8.16, "control group: no food" 12.65 / 14.25); slide 10's rule tags `--iv` 5.58 / 8.76, `--dv`
  6.79 / 7.48; slide 6's entries `--ink` 13.92 / 13.46.
- Text on the canvas: labels and readings `--ink` on the panel 13.80 / 14.38, a readout slot on `--card` 13.92 / 13.46; the label lines
  `--iv` 5.53 / 9.35, `--dv` 6.73 / 7.99, captions and label lines `--muted` 7.02 / 8.23; the chips on their fills (the role mixed into
  `--card` at .86) `--iv` 4.58 / 6.47, `--dv` 5.48 / 5.64, "=" `--muted` 5.75 / 5.77, `--ink` 10.68 / 8.99; the thermometer strip 16.86;
  an equipment sign's white number on `--safe` 5.32, a hazard sign's black number on `--warnY` 13.03 (both themes); a scene marker's
  number 13.92 / 13.46.
- The picked options (slide 6's check, a real click): the wrong pick's text on `--bad-soft` 11.55 / 13.12, its badge 5.99 / 8.14, its
  feedback line `--bad` 6.11 / 7.17; the right pick's text on `--ok-soft` 11.60 / 12.19, its badge 6.17 / 9.13, its feedback line `--ok`
  6.17 / 8.60; Predict now's picked option `--slide` on `--accent` 8.04 / 8.91.
- Shapes and strokes (3 : 1): the legend dots as their words; the bins' borders `--accent` 8.20 / 7.85, `--e` 7.01 / 7.11; the dashed
  control-group ring `--ink` on the panel 13.80 / 14.38 (the dashed chip 12.65 / 14.25); the canvas chips' outlines `--iv` 5.53 / 9.35,
  `--dv` 6.73 / 7.99; the scene markers' `--ink` edge 13.80 / 14.38; the closed boxes' edge on their fill 7.62 / 5.38; a bar's edge 6.01 /
  4.00; the `--bad` and `--ok` marks on their soft fills 5.07 / 6.99 and 5.14 / 7.79.
- The fixed colors against the panel (not recolored; none fails): a GHS diamond is carried by its `#d8231f` border in light (4.98; the
  white field 1.01) and by its white field in dark (16.67; the border 3.32); the border on its white field 5.02, the black symbol 21.00;
  an equipment sign `--safe` 5.27 / 3.14 (the lowest shape of the deck, dark); a hazard sign by its black edge in light (20.82; the yellow
  1.60) and by its yellow in dark (10.35; the edge 1.26).
- The atoms: an `--atomA` disc 1.25 / 2.94 and an `--atomB` disc 1.72 / 2.43 on the panel, both carried by their `--ink` edge (13.80 /
  14.38); the edge on `--atomA` 11.00 / 4.90, the ring on `--atomB` 8.00 / 5.91; `--atomA` against `--atomB` 1.37 / 1.21 (told apart by
  the ring, not by tint).
- The bench's marks (report 01, `scratch-check.js`; `sims.html` is unchanged since): the lowest the front plant in the clouded water 3.56
  / 3.67; `--ink` on `--beam` 10.11 / 4.00, on `--metal` 4.42 / 4.74, on `--cloud` 8.20 / 6.81; the water line 3.76 / 5.44.
- Reported, not gated: the options dimmed to 0.4 on answer frames (the shared `.check.done` rule) and in Predict now (`css-11`, copied
  from `css-61`) read 2.23 / 3.45 (their badges 2.30 / 3.56): a shared style, the same in every deck. Slide 6's pending entry has the
  shared dashed `--line` card border (1.56 / 1.67); the entry is its 40 px bold `--ink` text.

**Answer letters.** Varied on the teacher's word (plan call 15): the checks are answered A 3 times (slides 8, 10, 16), B 4 times (6, 9,
12, 17) and C 4 times (7, 11, 15, 18), never twice in a row: B, C, A, B, A, C, B, C, A, B, C in slide order; Predict now B, A, C (Q1 ag1,
Q2 ag4, Q3 ag5; plan call 5). `click` grades all 11 checks and the 3 Predict-now questions (53 assertions).

**Checks and words.**
- **The 35-word gate** (at most 35 words of prose visible per frame; no sentence over 14 words; rule cards, prompts and samples at FK
  grade 8 or less). The prose cuts of report 01 (accepted, review 01): slide 4's Q3 without "in a lab" and its hands-up line as a label
  row; slide 5's line "Write each one in your notebook."; slide 12's option B "A test can support it or show it wrong, but never prove
  it."; slide 17's rule card in two sentences; slide 18's stem without "from it"; slide 21's prompt "Explain what is wrong."; slide 22's
  self-check as three short questions; slide 24's bank in two lines and sample 1 compacted when sample 2 shows; slide 26's Next line in
  two sentences. The plan's own cuts of the bank's items are listed in plan call 4 and in `chem.js`'s `CUT` table.
- **The side-column answer frames**, as decks 6.5 and 6.6 draw them (brief 02, R3): on the answer frame the stem steps back, all the
  options stay, the wrong ones dimmed with their text by the shared `.check.done` rule (0.4), the right one marked, and the answer line
  under them. Where the frame would pass 35 words, the answer line is cut (A3; the full reason stays in the right option's click feedback
  and in the notes): slide 11 "C. Keep everything except the food the same."; slide 12 "B. A later test could still show it wrong."; slide
  16 "A. The Texas Safety Standards call for 15 minutes of rinsing."; slide 18 "C. The flame means flammable." (33, 34, 33 and 29 words).
  Their notes open with "The stem steps back for the answer (the 35-word budget); the wrong options stay, dimmed."
- **Slide 5** (R2): frame 0 shows the targets 1.1.1 and 1.1.2, frame 1 replaces them with 1.1.3 and 1.1.4 (the first two in the notebooks;
  30 and 32 words), then the word cards in two groups of four with the legend.
- **Slide 24's stems**: each of the three answer frames shows the slide-4 stem first under its tag, then the right option and its reason
  (the anticipation guide's feedback, cut), with "Hands up if you predicted this." (35, 33 and 34 words), as decks 2.1 and 7.1.
- **Slide 25's short forms** (kept on the teacher's word): the four targets as topics ("observations, inferences, data and testable
  questions", "kinds of investigation, variables and control groups", "hypotheses, laws and theories", "safety gear and practices, and
  Safety Data Sheets"), each with its review line ("Review: slides 6 to 8", "9 to 11", "12 and 15", "16 to 18"): the four "I can"
  sentences read 50 words on one frame.
- **Eight word cards** on slide 5 (observation, inference, hypothesis, independent variable, dependent variable, control group, scientific
  law, scientific theory), each meaning cut from the glossary to 12 words or fewer, its Spanish in `.es`; the thirteen other terms appear
  on their slides with the plain word first, their Spanish in slide 5's notes (plan call 14).

**Zoom.** Every picture part, card, chip row, bin and table row is a zoom unit (the matrix: 12 viewport and zoom cells per theme, 360
zoomed states each, 4,320 per theme and 0 fails in light and in dark, step 02; the main run 1,139 states per theme, re-flow 414 and
transform 725, min fill 61%, 26 Back tests, its 24 explicit checks passing). `zoomchecks.js` adds the teacher's explicit checks (22,
report 01; updated at 01a for slide 13's cards, slide 15's frame 0 and the cover list). Slide 13's loop cards (`.lstep`) start their
content at a 22 px top padding so the headings of a row share one baseline on every frame (step 02).

**Known limitations** (reviews 01 and 01a and the teacher's word at the deck gate; the 6.6, 6.5 and 4.1/4.2 limitations also apply):
- Plan call 1: 26 slides, the 6.1 to 6.6 shape, not the blueprint's old 20 (its numbers changed in step 02).
- Slide 24's answer-only frames of step 01 are superseded: the frames now show the slide-4 stems (step 02).
- The jar test's probe stands beside jar 1, between jars 1 and 2 on the bench sheets (accepted, review 01).
- Slide 15's caption "A model drawn for this lesson. The two colors are two kinds of atoms." stands on `law` while both boxes are closed
  and no color shows (the teacher's word: the caption on every stage).
- Slide 13: the loop fills the body until the share line, thread and cloze come at frame 6; the cards then shrink once (308 to 230 px) and
  keep that height on frames 6 and 7 (01a).
- Text roles under the 44 px body size, all 34 px or more: side-column check stems 38 px with stacked options 36 px (40 and 40 px in the
  check bands of slides 6 and 9, 44 and 40 px on slide 15's full-width answer frame); the word cards' meanings 40 px and Spanish 36 px;
  the captions, the rule tags and the word banks 34 px; slide 16's rules 34 px or more when compacted (`.acc`, `.adone`).
- xcheck reads footers only: slides 5 (Vocabulary), 13 (Review), 14 (the warm-up) and 19 (I do, we do, you do) are not in the objective
  cells, as the plan's blueprint alignment sets them.
- The walk audit waits 1100 ms after each press, so its shots (and the contact sheets) can catch a play in motion; the settled keys are
  checked by layout (reduced motion), chem (at rest 3 s after the press), zoom and the bench.
- The dark theme (step 02): no lesson change was needed. The dark suite (step 02, matrix off) passed 16 of 17 audits; xcheck stopped
  because it reads the light walk's JSON, which a dark-only run does not write (6.6's step 02 saw the same). The dark contact and zoom
  sheets, 12 full dark frames and the picked options (a wrong pick, then the right one) were read by eye; the final suite and the contrast
  table cover both themes.

**Kit notes, no kit change** (review 01's open item; the teacher's word: into this handoff, no kit change in this workshop).
- The shared zoom runtime's re-flow zoom shrinks a box to its words: a card that shows only its heading re-flows to the heading's width
  and fills too little of the slide. 1.1 works around it in lesson CSS with `.zflow .lstep .lh{min-width:420px}` (slide 13's loop cards on
  frames 0 and 1; 01a). A table zoomed row by row also loses its header row.
- The registry's `extras_cfg` names deck ids (`#s03-sim canvas`, block `s03-dq`), which do not exist on the bench, so the suite's bench
  `extras` run fails on configuration alone; it runs by hand on the scratch deck with `EXTRAS_CFG` (report 01: the scratch slides `#6.0`,
  `#17.0`, `#18.0` and `#23.0`, 7 of 7 each). The deck's own `extras` passes.

**For the next work** (Lesson 1.2 and the rest of Unit 1).
- Slide 26's line: "Next: Lesson 1.2 sorts matter into three kinds. They are elements, compounds and mixtures." (the reading's sentence,
  split for FK; the notes keep it whole); the three mission cards Observe and question (4 cases), Plan the test (5 cases) and Safety Data
  Sheet hunt (6 questions), listed in the notes.
- The misconceptions (blueprint, verbatim in `workshop/lessons/1-1.md`): 1 (the bacteria as an observation) is slide 3's listen-for, slide
  6's prediction and checkpoint 1; 2 (a theory becomes a law) is slide 15's prediction and checkpoint 2; 3 (a test proves a hypothesis) is
  Predict now Q2 and slide 12; 4 (a familiar chemical needs no safety equipment) is Predict now Q3, slide 17 and checkpoint 3; 5 (two
  changes at once) is slide 11's prediction and check. Later Unit 1 decks pick them up where their readings do: observation against
  inference in 1.2's sorting of matter (what is seen, then the kind), "measure, then report with a unit" in 1.3 to 1.6, and "evidence
  supports, never proves" wherever a result is read.
- The legend: 1.2 to 1.6 reuse slide 5's four entries and the role tokens as they are (`--accent`, `--e`, `--iv`, `--dv`, `--muted` with
  "=", the dashed `--ink` ring), copying the token block of `css-11` (lessons never import each other), and add their own quantities (mass
  `--warm`, volume `--ink`) from the reserved list above.
- The hook pattern: an everyday model with no chemistry (slide 2's phone), two cards that split what was seen from what is thought, and a
  closing line that names the difference; the launch then brings the lesson's own scenario with its driving question.
- The phone, the aquarium, the studies lanes, the jar test, the law-and-theory model, the lab, the SDS, the pictograms and the plan are
  1.1's own; later decks may copy them.

**Blueprint form** (`unit1/blueprint.html`, registry `blueprint.form` `"unit6"`: the Unit 1 blueprint is read with the existing Unit 6
form, whose deck line reads "Checkpoint" singular, as the Unit 1 blueprint prints it; there is no `"unit1"` form (the teacher's R1:
`audits/xcheck.js` is back to the base, `1b1b50e`). Only numbers change, eleven edits on eleven lines (brief 02 item A6; `git diff
--numstat` 11 11): in section `l11`, the four Slides cells of the objectives table (1.1.1 "6 to 8"; 1.1.2 "9 to 11"; 1.1.3 "12, 15"; 1.1.4
"16 to 18"; the objective wording stays) and the first item of the card "Slides and missions", the deck line "Deck: 26 slides. Checkpoint
20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."; in section `matrix`, the four cells' 1.1 parts (C.1(A) "Deck
1.1, slides 6 to 8"; C.1(B) "Deck 1.1, slides 9 to 11"; C.1(H) "Deck 1.1, slides 12, 15"; C.1(C) "Deck 1.1, slides 16 to 18"); C.4(C)
"Deck 1.1 notes" unchanged; in section `package` ("1. The package"), "Teacher deck of 19 to 21 slides (26 in Lesson 1.1)."; in section
`assess` ("12. Using the results"), "The three predictions from slide 3 (slide 4 in deck 1.1)", in the Unit 6 list form (plan call 19).
The diff is `workshop/artifacts/02/blueprint-diff.txt`. The registry's `teks_rows` is `{"C.1(A)": ["1.1.1"], "C.1(B)": ["1.1.2"],
"C.1(H)": ["1.1.3"], "C.1(C)": ["1.1.4"]}`, `next` is `"l12"` (xcheck slices section `l11` up to the id `l12`), and the blueprint prints
no check count or period split: xcheck asserts those against the registry and the deck (120 of 120). Slide 25's review lines name the same
ranges. The dry run for `l11` is the README's 1.1 example. The 1.2 workshop adds its own registry entry with the same form (`"unit6"`,
section `l12`, `next` `"l13"`).

