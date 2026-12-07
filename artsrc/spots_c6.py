"""Chapter 6 spots: Clockwork Harbor."""
from spotkit import *

assert 1234 * 5678 == 7006652
ISBN = '0306406152'
assert sum((10 - i) * int(d) for i, d in enumerate(ISBN)) % 11 == 0


@spot
def c6_wrap():
    """25 on the 12-clock: a ribbon of 25 hops winds twice around and stops on mark 1 (25 = 2 · 12 + 1)."""
    p = Painting(W, H, seed=701)
    sky(p, ['#f7c08a', '#d0a0c0', '#6a8ac8'], seed=701, strength=0.45)
    cx, cy, R = 420, 300, 250
    pos = clock_face(p, cx, cy, R, 12, seed=1, lit={1}, size=24, mark_r=24, ring=0.84)
    # the ribbon: angle 0 → 25/12 of a turn, radius growing slowly inward to outward
    pts = []
    for t in np.linspace(0, 25 / 12, 160):
        a = 2 * math.pi * t
        r = R * (0.28 + 0.2 * t / (25 / 12))
        pts.append((cx + r * math.sin(a), cy - r * math.cos(a)))
    brush(p, pts, 7, 7, CORAL, 0.85, amp=0.8, seed=5)
    # hop dots: 25 of them along the ribbon
    for k in range(1, 26):
        t = k / 12
        a = 2 * math.pi * t
        r = R * (0.28 + 0.2 * t / (25 / 12))
        blob(p, cx + r * math.sin(a), cy - r * math.cos(a), 5, '#8a1a1a', 0.95, seed=k, lift=False, line=False)
    brush(p, [pts[-1], to_edge(pts[-1], pos[1], 0, 24)[1]], 4, 2, CORAL, 0.8, seed=6)   # stops at the badge edge
    plank(p, 760, 250, 1140, 330, '25 = 2 · 12 + 1', 40, seed=7)
    save(p, 'c6_wrap')


@spot
def c6_steps():
    """Hopping by 5 on the 12-clock visits all 12 marks (a star); hopping by 3 visits only 0, 3, 6, 9 (a square)."""
    p = Painting(W, H, seed=711)
    sky(p, ['#6a8ac8', '#3fb0a8', '#bfe1f0'], seed=711, strength=0.45)
    for k, (cx, step) in enumerate([(310, 5), (890, 3)]):
        R = 220
        visited = sorted({(step * i) % 12 for i in range(12)})
        pos = clock_face(p, cx, 270, R, 12, seed=10 * k, marks=False, ring=0.84)
        path = [(step * i) % 12 for i in range(len(visited) + 1)]
        for i in range(len(path) - 1):
            a, b = to_edge(pos[path[i]], pos[path[i + 1]], 19)
            brush(p, [a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), b], 4, 4, CORAL, 0.7, amp=0.8, seed=100 * k + i)
        # numbers last, on top of the hops (Andrés, Dec 2026: lines never cover a label)
        clock_marks(p, pos, set(visited), seed=10 * k, size=20, mark_r=19)
        plank(p, cx - 60, 510, cx + 60, 570, '+%d' % step, 40, seed=50 + k)
    save(p, 'c6_steps')


@spot
def c6_isbn():
    """ISBN-10 on the 11-clock: 0-306-40615-2 weighs 10·0 + 9·3 + … + 1·2 = 132 = 12 · 11, so it lands on 0."""
    p = Painting(W, H, seed=721)
    sky(p, ['#d0c0e8', '#bfe1f0', '#f7e0b0'], seed=721, strength=0.4)
    # a stack of books, the top one with the code on a paper label
    cols = ['#3a6fd0', CORAL, TEAL, GOLD]
    for k, col in enumerate(cols):
        y = 470 - k * 62
        rect(p, 80 + k * 6, y, 620 - k * 10, y + 58, col, 0.85, seed=k)
        p.ink([(110 + k * 6, y + 10), (110 + k * 6, y + 48)], 2, PAPER, 0.7, 0.3)
    banner(p, 120, 200, 600, 280, seed=9, amount=0.95)
    txt(p, 360, 240, '0-306-40615-2', 42)
    pos = clock_face(p, 900, 300, 210, 11, seed=20, lit={0}, size=22, mark_r=22, ring=0.82)
    brush(p, [(900, 300), (900, 180)], 9, 3, '#c0392b', 0.95, seed=30)
    blob(p, 900, 300, 12, '#c0392b', 0.95, seed=31)
    plank(p, 760, 530, 1040, 585, '132 = 12 · 11', 32, seed=40)
    save(p, 'c6_isbn')


@spot
def c6_nines():
    """Casting out nines: a ledger checks 1234 × 5678 = 7006652 with the nines cross 1, 8, 8, 8 (1 × 8 = 8 matches 8)."""
    p = Painting(W, H, seed=731)
    sky(p, ['#a8703a', '#c8944a', '#8a5a3a'], seed=731, strength=0.5, lights=2)
    # open ledger
    for k, (a, b) in enumerate([(120, 590), (610, 1080)]):
        rect(p, a, 70, b, 540, '#f6ecd2', 0.45, seed=k, mix='#e8d2a0')
        for y in range(120, 520, 40):
            p.ink([(a + 20, y), (b - 20, y)], 1, '#8aa0c8', 0.4, 0.3)
    p.ink(bend([(600, 70), (600, 540)], 1, closed=False), 2, BROWN, 0.6, 0.3)
    for k, (s, y) in enumerate([('1234', 170), ('× 5678', 230), ('7006652', 330)]):
        txt(p, 470 - len(s) * 0, y, s, 50, '#2a3a6a', MK)
    p.ink(bend([(220, 275), (560, 275)], 1, closed=False, seed=4), 3, '#2a3a6a', 0.85, 0.4)
    # the nines cross
    cx, cy, L = 845, 300, 120
    p.ink(bend([(cx - L, cy - L), (cx + L, cy + L)], 1.5, closed=False, seed=5), 4, '#c0392b', 0.9, 0.4)
    p.ink(bend([(cx + L, cy - L), (cx - L, cy + L)], 1.5, closed=False, seed=6), 4, '#c0392b', 0.9, 0.4)
    for s, (x, y) in [('1', (cx - 75, cy)), ('8', (cx + 75, cy)), ('8', (cx, cy - 75)), ('8', (cx, cy + 75))]:
        txt(p, x, y, s, 56, '#2a3a6a', MK)
    save(p, 'c6_nines')


@spot
def c6_lock():
    """The Clockmaker's Lock 4x ≡ 8 (mod 12): the gate has four keyholes, at 2, 5, 8 and 11."""
    p = Painting(W, H, seed=741)
    sky(p, ['#f7c08a', '#d0a0c0', '#6a8ac8'], seed=741, strength=0.45)
    sea(p, 470, seed=742)
    sols = {x for x in range(12) if (4 * x - 8) % 12 == 0}
    assert sols == {2, 5, 8, 11}
    # stone gate
    rect(p, 330, 40, 870, 520, '#9a9aa8', 0.7, seed=1, mix='#7a7a88', gran=0.5)
    pos = clock_face(p, 600, 250, 190, 12, color='#e8e0d0', rim='#6a6a78', seed=2, lit=sols, size=22, mark_r=22, ring=0.8)
    banner(p, 430, 455, 770, 515, seed=5, amount=0.9)
    txt(p, 600, 486, '4x ≡ 8 (mod 12)', 36)
    for x in (300, 900):
        brush(p, [(x, 520), (x, 140)], 30, 26, '#7a7a88', 0.9, seed=x)
    save(p, 'c6_lock')
