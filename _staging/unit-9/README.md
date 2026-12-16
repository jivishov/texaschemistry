# Unit 9 · Acids and Bases (TEKS C.12 A-E): staged material

Phase 1 staging only. Nothing here is wired into the site: the pages kit builds only `unit[1-7]` and `tools/pages-kit/src/unitN`, so `_staging/` is never built. This branch (`staging/unit-9`) is not deployed and has no PR to main. Delete this whole folder in the Phase 2 PR that builds Unit 9 (the repo has `.nojekyll`, so `_staging/` would be served if it ever reached main).

Status: staged and reviewed, 2026-12-15. Item banks and missions added and reviewed, and Emil's decisions applied, 2026-12-16. Built against the Unit 8 kit on branch `claude/cool-dijkstra-7gok8j` (checked at 0101979), which is not on main yet.

## What exists

| Path | What it is |
|---|---|
| `research/r9-sources.md` | Every number and claim with its source quote: TEKS C.12 text (Cornell LII), OpenStax Chemistry 2e ch. 14, CRC indicator ranges, IUPAC Red Book 2005, EPA, NOAA, MedlinePlus, Texas A&M AgriLife liming study. Section 9 lists what was added in review; an UNCONFIRMED list says what was not used. |
| `blueprint.md` | Unit plan: standards, lesson map and pacing, per-lesson content, missions and case file plans, what Phase 2 still builds (section 9), data notes (section 11). |
| `src/unit.json` | Unit data in the kit's format (lessons 91 to 95, case placeholder "Lime for a hay meadow"). |
| `src/common.js` | Shared `U2.U9` code: slip messages for worked examples, pH and weak-acid math, titration curve, acid naming rules, neutralization equations and salts, indicator colors, sample data. |
| `src/glossary-1.js` to `glossary-5.js` | 44 glossary entries with Spanish. Entries reused from Units 2, 4, 6 and 8 are copied word for word (the test checks this). |
| `src/lessons/9N/reading.html` | Five full readings in the kit's spread format, standard and simpler-language text side by side, Honors sections, 12 item slots each (`u9N-r1` to `r12`). |
| `src/lessons/9N/items.js` | Item bank per lesson: 20 items (12 reading, 8 slides), each with objective, section, DOK and feedback for every option. 100 in all. |
| `src/lessons/9N/missions.js` | Missions per lesson: three tabs, 12 to 16 cases each (69 in all), each with a number task (with named slips), a pick and a decide question. 9.5 embeds the neutralMix and titrate models. |
| `src/lessons/9N/reading.css`, `missions-extra.css` | Page styles: worked-example rows and selects; equation and note styles in missions. |
| `tools/preview.sh` | Builds all ten pages with the Unit 8 kit into a scratch folder and, with `--qa`, runs the data test and the kit's page, slip and clue checks: `bash _staging/unit-9/tools/preview.sh /tmp/u9site --qa`. Set `SHOTS=DIR` for simulation screenshots; set `KITREF=origin/main` in Phase 2. |
| `src/lessons/9N/setup.js` | Agree/disagree openers (5 each) and reading init. |
| `src/lessons/9N/lesson.json` | Kit recipes for the reading and missions pages. |
| `src/lessons/9N/sims.js` | Nine simulations (below). |
| `preview/index.html` | All nine simulations on one page, light and dark. Open it directly in a browser. `preview/kit/` is a copy of three Unit 8 kit files so the preview runs alone. |
| `tests/unit9.test.js` | 2,575 data checks, including every item and mission case. Run from the repo root: `node _staging/unit-9/tests/unit9.test.js` |
| `tests/shots.js` | Screenshots of every simulation at 1300 px and 400 px, light and dark: `node _staging/unit-9/tests/shots.js OUTDIR --act` (needs Playwright). |

## Lessons and simulations

| Lesson | TEKS | Topic | Simulations |
|---|---|---|---|
| 9.1 | C.12(B) | Arrhenius and Brønsted-Lowry acids and bases, conjugate pairs | protonPass |
| 9.2 | C.12(A) | Naming binary acids, oxyacids and bases | acidNamer |
| 9.3 | C.12(E) | Kw, pH, [H₃O⁺] from pH, indicators, real pH values | phScale, indicatorTray, dilutionLadder (Honors) |
| 9.4 | C.12(C) | Strong and weak acids and bases, percent ionization (Ka in Honors) | ionizeBox |
| 9.5 | C.12(D) | Neutralization, net ionic equations, liming, titration | saltMaker, neutralMix, titrate |

The lesson order is a choice, not fixed by the TEKS (see open issues).

## Checks run

- Data test: 2,575 of 2,575 pass (arithmetic against sources, acid names, all 35 neutralization equations balanced, glossary coverage, answer boxes, slip kinds, item ids, copied glossary entries, no em dash; for items and missions: one key listed first, objectives and TEKS, each reading item's section matches its slot, every slip value outside the tolerance and finding its own message, models defined and mounted).
- `tools/preview.sh --qa` (2026-12-16): all ten pages build and pass the kit's page check; slips fire on every reading and missions page; clue check: in no lesson is the key the longest option by more than 1.3x, and pick answers are spread over the buttons. In a headless browser, the two models in the 9.5 missions mount in light and dark with no script errors.
- Trial build with the Unit 8 kit (in a scratch worktree, with stub items and missions files): 10 pages written. In a headless browser, all 34 checkable worked examples accept the right answer and show a message for a wrong one, every glossary term resolves, and all nine simulations mount.
- Screenshots of all nine simulations at both widths and in both themes looked correct after the last fixes.

## Review status

Two independent fidelity reviews (scientific accuracy, TEKS alignment, grade-level fit) were run on the research note, blueprint, readings, glossaries and simulations (2026-12-15), and two more on the item banks and missions (2026-12-16: science and arithmetic; assessment quality). Disputed claims were checked against the primary sources, and all findings were fixed. The main ones:

- AgriLife soil data: pH 5.2 is the value one month after liming, not before. Table II gives 1, 2 and 6 months and 1 year; the report took a soil test before liming but does not print the value. Fixed in the readings, opener figure, blueprint, research note and case file plan.
- IUPAC: oxyacid names such as sulfuric acid are accepted IUPAC names; "hydrochloric acid" names the solution, and IUPAC names the compound hydrogen chloride (Red Book 2005, IR-8.1). The 9.2 key box was rewritten to say this.
- Smaller fixes: hedged strong and weak acid and base definitions, net ionic generalization limited to one-H⁺ strong acids, blood pH "normally", acetate shown as met in Unit 6, Kb and pKa defined where used, sim note bugs (protonPass reverse step, saltMaker phosphoric acid, dilutionLadder, indicatorTray in-between tubes), worked example 9.5 #10 no longer gives away the titration unknown.
- Items and missions (2026-12-16): a tolerance that rejected the one-figure answer (9.3 k-3); significant figures (9.5 p-4); slip messages that described the wrong mistake (new kinds iteAte, hypo, anionSign, cationSign, hAsOH, flip); Sr(OH)₂ written (s) by Unit 8's rules; H₃PO₄ with NH₃ replaced by H₂SO₄, since ammonia takes phosphoric acid's third H⁺ only partly (the salt maker now says so); a titration volume the model could not reach; "acid over 1 M" corrected to "[H₃O⁺] over 1 M"; a decide question with two defensible pairs; give-aways in case titles, evidence and feedback; and missions that repeated reading items or a worked example. Minor suggestions not applied: a few near-repeats of reading items in 9.3, absolute words that appear only in distractors, and pick buttons that are never the answer ("Not an acid", "Cannot tell from the data").

## Open issues for Phase 2 or the teacher

Decided by Emil, 2026-12-16: the lesson order stays as staged; the hydrochloric acid titration stays a textbook example (no substitute acid); acetate is C₂H₃O₂⁻ and sodium acetate NaC₂H₃O₂, with acetic acid written CH₃COOH as in Units 6 and 8; water's molar mass is 18.02 (molar masses to two decimals); lesson folders follow Unit 8 (`91` to `95`); case files are written in Phase 2. "Gulf of America (formerly Gulf of Mexico)" is not used in Unit 9.

1. Arrhenius framing of ammonia follows OpenStax. Item writers should not key a question on whether ammonia is an Arrhenius base.
2. H₂SO₄ is treated as strong for the first H⁺ only; the second step is not taught.
3. Not staged: the unit hub, slides and the case file (an outline until Phase 2). Blueprint section 9 plans them.
4. The kit's QA scripts (`qa/slips.js`, `qa/items.js`) know only `U2.soln`; `tools/preview.sh` patches copies to read `U2.U9`. Phase 2 should let the scripts take the module's name.
5. Opener SVG figures render small in the book layout; check legibility in Phase 2 screenshots.
6. Everything depends on the Unit 8 kit as it stands on its branch. If Unit 8 changes its kit, safety sentence or glossary entries before merging, re-run the data test (it reads Unit 8 from its branch) and sync.

## Phase 2 steps

1. After Unit 8 merges, copy `src/` to `tools/pages-kit/src/unit9/` (keep the `lessons/9N/` layout).
2. Write the hub, slides and the case file from the blueprint.
3. Build with `python3 tools/pages-kit/kit.py build 9` (or `KITREF=origin/main bash _staging/unit-9/tools/preview.sh --qa` first), then light and dark screenshot QA.
4. Delete `_staging/unit-9/` in the same PR.
