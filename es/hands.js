/* Modular Worlds: hands-on helpers (drag, turn, scrub, sort). Load after book.js.
   Every gesture has a keyboard twin and a spoken status, and nothing is told by color alone.
     HANDS.pt(svg, e)                  pointer -> svg viewBox coordinates
     HANDS.drag(el, {down, move, up})  pointer capture; down(e) may return false to ignore
     HANDS.dial(host, opt)             a clock you turn by hand (role=slider)
     HANDS.sortable(list, opt)         drag (or Space + arrows) to reorder the <li> of a list
     HANDS.chips(host, opt)            a tray of atom chips to drag onto drop slots
     HANDS.say(el, text)               polite status line
   Number boxes: drag sideways on the label of any <input type=number> (or press its arrows). */
window.HANDS = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pt(svg, e) {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
    const q = p.matrixTransform(m.inverse()); return { x: q.x, y: q.y };
  }

  function drag(el, h) {
    let on = false;
    el.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      if (h.down && h.down(e) === false) return;
      on = true; e.preventDefault();
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      document.body.classList.add('hands-dragging');
    });
    el.addEventListener('pointermove', e => { if (on && h.move) h.move(e); });
    const end = e => { if (!on) return; on = false; document.body.classList.remove('hands-dragging'); if (h.up) h.up(e); };
    ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, end));
  }

  function say(el, text) { if (el) el.textContent = text; }

  /* ---------- dial: n marks, a hand you turn by hand ----------
     opt: n, value, size (px, default 220), title (aria-label), labels(k) -> mark text,
          mark(k) -> extra class for mark k (e.g. 'seen'), gear (draw teeth), turn(delta, value) after each step,
          text(value) -> aria-valuetext, wrap (default true). Returns {get, set(v, silent), setN(n), redraw, el}. */
  function dial(host, opt) {
    const S = { n: opt.n, v: opt.value || 0, acc: 0 };
    const size = opt.size || 220, c = size / 2, R = c - 26;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`); svg.setAttribute('class', 'hands-dial' + (opt.gear ? ' gear' : ''));
    svg.setAttribute('tabindex', '0'); svg.setAttribute('role', 'slider');
    svg.setAttribute('aria-label', opt.title || 'Disco'); svg.setAttribute('aria-valuemin', '0');
    svg.style.touchAction = 'none';
    host.appendChild(svg);
    const ang = k => -Math.PI / 2 + 2 * Math.PI * k / S.n;
    const P = (k, r) => [c + r * Math.cos(ang(k)), c + r * Math.sin(ang(k))];
    function redraw() {
      const n = S.n; let s = '';
      if (opt.gear) {
        let d = ''; const st = 2 * Math.PI / n, ro = R + 15, ri = R + 5;
        const p = (a, r) => `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`;
        for (let i = 0; i < n; i++) { const a = ang(i); d += (i ? 'L' : 'M') + p(a - st / 2, ri) + 'L' + p(a - st / 5, ro) + 'L' + p(a + st / 5, ro) + 'L' + p(a + st / 2, ri); }
        s += `<path class="teeth" d="${d}Z"/>`;
      }
      s += `<circle class="face" cx="${c}" cy="${c}" r="${R + 4}"/>`;
      const fs = n > 30 ? 0 : n > 16 ? 10 : 13;
      const every = n > 60 ? Math.ceil(n / 40) : 1;
      for (let k = 0; k < n; k++) {
        if (k % every) continue;
        const [x, y] = P(k, R - 2), [lx, ly] = P(k, R - 18), cls = opt.mark ? opt.mark(k) || '' : '';
        s += `<circle class="mk ${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 30 ? 2 : 4}"/>`;
        if (fs) s += `<text class="ml ${cls}" x="${lx.toFixed(1)}" y="${(ly + fs * .35).toFixed(1)}" font-size="${fs}" text-anchor="middle">${opt.labels ? opt.labels(k) : k}</text>`;
      }
      const [hx, hy] = P(S.v, R - (fs ? 30 : 10));
      s += `<line class="hand" x1="${c}" y1="${c}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"/><circle class="hub" cx="${c}" cy="${c}" r="7"/>`;
      const [gx, gy] = P(S.v, R - 2);
      s += `<circle class="grab" cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="11"/>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-valuemax', String(n - 1)); svg.setAttribute('aria-valuenow', String(S.v));
      svg.setAttribute('aria-valuetext', opt.text ? opt.text(S.v) : String(S.v));
    }
    function step(d) {
      if (!d) return;
      const one = d > 0 ? 1 : -1;
      for (let i = 0; i < Math.abs(d); i++) {
        S.v = ((S.v + one) % S.n + S.n) % S.n;
        if (opt.turn) opt.turn(one, S.v);
      }
      redraw();
    }
    let last = null;
    drag(svg, {
      down(e) { const p = pt(svg, e); last = Math.atan2(p.y - c, p.x - c); S.acc = 0; svg.classList.add('turning'); },
      move(e) {
        const p = pt(svg, e), a = Math.atan2(p.y - c, p.x - c);
        let da = a - last; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
        last = a; S.acc += da * S.n / (2 * Math.PI);
        const k = S.acc > 0 ? Math.floor(S.acc + 0.5) : Math.ceil(S.acc - 0.5);
        if (k) { S.acc -= k; step(k); }
      },
      up() { svg.classList.remove('turning'); }
    });
    svg.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key];
      if (!d) return; e.preventDefault(); step(d);
    });
    redraw();
    return { el: svg, get: () => S.v, set(v, silent) { S.v = ((v % S.n) + S.n) % S.n; redraw(); }, setN(n) { S.n = n; S.v %= n; redraw(); }, redraw, step };
  }

  /* ---------- sortable list ----------
     list: <ol>/<ul> whose <li> have data-id. opt.change(ids) after each move; opt.status = live element;
     opt.name(li) -> short text for announcements. Keyboard: Space/Enter picks up, arrows move, Space drops, Esc cancels. */
  function sortable(list, opt = {}) {
    list.classList.add('hands-sort');
    const items = () => [...list.children];
    const off = opt.offset || 0, cut = t => t.length > 48 ? t.slice(0, 46) + '…' : t;
    const name = li => cut((opt.name ? opt.name(li) : li.textContent).trim());
    list.style.counterReset = 'hs ' + off;
    const tell = t => say(opt.status, t);
    const MOV = 'línea movible';
    const prep = () => items().forEach((li, i) => {
      li.tabIndex = 0; li.setAttribute('aria-roledescription', MOV);
      li.setAttribute('aria-posinset', i + 1); li.setAttribute('aria-setsize', items().length);
    });
    prep();
    const done = () => { prep(); if (opt.change) opt.change(items().map(li => li.dataset.id)); };
    let held = null, ghostY = 0;
    list.addEventListener('pointerdown', e => {
      const li = e.target.closest('li'); if (!li || li.parentNode !== list || li.classList.contains('locked') || e.button > 0) return;
      e.preventDefault(); held = li; ghostY = e.clientY; li.classList.add('lifted');
      try { list.setPointerCapture(e.pointerId); } catch (x) {}
    });
    list.addEventListener('pointermove', e => {
      if (!held) return;
      const sib = items().filter(x => x !== held);
      let before = null;
      for (const x of sib) { const r = x.getBoundingClientRect(); if (e.clientY < r.top + r.height / 2) { before = x; break; } }
      if (before !== held.nextElementSibling || (!before && list.lastElementChild !== held)) list.insertBefore(held, before);
    });
    const drop = () => { if (!held) return; held.classList.remove('lifted'); const li = held; held = null; li.focus(); tell(`${name(li)}: línea ${items().indexOf(li) + 1 + off}.`); done(); };
    list.addEventListener('pointerup', drop); list.addEventListener('pointercancel', drop);
    let picked = null;
    list.addEventListener('keydown', e => {
      const li = e.target.closest('li'); if (!li || li.parentNode !== list) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (li.classList.contains('locked')) { tell('Esta línea ya está en su lugar.'); return; }
        if (picked) { picked.classList.remove('lifted'); tell(`Soltada en la línea ${items().indexOf(picked) + 1 + off}.`); picked = null; done(); }
        else { picked = li; li.classList.add('lifted'); tell(`Tomaste la línea ${items().indexOf(li) + 1 + off}. Usa las flechas arriba y abajo, y luego Espacio para soltarla.`); }
        return;
      }
      if (e.key === 'Escape' && picked) { picked.classList.remove('lifted'); picked = null; tell('Movimiento cancelado.'); return; }
      const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d) return;
      e.preventDefault();
      if (!picked) { const t = items()[items().indexOf(li) + d]; if (t) t.focus(); return; }
      const i = items().indexOf(picked), j = i + d; if (j < 0 || j >= items().length) return;
      if (d < 0) list.insertBefore(picked, items()[j]); else list.insertBefore(items()[j], picked);
      picked.focus(); tell(`Línea ${j + 1 + off}.`);
    });
    return { refresh: prep };
  }

  /* ---------- atom chips (the M6 chips: pink H, red O, blue N, green C) ----------
     HANDS.chip(el, kind, weight): style a button as a chip.
     HANDS.dnd({chips: NodeList|[], slots: [], accept(chip, slot) -> bool, drop(chip, slot), status})
       pointer: drag a chip onto a slot. keyboard: press a chip (it is picked), then press a slot. */
  const KIND = { H: 'ficha de hidrógeno', O: 'ficha de oxígeno', N: 'ficha de nitrógeno', C: 'ficha de carbono' };
  function chip(el, kind, w) {
    el.classList.add('hands-chip', 'k' + kind);
    el.innerHTML = `<b>${kind}</b>${w != null ? `<span>(${w})</span>` : ''}`;
    el.setAttribute('aria-label', `${KIND[kind] || kind}${w != null ? ', peso ' + w : ''}`);
  }
  function dnd(o) {
    const CH = o.chip || '.hands-chip', SL = o.slot || '.hands-slot';
    let picked = null, ghost = null, from = null;
    const slotAt = (x, y, not) => o.slots().find(s => { if (s === not) return false; const r = s.getBoundingClientRect(); return x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6; });
    const clear = () => { if (picked) picked.classList.remove('picked'); picked = null; o.slots().forEach(s => s.classList.remove('ready')); };
    const tell = t => say(o.status, t);
    o.root.addEventListener('click', e => {
      const ch = e.target.closest(CH), sl = e.target.closest(SL);
      if (picked && sl && sl !== picked && o.root.contains(sl)) { const c = picked; clear(); o.drop(c, sl); return; }
      if (ch && o.root.contains(ch)) {
        if (picked === ch) { clear(); tell(o.putBack || 'Devuelta a su sitio.'); return; }
        if (sl && !o.chipIsSlot) return;
        clear(); picked = ch; ch.classList.add('picked'); o.slots().forEach(s => { if (s !== ch) s.classList.add('ready'); });
        tell(`${ch.getAttribute('aria-label')} en la mano. Ahora elige dónde ponerla.`);
      }
    });
    o.root.addEventListener('pointerdown', e => {
      const ch = e.target.closest(CH); if (!ch || !o.root.contains(ch) || e.button > 0) return;
      if (ch.closest(SL) && !o.chipIsSlot) return;
      from = { ch, x: e.clientX, y: e.clientY, moved: false };
    });
    window.addEventListener('pointermove', e => {
      if (!from) return;
      if (!from.moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) return;
      if (!from.moved) {
        from.moved = true; clear();
        ghost = from.ch.cloneNode(true); ghost.classList.add('hands-ghost'); ghost.removeAttribute('id'); document.body.appendChild(ghost);
        document.body.classList.add('hands-dragging'); o.slots().forEach(s => { if (s !== from.ch) s.classList.add('ready'); });
      }
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      const over = slotAt(e.clientX, e.clientY, from.ch);
      o.slots().forEach(s => s.classList.toggle('over', s === over));
    });
    window.addEventListener('pointerup', e => {
      if (!from) return; const f = from; from = null;
      if (!f.moved) return;
      ghost.remove(); ghost = null; document.body.classList.remove('hands-dragging');
      o.slots().forEach(s => s.classList.remove('ready', 'over'));
      const sl = slotAt(e.clientX, e.clientY, f.ch);
      if (sl) o.drop(f.ch, sl);
      const stop = ev => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 50);
    });
  }

  /* ---------- drag from one cell to a neighbour (pair dots, lay rugs) ----------
     Pressing then releasing on another cell clicks both, so the widget's own tap logic does the rest.
     opt: cells (selector of the buttons inside root), can(btn) -> may a drag start here */
  function dragPair(root, opt) {
    let a = null, over = null;
    root.addEventListener('pointerdown', e => {
      const b = e.target.closest(opt.cells); if (!b || e.button > 0 || (opt.can && !opt.can(b))) return;
      a = b; e.preventDefault(); b.classList.add('hands-from');
      try { root.releasePointerCapture && root.hasPointerCapture && root.hasPointerCapture(e.pointerId) && root.releasePointerCapture(e.pointerId); } catch (x) {}
    });
    window.addEventListener('pointermove', e => {
      if (!a) return; const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest(opt.cells);
      if (over && over !== b) over.classList.remove('hands-over');
      over = b && b !== a && root.contains(b) ? b : null; if (over) over.classList.add('hands-over');
    });
    window.addEventListener('pointerup', e => {
      if (!a) return; const s = a; a = null; s.classList.remove('hands-from'); if (over) over.classList.remove('hands-over');
      const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest(opt.cells); over = null;
      if (b && b !== s && root.contains(b)) { s.click(); const el2 = document.elementFromPoint(e.clientX, e.clientY), b2 = el2 && el2.closest(opt.cells); if (b2) b2.click(); }
    });
  }

  /* ---------- scrub: drag sideways on a number box's label to change it ---------- */
  function scrub(root = document) {
    root.querySelectorAll('input[type=number]').forEach(inp => {
      if (inp.dataset.noscrub !== undefined || inp.dataset.scrubOn) return;
      const lab = inp.id && root.querySelector(`label[for="${inp.id}"]`); if (!lab) return;
      inp.dataset.scrubOn = '1'; lab.classList.add('hands-scrub');
      lab.title = 'Arrastra hacia los lados para cambiarlo';
      let s = null;
      lab.addEventListener('pointerdown', e => {
        if (e.button > 0) return; e.preventDefault();
        s = { x: e.clientX, v: parseFloat(inp.value) || 0, moved: false };
        try { lab.setPointerCapture(e.pointerId); } catch (x) {}
      });
      lab.addEventListener('pointermove', e => {
        if (!s) return; const dx = e.clientX - s.x; if (Math.abs(dx) > 3) s.moved = true; if (!s.moved) return;
        const st = parseFloat(inp.step) || 1, lo = inp.min !== '' ? +inp.min : -Infinity, hi = inp.max !== '' ? +inp.max : Infinity;
        const v = Math.max(lo, Math.min(hi, s.v + Math.round(dx / 8) * st));
        if (String(v) !== inp.value) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        lab.classList.add('scrubbing');
      });
      const end = () => { if (!s) return; const m = s.moved; s = null; lab.classList.remove('scrubbing'); if (m) inp.dispatchEvent(new Event('change', { bubbles: true })); else inp.focus(); };
      lab.addEventListener('pointerup', end); lab.addEventListener('pointercancel', end);
    });
  }

  /* ---------- scratch pen: draw on a figure (dot grids, clocks, number lines); kept in mw-scratch, travels with the journal ----------
     Figures: the ids below, or any element with data-pen. Strokes are stored relative to the figure's size, so they follow resizing. */
  const PEN_SEL = '[data-pen], #pairgrid .pg-grid, #floor, #hands-lines svg, #dial, #mtab, #tdials, #ring, #nk-svg, #sieve, #hands-cutter svg';
  const PL = { pen: 'Lápiz de notas', on: 'Lápiz activado: dibuja sobre la figura. Pulsa el botón otra vez (o Esc) para terminar.', clear: 'Borrar mis marcas', off: 'Lápiz desactivado.', gone: 'Se borraron tus marcas en esta figura.' };
  function pen() {
    const page = (location.pathname.split('/').pop() || 'index.html');
    let all = {}; try { all = JSON.parse(localStorage.getItem('mw-scratch') || '{}') || {}; } catch (e) {}
    const save = () => { try { localStorage.setItem('mw-scratch', JSON.stringify(all)); } catch (e) {} };
    const seen = new Set();
    document.querySelectorAll(PEN_SEL).forEach((T, k) => {
      if (seen.has(T) || T.dataset.penOn) return; seen.add(T); T.dataset.penOn = '1';
      const key = page + '#' + (T.id || (T.closest('[id]') || {}).id || 'fig' + k);
      const cv = document.createElement('canvas'); cv.className = 'hands-pen'; cv.setAttribute('aria-hidden', 'true');
      const par = T.parentNode; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      T.after(cv);
      const bar = document.createElement('div'); bar.className = 'hands-penbar';
      bar.innerHTML = `<button type="button" class="hands-penbtn" aria-pressed="false">✎ ${PL.pen}</button><button type="button" class="hands-penclr" hidden>${PL.clear}</button><span class="hands-say" aria-live="polite"></span>`;
      (!T.id ? T.parentNode.closest('[id]') || T : T.matches('svg, canvas, table') ? (T.closest('.scroll') || T) : T).after(bar);
      const [btn, clr, sayEl] = bar.children;
      let on = false, cur = null;
      const strokes = () => all[key] || (all[key] = []);
      function place() {
        const tb = T.getBoundingClientRect(), pb = par.getBoundingClientRect();
        cv.style.left = (tb.left - pb.left + par.scrollLeft - par.clientLeft) + 'px'; cv.style.top = (tb.top - pb.top + par.scrollTop - par.clientTop) + 'px';
        const w = tb.width, h = tb.height;
        cv.style.width = w + 'px'; cv.style.height = h + 'px';
        const r = window.devicePixelRatio || 1; if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
        draw();
      }
      function draw() {
        const g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
        g.lineWidth = 3 * (window.devicePixelRatio || 1); g.lineCap = g.lineJoin = 'round';
        cv.style.color = 'var(--ember)'; g.strokeStyle = getComputedStyle(cv).color || '#c8401a';
        (all[key] || []).forEach(st => { g.beginPath(); for (let i = 0; i < st.length; i += 2) { const x = st[i] * W, y = st[i + 1] * H; i ? g.lineTo(x, y) : g.moveTo(x, y); } if (st.length === 2) g.lineTo(st[0] * W + 1, st[1] * H); g.stroke(); });
        clr.hidden = !(all[key] && all[key].length);
      }
      const rel = e => { const b = cv.getBoundingClientRect(); return [+((e.clientX - b.left) / b.width).toFixed(3), +((e.clientY - b.top) / b.height).toFixed(3)]; };
      cv.addEventListener('pointerdown', e => { if (!on) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = rel(e); strokes().push(cur); if (strokes().length > 200) strokes().shift(); draw(); });
      cv.addEventListener('pointermove', e => { if (!cur) return; cur.push(...rel(e)); draw(); });
      const end = () => { if (!cur) return; cur = null; save(); };
      cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
      function set(v) { on = v; btn.setAttribute('aria-pressed', String(on)); cv.classList.toggle('on', on); place(); say(sayEl, on ? PL.on : PL.off); }
      btn.addEventListener('click', () => set(!on));
      document.addEventListener('keydown', e => { if (on && e.key === 'Escape') set(false); });
      clr.addEventListener('click', () => { delete all[key]; save(); draw(); say(sayEl, PL.gone); });
      if (window.ResizeObserver) new ResizeObserver(place).observe(T);
      window.addEventListener('resize', place); window.addEventListener('beforeprint', place);
      setTimeout(place, 50);
    });
  }
  const boot = () => { scrub(); pen(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => boot()); else setTimeout(() => boot(), 0);

  return { pt, drag, dial, sortable, chip, dnd, dragPair, say, scrub, pen, reduce, NS };
})();
