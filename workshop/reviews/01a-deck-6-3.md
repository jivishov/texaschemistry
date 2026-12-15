# Review 01a: The 6.3 deck, fix round

Step: 01a · Reviewed: 2026-12-15 · Implementer delivery: commit dc6ae62 (its own cloud session, high effort) · Verdict: **accepted**; F1, F2 and F3 of review 01 fixed; step 02 released on the teacher's word

## Verified here (not from the report)
- Tree: commit dc6ae62 changes `tools/slides-kit/parts/lessons/6-3/` (`chem.js`, `css.css`, `gen_slides.py`, `sims.html`, `slides.html`, `zoomchecks.js`), `unit6/slides-6-3.html`, `workshop/reports/01a-deck-6-3-fix.md`, `workshop/artifacts/01a/` (70 files, 7.5 MB, no PNG), `workshop/status.md` and `workshop/log.md`. No shared part, audit, `build.py`, `suite.py`, registry, blueprint, index, reading or other deck touched. `git status --short` clean after the pull.
- md5s: all ten registered decks rebuilt here with `build.py <U> <L> --out` and compared with the repo: 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d3ae7f9e, as at setup; 6.3 cc3e05c2e7a98c2b045094eee889071a, the deck as committed (built only through the kit).
- Deck diff against step 01 (ace61a76): exactly four changes, slide 19's table rule, slide 5's base-card rule, the scene's tally-alone branch and its header comment, slide 9's notes. No other byte moved.
- Slide 9: "CH₃COONa" no longer occurs in the deck; the notes now write "NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂", as the reading and the screen do.
- Full frames shot here at 1920 × 1080, at rest: s5 f1, s15 f5, s15 f6, s17 f4, s17 f5, s19 f6, s19 f8, s19 f10; 2× crops of slide 19 rows 1 and 2 (frame 8), row 3 (frame 10) and slide 5's base card. Every sub and sup clears the line above and below it by eye at 2×.
- The sub- and superscript scan of review 01 re-run here on all 186 frames, on the step 01 build and on this one (box measure, so negative even where the ink is clear): slide 19 row 1's "+" moved 10.1 px away from the line above, row 2's AgNO₃ "3" 5.3 px from KNO₃, slide 5's base-card "+" 3.6 px from the term; no other entry changed. The 2× crops show no ink contact.
- Sheets opened: the four contact-sheet halves and the zoom-sheet parts in `artifacts/01a/sheets/`; the frames in `artifacts/01a/frames/`. Apart from slides 5, 9 (notes), 15 f6, 17 f5 and 19, every press matches step 01.
- Re-run here (light): 10 of 10 PASS in 761 s with `suite.py 6 3 --theme light --only walk,fonts,keys,readability,chem,timing,supgap,zoom,click,layout`: walk 186 states (max empty 32%, s12 f4); fonts; keys 48; readability; chem 298 checks; timing 45 and 46 min; supgap 145 pairs; zoom 729 states, min fill 61%, Back tests 24; click 11 checks, 3 Predict-now, 55 assertions; layout 4821 boxes, overlap 0 on 0 frames, clipped 0, 29 option lists (18 stacked, 11 in a row). xcheck not re-run: the deck's numbers did not change, and its 16 FAIL lines are the blueprint's old 6.3 numbers, step 02.
- Negative test re-run here: the final `chem.js` on the step 01 build (`--deck`, ace61a76): FAIL (5) of 298, the five lines the report gives (s15 f6 and s17 f5 band room, the tally-alone line, line-height 1.02 on slide 19's rows, sup gap −4.17 px on slide 19 row 1 and −2 px on slide 5's base card).

## Findings
F1 fixed. Slide 19's you-do lines are at line-height 1.15 (39.1 px at 34 px) with each answer 6 px under its question; the column fits through row gaps and paddings alone (frame 10's table 683 px in 687). No font under 34 px, no wording changed. The closest pair is AgNO₃'s "3" over KNO₃'s "K", 5.0 px of ink clearance (was 1.25).

The new `chem.js` checks (section 15b) hold: every wrapping block with a sub or sup has line-height 1.1 or more (lowest 1.1); every first-line sup sits 2 px or more under the line box above (smallest 2.04 px). Run on the step 01 build they fail on slide 19's rows and on slide 5's base card, so they would have caught F1.

F2 fixed. Slides 15 frame 6 and 17 frame 5 write the equation once, in the `oxNum` picture; the band room draws the tally alone under "Atoms (left | right)". `chem.js` asserts the tally-alone room on exactly those two frames; `zoomchecks.js` asserts the tally unit there and no equation unit.

F3 fixed.

## Deviations of the report, ruled
1. `zoomchecks.js` changed: accepted. It is a 6.3 lesson part, and the rule was tightened, not loosened (it now also asserts no equation unit on the two frames).
2. The sup's top taken from its glyph ink (canvas text metrics), not its DOM box: accepted. The DOM box of a raised sup holds its whole content area, so it would flag every sup in the deck; the line box above is measured as the brief says.
3. Slide 5's base card (`#s05-w3>.m{margin-top:6px}`): accepted, as the brief allows. The card keeps its size; its content moves 3 px.
4. Process note: no ruling needed.

## Open questions of the report, ruled
1. Slide 19 row 1 passes the sup-gap check at 2.04 px (line-box measure; ink 10.42 px): accepted. The check is meant to trip first if slide 19 is tightened again; the dark theme uses the same fonts and metrics.
2. Slide 5's "acid-base reaction" card (`#s05-w4`): no change. Its "+" stands right of where the line above ends, so no glyph sits over it (2× crop).
3. The stray scratch files were in the implementer's own container, which is gone with that session; nothing in this repo or container.

## Observation (no fix round)
On slides 15 frame 6 and 17 frame 5 the tally now sits at the top of the band room, where frame 5 (slide 15) and frame 4 (slide 17) had the equation; so on that press the tally rises about 190 px while the left side changes from the 3D scene to the `oxNum` picture. Not a RULES break (walk's largest empty share stays 32% at s12 f4). Judgment call 5 below folds a one-line fix into brief 02.

## Judgment calls for the teacher
1 to 4 as in review 01 (slide 8's stem; slide 6's answer line; slide 9's equation on frames 5 and 6; slides 15 and 17 show the equation once).
5. Brief 02 keeps the tally at the height frame 5 (slide 15) and frame 4 (slide 17) gave it, so on slide 15 frame 6 and slide 17 frame 5 only the equation leaves and the tally does not move. One line in `sims.html`; step 02 re-runs the bench and the suites anyway.

Next: the deck, the contact sheets and the zoom sheets to the teacher; brief 02 (final: blueprint numbers, dark theme, zoom matrix, README, handoff, FINAL.md) on the teacher's confirmation.
