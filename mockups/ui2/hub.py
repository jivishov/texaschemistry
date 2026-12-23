#!/usr/bin/env python3
"""Write index.html at the site's root, the front page: one tile per built unit.

  python3 mockups/ui2/hub.py                  # every built unit
  python3 mockups/ui2/hub.py --units 5-11     # only these (a hub for the units of one commit)

It reads each unit<N>/index.html (the unit's name, its lessons and their section counts) and the front page the site had
before the new lesson UI, kept as v1/index.html: each unit's picture, badge, TEKS line and question, the page's title, its four
steps through a unit, its practices table and its alignment note. The words are the published page's own.

The page shows, from top to bottom: the title; one band that takes the student back to the page they last had open (a
lesson page writes it, app.js show(); before any visit it offers Lesson 1.1); the four steps, folded; the unit tiles, each
with the student's progress in its footer (sections seen, read from the lessons' saved state on this device); the practices
table, folded; the alignment note.
"""
import html, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import convert  # noqa: E402  (the page frame's pieces and helpers)

SITE = HERE.parent.parent      # the repository's root, which is the site
V1 = SITE / 'v1' / 'index.html'  # the front page as published before the new lesson UI: the source of the words and pictures
plural = convert.plural
ARROW = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12h14.5M13 6l6 6-6 6"/></svg>'
THEME = ('<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/>'
         '<path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" stroke="none"/></svg>')


def front():
    """What the published front page gives: {'tiles': {unit: photo, no, sym, teks, q}, 'h1', 'steps', 'practices', 'note'}"""
    s = V1.read_text(encoding='utf8')
    one = lambda pat, t=s: re.search(pat, t, re.S).group(1)
    tiles = {}
    for m in re.finditer(r'<li><(?:a|div) class="unit[^"]*"[^>]*>(.*?)</(?:a|div)></li>', s, re.S):
        t = m.group(1)
        n = int(one(r'<span class="over"><span>Unit (\d+)</span>', t))
        tiles[n] = {'photo': one(r'<img class="photo" src="([^"]+)"', t), 'no': one(r'<span class="no">(.*?)</span>', t), 'sym': one(r'<span class="sym">(.*?)</span>', t),
                    'teks': one(r'<span class="over"><span>Unit \d+</span><span>(.*?)</span>', t), 'q': one(r'<span class="q">(.*?)</span>', t)}
    path = one(r'<aside class="path".*?<ol>(.*?)</ol>')
    steps = re.findall(r'<li><span>(\d+)</span><p>(.*?)</p></li>', path, re.S)
    prac = one(r'<section class="practices".*?<tbody>(.*?)</tbody>')
    rows = re.findall(r'<tr><td><span class="badge">(.*?)</span></td><td>(.*?)</td></tr>', prac, re.S)
    assert len(tiles) >= 11 and len(steps) == 4 and len(rows) == 4, 'the published front page is not as expected'
    return {'title': one(r'<title>(.*?)</title>'), 'desc': one(r'<meta name="description" content="(.*?)">'), 'tiles': tiles, 'h1': re.sub(r'\s*<br>\s*', ' ', one(r'<h1 id="hub-title">(.*?)</h1>')), 'steps': steps, 'practices': rows,
            'kick': one(r'<div class="intro-copy">\s*<p class="label">(.*?)</p>'), 'note': one(r'<p class="note">(.*?)</p>')}


PAGE = '''<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>@@TITLE@@</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,700&family=Charis+SIL:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@@CSS@@
</style>
</head>
<body>
<header class="bar">
  <div class="brand">
    @@LOGO@@
    <div><b>Texas Chemistry</b><span>Preview of the new lesson design</span></div>
  </div>
  <div class="tools"><button class="ib" id="hTheme" type="button" aria-label="Switch between light and dark">@@THEME@@<span>Theme</span></button></div>
</header>
<main class="unitpage hub">
  <div class="kick">@@KICK@@</div>
  <h1>@@H1@@</h1>
  <a class="card cont" id="cont" href="@@FIRSTHREF@@">
    <span class="ctext"><span class="k" id="contK">Start here</span><b id="contT">@@FIRSTT@@</b><span class="s" id="contS">@@FIRSTS@@</span></span>
    <span class="btn pri"><span id="contB">Start</span>@@ARROW@@</span></a>
  <details class="card fold">
    <summary><b>How to work through a unit</b><span>Read, follow the slides, complete the missions, open the case file</span></summary>
    <ol class="steps">
@@STEPS@@
    </ol>
  </details>
  <div class="kick gridk">Course map · @@NUNITS@@</div>
  <div class="lgrid">
@@CARDS@@
  </div>
  <details class="card fold">
    <summary><b>Scientific and engineering practices</b><span>C.1 to C.4 run through every unit</span></summary>
    <table class="prac">
      <tbody>
@@PRAC@@
      </tbody>
    </table>
  </details>
  <p class="note">@@NOTE@@</p>
  <p class="note">The site as it was before this version: <a href="v1/index.html">version 1</a>.</p>
</main>
<script>
(()=>{
const D=@@DATA@@;
const root=document.documentElement,$=id=>document.getElementById(id);
const J=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const t0=J('ui2:pref:theme')||J('u2:theme');if(t0==='dark'||t0==='light')root.dataset.theme=t0;
$('hTheme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('ui2:pref:theme',JSON.stringify(t))}catch(e){}};
/* what this device has saved: per unit, the sections seen and the lessons read to the end; and the page last open */
function fill(){
  document.querySelectorAll('a.ltile[data-unit]').forEach(a=>{
    const L=Object.entries(D.lessons).filter(([,l])=>l.u===+a.dataset.unit);let seen=0,all=0,read=0;
    L.forEach(([id,l])=>{const s=J('ui2:'+id+':seen'),n=Array.isArray(s)?Math.min(s.length,l.secs):0;seen+=n;all+=l.secs;if(n>=l.secs)read++});
    if(!seen)return;
    a.querySelector('[data-meta]').textContent=read?read+' of '+L.length+' lessons read':'Started · '+L.length+' lessons';
    a.querySelector('.pbar').style.width=Math.max(3,100*seen/all)+'%';
    a.querySelector('[data-open]').textContent=read===L.length?'Review unit':'Continue unit'});
  const last=J('ui2:pref:last'),l=last&&(D.lessons[last.id]||D.cases[last.id]);if(!l)return;
  const isCase=!D.lessons[last.id],sec=J('ui2:'+last.id+':sec');
  $('contK').textContent='Continue where you left off';
  $('contT').textContent=isCase?'Case file · '+l.t:'Lesson '+l.no+' · '+l.t;
  $('contS').textContent='Unit '+l.u+' · '+D.units[l.u]+(isCase?'':last.screen==='mission'?' · Missions':' · Reading, section '+(Math.min(+sec||0,l.secs-1)+1)+' of '+l.secs);
  $('contB').textContent='Continue';
  $('cont').href=l.href+(isCase?'':'#'+(last.screen==='mission'?'mission':'read'))}
fill();addEventListener('pageshow',e=>{if(e.persisted)fill()});
})();
</script>
</body>
</html>
'''


def main():
    cards, data = '', {'lessons': {}, 'cases': {}, 'units': {}}
    units = sorted((int(p.name[4:]), p) for p in SITE.glob('unit*') if p.name[4:].isdigit() and list(p.glob('lesson-*.html')) and (p / 'index.html').exists())
    if '--units' in sys.argv:
        want = set()
        for part in sys.argv[sys.argv.index('--units') + 1].split(','):
            a, _, b = part.partition('-')
            want.update(range(int(a), int(b or a) + 1))
        units = [u for u in units if u[0] in want]
    F = front()
    first = None
    for n, p in units:
        s = (p / 'index.html').read_text(encoding='utf8')
        name = re.search(r'<main class="unitpage">.*?<h1>(.*?)</h1>', s, re.S).group(1)
        lessons = re.findall(r'<div class="card ltile" data-secs="(\d+)" data-cases="\d+">.*?<span class="over"><span>Lesson ([\d.]+)</span>.*?<h2 id="t-[\d-]+">(.*?)</h2>.*?href="(lesson-[\d-]+\.html)#read"', s, re.S)
        case = re.search(r'class="card ltile part case">.*?<h2 id="t-case">(.*?)</h2>.*?href="(casefile\.html)"', s, re.S)
        assert lessons, f'{p.name}/index.html: no lesson tiles found'
        assert n in F['tiles'], f'the published front page has no tile for Unit {n}'
        data['units'][n] = html.unescape(name)
        for secs, no, title, href in lessons:
            data['lessons'][f'u{n}-{no.split(".")[1]}'] = {'u': n, 'no': no, 't': html.unescape(re.sub(r'<[^>]+>', '', title)), 'secs': int(secs), 'href': f'{p.name}/{href}'}
        if case:
            data['cases'][f'u{n}-case'] = {'u': n, 't': html.unescape(re.sub(r'<[^>]+>', '', case.group(1))), 'href': f'{p.name}/{case.group(2)}'}
        if first is None:
            _, no, title, href = lessons[0]
            first = {'FIRSTHREF': f'{p.name}/{href}#read', 'FIRSTT': f'Lesson {no} · {title}', 'FIRSTS': f'Unit {n} · {name}'}
        t = F['tiles'][n]
        cards += f'''    <a class="card ltile" href="{p.name}/index.html" data-unit="{n}" aria-labelledby="u-{n}">
      <img class="photo" src="{t["photo"]}" alt="" width="640" height="240" decoding="async">
      <span class="tile" aria-hidden="true"><span class="no">{t["no"]}</span><span class="sym">{t["sym"]}</span></span>
      <span class="over"><span>Unit {n}</span><span>{t["teks"]}</span></span>
      <h2 id="u-{n}">{name}</h2><p class="q">{t["q"]}</p>
      <span class="foot"><i class="pbar"></i><span data-meta>{plural(len(lessons), "lesson")}{" · case file" if case else ""}</span><span class="open"><span data-open>Open unit</span>{ARROW}</span></span></a>
'''
    css = '\n'.join(convert.read(HERE / f) for f in ('ui.css', 'kit.css', 'index.css'))
    logo = re.search(r'<svg class="logo".*?</svg>', convert.INDEX, re.S).group(0)
    parts = {'TITLE': F['title'], 'CSS': css, 'LOGO': logo, 'THEME': THEME, 'ARROW': ARROW, 'KICK': F['kick'], 'H1': F['h1'], 'CARDS': cards.rstrip('\n'),
             'NUNITS': plural(len(units), 'unit'), 'NOTE': F['note'],
             'STEPS': '\n'.join(f'      <li><span class="n">{no}</span><p>{t}</p></li>' for no, t in F['steps']),
             'PRAC': '\n'.join(f'        <tr><th scope="row"><span class="code">{c}</span></th><td>{t}</td></tr>' for c, t in F['practices']),
             'DATA': json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), **first}
    out = convert.head(re.sub(r'@@([A-Z0-9]+)@@', lambda m: parts[m.group(1)], PAGE), F['desc'], '')
    (SITE / 'index.html').write_text(out, encoding='utf8')
    print(f'wrote {SITE / "index.html"} with {len(units)} units, {len(data["lessons"])} lessons')


if __name__ == '__main__':
    main()
