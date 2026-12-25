# Unit 8 deck 8.5: handoff

Deck `unit8/slides-8-5.html`, "Solubility rules and precipitates", Lesson 8.5, TEKS C.11(D), C.9(C). 26 slides, 182 frames, two periods (slides 1 to 13, 46.5 min; slides 14 to 26, 46.75 min), 11 checks, 8 animations with 28 stages. Built from `workshop/plan/8-5.md` (revision 2) and `workshop/lessons/8-5.md` on deck 8.3's pattern; it adds `--ppt`, `--pbi2`, `EL.Ag`, `EL.K` and `EL.N` to the Unit 8 color code.

**State at step 02, 25 December 2026: final. Accepted at the gate on 25 December 2026 (deck 36c7a41d); step 02 added the blueprint lines and the registry mention, shortened slide 2's footer, moved its height-post zoom unit clear of the sign and raised two canvas texts to 4.5 : 1. Final suite in Chromium, both themes, zoom matrix on, `--strict-gaps --small-screens-warn`: 23 of 23, xcheck 117 of 117, no finding waived.** Deck md5 9c9c536eaa1347d2f108b9e314f86b27, 327,661 bytes. The parts are in `parts/lessons/8-5/`, the settings in `registry.json`. The step reports are `workshop/reports/01-deck-8-5.md`, `workshop/reports/01a-fix-8-5.md` and `workshop/reports/02-final-8-5.md`.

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
Checks beside the table: slides 7, 8 and 9 keep Table 4.1's header, row 1 and the rows the options need (2, 2 and 4 rows), the check under it, its options in one row (formulas only). Every other check stands alone on a cover. The blueprint's 8.5 lines are in, since step 02 (below, "Blueprint lines this lesson added"). The registry's 8.5 `mentions` has `"s18:15": "Who takes part?"` since step 02: slide 18's "the soap ions" note says "The Na⁺ ions stay dissolved: spectators, as on slide 15."
Footers: the left footer is the section and the reading reference; slide 2's reads "Hook · Reading §8.5 (everyday model)" since step 02 (it was "… (an everyday model)", which wrapped to two lines while a zoom cue filled the centre; layout lesson 7).
Option lists: stacked on slides 4 (Q1, Q3), 6, 10, 11, 16; one row on 4 (Q2), 7, 8, 9, 12, 15, 17, 18; slide 24's answers one option each. None wraps 2 + 1.

## The animations, stage by stage

No stage runs live: every stage is a still, and a change of stage is one eased tween of **1,000 ms or less** (`dur` in `sims.html`; with reduced motion the end state at once). What leaves fades out over the first 45% of a tween and what arrives fades in over the last 45%. A stage that moves opens at rest on its own frame and plays on the next press. Each `meta()` returns the facts `facts.js` checks (28 stages; the plan's "30" is a miscount of its own list, 3+2+3+6+3+1+5+5). Captions are HTML lines in the band under each picture, written by the animation. Every solid that forms is one neutral gray, `--ppt`, with an `--ink` edge; lead(II) iodide alone is `--pbi2`.

**`ride`** (slide 2; no caption)
- `sign` (500 ms): a water slide's stairs; at their foot a sign, "Everyone may ride." over "Except: riders under 48 in."; a height post with its mark and the chip "48 in". The mark is two strokes that meet 12 px right of the post (one line to the eye), and the post's zoom unit is its top with the mark and the chip, down to the chip's foot, about 26 px above the sign's edge: the sign stands below the chip and the 52 in rider's chip beside the mark's right end, so a unit down to the ground could never be held whole by its crop (step 01a). It is 132 px tall or more with `ub`'s 8 px, so `unit()` never grows it about its centre: its extra height goes up into the empty sky above the post, and with the crop's pad (12 px at most) the crop ends 5 px or more above the sign (step 02; at 01a the unit was 96 px tall, `unit()` grew it to 130 about its centre, and its crop showed a sliver of the sign's top edge; layout lesson 9).
- `kids` (700 ms): three riders on the ground line, heights to the post's scale, chips "52 in", "44 in", "50 in".
- `call` (800 ms): chips under them, "may ride", "must wait", "may ride"; the 44 in rider's head is below the mark.

**`home`** (slide 3; caption "An illustration.")
- `tub` (500 ms): an empty bathtub from the side, a thin ring of scum on its inner wall, chip "soap scum".
- `heater` (700 ms): beside it a home water heater cut open: tall tank, cold and hot pipes through the top, a U-shaped element through the side wall by a fitting, a crust of scale on the element only; chip "scale". The heater is one painter shared with `hard`'s `heat` stages. No word names hard water or where the solids came from (slide 3's prediction).

**`tubes`** (slide 6; caption "A drawing, not a student lab.")
- `shake/still` (500 ms): three test tubes standing on the base of a rack, through its top bar, each two-thirds full of water, named "sodium chloride", "calcium sulfate", "silver chloride", each with the same scoop of solid on its rounded bottom; chip "25 °C" in `--temp` on a `--card` fill with a `--temp` edge (step 02: the default 10% tint gave 4.42 : 1 in light; `--card` gives 5.07).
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
- Layout in room px (`SOAP`): pairs at x 144, 528, 912, 1296 (384 apart), heads at y 118, 126, 116, 124; heads 88 px each side of the pair's centre on `soft` and `hard/still`, 84 px round a Ca²⁺ (rings touching). Each head's "−" (44 px) sits on top of its own head, centred over it, its box 2 px above the ring, with a 6 px halo of `--solvent` (step 02: unseen on the water; on a clump's `--ppt` patch it keeps the mark at 11.24 : 1, 9.61 dark, where `--ink` on `--ppt` alone is 3.24 and 3.41) (the same side for every head; nearer its own head than any other ion).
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

Contrast of the final deck, both themes (`workshop/artifacts/02/contrast.txt`, step 02: tokens measured in Chromium on the built deck; WCAG 2 ratios; text needs 4.5 : 1, shapes 3 : 1 or an outline that reaches it; step 01's sheet is `workshop/artifacts/01/contrast-8-5.txt`, every row of it unchanged):

| pair | light | dark |
|---|---|---|
| `--ink` edge of a solid on `--solvent` | 11.24 | 9.61 |
| `--ppt` fill on `--solvent` (solid in water) | 3.47 | 2.82 (the `--ink` edge carries it) |
| `--ppt` fill on `--card` (well, paper) | 4.29 | 3.95 |
| `--ink` edge on `--ppt` | 3.24 | 3.41 |
| `--pbi2` fill on `--solvent` | 1.39 (the edge carries it) | 6.45 |
| `--ink` edge on `--pbi2` | 8.06 | 1.49 (the fill carries it) |
| `--temp` text on `--card`, on `--slide` | 5.07, 4.97 | 7.43, 8.44 |
| "25 °C" chip: `--temp` on its `--card` fill (step 02; the 10% `--temp` tint was 4.42 light) | 5.07 | 7.43 |
| slide 18: the "−" on a clump, `--ink` in its `--solvent` halo (step 02; without it 3.24, 3.41) | 11.24 | 9.61 |
| slide 18: the water `--solvent` on the panel; its `--ink` edge on the panel | 1.23; 13.80 | 1.50; 14.38 |
| ring `--cat` / `--an` on `--solvent` | 4.41 / 5.48 | 4.83 / 5.34 |
| chip text `--ink`, `--warm` (g), `--accent` (mol) on the chip fill | 12.05, 5.40, 7.10 | 11.01, 7.22, 6.42 |
| DOM text at full opacity, lowest of every element on every slide's last frame | 4.97 (slide 5's "°C" chip) | 6.96 |

Below 3 : 1 by luminance, kept as built (gate-accepted; reported in step 02): the ion discs that lie on a `--ppt` patch, the AgCl block of `mix` (slides 10, 13, 15) and the clumps of `hard` (slide 18). Their fills and rings against `--ppt` are 1.27 to 1.96 in light and 1.63 to 2.75 in dark (the head fill 3.25 in light); they differ from the gray patch in hue (ΔE00 16 to 34) and carry their labels (6.97 to 7.71). An `--ink` outline on a disc over a patch would bring each to 3.24 and 3.41; it was not added, since the teacher accepted the picture at the gate. The not-chosen options of an answer frame are dimmed to opacity 0.4 by the kit's shared style (2.27 and 2.47).

Element discs (same fill in both themes): `EL.Ag` label #10201c 7.71; `EL.K` white 4.15 (3 : 1 at 36 px bold); `EL.N` white 5.79. `--ppt` against `EL.Ag` (a gray solid next to a gray silver ion): ΔE76 21.2 light, 19.0 dark; ΔE00 18.3 and 16.2 (the plan asks 15 or more). `EL.K` is 54.6° of hue from `EL.Na`; `EL.N` is blue (hue 230°). `chem.js` asserts each of these.

Rules for 8.6 and later:
- A solid that forms is `--ppt` with an `--ink` edge; only a solid whose color is the lesson's point gets its own token (as `--pbi2`), and its fill or its edge must reach 3 : 1 in each theme.
- `--ppt` is near `EL.Ag` in lightness (ΔE00 16 to 18): never draw a gray solid without its edge, and keep silver ions as labeled discs.
- Number values on cards stay `--ink` (as 8.1 and 8.3); g in `--warm`, mol in `--accent` on canvas chips only.

## Data

`facts.js` copies the lesson sheet's data ("Data the deck may use", from `U2.U8` and `U2.soln` of `unit8/lesson-8-5.html`): Table 4.1 row for row, the solubilities (sodium chloride about 36 g per 100 g of water; calcium sulfate about 0.2 g per 100 g and 2.1 g per liter; silver chloride about 0.002 g per liter), the molar masses, the worked examples `we10`, `we11`, `we12`, the USGS classes, San Antonio's 198 to 316 mg/L (SAWS 2012), Shannon's radii, the riders. `chem.js` compares them with the page itself in a second tab (`U2.soln.solubility`, `U2.soln.precipitation`, `U2.U8`: HARDCLASS and hardClass, SAWS, RADII, KSP, hardMmol, the molar masses; `window.LIVE`: items, worked examples, glossary, vocabulary, anticipation guide, missions) and with the sheet's items. Every number on a slide is on a `NUM` line of `facts.js` that recomputes from the data (60 lines), or is not a quantity (a timer, a step or question number, an objective code, a slide list): `chem.js` fails on any other digit.

## Bench and checks

- The bench (`gen_scratch.py` → `scratch.html`, `scratch-check.js`): one scratch slide per stage (29: `mix` `solid` twice, in slide 10's room and in slide 13's summary room), in the room the deck gives it. **317 checks PASS** (step 01a, and again in step 02 after its fixes; 287 at step 01): labels 36 px, shapes 60 px, the 12 px margin, no text cut, sub-units, the room; no label reached by a line; every play 1,000 ms or less; at rest 150 ms, 1.1 s and 3 s after entry; the overlap rule at six moments of every change; no outcome on a stage a prediction stands on; every zoom unit's crop (`fitCrops`) holding its own declared box (`meta().decl`) within 2 px, on every bench frame; the soap stages in water, the Na⁺ as spectators (none above a head, one Na⁺ radius clear of the soap, the same places on `soft`, `hard/still` and `hard`), each "−" on its own head; every verdict and well equal to the page's `U2.soln` (lesson page md5 a2544f1034ff7f92161603b6e37697af). `suite.py 8 5 --deck <scratch> --only walk,layout,contact --theme light`: 3 of 3 (29 states, max empty 35% with the gate off, 876 boxes, 0 overlaps, 29 of 29 animations instrumented).
- **Geometry (teacher's note 5), asserted on the bench and seen at full size** (`workshop/artifacts/01/still-light-*.jpg`): the tub's ring inside its wall; the heater's element through the tank's side wall by a fitting, the pipes through the top, the crust on the element only; each tube standing on the rack's base, through its top bar, water two-thirds up and the solid inside the glass on the rounded bottom (both views); every ion inside the liquid, the solid on the beaker floor; 16 wells inside the plate on a grid, the key right of the plate; every lattice sphere 84% visible or more; the funnel stem's foot inside the neck's inner walls and below its rim, the paper inside the funnel, the solid on the paper, the liquid below the neck, the paper on the pan; the riders' feet on the ground line, heights to the post's scale, the 44 in head below the mark; no soap clump moving vertically; the soap sketch inside its water; the crust thicker on `heat`, on the element only.
- `chem.js`: 359 checks (44 host-frames, 182 frames), light and dark.
- `zoomchecks.js`: 20 explicit checks on 663 zoom states (44 host-frames, 40 cover frames, 8 lone checks and 3 table-side checks, Table 4.1's rows, caption rows, model captions, the cards and rows of slides 1 to 5, 9, 13, 14, 19 to 26, the sub-units of every animation).

## Blueprint lines this lesson added (step 02)

`unit8/blueprint.html`, LF line endings, the objective wording unchanged; the diff is `workshop/artifacts/02/blueprint-edits.diff` (11 lines changed), equal to step 01a's scratch blueprint:
- a, the Teach line: "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.5;" (was "8.1, 8.2 and 8.3");
- b, section `l85`, the objectives table's head: `<th style="width:12%">Slides</th>` after Reading;
- c, rows 8.5.1 to 8.5.4, a last cell each: `6 to 9`, `10 to 12`, `15, 16`, `17 to 19`;
- d, the "Models and missions" card: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the `unit6` form's deck line), on its own line before `</ul>`;
- e, the matrix: C.11(D) "Deck 8.5, slides 6 to 12, 15 to 19"; C.9(C) mass relationships "Deck 8.5, slides 17 to 19";
- f, the note under the matrix: "(Lessons 8.1, 8.2, 8.3 and 8.5 so far)".
The 8.4 and 8.6 workshops edit the same shared lines (a, f) on their own branches; the merge joins them. xcheck reads the lines with the registry's `form: "unit6"` and `teks_rows` {C.11(D): 8.5.1 to 8.5.4, C.9(C): 8.5.4}: 117 of 117 (`XCHECK_DRY=1` before and after: only the `l85` block changes; 8.1, 8.2 and 8.3 read byte-identical, `workshop/artifacts/02/xcheck-dry-*.txt`). The registry's mention `"s18:15": "Who takes part?"` came in the same step.

## What later lessons copy from 8.5, and what they replace

- **The `sim85` contract** is 8.3's `sim83`, renamed; copy it whole with 8.3's `fitCrops`, `enclose`, `apart` and `chipAt` (with the chip mark). Copy: `sim85(name, stages, params, paint, {dur, facts, cap, scene})`, the painter returning `[box, label]` pairs as its zoom units, `meta()` with the stage, `dur`, the caption and the facts. Replace: the painters, the facts, the captions and the stage names.
- **The shared heater painter**: `heater(g, x, yF, H, t, st)` draws the tank cut open, the pipes through its top, the element through its side wall by a fitting and a crust of thickness `t` on the element only; it returns its box, its geometry (`geo`, for the bench's checks) and a leader anchor. `home` (slide 3, `t` 8) and `hard`'s `heat` stages (slide 18, `t` 4 to 16) call the same painter, so the two pictures never disagree. Copy the pattern (one painter, many hosts, its geometry returned) for any object that recurs in a deck; replace the drawing.
- **The declared-box record**: `meta().decl`, each zoom unit's own box as the painter declared it, before `ub`, `unit()`, `enclose`, `apart` and `fitCrops` touch it (`sims.html`, `sim85`'s `meta`). Copy it unchanged into any copy of the contract: it costs one line and lets a check see what the crop was meant to hold.
- **The crop assertion**: on every bench frame, each crop `units()` returns holds its own `decl` box within 2 px, with labels and counts matching (`scratch-check.js`, the check after the stage checks), and the same over every frame of the deck in both themes at 1920 × 1080 and 1366 × 768 (`workshop/artifacts/01a/scripts/declcheck.js`, a scratch script). Copy both; replace nothing but the paths. The next heading tells the kit's owner what it found.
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
7. **A long footer section line wraps to two lines while zoomed.** The footer's grid gives the zoom cue ("Zoom 3 of 5 · Blank ▶ next · Back ▶ exit") its width and splits the rest between the two sides; slide 2's "Hook · Reading §8.5 (an everyday model)" was 11 px too long for its side while the cue read "Zoom k of N · Blank ▶ next · Back ▶ exit", and wrapped in 10 of the deck's 845 states (slide 2's first and last zoom unit on each of its five frames), at 1920 × 1080 and 1366 × 768 alike (the stage scales as a whole). Step 02 shortened it to "Hook · Reading §8.5 (everyday model)" (24 px to spare). Every footer of the deck, at rest and in every zoom state at 1920 × 1080 and 1366 × 768 (845 states each), is now one line (`workshop/artifacts/02/footer-zoom.txt`); the tightest is "Hard water · Reading §8.5.4", with 5 px to spare in its tightest state. Keep a left footer to about 34 characters.
8. **A neighbour's label near a sub-unit's edge can starve its crop.** `fitCrops` takes a label whole or leaves it out, and when the label it must leave out sits inside the unit's box it cuts the crop short instead; it also cuts a crop back to leave out a neighbour's shape when the unit's own shapes are not "own" (their centres outside the declared box). The zoom audit passes a starved crop that fills the screen. Step 01 found it on slide 18 (the soap pairs' crops stopped above the next pairs' "−" marks and above the chip, the tails cut off); step 01a found it on slide 2 too (the height post's crop stopped above the sign). The cure is in the layout, not the crop: keep every neighbour's label wholly outside a unit's box, put chips in a free band, and declare a box the crop can hold. The bench now asserts it for every unit of every stage, and `declcheck.js` (scratch) ran the same check on every frame of the deck (93 host-frames, 258 unit checks, 0 fails; again in step 02 in both themes at both sizes, 0 fails).
9. **A crop can also reach past its declared box onto a neighbour.** `unit()` grows a box narrower than 250 px and lower than 130 px about its centre, and `fitCrops` then pads it by up to 12 px. Slide 2's height-post unit (96 px tall at 01a) grew to 130 px, half of it downward, and its crop showed a sliver of the sign's top edge. The crop assertion (lesson 8) does not see this: the crop still holds its declared box. Step 02 made the unit 132 px tall with its extra height above the post, so nothing grows downward. When a unit sits just above or beside a neighbour, declare it at least 250 px wide or 130 px tall (with `ub`'s 8 px), growing it on the free side, and look at its zoom shot.
10. **The soap sketch (step 01a)**: draw the medium the particles are in (the `--solvent` body of water, `G('hard').water`) and assert that every part lies inside it; place spectator ions (the eight Na⁺) at fixed, varied places away from what reacts, one ion radius or more from every head, tail, Ca²⁺ path and patch, and outside every group's zoom unit; put each charge on the same side of its own ion (on top of each head), nearer it than any other ion; a group's zoom unit is the union of what the group draws, so its crop shows both tails whole. A chip goes in a free band of the picture (right, below pair 4), never across a group's box.

## For the kit's owner: zoom crops cut short

A note for a kit session. 8.5 changed no audit and asks for no change here; it records what it found and how a deck can check itself.

**The finding.** `fitCrops` (8.3's, which 8.5 copies unchanged, and the lessons that copy `sim83`) never slices a label: when a neighbour's label lies across a sub-unit's crop it moves the crop's edge to leave the label out, and when the only way to leave it out is to cut into the unit's own box, it cuts the crop short. The crop then shows part of what the unit is about (the top of a pair of soap ions without their tails; a post without its foot). The zoom audit measures the crop it is given: it checks that the zoomed crop sits inside the slide, above the footer, and fills 60% of the width or height, all of which a cut-short crop does. Nothing in the kit compares a crop with the box the painter meant it to hold, so the audit passes it. Only a look at each sub-unit's zoom shot finds it.

**8.5's nine cases before 01a** (`declcheck.js` on step 01's `sims.html` with `meta().decl` added; `workshop/artifacts/01a/declcheck.txt`): 9 of 258 unit checks, in two places.
- Slide 2, `ride`, "the height post", on all five frames (s2f0 `sign`; s2f1, s2f2 `kids`; s2f3, s2f4 `call`): crop [656, 66, 894, 198] (on `sign`) and [656, 66, 855, 198] against a declared box [664, 74, 886, 433]. The box ran from the post's top to the ground; the sign's labels lie below the "48 in" chip and the 52 in rider's chip beside the mark's right end, so the crop stopped 235 px above the box's foot, and on the riders' frames 31 px short of its right side.
- Slide 18, `hard`, "soap pair 2" and "soap pair 4", on frames 5 and 6: crop [380, 92, 712, 352] and [1080, 92, 1412, 352] against [388, 100, 704, 430] and [1088, 100, 1404, 430]. The chip "a solid: calcium stearate (soap scum)" reached into both boxes, so each crop stopped 78 px above the tails' ends.
- One more, on slide 18's pair 3 at step 01 (frames 2 and 3, the neighbours' "−" marks), was found by eye and fixed before `decl` existed; the bench's negative test (step 01's `sims.html`) fails 7 checks, 4 of them crop checks (`workshop/artifacts/01a/bench-negative-test.txt`).
- The step 01 zoom audit passed every one of them, as it had passed pair 3 (fill 94%).

**The bench check, and how another deck adopts it.**
1. **Record the declared boxes.** In the lesson's copy of the `sim83` contract, `meta()` returns `decl`: for each zoom unit the painter returns, `{label, x0, y0, x1, y1}` as the painter declared it, before `ub`, `unit()`, `enclose`, `apart` and `fitCrops` (8.5: `sims.html`, in `sim85`, one line: `decl=U0.filter(Boolean).map(([b,l])=>({label:l,x0:r2(b.x0),y0:r2(b.y0),x1:r2(b.x1),y1:r2(b.y1)}))`). It changes no pixel.
2. **Assert on the bench.** For every bench frame: the units `units()` returns and `decl` have the same count and labels, and each crop holds its declared box within 2 px (8.5: `scratch-check.js`, `each zoom unit's crop holds its own declared box within 2 px`).
3. **Assert on the deck.** The same over every frame of the built deck, in both themes, at 1920 × 1080 and 1366 × 768 (`workshop/artifacts/01a/scripts/declcheck.js`: `DECK=<deck> OUT=<dir> node declcheck.js light|dark [W H]`; it reads `Deck.sims[id].meta().decl` and `units()` on each visible animation host). 8.5's final deck: 93 host-frames, 258 unit checks, 81 distinct units, 0 fails in each of the four runs (`workshop/artifacts/02/declcheck.txt`).
4. **When it fails, fix the layout, not the crop**: move the neighbour's label out of the unit's box, put the chip in a free band, or declare a box the crop can hold (layout lesson 8).
- What it does not catch: a crop that reaches **past** its declared box (layout lesson 9: `unit()`'s minimum size grows a small box about its centre, onto a neighbour). Comparing the crop with its declared box from the other side (the crop minus the box holds no neighbour's ink) would catch that too.
- A kit-wide version would need every lesson's contract to report `decl`. Lessons built before 8.5 do not, so the zoom audit could only run it where `meta().decl` exists (and warn elsewhere). That choice is the kit's.
