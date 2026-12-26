# Unit 10 blueprint: notes for the author

Goes with `unit10/blueprint.html`. Source: `unit10/lesson-10-1.html` to `lesson-10-5.html` on main at `b116e5c`, December 24, 2026. No lesson page was changed. Line numbers are those of the lesson pages at that commit. Missions, checks, worked examples and the glossary of a page sit on one long line (`window.LIVE=`), so the case or check ID is given beside the line.

Totals: 4 wrong numbers, 6 contradictions, 10 open questions.

## Wrong numbers

No answer that the pages accept is wrong. These are numbers in worked arithmetic. The blueprint does not use any of them.

1. `unit10/lesson-10-4.html:1168`, Honors box The whole heating curve, 18.0 g of ice at −10 °C to steam at 110 °C. The page prints 6,005 J for melting, 40,636 J for boiling and a total of 54,883 J. With the molar mass the pages use everywhere else, 18.02 g/mol, they are 6,003 J, 40,625 J and 54,870 J. The printed values fit 18.015 g/mol. "About 54.9 kJ" and "74%" hold either way. The heating-curve model on the same page uses 18.02.
2. `unit10/lesson-10-2.html:3078`, mission set Heat it up, case `hu-4` (An aluminum pan): "350 × 0.897 × 155 = 48,661 J". The product is 48,662 J (48,662.25). The accepted answer, 48.66 kJ, is right. The case also stores 48661 as the wrong answer of a student who forgets to change J to kJ.
3. `unit10/lesson-10-2.html:3078`, worked example 3 (`we3`, the skillet): "502 × 0.449 × 225.0 = 50,714 J". The product is 50,714.55, which rounds to 50,715 J. The answer, 50.7 kJ, is right.
4. `unit10/lesson-10-3.html:3141`, worked example 1 (`we1`, Check line): "418.4 × 3.97 = 1,662 J". As printed the product is 1,661 J. 1,662 J comes from the unrounded change, 3.972 °C.

## Contradictions

1. **TEKS of Lesson 10.3.** The objectives box (`lesson-10-3.html:1111`) lists C.13(B) and C.13(D). Objective 10.3.3 and the mission set Hot pack or cold pack are tagged C.13(B) and C.13(C) (line 3141). The blueprint's lesson map shows all three, from the objective tags.
2. **Entropy: core or Honors.** It is taught only in the Honors box of `lesson-10-1.html:1185-1186`. The core review table (line 1200) gives the third law as "A perfect crystal has zero entropy at 0 K", and the glossary (line 3199) defines the second and third laws by entropy.
3. **Honors terms in the core vocabulary.** Entropy (10.1), molar heat capacity (10.2), bomb calorimeter (10.3) and Hess's law (10.5) are in the vocabulary lists and are taught only in Honors boxes (`10-1:1186`, `10-2:1129`, `10-3:1167`, `10-5:1168`). The blueprint keeps them, because it keeps every term of the pages.
4. **What starts a hand warmer.** `lesson-10-4.html:1125` says it heats up when the pouch is torn open. The note under the energy-diagram model (line 3095) says for the same reaction "A spark or flame gets the reactants over the hump."
5. **What splitting water absorbs.** The model note at `lesson-10-4.html:3095` says electrical energy can supply it. `lesson-10-5.html:3133`, cases `e-4` and `m-4`, accept "It absorbs heat" and "Absorbed" for a battery-driven cell. Lesson 10.4 makes this distinction for light (line 1136), but not for electricity.
6. **Air among liquids and solids.** `lesson-10-2.html:1135`: "Of the liquids and solids in Table 5.1, liquid water has the largest specific heat: more than four times air's". Air is a gas. The ratio itself is right (4.15).

## Open questions

1. **Class periods.** No lesson page states them or marks where a second period starts. Units 7 and 8 give two per lesson. The Periods column says "Not stated".
2. **Case file.** No lesson page mentions one, and 10.5 ends with "This is the last lesson of Unit 10." `unit10/index.html` lists one: "Ice for August practice. How much ice does the cooling tub need, and why does it work?", "Not staged yet. Planned for the unit's second phase." The blueprint does not use the title, because it is not on a lesson page.
3. **Opening statement of (c)(13), and the citation.** The pages quote C.13(A) to (D) but not the knowledge and skills statement above them, and they never cite 19 TAC §112.43, as Unit 9's pages do. The blueprint gives neither.
4. **C.9(C).** Objective 10.5.3 carries it. The page (`lesson-10-5.html:1125`) names it in a phrase and does not quote its wording. Should the blueprint quote it in full, from Unit 6?
5. **Science and engineering practices.** The pages tag SEP 2(C) on mission numbers, SEP 3(A) on the summaries and the set Coast and desert, and 2(B) on the set What went wrong? Lesson 10.3 has students plan and run an investigation, but no tag for that. Which others should Unit 10 claim?
6. **Objectives without a mission case.** 10.2.1 (define and compare specific heat) and 10.3.1 (the calorimeter and its assumptions) have two checks each and no case. Is that intended?
7. **The dissolving lab.** Lesson 10.3 gives a full procedure for the metal investigation only. Its second safety box (line 1154) says which solids students dissolve, "a few grams at a time", but the page gives no steps or data table for that lab. Is it a student lab?
8. **Terms before their definition.** The dissolving model of Lesson 10.3 labels its results endothermic and exothermic (line 3084). Both words are defined in Lesson 10.4. Enthalpy of solution also comes before enthalpy change.
9. **Lesson order against the TEKS letters.** The pages run A, D, B, C, C. The blueprint follows the pages.
10. **Slide items.** Each page's bank holds 12 reading items and no slide items. Unit 8's blueprint counts 20 per lesson, 8 of them for the deck.

## Format decisions

- Structure, styles, section IDs and table columns follow `unit8/blueprint.html`, with no slide number and no deck line. The Objectives table has Unit 8's Reading column, not Unit 7's Slides column.
- As in Unit 9, each lesson section has two added headings, Vocabulary and Checks, because the request names them and neither Unit 7 nor Unit 8 has a table for them. The text in them is the page's own.
- The Case file section and column are kept, so that the page has the same sections as Unit 8. They say that no lesson page names a case file.
- Vocabulary is listed as each page lists it, so enthalpy change appears in 10.4 and in 10.5: 40 entries, 39 different terms.
- Sentences in Units 7 and 8 that have no source on these lesson pages (a design history, a grading guide, teacher advice) were left out.
- `unit10/index.html` has no Blueprint tile. It was not added, because only two files may change.

## How it was checked

- All 83 numeric answers of the worked examples and missions were recomputed from the data beside them in a separate script, and agree. A second script evaluated the 189 lines of printed arithmetic it could read; the four above are the ones that do not come out as printed.
- The fuel table, the heating curve, the Kelvin temperatures, the NOAA ranges (from the daily readings stored in the page) and the model results quoted in the text were recomputed too.
- A script confirmed that all objectives, terms, Spanish terms, meanings, statements, questions and answers in the blueprint are on the lesson pages word for word, that every TEKS code is on them, and that every number in the running text is on them, apart from counts made for the blueprint.
- Values quoted from outside sources (OpenStax, CRC, NIST, NOAA, the Department of Energy, the State Climatologist) were not looked up again; they are carried as the pages give them.
- The page was not opened in a browser.
