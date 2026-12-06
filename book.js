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
  const OPTS = ['100% sure it’s true', 'I think it’s true', 'I think it will break', '100% sure it’s false'];
  function cards(el, list, key, label) {
    const st = store(key);
    el.innerHTML = list.map((p, i) => `<div class="card"><div class="tag">${esc(label ? label(i, p) : 'Prophecy ' + (i + 1))}</div><p>${esc(p.t)}</p>
      <fieldset><legend class="small">How sure is your crew?</legend>${OPTS.map((o, j) => `<label><input type="radio" name="${esc(p.id)}" value="${j}" ${st.data[p.id] == j ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</fieldset>
      <div class="settle">${esc(p.s)}</div></div>`).join('');
    el.addEventListener('change', e => { if (e.target.name) { st.data[e.target.name] = e.target.value; st.save(); } });
  }

  /* Python cells (Pyodide, loaded on first Run). list of {t (title), c (code)}; setup: code run once before any cell. */
  let py = null, loading = null;
  async function getPy(status) {
    if (py) return py;
    if (!loading) {
      if (status) status.textContent = 'Loading Python…';
      loading = (async () => {
        for (let i = 0; i < 50 && !window.loadPyodide; i++) await new Promise(r => setTimeout(r, 200));
        if (!window.loadPyodide) throw new Error('Python could not load. Check your connection and try again.');
        py = await window.loadPyodide();
        if (status) status.textContent = 'Python is ready.';
        return py;
      })().catch(err => { loading = null; throw err; });
    }
    return loading;
  }
  function cells(el, list, opts = {}) {
    const status = opts.status || null;
    el.innerHTML = list.map((c, i) => `<div class="cell"><div class="bar"><b>${esc(c.t)}</b><span class="row"><button class="primary" data-run="${i}">Run</button><button data-reset="${i}">Reset</button></span></div>
      <textarea id="${el.id}-c${i}" spellcheck="false" aria-label="${esc(c.t)}, Python code">${esc(c.c)}</textarea><pre id="${el.id}-o${i}" aria-live="polite"></pre></div>`).join('');
    let setupDone = false;
    el.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.reset !== undefined) { const i = +b.dataset.reset; $(`#${el.id}-c${i}`).value = list[i].c; $(`#${el.id}-o${i}`).textContent = ''; return; }
      if (b.dataset.run === undefined) return;
      const i = +b.dataset.run, out = $(`#${el.id}-o${i}`);
      out.className = ''; out.textContent = 'Running…';
      try {
        const p = await getPy(status);
        let buf = '';
        p.setStdout({ batched: s => { buf += s + '\n'; } });
        p.setStderr({ batched: s => { buf += s + '\n'; } });
        if (opts.setup && !setupDone) { await p.runPythonAsync(opts.setup); setupDone = true; }
        await p.runPythonAsync($(`#${el.id}-c${i}`).value);
        out.textContent = buf || '(no output)';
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

  return { $, esc, css, gcd, lcm, egcd, mod, store, cards, cells, onTheme };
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
  const es = () => { try { return localStorage.getItem('mw-lang') === 'es'; } catch (e) { return false; } };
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
    b.setAttribute('aria-keyshortcuts', '/ Control+K');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span class="lbl"></span><kbd aria-hidden="true">/</kbd>';
    b.querySelector('.lbl').textContent = es() ? 'Buscar' : 'Search';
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
  s.src = (window.MW_SEARCH_BASE || '') + 'journal.js?v=ac405ac97e';
  document.head.appendChild(s);
})();
