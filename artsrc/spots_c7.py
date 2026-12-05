"""Chapter 7 spots: the Calendar Isles."""
from spotkit import *

assert 18980 == 73 * 260 == 52 * 365
assert all(23 % m == r for m, r in [(3, 2), (5, 3), (7, 2)])


def dial(p, cx, cy, R, m, hand, seed, color='#f2e2b8'):
    pos = clock_face(p, cx, cy, R, m, color=color, seed=seed, lit={hand}, size=int(R * 0.2), mark_r=R * 0.2, ring=0.72)
    a = 2 * math.pi * hand / m
    brush(p, [(cx, cy), (cx + R * 0.45 * math.sin(a), cy - R * 0.45 * math.cos(a))], 9, 3, '#c0392b', 0.95, seed=seed + 7)
    blob(p, cx, cy, 9, '#c0392b', 0.95, seed=seed + 8)
    return pos


@spot
def c7_tower():
    """The two-dial tower on day 8: the 3-dial points to 2 and the 5-dial to 3 (8 = 2·3 + 2 = 1·5 + 3)."""
    p = Painting(W, H, seed=801)
    sky(p, ['#f7c0d0', '#d0c0e8', '#f7e0b0'], seed=801, strength=0.42)
    sea(p, 500, seed=802)
    # stepped stone tower
    for k, (w, y0, y1) in enumerate([(700, 420, 520), (600, 120, 420), (360, 40, 120)]):
        rect(p, 600 - w / 2, y0, 600 + w / 2, y1, ['#c8a878', '#d9b27a', '#c8a878'][k], 0.7, seed=k, mix='#a8885a')
    dial(p, 440, 270, 120, 3, 8 % 3, seed=10)
    dial(p, 760, 270, 120, 5, 8 % 5, seed=20)
    banner(p, 540, 52, 660, 110, seed=30, amount=0.9)
    txt(p, 600, 82, 8, 44)
    save(p, 'c7_tower')


def wall(p, rows, cols, fill, x0, y0, s, seed):
    for r_ in range(rows):
        for c_ in range(cols):
            v = fill.get((r_, c_))
            rect(p, x0 + c_ * s + 3, y0 + r_ * s + 3, x0 + (c_ + 1) * s - 3, y0 + (r_ + 1) * s - 3,
                 GOLD if v is not None else '#b8b8c8', 0.8 if v is not None else 0.45, seed=seed + r_ * 10 + c_)
            if v is not None:
                txt(p, x0 + (c_ + 0.5) * s, y0 + (r_ + 0.5) * s + 1, v, int(s * 0.38), BROWN)
    for c_ in range(cols):
        txt(p, x0 + (c_ + 0.5) * s, y0 - 26, c_, 24, '#4a3a7a')
    for r_ in range(rows):
        txt(p, x0 - 26, y0 + (r_ + 0.5) * s, r_, 24, '#4a3a7a')


@spot
def c7_grid():
    """Dials 3 and 5: days 0–14 fill every cell of the 3 × 5 wall once (row = day mod 3, column = day mod 5)."""
    p = Painting(W, H, seed=811)
    sky(p, ['#f7c0d0', '#bfe1f0', '#f7e0b0'], seed=811, strength=0.42)
    fill = {(x % 3, x % 5): x for x in range(15)}
    s = 120
    wall(p, 3, 5, fill, (W - 5 * s) / 2, 120, s, 1)
    save(p, 'c7_grid')


@spot
def c7_half():
    """Dials 4 and 6 share a factor: days 0–11 fill only 12 of the 24 cells before the tower reads (0, 0) again."""
    p = Painting(W, H, seed=821)
    sky(p, ['#d0c0e8', '#f7c0d0', '#bfe1f0'], seed=821, strength=0.42)
    fill = {(x % 4, x % 6): x for x in range(12)}
    s = 100
    wall(p, 4, 6, fill, (W - 6 * s) / 2, 120, s, 1)
    save(p, 'c7_half')


@spot
def c7_round():
    """The Calendar Round: a 260-day wheel and a 365-day wheel come back together after 18980 days = 73 · 260 = 52 · 365."""
    p = Painting(W, H, seed=831)
    sky(p, ['#f7d58a', '#f0a868', '#d6457a'], seed=831, strength=0.42)

    def gear(cx, cy, R, teeth, col, seed):
        pts = []
        for k in range(teeth * 2):
            a = math.pi * k / teeth
            r = R if k % 2 == 0 else R * 0.93
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        m = p.poly_mask(pts)
        p.lift(m, 0.9)
        p.wash(m, col, 0.85, wobble=1.5, edge=0.85, pool=0.6, mix='#8a5a3a')
        p.wash(p.poly_mask(ring_pts(cx, cy, R * 0.72, 50, 0.02, seed)), '#f2e2b8', 0.5, wobble=2, edge=0.6)
        outline(p, ring_pts(cx, cy, R * 0.72, 50, 0.02, seed), 1.4, seed=seed)
        blob(p, cx, cy, 16, BROWN, 0.9, seed=seed + 3)
    gear(390, 265, 168, 52, '#e0a050', 1)
    gear(390 + 168 + 230, 265, 236, 73, '#d08a3a', 2)
    txt(p, 390, 205, 260, 56, BROWN)
    txt(p, 788, 190, 365, 64, BROWN)
    plank(p, 300, 520, 900, 585, '18980 = 73 · 260 = 52 · 365', 34, seed=9)
    save(p, 'c7_round')


@spot
def c7_sunzi():
    """Master Sun's riddle: 23 things counted by threes leave 2, by fives leave 3, by sevens leave 2."""
    p = Painting(W, H, seed=841)
    sky(p, ['#a8703a', '#c8944a', '#8a5a3a'], seed=841, strength=0.5, lights=1)
    for k, (m, r) in enumerate([(3, 2), (5, 3), (7, 2)]):
        y0 = 40 + k * 185
        rect(p, 40, y0, 1160, y0 + 165, '#f2e2b8', 0.4, seed=k, mix='#e8d2a0')
        plank(p, 60, y0 + 50, 160, y0 + 115, m, 44, seed=10 + k)
        groups, left = divmod(23, m)
        x = 200
        for g in range(groups):
            cols = 2 if m > 3 else 1
            for j in range(m):
                if m == 3:
                    bx, by = x + 12, y0 + 40 + j * 42
                else:
                    c_, r_ = divmod(j, (m + 1) // 2)
                    bx, by = x + c_ * 34, y0 + 40 + r_ * (90 / max(1, (m + 1) // 2 - 1))
                blob(p, bx, by, 14, '#4a5ab0', 0.9, seed=k * 100 + g * 10 + j, w=1)
            x += 60 if m == 3 else 92
        for j in range(left):
            blob(p, x + 50 + j * 46, y0 + 82, 18, CORAL, 0.95, seed=k * 100 + 90 + j, w=1.2)
    save(p, 'c7_sunzi')
