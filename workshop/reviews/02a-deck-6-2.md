# Review 02a: The teacher's six remarks on deck 6.2

Step: 02a (fix round on the final deck) · Reviewed: 2026-12-14 (session 01QHCxih) · Implementer delivery committed as 0be2a32. The parts and the deck were already in the WIP snapshots 7a4ce33 to 536d22a; this run added the final verification, the report and the artifacts. · Verdict: **accepted**. Two gaps carry into fix round 02b with the fidelity review's findings.

## Verified here (not from the report)
- **Tree:** since brief 02a (b1d276d), the changes outside `workshop/` are only the brief's allowed files:
  - `tools/slides-kit/parts/lessons/6-2/` (`sims.html`, `gen_slides.py`, `css.css`, `facts.js`, `chem.js`, `zoomchecks.js`, `scratch-check.js`, `gen_scratch.py`, `budget.json`, and the generated `slides.html` and `scratch.html`);
  - `unit6/slides-6-2.html`;
  - `tools/slides-kit/docs/handoff-6-2.md`.

  No shared part, audit, `build.py`, `suite.py`, registry, README, blueprint or `unit6/index.html` changed.
- **md5s, from my own rebuild of each deck with `build.py <u> <l> --out`:**
  - 4.1 ebd342f1, 4.2 c3fa219a, 5.1 f5bdd830, 5.2 6e65af0f, 5.3 44876806, 5.4 adb1eab7, 5.5 4c00c2f2 and 6.1 be282a45, all unchanged;
  - 6.2 895b03afa64bf706d6105625e7e90a1d (370730 bytes, 3249 lines), equal to the repo deck. I also rebuilt it at the start of this session, before the run, and got the same md5.
- **Suite record** (`artifacts/02a/suite-run.txt`): `== 6.2: 23 of 23 pass, 0 fail, 2829.3 s`. Read line by line:
  - walk and back: 195 states per theme;
  - zoom: 791 states per theme;
  - layout overlap: 0 in both themes, with no baseline;
  - chem: 308;
  - timing: 45.75 and 45.75 min;
  - xcheck: 103 of 103.
- **Zoom matrix** (`zoom-matrix.txt`): 12 of 12 combinations per theme, 279 zoomed states each, 0 fails.
- **Searches on the repo deck:** ellipsis 0. The mole, molar, mass, gram and "Unit 5" search: 0 hits.
- **Blueprint:** unchanged. It carries no 6.2 period minutes, so period 1 moving from 45.5 to 45.75 min needs no blueprint line; xcheck 103 of 103 agrees.
- **Frames, read in full:**
  - slide 11 at start, before and after: the four H now sit around the C, with none over its face (the S4 view of the ruling);
  - slide 9 f0 and f4 (light): each compound on one row, its badges level on top, and Cl₂ and Br₂ raised clear of the badges;
  - slide 18 f9 (light): two sleepers with a clear gap, and the weld reads;
  - slide 3 trim (dark): the weld band, the leader and the badge read;
  - slide 7 f6 (light) and f7 (dark): the `mgo` scene, the badges, the band and the burning magnesium card with its badge.
- **Dark contact sheet, part 1 a:** read across slides 1 to 8.

The frames of items 1, 2, 3, 4 and 6 were read in the mid-run review of 2026-12-11 (log) and are not repeated here.

## Findings
- **F1 (rule, carried to 02b item 1): slide 7 f8, the rule frame, shows the `mgo` scene without its safety badge.** The burning magnesium card compacts to its title when the rule card arrives, and its badge goes with it. This breaks plan section 7 ("a badge … on every frame that shows that reaction"), and the brief's "shown once per frame" applies to it. Report 02a's Deviation 4 kept `mgo/form` on f8 but did not check the badge. The independent fidelity review found it, and I confirmed it in the deck's frame list (`{show:"s07-rule"}` with the `mgo/form` stage kept).
- **F2 (to settle in 02b item 1): slide 7 f7 disagrees between two records.** The dark contact sheet (`contact-dark-1-a.jpg`, shot `040-s7f7`) shows the burning magnesium card compacted, with no badge. `frames/after-dark-s7f7.jpg` shows the card whole, with its badge. The implementer is asked to find the settled state and to assert the badge on f5 to f8 at the walk's viewport.

Neither finding is a chemistry or wording error, and neither blocks accepting 02a: both are fixed in 02b before the merge.

## Deviations of report 02a, ruled
1. **Methane:** accepted, by the ruling of 2026-12-11. The turn is (132, 196, 76), with the two back H at 0.766 and 0.769 named in `FLOOR_EXC` at 0.76. HEAD's stale entries are removed.
2. **Slide 7's `c3 tight` band:** accepted. Font sizes are unchanged.
3. **No hcl "Simulation only." on slide 7 f5 to f8:** accepted. The picture there is the card's own reaction.
4. **The rule frame keeps `mgo/form`:** accepted, with F1: the badge must stay with it (02b).
5. **The `mgo` bend:** accepted (overlap rule).
6. **The weld stand on the left:** accepted (no leader crosses a part).
7. **Slides 6 and 8 option rows 5 px shorter:** accepted. Text and font sizes are unchanged, and walk passes.

## Judgment calls for the teacher (added in this review)
13. **Slide 11:** methane is drawn in a symmetric view (the S4 view). No H sits over the C. The two back H show 77% of their discs, under the 85% rule, because no turn gives both.
14. **Slides 9 and 10:** each compound's badges sit on top of its ions, level. This replaces call 10.

Next: fix round 02b (the fidelity review's seven items, with F1 and F2 above), then review 02b, then merge preparation and the merge on the teacher's word of 2026-12-14.
