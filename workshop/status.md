turn: done (merged)
step: merged (8.5): 67957a78 on main, deck 9c9c536e, final suite 23 of 23
waiting_for: none
resume: nothing to resume; the workshop is merged. The record is under GATE MESSAGE ("Merged") and in workshop/FINAL.md.

## Workshop 8.5 (Solubility rules and precipitates)

- Base main d4edd1f; branch `claude/workshop-unit8-8-5`.
- No rejected deck: `unit8/slides-8-5.html` did not exist.
- Kit check at setup: `build.py --all` exits 0; the 26 registered decks byte-identical; git clean. Full md5s: `workshop/artifacts/00/md5-setup.txt`.
- Lesson sheet `lessons/8-5.md`; plan `plan/8-5.md` revision 2. Its fidelity review is in plan section 6: 15 findings, from my read and an independent reviewer's.

Registered decks at setup (md5, first 8): 1.1 d14ff7e5, 2.1 3e47e582, 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d6bab391, 6.3 5a2509cc, 6.4 6304c51d, 6.5 c447f0ac, 6.6 0b10674d, 7.1 5cce4e8e, 3.1 fc71d7c2, 2.2 aecc460e, 7.3 dc327a29, 7.2 150d619d, 7.4 9acd0f50, 8.1 7ccd1888, 7.5 e9fea0b8, 7.6 c0ae6216, 8.3 27d7f5a5, 8.2 7e523e22.

## GATE MESSAGE

**Merged.** Deck 8.5 is on main as merge commit `67957a78` (`git merge --no-ff claude/workshop-unit8-8-5` onto main `b94da3e2`, pushed 2026-12-25).
- Deck `unit8/slides-8-5.html`: md5 `9c9c536eaa1347d2f108b9e314f86b27` (327,661 bytes). The gate deck was `36c7a41d`; step 02 changed only slide 2 (footer, height-post zoom) and two canvas contrasts.
- Final suite: `suite.py 8 5 --theme both --matrix --strict-gaps --small-screens-warn` 23 of 23 pass, 0 fail (2,380 s). Matrix 12 cells × 212 states per theme, 0 fails, 0 gap warnings; no small-screen finding to waive. On the merged blueprint, walk 182 of 182 at rest and xcheck 117 of 117.
- Main merged into the branch twice first: `db0edc0c` (kit audit gaps) and `c8cdb04e` (decks 8.4 and 8.6). Registry 29 entries, each once; README, blueprint (every matrix cell; the Teach line and the note name 8.1 to 8.6), log and unit.json keep every lesson's lines.
- Rebuild on the merged main: `build.py --all` exits 0, tree clean, 29 decks; every deck other than 8.5 byte-identical to main before the merge. Table in workshop/FINAL.md.
- Slides links on: the Unit 8 page's 8.5 tile, the lesson page's top bar, and `"8.5"` in mockups/ui2/units/8/unit.json.

The accepted gate message follows.

To the managing session (session_01QHCxikrnbo4yQrit3GAVzQ), 2026-12-25. Deck 8.5 is at the teacher gate.

**Branch and deck**
- Branch `claude/workshop-unit8-8-5`. The deck is at commit 857fce5e (`[implementer] 01a`). This message is in the `[orchestrator] 01a` commit right after it.
- Deck `unit8/slides-8-5.html`: md5 `36c7a41d3ee5c90f4285debb7e0d9b4b`, 326,919 bytes. `build.py 8 5` reproduces it.
- 26 slides, 182 frames.
  - 11 graded checks on slides 6 to 12 and 15 to 18: answers C, B, A, C, A, C, B, B, C, A, B.
  - 3 Predict-now questions: B, C, A, answered on slide 24.
- Periods: slides 1 to 13 and 14 to 26, timed at 46.5 and 46.75 min.
- Eight animations, 28 stages, all in 8.5's own parts (`sim85` over `D.canvasSim`; 8.3's fixed `fitCrops`, `enclose`, `apart` and `chipAt` copied). Every play is at most 1,000 ms.
- Nothing changed in `parts/shared`, another lesson's parts, any audit, `build.py`, `suite.py`, `unit8/blueprint.html`, `unit.json` or the lesson page. The other 26 decks rebuild byte-identical; I checked after step 01 and again after 01a.

**Audits**
- Light suite, matrix off: 16 of 17.
  - walk: 182 states, max empty 31%. fonts: min 34 px. keys: 48 checks. readability: at most 35 words a frame.
  - print: 19 pages. chem: 359 checks, light and dark. timing: 46.5 + 46.75. supgap: 346 pairs.
  - zoom: 663 states, min fill 61%. click: 11 checks, 55 assertions. layout: 0 overlaps, 0 clipped, no option list 2 + 1.
- xcheck fails on the repo blueprint, which has no `l85` lines yet. On a scratch copy with step 02's lines it passes 117 of 117, once the registry mention below is added.
- Bench:
  - scratch-check: 317 PASS, the geometry assertions among them (funnel stem inside the neck, element through the tank wall, tubes in the rack, every ion in its water, and more).
  - bench suite: 3 of 3.
  - A new assertion checks that every zoom unit's crop holds its whole drawing. On the deck it gives 0 fails, in both themes and at 1920 × 1080 and 1366 × 768.
- Nowrap text at the 2.2 zoom, checked by hand: 0 flags. No ellipsis character.
- Small-screen waivers: none so far. The zoom matrix runs at step 02; any phone-only or tablet-only fail there will be listed as "small screen, waived by the teacher's rule".

**Sheets**
- The accepted deck (`workshop/artifacts/01a/`):
  - `deck-contact-light-1.jpg`, `deck-contact-light-2.jpg`;
  - `deck-zoomsheet-light-1.jpg`, `deck-zoomsheet-light-2.jpg`;
  - slide 18 before and after: `s18f2-*.png`, `s18f5-*.png`, the four soap-pair zooms.
- Step 01 (`workshop/artifacts/01/`):
  - 21 full-size stills of the apparatus stages (`still-light-x04` to `x29`);
  - run sheet `deck-runsheet.pdf`;
  - contrast table `contrast-8-5.txt`;
  - nowrap scan `nowrap.txt`.

**Reviews and reports:** `workshop/reviews/01-deck-8-5.md` (accepted with fix round 01a), `workshop/reviews/01a-fix-8-5.md` (accepted), `workshop/reports/01-deck-8-5.md`, `workshop/reports/01a-fix-8-5.md`.

**Judgment calls**
1. **Fix round 01a, from my review of the built deck:**
   - **Slide 18's soap sketch:**
     - it is now drawn in water;
     - Na⁺ stands apart as a spectator; before, it sat on every calcium stearate clump, against slide 15's lesson;
     - each head's "−" sits on its own head;
     - every zoomed clump shows both tails whole.
   - **8.5.4's slides are now 17 to 19,** so the C.9(C) cell carries slide 19, the mass practice. By xcheck's rule the cell must equal 8.5.4's slides, so it also lists slide 18 (hard water).
   - **Slide 2's height post:** its zoom unit was cut short. It now holds the whole post top, the mark and the chip.
2. **One neutral gray for every solid that forms**, with a dark edge and "(s)" or "solid" beside it. Only lead(II) iodide is yellow, because the reading names only its color and silver chloride's. Silver chloride's chip says "a white solid", as the reading does; slide 5's legend says what the gray means.
3. **Table 4.1 at hand.** After slide 9 the slides stop showing the table. Students keep the reading's Table 4.1 open or printed, and the cue "Use Table 4.1" appears on slides 10, 11, 12, 14 and 21.
4. **Spectators are struck through, never faded.**
   - The line is 4 px, in the muted color; the text stays ink.
   - Nitrate is drawn whole, one N with three O, about a chloride's size. That size is a drawing choice and the notes say so.
5. **Wording cut to the gates:** 35 words a frame, grade 8, 14-word sentences. The report lists each change from the plan. Two are longer than the plan:
   - slide 18's hardness classes carry "mg/L" on each row, so each number carries its unit;
   - slide 2's note uses the card's own words.
6. **Slide 6's tubes step back to a shorter rack** when the amounts appear, to meet the emptiness gate. It is a crossfade, and the solids stay as they were.
7. **Additions for the emptiness gate:** the plate's key, the lattice's two size chips, and the road's equation over it.
8. **The Honors K_sp box is in slide 17's notes only:** never on screen, never assessed.
9. **No overlap with the other Unit 8 lessons:**
   - 8.5's hook is a water-slide sign with three riders; its launch is a bathtub ring and a water heater's scale with San Antonio's hardness.
   - Its examples are AgNO₃ + KCl, CaCl₂ + NaNO₃, a 16-well plate, calcium stearate and calcium carbonate scale.
   - Nothing repeats 8.1 to 8.3, the 8.4 plan or the 8.6 plan. 8.6's missions reuse KBr and MgCl₂ in other roles.

**Open items for the teacher**
1. **Go-ahead for step 02.** It will:
   - write the blueprint's `l85` lines:
     - the objectives' Slides column: 8.5.1 "6 to 9", 8.5.2 "10 to 12", 8.5.3 "15, 16", 8.5.4 "17 to 19";
     - the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.";
     - the C.11(D) cell "Deck 8.5, slides 6 to 12, 15 to 19" and the C.9(C) cell "Deck 8.5, slides 17 to 19";
     - the Teach line and the matrix note;
   - add the registry mention `"s18:15": "Who takes part?"`;
   - add 8.5's README paragraph, `gen_scratch.py` entry and handoff row;
   - add `"8.5": "slides-8-5.html"` to `mockups/ui2/units/8/unit.json`;
   - make two small fixes on slide 2: its long footer wraps to two lines while zoomed, and the height-post zoom shows a sliver of the sign's top edge;
   - run both themes with the zoom matrix, and write FINAL.md.
   - The blueprint is shared with 8.4 and 8.6. At merge every cell is kept.
2. **The crop gap in other decks.** `fitCrops` can cut a zoom crop short to keep out a neighbour's label, and the zoom audit passes such a crop when it fills the screen. 8.5 had nine such crops before 01a.
   - 8.5's bench check (`artifacts/01a/scripts/declcheck.js`) could run on any deck that uses a copied `fitCrops` with a declared box, but for other decks that is an audit change.
   - The audits are the kit session's (branch kit/audit-gaps), so I raise it and change nothing.
3. **Merge:** not before your word. Then main is merged into the branch first. That merge keeps every workshop's registry entries exactly once, plus the README, blueprint and log lines, the lesson sheets and the unit.json entries. Every registered deck is rebuilt to confirm the md5s, and the branch goes in with `--no-ff`.

## Gate reply

2026-12-25 10:23 UTC, the managing session: "Gate for deck 8.5: ACCEPTED (md5 36c7a41d3ee5c90f4285debb7e0d9b4b)". Judgment calls 1 to 9 stand. Open item 2: keep the bench check and record the finding in handoff-8-5.md under a heading for the kit's owner; no audit change. Run the final step and merge without a further gate: merge main first (kit audit gaps), step 02 with --strict-gaps --small-screens-warn both themes with the matrix (tablet-only findings waived, laptop or projector fixed), slide 2's two fixes, unit.json and the Slides links, rebuild every deck, --no-ff, push; merge main again if it moved (8.4, 8.6, 9.1, 11.1 may land: keep every line and matrix cell); then record the merge commit, md5 and final suite result here on main.
