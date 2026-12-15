# Unit 6 deck 6.2: handoff

**Deck.** `unit6/slides-6-2.html`, Lesson 6.2 Types of reactions and the activity series (TEKS C.9(A)): 26 slides, 201 frames, 11 checks
(slides 6 to 12 and 15 to 18) and 3 Predict-now questions on slide 4 (revisited on slide 24); period 1 = slides 1 to 13 (45.75 min),
period 2 = 14 to 26 (45.75 min), per-slide minutes in `parts/lessons/6-2/budget.json`. Built by `python3 build.py 6 2` from
`parts/shared/` and `parts/lessons/6-2/` (markers `01-head-62`, `css-62`, `02-runtime`, `02b-shared`, `sims-62`, `slides-62`); audited by
`python3 suite.py 6 2 --theme both` (add `--matrix` once per workshop). The rejected older deck is `unit6/old-slides/slides-6-2.html` and
is never read; `unit6/old-slides/README.md` ends with the active-deck line "The active decks live in `unit6/` (`unit6/slides-6-1.html`,
`unit6/slides-6-2.html`). The 6.3 to 6.6 decks in `unit6/` are still the earlier versions and move here when they are rebuilt." Decks
6.3 to 6.6 start from this file and from `docs/handoff-6-1.md` (engine, templates, the equation painter, the bench, the motion rules,
the Unit 6 color code).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.2 the timers are on slides 3 (60 s, the launch's starter), 13 and 14 (90 s), 19 (4 min, the you-do), 21 to 23 (30, 60 and 90 s
each: think, talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-2/sims.html`; the bench is `gen_scratch.py`, 91 scratch slides covering every stage and every room the
deck shows it in, checked by `scratch-check.js` (820 assertions); `chem.js` checks every placed stage against the independent
recomputation in `facts.js`, which reads the reading's own entries from `unit6/reading-6-2.html`, and 6.1's `mgo` from
`unit6/reading-6-1.html`). 88 stages:

| Animation | Stages | Slides |
|---|---|---|
| partners (19) | hook/two, /join, /split, /cut0, /cutin, /couples, /swap (dancers, no chemistry, count chips); pattern/synth0, /synth, /decomp0, /decomp, /single0, /single, /double0, /double, /comb0, /comb, /quiz, /quizans (letter tiles under the pattern line; each `0` stage is its pattern's start at rest, brief 02c) | 2, 6 |
| railWeld (4) | gap, clamp, pour, trim (the weld as a rail crew sees it, see below; "Molten iron" then the chip "about 2500 °C") | 3, 18 (`clamp` then `pour` in `s18-weld`, over the scene's host) |
| rxnTypes (36) | hcl/start, /break, /move, /form; mgo/start, /form (slide 7's burning magnesium); s1/eq, /ans; h2o2/start to /form; lime/eq, /tally; halogen/start to /form; sodium/eq, /ans; silver/start to /form; silver/eqs, /solid; methane/start to /form; co/subject, /answer; thermite/start, /move, /form, /eqs | 7 to 11, 18 |
| sortFlow (6) | zn, zn/no, zn/yes, none, s3, s3/ans (the reading's five questions as a ladder, "1." to "5.") | 12 |
| balBench (19) | propane/skeleton, /C, /H, /O, /check; ethanol/skeleton, /last, /C, /H, /O, /check; thermite/skeleton, /Al, /Fe, /O; cuo/skeleton, /balanced; kclo3/skeleton, /balanced | 15, 16, 19 |
| metalSwap (4) | zn/start, zn/after, cu/start, cu/after (the two beakers) | 17 |

Every tally, coefficient check, type label and "will it react" claim is computed in `sims-62` from the formulas and the lesson's
constants; `facts.js` recomputes each one with its own parser, its own classifier (the reading's five questions in order) and the
reading's series table. One painter draws every equation (6.1's: formulas `--ink` with true subscripts, coefficients `--e` bold, state
symbols `--muted`, 36 px or more). The check frames stage the subject without its answer (`pattern/quiz`, `s1/eq`, `lime/eq`,
`sodium/eq`, `silver/eqs`, `co/subject`, `s3`, `ethanol/skeleton`, `cuo/skeleton`, the series card with only Cu outlined,
`thermite/eqs`); `chem.js` asserts that no answer is on the canvas. Slide 13's summary table builds one row per press and zooms by row.

**Equations never break mid-side** (brief 02a item 4, the teacher's remark on slides 9 and 19). Every equation in the HTML text (cards,
rule cards, checks, options, feedback, answers, you-do rows, prompts, samples, tables, the word bank of slide 22) is wrapped by
`gen_slides.py` `eqwrap` into two no-wrap spans, `.nw.eql` (the left side with its arrow) and `.nw.eqr` (the right side with its end
mark), so it stands on one line or breaks once, right after its arrow; an equation that starts mid-sentence may move to its own line
(slide 19's third you-do row breaks after its arrow; the check questions of slides 6 and 8 now take three lines, so their option rows
have 2 px padding above and below instead of 4, `css.css`, to keep the card inside the side column). 49 equations are wrapped; the text is unchanged. The canvas painters (`eqLay`,
the bench and the sorter) already split only at the arrow. `chem.js` asserts on every frame, in both themes at 1920 × 1080, that every
shown side is one line box and no shown arrow stands outside an `.eql` (light and dark: 201 frames, 342 sides, none broken), and that no
drawn canvas line with an arrow or a " + " starts with either or ends with a "+".

**Item numbers carry a dot** (brief 02a item 6): the five ladder questions ("1. A fuel and O₂, giving CO₂ and H₂O?" to "5. Two
compounds on each side, partners swapped?", `sims-62` `QS`, `facts.js` `QUESTIONS`) and slide 15's fixed-order rows ("1." to "5.",
`ordl`); slide 19's you-do rows already read "1." to "3.". Objective numbers (6.2.1), "Question 1" and "Checkpoint 1" stay as they are.

**Live stages, reduced motion and the motion rules.** 6.2 has no live stage. The rule (brief 02c, the teacher's remark of 2026-12-15): a stage
that moves tiles or atoms opens at rest on its own frame and plays on the press. Slide 6's five patterns each take two frames (f2 to
f11, 0.125 min each): the start frame (`pattern/synth0`, `/decomp0`, `/single0`, `/double0`, `/comb0`: the pattern line and every tile
at its reactant place, the play stage's picture at k = 0, faded in, no tile moving) and the play frame (label "the move", note "The press
plays the move: <the line>."), where the next press plays the move; slide 7's `mgo/start` then `mgo/form` work the same way. Slide 18's
weld (brief 02d, the teacher's "Do the same for the slide 18 weld pour") takes two frames too: f8 `clamp` at rest (the mold clamped
around the gap, the crucible above; 0.25 min; the band `s18-roww` shown without its caption, so the weld's room does not change at the
press) and f9 `pour` (0.25 min; the caption `s18-pw` "The iron forms as a liquid near 2500 °C. It joins the rail ends.", label "pour",
arrives with the pour), as slide 3's `clamp` then `pour`. `chem.js`
reaches slide 6 by PageDown with motion on in both themes and checks the tiles at their reactant places (150 ms, 1100 ms, 3 s) and at
their product places after the move; on slide 18 it checks that nothing pours on f8 (150 ms, 1100 ms, 3 s; `railWeld`'s
meta `pourF` 0) and that the pour runs on f9 and ends with the iron in. Every stage is a tween of 600 to 900 ms (the weld's
`pour` 1.6 s) to a still picture (where two dancers would pass, the movers fade out and back in at their new places; the pattern tiles move on per-letter
paths), except the scene regroups, which keep 6.1's rules: each key segment eases in and out on its own, lasts 1.0 s or more and
peaks at 400 px/s or less; the atoms rest at every key; where a straight path would carry a sphere through another, the path curves
in the plane of the screen (`SCN` `bends`, a cubic offset per pivot atom); a press during a regroup does not jump (the motion finishes
along its own path, rests 0.3 s, 288 ms measured, then goes on); a scene's first frame shows its start key at once, and only Next
regroups forward (a slide entry, Back or a jump draws the key at once). Measured on the bench (report 01b; halogen, silver and mgo
report 02a): hcl 1.0, 1.7 and 1.0 s (peak 375.4 px/s), h2o2 1.0, 2.2 and 1.0 s (372.1), halogen 1.0, 2.0 and 1.0 s (370.8), silver
one segment of 1.2 s (374.3; no bond breaks, so `start` and `break` hold the same places, and `move` and `form` too), methane 1.0, 1.55
and 1.0 s (377.4). `mgo` (slide 7) runs from `start` to `form` on one press through `break` and `move` (6.1's way: its `move` caption
is electron transfer only), 1.0, 1.0 and 1.0 s with 0.3 s rests (peak 228 px/s); the lower O atom curves right of the upper one from
break to move (`bends`), so the two never overlap. Thermite has three stages: its `break` caption in the
reading is electron transfer only, so the deck does not stop there; the press from `start` to `move` runs through `break` (`start` and
`break` hold the same places), rests 0.3 s and goes on; the break → move segment runs 1462 ms at a peak of 375 px/s, move → form 1.0 s
(43 px/s). The charge badges fade out as the spheres leave a key and back in at the next (none is drawn mid-regroup). Under reduced
motion every stage is its end state, a scene shows each key without a glide, and Back restores the state exactly.

**The scenes.** `sims-62` copies the reading's `MOLS` (H₂, O₂, Cl₂, Br₂, HCl, CO, H₂O, CO₂, CH₄, H₂O₂; NIST CCCBDB), `IONS` (K⁺, Br⁻,
Cl⁻, Ag⁺, Na⁺, NO₃⁻, Fe³⁺, O²⁻, Al³⁺, Al, Fe, and 6.1's Mg and Mg²⁺; drawn, each the size of its element's atom) and the `RX` scenes
`hcl`, `h2o2`, `halogen`, `silver`, `methane` and `thermite`, plus `mgo` copied from the 6.1 reading (`unit6/reading-6-1.html`, the
same entry as 6.2's; `facts.js` reads it there and checks that 6.1's `O2` and `SOLID_CAP` equal 6.2's), with their sources, atom maps (each product atom is a named reactant atom), `lab`
switches and `say` lines; `facts.js` proves that no atom is lost, repeated or changed, the tally never changes and the total charge is
0 at every key. The reading's view {yaw −10°, pitch 14°}, four keys (start, break, move, form), no perspective, no sticks; every sphere
has the full Cordero 2008 covalent radius (H 31, C 76/73/69 pm by its bonds, N 71, O 66, Na 166, Cl 102, K 203, Br 120, Ag 145, Al 121,
Fe 132, Mg 141 pm), ions their atoms' radii, bond lengths from the coordinates. Mg is `#86b81e` (5.4's).
- **Scales** (`SCN` `k`, one per scene at every key, reported by `meta()`): the deck's scale 0.968 px per pm (a hydrogen sphere 60 px
  across) for `hcl`, `h2o2`, `methane` and the CO model (`MOLS.CO`, slide 11). A scene that cannot fit its room at that scale is drawn
  at the largest scale that fits every key with its badges, never with its smallest sphere under 60 px across (the floor): `halogen`
  0.48 (floor 0.294; Cl 97.9, Br 115.2, K 194.9 px), `silver` 0.52 (floor 0.455; O 68.6, N 73.8, Cl 106.1, Ag 150.8, Na 172.6 px),
  `thermite` 0.47 (floor 0.455; O 62, Al 113.7, Fe 124.1 px), `mgo` 0.79 (O 104.3, Mg 222.8 px; the width of slide 7's room, 717 px,
  binds: the scene is 694 px wide with its badges). The room is the picture area left of 6.1's 691 px side column and above
  the caption band (749 × 461 px on slides 10 and 18, 749 × 499 on slide 9, less the 12 px panel margin; thermite 717 × 429 on frames 0
  to 3; slide 7's `mgo` 717 px wide beside the side column over the tight three-row band `c3 tight`). Extents at start / form (px): hcl
  567 × 384 / 522 × 262, h2o2 617 × 283 / 649 × 459, methane 681 × 265 / 375 × 414, halogen 712 × 394 / 695 × 403, silver 703 × 173 /
  703 × 173, thermite 470 × 358 / 480 × 375 (with its badges over all keys 490 × 423), mgo 694 × 223 / 694 × 223.
  Sizes compare within one scene; the notes of slides 9, 10 and 18 say so.
- **Re-placed particles** (`SCN` `moves`, pm added to the reading's places, the same at every key that uses the place; "r2" the third
  reactant instance, "p3" the fourth product instance). The data notes allow it: "The reaction scenes show which atoms end up where, not
  the spacing of particles in a crystal or a solution." Brief 02a (item 3) re-placed `halogen` and `silver` so that each ionic compound
  reads as one unit (see Charge badges). `halogen`: K⁺ r1/p0 (291.5, −127, 48.4) and r3/p2 (663.6, −127, 188), Br⁻ r2 (465.9, −46.4,
  90.5) and r4 (838, −46.4, 230.1), Cl⁻ p1 (448.9, −29, 83.1) and p3 (821, −29, 222.7): KBr and KBr side by side on one row, then KCl
  and KCl; Cl₂ r0 (849.3, 142.7, 85.8) above the second unit and Br₂ p4 (233.8, 142.7, −22.7) above the first, each turned (0, 0, 90) to
  lie along the row, raised 50 pm by the orchestrator's slide 9 ruling so that no badge sits just under them (badge clearance below); `bends` for Cl 0.1 and Br 4.0 on break → move. `silver`: Ag⁺ r0 (466.7, −250.7, 59.7), NO₃⁻ r1 (608.4, −291.4,
  130.3) / p1 (926.7, −291.4, 186.4), Na⁺ r2/p2 (1031.8, −271.1, 245.6), Cl⁻ r3 (540.2, −209, 178.5): AgNO₃ and NaCl (as Cl⁻ Na⁺) on one
  row; at move and form AgCl p0 (275.7, −0.7, 59.7) / p3 (270, 41, 97) where AgNO₃ was, its ions at the reading's 277 pm "as in the
  crystal", and NaNO₃ where NaCl was; `bends` for Ag 1.0 and Cl 3.0 (Cl⁻ dips under NO₃⁻ as NO₃⁻ rises over it). `mgo` (slide 7): Mg
  r0 (−43, 13.1, 0) and r1 (43, −13.1, 0), Mg²⁺ p0 (−73, 73.1, 0) and p2 (73, −73.1, 0), O²⁻ p1 (−84.5, 141.8, 0) and p3 (91.2, 12.5,
  0): the two Mg atoms where the units form, O₂ between them; at form each O²⁻ beside its Mg²⁺ at the reading's 211 pm, the unit's
  tops level. `methane`: the two waters p1 (136, 28) and p2 (−136, 28). `thermite`, the one scene re-placed ion by ion: Fe³⁺ r0 (260,
  90) and r1 (260, −24), O²⁻ r2 (252.4, 33), r3 (267.6, 33), r4 (260, 163), and at move and form Al³⁺ p0 (260, 90) and p1 (260, −24),
  O²⁻ p2 (267.5, 33), p3 (252.5, 33), p4 (260, 152): the reading's arrangement kept (the two metal ions between the oxide ions, one
  oxide above), spread until the ions touch (Fe–O 198 pm, Al–O 187 pm, the sums of the radii); the two Al atoms r5 (−625, −287) and r6
  (145, −137) and the two Fe atoms p5 (−625, −325) and p6 (145, −175) stand at the lower sides of the oxide unit, not fully below it, so
  that every charge badge sits beside its own ion at 0.47 (call 9; the alternative is scale 0.4545 with the atoms fully below). `hcl`
  and `h2o2` move nothing. Rigid turns only (`turns`, Euler degrees): CH₄ r0 (132, 196, 76), the S4 view (call 6), so no H sits over the face of the C; the waters of `h2o2` and
  `methane` (−14.2, 0, 0) so each stands mirror-symmetric about its H–O–H bisector (0 px, 0° measured).
- **Gaps and visible discs.** At every key no two particles come within 12 px (16 px built into break and move); at start and form
  separate particles stand 60 px or more apart (the teacher's 6.1 remark; the ions of one formula unit count as one particle): hcl 311.6
  / 126.9, h2o2 220.9 / 136.5, halogen 63.7 / 82.5, silver 79.2 / 83.2, methane 99.7 / 66.3, thermite 64.6 / 69.5, mgo 76.7 / 62 px. Every sphere at
  every key shows 85% or more of its disc and its whole symbol, with one named exception (`facts.js` `FLOOR_EXC`, call 6): at
  `methane/start` the two back H of CH₄ (0.3 H and 0.4 H) show 0.766 and 0.769 of their discs, symbols whole, each named at the floor
  0.76. Call 6 now reads: the S4 view, no H over the C face, the two back H at 0.766 and 0.769 named in `FLOOR_EXC`. Brief 02a item 5
  asked for no H over the face of the C and every H at 85%; no rigid turn meets both (every turn that gives all four H 85% puts one over
  the C), and the orchestrator ruled for the turn (132, 196, 76) (report 02a). `facts.js` `ch4Check` (`CH4_FLOOR` 0.76): at every key
  where CH₄ is whole (start and break) no H centre lies inside the C disc (the closest 0.7 px outside its edge), every H shows 0.76 or
  more and its whole symbol; `chem.js` asserts it on slide 11 in both themes and `scratch-check.js` on the bench.
- **Captions.** Every scene carries "A model: real reactions involve vastly more particles. The motion is schematic."; `halogen` and
  `silver` add "Ions are drawn the size of their atoms. The water around them is not shown." (the reading's `ION_CAP`, cut);
  `thermite` adds "Ions are drawn the size of their atoms. One formula unit stands for a whole crystal." (`SOLID_CAP`, cut); every frame
  that draws an ion carries "Atom colors show the element, not the charge." In 6.2 the model and ion captions are HTML labels in the
  band under the picture (`p.simcap.lbl`, 34 px), not canvas text as in 6.1; CAP is `p.simcap`. The step captions are the reading's `say`
  lines cut to the register, never new sentences. Electron transfer is not on screen: the reading's "gives one electron" and "gives
  three electrons" lines are in the notes of slides 9 and 18 only, for 6.3.
- **Charge badges.** One per ion (one per polyatomic ion), `--cat` (+) or `--an` (−) with `--on-ion` text ("+", "−", "3+", "2−"),
  switching where the reading's `lab` switches (halogen Br⁻ at start and break, Cl⁻ at move and form; thermite Fe³⁺ at start, Al³⁺ at
  move and form). Each badge sits beside its own ion: its edge-to-edge gap to its own particle is at most one third of its gap to any
  other sphere (`facts.js` `badgeGaps`; 51 badges at 12 bench keys; largest ratio 0.33; the upper Al³⁺ at
  `thermite/form` passes at 0.326). `BADGE_EXC`, the list of named exceptions to that rule, is empty, and `chem.js` asserts it. "Not
  between" (`badgeBetween`, `BETWEEN_PAD` 12): every thermite badge on slide 18 stands 12 px or more clear of any segment joining two
  spheres outside its particle (smallest margin 12.1 px), asserted on frames 0 to 5. On slides 7, 9 and 10 (mgo, halogen,
  silver) each ionic compound reads as one unit (brief 02a item 3; it replaces call 10): its ions sit side by side on one row, each
  badge sits on top of its own ion, straight above its centre (a polyatomic ion: above its atoms' centroid) and touching it (1 px,
  `unitPass`), and a unit's two badges stand level (largest difference 0.2 px); a dissolved unit's ions stay 12 px or more apart and
  closer to each other than to any other particle (halogen 20.6 to 23.1 px inside, 63.6 or more outside; silver 19.6 to 28 inside,
  79.2 or more outside), AgCl at 277 pm (15.6 px) and MgO at 211 pm; units stand 60 px or more from every other particle at start and
  form (Cl₂, Br₂ and NO₃⁻ each count as one). `facts.js` `unitCheck` holds the rule; `chem.js` asserts it on the 17 deck frames of the
  three scenes and `scratch-check.js` on the bench. The placement passes are `thirdPass`, `unitPass` (halogen, silver, mgo) and
  `fixPass` (thermite) in `sims-62`; "not between" is still measured and listed for the other scenes.
  Badge clearance (the orchestrator's slide 9 ruling): in halogen, silver and mgo every badge's disc edge stands 24 px or more
  (`facts.js` `BADGE_CLEAR`, `badgeClear`) from the disc edge of every sphere outside its own ion, so no badge sits just under a
  neutral molecule; `chem.js` asserts it on every scene frame in both themes (64 badges each) and `scratch-check.js` at every bench key
  (36 badges); smallest margins halogen 30 px (Cl⁻ to Br₂, form), silver 71.9 px, mgo 65.1 px.

**Safety badges** (plan section 7; 6.1's rule with one 6.2 case). The reading's line on every frame that shows its reaction, a scene, a
drawing, a bench or a check subject: burning magnesium "Teacher demonstration only: do not stare at the light."; fuels (methane,
propane, ethanol) "Fuels burn only in a lab burner or a teacher demonstration."; sodium in water "Teacher demonstration only.";
thermite and its copper(II) oxide form "Thermite is never done by students: a simulation or a video."; silver nitrate "Silver nitrate
stains skin: gloves and eye protection." (the 6.1 reading's line; the 6.2 reading gives none). New in 6.2: a scene or drawing of a
reaction the reading gives no line for (the `hcl`, `h2o2` and `halogen` scenes, the two beakers) carries "Simulation only." (the
blueprint's SEP 1(C) wording, confirmed by the teacher); a bare equation with no line carries none (limestone, zinc in hydrochloric
acid, N₂ + H₂, KClO₃, CaCl₂ + Na₂CO₃, CO₂ + 4H₂). Check and answer frames of a reaction already shown with its badge on the same slide
carry none (slides 10, 11, 18; call 1); a reaction first shown on its check frame keeps it (slide 9 sodium, 15 ethanol, 16 copper(II)
oxide). Carbon monoxide's line "No class activity makes CO." is drawn on the canvas in the `co/answer` picture (call 7), as are the
badges of `railWeld` and `metalSwap` (a dashed `--muted` tag); every other status badge is an HTML `.sbadge` (`--muted`, dashed outline,
icon) in the band or the side column. The reading's full safety lines are in the notes of each reaction's first frame and in the cover
notes.

**The activity series.** An HTML card on slide 17 (`s17-ser`, a `.tbl.ser` on a cover over the picture area from frame 5): the label
line "The activity series of metals, most reactive first" and four rows read across, "Li, K, Ba, Sr, Ca, Na", "Mg, Al, Zn, Cr, Fe, Cd",
"Co, Ni, Sn, Pb, H₂", "Cu, Hg, Ag, Pt, Au" (the reading's table, CK-12 11.8), a thin `--line` rule after H₂; the two metals compared
are outlined (`--ink`, 3 px) by the frame's classes with the words "Zn is above Cu" (the check frame: Cu alone; its answer "Fe is above
Cu"). It zooms as one unit (fill 0.855, call 5): the runtime keeps only the outermost unit. The `metalSwap` beakers (5.4's container
style) fill the panel, 19% and 81% across, 240 × 276 px each: a gray zinc strip in blue copper(II) sulfate solution, then a red-brown
"copper coating" and "the blue fades"; a copper wire in colorless zinc sulfate solution, then "no change"; "Simulation only." on every
stage; frames 0 to 2 show the zinc beaker alone. `chem.js` checks the card's order against the reading's table and every "will it react"
claim on the deck against the series (Zn in CuSO₄ yes, Cu in ZnSO₄ no, Fe in CuSO₄ yes, Ag and Au in CuSO₄ no, Mg in HCl yes, Ag in HCl
no, Al with Fe₂O₃ yes, Fe with Al₂O₃ no).

**The weld drawing** (`railWeld`, slides 3 and 18; brief 02a item 1, the teacher's "make the welding process look more realistic").
A side view a little from above (an oblique projection, depth up and to the right): each rail is the rail profile extruded (a head 72
mm wide with rounded top corners, a 16 mm web, a 150 mm foot, 172 mm high, drawn 100 px high at most), so the left rail's cut end shows
the whole profile across the gap; three sleepers (where the room is narrow, slide 18 frame 10: narrower ones, spaced so that two drawn sleepers, top and end faces
included, keep a clear gap of one sleeper width; two fit there, one each side of the mold) over a gravel
band in `--muted` tints (background only). `clamp`: the mold, two sand halves (front and back; the dashed parting line on its top)
held by two steel clamps, with a pouring cup on top; its front half is cut away at the gap (hatched edges), so the gap and the cut rail
end show inside; the crucible, a cone with a lid on a post-and-arm stand directly above the cup, its tap hole at the bottom, cut away to
show its charge of powder. `pour` (1.6 s): the charge glows white-orange with a few sparks, the stream runs from the tap hole into the
cup (it grows over the first third of the tween), then the iron fills the gap inside the mold from the bottom up; reduced motion shows
the end state. `trim`: the mold and crucible are gone; the weld is a short dull red band (`#a2432c`) joining the rails, flush along the
head, a collar left on the web and foot. The labels and the chip are the reading's words, unchanged ("rail end", "gap: a few
centimeters", "mold", "crucible: aluminum powder and iron oxide", "Molten iron" and "about 2500 °C", "joined rails"), 36 px `--muted`
on the panel beside the drawing with `--line` leaders; every drawn part carries an `--ink` outline (3 : 1 or more in both themes) and
is 60 px or more (rail height, gap 67 px or more, sleepers, mold, cup, crucible, stream); the glow and the sparks are decoration,
clipped to the panel and clear of the labels and the badge. The status badge "Thermite is never done by students: a simulation or a
video." stays under the drawing on every stage.

**Slide 7: burning magnesium** (brief 02a item 2). The card "Burning magnesium is synthesis too: 2Mg + O₂ → 2MgO." (frame 5) cuts the
picture to `mgo/start` with the 6.1 reading's caption "Two magnesium atoms and one O₂ molecule." (on the canvas, 36 px, under the
scene); the next press (frame 6, new) regroups to `mgo/form`, captioned "Mg²⁺ and O²⁻ ions, 211 pm apart, make two formula units of
MgO." (13 words: the 6.1 reading's 17-word line cut to the register, brief 02b item 2; `facts.js` `MGO_FORM_CUT` is derived from the
reading's `RX.mgo` say[3] and asserted; the band's `SOLID_CAP` carries the crystal; frame 6's note keeps the reading's full line), with `SOLID_CAP` and "Atom colors show the element, not the charge." in the band. The hcl scene's "Simulation only." leaves with the hcl picture
(the mgo picture is the card's reaction, whose badge is the teacher demonstration line). The form picture stays on the
magnesium nitride card (frame 7) and the rule card (frame 8); the check (9) and answer (10) show the ammonia equation as before. The
band is `c3 tight` (`css-62`: three one-line captions at line-height 1.1, 118 px). The badge "Teacher demonstration only: do not stare
at the light." shows on every frame of the `mgo` scene, frames 5 to 8, once per frame (brief 02b item 1): when the side column compacts
the burning magnesium card to its tag line (frame 8, with the rule card; and frame 7 when it is reached by a press with motion on,
because the runtime's layout pass measures while the entering card still carries `fadeUp`'s 18 px offset), a lesson CSS rule
(`.acc>#s07-mg.cmp>#s07-mgb`) keeps the badge under the tag. `chem.js` B7 asks for it on every `mgo` frame, and a second B7 check
reaches frames 5 to 8 by PageDown at the walk's conditions (1920 × 1080, F5, motion on, 1100 ms and 3 s) in both themes. The notes of frame 5 add "Show the atoms of the card's reaction; the press regroups them."; the slide's minutes are 4.75.

**Unit 6 color code as 6.2 uses it** (plan section 3; `docs/handoff-6-1.md` has the full code). The legend on slide 5 prints the four
entries 6.2 uses, word for word as 6.1's: "particles (number)", "+ cation", "− anion", "atom (CPK color = element)" (call 9; "grams
(mass)" is not printed, and "moles (amount)" joins in the first Unit 6 deck that teaches moles). Types are named, never hued: a type is
its name and its letter pattern in `--ink`.

| Token | Light | Dark | 6.2 uses |
|---|---|---|---|
| `--e` (particles, number) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-62`) | coefficients, the tally counts, count chips ("2 pairs"), the legend's "#" |
| `--cat` (+) | `#c0391b` | `#ff8a6c` | cation charge badges, the legend's "+" |
| `--an` (−) | `#2b55b8` | `#8fb3ff` | anion charge badges, the legend's "−" |
| `--on-ion` | `#ffffff` | `#0d1614` | the text on the charge badges and the legend icons |
| `--ok` | `#1f6e4f` | `#7fd1a6` | the tally mark "=", the sorter's "yes ✓", a right option |
| `--bad` | `#a8402f` | `#f39886` | the tally mark "≠", a wrong option |
| `--muted` | `#4b5c57` | `#a9bab3` | state symbols, canvas labels, the status badges, the sorter's "no ✗" |
| `--accent` | `#0b5951` | `#73c7b4` | the Predict-now picked option, the word-card icon tint |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas, labels, every drawn part's and dancer's outline |

A coefficient of 1 is not written; its slot keeps its width. The tally sits under "Atoms (left | right)", a matched row marked "=" and an
unmatched one "≠" (a mark, never color alone). Temperatures ("about 2500 °C", "about 950 °C or more") are neutral chips (`--ink` text,
`--line` outline) under a label line. The sorter marks "yes ✓" in `--ok` and "no ✗" in `--muted`. Drawn substances keep their real colors
and are named in words (copper(II) sulfate solution blue, zinc gray, copper red-brown, steel rails gray, the mold tan, molten iron
orange, the fresh weld dull red). Atoms use the CPK colors in both themes (H, C, N, O from the shared table; Na `#9b5ce0` as 6.1; K `#8f40d4`, Cl `#35c635`, Br
`#a62929`, Ag `#c0c0c0`, Al `#bfa6a6`, Fe `#e06633`, the reading's), the symbol on every sphere, the renderer picking white or dark ink.
The dancers and letter tiles (slides 2 and 6) are lesson tokens in `css-62`, light tints in the light theme and deep tints in the dark,
each with an `--ink` outline and an `--ink` letter, told apart by their letters, never a quantity color. The picked option (`css-62`,
copied from `css-61`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the
other options at 0.4, no ✓ or ✗; graded checks keep the shared green and red style. `--accent` appears only there and as a word-card icon
tint. Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02): every text reads 4.5:1 or more
(the lowest: the "yes ✓" chip 5.21 light, the count chip 5.48 dark); the legend's "O" icon is 4.40:1, bold 34 px, the O sphere's own white
on `#e3332a` as in 5.2, 5.4 and 6.1; every sphere symbol reads 3:1 or more (the lowest Fe 3.19 light, at fog 0.06); every shape reads 3:1
or carries an `--ink` outline that does, except the dark-theme spheres under Known limitations. Every canvas label sits on the panel,
never on a drawn part: step 02 moved the `railWeld` `clamp` label "mold" off the steel rail; in 02a's drawing every weld label sits on
the panel above the rails or right of the crucible, with a leader.

**No moles in 6.2.** The teacher's standing word: the class meets Unit 6 before Unit 5, so deck 6.2 shows no mole, molar mass, mass or
gram on any slide or in any note, and no "Unit 5" reference; temperatures and years are the only numbers besides counts. `chem.js` bans
the words on the slides, the notes, the canvas texts and the zoom units (`facts.js` `NO_TERMS`). In step 02 the search `grep -o -i -E
'\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5'` over the built deck finds nothing; "molecule" and
"molecules" are the only words in it that start with "mole". Decks 6.3 to 6.6 must not assume that 6.1 or 6.2 taught moles.

**Answer letters.** Varied on the teacher's word: the checks are answered A 4 times (slides 7, 9, 12, 17), B 4 times (6, 10, 15, 18) and
C 3 times (8, 11, 16): B, A, C, A, B, C, A, B, C, A, B in slide order; Predict now B, C, A.

**Known limitations** (reviews 01 to 01b and the teacher's judgment calls 1 to 10, none raised; the 6.1, 5.5, 5.1 and 4.1/4.2
limitations also apply):
- Check and answer frames of a reaction already shown with its badge on the same slide carry no badge (slides 10, 11, 18; call 1), and
  the subjects of the checks on slides 10 and 18 are the equations, not the scenes (call 2).
- Three bank items are cut to fit 35 words a frame (r5 on slide 10, r7 on slide 11, r11 on slide 18; call 3).
- Two 3-to-4-word step captions are not zoom units (`data-zoom="none"`; call 4): slide 8 frame 3 "The atoms regroup." and slide 12 frame
  3 "Questions 1 to 3: no." fill 52% and 53% at the 2.2× cap; the picture above is the unit on those frames.
- The activity series card zooms as one unit (call 5).
- "No class activity makes CO." is drawn in the `co/answer` picture, not as an HTML badge (call 7); on slide 11's CO frames the labels sit
  6 px over the pictures (the l1 band leaves a 749 × 587 px room).
- Slide 18's thermite scene moves its two Al atoms and its two Fe atoms apart (call 8) and keeps them at the lower sides of the oxide
  unit at scale 0.47 (call 9).
- Call 10 is replaced (brief 02a): on slides 7, 9 and 10 each ionic compound's badges sit on top of its own ions, level.
- The methane start view shows its two back H at 0.766 and 0.769 of their discs, named in `FLOOR_EXC` at 0.76 (call 6, the S4 view with
  no H over the C face, by the orchestrator's ruling on brief 02a item 5).
- Slides 12 and 17 show three plan cards as band captions under the picture (the sorter and the beakers keep the full width until the
  check); slide 6's frame labels are "pattern 1" to "pattern 5" (and "the move" on each play frame) so the footer cue does not name the check's answer; while a prediction
  is open the cue names the step, never the outcome (RULES 2, brief 02b item 3): slide 2's "cut in", slide 12's "no" and "yes", slide 15's
  "C" and slide 16's "Al" are now "answer", "questions 1 to 3", "question 4", "answer" and "answer", and `chem.js` checks the cues of all
  13 predictions from the prompt's frame to the frame before its answer; "Predict:" leads
  the predict captions as in 6.1, except slide 17 frame 0 and slide 18 frame 1, where it would wrap the line.
- Slide 17 frames 0 to 2 show one beaker (its ink spans 51 to 56% of the panel); slide 18's check frames keep the collapsed "✓ Rule" card.
- The model and ion captions are HTML labels (`.lbl`), so the readability audit leaves them out of the 35-word prose budget as it left
  6.1's canvas caption out; CAP and the status badges are counted.
- The walk audit waits 1100 ms after each press, so its shots of the regroups (and the suite's contact sheets) catch scenes in motion
  with their charge badges faded out; the settled keys are checked by layout (reduced motion), chem, zoom and the bench.
- CPK carbon on the dark panel reads 2.24:1 (6.1's named limitation); it keeps its CPK color, its lit side and its white symbol.
- In the dark theme three more CPK spheres read under 3:1 on the panel with the renderer's outline: Br at every depth (2.36 in front,
  2.05 at full fog), and K and N behind the front plane (2.83 and 2.89 at fog 0.06, 2.60 and 2.67 at 0.12; 3.06 and 3.12 in front).
  Their lit sides read 8.29:1 or more and their symbols 5.77:1 or more. They keep the reading's CPK colors and the renderer is unchanged
  (Br and K on slide 9's `halogen` scene, N in slide 10's NO₃⁻); step 02 reported them for a ruling.
- A status badge that becomes an earlier block of an accumulating side column takes the shared done-block style (`.acc>.adone`): slide
  9's "Teacher demonstration only." from frame 7 has its dashed outline in `--line` (1.53:1 light, 1.90:1 dark) like every done card;
  its text stays `--muted` (6.94 and 8.75).

**For 6.3.** The electron-transfer lines left in the 6.2 notes: slide 9 ("Electron transfer is for Lesson 6.3 (notes only): each Br⁻ ion
gives one electron, and each Cl atom takes one.") and slide 18 (the reading's scene says each Al atom gives three electrons and each
Fe³⁺ ion takes three; the press from the start to the move runs through that key; frame 2: "The press passes through the reading's
electron key (Lesson 6.3)."). Slide 26's line: "Next: Lesson 6.3 sorts reactions a second way: by what moves between the reactants."
The 6.3 to 6.6 decks in `unit6/` are the earlier versions: each moves to `unit6/old-slides/` (and the README's active-deck line gains
it) when it is rebuilt, and is never read. Their blueprint cards still read "Deck: 21 slides. Checkpoint 15 to 18" and the rest of the old line; each
changes with its own deck.

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, in seven places. In section `l62`, the Slides cells of the
objectives table (6.2.1 6 to 12; 6.2.2 15, 16; 6.2.3 17, 18; the objective wording stays) and the first item of the card "Slides and
missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the other lessons'
cards keep the old line); in section `matrix`, C.9(A) "the five types": "Deck 6.2, slides 6 to 12, 15 to 18", the union of the three
objective cells; in section `package`, "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 22 in Lesson 6.3)."; in section
`assess`, "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2) are revisited on slide 19 (slide 24 in deck
6.1, slide 24 in deck 6.2, slide 20 in deck 6.3)". The blueprint prints no check count or period split: xcheck asserts those against
the registry and the deck (103 of 103).
