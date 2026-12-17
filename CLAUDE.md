# Instructions for AI coding sessions in this repo

Chemistry Case Files, a high-school chemistry course published from this repo. These rules apply to all work here.
The detailed instructions are in:

- `tools/pages-kit/README.md`: the kit that builds every unit's reading and missions pages.
- `tools/pages-kit/src/unitN/HANDOFF.md`: a unit's working rules, status and checks (Unit 8's is the latest).
- `workshop/START.md` and `workshop/RULES.md`: the projector slide decks.

## Target screens

15-inch laptops and larger monitors only (the teacher's rule, 2026-12-17).

- Check pages at 1280 × 720 (a 15-inch 1920 × 1080 laptop at 150% scaling) and 1920 × 1080, in both themes.
  Slide decks also play on the classroom projector (see `workshop/RULES.md`).
- Phones and tablets are not a target: do not check, screenshot or fix pages at their widths. The small-screen CSS
  already in the published pages stays as it is.
- `node tools/pages-kit/qa.js` checks book pages for overflow at these two sizes.
