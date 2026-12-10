# Unit 6 deck 6.2: handoff

**Deck.** `unit6/slides-6-2.html`, Lesson 6.2 Types of reactions and the activity series (TEKS C.9(A)): 26 slides, 194 frames, 11 checks
(slides 6 to 12 and 15 to 18) and 3 Predict-now questions on slide 4 (revisited on slide 24); period 1 = slides 1 to 13 (45.5 min),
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

**Animations** (`parts/lessons/6-2/sims.html`; the bench is `gen_scratch.py`, 83 scratch slides covering every stage and every room the
deck shows it in, checked by `scratch-check.js` (755 assertions); `chem.js` checks every placed stage against the independent
recomputation in `facts.js`, which reads the reading's own entries from `unit6/reading-6-2.html`). 81 stages:

| Animation | Stages | Slides |
|---|---|---|
| partners (14) | hook/two, /join, /split, /cut0, /cutin, /couples, /swap (dancers, no chemistry, count chips); pattern/synth, /decomp, /single, /double, /comb, /quiz, /quizans (letter tiles under the pattern line) | 2, 6 |
| railWeld (4) | gap, clamp, pour, trim (the weld in side view; "Molten iron" then the chip "about 2500 °C") | 3, 18 (`pour` in `s18-weld`, over the scene's host) |
| rxnTypes (34) | hcl/start, /break, /move, /form; s1/eq, /ans; h2o2/start to /form; lime/eq, /tally; halogen/start to /form; sodium/eq, /ans; silver/start to /form; silver/eqs, /solid; methane/start to /form; co/subject, /answer; thermite/start, /move, /form, /eqs | 7 to 11, 18 |
| sortFlow (6) | zn, zn/no, zn/yes, none, s3, s3/ans (the reading's five questions as a ladder) | 12 |
| balBench (19) | propane/skeleton, /C, /H, /O, /check; ethanol/skeleton, /last, /C, /H, /O, /check; thermite/skeleton, /Al, /Fe, /O; cuo/skeleton, /balanced; kclo3/skeleton, /balanced | 15, 16, 19 |
| metalSwap (4) | zn/start, zn/after, cu/start, cu/after (the two beakers) | 17 |

Every tally, coefficient check, type label and "will it react" claim is computed in `sims-62` from the formulas and the lesson's
constants; `facts.js` recomputes each one with its own parser, its own classifier (the reading's five questions in order) and the
reading's series table. One painter draws every equation (6.1's: formulas `--ink` with true subscripts, coefficients `--e` bold, state
symbols `--muted`, 36 px or more). The check frames stage the subject without its answer (`pattern/quiz`, `s1/eq`, `lime/eq`,
`sodium/eq`, `silver/eqs`, `co/subject`, `s3`, `ethanol/skeleton`, `cuo/skeleton`, the series card with only Cu outlined,
`thermite/eqs`); `chem.js` asserts that no answer is on the canvas. Slide 13's summary table builds one row per press and zooms by row.

**Live stages, reduced motion and the motion rules.** 6.2 has no live stage. Every stage is a tween of 600 to 900 ms to a still
picture (where two dancers would pass, the movers fade out and back in at their new places; the pattern tiles move on per-letter
paths), except the scene regroups, which keep 6.1's rules: each key segment eases in and out on its own, lasts 1.0 s or more and
peaks at 400 px/s or less; the atoms rest at every key; where a straight path would carry a sphere through another, the path curves
in the plane of the screen (`SCN` `bends`, a cubic offset per pivot atom); a press during a regroup does not jump (the motion finishes
along its own path, rests 0.3 s, 288 ms measured, then goes on); a scene's first frame shows its start key at once, and only Next
regroups forward (a slide entry, Back or a jump draws the key at once). Measured on the bench (report 01b): hcl 1.0, 1.7 and 1.0 s
(peak 375.4 px/s), h2o2 1.0, 2.2 and 1.0 s (372.1), halogen 1.0, 1.4 and 1.0 s (368.4), silver 1.3 and 1.0 s (371.6; no bond breaks, so
`start` and `break` hold the same places), methane 1.0, 1.0 and 1.0 s (368.6). Thermite has three stages: its `break` caption in the
reading is electron transfer only, so the deck does not stop there; the press from `start` to `move` runs through `break` (`start` and
`break` hold the same places), rests 0.3 s and goes on; the break → move segment runs 1462 ms at a peak of 375 px/s, move → form 1.0 s
(43 px/s). The charge badges fade out as the spheres leave a key and back in at the next (none is drawn mid-regroup). Under reduced
motion every stage is its end state, a scene shows each key without a glide, and Back restores the state exactly.

**The scenes.** `sims-62` copies the reading's `MOLS` (H₂, O₂, Cl₂, Br₂, HCl, CO, H₂O, CO₂, CH₄, H₂O₂; NIST CCCBDB), `IONS` (K⁺, Br⁻,
Cl⁻, Ag⁺, Na⁺, NO₃⁻, Fe³⁺, O²⁻, Al³⁺, Al, Fe; drawn, each the size of its element's atom) and the `RX` scenes `hcl`, `h2o2`,
`halogen`, `silver`, `methane` and `thermite`, with their sources, atom maps (each product atom is a named reactant atom), `lab`
switches and `say` lines; `facts.js` proves that no atom is lost, repeated or changed, the tally never changes and the total charge is
0 at every key. The reading's view {yaw −10°, pitch 14°}, four keys (start, break, move, form), no perspective, no sticks; every sphere
has the full Cordero 2008 covalent radius (H 31, C 76/73/69 pm by its bonds, N 71, O 66, Na 166, Cl 102, K 203, Br 120, Ag 145, Al 121,
Fe 132 pm), ions their atoms' radii, bond lengths from the coordinates.
- **Scales** (`SCN` `k`, one per scene at every key, reported by `meta()`): the deck's scale 0.968 px per pm (a hydrogen sphere 60 px
  across) for `hcl`, `h2o2`, `methane` and the CO model (`MOLS.CO`, slide 11). A scene that cannot fit its room at that scale is drawn
  at the largest scale that fits every key with its badges, never with its smallest sphere under 60 px across (the floor): `halogen`
  0.48 (floor 0.294; Cl 97.9, Br 115.2, K 194.9 px), `silver` 0.46 (floor 0.455; O 60.7, N 65.3, Cl 93.8, Ag 133.4, Na 152.7 px),
  `thermite` 0.47 (floor 0.455; O 62, Al 113.7, Fe 124.1 px). The room is the picture area left of 6.1's 691 px side column and above
  the caption band (749 × 461 px on slides 10 and 18, 749 × 499 on slide 9, less the 12 px panel margin; thermite 717 × 429 on frames 0
  to 3). Extents at start / form (px): hcl 567 × 384 / 522 × 262, h2o2 617 × 283 / 649 × 459, methane 681 × 265 / 375 × 414, halogen
  524 × 454 / 533 × 454, silver 685 × 380 / 685 × 159, thermite 470 × 358 / 480 × 375 (with its badges over all keys 490 × 423).
  Sizes compare within one scene; the notes of slides 9, 10 and 18 say so.
- **Re-placed particles** (`SCN` `moves`, pm added to the reading's places, the same at every key that uses the place; "r2" the third
  reactant instance, "p3" the fourth product instance). The data notes allow it: "The reaction scenes show which atoms end up where, not
  the spacing of particles in a crystal or a solution." `halogen`: Cl₂ r0/p4 → Br₂ (441, −160), K⁺ r1/p0 (−58, 348) and r3/p2
  (−478, −208), Br⁻ r2 / Cl⁻ p1 (222.5, 348), Br⁻ r4 / Cl⁻ p3 (−197.5, −208): Cl₂ beside two rows of K⁺ and Br⁻. `silver`: Ag⁺ r0
  (−254, −349.7), NO₃⁻ r1/p1 (−454, 129.7), Na⁺ r2/p2 (454, 129.7), Cl⁻ r3 (254, −349.7): four ions in two rows of two; at move and
  form the AgCl pair p0/p3 (34.5, 379.7), its ions at the reading's 277 pm "as in the crystal" (a 30 pm gap at the radii), apart from Na⁺
  and NO₃⁻. `methane`: the two waters p1 (136, 28) and p2 (−136, 28). `thermite`, the one scene re-placed ion by ion: Fe³⁺ r0 (260,
  90) and r1 (260, −24), O²⁻ r2 (252.4, 33), r3 (267.6, 33), r4 (260, 163), and at move and form Al³⁺ p0 (260, 90) and p1 (260, −24),
  O²⁻ p2 (267.5, 33), p3 (252.5, 33), p4 (260, 152): the reading's arrangement kept (the two metal ions between the oxide ions, one
  oxide above), spread until the ions touch (Fe–O 198 pm, Al–O 187 pm, the sums of the radii); the two Al atoms r5 (−625, −287) and r6
  (145, −137) and the two Fe atoms p5 (−625, −325) and p6 (145, −175) stand at the lower sides of the oxide unit, not fully below it, so
  that every charge badge sits beside its own ion at 0.47 (call 9; the alternative is scale 0.4545 with the atoms fully below). `hcl`
  and `h2o2` move nothing. Rigid turns only (`turns`, Euler degrees): CH₄ r0 (54, 112, 20) so its four H show; the waters of `h2o2` and
  `methane` (−14.2, 0, 0) so each stands mirror-symmetric about its H–O–H bisector (0 px, 0° measured).
- **Gaps and visible discs.** At every key no two particles come within 12 px (16 px built into break and move); at start and form
  separate particles stand 60 px or more apart (the teacher's 6.1 remark; the ions of one formula unit count as one particle): hcl 311.6
  / 126.9, h2o2 220.9 / 136.5, halogen 62.8 / 64.1, silver 90.7 / 63.3, methane 98.8 / 66.3, thermite 64.6 / 69.5 px. Every sphere at
  every key shows 85% or more of its disc and its whole symbol, with one named exception (`facts.js` `FLOOR_EXC`, call 6): at
  `methane/start` the two back H of CH₄ show 0.783 and 0.802 of their discs, symbols whole (no rigid turn of CH₄ reaches 0.85).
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
  other sphere (`facts.js` `badgeGaps`; 47 badges at 11 bench keys, 82 badges on 19 deck frames; largest ratio 0.33; the upper Al³⁺ at
  `thermite/form` passes at 0.326). `BADGE_EXC`, the list of named exceptions to that rule, is empty, and `chem.js` asserts it. "Not
  between" (`badgeBetween`, `BETWEEN_PAD` 12): every thermite badge on slide 18 stands 12 px or more clear of any segment joining two
  spheres outside its particle (smallest margin 12.1 px), asserted on frames 0 to 5. On slides 9 and 10 (halogen, silver) the badges are
  left as built (call 10): 24 of their 52 deck badges sit on such a line, each touching its own ion and meeting the one-third rule;
  `chem.js` lists them. The placement passes are `thirdPass` (halogen, silver) and `fixPass` (thermite) in `sims-62`.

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
orange). Atoms use the CPK colors in both themes (H, C, N, O from the shared table; Na `#9b5ce0` as 6.1; K `#8f40d4`, Cl `#35c635`, Br
`#a62929`, Ag `#c0c0c0`, Al `#bfa6a6`, Fe `#e06633`, the reading's), the symbol on every sphere, the renderer picking white or dark ink.
The dancers and letter tiles (slides 2 and 6) are lesson tokens in `css-62`, light tints in the light theme and deep tints in the dark,
each with an `--ink` outline and an `--ink` letter, told apart by their letters, never a quantity color. The picked option (`css-62`,
copied from `css-61`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the
other options at 0.4, no ✓ or ✗; graded checks keep the shared green and red style. `--accent` appears only there and as a word-card icon
tint. Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02): every text reads 4.5:1 or more
(the lowest: the "yes ✓" chip 5.21 light, the count chip 5.48 dark); the legend's "O" icon is 4.40:1, bold 34 px, the O sphere's own white
on `#e3332a` as in 5.2, 5.4 and 6.1; every sphere symbol reads 3:1 or more (the lowest Fe 3.19 light, at fog 0.06); every shape reads 3:1
or carries an `--ink` outline that does, except the dark-theme spheres under Known limitations. Every canvas label sits on the panel,
never on a drawn part: step 02 moved the `railWeld` `clamp` label "mold" from over the steel rail (2.35:1 light, 1.48:1 dark) to under the
mold.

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
- The methane start view shows two H at 78% and 80% of their discs (call 6).
- "No class activity makes CO." is drawn in the `co/answer` picture, not as an HTML badge (call 7); on slide 11's CO frames the labels sit
  6 px over the pictures (the l1 band leaves a 749 × 587 px room).
- Slide 18's thermite scene moves its two Al atoms and its two Fe atoms apart (call 8) and keeps them at the lower sides of the oxide
  unit at scale 0.47 (call 9).
- On slides 9 and 10 some charge badges sit on a line between two other spheres; each touches its own ion (call 10).
- Slides 12 and 17 show three plan cards as band captions under the picture (the sorter and the beakers keep the full width until the
  check); slide 6's frame labels are "pattern 1" to "pattern 5" so the footer cue does not name the check's answer; "Predict:" leads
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
