# Unit 8 handoff: Lessons 8.1 to 8.6, the hub and the case file done; photos and slides remain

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
- **Target screens: tablets, 15-inch laptops and larger monitors** (the user's rule, 2026-12-17, for all work in this
  repo). Check pages at 768 × 1024 and 1024 × 768 (tablets), 1280 × 720 (a 15-inch laptop at 150% scaling; about
  1440 × 900 on others) and 1920 × 1080 (monitors), in both themes. Phones are not a target: do not check,
  screenshot or fix pages below 768 px. `qa.js` checks book pages for overflow at these four sizes.
- Load nothing from a CDN and download no images or media. Google Fonts is the site's existing convention and is fine.
- Name no makers, suppliers, employees or prices. Nothing is ever tasted.

## 2. Where the project stands

| Step | Status |
|---|---|
| 1. The kit (`tools/pages-kit/`) | Done. The original generator was lost; this one was rebuilt from the 74 published pages and reproduces them byte for byte. |
| 2. Fact check and `unit8/blueprint.html` | Done. The blueprint is the plan for every lesson. |
| 3. `soln.js`, the unit data (`src/unit8/common.js`), glossaries 1 to 6, tests, image prompts | Done. |
| 4. Lessons, one step each | **8.1 to 8.6 done and reviewed.** (8.6 built 2026-12-16.) Sections 3, 4 and 5 below describe 8.6 (rewritten 2026-12-16 from the blueprint, section 9, sections 2 and 11 to 14, and `research/r85-86-rules-molarity.md` items 7 to 12, with the sources opened again). `lessons/85/` is the format to copy. |
| 5. Unit hub page, course-home tile, final checks | **Done.** Hub `unit8/index.html` (`f2bb9a3`), modelled on `unit7/index.html`; course-home tile live and linked (`46f29e2`); final checks 2026-12-17 (the commit that adds this line), which also set the home tile's TEKS to "C.11 · C.9" to match the hub. All section 7 checks pass on the whole unit; links, titles and TEKS agree across hub, pages, blueprint and lesson files; screenshots show no console errors and no horizontal scroll at 390 px. The fluoride standard was checked again on 2026-12-17: eCFR 40 CFR 141.62, current version (up to date as of 2026-12-15), "Fluoride 4.0" mg/L, section last amended 2016-12-28; EPA's "Fluoride in Drinking Water" still says 4.0 mg/L, last updated August 3, 2026. |
| 6. Case file, "Scale at the desalination plant" | **Done** (2026-12-17, commit `33477e2` and the review fixes after it). `unit8/casefile.html`, built by `kit.py build 8` from `src/unit8/casefile/` (`casefile.json`, `case.js`, `case.css`). The missions pages have their case tab again; the hub card and the course-home tile link to it. See section 9. |

**Linked.** The course home `index.html` links to `unit8/index.html`, and the hub links to the blueprint and to
`reading-8-1.html` to `reading-8-6.html`, `missions-8-1.html` to `missions-8-6.html` and `casefile.html`. Each reading links to its
missions page, each missions page's Case file tab links to the case file, and each page links back to the hub.

**What remains.**
- The photos. The hub uses drawn SVG bands; each card's band can be swapped for a photo by changing one `src`. The prompts are
  in `src/unit8/image-prompts.md`.
- The slide decks. The hub shows each lesson's "Slides" link disabled ("Slides unavailable") until a deck exists.

## 3. Read these first, in this order

1. `tools/pages-kit/README.md`: the commands, the anatomy of a page, the modules and the source layout.
2. `unit8/blueprint.html`, **section 9 (Lesson 8.6)**: the objectives, the evidence, the misconceptions, the surfaces
   and the missions. Also read section 2 (C.11(E) and C.11(F), the 1(C) safety practice, and the boundaries: no pH, no
   naming of acids, no heat of dilution, no molality or ppm as a TEKS unit) and sections 11 to 14. Where section 5 below
   and the blueprint differ, follow section 5.
3. `tools/pages-kit/src/unit8/research/r85-86-rules-molarity.md`, items 7 to 12. Most were SNIPPET or NOT CONFIRMED when
   written; section 5 below says what was opened on 2026-12-16 and what it changed.
4. Lesson 8.5's sources, `tools/pages-kit/src/unit8/lessons/85/`, as the format to copy. They are the most recently
   reviewed lesson. Then `git show --stat accaba9 78e38d3 32a7265`: the 8.5 build, its review fixes and the verification
   run's fixes.
5. The 8.6 parts that already exist:
   - `modules/js/soln.js`: `liters`, `molarity`, `moles`, `massFor` (a hydrate's formula gives the hydrate's mass),
     `fromMass`, `ionMolarities`, `particles`, `dilute` (M1V1 = M2V2, exactly one unknown), `serial`, `waterAdded`,
     `mgLtoM`, `MtoMgL`, `fmtM`, and the slips `mL`, `grams`, `mg`, `hydrate`, `anhydrous`, `mmion`, `sub`, `total`,
     `added`, `inverse`, `oneStep`, `water`, `poly`, `ratio`.
   - `src/unit8/common.js`: `SALINE`, `CUSO4`, `FLUORIDE`, `ACIDRULE`, and the source keys `ofr03`, `niosh`, `illinois`.
     Two of these need fixing first (section 5): `SRC.niosh` says "step 8", and `FLUORIDE.standards` is mislabelled.
   - `src/unit8/glossary-6.js`: concentration, molarity, dilution, stock solution, standard solution, volumetric flask,
     parts per million; mole and molar mass (Unit 7, word for word), hydrate (Unit 5), meniscus and calibration (Unit 1).
   - `tests/unit8.test.js`: the test named '8.6 molarity and dilution' (0.154 M, 6.242 g, 3.990 g, 221.0 mg, 5.26 × 10⁻³ M).
6. Unit 5, Lesson 5.4 (`unit5/reading-5-4.html`): "Blue copper(II) sulfate pentahydrate ... Its molar mass, 249.68 g/mol,
   includes the water ... Heating drives the water off and leaves white, anhydrous CuSO4." Reuse it; do not restate the
   colors from another source. Unit 7, Lesson 7.5: the mole and molar mass. Unit 1, Lesson 1.4: the meniscus.

## 4. What 8.6 should contain (from the blueprint)

- **Driving question:** on the Texas High Plains, some wells carry natural fluoride at or above 4 mg/L, the federal
  drinking-water standard. A lab measures fluoride against standards of exactly known concentration. How do you make a
  solution whose concentration you know exactly, and dilute it to the level you need? (Wording: see section 5.)
- **Four sections, each numbered by its objective** (§8.6.1 to §8.6.4).
  - §8.6.1 Molarity from moles or mass and liters of solution; the mass needed, a hydrate included. C.11(E), 2(C).
  - §8.6.2 Preparing a solution in a volumetric flask; why 1 mol of solid in 1 kg of water is not 1 L of solution.
    C.11(E), 1(D).
  - §8.6.3 The molarity of each ion. C.11(E).
  - §8.6.4 Dilution with M1V1 = M2V2 (V2 the final volume), a two-step serial dilution, and acid into water. C.11(F), 1(C).
- **About 26 paragraphs**, each `<p class="dual">`. Headings: How much is dissolved: concentration; Molarity; Making a
  solution in a volumetric flask; The molarity of each ion; Dilution: the moles stay the same; A serial dilution down to a
  standard, and acid into water; Review.
- **About 15 worked examples** in five sets (molarity from moles; from mass; mass needed, a hydrate included; ion
  molarities; dilutions), each Watch, Finish it, On your own, with `data-slips` on every blank.
- **Honors box:** parts per million and mg/L (for dilute water 1 mg/L is about 1 ppm by mass, since a liter has a mass of
  about 1 kg; OpenStax 3.4 defines ppm by mass).
- **Models:** the molarity solver; a volumetric flask prepared step by step; the same ions before and after a dilution;
  the dilution bench with a pipette and a flask (acid only here, as a simulation); a serial dilution from a stock down to
  a fluoride standard. All 2D; no 3D scene, so `frame3d.js` has nothing to check.
- **Missions:** Make the standard (6 solutions prepared to a target), Molarity (4: the salt in 0.9% saline; copper(II)
  sulfate from its hydrate; the ions in a calcium chloride solution; fluoride in a High Plains well sample), Dilutions (4:
  a stock to a working solution; the final volume, not the water added; a two-step serial dilution; diluting an acid
  safely). `noCaseTab:true`.
- **Items:** 20 in all, 12 in the reading and 8 kept for the slides.
- The anticipation guide (at least one Agree, item 74), the vocabulary, the review table and list, the summary and the
  sources, as in 8.5.

## 5. Science traps specific to 8.6

Check each of these as you write. Where the blueprint and this list differ, follow this list and update the
blueprint's l86 section and section 14 to match. Sources marked "opened" were read on 2026-12-16.

**Definitions and arithmetic.**
- **Molarity is moles of solute per liter of solution** (OpenStax 3.3, opened: "Molarity is defined as the number of moles
  of solute in exactly 1 liter (1 L) of the solution"). Every page number comes from `U2.soln` with the course molar
  masses (NaCl 58.44, CuSO4·5H2O 249.68, CuSO4 159.60, NaF 41.988, F 18.998, CaCl2 110.98 g/mol). Do not copy OpenStax's
  own example numbers (355 mL soft drink, 0.133 mol sucrose; 0.850 L of 5.00 M copper nitrate).
- **The blueprint's evidence numbers are mission answers.** 0.154 M saline, 6.242 g and 3.990 g of copper(II) sulfate,
  0.20 M Cl⁻ in 0.10 M CaCl2 and the fluoride chain all belong to Molarity and Dilutions cases. The reading's worked
  examples, items, models and Check lines use other compounds and other numbers (items 33, 40, 44, 56, 66). Search the
  reading for each mission number before the review.
- **Saline is mass per volume.** OpenStax 3.4 (opened): physiological saline is "0.9% mass/volume (m/v), indicating that
  the composition is 0.9 g of solute per 100 mL of solution". So 9.0 g per liter of solution, 0.154 M. Never call 0.9%
  "by mass".
- **Hydrates:** the crystals weighed carry their water: use the hydrate's molar mass (`massFor` with the hydrate formula;
  slips `hydrate` and `anhydrous`). 249.68 (course, Unit 5) against PubChem's 249.69: use 249.68 and say nothing of the other.
- **Ion molarities:** a subscript multiplies (`sub`), a polyatomic ion stays whole (`poly`), the total counts every ion
  (`total`). Charge is not a subscript.
- **Significant figures:** fix them once per quantity (item 9). Volumes from a volumetric flask or pipette carry 4
  figures (250.0 mL, 10.00 mL); 0.10 M CaCl2 gives 0.20 M Cl⁻ (2 figures, `dp:2`).

**The volume of a solution.**
- **Now confirmed:** USGS Bulletin 1421-C (Potter and Brown, 1977), Table 1, "Densities of vapor-saturated NaCl solutions",
  1.0 molal at 25 °C: 1.03621 g/cm³ (opened; the table is a scan, read from the page image). So 58.44 g of NaCl in 1.000 kg
  of water is 1058.44 g ÷ 1.03621 g/mL = 1021 mL, about 1.02 L, and 1.000 mol ÷ 1.021 L = 0.979 M, about 0.98 M. The
  blueprint's "unconfirmed" flag in section 14 can be lifted; cite the bulletin.
- **Say 1.000 kg of water, not 1.000 L.** The source is per kilogram of water. The blueprint's misconception row says
  "1.000 L of water"; with 0.99705 kg of water the answer is still about 1.02 L, but keep the page on the source's basis.
- **Fill to the mark after the solid dissolves.** Volumes do not simply add (Lesson 8.1). `waterAdded` is "about": the page
  never depends on it.

**Fluoride.**
- **The wells:** USGS Open-File Report 03-345 (Fahlquist, opened), "primarily domestic wells screened in the southern High
  Plains aquifer, Texas and New Mexico, 2001", 48 samples: fluoride 0.4 to 8.3 mg/L, median 2.4 mg/L. The abstract says 16
  samples "were larger than" 4 mg/L; the body says "Concentrations in 16 samples were 4.0 mg/L (USEPA MCL) or larger". Write
  "4 mg/L or more", never "above". The report counts the Ogallala and Blackwater Draw Formations as the southern High Plains
  aquifer: say "the southern High Plains aquifer, mostly the Ogallala", or "southern High Plains wells".
- **The standard applies to public water systems, not to private wells** (Reedy and Scanlon, BEG report for TCEQ, 2020,
  opened: "The EPA regulations only apply to public water supply systems and not to private domestic-supply wells"). So do
  not say these wells "broke" or "violated" the standard: say their fluoride was at or above its level.
- **"Natural" needs its own source.** OFR 03-345 does not say where the fluoride comes from. Reedy and others, "Naturally
  Occurring Groundwater Contamination in Texas", TWDB contract report 1004831125 (2011, opened), covers fluoride in the
  Ogallala as naturally occurring, "derived from meteoric sources (precipitation), soils, and/or geologic sources". Say
  "occurs naturally"; do not say "from the rocks", which is narrower than the source.
- **The federal standard, checked 2026-12-16:** eCFR, 40 CFR 141.62, version of 2026-12-14: "Fluoride 4.0" mg/L (last amended
  2016). EPA's page "Fluoride in Drinking Water" (last updated August 3, 2026): EPA "previously set the maximum contaminant
  level (MCL) for fluoride at 4.0 milligrams per liter ... set in 1986 and most recently reviewed in 2024", and is reviewing
  new studies. Pages name the standard and no policy, and the date is checked again before publishing.
- **The stock solution: NIOSH 8308 is a urine method, and its recipe is not "step 8".** NIOSH 8308, Fluoride in urine,
  Issue 3, 2016 (opened): "Reagents, 8. Calibration stock solution, 100 µg F⁻/mL. Dissolve 0.2211 g dry sodium fluoride in
  distilled water. Make 1000 mL solution." Its step 8 is a spiked urine control. Its working standards are "at least five
  ... in the range 0.1 to 100 µg F⁻/mL", not 1.0, 2.0 and 4.0. A water method exists: EPA SW-846 Method 9214, Potentiometric
  Determination of Fluoride in Aqueous Samples with Ion-Selective Electrode, Revision 0, December 1996 (opened), for
  "drinking waters, natural surface waters, groundwaters": 5.8 "Dissolve 0.2210 g of sodium fluoride ... and dilute to 100
  mL in a polyethylene volumetric flask" (1,000 mg/L F⁻); 5.9 "Dilute 10.0 mL of 1,000 mg/L fluoride calibration stock
  solution to 100 mL" (100 mg/L); 5.10 standards from 0.100 to 30.0 mg/L, each made up to 50.0 mL. With the course molar
  masses, 221.0 mg of NaF holds 99.99 mg of F⁻, so 0.2210 g matches exactly; NIOSH's 0.2211 g gives 100.04. The user decides
  which method the page follows (see the 8.6 plan). Whichever is used, the 1.0, 2.0 and 4.0 mg/L standards are the course's
  choice, chosen to bracket the 4 mg/L standard, and the page says so.
- **`common.js` to fix before building:** `SRC.niosh` says "step 8"; `FLUORIDE.standards` lists [10.00, 100.0] and the like,
  which are taken from the 10.0 mg/L intermediate, but the 8.6 test dilutes them from the 100.0 mg/L stock. Relabel the data
  and the test so each step names its own starting solution.
- **Stock molarity:** 100.0 mg/L of F⁻ is 5.26 × 10⁻³ M; 1,000 mg/L is 0.0526 M. mg/L to mol/L uses the molar mass of the
  ion asked for (`mmion` if NaF's is used).

**Dilution.**
- **V2 is the final volume of the solution,** not the water added (`added`). A dilution keeps the moles (OpenStax 3.3,
  opened: "C1V1 = C2V2"). A serial dilution divides at every step (`oneStep`); a ratio upside down is `inverse`.
- **The particle view keeps the same ions** in more water; it must not lose any ion between the two pictures (count them in
  a test or a readout).
- **Acid into water, as a simulation only.** University of Illinois Division of Research Safety, "Acids - Mineral Acids"
  (opened; last updated 5/22/2026): "Always dilute by adding acid to water and not water to acid. Adding water to
  concentrated acid may cause violent boiling of the solution and splashing." Quote it word for word and add nothing about
  heat or energy (Unit 10's C.13). Name the acid as a substance only (no pH, no strength, no naming rules: Unit 9). The bench
  shows the acid case only as a simulation and never as a procedure to do.

**Safety and scope.**
- Nothing is tasted; saline is not drunk or injected, it is a solution to make on paper. Copper(II) sulfate: if a safety
  sentence is needed, source it (PubChem was unreachable on 2026-12-16; retry) or leave it out. Write each hazard once and
  copy it (item 7).
- Molality, mass percent and ppm are not 2020 TEKS units: ppm only in the Honors box, mg/L only as the unit of a water
  report or a standard. No colligative properties.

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
    - *Prevent:* give each particle its own end slot, dissolve from the exposed surface first, and check at 768 px wide (the narrowest target).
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

### Found in the 8.6 build and reviews (items 76 to 87)

Lesson 8.6 was reviewed by the same two reviewers (science and sources; items, missions and wording). New kinds:

76. **A slip whose advice points the wrong way for the task.** `total` ("add every ion") was attached to an answer that
    already counted every ion, when the question asked for Cl⁻ only; `sub` ("multiply by the subscript") was attached where the
    student had to divide. A recurrence of item 43 in the direction of the fix, not of the path.
    - *Prevent:* read each slip's advice against what the student must do next. 8.6 added `allIons` uses and `subInv`.
77. **A tab intro that answers a pick.** "Six solutions to prepare in volumetric flasks" answered "Which glassware?"; "the moles
    stay the same ... V₂ the final volume" answered two Dilutions picks. A case title ("Water added is not V₂") did the same.
    - *Prevent:* read each tab's intro and each case's title against every pick and decide in the tab (items 51 and 70).
78. **A decide copied from a reading item or sentence.** m-1's decide was item r4 almost word for word; mo-4's key copied a
    sentence of §8.6.4; mo-3's decide was slide item s6 with other numbers.
    - *Prevent:* search reading.html and items.js for the words of each decide key, not only for its numbers and compounds.
79. **A blueprint source of the wrong kind.** The blueprint's fluoride stock came from NIOSH 8308, a urine method, and cited
    "step 8", which is a reagent number. EPA Method 9214 is the water method.
    - *Prevent:* read a method's scope (its section 1) before citing it, and cite the item number as the source prints it.
80. **A place narrowed.** "48 wells there", after "the Texas High Plains", but the USGS sample covered Texas and eastern New
    Mexico.
    - *Prevent:* copy a sample's place exactly from the source's title or abstract.
81. **A technical word used loosely.** Standards of 1.00 to 4.00 mg/L were said to "bracket" 4 mg/L, which sits at their top.
    - *Prevent:* check words such as bracket, between, above and at least against the numbers they describe.
82. **A tolerance that rejects its own named rounding by floating point.** 0.15 lies exactly 0.004 from 0.154, and judge
    rejected it at tol 0.004.
    - *Prevent:* assert in the test that each rounding the explanation names is accepted (`S.judge(0.15, 0.154, {tol}).ok`).
83. **Scientific notation in a mission answer.** The missions controller reads the number with parseFloat, so "4.37×10⁻⁴" is
    scored as 4.37, though `U2.soln.missions()` (parseNum) would read it.
    - *Prevent:* ask for a decimal in the prompt, or choose a unit that avoids powers of ten. `missions.tpl.js` is shared with
      Units 1 to 7 and cannot change.
84. **A model offering a solid that cannot be used as drawn.** The solver offered anhydrous AlCl₃ to weigh and dissolve; it
    reacts violently with water. It now offers the hexahydrate.
    - *Prevent:* for each solid a model weighs, ask whether a lab would weigh that form.
85. **A mission skill taught only in the Honors box.** Changing mg/L to mol/L was in the Honors box only, but two missions
    need it. The core reading now has one sentence on it.
    - *Prevent:* list the skills each mission num needs and find each on the core path.
86. **Evidence that contradicts its own decide.** 15.00 mL + 60.0 mL "measured as 75.0 mL", with a key saying volumes do not
    always add.
    - *Prevent:* recompute every number in a case's evidence against the claim its decide makes.
87. **A QA script that timed out on a model's own controls.** `qa/sims.js` collected a model's buttons once and then clicked
    ones hidden by an earlier choice (8.6's bench hides its pipettes in the acid view). It now skips hidden buttons; shoot
    such views with a short script of your own.

### Found in the case-file build and reviews (items 88 to 97)

The case file was reviewed by the same two reviewers (science, sources and arithmetic; tasks, the recommendation check and
wording). New kinds, and recurrences worth naming:

88. **A limit applied outside the conditions it was calculated for.** The blueprint compared the brine with Hem's gypsum
    limits for water with no sodium chloride and with 2,500 mg/L, and called the 35% brine supersaturated. The brine holds
    about 9,500 mg/L, and Hem says more dissolved salt raises gypsum's solubility; a PHREEQC check put the 35% stage just
    under saturation. A recurrence of item 6 at the scale of a whole case.
    - *Prevent:* before comparing a sample with a tabulated limit, check that the sample's conditions match the table's
      (salt content, temperature, equal ions). If they do not, say which way the difference pushes and let measured
      results locate the real limit.
89. **A rule of thumb used beyond its stated range.** Hem's 0.55 to 0.75 conductance ratio is stated for waters up to a
    few thousand mg/L; the brine is 12,763. *Prevent:* read the sentence around a rule for its range, and state it.
90. **A fit's direction presented as fact.** The WATEQ4F fit makes gypsum's limit fall slightly from 25 to 39 °C; another
    data set makes it rise. A task asked by how much it "rises", and two feedback lines asserted the direction.
    - *Prevent:* when a change is smaller than the spread between data sets, ask for its size, not its sign, and say the
      table is a fit.
91. **One comparison chosen because it fits.** The blueprint checked the concentration model on calcium only (1.8% off);
    sulfate, chloride and dissolved solids from the same samples were 12 to 24% off. *Prevent:* show every row the same
    two samples allow, and say why they are or are not a fair test (here: one day against a year's average).
92. **Evidence that prints a task's answer through a "prediction".** File 6's evidence gave the model's 1,111 mg/L, and
    the fictional reading was chosen to match it, so copying the prediction answered the task. *Prevent:* make a fictional
    reading differ from the prediction by a plausible amount, and keep the number out of the decide options.
93. **A later tab that relies on a fact only a wrong option's feedback gave.** The recommendation cited File 4 for the
    antiscalant and the single-pass design, which appeared only in feedback. *Prevent:* list each fact the recommendation,
    the sample report and its checks cite, and find each in a file's evidence.
94. **A "not a limit" that the files do not settle.** "Whether calcium sulfate forms above 35%" was called settled, though
    no run between 35% and 48% exists. *Prevent:* word each non-limit as exactly what a file shows ("in the pilot's 48% and
    74% runs").
95. **Calculated values called measured.** Hem's gypsum limits are calculated (his Figure 21). *Prevent:* copy the
    source's verb: measured, calculated, estimated.
96. **Fiction labels lost downstream.** File 6's reading was labelled fictional in its file but not in the recommendation's
    evidence list or the sample report. *Prevent:* search every tab for each fictional value and label it each time.
97. **Every decide key the longest, again** (items 11, 32 and 60). The first draft had the key longest in all six files.
    *Prevent:* measure option lengths in the browser after each round; `qa/items.js` does not read a case file.

### Found in the 8.3 content review (items 98 to 106)

A later review of Lesson 8.3's science and teaching content alone (no mechanics) found these kinds:

98. **A rule's scope stated without reading its definitions.** The pages said TCEQ's criteria are "set for rivers and
    lakes", but 30 TAC §307.3 defines surface water to include ponds.
    - *Prevent:* read a regulation's definitions section before saying what it covers.
99. **A driving question that asks "why" answered with data only.** The lesson showed that oxygen dissolves less when warm
    but never said why; CK-12 16.4 gives the particle reason.
    - *Prevent:* for each "why" in the driving question and objectives, find the sentence that answers it with particles.
100. **A model's simplification taught as nature.** The capped pond model and "even when fully saturated" implied that
     saturation is a ceiling; USGS says ponds go above 100%.
     - *Prevent:* every cap or clamp in a model gets a sentence saying what real systems do beyond it.
101. **A point "for a solution" above the curve, with solid at the bottom.** The lesson also said undissolved solid is
     not part of the solution. Plot the solute added; the liquid over solid sits at the curve.
102. **A reading tolerance taught as a classification.** "Within ±2 g it is saturated" is how well a graph reads, not what
     the solution is.
     - *Prevent:* phrase a band as "the graph cannot tell", and name the test that decides (an added crystal).
103. **A key that uses the shortcut the lesson forbids.** A cerium(III) sulfate key gave a mass from the simple difference,
     though the salt crystallizes as a hydrate.
     - *Prevent:* run every key through the lesson's own rules and exceptions.
104. **A skill first asked for in "On your own".** Percent change appeared only in the last worked example.
     - *Prevent:* each set's Watch or Finish it models every step its On your own needs.
105. **A source credited with a word it did not use.** UW says the trihydrate "loses its water of hydration and begins to
     dissolve"; the pages said UW gives it "begins to melt". A recurrence of item 68.
106. **A quote used for a claim it does not make.** OpenStax's "sole energetic factor" explains why gases differ from one
     another, not why they dissolve less when warm. Read the paragraph around every quote.

Not fixed, needs a decision: a mission's number task is always labelled "Calculate · SEP 2(C)", also for curve readings.
The label is hard-coded in `modules/js/missions.tpl.js`, which Units 1 to 7 use.

## 7. Checks before you report a lesson as done

Run all of these from the repository root. Fetch the branch first. The commands name Lesson 8.5; use the lesson's own number.

```
python3 tools/pages-kit/kit.py build 8
node tools/pages-kit/qa.js unit8/reading-8-5.html unit8/missions-8-5.html   # items, sims mount, blanks, overflow at the 4 target sizes, both themes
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
- Look at the pages at 768 × 1024, 1024 × 768, 1280 × 720 and 1920 × 1080 in both themes, in Book and Scroll mode.
  No phone widths (section 1).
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
- **`soln.js` slip kinds added in 8.6:** `molOnly`, `per100mL`, `toML`, `flask`, `noVol`, `subInv`. The fluoride data in
  `common.js` (`FLUORIDE.stock`, `.steps`, `.standards`) name the solution each step starts from.
- **`soln.js` slip kinds added in 8.5:** `coef`, `coefInv`, `mmPpt` (mole ratio and molar mass of a precipitate), `ionMass`
  (stops at the mass of an ion) and `perL` (one liter for the whole volume).

## 9. The case file

- **How it is built.** Unit 7's case file is not one of the 74 pages `kit.py check` rebuilds: the lost generator made it. Its
  anatomy is a missions page with the case-file header (`templates/casefile-chrome.html`, copied from Unit 7's page), the
  unit's glossaries, kit modules and `common.js`, then the case's own script (`window.MISSIONS` with `noCaseTab:true`:
  Briefing and Recommendation are custom tabs, the six files are cases) and the missions controller. `kit.assemble` has a
  `casefile` kind for it, and `unitbuild.py` builds `src/unitN/casefile/casefile.json` into `unitN/casefile.html`. In its
  recipe `lessons/85/sims.js` reuses a lesson's models (8.5's rules table).
- **What it reads.** Every number comes from `U2.U8.CASE` through `U2.soln`; `U2.case8` exposes the values and
  `ionsModel()` for `qa/frame3d.js`. The test 'the case file: scale at the desalination plant' recomputes them and checks
  that each printed answer is accepted.
- **Science limits kept on the page** (blueprint section 14 has the teacher note): Hem's two gypsum limits are for water
  much less salty than the brine, so the page never calls the 35% brine supersaturated and lets the pilot's runs locate the
  limit; a PHREEQC check (teacher note only) puts the 35% stage just under gypsum saturation and the 48% stage at it. Hem's
  0.55 to 0.75 conductance ratio is stated for waters up to a few thousand mg/L. File 5 claims only that gypsum's limit
  barely moves between 26 and 39 °C. The pilot's sulfuric acid stays off the page.
- **Checks.** `qa.js` and `qa/slips.js` take `unit8/casefile.html` (slips.js now reads custom tabs and number-task
  arrays). `qa/items.js` and `qa/sims.js` are written for lessons: measure the decide options' lengths and shoot the
  case's models with a short script of your own.
