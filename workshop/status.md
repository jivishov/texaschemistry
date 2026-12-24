turn: implementer (in-session agent, extra-high effort)
step: 01 (animations and deck), brief workshop/briefs/01-deck-7-2.md
waiting_for: workshop/reports/01-deck-7-2.md, then orchestrator review 01
resume: read this file, ASSIGNMENT.md, log.md, lessons/7-2.md, plan/7-2.md (revision 2), reviews/00-plan-7-2.md, the newest brief, report and review; if the implementer was stopped, read its progress note at /tmp/claude-0/s/811146708066/scratchpad/impl01/progress.md (lost if the container was reclaimed) and the WIP commits on the branch, then resume it with the same brief

## Handoff to a new orchestrator session

**Current, 2026-12-24, step 01 started:** plan revision 2 is the fidelity-reviewed plan (reviews/00-plan-7-2.md: 12 own findings and 28 from an independent reviewer, all folded in but one declined nit). The rejected deck was moved unread with `git mv` to `unit7/old-slides/slides-7-2.html` (md5 e35591176a6048757a6ce7e57ff6f59d, unchanged). Brief 01 is with the implementer; the orchestrator pushes WIP checkpoints of its files during the build. `origin/main` moved to 4063183 (deck 2.1 merged: a registry entry and an additive xcheck form); not merged into this branch yet, which is done at merge time as the start message says.

**Current, 2026-12-24, step 00 setup:** workshop unit 7, lesson 7.2 Gas pressure (in-session, lean; base `main` b977c9c; branch `claude/workshop-unit7-7-2`, ASSIGNMENT judgment call 1). The managing session `session_01QHCxikrnbo4yQrit3GAVzQ` runs this workshop for the teacher: message it at every gate (branch, commit, deck md5, sheet paths, judgment calls, open items); its replies are the teacher's word; never merge or push to main until it says so. Parallel workshops for Units 1, 2 and 3 run on their own branches: keep changes outside `unit7/`, `tools/slides-kit/parts/lessons/7-2/` and `workshop/` small and additive (ASSIGNMENT "parallel workshops"). The fourteen registered decks rebuild byte-identical with `build.py --out`; the unit6 xcheck form reads section `l72` in a dry run. The rejected deck `unit7/slides-7-2.html` (md5 e35591176a6048757a6ce7e57ff6f59d, 963,220 bytes) is never opened; the build step moves it to `unit7/old-slides/`.

### Reference md5s (must stay)

| deck | md5 |
|---|---|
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
