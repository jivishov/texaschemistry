# Unit 9 deck 9.2: handoff

**State at the final step (brief 02), 2 January 2027:** accepted by the teacher at the gate with no change to the deck: md5
`e152c9434d4b2a4bbfcbed21643897fe`, 330,270 bytes (after fix round 01a). Final suite `suite.py 9 2 --theme both --matrix
--strict-gaps --small-screens-warn`: **23 of 23 pass** (walk at rest 175 of 175 in each theme, 0 at the 6 s ceiling; zoom 631 states a
theme, bare text measured in 2,276 re-flowed states, 0 out; layout overlap 0 in both themes; xcheck 121 of 121; chem 141, and 141 run
alone in the dark theme); the zoom matrix 12 cells × 219 = 2,628 states a theme, 0 fails, 0 gap warnings, so no small-screen finding to
waive ("Final suites", below). The 37 other registered decks rebuild byte-identical (`workshop/artifacts/02/`).

**State at step 01 (brief 01), 26 December 2026:** built and audited in the light theme with the zoom matrix off, as brief 01 asks
(the dark theme and the matrix are step 02's). Deck md5 and size, the suite summary and the 35 other decks' md5s are in
`workshop/reports/01-deck-9-2.md`.

**State at fix round 01a (brief 01a, review 01):** six fixes, each below in its place: every charge badge touches its own ion ("The
badges"); slide 18 asks u92-r11 before its rule card; the strike line across the old label is drawn in the label's own ink #3b2f1a;
slide 12's last card reads "An acid has one acidic H for each negative charge on its anion."; slide 7.3's two zoom parts are fixed
clips ("Zoom: the fixed clips of slide 7.3"); every stroke is measured in both themes ("The stroke table"), which brought three small
color changes (the pointer ring on the brown bottle, a casing on the acidic-H ring, a lighter carbon and nitrogen in the dark theme).
Frames, words (but the card), minutes, timers, unit counts, unit order and unit names are as at step 01. The new deck's md5 and the
suite lines are in `workshop/reports/01a-fix-9-2.md`.

**Deck.** `unit9/slides-9-2.html`, Lesson 9.2 Naming acids and bases (TEKS C.12(A)); its lesson text is `unit9/lesson-9-2.html` (there
is no reading file). 26 slides, 175 frames, 11 checks (slides 6 to 12 and 15 to 18; letters 6 B, 7 A, 8 C, 9 B, 10 A, 11 C, 12 B, 15 A,
16 C, 17 B, 18 A; each card carries its bank id, `u92-r1`, `r10`, `r2`, `r3`, `r4`, `r12`, `r5`, `r6`, `r8`, `r9`, `r11`; `u92-r7` is
the you-do's second item) and 3 Predict-now questions on slide 4 (the page's ag1, ag3, ag5; answers C, A, B, revisited on slide 24).
Period 1 = slides 1 to 13 (45.25 min), period 2 = 14 to 26 (46.5 min); per-slide minutes in `parts/lessons/9-2/budget.json`
(period 1: 0.5, 2.25, 3.5, 2, 2.5, 5, 4, 3.75, 4.75, 5, 4.75, 4.25, 3; period 2: 2.5, 4.5, 5, 5, 4.5, 7.25, 1, 3.25, 3.25, 3.25, 5.5, 1,
0.5); `gen_slides.py` asserts every slide's minutes against plan section 5 and both period sums. Frames per slide: 1, 8, 6, 3, 5, 10, 7,
6, 8, 9, 10, 8, 6, 5, 6, 8, 10, 7, 13, 6, 6, 6, 6, 9, 5, 1. Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s;
24, 3 min.
Built by `python3 build.py 9 2` from `parts/shared/` and `parts/lessons/9-2/` (markers `01-head-92`, `css-92`, `02-runtime`,
`02b-shared`, `sims-92`, `slides-92`); `gen_slides.py` writes `slides.html` and `budget.json` (run it first when a slide changes), and
`registry_entry.py --built` rewrites the registry entry with the deck's "slide N" mentions.

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question (the page's two sentences), the clicker strip | |
| 2 | hook: a spelling rule (make, making; ride, riding; smiling, smile); no chemistry | `swap` (`make`, `ride`, `back`) |
| 3 | launch: two bottles on a stockroom shelf, HNO₃ and HNO₂; their names; one O fewer; the driving question (60 s) | `shelf` |
| 4 | Predict now: three questions (ag1, ag3, ag5), answered on slide 24 | |
| 5 | targets (period 1, period 2), the five word cards with Spanish (three, then two), the legend's six entries | |
| 6 | binary acids: the rule card; chlor + ide to hydrochloric acid; the page's table with an "Anion in water" column (HCl, then HF and H₂S); check u92-r1; the HI row after | `swap` (`chloride`) |
| 7 | gas or solution: the cylinder, the beaker, the two names; check u92-r10 | `jar` (`hcl`) |
| 8 | oxyacids, -ate to -ic: the rule card; nitr + ate to nitric acid; check u92-r2 | `swap` (`nitrate`) |
| 9 | -ite to -ous: the rule card; nitrate, nitrite, sulfate and sulfite in 3D; check u92-r3 | `oxy` (`ions`) |
| 10 | sulfur and phosphorus: check u92-r4 first; the rule card; the roots; the page's oxyacid table (every anion with its ending kind; acid and formula slots fill two rows a press) | `swap` (`roots`) |
| 11 | first ask, binary or oxyacid: the rule card; the sort as two labelled rows; the Watch (we1, HBr); check u92-r12 | |
| 12 | from name to formula: the rule card; sulfate and two H⁺ tiles; check u92-r5; the card "An acid has one acidic H for each negative charge on its anion." | `tiles` (`so4`) |
| 13 | period 1's one picture (the shelf's difference) over the page's Review table; write 90 s; the thread line | `shelf` (`diff`) |
| 14 | warm-up (90 s) | |
| 15 | acetic acid: check u92-r6 as the prediction; the acidic H ringed; its H⁺ passes to water | `oxy` (`acetic`) |
| 16 | naming bases: the rule card; Ca²⁺ and two OH⁻; the parentheses; check u92-r8 | `tiles` (`ca`) |
| 17 | Roman numerals: the rule card; iron(II); the Watch (we7); iron(III); check u92-r9 | `tiles` (`fe`) |
| 18 | ammonia keeps its name: the old label (0.5), the prediction (0.5), the close-up (0.5); check u92-r11 (1.0) and its answer (0.5), answered from the close-up and its caption; the rule card (1.0), which closes the argument; the new label (0.5) | `jar` (`nh3`) |
| 19 | I do (we4, phosphoric acid), we do (we9, Cu(OH)₂), you do (4 min: we3, u92-r7, we8) | `tiles` (`po4`, `cu`) |
| 20 to 26 | routine, three checkpoints, predictions and exit ticket (3 min), rating, next (missions) | |

Objectives (footers "Reading §9.2.k"; the rate slide's review lines): 9.2.1 slides 6, 7; 9.2.2 slides 8 to 11; 9.2.3 slides 12, 15;
9.2.4 slides 16 to 18.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"). The registry's `keys_cfg` for
9.2: the crossroads slide 19 (`s19-sim`, the I-do card `s19-i` at frame 3), the timer slide 14, the blank-screen slide 3, the hook slide
2, notes on slide 8; `extras_cfg` opens `#7.1` (slide 7, frame 1: the cylinder at rest) and reveals `s07-p2`.

## Animations (`parts/lessons/9-2/sims.html`)

Five animations, 44 stages, no live stage, each proved on the scratch bench first (`gen_scratch.py`, `scratch-check.js`; "The bench",
below). All share 9.1's motion rules, copied: a stage that moves opens at rest on its own frame and plays on the next press; each
segment holds still for its first 6% and then eases (smootherstep; the acetic pass 9.1's cruise ease); a press during a move lets the
running segment finish, rests 0.3 s and plays on; a scene change, a key earlier than the drawn one, Back, a slide change and reduced
motion draw the end state at once. Every canvas text is drawn through 9.1's formula runs (sub- and superscripts 36 px or more, state
symbols `--muted`); labels 36 px or more, shapes 60 px or more; every label, formula and shape 12 px or more inside the panel's border;
the layout caches are keyed by the room and 9.1's `fontKey`, so no layout survives the web font's arrival (chem.js clears them and
redraws every placed frame to prove it).

| animation | scenes and stages | moves (ms) | slides |
|---|---|---|---|
| `swap` | `make` (`word`, `swap`), `ride` (`word`, `swap`), `back` (`word`, `swap`), `chloride` (`word`, `cut`, `swap`), `nitrate` (`word`, `cut`, `swap`), `roots` (`words`, `swap`) | each `cut` and `swap` 800 | 2, 6, 8, 10 |
| `shelf` | `bottles`, `names`, `diff` | 700, 700 | 3, 13 |
| `jar` | `hcl` (`gas`, `water`, `names`), `nh3` (`bottle`, `inside`, `label`) | water 900, names 700, inside 900, label 900 | 7, 18 |
| `oxy` | `ions` (`no3`, `no2`, `so`), `acetic` (`start`, `ring`, `pass`) | no2 900, so 900, ring 700, pass 2000 | 9, 15 |
| `tiles` | `so4` (`ions`, `snap`, `formula`), `po4` (same), `ca` (`ions`, `snap`, `formula`, `paren`), `fe` (`fe2`, `ask`, `fe3`), `cu` (`ask`, `name`) | snap 900, formula 700, paren 700, ask 900, fe3 700, name 700 | 12, 16, 17, 19 |

- **`swap`** (after 4.2's `nameBuilder`): word tiles in one row (tile text 64 px; 56 px in the three rows of `roots`), the formula line
  above (56 px). Kept pieces `--ink` on `--card2` with a 3 px edge; a removed ending dashed `--muted`, lifting away (a kept ending lifts
  with smootherstep and fades by 40%; a cut ending fades where it is); a piece the rule adds slides in from 45% with a 4 px `--accent`
  edge on `--accent-soft`; "acid" `--cat`. `roots/swap`'s row labels leave by 40% and arrive from 85% (after the tiles land), with the
  muted line "not "sulfic" or "sulfous"". Bounds: the panel (4.2's precedent).
- **`shelf`**: two boards (4 px `--ink`), two brown glass bottles (gradient `#7b4a22` to `#9a6434`), caps on top, white labels on the
  body; formulas 56 px, names 40 px; `diff` opens a 10 px gap round each ending (only then: a gap in `names` read as "nitr ic acid"),
  outlines it with the `--accent` edge, and draws the bracket with "one O fewer" (44 px).
- **`jar`**: a bench line; the cylinder (body 330 px, valve on top, "HCl(g)" on its label), the beaker (190 × 300, `--water` below the
  rim, "HCl(aq)" above), the old brown bottle (380 px wide, the paper label "“ammonium hydroxide”" `#3b2f1a` on `#efe3c2`, then crossed
  by one 4 px line in the same `#3b2f1a` (01a: it was `--ink`, which turns light in the dark theme and vanished on the cream) and a new
  white label "NH₃(aq), aqueous ammonia", the tag "base" `--an`); names under the bench ("acid" `--cat`). Each close-up is a circle (gas
  440 px, solution 470, ammonia 460) with particles at `K3` placed by a small search (8 px to the circle, 12 px apart), its pointer two
  lines from a 60 px ring inside the gas or liquid, drawn behind the container; the ring is `--ink` on the cylinder and the beaker and a
  fixed `#ffffff` on the brown glass (01a, the stroke table). The solution's badges touch their ions ("The badges", below). Bounds: the
  panel; on slide 7.3 the two zoom parts are fixed clips ("Zoom: the fixed clips of slide 7.3", below).
- **`oxy`**: 9.1's sphere block (Cordero covalent radii × `K3` = 0.968 px/pm, view yaw −10°, pitch 14°), CPK with the symbol on every
  sphere (S `#e8c32e`, P `#f28c28` added to 9.1's colors). `ions`: the group (tallest ion, a 44 px gap, two tag lines 60 px apart)
  centred in the room; `no3` holds a dashed "?" slot where nitrite comes; each ion's badge touches it. `acetic`: one `--water` box; the
  water on the line of the O–H bond, 310 pm past the H; `ring` the 6 px `--e` ring (01a: on a 2 px `--card` casing each side, so it
  keeps 3 : 1 where it crosses the O sphere) and the chips "acidic H" (`--cat`) and "stay on carbon" (`--muted`); `pass` 2.0 s, the H⁺
  on 9.1's lift, peak 400 px/s or less, then "acetate ion, C₂H₃O₂⁻" and "hydronium ion" with badges: the acetate's "−" on the O that
  gave up its H, on the side away from the water; the hydronium's "+" on its top H, 8 px or more clear of the ring. In the dark theme
  carbon is `#717a85` and nitrogen `#4a7bdd` (01a; light `#5b6470`, `#3d6fd6`): the painter's short sticks between their spheres
  (the atom's color with 15% white) keep 3 : 1 on `--water`.
  Per-species turns `TURN9` (SO₄²⁻ and SO₃²⁻ [160, 150, 285]; the four acetic species [15, −20, 5]) found so no symbol hides
  behind a nearer sphere. Geometries (drawing data, never printed): nitrate N–O 125 pm, 120°; nitrite 124 pm, 115°; sulfate S–O 148 pm,
  tetrahedral; sulfite 151 pm, O–S–O 106°; acetic acid (NIST CCCBDB, rounded) C–C 152, C=O 121.4, C–O 136.4, O–H 97, C–H 109 pm,
  C–C=O 126.6°, C–C–O 110.6°, C–O–H 106.3°; acetate C–O 126, O–C–O 125°; water 95.8 pm, 104.5°; hydronium 97.6 pm, 113°; HCl 127.4 pm;
  ammonia 101.2 pm, 106.7°.
- **`tiles`** (4.2's `ionTile`, recolored): a cation's + studs on its upper edge, an anion's − sockets in its lower edge with a − mark
  above each; polyatomic borders dashed. A charge unit is up to 270 px wide in a wide room (170 in slide 19's column), tiles 136 px high
  (120 in the column), labels 56 px (48). The H⁺ tiles wait below the anion, studs up, and rise into the sockets on `snap`; the formula
  column (64 px formula, 44 px sum, name and tag) replaces 4.2's dashed "formula ?" slot (the slot leaves by 40%, the formula arrives
  from 45%); `paren` draws `--accent` parentheses round the OH⁻ row with the 2 outside and the side card "Ca(OH)₂: 2 O, 2 H" /
  "CaOH₂: 1 O, 2 H"; `fe/ask` widens the metal tile to three units with a "?" charge; the name tiles ("iron", "(II)", "hydroxide") sit at
  the bottom. Bounds: the panel (4.2's tiles use the whole picture).

## What 9.2 adds to the Unit 9 color code (plan section 3)

9.1's code is unchanged (`docs/handoff-9-1.md`): acid `--cat`, base and OH⁻ `--an`, the H⁺ on the move `--e` (dark `#cc99ff`), water
`--water` (`#dbe7ec` light, `#27414a` dark), neither acid nor base `--metal`, CPK atoms with symbols, badges `--ink` on `--card2` with a
3 px ring, formulas `--ink`, state symbols, captions and label lines `--muted`. 9.2 adds:
- **Charge tiles**: the H⁺ tile `--e` (edge and studs; fill `--card` mixed 22% with `--e`; label `--ink`); OH⁻ tiles `--an`; metal ions
  and the acids' anions `--metal`; every tile carries its formula, every stud a "+", every socket a "−".
- **Word tiles**: kept pieces `--ink` on `--card2`; the removed ending dashed `--muted`; the piece a rule adds (hydro-, -ic, -ous, -ur-,
  -or-, a Roman numeral) a 4 px `--accent` edge on `--accent-soft`; the word "acid" `--cat`, the word "hydroxide" `--an`.
- **Close-ups**: whole molecules in CPK (HCl, NH₃), H₃O⁺ and Cl⁻ with badges, on `--water` for a solution.
- **The acidic H**: 9.1's `--e` ring, on a 2 px `--card` casing each side (01a); chips "acidic H" `--cat` and "stay on carbon"
  `--muted`.
- **Fixed strokes on fixed fills** (01a): the strike line across the old label `#3b2f1a` (the label's own ink) on `#efe3c2`; the pointer
  ring on the brown glass `#ffffff`. Carbon and nitrogen a little lighter in the dark theme (`#717a85`, `#4a7bdd`).
- **The Unit 9 shades for carbon and nitrogen** (the teacher's reply at the gate, 2 January 2027): 9.2's dark-theme carbon `#717a85`
  and nitrogen `#4a7bdd` (light `#5b6470`, `#3d6fd6`) are the Unit 9 shades for 9.3 to 9.5. Deck 9.1 uses `#5b6470` and `#3d6fd6` in
  both themes: a possible later fix, the teacher's to decide (9.1 stays as it is).
- **The legend's six entries** (slide 5): 9.1's four word for word ("acid (gives H⁺)", "base (takes H⁺)", "H⁺ on the move", "atom (color
  = which element)"), then "neither acid nor base" (a `--metal` tile with a − socket) and "piece a rule adds" (an `--accent`-edged tile
  "-ic").
- **Captions**: particle scenes "A model of single particles. Atom colors show the element, not acid or base."; the tiles "A charge
  model: each + stud is one positive charge."; the shelf "A drawing of a stockroom shelf. Only the teacher handles acid bottles."; the
  cylinder and beaker "A drawing. The teacher prepares every acid solution."; the bottle "A drawing of a bottle. Bases harm eyes and skin
  too."; the word tiles none.
- **Measured contrast** (bench, `scratch-check.js`): text 4.5 : 1 or more in both themes (lowest light: "acid" tile word `--cat` on
  `--card2` 4.97; dark: the "H⁺" tag `--e` on `--water` 4.93); edges, studs, marks, rings and lines 3 : 1 or more (lowest light: the −
  mark `--metal` on its tint 3.79; dark 4.59). Light: labels `--ink` on the panel 13.80, "acid" `--cat` 5.42, `--an` 6.73, `--muted`
  7.02, the added piece's text on `--accent-soft` 11.86, H⁺ tile label on its tint 9.69, OH⁻ 9.91, metal 10.52. Dark: 14.38, 7.23,
  7.99, 8.23, 12.16, 8.79, 8.53, 8.59. Fills are carried by their outlines (reported, not gated): light `--water` on the panel 1.25, S
  1.70; dark brown glass 2.26.

## The badges (fix round 01a)

9.1's rule: each charge badge touches its own ion. `touchBadge()` puts the badge's circle (radius 34 px, 3 px ring) 4 px into the drawn
outline of one atom of its own ion (the radius `spheres()` draws; the painter adds no perspective at this camera distance), no more than
6 px into any other atom of that ion, 8 px or more from every atom of any other particle, from the close-up's circle and from a ring it
keeps clear of; the angles are tried from straight up (9.1's "from above") in 5° steps either way, the highest badge winning at the
first angle that works. The acetate's "−" may touch only the O that gave up its H (the carboxylate end), and only on the side away from
the water. The bench asserts it on every stage at rest that draws a badge (`badgeFit` in `meta()`); in the bench rooms: hcl/water and
hcl/names "+" on an H of H₃O⁺ 4 px in, 30 px from the Cl⁻, 148 px inside the circle, "−" on Cl⁻ 4 px in, 23 px inside the circle;
nitrate "−" on an O, nitrite "−" on the N, sulfate "2−" on an O, sulfite "2−" on the S (4 px into its sulfur, 3.9 px short of the O
beside it); acetic/pass "+" on the hydronium's top H 4 px in, 83 px from the ring, "−" on the acetate's former O–H oxygen 4 px in
(0.1 px into the carbon beside it), away from the water. The deck's frames that show these stages give the same numbers.

## Zoom: the fixed clips of slide 7.3 (fix round 01a)

Deck 10.1's clip rule (`docs/handoff-10-1.md`, "Zoom: the clip rule"), its `FIX` pattern copied into `sims.html` as `fixU()` and a
`unitsOf()` that passes fixed units through without `enclose`, `apart` and `fitCrops`. At `jar` hcl/names (slide 7.3) the two parts are
`jarClips()`: the gas part (u2, "the cylinder and its close-up") 98.6, 25.5 to 734.3, 509 and the solution part (u3, "the beaker and its
close-up") 734.3, 7 to 1450, 509 (host px, pad 0). The gas part holds the cylinder with its valve handle, its pointer ring and lines and
the whole gas close-up with its molecules; the solution part holds the beaker with its rim's lip, "HCl(aq)", its pointer and its close-up.
The gas close-up and the beaker's lip stand 15.4 px apart, so the two edges meet midway, 7.7 px from each; the foot of each part is 8 px
under the bench line and above the two names, which stay wholly outside both parts (each name sits under the other part's edge: no box
can hold either name whole without cutting the other part's drawing). Only the bench line, a ground line, crosses an edge. The frames
7.0 to 7.2 keep their step-01 parts (the crop probe found them whole). The bench asserts the clips (the units equal to the planned
boxes, pad 0; each part's named objects whole inside, the neighbour's and both names outside; every one of the 38 painter records but
the panel wholly inside or wholly outside each clip).

## The stroke table (fix round 01a)

Every stroke the animations draw, against what it is drawn on, both themes (`scratch-check.js`, gate 3 : 1). A line or ring that
crosses fills is measured against each (the worse). An outline is measured against the ground its shape stands on; where the shape's
own fill already has 3 : 1 against that ground (white labels on brown glass), the fill carries the edge on the ground's side and the
outline is judged on the fill's side. The acidic-H ring: on its casing, on the water where the casing is invisible, and where it crosses
the O sphere the better of the ring and its casing against each of the O's shades. A stick: the better of the painter's rim (the atom's
color with 50% black) and core (15% white) against the panel and the water. Three were below 3 : 1 at step 01 and were changed: the
pointer ring on the brown bottle (`--ink` on the glass, light 1.89) is now `#ffffff` (3.91 both themes); the acidic-H ring where it
crosses the O sphere (light 1.12, dark 1.78) now has a 2 px `--card` casing each side; the dark theme's short C–C and C–H sticks on
`--water` (2.53) now use carbon `#717a85` (and nitrogen `#4a7bdd`, whose sticks stood at 3.00). The strike line across the old label
(`--ink`, dark 1.10) is now `#3b2f1a`.

| stroke, width, what it is drawn on | light | dark |
|---|---|---|
| bench line --ink, 4 px, on the panel | 13.80 | 14.38 |
| close-up pointer lines --muted, 3 px, on the panel | 7.02 | 8.23 |
| pointer ring on the cylinder --ink, 4 px, on --card2 | 12.65 | 14.25 |
| pointer ring on the beaker --ink, 4 px, on --water | 11.04 | 9.33 |
| pointer ring on the bottle #ffffff, 4 px, on the brown glass (#7b4a22, #9a6434, under the liquid line +12% white) | 3.91 | 3.91 |
| strike line #3b2f1a, 4 px, on the old label #efe3c2 | 10.23 | 10.23 |
| shelf bracket and its end ticks --ink, 4 px, on the panel | 13.80 | 14.38 |
| shelf ending outline --accent, 4 px, on the label --card | 8.20 | 7.85 |
| acidic-H ring --e, 6 px, on its --card casing | 7.01 | 7.11 |
| acidic-H ring --e on --water (the casing invisible there) | 5.56 | 4.93 |
| acidic-H ring where it crosses the O sphere: ring or casing against the O (lit, edge) | 3.91 | 3.58 |
| bond sticks, rim or core, on the panel and --water (H, O, N, Cl, C, S) | 3.41 | 3.26 |
| close-up circles --ink, 4 px, on the panel and on their fill (--card, --water) | 11.04 | 9.33 |
| cylinder outline --ink, 4 px, on the panel (body --card2) | 13.80 | 14.38 |
| beaker outline --ink, 4 px, on the panel (liquid --water) | 13.80 | 14.38 |
| bottle outlines --ink, 4 px, on the panel (glass #7b4a22 to #9a6434) | 13.80 | 14.38 |
| bottle caps --ink, 3 px, round #2b2b2b, on the panel | 13.80 | 14.38 |
| valve parts --ink, 3 px, round --metal, on the panel and --card2 | 12.65 | 14.25 |
| labels on the bottles --ink, 2 px, round --card or #efe3c2, on the glass | 10.89 | 3.38 |
| label on the cylinder --ink, 2 px, round --card, on --card2 | 12.65 | 14.25 |
| shelf boards --ink, 4 px, round the wood #c79a5f, on the panel | 13.80 | 14.38 |
| water box edge --ink, 3 px, on the panel (fill --water) | 13.80 | 14.38 |
| kept word tiles --ink, 3 px, on the panel (fill --card2) | 13.80 | 14.38 |
| added piece --accent, 4 px, on the panel (fill --accent-soft) | 8.13 | 8.38 |
| removed ending, dashed --muted, 3 px, on the panel (fill --card2) | 7.02 | 8.23 |
| dashed slots ("?", "formula ?") --muted, 3 px, on the panel | 7.02 | 8.23 |
| charge tile edges and sockets --e, --an, --metal, 3 px, on the panel | 4.97 | 7.60 |
| the − marks --an, --metal, 6 px, on their tints | 3.79 | 4.59 |
| parentheses --accent on the panel | 8.13 | 8.38 |
| charge badges --ink, 3 px, round --card2, on the panel, --water and the atom they touch | 3.56 | 3.37 |
| chips --cat, --muted, 3 px, round --card, on --water | 4.33 | 4.69 |

## The cross-check form "unit9"

Unchanged (`audits/xcheck-unit9.js`, `docs/handoff-9-1.md`). 9.2's entry: section `l92`, next `l93`, TEKS row C.12(A) for 9.2.1 to
9.2.4. Its dry run (`workshop/artifacts/01/xcheck-dry-9-2.txt`) finds every item: 4 objectives, the lesson-map row with "Not stated"
and the missions Name it, Write the formula, Name the base, 4 matrix rows, 12 check rows, 5 vocabulary rows. 9.1's xcheck still passes
127 of 127.

## The bench

`python3 build.py 9 2 --scratch --out <scratch>/scratch92.html` builds 45 slides (44 stages; `shelf diff` in two rooms) in the rooms the
deck gives them: the hook with its band; the launch with its band; a wide slide's picture over its band, b10 (one caption row) for the
word tiles and b11 (one caption row and one model-caption row) for the rest; slide 13's picture over the review table; slide 19's left
column. `DECK=… OUT=… node parts/lessons/9-2/scratch-check.js` makes 539 assertions (530 at step 01; fix round 01a adds the badges on
the six stages that draw them, the clip check of hcl/names and the stroke table in each theme): floors in every room, every stage's
`meta()` against `facts.js` (an independent recomputation from the page's `LIVE`, `ANIONS` and `HYDROXIDES`), the rules' outputs against
the page's tables, forbidden canvas words, 14-word sentences, the anion labels clear of their − marks, contrast in both themes,
reduced-motion snapshots, and under the paused clock every move at rest at 150 ms, moving by half its time, at rest by its time plus 0.3
s, the acetic pass's least gap and speed, the overlap check at four moments of each move, and a press during a move. The sheets (light
and dark, made from the final parts) and the bench suite's summaries are in `workshop/artifacts/01/bench/`; fix round 01a's bench output
is in `workshop/artifacts/01a/`.

## Known limitations

- The close-ups hold fewer particles than the plan's four or five: at `K3` (a hydrogen 60 px across, symbols 36 px) the gas circle
  holds two HCl, the solution one H₃O⁺ and one Cl⁻, the ammonia three NH₃. The H₃O⁺ in the solution close-up carries a "+" badge, not
  9.1's lamp ring: the ring does not fit beside the Cl⁻ at that scale.
- The tiles and the word tiles leave white space in a wide panel; their bounds are the panel, as 4.2's.

## For 9.3 to 9.5

Copy, never import: the sphere block with `TURN9` and `place3()` (with 9.2's `CPK_DARK`: the Unit 9 dark-theme carbon and nitrogen),
`touchBadge()` and `badgeFit()` (badges that touch their ion; `snugBadge()` is no longer used for badges), `fixU()` with the
fixed-clip `unitsOf()` (deck 10.1's clip rule), `placeChip()`, the close-up search (`placeIn`), the charge tiles (`ionTile`,
`tileGeo`), the word tiles (`wtile`, `swapState`), the motion rules (`mover`, `keyedSim`), `fontKey`-keyed layout caches with
chem.js's clear-and-redraw check, the panel probe (`PANEL92`), the textscan (`workshop/artifacts/01/textscan.js`). Keep the color
code above, with 9.2's dark-theme carbon and nitrogen; 9.4's beakers may use the `--metal` whole molecule of "For 9.2 to 9.5" (9.2
kept CPK, judgment call 4).

## Final suites (step 02)

`python3 tools/slides-kit/suite.py 9 2 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,391.5 s) on the
deck md5 e152c9434d4b2a4bbfcbed21643897fe, the deck the teacher accepted (its summary is `workshop/artifacts/02/suite-final.txt`):
- **walk:** 175 of 175 frames at rest in each theme (the longest 2026 ms light, 2015 ms dark, both at s15f4, the acetic pass), 0 at the
  6 s ceiling, max empty 29% (s6f5);
- **back:** 175 forward, 175 back, in each theme; fonts, keys (48 checks), readability, print (26 slides, 175 frame lines, 16 PDF pages),
  render3d, extras PASS;
- **chem:** 141 assertions, 44 stages placed, 25 animated entries (the suite's run, light); run alone in the dark theme
  (`node parts/lessons/9-2/chem.js dark`) also 141 of 141;
- **timing:** period 1 45.25 min, period 2 46.5 min; supgap 176 symbol and charge pairs;
- **zoom:** 631 states in each theme (re-flow 416, transform 215), min fill 62%, 18 Back tests, bare text 0 out of 2,276 re-flowed
  states;
- **zoom matrix:** 12 cells × 219 states = 2,628 states in each theme, 0 fails and 0 gap warnings in every cell: projector (1920 × 1080
  at ×1, ×1.25, ×1.5) 657 states, laptop (1366 × 768 and 1536 × 864, each at three zooms) 1,314, tablet (1024 × 768 at three zooms)
  657;
- **click:** 11 graded checks, 3 Predict-now questions, 55 assertions;
- **layout:** 175 frames in each theme, 28 option lists (15 stacked, 13 in a row), 0 overlaps on 3,382 boxes, 0 clipped, no baseline;
- **xcheck:** 121 of 121 (the unit9 form).

No small-screen finding, so nothing is waived under the teacher's rule; no laptop or projector finding, so the deck did not change after
the gate. The bench (539 of 539, the bench suite light 6 of 6 and dark 2 of 2), the text scan (ONEWORD 0, SUPHIT 0) and deck 10.1's
crop probe (12 edge states in each theme, every one a ground line or a joining object) ran in fix round 01a on this md5 and stand
(`workshop/artifacts/01a/`). The audits, the shared parts and `suite.py` did not change between that round and this run.

## For the kit's owner

The teacher's reply at the gate: note only; no audit or test file changes.

- `audits/zoom.js` treats a card as one unit: a table inside a `.card` is never split into rows. A lesson that wants each row of a
  table to zoom must hold the table outside any card (9.2's table covers are `.tcol`); worth a line in KIT.md.
- `audits/readability.js` counts "AlOH₃" as a two-syllable word and "ions" as two; a prompt that names a compound can pass grade 8 on
  its name alone (slide 23's first wording did). Noted, not changed.
- The runtime's painter (`g.line`) leaves `lineCap` round on the context; a dashed stroke drawn later inherits it on some frames and
  not on others (the dash caps flipped between the rest picture and the first moving frame). 9.2 sets the cap on each dashed stroke.

## The teacher's screen rule

A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen.
