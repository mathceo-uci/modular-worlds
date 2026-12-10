/* Modular Worlds web book: the Travel Journal (Diario de viaje), EN/ES.
   A per-student journal kept in this browser's localStorage (key 'mw-journal'), no login.
   book.js loads this file on every page. It quietly collects stamps as a student travels:
     visit    a chapter (island) or a lab/room page was opened
     creature the chapter's field-guide creature came into view
     video    an episode or ship's log video was played
     tried    the student used an activity (any click or typing inside a section with a heading)
     solved   a puzzle reported itself solved (pages call MW.stamp('solved', id, {en, es}))
   Per chapter it also keeps which sections were reached and which Check-yourself answers were
   right. Prophecy, Vault, Proof Lab and Casebook choices already live in their own mw-* keys;
   the journal page reads them, and export/import carries every mw-* key along.
   Nothing here measures speed or ranks anyone: stamps only record that a place was visited. */
(() => {
  if (window.MWJournal) return;
  const KEY = 'mw-journal';
  const lang = () => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } };
  const T = (en, es) => lang() === 'es' ? es : en;
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  const ISLANDS = [
    { n: 0, page: 'ch0', en: 'L\'Esame d\'Ingresso', es: 'El Examen de Entrada' },
    { n: 1, page: 'ch1', en: 'Mojadito, Porto di Casa', es: 'Mojadito, Puerto de Origen' },
    { n: 2, page: 'ch2', en: 'Baia dell\'Ammoniaca', es: 'Bahía Amoníaco' },
    { n: 3, page: 'ch3', en: "La Forgia di Euclide", es: 'La Forja de Euclides' },
    { n: 4, page: 'ch4', en: 'Il Delta Diofanteo', es: 'El Delta Diofántico' },
    { n: 5, page: 'ch5', en: 'Le Vette Prime', es: 'Los Picos Primos' },
    { n: 6, page: 'ch6', en: 'Il Porto dell\'Orologio', es: 'El Puerto del Reloj' },
    { n: 7, page: 'ch7', en: 'Le Isole del Calendario', es: 'Las Islas del Calendario' },
    { n: 8, page: 'ch8', en: "Il Faro di Fermat", es: 'El Faro de Fermat' },
    { n: 9, page: 'ch9', en: 'Maree Segrete', es: 'Mareas Secretas' },
    { n: 10, page: 'ch10', en: 'Ritorno sulla Terra', es: 'Regreso a la Tierra' }
  ];
  const ROOMS = [
    { page: 'lab', en: 'Il Laboratorio delle Dimostrazioni', es: 'El Laboratorio de Pruebas' },
    { page: 'field', en: 'La Stazione sul Campo', es: 'La Estación de Campo' },
    { page: 'practice', en: 'Il Mazzo di Esercizi', es: 'El Mazo de Práctica' },
    { page: 'spinner', en: 'La Calcolatrice a Ruota', es: 'La ruleta calculadora' },
    { page: 'studio', en: 'Lo Studio degli Artisti', es: 'El Estudio de los Artistas' },
    { page: 'sound', en: 'La Sala del Suono', es: 'La Sala de Sonido' },
    { page: 'poets', en: "L'Angolo dei Poeti", es: 'El Rincón de los Poetas' },
    { page: 'workshop', en: 'L\'Officina', es: 'El Taller' },
    { page: 'games', en: 'La Sala Giochi', es: 'La Sala de Juegos' },
    { page: 'cipher', en: 'La Sala dei Cifrari', es: 'La Sala de Cifras' },
    { page: 'observatory', en: 'L\'Osservatorio', es: 'El Observatorio' }
  ];

  /* ---------- storage ---------- */
  const blank = () => ({ v: 1, name: '', started: today(), stamps: {}, pages: {}, notes: {} });
  function load() {
    let j = null;
    try { j = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!j || typeof j !== 'object') return blank();
    return Object.assign(blank(), j, { stamps: j.stamps || {}, pages: j.pages || {}, notes: j.notes || {} });
  }
  let J = load();
  const listeners = new Set();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(J)); } catch (e) {}
    try { badge(); } catch (e) {}
    listeners.forEach(fn => { try { fn(J); } catch (e) {} });
  }
  /* another tab changed the journal: pick it up */
  window.addEventListener('storage', e => { if (e.key === KEY) { J = load(); try { badge(); } catch (er) {} listeners.forEach(fn => { try { fn(J); } catch (er) {} }); } });

  const pageId = (() => { const f = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, ''); return f || 'index'; })();
  const pg = id => (J.pages[id] = J.pages[id] || {});

  /* stamp(kind, id, info): info = {en, es, img?, page?}. Returns true if it is new. */
  const LOUD = { visit: 1, creature: 1, solved: 1 };
  function stamp(kind, id, info = {}) {
    const k = kind + ':' + id;
    if (J.stamps[k]) return false;
    J.stamps[k] = Object.assign({ d: today(), page: pageId }, info);
    save();
    if (LOUD[kind]) toast(info);
    return true;
  }

  /* ---------- export / import ---------- */
  const extKeys = () => { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^mw-/.test(k) && k !== KEY && k !== 'mw-lang') out.push(k); } } catch (e) {} return out.sort(); };
  function bundle() {
    const ext = {};
    extKeys().forEach(k => { try { ext[k] = localStorage.getItem(k); } catch (e) {} });
    return { app: 'modular-worlds-journal', v: 1, saved: new Date().toISOString(), journal: J, ext };
  }
  const b64u = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = str => { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  async function pipe(bytes, stream) { const r = new Blob([bytes]).stream().pipeThrough(stream); return new Uint8Array(await new Response(r).arrayBuffer()); }
  /* travel code: MW1. + deflate + base64url (MW0. when the browser cannot compress) */
  async function toCode() {
    const raw = new TextEncoder().encode(JSON.stringify(bundle()));
    if (window.CompressionStream) { try { return 'MW1.' + b64u(await pipe(raw, new CompressionStream('deflate-raw'))); } catch (e) {} }
    return 'MW0.' + b64u(raw);
  }
  async function parse(text) {
    text = String(text || '').trim();
    let obj;
    if (text.startsWith('{')) obj = JSON.parse(text);
    else {
      const t = text.replace(/\s+/g, '');
      if (t.startsWith('MW1.')) {
        if (!window.DecompressionStream) throw new Error('browser troppo vecchio');
        obj = JSON.parse(new TextDecoder().decode(await pipe(unb64u(t.slice(4)), new DecompressionStream('deflate-raw'))));
      } else if (t.startsWith('MW0.')) obj = JSON.parse(new TextDecoder().decode(unb64u(t.slice(4))));
      else throw new Error('non è un diario');
    }
    if (!obj || obj.app !== 'modular-worlds-journal' || !obj.journal) throw new Error('non è un diario');
    return obj;
  }
  /* merge two values: arrays join, objects merge key by key, otherwise the local value stays */
  function mergeVal(a, b) {
    if (a === undefined || a === null || a === '') return b;
    if (b === undefined || b === null) return a;
    if (Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b].map(x => JSON.stringify(x)))].map(x => JSON.parse(x));
    if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      const o = Object.assign({}, a);
      for (const k of Object.keys(b)) o[k] = mergeVal(a[k], b[k]);
      return o;
    }
    return a;
  }
  /* bring a journal in: stamps keep the earliest date, notes that differ are both kept */
  function merge(obj) {
    const inc = obj.journal, mine = J;
    const out = blank();
    out.name = mine.name || inc.name || '';
    out.started = [mine.started, inc.started].filter(Boolean).sort()[0] || today();
    out.stamps = Object.assign({}, inc.stamps || {}, mine.stamps);
    for (const k of Object.keys(inc.stamps || {})) if (mine.stamps[k] && inc.stamps[k].d < mine.stamps[k].d) out.stamps[k] = Object.assign({}, mine.stamps[k], { d: inc.stamps[k].d });
    out.pages = mergeVal(mine.pages, inc.pages || {});
    const notes = Object.assign({}, inc.notes || {});
    for (const [k, v] of Object.entries(mine.notes)) {
      const w = notes[k];
      notes[k] = !w || w.trim() === v.trim() || v.includes(w) ? v : !v.trim() || w.includes(v) ? w : v + '\n\n— ' + T('portato da un altro diario', 'traído de otro diario') + ' —\n' + w;
    }
    out.notes = notes;
    J = out; save();
    for (const [k, v] of Object.entries(obj.ext || {})) {
      if (!/^mw-/.test(k) || k === KEY || k === 'mw-lang') continue;
      let local = null; try { local = localStorage.getItem(k); } catch (e) {}
      let val = v;
      if (local !== null) { try { val = JSON.stringify(mergeVal(JSON.parse(local), JSON.parse(v))); } catch (e) { val = local; } }
      try { localStorage.setItem(k, val); } catch (e) {}
    }
  }
  function clearAll() {
    extKeys().forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    J = blank(); save();
  }

  /* ---------- toast: a quiet note when a new stamp lands ---------- */
  let toastEl = null, toastTimer = 0;
  function toast(info) {
    if (pageId === 'journal' || !document.body) return;
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'mw-jt';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    const label = (lang() === 'es' ? info.es : info.en) || info.en || '';
    toastEl.innerHTML = `<span class="mw-jt-s" aria-hidden="true">${ICON}</span><span><b></b><br><a href="journal.html"></a></span>`;
    toastEl.querySelector('b').textContent = T('Nuovo timbro nel tuo diario di viaggio', 'Nuevo sello en tu diario de viaje');
    toastEl.querySelector('a').textContent = label;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 5200);
    badge();
  }

  /* ---------- top-bar button ---------- */
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3.5h11.5a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M5 18.5a2 2 0 0 1 2-2h11.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6.5v6M9 9.5h6" stroke="currentColor" stroke-width="1.2"/></svg>';
  const count = () => Object.keys(J.stamps).length;
  /* the button carries the student's first name once they write it in the journal:
     "Andrés's Journal" / "Diario de Andrés"; on phones the name part hides to keep it short */
  const first = () => (J.name || '').trim().split(/\s+/)[0].slice(0, 18);
  function badge() {
    const a = document.querySelector('.mw-journal-btn'); if (!a) return;
    const n = first(), es = lang() === 'es', l = a.querySelector('.lbl');
    l.textContent = '';
    const who = document.createElement('span'); who.className = 'mw-jw';
    const word = document.createTextNode(es ? 'Diario' : 'Diario');
    if (n) {
      who.textContent = es ? ' de ' + n : n + ' · ';
      es ? l.append(word, who) : l.append(who, word);
    } else l.append(word);
    a.querySelector('.ct').textContent = count();
    const title = n ? (es ? `Diario de viaje de ${n}` : `${n}: diario di viaggio`) : T('Diario di viaggio', 'Diario de viaje');
    a.setAttribute('aria-label', `${title}: ${count()} ${es ? 'sellos' : 'timbri'}`);
  }
  function addButton() {
    if (document.querySelector('.mw-journal-btn')) return badge();
    const st = document.createElement('style');
    st.textContent = '.mw-journal-btn{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 12px;margin:2px 0;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--mute)!important;font-size:15px;text-decoration:none}' +
      '.mw-journal-btn:hover,.mw-journal-btn:focus-visible{color:var(--sea)!important;border-color:var(--sea)}.mw-journal-btn svg{width:17px;height:17px}' +
      '.mw-journal-btn .ct{font:700 12px Roboto,sans-serif;min-width:20px;padding:1px 6px;border-radius:999px;background:var(--brass-soft);color:var(--ink);text-align:center}' +
      '.mw-journal-btn .mw-jw{display:inline-block;max-width:11em;overflow:hidden;text-overflow:ellipsis;white-space:pre;vertical-align:bottom}@media(max-width:600px){.mw-journal-btn .mw-jw{display:none}}' +
      '.mw-journal-btn[aria-current=page]{color:var(--sea)!important;border-color:var(--sea)}' +
      '.mw-jt{position:fixed;left:50%;bottom:18px;transform:translate(-50%,140%);z-index:30;display:flex;gap:12px;align-items:center;max-width:min(92vw,440px);padding:12px 16px;border-radius:14px;background:var(--bg);color:var(--ink);border:2px solid var(--brass);box-shadow:0 8px 28px rgba(0,0,0,.22);font-size:15px;line-height:1.35;transition:transform .35s}' +
      '.mw-jt.on{transform:translate(-50%,0)}.mw-jt-s{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:2px dashed var(--brass);color:var(--brass);transform:rotate(-8deg)}.mw-jt-s svg{width:24px;height:24px}' +
      '@media(prefers-reduced-motion:reduce){.mw-jt{transition:none}}@media print{.mw-jt,.mw-journal-btn{display:none!important}}';
    document.head.appendChild(st);
    const a = document.createElement('a');
    a.className = 'mw-journal-btn';
    a.href = 'journal.html';
    a.innerHTML = ICON + '<span class="lbl"></span><span class="ct" aria-hidden="true"></span>';
    if (pageId === 'journal') a.setAttribute('aria-current', 'page');
    const bar = document.querySelector('nav.toc .wrap');
    const after = bar && (bar.querySelector('.mw-search-btn') || bar.querySelector('.brand'));
    if (after) after.after(a);
    else if (bar) bar.prepend(a);
    else { a.style.cssText = 'position:fixed;top:10px;right:120px;z-index:20'; document.body.appendChild(a); }
    badge();
  }
  /* ---------- Chapters menu: hover, click, tap or keyboard opens a list of the islands ----------
     The top bar scrolls sideways on small screens, so the list is placed with position:fixed
     under its button instead of inside the bar (where it would be clipped). */
  function addChapters() {
    const bar = document.querySelector('nav.toc .wrap'); if (!bar || document.querySelector('.mw-ch-btn')) return;
    const st = document.createElement('style');
    st.textContent = '.mw-ch-btn{flex:none;display:inline-flex;align-items:center;gap:4px;min-height:0;padding:6px 0;border:0;border-radius:0;background:none;color:var(--mute);font:inherit;font-size:15px;cursor:pointer}' +
      '.mw-ch-btn:hover,.mw-ch-btn:focus-visible,.mw-ch-btn[aria-expanded=true]{color:var(--sea)}.mw-ch-btn svg{width:12px;height:12px;transition:transform .2s}.mw-ch-btn[aria-expanded=true] svg{transform:rotate(180deg)}' +
      '.mw-ch-menu{position:fixed;z-index:40;min-width:290px;max-width:calc(100vw - 16px);max-height:calc(100vh - 80px);overflow:auto;margin:0;padding:6px;list-style:none;background:var(--bg);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:15px}' +
      '.mw-ch-menu[hidden]{display:none}.mw-ch-menu a,.mw-ch-menu .soon{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:8px;text-decoration:none;color:var(--ink)}' +
      '.mw-ch-menu a:hover,.mw-ch-menu a:focus-visible{background:var(--sea-soft);outline:none}.mw-ch-menu a:focus-visible{box-shadow:inset 0 0 0 2px var(--ember)}' +
      '.mw-ch-menu .n{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--sea);color:var(--bg);font:700 13px Roboto,sans-serif}' +
      '.mw-ch-menu .soon{color:var(--mute)}.mw-ch-menu .soon .n{background:var(--panel);color:var(--mute);border:1px dashed var(--line)}' +
      '.mw-ch-menu a[aria-current=page]{font-weight:700}.mw-ch-menu .seen{margin-left:auto;font-size:13px;color:var(--mute)}.mw-ch-menu .all{border-bottom:1px solid var(--line);border-radius:8px 8px 0 0;margin-bottom:4px;color:var(--sea)}' +
      '@media(prefers-reduced-motion:reduce){.mw-ch-btn svg{transition:none}}@media print{.mw-ch-menu{display:none!important}}';
    document.head.appendChild(st);
    const old = [...bar.querySelectorAll('a')].find(a => /^(Chapters|Capítulos)$/.test(a.textContent.trim()));
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mw-ch-btn'; b.id = 'mw-ch-btn';
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mw-ch-menu');
    b.innerHTML = '<span class="lbl"></span><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const mapHref = pageId === 'index' ? '#map' : 'index.html#map';
    if (old) old.replaceWith(b);
    else { const after = bar.querySelector('.mw-journal-btn') || bar.querySelector('.mw-search-btn') || bar.querySelector('.brand'); after ? after.after(b) : bar.prepend(b); }
    const m = document.createElement('ul');
    m.className = 'mw-ch-menu'; m.id = 'mw-ch-menu'; m.hidden = true;
    m.setAttribute('aria-labelledby', 'mw-ch-btn');
    document.body.appendChild(m);
    const fill = () => {
      b.querySelector('.lbl').textContent = T('Capitoli', 'Capítulos');
      m.innerHTML = `<li><a class="all" href="${mapHref}"></a></li>` + ISLANDS.map(i => i.page
        ? `<li><a href="${i.page}.html"${i.page === pageId ? ' aria-current="page"' : ''}><span class="n" aria-hidden="true">${i.n}</span><span class="t"></span>${J.stamps['visit:' + i.page] ? '<span class="seen"></span>' : ''}</a></li>`
        : `<li><span class="soon"><span class="n" aria-hidden="true">${i.n}</span><span class="t"></span></span></li>`).join('');
      m.querySelector('.all').textContent = T('La mappa del viaggio: tutti i capitoli', 'El mapa del viaje: todos los capítulos');
      m.querySelectorAll('li').forEach((li, k) => { if (!k) return; const i = ISLANDS[k - 1], t = li.querySelector('.t');
        t.textContent = `${T('Capitolo', 'Capítulo')} ${i.n}: ${pick(i)}` + (i.page ? '' : T(' (coming)', ' (próximamente)'));
        const sn = li.querySelector('.seen'); if (sn) sn.textContent = T('✓ visitato', '✓ visitado'); });
    };
    const items = () => [...m.querySelectorAll('a')];
    let hideT = 0;
    const place = () => { const r = b.getBoundingClientRect(), w = m.offsetWidth;
      m.style.top = Math.round(r.bottom + 4) + 'px'; m.style.left = Math.round(Math.max(8, Math.min(r.left - 10, innerWidth - w - 8))) + 'px'; };
    const open = focus => { clearTimeout(hideT); if (m.hidden) { fill(); m.hidden = false; b.setAttribute('aria-expanded', 'true'); } place();
      if (focus === 'first') items()[0].focus(); else if (focus === 'last') items().slice(-1)[0].focus(); };
    const close = back => { clearTimeout(hideT); if (m.hidden) return; m.hidden = true; b.setAttribute('aria-expanded', 'false'); if (back) b.focus(); };
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let hoverAt = 0;
    b.addEventListener('click', () => m.hidden ? open() : Date.now() - hoverAt < 700 ? open() : close());
    b.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open('first'); } else if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); } else if (e.key === 'Escape') close(true); });
    m.addEventListener('keydown', e => {
      const list = items(), k = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(k + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(k - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
    });
    m.addEventListener('focusout', e => { if (!m.contains(e.relatedTarget) && e.relatedTarget !== b) close(); });
    m.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    [b, m].forEach(el => {
      el.addEventListener('mouseenter', () => { if (fine.matches) { if (m.hidden) hoverAt = Date.now(); open(); } });
      el.addEventListener('mouseleave', () => { if (fine.matches) { clearTimeout(hideT); hideT = setTimeout(() => close(), 250); } });
    });
    document.addEventListener('pointerdown', e => { if (!m.hidden && !m.contains(e.target) && !b.contains(e.target)) close(); });
    window.addEventListener('resize', () => close());
    window.addEventListener('scroll', () => { if (!m.hidden) place(); }, { passive: true });
    bar.addEventListener('scroll', () => close(), { passive: true });
    fill();
  }
  const pick = o => (lang() === 'es' ? o.es : o.en) || o.en;

  /* the language buttons on bilingual pages: keep the label in step */
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => { badge(); const c = document.querySelector('.mw-ch-btn .lbl'); if (c) c.textContent = T('Capitoli', 'Capítulos'); }, 0); });

  /* ---------- what the journal watches on each page ---------- */
  const isle = ISLANDS.find(i => i.page === pageId);
  const room = ROOMS.find(r => r.page === pageId);
  const textOf = (h, l) => {
    const s = h.querySelector(`[lang=${l}]`), c = (s || h).cloneNode(true);
    c.querySelectorAll('.path,.std,.pz-tag,.small' + (s ? '' : ',[lang]')).forEach(x => x.remove());
    return c.textContent.replace(/\s+/g, ' ').trim();
  };
  const headingNames = h => { const en = textOf(h, 'en'), es = h.querySelector('[lang=es]') ? textOf(h, 'es') : en; return { en, es }; };

  function watch() {
    if (isle) stamp('visit', isle.page, { en: `Capitolo ${isle.n}: ${isle.en}`, es: `Capítulo ${isle.n}: ${isle.es}` });
    else if (room) stamp('visit', room.page, { en: room.en, es: room.es });

    /* sections reached (chapters): the targets of the chapter's own section links */
    if (isle) {
      const P = pg(isle.page);
      const ids = [...document.querySelectorAll('nav.toc a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => id && document.getElementById(id));
      P.nsec = ids.length;
      P.sec = P.sec || {};
      P.ncy = document.querySelectorAll('.cyq').length;
      P.cy = P.cy || {};
      save();
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(en => {
          if (!en.isIntersecting) return;
          const id = en.target.id; io.unobserve(en.target);
          if (!P.sec[id]) { P.sec[id] = 1; save(); }
        }), { rootMargin: '0px 0px -45% 0px' });
        ids.forEach(id => { if (!P.sec[id]) io.observe(document.getElementById(id)); });
      }
      /* Check yourself: practice.js marks a right answer with class "ok" on .fb */
      document.querySelectorAll('.cyq').forEach((q, i) => {
        const fb = q.querySelector('.fb'); if (!fb) return;
        const id = (q.querySelector('input') || {}).id || 'q' + i;
        new MutationObserver(() => { if (fb.classList.contains('ok') && !P.cy[id]) { P.cy[id] = 1; save(); } }).observe(fb, { attributes: true, attributeFilter: ['class'] });
      });
      /* prophecies on this island (cards are drawn by the page script, so count after load) */
      const countProph = () => { const n = document.querySelectorAll('#prophecies .card fieldset').length; if (n && P.nproph !== n) { P.nproph = n; save(); } };
      document.readyState === 'complete' ? setTimeout(countProph, 300) : window.addEventListener('load', () => setTimeout(countProph, 300));
    }

    /* the field-guide creature */
    document.querySelectorAll('aside.fguide').forEach(fg => {
      const h = fg.querySelector('h3'); if (!h || !('IntersectionObserver' in window)) return;
      const en = (h.firstChild && h.firstChild.textContent || h.textContent).replace(/^Field guide:\s*/i, '').trim();
      const h4 = fg.querySelector('details.es h4');
      const es = h4 ? (h4.firstChild && h4.firstChild.textContent || h4.textContent).replace(/^Guía de campo:\s*/i, '').trim() : en;
      const img = fg.querySelector('img');
      const io = new IntersectionObserver(list => list.forEach(x => {
        if (!x.isIntersecting) return; io.disconnect();
        stamp('creature', pageId, { en, es, img: img ? img.getAttribute('src') : '', alt: img ? img.getAttribute('alt') : '', ch: isle ? isle.n : null });
      }), { threshold: 0.35 });
      io.observe(fg);
    });

    /* videos: episode and ship's log */
    document.addEventListener('play', e => {
      const v = e.target; if (!(v instanceof HTMLVideoElement)) return;
      const src = (v.querySelector('source') || v).getAttribute('src') || '';
      const m = src.match(/(ep|log)(\d+)(?:-(en|es))?\.mp4/); if (!m) return;
      const ep = m[1] === 'ep';
      stamp('video', m[1] + m[2], { en: ep ? `Episodio ${m[2]}` : `Diario di bordo ${m[2]}`, es: ep ? `Episodio ${m[2]}` : `Bitácora del barco ${m[2]}`, ch: +m[2] });
    }, true);

    /* activities tried: the first click or typing inside a section that has a heading */
    const tried = e => {
      const t = e.target; if (!t || !t.closest) return;
      if (!t.closest('button, input, select, textarea, [role=gridcell], canvas, svg, summary')) return;
      if (t.closest('nav.toc, .mw-jt, .mw-search-ui, .pager, footer')) return;
      let el = t, sec = null;
      while (el && el !== document.body) { if (el.id && el.querySelector('h2')) { sec = el; break; } el = el.parentElement; }
      if (!sec) return;
      const h = sec.querySelector('h2'), names = headingNames(h);
      if (!names.en) return;
      const where = isle ? { en: `Cap. ${isle.n}`, es: `Cap. ${isle.n}` } : room ? { en: room.en, es: room.es } : { en: document.title, es: document.title };
      stamp('tried', pageId + '#' + sec.id, { en: names.en, es: names.es, wen: where.en, wes: where.es, href: pageId + '.html#' + sec.id });
    };
    document.addEventListener('click', tried, true);
    document.addEventListener('input', tried, true);
  }

  /* ---------- public ---------- */
  const API = {
    ISLANDS, ROOMS, KEY, pageId,
    get: () => J,
    save,
    set(fn) { fn(J); save(); },
    stamp, toCode, parse, merge, bundle, clearAll, onChange: fn => listeners.add(fn), lang, T, today
  };
  window.MWJournal = API;
  window.MW = window.MW || {};
  const queued = (window.MW._jq || []).splice(0);
  window.MW.stamp = (kind, id, info) => { try { return stamp(kind, id, info); } catch (e) { return false; } };
  queued.forEach(a => window.MW.stamp(...a));

  const start = () => { addButton(); try { addChapters(); } catch (e) {} try { watch(); } catch (e) {} };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
