"""Prologue art (Dec 2026): five hand-painted v3 watercolors for "The Puddle", the prologue above Chapter 0,
and for the prologue video (mwprologue.py in the video engine). No crew in the art (the college-age cast is not
in the video engine yet); El Gran Pesado appears only as his mask on posters.

  pro1  campus at dusk in the rain; six trails of wet footprints meet at one puddle, which reflects Mojadito's moon
  pro2  the dock of Mojadito at dawn, a moon that is too big, six envelopes with red wax seals on the planks
  pro3  the letter on a table: unreadable script, a small door sketch, the wax seal with 2, 3, 5, 7, 11, 13
  pro4  across the bay: a bright island and a grey one fading into fog; a brass scale and a copper flask on the pier
  pro5  the plaza at night: lanterns hung two by two, posters of the masked examiner

Usage:  MW_FONTS=/path/to/fonts MW_OUT=/path/to/out MW_SCALE=2 timeout 400 python3 prologue.py pro1
"""
import os, sys, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import wc
from wc import Painting, gf as gaussian_filter
from patch import disc, stipple, dab, arch_mark, cypress, wobbly
from organic import *
from scenes3 import town, flask, sailboat, rain, INK, BROWN

W, H = 1600, 800
OUT = os.environ.get('MW_OUT', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art')) + '/'
MK = wc.MARKER
RB = wc.ROBOTO + 'Roboto-Bold.ttf'
SEAL = [2, 3, 5, 7, 11, 13]          # El Gran Pesado's old crew seal (STORY.md): the same numbers as on his mask
assert all(all(n % q for q in range(2, n)) for n in SEAL) and len(SEAL) == 6


def tight(p, m):
    """lift exactly a shape (no halo), so what goes on top stays clean"""
    p.lift(m * gaussian_filter(m, 1.2), 0.94)


def glow(p, x, y, r, color='#f6c45a', amount=0.75):
    """lift first, then a warm wash (a dark wash over a light area goes brown)"""
    g = gaussian_filter(p.ellipse_mask(x, y, r, r), r * 0.35)
    p.lift(g, amount)
    p.wash(g, color, 0.32, wobble=3, edge=0.1, rough=0.6, pool=0)


def lantern(p, x, y, col, seed=0):
    body = lumpy(x, y, 13, seed=seed, sq=0.18)
    m = p.poly_mask(body)
    tight(p, m)
    p.wash(m, col, 0.85, wobble=0.8, edge=0.9, rough=0.25, pool=0.7, mix='#f4c430')
    p.lift(gaussian_filter(p.ellipse_mask(x - 3, y - 3, 4, 5), 1.2), 0.7)
    brush(p, [(x - 7, y - 14), (x + 7, y - 14)], 4, 4, BROWN, 0.9, amp=0.3, seed=seed)
    brush(p, [(x - 6, y + 13), (x + 6, y + 13)], 3, 3, BROWN, 0.9, amp=0.3, seed=seed + 1)


def footprints(p, path, seed=0, n=5, s=1.0):
    """one trail of wet shoe prints along path (start far, end at the puddle)"""
    rnd = random.Random(seed)
    (x0, y0), (x1, y1) = path
    for i in range(n):
        t = i / n
        x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
        ang = math.atan2(y1 - y0, x1 - x0)
        side = 1 if i % 2 else -1
        nx, ny = -math.sin(ang) * 9 * side * s, math.cos(ang) * 9 * side * s
        k = 0.65 + 0.35 * t          # nearer the puddle, bigger (closer to the viewer) and wetter
        L, Wd = 17 * k * s, 7 * k * s
        pts = [(x + nx + L * math.cos(ang) * math.cos(u) - Wd * math.sin(ang) * math.sin(u),
                y + ny + L * math.sin(ang) * math.cos(u) + Wd * math.cos(ang) * math.sin(u)) for u in np.linspace(0, 2 * math.pi, 18, endpoint=False)]
        m = p.poly_mask(bend(pts, 0.8, step=4, seed=seed * 50 + i))
        p.wash(m, '#2a3a5c', 0.2 + 0.14 * t, wobble=0.8, edge=0.9, rough=0.3, pool=0.8)
        p.lift(gaussian_filter(p.ellipse_mask(x + nx - 2, y + ny - 2, 3 * k, 2 * k), 1), 0.35)


# ---------------------------------------------------------------- pro1: the puddle
def pro1():
    p = Painting(W, H, seed=9001)
    rnd = random.Random(91)
    PX, PY, PRX, PRY = 820, 640, 300, 74
    pud_pts = bend([(PX + PRX * math.cos(t) * (1 + 0.08 * math.sin(3 * t + 1)), PY + PRY * math.sin(t) * (1 + 0.1 * math.cos(2 * t)))
                    for t in np.linspace(0, 2 * math.pi, 60, endpoint=False)], 5, seed=4)
    pud = p.poly_mask(pud_pts)
    lamps = [(250, 262), (1360, 262)]
    # dusk sky in rain: grey violets
    wet_sky(p, 0, 400, ['#8e96b8', '#b6a6c8', '#7f8fb0', '#c8b6c8'], seed=93, strength=0.5, lights=2)
    # campus: a long brick hall with arched windows, a clock tower in the middle (no numbers), dark trees
    for i, x in enumerate(np.arange(40, 1560, 92)):
        top = 255 + 10 * math.sin(i * 1.7) + (0 if abs(x - 800) > 140 else -10)
        hblock(p, x, top, x + 94, 412, rnd.choice(['#a8523a', '#b8603e', '#9a4a36', '#c06a48']), 0.62, rnd=rnd)
        for wx in (x + 26, x + 66):
            for wy in (top + 45, top + 105):
                arch_mark(p, wx + rnd.uniform(-2, 2), wy, rnd.uniform(5, 7), '#2a2238')
                if rnd.random() < 0.3:
                    glow(p, wx, wy, 9, '#f6c45a', 0.5)
    hblock(p, 735, 90, 865, 250, '#a04a38', 0.7, rnd=rnd)
    hcone(p, 800, 94, 150, 90, '#3a4a6a', rnd=rnd)
    face = p.poly_mask(lumpy(800, 160, 34, seed=3, sq=0.04))
    tight(p, face)
    p.wash(face, '#efe2c4', 0.4, wobble=1, edge=0.9)
    contour(p, lumpy(800, 160, 34, seed=3, sq=0.04), 1.6, INK, 0.8, seed=3)
    p.ink([(800, 160), (800, 136)], 2.6, INK, 0.9, 0.3); p.ink([(800, 160), (818, 168)], 2.6, INK, 0.9, 0.3)
    for x, h in [(60, 150), (150, 120), (1450, 160), (1540, 130)]:
        cypress(p, x, 420, h, '#2a3f3a', rnd=rnd)
    # wet street: dark blue-grey, the puddle kept back
    wet_band(p, [(x, 405 + 4 * math.sin(x / 90)) for x in np.linspace(-30, 1630, 18)], 830, '#5a6680', 0.6,
             mix='#3a4766', reserve=pud, seed=95, amp=3, backrun=0.6)
    # broken reflections of the hall in the wet street (soft, vertical, never lines)
    yy = p.grid()[0]
    p.wash(gaussian_filter(p.rect_mask(-20, 405, 1620, 470), 14) * blotches(p, 90, 30, 0.35, 96) * (1 - pud), '#b8603e', 0.2, wobble=8, edge=0.1, rough=0.8)
    # lamp posts: glow first, then the post
    for x, y in lamps:
        glow(p, x, y, 70, '#f6c45a', 0.8)
        brush(p, [(x, y + 20), (x + 1, 520)], 9, 7, '#2a2a3a', 0.92, amp=0.6, seed=x)
        hshape(p, [(x - 18, y + 16), (x + 18, y + 16), (x + 10, y - 16), (x - 10, y - 16)], '#2a2a3a', 0.9, amp=0.8, seed=x + 1)
        lm = p.poly_mask(lumpy(x, y + 2, 9, seed=x))
        p.lift(lm, 0.9)
        p.wash(lm, '#f8d26a', 0.6, wobble=1, edge=0.6)
        p.wash(gaussian_filter(p.stroke_mask([(x, 525), (x + rnd.uniform(-6, 6), 600)], 34, 10), 8) * (1 - pud), '#f4c060', 0.3, wobble=3, edge=0.1, rough=0.8)
    # the puddle: it does not reflect the campus. It shows another sky: Mojadito at night, a big gold moon, a town upside down
    tight(p, pud)
    p.wash(pud, '#1f2f6a', 0.82, wobble=1.5, edge=0.9, rough=0.4, mix='#2a4a8a', pool=0.9, gran=0.4)
    stars(p, 26, (PX - 250, PY - 50, PX + 250, PY + 60), pud)
    town_m = np.zeros(p.shape, np.float32)
    x = PX - 230
    rr = random.Random(7)
    while x < PX + 120:
        w = rr.uniform(22, 36); h = rr.uniform(16, 36)
        m = p.poly_mask(bend(hquad(x, PY - PRY + 2, x + w, PY - PRY + 4 + h, rr, lean=0, j=2), 1.2, seed=int(x))) * pud
        p.lift(m * gaussian_filter(m, 1.2), 0.9)
        p.wash(m, rr.choice(['#d6457a', '#f08a24', '#3fb0a8', '#f4c430', '#8a5cb0', '#5fa85a']), 0.75, wobble=0.8, edge=0.9)
        x += w + rr.uniform(-1, 2)
    mm = p.poly_mask(wobbly(PX + 170, PY + 12, 34, 11))
    p.lift(mm * gaussian_filter(mm, 1.2), 0.97)
    disc(p, PX + 170, PY + 12, 34, '#f4c430', 0.95, seed=11, deep='#f08a24')
    contour(p, pud_pts, 1.4, '#1a2238', 0.55, seed=4)
    # six trails of wet footprints from six directions, all ending at the same puddle
    trails = [((80, 520), (PX - 250, PY - 30)), ((330, 790), (PX - 200, PY + 50)), ((620, 440), (PX - 70, PY - 70)),
              ((1060, 440), (PX + 90, PY - 70)), ((1540, 530), (PX + 270, PY - 20)), ((1300, 795), (PX + 220, PY + 55))]
    assert len(trails) == 6
    for i, tr in enumerate(trails):
        footprints(p, tr, seed=i + 1, n=5)
    rain(p, 230, (0, 0, 1600, 800), seed=9, color='#e8eeff', alpha=0.4)
    p.border(16)
    return p.save(OUT + 'prologue1.jpg')


def stars(p, n, region, within=None, seed=3):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = region
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        r = rnd.uniform(1.4, 3.2)
        m = p.ellipse_mask(x, y, r, r)
        if within is not None:
            m = m * within
        p.lift(m, 0.9)


# ---------------------------------------------------------------- pro2: the dock at dawn
def pro2():
    p = Painting(W, H, seed=9002)
    rnd = random.Random(92)
    moonm = p.poly_mask(wobbly(330, 230, 150, 5))
    rec = Recorder(p)
    town(rec, 940, 1580, 470, 220, 360, seed=21)
    townm = gaussian_filter(rec.acc, 1.0)
    wet_sky(p, 0, 470, ['#f6cfa8', '#f2b6c4', '#cfdcf2', '#d8c4e6'], reserve=np.clip(moonm + townm, 0, 1), seed=22, strength=0.42)
    # the moon is too big, and still up at dawn: a pale disc with soft grey seas
    p.wash(moonm, '#f4ecd8', 0.35, wobble=1.5, edge=0.6, rough=0.4)
    for (mx, my, r) in [(290, 200, 34), (380, 270, 26), (350, 180, 18), (270, 290, 20)]:
        p.wash(gaussian_filter(p.poly_mask(lumpy(mx, my, r, seed=mx)), 4) * moonm, '#b8b0c8', 0.3, wobble=2, edge=0.3)
    contour(p, wobbly(330, 230, 150, 5), 1.2, '#8a7a9a', 0.35, seed=5)
    # hill and town on the right
    hill = [(840, 486), (900, 452), (980, 430), (1100, 418), (1300, 410), (1500, 404), (1630, 400), (1630, 492), (840, 492)]
    hshape(p, hill, '#7fb85a', 0.6, amp=5, seed=23, mix='#4f9a4a', edge=0.7, reserve=townm, halo=2)
    town(p, 940, 1580, 470, 220, 360, seed=21)
    # the sea
    wet_band(p, [(x, 470 + rnd.uniform(-2, 2)) for x in np.linspace(-30, 1630, 14)], 600, '#7fc0d0', 0.5, mix='#4fb0c8', seed=24, amp=3, backrun=0.4)
    wet_band(p, [(x, 560 + 8 * math.sin(x / 130)) for x in np.linspace(-30, 1630, 14)], 830, '#3a88c0', 0.55, mix='#4f8fd0', seed=25, amp=4, backrun=0.5)
    p.wash(gaussian_filter(p.stroke_mask([(330, 480), (320, 540), (336, 590)], 120, 40), 10), '#f6e0c0', 0.25, wobble=4, edge=0.1, rough=0.8)
    glints_(p, 330, 495, 600, rnd)
    # the dock: planks running toward us from the left, posts, all hand-cut
    planks = []
    for k in range(9):
        y0 = 560 + k * 30
        planks.append([(-20, y0 + 8 + k * 6), (760 - k * 6 + rnd.uniform(-10, 10), y0), (770 - k * 6, y0 + 26), (-20, y0 + 36 + k * 6)])
    deck = p.poly_mask([(-20, 560), (770, 560), (720, 830), (-20, 830)])
    tight(p, deck)
    for k, pl in enumerate(planks):
        hshape(p, pl, rnd.choice(['#a8723a', '#9a6230', '#b8803e']), 0.72, amp=1.6, seed=200 + k, mix='#8a5a2a', edge=0.9)
    for x in (120, 420, 700):
        brush(p, [(x, 570), (x + rnd.uniform(-2, 2), 640)], 18, 15, '#5a3a24', 0.92, amp=1, seed=x)
    # six envelopes on the planks, each with a red wax seal
    env = [(150, 640, -8), (290, 610, 6), (420, 690, -3), (560, 625, 10), (230, 745, 4), (520, 760, -12)]
    assert len(env) == 6
    for i, (x, y, a) in enumerate(env):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        R = lambda dx, dy: (x + dx * c - dy * s, y + dx * s + dy * c)
        pts = [R(-52, -32), R(52, -32), R(52, 32), R(-52, 32)]
        m = p.poly_mask(bend(pts, 1.2, step=6, seed=300 + i))
        tight(p, m)
        p.wash(m, '#f1e6cc', 0.4, wobble=1, edge=0.9, mix='#e8d4a8')
        p.ink([R(-50, -30), R(0, 4), R(50, -30)], 1.2, '#8a6a4a', 0.7, 0.4)
        contour(p, bend(pts, 1.2, step=6, seed=300 + i), 1.1, '#5a3a24', 0.6, seed=i)
        sx, sy = R(0, 6)
        sm = p.poly_mask(lumpy(sx, sy, 10, seed=i))
        p.wash(sm, '#c8202a', 0.95, wobble=0.6, edge=0.9, pool=0.8, mix='#8a1018')
    p.border(16)
    return p.save(OUT + 'prologue2.jpg')


def glints_(p, cx, y0, y1, rnd, spread=70, n=30):
    """short, wavy, broken lifts clustered on a light path (never ruler lines)"""
    acc = np.zeros(p.shape, np.float32)
    for _ in range(n):
        y = rnd.uniform(y0, y1); sp = spread * (0.5 + (y - y0) / max(1, y1 - y0))
        x = cx + rnd.gauss(0, sp * 0.5); L = rnd.uniform(8, 26)
        acc += p.stroke_mask([(x, y), (x + L * 0.5, y + rnd.uniform(-1.5, 1.5)), (x + L, y + rnd.uniform(-1.5, 1.5))], rnd.uniform(1.8, 3.4), 1)
    p.lift(gaussian_filter(np.clip(acc, 0, 1), 0.6), 0.6)


# ---------------------------------------------------------------- pro3: the letter
def pro3():
    p = Painting(W, H, seed=9003)
    rnd = random.Random(93)
    # wooden table: long warm strokes
    p.wash(p.rect_mask(-20, -20, 1620, 820), '#b07a40', 0.5, wobble=10, edge=0.1, rough=0.7, var=0.6, mix='#9a6230')
    for k in range(11):
        y = k * 78 + rnd.uniform(-20, 20)
        brush(p, [(-30, y + rnd.uniform(-5, 5)), (500, y + rnd.uniform(-8, 8)), (1100, y + rnd.uniform(-8, 8)), (1630, y + rnd.uniform(-5, 5))],
              rnd.uniform(20, 44), rnd.uniform(16, 30), rnd.choice(['#9a6230', '#8a5428', '#a8703a', '#7a4a22']), 0.2, amp=6,
              seed=500 + k, edge=0.35, rough=0.7, pool=0.3)
    # lantern glow on the table, top right
    glow(p, 1500, 60, 220, '#f6c45a', 0.45)
    # the envelope behind, the letter on top (slightly turned)
    a = math.radians(-4)
    c, s = math.cos(a), math.sin(a)
    R = lambda cx, cy, dx, dy: (cx + dx * c - dy * s, cy + dx * s + dy * c)
    envp = [R(560, 470, dx, dy) for dx, dy in ((-330, -190), (330, -190), (330, 190), (-330, 190))]
    em = p.poly_mask(bend(envp, 2, step=8, seed=7))
    tight(p, em)
    p.wash(em, '#e8d8b4', 0.45, wobble=1, edge=0.9, mix='#d8c094')
    contour(p, bend(envp, 2, step=8, seed=7), 1.3, '#5a3a24', 0.6, seed=7)
    a = math.radians(3); c, s = math.cos(a), math.sin(a)
    lx, ly = 860, 400
    letp = [R(lx, ly, dx, dy) for dx, dy in ((-360, -330), (360, -330), (360, 330), (-360, 330))]
    lm = p.poly_mask(bend(letp, 2.5, step=8, seed=8))
    tight(p, lm)
    p.wash(lm, '#f6ecd4', 0.3, wobble=1, edge=0.9, mix='#ecdcb4', gran=0.4)
    p.wash(lm * gaussian_filter(p.rect_mask(lx + 250, ly - 340, lx + 380, ly + 340), 30), '#c8a878', 0.2, wobble=2, edge=0.2)
    contour(p, bend(letp, 2.5, step=8, seed=8), 1.3, '#5a3a24', 0.6, seed=8)
    # handwriting: unreadable on purpose (every edition reads its own words in the book)
    for row in range(9):
        y = -250 + row * 44
        x = -300
        x_end = 300 - (140 if row in (0, 8) else rnd.uniform(0, 60))
        while x < x_end:
            L = rnd.uniform(30, 90)
            pts = []
            ph = rnd.uniform(0, 6)
            for u in np.linspace(0, 1, int(L / 2)):
                xx = x + L * u + 4 * math.cos(u * L / 3 + ph)
                yy_ = y - 6 * abs(math.sin(u * L / 6 + ph)) ** 0.7 - (9 if math.sin(u * L / 13 + ph) > 0.93 else 0)
                pts.append(R(lx, ly, xx, yy_))
            p.ink(pts, 1.6, '#2a2440', 0.75, 0.3)
            x += L + rnd.uniform(10, 18)
    # a small door sketched under the words
    door = [R(lx, ly, dx, dy) for dx, dy in ((-60, 290), (-60, 190), (-50, 160), (0, 145), (50, 160), (60, 190), (60, 290))]
    p.ink(bend(door, 1.2, step=6, seed=9, closed=False), 2.2, '#2a2440', 0.85, 0.4)
    p.ink([R(lx, ly, 30, 230), R(lx, ly, 34, 232)], 4, '#2a2440', 0.9, 0.2)
    # the wax seal, bottom right: red, lumpy, the six numbers around the rim, painted last
    sx, sy, sr = 1150, 640, 118
    sm = p.poly_mask(lumpy(sx, sy, sr, seed=12, sq=0.05))
    drip = p.poly_mask(lumpy(sx - 70, sy + 80, 40, seed=13, sq=0.2))
    sm = np.clip(sm + drip, 0, 1)
    tight(p, sm)
    p.wash(sm, '#c8202a', 0.92, wobble=1, edge=0.9, rough=0.3, mix='#8a1018', pool=0.9, gran=0.4)
    inner = p.poly_mask(lumpy(sx, sy, sr * 0.78, seed=14))
    p.wash(inner, '#8a1018', 0.35, wobble=1, edge=0.8, pool=0.6)
    contour(p, lumpy(sx, sy, sr * 0.78, seed=14), 1.4, '#5a0a10', 0.6, seed=14)
    p.lift(gaussian_filter(p.ellipse_mask(sx - 50, sy - 60, 22, 10), 4), 0.45)
    for i, n in enumerate(SEAL):
        t = -math.pi / 2 + i * 2 * math.pi / 6
        p.text((sx + 0.53 * sr * math.cos(t), sy + 0.53 * sr * math.sin(t)), str(n), 34, RB, '#fbe8d8', 0.97)
    p.border(16)
    return p.save(OUT + 'prologue3.jpg')


# ---------------------------------------------------------------- pro4: the grey island
def pro4():
    p = Painting(W, H, seed=9004)
    rnd = random.Random(94)
    wet_sky(p, 0, 420, ['#a6c8ec', '#cfe0f4', '#f6e2b0', '#b9d0f0'], seed=41, strength=0.45)
    disc(p, 1450, 90, 38, '#f4c430', 0.95, seed=3, deep='#f08a24')
    # the bright island on the right: hills, a patchwork village, palms
    rec = Recorder(p)
    town(rec, 1100, 1540, 425, 320, 385, seed=43)
    townm = gaussian_filter(rec.acc, 1.0)
    isle = [(1010, 440), (1060, 400), (1150, 372), (1300, 350), (1450, 356), (1560, 380), (1630, 396), (1630, 444), (1010, 444)]
    hshape(p, isle, '#6fae4a', 0.6, amp=5, seed=42, mix='#3f8f4f', edge=0.7, reserve=townm, halo=2)
    town(p, 1100, 1540, 425, 320, 385, seed=43)
    # the grey island in the middle: painted, then washed out, soft at the edges, as if someone started to erase it
    gi = [(x, 410 - 120 * math.exp(-((x - 640) / 190) ** 2) - 50 * math.exp(-((x - 850) / 120) ** 2)) for x in np.linspace(330, 1000, 22)]
    gm = p.poly_mask(bend(gi + [(1000, 440), (330, 440)], 4, seed=44))
    p.wash(gaussian_filter(gm, 6), '#9a9aa8', 0.45, wobble=3, edge=0.4, rough=0.6, mix='#b0b0bc', gran=0.4)
    rr = random.Random(45)
    for k in range(9):
        x = 470 + k * 50 + rr.uniform(-8, 8); h = rr.uniform(26, 60)
        hblock(p, x, 410 - h - 60 * math.exp(-((x - 640) / 160) ** 2), x + 40, 412, '#a8a8b4', 0.4, rnd=rr)
    yy, xx = p.grid()
    fog = gaussian_filter(gm, 14) * (0.4 + 0.6 * blotches(p, 140, 50, 0.3, 46))
    yy = p.grid()[0]
    fog = fog * np.clip((420 - yy) / 140.0, 0.35, 1)       # the top of the island fades most, as if erased
    p.lift(np.clip(fog, 0, 1), 0.62)
    p.wash(gaussian_filter(p.ellipse_mask(660, 400, 420, 70), 30), '#e8e8f0', 0.35, wobble=8, edge=0.05, rough=0.9)
    # the sea and the bay
    wet_band(p, [(x, 430 + rnd.uniform(-2, 2)) for x in np.linspace(-30, 1630, 14)], 560, '#6fbad0', 0.5, mix='#4fb0c8', seed=47, amp=3, backrun=0.4)
    wet_band(p, [(x, 540 + 8 * math.sin(x / 150)) for x in np.linspace(-30, 1630, 14)], 830, '#3a88c0', 0.55, mix='#3a4fb0', seed=48, amp=4, backrun=0.5)
    dry_lift(p, (700, 560, 1600, 780), n=40, seed=49)
    sailboat(p, 1130, 600, 200, seed=50)
    # the pier on the left with a brass scale weighing a copper flask of water
    deck = [(-20, 640), (560, 628), (566, 652), (-20, 668)]
    for x in (60, 220, 380, 530):
        brush(p, [(x, 652), (x + rnd.uniform(-2, 2), 760)], 14, 12, '#5a3a24', 0.9, amp=1, seed=x)
    hshape(p, deck, '#a8723a', 0.85, amp=2, seed=51, mix='#8a5a2a', edge=0.9)
    bx, by = 260, 632
    brush(p, [(bx, by), (bx + 1, by - 160)], 10, 7, '#b8862a', 0.92, amp=0.6, seed=52)
    brush(p, [(bx - 120, by - 150), (bx + 120, by - 156)], 11, 11, '#b8862a', 0.92, amp=0.8, seed=53)
    for sx in (bx - 115, bx + 115):
        p.ink([(sx, by - 150), (sx - 34, by - 80)], 1.3, BROWN, 0.8, 0.3)
        p.ink([(sx, by - 150), (sx + 34, by - 80)], 1.3, BROWN, 0.8, 0.3)
        pan = [(sx - 46 * math.cos(t), by - 80 + 18 * math.sin(t)) for t in np.linspace(0, math.pi, 16)]
        hshape(p, pan, '#c8962a', 0.9, amp=1, seed=sx, mix='#a8761a', edge=0.9)
    dab(p, bx, by - 166, 7, '#b8862a')
    flask(p, bx - 115, by - 80, 1.5, seed=3)
    # weights on the other pan: small brass blocks (the flask balances them)
    for k, dx in enumerate((-22, 0, 22)):
        hblock(p, bx + 115 + dx - 9, by - 100, bx + 115 + dx + 9, by - 81, '#8a6a2a', 0.9, rnd=rnd)
    stipple(p, (0, 770, 1600, 795), ['#ffffff', '#cfe8f4'], n=90, rmin=1.5, rmax=3.5, seed=55)
    p.border(16)
    return p.save(OUT + 'prologue4.jpg')


# ---------------------------------------------------------------- pro5: the plaza at night
def mask_face(p, x, y, s=1.0, numbers=True, seed=0):
    """El Gran Pesado's mask as painted on a poster: a maroon wrestler's hood with a round crown, gold flames around
    white eye holes joined over the nose, a gold mouth opening, and the six silver numbers across the forehead"""
    rnd = random.Random(seed)
    head = []
    for t in np.linspace(0, 2 * math.pi, 56, endpoint=False):
        c, si = math.cos(t), math.sin(t)
        rx = 72 if si < 0 else 72 - 20 * si ** 2          # round crown, narrower jaw
        ry = 92 if si < 0 else 98
        head.append((x + rx * s * c, y + ry * s * si))
    head = bend(head, 1.6 * s, step=6, seed=seed)
    hm = p.poly_mask(head)
    tight(p, hm)
    p.wash(hm, '#9a1f2a', 0.9, wobble=1, edge=0.9, rough=0.3, pool=0.8, mix='#6a1020')
    p.wash(hm * gaussian_filter(p.ellipse_mask(x + 40 * s, y + 20 * s, 60 * s, 90 * s), 14 * s), '#4a0a14', 0.3, wobble=1, edge=0.2)
    contour(p, head, 1.5 * s, INK, 0.8, seed=seed)
    # gold flames around the eyes, joined over the nose (painted before the eye holes)
    for side in (-1, 1):
        ex, ey = x + side * 30 * s, y + 4 * s
        fl = []
        for t in np.linspace(0, 2 * math.pi, 30, endpoint=False):
            c, si = math.cos(t), math.sin(t)
            r = 1.0 + (0.45 * max(0, -si) * abs(math.sin(3 * t)) if side * c > -0.3 else 0)    # flame tips up and outward
            fl.append((ex + 33 * s * c * r, ey + 22 * s * si * r))
        fm = p.poly_mask(bend(fl, 0.8 * s, seed=seed + side))
        tight(p, fm)
        p.wash(fm, '#f4c430', 0.92, wobble=0.8, edge=0.9, mix='#f08a24', pool=0.6)
    nose = [(x - 12 * s, y - 4 * s), (x + 12 * s, y - 4 * s), (x + 7 * s, y + 30 * s), (x - 7 * s, y + 30 * s)]
    nm = p.poly_mask(bend(nose, 0.6 * s, seed=seed + 5))
    tight(p, nm)
    p.wash(nm, '#f4c430', 0.9, wobble=0.8, edge=0.9, pool=0.6)
    for side in (-1, 1):
        ex, ey = x + side * 30 * s, y + 4 * s
        eye_ = [(ex + 19 * s * math.cos(t), ey + 11 * s * math.sin(t) - 4 * s * side * math.cos(t) * (math.sin(t) < 0)) for t in np.linspace(0, 2 * math.pi, 22, endpoint=False)]
        em = p.poly_mask(eye_)
        p.lift(em, 0.96)
        p.wash(p.ellipse_mask(ex + side * 2 * s, ey + 1 * s, 5.5 * s, 5.5 * s), INK, 1.0, wobble=0.4, edge=0.5)
    mouth = [(x + 26 * s * math.cos(t), y + 58 * s + 14 * s * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 22, endpoint=False)]
    mm = p.poly_mask(bend(mouth, 0.6 * s, seed=seed + 7))
    tight(p, mm)
    p.wash(mm, '#f4c430', 0.92, wobble=0.8, edge=0.9, pool=0.6)
    p.wash(p.poly_mask(lumpy(x, y + 58 * s, 13 * s, seed=seed, sq=0.35)), '#3a1018', 0.9, wobble=0.5, edge=0.6)
    if numbers:   # stitched in silver across the forehead, painted last, spaced by their width
        ns = [str(n) for n in SEAL]
        fs = int(16 * s)
        gaps = [len(n) for n in ns]
        tot = sum(gaps) + 0.9 * (len(ns) - 1)
        u = -tot / 2
        for n, g in zip(ns, gaps):
            cx = u + g / 2
            px_ = x + cx * 8.6 * s
            py_ = y - 40 * s - 8 * s * math.cos(cx / tot * math.pi)
            p.text((px_, py_), n, fs, RB, '#eef2fa', 0.97)
            u += g + 0.9


def pro5():
    p = Painting(W, H, seed=9005)
    rnd = random.Random(95)
    # night sky
    wet_sky(p, 0, 340, ['#2a3470', '#3a2a6a', '#1f2f6a', '#4a3a80'], seed=51, strength=0.7, lights=0)
    stars(p, 70, (20, 20, 1580, 260), seed=52)
    disc(p, 1480, 70, 30, '#f4ecd8', 0.9, seed=5)
    # lantern strings first (glows before anything that carries text), lanterns hung two by two
    strings = [((-20, 70), (1620, 120)), ((-20, 180), (1620, 150))]
    for si, ((x0, y0), (x1, y1)) in enumerate(strings):
        pts = [(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 40 * math.sin(math.pi * u * 3) ** 2) for u in np.linspace(0, 1, 40)]
        p.ink(pts, 1.4, '#d8cfa8', 0.65, 0.4)
        xs = np.linspace(140, 1460, 5) + si * 70
        for k, xp in enumerate(xs):
            for dx in (-22, 22):                 # every lantern has a partner: 2 strings x 5 pairs = 20 lanterns
                xl = xp + dx
                u = (xl - x0) / (x1 - x0)
                yl = y0 + (y1 - y0) * u + 40 * math.sin(math.pi * u * 3) ** 2 + 22
                glow(p, xl, yl, 34, '#f6c45a', 0.75)
                p.ink([(xl, yl - 22), (xl, yl - 13)], 1.2, '#d8cfa8', 0.7, 0.2)
                lantern(p, xl, yl, ['#e24a2e', '#f08a24', '#d6457a', '#3fb0a8'][(k + si) % 4], seed=si * 100 + k * 2 + (dx > 0))
    # the plaza wall: patchwork blocks
    for i, x in enumerate(np.arange(-10, 1610, 120)):
        hblock(p, x, 286 + rnd.uniform(-8, 8), x + 122, 650, ['#c86a48', '#d68a4a', '#b8603e', '#c87a5a', '#a85a48'][i % 5], 0.62, rnd=rnd)
    # posters: one big in the middle with the name, two smaller each side with only the mask
    poster_res = []
    posters = [(800, 455, 1.0, True), (430, 480, 0.62, False), (1170, 480, 0.62, False), (180, 490, 0.5, False), (1420, 490, 0.5, False)]
    for k, (x, y, s, big) in enumerate(posters):
        pw, ph = 170 * s, 240 * s
        pts = hquad(x - pw, y - ph, x + pw, y + ph, rnd, lean=rnd.uniform(-3, 3), j=3)
        pm = p.poly_mask(bend(pts, 1.5, seed=600 + k))
        tight(p, pm)
        p.wash(pm, '#f1e6cc', 0.38, wobble=1, edge=0.9, mix='#e8d4a8', gran=0.4)
        p.wash(pm * gaussian_filter(p.rect_mask(x + pw * 0.5, y - ph, x + pw, y + ph), 12), '#c8a878', 0.18, wobble=2, edge=0.2)
        poster_res.append(pm)
        contour(p, bend(pts, 1.5, seed=600 + k), 1.2, '#5a3a24', 0.6, seed=k)
        mask_face(p, x, y - ph * 0.22, s * 1.25, numbers=big, seed=700 + k)
        if big:
            p.text((x, y + ph * 0.62), 'EL GRAN PESADO', 34, MK, '#8a1f2a', 0.95)
    # cobbled ground
    pr = np.clip(sum(poster_res), 0, 1)
    wet_band(p, [(x, 646 + rnd.uniform(-2, 2)) for x in np.linspace(-30, 1630, 16)], 830, '#7a6a8a', 0.55, mix='#5a4a6a', seed=56, amp=3, backrun=0.6, reserve=pr, halo=1)
    stipple(p, (0, 720, 1600, 790), ['#a898b8', '#4a3a5a', '#f6c45a'], n=200, rmin=2, rmax=5, seed=57)
    p.border(16)
    return p.save(OUT + 'prologue5.jpg')


if __name__ == '__main__':
    for w in sys.argv[1:] or ['pro1']:
        print('done', w, globals()[w]())
