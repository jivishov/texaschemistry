# Brief 02a: Slide 8's footer on one line (deck 6.5)

Step: 02a · Lesson: 6.5 · Effort: high · Time box: about 45 minutes, no refactoring · Scratch: `/tmp/claude-0/s/848291009193/scratchpad/impl02a`

The teacher's word (verbatim): "Fix slide 8 footer first". Review 02 accepted step 02; this round changes one footer string and the two handoff lines that describe it. Nothing else.

## Done means
- Slide 8's footer section line fits on one line on all 8 of its frames, in both themes. No other frame of the deck wraps its footer.
- The deck changes by exactly one line (slide 8's `data-ref`).
- `suite.py 6 5 --theme both --only walk,back,layout,xcheck,contact` passes, xcheck **131 of 131**.
- The eleven reference decks stay byte-identical.
- Report `workshop/reports/02a-footer-6-5.md` written. Do not commit.

## Why it wraps (measured by the orchestrator)
- The footer is a grid `minmax(0,1fr) auto minmax(0,1fr)` (`parts/shared/01-head.html`, `#foot`), so `#sec` gets half of what the centered cue leaves.
- On s8f7 the cue "Next ▶ slide 9: Flask 2, calculated" is 448 px wide. That leaves `#sec` 512 px (1600 − 80 padding − 48 gaps − 448, halved).
- "Limiting reactants · Reading §6.5.1 and §6.5.2" needs 535 px at 26 px. "Limiting reactants · Reading §6.5.1, §6.5.2" needs 488 px.

## Items

1. **The footer reference.** In `tools/slides-kit/parts/lessons/6-5/gen_slides.py`, slide `s08`, change the reading reference `'Reading §6.5.1 and §6.5.2'` to `'Reading §6.5.1, §6.5.2'`.
   - This is the comma form of accepted decks 5.3 (slide 13) and 5.5 (slide 14).
   - Keep the section label "Limiting reactants", the slide 9 title and every cue as they are. Slides 14 and 19 keep their "and" form; they do not wrap.
   - xcheck's `covers()` reads every objective id in the reference, so slide 8 still carries 6.5.1 and 6.5.2.
   - Rebuild with `python3 build.py 6 5`.
2. **The handoff,** `tools/slides-kit/docs/handoff-6-5.md`:
   - In the bullet "xcheck reads footers only" (about line 253), the quoted footer becomes "Reading §6.5.1, §6.5.2". State that it is R1 of review 01 (step 02), in the comma form of 5.3 and 5.5 (fix round 02a), which keeps it on one line.
   - Delete the limitation bullet "Slide 8's last frame wraps its footer section line to two lines …" (about lines 262 to 264).
   - Change no other line. If any other line quotes the old footer, change it the same way and report it.

## Verify
1. `git diff --numstat` shows 1 1 for `unit6/slides-6-5.html`, `parts/lessons/6-5/slides.html` and `parts/lessons/6-5/gen_slides.py`. The deck's changed line is `s08`'s `data-ref` only. Record the new deck md5 and size.
2. **Footer wrap scan:** run step 02's scratch tool `/tmp/claude-0/s/848291009193/scratchpad/impl02/tools/footwrap.js` (copy it into your scratch; adapt only its paths) on the new deck, all 168 frames, light and dark, at 1600 × 900. Expected: 0 frames with a wrapped footer line in 6.5, and slide 8's `#sec` one line high on f0 to f7. Save the output as `workshop/artifacts/02a/footer-wrap.txt`.
3. `python3 suite.py 6 5 --theme both --only walk,back,layout,xcheck,contact --out <scratch>/suite`. Expected: every line PASS; layout overlap 0 and clipped text 0 in both themes; xcheck 131 of 131. Copy `suite-run.txt` and the logs to `workshop/artifacts/02a/`. Convert the four contact sheets to JPEG, split at row boundaries as in step 02, each under 800 KB, into `workshop/artifacts/02a/sheets/`. No PNG.
4. Two full frames of s8f7 at 1600 × 900, light and dark, settled under reduced motion, JPEG, in `workshop/artifacts/02a/frames/`.
5. `python3 build.py --all`: the eleven reference md5s equal the table in `workshop/status.md`; 6.5 has the new md5. Save the output as `workshop/artifacts/02a/build-all.txt`.
6. `grep -c "…" unit6/slides-6-5.html` gives 0.

## Allowed `git status`
- `tools/slides-kit/parts/lessons/6-5/gen_slides.py`, `tools/slides-kit/parts/lessons/6-5/slides.html`, `unit6/slides-6-5.html`
- `tools/slides-kit/docs/handoff-6-5.md`
- `workshop/reports/02a-footer-6-5.md`, `workshop/artifacts/02a/`

Anything else is a deviation to report. Do not touch the blueprint, `xcheck.js`, the README, the registry, `unit6/index.html` or any shared part. Never open `unit6/old-slides/slides-*.html`, `unit4/old-slides/*`, `unit5/old-slides/slides-*.html` or `unit6/slides-6-6.html`.

## Report
`workshop/reports/02a-footer-6-5.md` with the sections Done, Verification, Repo state (md5s and `git status --short`), Deviations and Open questions, as report 02.
