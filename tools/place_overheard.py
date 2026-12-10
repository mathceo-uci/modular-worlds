"""Adds an "Overheard on the island" line to each chapter's field guide, linking to a
Creature Court case (games.html#court-<id>). Idempotent: rerun after editing the table.
    python3 tools/place_overheard.py
"""
import re
from pathlib import Path

CASES = {  # chapter: (case id, EN line, ES line)
    0: ('odd', 'Lumi: “Odd + odd is odd.” Nox: “Odd × odd is odd.”', 'Lumi: «Impar + impar es impar». Nox: «Impar × impar es impar».'),
    1: ('book', 'Plic: “Two Book numbers add up to a Book number.” Ploc: “No, they multiply to one.”', 'Plic: «Dos números del Libro suman un número del Libro». Ploc: «No, se multiplican en uno».'),
    2: ('lcm', 'Espira: “4 | c and 6 | c, so 24 | c.” Concha: “Only lcm(4, 6) = 12 has to divide c.”', 'Espira: «4 | c y 6 | c, así que 24 | c». Concha: «Solo mcm(4, 6) = 12 tiene que dividir a c».'),
    3: ('bezout', 'Chispa: “5x + 7y = 1 has exactly one solution.” Brasa: “And 6x + 9y = 1 has one too.”', 'Chispa: «5x + 7y = 1 tiene exactamente una solución». Brasa: «Y 6x + 9y = 1 también tiene una».'),
    4: ('habitat', 'Chispa: “5s and 7s make every amount.” Pinza: “23 can never be made.”', 'Chispa: «Con 5 y 7 se forma toda cantidad». Pinza: «23 nunca se puede formar».'),
    5: ('euclid', 'Roca: “If a divides bc, then a divides b or c.” Guijarro: “Only when a is prime.”', 'Roca: «Si a divide a bc, entonces a divide a b o a c». Guijarro: «Solo cuando a es primo».'),
    6: ('cancel', 'Tic: “4 · 3 ≡ 4 · 0 (mod 12), so cancel: 3 ≡ 0.” Tac: “You can never cancel on a clock.”', 'Tic: «4 · 3 ≡ 4 · 0 (mód 12), así que cancela: 3 ≡ 0». Tac: «En un reloj nunca se cancela».'),
    7: ('sync', 'Trece: “Any two dials show every pair of readings eventually.” Diecisiete: “Only some pairs.”', 'Trece: «Dos diales muestran tarde o temprano todo par de lecturas». Diecisiete: «Solo algunos pares».'),
    9: ('tide', 'Perla: “On the 33-clock, any tide e that shares no factor with 33 can be undone.” Ola: “Only when e shares no factor with 20.”', 'Perla: «En el reloj de 33, toda marea e que no comparta factores con 33 se puede deshacer». Ola: «Solo cuando e no comparte factores con 20».'),
    8: ('fermat', 'Mecha: “2³⁴⁰ ≡ 1 (mod 341), so 341 is prime.” Pavesa: “Fermat never said that.”', 'Mecha: «2³⁴⁰ ≡ 1 (mód 341), así que 341 es primo». Pavesa: «Fermat nunca dijo eso».'),
}
for ch, (cid, en, es) in CASES.items():
    p = Path(f'ch{ch}.html')
    s = p.read_text()
    s = re.sub(r'\s*<!-- court:overheard -->.*?<!-- /court:overheard -->\s*(?=</aside>)', '\n', s, flags=re.S)
    box = (f'\n<!-- court:overheard --><div class="overheard"><p><b>Overheard on the island.</b> {en} '
           f'Who is right? <a href="games.html#court-{cid}">Settle it in the Creature Court →</a></p>'
           f'<p lang="es"><b>Se oyó en la isla.</b> {es} ¿Quién tiene razón? '
           f'<a href="games.html#court-{cid}">Resuélvelo en el Tribunal de las Criaturas →</a></p></div><!-- /court:overheard -->')
    i = s.index('<aside class="fguide"')
    j = s.index('</aside>', i)
    s = s[:j].rstrip() + box + '\n' + s[j:]
    p.write_text(s)
    print('ch', ch, 'ok')
