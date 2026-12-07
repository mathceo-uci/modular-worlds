/* Chapter 7 hands-on: the Tzolk'in gears (13 numbers, 20 day names), turned by hand. Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-gears'); if (!host || !window.HANDS) return;
  const TZ = ['Imix', 'Ik’', 'Ak’bal', 'K’an', 'Chikchan', 'Kimi', 'Manik’', 'Lamat', 'Muluk', 'Ok', 'Chuwen', 'Eb', 'Ben', 'Ix', 'Men', 'Kib', 'Kaban', 'Etz’nab', 'Kawak', 'Ajaw'];
  host.innerHTML = `<div class="hands-row" id="gr-row"></div>
<p class="verdict" id="gr-date" aria-live="polite" style="text-align:left;margin:8px 0 0"></p>
<div class="ctrl"><button type="button" id="gr-20">Girar 20 días</button><button type="button" id="gr-260">Girar 260 días</button><button type="button" id="gr-0">Volver a 1 Imix</button></div>
<p class="hands-say" id="gr-say" aria-live="polite"></p>`;
  const row = $('#gr-row'), G = { day: 0, seen: new Set([0]) };
  const wrap = cap => { const w = document.createElement('div'); w.style.textAlign = 'center'; row.appendChild(w); const c = document.createElement('div'); c.className = 'hands-dial-cap'; c.textContent = cap; return [w, c]; };
  const [w1, c1] = wrap('Números del 1 al 13'), [w2, c2] = wrap('20 nombres de días');
  const name = d => `${d % 13 + 1} ${TZ[d % 20]}`;
  function turn(d) {
    if (d < 0) { if (G.day === 0) { sync(); return; } G.day--; } else G.day++;
    G.seen.add(G.day % 260); sync();
  }
  const g1 = HANDS.dial(w1, { n: 13, size: 200, gear: true, labels: k => k + 1, title: 'Engrane de números: gíralo para avanzar un día', turn, text: v => `number ${v + 1}` });
  const g2 = HANDS.dial(w2, { n: 20, size: 260, gear: true, labels: k => TZ[k].slice(0, 3), title: 'Engrane de nombres: gíralo para avanzar un día', turn, text: v => TZ[v] });
  w1.appendChild(c1); w2.appendChild(c2);
  function sync() {
    g1.set(G.day % 13); g2.set(G.day % 20);
    $('#gr-date').textContent = `Día ${G.day}: ${name(G.day)}`;
    const back = G.day > 0 && G.day % 260 === 0;
    HANDS.say($('#gr-say'), back
      ? `De vuelta en 1 Imix tras ${G.day} días = ${G.day / 260} · 260. Los dos engranes vuelven a alinearse solo tras mcm(13, 20) = 260 días, y en el camino cada uno de los 260 pares apareció una vez.`
      : `Pares distintos vistos hasta ahora: ${Math.min(G.seen.size, 260)} de 260. El engrane de números avanza 1 diente por día, y el de nombres también; sus dientes vuelven a coincidir tras mcm(13, 20) días.`);
  }
  const jump = k => { for (let i = 0; i < k; i++) { G.day++; G.seen.add(G.day % 260); } sync(); };
  $('#gr-20').addEventListener('click', () => jump(20));
  $('#gr-260').addEventListener('click', () => jump(260));
  $('#gr-0').addEventListener('click', () => { G.day = 0; G.seen = new Set([0]); sync(); });
  sync();
})();
