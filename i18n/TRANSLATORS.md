# Instructions for translators of the language editions

You are translating part of "Modular Worlds", a playful undergraduate number theory web book (UCI Math CEO), into your language (es = Latin American Spanish, it = Italian, pt = Brazilian Portuguese). You are one of several translators working in parallel on different files, so touch ONLY the catalog files named below.

Repository: /home/user/modular-worlds (already checked out; do not use git, do not commit, do not push).
Read first: /home/user/modular-worlds/i18n/GLOSSARY.md (voice, fixed terms, names that stay in Spanish, number formats). Follow it exactly so all translators agree.

How the system works: the English pages are the source. Each file's translatable text is in a catalog, i18n/<lang>/<file>.json: a JSON list of entries {"en": ..., "tr": null|..., "k": "seg"|"attr"|"js"}.
- seg = the inner HTML of one block of text (paragraph, list item, caption, heading, link list...). Keep every HTML tag and attribute EXACTLY (same tags, same attributes, same order is best); translate only the text between tags. Never translate href/id/class values.
- attr = the value of alt, aria-label, title, placeholder, data-hint (a hint), data-show (the answer shown), data-msg, data-a (the expected typed answer when it is a word: yes/no → es sí/no, it sì/no, pt sim/não; make it match how the question's label asks).
- js = a string literal from a script. Keep escapes (\', \n, ’) as written, keep {placeholders} and ${...} exactly. Template literals are split at each ${...}, so an entry can be a FRAGMENT of a sentence (" full laps", "Answer: "): translate it so it reads right when joined with its neighbours. Keep any leading/trailing space. To see context, grep the source file (e.g. grep -n "full lap" /home/user/modular-worlds/spinner.js).
- Some js entries are not visible text (code tokens, CSS classes, key names, selector fragments like '-rule" value="', or text that is ALREADY Spanish because the widget has a built-in Spanish mode). Set those to null in your fill file: null means "keep the original on purpose". When unsure whether a string is shown to readers, look at the source; if it is shown, translate it.
- Python code inside pages is not in the catalogs; leave code alone.

Tools (run from /home/user/modular-worlds):
  python3 tools/i18n.py todo <lang> <file> 0 80        # next 80 untranslated entries as JSON lines with their index "i"
  python3 tools/i18n.py fill <lang> <file> /tmp/<lang>-<file>-N.json   # your translations: {"<i>": "<translation or null>", ...}
  python3 tools/i18n.py check <lang> <file>            # must end with "0 problems"
Workflow per file: todo → write a fill JSON (use a small python or heredoc; make sure it is valid JSON, escape " inside strings) → fill → read the warnings and fix them with another fill → repeat until todo says 0 left → check. Work in batches of 40–100 entries. If a catalog file for this language does not exist, skip that file (it needs no translation).
NEVER run "tools/i18n.py extract" or "build", never edit English pages, scripts or other catalogs; other translators are writing other files at the same time.

Quality bar: natural, idiomatic your language (es = Latin American Spanish, it = Italian, pt = Brazilian Portuguese) that a native-speaking undergraduate enjoys reading, faithful to the meaning and the math, same warmth and humor, same length roughly. Story dialogue should sound like real young people. Keep proper names per the glossary (El Gran Pesado stays El Gran Pesado). Keep numbers and formulas identical (except thousands separators per the glossary). Keep "(mod 12)". For video captions follow the glossary note about narration language.
Spanish only: many Spanish entries are already filled (from the earlier bilingual book); leave them. The Spanish edition runs the bilingual widgets in Spanish mode, so several scripts have no Spanish catalog at all: skip them.

Your language and files are given in your task message.

When finished, reply in at most 120 words: the files done, entries translated, anything you set aside or were unsure of (with entry indexes), and any glossary term you think should change. Do not paste translations.

## Second pass (short pieces)
After the first pass the extractor also picks up short pieces that scripts glue into sentences: lone words such as " of ", "s" (a plural ending), 'way' / 'ways', "-clock", " divides ". For each one, open the source around it (grep -n with the exact text, look 2–3 lines around) and see the whole sentence the code builds, including the entries already translated next to it. Translate the piece so the WHOLE sentence reads naturally in your language. Plural endings: the code adds "s" in English; give your language's ending if it works ("s" in es/pt is often right; in Italian set it to "" when the plural form is handled by neighbouring words, or rewrite the neighbouring entry). If a neighbouring entry you already translated now reads wrong, re-fill it too (fill accepts any index). If a piece is a code token (compared, used as a key or a class), set null.
