# Report 02b: the fidelity review's findings on deck 6.2

Step: 02b · Lesson: 6.2 · Commit: none; the orchestrator commits. This is the working tree on `workshop/unit6-6-2` at HEAD 4b9d551 (02a committed as 0be2a32; then the orchestrator's commits).

## Done

All seven items are done. Item 1 also answers the review's F1 and F2. The deck before this step is 02a's, `895b03afa64bf706d6105625e7e90a1d`; a copy was kept before the rebuild.

Files changed, all inside the brief's Constraints:
- `tools/slides-kit/parts/lessons/6-2/`:
  - `css.css` (item 1);
  - `sims.html` and `facts.js` (item 2);
  - `gen_slides.py` (items 3 to 7);
  - `chem.js` (the checks of items 1 to 6);
  - the generated `slides.html`;
- `unit6/slides-6-2.html` (rebuilt);
- `tools/slides-kit/docs/handoff-6-2.md` (the cue rule, the `mgo` caption, the slide 7 badge).

Not changed: no shared part, audit, `build.py`, `suite.py`, registry, blueprint, README or `unit6/index.html`. `zoomchecks.js`, `scratch-check.js` and `gen_scratch.py` needed no change, and `scratch.html` regenerates byte-identical. I did not open the rejected deck.

Before and after frames are in `artifacts/02b/frames/`, 1600 × 900 JPEGs, `before-<theme>-s<N>f<F>.jpg` (02a's deck) and `after-<theme>-s<N>f<F>.jpg`, in both themes. They are reached by a jump with reduced motion, the way step 02's `frames.js` renders them; the footer cue is in each shot. Slide 7 f5 to f8 at the walk's conditions are in `artifacts/02b/walk-s7/` (item 1).

### 1. Slide 7: the burning magnesium badge on every `mgo` frame (f5 to f8): done, the preferred way

**Why the two 02a records differ (F2).** I probed slide 7's side column in both themes, sampling at 100 ms, 500 ms, 1.1 s, 2.5 s and 5 s after each frame:

| How the frame is reached | f5 | f6 | f7 | f8 |
|---|---|---|---|---|
| PageDown, motion on, 1920 × 1080 after F5 (the walk and its contact sheet) | card whole, badge | card whole, badge | **card compacted, no badge** | card compacted, no badge |
| `Deck.go` jump, reduced motion, 1600 × 900 (step 02's `frames.js`) | whole, badge | whole, badge | **whole, badge** | compacted, no badge |
| `Deck.go` jump, motion on, 1920 × 1080 | whole, badge | whole, badge | whole, badge | compacted, no badge |
| PageDown, reduced motion, 1600 × 900 | whole, badge | whole, badge | whole, badge | compacted, no badge |

- The state is settled in every row: it is the same at 1.1 s and at 5 s. Neither viewport nor theme matters; the stage is 1600 × 900 scaled by 1.2 at 1920 × 1080, and the column is 561 px in both.
- The cause is the forward press with motion on. On such a press the runtime gives each newly shown block `fx`, whose `fadeUp` animation starts at `translate: 0 18px`, and runs `fitLayout` in the same pass. The magnesium nitride card enters 18 px low, so the column's scroll height reads 567 to 569 against 561, and `fitLayout` compacts the earliest card, burning magnesium, to its tag line. Nothing re-runs the layout when the animation ends, so the compaction stays. A jump or reduced motion sets no `fx`: there the two cards fit (287 + 16 + 262 px) and the card stays whole.
- So the walk's sheet showed what the class sees after a press: on 02a, f7 and f8 both hid the badge. Step 02's frame showed a jump.

**The fix** (`css.css`, one lesson rule): `.acc>#s07-mg.cmp>#s07-mgb{display:inline-flex;margin-top:8px}`. When the column compacts the burning magnesium card, its badge "Teacher demonstration only: do not stare at the light." stays under the "✓ Burning magnesium" tag. The badge is unchanged: same text, 34 px, dashed `--muted` border, icon. The compacted card is 155 design px tall (186 screen px at 1920 × 1080), against 59 px before, and the column still fits: on f8 the magnesium nitride card compacts too, and the rule card is active. No text or font size changed; `mgo/form` stays on f8.

**Why the preferred way.** It keeps the form picture on the rule frame, which 02a's Deviation 4 settled, and it needs no squeezing: the column has room for the badge once the cards compact. The fallback (cutting f8 back to `hcl/form`) was not needed.

**After the fix**, at the walk's conditions, both themes: f5 card whole with badge; f6 whole (lone) with badge; f7 compacted with badge, then the magnesium nitride card; f8 compacted with badge, magnesium nitride compacted, then the rule card. By jump with reduced motion, f7 keeps the card whole, and f8 compacts it with its badge.

**The assertions** (`chem.js`):
- B7 takes the `mg` badge from the `mgo` stage, so every frame showing the scene needs it: s07 f5 to f8 (was f5 to f7). B7 now counts mg on 4 frames.
- A new B7 check reaches slide 7 f5 to f8 the way the walk does (1920 × 1080, F5, motion on, PageDown, 1100 ms) and samples again at 3 s, in both themes. The badge must be shown (no hidden ancestor, opacity 1), inside its card and the side column, with its exact text.
- Run against 02a's deck, both checks fail (f8, and f7 and f8 by press); on the new deck both pass.

**Frames:**
- `before-`/`after-{light,dark}-s7f8.jpg`;
- `artifacts/02b/walk-s7/`: slide 7 f5 to f8 from the walk's own shots (1920 × 1080, motion on, the contact sheet's source), 02a and 02b, both themes: `02a-walk-{light,dark}-s7f5` to `s7f8` (f7 and f8 compacted, no badge) and `02b-walk-{light,dark}-s7f5` to `s7f8` (the badge on all four).

### 2. Slide 7: the `mgo/form` caption cut to the register: done

- Before (the 6.1 reading's line, 17 words): "Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO."
- After (canvas caption at `form`, 13 words): "Mg²⁺ and O²⁻ ions, 211 pm apart, make two formula units of MgO."
- `sims.html`: `RX.mgo` say[3] is the cut; its comment names the reading's line and the brief.
- `facts.js`: `MGO_FORM_CUT` is derived from the 6.1 reading's `RX.mgo` say[3] (read from `unit6/reading-6-1.html`, with a comment naming it), by dropping " as in the MgO crystal"; the module refuses to load if the reading's line, the cut or its 13 words differ. The scene check compares the canvas caption with the cut. The other three `mgo` captions are the reading's, unchanged.
- `chem.js`: a new check: the cut on every `mgo/form` frame (s07 f6, f7, f8), never the 17-word line; s07 f6's note keeps the reading's full line.
- The teacher note of f6 keeps the reading's line.

**Frames:** `before-`/`after-{light,dark}-s7f6.jpg`.

### 3. Footer cues never leak a prediction's answer: done

**Labels changed** (`gen_slides.py`), each shown as the cue on the frame before:

| Slide | Block | Before | After | Cue frame |
|---|---|---|---|---|
| 2 | `s02-l4` | cut in | answer | f3 ("Predict: A walks up to the pair B and C. What could happen?") |
| 12 | `s12-p2` | no | questions 1 to 3 | f2 ("Predict: which question will say yes first?") |
| 12 | `s12-p3` | yes | question 4 | f3 ("Questions 1 to 3: no.") |
| 15 | `s15-p2` | C | answer | f2 ("Predict: which element do we balance first?") |
| 16 | `s16-p2` | Al | answer | f1 (the same question) |

**The scan.** I dumped the cue of all 195 frames with what each frame shows. The rule: while a prediction or a check is on screen, before its answer frame, the cue names no outcome. Only the five labels above broke it. The others name a step:
- the scene steps: "predict", "break", "move", "form", "caption";
- the checks: "check" and "answer";
- "question 2" and "question 3" (slide 4);
- "answer 1" to "answer 3" (slides 14, 19 and 24);
- the routine steps of slides 20 to 25.

Kept, and why:
- slide 2 f5's "swap" is the DJ's call, already in the question;
- slide 17's "zinc after" and "copper after" do not say what happens;
- slide 19's "I do: C" to "I do: O" and "we do: O" follow modeled steps, with no prediction open;
- slide 13's type names reveal a list with no question on screen.

**Checks updated.**
- `chem.js`: a new check covers all 13 predictions (slides 2 ×2, 7, 8, 9, 10, 11, 12, 15, 16, 17 ×2, 18). From the prompt's frame to the frame before its answer, no cue may hold that prediction's outcome words. On 02a's deck it fails (s02 f3 "cut in", s12 "no" and "yes", s15 "C", s16 "Al").
- `chem.js`'s existing check-slide cue test is unchanged and still passes.
- `zoomchecks.js` reads zoom unit labels, not frame labels, so it needed no change.
- No note names these labels. Slide 6's note "which dance move was "cut in"?" names the dance move, after the hook, and stays.

**Frames:** `before-`/`after-{light,dark}-s2f3`, `s12f2`, `s15f2`, `s16f1` (each with its cue).

### 4. Slide 24, the CER sample: only fuels of C, H and O: done, with other wording (Deviation 1)

- Before: "For example, a fuel burning completely makes CO₂ and H₂O."
- The brief's sentence, "For example, a C, H and O fuel burns completely to CO₂ and H₂O.", fails the readability audit: "sentence over 14 words". The audit counts every token with a letter, so "CO₂" counts 1 and "H₂O" counts 2 ("H", "O"), and the sentence counts 15. It would also put frame 7 at 36 words of visible prose (budget 35). The brief's fallback, after the starter's "For example,", counts 15 too.
- After: "For example, C, H and O fuels burn completely to CO₂ and H₂O." This is 14 by the audit's count and keeps "completely" and the formulas. It is plural, as slide 11's rule card says ("C, H and O fuels make CO₂ and H₂O"). It still completes the starter "Knowing the type helps me predict the products. For example, ____." word for word.
- Readability: slide 24's sample is grade 7.2 (02a: the same card 7.2 with the old sentence), and the slide's visible prose is at most 35 words. It passes.
- The sentence has no other copy: notes, bank and self-check do not hold it. The `chem.js` check of the sample reads the new fill.

**Frames:** `before-`/`after-{light,dark}-s24f7.jpg` (the sample, claim and evidence).

### 5. Slide 24, the reason for Predict-now answer 1: done

- Reason, before: "No fuel burns in O₂. It is single replacement." After: "In thermite, no fuel burns in O₂. It is single replacement."
- Note, before: "No fuel burns in O₂; it is single replacement (slide 18)." After: "In thermite, no fuel burns in O₂; it is single replacement (slide 18)."
- `chem.js`'s slide 24 prediction check reads the new reason.

**Frames:** `before-`/`after-{light,dark}-s24f0.jpg`.

### 6. Slide 5, the "displacement reaction" meaning: done

- Before: "Unit 3's word. A more reactive element takes the place of a less reactive one". After: "Unit 3's word: a more reactive element takes a less reactive one's place".
- Slide 5 stays at grade 8 or less: FK 7.9 (02a: 7.8); prose FK 6.2.
- `chem.js`'s slide 5 word-card check reads the new meaning.

**Frames:** `before-`/`after-{light,dark}-s5f2.jpg` (words 5 to 8).

### 7. Notes and the screen-reader description: done

- **a. Cover notes.** Before: "Three scenes (chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale to fit the screen: sizes compare within one scene, not between scenes." After: "Four scenes (burning magnesium on slide 7, chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale to fit the screen (0.79, 0.48, 0.52 and 0.47 px per pm, against the deck's 0.968): sizes compare within one scene, not between scenes." The scales are the handoff's.
- **b. Scale notes.** On slides 9, 10 and 18, "smaller than slide 7's" became "smaller than slide 7's hydrogen chloride scene". Slide 7's notes add: "Scale note: the burning magnesium scene is drawn at 0.79 px per pm, smaller than the hydrogen chloride scene's 0.968, to fit beside the side column; sizes compare within one scene."
- **c. The `s07-sim` `aria-label`.** Before: "One hydrogen molecule and one chlorine molecule in 3D; their bonds break, the atoms regroup and two hydrogen chloride molecules form; then the ammonia equation." After: "One hydrogen molecule and one chlorine molecule in 3D; their bonds break, the atoms regroup and two hydrogen chloride molecules form; then two magnesium atoms and one O₂ molecule regroup into two formula units of MgO; then the ammonia equation."
- **d. Slide 7 f6 note.** "The tally: Mg 2 | 2, O 2 | 2." became "Count the atoms aloud: Mg 2 | 2, O 2 | 2." Slide 7's hcl `form` note keeps "The tally:", because f4 draws the tally ("Atoms (left | right)", H 2 | 2, Cl 2 | 2).
- **e. Slide 11 f2 note.** "the C–H bonds and the O–O bonds" became "the C–H bonds and the O=O bonds". Slide 8's "O–O" in H₂O₂ stays.
- **f. Slide 5 notes, twice.** "particles violet" became "particles violet (yellow in the dark theme)", in the slide notes and in f3's note. In the slide notes the brief's words are followed by the existing "(coefficients and atom counts)", so two parentheses stand side by side; I kept the brief's wording.

### Handoff

`docs/handoff-6-2.md`, only where a fact changed:
- the `mgo` form caption (the cut, `MGO_FORM_CUT`, the note keeps the reading's line);
- the slide 7 badge on f5 to f8, the compaction mechanism, the lesson CSS rule and the two B7 checks;
- the cue rule (the five relabelled frames and the 13-prediction check).

## Verification

### Build

`python3 tools/slides-kit/build.py 6 2`: `unit6/slides-6-2.html`, **md5 33926c8e4a7a1e07b200fde93d93a3a4**, 371910 bytes, 3254 lines; 26 slides, **195 frames**, **83 stages** (unchanged). `scratch.html` regenerates byte-identical; `slides.html` is regenerated by the build.

### The bench (`artifacts/02b/scratch-check/`)

Item 2 changed scene data (`RX.mgo` say[3]), so the bench was rebuilt: `build.py 6 2 --scratch`, md5 768ef6fff42ff954f92c0fb45b7a3bbd. **`scratch-check.js`: PASS 774 assertions**, exit 0 (02a: 774). Its `mgo` scene checks compare the canvas caption with `facts.js`'s cut.

### Final suite (`artifacts/02b/suite-run.txt`)

`python3 tools/slides-kit/suite.py 6 2 --theme both --matrix --out <scratch>/suite02b`: **`== 6.2: 23 of 23 pass, 0 fail, 2913.6 s`**, rc 0.

| Audit | Light | Dark |
|---|---|---|
| walk | 195 states, max empty 15% (s3f6), PASS | 195 states, max empty 15% (s3f6), PASS |
| back | 195 forward, 195 back, PASS | the same, PASS |
| zoom | 791 zoomed states over 195 frames (re-flow 430, transform 361); min fill 61%; Back tests 26; PASS | the same, PASS |
| zoom matrix | 12 of 12 PASS, **0 fails**, 279 states each | 12 of 12 PASS, **0 fails**, 279 states each |
| layout | 195 frames, 28 option lists, clipped 0, **overlap 0 intersections on 0 frames, no baseline**, PASS | the same, PASS |
| contact | 100 + 95 shots, PASS | 100 + 95 shots, PASS |
| zoomsheet | 102 + 9 shots, PASS | 102 + 9 shots, PASS |

Audits that run once:
- fonts: PASS;
- keys: PASS 48 checks;
- readability: PASS (slide 5 FK 7.9; slide 24 FK 5.9, its sample grade 7.2, at most 35 prose words visible);
- print: PASS, 26 slides, 195 frame lines, 16 PDF pages;
- render3d: PASS;
- extras: PASS;
- chem62 (deck): **PASS 311 checks** (02a: 308; new: the B7 press check, the `mgo` caption check, the prediction cue check);
- timing: **period 1 45.75 min, period 2 45.75 min**, PASS;
- supgap: 186 pairs, PASS;
- click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS;
- xcheck: **103 of 103 pass**.

The zoom matrix summary is `artifacts/02b/zoom-matrix.txt`; the fail-shot folders are empty.

**The new checks fail on 02a's deck** (`artifacts/02b/checks/chem-new-on-02a-deck.txt`): the new `chem.js` gives 11 fails there. They are:
- B7 (s07 f8), and the B7 press check (f7 and f8, both themes);
- the `mgo` caption: chem's check and facts' scene check on f6 to f8;
- the cue check (s02 f3 "cut in", s12 f2 "no", s12 f3 "yes", s15 f2 "C", s16 f1 "Al");
- slide 24's reason and sample, and slide 5's word card.

### `build.py --all` (`artifacts/02b/build-all.txt`, `md5-after-build-all.txt`)

Run in the repo after the suite. The eight reference decks are byte-identical to brief 02a's list:

| Deck | md5 |
|---|---|
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | 33926c8e4a7a1e07b200fde93d93a3a4 (this step) |

### Text, notes and cue diffs against 02a's deck (`artifacts/02b/textdiff/`)

Before: `895b03afa64bf706d6105625e7e90a1d` (copied before the rebuild). After: the final deck. Three records:
- `frametext-diff.txt`: step 02's `frametext.js`, each frame's slide text and canvas texts, light, reduced motion, jumps, 1600 × 900;
- `notes-diff.txt`: `tools/notes.py`, the slide notes and each frame's note;
- `cues-diff.txt`: `tools/cues.js`, each frame's footer cue, which `frametext.js` does not read.

Every changed line:

| Frame | Change | Item |
|---|---|---|
| s5f2, s5f3 (DOM) | "Unit 3's word. A more reactive element takes the place of a less reactive one" → "Unit 3's word: a more reactive element takes a less reactive one's place" | 6 |
| s7f6, s7f7, s7f8 (canvas) | "Mg²⁺ and O²⁻ ions, 211 pm apart as in the" / "MgO crystal, make two formula units of" / "MgO." → "Mg²⁺ and O²⁻ ions, 211 pm apart, make two" / "formula units of MgO." | 2 |
| s7f8 (DOM) | adds "Teacher demonstration only: do not stare at the light." (under the compacted "Burning magnesium" tag). The magnesium nitride card's body ("In air, Mg also makes some Mg3N2. Two elements, one compound.") is now compacted to its tag on this frame, also by a jump; by a press it was compacted in 02a too. No word changed. | 1 |
| s24f0 (DOM) | "No fuel burns in O2. It is single replacement." → "In thermite, no fuel burns in O2. It is single replacement." | 5 |
| s24f7, s24f8 (DOM) | "For example, a fuel burning completely makes CO2 and H2O." → "For example, C, H and O fuels burn completely to CO2 and H2O." | 4 (Deviation 1) |
| cue s2f3 | "Next ▶ cut in" → "Next ▶ answer" | 3 |
| cue s12f2, s12f3 | "Next ▶ no", "Next ▶ yes" → "Next ▶ questions 1 to 3", "Next ▶ question 4" | 3 |
| cue s15f2 | "Next ▶ C" → "Next ▶ answer" | 3 |
| cue s16f1 | "Next ▶ Al" → "Next ▶ answer" | 3 |
| notes s1 | "Three scenes (chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale to fit the screen:" → "Four scenes (burning magnesium on slide 7, chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale to fit the screen (0.79, 0.48, 0.52 and 0.47 px per pm, against the deck's 0.968):" | 7a |
| notes s5 and s5f3 | "particles violet" → "particles violet (yellow in the dark theme)" | 7f |
| notes s7 | adds "Scale note: the burning magnesium scene is drawn at 0.79 px per pm, smaller than the hydrogen chloride scene's 0.968, to fit beside the side column; sizes compare within one scene." | 7b |
| notes s7f6 | "The tally: Mg 2 \| 2, O 2 \| 2." → "Count the atoms aloud: Mg 2 \| 2, O 2 \| 2." | 7d |
| notes s9, s10, s18 | "smaller than slide 7's" → "smaller than slide 7's hydrogen chloride scene" | 7b |
| notes s11f2 | "the O–O bonds" → "the O=O bonds" | 7e |
| notes s24f0 | "No fuel burns in O₂; it is single replacement (slide 18)." → "In thermite, no fuel burns in O₂; it is single replacement (slide 18)." | 5 |
| `s07-sim` `aria-label` | adds "then two magnesium atoms and one O₂ molecule regroup into two formula units of MgO;" before "then the ammonia equation." | 7c |

No other line differs.

### Searches (final deck)

- `grep -c "…" unit6/slides-6-2.html` → **0**.
- The mole and mass search of brief 02 → **0** hits.

### A deck-wide check by press (`artifacts/02b/checks/badgescan-*.txt`, `tools/badgescan.js`)

Item 1's cause is general, so I compared every frame reached by the walk's presses (1920 × 1080, F5, motion on, 1100 ms) with the same frame reached by a jump (reduced motion). The scan recorded the visible DOM safety badges and the compacted `.acc` cards.
- **Badges: 0 differences in both themes on 02b.** On 02a the one difference was s7f7's badge.
- Compaction: 10 frames per theme compact a card by press only: s7f7, s8f6, s9f6, s11f6, s16f6, s17f7, s17f8, s18f5, s19f7 and s24f8. All but s7f7 are the same on 02a's deck. Open question 1 has them.

### Artifacts (`workshop/artifacts/02b/`, images JPEG only, each 800 KB or less, at most 190 KB)

- `frames/`: before and after, both themes:
  - s7f8 (item 1) and s7f6 (item 2);
  - s2f3, s12f2, s15f2, s16f1 (item 3, with their cues);
  - s24f0 and s24f7 (items 5 and 4);
  - s5f2 (item 6).
- `walk-s7/`: slide 7 f5 to f8 from the walk's own shots, 02a and 02b, both themes.
- `suite-run.txt`, `zoom-matrix.txt`, `build-all.txt`, `md5-after-build-all.txt`, `textdiff/`, `scratch-check/`.
- `checks/`: the slide 7 probe, the badge scans, chem on 02b, and the new chem on 02a's deck.
- `tools/` (the probes and extractors) and `progress.md`.

No contact or zoom sheets this time, as the brief says.

## Repo state

| File | md5 | Size |
|---|---|---|
| `unit6/slides-6-2.html` | 33926c8e4a7a1e07b200fde93d93a3a4 | 371910 bytes |

The reference decks are unchanged (table above). No shared part changed.

Commit: none; the orchestrator commits. `git status --short` on HEAD 4b9d551 (the orchestrator's WIP snapshot of `progress.md`):

```
 M tools/slides-kit/docs/handoff-6-2.md
 M tools/slides-kit/parts/lessons/6-2/chem.js
 M tools/slides-kit/parts/lessons/6-2/css.css
 M tools/slides-kit/parts/lessons/6-2/facts.js
 M tools/slides-kit/parts/lessons/6-2/gen_slides.py
 M tools/slides-kit/parts/lessons/6-2/sims.html
 M tools/slides-kit/parts/lessons/6-2/slides.html
 M unit6/slides-6-2.html
 M workshop/artifacts/02b/progress.md
?? workshop/artifacts/02b/build-all.txt
?? workshop/artifacts/02b/checks/
?? workshop/artifacts/02b/frames/
?? workshop/artifacts/02b/md5-after-build-all.txt
?? workshop/artifacts/02b/scratch-check/
?? workshop/artifacts/02b/suite-run.txt
?? workshop/artifacts/02b/textdiff/
?? workshop/artifacts/02b/tools/
?? workshop/artifacts/02b/walk-s7/
?? workshop/artifacts/02b/zoom-matrix.txt
?? workshop/reports/02b-deck-6-2-fidelity.md
```

All changed files are in the brief's list. No browser, node or suite process is left running.

## Deviations

1. **Item 4's sentence.** The brief's sentence, "For example, a C, H and O fuel burns completely to CO₂ and H₂O.", fails the readability audit's 14-word sentence gate. The audit counts the letters of the formulas as words ("CO", "H", "O"), so the sentence counts 15. It also takes frame 7 to 36 words of visible prose (budget 35). The fallback, "A fuel of C, H and O burning completely makes CO₂ and H₂O.", counts 15 as the starter's blank ("For example, a fuel of C, H and O burning completely makes CO₂ and H₂O."). I tried two sentences, "For example, a C, H and O fuel burns completely. It makes CO₂ and H₂O."; that passed the sentence gate but took frame 7 to 36. I used "For example, C, H and O fuels burn completely to CO₂ and H₂O.": 14 by the audit, frame 7 at 35 or less, grade 7.2. It keeps "completely", the formulas and the brief's "C, H and O" restriction, in slide 11's plural. No gate was changed.
2. **Item 1: the magnesium nitride card compacts on f8.** With the badge under the compacted burning magnesium card, the column needs more room on the rule frame. So the runtime also compacts the magnesium nitride card to its tag line on f8, by a jump as well. By a press it was already compacted on 02a's f8. No text changed, and the rule card stays active and whole.

## Open questions

1. **The runtime's layout pass and the entrance animation (shared, not acted on).** `fitLayout` runs in the same pass that starts `fadeUp` on newly shown blocks, so an entering card's 18 px start offset counts as overflow. A `.acc` column within 18 px of full compacts an earlier card on a forward press with motion on, but not on a jump or under reduced motion. On slide 7 this hid the badge (fixed here in the lesson CSS). It could affect any deck's accumulating columns, and the audits that jump (chem, layout, zoom) do not see it; only the walk's shots do. A shared fix (running the layout after the animation, or ignoring the transform) is a change to `02-runtime.html` and to every deck's bytes, so it is the orchestrator's call. A deck-wide scan by press finds no other safety badge hidden (02b: 0 differences). It finds ten frames where a press compacts a card that a jump keeps whole: s7f7 (fixed here for its badge), s8f6, s9f6, s11f6, s16f6, s17f7, s17f8, s18f5, s19f7 and s24f8. All but s7f7 are the same on 02a. One affects a note: on s24f8 the note says "the whole sample is on screen", but by a press the claim-and-evidence sample compacts to its tag line while the reasoning sample shows. I did not act on these (outside items 1 to 7).
