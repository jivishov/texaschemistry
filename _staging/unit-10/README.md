# Unit 10 · Thermochemistry (TEKS C.13 A-D): staged material

Phase 1 staging only. Nothing here is wired into the site: the pages kit builds only `unit[1-7]` and `tools/pages-kit/src/unitN`, so `_staging/` is never built. This branch (`staging/unit-10`) is not deployed and has no PR to main. Delete this whole folder in the Phase 2 PR that builds Unit 10 (the repo has `.nojekyll`, so `_staging/` would be served if it ever reached main).

Status: staged, reviewed twice and fixed, 2026-12-15; Emil's decisions applied 2026-12-16 (below). Built and checked against the Unit 8 kit on branch `claude/cool-dijkstra-7gok8j` (at f634df8), which is not on main yet.

## What exists

| Path | What it is |
|---|---|
| `research/r10-sources.md` | Every number and claim with its source and a verdict: TEKS 19 TAC §112.43(c)(13), OpenStax Chemistry 2e (5.1 to 5.3, 10.3, 16.3, Appendix G), CRC enthalpies of solution, NIST WebBook, NOAA normals and Galveston Pier 21 data, Texas State Climatologist records, DOE, EIA, NOAA JetStream, Deppner and others (2021), Masanes and Oppenheim (2017). Models are listed separately. |
| `blueprint.md` | Unit plan: standards and practices, lesson map and pacing, objectives per lesson, misconceptions with the evidence that corrects them, missions and the proposed case file, item counts. |
| `src/unit10/unit.json` | Unit data in the kit's format: lessons `101` to `105`, case placeholder "Ice for August practice" (an outline, written in Phase 2 once its data is sourced). |
| `src/unit10/thermo.js` | `U2.thermo`: q = mcΔT and its rearrangements, calorimetry, heat per mole, ΔH scaling, the answer judge and its 34 slip messages (one per named mistake). |
| `src/unit10/common.js` | `U2.U10`: sourced data (specific heats, water's phase data, reactions, fuels, enthalpies of solution, the temperature ladder, Texas weather) and shared drawing helpers. |
| `src/unit10/glossary-1.js` to `glossary-5.js` | 44 glossary entries with Spanish. Entries reused from Units 1, 4, 6 and 7 are copied word for word (each file's header names them). |
| `src/unit10/lessons/10N/` | One folder per lesson, named as in Unit 8 (`81`, `82`, ...): `101` is Lesson 10.1. Per lesson: `reading.html` (spreads, standard and simpler text side by side, worked examples, Honors box, review, sources), `items.js` (20 items: 12 reading, 8 slides), `sims.js`, `missions.js` (three tabs), `setup.js`, `reading.css`, `missions-extra.css`, `lesson.json`. |
| `tests/` | `node --test` suite, 20 tests: molar masses, thermo arithmetic, glossary, and per lesson every worked-example and mission answer recomputed from the data, every wrong path outside the tolerance and judged as its own slip, rounded answers accepted, items with one key, no em dash. |
| `tools/preview.sh` | Builds the pages into a scratch copy of the site with the Unit 8 kit (its copy patched to name `101` as `reading-10-1.html`, see open issue 3) and, with `--qa`, runs the tests, the kit's page, slip and clue checks, and screenshots every simulation in light and dark. |

Preview and check, from the repo root:

```
bash _staging/unit-10/tools/preview.sh --qa          # pages in /tmp/u10site/unit10/, shots in /tmp/u10shots/
KITREF=origin/main bash _staging/unit-10/tools/preview.sh --qa   # in Phase 2, once Unit 8 is on main
```

## Decisions applied (Emil, 2026-12-16)

- Molar masses to two decimals, as Units 5 and 6 print them: water 18.02 g/mol, methane 16.04, hydrogen 2.02. `U2.thermo.mm` rounds the periodic table's value, and every worked example, mission answer, wrong path and item that used a molar mass was recomputed (for example 10.5 hydrogen 141.5 kJ/g, methane 55.54 kJ/g; water 333.5 J/g to melt and 2,256.9 J/g to boil).
- "Gulf of America (formerly Gulf of Mexico)" at its first mention in 10.2 (reading and the Coast and desert mission); later mentions say "the Gulf".
- One color meaning in every simulation: red is heat released (exothermic, q < 0), blue is heat absorbed (q > 0). The 10.2 bench changed to match (heat in is blue) and says so under the drawing; 10.4 bonds view (breaking blue, forming red) and heating curve (sloped parts blue), 10.5 Hess arrows (red) follow it. Colors that only mark a series (10.1 Texas records, 10.2 pier air, 10.3 error bench) no longer use red or blue. Temperature color scales are unchanged.
- Lesson folders follow Unit 8: `101` to `105`. Pages still come out as `reading-10-1.html` and `missions-10-1.html`, and each page's lesson code (`window.U2LESSON`) is now all digits (`101`), which the kit's split and rebuild tools expect.
- Case file "Ice for August practice": approved if its source data is found in Phase 2; it stays an outline until then.
- Acetate (NaC₂H₃O₂) and the HCl titration decision do not touch Unit 10: neither appears here.

## Lessons

| Lesson | TEKS | Reading | Simulations | Missions (cases) |
|---|---|---|---|---|
| 10.1 Energy, heat and the four laws | C.13(A) | 9 worked examples; Honors: entropy, energy spreading out | u10Blocks (two blocks in contact, used twice), u10AC (air conditioner ledger), u10Ladder (temperature ladder to 38 pK) | Heat or temperature?, Which law?, Follow the energy (15) |
| 10.2 Specific heat | C.13(D) | 9 worked examples; Honors: molar heat capacity | u10SameHeat (same heat into six substances), u10Bench (the q = mcΔT bench), u10Texas (NOAA normals for four cities, a week at Galveston Pier 21) | Heat it up, Find the unknown, Coast and desert (13) |
| 10.3 Calorimetry | C.13(B) C.13(D) | 9 worked examples; a student investigation (identify a metal, planned in the notebook, with safety); Honors: bomb calorimeter | u10Cup (lid on or off), u10Dissolve (cold and hot packs), u10Errors (error bench) | Identify the metal, Hot pack or cold pack, What went wrong? (13) |
| 10.4 Exothermic and endothermic processes | C.13(C) | 9 worked examples; Honors: the whole heating curve | u10Sorter, u10Curve (heating curve of water), u10Diagram (energy diagrams on one scale, bonds view) | Which way does heat flow?, Read the heating curve, Read the diagram (14) |
| 10.5 Thermochemical equations | C.13(C) | 12 worked examples; Honors: Hess's law | u10Scale (scale and reverse ΔH), u10Fuels (per mole and per gram), u10Hess | Read the equation, Heat from a mass, Compare the fuels (13) |

## Checks run (last run 2026-12-16, after the decisions above)

- `node --test`: 20 of 20 pass. Every printed answer matches the value recomputed with the two-decimal molar masses (10.4 mission f-2 keeps −723.6 kJ because it is computed from the printed 2.412 kJ/g).
- Kit page check (`qa.js`): all 10 pages ok (20 items each, 12 reading checks, every mission case and numeric task).
- Kit slip check: every worked example and mission answer is accepted and every listed wrong path gets its own message.
- Option balance: the key is never longer than the others by more than 1.3x; it is the longest in at most 3 of 20 items per lesson and in no mission decide question.
- Simulations: all 16 mount and run with no script errors in light and dark (75 screenshots per theme). Changed views (dissolving, energy diagrams, ladder, mission diagrams, the 10.3 investigation spread, and every view the color change touched) were looked at by eye.

## Review status

Two independent fidelity reviews (scientific accuracy, TEKS alignment, grade-level fit) covered the research note, blueprint, readings, items, simulations and missions. They agreed on the main findings. Disputed claims were checked against sources, and all findings were fixed except those listed as open issues. The main fixes:

- Tolerances: five answers rounded correctly to the data's significant figures were rejected (10.2 hu-5, 10.3 m-1, m-2, p-1, 10.4 we3). Widened, and a test now checks them; 10.5 e-2 was narrowed so methane's value is not accepted for propane's.
- Energy diagrams: the 10.4 simulation now draws ΔH to one scale for all five reactions; mission diagrams are labelled sketches and no longer print formation enthalpies ("0 kJ") that the course never teaches.
- Heat as a substance: removed "cold water stores less heat"; the sorter no longer says photosynthesis "absorbs heat" (it absorbs light); 10.5 item s8 reworded.
- TEKS C.13(B) "investigate": 10.3 now has a student investigation (identify a metal by its specific heat) with safety, procedure, notebook data and error analysis. Not a worksheet.
- Unsourced or overstated claims fixed or sourced: sweat (now OpenStax's 1.5 L example, not a maximum), humid Houston "feels hotter" (removed), steam burns (now the heat comparison the numbers support), methane's 890.8 kJ (about 88 kJ is condensing), natural gas, propane and odorants (EIA), the third law's unattainability form (Masanes and Oppenheim), DOE car-efficiency link (new URL), "five parts" of the heating curve, CaCl₂ hot pack (no unsourced number), sodium hydroxide called a "hot pack" in the dissolving sim.
- Slip labels: several wrong-path messages named the wrong mistake (cal, ratio, wrongC/waterC, percent error); new slips `accepted`, `onePart`, `fusVap`, `molesOnly`.
- Smaller: significant figures in 10.5 (−222 kJ, −223 kJ), a 10.3 item keyed on a value nearer copper (now 0.43), a bomb-calorimeter slide item replaced with an on-level lid question, an activation-energy item moved to its section, state symbols on diagrams, no-break spaces in readouts (the constant was a plain space).

## Open issues for Phase 2

1. Case file "Ice for August practice" is approved only if its source data is found (water temperature range for immersion, cooling rates, Texas rules). Until then it is an outline in `blueprint.md` section 9.
2. Kit QA scripts know only `U2.soln` (Unit 8). `preview.sh` patches copies; in Phase 2 the kit's `qa/slips.js` and `qa/items.js` should take the module name.
3. Kit page names: `unitbuild.py` names pages from a two-digit code only (`81` gives `8-1`); `101` would give `reading-101.html`. `preview.sh` patches its copy; Phase 2 makes the same one-line change in the kit: `lesson = f'{code[:-1]}-{code[-1]}' if code.isdigit() else code.replace('.', '-')`.
4. The kit may change before Unit 8 merges. Rebuild with `KITREF=origin/main` and rerun `--qa`; sync anything Unit 8 changes (chrome, safety wording, glossary entries).
5. `thermo.js` is a unit file (`unit:thermo.js`). Phase 2 may move it into the kit's modules beside `soln.js`.
6. Ice's specific heat is 2.093 in 10.2 (OpenStax Table 5.1, at −10 °C) and 2.09 in 10.4 (OpenStax 10.3). Both are sourced; align them if wanted.
7. The TAC citation format may differ from Unit 8's; match Unit 8's final wording.
8. Third-law assessment is thin (one item and one mission case in 10.1).
9. Dry ice's −78.5 °C is the course value from Unit 4; NIST gives no 1 atm sublimation point on the page checked.
10. The student investigation in 10.3 is a suggested plan for teacher review: equipment and safety depend on the school.
11. Other units: if Units 9 and 11 or the live units use red for heat in, they should switch to this convention (red released, blue absorbed) when built.
12. The early staging commits carry a model name in their co-author line; later commits follow the rule. Staging never merges, so they were not rewritten.
