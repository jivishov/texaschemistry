# Unit 11 blueprint: notes for the author

Goes with `unit11/blueprint.html`. Source: `unit11/lesson-11-1.html` to `lesson-11-4.html` on main at `b116e5c`, December 24, 2026. No lesson page was changed. Line numbers are those of the lesson pages at that commit. Missions, checks, worked examples and the glossary of a page sit on one long line (`window.LIVE=`), so the case or check ID is given beside the line.

Totals: 0 wrong numbers, 6 contradictions, 10 open questions.

## Wrong numbers

None found.

## Contradictions

1. **Carbon-14's half-life under an IAEA label.** The table of `unit11/lesson-11-3.html:1095-1100` heads its column "Half-life (IAEA)" and gives carbon-14 5,730 years. The Honors box below it (line 1103) says that 5,730 is OpenStax's value and that the IAEA's is 5,700 ± 30. The Build a nucleus model of Lesson 11.1 also shows 5,730 years under "What it does (IAEA)" (`lesson-11-1.html:3040` and `3102`). The blueprint gives both values with their sources.
2. **TEKS of Lesson 11.3.** The objectives box (`lesson-11-3.html:1077`) lists C.14(A) and C.14(C), and so does the unit's index page. No objective, check or mission of the lesson carries C.14(A): three objectives are "Supports C.14(C)" and one is C.14(C) (line 3182). The blueprint follows the objective tags.
3. **Honors content on the core path.**
   - Mass defect is taught only in the Honors box of `lesson-11-4.html:1126-1129`, but it is in the vocabulary (line 3218) and in the word bank of the core summary (line 1172).
   - Check `u112-r9` (electron capture, `lesson-11-2.html:3267`) and check `u114-r8` (0.0100 u to MeV, `lesson-11-4.html:3218`) are marked Honors but count among the twelve checks of their lessons.
   - The core review of 11.2 (`lesson-11-2.html:1171`) lists positron emission and electron capture, whose equations are in the Honors box (lines 1137-1140).
4. **What molybdenum-99 decays to.** `lesson-11-3.html:1137` and mission case `v-4` (line 3182) say technetium-99m. Mission case `k-3` of `lesson-11-4.html:3218` writes the product as technetium-99, with no m.
5. **The second step of the uranium series.** `lesson-11-2.html:1148` names protactinium-234m. Mission case `c-1` (line 3267) gives protactinium-234 for the same step.
6. **Labels of the worked examples.** Lesson 11.1 numbers them 1 Watch, 2 Finish it, 3 On your own, and starts again with each set, as Units 9 and 10 do. Lessons 11.2, 11.3 and 11.4 number them through the lesson, "4 · Watch" up to "12 · On your own" (lines 3267, 3182, 3218). The blueprint counts them and does not quote the labels.

## Open questions

1. **Class periods.** No lesson page states them or marks where a second period starts. Units 7 and 8 give two per lesson. The Periods column says "Not stated".
2. **Case file.** The last mission set of all four lessons, not only of 11.4, ends with "Next: the Unit 11 case file". No lesson page holds it or names its topic. `unit11/index.html` titles it "Isotopes for a Texas hospital. Can one shipment a week keep the scans and treatments on schedule?" and says "Not staged yet. Planned for the unit's second phase." The blueprint does not use the title, because it is not on a lesson page.
3. **C.14(C) is never quoted whole.** Lesson 11.1 quotes "... such as nuclear stability, …" (line 1065), Lesson 11.3 "… radiation therapy, diagnostic imaging, …" (line 1077) and Lesson 11.4 "… solar cells, and nuclear power" (line 1065). The blueprint joins the three parts and says so. Please check the joined sentence against the official text.
4. **Opening statement of (c)(14), and the citation.** The pages do not quote the knowledge and skills statement and do not cite 19 TAC §112.43, as Unit 9's pages do. The blueprint gives neither.
5. **Science and engineering practices.** The pages tag only SEP 2(C) (numbers in missions) and SEP 3(A) (the summaries). Which others should Unit 11 claim?
6. **"Supports" objectives.** Five objectives (11.1.1, 11.1.2, 11.3.1, 11.3.2, 11.3.3) only support a TEKS in the pages' own tags. Should the blueprint's matrix count them as coverage?
7. **Objective 11.3.1 has no mission case.** What a half-life is has three checks (`u113-r1`, `u113-r2`, `u113-r3`). Is that intended?
8. **No lab.** The pages describe no investigation, demonstration or lab safety for this unit. Is one planned?
9. **Rough comparison on the Texas grid.** Capacity shares are for 2026 and energy shares for 2025 (`lesson-11-4.html:1141`). The page says so, but worked example 11 and cases `t-1` and `t-2` still ask for the ratio (3.0 and 0.71). Is that acceptable, or should both be from one year?
10. **Slide items.** Each page's bank holds 12 reading items and no slide items. Unit 8's blueprint counts 20 per lesson, 8 of them for the deck.

## Format decisions

- Structure, styles, section IDs and table columns follow `unit8/blueprint.html`, with no slide number and no deck line. The Objectives table has Unit 8's Reading column, not Unit 7's Slides column. Unit 11 has four lessons, so the sections run l111 to l114.
- As in Units 9 and 10, each lesson section has two added headings, Vocabulary and Checks, because the request names them and neither Unit 7 nor Unit 8 has a table for them. The text in them is the page's own.
- The pages draw a nuclide symbol with its two numbers stacked. The blueprint writes the same symbol on one line, as the pages' own glossary does: ²³⁸₉₂U.
- Vocabulary is listed as each page lists it, so positron appears in 11.1 and in 11.2: 44 entries, 43 different terms.
- Sentences in Units 7 and 8 that have no source on these lesson pages (a design history, a grading guide, teacher advice) were left out.
- `unit11/index.html` has no Blueprint tile. It was not added, because only two files may change.

## How it was checked

- All 70 numeric answers of the worked examples and missions were recomputed from the data beside them in a separate script, and agree. A second script evaluated the 127 lines of printed arithmetic it could read; all come out as printed.
- Every complete nuclear equation on the pages was summed on both sides and every symbol checked against its atomic number. The only ones that do not balance are wrong choices of check `u112-r7`, as intended.
- The counts of stable nuclides (244, 140 even-even, 4 odd-odd, 52 with odd Z) were made again from the chart data stored in the page. The mass-to-energy values, the energy per kilogram and the Sun's mass loss were recomputed.
- A script confirmed that all objectives, terms, Spanish terms, meanings, statements, questions and answers in the blueprint are on the lesson pages word for word, that every TEKS code is on them, and that every number in the running text is on them, apart from counts made for the blueprint.
- Values quoted from outside sources (IAEA, OpenStax, the World Nuclear Association, EPA, NRC, NCI, NASA, ERCOT, EIA) were not looked up again; they are carried as the pages give them.
- The page was not opened in a browser.
