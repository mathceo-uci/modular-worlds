// Adds a content stamp (?v=<first 10 hex of sha256>) to every local .js and .css file
// that a root page links with src= or href=, e.g. src="puzzles.js?v=3f2a9c01be".
// A browser that cached an older copy of a script then fetches the new one as soon as
// the file changes, so a new page never runs with an old script (that mismatch once
// emptied the Puzzles tables in the web book). Safe to run any number of times:
// a stamp only changes when its file changes.
//   node tools/stamp-assets.mjs        (from the repository root)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const stamps = new Map();
const stamp = f => {
  if (!stamps.has(f)) stamps.set(f, createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10));
  return stamps.get(f);
};
let changed = 0;
// Scripts that load another local script by name ('journal.js?v=...' in book.js) get the same
// stamp, before the pages are stamped, so a change to the loaded script also changes book.js.
for (const js of readdirSync('.').filter(f => f.endsWith('.js'))) {
  const before = readFileSync(js, 'utf8');
  const after = before.replace(/(['"])([\w.-]+\.js)\?v=[0-9a-f]+\1/g,
    (all, q, file) => existsSync(file) && file !== js ? `${q}${file}?v=${stamp(file)}${q}` : all);
  if (after !== before) { writeFileSync(js, after); changed++; stamps.delete(js); }
}
for (const page of readdirSync('.').filter(f => f.endsWith('.html'))) {
  const before = readFileSync(page, 'utf8');
  const after = before.replace(/\b(src|href)="([\w.-]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"/g,
    (all, attr, file) => existsSync(file) ? `${attr}="${file}?v=${stamp(file)}"` : all);
  if (after !== before) { writeFileSync(page, after); changed++; }
}
console.log(`Stamped ${stamps.size} files; ${changed} pages changed.`);
