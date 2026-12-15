#!/usr/bin/env bash
# Build the staged Unit 10 pages into a scratch copy of the site, with the pages kit from the Unit 8 branch, then (with
# --qa) run the node tests and screenshot every simulation. Nothing here writes outside OUT.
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
python3 "$OUT/tools/pages-kit/kit.py" build 10 "$OUT"
echo "kit: $(git -C "$REPO" rev-parse --short "$KITREF")  pages: $OUT/unit10/"
if [ "$QA" = "--qa" ]; then
  KIT="$OUT/tools/pages-kit" node --test "$HERE"/tests/*.test.js
  node "$HERE/tools/shots.js" "$OUT/unit10" "${SHOTS:-/tmp/u10shots}"
fi
