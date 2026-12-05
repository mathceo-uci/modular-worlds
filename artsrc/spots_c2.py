"""Chapter 2 spots: Ammonia Bay."""
from spotkit import *


def ammonia(p, cx, cy, h, r=40, seed=0):
    """N with three H: weighs 7 + 3h."""
    hs = [(cx, cy - 1.9 * r), (cx - 1.75 * r, cy + 1.05 * r), (cx + 1.75 * r, cy + 1.05 * r)]
    for k, q in enumerate(hs):
        bond(p, (cx, cy), q, seed + k)
    chip(p, cx, cy, 'N', r, seed=seed + 5, weight=7)
    for k, q in enumerate(hs):
        chip(p, *q, 'H', r * 0.8, seed=seed + 10 + k, weight=h)


@spot
def c2_ammonia():
    """The Book of Ammonia: N–H3 with h = 2, 4, 6 weighs 13, 19, 25 (each 6 more)."""
    p = Painting(W, H, seed=301)
    sky(p, ['#f7e08a', '#f4c430', '#bfe1f0'], seed=301, strength=0.42)
    sea(p, 470, seed=302, color='#3fb0b8')
    rnd = random.Random(301)
    for k in range(7):  # steam
        x = rnd.uniform(60, W - 60)
        p.ink(bend([(x, 120), (x + 14, 90), (x - 6, 60), (x + 10, 30)], 3, closed=False, seed=k), 3, PAPER, 0.6, 0.6)
    for i, h in enumerate((2, 4, 6)):
        cx = 220 + i * 380
        ammonia(p, cx, 230, h, 40, seed=20 * i)
        plank(p, cx - 70, 355, cx + 70, 415, 7 + 3 * h, 44, seed=60 + i, posts=520)
    for x in (410, 790):
        txt(p, x, 250, '→', 56, BROWN)
    save(p, 'c2_ammonia')


@spot
def c2_ferries():
    """Common multiples: a harbor calendar of days 1–24. Ferry 4 docks on 4, 8, …; ferry 6 on 6, 12, …; both on 12 and 24."""
    p = Painting(W, H, seed=311)
    sky(p, ['#bfe1f0', '#a8d0ec', '#f7d58a'], y1=380, seed=311, strength=0.4)
    sea(p, 400, seed=312)
    # the calendar wall: two rows of 12 day tiles
    x0, y0, s = 90, 70, 85
    for d in range(1, 25):
        r_, c_ = divmod(d - 1, 12)
        x, y = x0 + c_ * s, y0 + r_ * 130
        both = d % 12 == 0
        col = GOLD if both else ('#9fd6cf' if d % 4 == 0 else ('#f6b49a' if d % 6 == 0 else '#f2e2b8'))
        rect(p, x, y + 30, x + s - 10, y + 100, col, 0.7 if col != '#f2e2b8' else 0.4, seed=d)
        txt(p, x + (s - 10) / 2, y + 66, d, 30)
        if d % 4 == 0:
            brush(p, [(x + 14, y + 30), (x + 14, y - 8)], 3, 3, BROWN, 0.9, seed=d + 40)
            hshape(p, [(x + 15, y - 8), (x + 42, y + 1), (x + 15, y + 10)], TEAL, 0.95, amp=0.8, seed=d)
        if d % 6 == 0:
            brush(p, [(x + s - 24, y + 30), (x + s - 24, y - 8)], 3, 3, BROWN, 0.9, seed=d + 70)
            hshape(p, [(x + s - 23, y - 8), (x + s + 4, y + 1), (x + s - 23, y + 10)], CORAL, 0.95, amp=0.8, seed=d + 1)
    boat(p, 380, 520, 170, hull=TEAL, seed=80, sail_text='4')
    boat(p, 820, 530, 170, hull=CORAL, seed=90, sail_text='6')
    save(p, 'c2_ferries')


@spot
def c2_never():
    """Two Books that never meet: teal stones 1, 5, 9, …, 25 (step 4) and coral stones 2, 8, …, 26 (step 6): odd vs even."""
    p = Painting(W, H, seed=321)
    sky(p, ['#bfe1f0', '#d0c0e8', '#a8d0ec'], y1=200, seed=321, strength=0.4)
    sea(p, 150, seed=322, strength=0.6)
    sx = lambda v: 80 + v * 39
    for v in range(1, 26, 4):
        stone(p, sx(v), 250, 40, '#7fd0c8', v, seed=v, size=30)
    for v in range(2, 27, 6):
        stone(p, sx(v), 390, 40, '#f6a48a', v, seed=v + 100, size=30)
    plank(p, 430, 480, 770, 545, 'gcd(4, 6) = 2', 36, seed=5)
    save(p, 'c2_never')


@spot
def c2_runoff():
    """What ammonia costs: rain washes fertilizer from green fields into a river; algae bloom where it meets the bay."""
    p = Painting(W, H, seed=331)
    sky(p, ['#a8b8c8', '#8aa0b8', '#c8d0d8'], y1=260, seed=331, strength=0.5)
    rain(p, 120, seed=331, region=(0, 0, W, 300))
    wet_band(p, [(-30, 230), (300, 190), (700, 240), (1230, 200)], 520, '#a8d468', 0.6, mix='#8ab868', seed=332, amp=8)
    wet_band(p, [(-30, 300), (400, 280), (800, 320), (1230, 290)], 520, '#8ab868', 0.45, mix='#5fa85a', seed=334, amp=8)
    for row in range(5):  # crop rows
        y = 330 + row * 30
        p.ink(bend([(40, y), (480, y - 26 + row * 4)], 2, closed=False, seed=row), 3, '#3f6a2a', 0.55, 0.5)
    # the river from the fields to the bay
    river = bend([(560, 240), (600, 320), (560, 400), (660, 470), (760, 520)], 6, step=10, seed=3, closed=False)
    rm = p.stroke_mask(river, 18, 70)
    p.lift(rm, 0.85)
    p.wash(rm, '#6aa8d8', 0.7, wobble=3, edge=0.8, pool=0.6, mix='#3fb0a8')
    sea(p, 490, seed=333, color='#3fb0a8')
    rnd = random.Random(331)
    # green algae bloom where the river meets the bay
    for k in range(40):
        x, y = rnd.gauss(800, 110), rnd.gauss(545, 30)
        blob(p, x, y, rnd.uniform(6, 22), rnd.choice(['#7ab83a', '#a8c83a', '#5a9a2a']), 0.8, seed=k, line=False, lift=False)
    save(p, 'c2_runoff')
