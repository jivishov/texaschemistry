# Report 02c: Merge preparation for deck 6.1

Step: 02c · Lesson: 6.1 · Commit: none of mine (in-session run, no git state changes by the implementer; branch at `dd38ff7`, brief 02c on top of `752d75b`)

Summary:
- Items 1 to 4 are done. The deck and the kit are unchanged; no suite run.

## Items
### 1. The 6.1 Slides link (done)
`unit6/index.html`, 6.1 card ("Baking soda on a balance"): the one anchor replaced as exact bytes (Python, `count == 1` asserted), 5.5's form. CRLF line endings kept (`file`: "with CRLF line terminators"); inline images untouched.

- `git diff --numstat unit6/index.html`: `1	1	unit6/index.html`
- Word diff (`--word-diff=porcelain`), the only changed words:
  ```
  -aria-disabled="true" title="Slides unavailable">Slides</a><a
  +href="slides-6-1.html">Slides</a><a
  ```
  With `--word-diff-regex='<a[^>]*>'`: `[-<a aria-disabled="true" title="Slides unavailable">-]{+<a href="slides-6-1.html">+}`, nothing else.
- Browser check (Chromium, Playwright, `file://…/unit6/index.html`):
  - `a[href="slides-6-1.html"]`: 1 link, text "Slides";
  - click opens `unit6/slides-6-1.html#1.0`, title "Baking Soda on a Balance Slides";
  - `aria-disabled="true"` Slides links: 5 (6.2 to 6.6);
  - console errors: 0 on the index, 0 on the deck.

### 2. Artifacts and brief images removed (done)
Plain `rm -r` / `rm`, then `rmdir` of the emptied brief folders. Deleted (tracked files):

| Folder | Files |
|---|---|
| `workshop/artifacts/01` | 69 |
| `workshop/artifacts/01a` | 85 |
| `workshop/artifacts/01b` | 93 |
| `workshop/artifacts/01c` | 78 |
| `workshop/artifacts/01d` | 62 |
| `workshop/artifacts/02` | 87 |
| `workshop/artifacts/02a` | 53 |
| `workshop/artifacts/02b` | 6 |
| **artifacts total** | **533** |
| `workshop/briefs/01b` (PNG) | 6 |
| `workshop/briefs/02a` (PNG) | 1 |
| `workshop/briefs/02b` (2 JPEG, 1 PNG) | 3 |
| **briefs total** | **10** |

Every other file under `workshop/` stays.

### 3. Nothing else changes (done)
`unit6/slides-6-1.html`: md5 `be282a45170bddce53d8933fc9af9d36`.

`python3 tools/slides-kit/build.py U L --out <scratch>`, committed md5 = rebuilt md5 for all eight:

| Deck | md5 |
|---|---|
| 4.1 | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `be282a45170bddce53d8933fc9af9d36` |

`git status --short`, summarized:
- ` M unit6/index.html`
- ` D` 533 under `workshop/artifacts/` and 10 under `workshop/briefs/` (counts per folder above)
- `?? workshop/reports/02c-merge-6-1.md`

Nothing else.
