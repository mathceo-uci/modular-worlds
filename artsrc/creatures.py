"""Field-guide creatures for Modular Worlds, Chapters 0-8 (1200 x 800 watercolors).

Each picture shows its creature's math exactly (see story/content.py for the questions):
  creature0 parejitos   15 fireflies: 7 glowing pairs + 1 dark single
  creature1 gotitas     drops 9, 13, 17, 9, 13 merge into 61
  creature2 amonitas    a shell with chambers 13, 19, 25 (total 57)
  creature3 beetles     3 beetles carry 5 in, 2 beetles carry 7 out: net 1
  creature4 crabs       coins 5, 5, 7, 7 = 24, sign NO CHANGE
  creature5 goats       boulder 64 cracks into six goats of 2
  creature6 clock crab  12-dial, footprints on 0, 4, 8
  creature7 cicadas     13 and 17, banner 221
  creature8 moths       13 lamps, moths on 1, 3, 9

Usage (fonts: set MW_FONTS to a folder with Roboto-Bold.ttf, Roboto-Regular.ttf,
Roboto-Italic.ttf and PermanentMarker-Regular.ttf; MW_OUT to the output folder):
    timeout 115 python3 creatures.py 3
No crew members are drawn (the college-age cast is not in the art yet).
"""
import os, sys, math, random
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import wc
FONTS = os.environ.get('MW_FONTS')
if FONTS:
    wc.ROBOTO = FONTS.rstrip('/') + '/'
    wc.MARKER = wc.ROBOTO + 'PermanentMarker-Regular.ttf'
    wc.Painting.text.__defaults__ = (40, wc.MARKER, '#1d2433', 0.9, 'mm', 0)
import scenes
from scenes import sky_bands, fill_strokes, stars, quad, gaussian, clockface
from wc import Painting

W, H = 1200, 800
scenes.W, scenes.H = W, H
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(HERE), 'art')) + '/'
RB = wc.ROBOTO + 'Roboto-Bold.ttf'
RI = wc.ROBOTO + 'Roboto-Italic.ttf'
MK = wc.MARKER
INK = '#1d2433'


def oval(cx, cy, rx, ry, n=40, rot=0.0):
    c, s = math.cos(rot), math.sin(rot)
    return [(cx + rx * math.cos(t) * c - ry * math.sin(t) * s, cy + rx * math.cos(t) * s + ry * math.sin(t) * c)
            for t in np.linspace(0, 2 * math.pi, n)]


def blobw(p, pts, color, strength=0.85, lw=1.8, mix=None, edge=0.8):
    m = p.poly_mask(pts)
    p.lift(m, 0.95)
    p.wash(m, color, strength, wobble=1.5, edge=edge, mix=mix)
    p.ink(pts, lw, INK, 0.85, 1.0, closed=True)
    return m


def label(p, title, sub, y=740):
    p.lift(p.rect_mask(330, y - 42, 870, y + 40), 0.8)
    p.text((600, y - 10), title, 40, MK, INK, 0.92)
    p.text((600, y + 24), sub, 22, RI, '#5a3a24', 0.9)


def number(p, x, y, s, size=30, color=INK, pad=None):
    if pad:
        p.lift(p.ellipse_mask(x, y, pad, pad * 0.8), 0.85)
    p.text((x, y), s, size, RB, color, 0.95)


def glow(p, x, y, r, color='#ffd66a'):
    g = gaussian(p.ellipse_mask(x, y, r, r), r * 0.45)
    p.lift(g / max(g.max(), 1e-6), 0.95)
    p.light(g / max(g.max(), 1e-6), color, 0.85)


def legs(p, x, y, n, span, length, side=1, w=2.0):
    for k in range(n):
        dx = -span / 2 + span * k / max(1, n - 1)
        p.ink([(x + dx, y), (x + dx + side * 6, y + length * 0.6), (x + dx + side * 2, y + length)], w, INK, 0.85, 0.6)


def ridgeline(x0, x1, base, px, h, seed=0, n=48, rough=0.09):
    """An organic mountain outline: uneven shoulders, a few knobs, a slightly off-center summit."""
    rnd = random.Random(seed)
    lw, rw = px - x0, x1 - px
    pts = []
    for i in range(n + 1):
        u = i / n
        x = x0 + (x1 - x0) * u
        d = (px - x) / lw if x <= px else (x - px) / rw          # 0 at the summit, 1 at the foot
        prof = (1 - d) ** rnd.choice([1.15, 1.3]) if i else 0.0
        knob = sum(a * math.sin(f * u * math.pi + ph) for a, f, ph in
                   ((0.05, 3.1, seed), (0.035, 7.3, seed * 2.1), (0.02, 13.7, seed * 0.7)))
        y = base - h * max(0.0, prof + knob * (1 - d) + rnd.uniform(-rough, rough) * 0.25 * (1 - d))
        pts.append((x + rnd.uniform(-3, 3), min(base, y)))
    pts[0], pts[-1] = (x0, base), (x1, base)
    return pts


def mountain(p, x0, x1, base, px, h, col, shade, seed=0):
    top = ridgeline(x0, x1, base, px, h, seed)
    m = p.poly_mask(top + [(x1, base + 6), (x0, base + 6)])
    p.wash(m, col, 0.55, wobble=3, edge=0.7, mix=shade, rough=0.6, bloom=0.3)
    rnd = random.Random(seed + 9)
    # shadow side: the right flank from the summit down, bounded by a wandering valley line
    k0 = top.index(max(top, key=lambda q: base - q[1])); sx, sy = top[k0]
    right = top[k0:]
    valley = []
    for t in np.linspace(1, 0, 14):
        vx = sx + (x1 - sx) * t * 0.55 + rnd.uniform(-8, 8)
        vy = sy + (base - sy) * t + rnd.uniform(-6, 6)
        valley.append((vx, vy))
    sh = p.poly_mask(right + valley, blur=2) * m
    p.wash(sh, shade, 0.4, wobble=3, edge=0.5, rough=0.7, gran=0.5)
    for k in range(3):   # a few dry-brush gullies
        gx = sx + rnd.uniform(-0.25, 0.35) * (x1 - x0) * 0.3
        g = [(gx + j * rnd.uniform(2, 9), sy + 20 + j * (base - sy) * 0.11) for j in range(7)]
        p.ink(g, rnd.uniform(1.0, 2.2), shade, 0.35, 2.5)
    # snow: an irregular cap that drips down the gullies
    cap = [q for q in top if q[1] < sy + h * 0.2]
    if len(cap) > 2:
        drips = []
        for i, (x, y) in enumerate(cap[::-1]):
            drips.append((x, y + h * rnd.uniform(0.07, 0.2) if i % 2 else y + h * rnd.uniform(0.03, 0.09)))
        p.lift(p.poly_mask(cap + drips, blur=1.5), 0.75)
    # broken, wobbly ink only along the ridge, with gaps
    i = 1
    while i < len(top) - 2:
        j = min(len(top) - 1, i + rnd.randint(5, 11))
        p.ink(top[i:j], rnd.uniform(1.0, 1.8), INK, rnd.uniform(0.45, 0.8), 1.6)
        i = j + rnd.randint(1, 3)


# ------------------------------------------------------------------ 0 parejitos
def c0():
    p = Painting(W, H, seed=100)
    sky_bands(p, 0, 640, ['#1c2a6a', '#2a3a86', '#3b2f7a', '#18245a'], n=10, gap=6, strength=0.85, seed=101)
    stars(p, 70, (20, 20, 1180, 300), seed=102)
    # rooftops and papel picado line
    for i, x in enumerate(range(-20, 1220, 170)):
        h = 120 + 40 * ((i * 37) % 3)
        rj = random.Random(i)
        quad(p, [(x + rj.uniform(-4, 4), 640), (x + 150 + rj.uniform(-4, 4), 640), (x + 146 + rj.uniform(-5, 5), 640 - h + rj.uniform(-6, 6)),
                 (x + 75 + rj.uniform(-12, 12), 600 - h + rj.uniform(-10, 8)), (x + 4 + rj.uniform(-5, 5), 640 - h + rj.uniform(-6, 6))],
             ['#3a2a5a', '#2a3a5a', '#45305a'][i % 3], 0.7, lw=1.2)
    fill_strokes(p, p.rect_mask(0, 640, W, 800), ['#5a4a3a', '#6a5a46', '#4a3c30'], 640, 800, thick=30, strength=0.6, seed=103)
    # seven pairs (glow, joined by a thread of light) and one dark single
    rnd = random.Random(104)
    pairs = [(150, 200), (330, 140), (520, 250), (700, 160), (880, 240), (1040, 150), (560, 330)]
    for (x, y) in pairs:
        a = rnd.uniform(-0.6, 0.6); d = rnd.uniform(46, 64)
        x2, y2 = x + d * math.cos(a), y + d * math.sin(a)
        for (fx, fy) in ((x, y), (x2, y2)):
            glow(p, fx, fy, 34)
            p.wash(p.ellipse_mask(fx, fy, 7, 5), '#3a2a1a', 0.8, wobble=0.5)
            p.ink([(fx - 9, fy - 6), (fx - 3, fy - 2)], 1.2, '#e8eef8', 0.7, 0.2)
            p.ink([(fx + 9, fy - 6), (fx + 3, fy - 2)], 1.2, '#e8eef8', 0.7, 0.2)
        p.ink([(x, y), ((x + x2) / 2, (y + y2) / 2 - 8), (x2, y2)], 1.0, '#fff0b0', 0.6, 0.4)
    # the single, dark, waiting on a chimney edge
    sx, sy = 1010, 360
    p.lift(p.ellipse_mask(sx, sy, 30, 30), 0.55)
    p.wash(p.ellipse_mask(sx, sy, 9, 7), '#2a2018', 0.95, wobble=0.5)
    for t in np.linspace(0, 2 * math.pi, 14, endpoint=False):
        p.ink([(sx + 30 * math.cos(t), sy + 30 * math.sin(t)), (sx + 30 * math.cos(t + 0.22), sy + 30 * math.sin(t + 0.22))], 1.6, '#e8eef8', 0.8, 0.1)
    p.ink([(sx - 10, sy - 7), (sx - 3, sy - 2)], 1.2, '#c9d2e0', 0.6, 0.2)
    p.ink([(sx + 10, sy - 7), (sx + 3, sy - 2)], 1.2, '#c9d2e0', 0.6, 0.2)
    p.lift(p.rect_mask(925, 402, 1095, 440), 0.9)
    p.text((1010, 421), 'left over: 1', 22, RB, INK, 0.95)
    p.lift(p.rect_mask(80, 40, 360, 80), 0.9)
    p.text((220, 60), '7 pairs glowing', 22, RB, INK, 0.95)
    label(p, 'PAREJITOS', 'fifteen fireflies: seven pairs, one left over')
    p.border(14)
    return p.save(OUT + 'creature0.jpg')


# ------------------------------------------------------------------ 1 gotitas
def drop(p, x, y, r, color='#3aa0c8', n=None, size=26):
    pts = []
    for t in np.linspace(0, 2 * math.pi, 60):
        # teardrop: round bottom, point on top
        px = x + r * math.sin(t) * (1 - 0.5 * max(0, math.cos(t)) ** 2)
        py = y - r * math.cos(t) * (1.35 if math.cos(t) > 0 else 1.0)
        pts.append((px, py))
    blobw(p, pts, color, 0.7, mix='#8fd3e8')
    p.lift(p.ellipse_mask(x - r * 0.35, y - r * 0.2, r * 0.18, r * 0.28), 0.9)
    p.wash(p.ellipse_mask(x - r * 0.22, y + r * 0.15, 3, 4), INK, 0.9, wobble=0.3)
    p.wash(p.ellipse_mask(x + r * 0.22, y + r * 0.15, 3, 4), INK, 0.9, wobble=0.3)
    if n:
        number(p, x, y + r * 0.55, n, size)


def c1():
    p = Painting(W, H, seed=110)
    sky_bands(p, 0, 470, ['#9fb8c8', '#b8c8d0', '#8faabc', '#c8d4da'], n=8, gap=8, strength=0.55, seed=111)
    fill_strokes(p, p.rect_mask(0, 470, W, 800), ['#0c5f73', '#1d7f8f', '#2f8f9a'], 470, 800, thick=26, strength=0.55, seed=112, amp=3)
    rnd = random.Random(113)
    for _ in range(120):
        x, y = rnd.uniform(0, W), rnd.uniform(0, 640)
        p.ink([(x, y), (x - 6, y + 22)], 1.0, '#e8f2f8', 0.55, 0.2)
    five = [(130, 250, '9'), (290, 170, '13'), (450, 280, '17'), (230, 420, '9'), (420, 470, '13')]
    for (x, y, n) in five:
        drop(p, x, y, 54, n=n, size=26)
    # flow lines into the big one
    for (x, y, _) in five:
        p.ink([(x + 50, y), ((x + 760) / 2, (y + 330) / 2 - 30), (720, 340)], 1.6, '#e8f8ff', 0.75, 1.2)
    drop(p, 860, 360, 128, color='#2b8fb8', n='61', size=56)
    p.lift(p.rect_mask(600, 520, 1120, 600), 0.75)
    p.text((860, 548), '9 + 13 + 17 + 9 + 13 = 61', 26, RB, INK, 0.95)
    p.text((860, 582), '61 = 4·15 + 1, in the Book', 20, RI, '#0c5f73', 0.95)
    label(p, 'GOTITAS', 'five merge into one: 1, 5, 9, 13 … never two')
    p.border(14)
    return p.save(OUT + 'creature1.jpg')


# ------------------------------------------------------------------ 2 amonitas
def c2():
    p = Painting(W, H, seed=120)
    sky_bands(p, 0, 520, ['#f2e39a', '#e8d27a', '#f5ecb8', '#d8c86a'], n=8, gap=8, strength=0.5, seed=121)
    rock = [(120, 620), (260, 520), (520, 490), (820, 500), (1060, 560), (1120, 640), (90, 660)]
    blobw(p, rock, '#8a8478', 0.6, mix='#6a7060')
    fill_strokes(p, p.rect_mask(0, 640, W, 800), ['#5a7a6a', '#4a6a5a', '#6a8a6a'], 640, 800, thick=28, strength=0.55, seed=122)
    # shell: three chambers around a spiral
    cx, cy = 600, 360
    chambers = [(cx + 40, cy + 10, 62, '13', '#e8a060'), (cx - 45, cy + 25, 88, '19', '#d88a4a'), (cx - 10, cy - 50, 120, '25', '#c8743a')]
    for (x, y, r, n, col) in chambers[::-1]:
        blobw(p, oval(x, y, r, r * 0.92, rot=0.3), col, 0.75, mix='#f2c890')
    sp = [(cx + 40 + 120 * (t / 12) * math.cos(t), cy + 10 + 110 * (t / 12) * math.sin(t)) for t in np.linspace(0.1, 12, 90)]
    p.ink(sp, 2.0, '#5a3014', 0.6, 0.6)
    number(p, cx + 40, cy + 14, '13', 30, pad=26)
    number(p, cx - 85, cy + 60, '19', 30, pad=26)
    number(p, cx - 30, cy - 120, '25', 34, pad=28)
    # body and eye stalks
    body = [(cx + 60, cy + 95), (cx + 260, cy + 100), (cx + 330, cy + 60), (cx + 300, cy + 125), (cx + 40, cy + 135)]
    blobw(p, body, '#b8c87a', 0.7)
    p.ink([(cx + 300, cy + 75), (cx + 320, cy + 10)], 2.4, INK, 0.85)
    p.ink([(cx + 285, cy + 75), (cx + 290, cy + 18)], 2.4, INK, 0.85)
    p.wash(p.ellipse_mask(cx + 320, cy + 8, 7, 7), INK, 0.9, wobble=0.3)
    p.wash(p.ellipse_mask(cx + 290, cy + 15, 7, 7), INK, 0.9, wobble=0.3)
    p.lift(p.rect_mask(120, 150, 420, 230), 0.75)
    p.text((270, 175), '13 + 19 + 25 = 57', 26, RB, INK, 0.95)
    p.text((270, 210), 'each chamber 6 more', 19, RI, '#5a3a24', 0.95)
    label(p, 'AMONITAS', 'three chambers, odd: the Keeper of Water keeps it')
    p.border(14)
    return p.save(OUT + 'creature2.jpg')


# ------------------------------------------------------------------ 3 spark beetles
def beetle(p, x, y, color, load, facing=1):
    body = oval(x, y, 46, 30)
    blobw(p, body, color, 0.85, mix='#3a2a1a')
    p.ink([(x, y - 30), (x, y + 30)], 1.6, INK, 0.7, 0.3)
    head = oval(x + facing * 52, y, 16, 14)
    blobw(p, head, '#2a2018', 0.9)
    legs(p, x - 20, y + 26, 3, 50, 22)
    # sack on its back
    sx = x - facing * 6
    sack = oval(sx, y - 52, 30, 26)
    blobw(p, sack, '#e8d6a8', 0.6)
    number(p, sx, y - 52, load, 28)


def c3():
    p = Painting(W, H, seed=130)
    sky_bands(p, 0, 360, ['#3a1a1a', '#5a2a1a', '#7a3a1a', '#2a1a1a'], n=8, gap=6, strength=0.8, seed=131)
    fill_strokes(p, p.rect_mask(0, 360, W, 800), ['#4a4a4a', '#5a5450', '#3a3836', '#6a6058'], 360, 800, thick=30, strength=0.6, seed=132)
    rnd = random.Random(133)
    for _ in range(40):
        x, y = rnd.uniform(0, W), rnd.uniform(20, 340)
        glow(p, x, y, rnd.uniform(4, 9), '#ffb04a')
    # nest in the middle
    nest = oval(600, 470, 120, 60)
    blobw(p, nest, '#7a5a3a', 0.8, mix='#4a3020')
    p.wash(p.ellipse_mask(600, 470, 70, 30), '#2a1a10', 0.85, wobble=1)
    number(p, 600, 470, 'NET 1', 26, '#ffe8b0')
    # three oxygen beetles walking IN (from the left, facing right)
    for i, (x, y) in enumerate([(170, 420), (260, 560), (150, 650)]):
        beetle(p, x, y, '#d8602a', '5', facing=1)
        p.ink([(x + 80, y), (x + 150, y + (470 - y) * 0.3)], 2.4, '#ffd08a', 0.85, 0.5)
        p.ink([(x + 140, y + (470 - y) * 0.3 - 8), (x + 150, y + (470 - y) * 0.3), (x + 138, y + (470 - y) * 0.3 + 8)], 2.4, '#ffd08a', 0.85, 0.3)
    # two nitrogen beetles walking OUT (to the right)
    for i, (x, y) in enumerate([(900, 430), (980, 600)]):
        beetle(p, x, y, '#2b6fb8', '7', facing=1)
        p.ink([(x - 150, y + (470 - y) * 0.3), (x - 70, y)], 2.4, '#bcd8ff', 0.85, 0.5)
        p.ink([(x - 80, y - 8), (x - 70, y), (x - 82, y + 8)], 2.4, '#bcd8ff', 0.85, 0.3)
    p.lift(p.rect_mask(80, 120, 520, 200), 0.75)
    p.text((300, 145), '5 + 5 + 5 − 7 − 7 = 1', 26, RB, INK, 0.95)
    p.text((300, 180), 'three in, two out: five trips', 19, RI, '#5a3a24', 0.95)
    label(p, 'SPARK BEETLES', 'oxygen beetles carry 5, nitrogen beetles carry 7')
    p.border(14)
    return p.save(OUT + 'creature3.jpg')


# ------------------------------------------------------------------ 4 change crabs
def crab(p, x, y, color='#c8401a', s=1.0):
    body = oval(x, y, 120 * s, 70 * s)
    blobw(p, body, color, 0.85, mix='#e8703a')
    for side in (-1, 1):
        for k in range(3):
            bx = x + side * (70 + 18 * k) * s
            p.ink([(bx, y + 30 * s), (bx + side * 40 * s, y + 70 * s), (bx + side * 52 * s, y + 110 * s)], 4 * s, INK, 0.85, 0.6)
    for side in (-1, 1):
        p.ink([(x + side * 30 * s, y - 60 * s), (x + side * 36 * s, y - 100 * s)], 3, INK, 0.85)
        p.wash(p.ellipse_mask(x + side * 36 * s, y - 104 * s, 9 * s, 9 * s), INK, 0.9, wobble=0.3)


def coin(p, x, y, n, r=34):
    blobw(p, oval(x, y, r, r), '#d8a838', 0.8, mix='#f2d070')
    p.ink(oval(x, y, r * 0.75, r * 0.75), 1.2, '#7a5a14', 0.6, 0.6, closed=True)
    number(p, x, y, n, 28)


def c4():
    p = Painting(W, H, seed=140)
    sky_bands(p, 0, 380, ['#c8d8c8', '#b0c8b8', '#d8e0c8', '#a8c0b0'], n=8, gap=8, strength=0.5, seed=141)
    fill_strokes(p, p.rect_mask(0, 380, W, 520), ['#5a8a7a', '#4a7a6a', '#6a9a7a'], 380, 520, thick=22, strength=0.55, seed=142)
    for i, y in enumerate(range(520, 800, 46)):
        quad(p, [(0, y), (W, y + 4), (W, y + 42), (0, y + 40)], ['#8a5a32', '#7a4a2a', '#9a6a3a'][i % 3], 0.75, lw=1.2)
    # NO CHANGE board
    p.lift(p.rect_mask(780, 120, 1120, 260), 1.0)
    quad(p, [(780, 120), (1120, 120), (1120, 260), (780, 260)], '#f4ead2', 0.5)
    p.text((950, 170), 'NO CHANGE', 44, MK, '#8a1a10', 0.92)
    p.text((950, 222), 'fives and sevens only', 20, RI, '#5a3a24', 0.95)
    crab(p, 470, 470)
    number(p, 470, 470, '24', 40, '#fff6e0')
    for (x, y, n) in ((250, 330, '5'), (330, 270, '5'), (610, 270, '7'), (690, 330, '7')):
        coin(p, x, y, n)
    p.lift(p.rect_mask(780, 300, 1120, 380), 0.75)
    p.text((950, 325), '5 + 5 + 7 + 7 = 24', 26, RB, INK, 0.95)
    p.text((950, 360), 'never 23: nothing pays 23', 19, RI, '#5a3a24', 0.95)
    label(p, 'CHANGE CRABS', 'a crab with hunger 24, fed exactly')
    p.border(14)
    return p.save(OUT + 'creature4.jpg')


# ------------------------------------------------------------------ 5 stone goats
def goat(p, x, y, s=1.0):
    body = oval(x, y, 44 * s, 26 * s)
    blobw(p, body, '#a8a092', 0.75, mix='#7a7468', lw=1.6)
    head = oval(x + 46 * s, y - 24 * s, 16 * s, 13 * s, rot=-0.4)
    blobw(p, head, '#9a9284', 0.8, lw=1.5)
    p.ink([(x + 44 * s, y - 36 * s), (x + 34 * s, y - 52 * s), (x + 24 * s, y - 50 * s)], 2.2, INK, 0.85, 0.4)
    for dx in (-28, -12, 16, 30):
        p.ink([(x + dx * s, y + 20 * s), (x + dx * s, y + 46 * s)], 3, INK, 0.85, 0.4)
    number(p, x - 4 * s, y + 2, '2', int(24 * s))


def c5():
    p = Painting(W, H, seed=150)
    sky_bands(p, 0, 420, ['#a8c8e8', '#c8d8f0', '#98b8e0', '#d0dcf0'], n=8, gap=8, strength=0.5, seed=151)
    for i, (x0, x1, px, h, col, sh) in enumerate(((-60, 470, 190, 230, '#7a8aaa', '#4a5a7a'), (240, 820, 545, 300, '#6a7a9a', '#3e4c6c'),
                                                   (640, 1110, 900, 250, '#7a8aaa', '#4a5a7a'), (930, 1270, 1125, 190, '#8a9ab4', '#5a6a8a'))):
        mountain(p, x0, x1, 440, px, h, col, sh, seed=150 + 7 * i)
    fill_strokes(p, p.rect_mask(0, 430, W, 800), ['#7a9a4a', '#6a8a3a', '#8aa85a'], 430, 800, thick=30, strength=0.55, seed=153)
    # cracked boulder 64
    bx, by = 330, 520
    rock = oval(bx, by, 150, 120)
    blobw(p, rock, '#8a8478', 0.75, mix='#6a6458')
    p.ink([(bx - 20, by - 120), (bx + 10, by - 60), (bx - 15, by - 10), (bx + 25, by + 40), (bx + 5, by + 118)], 3.0, INK, 0.9, 0.8)
    number(p, bx - 70, by - 20, '64', 46, pad=44)
    # six goats walking out
    spots = [(600, 440), (730, 470), (860, 440), (640, 590), (790, 610), (940, 580)]
    for (x, y) in spots:
        goat(p, x, y)
    p.lift(p.rect_mask(780, 150, 1140, 230), 0.75)
    p.text((960, 175), '64 = 2·2·2·2·2·2', 26, RB, INK, 0.95)
    p.text((960, 210), 'one boulder, one herd', 19, RI, '#5a3a24', 0.95)
    label(p, 'STONE GOATS', 'a boulder of 64 cracks into six goats of 2')
    p.border(14)
    return p.save(OUT + 'creature5.jpg')


# ------------------------------------------------------------------ 6 clock crab
def c6():
    p = Painting(W, H, seed=160)
    sky_bands(p, 0, 800, ['#f2b98a', '#e9a6a0', '#c9a3c8', '#f5d2a0'], n=12, gap=10, strength=0.45, seed=161)
    cx, cy, R = 600, 390, 290
    p.lift(p.ellipse_mask(cx, cy, R + 24, R + 24), 1.0)
    p.wash(p.ellipse_mask(cx, cy, R + 24, R + 24), '#b8862a', 0.75, wobble=1.5, edge=0.9, gran=0.4)
    p.lift(p.ellipse_mask(cx, cy, R, R), 1.0)
    p.wash(p.ellipse_mask(cx, cy, R, R), '#f6ecd0', 0.5, wobble=1.2, edge=0.9)
    p.ink(oval(cx, cy, R, R, 80), 2.2, '#3a2a1a', 0.85, 0.6, closed=True)
    pos = lambda k, r: (cx + r * math.cos(-math.pi / 2 + 2 * math.pi * k / 12), cy + r * math.sin(-math.pi / 2 + 2 * math.pi * k / 12))
    for k in range(12):
        p.ink([pos(k, R * 0.86), pos(k, R * 0.97)], 3.0 if k == 0 else 2.0, INK, 0.9, 0.2)
        x, y = pos(k, R * 0.74)
        number(p, x, y, str(k), 30 if k % 4 else 34, '#c8401a' if k % 4 == 0 else INK)
    # dotted triangle 0 -> 4 -> 8 -> 0 and footprints
    tri = [pos(0, R * 0.55), pos(4, R * 0.55), pos(8, R * 0.55)]
    for a, b in ((0, 1), (1, 2), (2, 0)):
        (x0, y0), (x1, y1) = tri[a], tri[b]
        for t in np.linspace(0.08, 0.92, 9):
            p.wash(p.ellipse_mask(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 4, 4), '#c8401a', 0.8, wobble=0.3)
    for k in (0, 4, 8):
        x, y = pos(k, R * 0.55)
        for dx, dy in ((-10, -6), (10, -6), (-12, 8), (12, 8)):
            p.wash(p.ellipse_mask(x + dx, y + dy, 4, 3), '#5a2a14', 0.85, wobble=0.3)
    # the crab, small, near mark 4
    x, y = pos(4, R * 0.36)
    crab(p, x, y, '#d8502a', s=0.35)
    p.lift(p.rect_mask(40, 40, 330, 150), 0.75)
    p.text((185, 70), 'step 8 on 12', 26, RB, INK, 0.95)
    p.text((185, 110), 'marks 0, 4, 8, home in 3', 19, RI, '#5a3a24', 0.95)
    label(p, 'CLOCK CRABS', 'it only reaches multiples of gcd(12, 8) = 4', y=748)
    p.border(14)
    return p.save(OUT + 'creature6.jpg')


# ------------------------------------------------------------------ 7 cicadas
def cicada(p, x, y, n, wing='#bfe0d8'):
    body = oval(x, y, 26, 58)
    blobw(p, body, '#3a4a2a', 0.85, mix='#6a7a3a')
    for side in (-1, 1):
        wingp = oval(x + side * 60, y + 10, 70, 26, rot=side * 1.2)
        m = p.poly_mask(wingp)
        p.lift(m, 0.9)
        p.wash(m, wing, 0.35, wobble=1.2, edge=0.9)
        p.ink(wingp, 1.4, INK, 0.7, 0.8, closed=True)
    for side in (-1, 1):
        p.wash(p.ellipse_mask(x + side * 18, y - 52, 10, 10), '#c8301a', 0.9, wobble=0.4)
    number(p, x, y + 4, n, 30, '#fff6e0')


def c7():
    p = Painting(W, H, seed=170)
    sky_bands(p, 0, 800, ['#d8e8c8', '#c8e0b8', '#e8f0d0', '#b8d8a8'], n=12, gap=10, strength=0.45, seed=171)
    # branch
    br = [(0, 560), (300, 520), (600, 540), (900, 500), (1200, 520)]
    p.wash(p.stroke_mask(br, 46, 30), '#6a4a2a', 0.85, wobble=2, edge=0.8, mix='#4a3018')
    p.ink(br, 2, INK, 0.6, 1.5)
    for (x, y) in ((260, 520), (840, 500)):
        for k in range(5):
            a = -math.pi / 2 + (k - 2) * 0.5
            leaf = oval(x + 90 * math.cos(a), y - 30 + 70 * math.sin(a), 46, 18, rot=a)
            blobw(p, leaf, ['#4a8a3a', '#5a9a4a', '#3a7a2a'][k % 3], 0.7, lw=1.2)
    cicada(p, 420, 440, '13')
    cicada(p, 760, 420, '17')
    # banner 221
    p.lift(p.rect_mask(400, 120, 800, 230), 0.9)
    quad(p, [(400, 120), (800, 120), (780, 175), (800, 230), (400, 230), (420, 175)], '#f4ead2', 0.55)
    p.text((600, 160), 'together every 221 years', 24, RB, INK, 0.95)
    p.text((600, 200), '13 · 17 = 221: 1803, 2024, 2245', 20, RI, '#5a3a24', 0.95)
    label(p, 'CALENDAR CICADAS', 'two prime cycles, one lcm')
    p.border(14)
    return p.save(OUT + 'creature7.jpg')


# ------------------------------------------------------------------ 8 lamp moths
def moth(p, x, y, s=1.0):
    for side in (-1, 1):
        wingp = oval(x + side * 22 * s, y, 24 * s, 16 * s, rot=side * 0.5)
        blobw(p, wingp, '#e8d8b0', 0.6, lw=1.2, mix='#c8a870')
    p.wash(p.ellipse_mask(x, y, 5 * s, 14 * s), '#5a4a3a', 0.9, wobble=0.4)
    p.ink([(x - 3, y - 14 * s), (x - 10 * s, y - 26 * s)], 1.2, INK, 0.8, 0.2)
    p.ink([(x + 3, y - 14 * s), (x + 10 * s, y - 26 * s)], 1.2, INK, 0.8, 0.2)


def c8():
    p = Painting(W, H, seed=180)
    sky_bands(p, 0, 800, ['#1c2a6a', '#2a3a86', '#18245a', '#3b2f7a'], n=12, gap=6, strength=0.85, seed=181)
    stars(p, 50, (20, 20, 1180, 200), seed=182)
    cx, cy, R = 600, 380, 270
    glow(p, cx, cy, 90, '#ffe08a')
    p.ink(oval(cx, cy, R, R, 80), 1.6, '#c8b070', 0.6, 0.8, closed=True)
    pos = lambda k, r: (cx + r * math.cos(-math.pi / 2 + 2 * math.pi * k / 13), cy + r * math.sin(-math.pi / 2 + 2 * math.pi * k / 13))
    for k in range(13):
        x, y = pos(k, R)
        if k in (1, 3, 9):
            glow(p, x, y, 40, '#ffd66a')
        lamp = oval(x, y, 20, 24)
        blobw(p, lamp, '#f2c860' if k else '#6a6a6a', 0.7 if k else 0.6, lw=1.4)
        tx, ty = pos(k, R + 52)
        number(p, tx, ty, str(k), 26, INK, pad=22)
    # moths near 1, 3, 9 and the dotted triangle
    for k in (1, 3, 9):
        x, y = pos(k, R - 60)
        moth(p, x, y)
    tri = [pos(k, R - 60) for k in (1, 3, 9)]
    for a, b in ((0, 1), (1, 2), (2, 0)):
        (x0, y0), (x1, y1) = tri[a], tri[b]
        for t in np.linspace(0.15, 0.85, 10):
            p.wash(p.ellipse_mask(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 3, 3), '#ffe8a0', 0.9, wobble=0.2)
    p.lift(p.rect_mask(900, 40, 1170, 150), 0.6)
    p.text((1035, 72), 'times 3 on 13', 26, RB, '#1d2433', 0.95)
    p.text((1035, 112), '1, 3, 9, home', 20, RI, '#3a2a14', 0.95)
    label(p, 'LAMP MOTHS', 'a moth with multiplier 3 has order 3', y=748)
    p.border(14)
    return p.save(OUT + 'creature8.jpg')


def c9():
    p = Painting(W, H, seed=190)
    sky_bands(p, 0, 800, ['#1fa6a6', '#2bb3b0', '#178f9a', '#3cc0b8', '#1b8aa0'], n=12, gap=6, strength=0.75, seed=191)
    scenes.glints(p, [90, 120, 150], 600, (300, 420), amount=0.45, seed=192)
    rnd = random.Random(193)
    for _ in range(22):
        x, y, r = rnd.uniform(40, 1160), rnd.uniform(200, 660), rnd.uniform(3, 7)
        p.lift(p.ellipse_mask(x, y, r, r), 0.6)
    items = [(250, 2, 8, '#e98ac8'), (600, 4, 31, '#f08aa8'), (950, 5, 26, '#c79af0')]
    for k, (x, a, b, col) in enumerate(items):
        scenes.jelly(p, x, 400, 92, bell=col, seed=10 + k)
    # labels last, on lifted cards above each jelly
    for x, a, b, col in items:
        p.lift(p.rect_mask(x - 104, 214, x + 104, 284), 0.85)
        p.text((x, 236), f'leaves {a}', 24, RB, INK, 0.95)
        p.text((x, 268), f'comes back {b}', 22, RI, '#3a2a14', 0.95)
    p.lift(p.rect_mask(330, 60, 870, 150), 0.7)
    p.text((600, 92), 'each bead is cubed on the 33-clock', 28, RB, INK, 0.95)
    p.text((600, 130), '3 · 7 = 21 = 20 + 1: the 7th tide brings it home', 20, RI, '#3a2a14', 0.95)
    label(p, 'TIDE JELLIES', 'they carry sealed beads', y=740)
    p.border(14)
    return p.save(OUT + 'creature9.jpg')


def snail(p, x, y, ang, shell='#e58a3a', seed=0):
    """A small snail on the circle, facing along the tangent (ang in radians)."""
    ca, sa = math.cos(ang), math.sin(ang)
    body = [(x + ca * t * 46 - sa * w, y + sa * t * 46 + ca * w) for t, w in ((-1, 7), (-0.2, 13), (0.8, 10), (1.15, 3), (0.8, -7), (-0.2, -13), (-1, -7))]
    p.wash(p.poly_mask(body), '#b9d98a', 0.8, wobble=0.6)
    p.ink(body, 1.6, INK, 0.75, closed=True)
    hx, hy = x + ca * 46, y + sa * 46
    for d in (-1, 1):
        tx, ty = hx + ca * 15 - sa * 9 * d, hy + sa * 15 + ca * 9 * d
        p.ink([(hx, hy), (tx, ty)], 1.4, INK, 0.8)
    sx, sy = x - ca * 6 - sa * 14, y - sa * 6 + ca * 14
    p.wash(p.ellipse_mask(sx, sy, 25, 24), shell, 0.85, wobble=0.8, seed=seed)
    pts = [(sx + math.cos(t) * (22 - t * 2.3), sy + math.sin(t) * (22 - t * 2.3)) for t in np.linspace(0, 8.5, 70)]
    p.ink(pts, 1.6, INK, 0.8)


def c10():
    p = Painting(W, H, seed=200)
    S, cx, cy = 62, 600, 380
    rnd = random.Random(202)
    tones = ['#e9cf9a', '#e2c088', '#efd9a8', '#dcb97f', '#e6c793']
    for i in range(-11, 11):
        for j in range(-7, 7):
            x0, y0 = cx + i * S, cy + j * S
            if x0 > W or y0 > H or x0 + S < 0 or y0 + S < 0:
                continue
            q = [(x0 + 3 + rnd.uniform(-1, 1), y0 + 3 + rnd.uniform(-1, 1)), (x0 + S - 3 + rnd.uniform(-1, 1), y0 + 3 + rnd.uniform(-1, 1)),
                 (x0 + S - 3 + rnd.uniform(-1, 1), y0 + S - 3 + rnd.uniform(-1, 1)), (x0 + 3 + rnd.uniform(-1, 1), y0 + S - 3 + rnd.uniform(-1, 1))]
            p.wash(p.poly_mask(q), rnd.choice(tones), rnd.uniform(0.35, 0.55), wobble=1.2, halo=0, pool=0.5)
    for i in range(-11, 12):
        x = cx + i * S
        p.ink([(x + rnd.uniform(-1, 1), 0), (x + rnd.uniform(-1.5, 1.5), H / 2), (x + rnd.uniform(-1, 1), H)], 1.2, '#8a6a42', 0.4, jitter=0.8)
    for j in range(-7, 8):
        y = cy + j * S
        p.ink([(0, y + rnd.uniform(-1, 1)), (W / 2, y + rnd.uniform(-1.5, 1.5)), (W, y + rnd.uniform(-1, 1))], 1.2, '#8a6a42', 0.4, jitter=0.8)
    def circ(r2):
        R = math.sqrt(r2) * S
        return [(cx + R * math.cos(t), cy - R * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 240)]
    # trails: 5 and 25 are lit, 21 is dark (dashed)
    for r2, col in ((5, '#2a8f8f'), (25, '#2a8f8f')):
        p.ink(circ(r2), 3.0, col, 0.8, closed=True, jitter=1.5)
    pts21 = circ(21)
    for k in range(0, len(pts21) - 4, 8):
        p.ink(pts21[k:k + 5], 2.4, '#7a6a5a', 0.7)
    # glowing dots at the lattice points (computed)
    for r2 in (5, 25):
        n = int(math.isqrt(r2))
        lat = [(x, y) for x in range(-n, n + 1) for y in range(-n, n + 1) if x * x + y * y == r2]
        assert len(lat) == {5: 8, 25: 12}[r2]
        for x, y in lat:
            px, py = cx + x * S, cy - y * S
            p.lift(p.ellipse_mask(px, py, 11, 11), 0.7)
            p.wash(p.ellipse_mask(px, py, 9, 9), '#ffcc3a', 0.95, wobble=0.4)
            p.ink([(px + 9 * math.cos(t), py + 9 * math.sin(t)) for t in np.linspace(0, 6.3, 30)], 1.4, INK, 0.7)
    assert not [1 for x in range(-5, 6) for y in range(-5, 6) if x * x + y * y == 21]
    # the brass pin
    p.wash(p.ellipse_mask(cx, cy, 10, 10), '#b8862b', 0.95, wobble=0.3)
    p.ink([(cx + 10 * math.cos(t), cy + 10 * math.sin(t)) for t in np.linspace(0, 6.3, 30)], 1.6, INK, 0.8)
    # snails partway along each circle
    for r2, t, col, sd in ((5, 2.1, '#e58a3a', 1), (21, 0.75, '#9a7ac8', 2), (25, 3.7, '#e0607a', 3)):
        R = math.sqrt(r2) * S
        x, y = cx + R * math.cos(t), cy - R * math.sin(t)
        snail(p, x, y, -t - math.pi / 2, col, sd)
    # labels last, on cards at the sides (no trail crosses them)
    def plaque(x0, y0, x1, y1):
        q = [(x0, y0 + 2), (x1, y0), (x1 + 2, y1), (x0 + 1, y1 + 1)]
        m = p.poly_mask(q)
        p.lift(m, 0.8)
        p.wash(m, '#f6ead0', 0.5, wobble=0.8, halo=0)
        p.ink(q, 1.8, '#6a4a2a', 0.75, closed=True)
    for (x, y, a, b) in ((110, 120, 'radius² 5', '8 dots'), (1090, 120, 'radius² 25', '12 dots'), (1090, 640, 'radius² 21', 'no dots')):
        plaque(x - 92, y - 40, x + 92, y + 40)
        p.text((x, y - 12), a, 26, RB, INK, 0.95)
        p.text((x, y + 20), b, 22, RI, '#3a2a14', 0.95)
    plaque(20, 600, 330, 680)
    p.text((175, 626), 'x² + y² = n', 28, RB, INK, 0.95)
    p.text((175, 660), 'a dot at every tile corner', 19, RI, '#3a2a14', 0.95)
    label(p, 'RING SNAILS', 'they mark the corners their circle crosses', y=748)
    p.border(14)
    return p.save(OUT + 'creature10.jpg')


ALL = [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10]

if __name__ == '__main__':
    for a in sys.argv[1:]:
        print(ALL[int(a)]())
