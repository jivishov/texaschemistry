# The few blocks that both generators of Lesson 2.1 need, so the scratch bench proves each animation in the deck's own rooms: the three
# one-row checks that stand in a band under their picture (slides 7, 9 and 16; plan section 5) and slide 16's rule card B with the orbit
# caption, which share their slide with the picture. gen_slides.py and gen_scratch.py import this file (never another lesson's).
import html as H, re

# a quantity never breaks across lines on screen (6.6's nb_text, adapted): a number and its unit joined with a non-breaking space, a ratio
# "3 : 2" and a level "n = 3" kept on one line
def nb_text(t):
    t = re.sub(r'(\d\.?) (g|nm|s|%)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(\d) : (\d)', r'\1&nbsp;:&nbsp;\2', t)
    t = re.sub(r'\bn = (\d)', r'n&nbsp;=&nbsp;\1', t)
    return t
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            out.append(part)
        else:
            out.append(part if skip else nb_text(part))
    return ''.join(out)

def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out

def checkrow(p, q, opts, ans, right, fb):
    # 4.2's check row (parts/lessons/4-2/gen_slides.py), in a wide slide's band: the stem in one paragraph after its tag, the options in
    # one row, the answer line (or a mouse feedback line) under them
    return (f'<div class="checkrow" id="{p}-check" data-label="check"><p class="q" id="{p}-q"><span class="tag">Check:</span> {q}</p>'
            f'<ol class="opts" id="{p}-opts" data-lay="row">{optli(p, opts, right, fb)}</ol>'
            f'<div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div></div>')

# slide 7, the you do (2.1.1; the reading's On your own): the stem as plan section 5 prints it, four options in one row
CK7 = dict(q='Sulfur forms two compounds with oxygen. Per 1.00 g of sulfur: 0.998 g and 1.497 g of oxygen. Which whole-number ratio do they form?',
           opts=['1 : 1', '2 : 1', '3 : 2', '4 : 3'], right='C', ans='C. 1.497 ÷ 0.998 = 1.50, which is the ratio 3 : 2.',
           fb=['A 1 : 1 ratio would mean equal masses, and these differ.', 'A 2 : 1 ratio needs a quotient of 2.0, not 1.50.',
               'Right. 1.497 ÷ 0.998 = 1.50, which is the ratio 3 : 2.', 'A 4 : 3 ratio is 1.33, but this quotient is 1.50.'])
# slide 9 (2.1.2, s-neg)
CK9 = dict(q='The beam bends toward the positive plate. What charge does the beam carry?', opts=['Positive', 'No charge (neutral)', 'Negative'],
           right='C', ans='C. Opposite charges attract, so the beam is negative.',
           fb=['Like charges repel, so a positive beam would bend away.', 'A neutral beam would not bend near charged plates.',
               'Right. Opposite charges attract, so the beam is negative.'])
# slide 16 (2.1.4, s-bohr): the ladder and the strip stay on screen as on drop32; the answer frame plays drop62
CK16 = dict(q="Which drop gives hydrogen's violet line at 410 nm?", opts=['n = 3 to n = 2', 'n = 6 to n = 2', 'n = 4 to n = 2'],
            right='B', ans='B. The largest drop to n = 2 gives the most energy: violet, 410 nm.',
            fb=['This is the smallest drop to n = 2, which gives red at 656 nm.', 'Right. The largest drop to n = 2 gives the most energy: violet, 410 nm.',
                'This drop gives the blue-green line at 486 nm, so violet needs more.'])
CHECKS = {'ck7': ('s07', CK7), 'ck9': ('s09', CK9), 'ck16': ('s16', CK16)}

# slide 16's rule card B (Bohr's third idea) with the caption under it (revision 2), in the band under the ladder
RB16 = ['3. A drop between levels gives off one photon.', "The photon's energy equals the energy of the drop."]
ORBITCAP = 'Bohr pictured each level as a circular path, an orbit.'
def rulecard_b(p):
    return (f'<div class="card rule reg" id="{p}-rbc" data-label="rule"><p class="tag">Bohr, 1913</p>' + ''.join(f'<p>{t}</p>' for t in RB16) +
            f'<p class="simcap lbl" id="{p}-oc" data-label="caption" data-zoom="caption">{ORBITCAP}</p></div>')
