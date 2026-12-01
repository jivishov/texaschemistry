# Brief 02: Final: two note fixes, the blueprint's 5.2 numbers, both themes with the zoom matrix, the kit records

Step: 02 · Kind: final (with a small notes section) · Lesson: 5.2 · Effort: extra-high · Time box: the items listed here only, no refactoring, no redesign of any animation or slide

## Goal
The 5.2 deck passes every audit in both themes with the full zoom matrix. The blueprint's 5.2 numbers match the deck, so xcheck passes in full for 5.2 and still passes for 5.1. Slide 12's notes and screen-reader label name the 10 cm scale bar, and slide 11's note matches its frames. The kit's README and a handoff note record 5.2. 4.1, 4.2 and 5.1 stay byte-identical, since no shared part changes. The teacher has said "no remarks" on review 01d's slides and "make it live"; after this step the orchestrator writes FINAL.md and publishes.

## Read first
1. `workshop/RULES.md` sections 3, 4, 7, 10 and 11; `workshop/KIT.md`; `workshop/ASSIGNMENT.md` (judgment calls 3 to 5).
2. `workshop/reviews/01d-bench-line-and-guides.md` (F4) and `workshop/reviews/01a-ions-caption-isotope.md` (F5).
3. `workshop/plan/5-2.md` section 5's closing "Blueprint alignment" line, section 9 (Files) and section 10 (Verification).
4. `tools/slides-kit/README.md`: the xcheck Unit 5 form and the registry table. `tools/slides-kit/docs/handoff-5-1.md` is the form of a handoff note.
5. `unit5/blueprint.html`: only section `l52` and the matrix row that names "Deck 5.2". The xcheck log `workshop/artifacts/01d/deck/logs/xcheck.log` lists the 14 lines that read the old numbers.
6. The 5.1 precedent for the blueprint: `git show fe8375b -- unit5/blueprint.html` (read only; numbers only, 7 lines).

## Build

### A. Notes and screen-reader label (`parts/lessons/5-2/gen_slides.py` only; no on-screen text changes)
A1. **Slide 12, the stale ruler (review 01d F4).** Replace exactly these three texts:
- In the `s12-sim` `aria-label` (line 326): "drawn to one scale on a 20 cm ruler." → "drawn to one scale, with a 10 cm scale bar."
- In the slide note (line 341): "drawn to one scale with a 20 cm ruler" → "drawn to one scale with a 10 cm scale bar".
- In the `bench` frame note (line 342): "drawn to one scale on a 20 cm ruler." → "drawn to one scale, with a 10 cm scale bar."

The zoom unit's name "the ruler" stays, because `zoomchecks.js` names it and students never see it. Afterwards, grep the 5.2 lesson parts for "20 cm" and "ruler". List every remaining hit in the report and change nothing else.

A2. **Slide 11's note (review 01a F5).** Line 314: "The caption shows while the inset draws neutral atoms beside the ions." → "The caption shows while the inset draws the neutral Na and Cl atoms."

### B. Blueprint numbers (`unit5/blueprint.html`; numbers only, the Unit 5 form; no prose change)
B1. Deck line in `l52`: "Deck: 22 slides. Checkpoints 16 to 19, predictions revisited 20, CER exit ticket 21, self-rating 22." → "Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
B2. The `l52` objectives table, Slides cells:
- 5.2.1 "5 to 10, 15" → "6 to 13";
- 5.2.2 "11, 12" → "15, 16";
- 5.2.3 "13, 14" → "17 to 19".

B3. The matrix row "C.8(A) molar mass and grams": "Deck 5.2, slides 5 to 15; Deck 5.3, slides 5 to 8" → "Deck 5.2, slides 6 to 13, 15 to 19; Deck 5.3, slides 5 to 8". The 5.3 part is unchanged.

B4. Then grep `l52` for any other "slide N" mention of the old deck. List each in the report without changing it.

xcheck must then pass in full for 5.2 and still pass in full for 5.1. If a line still fails, report its text; do not loosen xcheck.

### C. Rebuild and the suites
C1. Run `python3 tools/slides-kit/build.py 5 2`, then `build.py --all`. 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4` and 5.1 `f5bdd830591d8d23583af5409ad4dc98` must be unchanged. If one changed, stop and report.
C2. Bench: build with `build.py 5 2 --scratch --out <scratchpad dir>`. `scratch-check.js` must pass. Walk, fonts and layout on the scratch build must pass in the dark theme with 0 overlaps (the light theme passed in 01d).
C3. Deck: run `suite.py 5 2 --theme both --matrix` with an output folder in the scratchpad. Every audit must PASS in both themes:
- layout: 0 intersections, no baseline, in both themes;
- zoom: the full viewport-and-scale matrix, 0 fails;
- xcheck: all lines pass;
- contact and zoom sheets in both themes.

C4. Run `suite.py 5 1 --only xcheck`: all lines pass (the blueprint changed).

### D. Kit records
D1. `tools/slides-kit/README.md`: name `unit5/slides-5-2.html` wherever the README lists the built decks or the handoffs, in the form it uses for 5.1. Add one line pointing to `docs/handoff-5-2.md`. Nothing else.
D2. `tools/slides-kit/docs/handoff-5-2.md` (new): a short handoff in the form of `handoff-5-1.md`. It covers:
- the clicker map pointer;
- the seven animations with their stages;
- the live stages and reduced-motion behavior;
- the Unit 5 color code (light and dark values);
- the inside-the-borders check of 01c (`INSIDE` M 16, P 10, ROW 4) and how a new animation declares its boxes;
- the known limitations (review 01d F5; any item from the reports' open questions still open);
- the blueprint form.

Keep it to one screen of text, with no paths outside the repo.
D3. `registry.json`: no change expected. If a field must change, say which and why.

## Verify
V1. C3's suite tables for both themes (verdict lines), the matrix summary line, and the xcheck lines for 5.2 and 5.1.
V2. The `scratch-check.js` and `chem.js` PASS lines; counts should be unchanged.
V3. md5s, before and after:
- `unit5/slides-5-2.html`: before `5870cca625b9fa18358047d4f7993a1f`.
- 4.1, 4.2 and 5.1: unchanged.
- `unit5/blueprint.html`: before and after, with `git diff --stat unit5/blueprint.html` (numbers only, on the five lines of B1 to B3).

V4. Artifacts under `workshop/artifacts/02/`: JPEG at most 800 KB each, text logs, no PNG or PDF, no per-press folders.
- `sheets/`: the contact and zoom sheets of both themes.
- `logs/`: every audit log of the final run in both themes, the matrix log, `overlap-light.txt`, `overlap-dark.txt`, and both xcheck logs.
- `crops/`: full frames at 1920 × 1080 in the dark theme of slide 5 (the legend), slide 12 frame 7, slide 2 frame 4, slide 10 frame 1, slide 11 frame 2 and slide 17's last frame.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/5-2/gen_slides.py` (A1 and A2 only) and its written `slides.html`;
  - `unit5/slides-5-2.html` (built, never hand-edited);
  - `unit5/blueprint.html` (B1 to B3 only);
  - `tools/slides-kit/README.md` (D1 only);
  - `tools/slides-kit/docs/handoff-5-2.md` (new);
  - `tools/slides-kit/registry.json` (only if D3 says so);
  - `workshop/reports/02-final.md` and `workshop/artifacts/02/**`;
  - `workshop/log.md` (append one line) and `workshop/status.md` (turn back to the orchestrator).
- **Off limits:** `parts/shared/`, `audits/`, `build.py`, `suite.py`, `split_parts.py`, `sims.html`, `css.css`, `facts.js`, `chem.js`, nothing under `unit4/`, `unit5/index.html`, the plan, the lesson sheet, RULES, KIT and PROTOCOL.
- **Git:** no git state changes (no add, commit, stash, checkout or branch). The orchestrator commits after the review.
- **Old decks:** never open `unit5/old-slides/slides-5-2.html` or any other old deck.
- **Shared parts:** a shared-part change would mean rebuilding and re-auditing every registered deck with the matrix, and this brief forbids it. If something seems to need one, stop and report the need instead.
- **Failures:** if an audit fails for a reason outside this brief, report it with its log line. Do not loosen a gate.

## Report
`workshop/reports/02-final.md` from `templates/report.md`, with:
- items A1 to D3, with the exact wording now in the deck and the blueprint;
- the suite tables (both themes, matrix on);
- the xcheck lines;
- md5s before and after;
- `git status --short`;
- deviations with reasons, and open questions.

Stop and report.
