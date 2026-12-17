# Review 01b: Deck 6.4, slide 19 step 5

Step: 01b · Lesson: 6.4 · Reviewer: orchestrator · Date: 2026-12-16 · Verdict: **accepted**

## Verified here

- **Tree:** `git status --short` lists exactly the brief's files:
  - `gen_slides.py`, `slides.html` and `chem.js`;
  - the deck;
  - the report;
  - `artifacts/01b/`.
- **Deck diff against 01a:** one line, step 5 "Only wanted unit left?" → "Check the unit left.". The `chem.js` diff covers only the slide 19 steps check.
- **md5s:** all eleven decks rebuilt here.
  - The ten reference decks are byte-identical.
  - 6.4 matches the tree: 6304c51deec914c3d57f4e020f518264.
- **Frame s19f0:** checked at full size. Step 5 is on one line.
- **Old wording:** 0 hits for "Only wanted unit left" in the deck.
- **Artifacts:** no PNG files.
- **Suite** (`logs/suite-64b.txt`): 16 of 17 PASS. xcheck fails on the same 15 old-blueprint lines as 01a; I compared the two logs.

## Next

Step 02 (final), on the teacher's go-ahead.
