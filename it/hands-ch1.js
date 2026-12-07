/* Chapter 1 hands-on: the molecule builder (M6 chips: pink H, red O). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-molecule'); if (!host || !window.HANDS) return;
  const HW = [2, 4, 6, 8, 10];
  const L = { tray: 'Vassoio dei gettoni', bench: 'Il banco', left: 'Posto dell\'idrogeno a sinistra', mid: 'Posto dell\'ossigeno, al centro', right: 'Posto dell\'idrogeno a destra', strip: 'Pesi dispari da 7 a 41' };
  host.innerHTML = `<p class="hint">Vassoio dei gettoni: trascina un gettone sul banco (oppure premi un gettone e poi un posto). Premi un gettone sul banco per toglierlo.</p>
<div class="hands-tray" id="mol-tray" aria-label="${L.tray}"></div>
<div class="hands-tray" id="mol-bench" aria-label="${L.bench}" style="gap:4px;margin:10px 0">
<button type="button" class="hands-slot" data-want="H" aria-label="${L.left}">H?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="O" aria-label="${L.mid}">O?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="H" aria-label="${L.right}">H?</button>
<span class="verdict" id="mol-w" style="margin-left:12px" aria-live="polite"></span></div>
<p class="hands-say" id="mol-say" aria-live="polite"></p>
<svg class="hands-svg" id="mol-strip" viewBox="0 0 560 96" role="img" aria-label="${L.strip}"></svg>
<p class="small" style="margin:4px 0 0">Punti pieni: pesi del Libro. Punti vuoti: pesi dispari che non sono nel Libro. Un anello dorato e una stella: una molecola che hai costruito.</p>`;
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
      say(`Una molecola d'acqua di Mojadito: ${W} = 4 · ${q} + 1, quindi ${W} è nel Libro. Ogni coppia di idrogeni pesa 2h, un multiplo di 4 quando h è pari, quindi il peso è 4m + 1.`, 'ok');
    } else {
      built.set(W, r === 1);
      say(r === 1
        ? `E se i due idrogeni sono diversi? Questa pesa ${W} = 4 · ${q} + 1, un peso del Libro, ma a Mojadito i due idrogeni pesano uguale. Prova altre coppie miste: finiscono sempre nel Libro?`
        : `E se i due idrogeni sono diversi? Questa pesa ${W} = 4 · ${q} + 3, e nessuna molecola del Libro pesa 4m + 3. Gli idrogeni misti rompono lo schema: ${h1} + ${h2} non è un multiplo di 4.`);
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
    svg.setAttribute('aria-label', `Pesi dispari da 7 a 41. Nel Libro: 9, 13, 17, 21, 25, 29, 33, 37, 41. Hai costruito: ${[...built.keys()].sort((a, b) => a - b).join(', ') || 'ancora nessuna'}.`);
  }
  HANDS.dnd({
    root: host, slots, status: $('#mol-say'),
    drop(ch, sl) {
      const k = ch.dataset.k || (sl.dataset.k), w = ch.dataset.w;
      if (!ch.closest('#mol-tray')) return;
      if (k !== sl.dataset.want) { say(sl.dataset.want === 'O' ? 'Al centro di H–O–H va il gettone di ossigeno.' : 'Alle estremità di H–O–H vanno gettoni di idrogeno.', 'no'); return; }
      fill(sl, k, w); check();
    }
  });
  host.querySelector('#mol-bench').addEventListener('click', e => {
    const sl = e.target.closest('.hands-slot'); if (!sl || !sl.dataset.k || tray.querySelector('.picked')) return;
    fill(sl, '', ''); $('#mol-w').textContent = ''; say('Il gettone è tornato nel vassoio.');
  });
  slots().forEach(sl => fill(sl, '', ''));
  strip();
})();

/* Chapter 1 hands-on: break a legend by dropping a counterexample card on it */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-legends'); if (!host || !window.HANDS) return;
  const inB = n => n >= 9 && n % 4 === 1;
  const prime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const LEG = [
    { id: 'sum', t: 'La somma di due pesi del Libro è nel Libro' },
    { id: 'prod', t: 'Il prodotto di due pesi del Libro è nel Libro' },
    { id: 'prime', t: 'Ogni peso del Libro è primo' },
    { id: 'odd', t: 'Ogni numero dispari da 9 in su è nel Libro' },
    { id: 'sq', t: 'Ogni quadrato dispari da 9 in su è nel Libro' }];
  const CARDS = [{ k: 'sum', a: 9, b: 13 }, { k: 'prod', a: 9, b: 13 }, { k: 'n', a: 21 }, { k: 'n', a: 11 }, { k: 'n', a: 49 }, { k: 'n', a: 29 }, { k: 'sum', a: 13, b: 17 }, { k: 'prod', a: 13, b: 17 }];
  const lab = c => c.k === 'n' ? `${c.a}` : `${c.a} ${c.k === 'sum' ? '+' : '×'} ${c.b}`;
  const L = { deck: 'Carte per i test', legends: 'Leggende' };
  host.innerHTML = `<p class="hint">Trascina una carta su una leggenda (oppure premi una carta e poi una leggenda). Una carta che fallisce rompe la leggenda per sempre. Una carta che passa non dimostra nulla.</p>
<div class="hands-tray" id="lg-deck" aria-label="${L.deck}"></div>
<div id="lg-legs" aria-label="${L.legends}" style="display:grid;gap:8px;margin-top:8px"></div>
<p class="hands-say" id="lg-say" aria-live="polite"></p>`;
  const deck = $('#lg-deck'), legs = $('#lg-legs'), ST = {};
  CARDS.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hands-card'; b.dataset.i = i; b.textContent = lab(c); b.setAttribute('aria-label', `Carta ${lab(c)}`); deck.appendChild(b); });
  function drawLegs() {
    legs.innerHTML = LEG.map(l => { const s = ST[l.id]; return `<button type="button" class="hands-legend${s && s.broken ? ' broken' : ''}" data-id="${l.id}" aria-label="${l.t}. ${s ? (s.broken ? 'Rotta da ' + s.broken : 'Ha resistito a: ' + s.ok.join(', ')) : 'Non ancora provata'}"><span>${l.t}</span><small>${s ? (s.broken ? '✗ Rotta da ' + s.broken : '✓ Ha resistito a: ' + s.ok.join(', ')) : 'Non ancora provata'}</small></button>`; }).join('');
  }
  const say = (t, c) => { const e = $('#lg-say'); e.textContent = t; e.className = 'hands-say' + (c ? ' ' + c : ''); };
  function test(c, id) {
    const st = ST[id] || (ST[id] = { broken: '', ok: [] }), name = lab(c);
    if (st.broken) { say(`Questa leggenda è già rotta da ${st.broken}. Una leggenda rotta resta rotta.`); return; }
    let rel = true, fails = false, why = '';
    if (id === 'sum' || id === 'prod') {
      if (c.k !== id) { rel = false; why = id === 'sum' ? 'Questa leggenda parla di somme di due pesi del Libro. Prova una carta con +.' : 'Questa leggenda parla di prodotti di due pesi del Libro. Prova una carta con ×.'; }
      else { const v = id === 'sum' ? c.a + c.b : c.a * c.b; fails = !inB(v); why = `${name} = ${v} = 4 · ${Math.floor(v / 4)} + ${v % 4}: ${fails ? 'non è nel Libro' : 'è nel Libro'}.`; }
    } else if (c.k !== 'n') { rel = false; why = 'Questa leggenda parla di singoli numeri. Prova una carta con un numero.'; }
    else if (id === 'prime') {
      if (!inB(c.a)) { rel = false; why = `${c.a} non è un peso del Libro, quindi non dice nulla su questa leggenda.`; }
      else { fails = !prime(c.a); why = fails ? `${c.a} è un peso del Libro, e ${c.a} non è primo.` : `${c.a} è un peso del Libro ed è primo.`; }
    } else if (id === 'odd') { fails = c.a % 2 === 1 && c.a >= 9 && !inB(c.a); why = fails ? `${c.a} è dispari e almeno 9, ma ${c.a} = 4 · ${Math.floor(c.a / 4)} + 3 non è nel Libro.` : `${c.a} è nel Libro.`; }
    else if (id === 'sq') {
      const r = Math.round(Math.sqrt(c.a));
      if (r * r !== c.a || c.a % 2 === 0) { rel = false; why = `${c.a} non è un quadrato dispari, quindi non dice nulla su questa leggenda.`; }
      else { fails = !inB(c.a); why = `${c.a} = ${r}², e ${c.a} ${fails ? 'non ' : ''}è nel Libro.`; }
    }
    if (!rel) { say(why); return; }
    if (fails) { st.broken = name; say(`${why} La leggenda è rotta: basta un controesempio.`, 'no'); }
    else { if (!st.ok.includes(name)) st.ok.push(name); say(`${why} La leggenda resiste a questa carta, ma resistere non è una dimostrazione.`, 'ok'); }
    drawLegs();
  }
  HANDS.dnd({ root: host, chip: '.hands-card', slot: '.hands-legend', slots: () => [...legs.children], status: $('#lg-say'), drop(c, l) { test(CARDS[+c.dataset.i], l.dataset.id); } });
  drawLegs();
})();
