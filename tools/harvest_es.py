#!/usr/bin/env python3
"""One-off (Dec 2026): move the inline Spanish of the English pages into the Spanish catalog.

Before the language editions, chapter pages carried Spanish next to the English
(caption pairs, recaps, "En español" boxes, overheard lines, the second page of the
Tower Mancala printout). This script pairs each Spanish piece with its English twin,
stores the pair in i18n/es/<page>.json and removes the Spanish from the English page.
Run once; it does nothing on pages that no longer have inline Spanish.
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n
from bs4 import Tag

def key_of(html):
    soup = i18n.parse(html)
    segs = i18n.segments(soup)
    return segs

def balanced(s, start, tag='details'):
    """end index of the element whose start tag begins at s[start]"""
    depth = 0; i = start
    pat = re.compile(r'<(/?)%s\b[^>]*>' % tag)
    for m in pat.finditer(s, start):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return m.end()
    raise ValueError('unbalanced')

def seg_list(html):
    soup = i18n.parse(html)
    return [k for k, _ in i18n.segments(soup)], [(k, a) for k, t, a, kind in i18n.attr_items(soup)]

def run(pg):
    path = os.path.join(i18n.ROOT, pg)
    html = i18n.read(path)
    pairs = []          # (kind, en, es)
    log = []
    # captions
    def cap(m):
        pairs.append(('seg', m.group(1), m.group(2)))
        return '<figcaption>' + m.group(1) + '</figcaption>'
    html = re.sub(r'<figcaption><span lang="en">(.*?)</span> <span lang="es" class="es-cap">(.*?)</span></figcaption>', cap, html)
    # recaps
    def recap(m):
        pairs.append(('seg', m.group(2), m.group(3)))
        return m.group(1) + m.group(2) + '</p>'
    html = re.sub(r'(<p class="recap">)(.*?)<br><span lang="es">(.*?)</span></p>', recap, html)
    # overheard
    def over(m):
        pairs.append(('seg', m.group(2), m.group(3)))
        return m.group(1) + m.group(2) + '</p>'
    html = re.sub(r'(<div class="overheard"><p>)(.*?)</p><p lang="es">(.*?)</p>', over, html)
    # ship's log video caption: no Spanish box any more
    html = html.replace(' Spanish version in the box below.', '')
    # "En español" boxes: align with the English blocks before them in the same parent
    while True:
        i = html.find('<details class="es" lang="es">')
        if i < 0: break
        j = balanced(html, i)
        es_html = html[i:j]
        # English part: from the start of the parent container to i
        # find the nearest enclosing opener among shiplog / fguide / storyp
        k = max(html.rfind('<div class="shiplog">', 0, i), html.rfind('<aside class="fguide"', 0, i), html.rfind('storyp"', 0, i))
        k = html.rfind('<', 0, k + 1) if k >= 0 else k
        en_html = html[k:i]
        # drop earlier Spanish boxes already removed; drop nested overheard
        en_segs, en_attrs = seg_list(en_html)
        es_soup = i18n.parse(es_html)
        es_soup.find('summary').decompose()
        es_segs = [k2 for k2, _ in i18n.segments(es_soup)]
        es_attrs = [(k2, a) for k2, t, a, kind in i18n.attr_items(es_soup)]
        n = min(len(en_segs), len(es_segs))
        if len(en_segs) != len(es_segs):
            log.append(f'{pg}: box at {i}: {len(en_segs)} English vs {len(es_segs)} Spanish blocks, tail-aligned')
        for a, b in zip(en_segs[len(en_segs) - n:], es_segs[len(es_segs) - n:]):
            pairs.append(('seg', a, b))
        # attributes: same attribute names in order (video aria-label)
        ea = [x for x in en_attrs if x[1] == 'aria-label']; sa = [x for x in es_attrs if x[1] == 'aria-label']
        for (a, _), (b, _) in zip(ea[::-1], sa[::-1]):
            pairs.append(('attr', a, b))
        # remove the box (and a newline before it)
        html = html[:i].rstrip(' ') + html[j:]
        html = re.sub(r'\n(\s*\n)+', '\n', html[:i + 1]) + html[i + 1:] if False else html
    # Tower Mancala printout: Spanish page
    m = re.search(r'\n?<section class="page" lang="es">', html)
    if m:
        a = m.start(); b = html.index('</section>', a) + len('</section>')
        es_html = html[a:b]
        m2 = re.search(r'<section class="page" lang="en">', html)
        en_html = html[m2.start():html.index('</section>', m2.start()) + 10]
        en_segs, en_attrs = seg_list(en_html); es_segs, es_attrs = seg_list(es_html)
        if len(en_segs) != len(es_segs):
            log.append(f'{pg}: printout {len(en_segs)} vs {len(es_segs)}')
        for x, y in zip(en_segs, es_segs): pairs.append(('seg', x, y))
        for (x, _), (y, _) in zip(en_attrs, es_attrs): pairs.append(('attr', x, y))
        html = html[:a] + html[b:]
    # normalise keys exactly as the extractor will see them
    out = []
    for kind, en, es in pairs:
        if kind == 'seg':
            ek = [k2 for k2, _ in i18n.segments(i18n.parse('<p>' + en + '</p>'))] if '<' in en or True else [en]
            sk = [k2 for k2, _ in i18n.segments(i18n.parse('<p>' + es + '</p>'))]
            if len(ek) == 1 and len(sk) == 1:
                out.append(('seg', ek[0], sk[0]))
            elif len(ek) == len(sk):
                out.extend(('seg', x, y) for x, y in zip(ek, sk))
            else:
                log.append(f'{pg}: could not pair {en[:60]!r}')
        else:
            out.append((kind, en, es))
    with open(path, 'w', encoding='utf8') as f:
        f.write(html)
    return out, log

if __name__ == '__main__':
    import json
    allpairs = {}
    for pg in sys.argv[1:]:
        out, log = run(pg)
        for l in log: print(l)
        allpairs[pg] = out
        print(pg, len(out), 'pairs')
    with open('/tmp/es_pairs.json', 'w', encoding='utf8') as f:
        json.dump(allpairs, f, ensure_ascii=False, indent=0)
