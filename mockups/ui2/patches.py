"""Declared changes to a unit's own model code. A lesson page carries its models' code word for word, and the audit
checks that. Where the picture a model draws is refined, the change is written here as one exact piece of the code and
what takes its place; convert.py makes the replacement when it writes the page and audit.py makes the same one before it
compares, so the page still has to equal the unit's code, with only these pieces different. A piece must be in a file at
most once, and in at least one file of its unit: if the unit's code changes so that it is gone, the build stops.

Nothing here touches what a model computes, shows as numbers or accepts as an answer: only how its drawing is shaded."""

PATCHES = {
    # Unit 4's own ray-caster (zscene) draws its atoms and bonds. The light is softened: it wraps a little past the edge of
    # the lit side, the top of an atom takes more of the sky's light than the underside, the highlight is a small bright
    # point inside a wide faint sheen, the rim catches a little light instead of going dark, and the brightest values roll
    # off instead of clipping to flat white. The dark outline is thinner in effect.
    '4': [
        ('light',
         "const ao=1-.62*Math.min(1,OCC),sp=LIT*h32*h8*h4*.55*255,rim=nz<.3?.72+.93*nz:1,sh=(amb+dif*df*(.15+.85*LIT))*ao*rim;R=R*sh+sp;G=G*sh+sp;B=B*sh+sp}",
         "const ao=1-.56*Math.min(1,OCC),dw=Math.max(0,(nx*lx+ny*ly+nz*lz)*.8+.2),sky=.5-.5*ny,fr=(1-nz)*(1-nz)*(1-nz),sp=(LIT*(h32*h32*.5+h8*.09)+fr*.15*ao)*255,"
         "sh=(amb*(.74+.5*sky)+dif*dw*(.2+.8*LIT))*ao,kn=v=>v>196?196+(v-196)*.42:v;R=kn(R*sh+sp);G=kn(G*sh+sp);B=kn(B*sh+sp)}"),
        ('outline',
         "let a=out?.42:0;if(gap>thr)a=Math.max(a,Math.min(.62,.3+(gap-thr)/(thr*6)));",
         "let a=out?.24:0;if(gap>thr)a=Math.max(a,Math.min(.5,.2+(gap-thr)/(thr*6)));"),
        ('outer edge', "for(let n=0;n<3;n++){const v=s.col[n]*.42;d[o4+n]=v+(bg[n]-v)*f}", "for(let n=0;n<3;n++){const v=s.col[n]*.58;d[o4+n]=v+(bg[n]-v)*f}"),
    ],
}
_hits = {}


def apply(unit, text):
    """text with the unit's declared replacements made."""
    for name, old, new in PATCHES.get(str(unit), []):
        n = text.count(old)
        if n > 1:
            raise SystemExit(f'patches: Unit {unit}, piece "{name}" is in one file {n} times; a piece must name one place')
        if n:
            text = text.replace(old, new)
            _hits[(str(unit), name)] = _hits.get((str(unit), name), 0) + 1
    return text


def check(unit):
    """Every declared piece of the unit was found in at least one file this run."""
    gone = [name for name, _, _ in PATCHES.get(str(unit), []) if not _hits.get((str(unit), name))]
    if gone:
        raise SystemExit(f'patches: Unit {unit} no longer has the piece(s) {gone}. Its code has changed: read patches.py against it.')
    return len(PATCHES.get(str(unit), []))


# The drawing finish in the reading (app.js): every drawing gets it with the flags in FIN_DEFAULT. c: a dot or ball gets a
# highlight and a darker edge (cLO-HI limits it to circles of that radius, in the drawing's own units); v: any other
# filled shape gets a soft light; s: a soft shadow under the shape; p: a card or box in a paper color with an outline
# gets a faint light, and a shadow when it stands alone; t: a tinted tile with an outline in its own color gets a light;
# l: a thick colored line gets a soft shadow. FIN changes that for one drawing. Key: lesson; then
# the figure (0 is the opener drawing, n the nth figure of the sections) and its flags, or 'off' for a drawing that is
# better flat. The drawing itself stays on the page as written: the light is laid over it when it comes into view.
FIN_DEFAULT = 'c v s p t l'
FIN = {
}


def fin(lesson, n, photo=False):
    """The attribute that marks figure n of a lesson for the drawing finish. A rendered picture gets none."""
    return '' if photo else f' data-fin="{FIN.get(lesson, {}).get(n, FIN_DEFAULT)}"'
