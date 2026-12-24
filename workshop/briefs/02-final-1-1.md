# Brief 02: final step for deck 1.1 (the teacher's remarks, blueprint numbers, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 1.1 · Effort: extra-high · Time box: part A about 1 hour, part B about 3 hours including suite runs · Implementer: in-session (no git)

## Goal

Finish deck 1.1 as accepted at the deck gate (`unit1/slides-1-1.html`, md5 `a9933b963fbcb75008d6b201de9db305`, 329,796 bytes, 26 slides, 173 frames; commit 708da17).

The teacher accepted the deck on 2026-12-24 through the managing session and released this step ("Run it"). Their remarks are folded in here as part A; there is no separate gate.

- **Part A** applies the remarks: R1 to R3 and open items 3 and 4. It then writes the blueprint numbers and runs the cross-check.
  - After part A, stop and report to the orchestrator (a short message is enough). The orchestrator commits a checkpoint and then sends you part B.
- **Part B:** the dark theme, the final suite in both themes with the zoom matrix, the rebuild check, the README and the handoff, then report 02.

Done means:
- every audit passes in both themes;
- xcheck gives 120 of 120 on 1.1 with form `"unit6"`, and `audits/xcheck.js` is byte-identical to base `1b1b50e`;
- the zoom matrix has 0 fails in both themes;
- the 13 other registered decks rebuild byte-identical;
- report 02 is written.

## Read first

1. `workshop/reviews/01-deck-1-1.md` and `workshop/reviews/01a-fix-1-1.md`: every section. The "Judgment calls accepted" and the nits feed the handoff.
2. Your reports: `workshop/reports/01-deck-1-1.md` and `workshop/reports/01a-fix-1-1.md` (measurements, contrast, xcheck lines, the 26-slide table).
3. `workshop/plan/1-1.md` revision 2:
   - section 3: the Unit 1 color code;
   - section 4: the nine animations;
   - section 5, with the "Blueprint alignment after the build" paragraph;
   - sections 6 to 10.
   - Plan section 9 and the plan's verification lines name the form `"unit1"`. R1 below overrules that: there is no `"unit1"` form.
4. RULES.md 3 (sizes, no overlap), 4 (zoom), 5 and 6 (checks, words), 8 (drawing) and 11 (suites); KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
5. Your parts in `tools/slides-kit/parts/lessons/1-1/`.
6. For A6, B4 and B5:
   - `unit1/blueprint.html`: section `l11` (objectives table, file lines 173 to 176; deck line, file line 193), section `matrix` (file lines 373, 374, 375, 380), the "Teach" line (file line 109) and the checkpoint paragraph (file line 401);
   - `tools/slides-kit/README.md`;
   - `tools/slides-kit/docs/handoff-6-6.md`, the model for the 1.1 handoff.
7. `workshop/artifacts/02/xcheck-ref/`, the orchestrator's reference run (`README.txt` says what each file is). xcheck is main's own and the config uses form `"unit6"`:
   - `blueprint-scratch-diff.txt`: the eleven edits of A6, made on a scratch copy;
   - `dry-form-unit6-current-blueprint.txt` and `dry-form-unit6-scratch-blueprint.txt`: the dry runs, today's blueprint and the scratch copy;
   - `xcheck-11-form-unit6-current-blueprint.txt`: 92 of 116. Its PASS and FAIL lines equal `artifacts/01/xcheck/xcheck-v1.log` line for line.
   - `xcheck-11-form-unit6-scratch-blueprint.txt`: 120 of 120.

## Part A: the teacher's remarks

A1. **R1: no `"unit1"` form.** The teacher overruled judgment call 2. Deck 7.1's workshop uses the existing `"unit6"` form with no change to `xcheck.js`, and deck 2.1's workshop inserts lines in `xcheck.js`. In-place edits of the same lines would conflict at merge for no gain.
   - In `tools/slides-kit/registry.json`, the 1.1 entry's `"blueprint"` object: `"form": "unit1"` → `"form": "unit6"`. Change nothing else in the file.
   - Restore `tools/slides-kit/audits/xcheck.js` byte-identical to base: `git show 1b1b50e:tools/slides-kit/audits/xcheck.js > tools/slides-kit/audits/xcheck.js`.
     - `git diff 1b1b50e -- tools/slides-kit/audits/xcheck.js` must be empty.
     - Its md5 must equal that of `git show 1b1b50e:tools/slides-kit/audits/xcheck.js | md5sum`.
   - Before A6 (old blueprint), run `suite.py 1 1 --only walk,xcheck --theme light`.
     - Expect 92 of 116, with PASS and FAIL lines equal to `xcheck-ref/xcheck-11-form-unit6-current-blueprint.txt`. Compare with `diff` on the PASS/FAIL lines.
     - Save the log as `artifacts/02/xcheck-before-blueprint.txt`.
A2. **R2: slide 5 frame 1.** Today the first two targets collapse to bare codes "1.1.1" and "1.1.2" on empty rows, which reads as missing text. The teacher offered two ways out: "Either keep a few words beside each code or do not draw the empty rows; stay within the frame's word budget."
   - The orchestrator measured both. With slide 25's short forms beside the codes, frame 1 counts 47 words. The `.adone` exclusion does not apply, because the targets are in `ul.ican`, not in an `.acc` column. Without the first two rows it counts 34.
   - So: **do not draw the empty rows.**
     - Frame 0 shows "I can", 1.1.1 and 1.1.2, and the notebook line.
     - Frame 1 shows "I can", 1.1.3 and 1.1.4, and the notebook line. Rows `s05-t1` and `s05-t2` are hidden on frame 1, not shrunk.
   - **Fill:** on both frames the two rows and the notebook line stand as one block, so no empty band of more than a third of the body shows. Either center the block vertically in the card, or let the rows grow (text 44 px or more). The block starts at the same place on both frames, so nothing jumps between frames 0 and 1.
   - **Notes:** frame 1's note "The first two shrink to their numbers. Read 1.1.3 and 1.1.4; students copy them." → "The first two are in the notebooks. Read 1.1.3 and 1.1.4; students copy them." Cues, minutes and the other frames are unchanged.
   - Remove the `adone` cls of frame 1 if nothing else uses it.
A3. **R3: answer frames in the side column.** On 11.5, 12.9, 16.11 and 18.6, the wrong options shrink to empty lettered boxes.
   - The orchestrator checked decks 6.5 and 6.6 (6.5's slide 11 frame 7, 6.6's slide 12 frame 6). There the stem steps back on a side-column answer frame, but the wrong options keep their text, dimmed by the shared `.check.done` rule. The teacher's ruling: "If they keep the dimmed option text, do the same here."
   - **Change:** on those four frames, the wrong options keep their text, dimmed by the shared rule. The stem stays stepped back, as in 6.5 and 6.6.
     - Remove the lesson rule `.opt>span.blk:not(.on){display:none}`, its comment, and the frame classes that drive it, if nothing else uses them.
     - Keep `.check>.q.blk:not(.on){display:none}` for the stem.
   - **Answer lines, to stay within 35 words with the option text back** (orchestrator's count, by the readability audit's own filter, in the live deck):

     | Frame | Words now | Options back | With the new line |
     |---|---|---|---|
     | 11.5 | 25 | 38 | 33 |
     | 12.9 | 25 | 38 | 34 |
     | 16.11 | 29 | 40 | 33 |
     | 18.6 | 23 | 39 | 29 |

     The `.ans` lines change exactly so; keep the deck's `&nbsp;` joins between a number and its unit:
     - slide 11: "C. Every variable except the food must stay the same in all jars." → "C. Keep everything except the food the same."
     - slide 12: "B. A later test could always find a case it does not explain." → "B. A later test could still show it wrong."
     - slide 16: "A. The Texas Safety Standards call for 15 minutes of rinsing. The teacher needs to know at once." → "A. The Texas Safety Standards call for 15 minutes of rinsing."
     - slide 18: "C. The flame means flammable. Its precaution: keep it away from heat, sparks and flames." → "C. The flame means flammable."
   - The click feedback (`data-fb`) and the notes stay as they are; each still carries the full reason.
     - Slide 24's reason "A later test could always find a case it does not explain." is not an answer line and stays.
     - If `chem.js`, `facts.js` or `zoomchecks.js` asserts an old line, update that assertion only.
   - Check by eye on full frames: the options fit the side column, nothing overlaps, and the frame is not more than a third empty.
A4. **Open item 3: slide 24's stems.** Decks 2.1 and 7.1, accepted the same day, show the question stem above the answer on the predictions frames.
   - On frames 24.0, 24.1 and 24.2, add the stem as the first line under the "Question N" tag, above the answer option. Use slide 4's own text and the deck's curly quotes:
     - Q1: "“The water is cloudy because bacteria are growing.” Is this an observation?"
     - Q2: "A test turns out as the hypothesis predicted. What does that show?"
     - Q3: "Ethanol is in hand sanitizer. Do you need goggles to pour it?"
   - Orchestrator's count with the stems: 35, 33 and 34. If the audit counts a frame above 35, keep the current form on that frame and say so.
   - **Fill:** center the answer card's content vertically in its card, so no single empty band of more than a third of the body shows.
   - **Notes:** frame 0's note drops "(The stems are said, not shown: the 35-word budget.)". Each "Read question N again" may stay.
A5. **Open item 4: slide 13's row headings.** Level them: each card's content starts at the same top padding, so the headings of a row share one baseline on every frame (0 to 7).
   - The bodies stay under their headings.
   - The text-to-border gaps stay at 16 px or more.
   - The frame-6 shrink stays.
   - Check 13.0, 13.4 and 13.7 on full frames. Slide 15's caption stays as it is (the teacher's word).
A6. **Blueprint numbers** (`unit1/blueprint.html`). Make exactly these eleven edits on eleven lines and nothing else. Keep LF line endings. The objectives' wording stays.
   - a. Section `l11`, objectives table, Slides cell:
     - 1.1.1: "5, 6" → "6 to 8";
     - 1.1.2: "7, 8" → "9 to 11";
     - 1.1.3: "9, 10" → "12, 15";
     - 1.1.4: "11 to 13" → "16 to 18".
   - b. Section `l11`, "Slides and missions", first item:
     - Old: "Deck: 20 slides. Checkpoint 14 to 17, predictions revisited 18, CER exit ticket 19, self-rating 20."
     - New: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
   - c. Section `matrix`, the 1.1 deck cells:
     - C.1(A): "Deck 1.1, slides 5, 6" → "Deck 1.1, slides 6 to 8";
     - C.1(B): "Deck 1.1, slides 7, 8" → "Deck 1.1, slides 9 to 11";
     - C.1(C): "Deck 1.1, slides 11 to 13" → "Deck 1.1, slides 16 to 18";
     - C.1(H): "Deck 1.1, slides 9, 10" → "Deck 1.1, slides 12, 15".
     - C.4(C) "Deck 1.1 notes" is unchanged.
   - d. The "Teach" line: "Teacher deck of 19 to 21 slides." → "Teacher deck of 19 to 21 slides (26 in Lesson 1.1)." (plan call 19, as the Unit 6 blueprint names its rebuilt decks).
   - e. The checkpoint paragraph: "The three predictions from slide 3 are revisited" → "The three predictions from slide 3 (slide 4 in deck 1.1) are revisited".
   - f. Check the result:
     - `git diff --numstat unit1/blueprint.html` shows `11	11`;
     - md5 `d1bd3c1449a6ec64a8fe4f83df0d68c5`, 65,188 bytes;
     - `diff <(git show HEAD:unit1/blueprint.html) unit1/blueprint.html` equals `xcheck-ref/blueprint-scratch-diff.txt` byte for byte.
     - Save `git diff unit1/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
A7. **xcheck after A6.**
   - The 1.1 dry run equals `xcheck-ref/dry-form-unit6-scratch-blueprint.txt`, the blueprint path aside. Save it as `artifacts/02/xcheck-dry-11.txt`.
   - `suite.py 1 1 --only walk,xcheck --theme light`: expect 120 of 120. Save the log as `artifacts/02/xcheck-after-blueprint.txt`.
     - If A2 to A5 changed a "slide N" mention or a footer cue, say which, and update the registry's `mentions` for 1.1 only.
A8. **Part A gate.**
   - Rebuild with `build.py 1 1`, then run `suite.py 1 1 --theme light --out <scratch>/a`: all 17 audits pass.
   - Full frames, light, 1600 × 900 JPEG, under `artifacts/02/frames-a/`: 5.0, 5.1, 11.5, 12.9, 13.0, 13.4, 13.7, 16.11, 18.6, 24.0, 24.1, 24.2.
   - `build.py --all`: the 13 reference md5s match `workshop/status.md`.
   - Write `<scratch>/progress.md`, then **stop and send the orchestrator a short part-A summary**:
     - the deck md5;
     - the suite line;
     - the word counts of the five changed frames and slide 24;
     - `git status --short`.

## Part B: dark theme, final suites, records (after the orchestrator says "part B")

B1. **Dark theme.**
   - Run `suite.py 1 1 --theme dark`. Fix only what fails, and only in lesson parts.
   - Then check by eye on the dark contact and zoom sheets:
     - **`phone` (slide 2):** the phone body, the battery level, "feels warm" and the waves.
     - **`aquarium` (slides 3 and 6):** the tank water tints, the plants, the probe and its readout, the log table, "Fictional classroom data.".
     - **`studies` (slide 9):** the three lanes, the calendar, the notebook, the tanks and jars, the 36 px labels, in both rooms.
     - **`jarTest` (slides 10 to 12):** the jars, the pinch chips in `--iv`, the light readings in `--ink`, the "dependent variable" line in `--dv`, the `=` chips in `--muted`, the dashed control-group chip, the windowsill and sun, the bars.
     - **`lawTheory` (slide 15):** the closed boxes, the `--atomA` and `--atomB` discs with the `--ink` ring, the tally and chips, the caption.
     - **`safetyLab` (slide 16):** the drawn lab, the eight numbered spot markers (fixed real-world colors), "A drawing of a school lab.".
     - **`sds` (slide 17):** the sample sheet, its sections, the banner, "A sample sheet made for this lesson.".
     - **`ghs` (slide 18):** the nine pictograms (fixed red border, black symbol, white diamond), the meanings, "Drawn in code, simplified for the screen.".
     - **`plan` (slide 19):** every stage.
     - The slide 5 legend and word cards, slide 13's tags, the cloze and the bank, the rate slide.
     - The picked-option style: click a wrong option, then the right option, on one check.
   - Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes:
     - the rows of report 01's contrast table;
     - each color-code role on its background: `--accent`, `--e`, `--iv`, `--dv`, `--muted`, and the dashed outline;
     - the chips' text on their fills;
     - the readings;
     - the pictogram reds and the spot markers against the panel;
     - the atom discs with their ring;
     - the picked option's text on its fill, correct and wrong;
     - the dimmed options of A3.
   - The minimums:
     - text: 4.5 : 1;
     - large bold text: 3 : 1;
     - shapes and strokes: 3 : 1 against their background, or an outline that reaches it.
   - The GHS and safety-sign colors stay fixed. If one fails on the dark panel, report its ratios; do not recolor it.
B2. **Final suite:** `suite.py 1 1 --theme both --matrix --out <scratch>/final`.
   - Every audit passes in both themes, and xcheck gives 120 of 120.
   - The zoom matrix has 0 fails in each theme; give the count per theme.
   - Layout overlap is 0 in both themes.
   - The suite runs `chem.js` once, in light. Also run it on its own in dark, as its header says, and give both counts.
   - **Run time:** a both-theme matrix run took 48 minutes on 6.5. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never let a run be cut off and then report its partial log as a pass.
B3. **Rebuild check.** Give the text diff of every frame against the accepted deck `a9933b96…` (rebuild it into scratch from `git show 708da17:` copies of your parts, or compare the walk logs' frame texts). It must show only:
   - slide 5 frame 1 (rows 1.1.1 and 1.1.2 gone) and its note;
   - the four answer lines and the option text of 11.5, 12.9, 16.11 and 18.6;
   - slide 24's three stems and frame 0's note;
   - any dark-theme fix (colors, not words).
   - If `sims.html` changed, re-run the bench: `scratch-check.js` (354 assertions at 01a), and give its count.
B4. **README** (`tools/slides-kit/README.md`). Add 1.1 wherever 6.6 is listed, in unit order (1.1 before 4.1 in every list and table):
   - the opening deck list and the handoff sentence (`docs/handoff-1-1.md` for 1.1);
   - the `gen_scratch.py` row;
   - a docs table row for `docs/handoff-1-1.md`: deck facts, timers, animations and stages, the Unit 1 color code, the aquarium, the studies lanes, the jar test, the law-and-theory model, the lab, the SDS and the pictograms, captions, limitations, blueprint form;
   - the build example: `python3 build.py 1 1                                   # 1.1 -> unit1/slides-1-1.html`;
   - the markers paragraph: "Lesson 1.1 (built, `unit1/slides-1-1.html`): `01-head-11`, `02-runtime`, `02b-shared`, `sims-11`, `slides-11`, and the CSS marker `css-11` (it has a `css.css`)." (as the registry entry gives them);
   - the xcheck section: a dry-run example for 1.1 with `"lesson": "1.1"`, `"blueprint": "../../unit1/blueprint.html"`, `"section": "l11"`, `"next": "l12"`, `"form": "unit6"`, `"teks_rows": {"C.1(A)": ["1.1.1"], "C.1(B)": ["1.1.2"], "C.1(H)": ["1.1.3"], "C.1(C)": ["1.1.4"]}` and the four objectives. Its comment says that the Unit 1 blueprint reads with the `"unit6"` form ("Checkpoint" singular).
   - Any other table or list that names 6.6's lesson files gets 1.1's where 1.1 has the same file.
   - Keep every other line as it is. Other workshops add lines at the same places; that is resolved at the merge.
B5. **Handoff** `tools/slides-kit/docs/handoff-1-1.md`, in the structure of `handoff-6-6.md` and about its length. The 1.2 to 1.6 workshops start from this file. It is where they read the Unit 1 color code, so give that section in full.
   - **Deck facts:**
     - 26 slides and 173 frames (or the final count);
     - 11 checks on slides 6 to 12 and 15 to 18, letters B, C, A, B, A, C, B, C, A, B, C (check them in the deck);
     - 3 Predict-now questions on slide 4 (B, A, C), revisited on slide 24;
     - periods 1 to 13 and 14 to 26, with the minutes from `budget.json` (45.5 and 46.5);
     - checkpoints 20 to 23, exit ticket 24, self-rating 25;
     - the build and suite commands and the markers;
     - the rejected deck `unit1/old-slides/slides-1-1.html`, never read, and its README.
   - **Timers:** read them from the deck.
   - **The nine animations** (`phone`, `aquarium`, `studies`, `jarTest`, `lawTheory`, `safetyLab`, `sds`, `ghs`, `plan`):
     - stages and slides (36 stages);
     - the bench (`gen_scratch.py`, `scratch-check.js` and its count);
     - the motion numbers of report 01;
     - the opening-at-rest rule and reduced motion;
     - the studies lanes of 01a (all lanes from `desc`, both rooms) and the law-and-theory stages (`law` closed boxes, `inside`, `theory`).
   - **The Unit 1 color code in full** (plan section 3, as built):
     - each role, its token, its word, its legend on slide 5;
     - the values-are-`--ink` rule;
     - the light and dark hexes and the ratios of B1;
     - the fixed real-world colors of the GHS pictograms and the safety signs;
     - the lesson tokens.
   - **Captions** and why there are no status badges in 1.1.
   - **Checks and words:**
     - the answer letters, varied on the teacher's word;
     - the picked-option style;
     - the 35-word gate, the readability cuts of report 01, and the answer-line cuts of A3 (the full reasons stay in the click feedback and the notes);
     - the side-column answer frames as decks 6.5 and 6.6 draw them (stem steps back, wrong options dimmed with their text);
     - slide 24's stems;
     - slide 25's short forms of the targets (kept on the teacher's word).
   - **Known limitations,** as decided in reviews 01 and 01a:
     - slide 24's answer-only frames are superseded by the stems;
     - the probe position on the jar test is accepted;
     - slide 15's caption stands on `law` with closed boxes (the teacher's word);
     - anything B1 adds.
   - **Kit notes, no kit change** (open item 5, on the teacher's word):
     - the shared zoom runtime re-flows a card that shows only its heading to the heading's width; 1.1 works around it in lesson CSS (`.zflow .lstep .lh{min-width:420px}`, 01a);
     - the registry's `extras_cfg` names deck ids, so the bench's extras audit runs by hand on the scratch deck.
   - **The blueprint form:**
     - the Unit 1 blueprint is read with the existing `"unit6"` form ("Checkpoint" singular); there is no `"unit1"` form (R1);
     - the eleven edits of A6;
     - `next` is `"l12"`;
     - the 1.2 workshop adds its own registry entry with the same form.
   - **For the next work:**
     - slide 26's "Next" line;
     - the misconceptions each later Unit 1 deck picks up;
     - the color code legend that 1.2 to 1.6 reuse;
     - the hook pattern (an everyday model, no chemistry).

## Verify (report 02)

- **Full frames** at 1600 × 900 JPEG under `artifacts/02/frames/`, in the dark theme:
  - the last frames of slides 2, 3, 6, 9, 13 and 19;
  - slide 10's control-group frame; slide 12's results frame; slide 15's `theory` frame;
  - slides 16, 17 and 18 at their check frames;
  - one check with a picked wrong option, and one with the right option.
  - Part A's light frames (A8) are in `artifacts/02/frames-a/`.
- **Sheets and logs:**
  - the final contact and zoom sheets in both themes, under `artifacts/02/sheets/`;
  - the matrix summary, every audit's log and JSON, and `suite-run.txt`;
  - JPEG only, each 800 KB or less; no PNG and no per-press folders.
- **In the report, with the verdict lines:**
  - the suite's `==` summary line and each audit's line per theme;
  - the zoom matrix per theme;
  - the contrast table (B1);
  - the md5 and size of `unit1/slides-1-1.html` and of `unit1/blueprint.html`;
  - the md5s of `audits/xcheck.js` here and at `1b1b50e`;
  - the 13 reference md5s from `build.py --all`;
  - xcheck before and after the blueprint (A1, A7);
  - `grep -c "…" unit1/slides-1-1.html`, which must be 0;
  - `git status --short`. It should show only these, plus the orchestrator's uncommitted record files (`workshop/briefs/02-final-1-1.md`, `workshop/artifacts/02/xcheck-ref/`, `status.md`, `log.md`) if any:
    - `unit1/slides-1-1.html`;
    - `unit1/blueprint.html`;
    - `tools/slides-kit/registry.json` (the 1.1 entry: the form, and `mentions` only if A7 needed it);
    - `tools/slides-kit/audits/xcheck.js` (back to base: shows as modified against HEAD, with no diff against `1b1b50e`);
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-1-1.md` (new);
    - files in `tools/slides-kit/parts/lessons/1-1/`;
    - `workshop/reports/02-final-1-1.md` (new);
    - `workshop/artifacts/02/` (new, beside `xcheck-ref/`).

## Judgment calls (the orchestrator's, reported to the teacher)

1. **R2:** frame 1 does not draw the first two rows. Slide 25's short forms beside the codes would take frame 1 to 47 words: the targets list is not an accumulating column, so the readability audit counts its done rows.
2. **R3's answer lines:** shortened on the four frames to keep 35 words with the dimmed options back. The full reasons stay in the click feedback and the notes, as 6.6's step-02 answer line did ("the full sentence stays in the click feedback and the notes").
3. **Blueprint sentences d and e:** they name deck 1.1 in the Unit 6 list form (plan call 19).

## Constraints

- **Files you may change:** only those in the `git status` list above.
- **Kit:**
  - no shared part, other audit, `build.py` or `suite.py` change;
  - `registry.json` only in the 1.1 entry;
  - `xcheck.js` only back to base.
  - If something else seems needed, stop and report.
- **Blueprint:** numbers only, the eleven edits of A6.
- **Unit 1 page:** `unit1/index.html` stays as it is. The orchestrator switches the 1.1 Slides link on at the merge.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **In-session step:**
  - no git state changes at all (the orchestrator commits); read-only `git show` and `git diff` are fine;
  - never open `unit1/old-slides/slides-1-1.html`, any of `unit1/slides-1-2.html` to `slides-1-6.html`, or any deck in `unit4/old-slides/`, `unit5/old-slides/` or `unit6/old-slides/` (their READMEs are fine);
  - do not run `playwright install`;
  - no model names in any file;
  - do not edit `briefs/`, `reviews/`, `plan/`, `lessons/`, `status.md`, `log.md`, `FINAL.md` or `artifacts/02/xcheck-ref/`.
- **Scratch:** `<scratch>` is `/tmp/claude-0/s/332394009065/scratchpad/impl02`. Keep `progress.md` there: the items done, the md5s, and what runs next. Leave no stray processes, and no files outside the repo and your scratch folder.

## Report

Write `workshop/reports/02-final-1-1.md` from `workshop/templates/report.md`. It must give:
- each item A1 to A8 and B1 to B5, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations, with reasons;
- open questions.

Then stop.
