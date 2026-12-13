/* Modular Worlds · Proof Lab notebook recipes.
   One recipe per theorem of Chapters 0–10 that the flask bench does not already produce, plus the proofs told in Semester side quests (ref "Side quest").
   Each step: [statement, reason, [[wrong statement, Kevin's feedback], ...]].
   English only (i18n:no-es-pairs): editions translate it through i18n catalogs.
   kevin: [question, right answer, [[wrong answer, feedback], ...]]: one inspection question after the last step.
   dist: the Distillate (the proof in plain words). Wrong reasons are drawn from the other steps of the same proof. */
window.MW_NB=[
/* ---------- Chapter 0 ---------- */
{id:"n0h",chn:0,ref:"Theorem 0.1′",title:"The handshake rule",method:"Direct proof, by double counting",
 stmt:"In a finished molecule, the total number of hands is even, so the atoms with an odd number of hands come in an even number.",
 given:"A finished molecule: every hand of every atom holds exactly one bond",
 steps:[
  ["Each bond joins exactly two hands.","Definition of a finished molecule: a bond is one hand of one atom holding one hand of another",[["Each atom has an even number of hands.","Not true: H has 1 hand and N has 3. The proof must work with odd-handed atoms too."],["Each bond joins two atoms of the same kind.","Water’s bonds join O to H. Bonds can join different atoms."]]],
  ["Total hands = 2 × (number of bonds).","Count every hand once: every hand is in exactly one bond, and every bond has two hands",[["Total hands = number of bonds.","Each bond uses two hands, so this counts only half of them."],["Total hands = 2 × (number of atoms).","Atoms have 1, 2, 3 or 4 hands, not always 2."]]],
  ["So the total number of hands is even.","Definition of even: 2 times an integer",[["So the number of atoms is even.","Water has 3 atoms. The count is about hands, not atoms."],["So every atom has an even number of hands.","An even total can come from odd parts: 1 + 2 + 1 = 4."]]],
  ["Total = (hands of even-handed atoms) + (hands of odd-handed atoms). The first part is even, so the second part is even too.","Even + even = even and even + odd = odd (Theorem 0.1): if the second part were odd, the total would be odd",[["The second part is odd.","Then the total would be even + odd = odd, but the line before says it is even."],["Both parts are odd.","The first part is a sum of even numbers, so it is even (Theorem 0.1)."]]],
  ["A sum of odd numbers is even only when there is an even number of them. So the odd-handed atoms come in an even number.","Pair up the odd terms: each pair is odd + odd = even, and one odd term left over would make the sum odd (Theorem 0.1)",[["So there are exactly two odd-handed atoms.","Ammonia has four: N and three H. An even number, not exactly two."],["So there are no odd-handed atoms.","Water has two H atoms with one hand each."]]]],
 kevin:["One nitrogen and one hydrogen have 3 + 1 = 4 hands, an even total. Does the theorem say this molecule can be finished?","No. An even total is necessary but not enough: the theorem only rules out odd totals.",[["Yes: the total is even, so it can be finished.","That is the converse. The theorem says finished ⇒ even, not even ⇒ finished. N–H leaves N with two free hands and nothing to hold."]]],
 dist:"Every bond uses exactly two hands, so the hands always come in pairs. Atoms with an even number of hands add an even amount, so the odd-handed atoms must add up to an even amount too, and that only happens when there is an even number of them."},

{id:"n0s",chn:0,ref:"Theorem 0.2",title:"Even squares",method:"Proof by contradiction",
 stmt:"If n² is even, then n is even.",given:"n is an integer and n² is even",
 steps:[
  ["Suppose n² is even and n is odd.","Proof by contradiction: assume the conclusion is false",[["Suppose n² is even and n is even.","That is the conclusion itself. Assuming it proves nothing."],["Suppose n² is odd and n is odd.","The given fact is that n² is even. Keep the given, and deny only the conclusion."]]],
  ["Then n² = n × n is odd.","Odd × odd = odd (Theorem 0.1)",[["Then n² = n × n is even.","Odd × odd is odd: (2k + 1)(2k + 1) = 2(2k² + 2k) + 1."],["Then n² = 2n is even.","n² means n × n, not 2 × n."]]],
  ["So n² is both even and odd, which is impossible.","Every integer leaves exactly one remainder, 0 or 1, when divided by 2 (division algorithm)",[["So n is both even and odd.","The clash is about n², which is given as even and was just shown to be odd."],["So n² is not an integer.","n² is an integer. The clash is that it would be both even and odd."]]],
  ["So n is even.","The assumption that n is odd led to a contradiction",[["So n² is odd.","n² is even: that was given. It is the assumption “n is odd” that must go."],["So n = 2.","The proof shows that n is even, not which even number it is."]]]],
 kevin:["Which earlier result did the proof lean on?","Odd × odd = odd, from Chapter 0 (the recipe Odd × odd in this lab).",[["Even × anything = even.","That rule is about an even factor. Here both factors are the odd n."],["Nothing: the proof only uses definitions.","The second line needs odd × odd = odd."]]],
 dist:"If n were odd, then n times n would be odd too. But n² is even, and no number is both. So n must be even."},

{id:"n0d",chn:0,ref:"Theorem 0.3",title:"The diagonal",method:"Proof by contradiction",
 stmt:"There are no whole numbers p, q with (p/q)² = 2: √2 is not a fraction.",given:"The claim to refute: √2 = p/q",
 steps:[
  ["Suppose √2 = p/q with p, q whole numbers, in lowest terms (p and q not both even).","Proof by contradiction; every fraction can be reduced to lowest terms",[["Suppose √2 = p/q with p, q whole numbers.","Without “lowest terms”, finding p and q both even is no contradiction: 4/2 has both even (see Kevin’s casebook)."],["Suppose √2 is a whole number.","That only rules out whole numbers. The claim is about every fraction p/q."]]],
  ["Then p² = 2q².","Square both sides of √2 = p/q and multiply by q²",[["Then p = 2q.","Squaring gives p²/q² = 2, so p² = 2q², not p = 2q."],["Then p² = q² + 2.","p²/q² = 2 means p² = 2q²: multiply, do not add."]]],
  ["So p² is even, and so p is even: p = 2m for some integer m.","p² is 2 times an integer; then Theorem 0.2 (even squares)",[["So p is even, by Theorem 0.1.","Theorem 0.1 goes from n to n². Going back from p² to p is Theorem 0.2."],["So p = 2.","p even means p = 2m for some integer m, not p = 2."]]],
  ["Then 4m² = 2q², so q² = 2m², and q is even too.","Substitute p = 2m, divide by 2, then Theorem 0.2 again",[["Then q² = 4m², so q = 2m.","2q² = 4m² gives q² = 2m², not 4m²."],["Then q is odd, because p is even.","Nothing says p and q have opposite parity. Compute: q² = 2m²."]]],
  ["Both p and q are even, which contradicts lowest terms. So √2 is not a fraction.","The assumption led to a contradiction",[["Both are even, so divide by 2 and start again.","That would go on forever, which is the idea, but the clean proof stops here: lowest terms already forbids both even."],["So √2 = 2m/q.","That is just the assumption again. The point is the contradiction."]]]],
 kevin:["Where exactly did the proof use “lowest terms”?","In the last line: “both even” is a contradiction only because we assumed lowest terms.",[["In the second line, to square both sides.","Squaring works for any fraction. Lowest terms matters at the end."]]],
 dist:"If √2 were a fraction in lowest terms, squaring would force the top to be even, and then the bottom too. A fraction in lowest terms cannot have both even, so √2 is not a fraction."},

{id:"n0o",chn:0,ref:"Theorem 0.6",title:"The open doors",method:"Direct proof, by pairing",
 stmt:"A positive integer has an odd number of divisors if and only if it is a perfect square.",given:"n is a positive integer; we count its positive divisors",
 steps:[
  ["For each divisor d of n, n/d is also a divisor of n.","n = d · (n/d), so n/d is a whole number that divides n",[["For each divisor d of n, d + 1 is also a divisor.","3 divides 6, but 4 does not."],["For each divisor d of n, n − d is also a divisor.","2 divides 10, but 8 does not."]]],
  ["Pair d with n/d. The pairing is mutual: the partner of n/d is d again.","n/(n/d) = d",[["Pair d with 2d.","2d need not divide n: 3 divides 9, but 6 does not."],["Pair each divisor with the next larger divisor.","Then the partner of the partner is not d again, and the largest divisor has no partner."]]],
  ["A divisor is its own partner exactly when d = n/d, that is, when d² = n.","Multiply both sides of d = n/d by d",[["No divisor is ever its own partner.","For n = 9, the divisor 3 has partner 9/3 = 3."],["The divisor 1 is its own partner.","1 is paired with n, which is different from 1 unless n = 1."]]],
  ["If n is not a perfect square, every divisor has a different partner, so the divisors come in pairs and their number is even.","No divisor satisfies d² = n",[["If n is not a square, the number of divisors is odd.","Every divisor has a different partner, so they come two at a time: even."],["If n is not a square, it has exactly 2 divisors.","12 is not a square and has 6 divisors. Even, but not 2."]]],
  ["If n = s², then s is its own partner and every other divisor pairs off, so the number of divisors is odd.","d = s is the only positive solution of d² = n",[["If n = s², then s and −s are both their own partners.","We count positive divisors only, and −s is not one of them."],["If n = s², every divisor is its own partner.","Only s is. 16 has 1 and 16, 2 and 8, and 4 alone."]]]],
 kevin:["Why can only one divisor be its own partner?","d² = n has exactly one positive solution, d = √n.",[["Because squares have exactly three divisors.","16 has 1, 2, 4, 8 and 16: five divisors. The count is not fixed."]]],
 dist:"Divisors come in partners, d and n divided by d. The only divisor that can be its own partner is the square root, so the count is odd exactly when n is a perfect square."},

{id:"n0t",chn:0,ref:"Theorem 0.7",title:"Squares in trios",method:"Proof by cases",
 stmt:"The square of any integer leaves 0 or 1 when packed in trios, never 2. In particular, if 3 | n², then 3 | n.",given:"n is an integer",
 steps:[
  ["n = 3k, n = 3k + 1 or n = 3k + 2 for some integer k.","Division algorithm with b = 3: the remainder is 0, 1 or 2",[["n = 3k or n = 3k + 1.","That misses 2, 5, 8, …: remainder 2 is possible too."],["n = 3k + 1 or n = 3k − 1.","That misses the multiples of 3."]]],
  ["If n = 3k, then n² = 9k² = 3(3k²): leftover 0.","Algebra; 3k² is an integer",[["If n = 3k, then n² = 3k²: leftover 0.","(3k)² = 9k², not 3k². The leftover happens to agree, but the algebra is wrong."],["If n = 3k, then n² leaves 1.","9k² is 3 times 3k²: nothing is left over."]]],
  ["If n = 3k + 1, then n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1: leftover 1.","Expand (3k + 1)²",[["If n = 3k + 1, then n² = 9k² + 1.","(3k + 1)² also has the middle term 6k."],["If n = 3k + 1, then n² leaves 2.","9k² + 6k is a multiple of 3, so the leftover is the 1."]]],
  ["If n = 3k + 2, then n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1: leftover 1.","Expand (3k + 2)², and 4 = 3 + 1",[["If n = 3k + 2, then n² leaves 4.","4 is more than 3: one more trio fits, leaving 1."],["If n = 3k + 2, then n² leaves 2.","Expand: 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1."]]],
  ["So every square leaves 0 or 1, never 2. And if 3 | n², only the case n = 3k is possible, so 3 | n.","The three cases cover every integer",[["So if 3 | n, then 3 | n².","True, but that is the easy direction. The claim is that 3 | n² forces 3 | n."],["So every square is a multiple of 3.","4 = 2² leaves 1."]]]],
 kevin:["Why is it enough to check three cases?","Every integer leaves exactly one of the remainders 0, 1, 2 when divided by 3.",[["Because we checked n = 1, 2, 3 and it worked.","Three examples prove nothing. The cases 3k, 3k + 1 and 3k + 2 each cover infinitely many numbers."]]],
 dist:"Every number is full trios plus 0, 1 or 2 extra. Square each kind: full trios stay full, and one or two extra both leave exactly one extra. So no square leaves two, and a square that is a multiple of 3 came from a multiple of 3."},

/* ---------- Chapter 1 ---------- */
{id:"n1d",chn:1,ref:"Theorem 1.1",title:"The division algorithm",method:"Well-ordering, then uniqueness",
 stmt:"For any integer a and any integer b > 0, there are unique integers q and r with a = qb + r and 0 ≤ r < b.",given:"a is an integer and b > 0 is an integer",
 steps:[
  ["Let S be the set of numbers a − kb (k an integer) that are ≥ 0. S is not empty.","Take k = −|a|: then a − kb = a + |a|b ≥ a + |a| ≥ 0, because b ≥ 1",[["S is not empty because a ≥ 0.","a may be negative, like −7. We need a choice of k that works for every a."],["S is not empty because it contains b.","b is in S only if b = a − kb for some k, which need not happen."]]],
  ["S has a smallest member r = a − qb, and r ≥ 0.","Well-ordering principle: every nonempty set of nonnegative integers has a smallest member",[["S has a largest member.","S has no largest member: make k more and more negative. Well-ordering gives a smallest one."],["r = 0, since 0 is the smallest nonnegative integer.","0 need not be in S: for a = 7, b = 3, S = {1, 4, 7, …}."]]],
  ["If r ≥ b, then r − b = a − (q + 1)b is in S and smaller than r. So r < b.","That would contradict the choice of r as the smallest member of S",[["If r ≥ b, then r + b is in S and bigger.","Bigger members are no problem. A smaller member would be."],["r < b because r is a remainder.","That is what we are proving. Saying it is circular."]]],
  ["So a = qb + r with 0 ≤ r < b. This proves existence.","Rearrange r = a − qb",[["So a = qb + r with 0 < r < b.","r can be 0: for a = 6 and b = 3, r = 0."],["So a = qb + r with 0 ≤ r ≤ b.","The line before showed r < b, strictly."]]],
  ["If also a = q′b + r′ with 0 ≤ r′ < b, then r − r′ = (q′ − q)b, so b | r − r′, and |r − r′| < b.","Subtract the two equations; both remainders lie in 0, …, b − 1",[["If also a = q′b + r′, then r = r′ because both are remainders.","That is the claim. Show it: subtract the two equations."],["Then r − r′ = b.","|r − r′| is less than b, so it cannot be b."]]],
  ["The only multiple of b strictly between −b and b is 0. So r = r′, then qb = q′b, so q = q′. This proves uniqueness.","b ≠ 0, so b can be cancelled",[["So r = r′, but q and q′ can differ.","qb + r = q′b + r gives qb = q′b, and b ≠ 0, so q = q′."],["So r − r′ = 1.","1 is not a multiple of b unless b = 1, and then r = r′ = 0 anyway."]]]],
 kevin:["Where does the proof use b > 0?","To make S nonempty, to make r − b smaller than r, and to cancel b at the end.",[["Nowhere: it works for b = 0 too.","With b = 0 there is no r with 0 ≤ r < 0. The theorem needs b > 0."]]],
 dist:"Take crates of size b away from a until what is left is as small as possible without going negative. If it were b or more, one more crate would fit. Two different leftovers would differ by less than a crate, yet by a whole number of crates, so they are equal."},

{id:"n1b",chn:1,ref:"Theorem 1.2",title:"What the Book contains",method:"Two directions",
 stmt:"A number W is in the Book of Water if and only if W = 4m + 1 for some integer m ≥ 2.",given:"Water weighs 2h + 5: two hydrogens of even weight h ≥ 2 and one oxygen of weight 5",
 steps:[
  ["If W is in the Book, then W = 2h + 5 with h = 2k for some integer k ≥ 1.","Water is H₂O, and hydrogen weights are even and at least 2",[["W = h + 5 with h even.","Water has two hydrogens: 2h + 5."],["W = 2h + 5 with h = 2k + 1.","Hydrogen weights are even."]]],
  ["Then W = 4k + 5 = 4(k + 1) + 1, with m = k + 1 ≥ 2.","Algebra: 4k + 5 = 4k + 4 + 1",[["Then W = 4k + 5: four times something plus 5, not plus 1.","4k + 5 = 4(k + 1) + 1: move one 4 into the crates."],["Then W = 4(k + 1) + 1 with m = k + 1 ≥ 1.","k ≥ 1 gives m ≥ 2, the sharper bound the theorem states."]]],
  ["Conversely, let W = 4m + 1 with m ≥ 2, and take h = 2(m − 1).","Solve 2h + 5 = 4m + 1 for h",[["Conversely, take h = 2m.","Then 2h + 5 = 4m + 5, not 4m + 1."],["Conversely, every odd W is in the Book.","7 = 4 · 1 + 3 is odd, and 2h + 5 = 7 gives h = 1, which is not even."]]],
  ["h = 2(m − 1) is even, h ≥ 2 because m ≥ 2, and 2h + 5 = 4m − 4 + 5 = 4m + 1 = W. So W is in the Book.","Check the recipe",[["h is even, so we are done.","We must also check that h ≥ 2 and that it really gives W."],["h = 2(m − 1) ≥ 0, which is fine.","h = 0 would be a weightless hydrogen. m ≥ 2 gives h ≥ 2."]]]],
 kevin:["Why does the Book start at 9 and not at 5?","Because h ≥ 2: the lightest water weighs 2 · 2 + 5 = 9, so m ≥ 2.",[["Because 5 is prime.","Primality has nothing to do with it: h = 0 is not allowed."]]],
 dist:"Two hydrogens of even weight add a multiple of 4, and the oxygen adds 5, which is 4 plus 1. Going back, any number that is one more than a multiple of 4, from 9 on, splits into an oxygen and two equal even hydrogens."},

{id:"n1v",chn:1,ref:"Theorem 1.3",title:"Vault card V1",method:"Direct proof",
 stmt:"The product of two Book weights is a Book weight.",given:"Two weights in the Book of Water",
 steps:[
  ["Let the weights be 4m + 1 and 4n + 1 with m, n ≥ 2.","Theorem 1.2",[["Let both weights be 4m + 1.","The same letter twice only covers a weight times itself, like 9 × 9."],["Let the weights be 4m and 4n.","Book weights are one more than a multiple of 4."]]],
  ["(4m + 1)(4n + 1) = 16mn + 4m + 4n + 1 = 4(4mn + m + n) + 1.","Expand the product (distributive law)",[["(4m + 1)(4n + 1) = 16mn + 1.","The cross terms 4m and 4n are missing."],["(4m + 1)(4n + 1) = 4mn + 1.","Expand fully: 16mn + 4m + 4n + 1."]]],
  ["4mn + m + n ≥ 16 + 2 + 2 ≥ 2.","m, n ≥ 2",[["4mn + m + n is an integer, and that is enough.","Theorem 1.2 also needs it to be at least 2."],["4mn + m + n ≥ 2 because it is positive.","Positive only means ≥ 1. Use m, n ≥ 2."]]],
  ["So the product is in the Book.","Theorem 1.2 with 4mn + m + n in place of m",[["So the product is a multiple of 4.","It is one more than a multiple of 4."],["So the product is a Book prime.","9 × 13 = 117 is in the Book, but it is a product of two Book weights."]]]],
 kevin:["This looks like Odd × odd from Chapter 0. What changed?","Crates of 4 instead of pairs, and a check that the result is at least 9.",[["Nothing: a product of odd numbers is odd, so it is in the Book.","Odd is not enough: 3 is odd but not in the Book. The Book needs leftover 1 in crates of 4."]]],
 dist:"Each weight is a stack of fours plus one. When you multiply, every part that touches a four is still made of fours, and only the two ones meet, giving one. So the product is a stack of fours plus one, and big enough to be in the Book."},

/* ---------- Chapter 2 ---------- */
{id:"n2c",chn:2,ref:"Theorem 2.1",title:"Common multiples",method:"Division algorithm and minimality",
 stmt:"Every common multiple of a and b is a multiple of lcm(a, b).",given:"a, b are positive integers; L = lcm(a, b) is their least positive common multiple",
 steps:[
  ["Let M be any common multiple of a and b.","Set-up",[["Let M = L.","Then there is nothing to prove. M must be any common multiple."],["Let M = ab.","ab is one common multiple. The claim is about every one."]]],
  ["Divide: M = qL + r with 0 ≤ r < L.","Division algorithm (Theorem 1.1)",[["Divide: L = qM + r.","We want to fit copies of L into M, so divide M by L."],["M = qL, because L divides every common multiple.","That is the claim itself: circular."]]],
  ["a and b both divide M and qL, so both divide r = M − qL.","A common divisor of two numbers divides their difference (crates add up)",[["a and b divide r because r < L.","Being small says nothing about divisibility."],["Only a divides r.","The same argument works for b."]]],
  ["So r is a common multiple of a and b with 0 ≤ r < L. If r > 0, it would be a positive common multiple smaller than L.","L is the least positive common multiple (definition of lcm)",[["So r = L.","r < L, strictly."],["So r is negative.","The division algorithm gives r ≥ 0."]]],
  ["So r = 0, and M = qL: L divides M.","Definition of divides",[["So M = L.","M = qL, and q can be anything: M = 3L is fine."],["So L divides r but maybe not M.","With r = 0, M = qL is a multiple of L."]]]],
 kevin:["Why use L and not some other common multiple?","Because L is the smallest positive one: that is what makes a smaller positive leftover impossible.",[["Because L = ab.","lcm(4, 6) = 12, not 24."]]],
 dist:"Fit as many copies of the least common multiple into M as you can. The leftover is again a common multiple, but smaller than the least one, so it must be nothing."},

{id:"n2m",chn:2,ref:"Theorem 2.2",title:"Once met, always met",method:"Direct proof",
 stmt:"If x is in two Books with steps d and e, then the shared weights from x on are exactly x, x + L, x + 2L, …, where L = lcm(d, e).",given:"x is in the Book with step d and in the Book with step e",
 steps:[
  ["Let y ≥ x. Then y is in the d-Book exactly when d | y − x.","x is in the d-Book and y is past it, so from x on the d-Book is x, x + d, x + 2d, …",[["y is in the d-Book exactly when d | y.","The Book does not start at 0. Measure from x, a weight already in it."],["y is in the d-Book exactly when y − x = d.","y − x can be any multiple of d: d, 2d, 3d, …"]]],
  ["Likewise, y is in the e-Book exactly when e | y − x.","The same reason, for the e-Book",[["y is in the e-Book exactly when d | y − x.","The e-Book moves in steps of e."],["y is in the e-Book exactly when e | y.","Measure from x, as before."]]],
  ["So y is in both Books exactly when y − x is a common multiple of d and e.","Definition of common multiple",[["…exactly when y − x = de.","de is one common multiple; there are others, and smaller ones."],["…exactly when y − x = d + e.","Common multiples, not sums."]]],
  ["That happens exactly when L | y − x, that is, when y is x, x + L, x + 2L, …","Theorem 2.1 for one direction; d | L and e | L for the other",[["…exactly when y − x = L.","Every multiple of L works: 2L, 3L, …"],["…exactly when de | y − x.","For d = 4 and e = 6, 12 | y − x is enough. 24 is not needed."]]]],
 kevin:["The last line is an “exactly when”. Which direction does Theorem 2.1 give, and where does the other come from?","Theorem 2.1: a common multiple is a multiple of L. The other way: a multiple of L is a multiple of d and of e, because d | L and e | L.",[["Theorem 2.1 gives both directions.","It only says every common multiple is a multiple of L. The converse is crates of crates."]]],
 dist:"From a shared weight, each Book moves in its own steps, so a later weight is shared exactly when the distance is a whole number of steps of both Books. Those distances are exactly the multiples of the least common multiple."},

{id:"n2n",chn:2,ref:"Theorem 2.3",title:"A test for never",method:"Direct proof, then contrapositive",
 stmt:"If the Books with starts s, t and steps d, e share a weight, then gcd(d, e) divides s − t.",given:"The Books s, s + d, s + 2d, … and t, t + e, t + 2e, … share a weight",
 steps:[
  ["s + id = t + je for some integers i, j.","Every weight of the first Book is s + id, every weight of the second is t + je",[["s + id = t + id.","Different Books may take different numbers of steps: use two letters."],["s = t.","Sharing a weight does not mean sharing a start."]]],
  ["So s − t = je − id.","Rearrange",[["So s − t = (j − i)(e − d).","Rearrange carefully: s − t = je − id."],["So s − t = id − je.","Check the sign: s − t = je − id."]]],
  ["Let g = gcd(d, e). Then g | d and g | e.","Definition of gcd",[["Then g | s and g | t.","g is built from the steps d and e, not from the starts."],["Then g = de.","gcd(4, 6) = 2, not 24."]]],
  ["So g divides je − id = s − t.","Mixing crates (Theorem 0.5)",[["So g = s − t.","g divides s − t; it need not equal it. Divides is not equals."],["So s − t divides g.","Backwards: g divides s − t."]]],
  ["Contrapositive: if gcd(d, e) does not divide s − t, the Books never meet.","“P implies Q” is equivalent to “not Q implies not P”",[["Converse: if gcd(d, e) divides s − t, the Books meet.","That is the converse. It is true (Theorem 7.3), but this proof does not show it."],["If gcd(d, e) divides s − t, the Books never meet.","Backwards. The test detects “never” when g does not divide."]]]],
 kevin:["Why do the Books 4n + 1 and 4n + 3 never meet?","gcd(4, 4) = 4 does not divide 1 − 3 = −2.",[["Because 1 and 3 are both odd.","Odd starts can meet: 4n + 1 and 6n + 3 share 9."]]],
 dist:"If two Books share a weight, the difference of their starts is made of steps of the two Books. Anything that divides both steps divides that difference. So if the gcd of the steps does not divide the difference of the starts, the Books can never meet."},

/* ---------- Chapter 3 ---------- */
{id:"n3f",chn:3,ref:"Lemma 3.1",title:"The forge lemma, both halves",method:"Same divisors, same greatest divisor",
 stmt:"If a = qb + r, then gcd(a, b) = gcd(b, r).",given:"a, b, q, r are integers with a = qb + r",
 steps:[
  ["Let d be any common divisor of a and b.","Set-up: compare the common divisors of the two pairs",[["Let d = gcd(a, b).","Start with any common divisor; then the greatest ones will match."],["Let d be any divisor of a.","d must divide b too."]]],
  ["Then d divides a − qb = r.","Mixing crates: d | a and d | b give d | a · 1 + b · (−q)",[["Then d divides a + b = r.","r = a − qb."],["Then r divides d.","Backwards: d divides r."]]],
  ["Conversely, let d be any common divisor of b and r. Then d divides qb + r = a.","Mixing crates again (the forge lemma recipe on the bench)",[["Conversely, every divisor of r divides a.","d must divide b too: 3 divides r = 3, but not a = 7 = 2 · 2 + 3."],["Conversely, d divides a because d ≤ a.","Size says nothing about divisibility."]]],
  ["So the pairs (a, b) and (b, r) have exactly the same common divisors.","The two lines before",[["So a = r.","Same divisors, not same numbers."],["So gcd(a, b) divides gcd(b, r), but maybe not the other way.","Both directions were shown."]]],
  ["The same common divisors have the same greatest one: gcd(a, b) = gcd(b, r).","Definition of gcd",[["So gcd(a, b) = r.","gcd(b, r) need not be r."],["So gcd(a, b) = gcd(a, r).","Not what we showed, and false: 10 = 2 · 3 + 4, gcd(10, 3) = 1, but gcd(10, 4) = 2."]]]],
 kevin:["Does the proof need 0 ≤ r < b?","No. It works for any integers with a = qb + r. Euclid uses the small remainder only to make the numbers shrink.",[["Yes, otherwise r is not a remainder.","The divisibility steps never use the size of r."]]],
 dist:"Anything that divides a and b also divides what is left after taking copies of b away from a, and anything that divides b and the leftover divides a again. So both pairs have the same common divisors, and so the same greatest one."},

{id:"n3b",chn:3,ref:"Theorem 3.2",title:"Bézout’s identity",method:"Well-ordering",
 stmt:"For integers a, b not both 0, gcd(a, b) is the smallest positive number of the form ax + by. In particular, ax + by = gcd(a, b) for some integers x, y.",given:"a, b are integers, not both 0",
 steps:[
  ["Let S be the set of positive numbers of the form ax + by. S is not empty.","a · a + b · b = a² + b² > 0, because a, b are not both 0",[["S is not empty because it contains gcd(a, b).","That is what we are proving: circular."],["S is not empty because it contains 1.","1 = ax + by only when gcd(a, b) = 1."]]],
  ["Let s = ax₀ + by₀ be the smallest member of S.","Well-ordering principle",[["Let s be the largest member of S.","S has no largest member: multiply x and y by 10."],["Let s = a + b.","a + b is in S if it is positive, but it need not be the smallest."]]],
  ["Divide: a = qs + r with 0 ≤ r < s. Then r = a − q(ax₀ + by₀) = a(1 − qx₀) + b(−qy₀).","Division algorithm, then substitute s = ax₀ + by₀",[["Divide: s = qa + r.","We want to test whether s divides a, so divide a by s."],["r = a − qs, which is not of the form ax + by.","Substitute s = ax₀ + by₀: r = a(1 − qx₀) + b(−qy₀) is of that form."]]],
  ["r has the form ax + by and r < s, so r is not positive: r = 0, and s | a. Likewise s | b.","s is the smallest positive number of that form",[["r < s, so r is negative.","The division algorithm gives r ≥ 0."],["So s = a.","s divides a; it need not equal a."]]],
  ["s is a common divisor of a and b, so s ≤ gcd(a, b).","gcd(a, b) is the greatest common divisor",[["s is a common divisor, so s = gcd(a, b).","A common divisor need not be the greatest. The next line finishes the job."],["So s ≥ gcd(a, b).","Being a common divisor gives the other inequality."]]],
  ["gcd(a, b) divides a and b, so it divides ax₀ + by₀ = s, so gcd(a, b) ≤ s. Hence s = gcd(a, b).","Mixing crates; a positive multiple of g is at least g",[["gcd(a, b) ≤ s because the gcd is the smallest.","The gcd is the greatest common divisor. Use mixing crates: it divides s."],["So gcd(a, b) = 1.","Only when a and b are coprime."]]]],
 kevin:["Where was “a and b not both 0” used?","In the first line, to know that S is not empty.",[["In the division step, to divide by s.","s > 0 because it is in S. The hypothesis was needed earlier, to get S nonempty."]]],
 dist:"Take the smallest positive mix of a and b. Dividing a by it leaves another mix that is even smaller, so nothing is left: it divides a, and b too. Every common divisor divides any mix, so this smallest mix is the greatest common divisor."},

{id:"n3l",chn:3,ref:"Corollary 3.3",title:"The smiths’ legend",method:"Two directions",
 stmt:"A bead of weight t can be balanced with weights a and b if and only if gcd(a, b) | t.",given:"Weights a and b, as many as needed, on either pan",
 steps:[
  ["A bead of weight t can be balanced exactly when t = ax + by for some integers x, y.","Weights on the bead’s pan count as negative, weights on the other pan as positive",[["…exactly when t = ax + by with x, y ≥ 0.","Weights can go on either pan, so x and y may be negative."],["…exactly when a | t or b | t.","3 · 5 − 2 · 7 = 1 balances 1 with weights 5 and 7, and neither divides 1."]]],
  ["If t = ax + by, then g = gcd(a, b) divides t.","Mixing crates (g | a and g | b)",[["If t = ax + by, then t = g.","Many numbers are mixes. They are all multiples of g, not equal to it."],["If t = ax + by, then t divides g.","Backwards."]]],
  ["Conversely, Bézout gives g = ax₀ + by₀.","Theorem 3.2",[["Conversely, g = a + b.","gcd(5, 7) = 1, not 12."],["Conversely, g = ab.","The gcd divides a, so it is at most a."]]],
  ["If t = gk, then t = a(kx₀) + b(ky₀): the bead balances.","Multiply the recipe for g by k",[["If t = gk, then t = a(x₀ + k) + b(y₀ + k).","Multiply, do not add: t = a(kx₀) + b(ky₀)."],["If t = gk, then t = a(kx₀) + by₀.","Both terms must be multiplied by k."]]]],
 kevin:["With weights 5 and 7, how do you balance 4?","Multiply 1 = 3 · 5 − 2 · 7 by 4: 4 = 12 · 5 − 8 · 7.",[["4 = 5 − 1, so use one 5 and take away a 1.","There is no weight 1. Build 1 first from 5 and 7."]]],
 dist:"Every balance is a mix of the two weights, and any common divisor of the weights divides every mix. Going back, Bézout gives a mix equal to the gcd, and taking that recipe enough times balances any multiple of the gcd."},

/* ---------- Chapter 4 ---------- */
{id:"n4s",chn:4,ref:"Theorem 4.2",title:"Every solution",method:"Two directions, with Euclid’s lemma",
 stmt:"Let d = gcd(a, b) and suppose (x₀, y₀) solves ax + by = c. Then the solutions are exactly x = x₀ + (b/d)t, y = y₀ − (a/d)t, t any integer.",given:"ax₀ + by₀ = c, d = gcd(a, b), a and b not 0",
 steps:[
  ["For every integer t, x = x₀ + (b/d)t, y = y₀ − (a/d)t is a solution.","a(b/d)t − b(a/d)t = (ab/d)t − (ab/d)t = 0, so the total is still c",[["For every t, x = x₀ + bt, y = y₀ + at is a solution.","Then the total changes by 2abt. The changes must cancel, so y goes down."],["For every t, x = x₀ + t, y = y₀ − t is a solution.","Then the total changes by (a − b)t, which is not 0 unless a = b."]]],
  ["Conversely, let (x, y) be any solution. Subtracting, a(x − x₀) = b(y₀ − y).","ax + by = c = ax₀ + by₀",[["Subtracting, a(x − x₀) = b(y − y₀).","Move the b terms carefully: b(y₀ − y)."],["Then x = x₀ and y = y₀.","There are many solutions. The point is to describe them all."]]],
  ["Divide by d: (a/d)(x − x₀) = (b/d)(y₀ − y), where a/d and b/d are integers with gcd 1.","d = gcd(a, b); dividing a and b by their gcd leaves coprime numbers",[["Divide by ab.","We want integers on both sides, so divide by the gcd."],["a/d and b/d still share the factor d.","Dividing by the gcd removes every common factor: gcd(a/d, b/d) = 1."]]],
  ["b/d divides (a/d)(x − x₀) and gcd(b/d, a/d) = 1, so b/d divides x − x₀: x − x₀ = (b/d)t for some integer t.","Euclid’s lemma (Lemma 4.1)",[["b/d divides x − x₀ just because it divides the product.","Without gcd 1 this fails: 6 divides 4 · 3, but not 4. Euclid’s lemma needs coprime numbers."],["a/d divides x − x₀.","Look at which number divides the product: b/d does."]]],
  ["Substitute: (a/d)(b/d)t = (b/d)(y₀ − y), so y₀ − y = (a/d)t, that is, y = y₀ − (a/d)t.","Cancel b/d, which is not 0",[["So y = y₀ + (a/d)t.","Sign: y₀ − y = (a/d)t gives y = y₀ − (a/d)t."],["So y = y₀ − at.","Cancel b/d from both sides: (a/d)t remains."]]]],
 kevin:["Why divide by d before using Euclid’s lemma?","Euclid’s lemma needs coprime numbers, and a/d and b/d are coprime while a and b may not be.",[["To make the numbers smaller.","Size is not the point. Without coprimality, Euclid’s lemma does not apply."]]],
 dist:"Any two solutions differ by a change that keeps the total the same. Cancel the common factor, and the coprime parts force the change in x to be a whole number of steps of b over d, which fixes the change in y too."},

{id:"n4m",chn:4,ref:"Theorem 4.3",title:"The mirror",method:"Standard solutions",
 stmt:"For coprime coins a, b and N = ab − a − b: for every integer t, exactly one of t and N − t is payable.",given:"gcd(a, b) = 1; a toll t is payable when t = ax + by with x, y ≥ 0",
 steps:[
  ["Among the solutions of ax + by = t, exactly one has 0 ≤ x ≤ b − 1. Call it the standard solution.","Solutions exist by Bézout, and by Theorem 4.2 with d = 1 the x-values are x₀ + bt: exactly one in each run of b consecutive integers",[["Exactly one solution has x ≥ 0.","Infinitely many have x ≥ 0: x₀ + bt for large t."],["Every solution has 0 ≤ x ≤ b − 1.","x moves in steps of b, so only one value lands in 0, …, b − 1."]]],
  ["t is payable exactly when its standard solution has y ≥ 0.","Every other solution has x < 0, or x ≥ b with a smaller y",[["t is payable exactly when some solution has x ≥ 0.","We also need y ≥ 0. Among solutions with x ≥ 0, the standard one has the largest y."],["t is payable exactly when t ≥ 0.","With coins 5 and 7, the toll 1 is not payable."]]],
  ["If (x, y) is the standard solution for t, then N − t = a(b − 1 − x) + b(−1 − y).","N − t = ab − a − b − ax − by; regroup",[["N − t = a(b − x) + b(a − y).","Expand: ab − ax + ab − by = 2ab − t, not N − t."],["N − t = a(−x) + b(−y).","That is −t. N adds ab − a − b = a(b − 1) + b(−1)."]]],
  ["0 ≤ b − 1 − x ≤ b − 1, so this is the standard solution for N − t.","0 ≤ x ≤ b − 1",[["b − 1 − x could be negative.","x ≤ b − 1 gives b − 1 − x ≥ 0."],["It is a solution, but maybe not the standard one.","Its x-value lies in 0, …, b − 1, and only the standard solution does."]]],
  ["So N − t is payable exactly when −1 − y ≥ 0, that is, when y < 0: exactly when t is not payable.","Payability test for N − t and for t (second line)",[["N − t is payable exactly when y ≥ 0.","Its y-value is −1 − y, and −1 − y ≥ 0 means y ≤ −1."],["Both can be payable when y = −1/2.","y is an integer: either y ≥ 0 or y ≤ −1."]]]],
 kevin:["Where was gcd(a, b) = 1 used?","In the first line: solutions exist, and x moves in steps of b, so exactly one x lands in 0, …, b − 1.",[["Nowhere.","With coins 4 and 6, odd tolls have no solutions at all."]]],
 dist:"Every toll has one standard way to write it with only a few a-coins. The mirror toll N − t has the mirrored standard way, and its number of b-coins is minus one minus the original number. Exactly one of these two counts is not negative, so exactly one toll in each mirror pair is payable."},

{id:"n4t",chn:4,ref:"Corollary 4.4",title:"Sylvester’s toll theorem",method:"Use the mirror",
 stmt:"For coprime coins a, b, the largest unpayable toll is N = ab − a − b, and exactly (a − 1)(b − 1)/2 tolls are unpayable.",given:"gcd(a, b) = 1 and the mirror (Theorem 4.3)",
 steps:[
  ["Negative tolls are never payable.","ax + by ≥ 0 whenever x, y ≥ 0",[["0 is not payable.","0 = a · 0 + b · 0: pay nothing."],["Negative tolls are payable with negative coins.","Paying means x, y ≥ 0."]]],
  ["If t > N, then N − t < 0 is unpayable, so t is payable.","The mirror (Theorem 4.3)",[["If t > N, then t is unpayable.","The mirror says the opposite: its partner is negative, so unpayable, so t is payable."],["If t > N, then t is payable because it is big.","Size alone proves nothing; the mirror does."]]],
  ["N is unpayable, because its mirror N − N = 0 is payable.","The mirror (Theorem 4.3)",[["N is payable, since N = ab − a − b.","−a − b means negative coins. The mirror decides: 0 is payable, so N is not."],["N + 1 is the largest unpayable toll.","Every toll above N is payable."]]],
  ["So every unpayable toll lies in 0, 1, …, N, and N is the largest.","The three lines before",[["So every number up to N is unpayable.","0 is payable, and so is a. The unpayable tolls are scattered."],["So there are N unpayable tolls.","Only half of 0, …, N are unpayable, as the next line shows."]]],
  ["The mirror pairs t with N − t inside 0, …, N. Each pair has one payable and one unpayable toll, and no toll is its own mirror.","Theorem 4.3; N is odd for coprime a, b, so t = N − t is impossible",[["Some toll might be its own mirror.","That needs N = 2t, but N = ab − a − b is always odd when a and b are coprime."],["Each pair has two unpayable tolls.","The mirror says exactly one of each pair is payable."]]],
  ["So exactly (N + 1)/2 = (a − 1)(b − 1)/2 tolls are unpayable.","N + 1 numbers, half of them; and ab − a − b + 1 = (a − 1)(b − 1)",[["So exactly N/2 are unpayable.","There are N + 1 numbers from 0 to N."],["So exactly (a − 1)(b − 1) are unpayable.","That is how many numbers there are from 0 to N; half of them are unpayable."]]]],
 kevin:["Check the count for coins 5 and 7.","N = 23, and (4 · 6)/2 = 12 tolls are unpayable.",[["N = 23, so 23 tolls are unpayable.","Only half of the 24 numbers 0, …, 23 are unpayable: 12."]]],
 dist:"Above N every toll is payable, because its mirror is negative, and N itself is not, because its mirror is zero. The mirror splits the numbers from 0 to N into pairs with exactly one unpayable toll each, so half of them are unpayable."},

/* ---------- Chapter 5 ---------- */
{id:"n5p",chn:5,ref:"Lemma 5.1",title:"Every number has a prime divisor",method:"Smallest counterexample",
 stmt:"Every integer n > 1 is divisible by some prime.",given:"n > 1 is an integer",
 steps:[
  ["Let D be the set of divisors of n that are bigger than 1. D is not empty.","n > 1 divides itself",[["D is not empty because it contains 2.","2 divides n only when n is even."],["D is not empty because it contains 1.","D only holds divisors bigger than 1."]]],
  ["Let q be the smallest member of D.","Well-ordering principle",[["Let q be the largest member of D.","The largest is n itself, which may be composite."],["Let q = 2.","2 need not divide n."]]],
  ["If q were composite, then q = ab with 1 < a < q.","Definition of composite",[["If q were composite, then q = 1 · q.","Every number is 1 · q. Composite means a factorization with both parts bigger than 1."],["If q were composite, q would be even.","9 is composite and odd."]]],
  ["Then a | q and q | n, so a | n: a is in D and smaller than q. That is impossible, so q is prime.","Crates of crates (Theorem 0.4); q is the smallest member of D",[["Then a | n because a < n.","Smaller does not mean divides. Use a | q and q | n."],["Then q is prime because q < n.","Being smaller than n is not the reason; being the smallest in D is."]]]],
 kevin:["Why pick the smallest divisor bigger than 1?","Any factor of it would be an even smaller divisor bigger than 1, so it can have none.",[["Because small numbers are usually prime.","“Usually” is not a proof. Being the smallest forbids a smaller factor."]]],
 dist:"Look at the smallest divisor of n bigger than 1. If it could be broken into smaller factors, those factors would divide n too and be even smaller. So it cannot be broken: it is prime."},

{id:"n5e",chn:5,ref:"Theorem 5.2",title:"The peaks never run out",method:"Construction",
 stmt:"There are infinitely many primes.",given:"Any finite list of primes p₁, …, pₖ",
 steps:[
  ["Let N = p₁p₂⋯pₖ + 1.","Construction",[["Let N = p₁p₂⋯pₖ, which must be prime.","N = p₁⋯pₖ is divisible by every pᵢ, so it is not prime. The + 1 is what helps."],["Let N = p₁ + p₂ + ⋯ + pₖ + 1.","A sum does not help: we need every pᵢ to divide the big part."]]],
  ["N > 1, so some prime q divides N.","Lemma 5.1",[["N is prime.","Not always: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509."],["N has no prime divisors.","Every integer bigger than 1 has one (Lemma 5.1)."]]],
  ["If q were some pᵢ, it would divide N and p₁⋯pₖ, so it would divide their difference, 1.","A common divisor of two numbers divides their difference",[["If q were some pᵢ, then q = N.","q divides N; it need not equal it."],["q cannot be on the list because q is bigger than every pᵢ.","Nothing says q is bigger. Show it is none of them."]]],
  ["No prime divides 1, so q is a prime that is not on the list. No finite list holds every prime.","Primes are bigger than 1",[["So N is a new prime.","N need not be prime. Its prime divisor q is new."],["So there are exactly k + 1 primes.","Start again from any longer list: no list is complete."]]]],
 kevin:["2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. Does that break the proof?","No. The proof never says N is prime, only that its prime divisors (here 59 and 509) are not on the list.",[["Yes: N should be prime.","That is a common misreading. The new prime is a divisor of N."]]],
 dist:"Multiply every prime on a list and add one. That number has a prime divisor, but every listed prime leaves remainder one, so the divisor is new. No list can hold all the primes."},

{id:"n5s",chn:5,ref:"Proposition 5.3",title:"Why the sieve can stop early",method:"Direct proof",
 stmt:"A composite number n has a prime divisor p ≤ √n.",given:"n is composite",
 steps:[
  ["Write n = ab with 1 < a ≤ b.","n is composite; call the smaller factor a",[["Write n = ab with 1 < a < b.","a = b is possible: 49 = 7 · 7."],["Write n = a².","Most composites are not squares."]]],
  ["Then a² ≤ ab = n, so a ≤ √n.","Multiply a ≤ b by a > 0, then take square roots",[["Then a ≤ n/2, so a ≤ √n.","n/2 is bigger than √n for n > 4. Use a² ≤ ab."],["Then b ≤ √n.","b is the larger factor: b ≥ √n."]]],
  ["a > 1 has a prime divisor p, and p ≤ a ≤ √n.","Lemma 5.1; a positive divisor is at most the number",[["a itself is prime.","a may be composite: 16 = 4 · 4. Take a prime divisor of a."],["p ≤ √n because p is prime.","Primes can be large. The reason is p ≤ a ≤ √n."]]],
  ["p | a and a | n, so p | n.","Crates of crates (Theorem 0.4)",[["p | n because p ≤ n.","Size says nothing about dividing."],["n | p.","Backwards: p divides n."]]]],
 kevin:["Why does a sieve up to 120 only need the primes 2, 3, 5 and 7?","√120 < 11, so every composite up to 120 has a prime divisor of at most 7.",[["Because 120 = 2 · 3 · 4 · 5.","The reason is √120 < 11, not a factorization of 120."]]],
 dist:"If a number splits into two factors, the smaller one is at most its square root. A prime divisor of that smaller factor is even smaller, and it divides the original number too."},

{id:"n5l",chn:5,ref:"Lemma 5.4",title:"Euclid’s lemma for primes",method:"Cases, with Euclid’s lemma",
 stmt:"If a prime p divides ab, then p | a or p | b. More generally, if p divides a product of several numbers, it divides one of them.",given:"p is prime and p | ab",
 steps:[
  ["Suppose p ∤ a.","To prove “p | a or p | b”, show that if the first fails, the second holds",[["Suppose p | a.","Then there is nothing left to prove. The interesting case is p ∤ a."],["Suppose p ∤ ab.","The hypothesis is p | ab."]]],
  ["Then gcd(p, a) = 1.","The positive divisors of p are only 1 and p, and p ∤ a",[["Then gcd(p, a) = p.","That would mean p | a, which we assumed is false."],["Then gcd(p, a) = a.","That would mean a | p, true only for a = ±1 or ±p."]]],
  ["So p | b.","Euclid’s lemma (Lemma 4.1): p | ab and gcd(p, a) = 1",[["So p = b.","Divides, not equals."],["So p | a after all.","We assumed p ∤ a. Euclid’s lemma lands on b."]]],
  ["For several factors, use induction: p | a₁(a₂⋯aᵣ) gives p | a₁ or p | a₂⋯aᵣ, and the second product has one factor fewer.","Induction on the number of factors",[["For several factors, p divides all of them.","One is enough: 2 divides 3 · 4 · 5, but not 3."],["For several factors, it fails.","It holds: group the product as a₁ times the rest."]]]],
 kevin:["Why does the statement need p to be prime?","The second line uses that p has no divisors but 1 and p. For 6: 6 divides 4 · 9 = 36, but divides neither 4 nor 9.",[["It does not: it works for every number.","See Kevin’s casebook: 6 divides 4 · 9 = 36, but neither 4 nor 9."]]],
 dist:"If a prime does not divide a, it shares no factor with a, because its only factors are 1 and itself. Then Euclid’s lemma pushes the prime onto b."},

{id:"n5f",chn:5,ref:"Theorem 5.5",title:"Fundamental Theorem of Arithmetic",method:"Strong induction, then smallest counterexample",
 stmt:"Every integer n > 1 is a product of primes, and this product is unique apart from the order of the factors.",given:"n > 1 is an integer",
 steps:[
  ["Existence, by strong induction: if n is prime, it is a product of one prime.","A single prime counts as a product of one prime",[["If n is prime, n = 1 · n is not a product of primes.","A single prime counts as a product of one prime. 1 is not a prime and never appears."],["Every n is prime.","Composites exist: 6 = 2 · 3."]]],
  ["Otherwise n = ab with 1 < a, b < n. Then a and b are products of primes, so n is too.","Strong induction hypothesis: every number from 2 to n − 1 is a product of primes",[["Otherwise n = ab with 1 < a, b < n, and a and b are prime.","They need not be: 24 = 4 · 6. Use the induction hypothesis."],["Otherwise n = 1 · n, a product of primes by induction.","n is not smaller than n. The factors must be strictly smaller."]]],
  ["Uniqueness: suppose some number has two different prime factorizations, and let n be the smallest such number: n = p₁⋯pᵣ = q₁⋯qₛ.","Well-ordering: take the smallest counterexample",[["Suppose 12 has two factorizations.","We must rule out every number, not test one."],["Let n = p₁⋯pᵣ = q₁⋯qₛ with every pᵢ = qᵢ.","That assumes what we want to prove."]]],
  ["p₁ divides q₁⋯qₛ, so p₁ | qⱼ for some j, and so p₁ = qⱼ.","Lemma 5.4; a prime’s only divisor bigger than 1 is itself",[["p₁ divides q₁⋯qₛ, so p₁ = q₁.","Lemma 5.4 says p₁ divides some qⱼ, not necessarily the first."],["p₁ < qⱼ.","They are equal: qⱼ is prime and p₁ > 1 divides it."]]],
  ["Cancel p₁ = qⱼ: n/p₁ is smaller than n and still has two different factorizations. That contradicts the choice of n.","Removing the same prime from two different lists leaves two different lists",[["Cancel p₁: now n/p₁ is prime.","It need not be prime. The point is that it is smaller and has two factorizations."],["Cancel p₁ = qⱼ: so the two factorizations were equal.","Not yet: we get a smaller counterexample, which is impossible."]]]],
 kevin:["In the Hilbert Market, 693 = 9 · 77 = 21 · 33. Which line of this proof fails there?","The line that uses Lemma 5.4: in the Market, 9 divides 21 · 33 but divides neither 21 nor 33.",[["The existence part.","Existence works in the Market too. Uniqueness breaks, because Lemma 5.4 fails."]]],
 dist:"Break a number into smaller factors until only primes remain. For uniqueness, take the smallest number with two factorizations: a prime on one side must divide, and so equal, a prime on the other side, and cancelling it gives a smaller such number, which is impossible."},

{id:"n5d",chn:5,ref:"Corollary 5.6",title:"Divisors from primes",method:"Uniqueness, then counting",
 stmt:"If n = p₁^e₁ ⋯ pₖ^eₖ, the positive divisors of n are the numbers p₁^f₁ ⋯ pₖ^fₖ with 0 ≤ fᵢ ≤ eᵢ. So n has τ(n) = (e₁ + 1)⋯(eₖ + 1) divisors.",given:"n = p₁^e₁ ⋯ pₖ^eₖ, different primes pᵢ",
 steps:[
  ["If d | n, write n = dm with m a positive integer.","Definition of divides",[["If d | n, then d is one of the primes pᵢ.","6 divides 12 = 2² · 3, and 6 is not prime."],["If d | n, write d = nm.","Backwards: n = dm."]]],
  ["Putting the factorizations of d and m together gives a factorization of n.","Multiply the two prime products",[["The factorization of d is the factorization of n.","d is only part of n; m supplies the rest."],["So d and m use the same primes.","Not needed, and false: 12 = 4 · 3."]]],
  ["So d uses only the primes p₁, …, pₖ, each pᵢ at most eᵢ times: d = p₁^f₁ ⋯ pₖ^fₖ with 0 ≤ fᵢ ≤ eᵢ.","Uniqueness of factorization (Theorem 5.5)",[["So d may use a prime that n does not.","Then n would have two factorizations, one with that prime and one without: impossible by uniqueness."],["So fᵢ = eᵢ for every i.","fᵢ can be anything from 0 to eᵢ: 2 divides 12 with exponent 1 < 2."]]],
  ["Conversely, every such product divides n: n = d · p₁^(e₁−f₁) ⋯ pₖ^(eₖ−fₖ).","All the exponents eᵢ − fᵢ are ≥ 0",[["Conversely, any product of the pᵢ divides n.","Exponents must stay at most eᵢ: 2³ does not divide 12."],["Conversely, d divides n only if d is prime.","1, 4 and 6 divide 12."]]],
  ["Each fᵢ has eᵢ + 1 choices, so τ(n) = (e₁ + 1)⋯(eₖ + 1).","Counting principle; different exponent lists give different numbers (uniqueness)",[["Each fᵢ has eᵢ choices, so τ(n) = e₁⋯eₖ.","fᵢ = 0 is a choice too: 0, 1, …, eᵢ."],["τ(n) = e₁ + ⋯ + eₖ + 1.","Choices multiply: 12 = 2² · 3 has 3 · 2 = 6 divisors."]]]],
 kevin:["Why can two different exponent lists never give the same divisor?","Uniqueness of factorization (Theorem 5.5).",[["Because primes are odd.","2 is prime. The reason is uniqueness."]]],
 dist:"A divisor and its partner multiply to n, so by uniqueness the divisor is built from n’s own primes, never using more of each than n has. Each exponent can be chosen on its own, so the numbers of choices multiply."},

{id:"n5h",chn:5,ref:"Side quest",title:"The Hundred Doors return",method:"Count divisors with Corollary 5.6",
 stmt:"τ(n) is odd exactly when n is a perfect square. So in the Hall of a Hundred Doors, door n ends open exactly when n is a square.",given:"n = p₁^e₁ ⋯ pₖ^eₖ (Theorem 5.5); door n starts closed and is toggled once for each divisor of n",
 steps:[
  ["τ(n) = (e₁ + 1)(e₂ + 1)⋯(eₖ + 1).","Divisors from primes (Corollary 5.6)",[["τ(n) = e₁ + e₂ + ⋯ + eₖ.","That counts prime factors with repeats: 12 = 2² · 3 gives 3, but 12 has 6 divisors."],["τ(n) = e₁e₂⋯eₖ.","Each exponent of a divisor can also be 0, so there are e + 1 choices, not e."]]],
  ["τ(n) is odd ⇔ every factor eᵢ + 1 is odd.","A product is odd exactly when every factor is odd (Theorem 0.1)",[["τ(n) is odd ⇔ some factor eᵢ + 1 is odd.","One even factor makes the whole product even."],["τ(n) is odd ⇔ the number of primes k is odd.","The number of primes does not matter: 4 = 2² has 3 divisors."]]],
  ["⇔ every exponent eᵢ is even.","e + 1 is odd exactly when e is even (neighbours, Chapter 0)",[["⇔ every exponent eᵢ is odd.","Then every eᵢ + 1 would be even."],["⇔ every exponent eᵢ is 2.","Other even exponents work too: 16 = 2⁴ has 5 divisors."]]],
  ["⇔ n = (p₁^(e₁/2) ⋯ pₖ^(eₖ/2))² is a perfect square.","Squaring doubles every exponent, and factorizations are unique (Theorem 5.5)",[["⇔ n is prime.","A prime has exactly 2 divisors, an even number."],["⇔ n is even.","9 is odd and a square: τ(9) = 3."]]],
  ["Door n is toggled τ(n) times, so it ends open ⇔ τ(n) is odd ⇔ n is a square.","An odd number of toggles changes a door; an even number brings it back",[["Door n is toggled n times.","Visitor d touches door n only when d divides n."],["Door n ends open ⇔ τ(n) is even.","An even number of toggles brings it back to closed."]]]],
 kevin:["Which of the hundred doors end open?","The ten squares 1, 4, 9, …, 100.",[["The primes.","A prime door is toggled twice, by 1 and by itself, and ends closed."],["The odd doors.","Door 3 is toggled twice and ends closed, while door 4 ends open."]]],
 dist:"Each prime gives e + 1 choices of exponent; the count is odd only when every exponent is even, which is exactly what a square looks like, so only square doors are toggled an odd number of times."},

{id:"n5k",chn:5,ref:"Theorem 5.7",title:"Euclid’s perfect numbers",method:"Direct computation",
 stmt:"If q = 2ᵏ⁺¹ − 1 is prime, then n = 2ᵏq is perfect.",given:"k ≥ 1 and q = 2ᵏ⁺¹ − 1 is prime (so q is odd)",
 steps:[
  ["The divisors of n = 2ᵏq are 2ⁱ and 2ⁱq for 0 ≤ i ≤ k.","Corollary 5.6, since n = 2ᵏ · q¹ with q an odd prime",[["The divisors of n are 2ⁱ for 0 ≤ i ≤ k.","q and its multiples 2ⁱq divide n too."],["The divisors of n are 1, 2, q and n.","28 = 4 · 7 also has the divisors 4 and 14."]]],
  ["Their sum is (1 + 2 + ⋯ + 2ᵏ)(1 + q).","Expand: every 2ⁱ meets 1 and q exactly once",[["Their sum is (1 + 2 + ⋯ + 2ᵏ) + q.","The divisors 2ⁱq add up to q(1 + ⋯ + 2ᵏ), not q."],["Their sum is 2ᵏ(1 + q).","All the powers 1, 2, …, 2ᵏ appear, not just 2ᵏ."]]],
  ["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹ − 1 = q, and 1 + q = 2ᵏ⁺¹.","Geometric sum: if S = 1 + 2 + ⋯ + 2ᵏ, then 2S − S = 2ᵏ⁺¹ − 1",[["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹.","Off by one: 1 + 2 + 4 = 7 = 2³ − 1."],["1 + 2 + ⋯ + 2ᵏ = k(k + 1)/2.","That is 1 + 2 + 3 + ⋯ + k, not the powers of 2."]]],
  ["So the divisors add up to q · 2ᵏ⁺¹ = 2 · 2ᵏq = 2n, and without n itself they add up to n.","Definition of perfect: the divisors other than n add up to n",[["So the divisors, n included, add up to n.","With n included, the sum is 2n."],["So n is prime.","n = 2ᵏq is even and bigger than 2, so it is composite."]]]],
 kevin:["Where did the proof use that q is prime?","In the first line: if q were composite, n would have more divisors (Corollary 5.6).",[["Nowhere.","Try k = 3: q = 15 is not prime, and 8 · 15 = 120 is not perfect."]]],
 dist:"When q is prime, the divisors of 2ᵏq are the powers of 2 and those powers times q. Adding them gives (2ᵏ⁺¹ − 1) times 2ᵏ⁺¹, which is twice n. Take away n, and n is left."},

/* ---------- Chapter 6 ---------- */
{id:"n6c",chn:6,ref:"Theorem 6.1",title:"Same mark, same class",method:"Two directions",
 stmt:"a ≡ b (mod m) exactly when a and b leave the same remainder when divided by m. So the integers split into exactly m classes.",given:"m > 0; a ≡ b (mod m) means m | a − b",
 steps:[
  ["Write a = qm + r and b = q′m + r′ with 0 ≤ r, r′ < m.","Division algorithm (Theorem 1.1)",[["Write a = qm and b = q′m.","Not every number is a multiple of m. The remainders are the point."],["Write a = qm + r and b = qm + r.","The same letters would force a = b."]]],
  ["Then a − b = (q − q′)m + (r − r′).","Subtract",[["Then a − b = (q − q′)m.","The remainders only disappear when they are equal."],["Then a − b = (q + q′)m + (r + r′).","Subtract, do not add."]]],
  ["If r = r′, then a − b = (q − q′)m, so m | a − b: a ≡ b.","Definition of congruence",[["If r = r′, then a = b.","7 and 12 both leave 2 mod 5, but 7 ≠ 12."],["If r = r′, then m | a + b.","The difference, not the sum."]]],
  ["Conversely, if m | a − b, then m | r − r′, and |r − r′| < m, so r = r′.","r − r′ = (a − b) − (q − q′)m, and the only multiple of m strictly between −m and m is 0",[["Conversely, if m | a − b, then r − r′ = m.","|r − r′| < m, so it cannot be m."],["Conversely, if m | a − b, then a = b.","Congruent does not mean equal."]]],
  ["So ≡ means “same remainder”, which behaves like equality. Every integer has exactly one remainder, so there are exactly m classes.","Equality of remainders is reflexive, symmetric and transitive; remainders are unique (Theorem 1.1)",[["So there are m − 1 classes.","The remainders are 0, 1, …, m − 1: m of them."],["So there are infinitely many classes.","Infinitely many numbers, but only m remainders."]]]],
 kevin:["Where is the uniqueness of the remainder used?","In the last line: each integer lies in exactly one class.",[["In the line “if r = r′, then m | a − b”.","That line only needs remainders to exist."]]],
 dist:"Two numbers on the same mark of the m-clock differ by whole laps, and two numbers that differ by whole laps leave the same remainder. So congruence is just “same remainder”, and there is exactly one remainder for each mark."},

{id:"n6p",chn:6,ref:"Theorem 6.2",title:"Clocks subtract and power",method:"Regrouping, then induction",
 stmt:"If a ≡ b and c ≡ d (mod m), then a − c ≡ b − d, and aᵏ ≡ bᵏ (mod m) for every k ≥ 1.",given:"m | a − b and m | c − d",
 steps:[
  ["(a − c) − (b − d) = (a − b) − (c − d), a difference of two multiples of m, so a − c ≡ b − d.","Regroup; a difference of multiples of m is a multiple of m",[["(a − c) − (b − d) = (a − b) + (c − d).","Sign: −c + d = −(c − d)."],["Differences cannot be done on a clock.","Subtraction works like addition: m divides the regrouped difference."]]],
  ["Powers: for k = 1, a¹ ≡ b¹ is the given a ≡ b.","Base case of induction",[["For k = 0, a⁰ ≡ b⁰ is the given a ≡ b.","For k = 0 it says 1 ≡ 1. The given a ≡ b is the case k = 1."],["For k = 2, a² ≡ b² because it worked for 2 ≡ 7 (mod 5).","An example is not a base case. k = 1 is exactly the hypothesis."]]],
  ["Suppose aᵏ⁻¹ ≡ bᵏ⁻¹. Multiply by a ≡ b: aᵏ = aᵏ⁻¹ · a ≡ bᵏ⁻¹ · b = bᵏ.","Induction step: the clock rule for products with c = aᵏ⁻¹ and d = bᵏ⁻¹ (bench recipe Clocks multiply)",[["Suppose aᵏ ≡ bᵏ. Then aᵏ ≡ bᵏ.","That is circular: assume the case k − 1, then prove the case k."],["aᵏ ≡ bᵏ because a ≡ b means a = b.","Congruent is not equal: 2 ≡ 7 (mod 5)."]]],
  ["So aᵏ ≡ bᵏ (mod m) for every k ≥ 1.","Induction",[["So aᵏ ≡ aˡ whenever k ≡ l (mod m).","False: 2² = 4 but 2⁷ = 128 ≡ 3 (mod 5). Exponents live on a different clock (Chapter 8)."],["So kᵃ ≡ kᵇ.","The rule moves the base, never the exponent."]]]],
 kevin:["2 ≡ 7 (mod 5). Is 2² ≡ 2⁷ (mod 5)?","No: 4 versus 128 ≡ 3. The rules change bases, never exponents.",[["Yes, by the clock rules.","The clock rules replace a base by a congruent base. They say nothing about exponents."]]],
 dist:"Subtraction is regrouping, just like addition. For powers, climb one step at a time: if the powers agree on the clock, multiplying both by numbers that agree keeps them agreeing."},

{id:"n6n",chn:6,ref:"Corollary 6.3",title:"Casting out nines and elevens",method:"Clock rules",
 stmt:"If n has digits dₖ … d₁d₀, then n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9) and n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).",given:"n = dₖ … d₁d₀ in base 10",
 steps:[
  ["n = d₀ + d₁ · 10 + d₂ · 10² + ⋯ + dₖ · 10ᵏ.","Place value",[["n = d₀ + d₁ + ⋯ + dₖ.","That is the digit sum, the thing we want to compare with n."],["n = d₀ · d₁ ⋯ dₖ.","Place value adds digits times powers of 10."]]],
  ["10 ≡ 1 (mod 9), so 10ⁱ ≡ 1ⁱ = 1 (mod 9).","9 | 10 − 1; the clock rule for powers",[["10 ≡ 0 (mod 9).","10 − 0 = 10 is not a multiple of 9; 10 − 1 = 9 is."],["10ⁱ ≡ i (mod 9).","Powers of 1 are 1: 100 = 99 + 1."]]],
  ["So n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9).","Clock rules for sums and products",[["So n = d₀ + d₁ + ⋯ + dₖ.","Congruent mod 9, not equal: 47 and 4 + 7 = 11 differ by 36."],["So 9 divides n.","Only when the digit sum is a multiple of 9."]]],
  ["10 ≡ −1 (mod 11), so 10ⁱ ≡ (−1)ⁱ, and n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).","11 | 10 − (−1); clock rules",[["10 ≡ 1 (mod 11), so n ≡ the digit sum.","10 − 1 = 9 is not a multiple of 11. Use 10 ≡ −1."],["10ⁱ ≡ −1 for every i.","(−1)ⁱ alternates: 100 = 99 + 1 ≡ +1."]]]],
 kevin:["Can casting out nines catch a swap of two digits?","No: a swap does not change the digit sum, so mod 9 it is invisible.",[["Yes: the number changes, so its remainder changes.","The digit sum, and with it the remainder mod 9, stays the same."]]],
 dist:"Ten is one more than nine, so every power of ten is one more than a multiple of nine, and each digit counts as itself. Ten is one less than eleven, so the powers of ten alternate between plus one and minus one."},

{id:"n6q",chn:6,ref:"Proposition 6.4",title:"Squares on the clock",method:"Cases, then neighbours",
 stmt:"Every square is ≡ 0 or 1 (mod 4). Every odd square is ≡ 1 (mod 8).",given:"n is an integer",
 steps:[
  ["n ≡ 0, 1, 2 or 3 (mod 4).","Theorem 6.1: there are four classes mod 4",[["n ≡ 1 or 3 (mod 4).","Even numbers are ≡ 0 or 2."],["n ≡ 0 or 1 (mod 4).","That is the claim for squares, not for all integers."]]],
  ["Their squares are 0, 1, 4 ≡ 0 and 9 ≡ 1: every square is ≡ 0 or 1 (mod 4).","Clock rules: n ≡ r gives n² ≡ r²",[["Their squares are 0, 1, 4, 9, so a square can be ≡ 2 or 3.","Land them on the clock: 4 ≡ 0 and 9 ≡ 1."],["2² ≡ 2 (mod 4).","4 ≡ 0 (mod 4)."]]],
  ["For odd n = 2k + 1, n² = 4k² + 4k + 1 = 4k(k + 1) + 1.","Expand",[["n² = 4k² + 1.","The middle term 4k is missing."],["n² = 2k² + 1.","(2k)² = 4k²."]]],
  ["k(k + 1) is even, so 8 | 4k(k + 1), and n² ≡ 1 (mod 8).","One of two neighbours is even (Chapter 0); even × anything = even",[["k(k + 1) is odd.","One of k and k + 1 is even, so the product is even."],["4k(k + 1) is a multiple of 8 because 4 · 2 = 8.","Only because k(k + 1) is even. Say why it is."]]]],
 kevin:["Why is no number ≡ 3 (mod 4) a sum of two squares?","Squares are ≡ 0 or 1, so two of them add up to 0, 1 or 2.",[["Because 3 is prime.","7 ≡ 3 too. It is about squares landing only on 0 and 1."]]],
 dist:"Check the four marks of the 4-clock: their squares land only on 0 and 1. An odd square is four times a product of two neighbours, plus one, and two neighbours always include an even number, so it is one more than a multiple of eight."},

{id:"n6i",chn:6,ref:"Theorem 6.5",title:"Who can be undone",method:"Two directions, then uniqueness",
 stmt:"a has an inverse modulo m if and only if gcd(a, m) = 1. The inverse is unique on the clock.",given:"An inverse of a mod m is an x with ax ≡ 1 (mod m)",
 steps:[
  ["If gcd(a, m) = 1, Bézout gives ax + my = 1 for some integers x, y.","Theorem 3.2",[["If gcd(a, m) = 1, then a · 1 ≡ 1.","a · 1 = a, which is ≡ 1 only when a ≡ 1."],["If gcd(a, m) = 1, then ax = 1 for some integer x.","Only a = ±1 has an integer inverse. We need ax ≡ 1, not ax = 1."]]],
  ["Then ax − 1 = −my is a multiple of m, so ax ≡ 1 (mod m).","Definition of congruence",[["Then ax = 1.","ax = 1 − my, which is ≡ 1 mod m, not equal to 1."],["Then my ≡ 1.","my is a multiple of m, so my ≡ 0."]]],
  ["Conversely, if ax ≡ 1, then ax − 1 = mk for some integer k.","Definition of congruence",[["Conversely, if ax ≡ 1, then a = 1/x.","There are no fractions on the clock. Write ax − 1 = mk."],["Conversely, if ax ≡ 1, then m | a.","ax ≡ 1 says m | ax − 1."]]],
  ["Any common divisor of a and m divides ax − mk = 1, so gcd(a, m) = 1.","Mixing crates",[["Any common divisor of a and m divides ax, so it is 1.","It divides ax and mk, so it divides their difference, 1."],["So gcd(a, m) = x.","The gcd divides 1, so it is 1."]]],
  ["Uniqueness: if ax ≡ 1 and ax′ ≡ 1, then x′ ≡ (xa)x′ = x(ax′) ≡ x.","Multiply by x, regroup, clock rules",[["If ax ≡ ax′, cancel a.","Cancelling is what we are building. Multiply by the inverse x instead."],["Then x = x′ as integers.","Only on the clock: 3 and 10 are both inverses of 5 mod 7."]]]],
 kevin:["Why does 2 have no inverse on the 4-clock?","gcd(2, 4) = 2: 2x is always even, so 2x − 1 is odd and never a multiple of 4.",[["Because 2 is prime.","2 is prime. The problem is gcd(2, 4) = 2."]]],
 dist:"A number can be undone on the m-clock exactly when some multiple of it is one more than a number of full laps, and that is exactly a Bézout mix equal to 1. Two undo numbers agree on the clock, because each equals itself times a times the other."},

{id:"n6x",chn:6,ref:"Corollary 6.6",title:"Cancelling, repaired",method:"Use inverses",
 stmt:"(a) If gcd(c, m) = 1 and ac ≡ bc (mod m), then a ≡ b (mod m). (b) If p is prime, every a ≢ 0 (mod p) has an inverse mod p.",given:"Theorem 6.5 and the clock rules",
 steps:[
  ["(a) gcd(c, m) = 1, so c has an inverse c⁻¹ with cc⁻¹ ≡ 1 (mod m).","Theorem 6.5",[["(a) gcd(c, m) = 1, so c ≡ 1.","Coprime does not mean ≡ 1: gcd(3, 7) = 1 and 3 ≢ 1."],["(a) Divide ac ≡ bc by c.","Division is exactly what can fail on a clock. Use an inverse."]]],
  ["Multiply ac ≡ bc by c⁻¹: a ≡ a(cc⁻¹) = (ac)c⁻¹ ≡ (bc)c⁻¹ = b(cc⁻¹) ≡ b.","Clock rules (Theorem 6.2) and regrouping",[["Then a = b.","a ≡ b on the clock, not a = b."],["Then ac⁻¹ ≡ bc⁻¹.","Multiply ac and bc by c⁻¹, so that the c’s cancel."]]],
  ["(b) If p is prime and p ∤ a, then gcd(a, p) = 1.","The positive divisors of p are only 1 and p",[["(b) If p is prime, gcd(a, p) = 1 for every a.","Not for a = p or a = 2p."],["(b) gcd(a, p) = a.","Only if a | p."]]],
  ["So a has an inverse mod p.","Theorem 6.5",[["So a ≡ 1 (mod p).","a has an inverse; it need not be 1."],["So a is prime.","a can be anything not divisible by p."]]]],
 kevin:["2 · 1 ≡ 2 · 3 (mod 4). Why can we not cancel the 2?","gcd(2, 4) = 2, so 2 has no inverse on the 4-clock, and indeed 1 ≢ 3.",[["We can: 1 ≡ 3 (mod 4).","4 does not divide 3 − 1 = 2."]]],
 dist:"When c shares nothing with m, it can be undone on the m-clock, so multiplying by its undo number cancels it. On a prime clock every nonzero mark shares nothing with p, so every one can be undone."},

{id:"n6g",chn:6,ref:"Theorem 6.7",title:"The gate theorem",method:"Translate to Chapter 4",
 stmt:"Let g = gcd(a, m). Then ax ≡ b (mod m) has a solution if and only if g | b, and then it has exactly g solutions on the m-clock.",given:"a, b and m > 0 are integers",
 steps:[
  ["ax ≡ b (mod m) has a solution exactly when ax − my = b for some integers x, y.","Definition of congruence: m | ax − b",[["…exactly when ax = b.","On a clock ax only has to land on b: ax − b is a multiple of m."],["…exactly when a | b.","3x ≡ 4 (mod 7) has a solution, though 3 does not divide 4."]]],
  ["That equation is solvable exactly when g | b.","The smiths’ legend (Corollary 3.3) with weights a and −m",[["…exactly when gcd(a, b) = 1.","The test is about gcd(a, m) and b."],["…exactly when m | b.","3x ≡ 4 (mod 7) is solvable, and 7 does not divide 4."]]],
  ["If x₀ is one solution, every solution is x = x₀ + t · m/g for an integer t.","Every solution (Theorem 4.2), with coefficients a and −m",[["Every solution is x = x₀ + tm.","The steps are m/g, smaller than m when g > 1: 2x ≡ 0 (mod 4) has x = 0 and x = 2."],["The solution is unique.","With g > 1 there are g of them on the clock."]]],
  ["x₀ + t · m/g and x₀ + t′ · m/g are the same mark exactly when m | (t − t′) · m/g, that is, when g | t − t′.","Divide both m and (t − t′) · m/g by m/g",[["…exactly when t = t′.","t = 0 and t = g give the same mark: they differ by m."],["…exactly when m | t − t′.","Dividing by m/g leaves g | t − t′."]]],
  ["So t = 0, 1, …, g − 1 give all the different marks: exactly g solutions.","Each t lands on the same mark as its remainder mod g",[["So there are exactly m/g solutions.","The marks repeat every g values of t: g solutions."],["So there is exactly one solution.","Only when g = 1."]]]],
 kevin:["How many solutions does 6x ≡ 4 (mod 10) have, and which are they?","gcd(6, 10) = 2 divides 4: two solutions, x ≡ 4 and x ≡ 9.",[["None, since 6 has no inverse mod 10.","No inverse means no cancelling, but the gate is g | b, and 2 | 4."]]],
 dist:"Solving on the clock is solving a Diophantine equation, so the same gcd test opens the gate. The solutions step by m over g, and after g steps they come back to the same mark, so there are exactly g of them."},

{id:"n6b",chn:6,ref:"Theorem 6.8",title:"ISBN-10 catches every typo and swap",method:"Euclid’s lemma for the prime 11",
 stmt:"If one digit of a valid ISBN-10 is changed, or two different digits are swapped, the result is not valid.",given:"Valid means the weighted sum (weights 1 to 10) is ≡ 0 (mod 11); digits are 0–9 or X = 10",
 steps:[
  ["A typo changes d to d′ ≠ d at a place with weight w, and changes the sum by w(d′ − d).","Only one term of the weighted sum changes",[["A typo changes the sum by d′ − d.","The digit is multiplied by its weight: w(d′ − d)."],["A typo changes the sum by w + d′ − d.","Weights multiply: w · d becomes w · d′."]]],
  ["1 ≤ w ≤ 10 and 1 ≤ |d′ − d| ≤ 10, so 11 divides neither.","Weights run from 1 to 10; digits from 0 to 10",[["11 might divide d′ − d.","Digits run from 0 to 10, so the difference is between −10 and 10 and not 0."],["w might be 11.","Weights run from 1 to 10."]]],
  ["11 is prime, so 11 ∤ w(d′ − d): the sum is no longer ≡ 0.","Euclid’s lemma for primes (Lemma 5.4)",[["11 ∤ w(d′ − d) because the product is less than 11.","The product can be as big as 100. Use Lemma 5.4."],["11 might divide the product even if it divides neither factor.","Not for a prime: Lemma 5.4."]]],
  ["A swap of digits d ≠ e at places with weights w ≠ v changes the sum by (we + vd) − (wd + ve) = (w − v)(e − d).","Factor",[["A swap changes the sum by (w + v)(e − d).","Factor carefully: we − wd + vd − ve = (w − v)(e − d)."],["A swap never changes the sum.","Casting out nines misses swaps; weights make them visible."]]],
  ["Both factors are between −10 and 10 and not 0, so 11 ∤ (w − v)(e − d): the sum moves off 0.","Lemma 5.4 again",[["w − v could be 11.","Weights 1 to 10 differ by at most 9."],["e − d could be 0.","The swapped digits are different."]]]],
 kevin:["Why does the ISBN use 11, at the price of an extra symbol X?","11 is prime, so a product of two nonzero numbers smaller than 11 is never a multiple of 11. X stands for the check value 10.",[["Because 11 has two digits.","Primality is what matters: on the 10-clock, 2 · 5 ≡ 0."]]],
 dist:"A typo or a swap changes the weighted sum by a product of two numbers, each nonzero and smaller than 11. Since 11 is prime, such a product is never a multiple of 11, so the sum can no longer land on 0."},

{id:"n6u",chn:6,ref:"Theorem 6.9",title:"What the barcode misses",method:"Units on the 10-clock",
 stmt:"The UPC catches every single-digit typo. It catches a swap of two neighbouring digits d and e unless d − e = ±5.",given:"UPC weights alternate 3, 1, 3, 1, …; valid means the weighted sum is ≡ 0 (mod 10)",
 steps:[
  ["A typo changes the sum by w(d′ − d), with w = 1 or 3.","Only one term changes, and the weights are 1 and 3",[["A typo changes the sum by 10(d′ − d).","The weights are 1 and 3."],["A typo changes the sum by d′ + d.","Change = new − old = w(d′ − d)."]]],
  ["gcd(w, 10) = 1, so w(d′ − d) ≡ 0 forces d′ ≡ d (mod 10).","Cancelling, repaired (Corollary 6.6)",[["w(d′ − d) ≡ 0 forces d′ ≡ d for any weight w.","With w = 2: 2 · 5 ≡ 0. Cancelling needs gcd(w, 10) = 1."],["3 is prime, so we can cancel it.","The reason is gcd(3, 10) = 1, not that 3 is prime."]]],
  ["Two different digits from 0 to 9 are never congruent mod 10, so every typo is caught.","Two digits differ by at most 9",[["Two digits might differ by 10.","Digits run from 0 to 9."],["Every typo changes the sum by 10.","It changes it by w(d′ − d), which is never a multiple of 10."]]],
  ["A swap of neighbours changes the sum by (3 − 1)(e − d) = 2(e − d), or by −2(e − d).","The same factoring as for the ISBN, with weights 3 and 1",[["A swap changes the sum by 4(e − d).","The factor is (3 − 1), not (3 + 1)."],["A swap changes the sum by 3(e − d).","Factor: (w − v)(e − d) with w − v = ±2."]]],
  ["10 | 2(e − d) exactly when 5 | e − d. For different digits, that means e − d = ±5.","Divide by 2; digits differ by at most 9",[["10 | 2(e − d) exactly when 10 | e − d.","The 2 supplies one factor of 10, so 5 | e − d is enough."],["So no swap is ever missed.","Swap 0 and 5: the change is ±10 ≡ 0."]]]],
 kevin:["Give a neighbour swap that the barcode misses.","27 becomes 72: the digits differ by 5.",[["12 becomes 21.","The change is ±2, which is not ≡ 0 mod 10: caught."]]],
 dist:"A typo multiplies the change by 1 or 3, which share nothing with 10, so the change never vanishes. A neighbour swap multiplies the change by 2, which shares a factor with 10, so digits that differ by 5 slip through."},

/* ---------- Chapter 7 ---------- */
{id:"n6l",chn:6,ref:"Side quest",title:"Luhn catches every typo",method:"Check a finite list",
 stmt:"In Luhn’s check, changing one digit always changes the total mod 10, so every single typo is caught.",given:"A number whose Luhn total is ≡ 0 (mod 10), and one digit d mistyped as d′ ≠ d. Undoubled places add d; doubled places add D(d) = 2d, minus 9 when 2d ≥ 10",
 steps:[
  ["Only the mistyped place changes the total: new total − old total = f(d′) − f(d), where f(d) is d or D(d) for that place.","Every other digit and its place stay the same",[["Every place changes, because the doubling pattern shifts.","Which places are doubled depends on their position from the right, and one typo moves no positions."],["The total changes by d′ − d at every place.","At a doubled place it changes by D(d′) − D(d), not d′ − d."]]],
  ["At an undoubled place, the change is d′ − d: between −9 and 9, and not 0.","Two different digits from 0 to 9 differ by 1 to 9",[["The change can be 10.","Digits run from 0 to 9, so they differ by at most 9."],["The change is always even.","3 and 4 differ by 1."]]],
  ["D sends 0, 1, …, 9 to 0, 2, 4, 6, 8, 1, 3, 5, 7, 9: ten different digits.","Check the ten cases: 2d for d ≤ 4 and 2d − 9 for d ≥ 5",[["D sends 5 to 10.","A doubled digit of 10 or more adds its two digits: 10 → 1."],["D sends two digits to the same value, like doubling on the 10-clock.","Plain doubling sends 0 and 5 both to 0 (2 is not a unit mod 10), but the subtract-9 rule fixes it: D(5) = 1."]]],
  ["So at a doubled place, D(d′) ≠ D(d), and the change D(d′) − D(d) is between −9 and 9, and not 0.","D gives each digit a different digit (the line before)",[["At a doubled place, some typos slip through.","D hits each digit exactly once, so a different digit always gives a different value."],["At a doubled place the change is 2(d′ − d), a multiple of 10 when d′ − d = 5.","That is plain doubling; with the subtract-9 rule, D(5) − D(0) = 1."]]],
  ["In both cases the total moves by 1 to 9 up or down, so it is no longer ≡ 0 (mod 10): the typo is caught.","No number from 1 to 9 is a multiple of 10",[["The total can move by 10 and land on 0 again.","The change is at most 9 in size."],["Only typos at undoubled places are caught.","The two lines before cover both kinds of place."]]]],
 kevin:["Does Luhn’s check catch every swap of two neighbouring digits?","No: 09 ↔ 90 slips through, since 0 + D(9) = 9 = 9 + D(0). Every other neighbour swap is caught.",[["Yes, every swap.","Swapping 0 and 9 keeps the total: 0 + D(9) = 9 + D(0) = 9."],["No swap is ever caught.","1 + D(2) = 5 becomes 2 + D(1) = 4 after the swap."]]],
 dist:"A typo changes only one term; an undoubled digit moves it by 1 to 9, and doubling-and-adding gives ten different values, so a doubled digit moves it by 1 to 9 too: never a multiple of 10."},

{id:"n7c",chn:7,ref:"Theorem 7.2",title:"Chinese Remainder Theorem",method:"Build it with Bézout",
 stmt:"If gcd(m, n) = 1, then for every a and b the system x ≡ a (mod m), x ≡ b (mod n) has a solution, and any two solutions are congruent mod mn.",given:"gcd(m, n) = 1",
 steps:[
  ["Bézout gives mu + nv = 1 for some integers u, v.","Theorem 3.2, since gcd(m, n) = 1",[["mu + nv = mn.","Bézout makes the gcd, which is 1."],["m + n = 1.","Bézout needs coefficients: 3 · 3 − 2 · 4 = 1."]]],
  ["nv = 1 − mu is ≡ 1 (mod m) and ≡ 0 (mod n). And mu is ≡ 0 (mod m) and ≡ 1 (mod n).","Read mu + nv = 1 on each clock",[["nv ≡ 0 (mod m).","nv = 1 − mu, which is 1 more than a multiple of m."],["mu ≡ 1 (mod m).","mu is a multiple of m, so mu ≡ 0 (mod m)."]]],
  ["x = a · nv + b · mu is ≡ a · 1 + b · 0 = a (mod m) and ≡ a · 0 + b · 1 = b (mod n).","Clock rules (Theorem 6.2)",[["x = a + b works.","Mod m that gives a + b, not a."],["x = ab works.","Mod m that gives ab, not a."]]],
  ["If x and x′ both solve the system, then m | x − x′ and n | x − x′, so mn | x − x′.","Lemma 7.1 (two clocks agree)",[["…so x = x′.","There are many solutions: add mn. They agree mod mn."],["…so m + n | x − x′.","Lemma 7.1 gives mn."]]],
  ["So exactly one solution lies in 0, 1, …, mn − 1.","Each class mod mn has exactly one member in 0, …, mn − 1 (Theorem 6.1)",[["So there are exactly mn solutions in 0, …, mn − 1.","All solutions agree mod mn: exactly one of them lies there."],["So there are no solutions above mn.","Add mn to a solution and you get another."]]]],
 kevin:["Where did gcd(m, n) = 1 matter?","Twice: in Bézout (first line) and in Lemma 7.1 (fourth line).",[["Only in the last line.","The last line is counting. Coprimality was used in Bézout and in Lemma 7.1."]]],
 dist:"Bézout builds two switches: one that reads 1 on the first clock and 0 on the second, and one the other way round. Mix them with the wanted marks to get a solution. Two solutions agree on both clocks, so they agree on the big clock."},

{id:"n7r",chn:7,ref:"Theorem 7.3",title:"Reading two clocks",method:"Two directions, with Bézout",
 stmt:"Let g = gcd(m, n), L = lcm(m, n). The system x ≡ a (mod m), x ≡ b (mod n) has a solution if and only if g | a − b, and then its solutions are exactly one class mod L.",given:"m, n > 0 and integers a, b",
 steps:[
  ["If x solves both, then g | x − a and g | x − b, so g | (x − b) − (x − a) = a − b.","g divides m and n; a common divisor of two numbers divides their difference",[["…so g = a − b.","Divides, not equals."],["…so g | a + b.","The difference: (x − b) − (x − a) = a − b."]]],
  ["Conversely, suppose a − b = gk, and Bézout gives mu + nv = g.","Theorem 3.2",[["Conversely, Bézout gives mu + nv = 1.","Only when g = 1. In general Bézout makes g."],["Conversely, suppose a = b.","We only know that g | a − b."]]],
  ["Put x = a − muk. Then x ≡ a (mod m).","muk is a multiple of m",[["Put x = a + b.","That is not a solution in general."],["Put x = a − mu.","Scale by k: x = a − muk."]]],
  ["x − b = gk − muk = (g − mu)k = nvk, so x ≡ b (mod n).","a − b = gk and g − mu = nv",[["x − b = gk, so x ≡ b.","Do not forget the −muk."],["x − b = muk.","x − b = (a − b) − muk = gk − muk."]]],
  ["Two solutions differ by a common multiple of m and n, so by a multiple of L, and adding a multiple of L keeps a solution a solution. So the solutions are one class mod L.","Theorem 2.1 (common multiples)",[["Two solutions differ by a multiple of mn.","Only when g = 1. In general by a multiple of L = lcm(m, n)."],["The solution is unique.","Unique mod L, not as an integer."]]]],
 kevin:["Does x ≡ 1 (mod 4), x ≡ 0 (mod 6) have a solution?","No: gcd(4, 6) = 2 does not divide 1 − 0.",[["Yes, by the Chinese Remainder Theorem.","The Chinese Remainder Theorem needs coprime moduli, and 4 and 6 share 2."]]],
 dist:"Any common divisor of the two clocks divides the gap between the targets, so that gap must be a multiple of the gcd. When it is, Bézout builds a solution, and solutions repeat exactly every least common multiple."},

{id:"n7m",chn:7,ref:"Corollary 7.4",title:"Many clocks",method:"Induction",
 stmt:"If m₁, …, mᵣ are pairwise coprime, the system x ≡ aᵢ (mod mᵢ), i = 1, …, r, has exactly one solution mod m₁m₂⋯mᵣ.",given:"gcd(mᵢ, mⱼ) = 1 whenever i ≠ j",
 steps:[
  ["Induction on r (for r = 1 there is nothing to prove). Assume the first r − 1 congruences are equivalent to one congruence x ≡ c (mod M), with M = m₁⋯mᵣ₋₁.","Induction hypothesis",[["Assume the result for every r.","That is circular: assume r − 1, then prove r."],["Assume M = m₁ + ⋯ + mᵣ₋₁.","The combined modulus is the product."]]],
  ["gcd(M, mᵣ) = 1: a prime dividing both would divide some mᵢ with i < r, and mᵣ too.","Lemma 5.4, and the moduli are pairwise coprime",[["gcd(M, mᵣ) = 1 because no prime divides all of m₁, …, mᵣ.","That is not enough: try 4, 6, 9."],["gcd(M, mᵣ) = mᵣ.","mᵣ is coprime to each mᵢ."]]],
  ["Apply Theorem 7.2 to x ≡ c (mod M) and x ≡ aᵣ (mod mᵣ): exactly one solution mod Mmᵣ = m₁⋯mᵣ.","Chinese Remainder Theorem",[["Apply Theorem 7.2 to all r congruences at once.","Theorem 7.2 handles two at a time; that is why we use induction."],["Multiply the solutions together.","Solutions combine by the Chinese Remainder Theorem, not by multiplying."]]]],
 kevin:["Why does “pairwise” matter? Try 4, 6, 9.","No prime divides all three, yet 4 and 6 share 2: x ≡ 1 (mod 4), x ≡ 0 (mod 6) has no solution.",[["It does not matter.","4, 6, 9 shows that the system can fail."]]],
 dist:"Combine the clocks two at a time. Clocks that share no prime with each other also share none with the product of the others, so the Chinese Remainder Theorem keeps applying until one big clock is left."},

{id:"n7p",chn:7,ref:"Proposition 7.5",title:"Pairs of positions",method:"Apply Theorem 7.3",
 stmt:"A Tzolk’in position t (0 to 259) and a Haab’ position h (0 to 364) ever fall on the same day if and only if t ≡ h (mod 5).",given:"Both counts start at day 0",
 steps:[
  ["Day x shows the pair (x mod 260, x mod 365).","Both counts start on the same day 0",[["Only day 0 shows both positions.","Every day x shows one position on each dial."],["Day x shows x mod 18980.","That is the combined Calendar Round. We need the two dials."]]],
  ["t and h fall on the same day exactly when the system x ≡ t (mod 260), x ≡ h (mod 365) has a solution.","Restate the question",[["…exactly when t = h.","The positions can differ: day 300 shows (40, 300)."],["…exactly when 260 | h − t.","Use both congruences; the test involves the gcd."]]],
  ["gcd(260, 365) = 5.","260 = 2² · 5 · 13 and 365 = 5 · 73",[["gcd(260, 365) = 1.","Both end in 0 or 5: 5 divides both."],["gcd(260, 365) = 65.","13 does not divide 365 = 5 · 73."]]],
  ["By Theorem 7.3, a solution exists exactly when 5 | t − h, that is, t ≡ h (mod 5).","Reading two clocks",[["By the Chinese Remainder Theorem there is always a solution.","That theorem needs gcd 1; here the gcd is 5."],["…exactly when 5 | t + h.","The test is about the difference."]]]],
 kevin:["How many of the 260 × 365 pairs ever happen?","One in five: 260 · 365 / 5 = 18,980 pairs, the Calendar Round.",[["All 94,900 pairs.","Only the pairs with t ≡ h (mod 5)."]]],
 dist:"A day shows one position on each dial, so a pair of positions happens exactly when two clock conditions can hold at once. The two dials share the factor 5, so the positions must agree on the 5-clock."},

{id:"n7k",chn:7,ref:"Side quest",title:"Splitting a clock",method:"One-to-one, then count",
 stmt:"If gcd(m, n) = 1, then x ↦ (x mod m, x mod n) matches the marks of the mn-clock one-to-one with the pairs of marks, and adding or multiplying marks is adding or multiplying the pairs one dial at a time.",given:"gcd(m, n) = 1; split(x) = (x mod m, x mod n) for each mark x = 0, 1, …, mn − 1",
 steps:[
  ["There are mn marks and mn pairs.","m choices on the first dial times n on the second",[["There are mn marks and m + n pairs.","Pairs multiply: each of the m first marks goes with each of the n second marks."],["There are more marks than pairs.","Both counts are mn."]]],
  ["If split(x) = split(y), then m | x − y and n | x − y.","Same mark, same class (Theorem 6.1), on each dial",[["If split(x) = split(y), then x = y right away.","So far we only know about the two small dials."],["If split(x) = split(y), then m | x + y.","Same mark means the difference is a multiple, not the sum."]]],
  ["So mn | x − y, and since x and y are marks from 0 to mn − 1, x = y.","Two clocks agree (Lemma 7.1), and |x − y| < mn",[["So mn | x − y only if m and n are prime.","Lemma 7.1 needs only gcd(m, n) = 1."],["So x − y = mn.","|x − y| < mn, so the only multiple of mn it can be is 0."]]],
  ["Different marks give different pairs, and there are as many pairs as marks, so every pair is hit exactly once.","Pigeonhole: a one-to-one map between two finite sets of the same size misses nothing",[["Some pairs are hit twice.","The line before shows two marks never share a pair."],["Some pairs are never hit.","mn different marks give mn different pairs, and there are only mn pairs."]]],
  ["split(x + y) = split(x) + split(y) and split(xy) = split(x) · split(y), one dial at a time.","Clock rules (Theorem 6.2), on the m-clock and on the n-clock",[["split(xy) = split(x) + split(y).","Products go to products: on each dial, xy ≡ (x mod m)(y mod m)."],["This works only for addition.","Theorem 6.2 covers products too."]]]],
 kevin:["What goes wrong if you split the 24-clock into a 4-clock and a 6-clock?","gcd(4, 6) = 2: 0 and 12 both give the pair (0, 0), and a pair like (0, 1) is never hit.",[["Nothing: 4 · 6 = 24.","The counts match, but 0 and 12 share the pair (0, 0), because 12 is a multiple of both 4 and 6."]]],
 dist:"If two marks look the same on both small dials, coprimality forces them to be the same mark; so the mn marks fill the mn pairs exactly once, and the clock rules work on each dial separately."},

{id:"n7s",chn:7,ref:"Proposition 7.6",title:"Solutions multiply",method:"Split the clock",
 stmt:"Let gcd(m, n) = 1 and f(x) a polynomial with integer coefficients. If f(x) ≡ 0 has s solutions on the m-clock and t on the n-clock, it has exactly st solutions on the mn-clock.",given:"gcd(m, n) = 1",
 steps:[
  ["mn | f(x) exactly when m | f(x) and n | f(x).","Lemma 7.1 for one direction, crates of crates for the other",[["mn | f(x) exactly when m | f(x).","Both m and n are needed."],["mn | f(x) exactly when m + n | f(x).","The product mn."]]],
  ["Whether m | f(x) depends only on x mod m.","Clock rules: x ≡ x′ (mod m) gives f(x) ≡ f(x′) (mod m)",[["It depends only on x mod mn.","True but weaker: x mod m is enough."],["It depends on the whole number x.","The clock rules let us replace x by its mark."]]],
  ["So x is a solution mod mn exactly when its pair of marks (x mod m, x mod n) is (a solution mod m, a solution mod n).","The two lines before",[["…exactly when x mod m = x mod n.","The marks can differ; each must be a solution on its own clock."],["…exactly when x is a solution mod m.","Both clocks."]]],
  ["There are s · t such pairs, and each pair is exactly one mark of the mn-clock.","Chinese Remainder Theorem (Theorem 7.2)",[["There are s + t such pairs.","Pairs multiply: s choices times t choices."],["Some pairs are no mark of the mn-clock.","Every pair is exactly one mark (Theorem 7.2)."]]]],
 kevin:["x² ≡ 1 has 2 solutions mod 3 and 2 mod 5. How many mod 15?","2 · 2 = 4: they are 1, 4, 11 and 14.",[["2: just 1 and 14.","4² = 16 ≡ 1 and 11² = 121 ≡ 1 (mod 15) too."]]],
 dist:"A number solves the equation on the big clock exactly when it solves it on each small clock, and only its marks there matter. The Chinese Remainder Theorem matches each pair of small marks with exactly one big mark, so the counts multiply."},

{id:"n7f",chn:7,ref:"Corollary 7.7",title:"Four square roots of 1",method:"Count with Proposition 7.6",
 stmt:"If p and q are different odd primes, then x² ≡ 1 has exactly four solutions mod pq.",given:"p ≠ q odd primes",
 steps:[
  ["On the p-clock, x² ≡ 1 means p | (x − 1)(x + 1), so x ≡ 1 or x ≡ −1.","Lemma 5.4 (Chapter 6, Navigator problem 3)",[["x² ≡ 1 means x ≡ 1.","x ≡ −1 works too: (−1)² = 1."],["x² ≡ 1 has p solutions.","Lemma 5.4 leaves only two."]]],
  ["1 ≢ −1 (mod p), because p ∤ 2.","p is odd",[["1 ≡ −1 on every clock.","Only on the 2-clock."],["1 ≢ −1 just because p > 1.","For p = 2 they agree. The reason is that p is odd."]]],
  ["So x² ≡ 1 has exactly two solutions mod p, and likewise exactly two mod q.","The two lines before",[["…exactly one solution.","Two: 1 and −1."],["…exactly four solutions mod p.","Four comes from combining two clocks."]]],
  ["By Proposition 7.6, x² ≡ 1 has 2 · 2 = 4 solutions mod pq: the pairs (±1, ±1).","gcd(p, q) = 1 for different primes",[["It has 2 solutions mod pq: 1 and −1.","The mixed pairs (1, −1) and (−1, 1) give two more."],["It has 4 solutions because pq has four divisors.","The count comes from pairs of solutions (Proposition 7.6)."]]]],
 kevin:["4² ≡ 1 (mod 15). What does this extra root give you?","15 divides (4 − 1)(4 + 1) but neither factor, so gcd(4 − 1, 15) = 3 is a factor of 15.",[["Nothing: it is a coincidence.","A strange square root of 1 cracks the modulus open."]]],
 dist:"On each prime clock only 1 and minus 1 square to 1, and they are different because the prime is odd. Pairing the choices on two clocks gives four marks on the big clock."},

/* ---------- Chapter 8 ---------- */
{id:"n8h",chn:8,ref:"Lemma 8.1",title:"Every lamp comes home",method:"Pigeonhole",
 stmt:"If gcd(a, m) = 1, there is a k ≥ 1 with aᵏ ≡ 1 (mod m).",given:"gcd(a, m) = 1",
 steps:[
  ["The powers a, a², …, aᵐ⁺¹ are m + 1 numbers on a clock with m marks, so aⁱ ≡ aʲ for some i < j.","Pigeonhole principle",[["…so all of them land on different marks.","m + 1 numbers on m marks: two must share."],["…so aᵐ ≡ 1.","Pigeonhole gives two equal powers, not this."]]],
  ["a has an inverse mod m, and so does aⁱ.","gcd(a, m) = 1 (Theorem 6.5)",[["a has an inverse because a ≢ 0.","On the 4-clock, 2 ≢ 0 has no inverse."],["a ≡ 1.","Not needed, and usually false."]]],
  ["Cancel aⁱ from aⁱ · 1 ≡ aⁱ · aʲ⁻ⁱ: aʲ⁻ⁱ ≡ 1, with k = j − i ≥ 1.","Cancelling, repaired (Corollary 6.6)",[["Divide: aʲ/aⁱ = 1.","On the clock, cancel with an inverse. aʲ ≡ aⁱ does not mean equal."],["Subtract: aʲ − aⁱ ≡ 0, so a ≡ 1.","Cancel aⁱ instead."]]]],
 kevin:["Why must gcd(a, m) = 1? Try a = 2, m = 4.","2, 4 ≡ 0, 0, 0, …: no power is 1. Without an inverse the cancelling step fails.",[["It does not matter.","The powers of 2 mod 4 get stuck at 0."]]],
 dist:"Flash the lamp more times than the clock has marks, and two flashes must land on the same mark. Since a can be undone, cancel the earlier flashes: the gap between them brings the lamp home to 1."},

{id:"n8o",chn:8,ref:"Theorem 8.2",title:"Home exactly at multiples of the order",method:"Division algorithm and minimality",
 stmt:"Let d = ordₘ(a). Then aᵏ ≡ 1 (mod m) if and only if d | k. More generally, aᵏ ≡ aˡ exactly when k ≡ l (mod d).",given:"gcd(a, m) = 1; d is the smallest k ≥ 1 with aᵏ ≡ 1",
 steps:[
  ["If k = dq, then aᵏ = (aᵈ)^q ≡ 1^q = 1.","Clock rule for powers (Theorem 6.2); bench recipe A lamp at home stays home",[["aᵏ = aᵈ · q ≡ q.","(aᵈ)^q is a power, not a product with q."],["aᵏ ≡ 1 because k is large.","Size has nothing to do with it."]]],
  ["Conversely, suppose aᵏ ≡ 1, and divide: k = dq + r with 0 ≤ r < d.","Division algorithm (Theorem 1.1)",[["Conversely, k = d.","k can be 2d, 3d, …: divide."],["Conversely, divide d by k.","Divide k by d."]]],
  ["1 ≡ aᵏ = (aᵈ)^q · aʳ ≡ aʳ.","Clock rules",[["1 ≡ aᵏ = aᵈ · aʳ.","aᵏ = (aᵈ)^q · aʳ, and (aᵈ)^q ≡ 1."],["aʳ ≡ 0.","aʳ is a unit; it is ≡ 1."]]],
  ["aʳ ≡ 1 with 0 ≤ r < d, and d is the smallest positive exponent with this property, so r = 0: d | k.","Definition of order",[["So r = 1.","a¹ ≡ 1 only if a ≡ 1."],["So d = r.","r < d."]]],
  ["For k ≥ l: aᵏ ≡ aˡ exactly when aᵏ⁻ˡ ≡ 1, exactly when d | k − l.","Cancel aˡ (a unit), then the first part",[["aᵏ ≡ aˡ exactly when k = l.","Exponents live on the d-clock: 2³ ≡ 2⁰ (mod 7)."],["aᵏ ≡ aˡ exactly when m | k − l.","The exponent clock has d marks, not m."]]]],
 kevin:["ord₇(2) = 3. Is 2²⁰²⁶ ≡ 1 (mod 7)?","No: 2026 = 3 · 675 + 1, so 2²⁰²⁶ ≡ 2.",[["Yes, since 2026 is even.","The order is 3, not 2."]]],
 dist:"Every multiple of the order brings the lamp home, because home to any power is home. Any other exponent leaves a remainder smaller than the order, and the lamp would come home sooner, which the order forbids."},

{id:"n8f",chn:8,ref:"Theorem 8.3",title:"Fermat’s little theorem",method:"Shuffle the marks",
 stmt:"If p is prime and p ∤ a, then a^(p−1) ≡ 1 (mod p). For every integer a, aᵖ ≡ a (mod p).",given:"p is prime",
 steps:[
  ["Suppose p ∤ a. None of a, 2a, …, (p − 1)a is ≡ 0 (mod p).","Lemma 5.4: p divides neither i nor a",[["Some ia is ≡ 0.","Then p would divide i or a."],["They are ≡ 1, 2, …, p − 1 in that order.","The order varies: mod 7, 3 · 1 = 3, 3 · 2 = 6, 3 · 3 ≡ 2, …"]]],
  ["No two of them are congruent: ia ≡ ja gives i ≡ j.","Cancel a (Corollary 6.6)",[["Two of them might be congruent.","Cancel a: then i ≡ j."],["ia ≡ ja gives a ≡ 1.","Cancel a, not i."]]],
  ["So a, 2a, …, (p − 1)a land on the marks 1, 2, …, p − 1 in some order.","p − 1 different nonzero marks, out of p − 1",[["…they land on 0, …, p − 1.","None of them lands on 0."],["…they land on some of the marks.","p − 1 different marks among p − 1: all of them."]]],
  ["Multiply each list together: a^(p−1) · (p − 1)! ≡ (p − 1)! (mod p).","Clock rules; the same factors in a different order",[["a · (p − 1)! ≡ (p − 1)!.","There are p − 1 factors of a."],["a^(p−1) + (p − 1)! ≡ (p − 1)!.","Multiply the lists, do not add."]]],
  ["p ∤ (p − 1)!, so cancel it: a^(p−1) ≡ 1.","Lemma 5.4 and Corollary 6.6",[["Divide by (p − 1)! because it is not 0.","On the clock we cancel because gcd((p − 1)!, p) = 1."],["(p − 1)! ≡ 0.","None of its factors is a multiple of p."]]],
  ["Multiply by a: aᵖ ≡ a. If p | a, both sides are ≡ 0, so aᵖ ≡ a for every a.","Clock rules",[["aᵖ ≡ 1 for every a.","For a = p, aᵖ ≡ 0."],["aᵖ ≡ a only when p ∤ a.","When p | a, both sides are 0, so it holds then too."]]]],
 kevin:["Where does the proof use that p is prime?","In Lemma 5.4 and in cancelling. On the 4-clock, 3³ = 27 ≡ 3, not 1.",[["Only in the name.","Try m = 4: 3³ ≢ 1."]]],
 dist:"Multiplying every nonzero mark by a only shuffles the marks. So the product of all of them is the same before and after, except for p − 1 extra factors of a, which must multiply to 1."},

{id:"n8e",chn:8,ref:"Corollary 8.4",title:"The exponent clock",method:"Combine Fermat and the order",
 stmt:"If p ∤ a, then ordₚ(a) divides p − 1, and aᵏ ≡ aʳ (mod p) whenever k ≡ r (mod p − 1).",given:"p is prime and p ∤ a",
 steps:[
  ["a^(p−1) ≡ 1 (mod p).","Fermat (Theorem 8.3)",[["aᵖ ≡ 1.","aᵖ ≡ a."],["a^(p−1) ≡ 0.","p ∤ a."]]],
  ["So ordₚ(a) divides p − 1.","Theorem 8.2",[["So ordₚ(a) = p − 1.","Divides, not equals: ord₇(2) = 3."],["So p − 1 divides ordₚ(a).","Backwards."]]],
  ["If k ≡ r (mod p − 1), then the order divides p − 1, which divides k − r, so aᵏ ≡ aʳ.","Crates of crates; Theorem 8.2",[["If k ≡ r (mod p), then aᵏ ≡ aʳ.","Exponents live on the (p − 1)-clock."],["If k = r + 1, then aᵏ ≡ aʳ.","Only when a ≡ 1."]]]],
 kevin:["Compute 2²⁰²⁶ mod 13.","2026 ≡ 10 (mod 12), so 2²⁰²⁶ ≡ 2¹⁰ = 1024 ≡ 10.",[["2026 ≡ 11 (mod 13), so 2²⁰²⁶ ≡ 2¹¹.","Exponents reduce mod p − 1 = 12, not mod 13."]]],
 dist:"Fermat sends every lamp home after p − 1 flashes, so its order divides p − 1. Exponents that differ by a multiple of p − 1 differ by a multiple of the order, so they land on the same mark."},

{id:"n8m",chn:8,ref:"Proposition 8.5",title:"−1 has a square root only in the Book",method:"Orders",
 stmt:"If p is an odd prime and x² ≡ −1 (mod p) has a solution, then p ≡ 1 (mod 4).",given:"p is an odd prime and x² ≡ −1 (mod p)",
 steps:[
  ["x⁴ = (x²)² ≡ (−1)² = 1, so ord(x) divides 4.","Clock rules; Theorem 8.2",[["x⁴ ≡ −1.","(−1)² = 1."],["ord(x) = 2.","x² ≡ −1, which is not 1 on an odd prime clock."]]],
  ["ord(x) is not 1 or 2, since x² ≡ −1 ≢ 1 (p ≠ 2).","If ord(x) divided 2, then x² ≡ 1",[["ord(x) could be 2.","Then x² ≡ 1, but x² ≡ −1, and 1 ≢ −1 for odd p."],["ord(x) = 3.","3 does not divide 4."]]],
  ["So ord(x) = 4.","The divisors of 4 are 1, 2 and 4",[["So ord(x) = 8.","The order divides 4."],["So ord(x) = p − 1.","Not necessarily: ord(x) = 4."]]],
  ["4 | p − 1, so p ≡ 1 (mod 4).","Corollary 8.4: the order divides p − 1",[["p − 1 | 4.","Backwards: 4 divides p − 1."],["p = 5.","13 and 17 also work."]]]],
 kevin:["Why does the proof need p odd?","On the 2-clock −1 ≡ 1, so x = 1 solves x² ≡ −1 and its order is 1, not 4.",[["It does not.","Mod 2, 1² ≡ −1."]]],
 dist:"A square root of minus one comes home after exactly four flashes, never fewer, because minus one is not one on an odd clock. Every order divides p − 1, so four divides p − 1."},

{id:"n8p",chn:8,ref:"Theorem 8.6",title:"Counting units",method:"Count, then split the clock",
 stmt:"(a) φ(pᵉ) = pᵉ − pᵉ⁻¹ for a prime p. (b) If gcd(m, n) = 1, then φ(mn) = φ(m)φ(n).",given:"φ(m) counts the marks 1, …, m that are units mod m (gcd 1 with m)",
 steps:[
  ["(a) gcd(x, pᵉ) > 1 exactly when p | x.","The only prime dividing pᵉ is p (Theorem 5.5)",[["gcd(x, pᵉ) > 1 exactly when pᵉ | x.","p | x is enough: gcd(3, 9) = 3."],["gcd(x, pᵉ) > 1 exactly when x is prime.","6 and 4 share the factor 2."]]],
  ["Among 1, …, pᵉ there are pᵉ/p = pᵉ⁻¹ multiples of p, so φ(pᵉ) = pᵉ − pᵉ⁻¹.","Every p-th number is a multiple of p",[["…so φ(pᵉ) = pᵉ − p.","There are pᵉ⁻¹ multiples of p, not p of them: φ(8) = 8 − 4 = 4."],["…so φ(pᵉ) = pᵉ − 1.","Only for e = 1."]]],
  ["(b) gcd(m, n) = 1, so each mark x of the mn-clock is exactly one pair (x mod m, x mod n).","Chinese Remainder Theorem",[["Each mark x is exactly one mark x mod m.","Pairs of marks: one on each clock."],["Some pairs are missing.","Every pair is used exactly once (Theorem 7.2)."]]],
  ["gcd(x, mn) = 1 exactly when gcd(x, m) = 1 and gcd(x, n) = 1.","A prime divides mn exactly when it divides m or n (Lemma 5.4)",[["…exactly when gcd(x, m) = 1 or gcd(x, n) = 1.","Both are needed: x = 2 on the 6-clock."],["…always.","On the 6-clock, 3 is not a unit."]]],
  ["gcd(x, m) depends only on x mod m, so the units of the mn-clock are the pairs (unit mod m, unit mod n): there are φ(m)φ(n) of them.","Forge lemma: gcd(x, m) = gcd(x − qm, m); counting pairs",[["…there are φ(m) + φ(n) of them.","Pairs multiply."],["…so φ(mn) = mn − m − n.","Count pairs: φ(m)φ(n)."]]]],
 kevin:["Why can we not use (b) to get φ(4) = φ(2)φ(2)?","gcd(2, 2) ≠ 1. Indeed φ(4) = 2, but φ(2)² = 1.",[["We can.","φ(4) = 2 and φ(2)² = 1."]]],
 dist:"On a prime-power clock the marks that fail are exactly the multiples of p, one in every p. On a split clock a mark is a unit exactly when both of its small marks are units, so the counts multiply."},

{id:"n8u",chn:8,ref:"Theorem 8.7",title:"Euler’s theorem",method:"Shuffle the units",
 stmt:"If gcd(a, m) = 1, then a^φ(m) ≡ 1 (mod m). In particular ordₘ(a) divides φ(m).",given:"gcd(a, m) = 1; u₁, …, u_φ are the units mod m",
 steps:[
  ["Each auᵢ is a unit.","Its inverse is uᵢ⁻¹a⁻¹, since a is a unit",[["Each auᵢ is ≡ uᵢ.","Multiplying by a moves the marks."],["auᵢ might be ≡ 0.","A product of units is a unit, never 0."]]],
  ["The auᵢ are all different: auᵢ ≡ auⱼ gives uᵢ ≡ uⱼ.","Cancel a (Corollary 6.6)",[["Two of them might coincide.","Cancel a."],["They come in the same order as the uᵢ.","The order changes."]]],
  ["So au₁, …, au_φ is the list of units in a new order.","φ different units among φ units",[["…is the list of all marks.","Only the units."],["…is half of the units.","All φ of them."]]],
  ["Multiply everything: a^φ · U ≡ U, where U = u₁⋯u_φ.","Clock rules; the same factors in a new order",[["a · U ≡ U.","There are φ factors of a."],["a^φ + U ≡ U.","Multiply, do not add."]]],
  ["U is a unit, so cancel it: a^φ(m) ≡ 1. Then ordₘ(a) divides φ(m).","Corollary 6.6; Theorem 8.2",[["U ≡ 1, so a^φ ≡ 1.","U need not be 1. Cancel it instead."],["So ordₘ(a) = φ(m).","Divides, not equals: ord₁₅(2) = 4 and φ(15) = 8."]]]],
 kevin:["Is 2¹⁴ ≡ 1 (mod 15)?","No: 2⁴ ≡ 1 and 14 = 4 · 3 + 2, so 2¹⁴ ≡ 4. φ(15) = 8 is the right exponent, not 14.",[["Yes, by Fermat.","Fermat needs a prime modulus, and 15 is not prime."]]],
 dist:"Multiplying every unit by a only shuffles the units. Comparing the products before and after, the φ(m) extra factors of a must multiply to 1."},

{id:"n8q",chn:8,ref:"Proposition 8.8",title:"Square and multiply",method:"Binary expansion",
 stmt:"If 2ᴸ ≤ k < 2ᴸ⁺¹, then aᵏ mod m can be computed with at most 2L multiplications of numbers less than m.",given:"2ᴸ ≤ k < 2ᴸ⁺¹",
 steps:[
  ["Write k in base 2: k = 2^i₁ + ⋯ + 2^iₛ with L = i₁ > ⋯ > iₛ ≥ 0, so s ≤ L + 1.","Binary expansion; 2ᴸ ≤ k < 2ᴸ⁺¹",[["s = L.","s can be L + 1: 7 = 4 + 2 + 1 has L = 2 and s = 3."],["Write k in base 10.","Squaring doubles exponents, so base 2 is the right base."]]],
  ["Computing a², a⁴, …, a^(2ᴸ) takes L squarings.","Each is the square of the one before",[["…takes 2ᴸ multiplications.","Each square is one multiplication: L of them."],["…takes L² multiplications.","One per step: L."]]],
  ["aᵏ is the product of the s chosen powers: s − 1 ≤ L more multiplications.","aᵏ = a^(2^i₁) ⋯ a^(2^iₛ)",[["…s more multiplications.","s factors need s − 1 multiplications."],["…L² more multiplications.","s − 1 ≤ L."]]],
  ["In total at most 2L, and landing on the m-clock after each multiplication does not change the result.","Clock rules (Theorem 6.2)",[["Landing on the clock changes the answer.","The clock rules say it does not."],["In total at most k.","Far fewer: about 2 log₂ k."]]]],
 kevin:["How many multiplications for a¹³ (13 = 8 + 4 + 1)?","3 squarings (a², a⁴, a⁸) and 2 more: 5 ≤ 2 · 3.",[["12.","That is the slow way: a · a · ⋯ · a."]]],
 dist:"Square again and again to get a to every power of 2 up to k, then multiply together the ones that appear in the binary digits of k. Both lists have about as many entries as k has binary digits."},

{id:"n8c",chn:8,ref:"Proposition 8.9",title:"How 561 lies",method:"Prime clocks, then Lemma 7.1",
 stmt:"Let n = p₁p₂⋯pᵣ be a product of different primes with pᵢ − 1 | n − 1 for every i. Then a^(n−1) ≡ 1 (mod n) for every a coprime to n.",given:"n = p₁⋯pᵣ, different primes, pᵢ − 1 | n − 1; gcd(a, n) = 1",
 steps:[
  ["Fix i. Since pᵢ ∤ a, a^(pᵢ−1) ≡ 1 (mod pᵢ).","gcd(a, n) = 1; Fermat (Theorem 8.3)",[["a^(n−1) ≡ 1 (mod pᵢ), directly by Fermat.","Fermat gives the exponent pᵢ − 1, not n − 1."],["pᵢ might divide a.","a is coprime to n."]]],
  ["pᵢ − 1 | n − 1, so a^(n−1) ≡ 1 (mod pᵢ).","Theorem 8.2: the order divides pᵢ − 1, which divides n − 1",[["n − 1 | pᵢ − 1.","Backwards."],["a^(n−1) ≡ a (mod pᵢ).","An exponent that is a multiple of pᵢ − 1 gives 1."]]],
  ["So every pᵢ divides a^(n−1) − 1.","The line before, for each i",[["Only p₁ divides it.","The same argument works for every i."],["So n divides it, because each pᵢ does.","Not yet: that needs the primes to be pairwise coprime."]]],
  ["The pᵢ are different primes, so pairwise coprime, and their product n divides a^(n−1) − 1.","Lemma 7.1, used r − 1 times",[["The product divides it simply because each factor does.","That needs coprime factors: 4 | 12 and 6 | 12, but 24 ∤ 12."],["So a^(n−1) ≡ 0 (mod n).","≡ 1."]]]],
 kevin:["Check 561 = 3 · 11 · 17.","2, 10 and 16 all divide 560, so every a coprime to 561 has a⁵⁶⁰ ≡ 1 (mod 561).",[["561 is prime, because Fermat’s test passes.","Carmichael numbers pass Fermat’s test but are composite."]]],
 dist:"Fermat sends a home on each prime clock after p − 1 flashes, and n − 1 is a multiple of every p − 1. So a to the n − 1 is home on every prime clock, and together the prime clocks make the n-clock."},

{id:"n8r",chn:8,ref:"Proposition 8.10",title:"The square-root check",method:"Look at the first 1",
 stmt:"Let p be an odd prime, p − 1 = 2ˢd with d odd, and p ∤ a. In the list aᵈ, a²ᵈ, a⁴ᵈ, …, a^(2ˢd) mod p, either the first entry is 1, or −1 appears somewhere before the first 1.",given:"Each entry is the square of the one before",
 steps:[
  ["The last entry a^(2ˢd) = a^(p−1) is ≡ 1.","Fermat (Theorem 8.3)",[["The first entry is 1.","Not necessarily."],["The last entry is −1.","Fermat says 1."]]],
  ["Suppose the first entry is not 1. Let a^(2ʲd) be the first entry ≡ 1; then j ≥ 1.","The list contains a 1, and it is not the first entry",[["Then no entry is 1.","The last one is."],["Then j = 0.","j = 0 is the first entry, which is not 1."]]],
  ["The entry before it, y = a^(2ʲ⁻¹d), has y² ≡ 1 and y ≢ 1.","Each entry is the square of the one before, and y comes before the first 1",[["y ≡ 1.","Then the first 1 would come earlier."],["y² ≡ −1.","y² is the next entry, which is 1."]]],
  ["On a prime clock the only square roots of 1 are 1 and −1, so y ≡ −1.","Lemma 5.4 (Chapter 6, Navigator problem 3)",[["y could be any number.","On a prime clock only ±1 square to 1."],["y ≡ 0.","0² = 0, not 1."]]]],
 kevin:["For 561 and a = 2 the list is 263, 166, 67, 1. What does it show?","67² ≡ 1 but 67 ≢ ±1, so 561 is not prime; and gcd(67 − 1, 561) = 33 is a factor.",[["561 is prime, because the list ends in 1.","For a prime, a −1 must come right before the first 1 (or the list starts at 1)."]]],
 dist:"The list ends at 1 by Fermat. If it does not start at 1, the entry just before the first 1 is a square root of 1 that is not 1, and on a prime clock that can only be minus one."},

{id:"n8n",chn:8,ref:"Side quest",title:"Fermat by necklaces",method:"Count rows in groups of p",
 stmt:"If p is prime and a ≥ 1, then p divides aᵖ − a.",given:"p is prime; rows of p beads, each bead one of a colours; turning a row moves every bead one place round",
 steps:[
  ["There are aᵖ rows, and exactly a of them use a single colour.","Each of the p beads has a choices, and choices multiply; a one-colour row is fixed by its colour",[["There are pᵃ rows.","Each of the p beads picks one of a colours: a · a ⋯ a = aᵖ."],["There are a · p rows.","Choices multiply: a choices for each of p beads gives aᵖ."]]],
  ["Suppose two different turns of a non-constant row are equal. Then turning it by some k, with 0 < k < p, gives the same row.","If the turns by i and j agree, turning by j − i brings the row back",[["Suppose the row is a single colour.","The a one-colour rows are already counted; we look at the others."],["Suppose turning by p steps gives the same row.","Every row comes back after p steps; that is no contradiction."]]],
  ["Then bead j has the colour of beads j + k, j + 2k, … (places on the p-clock), and these hops visit every bead.","gcd(k, p) = 1 because p is prime, so the multiples of k hit every mark of the p-clock (Theorem 6.5)",[["These hops visit only the beads k, 2k, … below p.","Places wrap round the p-clock, and since gcd(k, p) = 1 they reach every bead."],["These hops visit every bead, whatever the number of beads.","Not with 6 beads and k = 2: the hops stay on the even places."]]],
  ["So all beads share one colour, against the choice of the row. So the p turns of a non-constant row are p different rows.","Contradiction: the row was chosen non-constant",[["So the row has at most p − 1 different turns.","The contradiction shows the opposite: all p turns differ."],["So every row has p different turns.","Not the one-colour rows: they have only one."]]],
  ["The aᵖ − a non-constant rows split into necklaces of exactly p rows each, so p | aᵖ − a.","Every row lies in exactly one necklace (its own turns), and each necklace has p rows",[["So p | aᵖ.","The a one-colour rows do not come in groups of p: 2³ = 8 is not a multiple of 3."],["So aᵖ − a = p.","There can be many necklaces: 2⁵ − 2 = 30 = 6 · 5."]]]],
 kevin:["With 6 beads and 2 colours, why does 6 not divide 2⁶ − 2 = 62?","6 is not prime: a row like red-blue-red-blue-red-blue comes back after 2 turns, so some necklaces have fewer than 6 rows.",[["It does: 62 is a multiple of 6.","62 = 6 · 10 + 2 leaves remainder 2."],["Because the count of one-colour rows changes.","There are still exactly 2 one-colour rows. The trouble is necklaces with fewer than 6 rows."]]],
 dist:"Turning a row of p beads gives p different rows unless the row is one colour, so the other aᵖ − a rows come in groups of p."},

{id:"n8b",chn:8,ref:"Side quest",title:"Fermat by the binomial theorem",method:"Induction on a",
 stmt:"If p is prime, then aᵖ ≡ a (mod p) for every integer a ≥ 0.",given:"p is prime; a is an integer, a ≥ 0",
 steps:[
  ["For 0 < k < p, p divides C(p, k) = p!/(k!(p − k)!).","C(p, k) · k!(p − k)! = p!, and p divides p! but not k!(p − k)!, whose factors are all below p (Lemma 5.4)",[["p divides C(p, k) for every k from 0 to p.","C(p, 0) = C(p, p) = 1."],["n divides C(n, k) for every n, prime or not.","C(4, 2) = 6 is not a multiple of 4."]]],
  ["(a + 1)ᵖ = aᵖ + C(p, 1)aᵖ⁻¹ + ⋯ + C(p, p − 1)a + 1.","Binomial theorem",[["(a + 1)ᵖ = aᵖ + 1.","That is true only on the p-clock; over the integers the middle terms are there."],["(a + 1)ᵖ = aᵖ + pa + 1.","There are p − 1 middle terms, not one."]]],
  ["So (a + 1)ᵖ ≡ aᵖ + 1 (mod p).","Every middle term is a multiple of p (line 1), and the clock rules (Theorem 6.2)",[["So (a + 1)ᵖ ≡ a + 1 (mod p).","That needs aᵖ ≡ a, which is not known yet for this a."],["So (a + 1)ᵖ ≡ 1 (mod p).","The first term aᵖ survives."]]],
  ["Base: 0ᵖ = 0. Step: if aᵖ ≡ a, then (a + 1)ᵖ ≡ aᵖ + 1 ≡ a + 1.","The line before, with the hypothesis aᵖ ≡ a",[["Base: 1ᵖ = p.","1ᵖ = 1."],["Step: if aᵖ ≡ a, then (a + 1)ᵖ ≡ a.","The + 1 stays: aᵖ + 1 ≡ a + 1."]]],
  ["So aᵖ ≡ a (mod p) for every a ≥ 0.","Induction: true at 0, and passed from each a to a + 1",[["So aᵖ ≡ 1 (mod p) for every a ≥ 0.","That form needs p ∤ a: 0ᵖ = 0."],["So it holds only for the values of a we checked.","The step carries it from every a to a + 1, so it reaches every a ≥ 0."]]]],
 kevin:["Where does the proof use that p is prime?","In line 1: for 4, C(4, 2) = 6 is not a multiple of 4, and indeed 2⁴ = 16 ≢ 2 (mod 4).",[["In the binomial theorem.","The binomial theorem holds for every exponent."],["In the induction.","Induction works for any exponent; the step breaks only because the middle terms survive."]]],
 dist:"On a prime clock the middle terms of (a + 1)ᵖ vanish, so (a + 1)ᵖ ≡ aᵖ + 1, and adding 1 at a time carries aᵖ ≡ a from 0 to every a."},

/* ---------- Chapter 9 ---------- */
{id:"n9t",chn:9,ref:"Lemma 9.1",title:"One prime tide",method:"Fermat, with the multiples of p apart",
 stmt:"Let p be prime and ed ≡ 1 (mod p − 1), with e, d ≥ 1. Then m^(ed) ≡ m (mod p) for every integer m.",given:"p is prime; ed ≡ 1 (mod p − 1)",
 steps:[
  ["Write ed = 1 + k(p − 1) with k ≥ 0.","Definition of congruence; ed ≥ 1",[["Write ed = p − 1.","ed is 1 more than a multiple of p − 1, not p − 1 itself."],["Write ed = 1 + kp.","The modulus is p − 1, not p."]]],
  ["If p | m, both sides are ≡ 0 (mod p).","A power of a multiple of p is a multiple of p (ed ≥ 1)",[["If p | m, then m^(ed) ≡ 1.","m^(ed) is a multiple of p: it is ≡ 0."],["If p | m, the lemma fails.","Both sides are 0, so it holds."]]],
  ["If p ∤ m, then m^(p−1) ≡ 1 (mod p).","Fermat’s little theorem (Theorem 8.3)",[["mᵖ ≡ 1.","Fermat gives m^(p−1) ≡ 1, and mᵖ ≡ m."],["m^(p−1) ≡ 1 for every m.","Not when p | m: that case was handled first."]]],
  ["So m^(ed) = m · (m^(p−1))ᵏ ≡ m · 1ᵏ = m.","Clock rules (Theorem 6.2)",[["So m^(ed) ≡ 1.","There is one extra factor of m."],["So m^(ed) ≡ k.","(m^(p−1))ᵏ is a power, ≡ 1."]]]],
 kevin:["Does the lemma need gcd(m, p) = 1?","No: when p | m both sides are 0. That is why RSA works for every message.",[["Yes, Fermat needs it.","Fermat is only used in the case p ∤ m."]]],
 dist:"An exponent that is one more than a multiple of p − 1 is one step past a full round of Fermat’s clock, so every nonzero mark comes home; the multiples of p sit at 0 and stay there."},

{id:"n9r",chn:9,ref:"Theorem 9.2",title:"RSA works",method:"One prime clock at a time, then glue",
 stmt:"Let n = pq with p ≠ q primes and ed ≡ 1 (mod (p − 1)(q − 1)). Then (mᵉ)ᵈ ≡ m (mod n) for every integer m.",given:"n = pq, p ≠ q primes; φ(n) = (p − 1)(q − 1) divides ed − 1",
 steps:[
  ["p − 1 divides φ(n), which divides ed − 1, so ed ≡ 1 (mod p − 1).","Crates of crates (divisibility is transitive)",[["ed ≡ 1 (mod p).","The exponent clock for p has p − 1 marks."],["φ(n) divides p − 1.","Backwards: p − 1 divides φ(n)."]]],
  ["So p | m^(ed) − m.","Lemma 9.1",[["So p | m^(ed).","Lemma 9.1 gives m^(ed) ≡ m, not ≡ 0."],["So n | m^(ed) − m.","So far only the p-clock."]]],
  ["In the same way, q | m^(ed) − m.","Lemma 9.1 with q",[["q divides m.","Not needed: Lemma 9.1 holds for every m."],["q | m^(ed) − 1.","Not when q | m."]]],
  ["gcd(p, q) = 1, so pq | m^(ed) − m.","Lemma 7.1 (two clocks agree)",[["p and q both divide it, so p + q does.","Lemma 7.1 gives the product, and only for coprime moduli."],["pq divides it because p and q do, for any p, q.","It needs gcd(p, q) = 1: that is why p ≠ q."]]]],
 kevin:["Why not just use Euler’s theorem on the n-clock?","Euler needs gcd(m, n) = 1. Working one prime at a time also covers m = p, q, 0, …",[["Euler covers every m.","Only the units: 3 is not a unit mod 33."]]],
 dist:"On each prime clock the exponent ed is one past a full round of Fermat’s clock, so every message comes back. Two different primes are coprime, so coming back on both clocks means coming back on the big one."},

{id:"n9k",chn:9,ref:"Proposition 9.3",title:"Making a key",method:"Inverse on the φ-clock",
 stmt:"If gcd(e, φ(n)) = 1, there is a d with 1 ≤ d < φ(n) and ed ≡ 1 (mod φ(n)); then m ↦ mᵉ is a shuffle of the n-clock.",given:"n = pq; gcd(e, φ(n)) = 1",
 steps:[
  ["e has an inverse d modulo φ(n), computed by Euclid backwards.","Theorem 6.5 and Bézout (Theorem 3.2)",[["d = 1/e.","On a clock, inverses are found by Bézout, not by dividing."],["e has an inverse because e is prime.","gcd(e, φ) = 1 is what matters: e = 9 works when φ = 20."]]],
  ["Take the representative of d from 1 to φ(n) − 1.","Every class has one mark on the clock; d ≢ 0 since ed ≡ 1",[["d can be 0.","Then ed ≡ 0, not 1."],["d must equal e.","Only when e² ≡ 1."]]],
  ["By Theorem 9.2, (mᵉ)ᵈ ≡ m for every m.","ed ≡ 1 (mod φ(n))",[["(mᵉ)ᵈ ≡ 1.","It gives m back, not 1."],["Only for m coprime to n.","Theorem 9.2 covers every m."]]],
  ["If aᵉ ≡ bᵉ, raise to d: a ≡ b. So no two marks land together, and n marks fill all n places.","Clock rules; pigeonhole",[["Some marks might be missed.","n marks with no collisions on n places: none is missed."],["So mᵉ ≡ m.","The tide moves marks; it shuffles them."]]]],
 kevin:["On the 33-clock, find d for e = 3.","φ(33) = 20, and 3 · 7 = 21 ≡ 1, so d = 7.",[["d = 11, since 3 · 11 = 33.","The inverse lives on the 20-clock, not the 33-clock."]]],
 dist:"When e shares nothing with φ(n), Bézout gives it an inverse d on the φ-clock. Raising to d brings every message back, so raising to e can never send two messages to the same place."},

{id:"n9f",chn:9,ref:"Proposition 9.4",title:"φ(n) gives the primes away",method:"Sum and product",
 stmt:"If n = pq and φ(n) are known, then p and q are the roots of x² − (n − φ(n) + 1)x + n = 0.",given:"n = pq; φ(n) = (p − 1)(q − 1)",
 steps:[
  ["φ(n) = (p − 1)(q − 1) = n − (p + q) + 1.","Expand",[["φ(n) = n − pq + 1.","Expanding gives −p − q, not −pq."],["φ(n) = n − 1.","Only for a prime n."]]],
  ["So p + q = n − φ(n) + 1, and pq = n.","Rearrange",[["p − q = n − φ(n) + 1.","It is the sum."],["p + q = φ(n) − n.","Check the signs: 61 + 53 = 3233 − 3120 + 1."]]],
  ["(x − p)(x − q) = x² − (p + q)x + pq = x² − (n − φ(n) + 1)x + n.","Expand",[["(x − p)(x − q) = x² + (p + q)x + pq.","The middle sign is minus."],["(x − p)(x − q) = x² − pqx + p + q.","Sum and product are swapped."]]]],
 kevin:["n = 391, φ = 352. Find p and q.","p + q = 40, pq = 391: 17 and 23.",[["p + q = 352.","p + q = n − φ + 1 = 40."]]],
 dist:"φ(n) differs from n by exactly p + q − 1, so knowing it gives the sum of the primes. With their sum and their product, the primes are the two roots of a quadratic."},

{id:"n9d",chn:9,ref:"Proposition 9.5",title:"A common secret",method:"Exponent rules, then the clock",
 stmt:"(gᵇ)ᵃ ≡ (gᵃ)ᵇ ≡ g^(ab) (mod p), and Bᵃ mod p computes it from B = gᵇ mod p.",given:"B ≡ gᵇ (mod p)",
 steps:[
  ["As integers, (gᵇ)ᵃ = g^(ab) = (gᵃ)ᵇ.","Exponent rules",[["(gᵇ)ᵃ = g^(a+b).","A power of a power multiplies exponents."],["(gᵇ)ᵃ = gᵇ · gᵃ.","That would be g^(a+b)."]]],
  ["B ≡ gᵇ, so Bᵃ ≡ (gᵇ)ᵃ (mod p).","Clock rules for powers (Theorem 6.2)",[["Bᵃ ≡ gᵃ.","B stands for gᵇ."],["Bᵃ ≡ B · a.","Powers, not products."]]],
  ["So Ana’s Bᵃ and Diego’s Aᵇ are the same mark, g^(ab) mod p.","The first two lines, and the same for A",[["They differ unless a = b.","g^(ab) is the same whatever the order."],["They are the same only for prime p.","The algebra works on every clock; the prime is for safety."]]]],
 kevin:["p = 23, g = 5, a = 6, b = 15. What is the key?","A = 8, B = 19, and 19⁶ ≡ 8¹⁵ ≡ 2 (mod 23).",[["8 · 19 mod 23.","Multiplying the shouts gives g^(a+b), not g^(ab)."]]],
 dist:"Raising to a and then to b is the same as raising to b and then to a, and the clock rules let each person work with the number the other shouted."},

{id:"n9g",chn:9,ref:"Proposition 9.6",title:"One gcd opens two locks",method:"Divisors from primes",
 stmt:"If n₁ = pq₁ and n₂ = pq₂ with p, q₁, q₂ three different primes, then gcd(n₁, n₂) = p.",given:"p, q₁, q₂ different primes",
 steps:[
  ["The gcd divides n₁, so it is 1, p, q₁ or pq₁.","Divisors from primes (Corollary 5.6)",[["The gcd is 1 because the numbers are different.","Different numbers can share factors."],["The gcd can be any number up to n₁.","Only divisors of n₁."]]],
  ["p divides both n₁ and n₂, so p divides the gcd.","Every common divisor divides the gcd",[["p divides only n₁.","n₂ = pq₂."],["q₁ divides both.","q₁ divides n₁ only."]]],
  ["q₁ does not divide n₂ = pq₂, since its primes are only p and q₂.","Unique factorization (Theorem 5.5)",[["q₁ divides n₂ because it is prime.","Primes of n₂ are p and q₂ only."],["q₁ might divide q₂.","Different primes never divide each other."]]],
  ["So the gcd is a multiple of p that is not a multiple of q₁: it is p.","The list in the first line",[["So the gcd is pq₁.","q₁ does not divide n₂."],["So the gcd is 1.","p divides it."]]]],
 kevin:["gcd(3233, 4331)?","61: 3233 = 61 · 53 and 4331 = 61 · 71.",[["1: both are products of two primes.","They share the prime 61."]]],
 dist:"A shared prime divides both locks, and nothing bigger can: the gcd can only be built from the primes of the first lock, and its other prime is missing from the second."},

{id:"n9s",chn:9,ref:"Proposition 9.7",title:"Checking a seal",method:"Run RSA backwards",
 stmt:"With n, e, d as in Theorem 9.2 and s = mᵈ mod n, we have sᵉ ≡ m (mod n).",given:"ed ≡ 1 (mod φ(n)); s ≡ mᵈ",
 steps:[
  ["sᵉ ≡ (mᵈ)ᵉ (mod n).","Clock rules for powers (Theorem 6.2)",[["sᵉ ≡ mᵉ.","s stands for mᵈ."],["sᵉ ≡ m · d · e.","Powers, not products."]]],
  ["(mᵈ)ᵉ = m^(de) = (mᵉ)ᵈ.","Exponent rules: de = ed",[["(mᵈ)ᵉ = m^(d+e).","A power of a power multiplies exponents."],["(mᵈ)ᵉ needs a different theorem from (mᵉ)ᵈ.","They are the same number."]]],
  ["(mᵉ)ᵈ ≡ m, so sᵉ ≡ m.","RSA works (Theorem 9.2)",[["(mᵉ)ᵈ ≡ 1.","It gives m back."],["Only if gcd(m, n) = 1.","Theorem 9.2 covers every m."]]]],
 kevin:["The lock (55, 3) seals 8 with s = 2. Real?","2³ = 8: the seal checks out.",[["You need d to check.","Checking uses only the public e."]]],
 dist:"Locking and unlocking are both powers, and powers commute, so unlocking first and locking second also brings the message back. Only the owner can unlock, but anyone can lock."},

{id:"n10a",chn:10,ref:"Lemma 10.1",title:"Two doors make a door",method:"Expand and cancel",
 stmt:"For all integers a, b, c, d: (a² + b²)(c² + d²) = (ac − bd)² + (ad + bc)².",given:"a, b, c, d are integers",
 steps:[
  ["(ac − bd)² = a²c² − 2abcd + b²d².","Square of a difference",[["(ac − bd)² = a²c² − b²d².","The middle term −2abcd is missing."],["(ac − bd)² = a²c² + b²d².","Squaring a difference keeps a middle term."]]],
  ["(ad + bc)² = a²d² + 2abcd + b²c².","Square of a sum",[["(ad + bc)² = a²d² + b²c².","The middle term +2abcd is missing."],["(ad + bc)² = 2abcd.","That is only the middle term."]]],
  ["Adding, the ±2abcd cancel: the sum is a²c² + a²d² + b²c² + b²d².","Collect like terms",[["Adding, the sum is a²c² + b²d².","Four terms survive, not two."],["The middle terms double to 4abcd.","They have opposite signs."]]],
  ["a²c² + a²d² + b²c² + b²d² = (a² + b²)(c² + d²).","Factor (distributive law)",[["It equals (a + b)²(c + d)².","That has cross terms 2ab and 2cd."],["It equals a² + b² + c² + d².","The product, not the sum."]]]],
 kevin:["Does it need a, b, c, d positive?","No: it is an identity of polynomials, true for all integers, and the sign of b gives the second split.",[["Yes, squares of negatives are different.","(−x)² = x²."]]],
 dist:"Multiplying two sums of two squares mixes the parts so that the cross terms cancel: the product is again a sum of two squares, which is why products of doors are doors."},

{id:"n10w",chn:10,ref:"Theorem 10.2",title:"The pairing dance",method:"Pair each mark with its inverse",
 stmt:"If p is prime, then (p − 1)! ≡ −1 (mod p).",given:"p is an odd prime (p = 2: 1! = 1 ≡ −1)",
 steps:[
  ["Each of 1, 2, …, p − 1 has exactly one inverse among them.","Who can be undone (Theorem 6.5): gcd(x, p) = 1",[["Only the odd marks have inverses.","Every nonzero mark is coprime to the prime p."],["Each mark is its own inverse.","Only when x² ≡ 1."]]],
  ["x is its own inverse ⇔ p | (x − 1)(x + 1).","x² ≡ 1 means p | x² − 1",[["x is its own inverse ⇔ p | x.","Then x would be 0, not a mark from 1 to p − 1."],["x is its own inverse ⇔ x = 1.","Also x = p − 1 works: (−1)² = 1."]]],
  ["So x = 1 or x = p − 1.","Euclid's lemma (Lemma 5.4)",[["So x = 1 only.","p | x + 1 gives x = p − 1."],["So there are four such x.","On a prime clock there are only two (compare Corollary 7.7 for 15)."]]],
  ["The other marks split into pairs {x, x′} with xx′ ≡ 1.","Inverses are unique and x′ ≠ x",[["The other marks multiply to 0.","No nonzero marks multiply to 0 mod a prime."],["Some marks are left without a partner.","Every mark has an inverse, and only 1 and p − 1 are their own."]]],
  ["(p − 1)! ≡ 1 · (p − 1) · 1 ⋯ 1 ≡ −1 (mod p).","Clock rules (Theorem 6.2)",[["(p − 1)! ≡ 1.","The lone mark p − 1 contributes −1."],["(p − 1)! ≡ 0.","No factor is a multiple of p."]]]],
 kevin:["Does it work for p = 9?","No: 8! = 40320 ≡ 0 (mod 9), since 3 · 6 = 18. Without a prime, some marks have no inverse.",[["Yes, 8! ≡ −1 (mod 9).","8! is a multiple of 9."]]],
 dist:"On a prime clock every mark dances with its inverse, and only 1 and −1 dance alone; the pairs give 1, so the whole product is −1."},

{id:"n10s",chn:10,ref:"Corollary 10.3",title:"The square root of −1",method:"Fold Wilson's product in half",
 stmt:"Let p = 4k + 1 be prime. Then x = (2k)! satisfies x² ≡ −1 (mod p).",given:"p is prime, p = 4k + 1",
 steps:[
  ["Pair j with p − j for j = 1, …, 2k.","These cover 1 to p − 1 exactly once",[["Pair j with j + 1.","That doesn't give a square."],["Pair j with p + j.","p + j is not a mark from 1 to p − 1."]]],
  ["p − j ≡ −j (mod p).","Definition of congruence",[["p − j ≡ j.","Only when p | 2j, which never happens."],["p − j ≡ 1/j.","That is the inverse, used in Wilson, not here."]]],
  ["(p − 1)! ≡ ∏ j(−j) = (−1)^(2k) ((2k)!)² = ((2k)!)².","Clock rules; 2k minus signs",[["(p − 1)! ≡ −((2k)!)².","2k is even, so the signs cancel."],["(p − 1)! ≡ (2k)!.","Each j appears twice: once as j, once as −j."]]],
  ["((2k)!)² ≡ −1 (mod p).","The pairing dance (Theorem 10.2)",[["((2k)!)² ≡ 1.","Wilson gives −1."],["((2k)!)² ≡ 0.","No factor is a multiple of p."]]]],
 kevin:["What goes wrong for p = 4k + 3?","There are 2k + 1 pairs, an odd number of minus signs: you get ((2k + 1)!)² ≡ 1, not −1.",[["Nothing, it works the same.","The number of minus signs is odd."]]],
 dist:"Wilson's product folds in half: each j meets −j, and with an even number of minus signs the product is the square of (2k)!. Wilson says it is −1."},

{id:"n10b",chn:10,ref:"Lemma 10.4",title:"The pigeonhole box",method:"More pairs than marks",
 stmt:"Let p be prime and p ∤ x. There are u, v, not both 0, with |u|, |v| < √p and u ≡ xv (mod p).",given:"p prime, p ∤ x; m = ⌊√p⌋",
 steps:[
  ["m < √p < m + 1.","p is prime, so not a square",[["m = √p.","A prime is never a perfect square."],["m + 1 < √p.","m is the floor of √p."]]],
  ["There are (m + 1)² > p pairs (s, t) with 0 ≤ s, t ≤ m.","m + 1 > √p",[["There are m² pairs.","Each of s, t has m + 1 choices, 0 to m."],["There are exactly p pairs.","(m + 1)² is strictly bigger than p."]]],
  ["Two different pairs give the same mark s − xt (mod p).","Pigeonhole: more pairs than the p marks",[["Every pair gives a different mark.","There are more pairs than marks."],["Two pairs give the same s.","The marks of s − xt collide, not s itself."]]],
  ["u = s − s′, v = t − t′ are not both 0 and |u|, |v| ≤ m.","Differences of numbers from 0 to m",[["|u| ≤ 2m.","Both s, s′ lie in 0 … m, so the difference is at most m."],["u and v are both nonzero.","Only one of them must be; the pairs differ somewhere."]]],
  ["u − xv ≡ (s − xt) − (s′ − xt′) ≡ 0, so u ≡ xv.","Same mark, clock rules",[["u ≡ v.","The x stays: u ≡ xv."],["u − xv = 0 exactly.","Only ≡ 0 mod p."]]]],
 kevin:["Does the proof tell you which u and v?","No: pigeonhole proves they exist. The page finds them by trying v = 1, 2, … in turn.",[["Yes, u = x and v = 1.","x is usually far bigger than √p."]]],
 dist:"Put more than p pairs into the p marks of the clock and two must share a mark; their difference is a small pair (u, v) with u ≡ xv."},

{id:"n10d",chn:10,ref:"Theorem 10.5",title:"The door opens",method:"A square root of −1, then the box",
 stmt:"Every prime p ≡ 1 (mod 4) is a sum of two squares.",given:"p is prime, p ≡ 1 (mod 4)",
 steps:[
  ["There is x with x² ≡ −1 (mod p), and p ∤ x.","The square root of −1 (Corollary 10.3)",[["x² ≡ 1 (mod p).","We need −1, not 1."],["There is x with x ≡ −1.","The square must be −1."]]],
  ["There are u, v, not both 0, with |u|, |v| < √p and u ≡ xv.","The pigeonhole box (Lemma 10.4)",[["u = v = 0 works.","They must not both be 0."],["|u|, |v| < p/2.","The box gives the much smaller √p."]]],
  ["u² ≡ x²v² ≡ −v², so p | u² + v².","Clock rules (Theorem 6.2)",[["u² ≡ v².","x² is −1, not 1."],["p | u + v.","Only u² + v² is known to be a multiple of p."]]],
  ["0 < u² + v² < 2p.","Not both 0; each square is below p",[["0 ≤ u² + v² ≤ p.","Each square is below p, so the sum is below 2p."],["u² + v² < p.","Then no multiple of p would fit."]]],
  ["So u² + v² = p.","The only multiple of p strictly between 0 and 2p",[["So u² + v² = 2p.","2p is not strictly below 2p."],["So u² + v² = p².","p² is far above 2p."]]]],
 kevin:["Where does the proof use p ≡ 1 (mod 4)?","Only in the first line: for p ≡ 3 (mod 4) there is no square root of −1 (Proposition 8.5).",[["In the box.","The box works for every prime."]]],
 dist:"A square root of −1 turns u ≡ xv into p | u² + v², and the box keeps u and v so small that the multiple can only be p itself."},

{id:"n10u",chn:10,ref:"Proposition 10.6",title:"One split only",method:"Multiply the two splits, then Euclid’s lemma",
 stmt:"A prime p is a sum of two squares of positive integers in at most one way, apart from the order of the two squares.",given:"p is prime and p = a² + b² = c² + d² with a, b, c, d ≥ 1",
 steps:[
  ["(ac + bd)(ad + bc) = cd(a² + b²) + ab(c² + d²) = p(ab + cd).","Expand and regroup, then use a² + b² = c² + d² = p",[["(ac + bd)(ad + bc) = p².","Expanding gives a²cd + abc² + abd² + b²cd = p(ab + cd), not p² in general."],["(ac + bd)(ad + bc) = (ac − bd)² + (ad + bc)².","That sum of squares is p² (Lemma 10.1); the product of the two factors is p(ab + cd)."]]],
  ["So p divides ac + bd or p divides ad + bc.","Euclid’s lemma for primes (Lemma 5.4)",[["So p divides both factors.","A prime that divides a product divides at least one factor, not always both."],["So ac + bd = p.","Too early: so far we only know that p divides one of the two factors."]]],
  ["p² = (ac + bd)² + (ad − bc)² = (ad + bc)² + (ac − bd)², so ac + bd ≤ p and ad + bc ≤ p.","Two doors make a door (Lemma 10.1), with p² = (a² + b²)(c² + d²)",[["ac + bd ≤ p because a, b, c, d < √p.","That only gives ac + bd < 2p; Lemma 10.1 gives the sharper bound."],["ac + bd < p and ad + bc < p.","A factor can equal p: that is exactly what happens next."]]],
  ["Say p | ac + bd (the other case is the same with c and d swapped). Then ac + bd = p, so (ad − bc)² = 0 and ad = bc.","The only positive multiple of p that is at most p is p, and then (ad − bc)² = p² − p²",[["Then ac + bd = 2p.","The line before says ac + bd ≤ p."],["Then ac + bd = 0.","a, b, c, d ≥ 1, so ac + bd is positive."]]],
  ["gcd(a, b) = 1, so ad = bc gives a | c. In the same way gcd(c, d) = 1 gives c | a.","A common factor of a and b would divide a² + b² = p while being below p; then Euclid’s lemma (Lemma 4.1)",[["gcd(a, b) = p.","a and b are below √p, so p divides neither."],["ad = bc gives a = b.","Only the ratios match: a/b = c/d."]]],
  ["So a = c, then b² = p − a² = d² and b = d: the two splits are the same.","Positive integers that divide each other are equal",[["So a = d and b = c.","Here a | c and c | a give a = c. The swapped order comes from the other case, p | ad + bc."],["So a = c, but b and d can differ.","b² = p − a² = p − c² = d²."]]]],
 kevin:["Where does the proof use that p is prime?","In Euclid’s lemma and in gcd(a, b) = 1. For 65 = 1² + 8² = 4² + 7², the factors are 60 and 39, and 65 divides neither.",[["Nowhere: every sum of two squares splits in one way.","65 = 1² + 8² = 4² + 7² splits in two ways."],["Only in gcd(a, b) = 1.","Line 2 needs it too: Euclid’s lemma for primes."]]],
 dist:"Multiply two splits of p and p divides one of the two mixed sums; Lemma 10.1 keeps that sum at most p, so it is p itself, and that forces the two splits to be the same."},

{id:"n10q",chn:10,ref:"Theorem 10.7",title:"Which numbers are doors",method:"If: glue doors. Only if: a prime ≡ 3 (mod 4) leaves in pairs",
 stmt:"A positive integer n is a sum of two squares if and only if every prime q ≡ 3 (mod 4) appears in the factorization of n to an even power.",given:"n is a positive integer, factored into primes (Theorem 5.5)",
 steps:[
  ["If: write n = s²r, where r is a product of 2’s and primes ≡ 1 (mod 4).","Every prime ≡ 3 (mod 4) has an even exponent, so it all fits in s²",[["If: write n = s² + r.","We need a product, so that Lemma 10.1 can glue the pieces."],["If: n itself is a product of primes ≡ 1 (mod 4).","n may also contain 2 and squares of primes ≡ 3 (mod 4), like 9."]]],
  ["Each prime factor of r is a sum of two squares: 2 = 1² + 1², and each prime ≡ 1 (mod 4).","The door opens (Theorem 10.5)",[["Each prime factor of r is a perfect square.","A prime is never a perfect square; 5 = 1² + 2² is a sum of two."],["Only the primes ≡ 1 (mod 4) split; 2 does not.","2 = 1² + 1²."]]],
  ["So r = a² + b² for some integers a, b.","Two doors make a door (Lemma 10.1), once for each prime factor (and 1 = 1² + 0²)",[["So r = a² + b² only if r is prime.","Lemma 10.1 glues any number of doors: 5 · 13 = 65 = 1² + 8²."],["So r is a perfect square.","5 is not a square, but it is a sum of two."]]],
  ["Then n = s²(a² + b²) = (sa)² + (sb)².","Distributive law",[["Then n = (s + a)² + b².","s² multiplies both squares."],["Then n = s² + a² + b².","n = s²r is a product, not a sum."]]],
  ["Only if: let n = a² + b² and q ≡ 3 (mod 4) a prime with q | n. If q ∤ b, then with b′ the inverse of b, (ab′)² ≡ −1 (mod q).","Who can be undone (Theorem 6.5), then multiply a² ≡ −b² by b′²",[["Only if: q divides a or b, because q is prime.","Euclid’s lemma is about products, and a² + b² is a sum."],["If q ∤ b, then (ab′)² ≡ 1 (mod q).","a² ≡ −b², so the square is −1."]]],
  ["That is impossible, so q | b, then q | a, and q² | a² + b².","The square root of −1 exists only on prime clocks ≡ 1 (mod 4) (Corollary 10.3), then Lemma 5.4",[["So q | b, and nothing more follows.","q | b and q | a² + b² give q | a², so q | a (Lemma 5.4), and q² divides the sum."],["That is impossible, so q ∤ a² + b².","The contradiction rules out q ∤ b, not the hypothesis q | n."]]],
  ["(a/q)² + (b/q)² = n/q². Repeat until q is gone: q leaves n in pairs, so its exponent is even.","Divide both sides by q²; each round lowers q’s exponent by 2",[["So q appears in n exactly twice.","It may appear 4, 6, … times: 81 = 0² + 9²."],["So q never divides n.","9 = 0² + 3² is a sum of two squares and 3 | 9."]]]],
 kevin:["Is 90 = 2 · 3² · 5 a sum of two squares?","Yes: the only prime ≡ 3 (mod 4) is 3, to the power 2, and 90 = 3² + 9².",[["No: 3 divides 90 and 3 is not a sum of two squares.","3 divides 90 to the power 2, an even power: 90 = 3² + 9²."],["No: 90 is even.","2 = 1² + 1², and 90 = 3² + 9²."]]],
 dist:"Doors multiply, so 2, the primes in the Book and squares build every allowed n; and a prime ≡ 3 (mod 4) can divide a sum of two squares only by dividing both, so it leaves in pairs."},

{id:"n10z",chn:10,ref:"Side quest",title:"The windmill",method:"A map that undoes itself, with one fixed triple",
 stmt:"Every prime p = 4k + 1 is a sum of two squares (Zagier’s one-sentence proof).",given:"p = 4k + 1 is prime; S is the set of triples of positive integers (x, y, z) with x² + 4yz = p; the windmill map sends S to itself, undoes itself, and fixes only (1, 1, k)",
 steps:[
  ["S is finite and not empty.","x² < p and 4yz < p bound x, y and z; and 1 + 4 · 1 · k = p puts (1, 1, k) in S",[["S is infinite.","x, y, z are positive and x² + 4yz = p bounds each of them."],["S is empty.","(1, 1, k) is in S: 1 + 4k = p."]]],
  ["The windmill pairs each triple other than (1, 1, k) with a different triple.","A map that undoes itself sends t to t′ and t′ back to t, and t′ ≠ t when t is not fixed",[["The windmill pairs every triple with itself.","Only a fixed triple is its own partner, and there is just one."],["The windmill pairs (1, 1, k) with (1, k, 1).","(1, 1, k) is fixed: it has no partner."]]],
  ["So S has an odd number of elements.","Pairs plus one fixed triple: 2m + 1",[["So S has an even number of elements.","The fixed triple is left over."],["So S has exactly one element.","Only one triple is fixed; the others come in pairs."]]],
  ["The swap (x, y, z) ↦ (x, z, y) also sends S to itself and undoes itself, so it fixes an odd number of triples: at least one.","An odd set cannot be split completely into pairs",[["The swap fixes no triple.","Then S would split into pairs, and S is odd."],["The swap fixes exactly the triple (1, 1, k).","Only when k = 1. The swap fixes the triples with y = z."]]],
  ["A triple fixed by the swap has y = z, so p = x² + 4y² = x² + (2y)².","Fixed by the swap means (x, z, y) = (x, y, z)",[["A fixed triple has x = y, so p = x² + 4xz.","The swap keeps x and exchanges y and z."],["So p = x² + 2y².","4y² = (2y)²."]]]],
 kevin:["Where does the proof use that p = 4k + 1 is prime?","In the facts given about the windmill: (1, 1, k) is in S because p = 4k + 1, and it is the only fixed triple because a fixed triple has p = x(x + 4z), which forces x = 1 when p is prime.",[["Nowhere: the argument works for every number.","For 21 = 4 · 5 + 1 the windmill fixes two triples, (1, 1, 5) and (3, 3, 1), and 21 is not a sum of two squares."]]],
 dist:"A map that undoes itself with a single fixed triple shows the set is odd; then the simple swap must also have a fixed triple, and that triple is the split."}
];
