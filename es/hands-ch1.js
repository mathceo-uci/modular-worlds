/* Chapter 1 hands-on: the molecule builder (M6 chips: pink H, red O). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-molecule'); if (!host || !window.HANDS) return;
  const HW = [2, 4, 6, 8, 10];
  const L = { tray: 'Bandeja de fichas', bench: 'La mesa', left: 'Lugar del hidrógeno izquierdo', mid: 'Lugar del oxígeno, en el centro', right: 'Lugar del hidrógeno derecho', strip: 'Pesos impares del 7 al 41' };
  host.innerHTML = `<p class="hint">Bandeja de fichas: arrastra una ficha a la mesa (o pulsa una ficha y luego un lugar). Pulsa una ficha de la mesa para quitarla.</p>
<div class="hands-tray" id="mol-tray" aria-label="${L.tray}"></div>
<div class="hands-tray" id="mol-bench" aria-label="${L.bench}" style="gap:4px;margin:10px 0">
<button type="button" class="hands-slot" data-want="H" aria-label="${L.left}">H?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="O" aria-label="${L.mid}">O?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="H" aria-label="${L.right}">H?</button>
<span class="verdict" id="mol-w" style="margin-left:12px" aria-live="polite"></span></div>
<p class="hands-say" id="mol-say" aria-live="polite"></p>
<svg class="hands-svg" id="mol-strip" viewBox="0 0 560 96" role="img" aria-label="${L.strip}"></svg>
<p class="small" style="margin:4px 0 0">Puntos rellenos: pesos del Libro. Puntos huecos: pesos impares que no están en el Libro. Un anillo dorado y una estrella: una molécula que construiste.</p>`;
  const tray = $('#mol-tray');
  const add = (k, w) => { const b = document.createElement('button'); b.type = 'button'; HANDS.chip(b, k, w); b.dataset.k = k; b.dataset.w = w; tray.appendChild(b); };
  add('O', 5); HW.forEach(w => add('H', w));
  const slots = () => [...host.querySelectorAll('#mol-bench .hands-slot')];
  const built = new Map();
  const say = (t, c) => { const e = $('#mol-say'); e.textContent = t; e.className = 'hands-say' + (c ? ' ' + c : ''); };
  function fill(sl, k, w) {
    sl.innerHTML = ''; sl.dataset.k = k || ''; sl.dataset.w = w || '';
    if (k) { const c = document.createElement('span'); HANDS.chip(c, k, w); sl.appendChild(c); sl.setAttribute('aria-label', sl.getAttribute('aria-label').split(':')[0] + ': ' + c.getAttribute('aria-label')); }
    else { sl.textContent = sl.dataset.want + '?'; sl.setAttribute('aria-label', sl.getAttribute('aria-label').split(':')[0]); }
  }
  function check() {
    const s = slots(); if (s.some(x => !x.dataset.k)) { $('#mol-w').textContent = ''; return; }
    const h1 = +s[0].dataset.w, h2 = +s[2].dataset.w, W = h1 + 5 + h2;
    $('#mol-w').textContent = `${h1} + 5 + ${h2} = ${W}`;
    const q = Math.floor(W / 4), r = W % 4;
    if (h1 === h2) {
      built.set(W, true);
      say(`Una molécula de agua de Mojadito: ${W} = 4 · ${q} + 1, así que ${W} está en el Libro. Cada par de hidrógenos pesa 2h, que es múltiplo de 4 cuando h es par, así que el peso es 4m + 1.`, 'ok');
    } else {
      built.set(W, r === 1);
      say(r === 1
        ? `¿Y si los dos hidrógenos son distintos? Esta pesa ${W} = 4 · ${q} + 1, un peso del Libro, pero en Mojadito los dos hidrógenos pesan lo mismo. Prueba otras parejas mezcladas: ¿siempre caen en el Libro?`
        : `¿Y si los dos hidrógenos son distintos? Esta pesa ${W} = 4 · ${q} + 3, y ninguna molécula del Libro pesa 4m + 3. Los hidrógenos mezclados rompen el patrón: ${h1} + ${h2} no es múltiplo de 4.`);
    }
    strip();
  }
  function strip() {
    let s = ''; const X = w => 20 + (w - 7) / 2 * 31;
    for (let w = 7; w <= 41; w += 2) {
      const inB = w % 4 === 1 && w >= 9, x = X(w), me = built.has(w);
      s += `<circle cx="${x}" cy="40" r="9" fill="${inB ? 'var(--sea)' : 'var(--bg)'}" stroke="var(--sea)" stroke-width="2"/>`;
      if (me) s += `<circle cx="${x}" cy="40" r="14" fill="none" stroke="var(--brass)" stroke-width="3"/><text x="${x}" y="18" text-anchor="middle" font-size="14" fill="var(--brass)">★</text>`;
      s += `<text x="${x}" y="74" text-anchor="middle" font-size="13" fill="var(--ink)">${w}</text>`;
    }
    const svg = $('#mol-strip'); svg.innerHTML = s;
    svg.setAttribute('aria-label', `Pesos impares del 7 al 41. En el Libro: 9, 13, 17, 21, 25, 29, 33, 37, 41. Construiste: ${[...built.keys()].sort((a, b) => a - b).join(', ') || 'ninguna todavía'}.`);
  }
  HANDS.dnd({
    root: host, slots, status: $('#mol-say'),
    drop(ch, sl) {
      const k = ch.dataset.k || (sl.dataset.k), w = ch.dataset.w;
      if (!ch.closest('#mol-tray')) return;
      if (k !== sl.dataset.want) { say(sl.dataset.want === 'O' ? 'En el centro de H–O–H va la ficha de oxígeno.' : 'En los extremos de H–O–H van fichas de hidrógeno.', 'no'); return; }
      fill(sl, k, w); check();
    }
  });
  host.querySelector('#mol-bench').addEventListener('click', e => {
    const sl = e.target.closest('.hands-slot'); if (!sl || !sl.dataset.k || tray.querySelector('.picked')) return;
    fill(sl, '', ''); $('#mol-w').textContent = ''; say('La ficha volvió a la bandeja.');
  });
  slots().forEach(sl => fill(sl, '', ''));
  strip();
})();
