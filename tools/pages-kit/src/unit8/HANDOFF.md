# Unit 8 handoff: build Lesson 8.2, Electrolytes and nonelectrolytes

Written at the end of the session that built and reviewed Lesson 8.1 (commit `295050c`, then this handoff). A new
session starts with no memory of that work; everything it needs is in this file and the repository.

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
| 4. Lessons, one step each | **8.1 and 8.2 done and reviewed.** Next: **8.3**, then 8.4 to 8.6. Sections 4, 5 and 7 below were written for 8.2; for a later lesson read its blueprint section and research note in their place. |
| 5. Unit hub page, course-home tile, final checks | Later. The user will make the 8 hub images with Codex from `src/unit8/image-prompts.md`. If they are not ready by then, draw simple tiles. |
| 6. Case file, "Scale at the desalination plant" | Optional, last. Until it exists the missions pages keep `noCaseTab:true`. |

**Not linked yet.** The pages `unit8/reading-8-1.html` and `unit8/missions-8-1.html` exist, but nothing links to them.
The Unit 8 tile on `index.html` stays "planned" until step 5.

## 3. Read these first, in this order

1. `tools/pages-kit/README.md`: the commands, the anatomy of a page, the modules and the source layout.
2. `unit8/blueprint.html`, **section 5 (Lesson 8.2)**: the objectives, the evidence, the misconceptions, the surfaces
   and the missions. Also read sections 11 to 14: the matrix, assessment, sources and molar masses.
3. `tools/pages-kit/src/unit8/research/r82-conductivity.md`: the fact check behind every 8.2 number, with a verdict for
   each. Items marked **UNCONFIRMED** or **NOT OPENED** must not be used, or must be checked first.
4. Lesson 8.1's sources, `tools/pages-kit/src/unit8/lessons/81/`, as the format to copy: `lesson.json`,
   `reading.html`, `items.js`, `sims.js`, `setup.js`, `missions.js`, `reading.css` and `missions-extra.css`.
   Then run `git show 295050c --stat` and read the commit message: it lists every fix the 8.1 review needed.
5. The 8.2 parts that already exist:
   - `src/unit8/common.js`: `COND`, the sourced conductivity readings, and `SRC`, the source keys.
   - `src/unit8/glossary-2.js`: the 8.2 terms.
   - `tests/unit8.test.js`: the test named '8.2 electrolytes'.
   - `modules/js/soln.js`: the ion table, `SLIP` and the judging functions.
6. For comparison, a published lesson from an earlier unit:
   `python3 tools/pages-kit/kit.py import 7 /tmp/u7` writes it as sources, for example `/tmp/u7/lessons/71/`.

## 4. What 8.2 should contain (from the blueprint)

- **Four sections, each numbered by its objective** (§8.2.1 to §8.2.4), as in Units 4 to 7. A section can run over
  several spreads.
- **About 22 paragraphs.** Each is `<p class="dual">` with a standard version and a simpler version.
- **About 12 worked examples** in four sets: reading the meter, dissociation equations, moles of ions, and comparing
  readings. Each set goes Watch, then Finish it, then On your own.
- **Honors box:** conductivity against concentration.
- **Models:**
  - the conductivity meter on the bench, with the sourced readings;
  - ions moving between the electrodes;
  - a logarithmic chart from pure water to seawater;
  - conductivity against concentration (Honors).
- **Missions:**
  - Read the meter: 6 cases;
  - Count the ions: 4 cases, NaCl, CaCl₂, Na₂SO₄ and Al₂(SO₄)₃;
  - Strong, weak or none: 4 cases;
  - `noCaseTab:true`.
- **Items:** 20 in all, 12 in the reading and 8 kept for the slides.
- The anticipation guide, the vocabulary, the review table and list, the summary and the sources, as in 8.1.

## 5. Science traps specific to 8.2

- **Pure water.** In theory it reads about 0.055 µS/cm at 25 °C. Real distilled water open to the air reads about
  1 µS/cm, because carbon dioxide dissolves in it (Hem). Write "barely conducts", never "does not conduct".
- **Nonelectrolytes.** A solution of sugar or ethanol reads about the same as the water it was made with, not zero.
  - The glossary-2 entry "nonelectrolyte" says its solution "does not conduct electricity". Fix it. That entry follows
    OpenStax and is not copied from an earlier unit, so it may be edited.
  - "electrolyte" (Unit 4) and "ion" (Unit 6) are copied word for word from earlier units, so leave them as they are.
- **Charge carriers.** In the solution the ions carry the charge; electrons do not flow through the water. Cations
  move toward the negative electrode, anions toward the positive one. Do not go into electrode reactions.
- **Dissociation and ionization are different.**
  - An ionic compound such as NaCl **dissociates**: its ions already exist and separate.
  - A molecular compound such as HCl or acetic acid **ionizes**: it reacts with water to form ions.
  - HCl is molecular, yet it is a strong electrolyte.
- **Polyatomic ions stay whole.** Na₂SO₄ gives 2 Na⁺ and 1 SO₄²⁻, which is 3 ions. Al₂(SO₄)₃ gives 5.
- **Ion count is not the whole story.** The CaCl₂ against NaCl comparison (2.31 against 1.18 mS/cm at 0.010 M) is
  about a factor of 2. But conductivity depends on the charges and speeds of the ions, not only on how many there are.
  Do not say conductivity is proportional to the number of ions.
- **Strong is not concentrated.** Use the CRC data at 20 °C, as the research note says, and state the temperature of
  every reading. Never compare a 20 °C value with a 25 °C value without saying so.
- **Readings are reported at 25 °C** (temperature-compensated), and warmer water conducts more (EPA).
  1 mS/cm = 1,000 µS/cm.
- **Values that must be labelled.**
  - Seawater, 53.1 mS/cm: computed with TEOS-10, not measured.
  - Goliad, 1,160 µS/cm: a median computed for this course from the USGS 15-minute record, May 2018 to December 2026.
    The research note corrects its attribution: it is not from OFR 2015-1213.
- **Unconfirmed values: do not use them.**
  - MgSO₄ at 25 °C.
  - NaOH at 0.1 M.
  - Any number for solid NaCl. Say only, qualitatively, that its ions cannot move.
  - The molten value, 3.60 S/cm at 807 °C (NBS 1968), is confirmed.
- **Safety.**
  - Students use a low-voltage conductivity meter. A light-bulb apparatus is a teacher demonstration only.
  - Acids are dilute, and their hazards are stated.
  - Nothing is tasted.

## 6. What went wrong in 8.1, and how to prevent it

An independent review of 8.1 found 5 errors, 18 misleading statements and 23 minor issues, all fixed in `295050c`.
Expect the same kinds of problems in 8.2 and check for them as you write.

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
30. **The independent review found what self-review missed.** Launch one for 8.2 once it is built.
    - Brief it on science accuracy, arithmetic, items (single defensible key, clues), consistency across files,
      simpler-language fidelity, and safety.
    - Give it the file paths and the sources, not your conclusions.
    - Tell it to report findings without editing, ranked by severity.

### Found again in the 8.2 review (items 31 to 42)

Lesson 8.2 was built from this handoff, then reviewed twice more (commits `5e1b2c4` and the one after it). Several of the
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

## 7. Checks before you report 8.2 as done

Run all of these from the repository root.

```
python3 tools/pages-kit/kit.py build 8
node tools/pages-kit/qa.js unit8/reading-8-2.html unit8/missions-8-2.html   # items, sims mount, blanks, overflow at 3 widths, both themes
node tools/pages-kit/qa/slips.js unit8/reading-8-2.html unit8/missions-8-2.html
node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/82
node tools/pages-kit/qa/sims.js unit8/reading-8-2.html /tmp/qa-sims        # then LOOK at every shot
node tools/pages-kit/qa/frame3d.js unit8/reading-8-2.html "<expression for each 3D model or scene>"
python3 tools/pages-kit/kit.py check                                        # must stay 74 of 74
node --test tools/pages-kit/tests/*.test.js
grep -rn "—" tools/pages-kit/src/unit8/lessons/82 unit8/*-8-2.html          # must print nothing
```

Then do the following by hand:
- Look at the screenshots at 1400 and 1000 px in both themes, and at 390 px in Scroll mode.
- Check that every glossary term opens and that the simpler-language switch works.
- Run the independent review and fix what it finds.
- Commit, push, and report to the user in plain language: what is new, what you checked, and what needs their decision.
- Ask before starting 8.3.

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
