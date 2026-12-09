# Brief 02c: Merge preparation for deck 6.1

Step: 02c · Lesson: 6.1 · Effort: high · Branch: `claude/intelligent-hypatia-vu8agw` at `752d75b` (reviews 02a and 02b accepted)

The teacher said **"merge"** (2026-12-09). Per `FINAL.md`'s merge instruction and `PROTOCOL.md` ("Before the merge, the implementer removes `workshop/artifacts/` (and `briefs/*/` images) in a last commit"), this is the last change on the branch. The deck does not change. Make no git state changes: no `git add`, `commit`, `rm`, `stash`, `checkout` or `reset`. Delete with plain `rm`; the orchestrator commits after its review. Do not edit `status.md` or `log.md`.

## Items
### 1. The 6.1 Slides link on the Unit 6 page
In `unit6/index.html`, the 6.1 card (title "Baking soda on a balance") reads:

```html
<a href="reading-6-1.html">Reading</a><a aria-disabled="true" title="Slides unavailable">Slides</a><a href="missions-6-1.html">Missions</a>
```

Make it 5.5's form on `unit5/index.html`:

```html
<a href="reading-6-1.html">Reading</a><a href="slides-6-1.html">Slides</a><a href="missions-6-1.html">Missions</a>
```

Change nothing else in the file:
- the 6.2 to 6.6 cards keep their five disabled Slides links;
- the inline images stay byte for byte;
- keep the line endings.

**Check:**
- `git diff --numstat unit6/index.html` gives `1 1`.
- A word diff shows only that anchor.
- In Chromium (the pre-installed Playwright), open `unit6/index.html`:
  - the 6.1 Slides link's `href` is `slides-6-1.html`;
  - clicking it opens the deck (title "Baking Soda on a Balance Slides");
  - five `aria-disabled="true"` Slides links remain;
  - there are no console errors.

### 2. Remove the step artifacts and the brief images
- **Remove:**
  - `workshop/artifacts/`, all of it (533 tracked files, steps 01 to 02b);
  - the ten images under `workshop/briefs/`: `01b/` (six PNG), `02a/` (one PNG) and `02b/` (two JPEG and one PNG);
  - then the emptied folders.
- **Keep:** every other file under `workshop/` (briefs, reports, reviews, plan, lessons, `FINAL.md`, `ASSIGNMENT.md`, `log.md`, `status.md`).
- The removed files stay in the branch history at `752d75b`. The reports and reviews may keep naming them.

### 3. Nothing else changes
- `unit6/slides-6-1.html` is still md5 `be282a45170bddce53d8933fc9af9d36`.
- `build.py U L --out <scratch>` for all eight decks gives the committed md5s.
- `git status --short` lists exactly three things:
  - `unit6/index.html` (modified);
  - the deletions of items 2 (give the counts per folder);
  - your report (new).
- No suite run: neither the deck nor any kit file changes.

### 4. Report
Write `workshop/reports/02c-merge-6-1.md`, short:
- the items;
- the index diff, with its word diff;
- the browser check;
- the deletion counts;
- the eight md5s;
- `git status --short`, summarized: the index line, the deletion counts and the report.

No `artifacts/02c/` folder: the report holds everything. Scratch: `/tmp/claude-0/s/698316117653/scratchpad/impl02c`.
