/* Modular Worlds web book: search the whole book (EN / ES).
 * Loaded on demand by book.js the first time someone opens search.
 * The index (search-index.js) is built by tools/build-search-index.mjs. */
(() => {
  if (window.MWSearch) return;
  const T = {
    en: {
      title: 'Buscar no livro', label: 'Busque em todos os capítulos, laboratórios e salas', ph: 'Tente: Bézout, Teorema 6.5, mancala, Wilson…',
      close: 'Fechar a busca', lang: 'Idioma', filter: 'Mostrar', all: 'Tudo', chapters: 'Capítulos', labs: 'Laboratórios e salas',
      loading: 'Carregando o índice…', failed: 'Não foi possível carregar o índice de busca. Recarregue a página e tente de novo.',
      empty: 'Digite uma palavra, o número de um teorema ou um nome.', none: q => `Nada encontrado para “${q}”. Tente menos palavras ou outra grafia.`,
      count: (n, m) => n === 1 ? '1 resultado' : (m > n ? `Mostrando os primeiros ${n} de ${m} resultados` : `${n} resultados`),
      kinds: { Chapter: 'Capítulo', Lab: 'Laboratório', Room: 'Sala', Contents: 'Sumário', Instructors: 'Docentes' },
      paths: { Core: 'Essencial', Semester: 'Semestre', Optional: 'Opcional', Story: 'História' },
      tips: 'Dicas: cada palavra precisa aparecer no resultado. Acentos não importam (Bezout encontra Bézout). Coloque uma frase entre aspas. Aperte / ou Ctrl+K para buscar de qualquer página; use as setas para navegar pelos resultados.'
    },
    es: {
      title: 'Buscar en el libro', label: 'Busca en todos los capítulos, laboratorios y salas', ph: 'Prueba: Bézout, Teorema 6.5, mancala, Wilson…',
      close: 'Cerrar la búsqueda', lang: 'Idioma', filter: 'Mostrar', all: 'Todo', chapters: 'Capítulos', labs: 'Laboratorios y salas',
      loading: 'Cargando el índice…', failed: 'No se pudo cargar el índice de búsqueda. Recarga la página e inténtalo de nuevo.',
      empty: 'Escribe una palabra, el número de un teorema o un nombre.', none: q => `No encontramos nada para «${q}». Prueba con menos palabras u otra ortografía.`,
      count: (n, m) => n === 1 ? '1 resultado' : (m > n ? `Mostrando los ${n} mejores de ${m} resultados` : `${n} resultados`),
      kinds: { Chapter: 'Capítulo', Lab: 'Laboratorio', Room: 'Sala', Contents: 'Índice', Instructors: 'Docentes' },
      paths: { Core: 'Esencial', Semester: 'Semestre', Optional: 'Opcional', Story: 'Historia' },
      tips: 'Consejos: cada palabra debe aparecer en el resultado. Los acentos no importan (Bezout encuentra Bézout). Pon una frase entre comillas. Pulsa / o Ctrl+K para buscar desde cualquier página; usa las flechas para moverte por los resultados.'
    }
  };
  const MAX = 60;
  /* The chapters are written in English, so Spanish math words also find their English twins
     (keys are written without accents, as norm() makes them). */
  const ES_EN = {
    teorema: 'theorem', lema: 'lemma', corolario: 'corollary', proposicion: 'proposition', demostracion: 'proof', prueba: 'proof',
    definicion: 'definition', ejemplo: 'example', ejercicio: 'problem', problema: 'problem', problemas: 'problems', capitulo: 'chapter',
    primo: 'prime', primos: 'primes', par: 'even', pares: 'even', impar: 'odd', impares: 'odd', paridad: 'parity', divisor: 'divisor',
    divisible: 'divisible', divisibilidad: 'divisibility', multiplo: 'multiple', residuo: 'remainder', resto: 'remainder', cociente: 'quotient',
    congruencia: 'congruence', congruencias: 'congruences', congruente: 'congruent', modulo: 'mod', inverso: 'inverse', inversos: 'inverses',
    mcd: 'gcd', mcm: 'lcm', algoritmo: 'algorithm', ecuacion: 'equation', ecuaciones: 'equations', diofantica: 'diophantine', diofantico: 'diophantine',
    diofanticas: 'diophantine', suma: 'sum', sumas: 'sums', cuadrado: 'square', cuadrados: 'squares', potencia: 'power', potencias: 'powers',
    reloj: 'clock', relojes: 'clocks', calendario: 'calendar', faro: 'lighthouse', forja: 'forge', bahia: 'bay', picos: 'peaks', islas: 'isles',
    juego: 'game', juegos: 'games', rompecabezas: 'puzzle', acertijo: 'puzzle', estrategia: 'strategy', conjetura: 'conjecture', profecia: 'prophecy',
    profecias: 'prophecies', bitacora: 'logbook', tripulacion: 'crew', cifrado: 'cipher', clave: 'key', criba: 'sieve', digito: 'digit', digitos: 'digits',
    pesas: 'weights', peso: 'weight', balanza: 'balance', agua: 'water', amoniaco: 'ammonia', oxigeno: 'oxygen', nitrogeno: 'nitrogen', hidrogeno: 'hydrogen',
    malabares: 'juggling', mancala: 'mancala', chicharras: 'cicada', cigarras: 'cicada', cigarra: 'cicada'
  };
  const alts = t => ES_EN[t] && ES_EN[t] !== t ? [t, ES_EN[t]] : [t];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Lower case, no accents: "Bézout" and "bezout" match, so do "Diofántico" and "diofantico". */
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
  const getLang = () => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } };
  const setLangPref = l => { try { localStorage.setItem('mw-lang', l); } catch (e) {} };

  let lang = getLang(), filter = 'all', docs = null, dlg, input, list, status, opener = null;

  function css() {
    const st = document.createElement('style');
    st.textContent = `
.mw-search-ui{position:fixed;inset:0;margin:auto;width:min(760px,calc(100vw - 24px));max-height:min(86vh,900px);padding:0;border:1px solid var(--line);border-radius:16px;background:var(--bg);color:var(--ink);box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden}
.mw-search-ui::backdrop{background:rgba(10,20,24,.55)}
.mw-search-ui[open]{display:flex;flex-direction:column}
.mw-search-ui .sh{padding:16px 18px 10px;border-bottom:1px solid var(--line);display:grid;gap:10px}
.mw-search-ui .top{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap}
.mw-search-ui h2{margin:0;font-size:22px;color:var(--sea)}
.mw-search-ui .tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.mw-search-ui .seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden}
.mw-search-ui .seg button{border:0;border-radius:0;min-height:36px;padding:0 10px;font:inherit;font-size:14px}
.mw-search-ui .seg button[aria-pressed=true]{background:var(--sea);color:var(--bg);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.mw-search-ui .x{min-height:36px;padding:0 12px}
.mw-search-ui label.big{font-weight:700;font-size:15px;text-align:left;justify-self:start}
.mw-search-ui input[type=search]{width:100%;font:inherit;font-size:19px;padding:10px 14px;border:2px solid var(--sea);border-radius:10px;background:var(--bg);color:var(--ink)}
.mw-search-ui input[type=search]:focus-visible{outline:3px solid var(--brass);outline-offset:2px}
.mw-search-ui fieldset{border:0;padding:0;margin:0;display:flex;gap:6px 12px;flex-wrap:wrap;align-items:center;font-size:15px}
.mw-search-ui legend{float:left;margin-right:6px;color:var(--mute)}
.mw-search-ui fieldset label{display:inline-flex;gap:5px;align-items:center;min-height:32px;cursor:pointer}
.mw-search-ui .stat{font-size:14px;color:var(--mute);min-height:1.3em;margin:0}
.mw-search-ui .res{overflow:auto;padding:6px 10px 14px;margin:0;list-style:none}
.mw-search-ui .res li{margin:0}
.mw-search-ui .res a{display:block;padding:10px 10px;border-radius:10px;text-decoration:none;color:var(--ink);border:2px solid transparent}
.mw-search-ui .res a:hover{background:var(--panel)}
.mw-search-ui .res a:focus-visible{outline:none;border-color:var(--sea);background:var(--sea-soft)}
.mw-search-ui .where{display:flex;gap:6px 8px;flex-wrap:wrap;align-items:baseline;font-size:14px;color:var(--mute)}
.mw-search-ui .kind{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border:1px solid currentColor;border-radius:6px;padding:0 6px}
.mw-search-ui .head{display:block;font-weight:700;font-size:17px;color:var(--sea);margin:2px 0}
.mw-search-ui .snip{display:block;font-size:15px;line-height:1.5}
.mw-search-ui mark{background:var(--brass-soft);color:inherit;font-weight:700;text-decoration:underline;text-decoration-color:var(--brass);text-underline-offset:2px;border-radius:3px;padding:0 1px}
.mw-search-ui .tips{font-size:14px;color:var(--mute);padding:4px 10px 14px;margin:0;max-width:none}
`;
    document.head.appendChild(st);
  }

  function build() {
    css();
    dlg = document.createElement('dialog');
    dlg.className = 'mw-search-ui';
    dlg.setAttribute('aria-labelledby', 'mw-search-title');
    dlg.innerHTML = `<div class="sh">
<div class="top"><h2 id="mw-search-title"></h2>
<div class="tools"><span class="seg" role="group" id="mw-search-lang"><button type="button" data-l="en" lang="en">EN</button><button type="button" data-l="es" lang="es">ES</button></span>
<button type="button" class="x" id="mw-search-close"></button></div></div>
<label class="big" for="mw-search-q" id="mw-search-label"></label>
<input type="search" id="mw-search-q" autocomplete="off" spellcheck="false" aria-describedby="mw-search-stat" aria-controls="mw-search-res">
<fieldset id="mw-search-filter"><legend></legend>
<label><input type="radio" name="mw-search-f" value="all" checked> <span data-t="all"></span></label>
<label><input type="radio" name="mw-search-f" value="ch"> <span data-t="chapters"></span></label>
<label><input type="radio" name="mw-search-f" value="labs"> <span data-t="labs"></span></label></fieldset>
<p class="stat" id="mw-search-stat" role="status" aria-live="polite"></p></div>
<ul class="res" id="mw-search-res"></ul>
<p class="tips" id="mw-search-tips"></p>`;
    document.body.appendChild(dlg);
    input = dlg.querySelector('#mw-search-q');
    list = dlg.querySelector('#mw-search-res');
    status = dlg.querySelector('#mw-search-stat');
    let timer;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 80); });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { const a = list.querySelector('a'); if (a) { e.preventDefault(); a.focus(); } }
      if (e.key === 'Enter') { const a = list.querySelector('a'); if (a) { e.preventDefault(); go(a); } }
    });
    list.addEventListener('keydown', e => {
      const links = [...list.querySelectorAll('a')], i = links.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i ? links[i - 1] : input).focus(); }
    });
    list.addEventListener('click', e => { const a = e.target.closest('a'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(a); } });
    dlg.querySelector('#mw-search-filter').addEventListener('change', e => { filter = e.target.value; run(); });
    dlg.querySelector('#mw-search-lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lang = b.dataset.l; setLangPref(lang); texts(); run(); } });
    dlg.querySelector('#mw-search-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); /* click on the backdrop */
    dlg.addEventListener('close', () => { if (opener && opener.focus) opener.focus(); });
    texts();
  }

  function texts() {
    const t = T[lang];
    dlg.setAttribute('lang', lang);
    dlg.querySelector('#mw-search-title').textContent = t.title;
    dlg.querySelector('#mw-search-label').textContent = t.label;
    dlg.querySelector('#mw-search-close').textContent = '✕ ' + t.close;
    dlg.querySelector('#mw-search-lang').setAttribute('aria-label', t.lang);
    dlg.querySelectorAll('#mw-search-lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    dlg.querySelector('#mw-search-filter legend').textContent = t.filter;
    dlg.querySelectorAll('[data-t]').forEach(s => { s.textContent = t[s.dataset.t]; });
    dlg.querySelector('#mw-search-tips').textContent = t.tips;
    input.placeholder = t.ph;
    document.querySelectorAll('.mw-search-btn .lbl').forEach(s => { s.textContent = lang === 'es' ? 'Buscar' : 'Buscar'; });
  }

  /* ---------- index ---------- */
  function loadIndex() {
    if (docs) return Promise.resolve();
    return new Promise((res, rej) => {
      const ready = () => {
        docs = [];
        for (const p of window.MW_SEARCH_INDEX.pages) {
          const ch = p.u.match(/^ch(\d+)\.html$/);
          const ptitle = ch ? `Cap. ${ch[1]} · ${p.title}` : p.title;
          for (const s of p.s) {
            docs.push({ p, ptitle, s, nh: norm(s.h + (s.he ? ' ' + s.he : '')), nc: norm((s.c || '') + ' ' + (s.ce || '') + ' ' + p.title),
              nt: norm(s.t + (s.te ? ' ' + s.te : '')), ch: !!ch });
          }
        }
        res();
      };
      if (window.MW_SEARCH_INDEX) return ready();
      const sc = document.createElement('script');
      sc.src = (window.MW_SEARCH_BASE || '') + 'search-index.js';
      sc.onload = () => window.MW_SEARCH_INDEX ? ready() : rej(new Error('empty index'));
      sc.onerror = rej;
      document.head.appendChild(sc);
    });
  }

  /* ---------- query ---------- */
  function terms(q) {
    const out = [];
    norm(q).replace(/"([^"]+)"|(\S+)/g, (m, ph, w) => { const t = (ph || w).trim().replace(/^[.,;:!?¿¡()]+|[.,;:!?¿¡()]+$/g, ''); if (t) out.push(t); });
    return out;
  }
  const isWordStart = (hay, i) => i === 0 || !/[a-z0-9]/.test(hay[i - 1]);
  function count(hay, t) { let n = 0, i = -1, start = 0; while ((i = hay.indexOf(t, i + 1)) >= 0 && n < 6) { n++; if (isWordStart(hay, i)) start++; } return [n, start]; }

  function search(q) {
    const ts = terms(q); if (!ts.length) return [];
    const nq = norm(q).replace(/"/g, '').trim();
    const out = [];
    for (const d of docs) {
      if (filter === 'ch' && !d.ch) continue;
      if (filter === 'labs' && d.ch) continue;
      let score = 0, ok = true;
      for (const t of ts) {
        let best = -1;
        for (const a of alts(t)) {
          const [hn, hs] = count(d.nh, a), [cn] = count(d.nc, a), [tn, tstart] = count(d.nt, a);
          if (hn || cn || tn) best = Math.max(best, hn * 10 + hs * 6 + (cn ? 3 : 0) + tn + tstart * 0.5);
        }
        if (best < 0) { ok = false; break; }
        score += best;
      }
      if (!ok) continue;
      if (ts.length > 1 && d.nh.includes(nq)) score += 20;
      else if (ts.length > 1 && d.nt.includes(nq)) score += 6;
      if (d.nh === nq) score += 15;
      if (d.ch) score += 1;
      if (d.p.u === 'index.html') score -= 2;
      out.push({ d, score });
    }
    out.sort((a, b) => b.score - a.score);
    return out;
  }

  /* Highlight terms in a piece of original text, matching on the normalized form. */
  function highlight(text, ts) {
    const map = [], chars = [];
    for (let i = 0; i < text.length; i++) { const n = norm(text[i]); for (const c of n) { chars.push(c); map.push(i); } }
    const hay = chars.join(''), on = new Uint8Array(text.length);
    for (const t of ts) { let i = -1; while ((i = hay.indexOf(t, i + 1)) >= 0) { for (let k = 0; k < t.length; k++) on[map[i + k]] = 1; } }
    let html = '', open = false;
    for (let i = 0; i < text.length; i++) {
      if (on[i] && !open) { html += '<mark>'; open = true; }
      if (!on[i] && open) { html += '</mark>'; open = false; }
      html += esc(text[i]);
    }
    return html + (open ? '</mark>' : '');
  }
  function snippet(d, ts) {
    let t = lang === 'es' && d.s.te ? d.s.te : d.s.t; if (!t) return '';
    let nt = norm(t);
    /* If the words only appear in the other language's text, show that one. */
    if (!ts.some(x => nt.includes(x))) { const o = t === d.s.t ? d.s.te : d.s.t; if (o && ts.some(x => norm(o).includes(x))) { t = o; nt = norm(o); } }
    let at = -1;
    for (const x of ts) { const i = nt.indexOf(x); if (i >= 0 && (at < 0 || i < at)) at = i; }
    if (at < 0) return esc(t.slice(0, 170)) + (t.length > 170 ? '…' : '');
    /* nt and t can differ slightly in length (accents); this is close enough for a window. */
    let a = Math.max(0, at - 60), b = Math.min(t.length, a + 190);
    if (a > 0) { const sp = t.indexOf(' ', a); if (sp > 0 && sp < at) a = sp + 1; }
    if (b < t.length) { const sp = t.lastIndexOf(' ', b); if (sp > at + 10) b = sp; }
    return (a > 0 ? '…' : '') + highlight(t.slice(a, b), ts) + (b < t.length ? '…' : '');
  }

  function run() {
    const t = T[lang], q = input.value.trim();
    if (!docs) return;
    if (!q) { list.innerHTML = ''; status.textContent = t.empty; return; }
    const ts = terms(q).flatMap(alts), hits = search(q), shown = hits.slice(0, MAX);
    status.textContent = hits.length ? t.count(shown.length, hits.length) : t.none(q);
    list.innerHTML = shown.map(({ d }) => {
      const s = d.s, kind = t.kinds[d.p.k] || d.p.k, path = s.p ? (t.paths[s.p] || s.p) : '';
      const es = lang === 'es', head = (es && s.he) || s.h, ctx = (es && s.ce) || s.c;
      const crumbs = [d.ptitle, ctx && ctx !== head ? ctx : ''].filter(Boolean).map(esc).join(' › ');
      const href = d.p.u + '?mwq=' + encodeURIComponent(q) + (s.h ? '&mwh=' + encodeURIComponent(s.h) : '') + (s.a ? '#' + encodeURIComponent(s.a) : '');
      return `<li><a href="${esc(href)}"><span class="where"><span class="kind">${esc(kind)}</span><span>${crumbs}</span>${path ? `<span>· ${esc(path)}</span>` : ''}</span>
<span class="head"${es && s.he ? ' lang="es"' : !es && s.he ? ' lang="en"' : ''}>${head ? highlight(head, ts) : esc(d.ptitle)}</span><span class="snip">${snippet(d, ts)}</span></a></li>`;
    }).join('');
  }

  function go(a) {
    const url = new URL(a.getAttribute('href'), location.href);
    const same = url.pathname === location.pathname;
    dlg.close();
    if (same) { history.replaceState(null, '', url.href); arrive(); }
    else location.href = url.href;
  }

  async function open(q) {
    if (!dlg) build();
    opener = document.activeElement;
    lang = getLang(); texts();
    if (!dlg.open) dlg.showModal();
    if (typeof q === 'string') input.value = q;
    input.focus(); input.select();
    if (!docs) {
      status.textContent = T[lang].loading;
      try { await loadIndex(); } catch (e) { status.textContent = T[lang].failed; return; }
    }
    run();
  }

  /* ---------- arriving on a page from a result: show the section, mark the first hit ---------- */
  function reveal(el) {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (n.tagName === 'DETAILS' && !n.open) n.open = true;
      if (n.hidden && n.getAttribute('role') === 'tabpanel') {
        const tab = document.querySelector(`[aria-controls="${n.id}"]`) || document.getElementById(n.getAttribute('aria-labelledby'));
        if (tab) tab.click();
        n.hidden = false;
      }
    }
  }
  function arrive() {
    const prm = new URLSearchParams(location.search), q = prm.get('mwq'), h = prm.get('mwh');
    if (!q && !h) return;
    const squash = x => norm(x).replace(/\s+/g, '');
    const nh = h ? squash(h) : '';
    const scope = (location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))) || document.body;
    let head = null;
    if (nh) {
      const heads = [...document.querySelectorAll('h1,h2,h3,h4')];
      /* the result link names the English heading; compare it with the heading's English text */
      const clean = el => { const c = el.cloneNode(true); c.querySelectorAll('.path, [lang^=es], .std-k').forEach(x => x.remove()); c.querySelectorAll('.std').forEach(x => x.before(' · ')); return squash(c.textContent); };
      head = heads.find(x => scope.contains(x) && clean(x) === nh) || heads.find(x => clean(x) === nh) || null;
    }
    const ts = q ? terms(q).flatMap(alts) : [];
    let target = head || (scope !== document.body ? scope : null);
    if (target) reveal(target); /* open its tab or <details> first, so its text is visible */
    const visible = el => !el.checkVisibility || el.checkVisibility();
    /* First text after the heading (or in the section) that contains a search word */
    if (ts.length) {
      const root = head ? document.body : scope;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script,style,nav,svg,textarea,.mw-search-ui,.reveal,[aria-hidden=true]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      if (head) w.currentNode = head;
      for (let n = w.nextNode(), seen = 0; n && seen < 4000; n = w.nextNode(), seen++) {
        const hay = norm(n.nodeValue), t = ts.find(t => hay.includes(t));
        if (!t) continue;
        if (!visible(n.parentElement)) { const d = n.parentElement.closest('details'); if (!d || d.open) continue; } /* skip the hidden language, keep closed <details> */
        /* map the normalized position back to the original text */
        const map = []; for (let i = 0; i < n.nodeValue.length; i++) for (const c of norm(n.nodeValue[i])) map.push(i);
        const i = hay.indexOf(t), from = map[i], to = map[i + t.length - 1] + 1;
        const r = document.createRange(); r.setStart(n, from); r.setEnd(n, to);
        const mk = document.createElement('mark'); mk.className = 'mw-hit';
        try { r.surroundContents(mk); target = mk; } catch (e) {}
        break;
      }
    }
    if (!target) return;
    if (!document.getElementById('mw-hit-css')) { const s = document.createElement('style'); s.id = 'mw-hit-css'; s.textContent = 'mark.mw-hit{background:var(--brass-soft);color:inherit;font-weight:700;text-decoration:underline;text-decoration-color:var(--brass);outline:2px solid var(--brass);border-radius:3px;transition:outline-color 2s}mark.mw-hit.fade{outline-color:transparent}'; document.head.appendChild(s); }
    reveal(target);
    requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (target.tagName === 'MARK') setTimeout(() => target.classList.add('fade'), 2500);
    });
  }

  window.MWSearch = { open, arrive, norm, terms };
})();
