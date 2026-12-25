# Unit 8 deck 8.5: handoff

Deck `unit8/slides-8-5.html`, "Solubility rules and precipitates", Lesson 8.5, TEKS C.11(D), C.9(C). 26 slides, 182 frames, two periods (slides 1 to 13, 46.5 min; slides 14 to 26, 46.75 min), 11 checks, 8 animations with 28 stages. Built from `workshop/plan/8-5.md` (revision 2) and `workshop/lessons/8-5.md` on deck 8.3's pattern; it adds `--ppt`, `--pbi2`, `EL.Ag`, `EL.K` and `EL.N` to the Unit 8 color code.

**State at step 01a, 25 December 2026: built and audited in Chromium, light theme, matrix off (16 of 17; xcheck fails only because the repo's `unit8/blueprint.html` has no 8.5 lines yet; on a scratch copy with the step 02 values below it passes every check). Not yet reviewed by the teacher. The blueprint lines come in step 02.** Deck md5 36c7a41d3ee5c90f4285debb7e0d9b4b, 326,919 bytes. The parts are in `parts/lessons/8-5/`, the settings in `registry.json`. The step reports are `workshop/reports/01-deck-8-5.md` and `workshop/reports/01a-fix-8-5.md`.

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question, the keys card | |
| 2 | hook: a water slide's height sign (a rule with one exception), three riders | `ride` (`sign`, `kids`, `call`) |
| 3 | launch: soap scum in a tub and scale in a water heater; prediction (60 s); San Antonio's 198 to 316 mg/L; the driving question | `home` (`tub`, `heater`) |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets (two periods), eight words with Spanish cognates, the color legend | |
| 6 | soluble and insoluble; three solids in water, the amounts, "insoluble is a cutoff" | `tubes` |
| 7 to 9 | Table 4.1 in HTML (each row a zoom unit, highlighted per frame by `cls`): the cation first, the anion's row and its exceptions, calcium compounds beside a formula card | |
| 10, 11 | mixing two solutions: a precipitate (AgNO₃ + KCl); no reaction (CaCl₂ + NaNO₃) | `mix` |
| 12 | sixteen wells: four nitrates by four sodium salts, 12 solids, 4 clear | `plate` |
| 13 | period 1's summary: the five-row chain beside the solid; the write card (90 s) | `mix` (`solid`) |
| 14 | warm-up (90 s) | |
| 15 | complete and net ionic equations, spectators struck through | `mix` (`solid`, `spect`) |
| 16 | how many of each ion: the AgCl block, charge balance | `lattice` |
| 17 | how much solid: filter, dry, weigh; the mass road for `we10` | `mass` (`filter`, `dry`, `road/we10`) |
| 18 | hard water: the USGS classes, soap scum, scale in a water heater | `hard` |
| 19 | I do (`we12`), we do (`we11`), you do (three rows, 4 min) | `mass` (`road/ido`, `road/wedo`) |
| 20 to 26 | routine, three checkpoints, exit ticket (3 min), rating, next | |

Frames per slide: 1, 5, 5, 3, 7, 9, 8, 9, 8, 10, 7, 8, 6, 5, 11, 9, 10, 12, 10, 6, 6, 6, 6, 9, 5, 1.
Check letters: 6 C, 7 B, 8 A, 9 C, 10 A, 11 C, 12 B, 15 B, 16 C, 17 A, 18 B. Predict now: B, C, A.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.5.1 slides 6 to 9; 8.5.2 slides 10 to 12; 8.5.3 slides 15, 16; 8.5.4 slides 17 to 19 (slide 25's review lines: slide 19, the mass practice, belongs to 8.5.4, so C.9(C) can carry it).
The "Use Table 4.1" cue chip: slides 10, 11, 12, 14 and 21 (chem.js asserts exactly these).
Checks beside the table: slides 7, 8 and 9 keep Table 4.1's header, row 1 and the rows the options need (2, 2 and 4 rows), the check under it, its options in one row (formulas only). Every other check stands alone on a cover. **Blueprint values for step 02** (review 01): the `l85` objectives table's Slides column 6 to 9; 10 to 12; 15, 16; 17 to 19. Matrix cells: C.11(D) "Deck 8.5, slides 6 to 12, 15 to 19"; C.9(C) "Deck 8.5, slides 17 to 19". The registry's 8.5 `mentions` needs one more entry, `"s18:15": "Who takes part?"`: slide 18's "the soap ions" note now says "The Na⁺ ions stay dissolved: spectators, as on slide 15." (step 01a ran xcheck with that entry from a scratch file; the registry is not this step's to change).
Option lists: stacked on slides 4 (Q1, Q3), 6, 10, 11, 16; one row on 4 (Q2), 7, 8, 9, 12, 15, 17, 18; slide 24's answers one option each. None wraps 2 + 1.

## The animations, stage by stage

No stage runs live: every stage is a still, and a change of stage is one eased tween of **1,000 ms or less** (`dur` in `sims.html`; with reduced motion the end state at once). What leaves fades out over the first 45% of a tween and what arrives fades in over the last 45%. A stage that moves opens at rest on its own frame and plays on the next press. Each `meta()` returns the facts `facts.js` checks (28 stages; the plan's "30" is a miscount of its own list, 3+2+3+6+3+1+5+5). Captions are HTML lines in the band under each picture, written by the animation. Every solid that forms is one neutral gray, `--ppt`, with an `--ink` edge; lead(II) iodide alone is `--pbi2`.

**`ride`** (slide 2; no caption)
- `sign` (500 ms): a water slide's stairs; at their foot a sign, "Everyone may ride." over "Except: riders under 48 in."; a height post with its mark and the chip "48 in". The mark is two strokes that meet 12 px right of the post (one line to the eye), and the post's zoom unit is its top with the mark and the chip, down to 12 px above the sign: the sign stands below the chip and the 52 in rider's chip beside the mark's right end, so a unit down to the ground could never be held whole by its crop (step 01a).
- `kids` (700 ms): three riders on the ground line, heights to the post's scale, chips "52 in", "44 in", "50 in".
- `call` (800 ms): chips under them, "may ride", "must wait", "may ride"; the 44 in rider's head is below the mark.

**`home`** (slide 3; caption "An illustration.")
- `tub` (500 ms): an empty bathtub from the side, a thin ring of scum on its inner wall, chip "soap scum".
- `heater` (700 ms): beside it a home water heater cut open: tall tank, cold and hot pipes through the top, a U-shaped element through the side wall by a fitting, a crust of scale on the element only; chip "scale". The heater is one painter shared with `hard`'s `heat` stages. No word names hard water or where the solids came from (slide 3's prediction).

**`tubes`** (slide 6; caption "A drawing, not a student lab.")
- `shake/still` (500 ms): three test tubes standing on the base of a rack, through its top bar, each two-thirds full of water, named "sodium chloride", "calcium sulfate", "silver chloride", each with the same scoop of solid on its rounded bottom; chip "25 °C" in `--temp`.
- `shake` (900 ms): the sodium chloride tube turns clear; the other two keep their solid.
- `amounts` (700 ms): **the picture steps back to shorter tubes** (the same rack and names, the water still two-thirds up, the tubes on the base) so the chips fit under them: "about 36 g in 100 g of water"; "about 0.2 g in 100 g of water" over "about 2.1 g in a liter"; "about 0.002 g in a liter"; a bracket joins the two per-liter values, "about 1,000 times more". The tall view fades out and the short one in (`vis`). The short view was needed for the emptiness gate (33%): the tall tubes with chips beside them left 40% or more of the slide empty.

**`mix`** (slides 10, 11, 13, 15; captions "A model. Water molecules are left out. Real solutions hold far more ions." and "Atom colors show the element, not the charge.")
- `two` (500 ms): two beakers, "silver nitrate solution" (3 Ag⁺, 3 NO₃⁻) and "potassium chloride solution" (3 K⁺, 3 Cl⁻); ions are 8.1's discs with symbol and charge, rings `--cat` and `--an`; NO₃⁻ one N and three O, labeled once.
- `poured` (1,000 ms): one larger beaker, the level higher, the twelve ions spread; chip "four kinds of ions". The pour is a crossfade: straight paths between the beakers cross each other.
- `solid` (1,000 ms): the 3 Ag⁺ and 3 Cl⁻ move into a 2 × 3 alternating block on the beaker floor (movers placed by a search so no two cross), chip "AgCl(s), a white solid"; K⁺ and NO₃⁻ stay.
- `spect` (800 ms): leaders to "K⁺ and NO₃⁻: still dissolved, unchanged" and "Ag⁺ and Cl⁻: joined the solid".
- `none/two` (500 ms): "calcium chloride solution" (1 Ca²⁺, 2 Cl⁻) and "sodium nitrate solution" (2 Na⁺, 2 NO₃⁻). `none` (1,000 ms, crossfade): one beaker, the seven ions spread, chip "all four kinds still dissolved".
- Every beaker's charges sum to 0; the solid is the insoluble pair of `precipitation()`, the spectators its spectators.

**`plate`** (slide 12; caption "A simulation. It follows Table 4.1, not measurements.")
- `empty` (500 ms): a white plate, `--ink` edge, 4 × 4 wells of water; rows "AgNO₃", "Ba(NO₃)₂", "Zn(NO₃)₂", "Pb(NO₃)₂", columns "NaI", "Na₂CO₃", "Na₃PO₄", "NaF"; right of the plate, under the chips, its key "rows: nitrate solutions" and "columns: sodium salts" (added in step 01, on every stage).
- `mixed` (1,000 ms): 12 wells cloudy with `--ppt` speckles (PbI₂'s `--pbi2`), 4 clear (AgF, BaI₂, ZnI₂, ZnF₂); chip "12 solids, 4 clear".
- `clear` (800 ms): an `--ink` ring around each clear well; chip "both new pairs dissolve", with leaders to the two clear wells of the NaF column.

**`lattice`** (slide 16; captions "A model, not to scale. The ions are drawn apart so all eight show." and "Atom colors show the element, not the charge.")
- `agcl` (500 ms): a 2 × 2 × 2 block, four Ag⁺ and four Cl⁻ at alternate corners, each Ag⁺ with three Cl⁻ neighbours, radii 115 : 181. The Cl⁻ chip "Cl⁻ 181 pm" left of the block, the Ag⁺ chip "Ag⁺ 115 pm" right of it, each with a leader to the outermost clear sphere of its kind.
- **The 3D view**: 8.1's `v3`, `basis`, `view` and `D.spheres`; the spacing opened to a = 250 pm (touching would be 148). `views/lattice.py` searched the view at 0.4 px/pm with each sphere's charge ring (9 px out, 7 px wide) counted as hiding what lies behind it: f = (−0.416, 0.388, −0.822), least visible share 0.868 (shares 1.000, 0.898, 1.000, 0.964, 1.000, 0.868, 1.000, 0.898). The deck draws it at 0.43 px/pm (the room's height allows up to 0.46), the rings the same width in px, so each share is at least the searched one: `meta()` reports 1, 0.90, 1, 0.96, 1, 0.87, 1, 0.90; the bench asserts 84% or more.

**`mass`** (slides 17, 19)
- `filter` (500 ms): a funnel holding a folded paper cone, its stem inside the neck of a flask, below the rim, between the neck's inner walls; the solid (`--ppt`, no color named) on the paper; clear liquid in the flask below the neck; "the solid stays on the paper".
- `dry` (900 ms): the paper, opened flat with its dry solid, on a balance pan; display "? g" in `--warm`; chip "the dry solid's mass".
- `road/we10` (700 ms; slide 17, across): the reaction's equation "KBr(aq) + AgNO₃(aq) → AgBr(s) + KNO₃(aq)" above a four-box road "grams" → "moles" → "moles of solid" → "grams of solid", arrows "÷ molar mass", "× mole ratio", "× molar mass"; chips under the boxes, value over formula: "2.00 g / KBr", "0.01681 mol", "0.01681 mol / AgBr", "3.16 g / AgBr" (g in `--warm`, mol in `--accent`). The equation and the larger boxes were added in step 01 (emptiness gate).
- `road/ido` (`we12`) and `road/wedo` (`we11`) (700 ms each; slide 19's 808 px column, so **the road runs down**): "1.70 g AgNO₃", "0.01001 mol", "0.005005 mol Ag₂CO₃", "1.38 g"; "1.64 g Na₃PO₄", "0.01000 mol", "0.005000 mol Ca₃(PO₄)₂", "1.55 g". Every intermediate is rounded half up to 4 significant figures before the next step, the page's way.

**`hard`** (slide 18)
- Soap captions (`soft` to `hard`): "A sketch, not to scale. Each soap ion has 18 carbon atoms in a chain.", "The negative ions that came with Ca²⁺ are not drawn. Magnesium ions do the same." (the plan's two sentences on one line) and "Atom colors show the element, not the charge."
- The soap stages are drawn in water: a `--solvent` rounded rectangle with a 3 px `--ink` edge fills the room (4 px in at the sides, 8 px from the top, its top edge the surface); every head, tail, Ca²⁺, Na⁺, patch, chip and leader lies inside it (`G('hard').water` is that painted body, and the bench's inside-the-water checks use it).
- Layout in room px (`SOAP`): pairs at x 144, 528, 912, 1296 (384 apart), heads at y 118, 126, 116, 124; heads 88 px each side of the pair's centre on `soft` and `hard/still`, 84 px round a Ca²⁺ (rings touching). Each head's "−" (44 px) sits on top of its own head, centred over it, its box 2 px above the ring (the same side for every head; nearer its own head than any other ion).
- The eight Na⁺ are spectators and never move: three between the pairs among the tails (336, 262; 720, 244; 1104, 240) and five lower down (100, 372; 252, 400; 470, 392; 680, 358; 880, 398). None is above a head; each is 42.5 px (one Na⁺ radius) or more clear of every head ring, tail, Ca²⁺ (and its path on `hard`) and patch, and outside every soap group's zoom unit.
- `soft` (500 ms): eight soap ions (a CO₂⁻ head with its `--an` ring and a zigzag tail of 12 segments, shortened from 17 bonds to fit), eight Na⁺, one Ca²⁺ already joined to the first pair's two soap ions; chip "most soap stays dissolved" at the right below pair 4.
- `hard/still` (700 ms): the same soap and Na⁺, three more Ca²⁺ between the tails of the other pairs (four in all), no solid. `hard` (1,000 ms): each of those Ca²⁺ moves up between its pair's heads and the pair closes on it (88 to 84 px), sideways only; the four groups stay where they are (no clump moves vertically), each on a `--ppt` patch with an `--ink` edge (256 by 138 px) that holds both heads, their charges and the Ca²⁺; the Na⁺ stay where they are, 47 px or more from every patch; chip "a solid:" / "calcium stearate" / "(soap scum)" (three lines, 36 px) at the right below pair 4, its leader up between pair 4's tails to the patch. A soap group's zoom unit holds its two heads with their charges, its Ca²⁺ (on `hard` its patch) and both tails whole; no chip or Na⁺ meets it.
- Notes, slide 18's "the soap ions" frame, add: "The Na⁺ ions stay dissolved: spectators, as on slide 15."
- `heat/still` (700 ms): `home`'s heater painter, larger, alone, "heating hard water", a thin crust on the element. `heat` (1,000 ms): the crust thickens on the element only (4 to 16 px); chip "calcium carbonate comes out". Caption on both: "An illustration of a water heater, not to scale." (not in the plan, which gives the heat stages no caption; written so the zoom unit of the caption fills 60%).

## What 8.5 adds to the Unit 8 color code

Everything of `handoff-8-1.md`, "The Unit 8 color code", and `handoff-8-3.md` stays. 8.5 declares in `parts/lessons/8-5/css.css` (lines 11 and 12) and `sims.html` (`EL`, line 246):

| meaning | token | light | dark | always with |
|---|---|---|---|---|
| any solid that forms (a precipitate, scale, soap scum) | `--ppt` | #7a7a7a | #808080 | an `--ink` edge; its formula or name written |
| lead(II) iodide, the only colored solid (plate) | `--pbi2` | #e8c21a | #e8c21a | an `--ink` edge; never text |
| temperature (8.3's token; "25 °C" only) | `--temp` | #b05500 | #ff9a52 | °C |
| silver atom or ion | `EL.Ag` | #a9b0ba | same | the symbol on the disc (dark label) |
| potassium | `EL.K` | #d0479b | same | the symbol (white label) |
| nitrogen (nitrate's N) | `EL.N` | #3050f8 | same | the symbol (white label) |

Contrast (`workshop/artifacts/01/contrast-8-5.txt`; WCAG 2 ratios):

| pair | light | dark |
|---|---|---|
| `--ink` edge of a solid on `--solvent` | 11.24 | 9.61 |
| `--ppt` fill on `--solvent` (solid in water) | 3.47 | 2.82 (the `--ink` edge carries it) |
| `--ppt` fill on `--card` (well, paper) | 4.29 | 3.95 |
| `--ink` edge on `--ppt` | 3.24 | 3.41 |
| `--pbi2` fill on `--solvent` | 1.39 (the edge carries it) | 6.45 |
| `--ink` edge on `--pbi2` | 8.06 | 1.49 (the fill carries it) |
| `--temp` text on `--card`, on `--slide` | 5.07, 4.97 | 7.43, 8.44 |

Element discs (same fill in both themes): `EL.Ag` label #10201c 7.71; `EL.K` white 4.15 (3 : 1 at 36 px bold); `EL.N` white 5.79. `--ppt` against `EL.Ag` (a gray solid next to a gray silver ion): ΔE76 21.2 light, 19.0 dark; ΔE00 18.3 and 16.2 (the plan asks 15 or more). `EL.K` is 54.6° of hue from `EL.Na`; `EL.N` is blue (hue 230°). `chem.js` asserts each of these.

Rules for 8.6 and later:
- A solid that forms is `--ppt` with an `--ink` edge; only a solid whose color is the lesson's point gets its own token (as `--pbi2`), and its fill or its edge must reach 3 : 1 in each theme.
- `--ppt` is near `EL.Ag` in lightness (ΔE00 16 to 18): never draw a gray solid without its edge, and keep silver ions as labeled discs.
- Number values on cards stay `--ink` (as 8.1 and 8.3); g in `--warm`, mol in `--accent` on canvas chips only.

## Data

`facts.js` copies the lesson sheet's data ("Data the deck may use", from `U2.U8` and `U2.soln` of `unit8/lesson-8-5.html`): Table 4.1 row for row, the solubilities (sodium chloride about 36 g per 100 g of water; calcium sulfate about 0.2 g per 100 g and 2.1 g per liter; silver chloride about 0.002 g per liter), the molar masses, the worked examples `we10`, `we11`, `we12`, the USGS classes, San Antonio's 198 to 316 mg/L (SAWS 2012), Shannon's radii, the riders. `chem.js` compares them with the page itself in a second tab (`U2.soln.solubility`, `U2.soln.precipitation`, `U2.U8`: HARDCLASS and hardClass, SAWS, RADII, KSP, hardMmol, the molar masses; `window.LIVE`: items, worked examples, glossary, vocabulary, anticipation guide, missions) and with the sheet's items. Every number on a slide is on a `NUM` line of `facts.js` that recomputes from the data (60 lines), or is not a quantity (a timer, a step or question number, an objective code, a slide list): `chem.js` fails on any other digit.

## Bench and checks

- The bench (`gen_scratch.py` → `scratch.html`, `scratch-check.js`): one scratch slide per stage (29: `mix` `solid` twice, in slide 10's room and in slide 13's summary room), in the room the deck gives it. **317 checks PASS** (step 01a; 287 at step 01): labels 36 px, shapes 60 px, the 12 px margin, no text cut, sub-units, the room; no label reached by a line; every play 1,000 ms or less; at rest 150 ms, 1.1 s and 3 s after entry; the overlap rule at six moments of every change; no outcome on a stage a prediction stands on; every zoom unit's crop (`fitCrops`) holding its own declared box (`meta().decl`) within 2 px, on every bench frame; the soap stages in water, the Na⁺ as spectators (none above a head, one Na⁺ radius clear of the soap, the same places on `soft`, `hard/still` and `hard`), each "−" on its own head; every verdict and well equal to the page's `U2.soln` (lesson page md5 a2544f1034ff7f92161603b6e37697af). `suite.py 8 5 --deck <scratch> --only walk,layout,contact --theme light`: 3 of 3 (29 states, max empty 35% with the gate off, 876 boxes, 0 overlaps, 29 of 29 animations instrumented).
- **Geometry (teacher's note 5), asserted on the bench and seen at full size** (`workshop/artifacts/01/still-light-*.jpg`): the tub's ring inside its wall; the heater's element through the tank's side wall by a fitting, the pipes through the top, the crust on the element only; each tube standing on the rack's base, through its top bar, water two-thirds up and the solid inside the glass on the rounded bottom (both views); every ion inside the liquid, the solid on the beaker floor; 16 wells inside the plate on a grid, the key right of the plate; every lattice sphere 84% visible or more; the funnel stem's foot inside the neck's inner walls and below its rim, the paper inside the funnel, the solid on the paper, the liquid below the neck, the paper on the pan; the riders' feet on the ground line, heights to the post's scale, the 44 in head below the mark; no soap clump moving vertically; the soap sketch inside its water; the crust thicker on `heat`, on the element only.
- `chem.js`: 359 checks (44 host-frames, 182 frames), light and dark.
- `zoomchecks.js`: 20 explicit checks on 663 zoom states (44 host-frames, 40 cover frames, 8 lone checks and 3 table-side checks, Table 4.1's rows, caption rows, model captions, the cards and rows of slides 1 to 5, 9, 13, 14, 19 to 26, the sub-units of every animation).

## What 8.6 copies from 8.5, and what it replaces

- **The `sim85` contract** is 8.3's `sim83`, renamed; copy it whole with 8.3's `fitCrops`, `enclose`, `apart` and `chipAt` (with the chip mark).
- **The two-view stage** (`tubes`): a painter that draws a `pic(yBase)` view and crossfades between a tall and a short view with `vis()`, so the picture can make room for chips without one object resizing during a tween. Record the view in `meta()` (`geo.view`) and assert the geometry in each.
- **Table 4.1 as HTML** (`gen_slides.py`, `T41`): each row a `.row` zoom unit, highlights by `cls`, the check frames keep the header, row 1 and the rows the options need. 8.6 does not need the table, but the pattern serves any reference table.
- **Struck spectators**: `.sp.strike` in `css.css` (set per frame by `cls`), a 4 px `--muted` line through `--ink` text.
- **`chem.js`'s second tab**: it opens `unit8/lesson-8-5.html` and reads `U2.soln`, `U2.U8` and `window.LIVE` there, then the deck in the first tab. Replace the data and the assertions; keep the leftover-number scan.

## Layout lessons of this render

1. **The emptiness gate (33%) binds pictures with chips.** Tall apparatus with its chips beside it left 40% to 54% of the slide empty (slides 6, 12, 16, 17). The fixes: a second, shorter view for the chips (`tubes`), the plate's own key in the empty corner (`plate`), the chips each side of the block (`lattice`), a larger road with the reaction's equation above it (`mass`). Plan a picture's chips inside its bounds.
2. **A one-line caption under the band fills less than 60% at the zoom.** "An illustration, not to scale." filled 29% and 55% of its zoom unit; "An illustration of a water heater, not to scale." fills 60% or more. Write captions of 40 characters or more, or put two lines in one row.
3. **Sup and sub glyphs leave a table cell.** Table 4.1's charges (Hg₂²⁺, PO₄³⁻) rose 11 px above their `td` at the default raise; the cells take `padding:2px 12px 0` and `sup{top:-.33em}`, the band line `line-height:1.3` with `sup{top:-.36em}`.
4. **A table beside a check must not shrink.** On slide 9's check frames the table shrank 2 px under the check card (a layout overlap). `.t41col>.tbl{flex:none}`, a smaller gap and 40 px stem text keep 6 to 8 px of room.
5. **The readability budget binds the routine and summary slides too**: slide 20's self-check row, slide 25's target lines and slide 26's Next line were tightened (36 words; prose grade 10.7). The full self-check question is in the notes.
6. **Nowrap text at the 2.2 zoom, checked by hand** (brief step 7; `workshop/artifacts/01/nowrap.txt`): every frame unzoomed and at every zoom unit after a 700 ms settle. A transform zoom shows only the unit's crop (the runtime clips the zoomed element to it), so a canvas label is judged against the crop: wholly inside or wholly outside. Judging against the slide edge flags every neighbour outside the crop.
7. **A long footer section line wraps to two lines** at 1920 × 1080 (slide 2's "Hook · Reading §8.5 (an everyday model)"); it stays inside the viewport.
8. **A neighbour's label near a sub-unit's edge can starve its crop.** `fitCrops` takes a label whole or leaves it out, and when the label it must leave out sits inside the unit's box it cuts the crop short instead; it also cuts a crop back to leave out a neighbour's shape when the unit's own shapes are not "own" (their centres outside the declared box). The zoom audit passes a starved crop that fills the screen. Step 01 found it on slide 18 (the soap pairs' crops stopped above the next pairs' "−" marks and above the chip, the tails cut off); step 01a found it on slide 2 too (the height post's crop stopped above the sign). The cure is in the layout, not the crop: keep every neighbour's label wholly outside a unit's box, put chips in a free band, and declare a box the crop can hold. The bench now asserts it for every unit of every stage, and `declcheck.js` (scratch) ran the same check on every frame of the deck (93 host-frames, 258 unit checks, 0 fails).
