/* Chapter 7 hands-on: the Tzolk'in gears (13 numbers, 20 day names), turned by hand. Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-gears'); if (!host || !window.HANDS) return;
  const TZ = ['Imix', 'Ik’', 'Ak’bal', 'K’an', 'Chikchan', 'Kimi', 'Manik’', 'Lamat', 'Muluk', 'Ok', 'Chuwen', 'Eb', 'Ben', 'Ix', 'Men', 'Kib', 'Kaban', 'Etz’nab', 'Kawak', 'Ajaw'];
  host.innerHTML = `<div class="hands-row" id="gr-row"></div>
<p class="verdict" id="gr-date" aria-live="polite" style="text-align:left;margin:8px 0 0"></p>
<div class="ctrl"><button type="button" id="gr-20">Girar 20 dias</button><button type="button" id="gr-260">Girar 260 dias</button><button type="button" id="gr-0">Voltar a 1 Imix</button></div>
<p class="hands-say" id="gr-say" aria-live="polite"></p>`;
  const row = $('#gr-row'), G = { day: 0, seen: new Set([0]) };
  const wrap = cap => { const w = document.createElement('div'); w.style.textAlign = 'center'; row.appendChild(w); const c = document.createElement('div'); c.className = 'hands-dial-cap'; c.textContent = cap; return [w, c]; };
  const [w1, c1] = wrap('Números de 1 a 13'), [w2, c2] = wrap('20 nomes de dias');
  const name = d => `${d % 13 + 1} ${TZ[d % 20]}`;
  function turn(d) {
    if (d < 0) { if (G.day === 0) { sync(); return; } G.day--; } else G.day++;
    G.seen.add(G.day % 260); sync();
  }
  const g1 = HANDS.dial(w1, { n: 13, size: 200, gear: true, labels: k => k + 1, title: 'Engrenagem dos números: gire para avançar um dia', turn, text: v => `number ${v + 1}` });
  const g2 = HANDS.dial(w2, { n: 20, size: 260, gear: true, labels: k => TZ[k].slice(0, 3), title: 'Engrenagem dos nomes: gire para avançar um dia', turn, text: v => TZ[v] });
  w1.appendChild(c1); w2.appendChild(c2);
  function sync() {
    g1.set(G.day % 13); g2.set(G.day % 20);
    $('#gr-date').textContent = `Dia ${G.day}: ${name(G.day)}`;
    const back = G.day > 0 && G.day % 260 === 0;
    HANDS.say($('#gr-say'), back
      ? `De volta a 1 Imix depois de ${G.day} dias = ${G.day / 260} · 260. As duas engrenagens só se alinham de novo depois de mmc(13, 20) = 260 dias, e no caminho cada um dos 260 pares apareceu uma vez.`
      : `Pares diferentes vistos até agora: ${Math.min(G.seen.size, 260)} de 260. A engrenagem dos números avança 1 dente por dia, e a dos nomes também; os dentes voltam a coincidir depois de mmc(13, 20) dias.`);
  }
  const jump = k => { for (let i = 0; i < k; i++) { G.day++; G.seen.add(G.day % 260); } sync(); };
  $('#gr-20').addEventListener('click', () => jump(20));
  $('#gr-260').addEventListener('click', () => jump(260));
  $('#gr-0').addEventListener('click', () => { G.day = 0; G.seen = new Set([0]); sync(); });
  sync();
})();
