turn: teacher
step: done (1.2): merged into main as 0fa8047a (--no-ff of branch 81a3e21d on main 2f70c32d); deck 1.2 md5 e69b9be6da326c4ef9872b6dcf2404a2; final suite 23 of 23 in both themes with the matrix and the strict flags (step 02a); 35 decks rebuilt byte-identical on the merged tree; changed after the gate: the CSS comment (02), the zoom part boxes of slides 15, 16, 19 (02a, no word or pixel at rest), the blueprint numbers, the Slides links and unit.json, the README lines, the handoff, FINAL.md
waiting_for: nothing; the workshop is finished (see workshop/FINAL.md)

## Handoff to a new orchestrator session

**Current, 2026-12-25, step 00 setup:** workshop unit 1, lesson 1.2 Matter and its properties (in-session, lean; base `main` 7c0505a; branch `claude/workshop-unit1-1-2`). Run on the teacher's behalf by the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` (its replies are the teacher's word). At every gate the message goes below under "GATE MESSAGE", then commit, push, end the turn (no send_message, no send_later). ASSIGNMENT.md written (notes 1 to 7, calls 1 to 5); nothing under `workshop/` deleted; the 27 registered decks rebuild byte-identical with `build.py --out`. The rejected `unit1/slides-1-2.html` (md5 d1bdce1f…, never opened) moved to `unit1/old-slides/`.

**Update, step 01 started:** plan revision 2 (`workshop/plan/1-2.md`, after review `workshop/reviews/00-plan-1-2.md`) and brief `workshop/briefs/01-deck-1-2.md` are on the branch. The implementer works in three phases and pushes a checkpoint after each (`workshop/artifacts/01/progress.md`). If this session stops, a new orchestrator reads the branch, `progress.md` and the brief, and starts a new implementer on the brief from its last checkpoint.

**Update, step 01a started:** step 01 built the deck (afdac12c; `unit1/slides-1-2.html` md5 dcbf2aecbc295d3d78de5816846acfac; suite 22 of 23, xcheck only on the old blueprint lines). Review `workshop/reviews/01-deck-1-2.md` found seven items: a box spill on 13.8, a repeated check on slides 11 and 12, no water in dish B's boxes, slide 2's footer, slide 4's Q3 lengths, a one-word line on slide 26 and slide 14's bank. Plan revision 3 fixes the plan's own two (slide 12's check, slide 4's Q3) and slide 2's footer. Fix brief `workshop/briefs/01a-fix-1-2.md`; progress in `workshop/artifacts/01a/progress.md`. After 01a: review 01a, then the GATE MESSAGE below.

**Update, step 01b started:** step 01a fixed the seven items (d0537381; deck md5 e9ac2d9967868865b2498aede20dc71f; suite 22 of 23, xcheck only on the old blueprint lines). Review `workshop/reviews/01a-fix-1-2.md` accepted all seven and found, in the zoomed states, a chip alone on the last row of four word banks (13.9, 14.1 to 14.4, 21.3 to 21.5, 23.3 to 23.5) and slide 25's zoomed row 1.2.3 broken one word per line; the cover's zoomed controls (every deck) are left for the teacher. Fix brief `workshop/briefs/01b-fix-1-2.md` (the slide at rest unchanged); progress in `workshop/artifacts/01b/progress.md`. After 01b: review 01b, then the GATE MESSAGE below.

**Update, gate:** step 01b fixed the zoomed banks and rows (6a59b26f; deck md5 246e4ac5673ff6e13181698c3f071418; suite 22 of 23, xcheck only on the old blueprint lines; every frame at rest pixel-identical to 01a). Review `workshop/reviews/01b-fix-1-2.md` accepted it. The GATE MESSAGE is below; the turn is the teacher's. On the reply: write brief 02 (the final step, as the gate message's open item 1 lists it), and merge only when the reply says so.

**Update, step 02 started:** the managing session replied at 23:26 UTC: "go. Run the final step. No changes to the deck beyond the stale CSS comment of open item 1." Judgment calls 1 to 9 stand. The handoff says the rust box is not a formula. Open items 2 and 3 go into handoff-1-2.md for the kit's owner, with no change to the kit, `parts/shared` or deck 1.1. The final suite runs with `--theme both --matrix --strict-gaps --small-screens-warn`. The merge into main needs no further gate if the final suite passes and review 02 accepts it: fetch main, merge it into the branch, rebuild every deck, then `--no-ff`. Main 233f5eac was merged into the branch first (35fef010: registry 34 entries, each once; every log line kept; 34 decks byte-identical). Brief `workshop/briefs/02-final-1-2.md`; references in `workshop/artifacts/02/ref/`; progress in `workshop/artifacts/02/progress.md`. If this session stops, a new orchestrator starts an implementer on brief 02 from that progress file.

**Update, step 02a:** step 02 ended at 19e0734b (deck 7a25f0d10558a0a11cfa0a82c3cc5f5e, the CSS comment only; blueprint 1418df55; links and unit.json; final suite 23 of 23 in both themes with the matrix, 0 fails and 0 warnings in every cell; handoff and README). Review 02 (`workshop/reviews/02-final-1-2.md`) checked every number itself and accepts items 0 to 9. It also swept every clipped zoom state with a new probe: 19 states on slides 15, 16 and 19 cut a drawn object at the clip's edge (leader lines, the tilted beaker, the dish, the tripod, the second flask, the plan's arrows), at every screen size. That is the teacher's rule 5, and under the teacher's item 1 a laptop or projector finding is fixed and recorded in FINAL.md, so fix round 02a runs before the merge: zoom boxes only, the 193 frames at rest unchanged, bench assertions, the final suite again. Brief `workshop/briefs/02a-fix-1-2.md`; references in `workshop/artifacts/02a/ref/`; progress in `workshop/artifacts/02a/progress.md`. If this session stops, a new orchestrator starts an implementer on brief 02a from that progress file.

**Update, merge:** step 02a ended at 3251b28d (deck e69b9be6da326c4ef9872b6dcf2404a2; zoom unit boxes only; final suite 23 of 23 in both themes with the matrix). Review 02a (`workshop/reviews/02a-fix-1-2.md`) accepts it. Main moved to 2f70c32d (deck 3.3 and deck 8.1's title fix; the kit's audits unchanged). Next: `workshop/FINAL.md`, the merge-prep commit that removes `workshop/artifacts`, merge main into the branch, rebuild every deck, merge `--no-ff` into main, push, then record the merge commit here and in FINAL.md. If this session stops before the merge, a new orchestrator repeats from the fetch of main.

**Update, merged:** merge prep 44fd2f75 (FINAL.md; `workshop/artifacts` removed, kept in history at da3e482c). Main 2f70c32d merged into the branch as 81a3e21d (registry 35 entries once each; kit README and log.md keep both sides' lines; the branch's ASSIGNMENT, status and FINAL). All 35 registered decks rebuild byte-identical. Main had not moved: `git merge --no-ff` into main gave 0fa8047a, pushed. The workshop is finished.

To resume: read ASSIGNMENT.md, this file, `workshop/log.md` (the 1.2 lines at the end), then `lessons/1-2.md` and `plan/1-2.md` if they exist, and continue at the step named above.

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
| 8.2 | 7e523e22767aa6b6101fd5a4452e458a |
| 8.3 | 27d7f5a58bda9ee656e469aee07c72a5 |
| 8.4 | 87f9c922c64fdba694476e9df2d37bc7 |

## GATE MESSAGE

**Gate, lesson 1.2, 2026-12-25.** I built deck 1.2 and my review accepts it. Your turn: reply with go, or with changes. The final step and the merge wait for your reply.

**Branch and deck**
- Branch `claude/workshop-unit1-1-2`, from `main` 7c0505a. The deck's last commit is 6a59b26f (parts and deck in 3dde454b). This message is in the branch head.
- `unit1/slides-1-2.html`: md5 **246e4ac5673ff6e13181698c3f071418**, 336406 bytes.
- 26 slides, 193 frames, 11 graded checks, 3 Predict-now questions. Two periods: 46.5 and 46 min.
- Suite (`suite.py 1 2 --strict-gaps --small-screens-warn`, both themes): 22 of 23 pass.
  - The one fail is xcheck, on the blueprint's old 19-slide lines for 1.2 (18 lines). Against the plan's lines on a scratch blueprint, xcheck passes 100 of 100. The final step replaces the blueprint lines.
  - No small-screen warning came up, so no waiver was used.
- The 27 reference decks rebuild byte-identical (table above).
- Rounds: step 01 built the deck; 01a made seven fixes; 01b fixed the zoomed word banks and the zoomed rows. I checked each round myself: reshot and diffed all 193 frames, rebuilt all 28 decks, and opened every sheet.

**What to look at**
- The deck at rest: `workshop/artifacts/01a/deck/contact-light-1.jpg`, `contact-light-2.jpg`, `contact-dark-1.jpg` and `contact-dark-2.jpg`. 01b left every frame at rest pixel-identical, so these show the final deck.
- Zoomed: `workshop/artifacts/01b/deck/zoomsheet-light-1.jpg`, `-2`, `zoomsheet-dark-1.jpg` and `-2`, plus 11 full-size shots in `workshop/artifacts/01b/zoom/`.
- Drawings: `workshop/artifacts/01/bench-contact-light.jpg` (every animation and apparatus, from step 01) and `workshop/artifacts/01a/bench/bench-dishB-light.jpg` (dish B redrawn with water in 01a).
- Run sheet: `workshop/artifacts/01/runsheet.pdf`, from step 01. Slide 12's check changed after it; the minutes did not.
- Plan revision 3: `workshop/plan/1-2.md` (section 6 lists all 21 judgment calls). Lesson sheet: `workshop/lessons/1-2.md`.
- Reviews: `workshop/reviews/00-plan-1-2.md`, `01-deck-1-2.md`, `01a-fix-1-2.md` and `01b-fix-1-2.md`.

**Judgment calls to confirm or change**
1. 26 slides in 1.1's shape. The blueprint's 19 come from the old deck; the final step changes those numbers.
2. The 3D particle boxes are drawn in one fixed view with one layer of atoms, and they do not turn. Counts are cut from the plan's so that hydrogen, the smallest atom, is still drawn at the 60 px floor:
   - copper 6 atoms (plan 12);
   - water 5 particles (plan 7);
   - table salt 6 atoms;
   - salt water 4 water particles, 1 sodium and 1 chlorine, so slide 18 says "only 6 particles";
   - dish B: 2 iron atoms, 2 oxygen pairs and 1 water particle.
3. **Rust is drawn 2 iron to 4 oxygen.** Real rust is near 2 to 3 and holds water. 1.2 teaches no formula (that is Unit 6). A 2-to-3 box would need 4 iron atoms and 3 pairs, which do not fit at a readable size. The water particle in dish B joins nothing.
4. Atom colors are the reading's, the same in both themes. Sodium and chlorine are called "particles", never ions.
5. The legend keeps 1.1's four entries and adds mass and atom, six in all. The word slide has twelve cards (1.1 had eight).
6. Eleven checks, one per concept slide: five from the slide bank, five from the reading, and one written for slide 12, so no check repeats. Answer letters: A 4, B 3, C 4, never the same letter twice in a row.
7. Three checkpoints, none on 1.2.3. Slide 19's you-do is 1.2.3's written step.
8. Bank items are cut to 35 words a frame and 14 words a sentence, meaning unchanged; the full lines are in the notes. On answer frames the stem steps back, as in 1.1.
9. The blueprint's `package` and `assess` lines gain words ("Lessons 1.1 and 1.2", "decks 1.1 and 1.2"), as 1.1's edit of the same lines did.

**Open items**
1. **The final step, after your reply:**
   - The blueprint's 1.2 lines, so xcheck passes 23 of 23.
   - The README, `docs/handoff-1-2.md`, and `"1.2": "slides-1-2.html"` in `mockups/ui2/units/1/unit.json`.
   - The Slides links on `unit1/index.html` and `unit1/lesson-1-2.html`.
   - A stale comment in the lesson CSS. Fixing it changes the deck's md5 but no pixel.
   - The full suite, matrix included.
   - Then the merge as your note 7 says, only on your word.
2. **Zoomed views not fixed, because they are shared with other decks or copied from 1.1:**
   - The cover's controls in every deck: "one step / back", "full / screen".
   - The Think/Talk/Write rail on slides 20 to 23 breaks "Self- / check". Deck 1.1 does the same.
   - My zoom probe finds 56 such flaws in the merged deck 1.1: lone chips and one-word lines.
   - Say if you want a kit fix or a 1.1 fix.
3. **A kit question** (report 01, question 7): a check standing alone in a side column is set to 48 px by the shared lone-card rule, and 1.2 sets it back to 40 px itself. A kit change would remove that override from every lesson.
