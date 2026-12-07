/* Chapter 3 hands-on: the square cutter (Euclid as cutting a rectangle into squares). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-cutter'); if (!host || !window.HANDS) return;
  const LBL = 'Retângulo para cortar em quadrados. Use as setas esquerda e direita para mover o corte, e Enter para cortar.';
  host.innerHTML = `<div class="ctrl" style="margin-top:0">
<div><label for="cut-a">Largura</label><input id="cut-a" type="number" min="1" max="60" value="21"></div>
<div><label for="cut-b">Altura</label><input id="cut-b" type="number" min="1" max="60" value="8"></div>
<button id="cut-reset" type="button">Recomeçar</button><button id="cut-back" type="button" disabled>Devolver o último corte</button></div>
<svg class="hands-svg" id="cut-svg" viewBox="0 0 560 330" tabindex="0" role="application" aria-label="${LBL}"></svg>
<pre class="math" id="cut-log" style="min-height:2.4em"></pre>
<p class="hands-say" id="cut-say" aria-live="polite"></p>
<pre class="math" id="cut-bez" hidden></pre>`;
  const svg = $('#cut-svg'), say = $('#cut-say');
  const COLS = ['#c8401a', '#e07b28', '#d7a21b', '#2f8a7e', '#1f5fb8', '#7a4bb0', '#b03a6e'];
  let S;
  function reset() {
    const a = Math.max(1, Math.min(60, parseInt($('#cut-a').value, 10) || 21)), b = Math.max(1, Math.min(60, parseInt($('#cut-b').value, 10) || 8));
    $('#cut-a').value = a; $('#cut-b').value = b;
    S = { a, b, x: 0, y: 0, w: a, h: b, sq: [], k: 0, log: [], step: 0, cw: [1, 0], ch: [0, 1], hist: [], back: [], lines: [], g: null };
    $('#cut-bez').hidden = true; $('#cut-bez').textContent = '';
    S.u = Math.min(520 / a, 290 / b);
    draw(); say.className = 'hands-say';
    if (a === b) { HANDS.say(say, `Uma peça de ${a} por ${a} já é um quadrado: mdc(${a}, ${a}) = ${a}.`); return; }
    HANDS.say(say, `Arraste a linha de corte ao longo do lado comprido. Ela só para onde corta quadrados inteiros de lado ${Math.min(a, b)}.`);
  }
  const SQ = k => k === 1 ? `${k} quadrado` : `${k} quadrados`;
  const side = () => Math.min(S.w, S.h), wide = () => S.w >= S.h, room = () => Math.floor(Math.max(S.w, S.h) / side());
  function done() { return S.w === S.h; }
  function draw() {
    const u = S.u, ox = 20, oy = 20, X = v => ox + v * u, Y = v => oy + v * u;
    let s = `<rect x="${X(0)}" y="${Y(0)}" width="${S.a * u}" height="${S.b * u}" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>`;
    S.sq.forEach(q => {
      s += `<rect x="${X(q.x)}" y="${Y(q.y)}" width="${q.s * u}" height="${q.s * u}" fill="${COLS[q.step % COLS.length]}" fill-opacity=".8" stroke="var(--bg)" stroke-width="2"/>`;
      if (q.s * u > 18) s += `<text x="${X(q.x + q.s / 2)}" y="${Y(q.y + q.s / 2) + 6}" text-anchor="middle" font-size="${Math.min(22, q.s * u / 2.4)}" fill="#fff" font-weight="700">${q.s}</text>`;
    });
    s += `<rect x="${X(S.x)}" y="${Y(S.y)}" width="${S.w * u}" height="${S.h * u}" fill="var(--sea-soft)" stroke="var(--sea)" stroke-width="2"/>`;
    if (!done()) {
      const sd = side();
      for (let i = 1; i <= S.k; i++) {
        const qx = wide() ? S.x + (i - 1) * sd : S.x, qy = wide() ? S.y : S.y + (i - 1) * sd;
        s += `<rect x="${X(qx)}" y="${Y(qy)}" width="${sd * u}" height="${sd * u}" fill="${COLS[S.step % COLS.length]}" fill-opacity=".35" stroke="${COLS[S.step % COLS.length]}" stroke-dasharray="5 4"/>`;
      }
      const c = S.k * sd;
      if (wide()) {
        const x = X(S.x + c);
        s += `<line x1="${x}" y1="${Y(S.y) - 12}" x2="${x}" y2="${Y(S.y + S.h) + 12}" stroke="var(--brass)" stroke-width="4" stroke-linecap="round"/><circle id="cut-knob" cx="${x}" cy="${Y(S.y + S.h) + 12}" r="11" fill="var(--brass)" style="cursor:ew-resize"/>`;
      } else {
        const y = Y(S.y + c);
        s += `<line x1="${X(S.x) - 12}" y1="${y}" x2="${X(S.x + S.w) + 12}" y2="${y}" stroke="var(--brass)" stroke-width="4" stroke-linecap="round"/><circle id="cut-knob" cx="${X(S.x + S.w) + 12}" cy="${y}" r="11" fill="var(--brass)" style="cursor:ns-resize"/>`;
      }
    }
    if (done()) s += `<text x="${X(S.x + S.w / 2)}" y="${Y(S.y + S.h / 2) + 6}" text-anchor="middle" font-size="${Math.max(11, Math.min(22, S.w * u / 2.4))}" fill="var(--sea)" font-weight="700">${S.w}</text>`;
    svg.setAttribute('viewBox', `0 0 ${Math.round(S.a * u + 52)} ${Math.round(S.b * u + 52)}`);
    svg.innerHTML = s;
    $('#cut-back').disabled = !S.hist.length;
    $('#cut-log').textContent = S.log.join('\n');
    svg.setAttribute('aria-label', done()
      ? `Cortado em quadrados. O último quadrado tem lado ${S.w}.`
      : `Peça sem cortar de ${S.w} por ${S.h}. O corte tiraria ${SQ(S.k)} de lado ${side()}. Use as setas esquerda e direita para mover o corte, e Enter para cortar.`);
  }
  function setK(k) {
    if (done()) return;
    const mx = room();
    if (k > mx) { HANDS.say(say, `Só cabem ${SQ(mx)} de lado ${side()} e não mais: um corte mais longo deixaria uma peça que não é um quadrado.`); k = mx; }
    S.k = Math.max(0, k); draw();
  }
  function cut() {
    if (done() || !S.k) { if (!done()) HANDS.say(say, 'Primeiro mova o corte: arraste o botão dourado.'); return; }
    const sd = side(), k = S.k, big = Math.max(S.w, S.h);
    S.hist.push(JSON.stringify({ x: S.x, y: S.y, w: S.w, h: S.h, sq: S.sq, log: S.log, step: S.step, cw: S.cw, ch: S.ch }));
    const cb = wide() ? S.cw : S.ch, cs = wide() ? S.ch : S.cw, cr = [cb[0] - k * cs[0], cb[1] - k * cs[1]];
    if (wide()) S.cw = cr; else S.ch = cr;
    S.back.push({ big, k, sd, r: big - k * sd, cb, cs, cr });
    for (let i = 0; i < k; i++) S.sq.push({ x: wide() ? S.x + i * sd : S.x, y: wide() ? S.y : S.y + i * sd, s: sd, step: S.step });
    if (wide()) { S.x += k * sd; S.w -= k * sd; } else { S.y += k * sd; S.h -= k * sd; }
    const r = big - k * sd;
    if (k === Math.floor(big / sd)) S.log.push(`${big} = ${k}·${sd} + ${r}`);
    else S.log.push(`${big} − ${k}·${sd} = ${r}   (cabem mais quadrados de ${sd} ainda)`);
    S.step++; S.k = 0;
    if (S.w === 0 || S.h === 0) { if (S.w === 0) S.cw = S.ch; else S.ch = S.cw; S.w = S.h = sd; S.x = S.sq[S.sq.length - 1].x; S.y = S.sq[S.sq.length - 1].y; S.sq.pop(); }
    draw();
    if (done()) {
      S.log.push(`O último quadrado tem lado ${S.w}, então mdc(${S.a}, ${S.b}) = ${S.w}.`); draw();
      HANDS.say(say, `Pronto. Nenhum corte mudou o mdc (Lema 3.1), e um quadrado de ${S.w} por ${S.w} tem mdc ${S.w}. Então mdc(${S.a}, ${S.b}) = ${S.w}.`);
      say.className = 'hands-say ok';
      HANDS.say(say, say.textContent + ' Agora faça ao contrário: devolva os cortes um por um.');
    } else { say.className = 'hands-say'; HANDS.say(say, `Cortado. Sobra uma peça de ${S.w} por ${S.h}. Arraste o corte de novo.`); }
  }
  let dragging = false;
  HANDS.drag(svg, {
    down(e) { if (done()) return false; dragging = true; },
    move(e) {
      const p = HANDS.pt(svg, e), u = S.u, sd = side();
      const along = wide() ? (p.x - 20) / u - S.x : (p.y - 20) / u - S.y;
      setK(Math.round(along / sd));
    },
    up() { dragging = false; if (S.k) cut(); }
  });
  svg.addEventListener('keydown', e => {
    if (done() && e.key !== 'Backspace') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setK(S.k + 1); HANDS.say(say, `${SQ(S.k)} de lado ${side()}. Enter corta.`); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setK(S.k - 1); HANDS.say(say, `${SQ(S.k)} de lado ${side()}. Enter corta.`); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cut(); }
  });
  const lin = c => { const t = (n, v, first) => { const sg = n < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); return `${sg}${Math.abs(n)}·${v}`; }; return t(c[0], S.a, true) + t(c[1], S.b, false); };
  function back() {
    if (!S.hist.length) return;
    if (done() && !S.g) S.g = { v: S.w, c: S.cw.slice(), a: S.a, b: S.b };
    const st = JSON.parse(S.hist.pop()), bk = S.back.pop();
    Object.assign(S, st); S.k = 0;
    const box = $('#cut-bez'); box.hidden = false;
    S.lines = [`${bk.r} = ${bk.big} − ${bk.k}·${bk.sd} = (${lin(bk.cb)}) − ${bk.k}·(${lin(bk.cs)}) = ${lin(bk.cr)}`].concat(S.lines || []);
    box.textContent = S.lines.join('\n');
    if (!S.hist.length) {
      if (S.g) box.textContent += '\n' + `gcd(${S.g.a}, ${S.g.b}) = ${S.g.v} = ${lin(S.g.c)}   (Bézout, Teorema 3.2)`;
      say.className = 'hands-say ok'; HANDS.say(say, 'O retângulo está inteiro de novo. Cada linha escreve um resto como x·a + y·b usando as duas linhas anteriores; o mdc também sai assim.');
    } else { say.className = 'hands-say'; HANDS.say(say, `Você devolveu ${SQ(bk.k)} de lado ${bk.sd}. Continue.`); }
    draw();
  }
  $('#cut-back').addEventListener('click', back);
  svg.addEventListener('keydown', e => { if (e.key === 'Backspace') { e.preventDefault(); back(); } });
  $('#cut-reset').addEventListener('click', reset);
  ['#cut-a', '#cut-b'].forEach(id => $(id).addEventListener('change', reset));
  reset();
})();

/* Chapter 3 hands-on: drag weights onto the smiths' pans */
(() => {
  const $ = s => document.querySelector(s);
  const pans = [...document.querySelectorAll('.forge .pans .pan')]; if (pans.length !== 2 || !window.HANDS) return;
  const tray = document.createElement('div'); tray.className = 'hands-tray'; tray.id = 'bal-tray';
  const L = { tray: 'Pesos para arrastar até um prato' };
  tray.setAttribute('aria-label', L.tray);
  const hint = document.createElement('p'); hint.className = 'small'; hint.style.margin = '8px 0 0';
  hint.textContent = 'Arraste um peso até um prato abaixo (ou aperte um peso e depois um prato).';
  pans[0].parentNode.before(hint, tray);
  const say = document.createElement('p'); say.className = 'hands-say'; say.setAttribute('aria-live', 'polite'); pans[0].parentNode.after(say);
  function chips() {
    const [a, b] = ($('#wset') ? $('#wset').value : '5,7').split(',');
    tray.innerHTML = '';
    [['O', a, 'a'], ['N', b, 'b']].forEach(([k, w, key]) => { const c = document.createElement('button'); c.type = 'button'; HANDS.chip(c, k, w); c.dataset.key = key; tray.appendChild(c); });
  }
  pans.forEach(p => { p.classList.add('hands-pan'); p.tabIndex = -1; });
  HANDS.dnd({
    root: pans[0].closest('.forge'), chip: '#bal-tray .hands-chip', slot: '.hands-pan', slots: () => pans, status: say,
    drop(c, p) { const b = p.querySelector(`button[data-k="${c.dataset.key}"]`); if (b) b.click(); say.textContent = ''; }
  });
  chips(); if ($('#wset')) $('#wset').addEventListener('change', chips);
})();
