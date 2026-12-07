/* Chapter 0 hands-on: drag to pair dots and lay rugs, crates inside crates, door divisor pairs. Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  if (!window.HANDS) return;

  /* drag from a dot (or tile) to a neighbour */
  const pg = $('#pairgrid .pg-grid');
  if (pg) { pg.style.touchAction = 'none'; HANDS.dragPair(pg, { cells: 'button', can: b => !b.classList.contains('on') }); }
  const fl = $('#floor');
  if (fl) { fl.style.touchAction = 'none'; HANDS.dragPair(fl, { cells: 'button', can: b => !b.classList.contains('dom') && !b.classList.contains('gone') }); }

  /* crates inside crates (Theorem 0.4) */
  const host = $('#hands-crates');
  if (host) {
    const SIZES = [2, 3, 4, 5, 6, 8, 9, 12, 24, 36];
    const L = { shelf: 'Prateleira de caixas', pic: 'Desenho das caixas encaixadas' };
    host.innerHTML = `<p class="hint">Arraste uma caixa para cima de outra maior (ou aperte uma caixa e depois outra). Ela só encaixa se encher exatamente a caixa grande.</p>
<div class="hands-tray" id="cr-shelf" aria-label="${L.shelf}"></div>
<svg class="hands-svg" id="cr-pic" viewBox="0 0 560 112" role="img" aria-label="${L.pic}"></svg>
<p class="hands-say" id="cr-say" aria-live="polite"></p>
<p class="small" id="cr-chain" style="margin:4px 0 0"></p>`;
    const shelf = $('#cr-shelf'), nest = new Set();
    SIZES.forEach(n => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hands-crate'; b.dataset.n = n; b.textContent = n; b.setAttribute('aria-label', `Caixa de ${n}`); shelf.appendChild(b); });
    const say = (t, c) => { const e = $('#cr-say'); e.textContent = t; e.className = 'hands-say' + (c ? ' ' + c : ''); };
    function pic(a, b) {
      const q = Math.floor(b / a), r = b % a, W = 540, u = Math.min(W / (b + (r ? a - r : 0)), 30);
      let s = `<rect x="10" y="20" width="${b * u}" height="60" fill="var(--brass-soft)" stroke="var(--brass)" stroke-width="3"/>`;
      s += `<text x="12" y="14" font-size="13" fill="var(--ink)">${b}</text>`;
      for (let i = 0; i < q; i++) s += `<rect x="${10 + i * a * u + 2}" y="26" width="${a * u - 4}" height="48" rx="4" fill="var(--sea-soft)" stroke="var(--sea)" stroke-width="2"/><text x="${10 + (i + .5) * a * u}" y="56" text-anchor="middle" font-size="13" fill="var(--sea)">${a}</text>`;
      if (r) s += `<rect x="${10 + q * a * u + 2}" y="26" width="${a * u - 4}" height="48" rx="4" fill="var(--ember-soft)" stroke="var(--ember)" stroke-width="2" stroke-dasharray="5 3"/><text x="${10 + (q + .5) * a * u}" y="104" text-anchor="middle" font-size="13" fill="var(--ember)">${a - r} a mais</text>`;
      const svg = $('#cr-pic'); svg.innerHTML = s;
      svg.setAttribute('aria-label', r ? `${q} × ${a} = ${q * a}, dentro de ${b}; mais uma caixa de ${a} sobra para fora em ${a - r}.` : `${q} × ${a} = ${b}: a caixa de ${b} fica cheia exatamente.`);
    }
    function chain() {
      const out = [];
      nest.forEach(x => { const [a, b] = x.split('|').map(Number); nest.forEach(y => { const [c, d] = y.split('|').map(Number); if (b === c) out.push(`${a} | ${b} e ${b} | ${d}, então ${a} | ${d}: ${d / b} caixas de ${b}, cada uma com ${b / a} caixas de ${a}, dão ${d / a} caixas de ${a}.`); }); });
      $('#cr-chain').textContent = out.length ? 'O Teorema 0.4 em ação: ' + out.slice(-2).join(' ') : '';
    }
    HANDS.dnd({
      root: host, chip: '.hands-crate', slot: '.hands-crate', chipIsSlot: true, slots: () => [...shelf.children], status: $('#cr-say'),
      drop(c, t) {
        const a = +c.dataset.n, b = +t.dataset.n;
        if (a === b) { say('Mesmo tamanho: uma caixa sempre cabe em si mesma (n | n).'); pic(a, b); return; }
        if (a > b) { say(`Uma caixa de ${a} é maior que uma caixa de ${b}: arraste a pequena para dentro da grande.`, 'no'); return; }
        pic(a, b);
        if (b % a === 0) { nest.add(a + '|' + b); say(`${a} | ${b}: ${b / a} × ${a} = ${b}, então a caixa de ${b} fica cheia exatamente.`, 'ok'); }
        else say(`${a} não divide ${b}: ${Math.floor(b / a)} × ${a} = ${Math.floor(b / a) * a} deixa ${b % a} vazios, e mais uma caixa sobra para fora.`, 'no');
        chain();
      }
    });
    pic(4, 12); say('Exemplo: 3 caixas de 4 enchem uma caixa de 12. Agora tente você.');
  }

  /* hundred doors: tap a door to see who touched it */
  const doors = $('#doors');
  if (doors) {
    const out = document.createElement('p'); out.className = 'hands-say'; out.id = 'dpairs'; out.setAttribute('aria-live', 'polite');
    doors.after(out);
    const tag = () => doors.querySelectorAll('.door').forEach(d => { d.tabIndex = 0; d.setAttribute('role', 'button'); });
    new MutationObserver(tag).observe(doors, { childList: true }); tag();
    const show = d => {
      const n = +d.textContent, ps = []; let cnt = 0;
      for (let k = 1; k * k <= n; k++) if (n % k === 0) cnt += k * k === n ? 1 : 2, ps.push(k * k === n ? `${k} sem par (${k} · ${k})` : `${k} · ${n / k}`);
      out.textContent = `A porta ${n} é tocada pelos aprendizes que dividem ${n}, em pares: ${ps.join(', ')}. São ${cnt} toques, ${cnt % 2 ? 'um número ímpar, então termina aberta' : 'um número par, então termina fechada'}.` + (cnt % 2 ? ` Só um quadrado tem um divisor sem par.` : '');
    };
    doors.addEventListener('click', e => { const d = e.target.closest('.door'); if (d) show(d); });
    doors.addEventListener('keydown', e => { const d = e.target.closest('.door'); if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(d); } });
  }
})();
