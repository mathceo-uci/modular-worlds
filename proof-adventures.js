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
 const figKeys = () => path.map(s => A.figs[s.node]).filter(Boolean);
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
  const keys = figKeys(); const steps = path.filter(s => A.figs[s.node]);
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
    <div class="adv-nav">${left.length ? `<button class="n" data-act="restart">${T.other}</button>` : ''}<button data-act="back">${T.back}</button><button data-act="hide">${T.hide}</button></div>`;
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
