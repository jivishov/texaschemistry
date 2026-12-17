# Review 02: Final step for deck 6.4

Step: 02 · Lesson: 6.4 · Reviewer: orchestrator · Date: 2026-12-16 · Verdict: **accepted with one fix round (02a)**

## Verified here

- **Tree:** `git status --short` lists only the brief's files:
  - `unit6/blueprint.html`;
  - `tools/slides-kit/README.md`;
  - `tools/slides-kit/docs/handoff-6-4.md` (new);
  - `workshop/reports/02-final-6-4.md` (new);
  - `workshop/artifacts/02/` (new).
  - No lesson part, deck or registry change.
- **Blueprint:**
  - `git diff --numstat` shows `7	7`;
  - md5 `1aaeaa3aacb9f3ca3a828aeb13f78a5c`, 63,156 bytes, no CR;
  - the diff equals my scratch diff (`xcheck-ref/blueprint-scratch-diff.txt`) apart from the two header lines.
- **xcheck:** re-run here on the real blueprint with the final light walk, **123 of 123**.
- **md5s:** `build.py --all` re-run here.
  - The ten reference decks are byte-identical.
  - 6.4 stays `6304c51deec914c3d57f4e020f518264`.
  - `git status` is unchanged by the rebuild.
- **Final suite** (`suite-run.txt`): `== 6.4: 23 of 23 pass, 0 fail`, theme both, matrix on.
  - Zoom matrix: 12 of 12 combinations per theme, 4,188 states each, 0 fails.
  - Layout overlap: 0 in both themes.
  - chem: 286 light (suite) and 286 dark (own run).
- **Contrast** (`contrast.txt`, both themes): every text and mark at or above its gate, except the named items:
  - dark carbon;
  - tinted fills carried by their outlines (snack tokens, balance pans, gallon bars);
  - options dimmed to 0.4 by the shared style.
- **Dark frames viewed at full size:** slides 2, 10, 11 (`mm`), 12 (`wp/asmoles`) and 17 (`prod`). The colors are as plan revision 2a sets them: setup-line fractions in quantity colors, `--muted` factor on the arrow, `--bad` strikes, the ring, EPA's bar absent on `prod`.
- **README:** 9 lines added, 3 changed. Each names 6.4 where 6.3 is named; the markers line matches the registry.
- **Handoff** (`docs/handoff-6-4.md`, 294 lines): read in full and checked against the plan and the deck.
  - The timers are on slides 3, 9, 13, 14, 19, 21 to 23 and 24, at 60, 60, 90, 90, 240, 30/60/90 and 180 s. They match the deck.
  - The answer-letter tallies match.
  - The call numbers 1 to 23 match plan section 6.
  - The period minutes sum to 45.75 and 44.25.
  - The gallon arithmetic matches the reading.
- **Artifacts:** JPEG only, none over 800 KB, no model names.

## Finding (fix round 02a)

- **F1. A wrong percentage in the handoff** (`docs/handoff-6-4.md`, the gallon paragraph): "EPA's 8,887 g is 7.7% above the model".
  - 7.7% is the model's shortfall against EPA: (8.887 − 8.20) ÷ 8.887. EPA is about 8.4% above the model: 8.887 ÷ 8.20.
  - The deck itself is right. Slide 18 says "The model is about 8% lower", its notes compute (8.887 − 8.20) ÷ 8.887 = 7.7%, and slide 24's "about 8% more" is EPA against the model (8.4%, about 8%).
  - Only the handoff sentence is wrong. A later deck that copies it would teach the wrong base.

## Rulings on the report

- **Deviations 1 to 5:** accepted. Seven extra dark frames; the scene checked on slide 8 only (slide 9 has none); the legend icon read as a sphere symbol; scratch tools in `artifacts/02/tools/`; no commit, as the step ran in-session.
- **Open question 1, the legend's "O" icon at 4.40 : 1:** accepted. It is 34 px bold, which is large text (3 : 1), and the same rule appears in every lesson CSS from 5.1 on.
- **Open question 2, options dimmed to 0.4:** accepted. This is the shared style, accepted in 6.1 to 6.3.
- **Open question 3, dark carbon:** the named limitation, unchanged.
- **Open question 4, `chem` runs only light in a suite run:** correct, and outside this workshop, because it needs a shared `suite.py` change. It is recorded in `FINAL.md` as a follow-up for the kit.

## Next

Fix round 02a: the one handoff sentence. Then `FINAL.md`.
