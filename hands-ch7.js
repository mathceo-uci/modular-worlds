/* Chapter 7 hands-on: the Tzolk'in gears (13 numbers, 20 day names), turned by hand. Needs book.js + hands.js. */
(() => {
  const $ = s => document.querySelector(s);
  const host = $('#hands-gears'); if (!host || !window.HANDS) return;
  const TZ = ['Imix', 'Ik’', 'Ak’bal', 'K’an', 'Chikchan', 'Kimi', 'Manik’', 'Lamat', 'Muluk', 'Ok', 'Chuwen', 'Eb', 'Ben', 'Ix', 'Men', 'Kib', 'Kaban', 'Etz’nab', 'Kawak', 'Ajaw'];
  host.innerHTML = `<div class="hands-row" id="gr-row"></div>
<p class="verdict" id="gr-date" aria-live="polite" style="text-align:left;margin:8px 0 0"></p>
<div class="ctrl"><button type="button" id="gr-20">Turn 20 days</button><button type="button" id="gr-260">Turn 260 days</button><button type="button" id="gr-0">Back to 1 Imix</button></div>
<p class="hands-say" id="gr-say" aria-live="polite"></p>`;
  const row = $('#gr-row'), G = { day: 0, seen: new Set([0]) };
  const wrap = cap => { const w = document.createElement('div'); w.style.textAlign = 'center'; row.appendChild(w); const c = document.createElement('div'); c.className = 'hands-dial-cap'; c.textContent = cap; return [w, c]; };
  const [w1, c1] = wrap('Numbers 1 to 13'), [w2, c2] = wrap('20 day names');
  const name = d => `${d % 13 + 1} ${TZ[d % 20]}`;
  function turn(d) {
    if (d < 0) { if (G.day === 0) { sync(); return; } G.day--; } else G.day++;
    G.seen.add(G.day % 260); sync();
  }
  const g1 = HANDS.dial(w1, { n: 13, size: 200, gear: true, labels: k => k + 1, title: 'Number gear: turn it to move one day', turn, text: v => `number ${v + 1}` });
  const g2 = HANDS.dial(w2, { n: 20, size: 260, gear: true, labels: k => TZ[k].slice(0, 3), title: 'Day-name gear: turn it to move one day', turn, text: v => TZ[v] });
  w1.appendChild(c1); w2.appendChild(c2);
  function sync() {
    g1.set(G.day % 13); g2.set(G.day % 20);
    $('#gr-date').textContent = `Day ${G.day}: ${name(G.day)}`;
    const back = G.day > 0 && G.day % 260 === 0;
    HANDS.say($('#gr-say'), back
      ? `Back to 1 Imix after ${G.day} days = ${G.day / 260} · 260. The two gears line up again only after lcm(13, 20) = 260 days, and on the way every one of the 260 pairs showed up once.`
      : `Different pairs seen so far: ${Math.min(G.seen.size, 260)} of 260. The number gear moves 1 tooth a day, the name gear 1 tooth a day; their teeth come back together after lcm(13, 20) days.`);
  }
  const jump = k => { for (let i = 0; i < k; i++) { G.day++; G.seen.add(G.day % 260); } sync(); };
  $('#gr-20').addEventListener('click', () => jump(20));
  $('#gr-260').addEventListener('click', () => jump(260));
  $('#gr-0').addEventListener('click', () => { G.day = 0; G.seen = new Set([0]); sync(); });
  sync();
})();
