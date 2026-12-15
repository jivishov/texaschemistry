# Unit 6 deck 6.3: handoff

**Deck.** `unit6/slides-6-3.html`, Lesson 6.3 Acid-base, precipitation and redox reactions (TEKS C.9(B)): 26 slides, 186 frames, 11
checks (slides 6 to 12 and 15 to 18) and 3 Predict-now questions on slide 4 (revisited on slide 24); period 1 = slides 1 to 13 (45 min),
period 2 = 14 to 26 (46 min), per-slide minutes in `parts/lessons/6-3/budget.json`. Built by `python3 build.py 6 3` from `parts/shared/`
and `parts/lessons/6-3/` (markers `01-head-63`, `css-63`, `02-runtime`, `02b-shared`, `sims-63`, `slides-63`); audited by
`python3 suite.py 6 3 --theme both` (add `--matrix` once per workshop). The rejected older deck is `unit6/old-slides/slides-6-3.html` and
is never read; `unit6/old-slides/README.md` ends with the active-deck line "The active decks live in `unit6/` (`unit6/slides-6-1.html`,
`unit6/slides-6-2.html`, `unit6/slides-6-3.html`). The 6.4 to 6.6 decks in `unit6/` are still the earlier versions and move here when
they are rebuilt." Decks 6.4 to 6.6 start from this file and from `docs/handoff-6-1.md` and `docs/handoff-6-2.md` (engine, templates, the
equation painter, the bench, the motion rules, the scene rules, the badges, the Unit 6 color code).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.3 the timers are on slides 3 (60 s, the launch's starter), 12 (60 s, the you-do "Work alone."), 13 and 14 (90 s), 19 (4 min, the
you-do), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-3/sims.html`; the bench is `gen_scratch.py`, 85 scratch slides, one per stage, 91 frames with the rooms
the deck adds, checked by `scratch-check.js` (769 assertions); `chem.js` (299 checks) checks every placed stage against the independent
recomputation in `facts.js`, which reads the reading's own entries from `unit6/reading-6-3.html` with its own parser and its own copy of
the reading's oxidation-number rules). 85 stages:

| Animation | Stages | Slides |
|---|---|---|
| movers (7) | ball/start, /pass; pair/start, /sit; coins/start, /give; all (the hook, no chemistry and no number: 6.2's letter-shirt kids A to I, a ball, two coins, the one-word chips "a ball", "a pair sits", "coins") | 2 |
| beakers (12) | b1/start, /after; b2/start, /after; b3/start, /after; all, all/b3, all/b2, all/b1 (one kind label per press, in the reading's box order); s1/subject, s1/answer (beaker 1 at start and "an hour later", then "gray crystals: silver" and "blue: Cu²⁺ ions") | 3, 6 |
| rxnScenes (20) | silver, vinegar, copper, halogen, mgo, each /start, /break, /move, /form | 7, 9, 15, 16, 17 |
| oxNum (37) | 20 formula stages: no3/f, /O, /sum, /N; so4/f, /S; cuno3; h2o2/f, /O; nah; fe2o3/f, /each; co3/f, /O, /sum, /C; h2so4/f, /S; nh3/f, /N. 17 equation stages: neut/eq, /h; chalk/eq, /solid; cuag/ox; halogen/eq, /ox; mgo/ox; ch4/ox; znhcl/ox; agcl/ox; na/eq, /ox; zncu/eq, /ox; cuoh/eq, /ox | 7, 8, 10, 11, 12, 15, 16, 17, 19 |
| sortKinds (9) | zn, zn/q1; neut, neut/q1, neut/q2; lioh, lioh/all; s7, s7/ans (the reading's "Check the oxidation numbers first" as a ladder, "1." to "3.") | 18 |

Every oxidation number, sum line, change line, tally and kind label is computed in `sims-63` from the formulas (the reading's rules in
order, its group 1 and group 2 rules, its halogen rule and Unit 4's polyatomic ions); `facts.js` recomputes each one with its own engine
and `chem.js` runs the reading's own `U2.rxn.ox` and `U2.rxn.redox` in the reading's page: 53 formulas and species and 25 equations, 0
disagreements. Every kind label equals the reading's class-sorter label (`U2.classSorter.SORT`: `ppt`, `ab`, `redox`, `none`), and
"redox" appears exactly where some number changes. The check frames stage the subject without its answer (`s1/subject`, `chalk/eq`,
`neut/eq`, `so4/f`, `fe2o3/f`, `nh3/f`, `halogen/eq`, `na/eq`, `s7`; slide 9's and 15's checks stand alone, their subjects being their
three equations); `chem.js` asserts that no answer is on the canvas. Slide 13's summary is a `.g3` grid (kinds down the first column,
"What moves", "Evidence", "Example" as the three column units) that builds one row per press, then the rules strip (a label line and four
chips, `data-zoom="strip"`). Every equation in the HTML text is wrapped by `gen_slides.py` `eqwrap` (6.2's) into `.nw.eql` and
`.nw.eqr`, so it stands on one line or breaks once, right after its arrow; the canvas painters split only after the arrow. Item numbers
carry a dot (the ladder's "1." to "3.", slide 19's steps "1." to "5." and you-do rows).

**Live stages, reduced motion and the motion rules.** 6.3 has no live stage. Every stage that moves opens at rest on its own frame and
plays on the next press (brief 02c of 6.2): `ball/start`, `pair/start`, `coins/start`, the `b1`/`b2`/`b3` start stages, each scene's
`start`, `neut/eq` before `neut/h`'s H⁺ arc; `chem.js` checks every animation that enters a frame at rest (its boxes equal at 150 ms,
1100 ms and 3 s after the press, 21 entries). Tweens: `movers` 900 ms, `beakers` 800 ms, `oxNum` 900 ms, `sortKinds` 600 ms (each eased,
to a still picture). The scene regroups keep 6.1's and 6.2's rules: each key segment eases in and out on its own, lasts 1.0 s or more and
peaks at 400 px/s or less; atoms rest at every key; where a straight path would carry a sphere through another, the path curves in the
plane of the screen (`SCN` `bends`); a press during a regroup finishes the motion along its own path, rests 0.3 s, then goes on; a
scene's first frame shows its start key at once, and only Next regroups forward (a slide entry, Back or a jump draws the key at once).
Measured on the bench (`scratch-check.js`, report 01): silver one segment break → move of 1.2 s (peak 374.2 px/s; no bond breaks, so
`start` and `break` hold the same places, and `move` and `form` too); vinegar 1.0, 2.4 and 1.0 s (peak 374.5, the leaving H); copper
start → break 1.0 s that moves only the two e⁻ chips (25.4 px/s), break → move 1.15 s (318.1 px/s, chips 367.6), and `form` changes
the caption only; halogen 1.0, 2.0 and 1.0 s (370.8, chips 309.7); mgo 1.0, 1.0 and 1.0 s (228, chips 178.6), now stopping at all four
keys (6.2 ran start to form in one press because its `move` caption was electron transfer, which is 6.3's lesson). The charge badges
fade out as the spheres leave a key and back in at the next. Under reduced motion every stage is its end state, a scene shows each key
without a glide, the e⁻ chips stand at their key places, and Back restores the state exactly. The glides themselves are checked frame
by frame on the bench: `scratch-check.js` runs the layout audit's own overlap check at every animation frame of each glide with e⁻ chips
or the H⁺ label (0 frames with overlaps) and at five moments of every stage change, since the layout audit's motion-on pass samples
live stages only (Known limitations).

**The scenes.** `sims-63` copies the reading's `MOLS` (O₂, Cl₂, Br₂, H₂O, CO₂, C₂H₄O₂), `IONS` (Cu, Ag, Mg, Ag⁺, Cu²⁺, K⁺, Na⁺, Br⁻, Cl⁻,
Mg²⁺, O²⁻, NO₃⁻, HCO₃⁻, CH₃COO⁻) and the `RX` scenes `silver`, `vinegar`, `copper`, `halogen` and `mgo` with their sources, atom maps
(each product atom a named reactant atom), `lab` switches and `say` lines; `facts.js` proves that no atom is lost, repeated or changed,
the tally never changes, and the total charge is equal at every key with each e⁻ chip counted −1 and the H⁺ label +1. The reading's view
{yaw −10°, pitch 14°}, four keys (start, break, move, form), no perspective, no sticks; every sphere has the full Cordero 2008 covalent
radius (H 31, C by bond order, N 71, O 66, Na 166, Mg 141, Cl 102, K 203, Br 120, Cu 132, Ag 145 pm), ions their atoms' radii, bond
lengths from the coordinates. Cu is the reading's `#c88033`, new in 6.3.
- **Scales** (`SCN` `k`, one per scene at every key, reported by `meta()`): the deck's scale 0.968 px per pm (a hydrogen sphere 60 px
  across) where the scene fits its room; otherwise the largest scale that fits every key with its badges, e⁻ chips and H⁺ label, never
  with its smallest sphere under 60 px across (the floor). `silver` 0.52 (floor 0.455; O 68.6, N 73.8, Cl 106.1, Ag 150.8, Na 172.6 px),
  `vinegar` 0.968 (6.1's placement in the full-width band; H 60, O 127.8, C 141.3 and 147.1, Na 321.4 px), `copper` 0.68 (floor 0.227;
  Cu 179.5, Ag 197.2 px), `halogen` 0.48 (floor 0.294; Cl 97.9, Br 115.2, K 194.9 px), `mgo` 0.79 (O 104.3, Mg 222.8 px). The room is
  6.2's: the picture area left of the 691 px side column and above the caption band (717 × 429 px for copper), less the 12 px panel
  margin. Extents at start / form (px): silver 703 × 173 / 703 × 173, vinegar 1146 × 441 / 1151 × 451, copper 632 × 330 / 391 × 425,
  halogen 712 × 394 / 695 × 403, mgo 694 × 223 / 694 × 223. Sizes compare within one scene; the cover notes and the first frame of every
  scene drawn below the deck's scale say so.
- **Re-placed particles** (`SCN` `moves`, pm added to the reading's places, the same at every key that uses the place). The data notes
  allow it: "The reaction scenes show which atoms end up where, not the spacing of particles in a crystal or a solution." `silver`,
  `halogen` and `mgo` keep 6.2's places exactly (`docs/handoff-6-2.md`, "Re-placed particles"); `vinegar` keeps 6.1's (Na⁺ +150, +50 pm;
  acetic acid −35, +30 pm with one rigid turn [173.7°, −42.7°, 8.1°]; the product water turned [−14.2°, 0, 0] so it stands mirror-
  symmetric, 0 px and 0° measured). **The copper scene is re-laid** (plan call 8): at the reading's places Cu stands 51 pm from each Ag⁺ at
  start and Cu²⁺ 14.5 pm from each Ag at form. The two Ag⁺ move out (r1 −65, r2 +65 pm in x), Cu²⁺ up (p0 +103 pm in y), and the two Ag
  atoms at form move together (p1 +5, p2 −5 pm) to stand side by side as one deposit, counted as one particle; the closest separate
  particles then stand 61.5 px apart at start and 60.2 px at form. No wire is drawn (the reading draws none; its caption says "at the
  surface of the wire"). No bond breaks or forms, so the atoms move in one press, break → move, on curved paths (a straight one would
  carry Ag⁺ about 70 pm into Cu²⁺), as in `silver`.
- **Gaps and visible discs.** At every key no two particles come within 12 px (16 px built into break and move); at start and form
  separate particles stand 60 px or more apart (the ions of one formula unit count as one particle): silver 79.2 / 83.2, vinegar 42.6
  (the named start, below) / 85.7, copper 61.5 / 60.2, halogen 63.7 / 82.5, mgo 76.7 / 62 px. Every sphere at every key shows 85% or more
  of its disc and its whole symbol, with one named exception carried from 6.1 (`facts.js` `FLOOR_EXC`): at `vinegar/start` the acidic H
  (0.7 H) shows 0.788 of its disc, floor 0.78, symbol whole; vinegar's start gap of 42.6 px (that H to Na⁺) is 6.1's placement.
- **The band room.** On a scene slide the step caption, the model and ion captions and the status badge sit in the HTML band under the
  picture (`p.simcap.lbl`, 34 px; 6.2's). At `form`, while the side column is hidden, the side column's place holds the scene's equation
  (states as the reading writes them, 44 px) and its tally under "Atoms (left | right)", top-aligned so the block keeps its place when
  the band changes. On slides 15 frame 6 and 17 frame 5 the `oxNum` picture (`cuag/ox`, `mgo/ox`) covers the picture area and writes the
  equation with its numbers, so the scene is not drawn and is no zoom unit, and the band room draws the tally alone, with its label and
  no equation (review 01 F2), at the height the frame before gave it (review 01a judgment call 5, brief 02 item 1): only the equation
  leaves. `chem.js` asserts both: the tally alone on exactly those two frames, and the tally's zoom-unit box equal to the frame before's
  within 1 px (canvas px: slide 15 frames 5 and 6 [959.3, 295.1, 1405.7, 419.1], slide 17 frames 4 and 5 [957, 223.1, 1408, 347.1]). The
  vinegar scene needs the full width (6.1's placement): on slide 9 frames 0 to 4 it takes the band's full width with its tally beside it
  at `form`, and with the side column shown (frames 5 and 6) it draws its equation and tally only, its band the badge row alone (`c1`).
- **Captions.** Every scene carries "A model: real reactions involve vastly more particles. The motion is schematic."; the ion scenes
  (`silver`, `copper`, `halogen`, `vinegar`) add "Ions are drawn the size of their atoms. The water around them is not shown." (the
  reading's `ION_CAP`, cut as 6.2 cut it); `mgo` adds "Ions are drawn the size of their atoms. One formula unit stands for a whole
  crystal." (`SOLID_CAP`); every frame that draws an ion carries "Atom colors show the element, not the charge." (25 frames, `chem.js`
  B6). The step captions are the reading's `say` lines cut to the register, never new sentences, and in 6.3 the reading's electron
  captions are on screen (in 6.2 they stayed in the notes). Cuts that differ from the plan (report 01): `vinegar` start "Acetic acid
  meets HCO₃⁻ from baking soda. Na⁺ waits nearby.", break "The acid gives up H⁺. One C–O bond of HCO₃⁻ breaks.", form "Acetate, water
  and carbon dioxide form. Na⁺ does not change." (6.1's accepted cuts); `copper/start` "A Cu atom on the wire and two Ag⁺ ions. The NO₃⁻
  ions are not shown."; `halogen/move` "Each Br⁻ ion gives one electron to a Cl atom. Cl takes the place of Br."
- **Charge badges.** One per ion (one per polyatomic ion), `--cat` (+) or `--an` (−) with `--on-ion` text ("+", "−", "2+", "2−"),
  switching where the reading's `lab` switches (silver none; vinegar HCO₃⁻ at start and break, CH₃COO⁻ from move; halogen Br⁻ to Cl⁻ at
  move; mgo none to Mg²⁺ and O²⁻ at move), with two exceptions where what moves is marked one key before the reading labels it (plan
  call 5): copper's Cu²⁺ appears at `break` as the two e⁻ chips leave it (the Ag⁺ badges go at `move` as the chips arrive), and
  vinegar's CH₃COO⁻ "−" appears at `break` with the H⁺ label, so the total charge stays equal at every key (vinegar at `break`:
  CH₃COO⁻, H⁺, HCO₃⁻, Na⁺, total 0). The notes record both differences from the reading's labels. Each badge sits beside its own ion:
  its edge-to-edge gap to its own particle is at most one third of its gap to any other sphere (largest ratio per scene: silver 0.01,
  vinegar 0.10, copper 0.19, halogen 0.03, mgo 0.02). On `halogen`, `silver` and `mgo` each ionic compound reads as one unit (6.2's
  `unitPass`: its ions side by side, each badge on top of its own ion and touching it, a unit's badges level), and every badge stands 24
  px or more from every sphere outside its own ion (`BADGE_CLEAR`); `chem.js` asserts both on every scene frame.

**What moves is marked: the e⁻ chips and the H⁺ label** (plan call 4). An electron is a chip "e⁻" (`--ink` text 36 px bold, `--card`
fill, 3 px `--ink` outline, 64 × 52 px) that travels from the atom that gives it to the atom that takes it, in the segment whose caption
says so, then fades into the taker; the moving H in the vinegar scene carries a leader label "H⁺" (`--ink` 36 px bold, a `--line`
leader). Neither is a charge badge, a sphere or a quantity color; they mark what moves, not its size (the notes of slides 9, 15, 16 and
17 say so, and the legend prints "e⁻ electron"). Copper: two chips leave Cu from start to break and rest beside it at `break` (slide 15
frame 3), level with the Cu atom, one on each side, 15.9 and 16.5 px clear of it; one reaches each Ag⁺ from break to move. Halogen: one
chip from each Br⁻ to a Cl atom from break to move. Mgo: two chips from each Mg to an O atom from break to move (the halogen and mgo
chips are only in flight). Vinegar: the H⁺ label rides with the leaving H at `break` (slide 9 frame 2, 13.1 px clear of the H and 16.5
px of its label) and through the break → move glide, and leaves at `move`, where the caption says the H⁺ joins the OH group. At a rest
key every chip and label stands 12 px or more clear of every sphere and label (13 px or more measured); `meta()` reports every chip and
label per key.

**The oxidation-number tool** (`oxNum`; the reading's tool, projector-first). Oxidation numbers are neutral chips: `--ink` text, sign
first ("+5", "−2", "0"), 40 px in the formula rows (36 px in the equation rows), in a rounded `--card` chip with a 3 px `--line`
outline, in a row above the formula they belong to, each led by its element ("N +5", "O −2"). They are never `--cat` or `--an`: a
charge badge is a real charge, an oxidation number is bookkeeping (the reading: "An oxidation number is not a real charge"; the legend:
"+2 oxidation number (not a real charge)"). Formula stages show the formula at 64 px with its charge ("charge 1−"), then the chip the
step names, a tag ("rule 3", "rule 4", "a peroxide", "H with a metal", "one formula unit") and a sum line in the reading's Setup form
("N + 3(−2) = −1"), then the reading's check line ("+5 + 3(−2) = −1"); a formula keeps one layout over its stages, so nothing moves when
a chip comes in. The four rules in order, as slide 10's rule card prints them: "1. An element alone is 0: Cu, O₂, Cl₂." "2. A monatomic
ion equals its charge: Na⁺ is +1." "3. In compounds: F −1; O −2 (−1 in a peroxide); H +1 (−1 with a metal)." "4. The numbers add up
to the charge." and "If two rules disagree, use the earlier rule." Equation stages draw the equation with the painter, a chip row above
each species (`ox` stages), and under it one line per changed element, "Cu: 0 → +2, up: oxidized", "Ag: +1 → 0, down: reduced", with a
3 px `--ink` outline on that element's chips on both sides; or the line "No number changes." No color stands for oxidized or reduced:
the word and the arrow carry it. Where the chip rows of one side do not fit one line, the equation breaks after its arrow; where the
picture room is too narrow, the stage takes the full width. `neut/h` draws a curved `--ink` arrow labeled "H⁺" from the H of HCl to the
OH of NaOH, with brackets "water" and "a salt"; `chalk/solid` outlines "(s)" and labels it "solid". `chem.js` checks the 31 printed
oxidation numbers (none a fraction or an average), 16 change lines, 14 arithmetic lines and 41 kind labels.

**The ladder** (`sortKinds`, slide 18; 6.2's `sortFlow` look). The equation above, three numbered rows ("1. Does any oxidation number
change?" "2. Does H⁺ move from an acid to a base?" "3. Does a solid form from two solutions?"), each with an answer slot: "yes" with ✓ in
`--ok`, "no" with ✗ in `--muted` (a word and a mark), a short neutral reason chip, and a result line ("redox", "acid-base",
"precipitation", "none of the three", the 6.3 reading's words). Every answer is computed; row 1 comes from the oxidation-number engine.
In the wide room each question is one line at 40 px with the chip after the answer; beside the side column, 36 px, the question wrapped
and the chip under it. Slide 18 closes with the reading's box "Two questions sort the reactions in this lesson" (its table and "Read
down the first column, then across."), so both forms are on screen (plan call 7).

**Sub- and superscripts** (review 01 F1, brief 01a item 2). A wrapping block that holds a `sub` or `sup` gets line-height 1.15 (slide 19's
you-do rows, 39.1 px at 34 px; the word cards, the we-do lines and the warm-up as before), and a sup on a block's first line stands 2 px or
more under the line box of the block above. `chem.js` asserts both on every frame: every visible block whose own text wraps to two lines
or more and holds a visible sub or sup has a computed line-height of 1.1 × its font size or more (77 block-frames, 32 blocks, lowest
1.1), and every first-line sup's glyph top (its baseline less the glyph ink ascent, from canvas `measureText` with the sup's own font) is
2 px or more below the line box above (the line's text box grown by half its leading; 36 sup-frames, smallest 2.04 px). The DOM box of a
raised sup holds its whole content area, about 18 px above the glyph, so it is not used. Slide 19: each answer stands 6 px under its
question, row gaps 2 px, cell paddings 1 px; the closest ink pair is AgNO₃'s "3" over KNO₃'s "K", 5.0 px (it was 1.25 at line-height
1.02); row 1's "+" of H⁺ stands 2.04 px under its question's line box and 10.42 px clear in ink. Slide 5: the "base" word card's meaning
stands 6 px under its term (`#s05-w3>.m{margin-top:6px}`), +4 px from the term's line box. Any later tightening of slide 19 trips the
sup-gap check first.

**Safety badges** (plan section 7; 6.2's rule). The reading's line on every frame that shows its reaction as a scene, a drawing, a card
or a check subject; a bare equation with no line carries none; check options, the summary table, the sorter ladder, Predict now, the
warm-up and the checkpoints carry none; a check frame and its answer frame carry none when the check's subject was shown with its badge
earlier on the same slide. Silver nitrate (beakers 1 and 2, the `silver` and `copper` scenes, `cuag/ox`, `agcl/ox` on slide 17, slide
19's you-do table from the frame it appears, for row 2) "Silver nitrate stains skin: gloves and eye protection."; sodium hydroxide
(`neut`, `cuoh`) "Sodium hydroxide is corrosive: wear eye protection."; burning magnesium (`mgo`) "Teacher demonstration only: do not
stare at the light."; zinc in hydrochloric acid (`znhcl/ox`, slide 18's two-labels card) "Hydrogen forms: no flames nearby, and eye
protection."; fuels (`ch4/ox`) "Fuels burn only in a lab burner or a teacher demonstration." (the 6.2 reading); baking soda and vinegar
(beaker 3, `vinegar`) "Class activity: wear eye protection." (the 6.1 reading); chlorine water and potassium bromide (`halogen`)
"Simulation only." (Unit 3 shows it by video only). Bare equations with no line carry none: calcium chloride and sodium carbonate,
sodium and chlorine, lithium hydroxide and carbon dioxide, ammonia and hydrochloric acid, calcium carbonate breaking apart, zinc in
copper(II) sulfate. The beaker badges are drawn on the canvas (6.2's canvas badge, a dashed `--muted` tag); every other status badge is
an HTML `.sbadge` (`--muted`, dashed outline, icon) in the band, the side column or the you-do table. The readings' full safety lines are
in the notes of each reaction's first frame and in the cover notes; slide 16's notes add Unit 3's "In class, these reactions are shown by
video only."

**Unit 6 color code as 6.3 uses it** (plan section 3; `docs/handoff-6-1.md` has the full code). The legend on slide 5 prints six
entries: 6.2's four, word for word ("particles (number)", "+ cation", "− anion", "atom (CPK color = element)"), and two new ones, a chip
"+2" with "oxidation number (not a real charge)" and a chip "e⁻" with "electron" (plan call 9; "grams (mass)" and "moles (amount)" are
not printed). Kinds are named, never hued: "precipitation", "acid-base", "redox", "none of the three" in `--ink`.

| Token | Light | Dark | 6.3 uses |
|---|---|---|---|
| `--e` (particles, number) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-63`) | coefficients, the tally counts, count chips, the legend's "#" |
| `--cat` (+) | `#c0391b` | `#ff8a6c` | cation charge badges, the legend's "+" |
| `--an` (−) | `#2b55b8` | `#8fb3ff` | anion charge badges, the legend's "−" |
| `--on-ion` | `#ffffff` | `#0d1614` | the text on the charge badges and the legend icons |
| `--ok` | `#1f6e4f` | `#7fd1a6` | the tally mark "=", the ladder's "yes ✓", a right option, slide 19's you-do answers |
| `--bad` | `#a8402f` | `#f39886` | a wrong option and its feedback line |
| `--muted` | `#4b5c57` | `#a9bab3` | state symbols, canvas labels, the status badges, the ladder's "no ✗" |
| `--accent` | `#0b5951` | `#73c7b4` | the Predict-now picked option, the word-card icon tint (reserved for moles, none in 6.3) |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas, labels, the oxidation-number and e⁻ chip text, the e⁻ chip and changed-chip outlines, the H⁺ label, every drawn part's and kid's outline |
| `--line` | `#c6d2cc` | `#3a4a45` | the oxidation-number chip outline, the brackets, the H⁺ leader |

A coefficient of 1 is not written; its slot keeps its width. The tally sits under "Atoms (left | right)", a matched row marked "=" (a
mark, never color alone); every 6.3 tally is matched. Drawn substances keep their real colors and are named in words (the copper wire
copper-colored, silver crystals gray, the copper(II) solution blue, the silver chloride cloudy white, vinegar pale, baking soda white,
the bubbles outlined). Atoms use the CPK colors in both themes (H, C, N, O from the shared table; Na `#9b5ce0` and Mg `#86b81e` as 6.1;
K `#8f40d4`, Cl `#35c635`, Br `#a62929`, Ag `#c0c0c0` as 6.2; Cu `#c88033`, the reading's), the symbol on every sphere, the renderer
picking white or dark ink. The kids (slide 2) are 6.2's dancer tokens in `css-63` (`--dancer-a` to `--dancer-d`, light tints in the
light theme and deep tints in the dark, each with an `--ink` outline and an `--ink` letter), told apart by their letters; the ball
(`--ball`) and the coins (`--coin`) are plain tints with an `--ink` outline, named in words. The picked option (`css-63`, copied from
`css-61`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the other options
at 0.4, no ✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5:1, sphere
symbols 3:1 as large bold text, shapes 3:1 or an outline that does): every text reads 4.5:1 or more (the lowest: the "yes ✓" chip 5.21 light, the count chip
`--e` on its fill 5.48 dark); the charge badge text 5.47 on `--cat` and 6.79 on `--an` light, 7.97 and 8.81 dark; the oxidation-number
and e⁻ chip text on `--card` 13.92 light, 13.46 dark; the e⁻ chip's `--ink` outline and the H⁺ label on the panel 13.80 light, 14.38
dark (the chip's `--card` fill is a background, carried by its outline); coefficients and tally counts `--e` on the panel 6.95 light,
7.60 dark; the safety badges 6.94 light and 7.70 dark at their lowest (on a card); slide 6's graded options, a wrong pick's text on its
fill 11.55 light and 13.12 dark with its feedback line 6.11 and 7.17, the right pick's 11.60 and 12.19 with 6.17 and 8.60; the
Predict-now picked option 8.04 light, 8.91 dark (the unpicked ones, dimmed to 0.4 by the style, 2.28 and 3.42: a dimming, not text the
class reads at that moment); slide 19's you-do answers (`--ok` on the row tint) 5.61 light, 9.11 dark; the legend's six entries 13.65
light, 15.28 dark. Every sphere symbol reads 3:1 or more in both themes (the lowest Cu 3.19 at fog 0; Mg 5.78 or more); in the light
theme every sphere reads 3:1 or more on the panel by fill or outline (the lowest H at fog 0.12, 4.20), and in the dark theme Cu (4.31 or
more) and Mg (5.72 or more) do too (C, Br, K and N under Known limitations). The kids' tints, the ball and the coins are backgrounds
(1.24 to 3.39 on the panel), each carried by its `--ink` outline (13.80 light, 14.38 dark); the kids' letters 9.54 or more light, 5.54
or more dark. The beaker drawings: in the light theme every mark inside a liquid (the crystals, the wire, the settled solids, the
bubbles) carries an `--ink` outline of 4.80:1 or more against the liquid; in the dark theme they do not (Known limitations).

**No moles in 6.3.** The teacher's standing word: the class meets Unit 6 before Unit 5, so deck 6.3 shows no mole, molar mass, mass or
gram on any slide or in any note, and no "Unit 5" reference. `chem.js` bans the words on the slides, the notes, the canvas texts and the
zoom units (`facts.js` `NO_TERMS`). In step 02 the search `grep -o -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5'`
over the built deck finds nothing (as on the 01a deck); "molecule" and "molecules" are the only words in it that start with "mole". Decks 6.4 to 6.6 must not assume that 6.1, 6.2 or 6.3 taught moles; 6.4 is the first Unit 6 deck
whose reading uses them.

**Answer letters.** Varied on the teacher's word: the checks are answered A 4 times (slides 7, 9, 12, 17), B 4 times (8, 11, 16, 18) and
C 3 times (6, 10, 15): C, A, B, A, C, B, A, C, B, A, B in slide order; Predict now A, C, B. `click` grades all 11 checks and the 3
Predict-now questions (55 assertions).

**Known limitations** (reviews 01 and 01a and the judgment calls 1 to 5, none raised by the teacher; the 6.2, 6.1, 5.5, 5.1 and 4.1/4.2
limitations also apply):
- Judgment call 1: slide 8's check stem is "Which is the acid?"; the equation stands on the canvas beside it (`neut/eq`), because the
  full stem put the frame at 50 words.
- Judgment call 2: slide 6's answer line is "C. New substances."; the drawing beside it labels "gray crystals: silver" and "blue: Cu²⁺
  ions", and the C feedback gives the full sentence.
- Judgment call 3: slide 9's equation shows on frames 5 and 6 beside the rule card, not under the full-width scene (at 0.968 there is
  room for the tally only at `form`). A smaller scene beside the column would need a scale under 0.968 and a new named floor for H.
- Judgment call 4: slides 15 and 17's numbers frame shows the equation once, in the `oxNum` picture, with the tally beside it (F2).
- Judgment call 5: on slide 15 frame 6 and slide 17 frame 5 the tally keeps the height the frame before gave it, so only the equation
  leaves (brief 02 item 1); on the 01a build it rose 160 px (slide 15) and 88 px (slide 17).
- The layout audit's motion-on pass samples live stages only, so it measured 0 frames on 6.3 (as on 6.1 and 6.2): the glides are
  one-shot transitions of 1.0 to 2.4 s, not live stages, and are covered frame by frame by `scratch-check.js` on the bench (the layout
  audit's own overlap check at every frame of each glide with e⁻ chips or the H⁺ label, and at five moments of every stage change). A
  shared-audit change to sample transitions was not made (review 01, open question 2).
- In the dark theme four CPK spheres read under 3:1 on the panel by fill or outline (the renderer's edge is `mix(color, black, .5)`):
  C 2.24 (2.00 at fog 0.12), Br 2.36 (2.05), and K and N behind the front plane (2.83 and 2.89 at fog 0.06, 2.60 and 2.67 at 0.12; 3.06
  and 3.12 in front). Their lit sides read 8.29:1 or more and their symbols 5.34:1 or more. They keep the reading's CPK colors and the
  renderer is unchanged (6.1's and 6.2's named limitations; C in vinegar, Br and K in halogen, N in silver's NO₃⁻). Cu (4.31 or more) and
  Mg (5.72 or more), the spheres new to 6.3's scenes, pass on the dark panel.
- Slide 19's you-do rows move up as the answers appear: each answer takes room only when shown, and the "You do: three tasks." line
  with its timer leaves on the first answer frame, so the three answered rows fit the column (frame 10's table 683 px of 687).
- Readability cuts (report 01, 20 places, each the smallest that passes 35 words a frame and FK 8): among them slide 5's "I can" lines
  ("spot precipitation and acid-base reactions from what I see and the equations.", "find oxidation numbers by the rules, in order."),
  slide 6's rule card ("An H⁺ ion: …", "Electrons: a redox reaction (beaker 1).") and check stem, slide 15's Key idea ("…: the number goes
  up. … the number goes down."), slide 26's "Next: Lesson 6.4 uses balanced equations to find amounts." The reading's wording is in the
  notes where it was cut.
- Six short blocks are out of the zoom cycle (`data-zoom="none"`): the four short `oxNum` caption lines of slide 10 frames 6 and 7 and
  slide 12 frames 1 and 2 ("Rule 3: each O is −2.", "Rule 4: …"), which fill 53 to 58% at the 2.2× cap, and the two small you-do cards
  ("You do / Work alone." on slide 12, "You do: three tasks." on slide 19). The warm-up rows re-flow stacked when zoomed (5.3's
  `.zflow .tbl.wu` rule).
- Four blocks that reveal an answer are labeled "answer" (slide 10's "Rule 3" line, slide 11's peroxide line, slide 12's "Rule 3" line,
  slide 18's "Question 1" line), so no footer cue names an outcome while its prediction is open; `chem.js` checks the cues of all 15
  predictions.
- 6.1's ring around the vinegar acid (a "Try it" device of 6.1) is not drawn; the scene keeps 6.1's places, moves, turn and floor.
- The walk audit waits 1100 ms after each press, so its shots of the regroups (and the suite's contact sheets) catch scenes in motion
  with their charge badges faded out; the settled keys are checked by layout (reduced motion), chem (at rest 3 s after the press), zoom
  and the bench.
- The model and ion captions are HTML labels (`.lbl`), so the readability audit leaves them out of the 35-word prose budget, as in 6.2.
- `chem.js` opens the deck in the light theme: `suite.py` passes the theme as an argument and `chem.js` does not read it, so a
  `--theme both` run checks the chemistry, the sub/sup spacing and the tally's place in the light theme only. Step 02 ran it once in the
  dark theme by a test-time wrapper (`workshop/artifacts/02/tools/chem-dark.js`, which opens the page with `?theme=dark`): PASS 299, the
  same lines as in the light theme.
- The beaker drawings in the dark theme (slides 3 and 6; step 02's by-eye check, no audit measures it): the liquids keep their real,
  light colors in both themes, and the marks inside them are outlined in `--ink`, which is light in the dark theme. The bubbles inside
  beaker 3 (outline only) read 1.15:1 against the vinegar, the settled powder 1.15 (outline) and 1.33 (fill), beaker 2's settled solid
  and specks 1.07 (outline) and 1.24 (fill), the wire's rim over beaker 1's clear solution at the start 1.29 (the copper fill 2.14); the
  crystals and the wire over the blue solution keep 3.31. In the light theme the same outlines read 4.80 to 12.53. Reported for a ruling
  (report 02, open question 1); `sims-63` is unchanged.

**For 6.4.** Slide 26's line: "Next: Lesson 6.4 uses balanced equations to find amounts." (the reading's Next, cut for FK 8; slide 26's
notes keep the reading's "Lesson 6.4 uses balanced equations to calculate amounts."). The cover notes give the unit's order: "6.2 sorted
reactions by the pattern of their formulas; 6.3 sorts them a second way, by what moves between the reactants; 6.4 uses balanced
equations to find amounts." No other note points to 6.4. The 6.4 to 6.6 decks in `unit6/` are the earlier versions: each moves to
`unit6/old-slides/` (and the README's active-deck line gains it) when it is rebuilt, and is never read. Their blueprint cards still read
"Deck: 21 slides. Checkpoint 15 to 18" and the rest of the old line; each changes with its own deck. Moles enter with 6.4: the legend's
"moles (amount)" and `--accent` as the mole hue join in the first deck that teaches them.

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, in seven places (brief 02 item 2). In section `l63`, the Slides cells
of the objectives table (6.3.1 "6 to 9"; 6.3.2 "10 to 12"; 6.3.3 "15 to 18"; the objective wording stays) and the first item of the card
"Slides and missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the 6.4 to
6.6 cards keep their old lines); in section `matrix`, row C.9(B): "Deck 6.3, slides 6 to 12, 15 to 18", the union of the three
objective cells (the other cells stay); in section `package`, "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 26 in
Lesson 6.3)."; in section `assess`, "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3)
are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3)". Slides 5 (Vocabulary), 13 (Review) and
14 (the warm-up) are not in the objective cells, as the plan's blueprint alignment sets them (slide 25's review lines name the same ranges). The blueprint prints no check
count or period split: xcheck asserts those against the registry and the deck (111 of 111). The dry run for `l63` is the README's 6.3
example.
