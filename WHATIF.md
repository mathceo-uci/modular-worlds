# "What if?" labs: how to add one to a chapter

`whatif.js` + `whatif.css` are a reusable engine. Chapter 1 (`whatif-ch1.js`, the Book of Water) is the first example; copy it.

## What students do

**Change a rule** mode: (1) pick a card that changes one condition (or two, in the Challenge row), (2) conjecture the new set's form and smallest member, (3) watch examples fill a number grid whose columns show remainders (2, 3, 4 or 6 columns), (4) compare with what they predicted and revise, (5) open the explanation one step at a time.

**Which rule wrote this page?** mode: see the first members of a set and pick the rule that made it. When two rules make the same set, students are told and asked to find the second rule.

Each rule can carry an optional `pic` (an SVG string, an {en, es} pair, or a function of the language) shown under its card; whatif-ch1.js draws molecules this way.

Labels are EN/ES (button in the top right; the choice is remembered in the browser). There are no timers, scores or ability labels. Filled cells show a ★ and screen-reader text as well as color, and the animation is skipped when the reader prefers reduced motion.

## Adding a lab

1. In the chapter's `<head>`: `<link rel="stylesheet" href="whatif.css">`
2. Where the lab goes: `<div class="wi" id="whatif-NAME"><p class="small">This lab needs JavaScript.</p></div>`
3. After `book.js`: `<script src="whatif.js"></script>` and your config file, for example `whatif-ch7.js`.

```js
MW.whatIf(document.getElementById('whatif-NAME'), {
  id: 'NAME',                     // unique on the page (used in element ids)
  max: 72,                        // grid shows 1..max; 72 divides evenly by 2, 3, 4, 6
  cols: [2, 3, 4, 6], defaultCols: 4,
  setName: { en: 'Book', es: 'el nuevo Libro' },   // EN noun; ES with article
  intro: { en: '…', es: '…' },    // HTML allowed
  base:  { en: '…', es: '…' },    // the original rule
  rules: [
    { id: 'base', group: 'base', title: {en, es}, desc: {en, es}, make },        // only used in reverse mode
    { id: 'x', group: 'one', title: {en, es}, desc: {en, es}, make, why: { en: [steps], es: [steps] } },
    { id: 'y', group: 'two', … }                                                  // Challenge row
  ],
  reverse: { options: ['base', 'x', …], pages: ['x', …] }  // pages are shown in this order
});
```

`make(max)` returns every example up to `max` as `{ w: number, show: '2 + 5 + 4' }`; `show` must be plain text and is displayed as `show = w`. The engine builds the set from the `w` values, so the conjecture check and the "same page" detection are exact up to `max`. Each `why` step is HTML (use `<i class="v">x</i>` for variables). Write the general argument there: the grid only shows evidence up to `max`.

Check the math with Node before shipping: load the config with a stub `window.MW.whatIf` that captures it, and compare each rule's set with the formula in its explanation.
