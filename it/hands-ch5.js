/* Chapter 5 hands-on: the factor tree (drag the chisel onto a stone to split it). Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-tree'); if (!host || !window.HANDS) return;
  const prime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const L = { chisel: 'Scalpello: trascinalo su una pietra', tree: 'Albero dei fattori' };
  host.innerHTML = `<div class="ctrl" style="margin-top:0"><div><label for="ft-n">Pietra</label><input id="ft-n" type="number" min="4" max="9999" value="360"></div>
<button type="button" class="hands-card" id="ft-chisel" aria-label="${L.chisel}">⛏</button><button type="button" id="ft-new">Ricomincia</button></div>
<div id="ft-tree" class="ft-tree" aria-label="${L.tree}"></div>
<div id="ft-pick" class="hands-tray"></div>
<p class="hands-say" id="ft-say" aria-live="polite"></p>`;
  let id = 0, root, nodes;
  const say = (t, c) => { const e = $('#ft-say'); e.textContent = t; e.className = 'hands-say' + (c ? ' ' + c : ''); };
  const mk = n => { const o = { id: ++id, n, kids: null }; nodes[o.id] = o; return o; };
  function reset() {
    const n = Math.max(4, Math.min(9999, parseInt($('#ft-n').value, 10) || 360)); $('#ft-n').value = n;
    nodes = {}; root = mk(n); $('#ft-pick').innerHTML = ''; draw();
    say(prime(n) ? `${n} è primo: nessuno scalpello può spaccarlo.` : `Trascina lo scalpello su ${n}.`);
  }
  const leaves = (o, out = []) => { if (o.kids) o.kids.forEach(k => leaves(k, out)); else out.push(o.n); return out; };
  function html(o) {
    const p = prime(o.n);
    const btn = `<button type="button" class="ft-stone${p ? ' pr' : ''}${o.kids ? ' split' : ''}" data-id="${o.id}" aria-label="${o.n}${p ? ', primo' : o.kids ? ', spaccato' : ', non ancora primo'}">${o.n}</button>`;
    return `<li>${btn}${o.kids ? `<ul>${o.kids.map(html).join('')}</ul>` : ''}</li>`;
  }
  function draw() {
    $('#ft-tree').innerHTML = `<ul>${html(root)}</ul>`;
    const lv = leaves(root);
    if (lv.every(prime) && lv.length > 1) {
      const sorted = lv.slice().sort((a, b) => a - b);
      say(`Restano solo primi: ${root.n} = ${sorted.join(' · ')}. Ricomincia e taglia ${root.n} in un altro modo: i pezzi vengono sempre uguali (Teorema 5.5).`, 'ok');
    }
  }
  const slots = () => [...host.querySelectorAll('.ft-stone:not(.pr):not(.split)')];
  function offer(o) {
    const pk = $('#ft-pick'); pk.innerHTML = '';
    for (let d = 2; d * d <= o.n; d++) if (o.n % d === 0) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = `${d} × ${o.n / d}`;
      b.addEventListener('click', () => { o.kids = [mk(d), mk(o.n / d)]; pk.innerHTML = ''; draw(); if (!leaves(root).every(prime)) say(`${o.n} = ${d} × ${o.n / d}. Continua a tagliare le pietre che non sono prime.`); });
      pk.appendChild(b);
    }
    say(`Dove deve spaccare lo scalpello ${o.n}? Scegli un taglio.`);
    const f = pk.querySelector('button'); if (f) f.focus();
  }
  HANDS.dnd({ root: host, chip: '#ft-chisel', slot: '.ft-stone', slots, status: $('#ft-say'),
    drop(c, st) { const o = nodes[+st.dataset.id]; if (!o || o.kids) return; if (prime(o.n)) { say(`${o.n} è primo: lo scalpello rimbalza.`, 'no'); return; } offer(o); } });
  $('#ft-new').addEventListener('click', reset); $('#ft-n').addEventListener('change', reset);
  reset();
})();
