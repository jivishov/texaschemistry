# Unit 9 · Acids and Bases (TEKS C.12 A-E): staged material

Phase 1 staging only. Nothing here is wired into the site: the pages kit builds only `unit[1-7]` and `tools/pages-kit/src/unitN`, so `_staging/` is never built. This branch (`staging/unit-9`) is not deployed and has no PR to main. Delete this whole folder in the Phase 2 PR that builds Unit 9 (the repo has `.nojekyll`, so `_staging/` would be served if it ever reached main).

Status: staged and reviewed, 2026-12-15. Built against the Unit 8 kit on branch `claude/cool-dijkstra-7gok8j` (at 67693d2), which is not on main yet.

## What exists

| Path | What it is |
|---|---|
| `research/r9-sources.md` | Every number and claim with its source quote: TEKS C.12 text (Cornell LII), OpenStax Chemistry 2e ch. 14, CRC indicator ranges, IUPAC Red Book 2005, EPA, NOAA, MedlinePlus, Texas A&M AgriLife liming study. Section 9 lists what was added in review; an UNCONFIRMED list says what was not used. |
| `blueprint.md` | Unit plan: standards, lesson map and pacing, per-lesson content, missions and case file plans, what Phase 2 still builds (section 9), data notes (section 11). |
| `src/unit.json` | Unit data in the kit's format (lessons 91 to 95, case placeholder "Lime for a hay meadow"). |
| `src/common.js` | Shared `U2.U9` code: slip messages for worked examples, pH and weak-acid math, titration curve, acid naming rules, neutralization equations and salts, indicator colors, sample data. |
| `src/glossary-1.js` to `glossary-5.js` | 44 glossary entries with Spanish. Entries reused from Units 2, 4, 6 and 8 are copied word for word (the test checks this). |
| `src/lessons/9N/reading.html` | Five full readings in the kit's spread format, standard and simpler-language text side by side, Honors sections, 12 item slots each (`u9N-r1` to `r12`, empty). |
| `src/lessons/9N/setup.js` | Agree/disagree openers (5 each) and reading init. |
| `src/lessons/9N/lesson.json` | Kit recipes for the reading and missions pages. |
| `src/lessons/9N/sims.js` | Nine simulations (below). |
| `preview/index.html` | All nine simulations on one page, light and dark. Open it directly in a browser. `preview/kit/` is a copy of three Unit 8 kit files so the preview runs alone. |
| `tests/unit9.test.js` | 648 data checks. Run from the repo root: `node _staging/unit-9/tests/unit9.test.js` |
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

- Data test: 648 of 648 pass (arithmetic against sources, acid names, all 35 neutralization equations balanced, glossary coverage, answer boxes, slip kinds, item ids, copied glossary entries, no em dash).
- Trial build with the Unit 8 kit (in a scratch worktree, with stub items and missions files): 10 pages written. In a headless browser, all 34 checkable worked examples accept the right answer and show a message for a wrong one, every glossary term resolves, and all nine simulations mount.
- Screenshots of all nine simulations at both widths and in both themes looked correct after the last fixes.

## Review status

Two independent fidelity reviews (scientific accuracy, TEKS alignment, grade-level fit) were run on the research note, blueprint, readings, glossaries and simulations. Disputed claims were checked against the primary sources, and all findings were fixed. The main ones:

- AgriLife soil data: pH 5.2 is the value one month after liming, not before. Table II gives 1, 2 and 6 months and 1 year; the report took a soil test before liming but does not print the value. Fixed in the readings, opener figure, blueprint, research note and case file plan.
- IUPAC: oxyacid names such as sulfuric acid are accepted IUPAC names; "hydrochloric acid" names the solution, and IUPAC names the compound hydrogen chloride (Red Book 2005, IR-8.1). The 9.2 key box was rewritten to say this.
- Smaller fixes: hedged strong and weak acid and base definitions, net ionic generalization limited to one-H⁺ strong acids, blood pH "normally", acetate shown as met in Unit 6, Kb and pKa defined where used, sim note bugs (protonPass reverse step, saltMaker phosphoric acid, dilutionLadder, indicatorTray in-between tubes), worked example 9.5 #10 no longer gives away the titration unknown.

## Open issues for Phase 2 or the teacher

1. Lesson order is chosen, not required: 9.1 C.12(B), 9.2 C.12(A), 9.3 C.12(E), 9.4 C.12(C), 9.5 C.12(D). The teacher may want naming first.
2. Safety conflict: the titrate simulation and 9.5 use hydrochloric acid, while Unit 8's safety rule says "only the teacher tests hydrochloric acid". The readings use Unit 8's sentence word for word. Decide whether a student titration uses a different acid or stays a teacher demonstration.
3. Acetate notation: Units 6 and 9 write NaCH₃COO; Unit 8 writes NaC₂H₃O₂. 9.2 names both; pick one site-wide.
4. Arrhenius framing of ammonia follows OpenStax. Item writers should not key a question on whether ammonia is an Arrhenius base.
5. H₂SO₄ is treated as strong for the first H⁺ only; the second step is not taught.
6. Not staged: `items.js`, `missions.js`, `reading.css` per lesson, the unit hub, slides and the case file. Blueprint section 9 plans them. Each `reading.css` needs Unit 8's `.we .row` and `.wesel` styles.
7. Opener SVG figures render small in the book layout; check legibility in Phase 2 screenshots.
8. Everything depends on the Unit 8 kit as it stands on its branch. If Unit 8 changes its kit, safety sentence or glossary entries before merging, re-run the data test (it reads Unit 8 from its branch) and sync.

## Phase 2 steps

1. After Unit 8 merges, copy `src/` to `tools/pages-kit/src/unit9/` (keep the `lessons/9N/` layout).
2. Write items, missions, reading.css, hub, slides and the case file from the blueprint.
3. Build with `python3 tools/pages-kit/kit.py build 9`, then light and dark screenshot QA.
4. Delete `_staging/unit-9/` in the same PR.
