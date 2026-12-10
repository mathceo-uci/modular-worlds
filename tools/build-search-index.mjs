#!/usr/bin/env node
/* Build search-index.js for the whole book.
 *
 * Opens every page of the book in headless Chromium (so text that pages build with
 * JavaScript, such as prophecy cards, problems and game rules, is indexed too), cuts each
 * page into sections at its headings, and writes search-index.js (window.MW_SEARCH_INDEX).
 *
 * Usage:   node tools/build-search-index.mjs          (from the repository root)
 * Needs:   playwright with Chromium (npm i playwright && npx playwright install chromium)
 *
 * Any new *.html page in the root is picked up automatically. Redirect stubs (pages that
 * only forward to another page) are skipped, and so are pages listed in SKIP below.
 */
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = resolve(process.argv[2] || '.');
const OUT = join(ROOT, 'search-index.js');
const SKIP = new Set(['search.html']);

/* Page groups shown as tags in the results (EN / ES). */
function kindOf(file) {
  if (file === 'index.html') return 'Contents';
  if (/^ch\d+\.html$/.test(file)) return 'Chapter';
  if (/^guide/.test(file)) return 'Instructors';
  if (/^(lab|field|practice)\.html$/.test(file)) return 'Lab';
  return 'Room';
}

const files = readdirSync(ROOT)
  .filter(f => f.endsWith('.html') && !SKIP.has(f))
  .filter(f => !/location\.replace\(/.test(readFileSync(join(ROOT, f), 'utf8').slice(0, 2000)))
  .filter(f => !/-print\.html$/.test(f))
  .sort((a, b) => {
    const ca = a.match(/^ch(\d+)\.html$/), cb = b.match(/^ch(\d+)\.html$/);
    if (a === 'index.html') return -1; if (b === 'index.html') return 1;
    if (ca && cb) return ca[1] - cb[1]; if (ca) return -1; if (cb) return 1;
    return a.localeCompare(b);
  });

/* Runs inside each page: returns {title, lang, sections:[{h, a, t, l}]} */
function extract() {
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'NAV', 'SVG', 'CANVAS', 'TEXTAREA', 'PRE', 'BUTTON', 'SELECT', 'OPTION', 'VIDEO', 'AUDIO', 'DIALOG']);
  /* Hidden answers and live feedback are never indexed (no spoilers in result snippets). */
  const SKIP_SEL = '.reveal, .fb, .settle, .st, [aria-live], [data-nosearch], .mw-search-ui';
  /* Sections and bands start a new search section even before their first heading. */
  const BREAK_SEL = 'section[id], header[id], article[id], [role=tabpanel][id]';
  const HEAD = /^H[1-4]$/;
  const BLOCK = /^(P|LI|DIV|SECTION|HEADER|ARTICLE|ASIDE|DETAILS|SUMMARY|FIGURE|FIGCAPTION|TABLE|TR|TD|TH|BLOCKQUOTE|DD|DT|OL|UL|H[1-6]|BR|FIELDSET|LEGEND|LABEL|MAIN|FOOTER)$/;
  const ANCHOR_SEL = 'section[id],header[id],article[id],aside[id],details[id],main[id],footer[id],[role=tabpanel][id],div.box[id],div.card[id]';
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const pageLang = (document.documentElement.lang || 'en').slice(0, 2);
  const isEs = l => /^es/i.test(l || '');
  const sections = [];
  /* Each section keeps two texts: en (shared text + English-only spans) and es (shared text +
     Spanish-only spans). Pages that show both languages with <span lang="en">/<span lang="es">
     (like the Puzzles tab) then get a Spanish heading and snippet too. */
  const blank = (o = {}) => ({ h: '', he: '', p: '', top: '', a: '', en: [], es: [], hasEs: false, ...o });
  let cur = blank();
  let lastTop = '', lastTopEs = '';
  const headIn = (el, wantEs) => {
    const c = el.cloneNode(true);
    c.querySelectorAll('.path, .sr-only, [aria-hidden=true], .std-k').forEach(x => x.remove());
    c.querySelectorAll('.std').forEach(x => x.before(' · '));
    c.querySelectorAll('[lang]').forEach(x => { if (isEs(x.getAttribute('lang')) !== wantEs) x.remove(); });
    c.querySelectorAll('[lang], [class*=tag]').forEach(x => { x.before(' '); x.append(' '); });
    return clean(c.textContent);
  };
  const pathOf = el => { const b = el.querySelector('.path'); return b ? clean(b.textContent) : ''; };
  const flush = () => {
    const t = clean(cur.en.join('')), te = clean(cur.es.join(''));
    if (t || cur.h) sections.push({ h: cur.h, he: cur.he !== cur.h ? cur.he : '', p: cur.p, top: cur.top, topEs: cur.topEs, a: cur.a, t, te: cur.hasEs && te !== t ? te : '' });
  };
  const anchorFor = el => el.id || (el.closest(ANCHOR_SEL) || {}).id || '';
  const push = (s, lng) => {
    if (lng === null) { cur.en.push(s); cur.es.push(s); }
    else if (isEs(lng)) { cur.es.push(s); if (s.trim()) cur.hasEs = true; }
    else cur.en.push(s);
  };
  function walk(node, lng) {
    if (node.nodeType === 3) { push(node.nodeValue, lng); return; }
    if (node.nodeType !== 1) return;
    const el = node;
    const tag = el.tagName.toUpperCase();
    /* Rich buttons (cards with a title and a statement, like Proof Lab claims) are content. */
    const richButton = tag === 'BUTTON' && el.children.length > 0 && clean(el.textContent).length > 20;
    if ((SKIP_TAGS.has(tag) && !richButton) || el.matches(SKIP_SEL)) return;
    if (el.getAttribute('aria-hidden') === 'true' || tag === 'IMG') return;
    if (el.hasAttribute('lang')) lng = el.getAttribute('lang');
    if (HEAD.test(tag)) {
      flush();
      const top = /^H[12]$/.test(tag);
      cur = blank({ h: headIn(el, false), he: headIn(el, true), p: pathOf(el), a: anchorFor(el) });
      if (cur.he !== cur.h) cur.hasEs = true;
      cur.top = top ? '' : lastTop; cur.topEs = top ? '' : lastTopEs;
      if (top) { lastTop = cur.h; lastTopEs = cur.he; }
      return;
    }
    if (el.matches(BREAK_SEL)) { flush(); cur = blank({ a: el.id, top: lastTop, topEs: lastTopEs }); }
    const block = richButton || BLOCK.test(tag) || el.hasAttribute('lang') || (el.parentElement && el.parentElement.tagName === 'BUTTON');
    if (block) push(' ', null);
    for (const c of el.childNodes) walk(c, lng);
    if (block) push(' ', null);
  }
  walk(document.body, null);
  flush();
  const out = sections.filter((s, i) => s.t || s.h || !i);
  return { title: clean(document.title), lang: pageLang, sections: out };
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
/* Stay offline: block fonts, Pyodide and anything not on disk. */
await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());

const cut = t => t.length > 6000 ? t.slice(0, 6000) + '…' : t;
const pages = [];
for (const f of files) {
  const page = await ctx.newPage();
  page.on('pageerror', e => console.warn(`  [${f}] page error: ${e.message}`));
  await page.goto(pathToFileURL(join(ROOT, f)).href, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(300);
  const data = await page.evaluate(extract);
  await page.close();
  const sections = data.sections
    .map(s => ({
      h: s.h, ...(s.he ? { he: s.he } : {}),
      ...(s.top && s.top !== s.h ? { c: s.top } : {}), ...(s.topEs && s.topEs !== s.top && s.topEs !== s.he ? { ce: s.topEs } : {}),
      ...(s.p ? { p: s.p } : {}), a: s.a, t: cut(s.t), ...(s.te ? { te: cut(s.te) } : {})
    }))
    .filter(s => s.h || s.t);
  pages.push({ u: f, title: data.title, k: kindOf(f), ...(data.lang !== 'en' ? { l: data.lang } : {}), s: sections });
  console.log(`${f.padEnd(28)} ${String(sections.length).padStart(3)} sections  ${data.title}`);
}
await browser.close();

const body = JSON.stringify({ v: 1, pages });
const js = `/* Generated by tools/build-search-index.mjs. Do not edit by hand: run\n   node tools/build-search-index.mjs\n   after changing any page. */\nwindow.MW_SEARCH_INDEX=${body};\n`;
writeFileSync(OUT, js);
console.log(`\nWrote ${OUT}: ${pages.length} pages, ${pages.reduce((n, p) => n + p.s.length, 0)} sections, ${(js.length / 1024).toFixed(0)} KB`);
