#!/usr/bin/env bash
# Build the staged Unit 10 pages into a scratch copy of the site, with the pages kit from the Unit 8 branch, then (with
# --qa) run the node tests, the kit's browser checks, slip and clue checks, and screenshot every simulation in both themes.
# Nothing here writes outside OUT and SHOTS.
# The kit's slip and clue checks know only U2.soln (Unit 8). The copies in OUT are patched to read U2.thermo as well; in
# Phase 2 the kit's own scripts should take the module's name instead (an open issue in the README).
#   bash _staging/unit-10/tools/preview.sh [OUT] [--qa]
# KITREF picks the kit: by default the Unit 8 branch as last fetched. In Phase 2, after Unit 8 merges, use KITREF=origin/main.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"
OUT="${1:-/tmp/u10site}"; QA="${2:-}"
[ "$OUT" = "--qa" ] && { OUT=/tmp/u10site; QA=--qa; }
KITREF="${KITREF:-origin/claude/cool-dijkstra-7gok8j}"
git -C "$REPO" fetch -q origin "${KITREF#origin/}" 2>/dev/null || echo "note: could not fetch ${KITREF}; using the local copy"
rm -rf "$OUT"; mkdir -p "$OUT"
git -C "$REPO" archive "$KITREF" tools/pages-kit assets favicon.ico favicon.svg apple-touch-icon.png | tar -x -C "$OUT"
cp -r "$HERE/src/unit10" "$OUT/tools/pages-kit/src/unit10"
# Lesson folders follow Unit 8 (81, 82, ...), so 10.1 is "101". The kit names pages from a two-digit code only; the
# copy is patched so "101" gives reading-10-1.html. Phase 2 makes the same one-line change in the kit (README).
sed -i "s/f'{code\[0\]}-{code\[1:\]}' if len(code) == 2 else/f'{code[:-1]}-{code[-1]}' if code.isdigit() else/" "$OUT/tools/pages-kit/unitbuild.py"
grep -q "code.isdigit()" "$OUT/tools/pages-kit/unitbuild.py" || { echo 'kit page naming patch did not apply' >&2; exit 1; }
python3 "$OUT/tools/pages-kit/kit.py" build 10 "$OUT"
sed -i 's/(U2\.soln && U2\.soln\.SLIP)/((U2.thermo || U2.soln || {}).SLIP)/; s/U2\.soln\.SLIP\[kind\]/U2.thermo.SLIP[kind]/; s/is not in U2\.soln\.SLIP/is not in the SLIP table/' "$OUT/tools/pages-kit/qa/slips.js"
sed -i 's/{U2: {soln: {missions() {}, reading() {}}}}/{U2: {soln: {missions() {}, reading() {}}, thermo: {missions() {}, reading() {}}}}/' "$OUT/tools/pages-kit/qa/items.js"
echo "kit: $(git -C "$REPO" rev-parse --short "$KITREF")  pages: $OUT/unit10/"
if [ "$QA" = "--qa" ]; then
  KIT="$OUT/tools/pages-kit" node --test "$HERE"/tests/*.test.js
  cd "$OUT"
  node tools/pages-kit/qa.js unit10
  for r in unit10/reading-*.html; do
    m="${r/reading-/missions-}"; node tools/pages-kit/qa/slips.js "$r" "$m"
    d="tools/pages-kit/src/unit10/lessons/$(basename "$r" .html | sed 's/reading-//; s/-//')"; node tools/pages-kit/qa/items.js "$d"
    node tools/pages-kit/qa/sims.js "$r" "${SHOTS:-/tmp/u10shots}/$(basename "$r" .html)"
  done
fi
