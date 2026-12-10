// Checks the Creature Court cases (court-cases.js): every case loads, has one correct treaty,
// the bench never throws, true claims never get a counterexample on thousands of random
// inputs, and each false claim breaks on a known witness.   node tools/check-court.mjs
import { readFileSync } from 'node:fs';
globalThis.window = globalThis;
new Function(readFileSync('court-cases.js', 'utf8'))();
const { CASES } = window.MW.court;
const W = { // witnesses for the false claims (as shown, after the A/B swap in court-cases.js)
  odd: { B: { a: 3, b: 5 } }, square: { B: { n: 2 } }, remainder: { A: { n: -17, d: 5 } }, book: { B: { a: 9, b: 13 } },
  lcm: { B: { a: 4, b: 6, c: 12 } }, coprime: { B: { a: 6, b: 5, c: 9 } }, three: { B: { a: 2, b: 2, c: 2 } },
  bezout: { A: { x: -4, y: 3 }, B: { x: 1, y: 1 } }, sixnine: { B: { n: 100 } }, euclid: { A: { a: 6, b: 4, c: 9 } },
  one: { A: { n: 1 }, B: { n: 1 } }, euclidplus: { A: { k: 6 }, B: { k: 6 } }, patterns: { A: { n: 40, p: 2 }, B: { n: 1, p: 11 } },
  cancel: { A: { m: 12, c: 4 }, B: { m: 7, c: 3 } }, half: { B: { m: 12, a: 2 } }, zero: { A: { m: 12, a: 3, b: 4 } },
  sync: { A: { m: 12, n: 18, r: 1, s: 2 } }, broods: { A: { a: 12, b: 18 } }, fermat: { A: { n: 341, a: 2 } },
  sqrt1: { A: { n: 8 } }, exponent: { A: { a: 2, e: 5, m: 3 } }, tide: { B: { p: 3, q: 11, e: 5 } }
};
const right = { A: ['A', 'both'], B: ['B', 'both'] };
let bad = 0; const ids = new Set();
const T = (...a) => a[0];
for (const c of CASES) {
  if (ids.has(c.id)) { console.log('duplicate id', c.id); bad++; } ids.add(c.id);
  if (c.treaty.filter(t => t.ok).length !== 1) { console.log(c.id, 'treaty needs exactly one ok'); bad++; }
  for (const t of c.treaty) if (!t.ok && !t.fb) { console.log(c.id, 'distractor without feedback'); bad++; }
  const seen = { A: 0, B: 0 };
  const run = v => { const r = c.test(v, T); for (const k of ['A', 'B']) { if (!['ok', 'no', 'na'].includes(r[k][0])) throw new Error('status'); if (r[k][0] === 'no') seen[k]++; } return r; };
  run(Object.fromEntries(c.vars));
  for (let i = 0; i < 3000; i++) run(c.gen());
  for (const k of ['A', 'B']) {
    const isRight = right[k].includes(c.verdict);
    if (isRight && seen[k]) { console.log(c.id, k, 'is meant to be right but got', seen[k], 'counterexamples'); bad++; }
    if (!isRight) {
      const w = W[c.id] && W[c.id][k];
      if (!w) { console.log(c.id, k, 'false claim without witness'); bad++; continue; }
      const r = c.test(w, T); if (r[k][0] !== 'no') { console.log(c.id, k, 'witness does not break it', r[k]); bad++; }
    }
  }
}
console.log(CASES.length, 'cases;', bad ? bad + ' problems' : 'all good');
process.exit(bad ? 1 : 0);
