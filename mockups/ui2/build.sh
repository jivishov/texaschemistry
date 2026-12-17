#!/usr/bin/env bash
# Build a unit's pages in the new lesson UI from its staged source.
#   bash mockups/ui2/build.sh [UNIT] [SRCREF] [KITREF] [OUT]
# UNIT    9, 10 or 11: a unit with a folder in mockups/ui2/units/
# SRCREF  the branch that holds the unit's staged source (default origin/staging/unit-<UNIT>)
# KITREF  the branch that holds the pages kit (default the Unit 8 branch)
# OUT     where the pages go (default mockups/unit<UNIT>)
# Both refs must be fetched. Nothing is changed in either; the kit runs in a scratch copy, which is left in place.
# The audit and the frame check (frames.js) run on the pages written; either one failing fails the build.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"
UNIT="${1:-9}"
SRCREF="${2:-origin/staging/unit-$UNIT}"
KITREF="${3:-origin/claude/cool-dijkstra-7gok8j}"
OUT="${4:-$REPO/mockups/unit$UNIT}"
[ -f "$HERE/units/$UNIT/unit.json" ] || { echo "no mockups/ui2/units/$UNIT/unit.json" >&2; exit 2; }
WORK="$(mktemp -d)"
python3 "$HERE/prep.py" --unit "$UNIT" --repo "$REPO" --srcref "$SRCREF" --kitref "$KITREF" --work "$WORK"
python3 "$WORK/site/tools/pages-kit/kit.py" build "$UNIT" "$WORK/site"
node "$HERE/dump.js" "$WORK/site" "$UNIT" "$WORK/data.json"
python3 "$HERE/convert.py" --unit "$UNIT" --src "$WORK/site/tools/pages-kit/src/unit$UNIT" --kit "$WORK/site/tools/pages-kit" --data "$WORK/data.json" --out "$OUT"
python3 "$HERE/audit.py" --unit "$UNIT" --src "$WORK/site/tools/pages-kit/src/unit$UNIT" --data "$WORK/data.json" --pages "$OUT"
# the pages must also run in an iframe's srcdoc (the Claude app's file preview), in a sandboxed frame and from disk
node "$HERE/frames.js" "$OUT/index.html" "$OUT"/lesson-*.html
echo "work folder left at $WORK (kit-built pages in $WORK/site/unit$UNIT)"
