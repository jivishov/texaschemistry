# FINAL: Unit 3, Lesson 3.1 deck (Building the table from evidence)

Workshop on branch `workshop/unit3-3-1`. Base `main` `1b1b50e`. It ran per `workshop/ORCHESTRATOR.md`, in-session lean mode, by
session 01QHCxim on the teacher's behalf, through the managing session `session_01QHCxikrnbo4yQrit3GAVzQ`. Every step ran in this
session. This is the first rebuilt Unit 3 deck, so it sets Unit 3's color code and cross-check form. The color code is in
`tools/slides-kit/docs/handoff-3-1.md`, "The Unit 3 color code".

Workshops 7.1 (`60d599c`), 2.1 (`e8db8ed`) and 1.1 (`4b353a4`) merged into `main` before this one. Their `FINAL.md` files are in
`main`'s history: 7.1's at `b977c9c`, 2.1's at `4063183`, 1.1's at `c7cb138`. Their briefs, reports, reviews, lesson sheets and plans
stay in `workshop/` beside this workshop's. Their log lines come before this workshop's in `log.md`.

Status: **merged into `main`** on 2026-12-24, merge commit **`51345ac`** (`--no-ff`), on the teacher's word (merge once review 02 is accepted, no further gate). No pull request. `main` had moved twice (workshops 7.1 and 2.1, then 1.1), so it was merged into the branch first each time (`6c78f36`, `e2a6116`).

## What is on the branch

- **The deck, `unit3/slides-3-1.html`.**
  - 26 slides and 181 frames, with eight animations in 39 stages.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, C, A, C, B, A, C, B, A, C, B.
  - 3 Predict-now questions on slide 4 (C, A, B), revisited on slide 24.
  - Period 1 is slides 1 to 13 (45.75 min); period 2 is slides 14 to 26 (46.25 min).
  - Checkpoints on slides 20 to 23. The predictions and the CER exit ticket are on slide 24, the self-rating on slide 25.
  - Built by `python3 tools/slides-kit/build.py 3 1`, never edited by hand.
  - **md5 `fc71d7c28273a4482df585531946a64c` (331,448 bytes)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `4352d903…`, sent to the teacher gate. Round 01a `b0e5f756…`: slide 22 "predicted elements", slide 19's
    rounding step, and the slide 11 and 17 labels. Step 02 `fc71d7c2…`: the hatched cells' symbols on a halo, for dark-theme
    contrast.
- **The lesson parts, `tools/slides-kit/parts/lessons/3-1/`.**
  - `sims.html` (`sims-31`), eight animations:
    - `slot`, the hook: a vending machine with one empty slot;
    - `spoon`, the launch: the reading's gallium spoon;
    - `triad`, Döbereiner;
    - `deal`, Newlands and Mendeleev's card deal, with the H-count chips;
    - `mendeleev`, the 1871 figure and the eka-silicon cross;
    - `moseley`;
    - `ptable`, the modern table with blocks, regions, hatched "too little data" cells and the staircase;
    - `massGraph`, the inversions and the proton and neutron boxes.
  - The deck generator `gen_slides.py` (its output is `slides.html`), plus `budget.json`, `css.css` (`css-31`, the Unit 3 tokens) and
    `zoomchecks.js`.
  - `chem.js` (164 checks in each theme), with `facts.js`, which reads every number from `unit3/reading-3-1.html`.
  - The bench: `gen_scratch.py` (40 scratch slides) and `scratch-check.js` (353 assertions, both themes).
- **`unit3/blueprint.html`:** nine edits on nine lines.
  - Section `l31`: the deck line, four objective Slides cells, and the misconception row now reads "Those gaps were filled by
    predicted elements, such as gallium and germanium."
  - Section `matrix`: two rows.
  - Section `assess`: the unit-wide sentence now names "the Predict now slide", not slide 3.
  - md5 `fcfea34ef6ba8990c33a027b4123d573`.
- **The reading fix, commit `0480b8e`** (the teacher's "Fix reading 3.1"). Item `u31-r6`'s feedback now reads "Those gaps were
  filled by predicted elements, such as gallium and germanium. The noble gases fit no existing group and needed a new column." It
  changed in `unit3/reading-3-1.html`, `unit3/missions-3-1.html` and both copies in `unit3/lesson-3-1.html`, one sentence each. I
  checked it in Chromium: the item renders and scores, with 0 console errors.
- **`unit3/old-slides/slides-3-1.html`:** the rejected deck, moved byte for byte and never read (`642cba5b…`), with
  `unit3/old-slides/README.md`.
- **Kit records** (all additive):
  - `tools/slides-kit/registry.json`: the 3.1 entry (built), form `"unit5"`.
  - `tools/slides-kit/README.md`: 12 lines in for 3.1. One line is rewritten: the `gen_scratch.py` row, "so do 7.1 and 3.1".
  - `tools/slides-kit/docs/handoff-3-1.md` (new): deck facts, timers, the eight animations, the table geometry that 3.2 reuses, the
    Unit 3 color code with its contrast table, data rules, limitations, what 3.2 to 3.4 need, and the blueprint form.
  - `audits/xcheck.js` is unchanged: Unit 3's blueprint reads with the existing Unit 5 form.
- **Unit 3 pages (merge prep).** The 3.1 Slides link is switched on in `unit3/index.html` (the 3.1 tile) and
  `unit3/lesson-3-1.html` (the top bar), one line each, in `convert.py`'s own markup. Both open the new deck in Chromium with 0 page
  errors. `mockups/ui2/units/3/unit.json` gets `"slides": {"3.1": "slides-3-1.html"}`, as 2.1 did, so the source names the deck. I
  did not run `build.sh 3` (see "Left for later").
- **Unchanged throughout.** The thirteen reference decks (4.1 to 6.6) are byte-identical, and so are 7.1, 2.1 and 1.1, merged from
  `main`. No shared part, existing audit behaviour, `build.py` or `suite.py` changed.
- **Workshop record.** `ASSIGNMENT.md`, `lessons/3-1.md` and `plan/3-1.md` (revision 3); briefs 01, 01a and 02 with their reports
  and reviews; `log.md`. The step artifacts (`artifacts/01`, `01a`, `02`: sheets, frames, logs, the contrast script, the reading
  check) were removed at merge prep. They stay in the branch history at `89d35e7`.

## Suite summary

**The final deck, both themes, with the zoom matrix** (step 02): `suite.py 3 1 --theme both --matrix` gives **23 of 23 pass, 0
fail** (2,554 s).

| Audit | Result |
|---|---|
| walk | 181 states in each theme, max empty 29% (s13f0) |
| back | 181 forward, 181 back, in each theme |
| fonts, readability, render3d, extras, supgap | PASS |
| keys | 48 checks |
| print | 26 slides, 181 frame lines, 17 PDF pages |
| chem | 164 checks; the suite runs it in light, and the dark theme was run alone, also 164 |
| timing | period 1 45.75 min, period 2 46.25 min |
| zoom | 840 zoomed states over 181 frames in each theme, min fill 61%; the matrix ran 12 runs per theme, 2,640 states, 0 fails |
| click | 11 graded checks, 3 Predict-now questions, 55 assertions |
| layout | 181 frames in each theme, 7,117 boxes, 0 clipped or ellipsized text, 0 intersections |
| xcheck | 131 of 131 (form `"unit5"`) |
| contact, zoomsheet | sheets in both themes, opened at every review |

- **The bench**: `scratch-check.js` 353 assertions, both themes; extras run by hand 7 of 7 (the registry's `extras_cfg` names deck
  ids).
- **Contrast**: measured in both themes; no gated pair is under its gate. The lowest gated text is 5.12 light and 5.48 dark. The
  lowest gated edge is 3.80 dark.
- **The orchestrator's own checks** (reviews 01, 01a, 02):
  - md5s recomputed at every review, every sheet opened;
  - the reading's numbers recomputed: the triads, the eka-silicon average, germanium, the inversions and Moseley's gaps;
  - the xcheck reference run on a scratch blueprint (130 of 130 before 01a's mention);
  - the three pages' item 8 diffs replayed byte for byte;
  - slide 16's halo crop and final dark frame looked at.

## Judgment calls for the teacher

- **Plan calls 1 to 19** (`plan/3-1.md` section 6), set under the start message ("critically review it for fidelity, refine where
  needed and then start implementing the refined plan"). Revision 3 added three: slide 22 "predicted elements", slide 19's
  rounding step, and the slide 11 and 17 labels.
- **Gate calls 1 to 4**, accepted at the teacher gate: the wide layout as a lesson CSS variant; light-theme edges mixed 40% with
  black; dense graphs registering as one shape; no tick numbers on Moseley's y axis.
- **Step 02: the halo.** The contrast table found `--ink` symbols at 3.29 : 1 where a hatch line crossed them in the dark theme. Each
  hatched cell's symbol now sits on an 8 px halo of its fill, using the runtime's own `g.text` halo. The hatch itself is unchanged.
- **Merge prep: the unit.json line.** I added the 3.1 deck to `mockups/ui2/units/3/unit.json` without running `build.sh 3`. The
  pages were edited by hand in the builder's own markup, because a build would also restore the old reading sentence.

## The teacher's words during the workshop

- Through the managing session, the start: "Open jivishov/texaschemistry, read workshop/ORCHESTRATOR.md, and run a workshop.
  Assignment: unit 3, lesson 3.1. Mode: in-session, lean. Base: main. After the plan is ready critically review it for fidelity,
  refine where needed and then start implementing the refined plan." Four notes came with it:
  1. Never open the rejected deck.
  2. Keep changes outside Unit 3 additive.
  3. Commit and push after every accepted step.
  4. Message the managing session at every gate.
- After each usage-limit stop: resume from the status and the implementer's files; commit and push early and often; merge `main`
  into the branch again before the merge.
- The gate: "Verdict: accepted. Judgment calls 1 to 4 accepted. Run fix round 01a now, then step 02 ("Run it") without a further
  gate." It came with three remarks:
  - R1 widens F1 to every frame of slide 22, the notes and the facts.
  - Fix blueprint line 181 in the deck's wording.
  - Correct the "three predictions from slide 3" sentence.
  The merge was released once review 02 was accepted.
- "Fix reading 3.1": fix the reading's item feedback in the deck's wording, keeping the noble-gas point, and fix plain repeats on
  the live Unit 3 pages, in a separate commit. Read `mockups/ui2` once for a text-correction place; if none exists, build none.

## Left for later (not in this branch)

None of these blocks this deck.
- **`build.sh 3` would undo the reading fix.** `mockups/ui2` builds the Unit 3 lesson pages from its v1 source (`c3e8ac3`) and has
  no text-correction place: `patches.py` patches model drawing code only, and its header excludes text. A Unit 3 UI build would
  bring back "Those gaps were filled by gallium and germanium, which are metals." in the reading, missions and lesson pages, and
  this workshop built no correction place. Either fix the v1 source, or add a text patch step, before the next `build.sh 3`.
- **For the 3.2 workshop** (`docs/handoff-3-1.md`, "For the next work"):
  - the deck lines of `l32` to `l34` still describe the old decks;
  - `ptable` is copied, not imported, so 3.2 should keep the halo and add a check for it, since no check guards it now;
  - the hatch reads 2.35 : 1 (light) and 2.46 : 1 (dark) against its own fill, which is reported but not gated, and the legend's
    "too little data" chip is not hatched: a darker hatch and a hatched chip are cheap there;
  - the "too little data" leader on slide 16 leaves the label toward He before it turns down to astatine.
- **Kit-round items**, carried, still open:
  - `suite.py` runs the lesson `chem` audit in light only;
  - the bench `extras` reads deck ids;
  - `zoom.js` does not check canvas crops;
  - a dark-only suite run stops at xcheck, which reads the light walk.
- **Deck limitations** (handoff):
  - dark edges against their own fills read 2.49 to 3.82 (reported);
  - the runtime's act growth on slide 19;
  - slide 24's stems are said, not shown;
  - slide 16's table description names Ge among the metalloids in one long sentence that also says "metals" (correct; cosmetic).

## Merge (done)

1. **Merge prep** on the branch:
   - `workshop/artifacts/` removed (kept in history at `89d35e7`);
   - the 3.1 Slides links switched on and checked;
   - the `unit.json` line;
   - this FINAL.
2. **`main` into the branch**, twice: `6c78f36` (`main` at `4063183`: workshops 7.1 and 2.1) and the commit after merge prep (`main` at `c7cb138`: workshop 1.1). Conflicts and how they were resolved:
   - `tools/slides-kit/registry.json`: every entry kept. The second merge left a second copy of the 2.1 entry, because 1.1 had moved it up the list; the copy was removed. The 3.1 entry is appended after 7.1's, so there are seventeen entries; against `main`, 40 lines in and 0 out.
   - `tools/slides-kit/README.md`: the `gen_scratch.py` row names both 1.1 and 3.1; every other 3.1 line is an insertion.
   - `workshop/ASSIGNMENT.md`, `FINAL.md`, `status.md`: this workshop's. The status md5 table keeps the 1.1, 7.1 and 2.1 rows.
   - `workshop/log.md`: all lines, other workshops' blocks first (7.1, 2.1, 1.1), then 3.1's.
   `build.py` on the merged tree: all seventeen registered decks at their md5s (1.1 `d14ff7e5…`, 2.1 `3e47e582…`, 7.1 `5cce4e8e…`, 3.1 `fc71d7c2…`, the thirteen references). 3.1's walk and xcheck: 131 of 131.
3. **Merge** `51345ac`: the branch merged into `main` (`c7cb138`) with `--no-ff` and pushed. Outside `unit3/`, `parts/lessons/3-1/`, `docs/handoff-3-1.md` and `workshop/`, the merge adds only the registry entry (40 lines), 13 README lines (one of them the rewritten `gen_scratch.py` row) and one line of `mockups/ui2/units/3/unit.json`.
4. **Rebuild on `main`**: `build.py --all` at `51345ac` gives every md5 above (3.1 `fc71d7c2…`, 1.1 `d14ff7e5…`, 2.1 `3e47e582…`, 7.1 `5cce4e8e…`, the thirteen references), and the tree stays clean.

For the 3.2 workshop: read `tools/slides-kit/docs/handoff-3-1.md` ("The Unit 3 color code", "The table (`ptable`)", "For the next work") and this file's "Left for later".
