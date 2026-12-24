# FINAL: Unit 7, Lesson 7.2 deck (Gas pressure)

**The workshop**
- Branch `claude/workshop-unit7-7-2`, based on `main` at `b977c9c`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Parallel workshops for 1.1, 2.1, 3.1 and 7.3 ran on their own branches and merged first.

**Status:** merged into `main` on 2026-12-24, merge commit **`f1cbf953`** (`--no-ff`). It was done on the managing session's word of 13:31, given in advance: "once your own review 01 accepts the deck with the two remarks below folded into its fix round, step 02 is released ('Run it') and the merge follows without a further gate." No pull request.

## What is on the branch

- **The deck, `unit7/slides-7-2.html`.** It is the second rebuilt deck of Unit 7.
  - 23 slides and 144 frames, with seven animations and 38 stages. The box animation `wall` runs on 7.1's particle engine, copied byte for byte.
  - 8 graded checks, on slides 6 to 13: C, A, B, C, A, B, A, C.
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 21.
  - Periods: slides 1 to 14 (46.25 min) and slides 15 to 23 (26.75 min), so 1.5 periods.
  - Checkpoints on slides 17 to 20, the CER exit ticket on 21, the self-rating on 22, and "Next" on 23.
  - Built by `python3 tools/slides-kit/build.py 7 2`, never hand-edited.
  - **md5 `150d619dead870595509d0059b792b80`** (326,710 bytes, 2,925 lines).
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `bb1e54b0…` | first build |
    | 01a | `150d619d…` | slide 8's `cond` glides in 1.0 s and rests at "2.3 kPa" (the can's labels take one decimal); slide 22 shows all three targets from frame 0, with the highlight moving |
- **The rejected pre-rebuild deck** (md5 `e35591176a6048757a6ce7e57ff6f59d`) was moved unread to `unit7/old-slides/slides-7-2.html`. Two lines of `unit7/old-slides/README.md` now name it. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-2/`.**
  - `sims.html` holds seven animations:
    - `pin`, a pushpin's push and area;
    - `card`, the 10.0 cm card and 1,013 N;
    - `can`, the collapsing can as a scene and as a cutaway with push arrows and pressure bars;
    - `wall`, wall hits on 7.1's `pbox`;
    - `baro`, Torricelli's barometer and four Texas places from the 1976 U.S. Standard Atmosphere;
    - `mano`, a mercury manometer;
    - `gauge`, a tire gauge with its absolute bar.
  - `gen_slides.py`, whose output is `slides.html`, plus `budget.json` and `css.css` (`css-72`).
  - `chem.js`: 184 checks. It checks against `facts.js`, an independent recomputation: 29 printed values, all of which agree. The reading's own `U2.gas` and `U2.U7.atm` agree on 17 cases.
  - `zoomchecks.js` and the bench: `gen_scratch.py`, 39 slides, and `scratch-check.js`, 386 assertions.
- **`unit7/blueprint.html`: numbers only.** Eight edits, md5 `e6ad9e50b20714745aa2579af4208785` before the merge with main (the merged blueprint, with 7.3's numbers too, is md5 `a0ef980d38c9452e6b9963577c560463`).
  - Section `l72`:
    - Slides cells "6 to 8", "9 to 11", "12, 13".
    - The deck line: "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22."
  - Matrix rows: "Deck 7.2, slides 6 to 8" (C.10(A)) and "Deck 7.2, slides 9 to 13" (C.10(B)).
  - Shared lines, each with a 7.2 aside:
    - the Teach line: "(26 in Lesson 7.1, 23 in Lesson 7.2)";
    - the predictions sentence: "(slide 4 in decks 7.1 and 7.2) … (slide 24 in deck 7.1, slide 21 in deck 7.2)".
  - 7.1's xcheck stays at 127 of 127.
- **`tools/slides-kit/registry.json`:** the 7.2 entry, appended. It uses form `unit6`, so `xcheck.js` is unchanged.
- **`tools/slides-kit/README.md`:** 7.2 added wherever 7.1 is listed.
- **`tools/slides-kit/docs/handoff-7-2.md`:** the deck facts and the seven animations, and what 7.3 to 7.6 can reuse:
  - the pressure helpers and `ATM`;
  - the `wall` model;
  - the can's cutaway;
  - `mano` and `gauge`;
  - the `facts.js` and `chem.js` pattern.

  It also gives the rules learned and the limitations.
- **`unit7/index.html` and `unit7/lesson-7-2.html`:** the 7.2 Slides links are switched on (merge prep).
- **Workshop records in `workshop/`:**
  - `lessons/7-2.md`;
  - `plan/7-2.md`, revision 2 (amended for `cond` 1.0 s);
  - brief 01, report 01 (with fix round 01a), and reviews 00 and 01.

  `workshop/artifacts/` was removed at merge prep. The sheets stay in the history at `d60e883`.

## Suite summary

`suite.py 7 2 --theme both --matrix` on md5 `150d619d…` (step 02): **23 of 23 pass**, exit 0, 2,145 s.
- In each theme:
  - walk: 144 states, at most 32% empty (s10 frame 1);
  - back: 144 forward and 144 back;
  - zoom: 472 states, min fill 65%;
  - zoom matrix: 12 combinations × 208 states, so 4,992 over both themes, 0 fails;
  - layout: 22 option lists (11 stacked, 11 in a row), clipped text 0, overlap 0, no baseline;
  - contact and zoom sheets.
- Once for both themes:
  - fonts;
  - keys: 48 checks;
  - readability: FK 8 or less, at most 35 prose words per frame;
  - print: 17 PDF pages;
  - render3d;
  - extras;
  - chem: 184 checks;
  - timing: 46.25 + 26.75 min;
  - supgap: 17 pairs;
  - click: 8 checks, 3 Predict-now questions, 43 assertions;
  - **xcheck: 95 of 95** with the new `l72` numbers.
- Bench: `scratch-check.js` PASS 386 on the final `sims.html`.
- Contrast: `--an`, `--temp` and `--e` text is at 4.6 : 1 or more in light and 7.1 : 1 or more in dark. The glass edge (`--ink` on `--metal`) is reported in "Left for later".
- `build.py --all` reproduced the 14 reference decks byte-identical before the merge. Their md5s are in `status.md`.

## Judgment calls for the teacher

1. **The plan's fidelity review** (reviews/00-plan-7-2.md). An own pass found 12 items and an independent reviewer 28; all were folded in except one nit, a vacuum word card. The main changes:
   - Slide 8's check is the prediction, and `cond` is its answer picture.
   - Slide 3 asks the no-water prediction.
   - 827 first appears on the sample frame.
2. **Slide 22's three target rows carry no end period** (fix round 01a, teacher remark R2).
   - The fragments read at prose FK 8.2 with the period.
   - Whole "I can …" sentences pass FK but put 37 words on the slide, over the 35-word budget.
   - The words are the plan's, unchanged.
3. **`cond` glides in 1.0 s,** where the plan had 1.5 s. The walk shoots at 1.1 s, so the contact sheet now shows the settled bar.
4. **The deviations kept in report 01:**
   - `wall sum` has no hits chip;
   - the card's dimension line is on the front-right edge;
   - slide 3 has one more press, so its band holds at most 2 lines;
   - the pictures were enlarged to fill their rooms.

## The teacher's words during the workshop

- **The start, through the managing session:**
  - "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
  - Never open the rejected deck.
  - Reuse 7.1's color code and engine.
  - Commit and push after every accepted step.
  - No merge until told.
- **2026-12-24, after the usage-limit stop:** resume from status.md, and push checkpoints often. "The teacher teaches Unit 7 now, so this deck has priority."
- **13:29:** only the main thread calls send_message; no send_later; if a send hangs, write the gate message into status.md.
- **13:31, the teacher's review:**
  - Every number recomputed, "all correct".
  - R1: slide 8 frame 4's label rests at 2.3 kPa.
  - R2: slide 22 shows all three statements from frame 0.
  - "Step 02 is released ('Run it') and the merge follows without a further gate."

## Left for later (not in this branch)

1. **The mercury's glass edge** (`--ink` on `--metal`) has a contrast of 2.78 in light and 1.87 in dark. It is reported, not gated.
2. **The layout audit misses overlaps inside a `.stack` band.** Slide 3 was fixed in the deck; the audit is a later kit change.
3. **The gauge bar's "0"** has em-box-only crop cuts on 6 frames.
4. **The `pbox` engine** still lives in `parts/lessons/7-1/sims.html`, and 7.2 copies it. Moving it to `parts/shared` is a later kit step, and only with the managing session's word.
5. **The 7.4 to 7.6 decks** in `unit7/` are still the earlier versions (7.3 was rebuilt in its own workshop and merged first). Each moves to `unit7/old-slides/` when it is rebuilt.
6. **The implementer agent was stopped twice:** by the usage limit, then by an unanswered permission prompt. Fix round 01a and step 02 ran in the orchestrator's main thread, a deviation from ORCHESTRATOR's role split, recorded in review 01.

## Merge

- **Merge prep** at `2337b3c`:
  - `workshop/artifacts/` removed (the step 01 and 02 sheets stay in the history at `d60e883`);
  - both 7.2 Slides links switched on, the Unit 7 page's tile and the lesson page's top-bar button, each checked in Chromium to open `slides-7-2.html` (23 slides);
  - this file written.
- **First merge of main into the branch,** `a3dc5e4`: `origin/main` at `b116e5c` (decks 1.1, 2.1, 3.1).
  - Conflicts:
    - `registry.json`: main's 17 entries, plus 7.2 once;
    - the kit README: main's lines, plus the 7.2 lines;
    - `log.md`: all lines;
    - `ASSIGNMENT.md`, `FINAL.md` and `status.md`: ours.
  - `build.py --all`: 18 decks at their md5s. 7.2's walk plus xcheck: 95 of 95.
- **Main moved before the merge** (`d2171668`: deck 7.3, merge `f7d81b9`). It was merged into the branch again, at ``853aee43``.
  - Conflicts, beyond the five above:
    - `unit7/blueprint.html`: each workshop keeps its own numbers. The matrix rows read "Deck 7.2, slides 6 to 8; Deck 7.3, slide 6" (C.10(A)), "Deck 7.2, slides 9 to 13" and "Deck 7.3, slides 6 to 13". The predictions sentence reads "(slide 4 in decks 7.1, 7.2 and 7.3) … (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3)".
    - `unit7/old-slides/README.md`: the active decks are 7.1, 7.2 and 7.3; 7.4 to 7.6 are still the earlier versions; 7.3's own line is kept.
  - `registry.json` has 19 entries, each once.
  - `build.py --all`: 19 decks at their md5s (7.2 `150d619dead870595509d0059b792b80`, 7.3 `dc327a29a4d8611327a7ff659e15eb22`).
  - Walk plus xcheck on the merged blueprint: 7.1 127 of 127, 7.2 95 of 95, 7.3 104 of 104.
- **`git merge --no-ff claude/workshop-unit7-7-2` into `main`:** merge commit `f1cbf953`, pushed. Outside `unit7/`, `workshop/` and `parts/lessons/7-2/`, the merge changes only:
  - `tools/slides-kit/README.md`;
  - `tools/slides-kit/registry.json`;
  - the new `tools/slides-kit/docs/handoff-7-2.md`.
- **On merged `main`:** `build.py --all` gave all 19 registered decks at their md5s (7.2 `150d619dead870595509d0059b792b80`, 7.3 `dc327a29a4d8611327a7ff659e15eb22`, 7.1 `5cce4e8e802a15ef79aaeb615c79b0d4`), the blueprint is md5 `a0ef980d38c9452e6b9963577c560463`, and the tree is clean.
