#!/usr/bin/env bash
# Build a unit's lessons in the new lesson UI from the staged pages-kit source.
#   bash mockups/ui2/build.sh [UNIT] [SRCREF] [KITREF] [OUT]
# Steps: 1. build the unit's pages with the kit (the same lines as the staging preview script)
#        2. dump the lesson data those pages hold
#        3. convert the reading sources and that data into the new pages
# It writes only to OUT and to a new work folder under the system temp folder, which it leaves in place and names at the end.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"
UNIT="${1:-9}"
SRCREF="${2:-origin/staging/unit-$UNIT}"
KITREF="${3:-origin/claude/cool-dijkstra-7gok8j}"
OUT="${4:-$REPO/mockups/unit$UNIT}"
WORK="$(mktemp -d)"
mkdir -p "$WORK/site" "$WORK/stage"
git -C "$REPO" archive "$KITREF" tools/pages-kit | tar -x -C "$WORK/site"
git -C "$REPO" archive "$SRCREF" "_staging/unit-$UNIT/src" | tar -x -C "$WORK/stage"
SRC="$WORK/stage/_staging/unit-$UNIT/src"
cp -r "$SRC" "$WORK/site/tools/pages-kit/src/unit$UNIT"
python3 "$WORK/site/tools/pages-kit/kit.py" build "$UNIT" "$WORK/site"
node "$HERE/dump.js" "$WORK/site" "$UNIT" "$WORK/data.json"
python3 "$HERE/convert.py" --unit "$UNIT" --src "$SRC" --kit "$WORK/site/tools/pages-kit" --data "$WORK/data.json" --out "$OUT"
echo "source: $(git -C "$REPO" rev-parse --short "$SRCREF")  kit: $(git -C "$REPO" rev-parse --short "$KITREF")  work folder: $WORK"
