# Unit 9 deck 9.1: handoff

**State at the final step (brief 02), 25 December 2026:** accepted by the teacher at the gate with no change to the deck: md5
`80317d1e0548f3727112bd9c0925118a`, 320,663 bytes (after fix rounds 01a and 01b). Final suite `suite.py 9 1 --theme both
--matrix --strict-gaps --small-screens-warn`: **23 of 23 pass** (walk at rest 197 of 197 in each theme, 0 at the 6 s ceiling; zoom 780
states a theme, bare text measured in 2,200 re-flowed states, 0 out; layout overlap 0 in both themes; xcheck 127 of 127; chem 160 in
each theme); the zoom matrix 12 cells × 214 = 2,568 states a theme, 0 fails, 0 gap warnings, so no small-screen finding to waive.
The 29 other registered decks rebuild byte-identical (`workshop/artifacts/02/`).

**Deck.** `unit9/slides-9-1.html`, Lesson 9.1 What makes an acid or a base (TEKS C.12(B)); its lesson text is `unit9/lesson-9-1.html`
(there is no reading file). 26 slides, 197 frames, 11 checks (slides 6 to 12 and 15 to 18; letters 6 C, 7 A, 8 B, 9 A, 10 C, 11 B,
12 A, 15 C, 16 B, 17 A, 18 C; slide 10's check is the deck's own, `data-item="deck"`, the other ten carry their bank ids u91-r1 to
u91-r11 without u91-r8 and u91-r12) and 3 Predict-now questions on slide 4 (B, C, A; revisited on slide 24). Period 1 = slides 1 to 13
(46.25 min), period 2 = 14 to 26 (46.25 min); per-slide minutes in `parts/lessons/9-1/budget.json` (period 1: 0.5, 2.25, 3.5, 2, 2.5,
5.25, 4.5, 5.25, 4.25, 3.75, 4.5, 5, 3; period 2: 2.5, 4.5, 5, 5, 4.25, 7.25, 1, 3.25, 3.25, 3.25, 5.5, 1, 0.5); `gen_slides.py` asserts
both sums. Frames per slide: 1, 6, 8, 3, 5, 11, 9, 11, 9, 9, 9, 11, 6, 5, 10, 10, 12, 10, 13, 6, 6, 6, 6, 9, 5, 1.
Built by `python3 build.py 9 1` from `parts/shared/` and `parts/lessons/9-1/` (markers `01-head-91`, `css-91`, `02-runtime`,
`02b-shared`, `sims-91`, `slides-91`); `gen_slides.py` writes `slides.html` and `budget.json` (run it first when a slide changes).
Audited by `python3 suite.py 9 1 --theme both --matrix --strict-gaps --small-screens-warn` (the final run; a dark-only run fails
xcheck, which reads `walk-light.json`, as for every deck). 9.1 is the first
rebuilt Unit 9 deck: 9.2 to 9.5 start from this file, from its color code (below) and from its cross-check form.

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question | |
| 2 | hook: a playground pass and a pass back (no chemistry) | `catch` |
| 3 | launch: the white cloud in a fume hood (teacher demonstration); prediction (60 s); the driving question | `cloud` |
| 4 | Predict now: three questions (the page's ag2, ag3, ag5), answered on slide 24 | |
| 5 | targets (two cards, period 1 then period 2), the word cards with Spanish, the Unit 9 legend | |
| 6 | tests: litmus both ways, zinc, a carbonate; the safety card; check u91-r1 | `tests` |
| 7 | both kinds conduct: the tester in acid, base and sugar water, then the ions; check u91-r10 | `lamp` |
| 8 | Arrhenius: HCl in water, NaOH apart; the rule card; check u91-r2 | `pass` (`hcl`, `naoh`) |
| 9 | counting OH⁻: Ba(OH)₂ gives two; the rule card; check u91-r3 | `pass` (`ba`) |
| 10 | what Arrhenius cannot explain: the substance table (cells revealed by press), NH₃'s OH⁻; deck check | |
| 11 | Brønsted-Lowry: HCl and NH₃ with no water; the rule card; check u91-r4 | `pass` (`gas`) |
| 12 | ammonia in water, and back (⇌); check u91-r11 | `pass` (`nh3w`) |
| 13 | period 1's one picture (`gas/sum`), the review table, the write card (90 s) | `pass` (`gas/sum`) |
| 14 | warm-up (90 s) | |
| 15 | follow the H⁺: HF and water, the rule card and Watch beside, then the roles; check u91-r5 | `pass` (`hf/start`, `hf/roles`) |
| 16 | conjugate pairs: the pass, the pairs, passed back; the rule card; check u91-r7 | `pass` (`hf`) |
| 17 | writing conjugates: the page's table (cells revealed by press), the rule card; check u91-r6 | |
| 18 | water plays both parts (amphiprotic); the chip "About 2 in every billion …"; check u91-r9 | `pass` (`ww`) |
| 19 | I do (HCO₃⁻ + OH⁻), we do (CH₃NH₂ + H₂O), you do (4 min, three items) | `pass` (`hco3`, `mea`) |
| 20 to 26 | routine, three checkpoints (30, 60, 90 s each), predictions and exit ticket (3 min), rating, next (missions) | |

Objectives (footers "Reading §9.1.k"; the rate slide's review lines): 9.1.1 slides 6, 7; 9.1.2 slides 8 to 10; 9.1.3 slides 11, 12,
15; 9.1.4 slides 16 to 18. Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
The registry's `keys_cfg` for 9.1: the crossroads slide is 19 (`s19-sim`, the I-do card `s19-i` at frame 3), the timer slide 14, the
blank-screen slide 3, notes on slide 7; `extras_cfg` opens `#6.2` (slide 6, frame 2: the tests drawing at rest) and reveals `s06-p2`.

## Animations (`parts/lessons/9-1/sims.html`)

Five animations, 44 stages, no live stage; every move is a scripted tween. The deck places all 44 (`chem.js`: every stage placed).
Host sizes: slides 6 to 18 use the full-width band layout (`b11`, host 1472 × 687 px); slide 2 is 1472 × 489, slide 3 1472 × 435,
slide 13's picture 1472 × 412, slide 19's left column 835 × 599. Scale in the pass scenes: 6.1's `K3` (0.968 px per pm; a hydrogen 60
px across, O 128, N 137, C 147, F 110, Cl 197, Na 321, Ba 416 px), one scale on every slide; the equation size is the largest of 56,
52, 48, 46, 44 px (then 42, 40) that fits the room on one line (56 on slides 8, 11, 12, 13, 16, 18 and on 15 after the side room; 46 on slide 9; 44
for `hf/start` beside the side column; 52 and 48 on slide 19).

| Animation | Stages (move, ms) | What it shows | Slides |
|---|---|---|---|
| `catch` (3) | still, pass (1600), back (1600) | two figures 700 px apart, the ball (80 px, `--e`); tags "has the ball", "gave the ball"/"took the ball", "took it back"/"gave it back"; no caption | 2 |
| `cloud` (4) | bottles, gases (2000), cloud (1500), solid (1500) | a fume hood, the two open bottles (concentrated hydrochloric acid, concentrated ammonia solution), the gases as dashed wisps, the white cloud where they meet, the white solid on the floor; caption "A teacher demonstration in a fume hood only." | 3 |
| `tests` (5) | two, blue (1200), red (1200), zinc (1200), carb (1200) | two beakers, solution 1 and 2; a blue strip turns red in 1 ("acidic"), a red strip turns blue in 2 ("basic"), zinc bubbles ("hydrogen gas"), a carbonate chip in a fresh beaker ("carbon dioxide gas"); the strips hang ready from `two`; caption "A drawing of a lab test. The teacher prepares every solution." | 6 |
| `lamp` (4) | acid, base (2000), sugar (2000), ions (900) | the conductivity tester over three beakers; the bulb's state above it ("bulb lights", "bulb stays dark"); `ions`: three 300 px close-ups (H₃O⁺ and Cl⁻; Na⁺ and OH⁻, 124 px ions side by side, each charge badge touching its own ion from above; whole sugar molecules); caption "A drawing of a conductivity tester." until `ions`, then "A drawing. Ions carry the current; whole molecules do not." | 7 |
| `pass` (28) | hcl: start, pass (2000), ions (800) | HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq); products "hydronium ion", "chloride ion" | 8 |
| | naoh: crystal, apart (1500) | NaOH(s) → Na⁺(aq) + OH⁻(aq); a 2 × 2 cluster, then the ions apart on a `--water` panel | 8 |
| | ba: start, apart (1500) | Ba(OH)₂(s) → Ba²⁺(aq) + 2OH⁻(aq); one unit, then Ba²⁺ and two OH⁻ on `--water`, "2 OH⁻" (`--an`) | 9 |
| | gas: start, pass (2000), ions (800), solid (2000), sum | HCl(g) + NH₃(g) → NH₄Cl(s); "ammonium ion", "chloride ion"; `solid`: a 2 × 3 block, "ammonium chloride, a white solid"; `sum` (slide 13): "acid: gives H⁺", "base: takes H⁺" and the dashed arrow | 11, 13 |
| | nh3w: start, pass (2000), ions (800), back (2000) | NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq) on `--water`; `back` returns the H⁺ | 12 |
| | hf: start, roles (700), pass (2000), pairs (700), back (2000) | HF(aq) + H₂O(l) ⇌ H₃O⁺(aq) + F⁻(aq); `roles`: "acid"/"base" with the step marks "one H fewer, charge 0 → 1−", "one H more, charge 0 → 1+" on the role row; `pairs`: "conjugate base", "conjugate acid", two brackets; `back`: the reverse step's roles | 15, 16 |
| | ww: start, pass (2000), ions (800) | H₂O(l) + H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq); `ions`: the chip "About 2 in every billion are ionized at 25 °C." | 18 |
| | hco3: start, pass (2000) | HCO₃⁻(aq) + OH⁻(aq) → CO₃²⁻(aq) + H₂O(l); "carbonate ion", "water molecule" with conjugate tags and brackets | 19 |
| | mea: start, pass (2000) | CH₃NH₂(aq) + H₂O(l) ⇌ CH₃NH₃⁺(aq) + OH⁻(aq); conjugate tags and brackets | 19 |

Every particle scene carries the caption "A model of single particles. Atom colors show the element, not acid or base." in its band
(slide 15's side room carries it in the side column). Role tags show only on `hf/roles`, `gas/sum`, `hf/back` and the I-do pictures;
conjugate tags and brackets only on `hf/pairs`, `hco3/pass` and `mea/pass`.

**Motion.** A stage that moves opens at rest on its own frame and plays on the next press; a press during a move lets it finish, rests
0.3 s, then plays on; a scene change, a slide's first frame, Back and reduced motion draw the end state at once. Every move rests for its
first 6% (under 1 px at 150 ms), then eases: the flights (pass, back) and the `solid` and `apart` moves cruise (a smootherstep rise over
25% of the time, steady, a smootherstep fall: peak 1.33 times the mean), every other move a quintic smootherstep. Particle spacing is
searched so that each glide's estimated peak is 390 px/s or less (the bench measures every sphere at 400 px/s or less on any 1/60 s;
the estimate runs up to 3% under the measure on a curved path, so 396 was too close: fix round 01a); its path lifts just enough to clear every sphere it is not bonded to by 8
px. Donor and acceptor turn as rigid bodies to the product shapes; NH₃/NH₄⁺, CH₃NH₂/CH₃NH₃⁺ and HCO₃⁻/CO₃²⁻ hold fixed turns (`TURN`,
found by an orientation search so no hydrogen hides behind its N, C or O). In `ions` the products drift apart (the left one 120 px).
Tags leave in the first 15% and arrive in the last 15% of a move; labels vanish by 2% and return after 98%; badges ride with their
particle (pass) or reappear at the end (ionic, solid).

**The copied 6.1 block and what changed.** From `parts/lessons/6-1/sims.html`: the sphere block (covalent radii, Cordero 2008, times
`K3`; the fixed three-quarter view, yaw −10°, pitch 14°, no perspective), the regroup controller, the equation painter (formula runs
with true subscripts and raised charges, state symbols `--muted`), the badge placer and the exact decimals (BigInt fractions). From
`parts/lessons/7-1/sims.html`: room, panel, the dry render and the crop rule. Changed for 9.1: keyed scenes (a press plays key segment
by key segment), the cruise ease and the 6% still start, the speed-capped spacing search, the lift search, rigid-body turns with
`TURN`, the equation size search, `--water` panels behind the aqueous `pass`/`back` scenes and `naoh`/`ba` `apart` (tags sit 36 px
below the panel), tag rows 52 px apart, the role row that carries the step mark (`hf/roles`), the side room (`hf/start` beside slide
15's rule card and Watch steps). Lessons never import each other.

**Data.** `facts.js` re-derives from `unit9/lesson-9-1.html` (window.LIVE, the model U2.protonPass, we4 to we9) the species, hydrogen
counts, charges, the roles by the page's rule ("one H fewer, and a charge one lower, gave the proton"), the conjugates, the captions
and the chip; `scratch-check.js` and `chem.js` hold every stage against it. Atoms balance and charges balance in every pass.

## The Unit 9 color code (set by 9.1; plan section 3)

Roles, not elements, carry the code; a word always carries the role too (a tag under every particle), so color is never the only cue.

| Token | Light | Dark | Marks |
|---|---|---|---|
| `--cat` (shared) | `#c0391b` | `#ff8a6c` | acid: the tags "acid", "conjugate acid", the word "acidic", the acid's bracket end mark, the "Acid" and "Conjugate acid" heads of slide 17's table, the close-ups' H₃O⁺ ring |
| `--an` (shared) | `#2b55b8` | `#8fb3ff` | base: "base", "conjugate base", "basic", OH⁻ tags, its bracket end mark, the "Base" and "Conjugate base" heads, the OH⁻ ring |
| `--e` | `#7a2fc0` (shared) | `#cc99ff` (`css-91` override, 6.1's and 7.1's) | the H⁺ on the move: its 6 px ring, its "H⁺" tag in flight, the dashed transfer arrow, the step marks; the hook's ball |
| `--water` (lesson) | `#dbe7ec` | `#27414a` | water and solutions (7.1's lesson token): beakers, the aqueous panels |
| `--metal` (shared) | `#68707a` | `#aab2ad` | neither acid nor base: Na⁺, Ba²⁺, whole sugar molecules |
| CPK | H `#f2f4f3`, O `#e5484d`, N `#3d6fd6`, Cl `#2fb35a`, C `#5b6470`, F `#7fe04f` | same | atoms, the symbol on every sphere (the page's five colors; F from the course's CPK table) |
| `--ink` on `--card2` | | | charge badges ("+", "−", "2+", "2−", 3 px `--ink` ring); formulas and equations `--ink`; state symbols, captions, "pair" `--muted` |

**The legend (slide 5), four entries:** "acid (gives H⁺)" (a `--cat` pill), "base (takes H⁺)" (an `--an` pill), "H⁺ on the move" (an
H sphere in its `--e` ring), "atom (color = which element)" (H, O, N and Cl spheres).

**The caption rule:** every particle scene carries one line, "A model of single particles. Atom colors show the element, not acid or
base." (in the band, or slide 15's side column); the drawings carry their own ("A teacher demonstration in a fume hood only.", "A
drawing of a lab test. The teacher prepares every solution.", "A drawing of a conductivity tester." then "A drawing. Ions carry the current; whole molecules do
not."); the hook has none.

**Measured contrast** (WCAG ratios, `scratch-check.js`, both themes):

| Pair | Light | Dark |
|---|---|---|
| labels and formulas `--ink` on the panel | 13.80 | 14.38 |
| "acid", "conjugate acid", "acidic" `--cat` on the panel | 5.42 | 7.23 |
| "base", "conjugate base", "basic" `--an` on the panel | 6.73 | 7.99 |
| step marks, "H⁺" tag `--e` on the panel | 6.95 | 7.60 |
| "H⁺" tag, ring and arrow `--e` on `--water` | 5.56 | 4.93 |
| OH⁻ tags `--an` on `--water` | 5.38 | 5.18 |
| ion tags `--ink` on `--water` | 11.04 | 9.33 |
| labels and "pair" `--muted` on the panel | 7.02 | 8.23 |
| badges and the chip `--ink` on `--card2` | 12.65 | 14.25 |
| close-up labels `--ink` on `--card` / on `--metal` | 13.92 / 5.02 | 13.46 / 7.77 |
| close-ups' rings `--cat` and `--an` on `--card` | 5.47 | 6.77 |

Slide text (the DOM), every text token on every background the deck uses (`workshop/artifacts/02/contrast.txt`):

| Token | on --slide, --card, --card2 (light) | on --water (light) | on --slide, --card, --card2 (dark) | on --water (dark) |
|---|---|---|---|---|
| `--ink` | 13.65, 13.92, 12.65 | 11.04 | 15.28, 13.46, 14.25 | 9.33 |
| `--muted` | 6.94, 7.08, 6.43 | 5.61 | 8.75, 7.70, 8.16 | 5.34 |
| `--cat` | 5.36, 5.47, 4.97 | 4.33 | 7.68, 6.77, 7.17 | 4.69 |
| `--an` | 6.66, 6.79, 6.17 | 5.38 | 8.49, 7.48, 7.92 | 5.18 |
| `--e` | 6.88, 7.01, 6.37 | 5.56 | 8.08, 7.11, 7.53 | 4.93 |
| `--accent` | 8.04, 8.20, 7.45 | 6.50 | 8.91, 7.85, 8.31 | 5.44 |
| `--ok`, `--bad` | 5.55 to 6.17 | 4.90, 4.84 | 7.17 to 9.77 | 5.96, 4.97 |

`--cat` on light `--water` measures 4.33, under 4.5: no `--cat` text sits on water (the tags hang 36 px below the panel). Fills are
reported, not gated (light: `--water` 1.25, `--metal` 4.97, H 1.10, Cl 2.70, F 1.64 on the panel; every sphere has a 2 px `--ink`
edge and its symbol).

**For 9.2 to 9.5** (plan section 3; to be confirmed by those decks): the pH scale runs `--cat` at pH 0 through a neutral at 7 to `--an`
at 14, numbers `--ink`; a strong acid's ions and a weak acid's whole molecules keep the particle code (whole molecules `--metal`);
spectator ions `--metal` with their charge badges; the H⁺ on the move stays `--e`; graded checks keep the shared green and red; the
Predict-now picked option is 7.1's.

## The cross-check form "unit9"

`audits/xcheck-unit9.js`, chosen by the registry's `blueprint.script` (README "Cross-check forms"); `suite.py` runs it in place of
`audits/xcheck.js` for 9.1 and for no other deck. The Unit 9 blueprint prints no deck line and no slide numbers, so the form asserts
what it prints: the objectives table of section `l91` (TEKS C.12(B), Reading "§9.1.k"), the lesson-map row "9.1", the matrix rows,
the Checks table (every deck check card's `data-item` is a row whose objective the slide's footer reaches; "deck" for the deck's own
check), the Vocabulary table (every word card's term and Spanish word for word), coverage, the routine order, the check count (11)
and the period split ([1, 13], [14, 26]) against the registry, the rate slide's review lines, the 77 registry `mentions` and the
footer cues (copied from `xcheck.js`'s shared part). Dry run: README's 9.1 example. 9.2 to 9.5 register `"form": "unit9"` and
`"script": "audits/xcheck-unit9.js"` with their own section, next, objectives and teks_rows.

**The teacher's decisions of 2026-12-25 (the gate of step 01):** the deck is accepted as it is; the Unit 9 blueprint stays without
deck lines (and its periods cell stays "Not stated"), so the cross-check stays form "unit9" in `audits/xcheck-unit9.js`. Decks 9.2
to 9.5 use the same form unless the teacher adds deck lines to the blueprint; then a form that reads them (as "unit6") replaces it.

## The bench

`python3 build.py 9 1 --scratch --out <scratchpad>/scratch91.html` runs `gen_scratch.py` (44 slides, one per stage, each in every room
the deck gives it: the band `b11`, slide 13's picture, slide 15's side room, slide 19's column) and builds the bench. Its checks:
`DECK=<scratch deck> OUT=<folder> node parts/lessons/9-1/scratch-check.js` (534 assertions: sizes, margins, zoom sub-units, meta
against `facts.js`, contrast, the reduced-motion pictures, and with motion on under a paused clock every move at rest 150 ms after
the press, moved by 1.1 s, at rest by its duration plus 0.3 s, the least sphere gap on every paint, the H⁺'s clearance and peak
speed), then `python3 suite.py 9 1 --deck <scratch deck> --only walk,back,fonts,layout,zoom` (the scratch build sets EMPTY_MAX=1).

## Known limitations

- No live stage: every model is a fixed three-quarter view; 3D shows only the shapes of H₃O⁺, NH₃, NH₄⁺ and the others at one turn.
- Particle scenes show one pair of particles; the notes say a solution holds enormous numbers and the shapes are a sketch.
- Ions are drawn the size of their atoms (6.1's convention), said in the notes.
- `hf/start` is drawn smaller (equation 44 px) beside slide 15's side column; the next frame returns it to the full band.
- Tags and labels fade during moves, so a frame caught mid-move shows the spheres without words for a moment.
- The drawings (cloud, tests, lamp) carry no numbers; the page's 39.1 mS/cm is not drawn.

## For 9.2 to 9.5

Reuse: the `pass` scene engine (species table with CCCBDB geometries, `TURN`, the role rule, the equation size search, the water
panel, the speed cap), the `lamp` drawing (strong and weak electrolytes), the color code and legend above, the caption rule, the
cross-check form "unit9", `facts.js`'s pattern (every number and word re-derived from the lesson page), `chem.js` and `zoomchecks.js`.

**Lesson 9.4, case m-3:** its feedback reads "Both are 0.050 M." on this branch (`unit9/lesson-9-4.html`, fixed in 4ba678e), but the
mockup source `origin/staging/unit-9` (read by `mockups/ui2/build.sh 9`) still reads "Both are 0.010 M."
(`_staging/unit-9/src/lessons/94/missions.js`). This workshop did not push that branch (the teacher's word), so whoever next
updates it carries the fix. Deck 9.4 must read its numbers from `unit9/lesson-9-4.html`.
Copy, do not import: each lesson's `sims.html` stands alone.

Lessons of the first full run (fixed before the gate): the readability audit counts each piece of a formula cut by a subscript or a
charge as a word (H₃O⁺ is two words, NH₃(aq) two), so a check card with an equation in its stem passes 35 visible words fast: keep
state symbols out of check stems and options short, and let the stem step back on the answer frame. A word bank's words are
`<span class="term">` (8.3's markup), so the bank is not read as one long sentence. A zoomed text unit must fill 60% of the screen at
most x2.2: a caption or a card of two or three words fails (slide 7's first caption and slide 13's thread got a longer line). A table
whose cells stack (`display:block`) needs a cell max width (1420 px on slide 19, in the 1600 px slide) so a long row still zooms inside the 60 px margins.

Lessons of review 01 (fix round 01a):
- **A canvas equation must fit its canvas, and its panel.** The pass scenes cache each scene's layout (`passScene`); a layout measured
  before the web font has loaded keeps the fallback font's widths (wider spaces), so the equation drawn later was wider than its room
  and cut at both edges (slide 15's side room, opened by hash or after a fast walk). The cache key now holds the font's metrics
  (`fontKey`), so a scene is laid out again once DM Sans has loaded; the size list ends at 42 and 40 px for a room where 44 does not fit
  (letters 40 px, subscripts, charges and state symbols 36). `chem.js` asserts every drawn equation 8 px or more inside its panel on
  every placed frame, with its drawn width equal to a fresh measure (narrowest 17 px, slide 8). The layout audit does not see canvas
  text cut by a panel that is narrower than its canvas: check it in the lesson's own audit.
- **Text wrap and superscripts.** `.slide{text-wrap-style:pretty}` and `balance` for captions, cap rows, rule cards and check stems
  (8.2's rule) leave no one-word last line. A wrapping block that holds a superscript or a subscript keeps 1.3 lines
  (`#stage .slide …:has(sup)`, above the slides' own line heights; one-line table cells and the exit ticket's one-line starters keep
  theirs, and a word bank is excluded so its chips do not grow); a word-bank chip that holds a superscript raises it .3em and has 9 px
  above it, 7 px below a subscript. Check with the review's DOM scan (`workshop/artifacts/01-review/textscan.js`): 0 hits.
- **A scene drawn in a box must fit inside the box, not only the room** (review 01a, R6, fix round 01b): the water box is drawn 4 px inside
  the room with a 3 px border, so `roomFits` now also asks every sphere of every frame drawn in water, and of every move into one, the H's
  path included, to stand 8 px or more inside the box's inner edge (`boxMargin`); a column in water keeps 15 px from the room's side,
  the particles stand 8 px above the box's floor, and Ba²⁺ stands on it. `chem.js` asserts it on every placed frame (narrowest 9.5 px).

## The teacher's screen rule

A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen.
