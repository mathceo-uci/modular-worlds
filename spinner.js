/* The Spinner Calculator (EN/ES): a wheel with n spots and a pin that walks.
   a + b: walk a steps from 0, then b more.  a − b: walk a, then b back.
   a × b: walk a to learn the hop size, then make b hops from 0 (a star polygon).
   Optional overlay: arrows k → a·k for every spot. Link with ?n=6&a=8&op=add&b=9. */
(function () {
  const $ = s => document.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const mod = (x, m) => ((x % m) + m) % m;
  const gcd = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) [x, y] = [y, x % y]; return x; };
  const fdiv = (x, m) => Math.floor(x / m);
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  let lang = (() => { try { return localStorage.getItem('mw-lang') === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } })();
  const T = (en, es) => (lang === 'es' ? es : en);
  const hooks = [];
  const onLang = f => { hooks.push(f); f(); };
  function setLang(l) {
    lang = l; document.body.dataset.lang = l;
    document.documentElement.lang = l;
    try { localStorage.setItem('mw-lang', l); } catch (e) {}
    document.querySelectorAll('.sp-lang .lg').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    hooks.forEach(f => f());
  }
  document.querySelectorAll('.sp-lang .lg').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- controls ---------- */
  const OPS = { add: '+', sub: '−', mul: '×' };
  const S = {
    n: 6, a: 8, b: 9, op: 'add', speed: 1, short: false, map: false,
    segs: [], si: 0, t: 0, dwell: 0, target: Infinity, playing: false, hold: 0, done: false, last: 0, seen: null, home: 0
  };
  const P = new URLSearchParams(location.search);
  const clampInt = (v, lo, hi, d) => { v = parseInt(v, 10); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
  S.n = clampInt(P.get('n'), 2, 36, 6);
  S.a = clampInt(P.get('a'), -999, 999, 8);
  S.b = clampInt(P.get('b'), -999, 999, 9);
  if (OPS[P.get('op')]) S.op = P.get('op');
  $('#in-n').value = S.n; $('#in-a').value = S.a; $('#in-b').value = S.b;

  function seg(id, items, init, fn, label) {
    const box = $('#' + id);
    box.innerHTML = items.map(([v, txt, aria]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(init)}"${aria ? ` data-aria="${v}"` : ''}>${txt}</button>`).join('');
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      fn(b.dataset.v);
    });
    onLang(() => {
      box.setAttribute('aria-label', T(label[0], label[1]));
      items.forEach(([v, , aria]) => { if (aria) box.querySelector(`[data-v="${v}"]`).setAttribute('aria-label', T(aria[0], aria[1])); });
    });
  }
  seg('seg-op', [['add', '+', ['plus', 'más']], ['sub', '−', ['minus', 'menos']], ['mul', '×', ['times', 'por']]], S.op, v => { S.op = v; changed(); }, ['Operation', 'Operación']);
  const SPEEDS = [['0.5', '<span lang="en">Slow</span><span lang="es">Lenta</span>'], ['1', '<span lang="en">Normal</span><span lang="es">Normal</span>'], ['2.5', '<span lang="en">Fast</span><span lang="es">Rápida</span>']];
  seg('seg-speed', SPEEDS, '1', v => { S.speed = +v; }, ['Speed', 'Velocidad']);

  const readInputs = () => {
    S.n = clampInt($('#in-n').value, 2, 36, S.n);
    S.a = clampInt($('#in-a').value, -999, 999, S.a);
    S.b = clampInt($('#in-b').value, -999, 999, S.b);
  };
  ['#in-n', '#in-a', '#in-b'].forEach(s => $(s).addEventListener('input', () => { readInputs(); changed(); }));
  ['#in-n', '#in-a', '#in-b'].forEach(s => $(s).addEventListener('change', () => { readInputs(); $('#in-n').value = S.n; $('#in-a').value = S.a; $('#in-b').value = S.b; }));
  ['#in-n', '#in-a', '#in-b'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); start(); } }));
  $('#n-down').addEventListener('click', () => { $('#in-n').value = Math.max(2, S.n - 1); readInputs(); changed(); });
  $('#n-up').addEventListener('click', () => { $('#in-n').value = Math.min(36, S.n + 1); readInputs(); changed(); });
  $('#short').addEventListener('change', e => { S.short = e.target.checked; changed(); });
  $('#map').addEventListener('change', e => { S.map = e.target.checked; renderLegend(); draw(); });

  /* ---------- geometry ---------- */
  const C = 220, R = 180;
  const ang = p => (p / S.n) * 2 * Math.PI - Math.PI / 2;
  const pt = (p, r) => [C + r * Math.cos(ang(p)), C + r * Math.sin(ang(p))];
  const spotR = () => Math.max(9, Math.min(22, (Math.PI * R / S.n) * 0.72));
  const f1 = v => v.toFixed(1);

  function drawStatic() {
    const n = S.n, sr = spotR(), fs = Math.max(11, Math.min(18, sr * 0.95));
    let h = `<circle class="rim" cx="${C}" cy="${C}" r="${R + sr + 8}"/>`;
    for (let k = 0; k < n; k++) {
      const [x, y] = pt(k, R);
      h += `<circle class="spot" data-k="${k}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(sr)}"/><text class="lbl" data-k="${k}" x="${f1(x)}" y="${f1(y)}" style="font-size:${fs}px">${k}</text>`;
    }
    $('#g-static').innerHTML = h;
  }

  /* ---------- the plan: a list of segments ---------- */
  function plan() {
    const n = S.n, a = S.a, b = S.b, r = mod(a, n);
    const segs = [{ kind: 'walk', cls: 'w1', from: 0, dir: a < 0 ? -1 : 1, count: Math.abs(a) }];
    if (S.op === 'add' || S.op === 'sub') {
      let dir = (S.op === 'add' ? 1 : -1) * (b < 0 ? -1 : 1), count = Math.abs(b);
      if (S.short) { count = mod(b, n); dir = S.op === 'add' ? 1 : -1; }
      segs.push({ kind: 'walk', cls: 'w2', from: r, dir, count });
    } else {
      let dir = b < 0 ? -1 : 1, count = Math.abs(b);
      if (S.short) { count = mod(b, n); dir = 1; }
      segs.push({ kind: 'hop', from: 0, dir, count, size: r });
    }
    return segs;
  }
  const result = () => mod(S.op === 'add' ? S.a + S.b : S.op === 'sub' ? S.a - S.b : S.a * S.b, S.n);

  /* position of the pin (in spots, not reduced) inside segment s at progress t */
  function posAt(s, t) {
    if (s.kind === 'walk') return s.from + s.dir * t;
    return s.from + s.dir * s.size * t;
  }
  const shown = t => (reduceMotion ? Math.floor(t + 1e-9) : t);

  /* ---------- drawing ---------- */
  function spiralGap(trailR) {
    const laps = S.segs.filter(s => s.kind === 'walk').reduce((x, s) => x + s.count / S.n, 0);
    return Math.min(14, (trailR - 72) / (laps + 1.5));
  }
  function spiral(s, t, startR, gap) {
    if (t <= 0) return '';
    const du = Math.max(1 / 10, t / 700);
    const pts = [];
    for (let u = 0; u <= t + 1e-9; u += du) pts.push(pt(posAt(s, u), startR - gap * u / S.n));
    pts.push(pt(posAt(s, t), startR - gap * t / S.n));
    return `<polyline class="${s.cls}" points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}"/>`;
  }
  /* control point of a hop arrow: pulled a little toward the centre and a little to the
     right of travel, so a → b and b → a are two different curves */
  function ctrl(x1, y1, x2, y2) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, side = 22;
    return [mx + (C - mx) * 0.25 - (y2 - y1) / L * side, my + (C - my) * 0.25 + (x2 - x1) / L * side];
  }
  function chord(p, q, rIn, cls, arrow) {
    const [x1, y1] = pt(p, rIn), [x2, y2] = pt(q, rIn);
    if (mod(p, S.n) === mod(q, S.n)) { /* a hop of size 0: a small loop */
      const [xo, yo] = pt(p, rIn - 22);
      return `<circle class="${cls}" cx="${f1(xo)}" cy="${f1(yo)}" r="11"/>`;
    }
    const [cx, cy] = ctrl(x1, y1, x2, y2);
    return `<path class="${cls}" d="M${f1(x1)},${f1(y1)} Q${f1(cx)},${f1(cy)} ${f1(x2)},${f1(y2)}"${arrow ? ` marker-end="url(#${arrow})"` : ''}/>`;
  }

  /* a point on the curved hop arrow at fraction u (same curve as chord) */
  function chordAt(p, q, rIn, u) {
    const [x1, y1] = pt(p, rIn), [x2, y2] = pt(q, rIn);
    if (mod(p, S.n) === mod(q, S.n)) return pt(p, rIn - 44);
    const [cx, cy] = ctrl(x1, y1, x2, y2), v = 1 - u;
    const x = v * v * x1 + 2 * v * u * cx + u * u * x2, y = v * v * y1 + 2 * v * u * cy + u * u * y2;
    /* nudge to the right of travel, so arrows going opposite ways keep separate badges */
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, side = 13;
    return [x - (y2 - y1) / L * side, y + (x2 - x1) / L * side];
  }
  function badge(x, y, k, now) {
    const w = String(k).length > 2 ? 15 : 12;
    return `<g class="hb${now ? ' now' : ''}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${w}"/><text x="${f1(x)}" y="${f1(y)}">${k}</text></g>`;
  }

  function draw() {
    const n = S.n, sr = spotR(), rIn = R - sr - 4, trailR = R - sr - 12;
    let h = '', topBadges = '', pos = 0, here = null, caption = '', caption2 = '', big = '', nextTxt = '';
    const seen = new Set([0]);
    /* overlay: × a for every spot */
    if (S.map && S.op === 'mul') {
      const r = mod(S.a, n);
      for (let k = 0; k < n; k++) h += chord(k, r * k, rIn, 'map', 'arr-map');
    }
    S.segs.forEach((s, i) => {
      if (i > S.si) return;
      const t = i < S.si ? s.count : shown(S.t);
      const faded = S.segs[i + 1] && S.segs[i + 1].kind === 'hop' && i < S.si;
      if (s.kind === 'walk') {
        const gap = spiralGap(trailR), s0 = S.segs[0];
        let out = spiral(s, t, s.cls === 'w2' ? trailR - gap * s0.count / n - 9 : trailR, gap);
        if (faded) out = out.replace('class="w1"', 'class="w1 w0"');
        h += out;
        for (let u = 1; u <= Math.floor(t); u++) if (s.cls === 'w2') seen.add(mod(posAt(s, u), n));
      } else {
        const full = Math.floor(t + 1e-9);
        /* each distinct arrow is drawn once, labelled with the latest hop that used it;
           older arrows fade, the newest hop is bold */
        const latest = new Map();
        for (let k = 1; k <= full; k++) { latest.set(mod(posAt(s, k - 1), n) + '>' + mod(posAt(s, k), n), k); seen.add(mod(posAt(s, k), n)); }
        const moving = t > full && s.size;
        const newest = moving ? full + 1 : full;
        let badges = '';
        latest.forEach((k, key) => {
          const [p, q] = key.split('>').map(Number), now = k === newest;
          if (now) return;
          h += chord(p, q, rIn, 'hop old', 'arr-old');
          const [bx, by] = chordAt(p, q, rIn, 0.72); badges += badge(bx, by, k, false);
        });
        if (newest >= 1) {
          const p = mod(posAt(s, newest - 1), n), q = mod(posAt(s, newest), n);
          if (moving) h += chord(posAt(s, full), posAt(s, t), rIn, 'hop now', false);
          else h += chord(p, q, rIn, 'hop now', 'arr-hop');
          const [bx, by] = chordAt(p, q, rIn, 0.72); badges += badge(bx, by, newest, true);
        }
        topBadges = badges;
      }
      if (i === S.si) pos = posAt(s, t);
    });
    here = mod(Math.round(pos), n);
    const s = S.segs[S.si];
    if (s) {
      const t = shown(S.t);
      if (S.hold > 0 && S.segs[S.si + 1]) {
        nextTxt = S.op === 'mul' ? `× ${S.b}` : `${OPS[S.op]} ${S.b}`;
      }
      if (s.kind === 'walk') {
        const st = Math.floor(t + 1e-9);
        caption = T(`step ${st} of ${s.count}`, `paso ${st} de ${s.count}`);
        const laps = Math.floor(st / n);
        if (laps) caption2 = T(`${laps} lap${laps > 1 ? 's' : ''}`, `${laps} vuelta${laps > 1 ? 's' : ''}`);
      } else {
        const st = Math.floor(t + 1e-9);
        caption = T(`hop ${st} of ${s.count}`, `salto ${st} de ${s.count}`);
      }
    }
    big = String(here);
    /* pin */
    const [px, py] = pt(pos, R - sr - 18);
    const a = ang(pos), hx = C + (R - sr - 6) * Math.cos(a), hy = C + (R - sr - 6) * Math.sin(a);
    const w = 9, bx = C + (R - sr - 22) * Math.cos(a), by = C + (R - sr - 22) * Math.sin(a);
    const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    h += `<line class="pin" x1="${C}" y1="${C}" x2="${f1(px)}" y2="${f1(py)}"/><path class="pinhead" d="M${f1(hx)},${f1(hy)} L${f1(bx + nx)},${f1(by + ny)} L${f1(bx - nx)},${f1(by - ny)} z"/>`;
    h += `<circle class="hub" cx="${C}" cy="${C}" r="60"/><text class="big" x="${C}" y="${C - 12}" aria-hidden="true">${big}</text><text class="cap" x="${C}" y="${C + 22}" aria-hidden="true">${caption}</text><text class="cap" x="${C}" y="${C + 39}" aria-hidden="true">${caption2}</text>`;
    h += topBadges;
    if (nextTxt) h += `<text class="next" x="${C}" y="${C - 80}" aria-hidden="true">${nextTxt}</text>`;
    $('#g-dyn').innerHTML = h;
    /* spot classes */
    document.querySelectorAll('#g-static .spot').forEach(el => {
      const k = +el.dataset.k;
      el.classList.toggle('here', k === here);
      el.classList.toggle('seen', k !== here && S.op === 'mul' && S.si === 1 && seen.has(k));
      el.classList.toggle('home', k === 0 && k !== here);
    });
    document.querySelectorAll('#g-static .lbl').forEach(el => el.classList.toggle('here', +el.dataset.k === here));
    renderStrip();
    $('#wheel-t').textContent = T(`Spinner with ${n} spots, 0 to ${n - 1}. The pin points to ${here}.`, `Ruleta con ${n} casillas, del 0 al ${n - 1}. La aguja apunta al ${here}.`) +
      (S.map && S.op === 'mul' ? ' ' + mapSummary() : '');
  }

  /* ---------- the hop strip: 0 → 3 → 6 → 2 … one chip per hop ---------- */
  let stripKey = '';
  function renderStrip() {
    const box = $('#hops'), s = S.segs[1];
    if (!s || s.kind !== 'hop' || !S.segs.length) { if (stripKey) { box.innerHTML = ''; box.hidden = true; stripKey = ''; } return; }
    const atHops = S.si === 1 && S.hold <= 0;
    const t = atHops ? Math.floor(shown(S.t) + 1e-9) : 0;
    const moving = atHops && S.t > t + 1e-9;
    const key = [S.n, S.a, S.b, S.short, t, moving, atHops, lang].join('|');
    if (key === stripKey) return;
    stripKey = key; box.hidden = false;
    const MAX = 60, lo = Math.max(1, Math.min(t - 40, s.count - MAX + 1)), hi = Math.min(s.count, lo + MAX - 1);
    const chip = (k, cls, val, top, sub) => `<li class="${cls}"${k === t && atHops ? ' aria-current="step"' : ''}><small>${top}</small><b>${val}</b>${sub ? `<small class="sub">${sub}</small>` : ''}</li>`;
    let h = chip(0, 'start' + (t === 0 && atHops ? ' cur' : ''), 0, T('start', 'inicio'), '');
    if (lo > 1) h += `<li class="more" aria-hidden="true">…</li>`;
    for (let k = lo; k <= hi; k++) {
      const v = mod(posAt(s, k), S.n), done = atHops && k <= t;
      const home = done && v === 0;
      const cls = done ? (k === t ? 'cur' : 'done') + (home ? ' home' : '') : (moving && k === t + 1 ? 'next' : 'todo');
      h += chip(k, cls, done ? v : '?', T(`hop ${k}`, `salto ${k}`), home ? T('home', 'casa') : '');
    }
    if (hi < s.count) h += `<li class="more">+${s.count - hi}</li>`;
    box.innerHTML = `<h3>${T('The hops, one by one', 'Los saltos, uno por uno')}</h3><ol aria-label="${T('Hops', 'Saltos')}">${h}</ol>`;
    const cur = box.querySelector('.cur, .next');
    if (cur && box.scrollWidth > box.clientWidth) box.scrollLeft = cur.offsetLeft - box.clientWidth / 2;
  }

  /* ---------- words ---------- */
  const neg = x => (x < 0 ? `(${x})` : String(x));
  const divLine = x => { const q = fdiv(x, S.n), r = mod(x, S.n); return `${x} = ${neg(q)} · ${S.n} + ${r}`; };
  const modW = () => T(`mod ${S.n}`, `mód ${S.n}`);
  const dirW = d => (d > 0 ? T('clockwise', 'en el sentido del reloj') : T('counterclockwise', 'en sentido contrario al reloj'));
  function hopVisits() {
    const r = mod(S.a, S.n), g = gcd(r, S.n), list = [];
    for (let k = 0; k < S.n; k += g || S.n) list.push(k);
    return { g: g || S.n, period: S.n / (g || S.n), list };
  }
  function mapSummary() {
    const r = mod(S.a, S.n), g = gcd(r, S.n);
    if (g === 1) return T(`gcd(${r}, ${S.n}) = 1, so every spot gets exactly one arrow: × ${r} shuffles the wheel and can be undone.`,
      `mcd(${r}, ${S.n}) = 1, así que a cada casilla le llega exactamente una flecha: × ${r} baraja la ruleta y se puede deshacer.`);
    const hit = hopVisits().list.join(', ');
    return T(`gcd(${r}, ${S.n}) = ${g || S.n}, so arrows only reach ${hit}, and each of those gets ${g || S.n}. × ${r} can't be undone on this wheel.`,
      `mcd(${r}, ${S.n}) = ${g || S.n}, así que las flechas solo llegan a ${hit}, y a cada una le llegan ${g || S.n}. × ${r} no se puede deshacer en esta ruleta.`);
  }
  function sayPhase(which) {
    const n = S.n, a = S.a, b = S.b, r = mod(a, n), s0 = S.segs[0], s1 = S.segs[1];
    const first = T(`Start at 0. Walk ${s0.count} step${s0.count === 1 ? '' : 's'} ${dirW(s0.dir)}.`, `Empieza en 0. Camina ${s0.count} paso${s0.count === 1 ? '' : 's'} ${dirW(s0.dir)}.`);
    const landed1 = T(`Landed on ${r}: ${divLine(a)}, so ${a} ≡ ${r} (${modW()}).`, `Caíste en ${r}: ${divLine(a)}, así que ${a} ≡ ${r} (${modW()}).`);
    let next = '';
    if (S.op === 'mul') next = T(`Next: × ${b}. Each hop is ${r} spot${r === 1 ? '' : 's'}. Back to 0, then ${s1.count} hop${s1.count === 1 ? '' : 's'} ${dirW(s1.dir)}.`, `Ahora: × ${b}. Cada salto mide ${r} casilla${r === 1 ? '' : 's'}. De vuelta al 0, y ${s1.count} salto${s1.count === 1 ? '' : 's'} ${dirW(s1.dir)}.`);
    else next = T(`Next: ${OPS[S.op]} ${b}. Walk ${s1.count} step${s1.count === 1 ? '' : 's'} ${dirW(s1.dir)} from ${r}.`, `Ahora: ${OPS[S.op]} ${b}. Camina ${s1.count} paso${s1.count === 1 ? '' : 's'} ${dirW(s1.dir)} desde ${r}.`);
    if (S.short && s1.count !== Math.abs(b)) next += T(` (Shortcut: ${b} ≡ ${mod(b, n)}.)`, ` (Atajo: ${b} ≡ ${mod(b, n)}.)`);
    if (which === 0) return first;
    if (which === 1) return landed1 + '\n' + next;
    const ans = result(), rb = mod(b, n);
    let lines = [landed1];
    if (S.op === 'add') {
      lines.push(T(`${b} ≡ ${rb}, so ${r} + ${b} ≡ ${r} + ${rb} = ${r + rb}${r + rb >= n ? ` ≡ ${ans}` : ''}.`, `${b} ≡ ${rb}, así que ${r} + ${neg(b)} ≡ ${r} + ${rb} = ${r + rb}${r + rb >= n ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Check: ${a} + ${neg(b)} = ${a + b}, and ${divLine(a + b)}.`, `Comprueba: ${a} + ${neg(b)} = ${a + b}, y ${divLine(a + b)}.`));
      lines.push(T(`Answer: ${a} + ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} + ${neg(b)} ≡ ${ans} (${modW()})`));
    } else if (S.op === 'sub') {
      const d = r - rb;
      lines.push(T(`${b} ≡ ${rb}, so ${r} − ${neg(b)} ≡ ${r} − ${rb} = ${d}${d < 0 ? ` ≡ ${ans}` : ''}.`, `${b} ≡ ${rb}, así que ${r} − ${neg(b)} ≡ ${r} − ${rb} = ${d}${d < 0 ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Check: ${a} − ${neg(b)} = ${a - b}, and ${divLine(a - b)}.`, `Comprueba: ${a} − ${neg(b)} = ${a - b}, y ${divLine(a - b)}.`));
      lines.push(T(`Answer: ${a} − ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} − ${neg(b)} ≡ ${ans} (${modW()})`));
    } else {
      const hv = hopVisits();
      if (r === 0) lines.push(T(`Hops of size 0 never move: the pin stays on 0.`, `Los saltos de tamaño 0 no se mueven: la aguja se queda en 0.`));
      else if (s1.count >= hv.period) lines.push(T(`Back on 0 after ${hv.period} hop${hv.period === 1 ? '' : 's'} (${n} ÷ gcd(${r}, ${n})), so the hops repeat. The pin only ever visits ${hv.list.join(', ')}.`,
        `De vuelta en 0 después de ${hv.period} salto${hv.period === 1 ? '' : 's'} (${n} ÷ mcd(${r}, ${n})), así que los saltos se repiten. La aguja solo visita ${hv.list.join(', ')}.`));
      lines.push(T(`${s1.count} hops of ${r}: ${r} × ${neg(b)} = ${r * b}${mod(r * b, n) !== r * b ? ` ≡ ${ans}` : ''}.`, `${s1.count} saltos de ${r}: ${r} × ${neg(b)} = ${r * b}${mod(r * b, n) !== r * b ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Check: ${a} × ${neg(b)} = ${a * b}, and ${divLine(a * b)}.`, `Comprueba: ${a} × ${neg(b)} = ${a * b}, y ${divLine(a * b)}.`));
      lines.push(T(`Answer: ${a} × ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} × ${neg(b)} ≡ ${ans} (${modW()})`));
    }
    return lines.join('\n');
  }
  let phaseShown = -1;
  const minus = x => String(x).replace(/(^|[^\w])-(?=\d)/g, '$1−');
  function narrate(which) { phaseShown = which; $('#say').textContent = minus(sayPhase(which)); }
  onLang(() => { if (phaseShown >= 0 && S.segs.length) narrate(phaseShown); });

  const history = [];
  function logIt() {
    history.unshift({ n: S.n, a: S.a, b: S.b, op: S.op, ans: result() });
    if (history.length > 8) history.pop();
    renderLog();
  }
  function renderLog() {
    $('#log').innerHTML = history.map(h => `<li>${minus(h.a)} ${OPS[h.op]} ${minus(neg(h.b))} ≡ ${h.ans} (${T('mod', 'mód')} ${h.n})</li>`).join('');
  }
  onLang(renderLog);

  function exprText() {
    $('#expr').innerHTML = `${minus(S.a)} ${OPS[S.op]} ${minus(neg(S.b))} <small>(${modW()})</small>`;
    $('#map-row').hidden = S.op !== 'mul';
  }
  onLang(exprText);

  /* ---------- the animation loop ---------- */
  const HOLD = 1600;
  function stepMs(s) {
    const base = s.kind === 'walk' ? Math.max(70, Math.min(450, 4200 / Math.max(1, s.count))) : Math.max(220, Math.min(800, 6000 / Math.max(1, s.count)));
    return base / S.speed;
  }
  function tick(now) {
    const dt = Math.min(100, now - (S.last || now)); S.last = now;
    if (S.playing && !S.done) {
      const s = S.segs[S.si];
      if (S.hold > 0) {
        S.hold -= dt * S.speed;
        if (S.hold <= 0) { S.hold = 0; S.si++; S.t = 0; }
      } else {
        if (S.dwell > 0) { S.dwell -= dt * S.speed; draw(); requestAnimationFrame(tick); return; }
        const before = Math.floor(S.t + 1e-9);
        S.t = Math.min(s.count, S.target, S.t + dt / stepMs(s));
        if (s.kind === 'hop' && Math.floor(S.t + 1e-9) > before && S.t < s.count) { S.t = before + 1; S.dwell = 380; }
        if (S.t >= S.target) { S.playing = false; S.target = Infinity; syncPause(); }
        if (S.t >= s.count) {
          if (S.segs[S.si + 1]) { S.hold = HOLD; narrate(1); }
          else finish();
        }
      }
      draw();
    }
    requestAnimationFrame(tick);
  }
  function finish() {
    S.done = true; S.playing = false; S.t = S.segs[S.si].count;
    narrate(2); logIt(); syncPause();
  }
  function start() {
    readInputs(); exprText();
    S.segs = plan(); S.si = 0; S.t = 0; S.hold = 0; S.dwell = 0; S.done = false; S.target = Infinity; S.playing = true;
    narrate(0); syncPause(); draw();
    if (S.segs[0].count === 0) { S.hold = 0; S.si = 0; S.t = 0; S.segs[1] ? (S.hold = HOLD / 2, narrate(1)) : finish(); }
  }
  function changed() {
    readInputs(); drawStatic(); exprText();
    S.segs = plan(); S.si = 0; S.t = 0; S.hold = 0; S.dwell = 0; S.done = false; S.playing = false; S.target = Infinity;
    phaseShown = -1;
    $('#say').textContent = T('Press “Spin it” to watch the pin walk.', 'Presiona “¡A girar!” para ver caminar la aguja.');
    syncPause(); renderLegend(); draw();
  }
  function syncPause() {
    const p = $('#pause');
    p.setAttribute('aria-pressed', String(!S.playing && !S.done && S.segs.length > 0 && (S.t > 0 || S.si > 0 || S.hold > 0)));
  }
  $('#go').addEventListener('click', start);
  $('#pause').addEventListener('click', () => {
    if (S.done) return;
    if (!S.playing && S.t === 0 && S.si === 0 && phaseShown < 0) { start(); return; }
    S.playing = !S.playing; S.target = Infinity; syncPause();
  });
  $('#step').addEventListener('click', () => {
    if (S.done) return;
    if (phaseShown < 0) { start(); S.playing = false; }
    if (S.hold > 0) { S.hold = 0; S.si++; S.t = 0; draw(); return; }
    const s = S.segs[S.si];
    if (S.t >= s.count) { if (S.segs[S.si + 1]) { S.hold = 0; S.si++; S.t = 0; draw(); } return; }
    S.target = Math.min(s.count, (Number.isFinite(S.target) ? S.target : Math.floor(S.t + 1e-9)) + 1); S.playing = true; syncPause();
  });
  $('#skip').addEventListener('click', () => {
    if (phaseShown < 0) start();
    S.si = S.segs.length - 1; S.hold = 0; finish(); draw();
  });

  /* ---------- try this ---------- */
  const TRIES = [
    [6, 8, 'add', 9, 'Spin 8 + 9 on the 6-wheel, then 2 + 3. Why do they land on the same spot?', 'Gira 8 + 9 en la ruleta de 6, y luego 2 + 3. ¿Por qué caen en la misma casilla?'],
    [12, 5, 'sub', 9, 'On the 12-wheel, 5 − 9 walks past 0. Where does it land? What time is it 9 hours before 5 o’clock?', 'En la ruleta de 12, 5 − 9 pasa por el 0. ¿Dónde cae? ¿Qué hora era 9 horas antes de las 5?'],
    [6, 4, 'add', 1, 'On the 6-wheel, find every b that makes 4 + b land on 0. What do they have in common?', 'En la ruleta de 6, encuentra todos los b que hacen que 4 + b caiga en 0. ¿Qué tienen en común?'],
    [7, -3, 'add', 0, 'Spin −3 + 0 on the 7-wheel. Which positive number lands on the same spot?', 'Gira −3 + 0 en la ruleta de 7. ¿Qué número positivo cae en la misma casilla?'],
    [6, 2, 'mul', 9, 'Make 2 × b for b = 1, 2, 3, … on the 6-wheel. Which spots does the pin ever reach? Now try 5 × b.', 'Haz 2 × b para b = 1, 2, 3, … en la ruleta de 6. ¿A qué casillas llega la aguja? Ahora prueba 5 × b.'],
    [12, 5, 'mul', 12, 'Which hop sizes visit every spot of the 12-wheel? Make a conjecture, then test it on the 10-wheel.', '¿Qué tamaños de salto visitan todas las casillas de la ruleta de 12? Haz una conjetura y pruébala en la ruleta de 10.'],
    [7, 3, 'mul', 1, 'The Clockmaker’s Lock: on the 7-wheel, which b makes 3 × b land on 1? On 4?', 'El candado del relojero: en la ruleta de 7, ¿qué b hace que 3 × b caiga en 1? ¿Y en 4?'],
    [5, 7, 'mul', 7, 'What if the wheel had 1 spot? Or 0? Explain why the calculator starts at n = 2.', '¿Y si la ruleta tuviera 1 casilla? ¿O 0? Explica por qué la calculadora empieza en n = 2.']
  ];
  function renderTries() {
    $('#tries').innerHTML = TRIES.map(([n, a, op, b, en, es], i) => `<li>${lang === 'es' ? es : en}<button type="button" data-i="${i}">${T('Set it up', 'Prepararlo')}</button></li>`).join('');
  }
  onLang(renderTries);
  $('#tries').addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const [n, a, op, b] = TRIES[+btn.dataset.i];
    $('#in-n').value = n; $('#in-a').value = a; $('#in-b').value = b; S.op = op;
    document.querySelectorAll('#seg-op button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === op)));
    changed();
    $('#calc').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    $('#go').focus({ preventScroll: true });
  });

  /* ---------- legend ---------- */
  function renderLegend() {
    const line = (cls, dash) => `<svg viewBox="0 0 34 14" aria-hidden="true"><line x1="2" y1="7" x2="32" y2="7" class="${cls}" style="stroke:var(${cls === 'w1' ? '--sea' : cls === 'w2' ? '--ember' : '--brass'});stroke-width:4;${dash ? 'stroke-dasharray:7 4' : ''}"/></svg>`;
    let h = `<span>${line('w1')}${T('walk of a (solid)', 'caminata de a (continua)')}</span>`;
    if (S.op === 'mul') h += `<span>${line('hop')}${T('hops of b (arrows, numbered; newest is bold)', 'saltos de b (flechas numeradas; la más nueva en negrita)')}</span><span><i class="seen" aria-hidden="true"></i>${T('spot a hop landed on', 'casilla donde cayó un salto')}</span>`;
    if (S.op === 'mul' && S.map) h += `<span><svg viewBox="0 0 34 14" aria-hidden="true"><line x1="2" y1="7" x2="32" y2="7" style="stroke:var(--mute);stroke-width:1.6"/></svg>${T('thin arrows: k → a · k', 'flechas delgadas: k → a · k')}</span>`;
    if (S.op !== 'mul') h += `<span>${line('w2', 1)}${T('walk of b (dashed, inside)', 'caminata de b (punteada, por dentro)')}</span>`;
    h += `<span><i class="here" aria-hidden="true"></i>${T('pin is here (thick ring)', 'aquí está la aguja (anillo grueso)')}</span>`;
    $('#legend').innerHTML = h;
  }
  onLang(renderLegend);

  /* ---------- go ---------- */
  setLang(lang);
  changed();
  requestAnimationFrame(tick);
  window.MWSpinner = { S, start, plan, result, sayPhase };
})();
