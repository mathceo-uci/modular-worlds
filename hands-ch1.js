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
