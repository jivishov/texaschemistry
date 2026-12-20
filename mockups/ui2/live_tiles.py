#!/usr/bin/env python3
"""Take a unit's tiles from its live unit page: each tile's picture (unchanged, byte for byte), badge symbol, lesson line,
title and question, and the lesson's slide deck where the live page links one.

  python3 mockups/ui2/live_tiles.py UNIT [REF]       REF default origin/main (Units 1 to 7); Unit 8: its kit branch

Writes units/<UNIT>/tiles/<blueprint|N-M|case>.<webp|svg|...> and merges into units/<UNIT>/unit.json:
  "tiles":     {"7.1": {"sym", "subject", "photo", "live": {...}}, ..., "case": {...}, "blueprint": {...}}
  "slides":    {"4.1": "../../unit4/slides-4-1.html", ...}, only where the live page links the deck: from a preview page
               in mockups/unit<N>/ the link reaches the live deck
  "live_page": the ref and blob of the page read, so the source of every picture is on record
Other keys of unit.json are kept. The pictures' origin is not recorded on the live page; "subject" says so, for the
image manifest.
"""
import base64, hashlib, json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EXT = {'webp': 'webp', 'svg+xml': 'svg', 'png': 'png', 'jpeg': 'jpg', 'avif': 'avif'}
TILE = re.compile(r'<li><(a|div) class="unit"(?: href="([^"]*)")?><img class="photo" src="data:image/([a-z+]+);base64,([A-Za-z0-9+/=]+)"[^>]*>'
                  r'<span class="tile" aria-hidden="true"><span class="no">(.*?)</span><span class="sym">(.*?)</span></span>'
                  r'<span class="over">(.*?)</span><strong class="title">(.*?)</strong><span class="q">(.*?)</span>(.*?)</li>', re.S)


def main():
    unit = sys.argv[1]
    ref = sys.argv[2] if len(sys.argv) > 2 else 'origin/main'
    repo = HERE.parent.parent
    page = subprocess.run(['git', '-C', str(repo), 'show', f'{ref}:unit{unit}/index.html'], check=True, stdout=subprocess.PIPE, text=True).stdout
    blob = subprocess.run(['git', '-C', str(repo), 'rev-parse', f'{ref}:unit{unit}/index.html'], check=True, stdout=subprocess.PIPE, text=True).stdout.strip()
    commit = subprocess.run(['git', '-C', str(repo), 'rev-parse', '--short', ref], check=True, stdout=subprocess.PIPE, text=True).stdout.strip()
    base = HERE / 'units' / unit
    (base / 'tiles').mkdir(parents=True, exist_ok=True)
    cfgp = base / 'unit.json'
    cfg = json.loads(cfgp.read_text(encoding='utf8')) if cfgp.exists() else {}
    tiles, slides, n = {}, {}, 0
    for tag, href, typ, b64, no, sym, over, title, q, rest in TILE.findall(page):
        key = {'Plan': 'blueprint', 'Case': 'case'}.get(no, no)
        if key not in ('blueprint', 'case') and not re.fullmatch(rf'{unit}\.\d+', key):
            raise SystemExit(f'unit {unit}: a tile with the badge {no!r} is not a lesson, the blueprint or the case file')
        data = base64.b64decode(b64)
        name = f'tiles/{key.replace(".", "-")}.{EXT[typ]}'
        (base / name).write_bytes(data)
        n += 1
        live = {'over': re.findall(r'<span>(.*?)</span>', over), 'title': title, 'q': q, 'sha256': hashlib.sha256(data).hexdigest()}
        if href:
            live['href'] = href
        focus = re.search(r'<span class="focus">(.*?)</span>', rest)
        if focus:
            live['focus'] = focus.group(1)
        go = re.search(r'<span class="go"><b>(.*?)</b></span>', rest)
        if go:
            live['go'] = go.group(1)
        links = re.findall(r'<a( href="([^"]*)")?([^>]*)>(.*?)</a>', rest)
        if links:
            live['links'] = [[t, h] for _, h, _, t in links]
            for _, h, _, t in links:
                if t == 'Slides' and h:
                    slides[key] = f'../../unit{unit}/{h}'
        drawn = EXT[typ] == 'svg'
        where = f'the unit page at {ref} ({commit})'
        tiles[key] = {'sym': sym, 'subject': f'{re.sub("<[^>]+>", "", title)}: ' + (f'the drawn placeholder of {where}, kept unchanged' if drawn else f'the photo of {where}, kept unchanged (its origin is not recorded)'),
                      'photo': name, 'source': (f'drawn placeholder, {where}' if drawn else f'photo, {where}; origin not recorded'), 'live': live}
    if not tiles:
        raise SystemExit(f'unit {unit}: no tiles found on {ref}:unit{unit}/index.html')
    cfg['tiles'] = tiles
    cfg['slides'] = slides
    cfg['live_page'] = {'ref': ref, 'commit': commit, 'path': f'unit{unit}/index.html', 'blob': blob}
    cfgp.write_text(json.dumps(cfg, indent=1, ensure_ascii=False) + '\n', encoding='utf8')
    print(f'unit {unit}: {n} pictures from {ref} ({commit}) unit{unit}/index.html; tiles {", ".join(tiles)}; slides linked for {", ".join(slides) or "none"}')


if __name__ == '__main__':
    main()
