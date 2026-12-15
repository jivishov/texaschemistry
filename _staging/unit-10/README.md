# Unit 10 · Thermochemistry (TEKS C.13 A-D): staged material

Phase 1 staging only. Nothing here is wired into the site: the pages kit builds only `unit[1-7]` and `tools/pages-kit/src/unitN`, so `_staging/` is never built. This branch (`staging/unit-10`) is not deployed and has no PR to main. Delete this whole folder in the Phase 2 PR that builds Unit 10 (the repo has `.nojekyll`, so `_staging/` would be served if it ever reached main).

Status: staged, reviewed twice and fixed, 2026-12-15. Built and checked against the Unit 8 kit on branch `claude/cool-dijkstra-7gok8j` (at 2c9e14d), which is not on main yet.

## What exists

| Path | What it is |
|---|---|
| `research/r10-sources.md` | Every number and claim with its source and a verdict: TEKS 19 TAC §112.43(c)(13), OpenStax Chemistry 2e (5.1 to 5.3, 10.3, 16.3, Appendix G), CRC enthalpies of solution, NIST WebBook, NOAA normals and Galveston Pier 21 data, Texas State Climatologist records, DOE, EIA, NOAA JetStream, Deppner and others (2021), Masanes and Oppenheim (2017). Models are listed separately. |
| `blueprint.md` | Unit plan: standards and practices, lesson map and pacing, objectives per lesson, misconceptions with the evidence that corrects them, missions and the proposed case file, item counts. |
| `src/unit10/unit.json` | Unit data in the kit's format: lessons 10.1 to 10.5, case placeholder "Ice for August practice" (proposed, not built). |
| `src/unit10/thermo.js` | `U2.thermo`: q = mcΔT and its rearrangements, calorimetry, heat per mole, ΔH scaling, the answer judge and its 34 slip messages (one per named mistake). |
| `src/unit10/common.js` | `U2.U10`: sourced data (specific heats, water's phase data, reactions, fuels, enthalpies of solution, the temperature ladder, Texas weather) and shared drawing helpers. |
| `src/unit10/glossary-1.js` to `glossary-5.js` | 44 glossary entries with Spanish. Entries reused from Units 1, 4, 6 and 7 are copied word for word (each file's header names them). |
| `src/unit10/lessons/10.N/` | Per lesson: `reading.html` (spreads, standard and simpler text side by side, worked examples, Honors box, review, sources), `items.js` (20 items: 12 reading, 8 slides), `sims.js`, `missions.js` (three tabs), `setup.js`, `reading.css`, `missions-extra.css`, `lesson.json`. |
| `tests/` | `node --test` suite, 20 tests: molar masses, thermo arithmetic, glossary, and per lesson every worked-example and mission answer recomputed from the data, every wrong path outside the tolerance and judged as its own slip, rounded answers accepted, items with one key, no em dash. |
| `tools/preview.sh` | Builds the pages into a scratch copy of the site with the Unit 8 kit and, with `--qa`, runs the tests, the kit's page, slip and clue checks, and screenshots every simulation in light and dark. |

Preview and check, from the repo root:

```
bash _staging/unit-10/tools/preview.sh --qa          # pages in /tmp/u10site/unit10/, shots in /tmp/u10shots/
KITREF=origin/main bash _staging/unit-10/tools/preview.sh --qa   # in Phase 2, once Unit 8 is on main
```

## Lessons

| Lesson | TEKS | Reading | Simulations | Missions (cases) |
|---|---|---|---|---|
| 10.1 Energy, heat and the four laws | C.13(A) | 9 worked examples; Honors: entropy, energy spreading out | u10Blocks (two blocks in contact, used twice), u10AC (air conditioner ledger), u10Ladder (temperature ladder to 38 pK) | Heat or temperature?, Which law?, Follow the energy (15) |
| 10.2 Specific heat | C.13(D) | 9 worked examples; Honors: molar heat capacity | u10SameHeat (same heat into six substances), u10Bench (the q = mcΔT bench), u10Texas (NOAA normals for four cities, a week at Galveston Pier 21) | Heat it up, Find the unknown, Coast and desert (13) |
| 10.3 Calorimetry | C.13(B) C.13(D) | 9 worked examples; a student investigation (identify a metal, planned in the notebook, with safety); Honors: bomb calorimeter | u10Cup (lid on or off), u10Dissolve (cold and hot packs), u10Errors (error bench) | Identify the metal, Hot pack or cold pack, What went wrong? (13) |
| 10.4 Exothermic and endothermic processes | C.13(C) | 9 worked examples; Honors: the whole heating curve | u10Sorter, u10Curve (heating curve of water), u10Diagram (energy diagrams on one scale, bonds view) | Which way does heat flow?, Read the heating curve, Read the diagram (14) |
| 10.5 Thermochemical equations | C.13(C) | 12 worked examples; Honors: Hess's law | u10Scale (scale and reverse ΔH), u10Fuels (per mole and per gram), u10Hess | Read the equation, Heat from a mass, Compare the fuels (13) |

## Checks run (last run after all fixes)

- `node --test`: 20 of 20 pass.
- Kit page check (`qa.js`): all 10 pages ok (20 items each, 12 reading checks, every mission case and numeric task).
- Kit slip check: every worked example and mission answer is accepted and every listed wrong path gets its own message.
- Option balance: the key is never longer than the others by more than 1.3x; it is the longest in at most 3 of 20 items per lesson and in no mission decide question.
- Simulations: all 16 mount and run with no script errors in light and dark (75 screenshots per theme). Changed views (dissolving, energy diagrams, ladder, mission diagrams, the 10.3 investigation spread) were looked at by eye.

## Review status

Two independent fidelity reviews (scientific accuracy, TEKS alignment, grade-level fit) covered the research note, blueprint, readings, items, simulations and missions. They agreed on the main findings. Disputed claims were checked against sources, and all findings were fixed except those listed as open issues. The main fixes:

- Tolerances: five answers rounded correctly to the data's significant figures were rejected (10.2 hu-5, 10.3 m-1, m-2, p-1, 10.4 we3). Widened, and a test now checks them; 10.5 e-2 was narrowed so methane's value is not accepted for propane's.
- Energy diagrams: the 10.4 simulation now draws ΔH to one scale for all five reactions; mission diagrams are labelled sketches and no longer print formation enthalpies ("0 kJ") that the course never teaches.
- Heat as a substance: removed "cold water stores less heat"; the sorter no longer says photosynthesis "absorbs heat" (it absorbs light); 10.5 item s8 reworded.
- TEKS C.13(B) "investigate": 10.3 now has a student investigation (identify a metal by its specific heat) with safety, procedure, notebook data and error analysis. Not a worksheet.
- Unsourced or overstated claims fixed or sourced: sweat (now OpenStax's 1.5 L example, not a maximum), humid Houston "feels hotter" (removed), steam burns (now the heat comparison the numbers support), methane's 890.8 kJ (about 88 kJ is condensing), natural gas, propane and odorants (EIA), the third law's unattainability form (Masanes and Oppenheim), DOE car-efficiency link (new URL), "five parts" of the heating curve, CaCl₂ hot pack (no unsourced number), sodium hydroxide called a "hot pack" in the dissolving sim.
- Slip labels: several wrong-path messages named the wrong mistake (cal, ratio, wrongC/waterC, percent error); new slips `accepted`, `onePart`, `fusVap`, `molesOnly`.
- Smaller: significant figures in 10.5 (−222 kJ, −223 kJ), a 10.3 item keyed on a value nearer copper (now 0.43), a bomb-calorimeter slide item replaced with an on-level lid question, an activation-energy item moved to its section, state symbols on diagrams, no-break spaces in readouts (the constant was a plain space).

## Open issues for Phase 2 or Emil

1. Case file "Ice for August practice" is proposed only. It has no sourced data yet, and Emil should confirm the topic before it is built.
2. Kit QA scripts know only `U2.soln` (Unit 8). `preview.sh` patches copies; in Phase 2 the kit's `qa/slips.js` and `qa/items.js` should take the module name.
3. The kit may change before Unit 8 merges. Rebuild with `KITREF=origin/main` and rerun `--qa`; sync anything Unit 8 changes (chrome, safety wording, glossary entries).
4. Lesson ids: Unit 8 uses folders `81` to `85`; Unit 10 uses `10.1` to `10.5`, which the kit builds as `reading-10-1.html`. Confirm the naming before building.
5. `thermo.js` is a unit file (`unit:thermo.js`). Phase 2 may move it into the kit's modules beside `soln.js`.
6. Molar-mass precision: Unit 10 prints 18.015, 16.043, 2.016; Units 5 and 6 print 18.02, 16.04, 2.02. Pick one site-wide.
7. Ice's specific heat is 2.093 in 10.2 (OpenStax Table 5.1, at −10 °C) and 2.09 in 10.4 (OpenStax 10.3). Both are sourced; align them if wanted.
8. Naming: the pages say "Gulf of Mexico"; NOAA now writes "Gulf of America". Emil's call.
9. Color meaning: red marks heat flowing in on the 10.2 bench but an exothermic ΔH in the 10.4 diagrams. Consider one convention.
10. The TAC citation format may differ from Unit 8's; match Unit 8's final wording.
11. Third-law assessment is thin (one item and one mission case in 10.1).
12. Dry ice's −78.5 °C is the course value from Unit 4; NIST gives no 1 atm sublimation point on the page checked.
13. The student investigation in 10.3 is a suggested plan for teacher review: equipment and safety depend on the school.
14. The early staging commits carry a model name in their co-author line; later commits follow the rule. Staging never merges, so they were not rewritten.
