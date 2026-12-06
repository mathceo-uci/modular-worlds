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
  let lang = (() => { try { return document.documentElement.lang.slice(0, 2) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } })();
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
  const OPS = { num: '', add: '+', sub: '−', mul: '×' };
  /* how a calculation is written: 17, or 8 + 9, or 8 − (−3) */
  const ex = (a, b, op = S.op) => (op === 'num' ? minus(a) : `${minus(a)} ${OPS[op]} ${minus(neg(b))}`);
  const S = {
    n: 6, a: 8, b: 9, op: 'add', speed: 1, compare: false, map: false, ids: { stat: '#g-static', dyn: '#g-dyn', title: '#wheel-t' },
    segs: [], si: 0, t: 0, dwell: 0, allDone: false, target: Infinity, playing: false, hold: 0, done: false, last: 0, seen: null, home: 0
  };
  /* the second wheel: the same sum with a and b reduced first */
  const V2 = { segs: [], si: 0, t: 0, dwell: 0, allDone: false, hold: 0, done: false, target: Infinity, a: 0, b: 0, ids: { stat: '#g2-static', dyn: '#g2-dyn', title: '#wheel2-t' } };
  const views = () => (S.compare ? [S, V2] : [S]);
  const P = new URLSearchParams(location.search);
  const clampInt = (v, lo, hi, d) => { v = parseInt(v, 10); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
  S.n = clampInt(P.get('n'), 2, 36, 6);
  S.a = clampInt(P.get('a'), -999, 999, 8);
  S.b = clampInt(P.get('b'), -999, 999, 9);
  if (OPS[P.get('op')] !== undefined) S.op = P.get('op');
  /* ?simple=1: the first-look version, one integer on the wheel, no operations */
  const SIMPLE = P.get('simple') === '1';
  if (SIMPLE) { S.op = 'num'; document.body.classList.add('simple'); document.title = 'La Ruota dei Resti'; }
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
  seg('seg-op', [['num', '<span lang="en">solo a</span><span lang="es">solo a</span>', ['solo a, nessuna operazione', 'solo a, sin operación']], ['add', '+', ['plus', 'más']], ['sub', '−', ['minus', 'menos']], ['mul', '×', ['times', 'por']]], S.op, v => { S.op = v; changed(); }, ['Operazione', 'Operación']);
  const SPEEDS = [['0.5', '<span lang="en">Lenta</span><span lang="es">Lenta</span>'], ['1', '<span lang="en">Normale</span><span lang="es">Normal</span>'], ['2.5', '<span lang="en">Veloce</span><span lang="es">Rápida</span>']];
  seg('seg-speed', SPEEDS, '1', v => { S.speed = +v; }, ['Velocità', 'Velocidad']);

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
  $('#compare').addEventListener('change', e => { S.compare = e.target.checked; changed(); });
  $('#map').addEventListener('change', e => { S.map = e.target.checked; renderLegend(); drawAll(); });

  /* ---------- geometry ---------- */
  const C = 220, R = 180;
  const ang = p => (p / S.n) * 2 * Math.PI - Math.PI / 2;
  const pt = (p, r) => [C + r * Math.cos(ang(p)), C + r * Math.sin(ang(p))];
  const spotR = () => Math.max(9, Math.min(22, (Math.PI * R / S.n) * 0.72));
  const f1 = v => v.toFixed(1);

  function drawStatic() {
    staticInto('#g-static');
    if (S.compare) staticInto('#g2-static');
  }
  function staticInto(sel) {
    const n = S.n, sr = spotR(), fs = Math.max(11, Math.min(18, sr * 0.95));
    let h = `<circle class="rim" cx="${C}" cy="${C}" r="${R + sr + 8}"/>`;
    for (let k = 0; k < n; k++) {
      const [x, y] = pt(k, R);
      h += `<circle class="spot" data-k="${k}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(sr)}"/><text class="lbl" data-k="${k}" x="${f1(x)}" y="${f1(y)}" style="font-size:${fs}px">${k}</text>`;
    }
    $(sel).innerHTML = h;
  }

  /* ---------- the plan: a list of segments ---------- */
  function plan(a = S.a, b = S.b) {
    const n = S.n, r = mod(a, n);
    const segs = [{ kind: 'walk', cls: 'w1', from: 0, dir: a < 0 ? -1 : 1, count: Math.abs(a) }];
    if (S.op === 'num') return segs;
    if (S.op === 'add' || S.op === 'sub') {
      const dir = (S.op === 'add' ? 1 : -1) * (b < 0 ? -1 : 1), count = Math.abs(b);
      segs.push({ kind: 'walk', cls: 'w2', from: r, dir, count });
    } else {
      const dir = b < 0 ? -1 : 1, count = Math.abs(b);
      segs.push({ kind: 'hop', from: 0, dir, count, size: r });
    }
    return segs;
  }
  const result = () => mod(S.op === 'num' ? S.a : S.op === 'add' ? S.a + S.b : S.op === 'sub' ? S.a - S.b : S.a * S.b, S.n);

  /* position of the pin (in spots, not reduced) inside segment s at progress t */
  function posAt(s, t) {
    if (s.kind === 'walk') return s.from + s.dir * t;
    return s.from + s.dir * s.size * t;
  }
  const shown = t => (reduceMotion ? Math.floor(t + 1e-9) : t);

  /* ---------- drawing ---------- */
  function spiralGap(V, trailR) {
    const laps = V.segs.filter(s => s.kind === 'walk').reduce((x, s) => x + s.count / S.n, 0);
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

  function drawAll() { views().forEach(draw); }
  function draw(V = S) {
    const n = S.n, sr = spotR(), rIn = R - sr - 4, trailR = R - sr - 12;
    let h = '', topBadges = '', pos = 0, here = null, caption = '', caption2 = '', big = '', nextTxt = '';
    const seen = new Set([0]);
    /* overlay: × a for every spot */
    if (S.map && S.op === 'mul') {
      const r = mod(V.a, n);
      for (let k = 0; k < n; k++) h += chord(k, r * k, rIn, 'map', 'arr-map');
    }
    V.segs.forEach((s, i) => {
      if (i > V.si) return;
      const t = i < V.si ? s.count : shown(V.t);
      const faded = V.segs[i + 1] && V.segs[i + 1].kind === 'hop' && i < V.si;
      if (s.kind === 'walk') {
        const gap = spiralGap(V, trailR), s0 = V.segs[0];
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
      if (i === V.si) pos = posAt(s, t);
    });
    here = mod(Math.round(pos), n);
    const s = V.segs[V.si];
    if (s) {
      const t = shown(V.t);
      if (V.hold > 0 && V.segs[V.si + 1]) {
        nextTxt = S.op === 'mul' ? `× ${minus(V.b)}` : `${OPS[S.op]} ${minus(V.b)}`;
      }
      if (s.kind === 'walk') {
        const st = Math.floor(t + 1e-9);
        caption = T(`passo ${st} di ${s.count}`, `paso ${st} de ${s.count}`);
        const laps = Math.floor(st / n);
        if (laps) caption2 = T(`${laps} × giro${laps > 1 ? '' : ''}`, `${laps} vuelta${laps > 1 ? '' : ''}`);
      } else {
        const st = Math.floor(t + 1e-9);
        caption = T(`salto ${st} di ${s.count}`, `salto ${st} de ${s.count}`);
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
    $(V.ids.dyn).innerHTML = h;
    /* spot classes */
    document.querySelectorAll(V.ids.stat + ' .spot').forEach(el => {
      const k = +el.dataset.k;
      el.classList.toggle('here', k === here);
      el.classList.toggle('seen', k !== here && S.op === 'mul' && V.si === 1 && seen.has(k));
      el.classList.toggle('home', k === 0 && k !== here);
    });
    document.querySelectorAll(V.ids.stat + ' .lbl').forEach(el => el.classList.toggle('here', +el.dataset.k === here));
    if (V === S) renderStrip();
    $(V.ids.title).textContent = T(`Ruota con ${n} caselle, da 0 a ${n - 1}. La lancetta indica ${here}.`, `Ruleta con ${n} casillas, del 0 al ${n - 1}. La aguja apunta al ${here}.`) +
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
    const key = [S.n, S.a, S.b, S.op, t, moving, atHops, lang].join('|');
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
      h += chip(k, cls, done ? v : '?', T(`salto ${k}`, `salto ${k}`), home ? T('home', 'casa') : '');
    }
    if (hi < s.count) h += `<li class="more">+${s.count - hi}</li>`;
    box.innerHTML = `<h3>${T('I salti, uno per uno', 'Los saltos, uno por uno')}</h3><ol aria-label="${T('Salti', 'Saltos')}">${h}</ol>`;
    const cur = box.querySelector('.cur, .next');
    if (cur && box.scrollWidth > box.clientWidth) box.scrollLeft = cur.offsetLeft - box.clientWidth / 2;
  }

  /* ---------- words ---------- */
  const neg = x => (x < 0 ? `(${x})` : String(x));
  const divLine = x => { const q = fdiv(x, S.n), r = mod(x, S.n); return `${x} = ${neg(q)} · ${S.n} + ${r}`; };
  const modW = () => T(`mod ${S.n}`, `mód ${S.n}`);
  const dirW = d => (d > 0 ? T('in senso orario', 'en el sentido del reloj') : T('in senso antiorario', 'en sentido contrario al reloj'));
  function hopVisits() {
    const r = mod(S.a, S.n), g = gcd(r, S.n), list = [];
    for (let k = 0; k < S.n; k += g || S.n) list.push(k);
    return { g: g || S.n, period: S.n / (g || S.n), list };
  }
  function mapSummary() {
    const r = mod(S.a, S.n), g = gcd(r, S.n);
    if (g === 1) return T(`gcd(${r}, ${S.n}) = 1, quindi ogni casella riceve esattamente una freccia: × ${r} rimescola la ruota e si può annullare.`,
      `mcd(${r}, ${S.n}) = 1, así que a cada casilla le llega exactamente una flecha: × ${r} baraja la ruleta y se puede deshacer.`);
    const hit = hopVisits().list.join(', ');
    return T(`gcd(${r}, ${S.n}) = ${g || S.n}, quindi le frecce arrivano solo a ${hit}, e ognuna di queste ne riceve ${g || S.n}. × ${r} non si può annullare su questa ruota.`,
      `mcd(${r}, ${S.n}) = ${g || S.n}, así que las flechas solo llegan a ${hit}, y a cada una le llegan ${g || S.n}. × ${r} no se puede deshacer en esta ruleta.`);
  }
  function sayPhase(which) {
    const n = S.n, a = S.a, b = S.b, r = mod(a, n), s0 = S.segs[0], s1 = S.segs[1];
    const first = T(`Parti da 0. Avanza di ${s0.count} ${s0.count === 1 ? '' : ''} ${dirW(s0.dir)}.`, `Empieza en 0. Camina ${s0.count} paso${s0.count === 1 ? '' : ''} ${dirW(s0.dir)}.`);
    const landed1 = T(`Arrivo su ${r}: ${divLine(a)}, quindi ${a} ≡ ${r} (${modW()}).`, `Caíste en ${r}: ${divLine(a)}, así que ${a} ≡ ${r} (${modW()}).`);
    let next = '';
    if (!s1) next = '';
    else if (S.op === 'mul') next = T(`Poi: × ${b}. Ogni salto avanza di ${r} ${r === 1 ? '' : ''}. Torna a 0; salti da fare: ${s1.count} ${s1.count === 1 ? '' : ''} ${dirW(s1.dir)}.`, `Ahora: × ${b}. Cada salto mide ${r} casilla${r === 1 ? '' : ''}. De vuelta al 0, y ${s1.count} salto${s1.count === 1 ? '' : ''} ${dirW(s1.dir)}.`);
    else next = T(`Poi: ${OPS[S.op]} ${b}. Avanza di ${s1.count} ${s1.count === 1 ? '' : ''} ${dirW(s1.dir)} partendo da ${r}.`, `Ahora: ${OPS[S.op]} ${b}. Camina ${s1.count} paso${s1.count === 1 ? '' : ''} ${dirW(s1.dir)} desde ${r}.`);
    if (which === 0) return first;
    if (S.op === 'num') {
      const q = fdiv(a, n), laps = Math.abs(q);
      const lines = [landed1];
      if (a >= n) lines.push(T(`Cioè ${q} × giro completo${q === 1 ? '' : ''} di ${n}, più ${r} in avanti${r === 1 ? '' : ''}.`, `Son ${q} vuelta${q === 1 ? '' : ''} completa${q === 1 ? '' : ''} de ${n}, más ${r} paso${r === 1 ? '' : ''}.`));
      else if (a < 0) lines.push(T(`Tornare indietro di ${-a} equivale a ${laps} × giro${laps === 1 ? '' : ''} indietro, poi ${r} ${r === 1 ? '' : ''} in avanti.`, `Retroceder ${-a} es lo mismo que ${laps} vuelta${laps === 1 ? '' : ''} hacia atrás y luego ${r} paso${r === 1 ? '' : ''} hacia adelante.`));
      else lines.push(T(`${a} è minore di ${n}, quindi è già il suo stesso resto.`, `${a} es menor que ${n}, así que ya es su propio residuo.`));
      lines.push(T(`Tutta la famiglia di questa casella: …, ${[r - 2 * n, r - n, r, r + n, r + 2 * n].join(', ')}, …`, `Toda la familia de esta casilla: …, ${[r - 2 * n, r - n, r, r + n, r + 2 * n].join(', ')}, …`));
      lines.push(T(`Risposta: ${a} ≡ ${r} (${modW()})`, `Respuesta: ${a} ≡ ${r} (${modW()})`));
      if (S.compare) lines.push(T(`Seconda ruota: ${r} arriva su ${r} anche qui. Stessa casella.`, `Segunda ruleta: ${r} también cae en ${r}. La misma casilla.`));
      return lines.join('\n');
    }
    if (which === 1) return landed1 + '\n' + next;
    const ans = result(), rb = mod(b, n);
    let lines = [landed1];
    if (S.op === 'add') {
      lines.push(T(`${b} ≡ ${rb}, quindi ${r} + ${b} ≡ ${r} + ${rb} = ${r + rb}${r + rb >= n ? ` ≡ ${ans}` : ''}.`, `${b} ≡ ${rb}, así que ${r} + ${neg(b)} ≡ ${r} + ${rb} = ${r + rb}${r + rb >= n ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Verifica: ${a} + ${neg(b)} = ${a + b}, e ${divLine(a + b)}.`, `Comprueba: ${a} + ${neg(b)} = ${a + b}, y ${divLine(a + b)}.`));
      lines.push(T(`Risposta: ${a} + ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} + ${neg(b)} ≡ ${ans} (${modW()})`));
    } else if (S.op === 'sub') {
      const d = r - rb;
      lines.push(T(`${b} ≡ ${rb}, quindi ${r} − ${neg(b)} ≡ ${r} − ${rb} = ${d}${d < 0 ? ` ≡ ${ans}` : ''}.`, `${b} ≡ ${rb}, así que ${r} − ${neg(b)} ≡ ${r} − ${rb} = ${d}${d < 0 ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Verifica: ${a} − ${neg(b)} = ${a - b}, e ${divLine(a - b)}.`, `Comprueba: ${a} − ${neg(b)} = ${a - b}, y ${divLine(a - b)}.`));
      lines.push(T(`Risposta: ${a} − ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} − ${neg(b)} ≡ ${ans} (${modW()})`));
    } else {
      const hv = hopVisits();
      if (r === 0) lines.push(T(`I salti lunghi 0 non si muovono mai: la lancetta resta su 0.`, `Los saltos de tamaño 0 no se mueven: la aguja se queda en 0.`));
      else if (s1.count >= hv.period) lines.push(T(`Di nuovo su 0; salti necessari: ${hv.period} ${hv.period === 1 ? '' : ''} (${n} ÷ MCD(${r}, ${n})), quindi i salti si ripetono. La lancetta visita solo ${hv.list.join(', ')}.`,
        `De vuelta en 0 después de ${hv.period} salto${hv.period === 1 ? '' : ''} (${n} ÷ mcd(${r}, ${n})), así que los saltos se repiten. La aguja solo visita ${hv.list.join(', ')}.`));
      lines.push(T(`${s1.count} salti da ${r}: ${r} × ${neg(b)} = ${r * b}${mod(r * b, n) !== r * b ? ` ≡ ${ans}` : ''}.`, `${s1.count} saltos de ${r}: ${r} × ${neg(b)} = ${r * b}${mod(r * b, n) !== r * b ? ` ≡ ${ans}` : ''}.`));
      lines.push(T(`Verifica: ${a} × ${neg(b)} = ${a * b}, e ${divLine(a * b)}.`, `Comprueba: ${a} × ${neg(b)} = ${a * b}, y ${divLine(a * b)}.`));
      lines.push(T(`Risposta: ${a} × ${neg(b)} ≡ ${ans} (${modW()})`, `Respuesta: ${a} × ${neg(b)} ≡ ${ans} (${modW()})`));
    }
    if (S.compare) {
      const ra = mod(a, n);
      lines.push(T(`Seconda ruota, ridotti prima: ${ra} ${OPS[S.op]} ${rb} arriva su ${ans} anche qui. Stessa casella.`,
        `Segunda ruleta, reduciendo primero: ${ra} ${OPS[S.op]} ${rb} también cae en ${ans}. La misma casilla.`));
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
    $('#log').innerHTML = history.map(h => `<li>${ex(h.a, h.b, h.op)} ≡ ${h.ans} (${T('mod', 'mód')} ${h.n})</li>`).join('');
  }
  onLang(renderLog);

  function exprText() {
    document.body.classList.toggle('num', S.op === 'num');
    $('#expr').innerHTML = `${ex(S.a, S.b)} <small>(${modW()})</small>`;
    $('#map-row').hidden = S.op !== 'mul';
  }
  onLang(exprText);

  /* ---------- the animation loop ---------- */
  const HOLD = 1600;
  function stepMs(s) {
    const base = s.kind === 'walk' ? Math.max(70, Math.min(450, 4200 / Math.max(1, s.count))) : Math.max(220, Math.min(800, 6000 / Math.max(1, s.count)));
    return base / S.speed;
  }
  /* advance one wheel; returns true while it still has work to do */
  function advance(V, dt) {
    if (V.done) return false;
    const s = V.segs[V.si];
    if (V.hold > 0) {
      if (!S.playing) return true;
      V.hold -= dt * S.speed;
      if (V.hold <= 0) { V.hold = 0; V.si++; V.t = 0; }
      return true;
    }
    if (V.dwell > 0) { if (S.playing) V.dwell -= dt * S.speed; return true; }
    if (!S.playing || V.t >= V.target) return true;
    const before = Math.floor(V.t + 1e-9);
    V.t = Math.min(s.count, V.target, V.t + dt / stepMs(s));
    if (s.kind === 'hop' && Math.floor(V.t + 1e-9) > before && V.t < s.count) { V.t = before + 1; V.dwell = 380; }
    if (V.t >= s.count) {
      if (V.segs[V.si + 1]) { V.hold = HOLD; V.target = Infinity; if (V === S) narrate(1); }
      else { V.done = true; V.t = s.count; }
    }
    return true;
  }
  function tick(now) {
    const dt = Math.min(100, now - (S.last || now)); S.last = now;
    if (S.playing && !S.allDone) {
      views().forEach(V => advance(V, dt));
      /* in step mode, stop once every wheel has reached its step */
      if (views().every(V => V.done || (Number.isFinite(V.target) && V.t >= V.target && V.dwell <= 0 && V.hold <= 0))) {
        if (!views().every(V => V.done)) { S.playing = false; views().forEach(V => { V.target = Infinity; }); syncPause(); }
      }
      if (views().every(V => V.done)) finish();
      drawAll();
    }
    requestAnimationFrame(tick);
  }
  function finish() {
    S.allDone = true; S.playing = false;
    views().forEach(V => { V.si = V.segs.length - 1; V.t = V.segs[V.si].count; V.hold = 0; V.dwell = 0; V.done = true; });
    narrate(2); logIt(); syncPause(); drawAll(); sameText();
  }
  function sameText() {
    const el = $('#same');
    el.hidden = !(S.compare && S.allDone);
    if (!el.hidden) el.textContent = T(`✓ Entrambe le lancette arrivano su ${result()}: la stessa casella.`, `✓ Las dos agujas caen en ${result()}: la misma casilla.`);
  }
  onLang(() => { if ($('#same')) sameText(); });
  function reset(V, a, b) {
    V.a = a; V.b = b; V.segs = plan(a, b); V.si = 0; V.t = 0; V.hold = 0; V.dwell = 0; V.done = false; V.target = Infinity;
    if (V.segs[0].count === 0 && V.segs[1]) V.si = 1;   /* nothing to walk: go straight to the second part */
  }
  function resetAll() {
    S.allDone = false;
    reset(S, S.a, S.b);
    reset(V2, mod(S.a, S.n), mod(S.b, S.n));
  }
  function start() {
    readInputs(); exprText(); resetAll(); sameText(); S.playing = true;
    narrate(S.si === 1 ? 1 : 0); syncPause(); drawAll();
  }
  function changed() {
    readInputs(); showCompare(); drawStatic(); exprText();
    resetAll(); S.playing = false;
    phaseShown = -1;
    $('#say').textContent = T('Premi «Fai girare» per vedere la lancetta camminare.', 'Presiona “¡A girar!” para ver caminar la aguja.');
    syncPause(); renderLegend(); drawAll(); sameText();
  }
  function showCompare() {
    $('#wv2').hidden = !S.compare;
    $('#wheels').classList.toggle('pair', S.compare);
    $('#cap1').hidden = !S.compare;
    capText();
  }
  function capText() {
    const r = x => minus(mod(x, S.n));
    $('#cap1').textContent = T(`Come scritto: ${ex(S.a, S.b)}`, `Tal cual: ${ex(S.a, S.b)}`);
    $('#cap2').textContent = T(`Ridotti prima: ${ex(mod(S.a, S.n), mod(S.b, S.n))}`, `Reduciendo primero: ${ex(mod(S.a, S.n), mod(S.b, S.n))}`);
  }
  onLang(() => { if ($('#cap1')) capText(); });
  function syncPause() {
    const started = views().some(V => V.t > 0 || V.si > 0 || V.hold > 0);
    $('#pause').setAttribute('aria-pressed', String(!S.playing && !S.allDone && started));
  }
  $('#go').addEventListener('click', start);
  $('#pause').addEventListener('click', () => {
    if (S.allDone) return;
    if (phaseShown < 0) { start(); return; }
    S.playing = !S.playing; views().forEach(V => { V.target = Infinity; }); syncPause();
  });
  $('#step').addEventListener('click', () => {
    if (S.allDone) return;
    if (phaseShown < 0) { start(); S.playing = false; }
    views().forEach(V => {
      if (V.done) return;
      if (V.hold > 0) { V.hold = 0; V.si++; V.t = 0; V.target = 0; return; }
      V.dwell = 0;
      const s = V.segs[V.si];
      V.target = Math.min(s.count, (Number.isFinite(V.target) ? Math.max(V.target, Math.floor(V.t + 1e-9)) : Math.floor(V.t + 1e-9)) + 1);
    });
    S.playing = true; syncPause();
  });
  $('#skip').addEventListener('click', () => {
    if (phaseShown < 0) start();
    finish();
  });

  /* ---------- try this ---------- */
  const TRIES = [
    [5, 17, 'num', 0, 'Un numero solo: dove arriva 17 sulla ruota da 5? Trova altri tre numeri che arrivano sulla stessa casella.', 'Un solo número: ¿dónde cae 17 en la ruleta de 5? Encuentra tres números más que caigan en la misma casilla.'],
    [3, -4, 'num', 0, 'Sulla ruota da 3, −4 cammina all\'indietro. Dove arriva? Quale numero positivo arriva lì anche lui?', 'En la ruleta de 3, −4 camina hacia atrás. ¿Dónde cae? ¿Qué número positivo cae ahí también?'],
    [12, 100, 'num', 0, 'Sono le 12. Dove sarà la lancetta delle ore 100 ore dopo? Prevedi i giri prima di far girare.', 'Son las 12. ¿Dónde está la manecilla de las horas 100 horas después? Predice las vueltas antes de girar.'],
    [2, 2027, 'num', 0, 'La ruota da 2 è pari e dispari. Dove arriva 2027? Riesci a dirlo senza far girare?', 'La ruleta de 2 es par e impar. ¿Dónde cae 2027? ¿Puedes saberlo sin girar?'],
    [6, 8, 'add', 9, 'Fai girare 8 + 9 sulla ruota da 6, poi 2 + 3. Perché arrivano sulla stessa casella?', 'Gira 8 + 9 en la ruleta de 6, y luego 2 + 3. ¿Por qué caen en la misma casilla?'],
    [12, 5, 'sub', 9, 'Sulla ruota da 12, 5 − 9 passa oltre lo 0. Dove arriva? Che ore sono 9 ore prima delle 5?', 'En la ruleta de 12, 5 − 9 pasa por el 0. ¿Dónde cae? ¿Qué hora era 9 horas antes de las 5?'],
    [6, 4, 'add', 1, 'Sulla ruota da 6, trova tutti i b che fanno arrivare 4 + b su 0. Che cosa hanno in comune?', 'En la ruleta de 6, encuentra todos los b que hacen que 4 + b caiga en 0. ¿Qué tienen en común?'],
    [7, -3, 'add', 0, 'Fai girare −3 + 0 sulla ruota da 7. Quale numero positivo arriva sulla stessa casella?', 'Gira −3 + 0 en la ruleta de 7. ¿Qué número positivo cae en la misma casilla?'],
    [6, 2, 'mul', 9, 'Calcola 2 × b per b = 1, 2, 3, … sulla ruota da 6. Quali caselle raggiunge mai la lancetta? Ora prova 5 × b.', 'Haz 2 × b para b = 1, 2, 3, … en la ruleta de 6. ¿A qué casillas llega la aguja? Ahora prueba 5 × b.'],
    [12, 5, 'mul', 12, 'Quali lunghezze di salto visitano tutte le caselle della ruota da 12? Fai una congettura, poi mettila alla prova sulla ruota da 10.', '¿Qué tamaños de salto visitan todas las casillas de la ruleta de 12? Haz una conjetura y pruébala en la ruleta de 10.'],
    [7, 3, 'mul', 1, 'Il Lucchetto dell\'Orologiaio: sulla ruota da 7, quale b fa arrivare 3 × b su 1? E su 4?', 'El candado del relojero: en la ruleta de 7, ¿qué b hace que 3 × b caiga en 1? ¿Y en 4?'],
    [5, 7, 'mul', 7, 'E se la ruota avesse 1 casella? O 0? Spiega perché la calcolatrice parte da n = 2.', '¿Y si la ruleta tuviera 1 casilla? ¿O 0? Explica por qué la calculadora empieza en n = 2.']
  ];
  function renderTries() {
    $('#tries').innerHTML = TRIES.map(([n, a, op, b, en, es], i) => SIMPLE && op !== 'num' ? '' : `<li>${lang === 'es' ? es : en}<button type="button" data-i="${i}">${T('Prepara', 'Prepararlo')}</button></li>`).join('');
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
    let h = `<span>${line('w1')}${(S.op === 'num' ? T('camminata di a (linea continua; a ogni giro si avvolge verso l\'interno)', 'caminata de a (continua; va hacia adentro en cada vuelta)') : T('camminata di a (linea continua)', 'caminata de a (continua)'))}</span>`;
    if (S.op === 'mul') h += `<span>${line('hop')}${T('salti di b (frecce numerate; la più recente in grassetto)', 'saltos de b (flechas numeradas; la más nueva en negrita)')}</span><span><i class="seen" aria-hidden="true"></i>${T('casella dove è arrivato un salto', 'casilla donde cayó un salto')}</span>`;
    if (S.op === 'mul' && S.map) h += `<span><svg viewBox="0 0 34 14" aria-hidden="true"><line x1="2" y1="7" x2="32" y2="7" style="stroke:var(--mute);stroke-width:1.6"/></svg>${T('frecce sottili: k → a · k', 'flechas delgadas: k → a · k')}</span>`;
    if (S.op === 'add' || S.op === 'sub') h += `<span>${line('w2', 1)}${T('camminata di b (tratteggiata, all\'interno)', 'caminata de b (punteada, por dentro)')}</span>`;
    h += `<span><i class="here" aria-hidden="true"></i>${T('la lancetta è qui (anello spesso)', 'aquí está la aguja (anillo grueso)')}</span>`;
    $('#legend').innerHTML = h;
  }
  onLang(renderLegend);

  /* ---------- go ---------- */
  setLang(lang);
  changed();
  requestAnimationFrame(tick);
  window.MWSpinner = { S, start, plan, result, sayPhase };
})();
