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

/* ---------- engine ---------- */
const fmt = s => s.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\$([a-z])/g, '<i class="v">$1</i>');
const T = {
 open: 'See another proof', close: 'Hide the other proof',
 fork: n => `Fork ${n}`, yours: 'Your proof so far', yoursDone: 'Your proof', empty: 'Your proof will grow here, one line for each good choice.',
 proofBy: r => `Proof (${r}).`, back: 'Back one step', restart: 'Start over', toFork: 'Back to the fork',
 dead: 'Dead end.', youChose: 'You chose:', added: 'Added to your proof: ',
 done: r => `You built a proof ${r}.`, built: 'you built this one', other: 'Build another proof', hide: 'Close',
 region: t => `Build another proof of ${t}`
};

function mount(box){
 const A = ADV[box.dataset.adv]; if(!A) return;
 const btn = document.querySelector(`[aria-controls="${box.id}"]`);
 const built = new Set();
 let path = [], deadAt = null, route = null;   // path: [{node, i}] of good choices taken

 box.setAttribute('role', 'region');
 box.setAttribute('aria-label', T.region(A.thm));
 box.innerHTML = `<div class="adv-scene"></div><div class="adv-proof"><h4>${T.yours}</h4><div class="adv-lines"></div></div><p class="adv-sr" aria-live="polite"></p>`;
 const scene = box.querySelector('.adv-scene'), lines = box.querySelector('.adv-lines'), live = box.querySelector('.adv-sr');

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
   h = `<p class="adv-step">${T.fork(path.length + 1)}</p>
    <div class="adv-dead"><p><span aria-hidden="true">✗ </span><b>${T.dead}</b> ${T.youChose} “${fmt(c.t)}”</p><p>${fmt(c.dead)}</p></div>
    <div class="adv-nav"><button class="n" data-act="fork">${T.toFork}</button></div>`;
  }else{
   const N = A.nodes[id];
   h = `<p class="adv-step">${T.fork(path.length + 1)}</p><h4 tabindex="-1" class="adv-q">${fmt(N.q)}</h4>
    <ol class="adv-choices">${N.ch.map((c, i) => `<li><button data-i="${i}"><span class="adv-k" aria-hidden="true">${'ABC'[i]}</span><span>${fmt(c.t)}${c.route && built.has(c.route) ? ` <span class="small">(${T.built})</span>` : ''}</span></button></li>`).join('')}</ol>
    ${path.length ? `<div class="adv-nav"><button data-act="back">${T.back}</button><button data-act="restart">${T.restart}</button></div>` : ''}`;
  }
  scene.innerHTML = h;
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
   else if(act === 'back'){ path.pop(); deadAt = null; if(!path.length) route = null; live.textContent = ''; }
   else if(act === 'restart'){ path = []; deadAt = null; route = null; live.textContent = ''; }
   else if(act === 'hide'){ toggle(false); return; }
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
