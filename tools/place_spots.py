"""Place the spot watercolors (art/spots/*.jpg, painted by artsrc/spots.py) into the chapters.

Each entry: picture, chapter file, anchor, alt text, English caption, Spanish caption.
Anchor ('sec', id) puts the figure after the first paragraph of that section, ('after', text) after the
first paragraph that follows that exact text;
('before', text) puts it right before that exact text. Running it again changes nothing
(a picture already on its page is skipped).

    python3 tools/place_spots.py
"""
import os, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SPOTS = [
    # ---------------------------------------------------------------- Chapter 0
    ('c0_pairs', 'ch0', ('sec', 't1'),
     'Watercolor of lanterns on a string over a night plaza: seven teal lanterns pair up with one left over, five coral lanterns pair up with one left over, and the two leftovers meet in the middle as a new pair. Boards below read 7, 12 and 5.',
     'Two odd groups, two lonely lanterns, one new pair: 7 + 5 = 12.',
     'Dos grupos impares, dos faroles solos, una pareja nueva: 7 + 5 = 12.'),
    ('c0_floor', 'ch0', ('sec', 't2'),
     'Watercolor of an 8 by 8 checkerboard courtyard in blue and cream with the two opposite corner tiles smashed; both broken corners were blue. One coral rug lies across a blue and a cream tile, and rolled rugs wait on both sides.',
     'Every rug covers one dark tile and one light tile. Both smashed corners were dark.',
     'Cada alfombra cubre una baldosa oscura y una clara. Las dos esquinas rotas eran oscuras.'),
    ('c0_diagonal', 'ch0', ('sec', 't3'),
     'Watercolor of a courtyard of four square tiles, each with side 1. A gold square is drawn through the midpoints of the outer edges; its sides are the diagonals of the tiles, a knotted rope lies along one of them, and the gold square is labeled 2.',
     'The square on a tile’s diagonal is made of four half tiles: its area is 2.',
     'El cuadrado sobre la diagonal de una baldosa está hecho de cuatro medias baldosas: su área es 2.'),
    ('c0_crates', 'ch0', ('sec', 't4'),
     'Watercolor of three stacks of lantern crates at a market at dawn: nine crates holding 4 lanterns each, six crates holding 6, and four crates holding 9. Boards read 9 × 4, 6 × 6 and 4 × 9, and a sign reads 36.',
     'Thirty-six lanterns, packed three ways: crate sizes 4, 6 and 9 all divide 36.',
     'Treinta y seis faroles, empacados de tres maneras: los tamaños 4, 6 y 9 dividen a 36.'),
    ('c0_trios', 'ch0', ('sec', 'mod3'),
     'Watercolor of three shelves of glowing glass flasks at night, each flask holding three red O chips. Every shelf has four full flasks. The shelf labeled 12 has nothing left over, the shelf labeled 13 has one loose O chip, and the shelf labeled 14 has two.',
     'Packing in threes misses in two ways: one extra atom or two.',
     'Al empacar de tres en tres se falla de dos maneras: sobra un átomo o sobran dos.'),
    # ---------------------------------------------------------------- Chapter 1
    ('c1_molecules', 'ch1', ('sec', 'explore'),
     'Watercolor of three water molecules over a rainy harbor, each a red O chip weighing 5 between two pink H chips. The hydrogens weigh 2, then 4, then 6, and the boards below read 9, 13 and 17.',
     'Each hydrogen 2 heavier, each molecule 4 heavier: 9, 13, 17, …',
     'Cada hidrógeno pesa 2 más, cada molécula pesa 4 más: 9, 13, 17, …'),
    ('c1_vault', 'ch1', ('sec', 'vault'),
     'Watercolor of a stone vault with a round brass door and two shelves holding seven paper scrolls labeled V1 to V7, each sealed with red wax.',
     'Seven prophecies, sealed until a later chapter opens them.',
     'Siete profecías, selladas hasta que un capítulo posterior las abra.'),
    ('c1_division', 'ch1', ('before', '<div class="box thm"><h3>Theorem 1.1 (the division algorithm)</h3>'),
     'Watercolor of 23 copper flasks on a wet dock: five crates holding 4 flasks each and 3 flasks standing loose. A board reads 23 = 5 · 4 + 3.',
     'Divide 23 by 4: five full crates and a remainder of 3.',
     'Divide 23 entre 4: cinco cajas llenas y un residuo de 3.'),
    ('c1_weighin', 'ch1', ('sec', 'arena'),
     'Watercolor of a market scale under papel picado. A water molecule sits on the pan, hydrogens weighing 8 and oxygen 5, and the dial reads 21.',
     '21 is real water: 8 + 5 + 8.',
     '21 es agua de verdad: 8 + 5 + 8.'),
    ('c1_codex', 'ch1', ('sec', 'culture'),
     'Watercolor of a folded screenfold book, in the style of the Maya codices, on a green background. Its four pages carry bar-and-dot numerals from 1 to 13, where a dot is 1 and a bar is 5.',
     'Bar-and-dot numerals 1 to 13: a dot is 1, a bar is 5.',
     'Numerales de barras y puntos del 1 al 13: un punto vale 1, una barra vale 5.'),
    # ---------------------------------------------------------------- Chapter 2
    ('c2_ammonia', 'ch2', ('sec', 'explore'),
     'Watercolor of three ammonia molecules over a yellow, steamy bay: a blue N chip weighing 7 with three pink H chips. The hydrogens weigh 2, then 4, then 6, and the boards below read 13, 19 and 25.',
     'Three hydrogens, each 2 heavier: the ammonia Book grows by 6.',
     'Tres hidrógenos, cada uno 2 más pesado: el Libro del amoníaco crece de 6 en 6.'),
    ('c2_ferries', 'ch2', ('before', '<div class="box thm"><h3>Theorem 2.1 (common multiples)</h3>'),
     'Watercolor of a harbor calendar with days 1 to 24 over the sea. Teal flags fly on days 4, 8, 12, 16, 20 and 24; coral flags on 6, 12, 18 and 24. Days 12 and 24 carry both flags and are gold. A teal ferry with sail 4 and a coral ferry with sail 6 wait below.',
     'Ferry 4 and ferry 6 dock together every 12 days.',
     'El ferry 4 y el ferry 6 atracan juntos cada 12 días.'),
    ('c2_never', 'ch2', ('before', '<div class="box thm"><h3>Water meets ammonia</h3>'),
     'Watercolor of two rows of stepping stones in a teal bay. Teal stones are numbered 1, 5, 9, 13, 17, 21, 25 and coral stones 2, 8, 14, 20, 26. No number is in both rows. A board reads gcd(4, 6) = 2.',
     'Odd stones and even stones never meet: 2 does not divide 1 − 2.',
     'Las piedras impares y las pares nunca coinciden: 2 no divide a 1 − 2.'),
    ('c2_runoff', 'ch2', ('before', '<p><b>Ammonia feeds the world.</b>'),
     'Watercolor of rain over green farm fields. A river runs down from the fields into a teal bay, and green algae blooms where the river meets the sea.',
     'Rain carries extra fertilizer downstream, where it feeds algae.',
     'La lluvia arrastra el fertilizante sobrante río abajo, donde alimenta a las algas.'),
    # ---------------------------------------------------------------- Chapter 3
    ('c3_balance', 'ch3', ('before', '<aside class="box tool">\n<h3>Proof toolkit: two ways to say "can\'t"</h3>'),
     'Watercolor of a level two-pan balance on a beach at night. The left pan holds two red O weights marked 5; the right pan holds one blue N weight marked 7 and a gold bead marked 3. Boards read 5 + 5 and 7 + 3.',
     'A bead of 3, balanced: 2 · 5 − 1 · 7 = 3.',
     'Una cuenta de 3, equilibrada: 2 · 5 − 1 · 7 = 3.'),
    ('c3_rods', 'ch3', ('sec', 'theory'),
     'Watercolor of three measuring rods. The rod of 18 is made of three gold segments of 6, the rod of 12 of two segments of 6, and the rod of 6 is a single segment.',
     'A rod of 6 measures both 18 and 12, and no longer rod does.',
     'Una vara de 6 mide a 18 y a 12, y ninguna vara más larga lo hace.'),
    ('c3_quilt', 'ch3', ('before', '<div class="box thm"><h3>Euclid\'s algorithm</h3>'),
     'Watercolor of a 21 by 8 rectangle of tiles cut into squares: two red squares of side 8, an orange 5, a yellow 3, a teal 2 and two blue squares of side 1. A board reads gcd(21, 8) = 1.',
     'Cut off the biggest square you can, again and again. The last square is the gcd.',
     'Corta el cuadrado más grande que quepa, una y otra vez. El último cuadrado es el mcd.'),
    ('c3_scrolls', 'ch3', ('sec', 'culture'),
     'Watercolor of a desk by lamplight with a Greek scroll on two wooden rods, bamboo slips tied with cord, red and black counting rods, and a long palm-leaf manuscript.',
     'One algorithm, written on scrolls, bamboo and palm leaves.',
     'Un algoritmo, escrito en rollos, bambú y hojas de palma.'),
    # ---------------------------------------------------------------- Chapter 4
    ('c4_tollboard', 'ch4', ('before', '<aside class="box tool">\n<h3>Proof toolkit: organise by leftovers</h3>'),
     'Watercolor of a wooden toll board over a reedy delta with plaques 1 to 24. Dark plaques mark the tolls that fives and sevens cannot pay: 1, 2, 3, 4, 6, 8, 9, 11, 13, 16, 18 and 23. All other plaques are gold. A gold coin 5 and a blue coin 7 hang beside it.',
     'Twelve tolls can’t be paid with fives and sevens. The last one is 23.',
     'Doce peajes no se pueden pagar con cincos y sietes. El último es 23.'),
    ('c4_hundred', 'ch4', ('before', '</div>\n<div>\n<h3>Try it: solve and see the line</h3>'),
     'Watercolor of three tables of coin stacks, each worth 100. The first has 20 gold fives, the second 13 fives and 5 blue sevens, the third 6 fives and 10 sevens. Boards read 20 · 5, 13 · 5 + 5 · 7 and 6 · 5 + 10 · 7.',
     'Three ways to pay 100 without change, and no more.',
     'Tres maneras de pagar 100 sin cambio, y ninguna más.'),
    ('c4_methane', 'ch4', ('before', '<div class="box lab" style="margin-top:16px"><h3>Lab note: balancing reactions</h3>'),
     'Watercolor of atom chips showing methane burning: one CH4 (a green C with four pink H) plus two O2 pairs, an arrow, then one CO2 and two H2O. Both sides have 1 C, 4 H and 4 O.',
     'CH₄ + 2 O₂ → CO₂ + 2 H₂O: every atom is counted on both sides.',
     'CH₄ + 2 O₂ → CO₂ + 2 H₂O: cada átomo se cuenta en ambos lados.'),
    ('c4_mirror', 'ch4', ('before', '<div class="box thm"><h3>Theorem 4.3 (the mirror)</h3>'),
     'Watercolor of two strings of lanterns over a night sea. The top string is numbered 0 to 11 and the bottom string 23 down to 12, so each column holds t and 23 − t. In every column exactly one lantern is lit: lit are 0, 5, 7, 10, 12, 14, 15, 17, 19, 20, 21 and 22.',
     'In every column, exactly one of t and 23 − t is payable.',
     'En cada columna, exactamente uno de t y 23 − t se puede pagar.'),
    # ---------------------------------------------------------------- Chapter 5
    ('c5_euclid', 'ch5', ('before', '<div class="box thm"><h3>Theorem 5.2 (Euclid: the peaks never run out)</h3>'),
     'Watercolor of six violet peaks with red pennants 2, 3, 5, 7, 11 and 13, and beyond them two taller blue peaks with gold pennants 59 and 509. A board reads 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509.',
     'Multiply the known peaks, add 1, and new primes appear.',
     'Multiplica los picos conocidos, suma 1, y aparecen primos nuevos.'),
    ('c5_sqrt', 'ch5', ('before', '<div class="box thm"><h3>Proposition 5.3 (why the sieve can stop early)</h3>'),
     'Watercolor of stones climbing a violet hillside, numbered with the primes 2, 3, 5, 7, 11, 13, 17 and 19; stone 19 is gold. A red rope near the top marks √437. A board reads 437 = 19 · 23.',
     'To test 437, climb only to √437 ≈ 20.9. Stone 19 splits it.',
     'Para probar 437, sube solo hasta √437 ≈ 20.9. La piedra 19 lo parte.'),
    ('c5_trees', 'ch5', ('before', '<div class="box thm"><h3>Theorem 5.5 (Fundamental Theorem of Arithmetic)</h3>'),
     'Watercolor of two factor trees of stones for 360. The left one splits 360 into 8 and 45, the right one into 10 and 36. Both end in the same six gold stones: 2, 2, 2, 3, 3 and 5.',
     'Split 360 any way you like: the same six primes come out.',
     'Parte 360 como quieras: salen los mismos seis primos.'),
    ('c5_market', 'ch5', ('after', '<h3>Where the Market cheats</h3>'),
     'Watercolor of a market stall with a striped awning. A stone labeled 441 sits above two baskets: one holds gold stones 9 and 49, the other gold stones 21 and 21.',
     'In the Hilbert Market, 441 breaks two ways: 9 · 49 and 21 · 21.',
     'En el Mercado de Hilbert, 441 se rompe de dos maneras: 9 · 49 y 21 · 21.'),
    ('c5_perfect', 'ch5', ('before', '<h3>Perfect numbers</h3>'),
     'Watercolor of a level balance. The left pan holds one gold stone 28; the right pan holds grey stones 1, 2, 4, 7 and 14. A board reads 1 + 2 + 4 + 7 + 14.',
     '28 balances its proper divisors: it is perfect.',
     '28 equilibra a sus divisores propios: es perfecto.'),
    # ---------------------------------------------------------------- Chapter 6
    ('c6_wrap', 'ch6', ('sec', 'explore'),
     'Watercolor of a 12-mark clock. A coral ribbon with 25 hop dots winds twice around the center and ends at mark 1, which is gold. A board reads 25 = 2 · 12 + 1.',
     '25 hops: twice around the 12-clock, then 1 more.',
     '25 saltos: dos vueltas al reloj de 12, y 1 más.'),
    ('c6_steps', 'ch6', ('before', '<div class="box thm"><h3>Theorem 6.5 (who can be undone)</h3>'),
     'Watercolor of two 12-mark clocks. On the left, hops of 5 draw a twelve-pointed star through every mark, all gold. On the right, hops of 3 draw a square through 0, 3, 6 and 9 only.',
     'Hops of 5 reach every mark (gcd 1). Hops of 3 never reach 1 (gcd 3).',
     'Saltos de 5 llegan a todas las marcas (mcd 1). Saltos de 3 nunca llegan a 1 (mcd 3).'),
    ('c6_nines', 'ch6', ('before', '<div class="box thm"><h3>Corollary 6.3 (casting out nines and elevens)</h3>'),
     'Watercolor of an open ledger. The left page shows 1234 times 5678 equals 7006652, handwritten. The right page shows the nines cross in red with 1 and 8 on the sides and 8 above and below.',
     'Casting out nines: 1 × 8 = 8 on the 9-clock, and the answer lands on 8 too.',
     'La prueba del nueve: 1 × 8 = 8 en el reloj de 9, y el resultado también cae en 8.'),
    ('c6_isbn', 'ch6', ('before', '<h3>ISBN-10: the 11-clock</h3>'),
     'Watercolor of a stack of four colored books with the label 0-306-40615-2, next to an 11-mark clock whose hand points to the gold mark 0. A board reads 132 = 12 · 11.',
     'A valid ISBN-10 lands on 0 on the 11-clock.',
     'Un ISBN-10 válido cae en 0 en el reloj de 11.'),
    ('c6_lock', 'ch6', ('sec', 'arena'),
     'Watercolor of a stone gate by the sea with a 12-mark dial. Marks 2, 5, 8 and 11 are gold keyholes. A banner reads 4x ≡ 8 (mod 12).',
     'The lock 4x ≡ 8 (mod 12) has four keyholes: 2, 5, 8 and 11.',
     'La cerradura 4x ≡ 8 (mód 12) tiene cuatro ojos: 2, 5, 8 y 11.'),
    # ---------------------------------------------------------------- Chapter 7
    ('c7_tower', 'ch7', ('sec', 'explore'),
     'Watercolor of a stepped stone tower by the sea with two dials. The 3-dial points to 2 and the 5-dial points to 3. The sign on top reads 8.',
     'Day 8 on the tower: 2 on the 3-dial, 3 on the 5-dial.',
     'Día 8 en la torre: 2 en el cuadrante de 3, 3 en el de 5.'),
    ('c7_grid', 'ch7', ('before', '<div class="box thm"><h3>Theorem 7.2 (Chinese Remainder Theorem)</h3>'),
     'Watercolor of a wall of 3 rows and 5 columns of gold tiles, rows labeled 0 to 2 (day mod 3) and columns 0 to 4 (day mod 5). Every tile holds one day from 0 to 14. Top row: 0, 6, 12, 3, 9. Middle row: 10, 1, 7, 13, 4. Bottom row: 5, 11, 2, 8, 14.',
     'Dials 3 and 5: every pair of marks happens exactly once in 15 days.',
     'Cuadrantes 3 y 5: cada par de marcas ocurre exactamente una vez en 15 días.'),
    ('c7_half', 'ch7', ('sec', 'whatif'),
     'Watercolor of a wall of 4 rows and 6 columns, rows labeled day mod 4 and columns day mod 6. Only 12 of the 24 tiles are gold, holding days 0 to 11 in a checkerboard pattern; the other 12 stay grey.',
     'Dials 4 and 6 share a 2: half the cells never fill.',
     'Los cuadrantes 4 y 6 comparten un 2: la mitad de las casillas nunca se llena.'),
    ('c7_round', 'ch7', ('sec', 'round'),
     'Watercolor of two meshing gear wheels, one labeled 260 with 52 teeth and a bigger one labeled 365 with 73 teeth. A board reads 18980 = 73 · 260 = 52 · 365.',
     'The Calendar Round: 18980 days until both wheels line up again.',
     'La Rueda Calendárica: 18980 días hasta que ambas ruedas vuelven a alinearse.'),
    ('c7_sunzi', 'ch7', ('before', '<p><b>China, 3rd to 5th century.</b>'),
     'Watercolor of three counting trays with 23 blue counters each. Counted by 3: seven groups and 2 left over in coral. By 5: four groups and 3 left over. By 7: three groups and 2 left over.',
     'Master Sun’s riddle: 23 leaves 2, 3 and 2.',
     'El acertijo del maestro Sun: 23 deja 2, 3 y 2.'),
    # ---------------------------------------------------------------- Chapter 8
    ('c8_pigeons', 'ch8', ('before', '<div class="box thm"><h3>Lemma 8.1 (every lamp comes home)</h3>'),
     'Watercolor of a dovecote with a red roof and seven round holes numbered 0 to 6. Eight doves have come home: one in each hole, and two in hole 3.',
     'Eight doves, seven holes: some hole holds two.',
     'Ocho palomas, siete agujeros: algún agujero tiene dos.'),
    ('c8_stairs', 'ch8', ('sec', 'fast'),
     'Watercolor of five stone steps rising at night toward a lantern, labeled 3 to the 1, 2, 4, 8 and 16, with values 3, 9, 13, 16 and 1 mod 17. The top step is gold.',
     'Square, square, square, square: 3¹⁶ ≡ 1 (mod 17) in four steps.',
     'Al cuadrado, cuatro veces: 3¹⁶ ≡ 1 (mód 17) en cuatro pasos.'),
    ('c8_liar', 'ch8', ('sec', 'arena'),
     'Watercolor of a sailboat at night with 341 on its sail. Two signals read 2 to the 340 ≡ 1, with a green light, and 3 to the 340 ≡ 56, with a red light. A board reads 341 = 11 · 31.',
     'Base 2 is fooled by 341. Base 3 catches it.',
     'La base 2 se deja engañar por 341. La base 3 lo atrapa.'),
    ('c8_necklaces', 'ch8', ('before', '<h3>Proof by necklaces</h3>'),
     'Watercolor of eight strings of three beads, red and blue. Two are all red or all blue. The other six sit in two golden groups of three, each group being one necklace turned three ways. A board reads 2³ − 2 = 2 · 3.',
     'Eight strings, two single-colored, six that make two necklaces: 3 divides 2³ − 2.',
     'Ocho hilos, dos de un solo color, seis que forman dos collares: 3 divide a 2³ − 2.'),
    ('c8_letter', 'ch8', ('before', '<p><b>Toulouse, 1640.</b>'),
     'Watercolor of a desk at night: a handwritten letter dated 1640, an inkpot with a quill, and a lit candle.',
     'Fermat stated his theorem in a letter, in 1640.',
     'Fermat enunció su teorema en una carta, en 1640.'),
]


def figure(name, alt, en, es):
    return ('<figure class="spot"><img src="art/spots/%s.jpg" width="1200" height="600" loading="lazy" alt="%s">'
            '<figcaption><span lang="en">%s</span> <span lang="es" class="es-cap">%s</span></figcaption></figure>\n'
            % (name, html.escape(alt, quote=True), html.escape(en, quote=False), html.escape(es, quote=False)))


def place():
    pages = {}
    for name, ch, (kind, key), alt, en, es in SPOTS:
        path = os.path.join(ROOT, ch + '.html')
        s = pages.get(path) or open(path, encoding='utf-8').read()
        if 'art/spots/%s.jpg' % name in s:
            pages[path] = s
            continue
        if kind in ('sec', 'after'):
            i = s.find('id="%s"' % key) if kind == 'sec' else s.find(key)
            assert i >= 0 and (kind == 'sec' or s.count(key) == 1), (name, key)
            j = s.index('</p>', i) + len('</p>')
            if s[j:j + 1] == '\n':
                j += 1
        else:
            assert s.count(key) == 1, (name, key, s.count(key))
            j = s.index(key)
        s = s[:j] + figure(name, alt, en, es) + s[j:]
        pages[path] = s
    for path, s in pages.items():
        open(path, 'w', encoding='utf-8').write(s)
    print('placed', len(SPOTS), 'spots on', len(pages), 'pages')


if __name__ == '__main__':
    place()
