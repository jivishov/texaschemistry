turn: implementer
step: 02 (11.2): final step (dark theme, zoom matrix, strict final suite, README, handoff), brief 02-final-11-2.md
waiting_for: the implementer's report 02, then review 02, FINAL.md, the merge into main (the teacher's merge steps)
workshop: unit 11, lesson 11.2 (Alpha, beta and gamma decay), in-session, lean; branch `claude/workshop-unit11-11-2` from main 233f5ea; main c8ce4fc, f919d9a and 1afa0de merged

## Workshop 11.2 (Alpha, beta and gamma decay)

- Base main 233f5ea; branch `claude/workshop-unit11-11-2`. Main c8ce4fc (decks 3.3 and 1.2, deck 3.2's slide 17, deck 8.1's title fix) merged into the branch on 2026-12-26 (d9e51e3); main f919d9a (deck 10.1) merged on 2026-12-26 (1558ee5). Main was still f919d9a at the gate (fetched 2027-01-01).
- Rejected deck: none (`unit11/slides-11-2.html` did not exist on main).
- Kit: `build.py --all` reproduces all 37 registered decks on the branch (git clean); the 36 other decks are byte-identical to `workshop/artifacts/00/md5-merged-f919d9a.txt`. Main changed no audit, shared part, `suite.py`, `build.py`, 11.1 part or Unit 11 file.
- Periods: 2 (teacher note 3).
- Teacher note 1: blueprint `l112` agrees with `lesson-11-2.html`; no change (`workshop/artifacts/00/l112-check-notes.md`).
- Teacher note 2: one plain error, thorium-234's half-life 24.2 → 24.1 days, fixed in its own commit fb6906f.

### Steps
- **00, 2026-12-26:** setup; l112 check; the page fix; lesson sheet `lessons/11-2.md`; plan revision 1, the fidelity review (own pass O1 to O7, independent reviewer R1 to R28, `reviews/00-plan-11-2.md`), revision 2 (031b680); brief `briefs/01-deck-11-2.md`.
- **01, 2026-12-26:** bench (`reviews/01-bench-11-2.md`, accepted with P1, P2) and deck 7a16b1d2 (`reviews/01-deck-11-2.md`, accepted with fix round 01a). Three 5-hour limit pauses; work committed as found each time (6b08541, 8d4d571).
- **01a, 2026-12-26 and 27:** F1 to F4 (layout), F5 (crop probe sweep, 10.1's clip rule), F6 (thin-line contrast, both themes); deck 0f4cc46f; `reviews/01a-fix-11-2.md` accepted, with fix round 01b (G1 to G3). One 5-hour pause (489fedf, de19324).
- **01b, 2026-12-27 to 2027-01-01:** the weekly limit paused the implementer (8e0ddbd); G1 to G3 done (0d49910, b9bd5c7, 750a634); deck 763d8a38; `reviews/01b-fix-11-2.md` accepted.
- **Gate, 2027-01-01:** the GATE MESSAGE below (79373079).
- **Teacher's reply, 2027-01-02 (relayed by the parent session at 05:43 UTC):** accept, no deck changes (763d8a38); judgment calls 1 to 13 stand; the Th-234 fix accepted, staging source left as it is and noted in the handoff; gamma keeps the page's teal; slide 12.6's bank stays, recorded in FINAL.md; the xcheck crash a note only in the handoff; the shell rules hold with no exceptions; Slides links on and "11.2" in unit.json; merge into main after the final step without another gate if the final suite passes and the review accepts, one merge at a time (tell the parent "11.2 ready to merge", wait up to 30 minutes for its go-ahead).
- **02, 2027-01-02:** main 1afa0de (deck 2.4) merged (36b6decd; registry 38 entries once each; the 37 other decks byte-identical to main, `workshop/artifacts/00/md5-merged-1afa0de.txt`). Orchestrator, as 11.1's 1504f180 did: the blueprint's 11.2 lines (xcheck 98 of 98 on the real blueprint), the Slides links and unit.json. Brief 02 to the implementer.

To resume after another pause: read ASSIGNMENT.md, this file, the teacher's reply (when pasted), the last review and report; the final step 02 is listed under "Open items" 1.

## GATE MESSAGE

**Workshop 11.2 (Alpha, beta and gamma decay) is at the teacher gate.** Nothing is merged into main; nothing will be until your reply says so.

- **Branch:** `claude/workshop-unit11-11-2`
- **Commit:** the commit that adds this message (its hash is in the parent-session note and in `git log`; the deck and every check below are at 750a634 and unchanged by it).
- **Deck:** `unit11/slides-11-2.html`, md5 `763d8a38e2b2f839ed0f5ebcdb1c75b0`, 361,215 bytes. 25 slides, 171 frames, two periods: slides 1 to 12 (43.25 min) and 13 to 25 (45.75 min). Nine checks (slides 6, 8, 9, 10, 11, 14, 15, 16, 17; bank items r1 to r8 and r10; answers B C A C B A C B C). Predict now ag1, ag3, ag5 (B, A, B), revisited on slide 23. Checkpoint slides 19 to 22, CER exit ticket 23, self-rating 24. Seven animations in 32 stages: detector, field, kinds, shields, body, decay, series.
- **Color code:** the Unit 11 code of handoff-11-1 (protons, neutrons, beta, alpha never as text, the pull, fission); 11.2 adds `--gam` #0b5951 / #5cc4b0, the page's teal, for gamma, and gamma is always drawn as a wave. What the deck adds to the kit is in `tools/slides-kit/docs/handoff-11-2.md`.

**Checks** (all with `--strict-gaps --small-screens-warn`):
- Light suite 16 of 17. The one fail is xcheck on the real blueprint, the known crash (`audits/xcheck.js:32`) on the missing 11.2 lines, as the teacher's note 4 says. xcheck on a scratch copy of the blueprint with the 11.2 lines: 98 of 98.
- My own run on 763d8a38: walk PASS, 171 of 171 frames at rest, max empty 33% (17.6); contact PASS.
- Chem 124 in light and dark. Zoom 505 states, min fill 64%. Overlap 0. Bench 431 assertions.
- Crop probe (10.1's clip rule), both themes: 98 edge states per theme, each a joining object or a ground line. No drawing is cut at a clip edge.
- Thin lines: every line the text names or reads is at least 3:1 in both themes (lowest 3.28 light, 6.02 dark).
- The 36 other registered decks are byte-identical to main's.
- Small-screen waivers: none so far. The zoom matrix and the dark theme run in the final step (`--theme both --matrix`), and any phone or tablet cell fail will be listed there as "small screen, waived by the teacher's rule".

**Contact sheets:**
- The final deck at rest: `workshop/artifacts/gate/contact-light-763d8a38-1.jpg` to `-8.jpg`, with log `workshop/artifacts/gate/logs/suite-walk-contact-light.txt`.
- Step 01 contact and zoom sheets: `workshop/artifacts/01/contact-light-1.jpg` to `-11.jpg`, `workshop/artifacts/01/zoomsheet-light-*.jpg`; bench sheets in `workshop/artifacts/01/bench/`.
- Fix rounds: `workshop/artifacts/01a/` (slides 18, 23, 24 at rest and zoomed; crop montages in `crops/`), `workshop/artifacts/01b/` (slides 12, 20, 21, 22 at rest and zoomed).

**Teacher notes 1 and 2:**
- Note 1: the l112 section agrees with lesson-11-2.html (objectives, vocabulary, statements, checks, driving question, evidence, misconceptions, surfaces, models, missions, map and matrix rows). No change.
- Note 2, the one plain error found: thorium-234's half-life "24.2 days" → "24.1 days" (evaluated 24.10 d, ENSDF/KAERI; NUBASE2020 24.11 d). Commit fb6906f: lesson-11-2 case c-1 and its SERIES constant, and the same SERIES constant in lessons 11.1, 11.3 and 11.4. The staging source still has the old value (open item 5).

**Judgment calls** (details in `workshop/plan/11-2.md` and the reviews):
1. Two periods, 25 slides.
2. The hook is the reading's smoke detector; slide 2's footer reads "Reading §11.2 (smoke detector)".
3. The driving question in three sentences.
4. Gamma's color is the page's teal, which equals the UI accent in the light theme (plan call 17; the reviewer asked for another color; kept for the page's sake; your call).
5. The legend's 8 entries.
6. The field stays neutral until slide 6's rule card.
7. The check wordings cut to 35 words.
8. You-do row 3 is computed from SERIES: radon-222 → lead-206 takes 4 alpha and 4 beta decays.
9. Slide 18 counts for objective 11.2.4.
10. Slide 11 shows Pu, Np and Cm by symbol.
11. The series plot: lead-206's label on the left, the N axis every 10; the close view N 142 to 147 (32.6% empty).
12. Shields: 5 tracks a lane; the shields caption changes with the stage.
13. Rims and a path-cell redraw for contrast (F6).

**Open items:**
1. The final step (02), after your reply: merge main again; the 11.2 blueprint lines (Slides cells, deck line, matrix "Deck 11.2, slides …", map periods, Teach line, pill, notes), xcheck on the real blueprint; dark theme and the zoom matrix, final suite `--theme both --matrix --strict-gaps --small-screens-warn`; README lines; Slides links (unit11/index.html, the lesson-11-2 top bar, `mockups/ui2/units/11/unit.json` "11.2"); handoff-11-2 completed; FINAL.md; every registered deck rebuilt and md5 confirmed.
2. Slide 12.6's write-row bank: in its 462 px column, the three long chips ("mass number", "atomic number", "new element") each stand on their own row, at rest and zoomed. A fix needs a wider write column, smaller chips or a different bank. Left as it is: your call.
3. For the kit's owner (in handoff-11-2, no audit changed): xcheck crashes when a registered deck's lines are missing from the blueprint; extras cannot run on a scratch deck from the registry; a lesson audit should call `resize()` and `redraw()` before it reads boxes.
4. Process slips against the shell rules, none with an effect: the orchestrator ran one empty heredoc and one inline command the shell mangled (nothing changed); the implementer ran one empty heredoc (01a) and once `rm -rf $S/zcL5` with `S` unset (01b), which resolved to `/zcL5`, a path that does not exist, so nothing was removed.
5. The staging source keeps thorium-234's old half-life; the lesson pages have the fix.
