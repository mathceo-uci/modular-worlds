/* Modular Worlds web book: shared helpers (prophecy cards, Python cells, small math). */
window.MW = (() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  function egcd(a, b) { if (b === 0) return [a, 1, 0]; const [g, x, y] = egcd(b, a % b); return [g, y, x - Math.floor(a / b) * y]; }
  const mod = (a, m) => ((a % m) + m) % m;

  function store(key) {
    let data = {};
    try { data = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
    return { data, save() { try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {} } };
  }

  /* Prophecy cards: list of {id, t (text), s (where it is settled)} */
  const OPTS = ['Sicuri al 100% che sia vera', 'Pensiamo che sia vera', 'Pensiamo che si romperà', 'Sicuri al 100% che sia falsa'];
  function cards(el, list, key, label) {
    const st = store(key);
    el.innerHTML = list.map((p, i) => `<div class="card"><div class="tag">${esc(label ? label(i, p) : 'Profezia ' + (i + 1))}</div><p>${esc(p.t)}</p>
      <fieldset><legend class="small">Quanto è sicuro il tuo equipaggio?</legend>${OPTS.map((o, j) => `<label><input type="radio" name="${esc(p.id)}" value="${j}" ${st.data[p.id] == j ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</fieldset>
      <div class="settle">${esc(p.s)}</div></div>`).join('');
    el.addEventListener('change', e => { if (e.target.name) { st.data[e.target.name] = e.target.value; st.save(); } });
  }

  /* Python cells (Pyodide, loaded on first Run). list of {t (title), c (code)}; setup: code run once before any cell. */
  let py = null, loading = null;
  async function getPy(status) {
    if (py) return py;
    if (!loading) {
      if (status) status.textContent = 'Caricamento di Python…';
      loading = (async () => {
        for (let i = 0; i < 50 && !window.loadPyodide; i++) await new Promise(r => setTimeout(r, 200));
        if (!window.loadPyodide) throw new Error('Impossibile caricare Python. Controlla la connessione e riprova.');
        py = await window.loadPyodide();
        if (status) status.textContent = 'Python è pronto.';
        return py;
      })().catch(err => { loading = null; throw err; });
    }
    return loading;
  }
  function cells(el, list, opts = {}) {
    const status = opts.status || null;
    el.innerHTML = list.map((c, i) => `<div class="cell"><div class="bar"><b>${esc(c.t)}</b><span class="row"><button class="primary" data-run="${i}">Esegui</button><button data-reset="${i}">Reimposta</button></span></div>
      <textarea id="${el.id}-c${i}" spellcheck="false" aria-label="${esc(c.t)}, Python code">${esc(c.c)}</textarea><pre id="${el.id}-o${i}" aria-live="polite"></pre></div>`).join('');
    let setupDone = false;
    el.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset !== undefined) { const i = +b.dataset.reset; $(`#${el.id}-c${i}`).value = list[i].c; $(`#${el.id}-o${i}`).textContent = ''; return; }
      if (b.dataset.run === undefined) return;
      const i = +b.dataset.run, out = $(`#${el.id}-o${i}`);
      out.className = ''; out.textContent = 'In esecuzione…';
      try {
        const p = await getPy(status);
        let buf = '';
        p.setStdout({ batched: s => { buf += s + '\n'; } });
        p.setStderr({ batched: s => { buf += s + '\n'; } });
        if (opts.setup && !setupDone) { await p.runPythonAsync(opts.setup); setupDone = true; }
        await p.runPythonAsync($(`#${el.id}-c${i}`).value);
        out.textContent = buf || '(nessun output)';
      } catch (err) {
        out.className = 'err';
        out.textContent = String(err.message || err).split('\n').slice(-6).join('\n');
      }
    });
  }

  /* Redraw hooks when the theme changes */
  function onTheme(fn) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', fn);
    new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* Corner resize handle for a grid: drag it (or press the arrow keys on it) to add or
     remove one column/row at a time. btn = a <button class="mw-grip"> in the page (its
     aria-label is translated with the page). opt: get() -> [cols, rows]; set(cols, rows);
     cell() -> [px per column, px per row]; min, max = [cols, rows]; label(cols, rows) -> tip text (default "cols × rows"). */
  function resizeHandle(btn, opt) {
    if (!btn) return;
    if (!btn.querySelector('svg')) btn.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 17L17 6M11 17L17 11M15.5 17L17 15.5"/></svg>');
    let tip = btn.parentNode.querySelector('.mw-grip-tip');
    if (!tip) { tip = document.createElement('span'); tip.className = 'mw-grip-tip'; tip.setAttribute('aria-hidden', 'true'); btn.after(tip); }
    let drag = null, t = null;
    const show = () => {
      const [c, r] = opt.get(); tip.textContent = opt.label ? opt.label(c, r) : `${c} × ${r}`; tip.classList.add('show');
      clearTimeout(t); if (!drag) t = setTimeout(() => tip.classList.remove('show'), 900);
    };
    const to = (c, r) => {
      c = Math.max(opt.min[0], Math.min(opt.max[0], c)); r = Math.max(opt.min[1], Math.min(opt.max[1], r));
      const [c0, r0] = opt.get(); if (c !== c0 || r !== r0) opt.set(c, r); show();
    };
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); btn.setPointerCapture(e.pointerId);
      const [c, r] = opt.get(); drag = { x: e.clientX, y: e.clientY, c, r, px: opt.cell() };
      btn.classList.add('drag'); document.body.classList.add('mw-gripping'); show();
    });
    btn.addEventListener('pointermove', e => {
      if (!drag) return;
      to(drag.c + Math.round((e.clientX - drag.x) / drag.px[0]), drag.r + Math.round((e.clientY - drag.y) / drag.px[1]));
    });
    const end = () => { if (!drag) return; drag = null; btn.classList.remove('drag'); document.body.classList.remove('mw-gripping'); show(); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, end));
    btn.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return; e.preventDefault(); const [c, r] = opt.get(); to(c + d[0], r + d[1]);
    });
  }

  return { $, esc, css, gcd, lcm, egcd, mod, store, cards, cells, onTheme, resizeHandle };
})();

/* Search the whole book: a Search button in the top bar on every page, plus / or Ctrl+K.
   The search code (search.js) and its index (search-index.js) load only when first used. */
(() => {
  const here = (document.currentScript && document.currentScript.src) || '';
  const base = here.slice(0, here.lastIndexOf('/') + 1);
  window.MW_SEARCH_BASE = base;
  let loading = null;
  const load = () => loading || (loading = new Promise((res, rej) => {
    if (window.MWSearch) return res(window.MWSearch);
    const s = document.createElement('script');
    s.src = base + 'search.js';
    s.onload = () => res(window.MWSearch);
    s.onerror = () => { loading = null; rej(new Error('search.js did not load')); };
    document.head.appendChild(s);
  }));
  const open = q => load().then(S => S.open(q)).catch(() => {});
  const es = () => { try { return document.documentElement.lang.slice(0, 2) === 'es'; } catch (e) { return false; } };
  function addButton() {
    if (document.querySelector('.mw-search-btn')) return;
    const st = document.createElement('style');
    st.textContent = '.mw-search-btn{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 12px;margin:2px 0;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--mute);font:inherit;font-size:15px;cursor:pointer}' +
      '.mw-search-btn:hover,.mw-search-btn:focus-visible{color:var(--sea);border-color:var(--sea)}.mw-search-btn svg{width:16px;height:16px}' +
      '.mw-search-btn kbd{font:12px "Roboto Mono",monospace;border:1px solid var(--line);border-radius:4px;padding:0 4px}@media(max-width:600px){.mw-search-btn kbd{display:none}}';
    document.head.appendChild(st);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mw-search-btn';
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-keyshortcuts', '/ Control+K'); // i18n:skip
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span class="lbl"></span><kbd aria-hidden="true">/</kbd>';
    b.querySelector('.lbl').textContent = es() ? 'Buscar' : 'Cerca';
    b.addEventListener('click', () => open());
    const bar = document.querySelector('nav.toc .wrap');
    const brand = bar && bar.querySelector('.brand');
    if (brand) brand.after(b);
    else if (bar) bar.prepend(b);
    else { b.style.cssText = 'position:fixed;top:10px;right:12px;z-index:20'; document.body.appendChild(b); }
  }
  document.addEventListener('keydown', e => {
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey) { e.preventDefault(); open(); }
    else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
  });
  const start = () => {
    addButton();
    const p = new URLSearchParams(location.search);
    if (p.has('mwq') || p.has('mwh')) {
      const go = () => load().then(S => S.arrive()).catch(() => {});
      document.readyState === 'complete' ? setTimeout(go, 50) : window.addEventListener('load', () => setTimeout(go, 50));
    }
    if (p.has('search')) open(p.get('search'));
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

/* Travel journal: journal.js keeps each student's stamps and notes in this browser (no login)
   and adds a Journal button to the top bar. Pages may call MW.stamp(kind, id, {en, es}) at any
   time; calls made before journal.js arrives wait in a queue. */
(() => {
  window.MW = window.MW || {};
  if (window.MWJournal) { MW.stamp = window.MWJournal.stamp; return; }
  if (!MW.stamp) MW.stamp = (...a) => { (MW._jq = MW._jq || []).push(a); return false; };
  const s = document.createElement('script');
  s.src = (window.MW_SEARCH_BASE || '') + 'journal.js?v=b6801dcd77';
  document.head.appendChild(s);
})();

/* Language editions: English in the root folder, Latin American Spanish in es/, Italian in it/,
   Brazilian Portuguese in pt/ (built by tools/i18n.py from the English pages). A menu in the top
   bar opens the same page in another edition; the choice is remembered (mw-ed) so links into
   the book open in the reader's language. */
(() => {
  const EDS = [['en', 'English'], ['es', 'Español'], ['it', 'Italiano'], ['pt', 'Português']]; // i18n:skip (each language in its own words)
  const here = (document.documentElement.lang || 'en').slice(0, 2);
  const parts = location.pathname.split('/');
  const page = parts.pop() || 'index.html';
  const inEd = here !== 'en';
  const urlFor = ed => (inEd ? '../' : '') + (ed === 'en' ? '' : ed + '/') + page + location.search + location.hash;
  let pref = null;
  try { pref = localStorage.getItem('mw-ed'); } catch (e) {}
  if (pref && pref !== here && EDS.some(e => e[0] === pref) && !/[?&]ed=stay\b/.test(location.search)) {
    location.replace(urlFor(pref)); return;
  }
  function addMenu() {
    if (document.querySelector('.mw-ed')) return;
    const st = document.createElement('style');
    st.textContent = '.mw-ed{flex:none;display:inline-flex;align-items:center;margin:2px 0}.mw-ed select{min-height:34px;padding:0 8px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--mute);font:inherit;font-size:15px;cursor:pointer}' +
      '.mw-ed select:hover,.mw-ed select:focus-visible{color:var(--sea);border-color:var(--sea)}' +
      /* the old EN/ES switches inside labs and games: the edition now sets the language */
      '.wi-lang,.pz-lang,.sp-lang,.jl-lang,#mw-search-lang{display:none!important}';
    document.head.appendChild(st);
    const box = document.createElement('label');
    box.className = 'mw-ed';
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Language · Idioma · Lingua'); // i18n:skip
    sel.innerHTML = EDS.map(([v, n]) => `<option value="${v}" lang="${v}"${v === here ? ' selected' : ''}>${n}</option>`).join('');
    sel.addEventListener('change', () => {
      try { localStorage.setItem('mw-ed', sel.value); } catch (e) {}
      location.href = urlFor(sel.value);
    });
    box.appendChild(sel);
    const bar = document.querySelector('nav.toc .wrap');
    const after = bar && (bar.querySelector('.mw-search-btn') || bar.querySelector('.brand'));
    if (after) after.after(box);
    else if (bar) bar.prepend(box);
    else { box.style.cssText = 'position:fixed;top:10px;right:120px;z-index:20'; document.body.appendChild(box); }
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => setTimeout(addMenu, 0)) : setTimeout(addMenu, 0);
})();

/* Top bar in two rows. Row 1 is the book: the title, Chapters, Search, the language menu and the
   Journal, the same on every page. Row 2 is this page: its sections. Row 2 never scrolls sideways:
   the links that do not fit go into a "More" menu at its end, and the section being read is marked.
   On wide screens row 1 scrolls away with the page and row 2 stays pinned at the top. */
(() => {
  const CSS = 'nav.toc .wrap{flex-wrap:wrap;overflow:visible;align-items:center;padding-top:8px;padding-bottom:6px}' +
    'nav.toc .wrap>*{order:2}nav.toc .wrap>.brand{order:0;font-weight:700;color:var(--ink)}nav.toc .wrap>.mw-ch-btn{order:1}' +
    'nav.toc .wrap>.mw-search-btn{margin-left:auto}' +
    'nav.toc .wrap:has(.mw-ch-btn)>a[href$="#map"]:not(.brand){display:none}' +
    '.mw-secs{position:relative;display:flex;align-items:center;gap:0 18px;padding:0 max(5vw,16px,calc((100% - 1180px)/2 + 5vw));border-top:1px solid var(--line);font-size:15px;white-space:nowrap}' +
    '.mw-secs-in{flex:0 1 auto;min-width:0;display:flex;gap:0 18px;overflow:hidden}' +
    '.mw-secs-in a{flex:none;padding:9px 0 7px;border-bottom:2px solid transparent}.mw-secs-in a.mw-hid{display:none}' +
    '.mw-secs a[aria-current=location]{color:var(--ink);border-bottom-color:var(--sea)}' +
    '.mw-more{flex:none;position:relative}.mw-more[hidden]{display:none}' +
    '.mw-more>button{display:inline-flex;align-items:center;gap:4px;padding:8px 0;border:0;background:none;color:var(--mute);font:inherit;font-size:15px;cursor:pointer}' +
    '.mw-more>button:hover,.mw-more>button:focus-visible,.mw-more>button[aria-expanded=true],.mw-more.on>button{color:var(--sea)}' +
    '.mw-more.on>button .lbl{border-bottom:2px solid var(--sea)}' +
    '.mw-more>button svg{width:12px;height:12px;transition:transform .2s}.mw-more>button[aria-expanded=true] svg{transform:rotate(180deg)}' +
    '.mw-more ul{position:absolute;right:0;top:calc(100% + 2px);z-index:40;min-width:220px;max-width:calc(100vw - 16px);max-height:calc(100vh - 120px);overflow:auto;margin:0;padding:6px;list-style:none;background:var(--bg);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18)}' +
    '.mw-more ul[hidden]{display:none}.mw-more li a{display:block;padding:7px 10px;border-radius:8px;text-decoration:none;color:var(--ink)}' +
    '.mw-more li a:hover,.mw-more li a:focus-visible{background:var(--sea-soft);outline:none}.mw-more li a:focus-visible{box-shadow:inset 0 0 0 2px var(--ember)}' +
    '.mw-more li a[aria-current=location]{font-weight:700;box-shadow:inset 3px 0 0 var(--sea)}' +
    '@media(prefers-reduced-motion:reduce){.mw-more>button svg{transition:none}}@media print{.mw-secs{display:none}}';
  const CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function build() {
    const nav = document.querySelector('nav.toc'), bar = nav && nav.querySelector('.wrap'); // i18n:skip
    if (!bar || nav.querySelector('.mw-secs')) return; // i18n:skip
    const links = [...bar.children].filter(a => a.tagName === 'A' && !a.classList.contains('brand') && // i18n:skip
      !/^mw-/.test(a.className) && !/index\.html#map$/.test(a.getAttribute('href') || '')); // i18n:skip
    if (!links.length) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); // i18n:skip

    const row = document.createElement('div'); row.className = 'mw-secs'; // i18n:skip
    const inner = document.createElement('div'); inner.className = 'mw-secs-in'; // i18n:skip
    links.forEach(a => inner.appendChild(a));
    const more = document.createElement('div'); more.className = 'mw-more'; more.hidden = true; // i18n:skip
    const btn = document.createElement('button'); // i18n:skip
    btn.type = 'button'; btn.id = 'mw-more-btn'; // i18n:skip
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'mw-more-menu'); // i18n:skip
    btn.innerHTML = '<span class="lbl"></span>' + CHEV; // i18n:skip
    btn.querySelector('.lbl').textContent = 'Altro';
    const menu = document.createElement('ul'); menu.id = 'mw-more-menu'; menu.hidden = true; // i18n:skip
    menu.setAttribute('aria-labelledby', 'mw-more-btn'); // i18n:skip
    more.append(btn, menu); row.append(inner, more);
    bar.after(row);

    /* which section is being read */
    let cur = null;
    const mark = () => {
      const all = [...links, ...menu.querySelectorAll('a')]; // i18n:skip
      all.forEach(a => a.getAttribute('href') === cur ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')); // i18n:skip
      more.classList.toggle('on', !!cur && links.some(a => a.getAttribute('href') === cur && a.classList.contains('mw-hid'))); // i18n:skip
    };
    const targets = links.map(a => a.getAttribute('href')).filter(h => /^#[\w-]+$/.test(h || '')) // i18n:skip
      .map(h => document.getElementById(h.slice(1))).filter(Boolean)
      .sort((p, q) => p.compareDocumentPosition(q) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const spy = () => {
      const y = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 72) + 24;
      let id = null;
      for (const t of targets) { if (t.getBoundingClientRect().top <= y) id = '#' + t.id; else break; } // i18n:skip
      if (id !== cur) { cur = id; mark(); }
    };
    let raf = 0;
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true }); // i18n:skip

    /* fit: show every link, then hide links from the end until the row (with More) fits */
    const fit = () => {
      links.forEach(a => a.classList.remove('mw-hid')); // i18n:skip
      more.hidden = true;
      menu.innerHTML = ''; // i18n:skip
      if (inner.scrollWidth > inner.clientWidth + 1) {
        more.hidden = false;
        for (let i = links.length - 1; i > 0 && inner.scrollWidth > inner.clientWidth + 1; i--) links[i].classList.add('mw-hid'); // i18n:skip
        links.filter(a => a.classList.contains('mw-hid')).forEach(a => { // i18n:skip
          const li = document.createElement('li'), c = a.cloneNode(true); // i18n:skip
          c.classList.remove('mw-hid'); c.removeAttribute('id'); li.appendChild(c); menu.appendChild(li); // i18n:skip
        });
      }
      mark();
    };

    /* row 1 scrolls away on wide screens; row 2 stays */
    const pin = () => { nav.style.top = matchMedia('(min-width: 900px)').matches ? -bar.offsetHeight + 'px' : ''; }; // i18n:skip

    /* the More menu: click, tap or keyboard */
    const items = () => [...menu.querySelectorAll('a')]; // i18n:skip
    const open = focus => { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); // i18n:skip
      const left = more.getBoundingClientRect().right < 240; menu.style.right = left ? 'auto' : ''; menu.style.left = left ? '0' : ''; // i18n:skip
      if (focus === 'first') items()[0].focus(); else if (focus === 'last') items().slice(-1)[0].focus(); }; // i18n:skip
    const close = back => { if (menu.hidden) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }; // i18n:skip
    btn.addEventListener('click', () => menu.hidden ? open() : close()); // i18n:skip
    btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open('first'); } else if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); } else if (e.key === 'Escape') close(true); }); // i18n:skip
    menu.addEventListener('keydown', e => { // i18n:skip
      const list = items(), k = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(k + 1) % list.length].focus(); } // i18n:skip
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(k - 1 + list.length) % list.length].focus(); } // i18n:skip
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); } // i18n:skip
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); } // i18n:skip
      else if (e.key === 'Escape') { e.preventDefault(); close(true); } // i18n:skip
    });
    menu.addEventListener('focusout', e => { if (!more.contains(e.relatedTarget)) close(); }); // i18n:skip
    menu.addEventListener('click', e => { if (e.target.closest('a')) close(); }); // i18n:skip
    document.addEventListener('pointerdown', e => { if (!more.contains(e.target)) close(); }); // i18n:skip

    const again = () => { close(); fit(); pin(); spy(); };
    if ('ResizeObserver' in window) { new ResizeObserver(() => { fit(); pin(); }).observe(row); new ResizeObserver(pin).observe(bar); } // i18n:skip
    window.addEventListener('resize', again); // i18n:skip
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    window.addEventListener('load', again); // i18n:skip
    again();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', build) : build(); // i18n:skip
})();
