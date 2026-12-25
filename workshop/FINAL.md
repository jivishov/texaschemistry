# FINAL: Unit 8, Lesson 8.6 deck (Molarity and dilution)

## The workshop
- **Branch:** `claude/workshop-unit8-8-6`, based on `main` at `d4edd1f`.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session, lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, the briefs, the reviews and the merge prep.
  - Implementer agents built the bench and the deck, ran fix round 01a, and ran the final step 02.
- **The teacher's word:** the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran the workshop on the teacher's behalf, and its replies counted as the teacher's word.
- **No repeats:** the plans and sheets of 8.1 to 8.5 were read once. The hook, the examples and the checks repeat none of theirs. 8.5 uses KNO₃ only as a precipitation product; 8.6 weighs it out.
- **Last lesson of the unit:** slide 26 points to the case file, "Scale at the desalination plant", then to Unit 9, Acids and Bases.

**Status:** merged into `main` on 2026-12-25 as merge commit **`73aa126b`** (`--no-ff`). The managing session accepted the deck at the gate on 2026-12-25: "Gate for deck 8.6: ACCEPTED, no changes (md5 f5d3bc6b2b14db121cd480f15ae9f48c)… Run the final step and merge without a further gate."

## What is on the branch

### The deck, `unit8/slides-8-6.html`
It is new: there was no earlier 8.6 deck.
- **Size:** 26 slides and 189 frames, with 7 animations and 46 stages. Every play lasts 500 to 1,000 ms.
- **Checks:** 12 graded checks on 11 slides (slide 11 holds two; the registry counts 11). These are the eight slide items `u86-s1` to `s8`, plus the reading items `u86-r1` to `r4`. There are also 3 Predict-now questions on slide 4 (ag1, ag2, ag4), revisited on slide 24.
- **Periods:** slides 1 to 13 run 44.25 min, and slides 14 to 26 run 46.5 min.
- **Closing slides:** checkpoints on 20 to 23, the predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26 (the case file, then Unit 9).
- **Hook and launch:**
  - The hook is one capful of a dyed plant food in a small bucket and in a big bucket, then the small bucket poured into an empty big one and topped up.
  - The launch is fluoride in 48 High Plains wells (USGS, 2001), 16 of them at 4 mg/L or more, and the lab's standards.
  - Fluoride solutions are colorless: every tint is a code for concentration, and the slides say so.
- **Build:** made by `python3 tools/slides-kit/build.py 8 6` and never hand-edited.
- **md5 `dd1ab0b77da20ba9c7857fd53d55bc41`** (317,583 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `a7a12856…` | first build |
  | 01a | `f5d3bc6b…` | review 01's one fix: slide 3 frame 2 printed two captions in one band; it now shows one. A stack guard was added in `chem.js`. Accepted at the gate. |
  | 02 | `dd1ab0b7…` | Four fixes at laptop and projector size, with the words unchanged: the workings on slides 9, 10 and 17 and slide 9's answer line break only after "=" when zoomed. Unzoomed, each is still one line in the same box. |

### The lesson parts, `tools/slides-kit/parts/lessons/8-6/`
- **`sims.html`:** seven animations: `pail`, `wells`, `bench`, `flask`, `ions`, `dil` and `serial`.
- **`gen_slides.py`:** writes `slides.html`; `eqline()` keeps each equation's pieces together up to their "=".
- **The checks:** `chem.js` (436 checks, including the stack guard), `facts.js` (the lesson's data, recomputed), `zoomchecks.js`, and the bench (`gen_scratch.py`, `scratch-check.js`, with geometry assertions and every play at 1,000 ms or less).
- **Nothing else changed:** not `parts/shared`, not any other lesson's parts, not the audits.

### Other files
- **The registry:** one new entry, 8.6 (`"form": "unit6"`, `"checks": 11`), after 8.4's.
- **The blueprint, `unit8/blueprint.html`:**
  - `l86`'s Slides column, its four cells and its deck line in the Models card;
  - the C.11(E) and C.11(F) rows' Slides cells;
  - 8.6 added to the Teach line and to the note under the matrix, which now name 8.1, 8.2, 8.3, 8.4 and 8.6.
- **`tools/slides-kit/README.md`:** additions only, after 8.4's lines.
- **`tools/slides-kit/docs/handoff-8-6.md`:** new. It has the section "For the kit's owner: an overlap the layout audit does not see".
- **The Slides links are on:**
  - the Unit 8 page's 8.6 tile;
  - the lesson page's top-bar button;
  - the `"8.6"` entry in `mockups/ui2/units/8/unit.json`.
  - Both links open `slides-8-6.html` (26 slides) in Chromium.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 8 6 --theme both --matrix --strict-gaps --small-screens-warn` passes 23 of 23 (exit 0), on deck `dd1ab0b7`.
  - The zoom matrix measures 229 states in each of 12 cells per theme. Projector (3 cells) and laptop (6 cells) have 0 findings in both themes.
  - The walk shoots 189 of 189 frames at rest in both themes. Back: 189 forward, 189 back.
  - Layout finds 0 overlaps on 3,540 boxes in both themes. chem 436 in both themes. Timing 44.25 and 46.5 min.
  - xcheck passes 115 of 115 on the repo blueprint. On the same blueprint, 8.1 still passes 107 of 107, 8.2 111 of 111, and 8.3 106 of 106.
- **Small screen, waived by the teacher's rule:** the zoom audit's gap B finds slide 5 frame 6's legend line "a deeper tint: more concentrated (a" 3 px out of its zoomed unit, in the tablet cells only (1024 × 768 at ×1, ×1.25 and ×1.5, light and dark). Listed, not fixed.
- **The teacher's gate:** accepted with no changes, and judgment calls 1 to 10 stand.

## Record
- **Lesson sheet and plan:** `workshop/lessons/8-6.md` and `workshop/plan/8-6.md` (revision 2, with its fidelity review in section 6).
- **Briefs:** `workshop/briefs/01-deck-8-6.md`, `01a-fix-8-6.md` and `02-final-8-6.md`.
- **Reports:** `workshop/reports/01-deck-8-6.md`, `01a-fix-8-6.md` and `02-final-8-6.md`.
- **Reviews:** `workshop/reviews/01-deck-8-6.md` (fix round 01a), `01a-fix-8-6.md` (accepted) and `02-final-8-6.md` (accepted).
- **Artifacts:** `workshop/artifacts/01`, `01a` and `02` held the contact and zoom sheets, the bench sheets, the logs and the run sheets. Step 02 removed them (`888702da`); they are kept in history at `c41fd6e2`.

## Open items
- **For the kit's owner (the layout audit):** two lines shown together in one `.stack` are not compared, so they count as 0 overlaps.
  - Deck 8.6's slide 3 frame 2 had two captions in one band and still reported 0 overlaps; 8.4's workshop met the same gap.
  - 8.6's `chem.js` stack guard protects this deck only. The handoff proposes a one-line change, tested on a scratch copy with 8.6 only.
  - No audit was changed in this workshop.
- **The tint code in the dark theme:** it runs from a dark navy (dilute) to a bright lilac (concentrated). The legend's words "a deeper tint: more concentrated" fit the light theme best; in dark, "deeper" has to be read as "more vivid". The swatch row shows the order, and the standards carry their numbers. Not an audit finding; left as it is.
- **Other lessons' long equations:** whether they should go through an `eqline()` helper the same way is for the kit's owner.

## Merge record
1. **Main merged into the branch first, twice.**
   - `c7a0b135`: main at `b2faae0e`, with the kit's audit change (walk waits for rest, zoom measures bare text). The log kept main's lines, then ours.
   - `5b7892f5`: main at `7c0505aa`, with deck 8.4. The registry has 28 entries, each once (8.4, then 8.6). The README keeps 8.4's lines, then 8.6's. The blueprint keeps every matrix cell, and its Teach line and note name 8.1, 8.2, 8.3, 8.4 and 8.6. The log keeps main's lines, then ours. ASSIGNMENT and status are ours; status adds 8.4's reference md5.
2. **Merge prep on the branch:** step 02 (`c41fd6e2`, `888702da`), review 02 (`b8aa4ccb`), and the commit carrying this file, the Slides links and the `"8.6"` entry.
3. **Checks on the branch after `5b7892f5`:** every registered deck rebuilt to a scratch folder; all 27 reference md5s are byte-identical, 8.6 is `dd1ab0b7`, and every build equals its committed file. `xcheck --dry` finds every item for 8.4 and 8.6 on the merged blueprint.
4. **Merge:** `73aa126b`, from `git merge --no-ff claude/workshop-unit8-8-6` onto `main` at `7c0505aa` (fetched again just before; it had not moved). Pushed.
5. **Rebuild on the merged `main`:** `build.py --all` exits 0, and the tree stays clean. The 28 md5s:

| Deck | File | md5 |
|---|---|---|
| 1.1 | `unit1/slides-1-1.html` | `d14ff7e50b65f6c48fafa9e6b369e2a5` |
| 2.1 | `unit2/slides-2-1.html` | `3e47e582a69e0e44e89ef4b2a9e762f8` |
| 4.1 | `unit4/slides-4-1.html` | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `unit4/slides-4-2.html` | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `unit5/slides-5-1.html` | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `unit5/slides-5-2.html` | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `unit5/slides-5-3.html` | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `unit5/slides-5-4.html` | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `unit5/slides-5-5.html` | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `unit6/slides-6-1.html` | `be282a45170bddce53d8933fc9af9d36` |
| 6.2 | `unit6/slides-6-2.html` | `d6bab391e43f70dd5f4ff86cb0fa5896` |
| 6.3 | `unit6/slides-6-3.html` | `5a2509cce625d89cd171bbe7ccbf23be` |
| 6.4 | `unit6/slides-6-4.html` | `6304c51deec914c3d57f4e020f518264` |
| 6.5 | `unit6/slides-6-5.html` | `c447f0ac53818b335719ec7ec65df645` |
| 6.6 | `unit6/slides-6-6.html` | `0b10674de0ee21a70fd5026821398223` |
| 7.1 | `unit7/slides-7-1.html` | `5cce4e8e802a15ef79aaeb615c79b0d4` |
| 3.1 | `unit3/slides-3-1.html` | `fc71d7c28273a4482df585531946a64c` |
| 2.2 | `unit2/slides-2-2.html` | `aecc460e5d5383ed31a5e8ee85fe8108` |
| 7.3 | `unit7/slides-7-3.html` | `dc327a29a4d8611327a7ff659e15eb22` |
| 7.2 | `unit7/slides-7-2.html` | `150d619dead870595509d0059b792b80` |
| 7.4 | `unit7/slides-7-4.html` | `9acd0f50167c1a662c060628022ab23a` |
| 8.1 | `unit8/slides-8-1.html` | `7ccd1888dba3ba83c9701b7324a06627` |
| 7.5 | `unit7/slides-7-5.html` | `e9fea0b8700cb8a59d2344d22d318b84` |
| 7.6 | `unit7/slides-7-6.html` | `c0ae62169b880bb80a89c7ba9aa79f77` |
| 8.3 | `unit8/slides-8-3.html` | `27d7f5a58bda9ee656e469aee07c72a5` |
| 8.2 | `unit8/slides-8-2.html` | `7e523e22767aa6b6101fd5a4452e458a` |
| 8.4 | `unit8/slides-8-4.html` | `87f9c922c64fdba694476e9df2d37bc7` |
| 8.6 | `unit8/slides-8-6.html` | `dd1ab0b77da20ba9c7857fd53d55bc41` |
