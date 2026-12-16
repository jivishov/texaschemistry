# Brief 02a: Handoff 6.4, the EPA percentage

Step: 02a · Kind: fix · Lesson: 6.4 · Effort: high · Time box: this one item only; no other change

## Goal

`tools/slides-kit/docs/handoff-6-4.md` states the gap between the octane model and EPA's figure with the right base. Nothing else changes.

## Read first

- `workshop/reviews/02-final-6-4.md`, finding F1.
- `tools/slides-kit/docs/handoff-6-4.md`, the gallon paragraph ("**The gallon scale**").

## Build

1. In the gallon paragraph, replace "EPA's 8,887 g is 7.7% above the model, shown as "about 8% lower" (call 8; the 7.7% in slide 18's notes)" with:

   "the model's 8.20 kg is 7.7% below EPA's 8,887 g for gasoline ((8.887 − 8.20) ÷ 8.887; EPA is about 8.4% above the model), shown as "The model is about 8% lower" (call 8; the 7.7% in slide 18's notes, and slide 24's "about 8% more" compares EPA with the model)".

   Before writing it, check the deck's wording of slide 18 and slide 24 (`unit6/slides-6-4.html`). If the quoted words differ from the deck, quote the deck and say so in the report.
2. Search the handoff and `tools/slides-kit/README.md` for every other "%" and "about … times". Each must state its base correctly against the deck. List each hit in the report with the verdict "correct" or "fixed".

## Verify

- `git diff --stat tools/slides-kit/docs/handoff-6-4.md`: the line or lines of item 1, and of item 2 only if something was fixed.
- `md5sum unit6/slides-6-4.html`, which must still be `6304c51deec914c3d57f4e020f518264`.
- `git status --short`.
- No suite run is needed: no deck, part or blueprint changes.

## Constraints

- **Files you may change:** `tools/slides-kit/docs/handoff-6-4.md`, `workshop/reports/02a-final-6-4-fix.md`, and `tools/slides-kit/README.md` only if item 2 finds an error there.
- **In-session step:**
  - no git state changes;
  - never open any deck in `unit6/old-slides/`;
  - no model names in any file.

## Report

Write `workshop/reports/02a-final-6-4-fix.md` from `workshop/templates/report.md`. It must give:
- the old and new sentence;
- item 2's list;
- the verification lines.

Then stop.
