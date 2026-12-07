/* Chapter 1 hands-on: the molecule builder (M6 chips: pink H, red O). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-molecule'); if (!host || !window.HANDS) return;
  const HW = [2, 4, 6, 8, 10];
  const L = { tray: 'Chip tray', bench: 'The bench', left: 'Left hydrogen place', mid: 'Middle oxygen place', right: 'Right hydrogen place', strip: 'Odd weights from 7 to 41' };
  host.innerHTML = `<p class="hint">Chip tray: drag a chip onto the bench (or press a chip, then a place). Press a chip on the bench to take it off.</p>
<div class="hands-tray" id="mol-tray" aria-label="${L.tray}"></div>
<div class="hands-tray" id="mol-bench" aria-label="${L.bench}" style="gap:4px;margin:10px 0">
<button type="button" class="hands-slot" data-want="H" aria-label="${L.left}">H?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="O" aria-label="${L.mid}">O?</button><span aria-hidden="true">–</span>
<button type="button" class="hands-slot" data-want="H" aria-label="${L.right}">H?</button>
<span class="verdict" id="mol-w" style="margin-left:12px" aria-live="polite"></span></div>
<p class="hands-say" id="mol-say" aria-live="polite"></p>
<svg class="hands-svg" id="mol-strip" viewBox="0 0 560 96" role="img" aria-label="${L.strip}"></svg>
<p class="small" style="margin:4px 0 0">Filled dots: weights in the Book. Hollow dots: odd weights not in the Book. A gold ring and a star: a molecule you built.</p>`;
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
      say(`A Mojadito water molecule: ${W} = 4 · ${q} + 1, so ${W} is in the Book. Every hydrogen pair weighs 2h, a multiple of 4 when h is even, so the weight is 4m + 1.`, 'ok');
    } else {
      built.set(W, r === 1);
      say(r === 1
        ? `What if the two hydrogens differ? This one weighs ${W} = 4 · ${q} + 1, a Book weight, but in Mojadito both hydrogens weigh the same. Try other mixed pairs: do they always land in the Book?`
        : `What if the two hydrogens differ? This one weighs ${W} = 4 · ${q} + 3, and no Book molecule weighs 4m + 3. Mixed hydrogens break the pattern: ${h1} + ${h2} is not a multiple of 4.`);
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
    svg.setAttribute('aria-label', `Odd weights from 7 to 41. In the Book: 9, 13, 17, 21, 25, 29, 33, 37, 41. You built: ${[...built.keys()].sort((a, b) => a - b).join(', ') || 'none yet'}.`);
  }
  HANDS.dnd({
    root: host, slots, status: $('#mol-say'),
    drop(ch, sl) {
      const k = ch.dataset.k || (sl.dataset.k), w = ch.dataset.w;
      if (!ch.closest('#mol-tray')) return;
      if (k !== sl.dataset.want) { say(sl.dataset.want === 'O' ? 'The middle of H–O–H is the oxygen chip.' : 'The ends of H–O–H are hydrogen chips.', 'no'); return; }
      fill(sl, k, w); check();
    }
  });
  host.querySelector('#mol-bench').addEventListener('click', e => {
    const sl = e.target.closest('.hands-slot'); if (!sl || !sl.dataset.k || tray.querySelector('.picked')) return;
    fill(sl, '', ''); $('#mol-w').textContent = ''; say('Chip back in the tray.');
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
    { id: 'sum', t: 'The sum of two Book weights is in the Book' },
    { id: 'prod', t: 'The product of two Book weights is in the Book' },
    { id: 'prime', t: 'Every Book weight is prime' },
    { id: 'odd', t: 'Every odd number from 9 up is in the Book' },
    { id: 'sq', t: 'Every odd square from 9 up is in the Book' }];
  const CARDS = [{ k: 'sum', a: 9, b: 13 }, { k: 'prod', a: 9, b: 13 }, { k: 'n', a: 21 }, { k: 'n', a: 11 }, { k: 'n', a: 49 }, { k: 'n', a: 29 }, { k: 'sum', a: 13, b: 17 }, { k: 'prod', a: 13, b: 17 }];
  const lab = c => c.k === 'n' ? `${c.a}` : `${c.a} ${c.k === 'sum' ? '+' : '×'} ${c.b}`;
  const L = { deck: 'Cards to test with', legends: 'Legends' };
  host.innerHTML = `<p class="hint">Drag a card onto a legend (or press a card, then a legend). One card that fails breaks a legend for good. A card that passes proves nothing.</p>
<div class="hands-tray" id="lg-deck" aria-label="${L.deck}"></div>
<div id="lg-legs" aria-label="${L.legends}" style="display:grid;gap:8px;margin-top:8px"></div>
<p class="hands-say" id="lg-say" aria-live="polite"></p>`;
  const deck = $('#lg-deck'), legs = $('#lg-legs'), ST = {};
  CARDS.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hands-card'; b.dataset.i = i; b.textContent = lab(c); b.setAttribute('aria-label', `Card ${lab(c)}`); deck.appendChild(b); });
  function drawLegs() {
    legs.innerHTML = LEG.map(l => { const s = ST[l.id]; return `<button type="button" class="hands-legend${s && s.broken ? ' broken' : ''}" data-id="${l.id}" aria-label="${l.t}. ${s ? (s.broken ? 'Broken by ' + s.broken : 'Survived: ' + s.ok.join(', ')) : 'Not tested yet'}"><span>${l.t}</span><small>${s ? (s.broken ? '✗ Broken by ' + s.broken : '✓ Survived: ' + s.ok.join(', ')) : 'Not tested yet'}</small></button>`; }).join('');
  }
  const say = (t, c) => { const e = $('#lg-say'); e.textContent = t; e.className = 'hands-say' + (c ? ' ' + c : ''); };
  function test(c, id) {
    const st = ST[id] || (ST[id] = { broken: '', ok: [] }), name = lab(c);
    if (st.broken) { say(`This legend is already broken by ${st.broken}. A broken legend stays broken.`); return; }
    let rel = true, fails = false, why = '';
    if (id === 'sum' || id === 'prod') {
      if (c.k !== id) { rel = false; why = id === 'sum' ? 'This legend is about sums of two Book weights. Try a card with +.' : 'This legend is about products of two Book weights. Try a card with ×.'; }
      else { const v = id === 'sum' ? c.a + c.b : c.a * c.b; fails = !inB(v); why = `${name} = ${v} = 4 · ${Math.floor(v / 4)} + ${v % 4}: ${fails ? 'not in the Book' : 'in the Book'}.`; }
    } else if (c.k !== 'n') { rel = false; why = 'This legend is about single numbers. Try a number card.'; }
    else if (id === 'prime') {
      if (!inB(c.a)) { rel = false; why = `${c.a} is not a Book weight, so it says nothing about this legend.`; }
      else { fails = !prime(c.a); why = fails ? `${c.a} is a Book weight, and ${c.a} is not prime.` : `${c.a} is a Book weight and it is prime.`; }
    } else if (id === 'odd') { fails = c.a % 2 === 1 && c.a >= 9 && !inB(c.a); why = fails ? `${c.a} is odd and at least 9, but ${c.a} = 4 · ${Math.floor(c.a / 4)} + 3 is not in the Book.` : `${c.a} is in the Book.`; }
    else if (id === 'sq') {
      const r = Math.round(Math.sqrt(c.a));
      if (r * r !== c.a || c.a % 2 === 0) { rel = false; why = `${c.a} is not an odd square, so it says nothing about this legend.`; }
      else { fails = !inB(c.a); why = `${c.a} = ${r}², and ${c.a} is ${fails ? 'not ' : ''}in the Book.`; }
    }
    if (!rel) { say(why); return; }
    if (fails) { st.broken = name; say(`${why} The legend is broken: one counterexample is enough.`, 'no'); }
    else { if (!st.ok.includes(name)) st.ok.push(name); say(`${why} The legend survives this card, but surviving is not a proof.`, 'ok'); }
    drawLegs();
  }
  HANDS.dnd({ root: host, chip: '.hands-card', slot: '.hands-legend', slots: () => [...legs.children], status: $('#lg-say'), drop(c, l) { test(CARDS[+c.dataset.i], l.dataset.id); } });
  drawLegs();
})();
