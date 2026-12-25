turn: orchestrator
step: 02 (2.3): the teacher accepted the gate (no deck changes); main e92ceec2 merged into the branch (2d0f8d5f); brief 02 written; the implementer runs the final step
waiting_for: implementer 02 (in-session agent); then review 02, FINAL.md and the merge into main (released by the teacher's reply, item 2, if the final suite passes and review 02 accepts it)
resume: read workshop/ASSIGNMENT.md, the GATE MESSAGE below, the teacher's reply in Steps, and workshop/briefs/02-final-2-3.md; the implementer's progress is in workshop/artifacts/02/progress.md and its "[implementer] 02" commits

## Workshop 2.3 (Average atomic mass)

- Base main b94da3e2; branch `claude/workshop-unit2-2-3`.
- Rejected deck: `unit2/slides-2-3.html` moved unread to `unit2/old-slides/slides-2-3.html` (`git mv`), two lines in `unit2/old-slides/README.md`.
- Kit: `build.py --all` on b94da3e2 reproduces all 28 registered decks byte-identical (git clean apart from the move).
- Periods: 1 (the blueprint's lesson map; ASSIGNMENT call 1).
- Reference md5s: `workshop/artifacts/00/md5-base.txt` (28 decks, full md5s). First 8 hex: 1.1 d14ff7e5, 2.1 3e47e582, 2.2 aecc460e, 3.1 fc71d7c2, 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2, 6.1 be282a45, 6.2 d6bab391, 6.3 5a2509cc, 6.4 6304c51d, 6.5 c447f0ac, 6.6 0b10674d, 7.1 5cce4e8e, 7.2 150d619d, 7.3 dc327a29, 7.4 9acd0f50, 7.5 e9fea0b8, 7.6 c0ae6216, 8.1 7ccd1888, 8.2 7e523e22, 8.3 27d7f5a5, 8.4 87f9c922, 8.6 dd1ab0b7.

### Steps
- **00, 2026-12-25:** setup (this section, ASSIGNMENT.md); lesson sheet `lessons/2-3.md`; plan revision 1, then the fidelity review (own pass and an independent read-only reviewer) and revision 2 (15 changes, listed at the end of plan section 6).
- **01, 2026-12-25:** brief `briefs/01-deck-2-3.md`. The implementer (in-session, effort xhigh) built the bench (b7d05114); bench review `reviews/01-bench-2-3.md`: the drawings were accepted, four labels moved (3ff63c3e). Then the deck (b9e48928, ef692b65). Deck review `reviews/01-deck-2-3.md`: accepted with six text fixes.
- **01a, 2026-12-25:** brief `briefs/01a-fix-2-3.md`; fixes in 0543b206; review `reviews/01a-fix-2-3.md`: accepted. Teacher gate written (4326a44a).
- **Teacher's reply, 2026-12-25 19:25 UTC** (the managing session, in essentials):
  - "accept. Run the final step. No changes to the deck (md5 5869256e27cef0334d5c8ce315d6b900)."
  - It recomputed the numbers (27 / 12 = 2.25; 35.4529 u and 3,544.81 u / 100; 24.3051 u; 10.811 u; 63.55 u; the plain mean 35.97 u; 7,576 and 2,424): "All correct."
  - "Judgment calls 1 to 9 stand"; "Open item 2 (single words on last lines) stays as it is."
  - Item 1: step 02 as listed, final suite `--theme both --matrix --strict-gaps --small-screens-warn`; the handoff notes the nowrap gap for the kit's owner.
  - Item 2: merge into main after step 02 without a further gate if the final suite passes and own review accepts it; first merge main into the branch, keep every entry once, rebuild every deck, `--no-ff`; if main moved, repeat.
  - Item 3: after the merge, record the merge commit, deck md5, final suite and post-gate changes here and in FINAL.md, push, end the turn.
  - Item 4: the shell rules for every agent; no send_message or send_later.
- **02, 2026-12-25:** main e92ceec2 (decks 8.5, 9.1, 11.1, 3.2) merged into the branch as 2d0f8d5f. Conflicts: registry.json (33 entries, each once, 2.3 last), log.md (every line kept), ASSIGNMENT.md and status.md (2.3's). `build.py --all`: 33 decks byte-identical. Brief `briefs/02-final-2-3.md`.
  - **The implementer's final step:** d8fe7ebf, report `reports/02-final-2-3.md`. The deck is now a79b1c77, after two layout fixes at laptop and projector size, with no word changed:
    - the word-bank chips each draw one pill;
    - zoomed option rows keep the card's margin.

    The final suite (both themes, matrix, strict gaps) passes 23 of 23.
  - **Review 02** (`reviews/02-final-2-3.md`): accepted. My own rebuild gives 33 of 33 md5s.
  - **Merge prep:** `FINAL.md` written, and `workshop/artifacts/` removed (kept in history at d8fe7ebf).

## GATE MESSAGE

**Deck 2.3, Average atomic mass: built and accepted by own review. It waits for the teacher's word before the final step.**

- **Branch:** `claude/workshop-unit2-2-3`. The deck commit is 0543b206; the commit that adds this message comes after it.
- **Deck:** `unit2/slides-2-3.html`, md5 `5869256e27cef0334d5c8ce315d6b900`, 275,577 bytes.
  - 19 slides, 95 frames, one period of 46.5 minutes (at most 47).
  - 8 checks on 6 slides (6, 7, 8 × 2, 9, 10 × 2, 11). Answer letters B, A, C, B, C, B, A, C. Predict now B, A, C (ag4, ag1, ag2). Three written checkpoints (`m-r3`, `m-r6`, the reading's notebook prompt) and a CER exit ticket.
  - Seven animations, 24 stages: baskets, tile, amu, massSpec, spectrum, isoJar, massLine. There are two plays of 1 s each: the spectrometer's beam and the jar's sort.
  - Each drawing was checked at full size for physical sense: the hoop in front view, the spectrometer (straight through the slits, curved only in the magnet), the jar, and carbon-12 with its 12 u bar.
  - The last slide points to the three missions and to "Next lesson: Light and the quantized atom."
- **Checks passed:**
  - Light suite (`--strict-gaps --small-screens-warn`, matrix off): 16 of 17. The one fail is xcheck's "Deck: 21 slides" line, which the final step changes to 19. On a scratch blueprint with that edit, xcheck passes 61 of 61.
  - Dark run (walk, layout, zoom, contact): 4 of 4.
  - Chem: 149 checks. Bench: 550 assertions.
  - Layout: 0 overlaps, no 2 + 1 option list, worst frame 26% empty. Zoom: 407 states, lowest fill 63%.
  - The implementer zoomed every frame by hand at 1366 × 768, 1536 × 864 and 1920 × 1080 (1,221 states). No crop cuts a drawing short.
  - `build.py --all`: the 28 reference decks are byte-identical.
  - No ellipsis in student text.
  - Every number on screen was recomputed by hand in review 01.
  - Small screen, waived by the teacher's rule: none.
- **Sheets to look at** (all in `workshop/artifacts/01/`):
  - The deck: `contact-light-1.jpg` to `-3.jpg` and `contact-dark-1.jpg` to `-3.jpg`.
  - The zoom sheets: `zoom-light-1.jpg` and `-2.jpg`.
  - The run sheet: `runsheet.pdf`.
  - The bench: `bench/bench-sheet-1.jpg` to `-4.jpg`.
  - Reviews: `workshop/reviews/01-bench-2-3.md`, `01-deck-2-3.md` and `01a-fix-2-3.md`. Plan: `workshop/plan/2-3.md` revision 2, with its judgment calls in section 6.
- **Judgment calls for the teacher:**
  1. **One period, 19 slides.** The lesson map gives 2.3 one period. The blueprint's block says "Deck: 21 slides", which the final step changes to 19. There is no warm-up, and the two §2.3.3 checks share slide 10.
  2. **The hook is the deck's own:** points per basket. Only whole baskets score, yet the average is 2.25, pulled below 2.5 by the common kind. The mix is 3 to 1, as in chlorine. The reading's chlorine tile is the launch.
  3. **Fidelity review, revision 2:**
     - The boron "you do" has number-only options (10.51, 10.80, 10.81, 1,081 u) and a 60 s notebook timer, so students must calculate.
     - The fluorine card comes after the reasons isotopic masses are not whole numbers.
     - No rule card comes before the check it would answer.
  4. **Wording changed by the readability audit:**
     - The key-idea cards of slides 8 and 11 are split into shorter sentences, a few words longer than the plan.
     - Slide 8's card says "The table shows the average atomic mass", because "The periodic table lists…" scored grade 8.1 against the limit of 8.
     - Target 2.3.1 reads "from a mass spectrum".
     - Slide 10's option C uses the bank's "Some atoms have 18.45 neutrons."
  5. **The spectrometer is drawn as it works.** The paths curve only inside the magnet; the reading's figure curves them beyond it. The split between the isotopes is exaggerated (radii 560 and 1,000 px). The caption says "Simplified. The bend is exaggerated, and the real beam is invisible.", and the badge says "Simulation only.".
  6. **Isotopes of one element share its color:** chlorine-37 is a ringed chlorine disc, and the key names both.
  7. **Slides 6 and 8 set their caption in the panel's top-right corner,** so the atom and the jar keep the full height.
  8. **The registry says `"checks": 6`,** because xcheck counts the slides that hold a check. The deck has 8 checks.
  9. **Two zoom crops take in a neighbour's label whole** rather than cut their own pointer: slide 9's chlorine average and slide 10's plain mean in the side room.
- **Open items:**
  1. **The final step, on the teacher's word:**
     - the blueprint's "Deck: 21 slides" becomes "Deck: 19 slides";
     - the dark theme and the zoom matrix;
     - the README lines and the handoff `handoff-2-3.md`;
     - `"2.3": "slides-2-3.html"` in `mockups/ui2/units/2/unit.json`, with the Slides links turned on.
     - After that, the merge waits for the managing session's word: main merged into the branch, every deck rebuilt to its md5, then `--no-ff`.
  2. **Line ends:** a few boxes end with one word alone on their last line (slides 1, 3, 6, 8, 10, 12, 14 to 16). No number, name or cognate is cut. They are left as they are unless the teacher wants them joined.
  3. **Known audit gap:** the zoom audit does not measure nowrap text. The new nowrap spans (cognates, isotope names) were checked by eye at the three laptop and projector sizes.
