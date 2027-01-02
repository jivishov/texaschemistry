# FINAL: Unit 2, Lesson 2.4 deck (Light and the quantized atom)

## The workshop
- **Branch:** `claude/workshop-unit2-2-4`, made from main `233f5eac`. After the pause it merged main `f919d9a9` once, at
  `362c9c2c`; that main held decks 1.2, 3.3 and 10.1, the 3.2 change and the 8.1 title fix.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote:
    - the lesson sheet;
    - the plan, with its fidelity review (its own pass and an independent reviewer) and revision 2;
    - briefs 01, 01a, 01a-resume, 01b and 02;
    - the reviews of the plan, the bench, the deck, fix rounds 01a and 01b, and the final step;
    - the gate message, the merge of main, the merge prep and this file.
  - Two implementer agents did the building.
    - The first built the bench and the deck (step 01). It was stopped by the teacher's pause during fix round 01a, and its work was
      committed as WIP `aa669858`.
    - The second verified that round after the resume, then ran fix round 01b, final step 02 and round 02a (two figures in the
      handoff).
- **The teacher's word:** the session that started this workshop, `session_01QHCxikrnbo4yQrit3GAVzQ`, relayed four messages, and
  those counted as the teacher's word:
  - the start message, with its notes and the screen rule;
  - the pause (2026-12-26 06:35 UTC);
  - the resume (2027-01-01 23:30 UTC);
  - the reply to the gate (2027-01-02 01:52 UTC).
- **The rejected deck:** the old `unit2/slides-2-4.html` (md5 `51fffad00fe4c9751c0d87a8e1265960`) was moved unread to
  `unit2/old-slides/slides-2-4.html` at setup and never opened. `unit2/slides-2-5.html` was left alone.
- **Process slips,** none with any effect beyond what is listed:
  - In round 01b the implementer once ran an empty heredoc in a Bash command. It ran nothing, and the gate reply repeated the rule.
  - The resume asked for a send_later self-reminder. Auto mode refused it, it was not retried, and the gate reply said none was
    needed.
  - Review 01 missed the two-row name crops on slides 8 and 12. Review 01a caught them, and round 01b fixed them.

**Status:** merged into `main` on 2027-01-02 as merge commit **`bb99acec`**. It was a `--no-ff` merge of branch commit
`7d347b4a` on top of main `f919d9a9`, which had not moved since the branch merged it at `362c9c2c`.
- Deck md5 `14287729dc7c2e90bd70fa172a34b346`.
- Final suite 23 of 23 in both themes, with the full zoom matrix and the strict flags. Review 02 accepts step 02.
- All 37 registered decks rebuild byte-identical on the merged tree, and the registry has 37 entries, each once.

The teacher's reply to the gate, 2027-01-02 01:52 UTC:

> "accept. Run step 02. I read the three light contact sheets and recomputed the numbers [...]. All correct. The drawings (stove,
> burner and loop, spectroscope row, ladder and drops, strips) make sense. Judgment calls 1 to 5 and 7 stand (gate md5
> a6f5d064be487f596aa0c47b09d76058). 1. Judgment call 6: yes. On slide 6 f2, drop the visible band's zoom part that repeats the
> bar's zoom [...]. The widow on slide 2 f3 stays."

The same reply allowed the merge into main after step 02 without a further gate, on two conditions: that the final suite passed and
that the orchestrator's review accepted the step. Both hold.

## Changed after the gate
The deck changed twice after the gate. No word and no pixel at rest changed: in the final suite's walk, dark matches round 01b
139 of 139, and light 138 of 139, the one being slide 13 f1's known one-level row.

1. **Slide 6 f2, the visible band's zoom part dropped** (the teacher's call 6).
   - The band's part, widened to the bar by the kit's crop, gave the bar's picture again, so the frame now cycles 10 zooms instead of
     11.
   - The band part stays on slide 6 f0, slide 8 and slide 12, where the names sit on two rows and it shows the lower row.
   - `zoomchecks.js` and a `facts.js` row check both cases.
2. **Slide 2 f0 and f1, "the pot" zoomed whole** (step 02's crop probe, a projector-size finding).
   - **Problem:** the part stopped above the grate arms and cut the pot across its body. No audit caught it: the zoom audit measures
     text only.
   - **Fix:** one clear-filled path over the pot in `sims.html`, which draws nothing. The kit's `fitCrops` now counts the whole pot as
     the part's own.
   - **Check:** `facts.js` `potPartsGeo` runs on every stove stage, in the bench and in chem.

After the gate the step also changed:
- the Slides links and `unit.json`;
- the README lines;
- the handoff, which is new;
- this file.
The blueprint needed no change.

Before and after shots are in history at `314419c1`, in `workshop/artifacts/02/item7/` and `crop/`.

## What is on the branch

### The deck, `unit2/slides-2-4.html`
It replaces the rejected deck. It is the fourth rebuilt Unit 2 deck. It keeps the Unit 2 color code, with 2.2's `--neu` and
`--glow`, and adds the lesson tokens `--h-glow` and a dark `--e`; every visible wavelength is drawn in 2.1's `wl2rgb`, with a false
color for UV.
- **Size:** 25 slides and 139 frames.
- **Periods:** two, as the blueprint's lesson map gives it. Slides 1 to 12 run 36.75 min, and slides 13 to 25 run 43.75 min.
- **Animations:** nine (`stove`, `fireworks`, `emSpectrum`, `waves`, `photons`, `flame`, `scope`, `levels`, `prints`), with 45
  stages. Five stages play for 1 s each: the stove's spill, the waves' pass, the photons' fade, and the drops 3 → 2 and 4 → 2.
- **Checks:** 13 graded checks on 11 slides.
  - Period 1 answers: B, C, A, C, B, A, C.
  - Period 2 answers: B, C, A, B, C, A.
  - There are 3 Predict-now questions (B, C, A), answered on slide 23.
  - The registry says `"checks": 11` because xcheck counts the slides that hold a check.
- **Worked examples:** two I do / we do / you do sets, c = λf on slide 8 and E = hf on slide 10, plus the drop-to-line set on slide
  17.
- **Closing slides:**
  - the checkpoint routine and three checkpoints on 19 to 22;
  - the predictions and the CER exit ticket on 23;
  - the self-rating on 24;
  - "Next" on 25: the three missions and "Next lesson: Arranging electrons".
- **Hook and launch:** the hook is "Salt in the flame": salty pasta water spills onto a blue gas flame and turns it yellow-orange.
  Fireworks colors and the driving question follow. Slide 1 picks up 2.3's thread, "Light and the quantized atom".
- **The drawings, each checked at full size for physical sense, with bench geometry assertions:**
  - the stove, with the flame ring past the pot's bottom, the grate and the pot;
  - the EM spectrum bar and its six sources;
  - the two waves at 2 : 1;
  - the photon beams and packets;
  - the lamps and the dye card;
  - the burner with its wire loop in the flame;
  - the spectroscope row: bulb, slit, tube, grating and eye;
  - the hydrogen ladder to scale above a break, with its drops;
  - every line strip at its wavelength.
- **Build:** made by `python3 tools/slides-kit/build.py 2 4` and never hand-edited.
- **md5 `14287729dc7c2e90bd70fa172a34b346`** (349,083 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `4767d1eb…` | first build (bench first, then the deck) |
  | 01a | `6fb654a6…` | review 01's three fixes: the n = 6 drop's zoom no longer shows "n = 5" at its start; the dental X-ray's zoom no longer takes in "UV lamp"; slide 18's notes on the 587.6 nm line |
  | 01b | `a6f5d064…` | review 01a's two fixes: the bar, visible band and marker zoom parts of slides 8 and 12 hold every region name whole; the dark lamp's filament reads (it was 1.02 : 1). Accepted at the gate |
  | 02 | `14287729…` | the two changes above: no band part on slide 6 f2 (`f97b23a9…` after this alone), and the whole pot in its zoom on slide 2 f0 and f1 |

### The lesson parts, `tools/slides-kit/parts/lessons/2-4/`
- **`sims.html`:** the nine animations and their 45 stages.
- **`css.css`:** 2.4's layouts.
- **`gen_slides.py` and `content24.py`:** these write `slides.html` and `budget.json`.
  - `content24.py` has the no-break helpers and `eqline()`.
  - `sig()`, `P()` and `nm_m()` give three significant figures, each step from the rounded value.
- **The checks:**
  - `chem.js` has 94 checks, with `facts.js` re-deriving every value from the reading's data;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`) has 1,103 assertions on all 45 stages in each room the deck
    gives them, including every drawing's geometry and the zoom part rules.

### Other files
- **The registry:** one new entry, 2.4: form `unit2`, section `l25`, next `case`, `checks` 11, periods `[[1,12],[13,25]]`. It has
  37 entries, each once.
- **The blueprint, `unit2/blueprint.html`:** unchanged. The 2.4 block already said "Deck: 25 slides".
- **`unit2/old-slides/README.md`:** a line for the moved deck, and 2.4 added to the list of rebuilt decks.
- **`tools/slides-kit/README.md`:** additions only, 2.4's lines beside 2.3's (8 lines).
- **`tools/slides-kit/docs/handoff-2-4.md`:** new. It covers:
  - the deck facts, the checks and the clicker map;
  - the animations and the rest-capture rule;
  - the color code, with contrast in both themes;
  - the drawings and their assertions;
  - the zoom part rules, the data, the Unit 2 form and the layout lessons;
  - what 2.5 reuses;
  - a section for the kit's owner (below).
- **The Slides links are on:**
  - the Unit 2 page's 2.4 tile;
  - the lesson page's top-bar button;
  - `"2.4": "slides-2-4.html"` in `mockups/ui2/units/2/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews.
  - Its `artifacts/` folder is removed in the merge prep.
  - Its files stay in history at `314419c1`: the bench, contact and zoom sheets, the md5 tables, the contrast tables,
    the crop probe's montages and triage, and the suite logs.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 2 4 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,675.4 s) on deck
  `14287729`.
  - **Walk:** 139 of 139 frames at rest in both themes, 0 at the ceiling. Back passes 139 of 139 in both.
  - **Zoom:** 662 states in each theme, with a minimum fill of 62%. 0 bare-text lines are out in 1,757 re-flowed states.
  - **Matrix:** 12 cells per theme, 281 states each (3,372 a theme), 0 fails and 0 gap warnings in both themes.
    - The cells: tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25 and ×1.5.
    - By class, in each theme: tablet 843, laptop 1,686, projector 843.
  - **Layout:** 0 overlaps and 0 clipped in both themes.
  - **Other audits:**
    - chem passes 94 (light in the suite, dark run alone), and the bench 1,103 of 1,103;
    - timing gives 36.75 and 43.75 min;
    - click covers 13 checks and 3 Predict-now questions with 64 assertions;
    - keys 48, print 18 PDF pages, supgap 74 pairs, and readability, fonts, render3d and extras pass.
  - **xcheck:** 107 of 107.
- **Crop probe:** deck 1.2's probe (in history at `ee5a2d3f`), run in light at 1920 × 1080 over 662 zoomed states.
  - 222 states are clipped and 65 show ink at an edge.
  - 2 were real cuts, the pot, and both are fixed.
  - The other 63 are whole objects with lines crossing the edge by design, triaged by the implementer and checked by the
    orchestrator.
- **Dark theme:** the suite with the matrix off gave 17 of 17 before the final run. The dark sheets read cleanly.
- **Contrast:** the lowest slide text the lesson sets is 5.90 : 1 in light and 6.96 : 1 in dark. The exceptions come from the
  shared kit (see Open items).
- **Numbers:** every number on screen was recomputed by the orchestrator in reviews 01 and 01a, and again by the teacher at the
  gate, with c = 3.00 × 10⁸ m/s and h = 6.626 × 10⁻³⁴ J·s.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 36 other registered decks rebuild byte-identical to main.

## Open items
- **Line ends:** slide 2 f3's last word ("from?") is alone on its line. It stays, as the teacher's reply says.
- **Slivers at a zoom part's edge,** cosmetic, no object cut short:
  - slide 11 f5's chip zoom shows a 2 to 3 px line above the chip's top right, the dye card's bottom edge (at rest the card sits
    about 3 px above the chip);
  - the lamp row above it shows the chip's top outline at its bottom;
  - slide 2's pot zooms show the "salty pasta water" leader's shaft at the left edge, its arrowhead whole.
- **Slide 11's dye card** is one card with two patches, so each lamp row's zoom opens the card's frame where the rows meet. Each
  patch and its label is whole. Accepted as by design.
- **For the kit's owner** (`docs/handoff-2-4.md`, "For the kit's owner"; nothing in parts/shared or the audits was changed):
  - **(a) Stepped-back wrong options:** the shared runtime's opacity 0.40 gives 1.85 to 3.49 : 1 in light and 2.44 to 3.41 : 1 in
    dark. 4.5 : 1 for all of them takes an opacity of about 0.86.
  - **(b) The Unit 2 legend's white "O" on `#e3332a`:** 4.40 : 1. `#d42f27` would give 4.96, and black 4.77. This is a call for
    decks 2.1 to 2.5 together.
  - **(c) Slide 13 f1:** one anti-aliased row reads 242 or 243 from run to run. It is invisible and the cause was not found.
  - **(d) The crop code:** `enclose` widens a part to a box whose centre it holds, `apart` grows one of two parts that share a
    corner, and `fitCrops` counts an ellipse as max(rx, ry) each way. Each needed a lesson-side workaround. No audit finds a crop
    that cuts a drawing; only the crop probe did.
- **Deck not yet rebuilt:** `unit2/slides-2-5.html` is still the pre-rebuild deck.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of
`workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.

What was done, 2027-01-02:
1. **Fetch:** main was still `f919d9a9`, already merged into the branch at `362c9c2c`, so no second merge of main was needed.
2. **Merge prep:** `workshop/artifacts/` removed (`5053447c`; in history at `314419c1`), and `unit2/old-slides/README.md` lists 2.4 as
   rebuilt (`7d347b4a`).
3. **Rebuild on the merged tree:** `build.py --all` gives 37 decks and a clean tree. The 36 others are byte-identical to main
   `f919d9a9`, and 2.4 is `14287729`. The registry has 37 entries, each once; main's 36 are unchanged.
4. **Merge into main:** `git merge --no-ff` gave **`bb99acec`**, pushed. Its tree equals the branch's (`7d347b4a`).
