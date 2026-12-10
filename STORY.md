# Modular Worlds: the story arc

A light adventure runs under the math. Agreed with Andrés on Dec 4, 2026 (proposal doc: https://claude.ai/artifact/7NAc3qSmegr3onk1GQVgDn).
The text for Chapters 0–8 lives in `story/content.py`; `python3 story/inject.py` puts it into the chapter pages and `python3 story/check.py` checks every number.

## Rules for the story

- The story never blocks the math. Theorems, proofs and Core exercises stay story-free. Every plot puzzle is an ordinary exercise, and the next chapter's recap states its answer.
- The math does the plot work: every turning point is solved by that chapter's theorem.
- About 300–400 words of story per chapter, in fixed slots (below). English and Spanish.
- No new characters in the art until the college-age cast exists in the video engine. Creatures are fine.

## Prologue (Dec 7, 2026)

"Prologue: The Puddle" opens Chapter 0 (`#prologue`, between `<!-- prologue -->` markers, above the Chapter 0 header; it is hand-written in ch0.html, not injected, so `story/inject.py` leaves it alone). It sets up the premise before Episode 0: the six in the rain, the puddle, the dock, the letter (the Vault, 18,980 days, seven cards opened by proof, proved = solid / believed = fog; it does NOT say when the door opens, so the day-70 deadline still lands in Chapter 7), the grey fog island, the posters of El Gran Pesado, and a "Who's aboard" list (one line per crew member, plus what the town says about him).
Two quiet seeds, kept on purpose (Andrés, Dec 7): the letter's wax seal shows 2, 3, 5, 7, 11, 13 (the numbers on his mask, his 1974 crew's seal; paid off in Chapter 8), and the fisherman's "He had a crew once, they say."
Art: `artsrc/prologue.py` → `art/prologue1.jpg` … `prologue5.jpg` (no crew in them). Video: `video/prologue-en|es.mp4`, made by `mwprologue.py` in the video engine; Ana narrates alone.

## Slots in each chapter

| Slot | Where | Length |
|---|---|---|
| Recap ("Last time") | under the chapter's lede | one sentence, EN + ES |
| Landing scene | the existing episode scene, unchanged | as is |
| Story problem (optional) | end of Problems, `.storyp` box | 60–100 words + 2–4 questions |
| Ship's log | new `#shiplog` band after the Logbook | 120–180 words, first person, narrator rotates |
| Field guide | beside the ship's log | one creature, its rule, 2–3 questions, one watercolor |

## Premise

Six first-year students who have never met step into the same rain puddle on campus and wake on the dock of Mojadito with the same letter. Phones say No Service. Oxygen weighs 5, nitrogen 7, hydrogen any even number.

**World rule:** what is proved becomes solid; what is believed without proof turns to fog. Islands that trust false prophecies go grey (the map's pale islands); proofs bring their color back. The Hilbert Market sells comfortable lies.

**Quest and clock:** the door home is the Vault on the last island. It opens once per Calendar Round (18,980 days, about 52 years) for a crew whose seven Vault cards were all opened honestly. A guessed card jams the lock for another Round. The door opens on day 70 of the voyage (one quarter); in Chapter 7 the crew finds 21 days are left.

## Cast

- **Ana** leader, refuses to leave anyone behind. **Kevin** skeptic, first to accuse. **Lucía** chemist, sees the trick in the rules. **Mateo** careful counter. **Sofía** always writing (the red herring).
- **Diego** the spy. Wants home most; trades the crew's proofs to the Market for a ticket home. Caught in Chapter 5 by the wax seals; redeems himself in Chapters 6 and 9.
- **El Gran Pesado** = **Ernesto "Neto" Peña**, a first-year student stranded in fall 1974. His crew had six cards opened; he bought a counterfeit proof of V7 from the Market and paid with his crew's notes. The lock jammed. His mask carries his old crew's seal numbers 2, 3, 5, 7, 11, 13. "Nobody passes alone" is his penance. Unmasked in Chapter 8.
- **The Keepers of Water and Ammonia** and **the lighthouse keeper** are his 1974 crewmates. The torn signature in the Keepers' logbook is his.
- King Mojul and Princess Gotita (from M6) appear in Chapter 1 only.

## Beats

| Ch | Math | Beat | Plot puzzle | Cliffhanger |
|---|---|---|---|---|
| 0 | parity | six strangers pass together | — | a paper student ID from 1974 |
| 1 | division algorithm, Book | proof lifts fog | — | "the last crew that sealed a Vault here was in 1974" |
| 2 | gcd, lcm | the Keepers' Books meet | — | CREW OF '74, one signature torn out |
| 3 | Euclid, Bézout | a calculator engraved E.P. | — | the Market sells the crew's own balance |
| 4 | Frobenius | the leak | ferryman's list contains Mateo's slip (12 = 5 + 7) | "a man on the dock says the Market sells tickets home" |
| 5 | unique factorization | **spy = Diego** | seals 78, 195, 231, 429, gcd 3 | "How much did they ask?" |
| 6 | congruences, inverses | Diego opens the last gate alone and waits | 7x ≡ 3 (mod 12), x = 9; 4x ≡ 3 has no solution | "Somebody once didn't wait." |
| 7 | CRT | **deadline**: 21 days | (100, 350) → (121, 6) is 21 days; (121, 7) never happens | "Fifty-two years. I know exactly how long that is." |
| 8 | Fermat, liars | **unmasking**: Neto | 341 = 11·31 passes base 2, fails base 3 | the keeper hands over the Market's public key |
| 9 | RSA, Diffie–Hellman | Diego opens his ticket in front of everyone | Diego's ticket and Neto's 1974 ticket share a prime: gcd(n₁, n₂) factors both (toy: 3233 = 61·53 and 4331 = 61·71). Both decrypt to the same counterfeit "proof" of V7 | three days left, one card unopened, nothing to buy |
| 10 | sums of two squares | the crew proves V7 together; real weights return (water 18) | the door is a circle on a tiled floor with radius² a Book prime; it meets tile corners exactly when p is a sum of two squares (2029 = 2² + 45²) | ending below |

**Ending:** the Vault admits the crew and, because nobody passes alone, Neto goes through with them. Rain on campus: one night has passed for the six, 52 years for him. An old man in a raincoat folds a mask into his pocket.

## Creatures (field guide)

| Ch | Creature | Rule | Picture |
|---|---|---|---|
| 0 | Parejitos | fireflies glow only in pairs | 7 pairs + 1 dark |
| 1 | Gotitas | merge only in groups k ≡ 1 (mod 4) | 9, 13, 17, 9, 13 → 61 |
| 2 | Amonitas | chambers 13, 19, 25, …; shell weight 3n² + 10n, in the Book iff n odd | 13 + 19 + 25 = 57 |
| 3 | Spark beetles | carry 5 or 7, in or out | 3 in, 2 out: net 1 |
| 4 | Change crabs | eat fives and sevens, never give change | 5 + 5 + 7 + 7 = 24 |
| 5 | Stone goats | boulders crack into one herd of primes | 64 → six 2s |
| 6 | Clock crabs | step s on an m-dial reaches multiples of gcd(m, s) | step 8 on 12: 0, 4, 8 |
| 7 | Calendar cicadas | real 13- and 17-year broods (together 1803, 2024, 2245) | 13, 17, 221 |
| 8 | Lamp moths | follow powers on the 13-ring | ×3: 1, 3, 9 |
| 9 | Tide jellies | carry m³ on the 33-clock; the 7th tide brings them home | 2→8, 4→31, 5→26 |
| 10 | Ring snails | crawl the circle of radius² n and mark every tile corner on it | 5: 8 dots, 25: 12, 21: none |

Art: `artsrc/creatures.py` (watercolor toolkit), output `art/creature0.jpg` … `creature10.jpg`.

## Chapter 10 and the ending (Dec 10, 2026)

Plan doc: https://claude.ai/artifact/JdK61Mfy6hB3BNy4XBiL46 (ending written first). Ana narrates the last log (she also narrates the prologue). Mateo's 1037 is (2·507)! mod 2029, the square root of −1 from Corollary 10.3; Lucía's box is Thue's lemma (Lemma 10.4), row v = 2 gives 1037·2 ≡ 45; the door touches 8 corners. The story problem shows the Market's 1974 "proof" drew the corner (10, 43), but 10² + 43² = 1949.

Plants added in earlier chapters: 2029 on the Vault door (Ch 1 spot caption) and in Ch 6's "What it opens"; Lucía's "water weighs 18 at home" (Ch 1 log); "it hasn't rained once since the puddle" (Ch 4 log). Already planted: Sofía copies every proof (Ch 3, Ch 5 logs), Ana goes back for people, Diego wants home, Mateo counts, Kevin doubts. The log1/log4 videos were re-rendered with those sentences (Dec 10 2026), and log10/prob10 were made the same day.

## Ship's log videos (Dec 4, 2026)

Each chapter's ship's log is also a narrated video, in English and Spanish (`video/log<n>-en.mp4`, `video/log<n>-es.mp4`, 720p; posters `.jpg`). They are made from `story/content.py` by `mwlog.py` in the video engine (mathceo-uci/mathceo-video-engine): the narrator's voice over the chapter's watercolors, captions on screen, El Gran Pesado's quotes in his own voice, math cards for Chapters 5–7. `story/inject.py` embeds a video only when its file exists, so Chapters 9–10 get theirs when the logs are written and rendered (`python3 mwlog.py all 9 10` after updating the engine's `mwart/logs/story.json`).

