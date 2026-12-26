# Unit 1 deck 1.2: handoff

**Deck.** `unit1/slides-1-2.html`, Lesson 1.2 Matter and its properties (TEKS C.1(F), C.1(G), C.2(A)): md5
e69b9be6da326c4ef9872b6dcf2404a2, 341,623 bytes, 26 slides, 193 frames, 11 checks (slides 6 to 12 and 15 to 18) and 3 Predict-now
questions on slide 4 (revisited on slide 24); period 1 = slides 1 to 13 (46.5 min), period 2 = 14 to 26 (46 min), per-slide minutes in
`parts/lessons/1-2/budget.json` (period 1: 0.5, 2.5, 3.25, 2, 4, 4.5, 4, 3.75, 5.25, 4.5, 4.5, 3.75, 4; period 2: 2.5, 5, 5.25, 4, 4.5,
6.5, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). The checkpoint routine is slide 20, checkpoints 1 to 3 are slides 21 to 23 (objectives 1.2.1,
1.2.2 and 1.2.4), the predictions revisited and the CER exit ticket slide 24, the self-rating slide 25, Next slide 26. Built by `python3
build.py 1 2` from `parts/shared/` and `parts/lessons/1-2/` (markers `01-head-12`, `css-12`, `02-runtime`, `02b-shared`, `sims-12`,
`slides-12`; build.py runs `gen_slides.py` first, which writes `slides.html`); audited by `python3 suite.py 1 2 --theme both` (add
`--matrix --strict-gaps --small-screens-warn` once per workshop). The final run (step 02a, after the zoom part fix below), with all three
flags: 23 of 23 audits pass in both themes, 2,659.9 s (walk 193 of 193 at rest in each theme, layout overlap 0, xcheck 100 of 100, chem
236 of 236; the zoom matrix 0 fails and 0 warnings in each theme, below). The workshop's outputs (suite summaries, matrix tables, contact
and zoom sheets, probe lists) are in the workshop branch's history, not in this repository's tree; `workshop/FINAL.md` names the commit.
The rejected older deck is `unit1/old-slides/slides-1-2.html` (md5 d1bdce1ff484a9be9cc6c89cd3a56626, 952,431 bytes), moved there unread
with `git mv` at the workshop's setup and never opened; `unit1/old-slides/README.md` says "Do not read or reuse them when building new
decks", names `unit1/slides-1-1.html` and `unit1/slides-1-2.html` as the active decks, and ends with "The decks `unit1/slides-1-3.html`
to `unit1/slides-1-6.html` are still the earlier versions; each moves here when it is rebuilt." The 1.3 to 1.6 workshops start from this
file and from `docs/handoff-1-1.md` (the Unit 1 color code, the hook pattern, the bench).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys. In 1.2
the timers are on slides 3 (60 s, the launch's starter "I think the two changes are different because ____."), 13 (90 s, the write step
with its two frames and bank), 14 (90 s, the warm-up, "Answer in your notebook."), 19 (3 min, the you do, label "timer 3 min"), 21 to
23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min, the exit ticket, label "write 3 min"). The registry's `keys_cfg` reads
slide 19 (`s19-sim`, card `s19-i3`), the warm-up `s14`, the launch `s03`, the hook `s02` and the notes of `s07` frame 0; `extras_cfg` is
`#3.2` (the dishes' `bare8` play under reduced motion), `#s03-sim canvas`, block `s03-dq`.

**Animations** (`parts/lessons/1-2/sims.html`; the bench is `gen_scratch.py`, 49 scratch slides of one frame each, one per stage in the
room the deck gives it, checked by `scratch-check.js`: 506 assertions in light and dark, reduced motion and motion on; report 01, rerun
at 01a and at step 02 on the final parts, 475 of 475; step 02a added 31 for the drawings' zoom parts, below under Zoom: 506 of 506).
`chem.js` (236 checks) checks every placed stage against the independent recomputation in `facts.js`, which reads the reading's own
data from `unit1/reading-1-2.html` (its page script and text: `COL`, `RAD`, `SAMPLES`, `SDAYS`, the dishes' code, `PART`, `MIX`,
`GLOSS`, `ITEMS`, `SORTS.prop`, `LESSON.ag` and the clue table). `suite.py` runs `chem.js` with no theme, so a suite run checks it
light; `DECK=<deck> OUT=<folder> node parts/lessons/1-2/chem.js dark` runs it dark (it switches back to the theme given after its color
section): 236 of 236 in light and in dark at steps 02 and 02a. Six animations, 49 stages:

| Animation | Stages | Slides |
|---|---|---|
| snack (3) | start, hot, cool (the hook, no chemistry: a chocolate bar in a hot car, a marshmallow over a campfire) | 2 |
| dishes (14) | bare1, bare8, day1, day4, day8 (the bench); pA1, pA4, pA8 (dish A's box); pB1, pB4, pB8 (dish B's box); modelA, modelA0, modelB | 3 (bare1, bare8), 10 (day1 to day8, pA1 to pA8), 11 (day1 to day8, pB1 to pB8), 17 (bare1, modelA, modelB) |
| boxes (14) | copper, copperR, water, waterR, salt, saltwater, saltwaterR, sand, sandR, mixAB, lSize, lNumber, lColor, lMotion (R: with readouts) | 6 (copper to salt), 7 (copper, saltwater to mixAB), 18 (saltwater, lSize to lMotion) |
| look (3) | clear, guess, dried (the reading's "Looks can fool you") | 8 |
| separate (8) | mix, magnet, pour, filter, evap, evapDone, distill, distilled | 15 (mix to filter), 16 (evap to distilled) |
| plan (7) | ido, ido1, ido2, wedo, wedo1, youdo, youdo1 (slide 19's I do, we do and you do, one host) | 19 |

The deck places 48 of the 49 stages (`modelA0`, `modelA` with no rings and no chip, is on the bench only); `chem.js` checks them at
their 97 host frames, by slide id, host, stage and room. Every reading, level, crust, rust spot and particle count is computed in `sims-12` from the
constants at the top of `sims.html`, copied from the lesson sheet ("The models' data"); nothing is typed twice. No answer is on the canvas
or in the DOM before its answer frame, and no prediction frame shows its outcome (slide 3 has no readouts, so slide 10's prediction about
mass stays open; slide 17's rust prediction stands on `modelA`, before `modelB`).

**Motion, reduced motion.** No live stage and no turning view in 1.2. Every start stage and every moving stage opens at rest on its own
frame and plays on the next press; `scratch-check.js` reaches each by PageDown from the stage before it with motion on and finds the same
picture at 150 ms, 1100 ms and 3 s after the press (`snack` `start` also by PageUp from the slide after it). A change of stage is one eased tween of
700 ms (measured 708 to 720 ms at step 02): what leaves fades over its first 45%, what arrives over its last 45%. The thirteen plays
(cosine ease from rest to rest; step 02's bench run; the overlap check at five moments of every stage change, 52 of 52, all 0):

| Play | Duration | Peak speed (gate 400 px/s) |
|---|---|---|
| snack start → hot | 2013 ms | 30 px/s |
| dishes bare1 → bare8, day1 → day4, day4 → day8 | 2018, 1818, 1818 ms | 24, 13, 12 px/s |
| dishes pA1 → pA4, pA4 → pA8 | 2017, 2018 ms | 157, 49 px/s |
| dishes pB1 → pB4, pB4 → pB8 | 1809, 2005 ms | 74, 66 px/s |
| look guess → dried | 2017 ms | 24 px/s |
| separate mix → magnet, pour → filter | 2217, 2017 ms | 272, 182 px/s |
| separate evap → evapDone, distill → distilled | 2017, 2518 ms | 36, 37 px/s |

A press during a play (at 40%) ends it at once at its end state (13 of 13). Under reduced motion each play shows its end state on the
first paint after the press (13 of 13), and Back replays a stage exactly. A change into a playing stage from any stage but its own start
is a plain 700 ms tween. The walk audit captures every frame at rest (193 of 193 in each theme at step 02: 15 frames waited past its
1100 ms floor, the longest 2.5 s at slide 16's frame 7, none at the 6 s ceiling).

**The hook** (`snack`, slide 2; an everyday change, no data, no caption). Two scenes on one panel: "In a hot car" (a dashboard ledge under
a sloped windshield, the sun outside the glass, a chocolate bar `--choc` with segment lines on its open foil wrapper) and "Over a
campfire" (a marshmallow `--mallow` on the tip of a stick that enters from the panel's right edge, three logs `--wood` and a flame
`--flame`, the marshmallow 23.5 px clear of the flame's tip). `hot` plays 2 s: the bar slumps into a flat puddle inside the wrapper's
outline, the marshmallow browns, then turns `--char`; `cool`: the chocolate set in its flat shape (no segment lines), the marshmallow
black, the flame out. The cards split what is seen ("The chocolate is flat, and the marshmallow is black.") from what one might think,
and the last card says "Some changes keep the same stuff, and some make new stuff."

**The dishes** (`dishes`, slides 3, 10, 11 and 17; the reading's two dishes, `SDAYS`, `dishes()` and `particles()`).
- The bench: a side view of two shallow glass dishes (`--glass`, an `--ink` edge) on a bench, "Dish A" and "Dish B" (36 px), the day
  label top left. Dish A's seawater (`--sea`, its `--ink` surface line) is 5.5 mm deep on day 1, 2.7 mm on day 4 (26.0 g), none on day 8,
  with a salt ring from day 4 and a white crust (`--salt`) on day 8. Dish B holds a gray nail (`--steel`: head, shank, point) on its
  floor under seawater topped up each day, the surface 2 mm above the nail's head; rust spots (`--rust`) 0, 6 and 22, loose flakes on
  day 8. `day1` to `day8` add the readouts "Mass in dish A" (`--warm` label line) with "50.0 g", "26.0 g", "1.8 g" and "Seen in dish B"
  (`--accent`) with "gray and shiny", "orange-brown spots", "flaky orange-brown coat" (`--ink`). `bare1` and `bare8` have no readouts.
  The caption on every bench stage: "Fictional classroom data. Seawater is about 3.5% salt by mass."
- The particle boxes (one size: content 577 × 309 px, the whole drawing 653 × 363, so two stand side by side with a 60 px gap on slide 17):
  `pA1` 3 water particles, 2 sodium and 2 chlorine spread among them; `pA4` one water particle risen above the box with an arrow and the
  chip "water leaves as a gas", the salt particles 40% of the way to their places; `pA8` no water, the 2 Na and 2 Cl packed 2 × 2 on the
  floor (a crystal). `pB1` 2 iron atoms touching on the floor, one oxygen pair above them and one beside them, one water particle; `pB4`
  the left iron atom lifted 80 px (96 pm) and joined to both atoms of the first pair; `pB8` both iron atoms lifted and joined to oxygen
  atoms, both pairs in the rust; the water particle joins nothing (29.2 px clear). Each box has its key row (the elements shown) and
  the particle caption.
- `modelA`: `pA1` and `pA8` side by side atom for atom ("Day 1", "Day 8"), each salt particle ringed on day 1 and the crystal on day 8 (5
  rings), the chip "the same salt particles";
  `modelB`: `pB1` and `pB8` side by side, the rust ringed (its atoms' hull grown by 8 px, the water outside it), the chip "iron and
  oxygen, joined". The lines under them: "So dried seawater gives back its salt." and "Rust is iron and oxygen joined. Drying cannot pull
  them apart."

**The boxes** (`boxes`, slides 6, 7 and 18; the reading's four samples, `SAMPLES`). 3D boxes in one fixed view (front face, depth edges,
back edges `--muted`), one layer of shaded atoms, content 504 × 389 px, a right column of 300 px for the readouts and the limit chips.
`copper` one pattern of 6 Cu atoms; `water` 5 water particles; `salt` one pattern of 6 atoms (Na and Cl alternating); `saltwater` 4 water
particles, 1 sodium and 1 chlorine (so slide 18's card says "This box shows only 6 particles."); `sand` a grain of 4 Si and 4 O with 2
water particles; `mixAB` 6 and 6 atoms of two unnamed kinds (`--atomA`, `--atomB` with an `--ink` ring; slide 7's check). The R stages
add "Kinds of particle" and "Same all through" (`--accent`) with 1 / yes, 1 / yes, 3 / yes, 2 / no. Slide 18's limit stages on
`saltwater` add rings and one chip each, kept as the next comes: `lSize` "drawn far too big", `lNumber` "far too few", `lColor` "the
colors are a code", `lMotion` "held still". The caption: "A particle model. Real particles are far smaller and far more numerous. The colors are a code." (the
two-kinds box: "The two colors are two kinds of atom.").

**The particle model** (plan section 4 and call 2; `facts.js` and the bench assert every rule on every placed stage).
- 3D boxes in one fixed view with one layer of atoms; a key row names the elements shown, because Unit 1 students do not read symbols.
- Disc sizes in the ratio of the reading's `RAD` (H 36, O 58, Si 66, Na 70, Cl 88, Fe 96, Cu 100 pm, all drawn smaller than true), with
  H at 60 px across: the deck's one scale. Water at 104.5°.
- Joined atoms touch; separate particles stand 16 px apart or more; atoms keep 12 px inside the box; no atom from nowhere.
- The counts were cut from the plan's (copper 12, water 7, salt water 9 particles, dish B 3 iron) to fit the room at H 60 px (report 01,
  P1; dish B to 2 iron atoms at 01a, so its water particle fits).
- An oxygen pair goes into the rust whole: no lone O atom is drawn, every rust oxygen comes from `pB1`'s pairs, the iron count never
  changes ("Atoms are rearranged; none are created or destroyed").
- The water particle in dish B joins nothing: it is there because the nail lies in seawater, and it stays outside the rust's ring.

**The rust box is not a formula** (the teacher's word). Dish B's box draws 2 iron atoms joined to 4 oxygen atoms to show joining; it is no
ratio. Real rust is a hydrated iron(III) oxide, near 2 iron to 3 oxygen, and holds water. The Unit 6 decks, which teach formulas, must
not cite the box as rust's formula.

**Look, separate, plan.**
- `look` (slide 8): two shallow glass dishes of clear liquid, "Dish 1" and "Dish 2", the same depth (8 mm), on a bench. `clear`: the tag
  "seen: clear and the same all through" (`--accent`); `guess` adds the chip "a guess: both are pure water" (`--e`); `dried` plays 2 s:
  both liquids fall to nothing, dish 1 leaves a white crust, the tags become "seen: white salt left" and "seen: nothing left", the guess
  goes. No caption names which dish held salt water before `dried`. Caption: "A drawing of a test. Nothing is tasted."
- `separate` (slides 15 and 16; the reading's separator, `SCENE`, `magnet()`, `burner()`): `mix` a big beaker with sand (60 px), iron
  filings on it and salt water, labeled with leaders; `magnet` plays 2.2 s: a red U-shaped magnet (N and S poles) dips through the open
  top to the filings and lifts them on its poles ("magnet: iron is magnetic"); `pour`: a funnel with its filter paper in a ring stand, its
  stem in a conical flask's neck, a small beaker beside it; `filter` plays 2 s: the beaker tilts at the funnel's rim, the flask fills by
  drops from the stem's tip, the sand stays on the paper ("on the paper: sand", "through the paper: salt water"); `evap`: a bowl on the
  gauze of a tripod over a burner (`--gas` flame, `--gas2` inner cone); `evapDone` plays 2 s ("stays: salt", "lost to the air: water");
  `distill`: a round-bottomed flask on the rig, the side arm and inner tube one glass tube, the condenser jacket with "cold water in" at
  its lower end and "water out" at its upper end, the stand and clamp, the second flask; `distilled` plays 2.5 s ("stays: salt",
  "collected: water"). Captions "A drawing of a lab setup." and "A diagram of distillation."
- `plan` (slide 19, one host: 6.6's keys audit reads one animation host on slide 19): a chain left to right on a bench line, the mixture's
  beaker then one method per step drawn by `separate`'s painters at a smaller scale, and labeled jars for the parts. I do (`MIX1`, "sand,
  salt and water"): filter, then distill (jars sand, water, salt); we do (`MIX2`, "iron filings, sand, salt and water"): magnet, filter,
  distill; you do: "sand, salt and water", the goal "only the salt", steps "? → ?", then filter → evaporate with "the water is lost".

**The drawings and their physical sense** (the bench's geometry assertions, all true on every stage): the magnet (`inside`,
`tipsAtFilings`, `restAbove`, `filingsOnPoles`, `sandStays`, `throughTop`, `noWall`); the filter (`paperInside`, `paperRimBelow`,
`stemInNeck`, `coneBelowRim`, `flaskOnBench`, `rodOnBench`, `footClear`, `beakerBeside`, `lipOverPaper`, `beakerAboveRim`,
`clearOfWall`); evaporation (`bowlOnGauze`, `gauzeOnTripod`, `feetOnBench`, `burnerOnBench`, `flameBetween`, `liquidInside`);
distillation (the same rig plus `bulbAtArm`, `armAboveLiquid`, `armJoinsNeck`, `tubeInJacket`, `inletLower` (cold water in at the
condenser's lower end), `bendAboveRim`, `tubeEndInMouth`, `clampOnJacket`, `rodOnBench`, `arrowsInGlass`); dish B's nail on its floor
under water 15.1 mm deep, its top 2 mm below the surface; the snack's puddle inside its wrapper and the marshmallow on the stick's tip;
every `plan` icon in its column, standing on the bench or held.

**The data and its sources** (`workshop/lessons/1-2.md`, "The models' data"; only these values are on the deck).
- 50.0 g of seawater at about 3.5% salt by mass leaves about 1.8 g of salt (1.75 g, recorded as 1.8 g; `SDAYS`, fictional classroom
  data, which the caption says); dish A 50.0 g, 26.0 g, 1.8 g on days 1, 4 and 8. Seawater: "about 3.5% of its mass is dissolved salts"
  (NOAA National Ocean Service, "Why is the ocean salty?"); the reading's item u12-r3: "about 96.5% water and 3.5% dissolved salts by
  mass" (slide 8's check).
- Iron melts at about 1538 °C (PubChem, Iron); water boils at 100 °C at sea level; salt "does not boil until about 1465 °C" (the
  reading's item u12-r10).
- "One drop of water has more than a billion trillion particles." (the reading; slide 18's `lNumber` card).
- The reading's `SAMPLES` (the boxes' readouts), `SORTS.prop` (slide 9's sort board: the six properties and their bins), `GLOSS` (the word
  cards' meanings and Spanish), `PART` and `MIX` (the separator's parts, mixtures and lines). The reading's sources: OpenStax Chemistry 2e
  1.2 and 1.3, NOAA, PubChem. `chem.js` recomputes every number on every slide from the reading (8.3's `NUM` pattern).

**The Unit 1 color code, as 1.2 extends it** (plan section 3; 1.1's code kept whole, `css-11`'s token lines copied into `css-12` byte for
byte). Roles get colors; values never do: a reading, a count or a mass is always `--ink`. 1.2 adds:
- mass: `--warm` (shared; `#835811` light, `#e6bd6c` dark), on the label line "Mass in dish A" and the legend's "mass (grams)";
- the atoms: the reading's `COL`, fixed in both themes in `css-12` (`--aO` `#ff3020`, `--aH` `#e8e8e8`, `--aNa` `#ab5cf2`, `--aCl`
  `#35c635`, `--aCu` `#c87533`, `--aFe` `#8a8f96`, `--aSi` `#d8b26a`), each a shaded sphere with its symbol (`#10201c` or white, whichever
  passes 3 : 1 on the fill and its highlight) and an edge mix(color, black, .5); never recolored for a theme;
- the liquid: `--sea` (the reading's water blue, pale in light `#cfe5f4`, deep in dark `#23506c`) for every liquid, with an `--ink`
  surface line; the other lesson tints are shapes only (`--glass`, `--salt`, `--rust`, `--steel`, `--sand`, `--filings`, `--paper`,
  `--gas`, `--gas2`, `--choc`, `--mallow`, `--char`, `--flame`, `--wood`, `--sun`; `--atomA`, `--atomB`, `--metal` are 1.1's).
- The legend (slide 5, frame 5; two columns): "observation (seen or measured)", "inference (a possible reason)", "independent variable
  (changed)", "dependent variable (measured)", "mass (grams)", and "atom (color and symbol = element)" with an O disc. `--iv` and `--dv`
  appear only in the legend in 1.2. `--ok` and `--bad` are check feedback only; no drawing uses them.
- The picked option (Predict now, `css-11`'s rule): filled solid `--accent` with `--slide` text, its letter badge inverted, the other
  options at 0.4, no ✓ or ✗; graded checks keep the shared style.

Contrast, measured on the final deck in both themes (step 02's contrast table, in the workshop branch's history; WCAG; text 4.5 : 1,
large bold text 3 : 1, shapes 3 : 1 or an outline that does). Light / dark; every pair passes.
- Role text on `--card`, `--card2`, `--slide`: `--accent` 8.20, 7.45, 8.04 / 7.85, 8.31, 8.91; `--e` 7.01, 6.37, 6.88 / 7.11, 7.53,
  8.08; `--warm` 6.23, 5.66, 6.11 / 8.82, 9.34, 10.01; `--iv` 5.58, 5.07, 5.47 / 8.76, 9.27, 9.94; `--dv` 6.79, 6.17, 6.66 / 7.48, 7.92,
  8.49; `--muted` 7.08, 6.43, 6.94 / 7.70, 8.16, 8.75. Every DOM text on every frame (2,168 text boxes): lowest 5.58 (light, the legend's
  "independent variable", bold) and 6.94 (light, regular, the footer).
- The canvas (the bench): labels, readouts and heads `--ink` on the panel 13.80 / 14.38; captions `--muted` 7.02 / 8.23; readout label
  lines `--accent` 8.13 / 8.38; `--e` 6.95 / 7.60; chips on their fills `--accent` 6.97 / 6.42, `--e` 5.98 / 5.90, `--ink` 11.52 / 10.16.
- The atom symbols on their discs (36 px bold, the same in both themes): O 4.57, H 13.76, Na 4.45, Cl 7.45, Cu 4.86, Fe 5.18, Si 8.43.
- Each disc on the panel (`#fefefe` light, `#16201e` dark), by its fill or its edge: O 10.13 / 4.52, H 4.63 / 13.61, Na 10.10 / 4.40, Cl
  7.31 / 7.37, Cu 9.54 / 4.80, Fe 9.13 / 5.12, Si 6.68 / 8.33 (in light the pale H, Cl and Si are carried by their edge; in dark every
  fill passes on its own). Every tint is carried by its fill or its `--ink` edge (13.80 / 14.38).
- The picked options (slide 6's check, a real click, then Predict now): the wrong pick's text 11.55 / 13.12, badge 5.99 / 8.14, feedback
  `--bad` 6.11 / 7.17; the right pick's text 11.60 / 12.19, badge 6.17 / 9.13, feedback `--ok` 6.17 / 8.60; Predict now's picked option
  `--slide` on `--accent` 8.04 / 8.91, its badge 8.04 / 8.91.
- Reported, not gated: the dimmed options (opacity 0.4, the shared `.check.done` rule and Predict now's unpicked options) read about 2.3 /
  3.4, as in 1.1.

**Answer letters.** Varied (plan call 15) and checked in the built deck by `data-ok`: period 1 B, C, A, C, B, A, C (slides 6 to 12),
period 2 A, B, C, A (slides 15 to 18); A 4 times, B 3, C 4, never twice in a row. Slide 12 has its own check (plan revision 3: "Burning
wood gives heat, light and ash. Which reason shows a chemical change?", C "Several clues agree, and new substances form."), beside the clue
table. Predict now B, C, A (Q1 "Clear seawater looks the same all the way through. Is it a pure substance?", Q2 "Seawater dries and
leaves white salt. Is the salt a new substance?", Q3 "Does a particle model show atoms at their real size and color?"), revisited on
slide 24 against `LESSON.ag`. `click` grades the 11 checks and the 3 Predict-now questions (54 assertions).

**Checks and words.**
- **The 35-word gate** (at most 35 words of prose per frame; no sentence over 14 words; rule cards, prompts and samples at FK grade 8 or
  less). The bank's items are cut on screen where needed; every cut is in `chem.js`'s `CUT` table (22 entries, each with its reason: the
  answer lines, the stems and options of call 8, the click lines split at 14 words); the full reasons stay in the click lines and notes.
- **Answer frames:** the stem steps back for the answer on slides 6, 8 to 12, 16 and 17 (all options stay, the wrong ones dimmed, the
  right one marked, the answer line under them); slides 7, 15 and 18 keep their stem. The notes say "The stem steps back for the answer."
  and, where the 35 words force it, "(the 35-word budget)", as 1.1 writes it (slide 9; the checkpoints' sample frames: "The question
  steps back for the sample (the 35-word budget).").
- **Side-column widths** (`css-12`): the column is 500 px (`n500`) so the boxes keep H at 60 px; a check and its answer take 712 px
  beside a drawing (slides 8, 10, 11, 15, 16), 580 px beside slide 6's box; slides 7 and 18 keep 500 (their box captions need the
  width); slide 12's column is 45% on its check frame (the table keeps 55). A lone check's stem stays 40 px (see the lone-card rule below).
- **Zoomed word banks** (step 01b, `css-12`): in the `.zflow` clone the label "Word bank:" takes its own row and the chips fill rows whose
  last row holds at least two chips (5 chips 3 + 2, 4 chips 2 + 2, 7 chips 2 + 2 + 3; slides 13, 14, 21, 23 and 24); slide 19's four
  chips and slide 22's five keep one row under the label.
- **Slide 5:** frame 0 shows targets 1.2.1 and 1.2.2, frame 1 1.2.3 and 1.2.4 ("Write each one in your notebook."), then twelve word
  cards in three groups of four (pure substance, element, compound, mixture; homogeneous mixture, heterogeneous mixture, physical property,
  chemical property; physical change, chemical change, distillation, model), each meaning cut from the glossary, its Spanish in `.es`;
  the other terms' Spanish is in slide 5's notes. Frame 5 is the legend.
- **Slide 25's review lines:** "Review: slides 6 to 8", "9 to 12", "15 and 16", "17 and 18", the same ranges as the blueprint.

**Zoom.** Every picture part, card, chip row, bin, table row and rail is a zoom unit: 813 zoomed states per theme (re-flow 435,
transform 378), min fill 63%, 24 Back tests, bare text 0 out of 435 re-flowed states; the matrix at steps 02 and 02a: 12 cells per
theme (projector 1920 × 1080, laptop 1366 × 768 and 1536 × 864, tablet 1024 × 768, each at device scale 1, 1.25 and 1.5), 3,000 zoomed
states and 1,452 re-flowed per theme, 0 fails and 0 warnings in light and in dark; bare text 0 out of 1,887 re-flowed states per theme.
`zoomchecks.js` adds the teacher's explicit checks. The zoomed-state probe (below) finds 2 states in each theme, the cover's controls.

**The drawings' zoom parts** (step 02a, review 02's finding C). The runtime clips a drawing's part at the unit's box plus a pad, with
rounded corners (`02-runtime.html`, lines 243 to 258: the unit's `pad` over the zoom, or 12 px when the unit sets none); `fitCrops` gives
each part a pad of 12 px or less, reaching at most to the nearest object outside it. The rule (the teacher's: "check by eye for zoom crops
that cut a drawing short"): the clip's edge never passes through a drawn object. Each object (vessels, stands and clamps, rods, tripods
and gauzes, burners, flasks, the condenser, the tilted pouring beaker, the magnet, the jars, the plan's arrows, tags, labels and their
leader lines) is whole inside the clip or wholly outside it. Only the bench line and its fill, the plan's ground line and a tube that joins
one part to the next (the distillation side arm) may cross the edge. Step 02a changed only these unit boxes in `sims.html`, each now the
old box joined with the box of the objects it holds, 2 px out (`xg`); no drawing, word, unit count, order or name changed, and the 193
frames at rest are pixel-identical to step 02's:
- slide 15, frames 0 to 3, unit 2 "the beaker": the leader lines and their labels (three on frames 0 and 1, two on the magnet frames 2
  and 3, which also hold the magnet and the tag "magnet: iron is magnetic", as the wider box reaches them);
- slide 15, frames 4 to 9, unit 2 "the funnel and flask": on frame 4 the stand's foot (the box 3 px wider on the left); on frames 5 to 9
  the tilted pouring beaker and, as the box then reaches them, the two tags;
- slide 16, frames 2 to 4, unit 4 "the tags": the dish, and as the dish stands on the gauze, the gauze, the tripod and the burner;
- slide 16, frames 5 to 7, units 2 "the flask on its burner" and 3 "the condenser and second flask": each holds the whole apparatus. The
  label "water out" starts 4.6 px left of the gauze's right end (x 304.4 against 309, host px), above it, so no clip edge parts the first
  flask's rig from the condenser's part; a part that held the tripod whole would cut the label, and the chain of objects runs on to the
  label "second flask";
- slide 19, every column of the plan (units "the mixture's beaker", "step 1" to "step 3"): the box reaches up to its drawing's top; the
  magnet's column (frame 6, unit 4) also holds the arrows in and out whole, as its label "iron filings" is wider than the column.
Each stage of `separate` and `plan` lists in `meta().facts.crop` the objects each part holds whole or keeps out (host px, strokes
included). `scratch-check.js` asserts them against the part's clip on the bench (30 parts on 15 stages; a failure names the object and
its px).

**The crop probe** `parts/lessons/1-2/cropprobe.js` with `cropprobe.py` (review 02's probe; `build.py` does not read them, they are no
marker parts). Run from `tools/slides-kit`: `DECK=<repo>/unit1/slides-1-2.html OUT=<folder> node parts/lessons/1-2/cropprobe.js light
520` (or `dark`), then `python3 parts/lessons/1-2/cropprobe.py <folder>`. It zooms every unit of every frame, screenshots each clipped
state with its clip, and counts ink in a 3 px band inside each clip edge (the corners skipped); it lists the states with ink at an edge
and writes marked thumbnails and montages of them (red: the ink; blue: the clip) to read by eye. About 9 minutes per theme (534 s light,
532 s dark). Deck 1.2: 813 zoomed states, 278 clipped; with ink at an edge 43 light and 42 dark at step 02, 35 light and 34 dark after
step 02a, every one the bench line (slides 15 and 16) or the plan's ground line (slide 19), a 3 to 4 px run at that line's height.

**Known limitations** (reviews 01, 01a and 01b and the teacher's word at the deck gate; the 1.1, 6.6, 6.5 and 4.1/4.2 limitations also
apply):
- 26 slides, the 1.1 and 6.1 to 6.6 shape, not the blueprint's old 19 (its numbers changed at step 02, below).
- The canvas carries no kind word (element, compound, mixture): the kinds are the slide's words and checks.
- The zoomed cover controls and the zoomed rail (below, for the kit's owner) are the same in deck 1.1.
- The dark theme (step 02): no lesson change was needed. The dark suite (matrix off) passed 16 of 17 audits; xcheck stopped because it
  reads the light walk's JSON, which a dark-only run does not write (as 1.1). The dark contact and zoom sheets, 12 dark frames enlarged and
  slide 6's wrong-then-right click were read by eye; the final suite and the contrast table cover both themes.
- Zoomed, a drawing's part may show the bench line and its fill (slides 15 and 16) or the plan's ground line (slide 19) running through
  the clip's edge; the crop probe finds nothing else at an edge. The distillation side arm crosses no edge now: both distillation parts
  (slide 16, frames 5 to 7) hold the whole apparatus, so pressing Blank on them shows nearly the same view twice (above, under Zoom).
  Where `fitCrops` sets a clip edge exactly on a neighbour's box, the canvas pixel that straddles the edge can show a faint speck of
  that neighbour, 1 to 3 screen px: the mixture beaker's lip at the left edge of slide 19's step 1 (frame 6), the magnet's top under the
  zoomed mixture name (19.6), the plan's arrow ends at the column edges (19.2 to 19.8), the leader ends left of the zoomed labels (15.0
  to 15.3). Every object's box stays inside or outside the clip; the crop probe finds none of these. A drawing's part that reaches the
  panel's edge also shows the panel's thin border line along that edge.

**For the kit's owner** (the teacher's word: no kit change in this workshop; nothing here was changed in the kit, `parts/shared` or
deck 1.1).
- **The zoomed cover controls.** At slide 1, frame 0, zoom unit 2 (the key row), the captions wrap to "one step / back" and "full /
  screen". The key row is markup each lesson copies in its own `gen_slides.py` (1.1, 1.2, 3.2, 6.1, 8.2, 8.4, 9.1 and others: `grep -rln
  "one step back" tools/slides-kit/parts/lessons/` lists 34 lessons' `gen_slides.py` and `slides.html`), not a shared part. A fix is a
  shared CSS rule for `.zflow .key span`, or an edit in every lesson.
- **The Think/Talk/Write rail.** Zoomed on slides 20 to 23, "Self-check" breaks at its hyphen into "Self- / check", and the other cells
  stretch to its height. The rail is 1.1's `rail()` markup, copied into 1.2; deck 1.1 looks the same.
- **Deck 1.1's 56 zoom findings.** In 1139 zoomed states: the same two cover lines, four banks with a lone chip, three rows of slide 25,
  and 47 other one-word last lines (rerun the zoom probe on deck 1.1 for the list).
- **The lone-card rule.** `.acc>.lone>p:not(.tag):not(.big):not(.bank){font-size:48px}` in `parts/shared/01-head.html`, line 145, with
  its runtime note in `02-runtime.html`, line 16 ("a lone card gets .lone (48 px)"). It sets a check that stands alone in a side column
  to 48 px and drops it only after an overflow on entering the frame, never after a click. 1.2 sets its lone side-check stem back to 40 px
  in lesson CSS (`:is(.sidecol,.s09c,.s12c).acc>.card.lone.check>p.q{font-size:40px}`). A kit change (no `.lone` on `.check`) would let
  every lesson drop that override.
- **The zoom probe.** `parts/lessons/1-2/zoomprobe.js` (review 01a's probe; `build.py` does not read it, it is no marker part). Run it
  from `tools/slides-kit`: `DECK=<repo>/unit1/slides-1-2.html OUT=<folder> node parts/lessons/1-2/zoomprobe.js light 480` (and `dark`).
  In every zoomed state (Blank key `.`, every unit of every frame) it checks the re-flowed clone in `.zflow` for a word bank whose last
  chip row holds one chip alone and for a wrapped text block whose last line is one word. The zoom audit checks neither. Step 02: deck
  1.2 813 zoomed states and 2 findings (the cover's key row) in light and in dark, about 8 minutes each (479 s); deck 1.1 light 1139
  states and 56 findings in about 11 minutes (643 s).
- **The crop probe.** `parts/lessons/1-2/cropprobe.js` with `cropprobe.py` (above, under Zoom) checks what neither the zoom audit nor
  the zoom probe checks: ink at the edge of a zoomed part's clip, where the clip may cut a drawing. It reads only the runtime's zoom (the
  `.zoomed` unit's `clip-path`), so it runs on any deck unchanged; a kit audit could take it over. Deck 1.1, once, light, not triaged:
  1139 zoomed states, 619 clipped, 219 with ink at an edge, in about 13 minutes (752 s).

**For the next work** (Lesson 1.3 and the rest of Unit 1).
- Slide 26's line: "Next: Lesson 1.3 measures matter in SI units. It converts between them."; the three mission cards Classify matter (5
  cases), Physical or chemical (5 cases) and Separation lab (choose and order the methods), listed in the notes.
- Reuse (copy; lessons never import each other): the six-entry legend and the token block of `css-12` (1.3 to 1.6 add their own
  quantities from 1.1's reserved list: volume `--ink` with an outlined vessel, a conversion factor `--muted`, a cancelled unit struck with
  a 3 px `--bad` line); the particle boxes and their painter (`sims.html`, "the particle painter", with `RAD`'s scale and the key row);
  the bench method (`gen_scratch.py` and `scratch-check.js`: one scratch slide per stage in the deck's own room, the overlap check at
  five moments of every stage change, opening at rest); the zoomed-bank CSS of 01b; the lab painters (glassware, the stand, the burner
  rig) wherever a later deck draws apparatus.
- The misconceptions (blueprint, section `l12`): 1 (seawater is pure because it looks the same) is Predict now Q1, slide 8 and
  checkpoint 1; 2 (the salt left is a new substance) is Predict now Q2 and slides 10 and 17; 3 (bubbles always mean a chemical change) is
  slide 12 and checkpoint 2; 4 (a particle model shows real size and color) is Predict now Q3, slide 18 and checkpoint 3. Later Unit 1
  decks pick them up where their readings do: mass and volume as physical properties measured without making a new substance (1.3 to
  1.5); density as a physical property that helps identify a substance, with 1.5's own misconception "a density close to a reference value
  identifies the substance"; and "a model leaves things out" wherever a drawing stands for particles.

**Blueprint form** (`unit1/blueprint.html`, registry `blueprint.form` `"unit6"`, as 1.1: the deck line reads "Checkpoint" singular).
Only numbers change, ten edits on ten lines (step 02 item 2; `git diff --numstat` 10 10):
in section `package`, "Teacher deck of 19 to 21 slides (26 in Lessons 1.1 and 1.2)."; in section `l12`, the four Slides cells of the
objectives table (1.2.1 "6 to 8", 1.2.2 "9 to 12", 1.2.3 "15, 16", 1.2.4 "17, 18"; the wording stays) and the deck line "Deck: 26 slides.
Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."; in section `matrix`, the three cells' 1.2 parts
(C.1(F) "Deck 1.2, slides 6 to 8; Deck 1.5, slides 8, 9", C.1(G) light "Deck 1.2, slides 9 to 12, 15, 16", C.2(A) light "Deck 1.2,
slides 17, 18"); in section `assess`, "(slide 4 in decks 1.1 and 1.2)". The registry's `teks_rows` is `{"C.1(F)": ["1.2.1"], "C.1(G)":
["1.2.2", "1.2.3"], "C.2(A)": ["1.2.4"]}`, `section` `"l12"`, `next` `"l13"` (xcheck slices section `l12` up to the id `l13`); xcheck
passes 100 of 100 for 1.2 and still 120 of 120 for 1.1 (lines 109 and 401 are shared). The dry run for `l12` is the README's 1.2
example. The 1.3 workshop adds its own registry entry with the same form (`"unit6"`, section `l13`, `next` `"l14"`).
