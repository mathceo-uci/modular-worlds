# Modular Worlds web book

A playful first course in number theory for undergraduates (UCI Math CEO). One HTML page per chapter, shared `book.css` and `book.js`.

- `index.html` cover and contents
- `ch0.html`–`ch8.html` chapters (Week 1 = Ch 0, Week 2 = Ch 1 + Ch 2, Week 3 = Ch 3) (Explore, Prophecies, Theory, Arena, Culture, Problems, Code quest, Logbook)
- `spinner.html` + `spinner.js` the Spinner Calculator (EN/ES): pick n, watch a pin walk a + b, a − b, and hop a × b around the wheel; `?n=6&a=8&op=add&b=9` presets it; `?simple=1` is the Remainder Wheel (one integer, no operations, linked from Ch 0 mod 3); Compare spins the reduced numbers on a second wheel
- `guide-w3.html` instructor guide for Week 3
- Python cells run with Pyodide 0.26.4 (loaded on first Run)
- Search: every page that loads `book.js` gets a Search button in its top bar (also `/` or Ctrl+K). `search.js` and `search-index.js` load only when search is first opened. The index covers every page in the root folder, including text the pages build with JavaScript; it is rebuilt by `node tools/build-search-index.mjs` (needs Playwright with Chromium), and a GitHub Action rebuilds it on every push to `main`, so new chapters are found as soon as they merge. EN/ES interface (`mw-lang`, shared with the What-if labs); accents don't matter; Spanish math words also find their English twins. `?search=word` on any page opens search with that word. Add `data-nosearch` to anything that should stay out of the index (hidden answers, `.reveal`, are left out already).

Course plan: https://claude.ai/artifact/B1MGkyU4A1YcAEiyVNKjuX
