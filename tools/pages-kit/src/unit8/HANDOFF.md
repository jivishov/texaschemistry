# Unit 8 handoff: build Lesson 8.3, Saturation and solubility curves

First written after Lesson 8.1 (commit `295050c`), then updated after Lesson 8.2 was built and reviewed (commits
`d1587d4`, `f7dbdde`, `c09c886`, `73a342e`, `67693d2`). A new session starts with no memory of that work; everything it
needs is in this file and the repository.

## 1. Working rules

**The user.** A high-school chemistry teacher who publishes this course at texaschemistry (repo `jivishov/texaschemistry`).
- Be concise and plain. No emojis, filler or hype. Say what is wrong honestly.
- **Never write an em dash** ("—") in anything: pages, code comments, commits or chat. Use a period or a comma instead.
  The only exception is a verbatim quotation of a source.
- **Plan first and ask before building.** Give a short ordered plan and wait for the user's "yes" before each
  implementation step. In this project one lesson is one step.
- When debugging, show the whole file if more than half of it changes; otherwise show only the changed parts.

**Git.**
- Work on branch `claude/cool-dijkstra-7gok8j`, and fetch it first: earlier sessions pushed to it.
- Push with `git push -u origin claude/cool-dijkstra-7gok8j`, retrying up to 4 times with backoff.
- Commit after each accepted step. Do not open a pull request unless asked.
- Never put a model name in a commit message or in code.

**Hard constraints.**
- Never write anything in `unit1/` to `unit7/`, or in the course home `index.html`, until the hub step.
- `python3 tools/pages-kit/kit.py check` must still print "74 of 74 published pages rebuilt byte-identical". This means
  you must **not edit any kit module that Units 1 to 7 use**: `view3d`, `anim3d`, `reader`, `simkit`, `missions.tpl`,
  the CSS modules and the rest. Work around a module's limits in the lesson's own `sims.js`, or in
  `src/unit8/common.js` (its `STY` string holds the unit's CSS). `modules/js/soln.js` belongs to Unit 8 only, so you may
  change it, but update `tests/soln.test.js` with it.
- No worksheets.
- Load nothing from a CDN and download no images or media. Google Fonts is the site's existing convention and is fine.
- Name no makers, suppliers, employees or prices. Nothing is ever tasted.

## 2. Where the project stands

| Step | Status |
|---|---|
| 1. The kit (`tools/pages-kit/`) | Done. The original generator was lost; this one was rebuilt from the 74 published pages and reproduces them byte for byte. |
| 2. Fact check and `unit8/blueprint.html` | Done. The blueprint is the plan for every lesson. |
| 3. `soln.js`, the unit data (`src/unit8/common.js`), glossaries 1 to 6, tests, image prompts | Done. |
| 4. Lessons, one step each | **8.1, 8.2 and 8.3 done and reviewed.** Next: **8.4**, then 8.5 and 8.6. Sections 3, 4 and 5 below still describe 8.3: rewrite them for 8.4 from the blueprint and `research/r83-curves.md` item 9 before building it. |
| 5. Unit hub page, course-home tile, final checks | Later. The user will make the 8 hub images with Codex from `src/unit8/image-prompts.md`. If they are not ready by then, draw simple tiles. |
| 6. Case file, "Scale at the desalination plant" | Optional, last. Until it exists the missions pages keep `noCaseTab:true`. |

**Not linked yet.** The pages `unit8/reading-8-1.html` to `reading-8-3.html` and `missions-8-1.html` to `missions-8-3.html`
exist, but nothing links to them.
The Unit 8 tile on `index.html` stays "planned" until step 5.

## 3. Read these first, in this order

1. `tools/pages-kit/README.md`: the commands, the anatomy of a page, the modules and the source layout.
2. `unit8/blueprint.html`, **section 6 (Lesson 8.3)**: the objectives, the evidence, the misconceptions, the surfaces
   and the missions. Also read sections 11 to 14: the matrix, assessment, sources and the data notes.
3. `tools/pages-kit/src/unit8/research/r83-curves.md`, items 0 to 8: the fact check behind every 8.3 number, with a
   verdict for each. Item 9 belongs to 8.4. Anything marked **not confirmed**, **not opened** or "do NOT cite" must not
   be used, or must be checked first.
4. Lesson 8.2's sources, `tools/pages-kit/src/unit8/lessons/82/`, as the format to copy. They are the most recently
   reviewed lesson: `lesson.json`, `reading.html`, `items.js`, `sims.js`, `setup.js`, `missions.js`, `reading.css` and
   `missions-extra.css`. Then read the commit messages of `git show --stat 295050c c09c886 73a342e`: they list every
   fix the two reviews needed.
5. The 8.3 parts that already exist:
   - `src/unit8/common.js`, block "8.3 solubility curves": `CURVES` (nine salts, g per 100 g of water), `NA2SO4`,
     `CE2SO43`, `SUCROSE`, `O2` and `o2(t)`, `TCEQ`, `POND`, `CO2`, `HEATPACK`; and `SRC`, the source keys. TPWD and
     the UF/IFAS FA27 sheet from r83 item 7 have no key yet; add them if you cite them.
   - `modules/js/soln.js`: `at`, `tempAt`, `place` (±2 g band) and `crystallize`, with the slips `read`, `oneTemp`
     and `per100`.
   - `src/unit8/glossary-3.js`: the 8.3 terms.
   - `tests/unit8.test.js`: the test named '8.3 solubility curves and gases'.
6. For comparison, a published lesson from an earlier unit:
   `python3 tools/pages-kit/kit.py import 7 /tmp/u7` writes it as sources, for example `/tmp/u7/lessons/71/`.

## 4. What 8.3 should contain (from the blueprint)

- **Driving question:** fish gulping at the surface of a Central Texas stock pond on a still August morning. Warm
  water holds more sugar and slightly more salt than cold water, so why does it hold less oxygen?
- **Four sections, each numbered by its objective** (§8.3.1 to §8.3.4). A section can run over several spreads.
  - §8.3.1 Saturation as a balance between dissolving and crystallizing; unsaturated, saturated or supersaturated,
    judged by what an added crystal does. C.11(B).
  - §8.3.2 Reading solubility curves: a solubility, comparing substances, classifying a point, the mass that
    crystallizes on cooling. C.11(B), C.11(C), 2(C).
  - §8.3.3 Supersaturation and the sealed hand warmer. C.11(B).
  - §8.3.4 Gas solubility against temperature with oxygen data; why fish are stressed in warm, still water.
    C.11(C), 3(A).
- **About 24 paragraphs.** Each is `<p class="dual">` with a standard version and a simpler version. The blueprint's
  headings: A solution with a limit; Unsaturated, saturated, supersaturated; Solubility curves; Crystals on cooling;
  The hand warmer: a supersaturated solution; Gases dissolve less when warm; Review.
- **About 12 worked examples** in four sets: reading a solubility; classifying a point; the mass that crystallizes;
  oxygen against a criterion. Each set goes Watch, then Finish it, then On your own.
- **Honors box:** the sodium sulfate peak.
- **Models:**
  - a saturated solution as particles leaving and joining a crystal at equal rates;
  - the solubility curves for the nine salts and sugar (sugar needs its own scale);
  - the curve tool with its beaker;
  - a sealed hand warmer that crystallizes when its disc is clicked;
  - oxygen at five temperatures against the Texas criteria;
  - a pond's oxygen over two days, a simulation from a stated model and labeled as one.
- **Missions:**
  - Reading the curves: 6 readings from the curve tool;
  - Saturated or not: 4 cases (a point below, on and above a curve; the crystals that form on cooling);
  - Ponds and hand warmers: 4 cases (oxygen at a pond's temperature against the criteria; dawn and afternoon; a hand
    warmer that does not start; reheating a hand warmer);
  - `noCaseTab:true`.
- **Items:** 20 in all, 12 in the reading and 8 kept for the slides.
- The anticipation guide, the vocabulary, the review table and list, the summary and the sources, as in 8.2.

## 5. Science traps specific to 8.3

Check each of these as you write. Several are gaps in the blueprint itself: where the blueprint and this list differ,
follow this list and update the blueprint's l83 section to match.

**Units and data.**
- **Curves are in grams of solute per 100 g of water.** Not per 100 mL, and not mass percent, which is what the CRC
  prints. The conversion is 100·w/(100 − w). Label every axis "g per 100 g of water".
- **Do not cite Wikipedia's solubility table** (r83 item 0), and do not mix its sugar or cerium rows with the
  course's data sets.
- **Sodium sulfate.** Use `NA2SO4` only, which is the USGS Bulletin 717 series. Its 30 °C value (40.0) differs from
  the CRC's (41.3), so do not mix the two. Say "about 50 g per 100 g of water at 32.4 °C". "49.7 g at 32.384 °C" is
  not confirmed. No value is printed at the transition itself.
- **Cerium(III) sulfate.** These are 1904 data for the 9-hydrate, from 0 to 65 °C only. Date them on the page, and
  never extend the curve past 65 °C.
- **Sucrose.** Use the Herzfeld series (`SUCROSE`). Sources disagree by several percent at 100 °C, so do not
  print an equation.
- **Sodium acetate.** The jump between 50 and 60 °C is a change of solid, from the trihydrate to the anhydrous
  salt, not smooth dissolving. Say so wherever the curve is shown.
- **Reading tolerance.** A curve reading is accepted within ±2 g per 100 g of water, the curve tool's grid. On a
  steep curve such as KNO₃ above 60 °C, 2 g is less than 1 °C of reading. Ask for readings where the curve is
  readable, and when the answer is a temperature, set the tolerance in °C and show it.

**Saturation.**
- **Saturation is a dynamic balance.** Dissolving does not stop: particles leave and join the crystal at equal
  rates. The glossary-3 entry "saturated solution" says added solid "stays undissolved"; reword it to "no more
  dissolves overall" (it follows OpenStax and is not copied from an earlier unit, so it may be edited). "precipitate"
  and "evaporation" are copied word for word from Units 6 and 1, so leave them.
- **"A crystal left in a saturated solution changes shape while its mass holds steady."** The blueprint says this,
  but r83 gives no source for it. Find a source and add it to r83, or drop the claim.
- **Crystallize, not precipitate.** Crystals that form on cooling crystallize. Keep "precipitate" for the solid that
  forms when two solutions are mixed (8.5), as the copied Unit 6 definition says.
- **A point above the curve** is either a supersaturated solution with no solid, or a saturated solution with the
  extra solid lying undissolved. Do not call every point above the curve supersaturated.
- **The mass that crystallizes.** Use `crystallize()` only for salts that crystallize without water: KNO₃, NaNO₃,
  KCl, NaCl, NH₄Cl, KClO₃, K₂Cr₂O₇ and Pb(NO₃)₂. Sodium sulfate (below 32.4 °C), sodium acetate (below about 58 °C)
  and copper sulfate crystallize as hydrates, which take water out of the solution with them, so the simple
  difference is wrong for them. Scale to the water in the problem: 50 g of water gives half.
- **Not all solids dissolve more when warm.** NaCl barely changes (35.6 to 39.0 g). Sodium sulfate peaks and then
  falls. Cerium(III) sulfate falls.
- **Safety.** K₂Cr₂O₇ (toxic, a carcinogen), Pb(NO₃)₂ (toxic) and KClO₃ (a strong oxidizer) appear as data only,
  never in a student activity. KNO₃ is an oxidizer too: if a lab with it is suggested, name goggles and keep it away
  from heat sources and fuels.

**The hand warmer.**
- **The pouch stays sealed.** The teacher resets it in boiling water (a burn hazard: tongs, no students at the
  pot). It is never opened, cut or tasted.
- **Melting.** The UW figures (melting begins at 58 °C, all dissolved at 79 °C) are for pure sodium acetate
  trihydrate, and a pouch's mix may differ. That is why it is reset in boiling water. Do not give the pouch's exact
  contents.
- **Temperature.** The pouch's 51.8 °C after one minute and 54.8 °C at most come from one tested pouch (Alp and
  Balköse, 2024). Do not claim a pouch reaches 58 °C. If you explain why it stays below, keep to this: crystallizing
  releases heat until the mix nears its melting point, while the pouch loses heat to the air.
- **The UW wording.** The cooled solution is "supersaturated with respect to sodium acetate trihydrate". Keep to that.

**Gases.**
- **Oxygen values** are for fresh water in contact with air at 760 mm Hg (sea-level pressure). A pond a few hundred
  meters up holds a few percent less. Say "at sea-level pressure", or "at 1 atm".
- **TCEQ criteria** are set for Texas surface waters such as rivers, lakes and bays. r83 does not establish whether
  they apply to a private stock pond, so use them as a benchmark ("the levels Texas sets to protect fish in its
  rivers and lakes"), never as a rule the pond breaks. They are a 24-hour mean and a minimum. Quote the footnotes exactly if you use them, and do not paraphrase
  the eight-hour rule.
- **ppm and mg/L.** AgriLife writes ppm. In fresh water 1 ppm is about 1 mg/L. Say so once, and then use mg/L.
- **Why fish die at dawn.** Several causes act together: warm water holds less oxygen, fish need more oxygen when
  warm, and at night algae and plants respire without photosynthesis. Cloudy, still days make it worse (AgriLife,
  TPWD). Do not blame solubility alone.
- **The pond simulation.** State its model (photosynthesis by day, respiration day and night) and label it a
  simulation on the chart, not data. Real ponds can exceed the 1 atm saturation value in the afternoon. If the model
  does, explain it with a source; if it caps at saturation, say the model is simplified.
- **Carbon dioxide values** (3.31, 1.74 and 1.07 g/kg) are under 1 atm of pure CO₂ gas. Air is about 0.04% CO₂, so
  water open to air holds roughly 1/2,400 as much. Do not use these values for an open glass of water.
- **Bubbles.** The small bubbles that form well below boiling are dissolved air coming out of solution. The large
  bubbles at a full boil are water vapor. Do not tell students that boiling bubbles are not steam.
- **Gas units.** Gases are in mg/L or g/kg and solids in g per 100 g of water. Never put both on one axis.

## 6. What went wrong in 8.1, and how to prevent it

An independent review of 8.1 found 5 errors, 18 misleading statements and 23 minor issues, all fixed in `295050c`.
The 8.2 reviews found more (items 31 to 42 below). Expect the same kinds of problems in 8.3 and check for them as you
write. Items that name an 8.1 or 8.2 fact are examples of a kind of error, not facts to repeat.

### Science and wording
1. **Absolute claims that are false.** The page said "dissolves only if…", "dissolves more substances than any other
   liquid", "sugar water has none [ions]" and "it is gone".
   - *Prevent:* hedge every general claim the way the source does ("tends to", "almost none", "seems to"). Ask of each
     rule sentence: is there a counterexample in this very lesson?
2. **The simpler version dropped a hedge.** The standard text said "tend to dissolve"; the simpler one said "dissolve".
   - *Prevent:* compare the two versions of every `dual` paragraph sentence by sentence. The simpler one may cut
     detail, never qualifiers.
3. **An unstated basis.** "More sugar dissolves" is true by mass and false in moles.
   - *Prevent:* whenever amounts are compared, say "by mass", "in moles" or "per liter".
4. **A process misnamed.** "Boil the water off" was called evaporation, and boiling to dryness also spatters.
   - *Prevent:* check every Unit 1 to 7 term you reuse against its glossary definition.
5. **A definition narrowed without saying so.** Hydrogen bonding was described for O only; Unit 4's definition covers
   N, O and F.
   - *Prevent:* when you restrict a definition from an earlier unit, say "in water, …".
6. **A model note that overreached.** The dielectric "78 times weaker" holds only for ions far apart.
   - *Prevent:* state the conditions under which a number holds.
7. **Safety notes that disagreed.** The missions page said hexane was flammable; the model note said it was
   teacher-only.
   - *Prevent:* write each hazard once, then copy the same wording everywhere it appears.

### Numbers and sources
8. **A range wider than its source.** The page gave 3.2 to 3.6 hydrogen bonds while citing a paper that says 3.2 to 3.4.
   - *Prevent:* every number traces to a quote in `research/`; cite exactly what the source says.
9. **Rounding that disagreed** between worked examples and items (89.38 g against 89.4 g; 241.3 g against 241.2 g).
   - *Prevent:* fix the significant figures for each quantity once and use them everywhere.
10. **Links that fail for automated checks.** doi.org and publisher sites answer 403 to scripts.
    - *Prevent:* confirm a DOI with `curl https://api.crossref.org/works/<doi>`. Prefer a DOI link to a repository page.

### Items and missions
11. **The correct option was usually the longest.** It was the longest in 13 of 20 items, and by far in 7.
    - *Prevent:* run `node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/82`. Aim for the key to be
      the longest in no more than about a quarter of the items, and never more than 1.3 times the next option.
    - Write distractors that are just as specific and just as long. Move detail from the key into its feedback.
12. **A distractor that the stem itself ruled out** ("CO₂'s bonds are not polar", when the stem said they were).
    - *Prevent:* read each distractor against the stem.
13. **A task with two defensible answers.** "Where does limestone dissolve best?": a little more does dissolve in
    water than in hexane.
    - *Prevent:* for each key, ask whether a strong student could defend another option, and reword until only one fits.
14. **Pick buttons are NOT shuffled; decide options are.**
    - *Prevent:* order each case's pick buttons so the answer's position varies. `qa/items.js` reports the positions.
15. **A repeated task.** One case's pick repeated another case's.
    - *Prevent:* a case can carry its own `pick.q`. A tab's `pickLabel` must not repeat the default label "Decide" of
      the last task.
16. **A task label that did not match the task.** "Predict" was used when the evidence was already shown.

### Worked examples and slips
17. **A slip that named the wrong mistake.** 100 g came from reading mL as g, but it was labelled "added the volumes".
    - *Prevent:* for each `data-slips` value, work out by hand the wrong path that produces it, and add a `SLIP` kind
      to `soln.js` (and its test) when none fits.
18. **A tolerance tighter than the kit's ±0.5% rule** rejected a reasonable rounding (0.93).
    - *Prevent:* use `U2.soln.tol(ans)` or at least ±0.5%.
19. **Answers with no slip.** A water-only answer (one part) had none. Give each common wrong path one.

### Models
20. **A 2D drawing contradicted the lesson.** Water around Na⁺ was drawn with its H atoms inward: `a+π` and `a−π` are
    the same angle, so an "inward" flag did nothing.
    - *Prevent:* check particle orientation numerically (for example, the H closer than the O around a cation means a
      bug), and look at a zoomed screenshot of every mode.
21. **The 3D step scene filled only 45% of its view.** anim3d frames the 8 corners of an x-y-z box around every key.
    - *Prevent:* run `qa/frame3d.js`. If the motion is diagonal, give the scene an `_anch` of outline points (see
      `dissolveScene` in `lessons/81/sims.js`).
22. **Labels on the wrong atom, covering a bond, or greyed out.** view3d puts each label up and to the right of its
    atom, and greys it when the atom lies behind the middle depth.
    - *Prevent:* choose the view so the key atoms stay at mid-depth (motion side-on to the viewer), move a label to
      another atom when it hides a bond, and look at the shots.
23. **Space-filling mode hid the arrows and moved the δ labels.**
    - *Prevent:* set `modes:false` for models whose point is arrows or partial charges.
24. **The 2D animation ended badly.** Particles finished on top of each other and over the caption, and the crystal
    dissolved from the bottom.
    - *Prevent:* give each particle its own end slot, dissolve from the exposed surface first, and check at phone width.
25. **A readout label was cut off** (about 34 characters). Keep readout labels to about 26 characters.

### Layout, glossary and process
26. **Section numbering.** 8.1 first had 7 sections for 4 objectives. Sections now carry objective numbers.
    - *Prevent:* use the same numbers in an item's `sec`, the `§` references in `setup.js` and the missions' `next` text.
27. **Book mode reflows.** Every spread of a chapter is one stream, so moving a block in the source does not move it
    between pages. To give a model room, use the unit CSS classes in `common.js` `STY` (`u8tall`, `u8dis`).
28. **Glossary.** Every term the reading marks needs exactly one entry (a test checks this). Entries copied from
    earlier units stay word for word.
29. **My own claim was wrong.** I said Unit 2's numbering was precedent; Units 4 to 7 do otherwise.
    - *Prevent:* check a convention against several units, not one.
30. **The independent review found what self-review missed.** Launch one for each lesson once it is built. In 8.2,
    two reviewers worked best: one for science, sources and arithmetic, one for items, missions and wording.
    - Brief it on science accuracy, arithmetic, items (single defensible key, clues), consistency across files,
      simpler-language fidelity, and safety.
    - Give it the file paths and the sources, not your conclusions.
    - Tell it to report findings without editing, ranked by severity.

### Found again in the 8.2 review (items 31 to 42)

Lesson 8.2 was built from this handoff, then reviewed twice more (commits `c09c886` and `73a342e`). Several of the
problems above recurred, and some new ones appeared. Lessons 8.3 to 8.6 should check for all of them.

31. **An example that supports the claim it was meant to refute.** The anticipation guide said "Disagree: a strong
    electrolyte does not always conduct better". Its example then showed the strong one conducting better.
    - *Prevent:* for every "Disagree", "not always" or "can even" claim, check that the example really is a counterexample.
32. **Fixing one length clue made the opposite one.** After the first review removed "the key is the longest", the key
    was the shortest option in 8 of 14 mission questions.
    - *Prevent:* `qa/items.js` now reports both. Keep each near chance.
33. **Missions reused the worked examples' numbers.** Students could copy the answers.
    - *Prevent:* give missions new sourced values (`U2.U8.kappa()` gives any CRC row).
34. **A fixed "negative electrode" in a meter that reverses its voltage.**
    - *Prevent:* say "at any moment", or name a battery, whenever direction matters.
35. **A claim about a source that nobody checked.** The page said a 1972 report "does not state the temperature basis",
    but its figure axes say 25 °C.
    - *Prevent:* open the source before saying what it lacks.
36. **A phrase that changes the science.** "Saturated with CO₂" suggests soda water; the source means water in
    equilibrium with the CO₂ in air.
37. **A contrast that the same table contradicts.** The page said only weak electrolytes pass a peak. The same CRC table
    shows calcium chloride peaking too.
    - *Prevent:* before stating "X behaves differently", scan the other rows of the source.
38. **An unsourced reading for an everyday material.** Table sugar carries traces of minerals and can read a few µS/cm
    above its water.
    - *Prevent:* name the pure substance (lab-grade sucrose) when a result depends on purity, and say what a real
      sample may do.
39. **Distractors that the stem or evidence rules out recurred** (r3, r8, r11, s8, m-2, s-4). So did evidence that states
    the key.
    - *Prevent:* reread each case's evidence against its decide options.
40. **Missions repeated reading items.** For example, m-1's decide was item r12.
    - *Prevent:* compare missions.js with items.js before the review.
41. **Slip matching.** `U2.soln.judge` matches a wrong value within the answer's relative tolerance, scaled to that
    value, or rounded to 2 or 3 significant figures. Wrong values near zero no longer catch each other.
    - *Prevent:* run `qa/slips.js` on every lesson. Remember that `soln.js` is in every Unit 8 page, so rebuild all of
      them.
42. **Tolerance and significant figures disagreed.** One explanation said "2 × 10² to one figure" but rejected 200.
    Another said "about seven" but rejected 7.
    - *Prevent:* accept every rounding that the explanation itself names.

### Found in the 8.3 build and review (items 43 to 53)

Lesson 8.3 was reviewed by two independent reviewers (science and sources; items, missions and wording). New kinds:

43. **A slip that names the right family but the wrong direction.** 15 = 30 × 50/100 was labelled "scale" (which describes
    30), and 90 g, the total added, was labelled "room" (which describes the solubility).
    - *Prevent:* write each slip's wrong path as arithmetic before choosing its kind. `soln.js` now has `scaleInv`, `mix`,
      `allAdded` and `stays`.
44. **A worked example's Check line printed the answer to a nearby item.** "Between 34.0 g at 20 °C and 45.8 g at 60 °C"
    sat just above an item asking for KCl at 60 °C.
    - *Prevent:* search reading.html for each item key's number before review.
45. **A model's exact readout gave away a mission's reading.** The curve tool printed the solubility the task asked for.
    - *Prevent:* on the missions page, mount the tool with `data-noread`, so students read the curve. The missions
      controller does not mount sims; `lessons/83/missions.js` mounts any `[data-sim]` in a case's evidence itself.
46. **Figures for a pure substance applied to a product without the hedge.** "Fully dissolved at 79 °C" is for pure sodium
    acetate trihydrate, but an item and a mission said it of the pouch.
    - *Prevent:* wherever a pure-substance number is applied to a real product, say so and add that the mix varies.
47. **A definition that the lesson's own edge case breaks.** "Solubility: the most that dissolves; 100 g of water
    dissolves at most 35.9 g" in a lesson about supersaturated solutions.
    - *Prevent:* keep the source's condition ("at equilibrium", "in balance with undissolved solid").
48. **A tolerance so large next to its answer that the slip windows overlap.** ±2 g on a 9.4 g answer is a 21% window,
    and `judge` then matched 45.6 and 55 to each other's slips.
    - *Prevent:* give arithmetic on given numbers an arithmetic tolerance; keep reading tolerances for readings. The
      test's `slips()` catches the overlap.
49. **Pick answers were usually the longest button**, which `qa/items.js` does not measure.
    - *Prevent:* compare pick button lengths by hand, as for decide options.
50. **A model's readout or note wrong at an edge of its data.** The cooling readout counted solid that was never dissolved
    as "crystallized", and the note for cerium(III) sulfate blamed a hydrate when its curve simply falls.
    - *Prevent:* for each model, list its edge cases (a falling curve, a point already above the curve, a capped value)
      and read the readout for each.
51. **Evidence or a prompt that states the decide task's reason.** The data-only safety note answered "why data only";
    a tolerance note answered "why ±1 °C"; "1904, 0 to 65 °C" answered "why stop at 65 °C". A recurrence of item 39.
52. **An animation that rewrote layout-measured readouts every frame stalled the page**, and Playwright screenshots
    timed out waiting for it to settle.
    - *Prevent:* during an animation, redraw only the canvas and one plain label; update readouts once at the end.
53. **A tolerance in °C tighter than the reading rule it claims to follow.** ±3 °C on a flat curve is ±1.2 g, not ±2 g.
    - *Prevent:* convert a temperature tolerance through the curve's slope at the answer.

Not fixed, needs a decision: a mission's number task is always labelled "Calculate · SEP 2(C)", also for curve readings.
The label is hard-coded in `modules/js/missions.tpl.js`, which Units 1 to 7 use.

## 7. Checks before you report 8.3 as done

Run all of these from the repository root. Fetch the branch first.

```
python3 tools/pages-kit/kit.py build 8
node tools/pages-kit/qa.js unit8/reading-8-3.html unit8/missions-8-3.html   # items, sims mount, blanks, overflow at 3 widths, both themes
node tools/pages-kit/qa/slips.js unit8/reading-8-3.html unit8/missions-8-3.html
node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/83      # key longest AND key shortest: keep both near chance
node tools/pages-kit/qa/sims.js unit8/reading-8-3.html /tmp/qa-sims        # then LOOK at every shot
node tools/pages-kit/qa/frame3d.js unit8/reading-8-3.html "<expression for each 3D model or scene>"
python3 tools/pages-kit/kit.py check                                        # must stay 74 of 74; then git checkout -- tools/pages-kit/registry.json
node --test tools/pages-kit/tests/*.test.js
grep -rn "—" tools/pages-kit/src/unit8/lessons/83 unit8/*-8-3.html          # must print nothing
```

If you change `soln.js`, `common.js` or a glossary, every Unit 8 page inlines them: rebuild, and rerun `qa.js` and
`slips.js` on the 8.1 and 8.2 pages too.

Then do the following by hand:
- Look at the screenshots at 1400 and 1000 px in both themes, and at 390 px in Scroll mode.
- Check that every glossary term opens and that the simpler-language switch works.
- Recompute every number in the reading, items and missions from `common.js` or a test, not by hand.
- Run the independent review (section 6, item 30) and fix what it finds.
- Commit, push, and report to the user in plain language: what is new, what you checked, and what needs their decision.
- Add any new kinds of problems to section 6 of this file, as items 43 onward.
- Ask before starting 8.4.

## 8. How the existing pieces behave

- **Mission cases.** A case has a number task (`num`), then a pick (`pick`), then a decide task (`q` and `opts`).
  - A hidden `.sslip` span in a `num` prompt gives that task slip feedback, through `U2.soln.missions()`.
  - In the reading, a blank `input.wein[data-slips="v:kind|…"]` gets slip feedback through `U2.soln.reading()` in
    `setup.js` `init`.
  - `data-wrong` lists the values `qa.js` checks are rejected.
- **The reader.** It shuffles check options when it shows them. Write the key first in `items.js`.
- **Screenshots.**
  - In Book mode only the current spread is visible, so use `#mode button[data-m=scroll]` to reach every model.
  - `#next` turns pages and is disabled on the last one.
  - An anim3d step button stays disabled while a move runs.
- **Viewer views.** `U2.view3d.check(model, W, H)` returns the worst overlap, the smallest bond angle and the fill.
  A view is `{yaw, pitch}`, with `dir = [cos p sin y, sin p, cos p cos y]`.
