# Review 02: Final step for deck 3.1

Step: 02 · Lesson: 3.1 · Report: `workshop/reports/02-final-3-1.md` · Tree: checkpoint 73168dd plus the report's last files

## Verdict

**Accepted.** Step 02 is closed with no fix round. Merge prep and the merge into `main` follow, as the teacher's gate decision of
2026-12-24 says (no further gate).

## What I checked myself

- **Rebuild:** `build.py 3 1 --out <scratch>` gives fc71d7c28273a4482df585531946a64c, equal to `unit3/slides-3-1.html`. Since 57f1c19,
  `git diff --name-only` lists 0 files under `audits/`, `parts/shared/`, `build.py`, `suite.py` and `registry.json`.
- **Blueprint:** md5 fcfea34ef6ba8990c33a027b4123d573, the reference scratch blueprint of `artifacts/02/xcheck-ref/`, so its nine
  edits are the brief's and the reference run's 130 of 130 holds. The suite's 131 of 131 equals that 130 plus 01a's mention `s22:16`.
- **Item 8:** in each of the three pages, the HEAD copy with the old sentence replaced by the new one equals the working file
  byte for byte (reading 1 to 1, missions 1 to 1, lesson 2 to 2). I read the reading's feedback screenshot and the check log, which
  shows the right option scoring. Already committed alone as 0480b8e.
- **Item 4's fix (the halo):** the `sims.html` diff only threads the runtime's existing `g.text` halo through `line()` and
  `drawRuns()`, and `ptable` sets it only on hatched cells. The 3× dark crop shows every symbol on a clear band with the hatch still
  visible. `clear.txt` drops from about 6,000 hatch pixels near a symbol to 0. Accepted as a dark-theme fix inside the lesson parts,
  which brief 02 allows.
- **Final suite:** 23 of 23 in both themes with the matrix, on deck fc71d7c2, so after the fix (`final.txt`, `logs/suite-run.txt`).
  The bench gives 353 of 353 on the rebuilt scratch deck.
- **README:** twelve lines in and one out, all for 3.1, beside the 7.1 and 2.1 lines. The `gen_scratch.py` row is the one line
  rewritten ("so do 7.1 and 3.1"). The 1.1 merge may touch the same row, so I resolve it by hand at the merge.
- **Handoff:** I read the color code, data rules, limitations and "For the next work" in full. It records the tokens, the fill and
  edge rule, HCOL, the quantity colors, dashed predicted and solid measured chips, the contrast table of both themes, the hatch and
  halo, item 8 and the `build.sh 3` caveat. 3.2 can start from it.
- **The final dark frame of slide 16** (`frames/s16f6.jpg`): readable. One observation, not a finding: the "too little data"
  label's leader leaves the label toward He before it turns down the 17|18 gutter to At's ring. Up close it is clear. At a glance,
  the first few pixels point at He. The teacher accepted this layout at the gate, so it stays. It goes on the 3.2 list, since 3.2
  reuses `ptable`.

## Deviations

All six are accepted:
1. The halo fix, which is inside the allowed files.
2. The README bench line.
3. The missions-page check on the page's own renderer.
4. The extra picture frames.
5. The handoff recording item 8.
6. The contrast script's method.

## Open questions: rulings

1. **The hatch is 2.35 : 1 and 2.46 : 1 against its own fill, and the legend chip has no hatch.** Not changed here. Brief 02's
   gates are the ones the teacher's gate accepted. The unknown cells also differ by fill, by edge (5.79 or more on the panel) and
   by the label word. This goes to the teacher and the 3.2 workshop as an open item. A darker hatch, at 3 : 1 against the unknown
   fill, and a hatched legend chip are cheap to add when 3.2 copies the table.
2. **No check guards the halo.** It goes on 3.2's list: its bench or `chem.js` should assert that no hatch pixel lies within 3 px
   of a symbol stroke. The handoff's table section names the halo.
3. **`build.sh 3`.** It goes in the final message as an open item. `mockups/ui2/` has no text-correction place: `patches.py`
   patches drawing code only, and its header excludes text. So none is built, as the teacher's instruction says.
4. Carried from reviews 01 and 01a, unchanged.
