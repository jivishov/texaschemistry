# Unit 9 deck 9.2: handoff

**State at step 01 (brief 01), 26 December 2026:** built and audited in the light theme with the zoom matrix off, as brief 01 asks
(the dark theme and the matrix are step 02's). Deck md5 and size, the suite summary and the 35 other decks' md5s are in
`workshop/reports/01-deck-9-2.md`.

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
| 12 | from name to formula: the rule card; sulfate and two H⁺ tiles; check u92-r5; the card "one acidic H for each negative charge" | `tiles` (`so4`) |
| 13 | period 1's one picture (the shelf's difference) over the page's Review table; write 90 s; the thread line | `shelf` (`diff`) |
| 14 | warm-up (90 s) | |
| 15 | acetic acid: check u92-r6 as the prediction; the acidic H ringed; its H⁺ passes to water | `oxy` (`acetic`) |
| 16 | naming bases: the rule card; Ca²⁺ and two OH⁻; the parentheses; check u92-r8 | `tiles` (`ca`) |
| 17 | Roman numerals: the rule card; iron(II); the Watch (we7); iron(III); check u92-r9 | `tiles` (`fe`) |
| 18 | ammonia keeps its name: the old label, the close-up, the rule card; check u92-r11; the new label | `jar` (`nh3`) |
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
  by one 4 px line and a new white label "NH₃(aq), aqueous ammonia", the tag "base" `--an`); names under the bench ("acid" `--cat`). Each
  close-up is a circle (gas 440 px, solution 470, ammonia 460) with particles at `K3` placed by a small search (8 px to the circle,
  12 px apart), its pointer two lines from a 60 px ring inside the gas or liquid, drawn behind the container. The solution's badges sit
  on the side away from the other ion. Bounds: the panel.
- **`oxy`**: 9.1's sphere block (Cordero covalent radii × `K3` = 0.968 px/pm, view yaw −10°, pitch 14°), CPK with the symbol on every
  sphere (S `#e8c32e`, P `#f28c28` added to 9.1's colors). `ions`: the group (tallest ion, a 44 px gap, two tag lines 60 px apart)
  centred in the room; `no3` holds a dashed "?" slot where nitrite comes; badges snug to their ion. `acetic`: one `--water` box; the
  water on the line of the O–H bond, 310 pm past the H; `ring` the 6 px `--e` ring and the chips "acidic H" (`--cat`) and "stay on
  carbon" (`--muted`); `pass` 2.0 s, the H⁺ on 9.1's lift, peak 400 px/s or less, then "acetate ion, C₂H₃O₂⁻" and "hydronium ion" with
  badges. Per-species turns `TURN9` (SO₄²⁻ and SO₃²⁻ [160, 150, 285]; the four acetic species [15, −20, 5]) found so no symbol hides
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
- **The acidic H**: 9.1's `--e` ring; chips "acidic H" `--cat` and "stay on carbon" `--muted`.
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

## The cross-check form "unit9"

Unchanged (`audits/xcheck-unit9.js`, `docs/handoff-9-1.md`). 9.2's entry: section `l92`, next `l93`, TEKS row C.12(A) for 9.2.1 to
9.2.4. Its dry run (`workshop/artifacts/01/xcheck-dry-9-2.txt`) finds every item: 4 objectives, the lesson-map row with "Not stated"
and the missions Name it, Write the formula, Name the base, 4 matrix rows, 12 check rows, 5 vocabulary rows. 9.1's xcheck still passes
127 of 127.

## The bench

`python3 build.py 9 2 --scratch --out <scratch>/scratch92.html` builds 45 slides (44 stages; `shelf diff` in two rooms) in the rooms
the deck gives them: the hook with its band; the launch with its band; a wide slide's picture over its band, b10 (one caption row) for
the word tiles and b11 (one caption row and one model-caption row) for the rest; slide 13's picture over the review table; slide 19's
left column. `DECK=… OUT=… node parts/lessons/9-2/scratch-check.js` makes 530 assertions: floors in every room, every stage's `meta()`
against `facts.js` (an independent recomputation from the page's `LIVE`, `ANIONS` and `HYDROXIDES`), the rules' outputs against the
page's tables, forbidden canvas words, 14-word sentences, the anion labels clear of their − marks, contrast in both themes,
reduced-motion snapshots, and under the paused clock every move at rest at 150 ms, moving by half its time, at rest by its time plus
0.3 s, the acetic pass's least gap and speed, the overlap check at four moments of each move, and a press during a move. The sheets
(light and dark, made from the final parts) and the bench suite's summaries are in `workshop/artifacts/01/bench/`.

## Known limitations

- The close-ups hold fewer particles than the plan's four or five: at `K3` (a hydrogen 60 px across, symbols 36 px) the gas circle
  holds two HCl, the solution one H₃O⁺ and one Cl⁻, the ammonia three NH₃. The H₃O⁺ in the solution close-up carries a "+" badge, not
  9.1's lamp ring: the ring does not fit beside the Cl⁻ at that scale.
- The tiles and the word tiles leave white space in a wide panel; their bounds are the panel, as 4.2's.
- Slide 18's rule card states the check's answer just before the check (plan section 5's order, kept; noted for the teacher).

## For 9.3 to 9.5

Copy, never import: the sphere block with `TURN9` and `place3()`, `snugBadge()` with its preferred side, `placeChip()`, the close-up
search (`placeIn`), the charge tiles (`ionTile`, `tileGeo`), the word tiles (`wtile`, `swapState`), the motion rules (`mover`,
`keyedSim`), `fontKey`-keyed layout caches with chem.js's clear-and-redraw check, the panel probe (`PANEL92`), the textscan
(`workshop/artifacts/01/textscan.js`). Keep the color code above; 9.4's beakers may use the `--metal` whole molecule of "For 9.2 to
9.5" (9.2 kept CPK, judgment call 4).

## For the kit's owner

- `audits/zoom.js` treats a card as one unit: a table inside a `.card` is never split into rows. A lesson that wants each row of a
  table to zoom must hold the table outside any card (9.2's table covers are `.tcol`); worth a line in KIT.md.
- `audits/readability.js` counts "AlOH₃" as a two-syllable word and "ions" as two; a prompt that names a compound can pass grade 8 on
  its name alone (slide 23's first wording did). Noted, not changed.
- The runtime's painter (`g.line`) leaves `lineCap` round on the context; a dashed stroke drawn later inherits it on some frames and
  not on others (the dash caps flipped between the rest picture and the first moving frame). 9.2 sets the cap on each dashed stroke.

## The teacher's screen rule

A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen.
