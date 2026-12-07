/* Chapter 3 hands-on: the square cutter (Euclid as cutting a rectangle into squares). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-cutter'); if (!host || !window.HANDS) return;
  const LBL = 'Rettangolo da tagliare in quadrati. Usa le frecce sinistra e destra per spostare il taglio, e Invio per tagliare.';
  host.innerHTML = `<div class="ctrl" style="margin-top:0">
<div><label for="cut-a">Larghezza</label><input id="cut-a" type="number" min="1" max="60" value="21"></div>
<div><label for="cut-b">Altezza</label><input id="cut-b" type="number" min="1" max="60" value="8"></div>
<button id="cut-reset" type="button">Ricomincia</button></div>
<svg class="hands-svg" id="cut-svg" viewBox="0 0 560 330" tabindex="0" role="application" aria-label="${LBL}"></svg>
<pre class="math" id="cut-log" style="min-height:2.4em"></pre>
<p class="hands-say" id="cut-say" aria-live="polite"></p>`;
  const svg = $('#cut-svg'), say = $('#cut-say');
  const COLS = ['#c8401a', '#e07b28', '#d7a21b', '#2f8a7e', '#1f5fb8', '#7a4bb0', '#b03a6e'];
  let S;
  function reset() {
    const a = Math.max(1, Math.min(60, parseInt($('#cut-a').value, 10) || 21)), b = Math.max(1, Math.min(60, parseInt($('#cut-b').value, 10) || 8));
    $('#cut-a').value = a; $('#cut-b').value = b;
    S = { a, b, x: 0, y: 0, w: a, h: b, sq: [], k: 0, log: [], step: 0 };
    S.u = Math.min(520 / a, 290 / b);
    draw(); say.className = 'hands-say';
    if (a === b) { HANDS.say(say, `Un pezzo ${a} per ${a} è già un quadrato: MCD(${a}, ${a}) = ${a}.`); return; }
    HANDS.say(say, `Trascina la linea di taglio lungo il lato lungo. Si ferma solo dove stacca quadrati interi di lato ${Math.min(a, b)}.`);
  }
  const SQ = k => k === 1 ? `${k} quadrato` : `${k} quadrati`;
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
    $('#cut-log').textContent = S.log.join('\n');
    svg.setAttribute('aria-label', done()
      ? `Tagliato in quadrati. L'ultimo quadrato ha lato ${S.w}.`
      : `Pezzo non tagliato ${S.w} per ${S.h}. Il taglio staccherebbe ${SQ(S.k)} di lato ${side()}. Usa le frecce sinistra e destra per spostare il taglio, e Invio per tagliare.`);
  }
  function setK(k) {
    if (done()) return;
    const mx = room();
    if (k > mx) { HANDS.say(say, `Ci stanno solo ${SQ(mx)} di lato ${side()} e non di più: un taglio più lungo lascerebbe un pezzo che non è un quadrato.`); k = mx; }
    S.k = Math.max(0, k); draw();
  }
  function cut() {
    if (done() || !S.k) { if (!done()) HANDS.say(say, 'Prima sposta il taglio: trascina il pomello dorato.'); return; }
    const sd = side(), k = S.k, big = Math.max(S.w, S.h);
    for (let i = 0; i < k; i++) S.sq.push({ x: wide() ? S.x + i * sd : S.x, y: wide() ? S.y : S.y + i * sd, s: sd, step: S.step });
    if (wide()) { S.x += k * sd; S.w -= k * sd; } else { S.y += k * sd; S.h -= k * sd; }
    const r = big - k * sd;
    if (k === Math.floor(big / sd)) S.log.push(`${big} = ${k}·${sd} + ${r}`);
    else S.log.push(`${big} − ${k}·${sd} = ${r}   (ci stanno altri quadrati di ${sd} ancora)`);
    S.step++; S.k = 0;
    if (S.w === 0 || S.h === 0) { S.w = S.h = sd; S.x = S.sq[S.sq.length - 1].x; S.y = S.sq[S.sq.length - 1].y; S.sq.pop(); }
    draw();
    if (done()) {
      S.log.push(`L'ultimo quadrato ha lato ${S.w}, quindi MCD(${S.a}, ${S.b}) = ${S.w}.`); draw();
      HANDS.say(say, `Fatto. Nessun taglio ha cambiato l'MCD (Lemma 3.1), e un quadrato ${S.w} per ${S.w} ha MCD ${S.w}. Quindi MCD(${S.a}, ${S.b}) = ${S.w}.`);
      say.className = 'hands-say ok';
    } else { say.className = 'hands-say'; HANDS.say(say, `Tagliato. Resta un pezzo ${S.w} per ${S.h}. Trascina di nuovo il taglio.`); }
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setK(S.k + 1); HANDS.say(say, `${SQ(S.k)} di lato ${side()}. Invio taglia.`); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setK(S.k - 1); HANDS.say(say, `${SQ(S.k)} di lato ${side()}. Invio taglia.`); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cut(); }
  });
  $('#cut-reset').addEventListener('click', reset);
  ['#cut-a', '#cut-b'].forEach(id => $(id).addEventListener('change', reset));
  reset();
})();
