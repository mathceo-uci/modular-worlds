"""Companion pets for the travel journal (journal.html): watercolor layers, 480 x 480.

Each layer is painted on its own sheet and saved as transmittance (paint divided by the
bare paper), so white means "no paint". The page stacks the layers with
mix-blend-mode: multiply over a paper card, which is exactly how transparent watercolor
glazes combine (Beer-Lambert), so any combination looks painted, not pasted.

Features (the journal shows the product as a counting-principle moment):
  color    5  teal, coral, gold, violet, moss    body-<color>.jpg
  top      5  round ears, pointy ears, atom antennae (red O, blue N), leaf sprout, sailor cap
  marks    5  none, 2 stars (H is even), 3 stripes, 5 spots (oxygen weighs 5), 7 freckles (nitrogen weighs 7)
  carries  5  nothing, copper flask, umbrella (it rains in Mojadito), star (H), Book of Water
  5 x 5 x 5 x 5 = 625 companions.

    python3 pets.py            (writes ../art/pets/*.jpg; about a minute)
"""
import os, sys, math, random
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from wc import Painting

S = 480
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(HERE), 'art', 'pets')) + '/'
INK = '#1d2433'
COLORS = {'teal': ('#2f9bb0', '#7fd0dc'), 'coral': ('#e8735a', '#f6b39c'),
          'gold': ('#e2a72e', '#f5d77a'), 'violet': ('#8a63c9', '#c3a8ec'),
          'moss': ('#5f9e45', '#b4dc8c')}
BX, BY, RX, RY = 220, 300, 118, 108   # body centre and radii (head top near y = 192)


def oval(cx, cy, rx, ry, n=48, rot=0.0, wob=0.0, seed=0):
    rnd = random.Random(seed)
    c, s = math.cos(rot), math.sin(rot)
    out = []
    for t in np.linspace(0, 2 * math.pi, n, endpoint=False):
        k = 1 + wob * math.sin(3 * t + seed) + rnd.uniform(-wob, wob) * 0.4
        x, y = rx * math.cos(t) * k, ry * math.sin(t) * k
        out.append((cx + x * c - y * s, cy + x * s + y * c))
    return out


def body_pts():
    """Soft pear: narrower head, wider bottom, slightly flat base."""
    pts = []
    for t in np.linspace(0, 2 * math.pi, 72, endpoint=False):
        x, y = math.cos(t), math.sin(t)
        w = RX * (0.86 + 0.16 * max(0, y))           # wider below
        h = RY * (1.0 if y < 0 else 0.92)            # flatter base
        pts.append((BX + w * x + 3 * math.sin(5 * t), BY + h * y + 2 * math.cos(4 * t)))
    return pts


class Layer:
    def __init__(self, seed):
        self.p = Painting(S, S, seed=seed)
        self.base = self.p.c.copy()

    def save(self, name):
        t = np.clip(self.p.c / self.base, 0, 1)
        Image.fromarray((t * 255).astype(np.uint8)).save(OUT + name, quality=86, optimize=True)


def blob(p, pts, color, strength=0.8, mix=None, lw=2.2, edge=0.8):
    m = p.poly_mask(pts)
    p.wash(m, color, strength, wobble=1.5, edge=edge, mix=mix)
    p.ink(pts, lw, INK, 0.85, 1.0, closed=True)
    return m


def body(name, col, light):
    L = Layer(10); p = L.p
    # ground shadow
    p.wash(p.ellipse_mask(BX, BY + RY * 0.95, RX * 0.95, 14), '#8c8fa3', 0.35, wobble=4, edge=0.3)
    # feet first so the body overlaps them
    for dx in (-48, 48):
        blob(p, oval(BX + dx, BY + RY * 0.86, 30, 17, seed=dx), col, 0.85, mix=light, lw=2.0)
    m = blob(p, body_pts(), col, 0.78, mix=light, lw=2.4)
    # belly: lift paint, like a watercolorist would, then a pale glaze
    belly = p.poly_mask(oval(BX + 4, BY + 34, RX * 0.55, RY * 0.5, wob=0.02, seed=3))
    p.lift(belly * m, 0.75)
    p.wash(belly * m, light, 0.25, wobble=3, edge=0.4)
    # little arms
    for side in (-1, 1):
        arm = oval(BX + side * RX * 0.86, BY + 26, 13, 24, rot=-side * 0.6, seed=side + 7)
        p.wash(p.poly_mask(arm), col, 0.95, wobble=1.2, edge=0.8, mix=light)
        p.ink(arm, 1.8, INK, 0.8, 0.8, closed=True)
    # cheek-side shading on the lower edge
    p.wash(p.poly_mask(oval(BX + 30, BY + 60, RX * 0.8, RY * 0.45)) * m, col, 0.18, wobble=6, edge=0.2)
    L.save(f'body-{name}.jpg')


def ears(kind, name, col, light):
    L = Layer(20 + len(name)); p = L.p
    for side in (-1, 1):
        x = BX + side * 62
        if kind == 'round':
            pts = oval(x, 186, 32, 30, seed=side + 4)
            blob(p, pts, col, 0.85, mix=light)
            p.wash(p.poly_mask(oval(x, 190, 16, 15)), '#f29b9b', 0.45, wobble=2, edge=0.4)
        else:  # pointy, with curved sides like a fox kit
            def curve(a, c, b, n=10):
                return [((1-t)**2*a[0] + 2*(1-t)*t*c[0] + t*t*b[0], (1-t)**2*a[1] + 2*(1-t)*t*c[1] + t*t*b[1]) for t in np.linspace(0, 1, n)]
            tip = (x + side * 30, 116)
            outer, inner_b = (x - side * 34, 214), (x + side * 30, 212)
            pts = curve(outer, (x - side * 30, 150), tip) + curve(tip, (x + side * 40, 160), inner_b)[1:]
            blob(p, pts, col, 0.85, mix=light)
            it = (tip[0] - side * 4, tip[1] + 28)
            inn = curve((x - side * 16, 206), (x - side * 14, 166), it) + curve(it, (x + side * 22, 172), (x + side * 16, 206))[1:]
            p.wash(p.poly_mask(inn), '#f29b9b', 0.42, wobble=2, edge=0.4)
    L.save(f'top-{kind}-{name}.jpg')


def antennae():
    L = Layer(31); p = L.p
    for side, ball in ((-1, '#d9483b'), (1, '#3b6fd9')):   # red O chip, blue N chip
        x0, y0 = BX + side * 34, 200
        x1, y1 = BX + side * 70, 120
        stalk = [(x0, y0), (x0 + side * 14, 168), (x1 - side * 6, 140), (x1, y1)]
        p.ink(stalk, 3.0, INK, 0.9, 1.2)
        blob(p, oval(x1, y1 - 6, 19, 18, seed=side + 9), ball, 0.85, lw=2.0)
        p.lift(p.ellipse_mask(x1 - 6, y1 - 12, 5, 4), 0.9)
    L.save('top-atoms.jpg')


def sprout():
    L = Layer(41); p = L.p
    p.ink([(BX, 200), (BX + 3, 176), (BX + 1, 150)], 3.2, '#3d6b2f', 0.9, 1.0)
    for side, ang in ((-1, -0.5), (1, 0.45)):
        cx, cy = BX + side * 34, 140 + (8 if side > 0 else 0)
        leaf = oval(cx, cy, 36, 16, rot=ang, seed=side + 2)
        blob(p, leaf, '#5fae4a', 0.85, mix='#a6d77a', lw=2.0)
        p.ink([(BX + 1, 150), (cx + side * 22 * math.cos(ang), cy + 22 * math.sin(ang) * side)], 1.4, '#2f5a25', 0.7, 0.6)
    L.save('top-sprout.jpg')


def cap():
    """A little sailor cap: the crew travels by boat."""
    L = Layer(121); p = L.p
    crown = oval(BX, 176, 58, 24, seed=12)
    p.wash(p.poly_mask(crown), '#dfe6ee', 0.5, wobble=1.5, edge=0.9)
    p.ink(crown, 2.0, INK, 0.85, 1.0, closed=True)
    band = [(BX - 60, 186), (BX - 30, 200), (BX + 30, 200), (BX + 60, 186), (BX + 58, 202), (BX + 30, 214), (BX - 30, 214), (BX - 58, 202)]
    blob(p, band, '#2b3f6b', 0.9, lw=1.8)
    p.wash(p.stroke_mask([(BX - 6, 168), (BX + 30, 160)], 3, 2), '#2b3f6b', 0.5, wobble=0.6)
    blob(p, oval(BX, 152, 11, 10, seed=4), '#d9483b', 0.85, lw=1.6)   # red pompom
    L.save('top-cap.jpg')


def stars2():
    """Two little stars: hydrogen is even."""
    L = Layer(131); p = L.p
    for k, (x, y, R) in enumerate([(-34, 338, 18), (36, 352, 15)]):
        pts = []
        for j in range(10):
            r = R if j % 2 == 0 else R * 0.45
            t = -math.pi / 2 + j * math.pi / 5 + 0.2 * k
            pts.append((BX + x + r * math.cos(t), y + r * math.sin(t)))
        blob(p, pts, '#f2b81f', 0.9, mix='#ffd95a', lw=1.5)
    L.save('marks-stars2.jpg')


def stripes3():
    """Three tabby stripes on top of the head."""
    L = Layer(141); p = L.p
    m = p.poly_mask(body_pts())
    for k, dx in enumerate((-36, 0, 36)):
        pts = [(BX + dx * 0.8, 192), (BX + dx * 0.95 + 3, 206), (BX + dx * 1.05, 220), (BX + dx * 1.12 - 2, 232)]
        p.wash(p.stroke_mask(pts, 9, 2) * m, '#3a2b55', 0.4, wobble=1.2, edge=0.7)
    L.save('marks-stripes3.jpg')


def face():
    L = Layer(51); p = L.p
    ey = 262
    for side in (-1, 1):
        ex = BX + side * 40
        eye = p.ellipse_mask(ex, ey, 13, 17) * (1 - p.ellipse_mask(ex - 4, ey - 7, 5, 5)) * (1 - p.ellipse_mask(ex + 4, ey + 6, 2.2, 2.2))
        p.wash(eye, INK, 1.25, wobble=0.6, edge=0.3, tooth=0)
        p.wash(p.ellipse_mask(ex + side * 14, ey + 34, 20, 11), '#ef6f6c', 0.32, wobble=4, edge=0.25)
    p.ink([(BX - 14, ey + 30), (BX - 6, ey + 38), (BX, ey + 34), (BX + 6, ey + 38), (BX + 14, ey + 30)], 2.4, INK, 0.9, 0.5)
    L.save('face.jpg')


def spots():
    """Five spots: oxygen weighs 5."""
    L = Layer(61); p = L.p
    for i, (x, y, r) in enumerate([(-90, -4, 13), (-70, 52, 11), (88, 2, 12), (66, 56, 14), (-26, -88, 10)]):
        p.wash(p.poly_mask(oval(BX + x, BY + y, r, r * 0.85, wob=0.08, seed=i)), '#3a2b55', 0.42, wobble=1.4, edge=0.9)
    L.save('marks-spots5.jpg')


def freckles():
    """Seven freckles across the nose and cheeks: nitrogen weighs 7 (4 on the left, 3 on the right)."""
    L = Layer(71); p = L.p
    for i, (x, y) in enumerate([(-66, 282), (-56, 292), (-70, 296), (-58, 304), (58, 284), (68, 294), (56, 300)]):
        p.wash(p.ellipse_mask(BX + x, y, 3.4, 3.0), '#6b3d2e', 0.75, wobble=0.4, edge=0.4)
    L.save('marks-freckles7.jpg')


def flask():
    L = Layer(81); p = L.p
    x, y = 372, 300
    pts = [(x - 10, y - 64), (x + 10, y - 64), (x + 10, y - 30), (x + 38, y + 30), (x + 34, y + 42), (x - 34, y + 42), (x - 38, y + 30), (x - 10, y - 30)]
    blob(p, pts, '#b8693a', 0.85, mix='#e3a06b')
    p.wash(p.poly_mask([(x - 30, y + 18), (x + 30, y + 18), (x + 34, y + 38), (x - 34, y + 38)]), '#3aa0c8', 0.55, wobble=1.5)  # water inside
    p.lift(p.stroke_mask([(x - 20, y + 4), (x - 6, y - 26)], 5), 0.8)
    blob(p, oval(x, y - 70, 13, 7), '#7a4a2a', 0.85, lw=1.6)   # cork
    L.save('item-flask.jpg')


def umbrella():
    L = Layer(91); p = L.p
    cx, cy = 360, 150
    p.ink([(cx, cy), (cx - 6, 290), (cx - 18, 302), (cx - 30, 296)], 3.2, INK, 0.9, 0.8)
    top = [(cx + 92 * math.cos(t), cy + 6 - 70 * math.sin(t)) for t in np.linspace(math.pi, 0, 28)]
    scal = []
    for k in range(4):          # scalloped hem, right to left
        x0 = cx + 92 - k * 46
        scal += [(x0 - 23 + 23 * math.cos(u), cy + 6 + 10 * math.sin(u)) for u in np.linspace(0, math.pi, 8)]
    canopy = top + scal
    blob(p, canopy, '#e34b6a', 0.8, mix='#f5a3b5')
    for k in (-1, 1):
        p.ink([(cx, cy - 62), (cx + k * 46, cy + 8)], 1.4, INK, 0.6, 0.8)
    p.wash(p.ellipse_mask(cx, cy - 66, 5, 5), INK, 0.8, wobble=0.3)
    rnd = random.Random(5)
    n = 0
    while n < 12:   # it rains in Mojadito, but not under the umbrella
        x, y = rnd.uniform(250, 470), rnd.uniform(10, 120)
        if (x - cx) ** 2 / 100 ** 2 + (y - cy) ** 2 / 78 ** 2 < 1.1: continue
        p.wash(p.stroke_mask([(x, y), (x - 4, y + 16)], 3, 1), '#4f9fd0', 0.6, wobble=0.5); n += 1
    L.save('item-umbrella.jpg')


def star():
    L = Layer(101); p = L.p
    cx, cy, R = 372, 236, 44
    pts = []
    for k in range(10):
        r = R if k % 2 == 0 else R * 0.46
        t = -math.pi / 2 + k * math.pi / 5 + 0.12
        pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    p.wash(p.ellipse_mask(cx, cy, R * 1.35, R * 1.35), '#ffe9a0', 0.35, wobble=8, edge=0.1)
    blob(p, pts, '#f2b81f', 0.9, mix='#ffd95a')
    p.ink([(cx - 30, cy + 46), (cx - 52, cy + 62)], 2.6, INK, 0.85, 0.6)   # stick in the paw
    L.save('item-star.jpg')


def book():
    L = Layer(111); p = L.p
    x, y = 372, 318
    cover = [(x - 46, y - 38), (x + 40, y - 46), (x + 48, y + 34), (x - 40, y + 42)]
    blob(p, cover, '#2f7fb8', 0.85, mix='#6bb6e0')
    p.wash(p.poly_mask([(x - 40, y + 42), (x + 48, y + 34), (x + 48, y + 44), (x - 38, y + 52)]), '#f2ead6', 0.5, wobble=1)
    p.ink([(x - 40, y + 42), (x - 38, y + 52), (x + 48, y + 44), (x + 48, y + 34)], 1.6, INK, 0.8, 0.6)
    drop = [(x + 2, y - 28)] + [(x + 2 + 15 * math.sin(t), y + 4 - 15 * math.cos(t)) for t in np.linspace(math.pi * 0.25, math.pi * 1.75, 22)]
    p.lift(p.poly_mask(drop), 0.85)
    p.wash(p.poly_mask(drop), '#9fe0f0', 0.5, wobble=1)
    p.ink(drop, 1.6, INK, 0.8, 0.6, closed=True)
    L.save('item-book.jpg')


def paper():
    p = Painting(S, S, seed=3)
    p.save(OUT + 'paper.jpg', quality=86)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    jobs = sys.argv[1:] or ['bodies', 'tops', 'face', 'marks', 'items', 'paper']
    if 'bodies' in jobs:
        for n, (c, l) in COLORS.items(): body(n, c, l)
    if 'tops' in jobs:
        for n, (c, l) in COLORS.items(): ears('round', n, c, l); ears('pointy', n, c, l)
        antennae(); sprout(); cap()
    if 'face' in jobs: face()
    if 'marks' in jobs: spots(); freckles(); stars2(); stripes3()
    if 'items' in jobs: flask(); umbrella(); star(); book()
    if 'paper' in jobs: paper()
