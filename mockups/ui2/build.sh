#!/usr/bin/env bash
# Build a unit's pages in the new lesson UI from its kit source.
#   bash mockups/ui2/build.sh [UNIT] [SRCREF] [KITREF] [OUT]
# UNIT    a unit with a folder in mockups/ui2/units/
# SRCREF  the ref that holds the unit's source: for a staged unit (8 to 11) the branch with its kit source (default
#         origin/staging/unit-<UNIT>; Unit 8: origin/claude/cool-dijkstra-7gok8j); for a unit of 1 to 7 ("published": true
#         in its unit.json) the commit whose pages are imported: the site as it was before the new lesson UI replaced
#         its unit pages and case files (default V1 below; the same pages are kept under v1/)
# KITREF  the commit of the pages kit (default 2c2b37c, the pin of the migration plan, section 7)
# OUT     where the pages go (default unit<UNIT> at the repository's root, which is the site)
# Both refs must be fetched. Nothing is changed in either; the kit runs in a scratch copy, which is left in place.
# The audit, the frame check (frames.js) and the answer-leak gate (leaks.js) run on the pages written; any one failing
# fails the build. Last, the front page (index.html at the root) is written again from every built unit (hub.py).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"
UNIT="${1:-9}"
PUB=$(python3 -c "import json,sys;print(1 if json.load(open(sys.argv[1])).get('published') else 0)" "$HERE/units/$UNIT/unit.json" 2>/dev/null || echo 0)
V1=c3e8ac37fd204b7923eb97ba3b9e3e8d43f7a931
if [ "$PUB" = 1 ]; then DEFSRC=$V1; elif [ "$UNIT" = 8 ]; then DEFSRC=origin/claude/cool-dijkstra-7gok8j; else DEFSRC="origin/staging/unit-$UNIT"; fi
SRCREF="${2:-$DEFSRC}"
KITREF="${3:-2c2b37c}"
OUT="${4:-$REPO/unit$UNIT}"
[ -f "$HERE/units/$UNIT/unit.json" ] || { echo "no mockups/ui2/units/$UNIT/unit.json" >&2; exit 2; }
WORK="$(mktemp -d)"
python3 "$HERE/prep.py" --unit "$UNIT" --repo "$REPO" --srcref "$SRCREF" --kitref "$KITREF" --work "$WORK"
# a published unit's pages are already there, and prep.py has proved that its imported source rebuilds them byte for byte
[ "$PUB" = 1 ] || python3 "$WORK/site/tools/pages-kit/kit.py" build "$UNIT" "$WORK/site"
node "$HERE/dump.js" "$WORK/site" "$UNIT" "$WORK/data.json"
python3 "$HERE/convert.py" --unit "$UNIT" --src "$WORK/site/tools/pages-kit/src/unit$UNIT" --kit "$WORK/site/tools/pages-kit" --data "$WORK/data.json" --out "$OUT"
python3 "$HERE/audit.py" --unit "$UNIT" --src "$WORK/site/tools/pages-kit/src/unit$UNIT" --data "$WORK/data.json" --pages "$OUT" --kit "$WORK/site/tools/pages-kit"
# the pages must also run in an iframe's srcdoc (the Claude app's file preview), in a sandboxed frame and from disk
node "$HERE/frames.js" "$OUT/index.html" "$OUT"/lesson-*.html
# rendered opener pictures: every label drawn over one stays inside it and clear of the others, at the six target screens
node "$HERE/photo.js" "$OUT"/lesson-*.html
# the answer-leak gate (leaks.js --gate): every mission answer a model of the reading shows is classified in the unit's
# answers-shown.json, and each one it closes (units/<N>/guards.json) is closed on the page. A unit with no list yet is
# not gated; the line says so.
if [ -f "$HERE/units/$UNIT/answers-shown.json" ]; then node "$HERE/leaks.js" --gate "$HERE/units/$UNIT" "$OUT"/lesson-*.html
else echo "leaks gate: units/$UNIT has no answers-shown.json, not run"; fi
# last, the front page (index.html at the root) from every built unit: it takes its styles from kit.css and the unit pages, so a
# commit's hub matches its pages only if it is written after them
if [ "$OUT" = "$REPO/unit$UNIT" ]; then python3 "$HERE/hub.py"; fi
echo "work folder left at $WORK (kit-built pages in $WORK/site/unit$UNIT)"
