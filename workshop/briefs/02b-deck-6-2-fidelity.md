# Brief 02b: The fidelity review's findings on deck 6.2 (slides 2, 5, 7, 9 to 12, 15, 16, 18, 24)

Step: 02b (fix round on the final deck) · Kind: fix · Lesson: 6.2 · Effort: high · Time box: items 1 to 7 only, about 1.5 hours plus the final suite run; no refactoring · Implementer: the 02a agent, continued with its context

## Goal
On 2026-12-14 the teacher asked for one more fidelity review of the final deck before it goes to `main`, and for its findings to be fixed. The review read deck `895b03af…` against the 6.2 reading, the 6.1 reading (`mgo`), the blueprint, the lesson sheet, the plan and RULES.md. It found no chemistry error: the 11 checks and 3 Predict-now questions are keyed right, every equation is balanced and matches the reading, and every reaction type and activity-series outcome agrees with the reading. The orchestrator checked each finding in the deck. The seven items below are the ones that stand. Each is a rule break or a wording slip; none changes the lesson.

Done means:
- items 1 to 7 are built and shown in before and after frames;
- the full suite passes in both themes with the matrix (0 fails, overlap 0, xcheck 103 of 103);
- the eight other decks are byte-identical;
- the handoff is updated where a fact changes, and report 02b is written.

## Read first
1. This brief.
2. `workshop/reports/02a-deck-6-2-teacher.md` (your own report; the state you start from) and `workshop/briefs/02a-deck-6-2-teacher.md`.
3. RULES.md 2 (the footer cue never leaks an answer), 6, 7 (no sentence over 14 words anywhere student-facing), 9; `workshop/plan/6-2.md` section 7 (the safety badge "on every frame that shows that reaction") and section 6, revision 4 item 8 (slide 5 meanings).

## Build
1. **Slide 7, the rule frame (f8): the burning magnesium badge stays on screen.**
   - Today f8 keeps the `mgo/form` picture, but the "Burning magnesium" card compacts to its title and hides its badge "Teacher demonstration only: do not stare at the light.". No safety badge shows while the reaction is on screen (plan section 7).
   - Fix: the badge is visible on every frame that shows the `mgo` scene (f5 to f8). Preferred: keep `mgo/form` on f8 and keep the badge visible (for example, the badge stays when the card compacts, or it moves into the scene's band). Fallback, only if that cannot fit without squeezing: f8 cuts back to `hcl/form` with its own "Simulation only." badge, as before 02a.
   - No overlap, no text change, font sizes unchanged. Say which way you chose and why.
2. **Slide 7, the `mgo/form` caption: cut to the register** (RULES 7; plan rule 7 "cut to the register"). The 6.1 reading's line has 17 words.
   - The canvas caption at `form` becomes: "Mg²⁺ and O²⁻ ions, 211 pm apart, make two formula units of MgO." (13 words).
   - The band's "One formula unit stands for a whole crystal." already carries the crystal.
   - The teacher note keeps the reading's full line.
   - Update the `facts.js`/`chem.js` caption check to the cut, with a comment naming the 6.1 reading's `RX.mgo` line as its source. The other three `mgo` captions stay as they are.
3. **Footer cues never leak a prediction's answer** (RULES 2). The cue shows the next frame's label, and today four labels name the outcome while the prediction is open:
   - slide 2: `s02-l4` "cut in" (shown on the predict frame "A walks up to the pair B and C…");
   - slide 12: `s12-p2` "no" and `s12-p3` "yes" (shown on and after "Predict: which question will say yes first?");
   - slide 15: `s15-p2` "C" ("Predict: which element do we balance first?");
   - slide 16: `s16-p2` "Al" (the same question).

   Give these frames neutral labels that name the step, not the outcome. Suggested labels: `answer` for slides 2, 15 and 16, and `questions 1 to 3` and `question 4` for slide 12.

   Then scan all 26 slides with one rule: while a prediction or a check is on screen, before its answer frame, the cue names no outcome. List every label you changed. Update every check that reads these labels (`chem.js`, `zoomchecks.js`, notes).
4. **Slide 24, the CER sample: only fuels of C, H and O** (the blueprint's misconception row: "For a fuel of C, H and O burning completely, the products are CO₂ and H₂O"; slide 11's rule says the same).
   - "For example, a fuel burning completely makes CO₂ and H₂O." becomes "For example, a C, H and O fuel burns completely to CO₂ and H₂O." (14 words; slide 11's rule card already says "C, H and O fuels").
   - It must stay at grade 8 or less (readability). If it does not, use "A fuel of C, H and O burning completely makes CO₂ and H₂O." (13 words, the blueprint's phrase) and say so.
   - Change every copy of the sentence (sample, notes, word bank if present).
5. **Slide 24, the reason for Predict-now answer 1.** "No fuel burns in O₂. It is single replacement." becomes "In thermite, no fuel burns in O₂. It is single replacement.". In the note, "No fuel burns in O₂; it is single replacement (slide 18)." becomes "In thermite, no fuel burns in O₂; it is single replacement (slide 18).".
6. **Slide 5, the "displacement reaction" meaning.** "Unit 3's word. A more reactive element takes the place of a less reactive one" becomes "Unit 3's word: a more reactive element takes a less reactive one's place" (13 words, lower case like the other seven meanings). The slide stays at grade 8 or less.
7. **Notes and the screen-reader description** (not student-facing; text only):
   - a. **Cover notes, scale list:** name the burning magnesium scene too. For example: "Four scenes (burning magnesium on slide 7, chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale…". Use the scales in `docs/handoff-6-2.md`.
   - b. **Scale notes on slides 9, 10 and 18:** "smaller than slide 7's" becomes "smaller than slide 7's hydrogen chloride scene". Slide 7's notes get one scale note for the `mgo` scene (0.79 against hcl's scale).
   - c. **The `s07-sim` `aria-label`:** it names the magnesium scene between the hydrogen chloride scene and the ammonia equation. For example: "…two hydrogen chloride molecules form; then two magnesium atoms and one O₂ molecule regroup into two formula units of MgO; then the ammonia equation."
   - d. **Slide 7 f6 note:** "The tally: Mg 2 | 2, O 2 | 2." becomes "Count the atoms aloud: Mg 2 | 2, O 2 | 2." No tally is drawn on that frame. If slide 7's hcl `form` note says "The tally:" with no tally drawn, change it the same way.
   - e. **Slide 11 f2 note:** "the C–H bonds and the O–O bonds" becomes "the C–H bonds and the O=O bonds". O₂ has a double bond, and the reading writes "O=O" for O₂. Slide 8's "O–O" in H₂O₂ is right and stays.
   - f. **Slide 5 notes, twice:** "particles violet" becomes "particles violet (yellow in the dark theme)". `--e` is `#f6d84a` in the dark theme.

## Not changed (ruled by the orchestrator; do not act on them)
- **The Balance-them mission line on slide 26.** It follows the blueprint ("one skeleton of each type"). The missions page differs, but that page is outside this workshop. The teacher is told.
- **No predict frame before the `mgo` regroup.** The card states the equation first: the rule comes before the drawing. This is the teacher's 6.1 order.
- **Slide 8's "old bottles lose their fizz"** stays. It is a true teacher note.
- **"thermite", "crucible" and "kiln"** stay as the reading names them, each with its drawing.
- **The checkpoint self-check and compare frames at `t:0.025`** stay as they are (6.1's routine). Their timers sit on the think, talk and write frames.

## Verify
- `python3 tools/slides-kit/build.py 6 2`: the md5, size, frame count (195) and stage count (83).
- The bench, if any scene code changed (item 2's caption): the `scratch-check.js` count.
- `suite.py 6 2 --theme both --matrix --out <scratch>/suite02b`:
  - every audit passes in both themes;
  - the matrix has 0 fails per theme;
  - layout overlap is 0 in both themes, with no baseline;
  - xcheck gives 103 of 103;
  - timing holds both periods at 47 min or less.
- `build.py --all`: the eight reference md5s unchanged (brief 02a's list).
- A frame-text diff against 02a's deck (`895b03afa64bf706d6105625e7e90a1d`; keep a copy before you rebuild). The only changes allowed are items 1 to 7. List every changed line, notes included.
- Searches on the new deck, both 0: the ellipsis and the mole and mass search.
- **Artifacts under `workshop/artifacts/02b/`** (JPEG only, each 800 KB or less):
  - before and after frames in both themes: s7f8 (item 1), s7f6 (item 2), s2f3, s12f2, s15f2 and s16f1 with their cues (item 3), the slide 24 sample and answer 1 frames (items 4 and 5), and the slide 5 words frame (item 6);
  - `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `textdiff/`;
  - `progress.md`.

  The contact and zoom sheets are not needed again.
- **Handoff:** update `tools/slides-kit/docs/handoff-6-2.md` only where a fact changes: the cue rule, the `mgo` caption and the slide 7 badge.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/6-2/**`;
  - `unit6/slides-6-2.html` (rebuilt);
  - `tools/slides-kit/docs/handoff-6-2.md`;
  - `workshop/reports/02b-deck-6-2-fidelity.md` (new);
  - `workshop/artifacts/02b/**` (new).
- **No shared changes:** no shared part, audit, `build.py`, `suite.py`, registry or blueprint change. If one seems needed, stop and report.
- **Git:** make no git state changes. The orchestrator commits.
- **Rejected deck:** never read `unit6/old-slides/slides-6-2.html`.
- **Gates and text:** never loosen a gate or truncate text. Change no wording beyond items 1 to 7.
- **Scratch work** goes in `/tmp/claude-0/s/651903785307/scratchpad/impl02b`. Leave no stray processes.

## Report
Write `workshop/reports/02b-deck-6-2-fidelity.md` with `templates/report.md`:
- each item, with its frames and the before and after text;
- the verification;
- `git status --short`;
- deviations;
- open questions.

Stop and report.
