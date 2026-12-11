#!/usr/bin/env python3
"""Consistency check for the English book (root folder). Exits 1 on any error.

  python3 tools/check-consistency.py

Errors:
  - status text on the cover that names a different last chapter than the chapters that exist
  - "N labs" said differently on the cover and on the rooms page
  - a reference to Theorem / Lemma / Corollary / Proposition X.Y that no chapter states
  - an <img> without alt text
  - a link to a local page that does not exist, or to an #anchor that is not in that page
    (anchors that scripts build are skipped when the page has scripts that create ids)
  - an id used twice on one page
  - a section labeled Core in a chapter whose quarter session plan does not mention it
    (warning only: plans name sections in their own words)
"""
import re, sys
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parent.parent
pages = sorted(p for p in ROOT.glob('*.html'))
chapters = sorted(int(m.group(1)) for p in pages if (m := re.fullmatch(r'ch(\d+)\.html', p.name)))
last = max(chapters)
errors, warnings = [], []
NUM = {'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8}

class Scan(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = {}; self.hrefs = []; self.imgs = []; self.line = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids[a['id']] = self.ids.get(a['id'], 0) + 1
        if tag == 'a' and a.get('href'): self.hrefs.append((a['href'], self.getpos()[0]))
        if tag == 'img': self.imgs.append((a, self.getpos()[0]))

def text(s):
    s = re.sub(r'(?s)<script.*?</script>|<style.*?</style>', ' ', s)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s))

src = {p.name: p.read_text(encoding='utf8') for p in pages}
scans = {}
for name, s in src.items():
    sc = Scan(); sc.feed(s); scans[name] = sc

# 1. status text: "Chapters 0 to N are ready", "Chapters 0–N ... drafts"
for name in ['index.html']:
    t = text(src[name])
    for m in re.finditer(r'Chapters 0 (?:to|–) (\d+)(?: are ready| and the Week \d+ guide are drafts| and their instructor guides are drafts)', t):
        if int(m.group(1)) != last:
            errors.append(f'{name}: "{m.group(0)}" but chapters 0–{last} exist')

# 2. number of labs
said = {}
for name in ['index.html', 'rooms.html']:
    for m in re.finditer(r'\b(one|two|three|four|five|six|seven|eight) labs\b', text(src[name])):
        said.setdefault(m.group(1), []).append(name)
if len(said) > 1:
    errors.append(f'labs counted differently: {said}')

# 3. numbered results
stated = set()
for n in chapters:
    for m in re.finditer(r'<h[2-4][^>]*>\s*(Theorem|Lemma|Corollary|Proposition) (\d+)\.(\d+)', src[f'ch{n}.html']):
        stated.add((m.group(1), int(m.group(2)), int(m.group(3))))
for name, s in src.items():
    t = text(s)
    for m in re.finditer(r'\b(Theorem|Lemma|Corollary|Proposition) (\d+)\.(\d+)\b', t):
        k = (m.group(1), int(m.group(2)), int(m.group(3)))
        if k[1] in chapters and k not in stated:
            errors.append(f'{name}: "{m.group(0)}" is not stated in ch{k[1]}.html')

# 4. images
for name, sc in scans.items():
    for a, line in sc.imgs:
        if 'alt' not in a:
            errors.append(f'{name}:{line}: <img src="{a.get("src")}"> has no alt')

# 5. links and 6. duplicate ids
for name, sc in scans.items():
    for i, c in sc.ids.items():
        if c > 1:
            errors.append(f'{name}: id "{i}" used {c} times')
    for href, line in sc.hrefs:
        if re.match(r'(https?:|mailto:|javascript:|data:)', href): continue
        path, _, frag = href.partition('#')
        path = path.split('?')[0]
        target = path or name
        if path and not (ROOT / path).exists():
            errors.append(f'{name}:{line}: link to missing page {path}'); continue
        moved = re.search(r"<script>location\.replace\('([a-z0-9-]+\.html)", src.get(target, ''))
        if moved and frag:
            errors.append(f'{name}:{line}: {target} has moved: link to {moved.group(1)}#{frag}'); continue
        if frag and target.endswith('.html') and target in scans:
            if frag not in scans[target].ids and '=' not in frag:
                code = src[target] + ''.join((ROOT / js).read_text(encoding='utf8') for js in re.findall(r'<script src="([a-z0-9-]+\.js)', src[target]) if (ROOT / js).exists())
                if re.search(r"['\"`]" + re.escape(frag.split('-', 1)[-1]) + r"['\"`]", code) or ('#' + re.sub(r'\d+$', '', frag) + '(') in code:
                    warnings.append(f'{name}:{line}: #{frag} is not a fixed id in {target} (a script handles it)')
                else:
                    errors.append(f'{name}:{line}: #{frag} not in {target}')

# 7. Core sections vs quarter plan (warning)
for n in chapters:
    s = src[f'ch{n}.html']
    plan = re.search(r'Quarter \(10 weeks\)</h3><ol>(.*?)</ol>', s, re.S)
    if not plan: continue
    ptxt = text(plan.group(1)).lower()
    for m in re.finditer(r'<h2[^>]*>(.*?)<span class="path core">', s):
        title = text(re.sub(r'<a class="std".*?</a>', '', m.group(1))).strip().lower()
        key = re.sub(r'^(explore|arena|culture|theory|what if\?|side quest)[:\s]*', '', title)
        words = [w for w in re.findall(r'[a-z]{5,}', key)]
        if words and not any(w in ptxt for w in words) and not title.startswith(('problems', 'logbook', 'culture', 'prophecies', 'worked', 'theory')):
            warnings.append(f'ch{n}.html: Core section "{title}" is not named in the quarter plan (check it fits the quarter sessions)')

for w in warnings: print('warning:', w)
for e in errors: print('ERROR:', e)
print(f'{len(errors)} errors, {len(warnings)} warnings ({len(pages)} pages, chapters 0–{last})')
sys.exit(1 if errors else 0)
