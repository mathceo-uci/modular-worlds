#!/usr/bin/env python3
"""Language editions of the Modular Worlds web book.

The English pages in the repository root are the source. Each other edition
(es = Latin American Spanish, it = Italian, pt = Brazilian Portuguese) lives in
its own folder (es/, it/, pt/) and is BUILT from the English pages plus
translation catalogs in i18n/<lang>/<page>.json. Never edit es/*.html by hand:
edit the English page or the catalog, then rebuild.

    python3 tools/i18n.py extract            # add new English strings to every catalog
    python3 tools/i18n.py build              # write es/, it/, pt/
    python3 tools/i18n.py status             # how much of each edition is translated
    python3 tools/i18n.py todo it ch1.html 0 60      # untranslated entries, with their index
    python3 tools/i18n.py fill it ch1.html tr.json   # tr.json = {"<index>": "<translation>", ...}
    python3 tools/i18n.py check [lang] [file]        # tags/placeholders that would break a page

A catalog is a JSON list of entries, in page order:
    {"en": "<English html>", "tr": "<translation html>" | null, "k": "seg" | "attr" | "js"}
  seg  = the inner HTML of a block of text (a paragraph, a list item, a caption, ...)
  attr = the value of alt, title, aria-label, placeholder, data-hint, data-show, ...
  js   = a string literal in a script (in a page's inline <script> or a .js file)
"tr": null means "not translated yet": the English stays. An entry whose English
disappears from the page is kept (so a translation is never lost) and marked
"gone": true; it does no harm.

Needs: Python 3.9+, beautifulsoup4.
"""
import json, os, re, sys, glob, shutil
from bs4 import BeautifulSoup, NavigableString, Comment, Doctype, Tag
from bs4.formatter import HTMLFormatter
from bs4.dammit import EntitySubstitution

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = {'es': 'es', 'it': 'it', 'pt': 'pt-BR'}          # folder -> html lang
NAMES = {'en': 'English', 'es': 'Español', 'it': 'Italiano', 'pt': 'Português'}
FMT = HTMLFormatter(entity_substitution=EntitySubstitution.substitute_xml,
                    void_element_close_prefix=None, empty_attributes_are_booleans=True)

# Pages that are not part of an edition (printouts that are already per-language, tool pages, ...)
SKIP_PAGES = set()
# .js files that already speak Spanish (they read the page language): Spanish needs no catalog for them
BILINGUAL_JS = {'cicada-lab.js', 'court.js', 'journal.js', 'search.js', 'spinner.js',
                'puzzles.js', 'tower-mancala.js', 'whatif.js', 'whatif-ch1.js', 'whatif-ch7.js',
                'whatif-ch8.js', 'whatif-ch9.js', 'whatif-ch10.js', 'court-cases.js', 'spinner-hand.js'}
NO_COPY_JS = {'search-index.js'}   # built per edition by build-search-index.mjs

BLOCK = set('''address article aside blockquote body caption dd details dialog div dl dt fieldset figcaption figure
footer form h1 h2 h3 h4 h5 h6 header hr li main nav ol p section summary table tbody td tfoot th thead tr ul
label button legend option select title head html noscript output'''.split())
SKIP_TAGS = {'script', 'style', 'svg', 'math', 'textarea', 'pre', 'code', 'kbd', 'template'}
TEXT_ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'data-hint', 'data-show', 'data-msg',
              'aria-description', 'aria-roledescription', 'data-note']
LETTER = re.compile(r'[A-Za-zÀ-ÖØ-öø-ÿ]')

def norm(s):
    return re.sub(r'\s+', ' ', s).strip()

def has_words(html):
    txt = re.sub(r'<[^>]+>', '', html)
    txt = re.sub(r'&[a-z#0-9]+;', ' ', txt)
    return bool(LETTER.search(txt))

def ser(nodes):
    return ''.join(n.decode(formatter=FMT) if isinstance(n, Tag) else
                   (str(n) if isinstance(n, (Comment, Doctype)) else EntitySubstitution.substitute_xml(str(n)))
                   for n in nodes if not isinstance(n, Comment))

def parse(html):
    return BeautifulSoup(html, 'html.parser')

def notrans(el):
    while el is not None and isinstance(el, Tag):
        if el.has_attr('translate') and el['translate'] == 'no':
            return True
        if el.has_attr('data-notranslate'):
            return True
        el = el.parent
    return False

# ---------------------------------------------------------------- HTML segments
def runs(el):
    """Yield lists of inline sibling nodes (text runs) inside block elements, in document order."""
    if not isinstance(el, Tag) or el.name in SKIP_TAGS or (el.has_attr('translate') and el['translate'] == 'no'):
        return
    cur = []
    def flush():
        nonlocal cur
        if cur:
            yield_ = cur; cur = []
            return yield_
        return None
    for c in list(el.contents):
        if isinstance(c, Tag) and (c.name in BLOCK or c.name in SKIP_TAGS or contains_block(c)):
            r = flush()
            if r: yield r
            yield from runs(c)
        elif isinstance(c, (Comment, Doctype)):
            r = flush()
            if r: yield r
        else:
            cur.append(c)
    r = flush()
    if r: yield r

def contains_block(t):
    return any(isinstance(d, Tag) and (d.name in BLOCK or d.name in SKIP_TAGS) for d in t.descendants)

def trim_run(run):
    """Drop leading/trailing whitespace-only text nodes and comments; return (core nodes)."""
    nodes = [n for n in run]
    while nodes and isinstance(nodes[0], NavigableString) and not isinstance(nodes[0], Tag) and not nodes[0].strip():
        nodes.pop(0)
    while nodes and isinstance(nodes[-1], NavigableString) and not isinstance(nodes[-1], Tag) and not nodes[-1].strip():
        nodes.pop()
    return nodes

def segments(soup):
    """[(key, nodes)] for every translatable text run."""
    out = []
    for run in runs(soup):
        core = trim_run(run)
        if not core:
            continue
        if notrans(core[0].parent):
            continue
        if any(isinstance(nd, Tag) and (nd.get('lang') == 'es' or nd.find(attrs={'lang': 'es'})) for nd in core):
            continue   # already Spanish (bilingual widget)
        key = norm(ser(core))
        if key and has_words(key):
            out.append((key, core))
    return out

def attr_items(soup):
    """[(key, tag, attr, kind)] translatable attribute values."""
    out = []
    for t in soup.find_all(True):
        if t.name in ('script', 'style') or notrans(t) or t.find_parent(attrs={'lang': 'es'}) is not None or t.get('lang') == 'es':
            continue
        for a in TEXT_ATTRS:
            v = t.get(a)
            if isinstance(v, str) and has_words(v):
                out.append((norm(v), t, a, 'full'))
        if t.get('data-kind') == 'word' and t.get('data-a'):
            out.append((norm(t['data-a']), t, 'data-a', 'full'))
        if t.name == 'meta' and t.get('name') in ('description',) and t.get('content'):
            out.append((norm(t['content']), t, 'content', 'full'))
        v = t.get('data-t')
        if isinstance(v, str) and '|' in v:            # journal.html: "English|Español"
            out.append((norm(v.split('|')[0]), t, 'data-t', 'pipe'))
        # svg <text> etc. are handled as segments only if outside <svg>; svg titles:
    for t in soup.find_all(['title', 'desc', 'text', 'tspan']):
        if t.find_parent('svg') is not None and not notrans(t) and t.string and has_words(t.string):
            out.append((norm(t.string), t, '#text', 'svgtext'))
    return out

# ---------------------------------------------------------------- JS string literals
JS_SKIP_CALLS = re.compile(r'(querySelector(All)?|getElementById|getElementsBy\w+|closest|matches|addEventListener|removeEventListener|'
                           r'createElement|setAttribute|getAttribute|removeAttribute|hasAttribute|toggleAttribute|classList\.\w+|getItem|setItem|removeItem|'
                           r'matchMedia|getPropertyValue|setProperty|postMessage|stamp|import|require|fetch|Worker|split|join|replace|replaceAll|startsWith|endsWith|includes|indexOf|test|match|RegExp|dispatchEvent|Event|CustomEvent|getContext|insertAdjacentHTML|toLocaleString|Intl\.\w+)\s*\(\s*$')

def js_literals(src):
    """Return [(start, end, kind, text)] for string literal pieces in JS source.
    kind: "'" or '"' (whole literal, text = inner raw), or '`' (one static chunk of a template literal)."""
    out = []
    i, n = 0, len(src)
    last_sig = ''   # last significant (non-space, non-comment) character before i
    def regex_ok(prev):
        return prev == '' or prev in '(,=:[!&|?{};+-*%<>~^' or prev == '\n'
    stack = []  # for template ${ nesting: count of braces
    def scan_template(i):
        # src[i] == '`'; returns index after closing backtick
        j = i + 1
        chunk_start = j
        while j < n:
            c = src[j]
            if c == '\\':
                j += 2; continue
            if c == '`':
                out.append((chunk_start, j, '`', src[chunk_start:j]))
                return j + 1
            if c == '$' and j + 1 < n and src[j + 1] == '{':
                out.append((chunk_start, j, '`', src[chunk_start:j]))
                j = scan_code(j + 2, closing='}')
                chunk_start = j
                continue
            j += 1
        return j
    def scan_code(i, closing=None):
        nonlocal last_sig
        depth = 0
        while i < n:
            c = src[i]
            if c in ' \t\r\n':
                i += 1; continue
            if src.startswith('//', i):
                e = src.find('\n', i); i = n if e < 0 else e; continue
            if src.startswith('/*', i):
                e = src.find('*/', i + 2); i = n if e < 0 else e + 2; continue
            if c in '\'"':
                j = i + 1
                while j < n and src[j] != c:
                    if src[j] == '\\': j += 1
                    elif src[j] == '\n': break
                    j += 1
                out.append((i + 1, j, c, src[i + 1:j]))
                i = j + 1; last_sig = c; continue
            if c == '`':
                i = scan_template(i); last_sig = '`'; continue
            if c == '/' and regex_ok(last_sig):
                j = i + 1; cls = False
                while j < n:
                    if src[j] == '\\': j += 2; continue
                    if src[j] == '[': cls = True
                    elif src[j] == ']': cls = False
                    elif src[j] == '/' and not cls: break
                    elif src[j] == '\n': break
                    j += 1
                i = j + 1
                while i < n and src[i].isalpha(): i += 1
                last_sig = 'r'; continue
            if closing and c == '{': depth += 1
            if closing and c == '}':
                if depth == 0:
                    return i + 1
                depth -= 1
            if c.isalnum() or c in '_$':
                j = i
                while j < n and (src[j].isalnum() or src[j] in '_$'): j += 1
                word = src[i:j]
                last_sig = 'w' if word not in ('return', 'typeof', 'case', 'in', 'of', 'else', 'do', 'void', 'new', 'delete', 'throw') else '('
                i = j; continue
            last_sig = c
            i += 1
        return i
    scan_code(0)
    return out

CSSY = re.compile(r'^[\s\S]*\{[^}]*:[^}]*\}|^\s*[\w-]+\s*:\s*[^ ]+;|^(#|\.|\[)[\w-]')
IDENT = re.compile(r'^[a-z0-9_$.\-:/#\[\]=*,>+~()\s\'"]*$')
SPANISH_HINT = re.compile(r'[áíóúñ¿¡ÁÍÓÚÑ]|(?<!B)é')

def literal_is_prose(text, src, start):
    t = text
    plain = re.sub(r'<[^>]*>', ' ', t)
    plain = re.sub(r'^[^<>]*>', ' ', plain)        # tail of a tag opened in an earlier chunk
    plain = re.sub(r'<[^>]*$', ' ', plain)         # tag that continues in a later chunk
    plain = re.sub(r'&[a-z#0-9]+;', ' ', plain)
    plain = re.sub(r'\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)', ' ', plain)
    if not LETTER.search(plain):
        return False
    if re.search(r'\{[^{}]*:[^{}]*\}', t) and re.search(r'[\w\]\)-]\s*\{', t):
        return False   # a css rule
    if '="' in plain or '=\\"' in plain or re.search(r'\w="?$', plain.strip()):
        return False   # attribute fragments
    p = plain.strip()
    if re.search(r'minmax\(|repeat\(|rgba?\(|var\(--|\d px\b|\dpx|:checked|"\]|\[data-|^[;,]?\s*[a-z-]+:\s*$|^;[a-z-]+:', p):
        return False   # css / selectors
    if re.search(r'[\w-]+\s*:\s*[^;]+;', plain) and ('{' in plain or ';' in plain) and not re.search(r'[.!?]\s', p):
        return False   # css
    if ' ' not in p:
        q = src[start - 1] if start > 0 else ''
        before2 = src[max(0, start - 12):start - 1].rstrip()
        after2 = src[start + len(text) + 1:start + len(text) + 12].lstrip()
        wordish = re.fullmatch(r"[a-z][a-z'’-]*[.,:;!?)]?|[(]?[a-z][a-z'’-]*", p) is not None and not re.search(r'-[a-z]+-|^-|-$', p)
        spaced = text != text.strip() or q == '`'
        joined = before2.endswith(('?', '+', '(')) or (before2.endswith(':') and not re.search(r'[\w$]\s*:$', before2)) or after2.startswith(('+', ':'))
        if wordish and (spaced or joined) and p not in WORD_STOP:
            return True    # a lone word inside a message: " of ", `s`, n === 1 ? 'way' : 'ways'
        if re.fullmatch(r'[a-z0-9_$.\-:/#\[\]=*,>+~()]+', p):
            return False   # identifiers, classes, keys, selectors
        if re.fullmatch(r'[a-z]+[A-Z0-9][\w]*', p) or re.fullmatch(r'[A-Z0-9_]{2,}', p) and not re.fullmatch(r'[A-Z]{2,4}', p):
            return False   # camelCase keys, CONSTANTS
        if re.fullmatch(r'[.#\[][\w\-\[\]="\.#:, >]*', p):
            return False
    if re.match(r'^(https?:|mailto:|data:|\.\.?/|[\w-]+\.(html|js|css|jpg|png|mp4|json|svg)\b)', p):
        return False
    if re.fullmatch(r'[\w\-]+(\s+[\w\-]+)*', p) and p == p.lower() and re.search(r'-', p) and not re.search(r'\s', p):
        return False
    if p in KEY_NAMES:
        return False
    before = src[max(0, start - 80):start - 1]
    if JS_SKIP_CALLS.search(before) or re.search(r'(===?|!==?|\bcase)\s*$', before):
        return False
    after = src[start + len(text) + 1:start + len(text) + 8] if start >= 0 else ''
    if re.match(r'\s*(===?|!==?)', after):
        return False
    return True

WORD_STOP = set('''px em rem auto none block flex inline hidden true false null undefined function object string number click input change keydown keyup load ok bad on off en es it pt''' .split())
KEY_NAMES = set('''Escape Enter Tab Backspace Delete Home End PageUp PageDown ArrowDown ArrowUp ArrowLeft ArrowRight Space Shift Control Alt Meta
IntersectionObserver MutationObserver ResizeObserver Roboto Mono'''.split())

ES_WORDS = set('el la los las un una unos unas de del que y en es son por para con sin su sus al lo le se no sí muy más pero como cuando donde qué cómo cuál quién este esta estos estas ese esa hay ya otra otro todo todos nada puedes tu tus mira prueba elige cada vez'.split())
EN_WORDS = set('the a an of to is are and it you your in on for with this that be can not no yes what how why which who every each one two all try pick show'.split())

def looks_spanish(t):
    plain = re.sub(r'<[^>]+>|\$\{[^}]*\}', ' ', t)
    if SPANISH_HINT.search(plain):
        return True
    w = re.findall(r'[a-záéíóúñü]+', plain.lower())
    es = sum(1 for x in w if x in ES_WORDS); en = sum(1 for x in w if x in EN_WORDS)
    return es > en and es >= 1

def looks_english(t):
    plain = re.sub(r'<[^>]+>|\$\{[^}]*\}', ' ', t)
    w = re.findall(r'[a-z]+', plain.lower())
    return sum(1 for x in w if x in EN_WORDS) > sum(1 for x in w if x in ES_WORDS)

def es_ranges(src):
    """Spans of `es: { ... }` / `es: [ ... ]` objects (Spanish string tables)."""
    rng = []
    for m in re.finditer(r'\bes\s*:\s*([\[{])', src):
        open_ch = m.group(1); close_ch = '}' if open_ch == '{' else ']'
        d = 0; k = m.end() - 1; n = len(src)
        while k < n:
            ch = src[k]
            if ch in '\'"`':
                q = ch; k += 1
                while k < n and src[k] != q:
                    if src[k] == '\\': k += 1
                    k += 1
            elif ch == open_ch: d += 1
            elif ch == close_ch:
                d -= 1
                if d == 0: break
            k += 1
        rng.append((m.end(), k))
    return rng

PAIR_CALL = re.compile(r'\b(T|bi|L|tr|say|t2|both|BI|lbl)\s*\(\s*$')
PAIR_GAP = re.compile(r'[\'"`]\s*,\s*')

def js_entries(src, lang, bilingual):
    """[(key, start, end, quote)] translatable literals in a JS source for this language."""
    lits = js_literals(src)
    rng = es_ranges(src)
    res = []
    prev = None   # (start, end) of the previous prose literal
    mono = 'i18n:no-es-pairs' in src[:400]   # file has no [English, Spanish] pairs
    for (s, e, q, text) in lits:
        ls = src.rfind('\n', 0, s) + 1; le = src.find('\n', s); le = len(src) if le < 0 else le
        if 'i18n:skip' in src[ls:le]:
            prev = None; continue
        if not literal_is_prose(text, src, s):
            prev = None; continue
        is_es = any(a <= s < b for a, b in rng) or re.search(r'\bes\s*:\s*$', src[max(0, s - 30):s - 1]) is not None
        if not is_es and prev is not None and PAIR_GAP.fullmatch(src[prev[1]:s - 1] or ''):
            # second string of a pair: Spanish if the call is T()/bi()/... or it reads as Spanish
            opener = src[max(0, prev[0] - 40):prev[0] - 1]
            closes = re.match(r'\s*[\])]', src[e + 1:e + 20]) is not None
            if PAIR_CALL.search(opener) or looks_spanish(text) or (closes and not looks_english(text) and not mono):
                is_es = True
        if is_es:
            prev = None; continue
        prev = (s, e)
        if lang == 'es' and bilingual:
            continue
        res.append((text, s, e, q))
    return res

def js_escape(tr, q):
    """Escape quote characters the translator left bare (l'acqua inside '...')."""
    out = []; i = 0
    while i < len(tr):
        c = tr[i]
        if c == '\\' and i + 1 < len(tr):
            out.append(tr[i:i + 2]); i += 2; continue
        if c == q or (q == '`' and tr.startswith('${', i)):
            out.append('\\' + c); i += 1; continue
        if q != '`' and c == '\n':
            out.append('\\n'); i += 1; continue
        out.append(c); i += 1
    return ''.join(out)

# ---------------------------------------------------------------- catalogs
def cat_path(lang, name):
    return os.path.join(ROOT, 'i18n', lang, name + '.json')

def load_cat(lang, name):
    p = cat_path(lang, name)
    if os.path.exists(p):
        with open(p, encoding='utf8') as f:
            return json.load(f)
    return []

def save_cat(lang, name, entries):
    p = cat_path(lang, name)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf8') as f:
        f.write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in entries) + '\n]\n')

def cat_dict(entries):
    d = {}
    for e in entries:
        if e.get('tr') is not None:
            d[(e.get('k', 'seg'), e['en'])] = e['tr']
    return d

def pages():
    return sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, '*.html')) if os.path.basename(p) not in SKIP_PAGES)

def jsfiles():
    return sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, '*.js')) if os.path.basename(p) not in NO_COPY_JS)

def read(p):
    with open(p, encoding='utf8') as f:
        return f.read()

def prepare_soup(html, lang):
    """Edition-specific pruning before segmentation (same in extract and build)."""
    soup = parse(html)
    if lang != 'es':
        # bilingual EN/ES widgets: Italian and Portuguese run them in English mode and translate the English
        for t in soup.select('[lang="es"]'):
            if t.name != 'html':
                t.decompose()
    else:
        # Spanish runs the bilingual widgets in Spanish mode: their English halves are never shown
        for t in soup.select('[lang="en"]'):
            if t.name == 'html' or 'lg' in (t.get('class') or []) or t.parent is None:
                continue
            if t.parent.find(attrs={'lang': 'es'}, recursive=False) is not None:
                t.decompose()
    return soup

def page_items(html, lang):
    soup = prepare_soup(html, lang)
    items = []
    for key, _ in segments(soup):
        items.append(('seg', key))
    for key, *_ in attr_items(soup):
        items.append(('attr', key))
    for sc in soup.find_all('script'):
        if sc.get('src') or not sc.string:
            continue
        for key, *_ in js_entries(sc.string, lang, bilingual=False):
            items.append(('js', key))
    return items

def merge(old, items):
    seen = set(); out = []
    oldmap = {(e.get('k', 'seg'), e['en']): e for e in old}
    for k, key in items:
        if (k, key) in seen: continue
        seen.add((k, key))
        e = oldmap.get((k, key))
        out.append({'en': key, 'tr': e['tr'] if e else None, 'k': k})
    for e in old:
        if (e.get('k', 'seg'), e['en']) not in seen and e.get('tr') is not None:
            g = dict(e); g['gone'] = True; out.append(g)
    return out

def extract():
    for lang in LANGS:
        for pg in pages():
            items = page_items(read(os.path.join(ROOT, pg)), lang)
            save_cat(lang, pg, merge(load_cat(lang, pg), items))
        for js in jsfiles():
            if lang == 'es' and js in BILINGUAL_JS:
                continue
            src = read(os.path.join(ROOT, js))
            items = [('js', k) for k, *_ in js_entries(src, lang, bilingual=js in BILINGUAL_JS)]
            if items or os.path.exists(cat_path(lang, js)):
                save_cat(lang, js, merge(load_cat(lang, js), items))
    print('catalogs updated in i18n/')

# ---------------------------------------------------------------- build
ASSET_RE = re.compile(r'^(?!https?:|//|#|mailto:|data:|javascript:|\.\./)([^?#]+?\.(?:css|jpg|jpeg|png|gif|svg|webp|mp4|webm|vtt|srt|mp3|wav|ogg|pdf|json|py|ico|woff2?|ttf|zip))([?#].*)?$', re.I)

def asset_href(v):
    m = ASSET_RE.match(v)
    return '../' + v if m else v

def localize_video(v, lang):
    # video/log3-en.mp4 -> video/log3-es.mp4 when that file exists
    m = re.match(r'^(.*)-en(\.(?:mp4|jpg|vtt|srt))$', v.split('?')[0])
    if m:
        alt = m.group(1) + '-' + lang + m.group(2)
        if os.path.exists(os.path.join(ROOT, alt)):
            return alt
    return v

def apply_js(src, lang, cat, bilingual):
    ents = js_entries(src, lang, bilingual)
    out = []; pos = 0
    for key, s, e, q in ents:
        tr = cat.get(('js', key))
        if tr is None: continue
        out.append(src[pos:s]); out.append(js_escape(tr, q)); pos = e
    out.append(src[pos:])
    s2 = ''.join(out)
    # dynamic asset paths in scripts
    s2 = re.sub(r'''(['"`])((?:art|video|story)/)''', r'\1../\2', s2)
    return s2

def build_page(pg, lang, missing):
    html = read(os.path.join(ROOT, pg))
    cat = cat_dict(load_cat(lang, pg))
    soup = prepare_soup(html, lang)
    for key, nodes in segments(soup):
        tr = cat.get(('seg', key))
        if tr is None:
            missing.append((pg, key)); continue
        first = nodes[0]
        frag = parse(tr)
        for c in list(frag.contents):
            first.insert_before(c.extract() if isinstance(c, Tag) else NavigableString(str(c)) if not isinstance(c, Comment) else c.extract())
        for nd in nodes:
            nd.extract()
    for key, t, a, kind in attr_items(soup):
        tr = cat.get(('attr', key))
        if tr is None:
            missing.append((pg, key)); continue
        if kind == 'pipe':
            parts = t[a].split('|'); parts[0] = tr; t[a] = '|'.join(parts)
        elif kind == 'svgtext':
            t.string = tr
        else:
            t[a] = tr
    for sc in soup.find_all('script'):
        if sc.get('src') or not sc.string:
            continue
        sc.string = apply_js(sc.string, lang, cat, bilingual=False)
    # language + paths
    h = soup.find('html')
    if h: h['lang'] = LANGS[lang]
    for t in soup.find_all(True):
        for a in ('src', 'href', 'poster', 'data-src'):
            v = t.get(a)
            if not isinstance(v, str): continue
            if t.name in ('video', 'source') or a == 'poster':
                v = localize_video(v, lang)
            t[a] = asset_href(v)
        if t.get('srcset'):
            t['srcset'] = ', '.join(asset_href(p.strip().split(' ')[0]) + (' ' + ' '.join(p.strip().split(' ')[1:]) if len(p.strip().split(' ')) > 1 else '') for p in t['srcset'].split(','))
        st = t.get('style')
        if isinstance(st, str) and 'url(' in st:
            t['style'] = re.sub(r'url\((["\']?)(?!https?:|data:|\.\./)', r'url(\1../', st)
        if lang != 'es' and t.get('lang') == 'en':
            t['lang'] = LANGS[lang]
    for stl in soup.find_all('style'):
        if stl.string and 'url(' in stl.string:
            stl.string = re.sub(r'url\((["\']?)(?!https?:|data:|\.\./|#)', r'url(\1../', stl.string)
    out = soup.decode(formatter=FMT)
    return out

def build():
    for lang in LANGS:
        d = os.path.join(ROOT, lang)
        os.makedirs(d, exist_ok=True)
        missing = []
        for pg in pages():
            with open(os.path.join(d, pg), 'w', encoding='utf8') as f:
                f.write(build_page(pg, lang, missing))
        for js in jsfiles():
            src = read(os.path.join(ROOT, js))
            cat = cat_dict(load_cat(lang, js)) if not (lang == 'es' and js in BILINGUAL_JS) else {}
            with open(os.path.join(d, js), 'w', encoding='utf8') as f:
                f.write(apply_js(src, lang, cat, bilingual=js in BILINGUAL_JS))
        print(f'{lang}: {len(pages())} pages, {len(jsfiles())} scripts, {len(missing)} strings still in English')

def status():
    for lang in LANGS:
        tot = done = 0; per = []
        for p in sorted(glob.glob(os.path.join(ROOT, 'i18n', lang, '*.json'))):
            es = [e for e in json.load(open(p, encoding='utf8')) if not e.get('gone')]
            n = len(es); k = sum(1 for e in es if e.get('tr') is not None)
            w = sum(len(re.sub(r'<[^>]+>', ' ', e['en']).split()) for e in es)
            wd = sum(len(re.sub(r'<[^>]+>', ' ', e['en']).split()) for e in es if e.get('tr') is not None)
            tot += w; done += wd; per.append(f'  {os.path.basename(p):28s} {k:5d}/{n:<5d} {wd:6d}/{w} words')
        print(f'{lang}: {done}/{tot} words translated'); print('\n'.join(per))

TAG_RE = re.compile(r'<(/?)([a-zA-Z][\w-]*)([^>]*)>')
PH_RE = re.compile(r'\{[A-Za-z_]\w*\}|\$\{[^}]*\}|%[sd]|\\n')

def problems(e):
    """Why a translation might break the page ([] if it looks safe)."""
    en, tr = e['en'], e.get('tr')
    if tr is None:
        return []
    out = []
    def tags(s):
        return sorted((m.group(1), m.group(2).lower(), re.sub(r'\s+', ' ', m.group(3)).strip()) for m in TAG_RE.finditer(s))
    if tags(en) != tags(tr):
        out.append('tags or attributes differ from the English')
    if sorted(PH_RE.findall(en)) != sorted(PH_RE.findall(tr)):
        out.append('placeholders differ ({x}, ${...}, \\n)')
    if en.count('<') != tr.count('<') or en.count('>') != tr.count('>'):
        out.append('< or > count differs')
    if e.get('k') == 'js':
        if re.search(r'(^|[^\\])`', tr) and '`' not in en:
            out.append('backtick in a script string')
    if len(en) > 0 and en[0] == ' ' and not tr.startswith(' ') or len(en) > 0 and en[-1] == ' ' and not tr.endswith(' '):
        out.append('leading/trailing space of the English must be kept (it joins with code)')
    return out

def todo(lang, name, start='0', count='60'):
    ents = load_cat(lang, name)
    start, count = int(start), int(count)
    shown = 0
    for i, e in enumerate(ents):
        if i < start or e.get('gone') or e.get('tr') is not None:
            continue
        print(json.dumps({'i': i, 'k': e.get('k', 'seg'), 'en': e['en']}, ensure_ascii=False))
        shown += 1
        if shown >= count:
            break
    left = sum(1 for e in ents if e.get('tr') is None and not e.get('gone'))
    print(f'# {left} entries still untranslated in {lang}/{name}')

def fill(lang, name, path):
    """path: JSON object {"<index>": "<translation>"}; null keeps the English on purpose."""
    with open(path, encoding='utf8') as f:
        tr = json.load(f)
    ents = load_cat(lang, name)
    bad = 0
    for k, v in tr.items():
        i = int(k)
        if v is None:
            ents[i]['tr'] = ents[i]['en']; continue
        ents[i]['tr'] = v
        for pr in problems(ents[i]):
            bad += 1
            print(f'#{i}: {pr}\n   en: {ents[i]["en"][:200]}\n   tr: {v[:200]}')
    tmp = cat_path(lang, name) + '.tmp'
    save_cat(lang, name + '.tmp', ents) if False else None
    p = cat_path(lang, name)
    with open(p + '.tmp', 'w', encoding='utf8') as f:
        f.write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in ents) + '\n]\n')
    os.replace(p + '.tmp', p)
    left = sum(1 for e in ents if e.get('tr') is None and not e.get('gone'))
    print(f'filled {len(tr)}; {bad} warnings; {left} left in {lang}/{name}')

def check(lang=None, name=None):
    langs = [lang] if lang else list(LANGS)
    n = 0
    for lg in langs:
        files = [cat_path(lg, name)] if name else sorted(glob.glob(os.path.join(ROOT, 'i18n', lg, '*.json')))
        for p in files:
            for i, e in enumerate(json.load(open(p, encoding='utf8'))):
                for pr in problems(e):
                    n += 1
                    print(f'{lg}/{os.path.basename(p)[:-5]} #{i}: {pr}: {e["en"][:90]!r} -> {e["tr"][:90]!r}')
    print(f'{n} problems')

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'build'
    {'extract': extract, 'build': build, 'status': status, 'todo': todo, 'fill': fill, 'check': check}[cmd](*sys.argv[2:])
