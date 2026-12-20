"""CSS scoping for the activity host (convert.py).

A missions activity of Units 1 to 7 runs its own code unchanged and draws its own markup, styled by the kit's missions
stylesheets (tokens.css components, kit-missions.css, the unit's missions.css, the lesson's missions-extra.css). On the new
page that markup sits inside <div class="acthost">. Two things keep the two designs apart:

  scope(css, host)     every selector of the activity's stylesheets is put under the host (".acthost .task"); a selector
                       on :root, html or body is moved onto the host, and one under a theme switch
                       ([data-theme=dark] .x) keeps the switch above the host. A selector that starts with the published
                       page's docked frame (".docked .case", missions.js dock(), which every mission view of the published
                       page is drawn in) starts with the host instead (".acthost.docked .case"); the host carries the class.
                       The frame in another state (.docked.flat, .docked.stuck, .mwrap.docked: the page's header and
                       margins) stays under the host and matches nothing. @media and @supports blocks are scoped
                       inside; @keyframes and @font-face are left as they are.
  fence(css, host)     the reverse, for the new page's own stylesheet: every rule that names a class or an id anywhere
                       gets :where(:not(.acthost *)) on its subject (the last compound selector), so it does not reach into an activity. :where adds no
                       specificity, so the order of the new page's own rules is unchanged. Rules on bare elements (h2, p,
                       button) still apply everywhere.

  mfence(css, keep)    the same for models: every rule of the lesson UI whose subject is not a kit model component it
                       restyles on purpose (keep) gets :where(:not([data-sim], [data-sim] *)), so a model's own .box or
                       .task keeps its published look (convert.py MODEL_KEEP).

  drop(css, other, only)  the rules of css that other holds too, word for word (the component kit the readings share), of
                       the components kit.css and ui.css restyle (only): models, switches, readouts, messages, terms

A small parser: comments are removed, blocks are matched by braces, selector lists are split on top-level commas.
"""
import re

_COMMENT = re.compile(r'/\*.*?\*/', re.S)


def _blocks(css):
    """[(prelude, body or None)]: rules and at-rules at the top level of css. body is the text inside the braces."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = i
        depth = 0
        while j < n and css[j] != '{' and css[j] != ';':
            j += 1
        if j >= n:
            if css[i:].strip():
                out.append((css[i:].strip(), None))
            break
        if css[j] == ';':     # @import, @charset
            out.append((css[i:j + 1].strip(), None))
            i = j + 1
            continue
        k = j
        while k < n:
            if css[k] == '{':
                depth += 1
            elif css[k] == '}':
                depth -= 1
                if depth == 0:
                    break
            elif css[k] in '"\'':
                q = css[k]
                k += 1
                while k < n and css[k] != q:
                    k += 2 if css[k] == '\\' else 1
            k += 1
        out.append((css[i:j].strip(), css[j + 1:k]))
        i = k + 1
    return [(p, b) for p, b in out if p or b]


def _split(sel):
    """Split a selector list on top-level commas."""
    parts, depth, cur = [], 0, ''
    for ch in sel:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == ',' and depth == 0:
            parts.append(cur.strip())
            cur = ''
        else:
            cur += ch
    if cur.strip():
        parts.append(cur.strip())
    return parts


_ROOT = re.compile(r'^(?::root|html|body)(?![\w-])')
_THEME = re.compile(r'^((?::root|html)?\[data-theme[^\]]*\](?::not\([^)]*\))*|:root:not\(\[data-theme[^\]]*\]\))')


_ROOTONLY = re.compile(r'^(?::root|html)?(?:\[data-theme[^\]]*\]|:not\(\[data-theme[^\]]*\]\))*$')


_DOCK = re.compile(r'^\.docked(?=$|[\s>+~:])')


def _under(host, rest):
    """rest under the host; the published page's docked frame (a first compound of just .docked) is the host itself"""
    d = _DOCK.match(rest)
    if d:
        return host + '.docked' + rest[d.end():]
    return f'{host} {rest}' if rest else host


def _scope_sel(s, host):
    m = _THEME.match(s)
    if m:       # a theme switch on the root: keep it above the host
        rest = s[m.end():].strip()
        rest = _ROOT.sub('', rest).strip() if _ROOT.match(rest) else rest
        return f'{m.group(1)} ' + _under(host, rest)
    if _ROOT.match(s):      # :root, html, body: the host itself
        rest = _ROOT.sub('', s, count=1)
        if rest.startswith((' ', '>', '+', '~')) or not rest:
            return host + rest
        return host + rest
    return _under(host, s)


def scope(css, host='.acthost'):
    out = []
    for pre, body in _blocks(_COMMENT.sub('', css)):
        if body is None:
            continue
        if pre.startswith('@'):
            if re.match(r'@(media|supports|layer|container)\b', pre):
                out.append(f'{pre}{{{scope(body, host)}}}')
            elif re.match(r'@(keyframes|-webkit-keyframes|font-face|property)\b', pre):
                out.append(f'{pre}{{{body}}}')
            continue
        decl = body.strip()
        if not decl:
            continue
        sels = _split(pre)
        # the kit's colour tokens on the root are left out: the activity takes the new page's tokens of the same names
        if all(_ROOTONLY.match(x) for x in sels) and all(re.match(r'\s*(--[\w-]+|color-scheme)\s*:', d) for d in decl.split(';') if d.strip()):
            continue
        out.append(','.join(_scope_sel(s, host) for s in sels) + '{' + decl + '}')
    return '\n'.join(out)


_PSEUDO_EL = re.compile(r'(::?(?:before|after|placeholder|marker|selection|first-line|first-letter|-webkit-[\w-]+)(?:\([^)]*\))?)$')


def _fence_sel(s, host):
    # a rule that names a class or an id anywhere (".facts b" as much as ".task") is the lesson UI's own; only rules on
    # bare elements (h2, p, button) are shared. The guard goes on the subject, the last compound selector
    parts = re.split(r'(\s*[>+~]\s*|\s+)(?![^(]*\))', s)
    last = parts[-1]
    if not re.search(r'[.#]', re.sub(r'\([^)]*\)', '', s)):
        return s
    m = _PSEUDO_EL.search(last)
    guard = f':where(:not({host} *))'
    last = last[:m.start()] + guard + m.group(1) if m else last + guard
    return ''.join(parts[:-1]) + last


def fence(css, host='.acthost'):
    out = []
    for pre, body in _blocks(_COMMENT.sub('', css)):
        if body is None:
            out.append(pre)
            continue
        if pre.startswith('@'):
            if re.match(r'@(media|supports|layer|container)\b', pre):
                out.append(f'{pre}{{{fence(body, host)}}}')
            else:
                out.append(f'{pre}{{{body}}}')
            continue
        out.append(','.join(_fence_sel(s, host) for s in _split(pre)) + '{' + body.strip() + '}')
    return '\n'.join(out)


_NAMES = re.compile(r'[.#]([\w-]+)')


def _mfence_sel(s, keep, host):
    # a model's own markup may carry a class name the lesson UI uses for its own parts (.box, .task, .eq, .back). A rule whose
    # subject is not a kit model component the lesson UI restyles on purpose (keep) gets :where(:not([data-sim], [data-sim] *)) on
    # its subject; a subject with no class or id (".honors p") counts as the nearest compound on its left that names one. A
    # kept subject keeps every rule, and then a compound on its left that is not kept gets the guard (".ans .btn")
    parts = re.split(r'(\s*[>+~]\s*|\s+)(?![^(]*\))', s)
    named = [i for i in range(0, len(parts), 2) if _NAMES.search(re.sub(r'\([^)]*\)', '', parts[i]))]
    if not named:
        return s
    kept = lambda i: any(n in keep for n in _NAMES.findall(re.sub(r'\([^)]*\)', '', parts[i])))
    guard = f':where(:not({host}, {host} *))'

    def put(i):
        m = _PSEUDO_EL.search(parts[i])
        parts[i] = parts[i][:m.start()] + guard + m.group(1) if m else parts[i] + guard
    if not kept(named[-1]):
        put(len(parts) - 1)
    else:
        for i in named:
            if not kept(i):
                put(i)
    return ''.join(parts)


def mfence(css, keep, host='[data-sim]'):
    """fence(css) for models: the lesson UI's own class rules do not reach an element inside a model, except the kit model
    components it restyles on purpose (keep: class names)."""
    out = []
    for pre, body in _blocks(_COMMENT.sub('', css)):
        if body is None or (pre.startswith('@') and not re.match(r'@(media|supports|layer|container)\b', pre)):
            out.append(pre if body is None else f'{pre}{{{body}}}')
        elif pre.startswith('@'):
            out.append(f'{pre}{{{mfence(body, keep, host)}}}')
        else:
            out.append(','.join(_mfence_sel(x, keep, host) for x in _split(pre)) + '{' + body.strip() + '}')
    return '\n'.join(out)


def drop(css, other, only=None):
    """The rules of css that other also holds, word for word, are left out (at the top level and inside @media). With only
    (a regular expression), a shared rule is left out only when each of its selectors matches it: the components the new
    page restyles itself; every other shared component keeps its published look inside the host."""
    have = set()

    def collect(c, at=''):
        for pre, body in _blocks(_COMMENT.sub('', c)):
            if body is None:
                continue
            if pre.startswith('@') and re.match(r'@(media|supports)\b', pre):
                collect(body, at + pre)
            else:
                have.add((at, pre.strip(), re.sub(r'\s+', ' ', body.strip())))
    collect(other)

    def walk(c, at=''):
        out = []
        for pre, body in _blocks(_COMMENT.sub('', c)):
            if body is None:
                continue
            if pre.startswith('@') and re.match(r'@(media|supports)\b', pre):
                inner = walk(body, at + pre)
                if inner.strip():
                    out.append(f'{pre}{{{inner}}}')
            elif (at, pre.strip(), re.sub(r'\s+', ' ', body.strip())) not in have or (only and not all(only.match(x.strip()) for x in _split(pre))):
                out.append(f'{pre}{{{body}}}')
        return '\n'.join(out)
    return walk(css)
