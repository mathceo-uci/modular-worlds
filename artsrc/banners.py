"""Card banners for rooms.html (Dec 2026): one small hand-painted watercolor per lab and room.

Style v3 (organic.py): nothing ruler-straight or compass-round. Each banner has its own
dominant color and one big motif, so students can tell the rooms apart at a glance.
Banners are decorative (the card title says what the room is), so they carry no text
except letters that are part of the object (the cipher wheel).

Usage:  MW_FONTS=/path/to/fonts MW_OUT=/path/to/art/rooms timeout 170 python3 banners.py lab
        python3 banners.py all   (renders every banner, one after another)
"""
import os, sys, math, random
import numpy as np
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import wc
from wc import Painting
from patch import dab, wobbly
from organic import *

W, H = 1200, 400
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art', 'rooms')) + '/'
RB = wc.ROBOTO + 'Roboto-Bold.ttf'
INK = '#1d2433'
BROWN = '#3a2418'
COPPER = '#c8743a'


def ring_pts(cx, cy, r, n=40, sq=0.0, seed=0):
    """A hand-drawn round, squashed vertically by sq (0 = round), never tilted."""
    q = wobbly(cx, cy, r, seed, 0.0, n)
    return [(x, cy + (y - cy) * (1 - sq)) for x, y in q]


def outline(p, pts, w=1.6, alpha=0.75, seed=0, closed=True):
    q = bend(pts, 1.2, step=10, seed=seed, closed=closed)
    p.ink(q + ([q[0]] if closed else []), w, INK, alpha, 0.5)


def save(p, name):
    p.border(10)
    os.makedirs(OUT, exist_ok=True)
    p.save(OUT + name + '.jpg', quality=86)


# ---------------------------------------------------------------- labs
def lab():
    """The Proof Lab: copper flasks and a glass beaker on a bench, bubbles rising (violet wall)."""
    p = Painting(W, H, seed=61)
    rnd = random.Random(61)
    wet_sky(p, 0, 300, ['#b9a3e0', '#8a5cb0', '#7fc6d8'], seed=61, strength=0.5, lights=3)
    shelf = wet_band(p, [(-30, 292), (400, 286), (800, 296), (1230, 289)], H + 20, '#8a5a3a', 0.75, mix='#a8703a', seed=62, amp=3)
    # flasks: (cx, base, body radius, neck height, color)
    flasks = [(230, 300, 78, 70, COPPER), (470, 300, 54, 60, '#d88a4a'), (930, 300, 66, 64, COPPER)]
    for i, (cx, base, r, nh, col) in enumerate(flasks):
        cy = base - r
        body = ring_pts(cx, cy, r, 44, 0.04, seed=i + 3)
        neck = [(cx - r * 0.22, cy - r * 0.8), (cx - r * 0.2, cy - r - nh), (cx + r * 0.2, cy - r - nh), (cx + r * 0.22, cy - r * 0.8)]
        m = np.clip(p.poly_mask(bend(body, 2.0, seed=i)) + p.poly_mask(bend(neck, 1.5, seed=i + 9)), 0, 1)
        p.lift(m, 0.9)
        p.wash(m, col, 0.85, wobble=1.2, edge=0.9, rough=0.3, var=0.6, pool=0.8, mix='#e09a5a')
        p.wash(p.poly_mask(ring_pts(cx + r * 0.15, cy + r * 0.2, r * 0.7, 30, 0.1, seed=i + 20)), '#7a3a1a', 0.35, wobble=6, edge=0.2)
        p.lift(gaussian_filter(p.ellipse_mask(cx - r * 0.38, cy - r * 0.35, r * 0.18, r * 0.3), 4), 0.75)
        outline(p, body, seed=i)
        p.ink(bend([(cx - r * 0.24, cy - r - nh - 4), (cx + r * 0.24, cy - r - nh - 4)], 0.8, closed=False), 3.0, '#5a2a10', 0.8, 0.4)
        # bubbles rising from the neck
        y = cy - r - nh - 18
        for k in range(rnd.randint(3, 5)):
            bx = cx + rnd.uniform(-14, 14) + k * rnd.uniform(-4, 4)
            br = rnd.uniform(5, 11) * (1 + 0.25 * k)
            p.ink(ring_pts(bx, y, br, 16, 0.05, seed=k + 40 * i), 1.3, '#4a3a7a', 0.6, 0.3, closed=True)
            y -= br * 2 + rnd.uniform(6, 16)
    # glass beaker with teal potion (light, so painted on lifted paper)
    bx0, bx1, by0, by1 = 640, 790, 150, 300
    glass = [(bx0, by0), (bx0 + 6, by1), (bx1 - 6, by1), (bx1, by0)]
    gm = p.poly_mask(bend(glass, 2.0, seed=71))
    p.lift(gm, 0.92)
    p.wash(gm, '#cfe8ec', 0.25, wobble=2, edge=0.6)
    liq = p.poly_mask(bend([(bx0 + 4, 215), (bx0 + 7, by1 - 2), (bx1 - 7, by1 - 2), (bx1 - 4, 212)], 2.5, seed=72))
    p.wash(liq, '#3fb0a8', 0.8, wobble=1.5, edge=0.9, mix='#5fa85a', pool=0.7)
    for k in range(6):
        p.ink(ring_pts(rnd.uniform(bx0 + 20, bx1 - 20), rnd.uniform(228, 290), rnd.uniform(3, 6), 12, seed=k + 80), 1.1, '#e8fff8', 0.8, 0.2, closed=True)
    outline(p, glass, 1.8, seed=73, closed=False)
    for t in range(3):  # measuring ticks
        yy = 180 + t * 32
        p.ink([(bx0 + 10, yy), (bx0 + 32, yy + 1)], 1.3, INK, 0.6, 0.3)
    # test tubes in a little rack, right
    for k, col in enumerate(['#e24a2e', '#f4c430', '#3a5fc0']):
        x = 1060 + k * 34
        tm = p.poly_mask(bend([(x - 9, 170), (x - 9, 265), (x, 276), (x + 9, 265), (x + 9, 170)], 1.2, seed=90 + k))
        p.lift(tm, 0.9)
        p.wash(tm * (np.arange(H)[:, None] > 215 + 8 * k), col, 0.85, wobble=1, edge=0.8)
        outline(p, [(x - 9, 170), (x - 9, 265), (x, 276), (x + 9, 265), (x + 9, 170)], 1.3, seed=95 + k, closed=False)
    brush(p, [(1035, 250), (1150, 252)], 7, 6, BROWN, 0.85, seed=99)
    save(p, 'lab')


def field():
    """The Field Station: a hut on stilts at the edge of a marsh, telescope, pennant, reeds (green and sky)."""
    p = Painting(W, H, seed=62)
    rnd = random.Random(62)
    wet_sky(p, 0, 250, ['#bfe1f0', '#f7d58a', '#a8d0ec'], seed=62, strength=0.45, lights=4)
    wet_band(p, [(-30, 228), (300, 222), (700, 232), (1230, 226)], 300, '#8fb8d8', 0.45, mix='#6a7fc0', seed=63, amp=4, backrun=0.3)
    sea = wet_band(p, [(-30, 250), (500, 244), (900, 254), (1230, 248)], H + 20, '#3fb0a8', 0.7, mix='#2f8f9a', seed=64, amp=3)
    dry_lift(p, (20, 270, 680, 380), n=26, seed=65)
    # marsh island
    wet_band(p, [(470, 322), (600, 312), (760, 300), (1000, 306), (1230, 312)], H + 20, '#5fa85a', 0.8, mix='#a8d468', seed=66, x0=470, amp=6)
    # stilts, then the hut
    for x in (760, 830, 900, 970):
        brush(p, [(x, 250), (x + rnd.uniform(-3, 3), 330)], 7, 6, BROWN, 0.9, seed=x)
    p.lift(p.poly_mask(bend([(745, 165), (990, 165), (990, 258), (745, 258)], 2, seed=60)), 0.9)
    p.lift(p.poly_mask(bend([(720, 168), (868, 82), (1012, 166)], 2, seed=61)), 0.9)
    hblock(p, 745, 160, 990, 258, '#f08a24', rnd=rnd)
    roof = [(720, 168), (868, 82), (1012, 166)]
    hshape(p, roof, '#d6457a', 0.85, amp=2.5, seed=67, edge=0.9, pool=0.6)
    hblock(p, 800, 195, 840, 258, '#8a5a3a', rnd=rnd)  # door
    hblock(p, 900, 190, 950, 222, '#4f8fd0', rnd=rnd)  # window
    p.ink(bend([(925, 190), (925, 222)], 0.6, closed=False), 1.4, INK, 0.7, 0.3)
    brush(p, [(730, 262), (1005, 260)], 6, 6, '#a8703a', 0.85, seed=68)  # deck
    # pennant on a pole
    brush(p, [(980, 170), (982, 34)], 4, 3, BROWN, 0.9, seed=69)
    hshape(p, [(983, 36), (1060, 52), (983, 70)], '#f4c430', 0.9, amp=1.5, seed=70)
    # telescope on a tripod, left of the hut, on the deck
    for a, b in [((680, 330), (650, 250)), ((620, 330), (650, 250)), ((652, 330), (650, 250))]:
        brush(p, [a, b], 4, 3, BROWN, 0.9, seed=int(a[0]))
    tube = [(600, 238), (700, 210), (706, 226), (606, 254)]
    hshape(p, tube, '#3a4fb0', 0.9, amp=1.0, seed=71, edge=0.9)
    outline(p, tube, 1.4, seed=72)
    # reeds in the foreground, left
    for k in range(26):
        x = rnd.uniform(20, 520); top = rnd.uniform(250, 320)
        brush(p, [(x, 395), (x + rnd.uniform(-10, 10), (395 + top) / 2), (x + rnd.uniform(-22, 22), top)], 4, 1,
              rnd.choice(['#5fa85a', '#2f6a3a', '#8aa84a']), 0.85, seed=k + 200)
        if rnd.random() < 0.4:
            xx = x + rnd.uniform(-18, 18)
            hshape(p, [(xx - 3, top + 2), (xx + 3, top + 2), (xx + 3, top + 20), (xx - 3, top + 20)], '#8a5a3a', 0.8, amp=0.8, seed=k)
    # two birds
    for bx, by in [(260, 80), (330, 110)]:
        p.ink(bend([(bx - 18, by), (bx - 6, by - 8), (bx, by), (bx + 8, by - 9), (bx + 20, by - 1)], 0.8, closed=False), 2.0, INK, 0.75, 0.3)
    save(p, 'field')


def practice():
    """The Practice Deck: a fan of problem cards on the ship's deck, each answered by a speech bubble with a check (gold and blue)."""
    p = Painting(W, H, seed=63)
    rnd = random.Random(63)
    # sky and sea behind the rail
    wet_sky(p, 0, 150, ['#a8d0ec', '#f7d58a', '#bfe1f0'], seed=63, strength=0.42, lights=2)
    wet_band(p, [(-30, 120), (600, 116), (1230, 122)], 175, '#3a8fc0', 0.65, mix='#3fb0a8', seed=64, amp=2, backrun=0.2)
    # rail
    brush(p, [(-10, 150), (600, 146), (1210, 152)], 12, 12, '#8a5a3a', 0.9, seed=65)
    for x in range(40, 1200, 110):
        brush(p, [(x, 150), (x + rnd.uniform(-2, 2), 182)], 7, 6, '#6a3a1a', 0.85, seed=x)
    # planks
    for i, y in enumerate([180, 230, 285, 345]):
        wet_band(p, [(-30, y), (600, y + rnd.uniform(-3, 3)), (1230, y + rnd.uniform(-3, 3))], H + 20,
                 ['#d8a868', '#c89858', '#e0b070', '#c08848'][i], 0.35, seed=66 + i, amp=1.5, backrun=0.2)
    # fanned cards (lifted paper, colored corner band, a few "problem" lines, a check bubble)
    cols = ['#e24a2e', '#3a5fc0', '#5fa85a', '#8a5cb0', '#f08a24']
    cx0, cy0 = 600, 470
    for k in range(5):
        ang = math.radians(-34 + k * 17)
        def rot(x, y):
            return (cx0 + x * math.cos(ang) - y * math.sin(ang), cy0 + x * math.sin(ang) + y * math.cos(ang))
        card = [rot(-62, -330), rot(62, -330), rot(62, -170), rot(-62, -170)]
        m = p.poly_mask(bend(card, 2.0, seed=k + 70))
        p.lift(m, 0.95)
        p.wash(m, '#fff6e0', 0.15, wobble=2, edge=0.5)
        band = [rot(-62, -330), rot(62, -330), rot(62, -302), rot(-62, -302)]
        p.wash(p.poly_mask(bend(band, 1.5, seed=k + 80)) * m, cols[k], 0.8, wobble=1, edge=0.8)
        for j in range(2):
            a, b = rot(-42, -280 + j * 20), rot(rnd.uniform(10, 40), -280 + j * 20)
            p.ink(bend([a, b], 0.6, closed=False), 1.6, INK, 0.55, 0.3)
        outline(p, card, 1.5, seed=k + 90)
    # speech bubbles with checks, above the fan
    for k, (bx, by) in enumerate([(320, 92), (600, 62), (880, 92)]):
        bub = ring_pts(bx, by, 40, 30, 0.25, seed=k + 100)
        tail = [(bx - 8, by + 26), (bx + (-30 if k == 0 else 30 if k == 2 else 0), by + 62), (bx + 12, by + 26)]
        bm = np.clip(p.poly_mask(bend(bub, 1.5, seed=k)) + p.poly_mask(tail), 0, 1)
        p.lift(bm, 0.95)
        p.wash(bm, '#fffbe8', 0.1, wobble=2)
        outline(p, bub, 1.6, seed=k + 110)
        brush(p, [(bx - 18, by + 2), (bx - 5, by + 15), (bx + 20, by - 16)], 7, 5, '#3a9a4a', 0.95, seed=k + 120)
    save(p, 'practice')


def spinner():
    """The Spinner Calculator: a wooden wheel with 7 pegs; hops of 3 draw the 7-pointed star {7/3} (coral on teal)."""
    p = Painting(W, H, seed=64)
    wet_sky(p, 0, H, ['#9fd6cf', '#3fb0a8', '#bfe1f0'], seed=64, strength=0.5, lights=3)
    cx, cy, R = 600, 200, 165
    wheel = ring_pts(cx, cy, R, 60, 0.03, seed=5)
    wm = p.poly_mask(bend(wheel, 2.5, seed=6))
    p.lift(wm, 0.9)
    p.wash(wm, '#f4c430', 0.7, wobble=2, edge=0.9, mix='#e0a040', pool=0.5)
    inner = p.poly_mask(ring_pts(cx, cy, R * 0.86, 50, 0.03, seed=7))
    p.wash(wm * (1 - inner), '#a8703a', 0.55, wobble=1.5, edge=0.8)
    outline(p, wheel, 1.8, seed=8)
    # 7 pegs, peg 0 at the top; the pin hops +3 each time: 0,3,6,2,5,1,4,0 (every peg once: gcd(3,7)=1)
    pegs = [(cx + R * 0.74 * math.sin(2 * math.pi * k / 7), cy - R * 0.74 * math.cos(2 * math.pi * k / 7)) for k in range(7)]
    order = [(3 * i) % 7 for i in range(8)]
    for i in range(7):
        a, b = pegs[order[i]], pegs[order[i + 1]]
        mid = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        brush(p, [a, mid, b], 6, 6, '#e24a2e', 0.8, amp=1.2, seed=i + 20)
    for k, (x, y) in enumerate(pegs):
        m = p.poly_mask(ring_pts(x, y, 13, 18, 0.05, seed=k + 30))
        p.lift(m, 0.9)
        p.wash(m, '#3a4fb0' if k == 0 else '#1d2433', 0.9, wobble=0.8, edge=0.8)
        p.text((x, y + 1), str(k), 15, RB, '#fbf7ef', 0.95)
    # the pin: a coral arrow resting on peg 3
    hub = ring_pts(cx, cy, 16, 16, 0.05, seed=40)
    tip = pegs[3]
    brush(p, [(cx, cy), ((cx + tip[0]) / 2, (cy + tip[1]) / 2 + 2), (tip[0] - 10, tip[1] - 2)], 9, 3, '#d6457a', 0.95, seed=41)
    p.wash(p.poly_mask(hub), '#d6457a', 0.95, wobble=0.8, edge=0.8)
    # motion swooshes and small stars on each side
    for s in (-1, 1):
        for k in range(3):
            r0 = R + 30 + k * 22
            arc = [(cx + s * r0 * math.cos(t), cy - r0 * math.sin(t)) for t in np.linspace(-0.5, 0.5, 9)]
            p.ink(bend(arc, 1.5, closed=False, seed=k), 2.2 - k * 0.5, '#fbf7ef', 0.75 - k * 0.15, 0.4)
    rnd = random.Random(64)
    for k in range(10):
        x = rnd.choice([rnd.uniform(60, 330), rnd.uniform(870, 1140)]); y = rnd.uniform(50, 350)
        r = rnd.uniform(8, 16)
        star = [(x + (r if j % 2 == 0 else r * 0.45) * math.sin(math.pi * j / 5), y - (r if j % 2 == 0 else r * 0.45) * math.cos(math.pi * j / 5)) for j in range(10)]
        hshape(p, star, rnd.choice(['#f4c430', '#e24a2e', '#fbf7ef']), 0.85, amp=0.8, seed=k + 50)
    save(p, 'spinner')


# ---------------------------------------------------------------- rooms
def studio():
    """The Studio: an easel with a canvas painted by arithmetic (a times-table pattern mod 5), a palette and brushes (warm pink)."""
    p = Painting(W, H, seed=65)
    rnd = random.Random(65)
    wet_sky(p, 0, H, ['#f6c6cf', '#ef8aa0', '#f7d58a'], seed=65, strength=0.45, lights=3)
    wet_band(p, [(-30, 330), (600, 324), (1230, 332)], H + 20, '#c08848', 0.6, seed=66, amp=3)
    # easel legs
    for a, b in [((470, 380), (560, 40)), ((730, 380), (640, 40)), ((600, 395), (600, 60))]:
        brush(p, [a, b], 9, 6, '#8a5a3a', 0.9, seed=int(a[0]))
    brush(p, [(455, 300), (745, 302)], 9, 9, '#6a3a1a', 0.9, seed=67)
    # canvas: a 5x5 grid colored by (row*col) mod 5
    x0, y0, x1, y1 = 470, 70, 730, 292
    cv = p.poly_mask(bend([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], 2.0, seed=68))
    p.lift(cv, 0.96)
    pal = ['#fbf7ef', '#e24a2e', '#f4c430', '#3fb0a8', '#3a4fb0']
    n = 5; cw, ch = (x1 - x0 - 24) / n, (y1 - y0 - 24) / n
    for r in range(n):
        for c in range(n):
            v = ((r + 1) * (c + 1)) % 5
            if v == 0:
                continue
            bx, by = x0 + 12 + c * cw, y0 + 12 + r * ch
            hblock(p, bx + 2, by + 2, bx + cw - 2, by + ch - 2, pal[v], strength=0.75, rnd=rnd)
    outline(p, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], 1.8, seed=69)
    # palette, left
    pal_pts = ring_pts(230, 300, 105, 40, 0.42, seed=70)
    pm = p.poly_mask(bend(pal_pts, 2, seed=71))
    hole = p.poly_mask(ring_pts(300, 316, 16, 14, 0.1, seed=72))
    p.lift(pm, 0.9)
    p.wash(pm * (1 - hole), '#e0b070', 0.6, wobble=2, edge=0.8)
    p.lift(hole, 0.9)
    for k, (dx, dy, col) in enumerate([(-60, -14, '#e24a2e'), (-20, -32, '#f4c430'), (24, -30, '#3fb0a8'), (-70, 24, '#3a4fb0'), (-30, 30, '#8a5cb0')]):
        hshape(p, wobbly(230 + dx, 300 + dy, 15, k, 0.2, 16), col, 0.95, amp=1.5, seed=k + 73)
    outline(p, pal_pts, 1.5, seed=74)
    # jar of brushes, right
    jar = [(890, 220), (896, 330), (990, 330), (996, 220)]
    jm = p.poly_mask(bend(jar, 2, seed=75))
    p.lift(jm, 0.9)
    p.wash(jm, '#7fc6d8', 0.45, wobble=2, edge=0.9, pool=0.7)
    for k, (tx, col) in enumerate([(870, '#e24a2e'), (930, '#3a4fb0'), (975, '#f4c430'), (1020, '#5fa85a')]):
        brush(p, [(915 + 20 * k, 300), (tx, 110 + 15 * (k % 2))], 6, 4, '#8a5a3a', 0.9, seed=k + 80)
        brush(p, [(tx, 112 + 15 * (k % 2)), (tx + (tx - 943) * 0.12, 80 + 15 * (k % 2))], 9, 2, col, 0.95, seed=k + 85)
    outline(p, jar, 1.5, seed=88, closed=False)
    save(p, 'studio')


def sound():
    """The Sound Room: a hand drum, a note clock of 12 hours, notes on the air (violet and gold)."""
    p = Painting(W, H, seed=66)
    rnd = random.Random(66)
    wet_sky(p, 0, H, ['#c9b6ea', '#8a5cb0', '#ef8aa0'], seed=66, strength=0.5, lights=3)
    # note clock, left: 12 dots round a face, a hand pointing at 7
    cx, cy, R = 230, 200, 120
    face = ring_pts(cx, cy, R, 48, 0.03, seed=3)
    fm = p.poly_mask(bend(face, 2, seed=4))
    p.lift(fm, 0.92)
    p.wash(fm, '#fff2c8', 0.25, wobble=2, edge=0.8)
    outline(p, face, 1.8, seed=5)
    for k in range(12):
        x, y = cx + R * 0.8 * math.sin(2 * math.pi * k / 12), cy - R * 0.8 * math.cos(2 * math.pi * k / 12)
        hshape(p, wobbly(x, y, 9 if k % 2 == 0 else 6, k, 0.1, 12), '#8a5cb0' if k % 2 == 0 else '#f08a24', 0.95, amp=0.6, seed=k)
    a = 2 * math.pi * 7 / 12
    brush(p, [(cx, cy), (cx + R * 0.62 * math.sin(a), cy - R * 0.62 * math.cos(a))], 7, 3, INK, 0.9, seed=6)
    # drum, center: a body with zigzag lacing, a skin on top
    dx, top, bot, rx = 620, 170, 350, 130
    body = [(dx - rx, top), (dx - rx * 0.92, bot), (dx + rx * 0.92, bot), (dx + rx, top)]
    hshape(p, body, '#e24a2e', 0.85, amp=2, seed=7, edge=0.9, pool=0.8, mix='#d6457a')
    zig = []
    for k in range(9):
        t = k / 8
        zig.append((dx - rx * 0.95 + 2 * rx * 0.95 * t, top + 20 if k % 2 == 0 else bot - 26))
    p.ink(bend(zig, 1.2, closed=False, seed=8), 2.2, '#fbf7ef', 0.9, 0.4)
    skin = ring_pts(dx, top, rx, 44, 0.72, seed=9)
    sm = p.poly_mask(bend(skin, 1.5, seed=10))
    p.lift(sm, 0.95)
    p.wash(sm, '#f7e3b0', 0.35, wobble=2, edge=0.7)
    outline(p, skin, 1.8, seed=11)
    p.ink(bend([(dx - rx * 0.92, bot), (dx + rx * 0.92, bot)], 1, closed=False), 1.6, INK, 0.7, 0.4)
    # beat rings over the skin
    for k in range(3):
        arc = [(dx + (rx + 25 + k * 22) * math.cos(t), top - 20 - (40 + k * 18) * math.sin(t)) for t in np.linspace(0.6, 2.54, 12)]
        p.ink(bend(arc, 1.2, closed=False, seed=k), 2.4 - k * 0.5, '#fbf7ef', 0.8 - k * 0.15, 0.3)
    # notes floating to the right
    for k, (nx, ny) in enumerate([(860, 230), (930, 150), (1010, 250), (1090, 130), (1140, 220)]):
        head = ring_pts(nx, ny, 15, 16, 0.35, seed=k + 20)
        hshape(p, head, INK, 0.95, amp=0.8, seed=k + 25)
        brush(p, [(nx + 13, ny - 2), (nx + 14, ny - 80)], 4, 3, INK, 0.95, seed=k + 30)
        if k % 2 == 0:
            brush(p, [(nx + 14, ny - 80), (nx + 34, ny - 58)], 5, 2, INK, 0.9, seed=k + 35)
    save(p, 'sound')


def poets():
    """The Poets' Corner: an open book of stanzas, a quill in an ink pot, a candle (gold and ochre)."""
    p = Painting(W, H, seed=67)
    wet_sky(p, 0, H, ['#f7d58a', '#f08a24', '#f6c6cf'], seed=67, strength=0.45, lights=3)
    wet_band(p, [(-30, 320), (600, 312), (1230, 322)], H + 20, '#8a5a3a', 0.7, mix='#6a3a1a', seed=68, amp=3)
    # candle glow, left: lift first, then a warm wash
    g = gaussian_filter(p.ellipse_mask(200, 120, 120, 120), 30)
    p.lift(g, 0.55)
    p.wash(g, '#f4c430', 0.25, wobble=10, edge=0.05, pool=0)
    hblock(p, 180, 150, 222, 322, '#ef8aa0', strength=0.7, rnd=random.Random(1))
    outline(p, [(180, 150), (180, 322), (222, 322), (222, 150)], 1.5, seed=2, closed=False)
    hshape(p, [(201, 92), (214, 125), (201, 146), (188, 125)], '#f08a24', 0.95, amp=1.2, seed=3)
    hshape(p, [(201, 108), (207, 128), (201, 142), (195, 128)], '#f4c430', 0.9, amp=0.8, seed=4)
    # open book, center
    L = [(400, 300), (600, 318), (600, 120), (410, 100), (395, 110)]
    R = [(600, 318), (800, 300), (805, 110), (790, 100), (600, 120)]
    for i, pg in enumerate((L, R)):
        m = p.poly_mask(bend(pg, 2, seed=10 + i))
        p.lift(m, 0.96)
        p.wash(m, '#fff4dc', 0.18, wobble=2, edge=0.6)
        outline(p, pg, 1.6, seed=12 + i)
    hshape(p, [(392, 304), (600, 326), (808, 304), (808, 314), (600, 336), (392, 314)], '#3a4fb0', 0.9, amp=1, seed=14)
    # stanza lines: 4 + 4 on the left, 3 + 3 on the right (short and long, like verse)
    rnd = random.Random(67)
    for col, (x0, groups) in enumerate([(425, (4, 4)), (625, (3, 3))]):
        y = 135
        for gsz in groups:
            for j in range(gsz):
                Lw = rnd.uniform(90, 150)
                p.ink(bend([(x0, y), (x0 + Lw, y + 1)], 0.8, closed=False, seed=j), 1.8, INK, 0.6, 0.4)
                y += 17
            y += 16
    # ink pot and quill, right
    pot = ring_pts(985, 288, 48, 30, 0.25, seed=20)
    hshape(p, pot, '#1d2433', 0.9, amp=1.5, seed=21)
    hblock(p, 965, 225, 1005, 252, '#1d2433', strength=0.9, rnd=rnd)
    p.lift(gaussian_filter(p.ellipse_mask(968, 278, 8, 14), 3), 0.6)
    feather = [(990, 236), (1030, 150), (1080, 70), (1105, 40), (1098, 80), (1060, 160), (1000, 238)]
    hshape(p, feather, '#3fb0a8', 0.8, amp=2, seed=22, mix='#5fa85a')
    brush(p, [(990, 245), (1050, 140), (1102, 44)], 2.5, 1, INK, 0.8, seed=23)
    for k in range(6):
        t = 0.3 + 0.1 * k
        x, y = 990 + (1102 - 990) * t, 245 + (44 - 245) * t
        p.ink([(x, y), (x + 22, y + 8)], 1.2, '#2f6a5a', 0.6, 0.3)
    save(p, 'poets')


def workshop():
    """The Workshop: a bead bracelet with a repeating 3-color pattern, a khipu cord with knots, a gear pair (teal and coral)."""
    p = Painting(W, H, seed=68)
    rnd = random.Random(68)
    wet_sky(p, 0, H, ['#bfe6dc', '#3fb0a8', '#f7d58a'], seed=68, strength=0.45, lights=3)
    wet_band(p, [(-30, 300), (600, 294), (1230, 302)], H + 20, '#a8703a', 0.65, mix='#8a5a3a', seed=69, amp=3)
    # khipu: a main cord with pendant cords and knot clusters, left
    brush(p, [(40, 60), (200, 70), (360, 58)], 6, 6, '#8a5a3a', 0.9, seed=70)
    for k, (x, knots) in enumerate([(70, 3), (130, 1), (190, 4), (250, 2), (310, 5)]):
        col = ['#e24a2e', '#f4c430', '#3a4fb0', '#5fa85a', '#d6457a'][k]
        brush(p, [(x, 64), (x + rnd.uniform(-8, 8), 160), (x + rnd.uniform(-10, 10), 270)], 4, 3, col, 0.9, seed=k + 71)
        for j in range(knots):
            y = 120 + j * 22
            hshape(p, wobbly(x + rnd.uniform(-3, 3), y, 7, j, 0.25, 12), col, 1.0, amp=0.6, seed=j + 10 * k)
            p.ink(wobbly(x, y, 7, j, 0.25, 12), 1.0, INK, 0.6, 0.2, closed=True)
    # bead bracelet: 18 beads, pattern coral-gold-blue repeating (period 3)
    cx, cy, R = 600, 190, 115
    pat = ['#e24a2e', '#f4c430', '#3a5fc0']
    p.ink(bend(ring_pts(cx, cy, R, 60, 0.12, seed=80), 1.5, seed=81), 2.0, BROWN, 0.6, 0.4, closed=True)
    for k in range(18):
        t = 2 * math.pi * k / 18
        x, y = cx + R * math.cos(t), cy + R * 0.88 * math.sin(t)
        m = p.poly_mask(ring_pts(x, y, 17, 18, 0.08, seed=k + 82))
        p.lift(m, 0.9)
        p.wash(m, pat[k % 3], 0.9, wobble=0.9, edge=0.9, pool=0.6)
        p.lift(gaussian_filter(p.ellipse_mask(x - 5, y - 6, 4, 3), 1.5), 0.8)
    # gears: 12 teeth and 8 teeth, meshing, right
    def gear(gx, gy, r, teeth, col, phase, seed):
        pts = []
        for j in range(teeth * 4):
            a = 2 * math.pi * j / (teeth * 4) + phase
            rr = r + (12 if (j % 4) in (1, 2) else 0)
            pts.append((gx + rr * math.cos(a), gy + rr * math.sin(a)))
        m = p.poly_mask(bend(pts, 1.2, step=6, seed=seed))
        hole = p.poly_mask(ring_pts(gx, gy, r * 0.25, 16, 0.05, seed=seed + 1))
        p.lift(m, 0.9)
        p.wash(m * (1 - hole), col, 0.85, wobble=1, edge=0.9, pool=0.6)
        p.lift(hole, 0.9)
        outline(p, pts, 1.4, seed=seed + 2)
    gear(930, 175, 78, 12, '#d6457a', 0.0, 90)
    gear(930 + 78 + 52 + 10, 238, 52, 8, '#5fa85a', math.pi / 8 + 0.2, 95)
    save(p, 'workshop')


def games():
    """The Game Room: a mancala board (2 rows of 6 pits and 2 stores) with seeds, two dice (coral and orange)."""
    p = Painting(W, H, seed=69)
    rnd = random.Random(69)
    wet_sky(p, 0, H, ['#f8c8a8', '#f08a24', '#ef8aa0'], seed=69, strength=0.48, lights=3)
    # board
    bx0, bx1, by0, by1 = 160, 900, 90, 320
    board = [((bx0 + bx1) / 2 + (bx1 - bx0) / 2 * np.sign(math.cos(t)) * abs(math.cos(t)) ** 0.3,
              (by0 + by1) / 2 + (by1 - by0) / 2 * np.sign(math.sin(t)) * abs(math.sin(t)) ** 0.45) for t in np.linspace(0, 2 * math.pi, 64, endpoint=False)]
    bm = p.poly_mask(bend(board, 2.5, seed=70))
    p.wash(bm, '#8a5a3a', 0.85, wobble=2, edge=0.9, mix='#a8703a', pool=0.7, streak=(300, 30))
    outline(p, board, 1.8, seed=71)
    seeds = ['#3a4fb0', '#f4c430', '#e24a2e', '#5fa85a', '#fbf7ef', '#8a5cb0']
    def pit(x, y, rx, ry, n, seed):
        pts = [(x + rx * math.cos(t), y + ry * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 30, endpoint=False)]
        m = p.poly_mask(bend(pts, 1.2, seed=seed))
        p.wash(m, '#4a2a14', 0.7, wobble=1.2, edge=0.9, pool=0.9)
        rr = random.Random(seed)
        for s in range(n):
            sx, sy = x + rr.uniform(-rx * 0.5, rx * 0.5), y + rr.uniform(-ry * 0.45, ry * 0.45)
            sm = p.poly_mask(wobbly(sx, sy, 7, s, 0.2, 12))
            p.lift(sm, 0.85)
            p.wash(sm, rr.choice(seeds), 0.9, wobble=0.6, edge=0.8)
    # stores at the ends, 6 pits per row (4 seeds each at the start of a game)
    pit(bx0 + 55, (by0 + by1) / 2, 34, 86, 6, 72)
    pit(bx1 - 55, (by0 + by1) / 2, 34, 86, 3, 73)
    for row, y in enumerate([(by0 + by1) / 2 - 52, (by0 + by1) / 2 + 52]):
        for c in range(6):
            x = bx0 + 140 + c * 92
            pit(x, y, 34, 34, 4, 80 + row * 10 + c)
    # two dice, right: a 3 and a 5
    def die(x, y, s, ang, n, col, seed):
        a = math.radians(ang)
        def rot(u, v):
            return (x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a))
        sq = [rot(-s, -s), rot(s, -s), rot(s, s), rot(-s, s)]
        m = p.poly_mask(bend(sq, 1.8, seed=seed))
        p.lift(m, 0.95)
        p.wash(m, col, 0.25, wobble=1.5, edge=0.8)
        outline(p, sq, 1.8, seed=seed + 1)
        spots = {3: [(-0.5, -0.5), (0, 0), (0.5, 0.5)], 5: [(-0.5, -0.5), (0.5, -0.5), (0, 0), (-0.5, 0.5), (0.5, 0.5)]}[n]
        for k, (u, v) in enumerate(spots):
            px, py = rot(u * s, v * s)
            hshape(p, wobbly(px, py, s * 0.16, k, 0.1, 12), INK, 0.95, amp=0.5, seed=seed + k)
    die(1010, 160, 46, -14, 3, '#fff2c8', 90)
    die(1110, 270, 40, 18, 5, '#fff2c8', 95)
    save(p, 'games')


def observatory():
    """The Observatory: a domed observatory on a hill under a starry night, a moon, a calendar wheel in the sky (ultramarine)."""
    p = Painting(W, H, seed=70)
    rnd = random.Random(70)
    dome_res = np.clip(p.poly_mask([(786, 206), (984, 206), (984, 332), (786, 332)]) + p.poly_mask([(885 + 106 * math.cos(t), 216 - 96 * math.sin(t)) for t in np.linspace(0, math.pi, 30)]), 0, 1)
    moon = p.poly_mask(ring_pts(250, 110, 52, 30, 0.04, seed=1))
    wheel = p.poly_mask(ring_pts(520, 150, 100, 40, 0.03, seed=2))
    wet_sky(p, 0, 330, ['#3a4fb0', '#1d2a6a', '#6a4fa0'], reserve=np.clip(moon + dome_res + wheel, 0, 1), seed=70, strength=0.85, lights=0)
    # stars: lifted specks
    acc = np.zeros((H, W), np.float32)
    for k in range(70):
        x, y = rnd.uniform(10, W - 10), rnd.uniform(10, 300)
        r = rnd.choice([1.5, 2, 2, 3, 4])
        acc += p.ellipse_mask(x, y, r, r)
    p.lift(np.clip(acc, 0, 1) * (1 - np.clip(moon + wheel + dome_res, 0, 1)), 0.95)
    p.wash(p.poly_mask(ring_pts(250, 110, 52, 30, 0.04, seed=1)), '#f4e08a', 0.6, wobble=1.5, edge=0.8)
    for k, (x, y, r) in enumerate([(232, 96, 9), (268, 128, 6), (262, 92, 5)]):
        p.wash(p.poly_mask(wobbly(x, y, r, k, 0.1, 12)), '#d8b850', 0.5, wobble=1, edge=0.6)
    # calendar wheel: 20 day signs round a ring and 13 numbers inside (the Maya count)
    cx, cy = 520, 150
    p.wash(wheel, '#7fa0e0', 0.35, wobble=2, edge=0.7)
    p.ink(bend(ring_pts(cx, cy, 100, 48, 0.03, seed=2), 1.0, seed=3), 1.6, '#f7d58a', 0.8, 0.3, closed=True)
    p.ink(bend(ring_pts(cx, cy, 70, 40, 0.03, seed=4), 1.0, seed=5), 1.4, '#f7d58a', 0.7, 0.3, closed=True)
    for k in range(20):
        a = 2 * math.pi * k / 20
        p.ink([(cx + 72 * math.sin(a), cy - 72 * math.cos(a)), (cx + 98 * math.sin(a), cy - 98 * math.cos(a))], 1.4, '#f7d58a', 0.7, 0.2)
    for k in range(13):
        a = 2 * math.pi * k / 13
        hshape(p, wobbly(cx + 50 * math.sin(a), cy - 50 * math.cos(a), 5, k, 0.1, 10), '#f4c430', 0.95, amp=0.4, seed=k)
    # hill and the observatory
    wet_band(p, [(-30, 300), (300, 286), (700, 300), (900, 270), (1230, 290)], H + 20, '#2f6a5a', 0.8, mix='#3fb08a', seed=71, amp=5)
    hblock(p, 790, 210, 980, 330, '#ef8aa0', rnd=rnd)
    hdome(p, 885, 214, 104, 92, '#e8e0f0', 0.5, rnd=rnd)
    hblock(p, 872, 125, 898, 214, '#1d2a6a', strength=0.9, rnd=rnd)  # the slit
    brush(p, [(886, 170), (950, 112)], 14, 10, '#f4c430', 0.95, seed=72)   # telescope through the slit
    hblock(p, 860, 270, 905, 330, '#8a5a3a', rnd=rnd)
    dab(p, 830, 250, 7); dab(p, 945, 250, 7)
    save(p, 'observatory')


def cipher():
    """The Cipher Room: a Caesar cipher wheel (inner ring turned by 3: A under D), a key, a sealed letter (dark teal and gold)."""
    p = Painting(W, H, seed=71)
    rnd = random.Random(71)
    wet_sky(p, 0, H, ['#2f8f9a', '#1d5a6a', '#3fb08a'], seed=71, strength=0.65, lights=3)
    cx, cy, R = 600, 200, 175
    outer = ring_pts(cx, cy, R, 60, 0.02, seed=1)
    inner = ring_pts(cx, cy, R * 0.68, 50, 0.02, seed=2)
    om = p.poly_mask(bend(outer, 2, seed=3)); im = p.poly_mask(bend(inner, 1.5, seed=4))
    p.lift(om, 0.95)
    p.wash(om * (1 - im), '#f4c430', 0.55, wobble=1.5, edge=0.9, mix='#e0a040')
    p.wash(im, '#9fd6cf', 0.5, wobble=1.5, edge=0.9)
    hub = p.poly_mask(ring_pts(cx, cy, 22, 16, 0.05, seed=5))
    p.wash(hub, '#8a5a3a', 0.9, wobble=1, edge=0.9)
    outline(p, outer, 1.8, seed=6); outline(p, inner, 1.6, seed=7)
    A = [chr(65 + k) for k in range(26)]
    # outer ring: plain letters; inner ring: cipher letters, shift 3 (A -> D)
    for k in range(26):
        a = 2 * math.pi * k / 26
        p.text((cx + R * 0.84 * math.sin(a), cy - R * 0.84 * math.cos(a)), A[k], 22, RB, INK, 0.9, angle=-math.degrees(a))
        p.text((cx + R * 0.53 * math.sin(a), cy - R * 0.53 * math.cos(a)), A[(k + 3) % 26], 18, RB, '#1d4a5a', 0.9, angle=-math.degrees(a))
    for k in range(26):
        a = 2 * math.pi * (k + 0.5) / 26
        p.ink([(cx + R * 0.69 * math.sin(a), cy - R * 0.69 * math.cos(a)), (cx + R * 0.74 * math.sin(a), cy - R * 0.74 * math.cos(a))], 1.0, INK, 0.5, 0.1)
    # sealed letter, left
    env = [(110, 150), (360, 130), (372, 300), (122, 318)]
    em = p.poly_mask(bend(env, 2, seed=8))
    p.lift(em, 0.95)
    p.wash(em, '#f7ead0', 0.25, wobble=2, edge=0.7)
    outline(p, env, 1.6, seed=9)
    p.ink(bend([(112, 152), (240, 236), (362, 132)], 1.0, closed=False), 1.6, INK, 0.7, 0.4)
    hshape(p, wobbly(240, 236, 26, 3, 0.1, 18), '#e24a2e', 0.95, amp=2, seed=10, pool=0.8)
    p.ink(wobbly(240, 236, 12, 4, 0.1, 14), 1.4, '#8a1a10', 0.7, 0.3, closed=True)
    # key, right
    bow = ring_pts(905, 200, 38, 24, 0.05, seed=11)
    km = p.poly_mask(bend(bow, 1.5, seed=12)); kh = p.poly_mask(ring_pts(905, 200, 16, 14, 0.05, seed=13))
    p.lift(km, 0.9)
    p.wash(km * (1 - kh), '#e0a040', 0.85, wobble=1, edge=0.9)
    p.lift(kh, 0.6)
    brush(p, [(940, 205), (1040, 212), (1120, 218)], 13, 11, '#e0a040', 0.9, seed=14, edge=0.9)
    hblock(p, 1080, 218, 1096, 250, '#e0a040', strength=0.9, rnd=rnd)
    hblock(p, 1104, 220, 1118, 242, '#e0a040', strength=0.9, rnd=rnd)
    outline(p, bow, 1.5, seed=15)
    save(p, 'cipher')


SCENES = dict(lab=lab, field=field, practice=practice, spinner=spinner, studio=studio, sound=sound,
              poets=poets, workshop=workshop, games=games, observatory=observatory, cipher=cipher)

if __name__ == '__main__':
    names = list(SCENES) if sys.argv[1:] == ['all'] else sys.argv[1:]
    for n in names:
        SCENES[n]()
        print('wrote', OUT + n + '.jpg')
