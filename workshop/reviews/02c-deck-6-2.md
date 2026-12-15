# Review 02c: Slide 6, the five patterns start on the press

Step: 02c (fix round on the merged deck) · Reviewed: 2026-12-15 (session 01QHCxih) · Verdict: **accepted**. Next: merge into `main` and push, on the teacher's answer of 2026-12-15.

## Verified here (not from the report)
- **Tree:** the changes outside `workshop/` are only the brief's allowed files: `tools/slides-kit/parts/lessons/6-2/` (`sims.html`, `gen_slides.py`, `chem.js`, `facts.js`, `zoomchecks.js`, `gen_scratch.py`, `scratch-check.js`, and the generated `slides.html` and `scratch.html`), `unit6/slides-6-2.html` and `tools/slides-kit/docs/handoff-6-2.md`. No shared part, audit, `build.py`, `suite.py`, registry, README, blueprint or `unit6/index.html` changed.
- **md5s, from my own rebuild of each deck with `build.py <u> <l> --out`:** 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2 and 6.1 be282a45, all unchanged; 6.2 `d3ae7f9edff1f52db00c43714aad4fa1` (374,946 bytes, 3,278 lines), equal to the repo deck.
- **Suite record** (`artifacts/02c/suite-run.txt`): `== 6.2: 23 of 23 pass, 0 fail, 2970.4 s`. Walk and back 200 states per theme; chem 323; timing 45.75 and 45.75 min; zoom 816 states per theme; layout overlap 0 in both themes, no baseline; xcheck 103 of 103.
- **Zoom matrix** (`zoom-matrix.txt`): 24 PASS lines, 0 fails, no fail shots.
- **Searches on the repo deck:** ellipsis 0; the mole, molar mass, gram and "Unit 5" search 0.
- **Text, cue and notes diffs against `33926c8e`, read in full:** only slide 6. Five new play frames (f3, f5, f7, f9, f11) with label "the move" and the note "The press plays the move: <line>."; each start frame's cue reads "Next ▶ the move" (names no product); the rest of slide 6 renumbered (f7 to f9 became f12 to f14) with unchanged text and notes. The combustion start frame draws "fuel" and "O₂" at rest. No wording changed.
- **Frames, read:** the synthesis filmstrip (light: A and B at rest at +0 ms, the move at 150 to 600 ms, AB at 900 ms); the double replacement start frame (dark: AB and CD at rest under the line, cue "the move"); the combustion start frame (light: "fuel" and "O₂" at rest).

## Findings
None.

## Deviations of report 02c, ruled
Two extra samples in the press check (150 ms on start frames, 450 ms on play frames) and test-only fields in the sim's `meta()`: accepted. The handoff's bench count (774 to 814): accepted, a changed fact.

## Open question of report 02c, for the teacher
**Slide 18 frame 8, the weld's `pour`:** the weld drawing is hidden until that frame and starts pouring as it opens (1.6 s), so its state before the pour is not shown at rest on slide 18 (on slide 3 it is). The same kind of remark as slide 6; not changed. It goes to the teacher with the merge report.
