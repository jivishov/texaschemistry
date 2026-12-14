# Report 02a: the teacher's six remarks on deck 6.2

Step: 02a · Lesson: 6.2 · Commit: none. This is the working tree on `workshop/unit6-6-2` at HEAD 14d1898 (the brief's commit was b1d276d; the orchestrator's WIP snapshots and log commits followed). The orchestrator commits.

## Done

All six items are done. Item 5 is done by the orchestrator's ruling: no rigid turn of CH₄ meets both of its conditions, and the orchestrator chose the turn (132, 196, 76) with the two back H named at 0.76 (Deviation 1). Three later orchestrator items are also applied: Cl₂ and Br₂ on slide 9 are raised clear of the charge badges (item 3), slide 18's narrow-room sleepers are spaced apart (item 1), and the weld's oblique side view is accepted as it is.

Files changed, all inside the brief's Constraints:
- `tools/slides-kit/parts/lessons/6-2/`: `sims.html`, `gen_slides.py`, `css.css`, `facts.js`, `chem.js`, `zoomchecks.js`, `scratch-check.js`, `gen_scratch.py`, `budget.json`, plus the generated `slides.html` and `scratch.html`;
- `unit6/slides-6-2.html` (rebuilt);
- `tools/slides-kit/docs/handoff-6-2.md`.

Not changed:
- no shared part, audit, `build.py`, `suite.py`, `registry.json`, `README.md`, blueprint or `unit6/index.html`;
- the registry needed no change, because no "slide N" text changed and the check count and periods are the same.

I did not open the rejected deck.

Before and after frames are in `artifacts/02a/frames/`, as 1600 × 900 JPEGs named `before-<theme>-s<N>f<F>.jpg` and `after-<theme>-s<N>f<F>.jpg`. The before frames come from step 02's deck, `git show b1d276d:unit6/slides-6-2.html` (the brief's HEAD; md5 59b0fc7137194a6bd1c377c33cd8e496). Slide 7 has one more frame after 02a, so `after-…-s7f6` is the new `form` frame and the old f6 to f9 are now f7 to f10.

### 1. The weld drawing (`railWeld`, slides 3 and 18): done

The drawing is redrawn in `sims.html` (the `railWeld` block), for all four stages, on slide 3 and on slide 18's weld frames.

**The view.** It is a side view seen a little from above: an oblique projection, with depth running up and to the right. This lets each rail show its real profile.
- Each rail is the rail section extruded along the track, with a wide head with rounded top corners, a thin web and a wide flat foot (`RPROF`, in mm).
- The left rail's cut end shows the whole profile across the gap.
- The rails rest on three brown sleepers over a gravel band in `--muted` tints. The band is background only.
- On slide 18 frame 9 (the room beside the side column), the sleepers are narrower and spaced so that two drawn sleepers (top and end faces included) keep a clear gap of one sleeper width. Two fit there, one each side of the mold (the orchestrator's slide 18 item; before, three touched). Slide 3 is pixel-identical.

**`clamp`.**
- The mold is two refractory sand halves, front and back, held by two steel clamps. A dashed parting line runs along its top, and a pouring cup sits on top.
- The mold's front half is cut away at the gap, with hatched edges. The gap and the cut rail end show inside.
- The crucible is a cone with a lid, on a post-and-arm stand directly above the cup. Its tap hole is at the bottom. It is cut away to show its charge, the powder.

**`pour`.**
- The tween is 1.6 s (`RW_DUR`). The lit charge glows white-orange, with a few sparks.
- The stream grows from the tap hole into the cup over the first third of the tween. Then the iron fills the gap inside the mold from the bottom up.
- Reduced motion shows the end state.

**`trim`.** The mold and crucible are gone. The weld is a short dull red band (`#a2432c`), flush along the head, with a collar left on the web and foot.

**Labels.**
- They are the reading's words, unchanged: "rail end", "gap: a few centimeters", "mold", "crucible: aluminum powder and iron oxide", "Molten iron" with the chip "about 2500 °C", and "joined rails". No word was added.
- Each sits on the panel with a `--line` leader: above the rails, or right of the crucible and mold.
- The crucible's stand is on the left, so no leader crosses it.

**Parts.**
- Every drawn part has a 2.5 to 3 px `--ink` outline, so it meets 3 : 1 against the panel in both themes.
- Every meaningful part is 60 px or more:
  - rails 93 to 100 px high;
  - gap 67 to 72 px;
  - sleepers;
  - mold 187 px or more;
  - cup;
  - crucible;
  - stream 62 px or more;
  - weld band.

  The `meta()` value `minShape` (the smallest of them) is 67.2 px at gap and trim and 61.6 px at pour on slide 3 (the stream), and 66 px on slide 18 (chem: "shapes 60 px or more").
- The glow and sparks are drawn before the labels, clipped to the panel, and kept clear of every label and of the badge. The badge stays under the drawing.

**Checks.**
- `facts.js` weld checks (labels, chip, badge, no other number): unchanged, PASS.
- Bench glides (final bench run): gap → clamp 904 ms, clamp → pour 1610 ms, pour → trim 914 ms, with 0 overlaps and 12 px margins.

**Frames:** `before-`/`after-{light,dark}-s3f0` to `s3f4`, `s18f8`, `s18f9` (the s18 after frames refreshed for the sleepers).

### 2. Slide 7: the magnesium atoms on the burning magnesium frames: done

**The scene.**
- 6.1's `mgo` scene and its data are copied into `sims-62`; nothing is imported. `RX.mgo` comes from `unit6/reading-6-1.html` line 6759, with a source comment.
- `sims-62` adds Mg and Mg²⁺ in `IONS`, `COV` Mg 141 pm, and Mg `#86b81e`.
- `facts.js` reads the 6.1 reading itself and asserts that its `O2` and `SOLID_CAP` equal 6.2's.

**The frames.**
- **Frame 5** (the card "Burning magnesium is synthesis too: 2Mg + O₂ → 2MgO."): the picture cuts to `mgo/start`, captioned "Two magnesium atoms and one O₂ molecule.".
- **Frame 6 (new)** regroups to `mgo/form`:
  - its caption is "Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO.";
  - the regroup runs through break and move: 1.0, 1.0 and 1.0 s, with rests of 288 and 288 ms (final bench run), and a peak of 228 px/s;
  - `SOLID_CAP` and "Atom colors show the element, not the charge." are in the band;
  - its label is "form".
- **Frame 7** (magnesium nitride) and **frame 8** (rule) keep the form picture.
- **Frame 9** (check) and **frame 10** (answer) are as before: the ammonia equation.

**The caption.** The step caption is drawn on the canvas, 36 px, under the scene. Its keys share one vertical place, so the scene does not shift.

**Scale and layout.**
- The scale is **0.79 px per pm**, the largest that fits slide 7's 717 px room beside the side column. The width binds: the scene is 694 × 223 px with its badges.
- The spheres are O 104.3 px and Mg 222.8 px.
- Gaps are 76.7 px at start and 62 px at form. Every disc shows 0.947 or more.
- The badges are on top of their ions and level, by item 3's rule.

**The path.** A bend `{"1":{"2.1":[70,10,0,0]}}` curves the lower O atom right of the upper one from break to move. Without it, the two O atoms overlapped by 10.5 px mid-path, and the bench failed the overlap rule.

**The mg badge.**
- "Teacher demonstration only: do not stare at the light." is shown once per frame, where it is now: in the burning magnesium card, on frames 5 to 7.
- To keep the card whole beside the magnesium nitride card, the new band is `c3 tight` (`css.css`): three one-line captions at line height 1.1, in 118 px instead of 140. Without it, the side column overflowed by 14 px on frame 7 and the card compacted, hiding the badge.
- The hcl scene's "Simulation only." no longer shows on frames 5 to 8: the picture there is no longer hcl.

**Notes and minutes.**
- Frame 5's notes add "Show the atoms of the card's reaction; the press regroups them.". The slide notes name the 6.1 reading's scene.
- `budget.json`: s07 4.5 → 4.75. Period 1 is now 45.75 min.

**Checks.**
- `chem.js`: B6 is now 22 ion frames, including slide 7's `mgo/form` frames. B7: mg on s07 f5 to f7.
- New STAGES `mgo/start` and `mgo/form` (83 stages in all) check:
  - the atom map, the tally and the charge;
  - the scale, the moves, the gaps, the 85% discs and the caption;
  - the motion `start → break → move → form`.
- The bench adds `mgo` to the scales and the motion runs, including reduced motion.

**Frames:** `s7f5` to `s7f8` in both themes. The before frames show the hcl picture on f5 and f6.

### 3. Slides 9 and 10: each ionic compound reads as one unit: done (replaces call 10)

**Placement.**
- A badge pass `unitPass` (halogen, silver, mgo) puts each charge badge straight on top of its own ion, touching it (1 px). A polyatomic ion's badge goes above its atoms' centroid.
- New moves place each unit's ions side by side on one row, tops level. Only whole particles move, and the reading's atom maps, captions and badge switches are kept.

**`halogen`** (slide 9): k 0.48.
- KBr and KBr sit on one row, then KCl and KCl.
- Cl₂ lies along the row above the second unit, and Br₂ above the first. Both use the rigid turn (0, 0, 90).
- `bends` keep the break → move paths clear: 1.95 s at 375.6 px/s.

**`silver`** (slide 10): k 0.52 (was 0.46).
- At start, AgNO₃ and NaCl (drawn as Cl⁻ Na⁺) sit on one row.
- At move and form, AgCl stands where AgNO₃ was, at 277 pm (15.6 px), and NaNO₃ stands where NaCl was. Cl⁻ dips under NO₃⁻ as NO₃⁻ rises over it (`bends`).
- One segment of 1.2 s at 374.3 px/s (final bench run).
- Start and break hold the same places (as before), and move and form do too. A form-key difference of 0.7 px inside AgCl is below the motion threshold; the bench lists move → form as "at once".

**Badge clearance** (the orchestrator's slide 9 item). Cl₂ (start, break) and Br₂ (move, form and slide 9's later frames) are raised 50 pm (y 92.7 → 142.7), so every badge stands 24 px or more, disc edge to disc edge, from every sphere outside its own ion (`facts.js` `badgeClear`, `BADGE_CLEAR` 24). Before, Cl₂ sat 14 to 17 px above the second K⁺ badge, and Br₂ 7 to 17 px above the first unit's badges. `chem.js` asserts it on every scene frame in both themes (64 badges each), and `scratch-check.js` at every bench key (36 badges). Smallest margins: halogen 30 px (Cl⁻ to Br₂, s9f4), silver 71.9 px, mgo 65.1 px. The halogen run is now 1.0, 2.0 and 1.0 s, peak 370.8 px/s.

**Measured on the deck** (`chem.js`, 17 frames, 32 units) and on the bench (10 slides, 18 units):
- badges level within 0.2 px;
- the gap inside a unit: halogen 20.6 to 23.1 px, silver 19.6 to 28 px (AgCl 15.6 px), always smaller than the gap to another particle (63.6 px or more);
- units 63.7 / 82.5 px (halogen) and 79.2 / 83.2 px (silver) from everything else at start / form.

`facts.js` `unitCheck` holds the rule. `chem.js` and `scratch-check.js` assert it for every key of halogen, silver and mgo. Thermite is unchanged.

**Frames:** `s9f0`, `s9f4`, `s9f5`, `s9f6`, `s10f0` and `s10f4` in both themes (the s9 frames refreshed after the raise).

### 4. Every equation: one line, or broken only after its arrow: done

**The markup.**
- `gen_slides.py` `eqwrap` (applied in `slide()`) wraps every HTML equation into `<span class="nw eql">left →</span> <span class="nw eqr">right.</span>`. That is 49 equations, in cards, checks, options, answers, you-do rows, prompts, samples, tables and slide 22's word bank.
- No text changed: the frame-text diff shows no item 4 line.
- In slide 22's bank chip, the inner spans take no chip style: `css.css` `.bank>span>.nw`. The `chem.js` bank readers now read `.bank>span`.
- The `data-fb` feedback strings hold no arrow.

**The canvas.** The painters (`eqLay`, the bench painters, the sorter) split only at the arrow (`lines=[segs]` or the split after `ai`). I confirmed this in the code and by the new assertion.

**The assertion** (`chem.js`). On every frame, in both themes, at 1920 × 1080:
- every shown `.eql`/`.eqr` is one line box: light 195 frames and 292 sides; dark the same;
- 0 equations broke at the default size. Slide 19's third you-do row breaks after its arrow in the 1600 px frames, which the rule allows;
- no shown arrow stands outside an `.eql`;
- no canvas line with an arrow or " + " starts with either or ends with "+" (70 lines).

- The check questions of slides 6 and 8 now take three lines; their option rows are 5 px shorter to keep the card in its column (Deviation 7).

**Frames:** `s9f6` (the zinc card: "Zn + 2HCl → ZnCl₂ + H₂." on one line), `s19f9` and `s19f12` (the you-do rows), and `s6f8` and `s8f7` (the checks), in both themes.

### 5. Slide 11: methane: done by the orchestrator's ruling

- CH₄ takes the turn (132, 196, 76), the S4 view, in `sims.html` and the `facts.js` mirror, with the proposal's bends for break → move.
- No H centre lies over the C disc (the closest is 0.7 px outside its edge). The two back H, `0.3 H` and `0.4 H`, show 0.766 and 0.769 of their discs, symbols whole; `FLOOR_EXC` names each at 0.76, no lower. HEAD's entries (`0.1 H` at 0.78, `0.4 H` at 0.80) belonged to the old turn and are replaced (Deviation 1).
- CH₄ is whole at the start and break keys (slide 11 frames 0, 1 and 2). Both pass: at break every H shows 0.85 or more.
- `facts.js` `ch4Check` (`CH4_FLOOR` 0.76): no H centre inside the C disc, every H 0.76 or more, every H symbol whole. `chem.js` asserts it at every frame where CH₄ is whole, in both themes (3 frames each); `scratch-check.js` on the bench (start and break).
- Motion: 1.0, 1.55 and 1.0 s, peak 377.4 px/s (final bench run); the overlap rule's worst excess 0.98 px (break → move), within its tolerance.

**Frames:** `before-`/`after-{light,dark}-s11f0` (start) and `s11f2` (break). The proposal frames stay.

### 6. Item numbers carry a dot: done

- The ladder (`QS` and `facts.js` `QUESTIONS`): "1. A fuel and O₂, giving CO₂ and H₂O?" to "5. Two compounds on each side, partners swapped?".
- Slide 15's fixed-order rows: "1." to "5." (`ordl`).
- A scan of slides 12 to 26 found no other undotted numbered item. Slide 19's you-do rows already read "1." to "3.", and nothing earlier is numbered.
- Objective numbers, "Question 1" and "Checkpoint 1" stay as they are.
- The chem and zoom checks read the new text.

**Frames:** `s12f1`, `s12f4` and `s15f0` in both themes.

### Handoff

`docs/handoff-6-2.md` is updated with:
- frames (195) and stages (83);
- period 1 at 45.75 min;
- the bench (85 slides, 774 assertions);
- two new sections, "Equations never break mid-side" and "Item numbers carry a dot";
- the motion figures for halogen, silver and mgo;
- the scenes, with Mg, mgo, the scales (silver 0.52, mgo 0.79) and the extents;
- the re-placed particles;
- the gaps;
- the methane note;
- the unit badge rule, replacing call 10;
- a new "The weld drawing" section;
- a new "Slide 7: burning magnesium" section;
- call 6 (the S4 view, the two back H at 0.766 and 0.769 named in `FLOOR_EXC`), `ch4Check`, the halogen raise and badge clearance, and the narrow-room sleepers;
- the color list (the fresh weld dull red);
- the label line;
- the Known limitations.

## Verification

### Build

`python3 tools/slides-kit/build.py 6 2`: `unit6/slides-6-2.html`, **md5 895b03afa64bf706d6105625e7e90a1d**, 370730 bytes, 3249 lines; 26 slides, **195 frames** (walk, back and print count 195), **83 stages**. The generated `parts/lessons/6-2/slides.html` and `scratch.html` regenerate byte-identical (`gen_scratch.py`: 85 scratch slides, 6 animations).

### The bench (`artifacts/02a/scratch-check/`)

`build.py 6 2 --scratch`: md5 5d9a8dd0c68147a917d6b179e26c5f41 (292868 bytes). `scratch-check.js`: **PASS 774 assertions** (02: 755), exit 0. It covers `railWeld` ×4, `mgo` on slide 7, `halogen`, `silver` and `methane`.

### Final suite (`artifacts/02a/suite-run.txt`)

`python3 tools/slides-kit/suite.py 6 2 --theme both --matrix`: **`== 6.2: 23 of 23 pass, 0 fail, 2829.3 s`**, rc 0.

| Audit | Light | Dark |
|---|---|---|
| walk | 195 states, max empty 15% (s3f6), PASS | 195 states, max empty 15% (s3f6), PASS |
| back | 195 forward, 195 back, PASS | 195 forward, 195 back, PASS |
| zoom | 791 zoomed states over 195 frames (re-flow 430, transform 361); min fill 61%; Back tests 26; PASS | the same counts, PASS |
| zoom matrix | 12 of 12 combinations PASS, **0 fails**, 279 zoomed states each | 12 of 12 combinations PASS, **0 fails**, 279 zoomed states each |
| layout | 195 frames, 28 option lists (stacked 20, row 8), clipped or ellipsized 0, **overlap 0 intersections on 0 frames, no baseline**, 5524 boxes (2551 DOM, 2001 canvas labels, 972 canvas shapes), 0 covered canvas labels, 47 sphere scenes, 15 of 15 animations instrumented, live 0 frames, PASS | the same counts, PASS |
| contact | 100 + 95 shots, PASS | 100 + 95 shots, PASS |
| zoomsheet | 102 + 9 shots, PASS | 102 + 9 shots, PASS |

Audits that run once:
- fonts: PASS (light pass);
- keys: PASS 48 checks;
- readability: PASS;
- print: PASS stage hidden=true, 26 slides, 195 frame lines, 16 PDF pages;
- render3d: PASS;
- extras: PASS;
- chem62 (deck): **PASS 308 checks** (02: 301);
- timing: **period 1 45.75 min, period 2 45.75 min**, PASS (47 or less);
- supgap: 186 symbol and charge pairs, PASS;
- click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS;
- xcheck: **103 of 103 pass**.

**The zoom matrix** (`artifacts/02a/zoom-matrix.txt`): 1024×768, 1366×768, 1536×864 and 1920×1080, each at ×1, ×1.25 and ×1.5, loaded at another size, motion on. Light 12 PASS, 0 fails; dark 12 PASS, 0 fails. The fail-shot folders are empty.

### `build.py --all` (`artifacts/02a/build-all.txt`, `md5-after-build-all.txt`)

Run in the repo after the suite. Every reference deck is byte-identical to the brief's md5, and so are the committed files under `unit4/`, `unit5/` and `unit6/`:

| Deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | 895b03afa64bf706d6105625e7e90a1d (this step) |

### Frame-text diff (`artifacts/02a/textdiff/`)

Before: step 02's deck `git show b1d276d:unit6/slides-6-2.html` (md5 59b0fc71…, 194 frames). After: the final deck (195 frames). Tool: step 02's `frametext.js` (each frame's DOM text and canvas texts, light, reduced motion, 1600 × 900; console errors 0). Teacher notes: `artifacts/02a/tools/notes.py` (each slide's notes and each frame's note).

Every changed line (`frametext-diff.txt`, 68 lines; `notes-diff.txt`):

- **Item 2 (slide 7), and Deviation 3:**
  - s7f5 DOM: "Simulation only." removed (Deviation 3); the canvas now draws "Two magnesium atoms and one O₂" / "molecule." (was no text).
  - s7f6 (new frame `form`) DOM: the band adds "Ions are drawn the size of their atoms. One formula unit stands for a whole crystal. Atom colors show the element, not the charge."; no "Simulation only."; canvas "2+", "2−", "2+", "2−", "Mg²⁺ and O²⁻ ions, 211 pm apart as in the" / "MgO crystal, make two formula units of" / "MgO.".
  - s7f7 (magnesium nitride, was f6) and s7f8 (rule, was f7): the same band text and canvas texts as s7f6; "Simulation only." removed.
  - s7f9 and s7f10 (check, answer; were f8 and f9): text unchanged, renumbered.
  - Notes: slide 7's notes add "The burning magnesium frames show the 6.1 reading's scene mgo (2Mg + O₂ → 2MgO): the atoms first, then the two MgO formula units on the press, as in Lesson 6.1."; s7f5's note adds "Show the atoms of the card's reaction; the press regroups them. Two magnesium atoms and one O₂ molecule."; the new s7f6 note is "Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO. The tally: Mg 2 | 2, O 2 | 2. Two reactants, one product: synthesis. Read the captions: ions are drawn the size of their atoms; atom colors show the element, not the charge (the badges show the charges)."; the notes of the old f6 to f9 are unchanged on f7 to f10. No other slide's notes changed.
- **Item 6:**
  - s12f0 to s12f9 (10 lines), the ladder's canvas texts: "1 A fuel and O₂, …" → "1. A fuel and O₂, …", and likewise "2." to "5." (in s12f8 and s12f9 the wrapped form "1. A fuel and O₂, giving CO₂ and" / "H₂O?").
  - s15f0 DOM: "1 Write correct formulas. … 5 Use the smallest whole numbers." → "1. … 5. …".
- **Item 4:** no line (markup only).

No other line differs. The refreshed diff is byte-identical to the one written before the orchestrator's last three items (they changed no text).

### Searches (final deck)

- `grep -c "…" unit6/slides-6-2.html` → **0**.
- `grep -o -i -E '\bmol\b|moles?\b|molar|g/mol|Avogadro|6\.022|\bmass(es)?\b|\bgrams?\b|Unit 5' unit6/slides-6-2.html | sort | uniq -c` → **no output, 0 hits**.

### Artifacts (`workshop/artifacts/02a/`, images JPEG only, each 800 KB or less)

- `frames/`: 104 before and after frames of items 1 to 6, 1600 × 900, plus the methane proposal frames; unchanged in this run (the deck has not changed since they were refreshed).
- `sheets/`: `contact-{light,dark}-1-a/b`, `contact-{light,dark}-2-a/b` (195 presses per theme), `zoomsheet-{light,dark}-1-a/b`, `zoomsheet-{light,dark}-2` (111 zoomed states per theme); 141 to 783 KB.
- `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `md5-after-build-all.txt`, `scratch-check/`, `textdiff/`, `tools/notes.py`, `progress.md`.

The final bench run's measured glides and peaks differ from the earlier runs by sampling only (up to 13 ms and 0.1 px/s); the report and the handoff give the final run's values.

## Repo state

| File | md5 | Size |
|---|---|---|
| `unit6/slides-6-2.html` | 895b03afa64bf706d6105625e7e90a1d | 370730 bytes |

The reference decks are unchanged (table above). No shared part changed.

Commit: none; the orchestrator commits. `git status --short` on HEAD 14d1898 (the deck, the parts and most of the handoff are already in the orchestrator's WIP snapshots):

```
 M tools/slides-kit/docs/handoff-6-2.md
 M workshop/artifacts/02a/progress.md
 M workshop/artifacts/02a/scratch-check/bench-md5.txt
 M workshop/artifacts/02a/scratch-check/scratch-check-62.json
 M workshop/artifacts/02a/scratch-check/scratch-check.txt
 M workshop/reports/02a-deck-6-2-teacher.md
?? workshop/artifacts/02a/build-all.txt
?? workshop/artifacts/02a/md5-after-build-all.txt
?? workshop/artifacts/02a/sheets/
?? workshop/artifacts/02a/suite-run.txt
?? workshop/artifacts/02a/textdiff/notes-02a.txt
?? workshop/artifacts/02a/textdiff/notes-diff.txt
?? workshop/artifacts/02a/textdiff/notes-head.txt
?? workshop/artifacts/02a/tools/
?? workshop/artifacts/02a/zoom-matrix.txt
```

In this run the handoff changed only the silver and methane peaks (374.2 → 374.3, 377.3 → 377.4 px/s, the final bench run). The bench records under `scratch-check/` differ only in sampled milliseconds and the scratch path.

The whole change against the brief's commit (`git diff --name-only b1d276d`, the working tree), leaving out `workshop/artifacts/02a/`, `workshop/reports/02a-deck-6-2-teacher.md` and the orchestrator's own `workshop/` files: `tools/slides-kit/docs/handoff-6-2.md`, `tools/slides-kit/parts/lessons/6-2/` (`budget.json`, `chem.js`, `css.css`, `facts.js`, `gen_scratch.py`, `gen_slides.py`, `scratch-check.js`, `scratch.html`, `sims.html`, `slides.html`, `zoomchecks.js`) and `unit6/slides-6-2.html`. All are in the brief's list.

No browser, node or suite process is left running.

## Deviations

1. **Item 5, by the orchestrator's ruling.** The brief asks for a rigid turn of CH₄ with "no H over the face of the C" and "each H 85% or more of its disc … at every key". With the reading's geometry and the fixed view (yaw −10°, pitch 14°), no rigid turn meets both: every turn that gives all four H 85% puts one H over the face of the C (which then drops to 0.816), and with no H centre over the C disc the best turn, (132, 196, 76), leaves the two back H at 0.766 and 0.769 (scratch tools `ch4*.py` and `lay.js`). I reported this and did not lower the gate. The orchestrator then ruled: take the turn (132, 196, 76) and name the two back H in `FLOOR_EXC` at 0.76, no lower. That is applied. One reading of "everything else in `FLOOR_EXC` stays as it is": HEAD's two entries (`0.1 H` 0.78, `0.4 H` 0.80) were the old turn's back H. At the new turn `0.1 H` shows its whole disc, so I removed its entry rather than keep an exception that no longer applies, and `0.4 H`'s entry now reads 0.76. `FLOOR_EXC` has no other entries.
2. **Slide 7's band is `c3 tight`** (a lesson CSS rule: 118 px, line height 1.1 for its three one-line captions). This keeps the burning magnesium card whole, with its badge, beside the magnesium nitride card, as on HEAD's frame 6. The font size is unchanged (34 px).
3. **The hcl "Simulation only." badge** no longer shows on slide 7's burning magnesium frames. The picture there is now the card's own reaction, and B7 allows only the badges of the reactions shown. This is the only removed text in the frame-text diff besides items 2 and 6.
4. **The rule frame (s07 f8) keeps `mgo/form`.** The brief says the form picture "stays on the next card" and the rule card and check "follow as now". The check still cuts to `s1/eq`.
5. **The `mgo` scene adds one path bend** (break → move, the lower O atom), to meet the overlap rule. The atom map and keys are as copied from 6.1.
6. **The weld's stand is a post and arm on the left**, not a tripod, so that the leaders of "mold", "crucible: …" and "Molten iron" cross no drawn part.
7. **The check option rows on slides 6 and 8 are 5 px shorter.** With item 4's markup, the check questions there ("What type of reaction is CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl?" and the limestone one) keep each side whole, so they take three lines instead of two. The first full suite run then failed `walk` in both themes: the check card left its side column by 7 px on s6f8, s6f9, s8f7 and s8f8. A lesson CSS rule (`#s06-check`, `#s08-check`) gives their option rows 2 px of padding above and below instead of 4 (77 → 72 px each). Font sizes and text are unchanged, and `walk` then passed in both themes. Frames: `before-`/`after-{light,dark}-s6f8` and `s8f7`.

## Open questions

None open. The two questions of the first draft are settled by the orchestrator:
1. Item 5: the turn (132, 196, 76), with the back H at 0.766 and 0.769 named in `FLOOR_EXC` at 0.76 (Deviation 1).
2. The weld: the oblique side view is accepted as the teacher's "side view"; no change.
