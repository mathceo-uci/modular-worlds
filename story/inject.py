# -*- coding: utf-8 -*-
"""Insert the story slots from content.py into ch0.html ... ch8.html.

Idempotent: every inserted block sits between <!-- story:NAME --> and <!-- /story:NAME -->
markers, and old blocks are removed before new ones go in. Run from the repo root:
    python3 story/inject.py
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from content import CH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def wrap(name, html):
    return f'<!-- story:{name} -->\n{html}\n<!-- /story:{name} -->'


def strip(t):
    t = re.sub(r'<!-- story:nav -->.*?<!-- /story:nav -->', '', t, flags=re.S)
    return re.sub(r'\n<!-- story:(\w+) -->.*?<!-- /story:\1 -->', '', t, flags=re.S)


def qlist(qs, es=False, label='Answer'):
    items = []
    for q in qs:
        qq, aa = (q[2], q[3]) if es else (q[0], q[1])
        items.append(f'<li>{qq}<details><summary>{label}</summary>{aa}</details></li>')
    return '<ol>' + ''.join(items) + '</ol>'


def recap(c):
    en, es = c['recap']
    return f'<p class="recap">{en}<br><span lang="es">{es}</span></p>'


def vlen(path):
    import subprocess
    try:
        return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                          capture_output=True, text=True).stdout))
    except Exception:
        return None


def log_video(n, L, lang):
    """the narrated ship's-log video (video/log<n>-<lang>.mp4, made by mwlog.py in the video engine), if it exists"""
    src = f'video/log{n}-{lang}.mp4'
    d = vlen(os.path.join(ROOT, src))
    if d is None: return ''
    if lang == 'en':
        lab = (f"Ship's log, Chapter {n}, read by {L['by']}. Narrated over the chapter's watercolors; "
               f"captions are on screen and the full text is right below.")
        cap = f"▶ Watch the ship's log ({d} s, read by {L['by']}, captions on screen). Spanish version in the box below."
    else:
        lab = (f"Bitácora del barco, Capítulo {n}, narrada por {L['by']}. Narración sobre las acuarelas del capítulo; "
               f"subtítulos en pantalla y el texto completo aquí abajo.")
        cap = f"▶ Mira la bitácora ({d} s, narra {L['by']}, subtítulos en pantalla)."
    return (f'<figure class="epvideo logvideo"><video controls preload="none" playsinline poster="video/log{n}-{lang}.jpg" '
            f'aria-label="{lab}"><source src="{src}" type="video/mp4"></video><figcaption>{cap}</figcaption></figure>')


def story_section(n, c):
    L, G = c['log'], c['guide']
    en = ''.join(f'<p>{p}</p>' for p in L['en'])
    es = ''.join(f'<p>{p}</p>' for p in L['es'])
    log = (f'<div class="shiplog">\n<h2 id="shiplog-h">Ship\'s log <span class="path story">Story</span></h2>\n'
           f'<p class="logby">{L["by"]} · {L["where"]}</p>\n{log_video(n, L, "en")}\n{en}\n'
           f'<details class="es" lang="es"><summary>En español: Bitácora del barco</summary>'
           f'<p class="logby">{L["by"]} · {L["es_where"]}</p>{log_video(n, L, "es")}{es}</details>\n</div>')
    guide = (f'<aside class="fguide" aria-labelledby="fg-h">\n'
             f'<h3 id="fg-h">Field guide: {G["name"]} <span class="small">({G["latin"]})</span></h3>\n'
             f'<img src="{G["img"]}" width="1200" height="800" loading="lazy" alt="{G["alt"]}">\n'
             f'<p>{G["en"]}</p>\n{qlist(G["qs"])}\n'
             f'<details class="es" lang="es"><summary>En español: Guía de campo</summary>'
             f'<h4>Guía de campo: {G["es_name"]} <span class="small">({G["es_latin"]})</span></h4>'
             f'<p>{G["es"]}</p>{qlist(G["qs"], True, "Respuesta")}</details>\n</aside>')
    return (f'<section class="band story" id="shiplog" aria-labelledby="shiplog-h"><div class="wrap two">\n'
            f'{log}\n{guide}\n</div></section>')


def prob_video(n, lang):
    """the short narrated story-problem video (video/prob<n>-<lang>.mp4, made by mwprob.py in the video engine), if it exists.
    It sets up the problem and reads the questions; it never gives the answers."""
    src = f'video/prob{n}-{lang}.mp4'
    d = vlen(os.path.join(ROOT, src))
    if d is None: return ''
    if lang == 'en':
        lab = (f"Story problem video, Chapter {n}: the setup is read aloud while the givens appear on a board, then the questions. "
               f"No answers are given. Captions are on screen and the full text is right below.")
        cap = f"▶ Watch the problem ({d} s, captions on screen, no answers). Spanish version in the box below."
    else:
        lab = (f"Video del problema de la historia, Capítulo {n}: se lee el planteamiento mientras los datos aparecen en un tablero, "
               f"y luego las preguntas. No da las respuestas. Subtítulos en pantalla y el texto completo aquí abajo.")
        cap = f"▶ Mira el problema ({d} s, subtítulos en pantalla, sin respuestas)."
    return (f'<figure class="epvideo probvideo"><video controls preload="none" playsinline poster="video/prob{n}-{lang}.jpg" '
            f'aria-label="{lab}"><source src="{src}" type="video/mp4"></video><figcaption>{cap}</figcaption></figure>')


def problem_box(c, n=None):
    P = c['problem']
    return (f'<div class="box storyp">\n<h3>{P["title"]} <span class="small">({P["tier"]})</span></h3>\n'
            f'{prob_video(n, "en")}\n<p>{P["en"]}</p>\n{qlist(P["qs"])}\n'
            f'<details class="es" lang="es"><summary>En español</summary>'
            f'<h4>{P["es_title"]} <span class="small">({P["es_tier"]})</span></h4>{prob_video(n, "es")}<p>{P["es"]}</p>'
            f'{qlist(P["qs"], True, "Respuesta")}</details>\n'
            f'<p class="small">Optional. The answer is part of the story in the next chapter, so skipping it costs nothing.</p>\n</div>')


def section_end(t, sec_id):
    i = t.index(f'id="{sec_id}"')
    j = t.index('</section>', i)
    return j + len('</section>')


def inject(n, c):
    path = os.path.join(ROOT, f'ch{n}.html')
    t = strip(open(path, encoding='utf-8').read())
    # nav link
    t = t.replace('<a href="#logbook">Logbook</a>', '<a href="#logbook">Logbook</a>' + wrap('nav', '<a href="#shiplog">Ship\'s log</a>').replace('\n', ''), 1)
    # recap after the lede
    if c['recap']:
        i = t.index('<p class="lede">'); j = t.index('</p>', i) + 4
        t = t[:j] + '\n' + wrap('recap', recap(c)) + t[j:]
    # story problem at the end of Problems
    if c['problem']:
        j = section_end(t, 'problems') - len('</div></section>')
        assert t[j:j + 16] == '</div></section>', (n, t[j - 40:j + 20])
        t = t[:j] + '\n' + wrap('problem', problem_box(c, n)) + t[j:]
    # ship's log + field guide after the Logbook section
    j = section_end(t, 'logbook')
    t = t[:j] + '\n' + wrap('log', story_section(n, c)) + t[j:]
    open(path, 'w', encoding='utf-8').write(t)
    print('ch%d ok' % n)


if __name__ == '__main__':
    for n, c in sorted(CH.items()):
        inject(n, c)
