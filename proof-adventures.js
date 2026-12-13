/* "See another proof": choose-your-own-adventure proofs.
   A theorem's box shows one proof; the button under it opens an adventure where the reader
   builds a different proof, one fork at a time. Good choices add a line to "Your proof";
   dead ends explain why that road fails and send the reader back to the fork.
   Markup in a chapter:  <div class="adv" data-adv="KEY" id="adv-KEY" hidden></div>
   next to  <button class="adv-open" aria-controls="adv-KEY" aria-expanded="false">See another proof</button>
   Text mini-markup: $a = variable (italic), ^(…) = superscript. */
(function(){
'use strict';
const ADV = {};

/* ---------- Theorem 8.3, Fermat's little theorem (book proof: rearranging the list) ---------- */
ADV.fermat = {
 thm: 'Theorem 8.3',
 routes: {nk: 'by necklaces', bi: 'by the binomial theorem'},
 start: 's0',
 nodes: {
  s0: {q: 'The book proved Fermat by shuffling the list 1, 2, …, $p − 1. Pick another way in.',
   ch: [
    {t: 'Count something: colour beads with $a colours and count the patterns.', go: 'n1', route: 'nk'},
    {t: 'Expand something: open up ($a + 1)^($p) with the binomial theorem.', go: 'b1', route: 'bi'},
    {t: 'Use orders: ord($a) divides $p − 1, so $a^($p−1) ≡ 1.', dead: 'Circular. That ord($a) divides $p − 1 is Corollary 8.4, and the book proves Corollary 8.4 <i>from</i> Fermat. A proof cannot lean on a result that leans on it.'}
   ]},

  /* ----- route: necklaces ----- */
  n1: {q: 'What exactly will you count?',
   ch: [
    {t: 'Rows of $a beads, each bead one of $p colours.', dead: 'That gives $p^($a) rows, but the theorem is about $a^($p). Swap the roles: $p beads, $a colours.'},
    {t: 'Rows of $p beads, each bead one of $a colours.', go: 'n2',
     line: 'Take $a ≥ 1 colours and count rows of $p beads, each bead painted one of the colours. Each bead has $a choices, so there are $a^($p) rows.'}
   ]},
  n2: {q: 'Some rows behave differently from the rest. Which ones will you set aside?',
   ch: [
    {t: 'The rows that use only one colour.', go: 'n3',
     line: 'Exactly $a rows use a single colour. Set them aside: $a^($p) − $a rows are left.'},
    {t: 'The rows that start with the first colour.', dead: 'There are $a^($p−1) of those, and nothing special happens to them when you turn the row. The number you want is $a^($p) − $a, so the rows to set aside should number $a.'}
   ]},
  n3: {q: 'Now sort the rows that are left into groups. How?',
   ch: [
    {t: 'Put each row together with its mirror image.', dead: 'A row and its mirror image make groups of 1 or 2 (red-blue-red is its own mirror image). Groups of 2 would tell you something about 2, not about $p.'},
    {t: 'Join the ends of each row into a necklace, and group the rows that are turns of the same necklace.', go: 'n4',
     line: 'Join the ends of each remaining row into a necklace, and put together the rows that are turns of one another. Every row lies in exactly one group: its own turns.'}
   ]},
  n4: {q: 'You want every group to have exactly $p rows. Why can a turn by $k steps, with 0 &lt; $k &lt; $p, never give back the same row?',
   ch: [
    {t: 'Because $p is odd, a row never matches itself.', dead: '$p = 2 is prime too. And oddness is not the reason: 9 beads red-blue-blue, red-blue-blue, red-blue-blue come back after 3 turns. What matters is that $p is prime.'},
    {t: 'Follow the hops: the colour repeats every $k beads, and hops of $k visit every bead.', go: 'n5',
     line: 'Each group has exactly $p rows. If turning a row by $k steps, 0 &lt; $k &lt; $p, gave back the same row, then bead $j would have the colour of beads $j + $k, $j + 2$k, … (places on the $p-clock). Since gcd($k, $p) = 1, these hops visit every bead (Theorem 6.5), so the row would be one colour, which it is not.'},
    {t: 'Take the smallest turn that gives back the row: it must divide $p.', go: 'n5',
     line: 'Each group has exactly $p rows. Let $d be the smallest number of steps, 0 &lt; $d ≤ $p, that turns the row back into itself. Every turn that gives back the row is a multiple of $d (divide by $d and look at the remainder, as in Theorem 8.2), and turning by $p steps gives back every row, so $d | $p. Since $p is prime, $d = 1 or $d = $p. If $d = 1, each bead has the colour of its neighbour and the row is one colour, which it is not. So $d = $p, and the $p turns are different rows.'}
   ]},
  n5: {q: 'Put the count together.',
   ch: [
    {t: 'All $a^($p) rows come in groups of $p, so $p | $a^($p).', dead: 'Not all of them: the $a one-colour rows have only one turn each. With 3 beads and 2 colours, 2³ = 8 is not a multiple of 3.'},
    {t: 'The $a^($p) − $a rows that are left come in groups of exactly $p.', go: 'x1',
     line: 'So the $a^($p) − $a rows that are left split into groups of exactly $p, and $p | $a^($p) − $a, that is, $a^($p) ≡ $a (mod $p), for every $a ≥ 1.'}
   ]},

  /* ----- route: binomial theorem ----- */
  b1: {q: 'You want $a^($p) ≡ $a for every $a. How will you reach every $a?',
   ch: [
    {t: 'Induction: start at 0 and climb from $a to $a + 1.', go: 'b2',
     line: 'We prove $a^($p) ≡ $a (mod $p) for $a = 0, 1, 2, … by induction on $a. Base: 0^($p) = 0. Step: suppose $a^($p) ≡ $a; we show ($a + 1)^($p) ≡ $a + 1.'},
    {t: 'Check $a = 0, 1, …, $p − 1 one at a time.', dead: 'That works for one prime you can see, like 5. But $p is any prime, so the list has no fixed length and you cannot finish it by hand. You need an argument that works for every $a at once.'}
   ]},
  b2: {q: 'To climb, open up ($a + 1)^($p). What does the binomial theorem give?',
   ch: [
    {t: '($a + 1)^($p) = $a^($p) + 1.', dead: 'Not over the integers: (2 + 1)² = 9, but 2² + 1 = 5. The middle terms are really there. (On a prime clock they disappear, and that is what you are about to show.)'},
    {t: '($a + 1)^($p) = $a^($p) + C($p, 1)$a^($p−1) + ⋯ + C($p, $p − 1)$a + 1.', go: 'b3',
     line: 'By the binomial theorem, ($a + 1)^($p) = $a^($p) + C($p, 1)$a^($p−1) + ⋯ + C($p, $p − 1)$a + 1.'}
   ]},
  b3: {q: 'Why does $p divide every middle coefficient C($p, $k), 0 &lt; $k &lt; $p?',
   ch: [
    {t: 'Count it twice: $p! = C($p, $k) · $k! · ($p − $k)!, and no factor of $k!($p − $k)! is a multiple of $p.', go: 'b4',
     line: 'For 0 &lt; $k &lt; $p, $p! = C($p, $k) · $k!($p − $k)!. The prime $p divides the left side, but it divides none of the factors 1, 2, …, $p − 1 that make up $k!($p − $k)!, so it does not divide $k!($p − $k)! (Lemma 5.4). Hence $p | C($p, $k) (Lemma 5.4 again).'},
    {t: 'Because C($p, $k) = $p!/($k!($p − $k)!) has a $p on top.', dead: 'C(4, 2) = 4!/(2! 2!) = 6 has a 4 on top too, and 4 does not divide 6. A number on top can be cancelled by the numbers below; you still have to explain why $p cannot be, and that is where "prime" enters.'},
    {t: 'Pick a team with a captain in two ways: $k · C($p, $k) = $p · C($p − 1, $k − 1).', go: 'b4',
     line: 'For 0 &lt; $k &lt; $p, count the ways to choose a team of $k from $p people and name a captain: choose the team, then the captain, or choose the captain, then the other $k − 1. So $k · C($p, $k) = $p · C($p − 1, $k − 1). The prime $p divides the right side and does not divide $k, so $p | C($p, $k) (Lemma 5.4).'}
   ]},
  b4: {q: 'Now land on the $p-clock.',
   ch: [
    {t: '($a + 1)^($p) ≡ $a^($p) + 1 ≡ $a + 1, using the induction hypothesis.', go: 'x1',
     line: 'So every middle term is ≡ 0, and ($a + 1)^($p) ≡ $a^($p) + 1 (Theorem 6.2). By the hypothesis $a^($p) ≡ $a, so ($a + 1)^($p) ≡ $a + 1. By induction, $a^($p) ≡ $a (mod $p) for every $a ≥ 0.'},
    {t: '($a + 1)^($p) ≡ 1, since every term with a $p in front vanishes.', dead: 'The first term is $a^($p) = C($p, 0)$a^($p), and C($p, 0) = 1 has no $p in front. Only the middle terms vanish.'}
   ]},

  /* ----- both routes end here ----- */
  x1: {q: 'The theorem is about every integer $a, negative ones too. What do you do about them?',
   ch: [
    {t: 'Nothing: the theorem only makes sense for $a ≥ 0.', dead: 'It makes sense for every integer: (−2)⁵ = −32 ≡ −2 (mod 5). And on the $p-clock a negative number is just another mark, which is the way out.'},
    {t: 'Replace $a by its remainder on the $p-clock.', go: 'x2',
     line: 'Any integer $a is ≡ its remainder $r, with 0 ≤ $r &lt; $p, and then $a^($p) ≡ $r^($p) ≡ $r ≡ $a (Theorem 6.2; for $r = 0 both sides are 0). So $a^($p) ≡ $a (mod $p) for every integer $a.'}
   ]},
  x2: {q: 'Last step: the first form of the theorem, $a^($p−1) ≡ 1 when $p ∤ $a.',
   ch: [
    {t: 'Cancel one $a; that is allowed because $p ∤ $a.', go: 'END',
     line: 'If $p ∤ $a, then gcd($a, $p) = 1 and we may cancel $a from $a · $a^($p−1) ≡ $a · 1 (Corollary 6.6), so $a^($p−1) ≡ 1 (mod $p).'},
    {t: 'Cancel one $a; that works for every $a.', dead: 'Not when $p | $a: 7^(7) ≡ 7 (mod 7) is true, both sides are 0, but 7^(6) ≡ 0, not 1. Cancelling is allowed only for numbers with an inverse (Corollary 6.6).'}
   ]}
 }
};

/* Diagram for Theorem 8.3: one example (p = 5, a = 2) that changes with each good step.
   figs: node where the good choice was made -> picture key. */
ADV.fermat.figs = {n1: 'rows', n2: 'aside', n3: 'groups', n4: 'turn', n5: 'count', b1: 'climb', b2: 'expand', b3: 'divide', b4: 'clock5', x1: 'neg', x2: 'cancel'};
ADV.fermat.caps = {
 rows: 'With p = 5 beads and a = 2 colours there are 2⁵ = 32 rows.',
 aside: 'Set aside the 2 one-colour rows: 30 rows are left.',
 groups: 'Sort the 30 rows into necklaces: each box holds the turns of one necklace.',
 turn: 'One necklace turned again and again: 5 different rows before it comes back.',
 count: '6 necklaces × 5 rows = 30 = 2⁵ − 2, so 5 divides 2⁵ − 2.',
 climb: 'Induction is a staircase: 0⁵ = 0 is the bottom step, and each step carries the claim from a to a + 1.',
 expand: 'Row 5 of Pascal’s triangle: (a + 1)⁵ = a⁵ + 5a⁴ + 10a³ + 10a² + 5a + 1.',
 divide: 'The middle numbers 5, 10, 10, 5 are all multiples of 5.',
 clock5: 'On the 5-clock the middle terms vanish: (a + 1)⁵ ≡ a⁵ + 1.',
 neg: 'A negative number is just another mark: −2 lands on 3 on the 5-clock, and (−2)⁵ = −32 ≡ 3.',
 cancel: 'Cancel one a, allowed because 5 ∤ a: a⁴ ≡ 1 (mod 5).'
};
ADV.fermat.draw = (function(){
 const NS = 'http://www.w3.org/2000/svg', P = 5;
 const rot = x => ((x << 1) | (x >> (P - 1))) & 31;
 const cls = [];                       // necklaces of the 30 non-constant rows, each in turning order
 const seen = new Set();
 for(let x = 1; x < 31; x++){ if(seen.has(x)) continue; const c = []; let y = x; do{ c.push(y); seen.add(y); y = rot(y); }while(y !== x); cls.push(c); }
 const at = {};                        // row -> [necklace, place]
 cls.forEach((c, i) => c.forEach((x, r) => at[x] = [i, r]));
 const txt = (x, y, t, a = '') => `<text x="${x}" y="${y}" ${a}>${t}</text>`;
 const sup = t => `<tspan baseline-shift="super" font-size="70%">${t}</tspan>`;
 const NK = ['rows', 'aside', 'groups', 'turn', 'count'];
 function pos(key, x){
  if(key === 'rows') return [14 + (x % 8) * 68, 40 + Math.floor(x / 8) * 38, 1];
  if(x === 0 || x === 31) return [470, x ? 104 : 72, key === 'turn' ? .25 : 1];
  if(key === 'aside'){ const k = x - 1; return [14 + (k % 6) * 70, 34 + Math.floor(k / 6) * 30, 1]; }
  const [c, r] = at[x];
  return [14 + c * 70 + (key === 'turn' && c ? 40 : 0), 34 + r * 30, key === 'turn' && c ? .2 : 1];
 }
 function overlay(key){
  let o = '';
  const boxes = (only) => cls.map((c, i) => only !== undefined && i !== only ? '' : `<rect class="bx" x="${6 + i * 70}" y="20" width="62" height="152" rx="8"/>`).join('');
  if(key === 'rows') o = txt(14, 14, `Example: 5 beads, 2 colours, 2${sup(5)} = 32 rows`, 'class="lb"');
  if(key === 'aside' || key === 'groups' || key === 'count') o += `<rect class="bx dash" x="460" y="58" width="64" height="62" rx="8"/>` + txt(492, 138, 'one colour', 'class="lb" text-anchor="middle"');
  if(key === 'aside') o += txt(14, 14, '30 rows left, 2 set aside', 'class="lb"');
  if(key === 'groups') o += boxes() + txt(14, 14, 'Each box: the turns of one necklace', 'class="lb"');
  if(key === 'turn') o += boxes(0) + [0, 1, 2, 3].map(r => txt(62, 48 + r * 30, '↓ turn', 'class="sm"')).join('') + txt(62, 168, '↺ back', 'class="sm"') + txt(120, 14, '5 turns, 5 different rows', 'class="lb"');
  if(key === 'count') o += boxes() + cls.map((c, i) => txt(37 + i * 70, 188, String(i + 1), 'class="sm" text-anchor="middle"')).join('') + txt(14, 14, `6 necklaces × 5 = 30 = 2${sup(5)} − 2`, 'class="lb"');
  if(key === 'climb'){
   for(let k = 0; k < 6; k++) o += `<rect class="st" x="${40 + k * 80}" y="${170 - k * 26}" width="80" height="${26 + k * 26}"/>` + txt(80 + k * 80, 187 - k * 26, `a = ${k}`, 'class="sm" text-anchor="middle"');
   o += txt(80, 158, `0${sup(5)} = 0 ✓`, 'class="lb" text-anchor="middle"') + txt(260, 40, 'true for a  ⇒  true for a + 1', 'class="lb" text-anchor="middle"');
   o += `<path class="ar" d="M104 146 Q150 104 172 136" marker-end="url(#adv-ah)"/>`;
  }
  if(key === 'expand' || key === 'divide'){
   const row = n => { const r = [1]; for(let k = 1; k <= n; k++) r.push(r[k - 1] * (n - k + 1) / k); return r; };
   for(let n = 0; n <= 5; n++) row(n).forEach((v, k) => {
    const x = 280 + (k - n / 2) * 44, y = 26 + n * 24, mid = n === 5 && k > 0 && k < 5;
    if(key === 'divide' && mid) o += `<circle class="ring" cx="${x}" cy="${y - 5}" r="15"/>`;
    o += txt(x, y, String(v), `class="${n === 5 ? 'lb' : 'sm'}" text-anchor="middle"`);
   });
   o += key === 'expand'
    ? txt(280, 186, `(a + 1)${sup(5)} = a${sup(5)} + 5a${sup(4)} + 10a${sup(3)} + 10a${sup(2)} + 5a + 1`, 'class="lb" text-anchor="middle"')
    : txt(280, 186, '5 = 5·1,  10 = 5·2,  10 = 5·2,  5 = 5·1', 'class="lb" text-anchor="middle"');
  }
  if(key === 'clock5'){
   o += txt(280, 60, `(a + 1)${sup(5)} = a${sup(5)} + <tspan class="x">5a${sup(4)}</tspan> + <tspan class="x">10a${sup(3)}</tspan> + <tspan class="x">10a${sup(2)}</tspan> + <tspan class="x">5a</tspan> + 1`, 'class="lb" text-anchor="middle"');
   o += txt(280, 110, `(a + 1)${sup(5)} ≡ a${sup(5)} + 0 + 0 + 0 + 0 + 1 (mod 5)`, 'class="lb" text-anchor="middle"');
   o += txt(280, 160, `≡ a + 1, if a${sup(5)} ≡ a: one more step up the stairs`, 'class="sm" text-anchor="middle"');
  }
  if(key === 'neg'){
   const cx = 200, cy = 108, R = 66;
   o += `<circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/>`;
   for(let k = 0; k < 5; k++){ const t = -Math.PI / 2 + k * 2 * Math.PI / 5, x = cx + R * Math.cos(t), y = cy + R * Math.sin(t);
    o += `<circle class="${k === 3 ? 'mk on' : 'mk'}" cx="${x}" cy="${y}" r="15"/>` + txt(x, y + 5, String(k), 'class="lb" text-anchor="middle"'); }
   o += txt(cx, cy + 5, '5-clock', 'class="sm" text-anchor="middle"');
   o += txt(300, 80, '−2 ≡ 3 (mod 5)', 'class="lb"') + txt(300, 116, `(−2)${sup(5)} = −32 ≡ 3`, 'class="lb"') + txt(300, 152, 'so (−2)⁵ ≡ −2 ✓', 'class="lb"');
  }
  if(key === 'cancel'){
   o += txt(280, 70, `<tspan class="x">a</tspan> · a${sup(4)} ≡ <tspan class="x">a</tspan> · 1 (mod 5)`, 'class="lb big" text-anchor="middle"');
   o += txt(280, 124, `a${sup(4)} ≡ 1 (mod 5)`, 'class="lb big" text-anchor="middle"');
   o += txt(280, 166, 'allowed because 5 ∤ a (a has an inverse)', 'class="sm" text-anchor="middle"');
  }
  return o;
 }
 function init(svg){
  svg.setAttribute('viewBox', '0 0 560 200');
  const bead = (x, j) => `<circle class="${(x >> j) & 1 ? 'b1' : 'b0'}" cx="${j * 10}" cy="0" r="4"/>`;
  svg.innerHTML = `<defs><marker id="adv-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs><g class="rows">${
   Array.from({length: 32}, (_, x) => `<g class="r" data-x="${x}">${[0, 1, 2, 3, 4].map(j => bead(x, j)).join('')}</g>`).join('')}</g><g class="ov"></g>`;
 }
 function show(svg, key){
  const nk = NK.includes(key);
  svg.querySelector('.rows').style.opacity = nk ? 1 : 0;
  if(nk) svg.querySelectorAll('.r').forEach(g => { const [x, y, op] = pos(key, +g.dataset.x); g.style.transform = `translate(${x + 4}px,${y}px)`; g.style.opacity = op; });
  const ov = svg.querySelector('.ov'); ov.innerHTML = overlay(key);
  ov.classList.remove('in'); void ov.getBBox; ov.getBoundingClientRect(); ov.classList.add('in');
 }
 return {init, show};
})();

/* ---------- helpers for simple pictures (a fresh overlay at each step) ---------- */
const T_ = (x, y, t, a = '') => `<text x="${x}" y="${y}" ${a}>${t}</text>`;
const SUP = t => `<tspan baseline-shift="super" font-size="70%">${t}</tspan>`;
const SUB = t => `<tspan baseline-shift="sub" font-size="70%">${t}</tspan>`;
const C = 'text-anchor="middle"';
const simpleFig = (vb, over) => ({
 init(svg){ svg.setAttribute('viewBox', vb); svg.innerHTML = '<g class="ov"></g>'; },
 show(svg, key){ const ov = svg.querySelector('.ov'); ov.innerHTML = over(key); ov.classList.remove('in'); ov.getBoundingClientRect(); ov.classList.add('in'); }
});
const tile = (x, y, w, h, t, cls = 'tl', tcls = 'lb') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` + T_(x + w / 2, y + h / 2 + 5, t, `class="${tcls}" ${C}`);

/* ---------- Theorem 3.2, Bézout (book proof: the smallest positive ax + by) ---------- */
ADV.bezout = {
 thm: 'Theorem 3.2',
 routes: {eu: 'by running Euclid’s algorithm backwards'},
 start: 's0',
 nodes: {
  s0: {q: 'The book took the smallest positive value of $ax + $by. Pick another way to show that gcd($a, $b) = $ax + $by for some integers $x, $y.',
   ch: [
    {t: 'Use the clock: on the $b-clock some multiple of $a lands on 1.', dead: 'Circular, and too narrow. That some multiple of $a lands on 1 is Theorem 6.5, and the book proves Theorem 6.5 with Bézout. Besides, it only covers gcd($a, $b) = 1.'},
    {t: 'Run Euclid’s algorithm, then climb back up its divisions.', go: 'e1', route: 'eu'},
    {t: 'Try $x = 0, 1, 2, … until $ax + $by works.', dead: 'A search finds $x = 3, $y = −7 for 26 and 11, but it does not prove that a pair exists for every $a and $b, and it never tells you when to stop. You need an argument that $x and $y exist.'}
   ]},
  e1: {q: 'Euclid’s algorithm divides again and again. What stays the same at each division $a = $qb + $r?',
   ch: [
    {t: 'The remainders: they stay the same size.', dead: 'The remainders shrink every time (0 ≤ $r &lt; $b); that is why the algorithm stops. What stays the same is the gcd.'},
    {t: 'The gcd: gcd($a, $b) = gcd($b, $r).', go: 'e2',
     line: 'If $b = 0, then gcd($a, $b) = |$a| = $a · (±1) + $b · 0. Otherwise run Euclid’s algorithm on $r₀ = |$a| and $r₁ = |$b|: $r<sub>$i−1</sub> = $q<sub>$i</sub>$r<sub>$i</sub> + $r<sub>$i+1</sub>, until a remainder is 0. Each division keeps the gcd (Lemma 3.1), so the last nonzero remainder $r<sub>$n</sub> is gcd($a, $b).'}
   ]},
  e2: {q: 'Each remainder comes from the two numbers before it. How will you get from $r<sub>$n</sub> back to $a and $b?',
   ch: [
    {t: 'Go down: show that every remainder, one after another, is a combination $ax + $by.', go: 'e3',
     line: 'Every $r<sub>$i</sub> is a combination $ax + $by with integers $x, $y. This holds for $r₀ = |$a| and $r₁ = |$b|; and if it holds for $r<sub>$i−1</sub> and $r<sub>$i</sub>, then $r<sub>$i+1</sub> = $r<sub>$i−1</sub> − $q<sub>$i</sub>$r<sub>$i</sub> is a combination minus a multiple of a combination, which is again a combination (strong induction).'},
    {t: 'Add up all the divisions.', dead: 'Adding the equations mixes quotients and remainders and says nothing about the gcd. Use each division to rewrite one remainder.'},
    {t: 'Go up: start from the last division and replace remainders one at a time.', go: 'e3', fig: 'up',
     line: 'Climb back up: $r<sub>$n</sub> = $r<sub>$n−2</sub> − $q<sub>$n−1</sub>$r<sub>$n−1</sub>. Replace $r<sub>$n−1</sub> by $r<sub>$n−3</sub> − $q<sub>$n−2</sub>$r<sub>$n−2</sub>, then $r<sub>$n−2</sub>, and so on. After each replacement the expression is (integer) · $r<sub>$i−1</sub> + (integer) · $r<sub>$i</sub> with a smaller $i, and the climb ends with (integer) · $r₀ + (integer) · $r₁, that is, $ax + $by.'}
   ]},
  e3: {q: 'So gcd($a, $b) = $r<sub>$n</sub> = $ax + $by. The theorem also says gcd($a, $b) is the smallest positive value of $ax + $by. Why?',
   ch: [
    {t: 'Every common divisor of $a and $b divides every $ax + $by.', go: 'END',
     line: 'So gcd($a, $b) = $ax + $by for some integers $x, $y. Finally, gcd($a, $b) divides $a and $b, so it divides every $ax + $by; a positive multiple of gcd($a, $b) is at least gcd($a, $b), which is itself one of the values. So it is the smallest positive one.'},
    {t: 'Because the smallest positive value of $ax + $by is always 1.', dead: 'Not when gcd($a, $b) &gt; 1: 6$x + 10$y is always even, so it is never 1. Its smallest positive value is 2 = gcd(6, 10).'}
   ]}
 },
 figs: {e1: 'down', e2: 'combo', e3: 'done'},
 caps: {
  down: 'Euclid’s algorithm on 26 and 11: the last nonzero remainder is gcd(26, 11) = 1.',
  combo: 'Going down, each remainder is a combination of 26 and 11: 4 = 26 − 2 · 11, 3 = −2 · 26 + 5 · 11, 1 = 3 · 26 − 7 · 11.',
  up: 'Climbing back up for 26 and 11: 1 = 4 − 3 = 3 · 4 − 11 = 3 · 26 − 7 · 11.',
  done: 'gcd(26, 11) = 1 = 3 · 26 − 7 · 11, and every 26x + 11y is a multiple of 1.'
 },
 draw: simpleFig('0 0 560 200', key => {
  const rows = ['26 = 2 · 11 + 4', '11 = 2 · 4 + 3', '4 = 1 · 3 + 1', '3 = 3 · 1 + 0'];
  let o = T_(14, 18, 'Example: a = 26, b = 11', 'class="sm"');
  if(key === 'down') o += rows.map((r, i) => T_(60, 50 + i * 36, r, 'class="lb big2"')).join('') + `<rect class="ring" x="310" y="${50 + 2 * 36 - 22}" width="190" height="32" rx="8"/>` + T_(405, 50 + 2 * 36, 'gcd = 1', `class="lb" ${C}`) + T_(200, 50 + 3 * 36, '← remainder 0: stop', 'class="sm"');
  if(key === 'combo'){
   const c = ['4 = 26 − 2 · 11', '3 = 11 − 2 · 4 = −2 · 26 + 5 · 11', '1 = 4 − 3 = 3 · 26 − 7 · 11'];
   o += rows.slice(0, 3).map((r, i) => T_(14, 50 + i * 44, r, 'class="sm"') + T_(150, 50 + i * 44, '→  ' + c[i], 'class="lb"')).join('') + T_(150, 186, 'each line uses the two lines above it', 'class="sm"');
  }
  if(key === 'up'){
   const c = ['1 = 4 − 1 · 3', '  = 4 − (11 − 2 · 4) = 3 · 4 − 11', '  = 3 · (26 − 2 · 11) − 11 = 3 · 26 − 7 · 11'];
   o += c.map((r, i) => T_(60, 60 + i * 44, r, 'class="lb"')).join('') + T_(470, 60, '↑ 4 = 1 · 3 + 1', 'class="sm"') + T_(470, 104, '↑ 11 = 2 · 4 + 3', 'class="sm"') + T_(470, 148, '↑ 26 = 2 · 11 + 4', 'class="sm"');
  }
  if(key === 'done') o += T_(280, 86, 'gcd(26, 11) = 1 = 3 · 26 − 7 · 11', `class="lb big" ${C}`) + T_(280, 126, 'check: 78 − 77 = 1 ✓', `class="lb" ${C}`) + T_(280, 166, 'every 26x + 11y is a multiple of gcd(26, 11)', `class="sm" ${C}`);
  return o;
 })
};

/* ---------- Theorem 5.2, infinitely many primes (book proof: Euclid's p₁⋯p_k + 1) ---------- */
ADV.primes = {
 thm: 'Theorem 5.2',
 routes: {fa: 'with factorials', sa: 'with neighbours'},
 start: 's0',
 nodes: {
  s0: {q: 'The book multiplied a list of primes and added 1. Pick another way to show that the primes never run out.',
   ch: [
    {t: 'Use a factorial: look at $N! + 1.', go: 'f1', route: 'fa'},
    {t: 'Find a formula that always gives primes, like $n² + $n + 41.', dead: 'Formulas like that break: $n = 40 gives 40² + 40 + 41 = 1681 = 41². You don’t need to build primes, only to show there is always one more.'},
    {t: 'Use neighbours: $n and $n + 1 share no prime, so multiply them and repeat.', go: 'd1', route: 'sa'}
   ]},
  f1: {q: 'You want a prime bigger than any given $N. What do you know about $N! + 1?',
   ch: [
    {t: '$N! + 1 is prime.', dead: 'Not always: 4! + 1 = 25 = 5². Like Euclid’s numbers, $N! + 1 need not be prime; you will only need its prime divisors.'},
    {t: 'Each of 2, 3, …, $N divides $N!, so each leaves remainder 1 in $N! + 1.', go: 'f2',
     line: 'Let $N ≥ 1 be any integer. Each of 2, 3, …, $N divides $N! = 1 · 2 ⋯ $N, so each of them leaves remainder 1 when it divides $N! + 1, and none of them divides $N! + 1.'}
   ]},
  f2: {q: 'Take a prime divisor $q of $N! + 1. Where does it sit?',
   ch: [
    {t: '$q = $N + 1.', dead: '4! + 1 = 25 has the prime divisor 5 = 4 + 1, but 6! + 1 = 721 = 7 · 103, and 103 is far beyond 7. All you know is that $q is bigger than $N.'},
    {t: '$q &gt; $N, since no number from 2 to $N divides $N! + 1.', go: 'f3',
     line: 'Since $N! + 1 &gt; 1, it has a prime divisor $q (Lemma 5.1). By the line above, $q is not one of 2, 3, …, $N, so $q &gt; $N.'}
   ]},
  f3: {q: 'Finish: why do the primes never run out?',
   ch: [
    {t: 'For every $N there is a prime bigger than $N.', go: 'END',
     line: 'So for every $N there is a prime bigger than $N: no prime is the largest, and there are infinitely many primes.'},
    {t: '$N! + 1 is a new prime, so the list grows by one each time.', dead: '$N! + 1 itself may not be prime (25 = 5²). What is new is its prime divisor $q.'}
   ]},
  d1: {q: 'What can $n and $n + 1 have in common?',
   ch: [
    {t: 'No prime: a prime dividing both would divide their difference, 1.', go: 'd2',
     line: 'Two neighbours $n and $n + 1 share no prime divisor: a prime dividing both would divide ($n + 1) − $n = 1.'},
    {t: 'The prime 2, since one of them is even.', dead: 'One of them is even, but not both: 6 and 7 share no divisor except 1.'}
   ]},
  d2: {q: 'Build a chain: $n₁ = 2, $n₂ = $n₁($n₁ + 1), $n₃ = $n₂($n₂ + 1), … How many different primes divide $n<sub>$k</sub>?',
   ch: [
    {t: 'Exactly $k, and every $n<sub>$k</sub> + 1 is prime.', dead: '$n₃ + 1 = 43 is prime, but $n₄ + 1 = 1807 = 13 · 139. You only know that each step brings at least one new prime.'},
    {t: 'At least $k: $n<sub>$k+1</sub> keeps the primes of $n<sub>$k</sub> and gets a new one from $n<sub>$k</sub> + 1.', go: 'd3',
     line: 'Let $n₁ = 2 and $n<sub>$k+1</sub> = $n<sub>$k</sub>($n<sub>$k</sub> + 1). By induction, $n<sub>$k</sub> has at least $k different prime divisors: $n₁ = 2 has one, and $n<sub>$k+1</sub> is divisible by every prime of $n<sub>$k</sub> and by a prime of $n<sub>$k</sub> + 1 (Lemma 5.1), which is new by the line above.'}
   ]},
  d3: {q: 'Finish.',
   ch: [
    {t: '$n<sub>$k</sub> grows very fast, so there must be many primes.', dead: 'Growing fast is not enough: 2, 4, 8, 16, … grows fast and uses only the prime 2. What matters is that each step brings a new prime.'},
    {t: 'For every $k there are at least $k different primes.', go: 'END',
     line: 'So for every $k there are at least $k different primes, and there are infinitely many primes.'}
   ]}
 },
 figs: {f1: 'rem', f2: 'big', d1: 'nb', d2: 'chain'},
 caps: {
  rem: 'Example N = 6: each of 2, 3, 4, 5, 6 leaves remainder 1 in 6! + 1 = 721.',
  big: '721 = 7 · 103: both of its prime divisors are bigger than 6.',
  nb: 'Neighbours share no prime: 42 = 2 · 3 · 7 and 43 = 43.',
  chain: 'Each step keeps the old primes and adds at least one new one: 2, 6, 42, 1806 = 2 · 3 · 7 · 43.'
 },
 draw: simpleFig('0 0 560 200', key => {
  let o = '';
  if(key === 'rem'){
   o += T_(280, 30, '6! + 1 = 720 + 1 = 721', `class="lb big" ${C}`);
   [2, 3, 4, 5, 6].forEach((d, i) => { o += tile(30 + i * 104, 60, 92, 60, `÷ ${d}`) + T_(76 + i * 104, 145, `721 = ${d} · ${720 / d} + 1`, `class="sm" ${C}`) + T_(76 + i * 104, 168, 'remainder 1', `class="sm" ${C}`); });
  }
  if(key === 'big'){
   const X = v => 30 + v * 4.8;
   o += `<line class="ax" x1="${X(0)}" y1="110" x2="${X(108)}" y2="110"/>` + `<rect class="shade" x="${X(0)}" y="96" width="${X(6) - X(0)}" height="28"/>`;
   for(let v = 0; v <= 105; v += 15) o += `<line class="ax" x1="${X(v)}" y1="104" x2="${X(v)}" y2="116"/>` + T_(X(v), 140, String(v), `class="sm" ${C}`);
   o += T_(X(3), 84, '2 … 6: none', `class="sm" ${C}`) + `<circle class="mk on" cx="${X(7)}" cy="110" r="9"/>` + T_(X(7), 64, '7', `class="lb" ${C}`) + `<circle class="mk on" cx="${X(103)}" cy="110" r="9"/>` + T_(X(103), 64, '103', `class="lb" ${C}`) + T_(280, 182, '721 = 7 · 103', `class="lb" ${C}`);
  }
  if(key === 'nb'){
   o += tile(70, 50, 180, 56, '42 = 2 · 3 · 7') + tile(310, 50, 180, 56, '43 = 43') + T_(280, 84, '|', `class="lb" ${C}`) + T_(280, 150, 'a prime dividing both would divide 43 − 42 = 1', `class="lb" ${C}`);
  }
  if(key === 'chain'){
   const ch = [[2, [2]], [6, [2, 3]], [42, [2, 3, 7]], [1806, [2, 3, 7, 43]]];
   ch.forEach(([n, ps], i) => { const y = 24 + i * 44;
    o += T_(20, y + 22, `n${SUB(i + 1)} = ${n}`, 'class="lb"');
    ps.forEach((p, j) => { const last = j === ps.length - 1 && i > 0; o += `<circle class="${last ? 'mk on' : 'mk'}" cx="${190 + j * 60}" cy="${y + 16}" r="17"/>` + T_(190 + j * 60, y + 21, String(p), `class="lb" ${C}`); if(last) o += T_(190 + j * 60 + 26, y + 6, 'new', 'class="sm"'); });
   });
  }
  return o;
 })
};

/* ---------- Theorem 5.5, unique factorization (book proof: Euclid's lemma, Lemma 5.4) ---------- */
ADV.fta = {
 thm: 'Theorem 5.5',
 routes: {zr: 'of uniqueness, without Euclid’s lemma'},
 start: 's0',
 nodes: {
  s0: {q: 'The book proved uniqueness with Euclid’s lemma (Lemma 5.4), which came from Bézout. Can you prove it without that lemma? Pick a way in.',
   ch: [
    {t: 'Check every number up to a million on a computer.', dead: 'A million numbers are not all numbers. And the Hilbert Market shows that uniqueness can really fail (441 = 9 · 49 = 21 · 21), so it needs a proof.'},
    {t: 'Take the smallest number with two factorizations, and build an even smaller one.', go: 'z1', route: 'zr'},
    {t: 'Use Lemma 5.4 after all, in a different order.', dead: 'That would be the book’s proof again. The challenge here is to do without Euclid’s lemma.'}
   ]},
  z1: {q: 'Let $n be the smallest number with two different prime factorizations, $n = $p₁⋯$p<sub>$r</sub> = $q₁⋯$q<sub>$s</sub>. Can the two lists share a prime?',
   ch: [
    {t: 'No: a shared prime could be cancelled, leaving a smaller number with two factorizations.', go: 'z2',
     line: 'Suppose some integer has two different prime factorizations, and let $n be the smallest: $n = $p₁⋯$p<sub>$r</sub> = $q₁⋯$q<sub>$s</sub>. No prime is on both lists: otherwise cancel it, and $n divided by that prime is a smaller number with two different factorizations.'},
    {t: 'Yes, they could share all their primes.', dead: 'If the lists have the same primes the same number of times, the factorizations are the same. And sharing even one prime lets you cancel it and get a smaller counterexample.'}
   ]},
  z2: {q: 'List the primes from smallest to largest on each side, and say $p₁ &lt; $q₁. What smaller number will you build?',
   ch: [
    {t: '$n − 1.', dead: '$n − 1 is smaller, but it has nothing to do with the two factorizations of $n. Build a number from them, so that $p₁ still divides it.'},
    {t: '$m = $n − $p₁$q₂⋯$q<sub>$s</sub>.', go: 'z3',
     line: 'A prime has only one factorization, so $r, $s ≥ 2. Order each list from smallest to largest, and say $p₁ &lt; $q₁ (they are different primes). Let $m = $n − $p₁$q₂⋯$q<sub>$s</sub>. Then $m = ($q₁ − $p₁)$q₂⋯$q<sub>$s</sub>, so 0 &lt; $m &lt; $n, and also $m = $p₁($p₂⋯$p<sub>$r</sub> − $q₂⋯$q<sub>$s</sub>).'}
   ]},
  z3: {q: '$m &lt; $n, so $m has only one factorization. What does it tell you?',
   ch: [
    {t: '$p₁ divides $m, so $p₁ | $q₁ − $p₁ by Lemma 5.4.', dead: 'That is Euclid’s lemma, which this proof avoids. Use instead that $m, being smaller than $n, has only one factorization.'},
    {t: '$p₁ is in the factorization of $m, so it is among the factors of $q₁ − $p₁.', go: 'z4',
     line: 'Since $m &lt; $n, $m has only one factorization. From $m = $p₁(⋯), the prime $p₁ is in it. From $m = ($q₁ − $p₁)$q₂⋯$q<sub>$s</sub>, that same factorization is the factorization of $q₁ − $p₁ followed by $q₂, …, $q<sub>$s</sub>. The prime $p₁ is none of the $q<sub>$j</sub>, so it is among the prime factors of $q₁ − $p₁, and $p₁ | $q₁ − $p₁.'}
   ]},
  z4: {q: 'Finish.',
   ch: [
    {t: 'Then $p₁ | $q₁, so $p₁ = $q₁: a prime on both lists.', go: 'END',
     line: 'Then $p₁ divides ($q₁ − $p₁) + $p₁ = $q₁. Since $q₁ is prime, $p₁ = $q₁, a prime on both lists. That contradiction shows no integer has two different factorizations.'},
    {t: 'Then $p₁ = $q₁ − $p₁.', dead: 'Dividing is not being equal: 3 divides 6, but 3 ≠ 6. Add $p₁ back instead.'}
   ]}
 },
 figs: {z1: 'rows', z2: 'take', z3: 'one', z4: 'clash'},
 caps: {
  rows: 'The smallest bad number, factored two ways: no prime can be on both rows.',
  take: 'Take away p₁q₂⋯qₛ: what is left, m = (q₁ − p₁)q₂⋯qₛ, is smaller than n, and p₁ still divides it.',
  one: 'm has only one factorization. p₁ is in it and is not any q, so p₁ sits among the factors of q₁ − p₁.',
  clash: 'p₁ divides q₁ − p₁ and p₁, so it divides q₁: p₁ = q₁, a prime on both rows.'
 },
 draw: simpleFig('0 0 560 200', key => {
  const P = (x, y, w, t, on) => tile(x, y, w, 40, t, on ? 'tl on' : 'tl');
  const v = s => `<tspan font-style="italic">${s}</tspan>`;
  let o = '';
  if(key === 'rows'){
   o += T_(14, 54, `${v('n')} =`, 'class="lb big"') + P(70, 28, 90, `${v('p')}${SUB(1)}`) + P(166, 28, 110, `${v('p')}${SUB(2)}`) + P(282, 28, 70, '…') + P(358, 28, 150, `${v('p')}${SUB(v('r'))}`);
   o += T_(14, 124, `${v('n')} =`, 'class="lb big"') + P(70, 98, 150, `${v('q')}${SUB(1)}`) + P(226, 98, 70, '…') + P(302, 98, 206, `${v('q')}${SUB(v('s'))}`) + T_(280, 176, 'no prime on both rows (a shared one could be cancelled)', `class="sm" ${C}`);
  }
  if(key === 'take'){
   o += T_(14, 46, `${v('n')} =`, 'class="lb"') + P(70, 22, 150, `${v('q')}${SUB(1)}`) + P(226, 22, 282, `${v('q')}${SUB(2)} ⋯ ${v('q')}${SUB(v('s'))}`);
   o += T_(14, 104, '−', 'class="lb big"') + P(70, 80, 90, `${v('p')}${SUB(1)}`, 1) + P(226, 80, 282, `${v('q')}${SUB(2)} ⋯ ${v('q')}${SUB(v('s'))}`);
   o += T_(14, 162, `${v('m')} =`, 'class="lb"') + P(70, 138, 150, `${v('q')}${SUB(1)} − ${v('p')}${SUB(1)}`) + P(226, 138, 282, `${v('q')}${SUB(2)} ⋯ ${v('q')}${SUB(v('s'))}`);
  }
  if(key === 'one'){
   o += T_(14, 62, `${v('m')} =`, 'class="lb big"') + `<rect class="bx" x="66" y="30" width="200" height="52" rx="10"/>` + P(74, 36, 60, '·') + P(140, 36, 60, `${v('p')}${SUB(1)}`, 1) + P(206, 36, 54, '·') + P(272, 36, 236, `${v('q')}${SUB(2)} ⋯ ${v('q')}${SUB(v('s'))}`);
   o += T_(166, 104, `factors of ${v('q')}${SUB(1)} − ${v('p')}${SUB(1)}`, `class="sm" ${C}`) + T_(390, 104, `no ${v('p')}${SUB(1)} here`, `class="sm" ${C}`) + T_(280, 160, `${v('p')}${SUB(1)} | ${v('q')}${SUB(1)} − ${v('p')}${SUB(1)}`, `class="lb big" ${C}`);
  }
  if(key === 'clash') o += T_(280, 70, `${v('p')}${SUB(1)} | (${v('q')}${SUB(1)} − ${v('p')}${SUB(1)}) + ${v('p')}${SUB(1)} = ${v('q')}${SUB(1)}`, `class="lb big" ${C}`) + T_(280, 120, `${v('p')}${SUB(1)} = ${v('q')}${SUB(1)}  ✗  but no prime is on both rows`, `class="lb" ${C}`) + T_(280, 166, 'so there is no smallest bad number, and no bad number at all', `class="sm" ${C}`);
  return o;
 })
};

/* ---------- Theorem 7.2, Chinese Remainder Theorem (book: build it, count it) ---------- */
ADV.crt = {
 thm: 'Theorem 7.2',
 routes: {st: 'by stepping along one clock'},
 start: 's0',
 nodes: {
  s0: {q: 'The book built a solution with Bézout and counted the cells of the tower. Pick a third way.',
   ch: [
    {t: 'Multiply the two congruences: $x² ≡ $ab (mod $mn).', dead: 'Congruences on different clocks don’t multiply like that. With $m = 3, $n = 5, $a = 2, $b = 4 the solution is 14, but 14² = 196 ≡ 1 (mod 15), not 8.'},
    {t: 'Add them: 2$x ≡ $a + $b (mod $m + $n).', dead: 'Neither congruence knows anything about a clock of size $m + $n. With $x = 14: 28 ≡ 4 (mod 8), but $a + $b = 6.'},
    {t: 'Step along: list $a, $a + $m, $a + 2$m, … and watch the $n-clock.', go: 'c1', route: 'st'}
   ]},
  c1: {q: 'The solutions of $x ≡ $a (mod $m) are $a, $a + $m, $a + 2$m, … Which part of this list will you look at?',
   ch: [
    {t: 'The $n numbers $a, $a + $m, …, $a + ($n − 1)$m.', go: 'c2',
     line: 'The integers with $x ≡ $a (mod $m) are the numbers $a + $km. Look at the $n of them with $k = 0, 1, …, $n − 1.'},
    {t: 'The $m numbers $a, $a + $m, …, $a + ($m − 1)$m.', dead: 'You will compare them on the $n-clock, which has $n marks, so you want $n of them. With $m = 3 and $n = 5, three numbers reach only 3 of the 5 marks.'}
   ]},
  c2: {q: 'Where do these $n numbers land on the $n-clock?',
   ch: [
    {t: 'On the marks 0, 1, …, $n − 1, in that order.', dead: 'On all of them, but not in that order: with $m = 3, $n = 5, $a = 2 they land on 2, 0, 3, 1, 4.'},
    {t: 'On $n different marks: if two landed together, cancel $m.', go: 'c3',
     line: 'They land on $n different marks of the $n-clock: if $a + $im ≡ $a + $jm (mod $n), then $im ≡ $jm, and since gcd($m, $n) = 1 we may cancel $m (Corollary 6.6), so $i ≡ $j (mod $n), and $i = $j because 0 ≤ $i, $j &lt; $n.'}
   ]},
  c3: {q: 'Now finish the first half: a solution exists.',
   ch: [
    {t: '$n different marks out of $n are all the marks, $b included.', go: 'c4',
     line: '$n different marks on a clock with $n marks are all of them, so some $a + $km ≡ $b (mod $n). That number solves both congruences.'},
    {t: 'The last one, $a + ($n − 1)$m, is ≡ $b.', dead: 'Not always the last: for $a = 2 and $b = 4 it is 14, the last, but for $b = 0 it is 5, the second.'}
   ]},
  c4: {q: 'Second half: why are any two solutions congruent mod $mn?',
   ch: [
    {t: 'There was only one hit in the list.', dead: 'One hit among $a, …, $a + ($n − 1)$m only covers that stretch of numbers, and the claim is about all integers. Look at the difference of two solutions.'},
    {t: 'If $x and $x′ both work, $m and $n divide $x − $x′, so $mn does.', go: 'END',
     line: 'If $x and $x′ both solve the system, then $m | $x − $x′ and $n | $x − $x′, so $mn | $x − $x′ (Lemma 7.1).'}
   ]}
 },
 figs: {c1: 'list', c2: 'land', c3: 'hit', c4: 'every'},
 caps: {
  list: 'Example m = 3, n = 5, a = 2, b = 4: the numbers 2, 5, 8, 11, 14 all leave 2 on the 3-clock.',
  land: 'On the 5-clock they land on 2, 0, 3, 1, 4: five different marks.',
  hit: 'Mark 4 is hit by 14: x = 14 leaves 2 on the 3-clock and 4 on the 5-clock.',
  every: 'Every solution is 14 plus a multiple of 15: … −1, 14, 29, 44 …'
 },
 draw: simpleFig('0 0 560 200', key => {
  const L = [2, 5, 8, 11, 14];
  let o = `<defs><marker id="adv-ah-crt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>`;
  if(key === 'list'){
   L.forEach((v, i) => { o += tile(30 + i * 104, 70, 70, 50, String(v)); if(i) o += `<path class="ar" d="M${30 + i * 104 - 32} 62 Q${30 + i * 104 - 17} 40 ${30 + i * 104 - 2} 62" marker-end="url(#adv-ah-crt)"/>` + T_(30 + i * 104 - 17, 36, '+3', `class="sm" ${C}`); });
   o += T_(280, 160, 'each one ≡ 2 (mod 3)', `class="lb" ${C}`);
  }
  if(key === 'land' || key === 'hit'){
   const cx = 190, cy = 104, R = 72;
   o += `<circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/>` + T_(cx, cy + 5, '5-clock', `class="sm" ${C}`);
   for(let k = 0; k < 5; k++){ const t = -Math.PI / 2 + k * 2 * Math.PI / 5, x = cx + R * Math.cos(t), y = cy + R * Math.sin(t), v = L.find(u => u % 5 === k);
    const on = key === 'hit' && k === 4;
    o += `<circle class="${on ? 'mk on' : 'mk'}" cx="${x}" cy="${y}" r="15"/>` + T_(x, y + 5, String(k), `class="lb" ${C}`) + T_(x + (Math.cos(t) >= -0.01 ? 22 : -22), y + (Math.sin(t) < -0.9 ? -14 : 5), (on ? '◀ ' : '') + String(v), `class="${on ? 'lb' : 'sm'}" text-anchor="${Math.cos(t) >= -0.01 ? 'start' : 'end'}"`); }
   o += T_(330, 70, '2 → 2,  5 → 0,  8 → 3', 'class="lb"') + T_(330, 104, '11 → 1,  14 → 4', 'class="lb"') + T_(330, 148, key === 'hit' ? 'b = 4: x = 14 ✓' : 'five different marks', 'class="lb"');
  }
  if(key === 'every'){
   const X = v => 40 + (v + 1) * 10;
   o += `<line class="ax" x1="20" y1="110" x2="540" y2="110"/>`;
   [-1, 14, 29, 44].forEach((v, i) => { o += `<circle class="mk on" cx="${X(v)}" cy="110" r="9"/>` + T_(X(v), 145, String(v), `class="lb" ${C}`); if(i) o += `<path class="ar" d="M${X(v - 15) + 10} 96 Q${(X(v - 15) + X(v)) / 2} 56 ${X(v) - 10} 96" marker-end="url(#adv-ah-crt)"/>` + T_((X(v - 15) + X(v)) / 2, 62, '+15', `class="sm" ${C}`); });
  }
  return o;
 })
};

/* ---------- engine ---------- */
const fmt = s => s.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\$([a-z])/g, '<i class="v">$1</i>');
const T = {
 open: 'See another proof', close: 'Hide the other proof',
 fork: n => `Fork ${n}`, yours: 'Your proof so far', yoursDone: 'Your proof', empty: 'Your proof will grow here, one line for each good choice.',
 proofBy: r => `Proof (${r}).`, back: 'Back one step', restart: 'Start over', toFork: 'Back to the fork',
 dead: 'Dead end.', youChose: 'You chose:', added: 'Added to your proof: ',
 done: r => `You built a proof ${r}.`, built: 'you built this one', other: 'Build another proof', hide: 'Close',
 region: t => `Build another proof of ${t}`,
 step: (k, n) => n ? `Step ${k} of ${n}` : `Step ${k}`, play: 'Play the movie', replay: 'Replay the movie', pause: 'Pause', movie: 'The movie of your proof', capStep: (k, n) => `Step ${k} of ${n}: `
};

function mount(box){
 const A = ADV[box.dataset.adv]; if(!A) return;
 const btn = document.querySelector(`[aria-controls="${box.id}"]`);
 const built = new Set();
 let path = [], deadAt = null, route = null;   // path: [{node, i}] of good choices taken

 box.setAttribute('role', 'region');
 box.setAttribute('aria-label', T.region(A.thm));
 box.innerHTML = `<div class="adv-track"><p class="adv-count"></p><ol aria-hidden="true"></ol></div><div class="adv-scene"></div>`
  + (A.draw ? `<figure class="adv-fig" hidden><svg role="img"></svg><figcaption></figcaption><div class="adv-mv"><button data-mv="play"></button></div></figure>` : '')
  + `<div class="adv-proof"><h4>${T.yours}</h4><div class="adv-lines"></div></div><p class="adv-sr" aria-live="polite"></p>`;
 const scene = box.querySelector('.adv-scene'), lines = box.querySelector('.adv-lines'), live = box.querySelector('.adv-sr');
 const track = box.querySelector('.adv-track'), fig = box.querySelector('.adv-fig');
 const svg = fig && fig.querySelector('svg'), cap = fig && fig.querySelector('figcaption'), mvBtn = fig && fig.querySelector('[data-mv]');
 if(svg) A.draw.init(svg);
 const still = matchMedia('(prefers-reduced-motion: reduce)');
 let curFig = null, timer = 0, playing = false, autoplayed = false;
 const memo = {};
 const longest = id => id === 'END' ? 0 : memo[id] ?? (memo[id] = 1 + Math.max(...A.nodes[id].ch.filter(c => c.go).map(c => longest(c.go))));
 const figOf = s => A.nodes[s.node].ch[s.i].fig || A.figs[s.node];
 const figKeys = () => path.map(figOf).filter(Boolean);
 function showFig(key, k, n){
  if(!fig) return;
  fig.hidden = !key; if(!key){ curFig = null; return; }
  if(key !== curFig){ A.draw.show(svg, key); curFig = key; }
  const c = A.caps[key];
  cap.textContent = (n ? T.capStep(k, n) : '') + c;
  svg.setAttribute('aria-label', c);
 }
 function drawTrack(k){                 // k: dot to mark during the movie
  const id = nodeNow(), done = id === 'END';
  const n = path.length + longest(id), cur = done ? n : path.length;
  track.querySelector('.adv-count').textContent = done ? T.step(n, n) + ' ✓' : T.step(cur + 1, route ? n : 0);
  track.querySelector('ol').innerHTML = Array.from({length: n}, (_, i) =>
   `<li class="${k !== undefined ? (i === k ? 'now' : i < k ? 'done' : '') : i < cur ? 'done' : i === cur ? (deadAt !== null ? 'now x' : 'now') : ''}"></li>`).join('') + `<li class="end${done ? ' done' : ''}">□</li>`;
 }
 function stop(){ clearTimeout(timer); playing = false; if(mvBtn) mvBtn.textContent = autoplayed ? T.replay : T.play; }
 function play(){
  const keys = figKeys(); const steps = path.filter(figOf);
  playing = true; mvBtn.textContent = T.pause; autoplayed = true;
  let i = 0;
  const next = () => {
   if(!playing) return;
   if(i >= keys.length){ stop(); drawTrack(); return; }
   showFig(keys[i], i + 1, keys.length); drawTrack(path.indexOf(steps[i]));
   i++; timer = setTimeout(next, i === 1 ? 2600 : 3000);
  };
  curFig = null; next();
 }
 if(mvBtn) mvBtn.addEventListener('click', () => playing ? (stop(), drawTrack()) : play());

 const nodeNow = () => path.length ? A.nodes[path[path.length - 1].node].ch[path[path.length - 1].i].go : A.start;

 function draw(focus){
  const id = nodeNow();
  const got = path.map(s => A.nodes[s.node].ch[s.i]).filter(c => c.line);
  const finished = id === 'END';
  lines.innerHTML = got.length
   ? `<div class="${finished ? 'pf' : 'adv-pf'}">${got.map((c, k) => `<p>${k ? '' : `<b>${T.proofBy(A.routes[route])}</b> `}<span class="${k === got.length - 1 && !finished ? 'adv-new' : ''}">${fmt(c.line)}</span></p>`).join('')}</div>`
   : `<p class="small adv-empty">${T.empty}</p>`;
  box.querySelector('.adv-proof h4').textContent = finished ? T.yoursDone : T.yours;
  let h;
  if(finished){
   built.add(route);
   const left = Object.keys(A.routes).filter(r => !built.has(r));
   h = `<h4 tabindex="-1" class="adv-q">${T.done(A.routes[route])}</h4>
    <div class="adv-nav"><button class="n" data-act="restart">${left.length ? T.other : T.restart}</button><button data-act="back">${T.back}</button><button data-act="hide">${T.hide}</button></div>`;
  }else if(deadAt !== null){
   const c = A.nodes[id].ch[deadAt];
   h = `
    <div class="adv-dead"><p><span aria-hidden="true">✗ </span><b>${T.dead}</b> ${T.youChose} “${fmt(c.t)}”</p><p>${fmt(c.dead)}</p></div>
    <div class="adv-nav"><button class="n" data-act="fork">${T.toFork}</button></div>`;
  }else{
   const N = A.nodes[id];
   h = `<h4 tabindex="-1" class="adv-q">${fmt(N.q)}</h4>
    <ol class="adv-choices">${N.ch.map((c, i) => `<li><button data-i="${i}"><span class="adv-k" aria-hidden="true">${'ABC'[i]}</span><span>${fmt(c.t)}${c.route && built.has(c.route) ? ` <span class="small">(${T.built})</span>` : ''}</span></button></li>`).join('')}</ol>
    ${path.length ? `<div class="adv-nav"><button data-act="back">${T.back}</button><button data-act="restart">${T.restart}</button></div>` : ''}`;
  }
  scene.innerHTML = h;
  stop(); drawTrack();
  const keys = figKeys();
  showFig(keys[keys.length - 1]);
  if(mvBtn){ mvBtn.parentNode.hidden = !finished; }
  if(finished && !still.matches && !autoplayed) setTimeout(play, 600);
  if(focus){ const f = scene.querySelector('.adv-q, .adv-dead p, button'); if(f){ if(!f.matches('button')) f.setAttribute('tabindex', '-1'); f.focus({preventScroll: false}); } }
 }

 scene.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.i !== undefined){
   const id = nodeNow(), i = +b.dataset.i, c = A.nodes[id].ch[i];
   if(c.dead){ deadAt = i; live.textContent = ''; }
   else{ if(c.route) route = c.route; path.push({node: id, i}); live.textContent = c.line ? T.added + fmt(c.line).replace(/<[^>]+>/g, '') : ''; }
  }else{
   const act = b.dataset.act;
   if(act === 'fork') deadAt = null;
   else if(act === 'back'){ path.pop(); deadAt = null; autoplayed = false; if(!path.length) route = null; live.textContent = ''; }
   else if(act === 'restart'){ path = []; deadAt = null; route = null; live.textContent = ''; autoplayed = false; }
   else if(act === 'hide'){ stop(); toggle(false); return; }
  }
  draw(true);
 });

 function toggle(on){
  box.hidden = !on; btn.setAttribute('aria-expanded', on);
  btn.textContent = on ? T.close : T.open;
  if(on){ draw(true); } else btn.focus();
 }
 btn.addEventListener('click', () => toggle(box.hidden));
}

const go = () => document.querySelectorAll('.adv[data-adv]').forEach(mount);
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
window.PROOF_ADV = ADV;
})();
