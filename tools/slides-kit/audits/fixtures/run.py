#!/usr/bin/env python3
"""The audit-gap fixtures: two small decks that prove the walk's capture time (gap A) and the zoom audit's bare-text check (gap B).

  python3 audits/fixtures/run.py [--matrix] [--out <folder>]      the kit's audits (this tree)
  python3 audits/fixtures/run.py --before <git rev> [--matrix]    the audits as they were at <rev> (for example d2ceda2, main
                                                                  before the gap fixes): the gap cases fail there

The decks are assembled from the shared parts and this folder's gaps-sims.html with gap-a-slides.html or gap-b-slides.html, as
build.py assembles a lesson (head, runtime, shared, sims, slides), and written to <out> (default <system temp>/slides-kit-fixtures),
never into the repo. Cases:
  A1  a play of 2 s (slide 1 frame 1): the walk's shot shows it at rest (the host's centre pixel is the end colour #ff00ff)
  A2  a play of 8 s (slide 2 frame 1): the walk names the frame "not at rest" at the 6 s ceiling: a gap warning by default
      (exit 0), a failure with STRICT_GAPS=1 (exit 1)
  B1  a nowrap line in a card (slide 1): the zoom audit names slide, frame, unit, the cell "main 1920x1080@1" and the line's first
      words, and finds the line past the slide's edge: a gap warning by default, a failure with STRICT_GAPS=1
  B2  the same card with the line free to wrap (slide 2): no finding
  B3  (--matrix) the nowrap line is named in each of the 12 cells of the zoom matrix, and the control in none
  B4  (--matrix) with SMALL_SCREENS_WARN=1 (suite.py --small-screens-warn) and STRICT_GAPS=1 the three tablet cells (1024 x 768)
      warn and the nine laptop and projector cells fail
Exit 0 when every case passes.
"""
import argparse, json, os, re, subprocess, sys, tarfile, io, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.normpath(os.path.join(HERE, '..', '..'))
REPO = os.path.normpath(os.path.join(KIT, '..', '..'))
sys.path.insert(0, KIT)
sys.dont_write_bytecode = True  # no __pycache__ in the kit
import build as B  # noqa: E402  (head, read, mark: the deck is assembled as build.py assembles one)


def deck(slides, path):
    d = {'unit': 0, 'lesson': 0, 'title': 'Audit fixture', 'description': 'Audit-gap fixture deck (never in the repo).'}
    texts = [B.head(d), B.read(os.path.join(B.SHARED, '02-runtime.html')), B.read(os.path.join(B.SHARED, '02b-shared.html')),
             B.read(os.path.join(HERE, 'gaps-sims.html')), B.read(os.path.join(HERE, slides))]
    names = ['01-head-fx', '02-runtime', '02b-shared', 'sims-fx', 'slides-fx']
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(''.join(B.mark(n, t) for n, t in zip(names, texts)))
    return path


def node(aud, script, args, env):
    r = subprocess.run(['node', os.path.join(aud, script)] + args, env=env, cwd=KIT, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def main():
    a = argparse.ArgumentParser(description='Run the audit-gap fixtures.')
    a.add_argument('--before', help='run the audits of this git revision instead of the tree')
    a.add_argument('--matrix', action='store_true', help='also run the zoom matrix on the gap-B deck (cases B3 and B4)')
    a.add_argument('--out', help='output folder (outside the repo)')
    o = a.parse_args()
    out = os.path.abspath(o.out or os.path.join(tempfile.gettempdir(), 'slides-kit-fixtures'))
    if out == REPO or out.startswith(REPO + os.sep):
        a.error('--out must be outside the repo')
    os.makedirs(out, exist_ok=True)
    aud = os.path.join(KIT, 'audits')
    if o.before:
        tar = subprocess.run(['git', 'archive', o.before, 'tools/slides-kit/audits'], cwd=REPO, capture_output=True)
        if tar.returncode:
            a.error(tar.stderr.decode())
        dest = os.path.join(out, 'audits-' + re.sub(r'\W', '_', o.before))
        tarfile.open(fileobj=io.BytesIO(tar.stdout)).extractall(dest)
        aud = os.path.join(dest, 'tools', 'slides-kit', 'audits')
    print(f"audits: {os.path.relpath(aud, REPO) if aud.startswith(REPO) else aud}{' (' + o.before + ')' if o.before else ''}; out {out}")
    da, db = deck('gap-a-slides.html', os.path.join(out, 'gap-a.html')), deck('gap-b-slides.html', os.path.join(out, 'gap-b.html'))
    res = []

    def case(name, ok, why):
        res.append(ok)
        print(f"  {'PASS' if ok else 'FAIL'}  {name}: {why}")

    # gap A: the walk, by default and strict
    env = dict(os.environ, DECK=da, DECKNAME='gap-a.html', EMPTY_MAX='1', STRICT_GAPS='0')
    oa = os.path.join(out, 'a')
    rc, log = node(aud, 'walk.js', ['light'], dict(env, OUT=oa))
    open(os.path.join(out, 'walk-a.log'), 'w').write(log)
    w = json.load(open(os.path.join(oa, 'walk-light.json')))
    row = next((r for r in w['rec'] if r['s'] == 1 and r['f'] == 1), None)
    px = json.loads(subprocess.run(['node', os.path.join(HERE, 'shot-pixel.js'), da, os.path.join(oa, 'shots-light', row['file']), '1', '1', 'a2-sim'],
                                   capture_output=True, text=True).stdout)
    rest = all(abs(c - t) <= 3 for c, t in zip(px['rgb'], (255, 0, 255)))
    case('A1 a play of 2 s is shot at rest', rest,
         f"s1f1 centre pixel rgb{tuple(px['rgb'])} ({'the end colour' if rest else 'not the end colour #ff00ff: shot mid-play'})"
         + (f", shot {row['settle']} ms after the press" if 'settle' in row else ''))
    named = [x for x in log.splitlines() if '(s2f1): not at rest' in x]
    rc2, log2 = node(aud, 'walk.js', ['light'], dict(env, OUT=os.path.join(out, 'a-strict'), STRICT_GAPS='1'))
    open(os.path.join(out, 'walk-a-strict.log'), 'w').write(log2)
    named2 = [x for x in log2.splitlines() if '(s2f1): not at rest' in x]
    case('A2 a play of 8 s is named at the ceiling', bool(named) and rc == 0 and named[0].lstrip().startswith('WARN')
         and bool(named2) and rc2 == 1 and named2[0].lstrip().startswith('- '),
         f"default exit {rc}: {named[0].strip() if named else 'no line names s2f1'}; strict exit {rc2}: "
         f"{named2[0].strip() if named2 else 'no line names s2f1'}")

    # gap B: the zoom audit, by default and strict
    env = dict(os.environ, DECK=db, DECKNAME='gap-b.html', MATRIX='0', STRICT_GAPS='0')
    env.pop('ZOOM_CHECKS', None)
    rc, log = node(aud, 'zoom.js', ['light'], dict(env, OUT=os.path.join(out, 'b')))
    open(os.path.join(out, 'zoom-b.log'), 'w').write(log)
    rc2, log2 = node(aud, 'zoom.js', ['light'], dict(env, OUT=os.path.join(out, 'b-strict'), STRICT_GAPS='1'))
    open(os.path.join(out, 'zoom-b-strict.log'), 'w').write(log2)
    z = json.load(open(os.path.join(out, 'b', 'zoom-light.json')))
    want = lambda x: x.startswith('s1f0 unit 1 ') and 'in cell main 1920x1080@1' in x and '"Nowrap fixture line: 3.0 L' in x and 'past the slide edge' in x
    hit = [x for x in z.get('warns', []) if want(x)]
    z2 = json.load(open(os.path.join(out, 'b-strict', 'zoom-light.json')))
    hit2 = [x for x in z2.get('fails', []) if want(x)]
    zs = next((r['scale'] for r in z['rec'] if r['s'] == 1), None)
    case('B1 a nowrap line past the slide edge is named', bool(hit) and rc == 0 and bool(hit2) and rc2 == 1,
         f"zoom x{zs}; default exit {rc}: {hit[0] if hit else 'no finding names s1f0'}; strict exit {rc2}: {'named' if hit2 else 'not named'}")
    ctrl = [x for x in z.get('warns', []) + z.get('fails', []) + z2.get('fails', []) if x.startswith('s2f')]
    case('B2 the control (the line free to wrap) has no finding', not ctrl, '; '.join(ctrl) or 'no finding names slide 2')
    if o.matrix:
        rc3, log3 = node(aud, 'zoom.js', ['light'], dict(env, OUT=os.path.join(out, 'b-matrix'), MATRIX='1', STRICT_GAPS='1'))
        open(os.path.join(out, 'zoom-b-matrix.log'), 'w').write(log3)
        z3 = json.load(open(os.path.join(out, 'b-matrix', 'zoom-light.json')))
        cells = sorted({m.group(1) for x in z3.get('fails', []) for m in [re.search(r'^s1f0 u\d+/\d+ \w+ in cell (\S+):', x)] if m and 'Nowrap fixture line' in x})
        ctrl3 = [x for x in z3.get('fails', []) if re.match(r'^s2f0 u', x)]
        case('B3 the nowrap line is named in every matrix cell', len(cells) == 12 and not ctrl3,
             f"{len(cells)} of 12 cells ({', '.join(cells)}); control lines {len(ctrl3)}")
        rc4, log4 = node(aud, 'zoom.js', ['light'], dict(env, OUT=os.path.join(out, 'b-small'), MATRIX='1', STRICT_GAPS='1', SMALL_SCREENS_WARN='1'))
        open(os.path.join(out, 'zoom-b-small.log'), 'w').write(log4)
        z4 = json.load(open(os.path.join(out, 'b-small', 'zoom-light.json')))
        cell = lambda L: sorted({m.group(1) for x in L for m in [re.search(r'^s1f0 u\d+/\d+ \w+ in cell (\S+):', x)] if m})
        warned, failed = cell(z4.get('warns', [])), cell(z4.get('fails', []))
        case('B4 --small-screens-warn: the tablet cells warn, the laptop and projector cells fail',
             warned == ['1024x768@1', '1024x768@1.25', '1024x768@1.5'] and len(failed) == 9 and not set(warned) & set(failed) and rc4 == 1,
             f"exit {rc4}; warned {', '.join(warned) or 'none'}; failed {len(failed)} cells")
    print(f"fixtures: {sum(res)} of {len(res)} cases pass")
    sys.exit(0 if all(res) else 1)


if __name__ == '__main__':
    main()
