turn: done (merged)
step: merged (8.4): d3b45073 on main, deck 87f9c922, final suite 23 of 23
waiting_for: none

## Handoff to a new orchestrator session

**Current, 2026-12-25, step 00 setup:** workshop unit 8, lesson 8.4 How fast a solid dissolves (in-session, lean; base `main` 25c6322; branch `claude/workshop-unit8-8-4`). Run on the teacher's behalf by the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` (its replies are the teacher's word). At every gate the message goes below under "GATE MESSAGE", then commit, push, end the turn (no send_message, no send_later). ASSIGNMENT.md written (notes 1 to 8, calls 1 to 5); nothing under `workshop/` deleted; the 24 registered decks rebuild byte-identical with `build.py --out`. No rejected deck: `unit8/slides-8-4.html` does not exist on main.

**Step 00 done, 2026-12-25:** lesson sheet `lessons/8-4.md`; plan revision 2 `plan/8-4.md` (26 slides, 12 checks, 7 animations in 41 stages; the fidelity review of revision 1 is applied, section 6 call 14); brief `briefs/01-deck-8-4.md`. Step 01 (implementer, effort xhigh) builds in three phases with checkpoint commits P1 bench, P2 deck, P3 suite and handoff; its progress is in `workshop/artifacts/01/progress.md`. If this session stops mid-step: read that file and `git log`, then start a new implementer on brief 01 from the last checkpoint.

**Step 01 done, 2026-12-25:** report 01 (af05e2b9, deck e6d64397, light suite 16 of 17) reviewed in `reviews/01-deck-8-4.md`: fix round 01a (`briefs/01a-fix-8-4.md`, effort high), three fixes. After 01a: review the fix report, then write the GATE MESSAGE below and end the turn.

To resume: read ASSIGNMENT.md, this file, `workshop/log.md` (the 8.4 lines at the end), then `lessons/8-4.md` and `plan/8-4.md` if they exist, and continue at the step named above.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
| 2.2 | aecc460e5d5383ed31a5e8ee85fe8108 |
| 3.1 | fc71d7c28273a4482df585531946a64c |
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 6.6 | 0b10674de0ee21a70fd5026821398223 |
| 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |
| 7.2 | 150d619dead870595509d0059b792b80 |
| 7.3 | dc327a29a4d8611327a7ff659e15eb22 |
| 7.4 | 9acd0f50167c1a662c060628022ab23a |
| 7.5 | e9fea0b8700cb8a59d2344d22d318b84 |
| 7.6 | c0ae62169b880bb80a89c7ba9aa79f77 |
| 8.1 | 7ccd1888dba3ba83c9701b7324a06627 |

## GATE MESSAGE

**Deck 8.4, How fast a solid dissolves: built and accepted by own review. It waits for the teacher's word before the final step.**

- **Branch:** `claude/workshop-unit8-8-4`. The deck commit is 38f392d3; the commit that adds this message comes after it.
- **Deck:** `unit8/slides-8-4.html`, md5 `7bb4fdbbf16f91492cb0210b8accff9c`, 318,172 bytes.
  - 26 slides and 190 frames, in two periods: slides 1 to 13 run 44.25 min, slides 14 to 26 run 46.75 min.
  - 12 checks: the eight slide items `u84-s1` to `s8`, plus the reading items `r1`, `r2`, `r4` and `r10`.
  - Seven animations in 41 stages, every play 1,000 ms or less.
- **Checks passed:**
  - Light suite, matrix off: 16 of 17. The one fail is xcheck on the repo's blueprint, whose 8.4 lines are added in the final step. On a scratch copy with those lines, xcheck passes 117 of 117.
  - Layout: 0 overlaps. Zoom: lowest fill 61%. Chem: 385 of 385. Bench: 708 assertions, geometry included.
  - `build.py --all`: the 24 reference decks are byte-identical.
- **Sheets to look at:**
  - The deck: `workshop/artifacts/01a/deck-contact-light-1.jpg` and `-2.jpg`, and `workshop/artifacts/01/deck-zoomsheet-light-1.jpg` and `-2.jpg`.
  - The bench: `workshop/artifacts/01a/bench-contact-light-1.jpg`.
  - The run sheet: `workshop/artifacts/01/deck-runsheet.pdf`.
  - Reviews: `workshop/reviews/01-deck-8-4.md` and `01a-fix-8-4.md`. Plan: `workshop/plan/8-4.md` revision 2, with judgment calls 1 to 14 in section 6.
- **Judgment calls for the teacher:**
  1. **The hook is the deck's own:** two towels on a line, one folded and one open. The launch is the reading's hot tea against iced tea. Neither repeats an example from 8.1 to 8.3.
  2. **Twelve checks, one more than 8.1 to 8.3:** each of the three ways to speed dissolving has its own check, and slide 16 carries two. The registry says `"checks": 11` because xcheck counts the slides that hold checks.
  3. **The traces come from the page's stated model only,** with time in model units. Stirred traces are solid and unstirred ones dashed throughout. No slide claims a measured time, or that a warm jar finishes first.
  4. **The jar traces use one lump (n = 1),** matching the lesson sheet's numbers. The page's own jar widget uses grains, so its times are about ten times shorter. The curve's shape is the same, and no slide states a jar's time.
  5. **Neutral titles** on slides 6, 9, 16, 17 and 18, so a title never answers its slide's prediction. Each reading title is in the slide's first note.
  6. **A fidelity review of plan revision 1** by an independent reviewer and me (plan section 6, call 14). All its fixes were applied before the build: missing predictions, nine checks shortened, the you-do rows, the drawings' physical sense.
  7. **Review 01 found three defects, all fixed in round 01a:**
     - On slide 3, two captions printed on top of each other.
     - The ice in the iced tea did not float.
     - On slide 19, "225 g per 100 g" was split across lines, and a unit sat apart from its blank.
- **Open items:**
  1. **An audit gap, not fixed because the audits are not to be touched.** The layout audit reported 0 overlaps while two captions sat on top of each other in one `.stack` box on slide 3. Two equal text boxes count as containing each other, so they are never flagged. 8.4's own `chem.js` now has a guard for this deck only. The kit's layout audit needs the fix for every deck.
  2. **The final step, on the teacher's word:**
     - the blueprint lines (plan section 9) and README lines;
     - the dark theme and the zoom matrix, including a check of `--towel` against `--ink`, 3.80 : 1 in the dark theme, with no text on it;
     - `"8.4": "slides-8-4.html"` in `mockups/ui2/units/8/unit.json`;
     - the Slides links in `unit8/index.html` and `lesson-8-4.html`;
     - two older ice phrases in `handoff-8-4.md`, and removing `workshop/artifacts`;
     - FINAL.md.
  3. **The merge waits for the teacher's reply.** Then main is merged into the branch first, keeping every workshop's registry entries exactly once, plus the README, blueprint and log lines, the lesson sheets and the `unit.json` entries. Every registered deck is rebuilt to confirm its md5, and the branch is merged with `--no-ff`. The branch for 8.2 and 8.3 may meet this one in the blueprint matrix; every cell is kept.

### Merged, 2026-12-25 (the teacher's reply: "ACCEPTED, no changes… run the final step and merge without a further gate")

**Deck 8.4 is on main.**
- **Merge commit:** `d3b45073`, from `git merge --no-ff claude/workshop-unit8-8-4` onto `main` at `b2faae0e`. Pushed.
  - Main had not moved since it was merged into the branch at `313f4abd`; it was fetched again just before the merge.
  - No pull request.
- **Deck:** `unit8/slides-8-4.html`, md5 **`87f9c922c64fdba694476e9df2d37bc7`**, 319,108 bytes.
  - It differs from the md5 accepted at the gate (`7bb4fdbb…`) only by step 02's three fixes at laptop and projector size, listed below. Every frame's words are the same.
- **Final suite:** `suite.py 8 4 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23**, with 0 fails.
  - The walk shoots 190 of 190 frames at rest in each theme.
  - The zoom matrix has 12 cells of 224 states per theme, 2,688 states, with 0 fails and 0 gap warnings.
  - Layout finds 0 overlaps. Chem passes 385. xcheck passes 117 of 117.
  - On the merged blueprint, xcheck passes 8.1 107/107, 8.2 111/111 and 8.3 106/106.
  - Small screen, waived by the teacher's rule: none, since every tablet cell passes.
- **What changed at laptop and projector size (step 02):**
  1. **Slide 12, the Units card.** The equation "1 cm² = 10 mm × 10 mm = 100 mm²" can now break after "=" when zoomed. On the slide it is still one line. Before, its "." ran 20 px out of the zoomed card at 1920 × 1080 (gap B).
  2. **The light chips** on slides 11 to 13 (`--area`) and 17 and 18 (`--temp`). Their ground was lightened toward the card only as far as 4.5 : 1 needs: from 4.14 to 4.58, and from 4.39 to 4.52. The dark theme is unchanged.
  3. **Slide 2, the sun's rays in light.** They went from 2.39 to 3.26 : 1 against the panel.
- **Rebuild on the merged main:** `build.py --all` exits 0 and the tree stays clean. 27 decks: the 26 others equal main's `b2faae0e` files (the reference table above, 8.2 `7e523e22…` and 8.3 `27d7f5a5…`), plus 8.4 `87f9c922…`.
- **The Slides links are on:** the Unit 8 page's tile, the lesson page's button, and `"8.4": "slides-8-4.html"` in `mockups/ui2/units/8/unit.json`.
- **Open items:** see FINAL.md.
  - "For the kit's owner" in `handoff-8-4.md`: the layout audit skips two text boxes of equal size on top of each other. 8.4's `chem.js` guard is deck-local.
  - The Unit 8 oxygen red under a white "O" is 4.40 : 1. It is large text, but under 4.5.
  - The iced tea's cubes look dark-filled in the dark theme.
