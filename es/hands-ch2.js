/* Chapter 2 hands-on: drag the starts and steps of two Books on number lines; the 400-year wheel of Friday the 13ths. Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  if (!window.HANDS) return;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };

  /* ---------- collision lines ---------- */
  const host = $('#hands-lines');
  if (host && $('#sa')) {
    const L = { pic: 'Dos rectas numéricas. Los puntos del Libro A son círculos y los del Libro B, cuadrados.' };
    host.innerHTML = `<svg class="hands-svg" id="cl-svg" viewBox="0 0 560 170" aria-label="${L.pic}" style="max-width:none"></svg>
<p class="small" style="margin:4px 0 0">Círculos: Libro A. Cuadrados: Libro B. Una línea dorada une un peso compartido. Arrastra el primer punto de una recta para mover su inicio, y el segundo para cambiar su paso (o selecciona un punto y usa las flechas).</p>`;
    const svg = $('#cl-svg'), IDS = { A: ['#sa', '#da'], B: ['#sb', '#db'] };
    const get = () => ({ s: +$('#sa').value, d: +$('#da').value, t: +$('#sb').value, e: +$('#db').value });
    let X0 = 0, X1 = 100, focusKey = null;
    const sx = x => 20 + (x - X0) / (X1 - X0) * 520;
    function range(v) {
      const m = v.d * v.e / gcd(v.d, v.e);
      X0 = Math.max(0, Math.min(v.s, v.t) - 4); X1 = Math.max(X0 + 40, Math.min(X0 + 400, Math.max(v.s, v.t) + Math.max(2 * m, 3 * Math.max(v.d, v.e)) + 4));
    }
    function draw(keepRange) {
      const v = get(); if (!(v.s > 0 && v.d > 0 && v.t > 0 && v.e > 0)) return;
      if (!keepRange) range(v);
      const ya = 55, yb = 125; let s = '';
      [[ya, 'A'], [yb, 'B']].forEach(([y, n]) => { s += `<line x1="20" y1="${y}" x2="540" y2="${y}" stroke="var(--line)" stroke-width="2"/><text x="4" y="${y + 5}" font-size="13" fill="var(--mute)">${n}</text>`; });
      const inA = x => x >= v.s && (x - v.s) % v.d === 0, inB = x => x >= v.t && (x - v.t) % v.e === 0;
      for (let x = Math.ceil(X0); x <= X1; x++) if (inA(x) && inB(x)) s += `<line x1="${sx(x)}" y1="${ya}" x2="${sx(x)}" y2="${yb}" stroke="var(--brass)" stroke-width="3"/><text x="${sx(x)}" y="${(ya + yb) / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" paint-order="stroke" stroke="var(--panel)" stroke-width="4">${x}</text>`;
      for (let x = v.s, i = 0; x <= X1; x += v.d, i++) if (x >= X0) s += i < 2 ? '' : `<circle cx="${sx(x)}" cy="${ya}" r="5" fill="var(--sea)"/>`;
      for (let x = v.t, i = 0; x <= X1; x += v.e, i++) if (x >= X0) s += i < 2 ? '' : `<rect x="${sx(x) - 5}" y="${yb - 5}" width="10" height="10" fill="var(--sea)"/>`;
      const handle = (key, x, y, sq, lab) => `<g class="cl-h${focusKey === key ? ' on' : ''}" data-k="${key}" tabindex="0" role="slider" aria-label="${lab}" aria-valuenow="${key[1] === 's' ? x : 0}">${sq ? `<rect x="${sx(x) - 10}" y="${y - 10}" width="20" height="20"/>` : `<circle cx="${sx(x)}" cy="${y}" r="11"/>`}<text x="${sx(x)}" y="${y - 16}" text-anchor="middle" font-size="12">${x}</text></g>`;
      s += handle('As', v.s, ya, false, `Inicio del Libro A ${v.s}`) + handle('Ad', v.s + v.d, ya, false, `Paso del Libro A ${v.d}`) + handle('Bs', v.t, yb, true, `Inicio del Libro B ${v.t}`) + handle('Bd', v.t + v.e, yb, true, `Paso del Libro B ${v.e}`);
      svg.innerHTML = s;
      if (focusKey) { const g = svg.querySelector(`[data-k="${focusKey}"]`); if (g && document.activeElement && document.activeElement.closest && document.activeElement.closest('#cl-svg')) g.focus(); }
    }
    function set(key, val) {
      const [si, di] = IDS[key[0]], v = get(), start = key[0] === 'A' ? v.s : v.t;
      if (key[1] === 's') $(si).value = Math.max(1, Math.min(500, Math.round(val)));
      else $(di).value = Math.max(1, Math.min(60, Math.round(val - start)));
      $(key[1] === 's' ? si : di).dispatchEvent(new Event('input', { bubbles: true }));
    }
    let drag = null;
    HANDS.drag(svg, {
      down(e) { const g = e.target.closest('.cl-h'); if (!g) return false; drag = g.dataset.k; focusKey = drag; },
      move(e) { const p = HANDS.pt(svg, e), x = X0 + (p.x - 20) / 520 * (X1 - X0); set(drag, x); },
      up() { drag = null; draw(); }
    });
    svg.addEventListener('keydown', e => {
      const g = e.target.closest('.cl-h'); if (!g) return; const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return;
      e.preventDefault(); focusKey = g.dataset.k; const v = get();
      const cur = { As: v.s, Ad: v.s + v.d, Bs: v.t, Bd: v.t + v.e }[focusKey]; set(focusKey, cur + d); draw();
    });
    svg.addEventListener('focusin', e => { const g = e.target.closest('.cl-h'); if (g) focusKey = g.dataset.k; });
    ['#sa', '#da', '#sb', '#db'].forEach(id => $(id).addEventListener('input', () => draw(!!drag)));
    $('#pre') && $('#pre').addEventListener('change', () => setTimeout(() => draw(), 0));
    draw();
  }

  /* ---------- Friday the 13th: the 400-year wheel ---------- */
  const fh = $('#hands-f13');
  if (fh) {
    const lang = document.documentElement.lang || 'en';
    const DAYS = Array.from({ length: 7 }, (_, d) => new Intl.DateTimeFormat(lang, { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, 0, 1 + d))));
    const MON = Array.from({ length: 12 }, (_, m) => new Intl.DateTimeFormat(lang, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, m, 13))));
    fh.innerHTML = `<div class="hands-row"><div style="text-align:center" id="f13w"></div><div style="flex:1;min-width:240px"><p class="verdict" id="f13yr" style="text-align:left;margin:0 0 6px" aria-live="polite"></p><div id="f13slots"></div></div></div>
<p class="hands-say" id="f13say" aria-live="polite"></p>`;
    const BASE = 2000;
    const dial = HANDS.dial($('#f13w'), { n: 400, value: 27, size: 200, title: 'Rueda de años: 400 marcas, una por cada año del ciclo del calendario', text: v => String(BASE + v), turn: () => draw() });
    const cap = document.createElement('div'); cap.className = 'hands-dial-cap'; cap.textContent = 'Una vuelta = 400 años'; $('#f13w').appendChild(cap);
    function draw() {
      const y = BASE + dial.get(), by = Array.from({ length: 7 }, () => []);
      for (let m = 0; m < 12; m++) by[new Date(Date.UTC(y, m, 13)).getUTCDay()].push(MON[m]);
      $('#f13yr').textContent = `${y} (el calendario se repite cada 400 años, así que ${y + 400} y ${y - 400} se ven iguales)`;
      $('#f13slots').innerHTML = by.map((ms, d) => `<div class="f13row${d === 5 ? ' fri' : ''}"><b>${DAYS[d]}</b> ${ms.map(m => `<span class="f13m">${m}</span>`).join(' ') || '<span class="small">none</span>'}</div>`).join('');
      const fr = by[5].length;
      HANDS.say($('#f13say'), `${y} tiene ${fr === 1 ? 'un viernes 13' : fr + ' viernes 13'}. Todo año tiene al menos uno y como mucho tres. En todo el ciclo de 400 años, el viernes se lleva 688 de los 4800 días 13, más que cualquier otro día.`);
    }
    draw();
  }
})();
