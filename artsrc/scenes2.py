"""Scenes repainted with the v2 patchwork style (see patch.py). Old scenes stay in scenes.py."""
import os, sys, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wc import Painting, MARKER
from scenes import W, H, rings, rain, palm
from patch import *

PAL = ['#d6457a', '#5fa85a', '#3a4fb0', '#f08a24', '#f4c430', '#3fb0a8', '#8a5cb0', '#ef8aa0',
       '#8a5a3a', '#7a7f8a', '#e24a2e', '#a8d468']


def pick(rnd, avoid):
    c = rnd.choice(PAL)
    while c in avoid:
        c = rnd.choice(PAL)
    return c


def town(p, x0, x1, base, top_mid, top_edge, seed=0):
    """A patchwork town: columns of stacked blocks, taller in the middle, crowned by domes and cones."""
    rnd = random.Random(seed)
    x = x0
    prev_col = []
    crowns = []
    while x < x1:
        w = rnd.choice([rnd.uniform(36, 60), rnd.uniform(55, 85), rnd.uniform(55, 85), rnd.uniform(85, 115)])
        u = min(1.0, max(0.0, (x + w / 2 - x0) / (x1 - x0)))
        env = top_edge + (top_mid - top_edge) * math.sin(math.pi * u) ** 0.8
        ht = base - env + rnd.uniform(-35, 35)
        y = base; k = 0; col = []
        while y > base - ht:
            h = rnd.choice([rnd.uniform(30, 48), rnd.uniform(45, 70), rnd.uniform(65, 95)])
            if y - h < base - ht - 10:
                h = max(26, y - (base - ht))
            avoid = set(col[-1:]) | ({prev_col[k]} if k < len(prev_col) else set())
            c = pick(rnd, avoid)
            block(p, x, y - h, x + w, y, c, rnd=rnd)
            r = rnd.random()
            if r < 0.35:
                dab(p, x + w * rnd.uniform(0.3, 0.7), y - h * 0.5, rnd.uniform(4, 7))
            elif r < 0.6:
                arch_mark(p, x + w / 2, y - h * 0.5, 5)
            elif r < 0.7:
                for i in range(2):
                    dab(p, x + w * (0.3 + 0.4 * i), y - h * 0.5, 4)
            col.append(c); y -= h; k += 1
        crowns.append((x, w, y, col[-1]))
        prev_col = col
        x += w + rnd.choice([0, 0, 1, 2])
    for x, w, y, c in crowns:
        r = rnd.random()
        cc = pick(rnd, {c})
        if r < 0.35:
            dome(p, x + w / 2, y + 2, w / 2, w * rnd.uniform(0.45, 0.7), cc, rnd=rnd)
        elif r < 0.7:
            cone(p, x + w / 2, y + 2, w * rnd.uniform(0.9, 1.05), w * rnd.uniform(0.7, 1.1), cc, rnd=rnd)
        elif r < 0.85:
            cypress(p, x + w / 2, y + 2, rnd.uniform(55, 85), rnd.choice(['#2f5a3a', '#1f4a5a', '#3a2a4a']), rnd=rnd)


def ch1b(out=None):
    out = out or os.environ.get('MW_OUT', '/tmp') + '/ch1_v2.jpg'
    p = Painting(W, H, seed=11)
    sign = p.rect_mask(90, 540, 470, 650)
    from patch import wobbly
    sun = p.poly_mask(wobbly(1180, 120, 46, 31))
    soft_sky(p, 0, 470, ['#b9a3d6', '#f2b8c6', '#a9c4e8', '#c7b2dd'], reserve=np.clip(sun, 0, 1), seed=5, blooms=2)
    disc(p, 1180, 120, 50, '#f08a24', seed=31, deep='#e24a2e')
    # a few small things floating, like toys in the sky
    for (bx, by, c) in [(300, 110, '#f4c430'), (420, 170, '#3fb0a8')]:
        disc(p, bx, by, 18, c, 0.9, seed=bx)
        p.ink([(bx, by + 18), (bx + 3, by + 40)], 1.2, '#3a2418', 0.7, 0.3)
    # green hill strip behind the town
    town(p, 70, 1240, 520, 215, 400, seed=7)
    strip(p, 440, 520, '#6fae5a', 0.5, mix='#3f8f6f', seed=2, x0=1235, reserve=None)
    # lighthouse: stacked blocks, red and white, crowned by a cone
    ly = 520
    for i, c in enumerate(['#e24a2e', '#fbf7ef', '#e24a2e', '#fbf7ef', '#e24a2e']):
        w = 64 - i * 4
        if c != '#fbf7ef':
            block(p, 1360 - w / 2, ly - 46, 1360 + w / 2, ly, c, gap=0)
        else:
            block(p, 1360 - w / 2, ly - 46, 1360 + w / 2, ly, '#e8e0d0', 0.25, gap=0)
        ly -= 46
    block(p, 1336, ly - 30, 1384, ly, '#f4c430', 0.85, gap=0)
    dab(p, 1360, ly - 15, 7, '#3a2418')
    cone(p, 1360, ly - 28, 62, 50, '#3a4fb0')
    for x, h in [(1290, 90), (1440, 110), (1520, 80)]:
        cypress(p, x, 522, h, '#2f5a3a')
    round_tree(p, 1260, 522, 80, '#3f8f4f')
    boats = [(640, 600, 90, '#d6457a', '#f4c430'), (820, 640, 110, '#f08a24', '#e24a2e'),
             (1010, 595, 80, '#5fa85a', None), (1180, 650, 100, '#f4c430', '#3fb0a8')]
    bm = sum(p.poly_mask([(cx - w / 2 + w / 2 * (1 - math.cos(t)), y + w * 0.28 * math.sin(t)) for t in np.linspace(0, math.pi, 22)]) for cx, y, w, c, f in boats)
    sres = np.clip(sign + bm, 0, 1)
    # sea strips
    strip(p, 520, 604, '#4f8fd0', 0.6, mix='#3fb0a8', seed=3, reserve=sres)
    strip(p, 606, 692, '#3a6fc0', 0.62, mix='#4f8fd0', seed=4, reserve=sres)
    strip(p, 694, 810, '#2a4fa0', 0.68, mix='#3a4fb0', seed=6, reserve=sres)
    # little bowl boats
    rnd = random.Random(9)
    for cx, y, w, c, f in boats:
        bowl_boat(p, cx, y, w, c, flag=f, rnd=rnd)
    # wave dashes
    for _ in range(26):
        x, y = rnd.uniform(500, 1580), rnd.uniform(560, 790)
        p.ink([(x, y), (x + rnd.uniform(14, 30), y + rnd.uniform(-2, 2))], 1.4, '#eaf2ff', 0.7, 0.2)
    # harbor sign with the water molecule
    block(p, 90, 540, 470, 650, '#8a5a3a', 0.8, gap=0)
    p.wash(p.stroke_mask([(150, 650), (150, 780)], 12), '#3a2418', 0.9, wobble=1)
    p.wash(p.stroke_mask([(410, 650), (410, 780)], 12), '#3a2418', 0.9, wobble=1)
    p.text((280, 582), 'MOJADITO', 54, MARKER, '#fff6e0', 0.95)
    rings(p, [(235, 626, 'H'), (280, 614, 'O'), (325, 626, 'H')], size=20)
    rain(p, 120, (0, 0, 1600, 800), seed=3, color='#e6ecff')
    p.border(16)
    return p.save(out)


if __name__ == '__main__':
    import time; t = time.time()
    ch1b(); print('done', time.time() - t)
