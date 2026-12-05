# Modular Worlds web book

A playful first course in number theory for undergraduates (UCI Math CEO). One HTML page per chapter, shared `book.css` and `book.js`.

- `index.html` cover and contents
- `ch0.html`–`ch8.html` chapters (Week 1 = Ch 0, Week 2 = Ch 1 + Ch 2, Week 3 = Ch 3) (Explore, Prophecies, Theory, Arena, Culture, Problems, Code quest, Logbook)
- `spinner.html` + `spinner.js` the Spinner Calculator (EN/ES): pick n, watch a pin walk a + b, a − b, and hop a × b around the wheel; `?n=6&a=8&op=add&b=9` presets it
- `lab.html` the Proof Lab: bench recipes (flasks and moves, in `lab.html`) and notebook recipes (one per remaining theorem of Ch 0–8, data in `lab-notebook.js`: each step is a statement, its reason and wrong lines with Kevin's feedback). `lab.html#ch5` opens a chapter's recipes, `lab.html#r=n5f` one recipe
- `guide-w3.html` instructor guide for Week 3
- Python cells run with Pyodide 0.26.4 (loaded on first Run)
- Search: every page that loads `book.js` gets a Search button in its top bar (also `/` or Ctrl+K). `search.js` and `search-index.js` load only when search is first opened. The index covers every page in the root folder, including text the pages build with JavaScript; it is rebuilt by `node tools/build-search-index.mjs` (needs Playwright with Chromium), and a GitHub Action rebuilds it on every push to `main`, so new chapters are found as soon as they merge. EN/ES interface (`mw-lang`, shared with the What-if labs); accents don't matter; Spanish math words also find their English twins. `?search=word` on any page opens search with that word. Add `data-nosearch` to anything that should stay out of the index (hidden answers, `.reveal`, are left out already).
- Travel journal (pilot): `journal.js` (loaded by `book.js` on every page) keeps a per-student journal in the browser's localStorage (`mw-journal`, no login) and adds a Journal button to the top bar. It stamps chapter and room visits, the field-guide creature, episode and ship's log videos, activities tried (first use of anything inside a section with an `h2`), sections reached and right Check-yourself answers; puzzles call `MW.stamp('solved', id, {en, es})`. `journal.html` shows it all (EN/ES) with notes per island, the Vault cards, labs and rooms, and lets students print it to hand in, download or copy a travel code to move devices (every `mw-*` key travels, merged, nothing lost), or clear a shared computer. No timing and no ranking: stamps only say a place was visited.
- Asset stamps: every page links its local scripts and styles with a content stamp (`puzzles.js?v=3f2a9c01be`), so a browser that cached an old script fetches the new one as soon as the file changes. Run `node tools/stamp-assets.mjs` after editing any `.js` or `.css` (the same GitHub Action also runs it on every push to `main`). Without stamps, an old cached `puzzles.js` meeting a newer `games.html` once left the Puzzles tables empty.

Course plan: https://claude.ai/artifact/B1MGkyU4A1YcAEiyVNKjuX
