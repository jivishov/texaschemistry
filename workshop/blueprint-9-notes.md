# Unit 9 blueprint: notes for the author

Goes with `unit9/blueprint.html`. Source: `unit9/lesson-9-1.html` to `lesson-9-5.html` on main at `b116e5c`, December 24, 2026. No lesson page was changed. Line numbers are those of the lesson pages at that commit. Missions, checks, worked examples and the glossary of a page sit on one long line (`window.LIVE=`), so the case or check ID is given beside the line.

Totals: 1 wrong number, 5 contradictions, 9 open questions.

## Wrong numbers

1. `unit9/lesson-9-4.html:3188`, mission set Same molarity, different pH, case `m-3` (Sodium hydroxide against ammonia). The feedback on the choice "NaOH is more concentrated than the ammonia." says "Both are 0.010 M." The case, its title line and its answer (pH 12.70) are for 0.050 M. It should read 0.050 M. The blueprint does not use the number.

## Contradictions

1. **What "about 1 M" is called.** `lesson-9-3.html:1051` says concentrations run "from about 1 M in a concentrated acid". `lesson-9-3.html:1053` says a more concentrated acid than 1.0 M goes below pH 0, mission case `h-6` (line 3289) calculates 2.0 M, and `lesson-9-4.html:3188` (case `q-3`, check `u94-r7`) uses 12 M as the concentrated acid. The blueprint leaves the range out.
2. **pH of water open to the air.** `lesson-9-3.html:1084` and the dilution model's note (line 3283) say about 5.7, and worked example 6 gives 5.70 "like normal rain". `lesson-9-3.html:1113` and mission case `h-1` give 5.6 for normal rain, for the same reason, dissolved CO2. The sources differ (OpenStax, EPA). The blueprint gives only the 5.6 for rain.
3. **Honors content in core missions.** The prefixes per- and hypo- are taught only in the Honors box of `lesson-9-2.html:1067`, and the model there says "the chlorine series is not assessed" (line 3192). The core mission set Write the formula (line 3207) then asks for hypobromous acid (`f-5`) and permanganic acid (`f-6`). Each case gives the ion, so it can be solved, but the prefix rule is met there for the first time on the core path.
4. **Honors term in the core vocabulary.** "Acid ionization constant" is in the vocabulary list of Lesson 9.4 (line 3188) and is used only in its Honors box (`lesson-9-4.html:1079`). The blueprint keeps it, because it keeps every term of the page.
5. **Year of the standards.** Lessons 9.2 to 9.5 cite "19 TAC §112.43, Chemistry, Adopted 2021" (`lesson-9-2.html:1125`, `9-3:1131`, `9-4:1113`, `9-5:1145`). `unit8/blueprint.html` says "adopted 2020, effective April 28, 2021". The blueprint gives no year.

## Open questions

1. **Class periods.** No lesson page states them or marks where a second period starts. Units 7 and 8 give two per lesson. The Periods column says "Not stated".
2. **Case file.** `lesson-9-5.html:1146` and the end of its last mission set announce a Unit 9 case file on an East Texas hay meadow. No lesson page holds it. `unit9/index.html` titles it "Lime for a hay meadow" and says "Not staged yet. Planned for the unit's second phase." Section 9 of the blueprint records only what the lesson pages say.
3. **Opening statement of (c)(12).** Units 7 and 8 quote the knowledge and skills statement above the student expectations. The Unit 9 pages do not quote it, so the blueprint does not.
4. **Science and engineering practices.** The pages tag only SEP 2(C) (numbers in missions) and SEP 3(A) (the summaries). Units 7 and 8 list many more. Which others should Unit 9 claim?
5. **Objective 9.1.1 has no mission case.** It has two checks (`u91-r1`, `u91-r10`). Is that intended?
6. **Lesson order against the TEKS letters.** The pages run B, A, E, C, D. The blueprint follows the pages.
7. **Acetate.** The pages write the acid CH3COOH and the ion C2H3O2⁻, and `lesson-9-2.html:1044` tells students that Unit 6 wrote sodium acetate as NaCH3COO. Should Unit 6 or Unit 9 change before the decks are made?
8. **Slide items.** Each page's bank holds 12 reading items. Unit 8's blueprint counts 20 per lesson, 8 of them for the deck. No slide items exist for Unit 9 yet.
9. **Titration in the lab.** Lesson 9.5 teaches titration with a model and textbook examples. The pages do not say whether students or the teacher run a real one, or with which acid.

## Format decisions

- Structure, styles, section IDs and table columns follow `unit8/blueprint.html`. Like Unit 8, no slide number and no deck line. The Objectives table has Unit 8's Reading column, not Unit 7's Slides column.
- The request names vocabulary with Spanish terms and checks per lesson. Neither Unit 7 nor Unit 8 has a table for them, so each lesson section has two added headings, Vocabulary and Checks, in the existing table style. Terms, Spanish, meanings, questions and answers are the page's own words.
- Unit 8's page was a plan written before its lessons. This one is written after the lessons, so the status note says that, and counts are exact, not "about".
- Sentences in Units 7 and 8 that have no source on these lesson pages (a design history, a grading guide, teacher advice) were left out.
- `unit9/index.html` has no Blueprint tile, as `unit8/index.html` has. It was not added, because only two files may change.

## How it was checked

- Every worked example, numeric check, mission answer and table value was recomputed in a separate script (pH, K_w, weak-acid equilibrium, titration curve, moles and masses). OpenStax Table 14.2 was recomputed row by row and agrees to 0.01.
- A script confirmed that all objectives, terms, Spanish terms, meanings, statements, questions and answers in the blueprint are on the lesson pages word for word, that every TEKS code is on them, and that every number in the running text is on them, apart from counts made for the blueprint.
- Values quoted from outside sources (OpenStax, CRC, EPA, NOAA, MedlinePlus, AgriLife) were not looked up again; they are carried as the pages give them.
- The page was not opened in a browser.
