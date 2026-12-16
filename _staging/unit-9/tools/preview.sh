#!/usr/bin/env bash
# Build the staged Unit 9 pages into a scratch copy of the site with the pages kit from the Unit 8 branch, then (with --qa)
# run the data test, the kit's page checks, slip and clue checks, the browser checks for the four defects fixed on
# 2026-12-16 (tests/defects.js), and, with SHOTS=DIR, screenshot every simulation in both themes.
# Nothing here writes outside OUT and SHOTS. The kit's slip and clue checks know only U2.soln (Unit 8); the copies in OUT
# are patched to read U2.U9 as well. In Phase 2 the kit's own scripts should take the module's name instead.
#   bash _staging/unit-9/tools/preview.sh [OUT] [--qa]
# With --qa the exit code is 0 only when the data test, the page checks, the slip checks and tests/defects.js all pass.
# The clue check (qa/items.js) only reports.
# KITREF picks the kit: by default the Unit 8 branch as last fetched. In Phase 2, after Unit 8 merges, use KITREF=origin/main.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"
OUT="${1:-/tmp/u9site}"; QA="${2:-}"
[ "$OUT" = "--qa" ] && { OUT=/tmp/u9site; QA=--qa; }
KITREF="${KITREF:-origin/claude/cool-dijkstra-7gok8j}"
git -C "$REPO" fetch -q origin "${KITREF#origin/}" 2>/dev/null || echo "note: could not fetch ${KITREF}; using the local copy"
rm -rf "$OUT"; mkdir -p "$OUT"
git -C "$REPO" archive "$KITREF" tools/pages-kit assets favicon.ico favicon.svg apple-touch-icon.png | tar -x -C "$OUT"
cp -r "$HERE/src" "$OUT/tools/pages-kit/src/unit9"
python3 "$OUT/tools/pages-kit/kit.py" build 9 "$OUT"
sed -i 's/(U2\.soln && U2\.soln\.SLIP)/((U2.U9 || U2.soln || {}).SLIP)/g; s/U2\.soln\.SLIP\[kind\]/U2.U9.SLIP[kind]/g; s/is not in U2\.soln\.SLIP/is not in the SLIP table/g' "$OUT/tools/pages-kit/qa/slips.js"
# the page renders ⁺ ₂ and the like as <sup>/<sub>, so compare the slip text with those characters made plain
sed -i "s/else if (!m.includes(S\[k\]))/else if (!((t=>t.replace(\/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁺⁻]\/g,c=>({'⁺':'+','⁻':'−'})[c]||String('⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉'.indexOf(c)%10)))(m).includes((t=>t.replace(\/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁺⁻]\/g,c=>({'⁺':'+','⁻':'−'})[c]||String('⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉'.indexOf(c)%10)))(S[k]))))/" "$OUT/tools/pages-kit/qa/slips.js"
sed -i 's/{U2: {soln: {missions() {}, reading() {}}}}/{U2: {soln: {missions() {}, reading() {}}, U9: {missions() {}, reading() {}, mountSims() {}}}}/' "$OUT/tools/pages-kit/qa/items.js"
echo "kit: $(git -C "$REPO" rev-parse --short "$KITREF")  pages: $OUT/unit9/"
if [ "$QA" = "--qa" ]; then
  node "$HERE/tests/unit9.test.js"
  cd "$OUT"
  bad=0; node tools/pages-kit/qa.js unit9 || bad=1
  for r in unit9/reading-*.html; do
    m="${r/reading-/missions-}"; node tools/pages-kit/qa/slips.js "$r" "$m" || bad=1
    d="tools/pages-kit/src/unit9/lessons/$(basename "$r" .html | sed 's/reading-//; s/-//')"; node tools/pages-kit/qa/items.js "$d"
    if [ -n "${SHOTS:-}" ]; then node tools/pages-kit/qa/sims.js "$r" "$SHOTS/$(basename "$r" .html)"; fi
  done
  node "$HERE/tests/defects.js" "$OUT" || bad=1
  if [ "$bad" = 0 ]; then echo "qa: every check passed"; else echo "qa: at least one check FAILED (see the FAIL lines above)"; exit 1; fi
fi
