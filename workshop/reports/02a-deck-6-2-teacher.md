# Report 02a: the teacher's six remarks on deck 6.2

Step: 02a · Lesson: 6.2 · Commit: none. This is the working tree on `workshop/unit6-6-2` at HEAD b1d276d; the orchestrator commits.

## Done

Items 1, 2, 3, 4 and 6 are done. Item 5 is not done: no rigid turn of CH₄ meets both of its conditions without lowering the 85% gate (see Deviations).

Files changed, all inside the brief's Constraints:
- `tools/slides-kit/parts/lessons/6-2/`: `sims.html`, `gen_slides.py`, `css.css`, `facts.js`, `chem.js`, `zoomchecks.js`, `scratch-check.js`, `gen_scratch.py`, `budget.json`, plus the generated `slides.html` and `scratch.html`;
- `unit6/slides-6-2.html` (rebuilt);
- `tools/slides-kit/docs/handoff-6-2.md`.

Not changed:
- no shared part, audit, `build.py`, `suite.py`, `registry.json`, `README.md`, blueprint or `unit6/index.html`;
- the registry needed no change, because no "slide N" text changed and the check count and periods are the same.

I did not open the rejected deck.

Before and after frames are in `artifacts/02a/frames/`, as 1600 × 900 JPEGs named `before-<theme>-s<N>f<F>.jpg` and `after-<theme>-s<N>f<F>.jpg`. The before frames come from `git show HEAD:unit6/slides-6-2.html`. Slide 7 has one more frame after 02a, so `after-…-s7f6` is the new `form` frame and the old f6 to f9 are now f7 to f10.

### 1. The weld drawing (`railWeld`, slides 3 and 18): done

The drawing is redrawn in `sims.html` (the `railWeld` block), for all four stages, on slide 3 and on slide 18's weld frames.

**The view.** It is a side view seen a little from above: an oblique projection, with depth running up and to the right. This lets each rail show its real profile.
- Each rail is the rail section extruded along the track, with a wide head with rounded top corners, a thin web and a wide flat foot (`RPROF`, in mm).
- The left rail's cut end shows the whole profile across the gap.
- The rails rest on three brown sleepers over a gravel band in `--muted` tints. The band is background only.
- On slide 18 frame 9 (the room beside the side column), three narrower sleepers fit.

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
- Bench glides: gap → clamp 917 ms, clamp → pour 1617 ms, pour → trim 917 ms, with 0 overlaps and 12 px margins.

**Frames:** `before-`/`after-{light,dark}-s3f0` to `s3f4`, `s18f8`, `s18f9`.

### 2. Slide 7: the magnesium atoms on the burning magnesium frames: done

**The scene.**
- 6.1's `mgo` scene and its data are copied into `sims-62`; nothing is imported. `RX.mgo` comes from `unit6/reading-6-1.html` line 6759, with a source comment.
- `sims-62` adds Mg and Mg²⁺ in `IONS`, `COV` Mg 141 pm, and Mg `#86b81e`.
- `facts.js` reads the 6.1 reading itself and asserts that its `O2` and `SOLID_CAP` equal 6.2's.

**The frames.**
- **Frame 5** (the card "Burning magnesium is synthesis too: 2Mg + O₂ → 2MgO."): the picture cuts to `mgo/start`, captioned "Two magnesium atoms and one O₂ molecule.".
- **Frame 6 (new)** regroups to `mgo/form`:
  - its caption is "Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO.";
  - the regroup runs through break and move: 1.0, 1.0 and 1.0 s, with rests of 272 and 288 ms, and a peak of 228 px/s;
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
- One segment of 1.2 s at 374.2 px/s.
- Start and break hold the same places (as before), and move and form do too. A form-key difference of 0.7 px inside AgCl is below the motion threshold; the bench lists move → form as "at once".

**Measured on the deck** (`chem.js`, 17 frames, 32 units) and on the bench (10 slides, 18 units):
- badges level within 0.2 px;
- the gap inside a unit: halogen 20.6 to 23.1 px, silver 19.6 to 28 px (AgCl 15.6 px), always smaller than the gap to another particle (63.6 px or more);
- units 63.7 / 69.7 px (halogen) and 79.2 / 83.2 px (silver) from everything else at start / form.

`facts.js` `unitCheck` holds the rule. `chem.js` and `scratch-check.js` assert it for every key of halogen, silver and mgo. Thermite is unchanged.

**Frames:** `s9f0`, `s9f4`, `s10f0` and `s10f4` (start and form) in both themes.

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

### 5. Slide 11: methane: not done (see Deviations)

Methane keeps HEAD's turn (54, 112, 20), so `FLOOR_EXC` is still there.

The proposal frames are `frames/proposal-methane-{light,dark}-s11f0.jpg`: turn (132, 196, 76), no H over the C, but two H at 0.766 and 0.769. The before and after of s11f0 are identical.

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
- the bench (85 slides, 772 assertions);
- two new sections, "Equations never break mid-side" and "Item numbers carry a dot";
- the motion figures for halogen, silver and mgo;
- the scenes, with Mg, mgo, the scales (silver 0.52, mgo 0.79) and the extents;
- the re-placed particles;
- the gaps;
- the methane note;
- the unit badge rule, replacing call 10;
- a new "The weld drawing" section;
- a new "Slide 7: burning magnesium" section;
- the color list (the fresh weld dull red);
- the label line;
- the Known limitations.

## Verification

SUITE_PLACEHOLDER

## Repo state

REPO_PLACEHOLDER

## Deviations

1. **Item 5 is not done.** The brief asks for a rigid turn of CH₄ with "no H over the face of the C" and "each H 85% or more of its disc … at every key". With the reading's geometry and the fixed view (yaw −10°, pitch 14°), no rigid turn meets both.
   - I searched turns of CH₄ on a grid, then refined, with the scene engine outside the deck: scratch tools `ch4*.py` and `lay.js`.
   - With no H centre over the C disc, the best turn is (132, 196, 76). Its two back H show 0.766 and 0.769 of their discs, with their symbols whole.
   - Every turn that gives all four H 85% puts one H over the face of the C, and the C then drops to 0.816.
   - Inside the current `FLOOR_EXC` floors (0.78 and 0.80), the best clearance between the front H and the C face is 65 px, against 63 px now. That is no visible change.

   I did not lower the gate. Methane is unchanged, with turn (54, 112, 20) and `FLOOR_EXC`. The proposal frames are in `frames/proposal-methane-*`.
2. **Slide 7's band is `c3 tight`** (a lesson CSS rule: 118 px, line height 1.1 for its three one-line captions). This keeps the burning magnesium card whole, with its badge, beside the magnesium nitride card, as on HEAD's frame 6. The font size is unchanged (34 px).
3. **The hcl "Simulation only." badge** no longer shows on slide 7's burning magnesium frames. The picture there is now the card's own reaction, and B7 allows only the badges of the reactions shown. This is the only removed text in the frame-text diff besides items 2 and 6.
4. **The rule frame (s07 f8) keeps `mgo/form`.** The brief says the form picture "stays on the next card" and the rule card and check "follow as now". The check still cuts to `s1/eq`.
5. **The `mgo` scene adds one path bend** (break → move, the lower O atom), to meet the overlap rule. The atom map and keys are as copied from 6.1.
6. **The weld's stand is a post and arm on the left**, not a tripod, so that the leaders of "mold", "crucible: …" and "Molten iron" cross no drawn part.
7. **The check option rows on slides 6 and 8 are 5 px shorter.** With item 4's markup, the check questions there ("What type of reaction is CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl?" and the limestone one) keep each side whole, so they take three lines instead of two. The first full suite run then failed `walk` in both themes: the check card left its side column by 7 px on s6f8, s6f9, s8f7 and s8f8. A lesson CSS rule (`#s06-check`, `#s08-check`) gives their option rows 2 px of padding above and below instead of 4 (77 → 72 px each). Font sizes and text are unchanged, and `walk` then passed in both themes. Frames: `before-`/`after-{light,dark}-s6f8` and `s8f7`.

## Open questions

1. Item 5: lower the methane floor? Two options:
   - accept turn (132, 196, 76), with the back H at 0.766 and 0.769 and no H over the C, by naming them in `FLOOR_EXC` at those values;
   - keep HEAD's view (0.783 and 0.802, with one H near the C face).
2. Is the oblique side view of the weld what the teacher means by "a side view"? A flat elevation cannot show the rail profile (head, web, foot) the brief asks for.
