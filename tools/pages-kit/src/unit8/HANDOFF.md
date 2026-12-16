# Unit 8 handoff: Lesson 8.5 done; next, Lesson 8.6, Molarity and dilution

First written after Lesson 8.1 (commit `295050c`), then updated after Lesson 8.2 was built and reviewed (commits
`d1587d4`, `f7dbdde`, `c09c886`, `73a342e`, `67693d2`) after Lesson 8.3 (`98d7930`, `3643ce6`, `f634df8`) after Lesson 8.4 (`8a0fec5`, `a83f6b0`, `0d90150`) and after Lesson 8.5 (`accaba9` and the review fixes after it). A new session starts with no memory of that work; everything it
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
| 4. Lessons, one step each | **8.1 to 8.5 done and reviewed.** Next: **8.6**. Sections 3, 4 and 5 below still describe 8.5: before building 8.6, rewrite them from the blueprint (section 9), sections 2 and 11 to 14, and `research/r85-86-rules-molarity.md` items 7 to 12, and use `lessons/85/` as the format to copy. |
| 5. Unit hub page, course-home tile, final checks | Later. The user will make the 8 hub images with Codex from `src/unit8/image-prompts.md`. If they are not ready by then, draw simple tiles. |
| 6. Case file, "Scale at the desalination plant" | Optional, last. Until it exists the missions pages keep `noCaseTab:true`. |

**Not linked yet.** The pages `unit8/reading-8-1.html` to `reading-8-5.html` and `missions-8-1.html` to `missions-8-5.html`
exist, but nothing links to them.
The Unit 8 tile on `index.html` stays "planned" until step 5.

## 3. Read these first, in this order

1. `tools/pages-kit/README.md`: the commands, the anatomy of a page, the modules and the source layout.
2. `unit8/blueprint.html`, **section 8 (Lesson 8.5)**: the objectives, the evidence, the misconceptions, the surfaces
   and the missions. Also read section 2 (C.11(D), the C.9(C) note, the 1(B) and 1(C) practices and the boundaries:
   net ionic equations are core here, K<sub>sp</sub> only in the Honors box) and sections 11 to 14.
3. `tools/pages-kit/src/unit8/research/r85-86-rules-molarity.md`, items 1 to 6: Table 4.1 row for row, the K<sub>sp</sub>
   values, the hardness classes, soap scum and scale. Read section 5 below for what was checked after that file was
   written: several of its SNIPPET items have since been opened, and one blueprint figure was found to be weaker than it
   reads.
4. Lesson 8.4's sources, `tools/pages-kit/src/unit8/lessons/85/`, as the format to copy. They are the most recently
   reviewed lesson. Then `git show --stat 8a0fec5 a83f6b0 0d90150`: the 8.4 corrections and the fixes its reviews needed.
5. The 8.5 parts that already exist:
   - `modules/js/soln.js`: `RULES` (Table 4.1, row for row), `solubility`, `ruleText`, `swap`, `precipitation` (products,
     balanced equation, net ionic equation, spectators), `compose`, `split`, `nameOf`, and the slips `grams` and `mmion`.
     A compound of stearate has no row, so `solubility` returns `soluble:null` for it.
   - `src/unit8/common.js`: `KSP` (AgCl, PbI2, CaCO3; no CaSO4 and no BaSO4, see section 5), `HARDCLASS`, `hardClass`, `EDWARDS`, `SCALE`, `RADII`
     (Ag⁺ 115, Cl⁻ 181 pm and others), the source keys `openstax`, `hem`, `edwards`, `wrir`.
   - `src/unit8/glossary-5.js`: the 8.5 terms. "precipitation reaction" and "double-replacement reaction" are Unit 6's,
     word for word; "precipitate" is in part 3.
   - `tests/unit8.test.js`: the test named '8.5 solubility rules and precipitates' (0.844, 0.902 and 1.121 g).
6. Unit 6, Lessons 6.2 and 6.3 (`unit6/reading-6-3.html`): double replacement and precipitation as Unit 6 taught them.
   Unit 6 says "solubility rules ... come in Unit 8" and kept net ionic equations in an Honors box. Reuse its terms.

## 4. What 8.5 should contain (from the blueprint)

- **Driving question:** San Antonio's water comes largely from the Edwards Aquifer, limestone. Hard water leaves a ring
  of scum on the tub and a white crust in a water heater. Both are solids that formed from dissolved ions. Which ions,
  and could you have predicted the solids? (Hardness figure: see section 5.)
- **Four sections, each numbered by its objective** (§8.5.1 to §8.5.4).
  - §8.5.1 The solubility rules, with their exceptions: soluble or insoluble. C.11(D).
  - §8.5.2 Double replacement: predict the products, whether a precipitate forms, and when no reaction happens. C.11(D).
  - §8.5.3 Complete and net ionic equations; spectator ions. C.11(D).
  - §8.5.4 The mass of a precipitate from the mass of a reactant; soap scum and scale in hard water. C.11(D), C.9(C), 3(A).
- **About 24 paragraphs**, each `<p class="dual">`. Headings: Which solids stay out of solution; The solubility rules;
  Predicting a precipitate; Net ionic equations and spectator ions; The mass of a precipitate; Hard water, soap scum
  and scale; Review.
- **About 12 worked examples** in four sets (applying a rule; predicting products; net ionic equations; precipitate
  mass), each Watch, Finish it, On your own. A rule example can use a `select.wesel` (value "ok" is the key).
- **Honors box:** the solubility product, K<sub>sp</sub>, with OpenStax's values for AgCl and PbI2 only (BaSO4 was dropped: see section 5).
- **Models:** the rules table (pick a cation and an anion; it shows the row and the exception that decide); the well
  plate, 4 cation solutions by 4 anion solutions (predict, then mix); silver chloride forming from its ions in 3D, water
  left out; soap scum forming in hard water. Barium and lead appear only in the well plate and in data.
- **Missions:** Which rule decides (6 compounds); Will it precipitate (4 cases); Hard water (4 cases); `noCaseTab:true`.
- **Items:** 20 in all, 12 in the reading and 8 kept for the slides.
- The anticipation guide, the vocabulary, the review table and list, the summary and the sources, as in 8.4.

## 5. Science traps specific to 8.5

Check each of these as you write. Where the blueprint and this list differ, follow this list and update the
blueprint's l85 section to match.

**The rules.**
- **Table 4.1 decides, row for row.** Use `U2.soln.solubility` and `ruleText`; do not restate a rule from memory. The
  table makes Ca(OH)2 and Sr(OH)2 insoluble, lists no perchlorate, and has no title: call it "OpenStax Chemistry 2e,
  Table 4.1", never "Solubilities of Common Ionic Compounds".
- **Group 1 and NH₄⁺ decide first.** Na2CO3 and (NH4)3PO4 dissolve: the carbonate row's own exception agrees.
- **"Insoluble" is a cutoff, not zero.** AgCl: about 0.002 g/L at 25 °C, from K<sub>sp</sub> 1.6 × 10⁻¹⁰ (0.0018 g/L);
  PubChem (Merck Index) gives 1.93 mg/L, which agrees. CaSO4 is an exception in the sulfate row yet dissolves to about
  2.1 g/L (Hem: 1,480 mg/L of sulfate at 25 °C, × 136.13/96.06). Hedge every rule sentence ("the table lists ... as
  insoluble"); never write "does not dissolve at all".
- **Ag2SO4 and CaSO4 sit near the cutoff.** The table calls them insoluble; whether a real mixture clouds depends on
  the concentrations, and no K<sub>sp</sub> for Ag2SO4 or PbCl2 is in the research. The well plate gives no
  concentration: it uses OpenStax's own condition, "reasonably concentrated solutions" (Example 4.3), and says it
  follows Table 4.1. Colours: AgCl white (PubChem), PbI2 "a bright yellow solid" (OpenStax 4.2); every other solid is
  drawn in one neutral colour, and the caption says colours are not shown.
- **Stearate has no row.** Soap scum is not decided by Table 4.1. OpenStax says soaps "form insoluble calcium and
  magnesium compounds in hard water": cite that, and name calcium stearate only as "for example".

- **K<sub>sp</sub> values: check the page the link opens.** OpenStax prints BaSO4 three ways: 1.08 × 10⁻¹⁰ in the book's
  source, 2.3 × 10⁻⁸ on the web Appendix J, 10.08 × 10⁻¹⁰ in section 15.1. 8.5 dropped BaSO4. AgCl (1.6 × 10⁻¹⁰), PbI2
  (1.4 × 10⁻⁸) and CaCO3 (8.7 × 10⁻⁹) agree on the web page.

**Double replacement and equations.**
- **Both reactants must be soluble** (`precipitation` throws otherwise). A mixture whose possible products are all
  soluble has no reaction: all four ions stay dissolved (NaCl and KNO3).
- **States on every species.** Only strong electrolytes are split into ions; the solid stays whole. Polyatomic ions stay
  whole (8.2's `poly` slip). Coefficients in a net ionic equation must be lowest whole numbers
  (3Ca²⁺ + 2PO₄³⁻ → Ca3(PO4)2).
- **Spectator ions** are present unchanged on both sides; they are not "removed" and do not "watch" anything.

**Precipitate mass.**
- **Mole ratio from the balanced equation.** 1.00 g AgNO3 → 0.844 g AgCl, 1.00 g CaCl2 → 0.902 g CaCO3, 1.00 g BaCl2 →
  1.12 g BaSO4 (all 1:1; tested). These three belong to the "Will it precipitate" missions, so the reading uses other
  reactions and other numbers (items 33, 40, 56). No worked example or item may use a mission's reactant pair or a
  "Which rule decides" compound. The reading includes problems whose ratio is not 1:1, with a `SLIP` kind for the
  ignored ratio.
- **A mass task above "does a solid form?" gives the pick away** (item 54), and the no-reaction case has no mass. In
  "Will it precipitate" the num is the moles of the reactant given, the pick is the solid (or none), and the decide
  offers the precipitate mass among the slips' values.
- **State the assumptions:** the other reactant is in excess, and the solid is collected dry. The mass is the most that
  can form; "insoluble" losses are tiny (0.002 g/L for AgCl) but not zero.
- **Significant figures:** 3 for masses from 1.00 g.

**Hard water.**
- **The 306 mg/L figure is weaker than the blueprint says.** In USGS SIR 2018-5060 (opened 2026-12-16), 306 mg/L is
  the "median groundwater concentration" in Table 4, the quality-assurance table of replicate pairs, with 8 groundwater
  replicate sets (Ca 103.5, Mg 13.05 mg/L in the same table). It is not a survey of the aquifer's wells. Hardness
  computed from those two medians is 312 mg/L, not 306: medians do not add, so never show both. The SAWS 2012 Water
  Quality Report (opened) gives "Total Hardness as Calcium Carbonate (mg/L) 198 – 316" for the main system. The user
  chose SAWS. Its tables are "Secondary Constituents (2011)": the report is dated 2012, the tests 2011, so pages say both.
  The same table gives "Calcium (ppm) 60.8 – 103", which mission d-3 uses.
- **Classes:** Hem (1985), quoting Durfor and Becker (1964): 0 to 60 soft, 61 to 120 moderately hard, 121 to 180
  hard, more than 180 very hard (opened). Hem: hardness = (meq/L of Ca + meq/L of Mg) × 50, as mg/L of CaCO3.
- **Scale:** WRIR 02-4045, Table 3 (opened): "Hard water forms scale in boilers, water heaters, and pipes"; "Bicarbonates
  of calcium and magnesium decompose in steam boilers and hot-water facilities to form scale"; "Sulfate in water
  containing calcium forms hard scale in steam boilers". It does not name calcium carbonate. The USGS Water Science
  School page "Hardness of Water" (opened 2026-12-16) does: "When hard water is heated, such as in a home water heater,
  solid deposits of calcium carbonate can form." It also says soap "reacts with the calcium ... to form 'soap scum'". No
  source found names kettles or calls scale white: leave both off the pages.
  Scale from heating is not a double replacement (bicarbonate decomposes); say so, or the lesson's own model breaks.
- **Soap scum:** OpenStax Organic Chemistry 27.2: "the familiar ring of scum around bathtubs and a gray tinge on white
  clothes". The ring is not "gray"; the tinge on clothes is.
- **Washing soda** is sodium carbonate decahydrate, "used in cleaning agents" (OpenStax 2.7 and its Table 2.10, opened
  2026-12-16). What it does to hard water is predicted from the rules only (Ca²⁺ leaves as CaCO3); no source here
  describes laundry practice, so make no claim about it.

**The 3D model.**
- Ag⁺ 115 and Cl⁻ 181 pm (Shannon). No source here gives AgCl's lattice spacing; if the ions are drawn touching, the page
  says they are drawn at the sum of their radii. Water is left out, and the caption says so.

**Safety and scope.**
- Silver nitrate: PubChem (USCG, 1999) says concentrated solutions cause "irritation, ulceration, and discoloration of the
  skin" and severe eye irritation; quote that rather than "stains". Barium and lead compounds appear only in the simulated well plate and in data; nothing is
  tasted. Write each hazard once and copy it (item 7).
- K<sub>sp</sub> only in the Honors box; no Q against K<sub>sp</sub> on the core path. No acids or bases (Unit 9), no
  heat of reaction (Unit 10).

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

### Found in the 8.4 build and review (items 54 to 62)

Lesson 8.4 was reviewed by the same two reviewers (science and sources; items, missions and wording). New kinds:

54. **A number task above a pick gave the pick's answer away.** "How many grams stay solid?" told students the jar was
    saturated before the pick asked why the trace stopped.
    - *Prevent:* word each num so that it does not presuppose the pick's or the decide's answer.
55. **A slip message carried one problem's numbers.** `scaleInv` said "from 50 g of water", and 8.4 reused it for 150 g.
    - *Prevent:* keep `SLIP` texts general. Before reusing a kind, read its text against the new problem.
56. **Missions reused numbers from slide items and worked examples.** c-2's answer was printed in slide item s4's feedback,
    and h-6 copied worked example 5 word for word (a recurrence of items 33 and 40).
    - *Prevent:* search items.js, including the slide items and every feedback string, and the worked examples for each
      mission's numbers and key ideas.
57. **Real times crept into a model lesson.** "After an hour", "two hours" and "the first few minutes" appeared, though the
    page gives no real times.
    - *Prevent:* grep the lesson for hour, minute and second, and keep only those that a source gives.
58. **A rule in the reading that a mission key broke.** The reading said that the mass dissolved after a fixed time
    measures the rate. A mission then called the mass left after two hours "how much, not how fast".
    - *Prevent:* state the rule's condition in the reading ("a fixed time short enough that neither has finished").
59. **A distractor that the lesson's own model makes true.** "Add more sugar" does make the model jar reach its level
    sooner, because more solid means more area.
    - *Prevent:* run each decide distractor about a model through that model.
60. **Rewriting options swung the length clue.** After the review fixes, the decide key was the longest in 7 of 14 cases
    (a recurrence of item 32).
    - *Prevent:* rerun `qa/items.js` after every round of edits, not only once.
61. **Two dashed lines on one chart meant two things** (the sugar added; the unstirred jar).
    - *Prevent:* name each line by its colour and style in the evidence text.
62. **A model that opened empty.** The tea glasses waited for Start, so screenshots and first views showed a blank chart.
    - *Prevent:* open every animated model at its end state, and replay it on request.

### Found in the 8.5 build and reviews (items 63 to 75)

Lesson 8.5 was reviewed by the same two reviewers, then by a verification run (two agents rechecking every finding, two
sweeping the fixes for new errors, one skeptic refuting what they reported). New kinds, and recurrences worth naming:

63. **A number from the wrong table of its source.** The blueprint's "median hardness of 306 mg/L" for Edwards wells was
    the median of 8 replicate sets in a quality-assurance table.
    - *Prevent:* open the source and read the title of the table a number comes from before using it.
64. **A report's year is not its data's year.** SAWS's 2012 Water Quality Report gives 2011 tests; the pages first said
    "in 2012".
    - *Prevent:* read the period a report's tables cover, and give both dates when they differ.
65. **A linked web page that prints another number than the research copy.** BaSO4's K<sub>sp</sub> (section 5).
    - *Prevent:* check each number on the page a student's link opens, not only in the copy the research used.
66. **A reading model that shows the missions' answers.** The first well plate held p-1's exact pair (AgNO3 + NaCl, "solid
    AgCl") and p-2's and p-4's solids. A recurrence of items 45 and 56, but through a model on the reading page.
    - *Prevent:* list every mission pair, compound and solid, and run each reading model through all its settings against
      that list. The 8.5 test now asserts the plate shows none of them.
67. **A general claim that the lesson's own rules break.** "Any soluble silver compound with any soluble chloride gives
    the same net ionic equation" fails for AgF + CaCl2, which gives two solids. The first fix named silver nitrate, which
    then gave away a mission's pick.
    - *Prevent:* run a general claim through `U2.soln.precipitation` with an edge partner, and state its condition ("as
      long as the other new pair dissolves") instead of naming a mission's compound.
68. **A quote that does not say what the sentence credits it with.** The WRIR quote says "scale", but the page said
    "calcium carbonate" and "white". Two OpenStax books were also joined in one quoted sentence.
    - *Prevent:* every noun a sentence attributes must be in the quoted words; one citation for each source.
69. **A model's motion that makes an unsourced claim.** Soap scum "rose to the surface", but no source says where it
    collects.
    - *Prevent:* list what each model's motion implies (rises, sinks, gathers where) and source it, or draw it neutrally
      and say so in the caption.
70. **A pick and a decide on screen together.** `missions.tpl.js` draws the num, the pick and the decide at once, so a
    decide stem ("What mass of barium sulfate…") or its options ("very hard…") answered the pick above it. A recurrence
    of item 54, one task lower.
    - *Prevent:* read each case's three tasks as one screen. No task's stem or options may name another task's answer.
71. **A decide that restates its pick, or repeats a worked example.** p-3's decide mapped option for option onto its pick;
    d-4's first decide was worked example 6 with another salt.
    - *Prevent:* give each decide a step the pick does not settle. Search the worked examples for the decide's idea, not
      only its compounds.
72. **One task type across a whole tab.** Four "moles in 1.00 g" nums; calcium carbonate as the pick answer three times.
    - *Prevent:* tabulate each tab's nums, picks and decides side by side before the review.
73. **An objective with no mission case** (8.5.3), and a case tagged with an objective that only one of its tasks serves.
    - *Prevent:* count the cases per objective, and tag a case by the objective most of its tasks serve.
74. **An anticipation guide with every answer the same** (5 of 5 Disagree). 8.2 to 8.4 each had one Agree.
    - *Prevent:* keep at least one Agree.
75. **A chosen value that the lesson's own data makes implausible.** 0.040 g of Ca²⁺ in a whole bath is about 300 times
    softer than San Antonio's water.
    - *Prevent:* check a chosen value against the lesson's data, use a sourced range where one exists (d-3 now uses SAWS's
      calcium range), and label the rest "a value chosen for this problem".

Not fixed, needs a decision: a mission's number task is always labelled "Calculate · SEP 2(C)", also for curve readings.
The label is hard-coded in `modules/js/missions.tpl.js`, which Units 1 to 7 use.

## 7. Checks before you report a lesson as done

Run all of these from the repository root. Fetch the branch first. The commands name Lesson 8.5; use the lesson's own number.

```
python3 tools/pages-kit/kit.py build 8
node tools/pages-kit/qa.js unit8/reading-8-5.html unit8/missions-8-5.html   # items, sims mount, blanks, overflow at 3 widths, both themes
node tools/pages-kit/qa/slips.js unit8/reading-8-5.html unit8/missions-8-5.html
node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/85      # key longest AND key shortest: keep both near chance
node tools/pages-kit/qa/sims.js unit8/reading-8-5.html /tmp/qa-sims        # then LOOK at every shot
node tools/pages-kit/qa/frame3d.js unit8/reading-8-5.html "<expression for each 3D model or scene>"
python3 tools/pages-kit/kit.py check                                        # must stay 74 of 74; then git checkout -- tools/pages-kit/registry.json
node --test tools/pages-kit/tests/*.test.js
grep -rn "—" tools/pages-kit/src/unit8/lessons/85 unit8/*-8-5.html          # must print nothing
```

If you change `soln.js`, `common.js` or a glossary, every Unit 8 page inlines them: rebuild, and rerun `qa.js` and
`slips.js` on the 8.1 to 8.4 pages too.

Then do the following by hand:
- Look at the screenshots at 1400 and 1000 px in both themes, and at 390 px in Scroll mode.
- Check that every glossary term opens and that the simpler-language switch works.
- Recompute every number in the reading, items and missions from `common.js` or a test, not by hand.
- Run the independent review (section 6, item 30) and fix what it finds.
- Commit, push, and report to the user in plain language: what is new, what you checked, and what needs their decision.
- Add any new kinds of problems to section 6 of this file, numbered after the last item.
- Ask before starting the next lesson or step.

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
- **A scene whose ions converge** (8.5's silver chloride) cannot fill the frame at every key: anim3d frames all keys at
  once, so the last key fills about 1 ÷ (the starting spread). 8.5 starts the ions 1.5 times as far apart as in the solid,
  which gives fills of 0.71, 0.67 and 0.49.
- **`qa/sims.js` can time out once** waiting on a 3D step button that is disabled mid-move. Rerun it before changing code.
- **Worked examples with a choice.** `select.wesel` (the value "ok" is the key) works in the kit's reader; 8.5 is the first
  lesson to use it, and `lessons/85/reading.css` styles it.
- **`soln.js` slip kinds added in 8.5:** `coef`, `coefInv`, `mmPpt` (mole ratio and molar mass of a precipitate), `ionMass`
  (stops at the mass of an ion) and `perL` (one liter for the whole volume).
