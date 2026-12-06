"""Chapter 4 spots: the Diophantine Delta."""
from spotkit import *

UNPAYABLE = {t for t in range(0, 24) if not any(5 * x + 7 * y == t for x in range(6) for y in range(4))}
assert UNPAYABLE == {1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18, 23}


@spot
def c4_tollboard():
    """The toll board 1–24 with fives and sevens: dark plaques on the 12 unpayable tolls, gold on the payable ones."""
    p = Painting(W, H, seed=501)
    sky(p, ['#f7d0b0', '#e8c0d0', '#bfe1f0'], y1=380, seed=501, strength=0.4)
    wet_band(p, [(-30, 380), (400, 372), (800, 386), (1230, 378)], H + 30, '#7fb8b0', 0.6, mix='#5a9a8a', seed=502)
    rnd = random.Random(501)
    for k in range(30):  # reeds
        x = rnd.uniform(20, W - 20); top = rnd.uniform(420, 470)
        brush(p, [(x, 590), (x + rnd.uniform(-8, 8), top)], 4, 1, rnd.choice(['#5fa85a', '#2f6a3a']), 0.8, seed=k)
    rect(p, 120, 60, 1080, 360, '#8a5a3a', 0.85, seed=1)
    for x in (200, 1000):
        brush(p, [(x, 360), (x + 2, 560)], 16, 14, BROWN, 0.9, seed=x)
    s = 72
    for t in range(1, 25):
        r_, c_ = divmod(t - 1, 12)
        x, y = 160 + c_ * s, 110 + r_ * 130
        pay = t not in UNPAYABLE
        rect(p, x + 4, y, x + s - 4, y + 80, GOLD if pay else '#2a2a3a', 0.9 if pay else 0.85, seed=10 + t)
        txt(p, x + s / 2, y + 40, t, 30, BROWN if pay else PAPER)
    coin(p, 1120, 150, 5, 34, seed=90)
    coin(p, 1120, 240, 7, 34, seed=91)
    save(p, 'c4_tollboard')


@spot
def c4_hundred():
    """Paying 100 without change: (20, 0), (13, 5) and (6, 10) fives and sevens; three tables, no more."""
    p = Painting(W, H, seed=511)
    sky(p, ['#f7e0b0', '#f7c08a', '#bfe1f0'], y1=420, seed=511, strength=0.4)
    ground(p, 430, '#8a5a3a', mix='#c8944a', seed=512)
    tables = [(20, 0), (13, 5), (6, 10)]
    for ti, (x5, y7) in enumerate(tables):
        cx = 210 + ti * 390
        table(p, cx - 160, cx + 160, 400, seed=ti * 7, legs=70)
        stacks = []
        n = x5
        while n > 0:
            stacks.append((min(5, n), 5)); n -= 5
        n = y7
        while n > 0:
            stacks.append((min(5, n), 7)); n -= 5
        k = len(stacks)
        for j, (cnt, val) in enumerate(stacks):
            x = cx + (j - (k - 1) / 2) * 56
            coin_stack(p, x, 385, cnt, val, rx=24, seed=ti * 100 + j * 10)
        label = '%d · 5' % x5 + (' + %d · 7' % y7 if y7 else '')
        plank(p, cx - 140, 500, cx + 140, 555, label, 28, seed=60 + ti)
    sign(p, 520, 40, 680, 120, '100', 54, seed=70)
    save(p, 'c4_hundred')


@spot
def c4_mirror():
    """The mirror: tolls 0–11 on the top row, 23–12 below; in every column exactly one lantern (t or 23 − t) is lit."""
    p = Painting(W, H, seed=521)
    p.wash(p.rect_mask(0, 0, W, H), '#2a3a5a', 0.5, wobble=20, edge=0.1, rough=0.8, var=0.7)
    sky(p, ['#2a3a6a', '#3a4a7a', '#4a3a6a'], y1=300, seed=521, strength=0.5, lights=0)
    sea(p, 330, seed=522, color='#2a4a6a', mix='#1a3a5a', sparkle=False)
    s = 88
    x0 = (W - 12 * s) / 2 + s / 2
    brush(p, [(30, 92), (W - 30, 96)], 5, 5, BROWN, 0.9, seed=1)
    brush(p, [(30, 352), (W - 30, 356)], 5, 5, BROWN, 0.9, seed=2)
    for c_ in range(12):
        x = x0 + c_ * s
        for t, y in ((c_, 160), (23 - c_, 420)):
            lit = t not in UNPAYABLE
            lantern(p, x, y, lit, GOLD, 24, seed=t)
            txt(p, x, y + 56, t, 26, '#fff2c0' if lit else '#c4c9da')   # unlit stays dimmer but readable
        p.ink(bend([(x, 236), (x, 360)], 1, closed=False, seed=c_), 1.2, '#9aa0b8', 0.35, 0.3)
    save(p, 'c4_mirror')


@spot
def c4_methane():
    """Balancing a reaction: CH4 + 2 O2 → CO2 + 2 H2O, the same atoms on both sides (1 C, 4 H, 4 O)."""
    p = Painting(W, H, seed=531)
    sky(p, ['#d8eef2', '#bfe1f0', '#f7e0b0'], seed=531, strength=0.4)
    r = 30
    # CH4
    cx, cy = 170, 300
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        q = (cx + 2.0 * r * math.cos(a), cy + 2.0 * r * math.sin(a))
        bond(p, (cx, cy), q, k)
        chip(p, *q, 'H', r * 0.8, seed=10 + k)
    chip(p, cx, cy, 'C', r, seed=5)
    # 2 O2
    for k, y in enumerate((220, 380)):
        a, b = (360, y), (440, y)
        bond(p, a, b, 20 + k)
        chip(p, *a, 'O', r, seed=21 + k)
        chip(p, *b, 'O', r, seed=23 + k)
    txt(p, 265, 300, '+', 60, BROWN)
    txt(p, 560, 300, '→', 70, BROWN)
    # CO2
    for k, x in enumerate((660, 820)):
        bond(p, (740, 220), (x, 220), 30 + k)
    chip(p, 660, 220, 'O', r, seed=31)
    chip(p, 740, 220, 'C', r, seed=32)
    chip(p, 820, 220, 'O', r, seed=33)
    # 2 H2O
    for k, cx2 in enumerate((700, 960)):
        cyy = 390 if k == 0 else 300
        a, b, c = (cx2 - 62, cyy + 28), (cx2, cyy), (cx2 + 62, cyy + 28)
        bond(p, a, b, 40 + k)
        bond(p, b, c, 42 + k)
        chip(p, *a, 'H', r * 0.8, seed=44 + k)
        chip(p, *b, 'O', r, seed=46 + k)
        chip(p, *c, 'H', r * 0.8, seed=48 + k)
    save(p, 'c4_methane')
