#!/usr/bin/env python3
"""Standard names beside story names.

The book gives many ideas a story name (crates, clocks, the lamp that comes home).
This tool puts a small "standard name" tag next to each one, the first time it
appears, and writes glossary.html, the table of story names and standard names.

  python3 tools/std_names.py apply      # add the tags to the chapters (idempotent) and write glossary.html
  python3 tools/std_names.py fill       # after `tools/i18n.py extract`: translate the new and changed
                                        # catalog entries (tag + glossary page) for es, it, pt

To add a term: add a row to TERMS (page, the heading text or HTML it follows, slug,
en, es, it, pt), then run apply, i18n extract, fill, i18n build.
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = ['es', 'it', 'pt']
LABEL = {'en': 'standard name', 'es': 'nombre estándar', 'it': 'nome standard', 'pt': 'nome padrão'}

# page, anchor (text right after '>' in the HTML, or raw HTML if it starts with '<'), slug, en, es, it, pt
TERMS = [
 ('ch0', 'Prophecies to seal', 'conjecture', 'conjectures', 'conjeturas', 'congetture', 'conjecturas'),
 ('ch0', 'Theorem 0.1 (the plaza rules)', 'parity', 'parity of sums and products', 'paridad de sumas y productos', 'parità di somme e prodotti', 'paridade de somas e produtos'),
 ('ch0', 'Theorem 0.1′ (the handshake rule)', 'handshake', 'the handshake lemma', 'el lema del apretón de manos', 'il lemma delle strette di mano', 'o lema do aperto de mãos'),
 ('ch0', 'The Broken Floor: proving "impossible"', 'invariant', 'invariants and coloring arguments', 'invariantes y argumentos de coloración', 'invarianti e argomenti di colorazione', 'invariantes e argumentos de coloração'),
 ('ch0', 'Theorem 0.4 (crates inside crates)', 'transitive', 'divisibility is transitive', 'la divisibilidad es transitiva', 'la divisibilità è transitiva', 'a divisibilidade é transitiva'),
 ('ch0', 'Theorem 0.5 (mixing loads)', 'lincomb', 'a common divisor divides every linear combination', 'un divisor común divide toda combinación lineal', 'un divisore comune divide ogni combinazione lineare', 'um divisor comum divide toda combinação linear'),
 ('ch0', 'The Hall of a Hundred Doors', 'lockers', 'the locker problem', 'el problema de los casilleros', 'il problema degli armadietti', 'o problema dos armários'),
 ('ch0', "Doña Trina's Trios: two ways to miss", 'mod3', 'remainders mod 3 (congruence mod 3)', 'residuos módulo 3 (congruencia mod 3)', 'resti modulo 3 (congruenza mod 3)', 'restos módulo 3 (congruência mod 3)'),
 ('ch0', 'Theorem 0.7 (squares in trios)', 'sqmod3', 'squares mod 3', 'cuadrados módulo 3', 'quadrati modulo 3', 'quadrados módulo 3'),
 ('ch0', 'Game: the Last Atom', 'lastatom', 'a subtraction game', 'un juego de sustracción', 'un gioco di sottrazione', 'um jogo de subtração'),

 ('ch1', '<h3 id="book-h" style="margin:0 0 4px">The Infinite Book of Water', 'bookwater', 'the arithmetic progression 9, 13, 17, …', 'la progresión aritmética 9, 13, 17, …', 'la progressione aritmetica 9, 13, 17, …', 'a progressão aritmética 9, 13, 17, …'),
 ('ch1', 'Legend tester', 'legend', 'testing a conjecture on examples', 'probar una conjetura con ejemplos', 'mettere alla prova una congettura su esempi', 'testar uma conjectura com exemplos'),
 ('ch1', 'The Prophecy Vault', 'vault', 'open conjectures, settled later by proof', 'conjeturas abiertas, que se resuelven después con demostraciones', 'congetture aperte, risolte più avanti con dimostrazioni', 'conjecturas em aberto, resolvidas depois com demonstrações'),
 ('ch1', 'Theorem 1.2 (what the Book contains)', 'class1mod4', 'the congruence class of 1 (mod 4), from 9 up', 'la clase de congruencia de 1 (mod 4), desde 9', 'la classe di congruenza di 1 (mod 4), da 9 in su', 'a classe de congruência de 1 (mod 4), a partir de 9'),
 ('ch1', 'Theorem 1.3 (Vault card V1)', 'closure', 'closed under multiplication', 'cerrado bajo la multiplicación', 'chiuso rispetto alla moltiplicazione', 'fechado para a multiplicação'),
 ('ch1', 'Call a Book weight a <b>Book prime</b>', 'hilbertprime', 'Hilbert prime', 'primo de Hilbert', 'primo di Hilbert', 'primo de Hilbert'),

 ('ch2', '<h3 id="col-h" style="margin:0 0 4px">Book collision', 'collision', 'common terms of two arithmetic progressions', 'términos comunes de dos progresiones aritméticas', 'termini comuni di due progressioni aritmetiche', 'termos comuns de duas progressões aritméticas'),
 ('ch2', 'Explore: when do two Books meet?', 'simulcong', 'a pair of simultaneous congruences', 'un par de congruencias simultáneas', 'una coppia di congruenze simultanee', 'um par de congruências simultâneas'),
 ('ch2', 'Theorem 2.2 (once met, always met)', 'period', 'common terms repeat with period lcm', 'los términos comunes se repiten con período mcm', 'i termini comuni si ripetono con periodo mcm', 'os termos comuns se repetem com período mmc'),
 ('ch2', 'Theorem 2.3 (a test for never)', 'gcdtest', 'a necessary condition: gcd divides the difference of the starts', 'condición necesaria: el mcd divide la diferencia de los inicios', "condizione necessaria: l'MCD divide la differenza dei punti di partenza", 'condição necessária: o mdc divide a diferença dos inícios'),

 ('ch3', '<h3 id="forge-h" style="margin:0 0 4px">The smiths\' balance', 'balance', 'integer linear combinations <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i>', 'combinaciones lineales enteras <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i>', 'combinazioni lineari intere <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i>', 'combinações lineares inteiras <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i>'),
 ('ch3', 'Lemma 3.1 (the forge lemma)', 'euclidstep', 'the step of the Euclidean algorithm', 'el paso del algoritmo de Euclides', "il passo dell'algoritmo di Euclide", 'o passo do algoritmo de Euclides'),
 ('ch3', 'Run Euclid backwards', 'exteuclid', 'the extended Euclidean algorithm', 'el algoritmo de Euclides extendido', "l'algoritmo di Euclide esteso", 'o algoritmo de Euclides estendido'),
 ('ch3', "Corollary 3.3 (the smiths' legend)", 'bezoutsolv', 'when a linear Diophantine equation has solutions', 'cuándo una ecuación diofántica lineal tiene solución', "quando un'equazione diofantea lineare ha soluzioni", 'quando uma equação diofantina linear tem solução'),
 ('ch3', 'Try it: the square cutter', 'squarecut', 'the Euclidean algorithm in geometric form', 'el algoritmo de Euclides en forma geométrica', "l'algoritmo di Euclide in forma geometrica", 'o algoritmo de Euclides em forma geométrica'),

 ('ch4', '<h3 id="tb-h" style="margin:0 0 4px">The toll board', 'coin', 'the coin problem (Frobenius problem)', 'el problema de las monedas (problema de Frobenius)', 'il problema delle monete (problema di Frobenius)', 'o problema das moedas (problema de Frobenius)'),
 ('ch4', 'Theorem 4.2 (every solution)', 'gensol', 'the general solution of <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i> = <i class="v">c</i>', 'la solución general de <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i> = <i class="v">c</i>', 'la soluzione generale di <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i> = <i class="v">c</i>', 'a solução geral de <i class="v">a</i><i class="v">x</i> + <i class="v">b</i><i class="v">y</i> = <i class="v">c</i>'),
 ('ch4', 'Theorem 4.3 (the mirror)', 'mirror', 'symmetry of the representable numbers', 'simetría de los números representables', 'simmetria dei numeri rappresentabili', 'simetria dos números representáveis'),
 ('ch4', "Corollary 4.4 (Sylvester's toll theorem)", 'frobenius', 'the Frobenius number <i class="v">a</i><i class="v">b</i> − <i class="v">a</i> − <i class="v">b</i>', 'el número de Frobenius <i class="v">a</i><i class="v">b</i> − <i class="v">a</i> − <i class="v">b</i>', 'il numero di Frobenius <i class="v">a</i><i class="v">b</i> − <i class="v">a</i> − <i class="v">b</i>', 'o número de Frobenius <i class="v">a</i><i class="v">b</i> − <i class="v">a</i> − <i class="v">b</i>'),
 ('ch4', 'Arena: the Mint Game', 'sylver', "Sylver coinage (Conway's game)", 'Sylver coinage (el juego de Conway)', 'Sylver coinage (il gioco di Conway)', 'Sylver coinage (o jogo de Conway)'),

 ('ch5', '<h3 id="sv-h" style="margin:0 0 4px">The sieve fields', 'sieve', 'the sieve of Eratosthenes', 'la criba de Eratóstenes', 'il crivello di Eratostene', 'o crivo de Eratóstenes'),
 ('ch5', 'One way only: the law of the mountain', 'fta', 'unique factorization', 'factorización única', 'fattorizzazione unica', 'fatoração única'),
 ('ch5', 'Where the Market cheats', 'hilbert', 'Hilbert numbers, where unique factorization fails', 'números de Hilbert, donde falla la factorización única', 'numeri di Hilbert, dove la fattorizzazione unica fallisce', 'números de Hilbert, onde a fatoração única falha'),
 ('ch5', 'Try it: count the peaks', 'primepi', 'the prime-counting function π(<i class="v">x</i>)', 'la función contadora de primos π(<i class="v">x</i>)', 'la funzione che conta i primi π(<i class="v">x</i>)', 'a função de contagem de primos π(<i class="v">x</i>)'),

 ('ch6', '<h3 id="cw-h" style="margin:0 0 4px">The clock wheel', 'clockwheel', 'adding a step modulo <i class="v">m</i>', 'sumar un paso módulo <i class="v">m</i>', 'sommare un passo modulo <i class="v">m</i>', 'somar um passo módulo <i class="v">m</i>'),
 ('ch6', 'Explore: hop around the clock', 'modarith', 'arithmetic modulo <i class="v">m</i>', 'aritmética módulo <i class="v">m</i>', 'aritmetica modulo <i class="v">m</i>', 'aritmética módulo <i class="v">m</i>'),
 ('ch6', 'Theorem 6.1 (same mark, same class)', 'equiv', 'congruence is an equivalence relation', 'la congruencia es una relación de equivalencia', 'la congruenza è una relazione di equivalenza', 'a congruência é uma relação de equivalência'),
 ('ch6', 'Theorem 6.2 (the clock rules)', 'compat', 'congruence respects +, −, ×', 'la congruencia respeta +, −, ×', 'la congruenza rispetta +, −, ×', 'a congruência respeita +, −, ×'),
 ('ch6', 'Try it: the clock calculator', 'powmod', 'modular exponentiation', 'exponenciación modular', 'esponenziazione modulare', 'exponenciação modular'),
 ('ch6', 'Side quest: what the clock remembers', 'divrules', 'divisibility rules', 'criterios de divisibilidad', 'criteri di divisibilità', 'critérios de divisibilidade'),
 ('ch6', 'Theorem 6.5 (who can be undone)', 'units', 'units modulo <i class="v">m</i>', 'unidades módulo <i class="v">m</i>', 'unità modulo <i class="v">m</i>', 'unidades módulo <i class="v">m</i>'),
 ('ch6', 'Corollary 6.6 (cancelling, repaired)', 'cancel', 'the cancellation law', 'la ley de cancelación', 'la legge di cancellazione', 'a lei do cancelamento'),
 ('ch6', 'Theorem 6.7 (the gate theorem)', 'lincong', 'solving linear congruences <i class="v">a</i><i class="v">x</i> ≡ <i class="v">b</i>', 'resolver congruencias lineales <i class="v">a</i><i class="v">x</i> ≡ <i class="v">b</i>', 'risolvere congruenze lineari <i class="v">a</i><i class="v">x</i> ≡ <i class="v">b</i>', 'resolver congruências lineares <i class="v">a</i><i class="v">x</i> ≡ <i class="v">b</i>'),
 ('ch6', 'Try it: the times table of a clock', 'multtable', 'the multiplication table modulo <i class="v">m</i>', 'la tabla de multiplicar módulo <i class="v">m</i>', 'la tavola pitagorica modulo <i class="v">m</i>', 'a tabuada módulo <i class="v">m</i>'),

 ('ch7', '<h3 id="tw-h" style="margin:0 0 4px">The two-dial tower', 'twodial', 'two congruences at once', 'dos congruencias a la vez', 'due congruenze insieme', 'duas congruências ao mesmo tempo'),
 ('ch7', 'Explore: read two clocks at once', 'syscong', 'systems of congruences', 'sistemas de congruencias', 'sistemi di congruenze', 'sistemas de congruências'),
 ('ch7', 'Lemma 7.1 (two clocks agree)', 'coprimediv', 'coprime divisors multiply', 'divisores coprimos se multiplican', 'divisori coprimi si moltiplicano', 'divisores coprimos se multiplicam'),
 ('ch7', 'Theorem 7.3 (reading two clocks)', 'gencrt', 'the Chinese Remainder Theorem for moduli that are not coprime', 'el teorema chino del resto para módulos no coprimos', 'il teorema cinese del resto per moduli non coprimi', 'o teorema chinês do resto para módulos não coprimos'),
 ('ch7', 'Corollary 7.4 (many clocks)', 'manycrt', 'the Chinese Remainder Theorem for several moduli', 'el teorema chino del resto para varios módulos', 'il teorema cinese del resto per più moduli', 'o teorema chinês do resto para vários módulos'),
 ('ch7', 'Side quest: splitting a clock', 'crtiso', 'ℤ/<i class="v">mn</i>ℤ ≅ ℤ/<i class="v">m</i>ℤ × ℤ/<i class="v">n</i>ℤ', 'ℤ/<i class="v">mn</i>ℤ ≅ ℤ/<i class="v">m</i>ℤ × ℤ/<i class="v">n</i>ℤ', 'ℤ/<i class="v">mn</i>ℤ ≅ ℤ/<i class="v">m</i>ℤ × ℤ/<i class="v">n</i>ℤ', 'ℤ/<i class="v">mn</i>ℤ ≅ ℤ/<i class="v">m</i>ℤ × ℤ/<i class="v">n</i>ℤ'),
 ('ch7', 'Proposition 7.6 (solutions multiply)', 'rootsmult', 'the number of roots is multiplicative', 'el número de raíces es multiplicativo', 'il numero di radici è moltiplicativo', 'o número de raízes é multiplicativo'),

 ('ch8', '<h3 id="lh-h" style="margin:0 0 4px">The lighthouse lamp', 'lamp', 'powers modulo <i class="v">m</i>', 'potencias módulo <i class="v">m</i>', 'potenze modulo <i class="v">m</i>', 'potências módulo <i class="v">m</i>'),
 ('ch8', 'Explore: when does the lamp come home?', 'order', 'the order of <i class="v">a</i> modulo <i class="v">m</i>', 'el orden de <i class="v">a</i> módulo <i class="v">m</i>', 'l\'ordine di <i class="v">a</i> modulo <i class="v">m</i>', 'a ordem de <i class="v">a</i> módulo <i class="v">m</i>'),
 ('ch8', 'Lemma 8.1 (every lamp comes home)', 'finord', 'every unit has finite order', 'toda unidad tiene orden finito', 'ogni unità ha ordine finito', 'toda unidade tem ordem finita'),
 ('ch8', 'Corollary 8.4 (the exponent clock)', 'expred', 'reducing exponents (mod <i class="v">p</i> − 1)', 'reducir exponentes (mod <i class="v">p</i> − 1)', 'ridurre gli esponenti (mod <i class="v">p</i> − 1)', 'reduzir expoentes (mod <i class="v">p</i> − 1)'),
 ('ch8', 'Example 8.3: a liar', 'pseudo', 'a Fermat pseudoprime', 'un pseudoprimo de Fermat', 'uno pseudoprimo di Fermat', 'um pseudoprimo de Fermat'),
 ('ch8', 'Theorem 8.6 (counting units)', 'phi', "Euler's φ function", 'la función φ de Euler', 'la funzione φ di Euler', 'a função φ de Euler'),
 ('ch8', 'Try it: the squaring ladder', 'sqmult', 'repeated squaring', 'cuadrados repetidos', 'quadrati ripetuti', 'quadrados repetidos'),
 ('ch8', '<h2 id="std-fermattest">Arena: the Liar\'s Lighthouse', 'fermattest', 'the Fermat primality test', 'la prueba de primalidad de Fermat', 'il test di primalità di Fermat', 'o teste de primalidade de Fermat'),
 ('ch8', 'Proposition 8.9 (how 561 lies)', 'korselt', "Korselt's criterion (Carmichael numbers)", 'el criterio de Korselt (números de Carmichael)', 'il criterio di Korselt (numeri di Carmichael)', 'o critério de Korselt (números de Carmichael)'),
 ('ch8', 'Proposition 8.10 (the square-root check)', 'millerrabin', 'the idea behind the Miller–Rabin test', 'la idea detrás de la prueba de Miller–Rabin', "l'idea alla base del test di Miller–Rabin", 'a ideia por trás do teste de Miller–Rabin'),

 ('ch9', '<h3 id="tw-h" style="margin:0 0 4px">The tide wheel', 'tide', 'the power map <i class="v">m</i> ↦ <i class="v">m</i><sup><i class="v">e</i></sup> (mod <i class="v">n</i>)', 'la función potencia <i class="v">m</i> ↦ <i class="v">m</i><sup><i class="v">e</i></sup> (mod <i class="v">n</i>)', 'la funzione potenza <i class="v">m</i> ↦ <i class="v">m</i><sup><i class="v">e</i></sup> (mod <i class="v">n</i>)', 'a função potência <i class="v">m</i> ↦ <i class="v">m</i><sup><i class="v">e</i></sup> (mod <i class="v">n</i>)'),
 ('ch9', 'Lemma 9.1 (one prime tide)', 'onetide', '<i class="v">m</i><sup><i class="v">k</i>(<i class="v">p</i>−1)+1</sup> ≡ <i class="v">m</i> (mod <i class="v">p</i>), from Fermat\'s little theorem', '<i class="v">m</i><sup><i class="v">k</i>(<i class="v">p</i>−1)+1</sup> ≡ <i class="v">m</i> (mod <i class="v">p</i>), por el pequeño teorema de Fermat', '<i class="v">m</i><sup><i class="v">k</i>(<i class="v">p</i>−1)+1</sup> ≡ <i class="v">m</i> (mod <i class="v">p</i>), dal piccolo teorema di Fermat', '<i class="v">m</i><sup><i class="v">k</i>(<i class="v">p</i>−1)+1</sup> ≡ <i class="v">m</i> (mod <i class="v">p</i>), pelo pequeno teorema de Fermat'),
 ('ch9', 'Theorem 9.2 (RSA works)', 'rsa', 'correctness of RSA decryption', 'corrección del descifrado RSA', 'correttezza della decifratura RSA', 'correção da decifração RSA'),
 ('ch9', 'Proposition 9.3 (making a key)', 'keygen', 'RSA key generation: the private exponent is the inverse of <i class="v">e</i> mod φ(<i class="v">n</i>)', 'generación de claves RSA: el exponente privado es el inverso de <i class="v">e</i> mod φ(<i class="v">n</i>)', 'generazione delle chiavi RSA: l\'esponente privato è l\'inverso di <i class="v">e</i> mod φ(<i class="v">n</i>)', 'geração de chaves RSA: o expoente privado é o inverso de <i class="v">e</i> mod φ(<i class="v">n</i>)'),
 ('ch9', 'Proposition 9.5 (a common secret)', 'dh', 'Diffie–Hellman key exchange', 'intercambio de claves de Diffie–Hellman', 'scambio di chiavi Diffie–Hellman', 'troca de chaves de Diffie–Hellman'),
 ('ch9', 'Proposition 9.6 (one gcd opens two locks)', 'sharedprime', 'the shared-prime (common factor) attack on RSA', 'el ataque por primo compartido (factor común) a RSA', "l'attacco del primo condiviso (fattore comune) a RSA", 'o ataque do primo compartilhado (fator comum) ao RSA'),
 ('ch9', 'Side quest: seals and signatures', 'signature', 'RSA digital signatures', 'firmas digitales RSA', 'firme digitali RSA', 'assinaturas digitais RSA'),

 ('ch10', '<h3 id="dc-h" style="margin:0 0 4px">The door circle', 'door', 'lattice points on the circle <i class="v">x</i>² + <i class="v">y</i>² = <i class="v">n</i>', 'puntos de la red en la circunferencia <i class="v">x</i>² + <i class="v">y</i>² = <i class="v">n</i>', 'punti del reticolo sulla circonferenza <i class="v">x</i>² + <i class="v">y</i>² = <i class="v">n</i>', 'pontos da rede na circunferência <i class="v">x</i>² + <i class="v">y</i>² = <i class="v">n</i>'),
 ('ch10', 'Lemma 10.1 (two doors make a door)', 'diophantus', 'the Brahmagupta–Fibonacci (Diophantus) identity', 'la identidad de Brahmagupta–Fibonacci (de Diofanto)', "l'identità di Brahmagupta–Fibonacci (di Diofanto)", 'a identidade de Brahmagupta–Fibonacci (de Diofanto)'),
 ('ch10', 'Theorem 10.2 (the pairing dance)', 'wilson', "Wilson's theorem", 'el teorema de Wilson', 'il teorema di Wilson', 'o teorema de Wilson'),
 ('ch10', 'Corollary 10.3 (the square root of −1)', 'minusone', '−1 is a quadratic residue mod <i class="v">p</i> iff <i class="v">p</i> ≡ 1 (mod 4)', '−1 es residuo cuadrático mod <i class="v">p</i> si y solo si <i class="v">p</i> ≡ 1 (mod 4)', '−1 è un residuo quadratico mod <i class="v">p</i> se e solo se <i class="v">p</i> ≡ 1 (mod 4)', '−1 é resíduo quadrático mod <i class="v">p</i> se e somente se <i class="v">p</i> ≡ 1 (mod 4)'),
 ('ch10', 'Lemma 10.4 (the pigeonhole box)', 'thue', "Thue's lemma", 'el lema de Thue', 'il lemma di Thue', 'o lema de Thue'),
 ('ch10', 'Theorem 10.5 (the door opens: Vault card V7)', 'fermat2sq', "Fermat's theorem on sums of two squares", 'el teorema de Fermat sobre sumas de dos cuadrados', 'il teorema di Fermat sulle somme di due quadrati', 'o teorema de Fermat sobre somas de dois quadrados'),
 ('ch10', 'Theorem 10.7 (which numbers are doors)', 'sum2sq', 'the sum of two squares theorem', 'el teorema de las sumas de dos cuadrados', 'il teorema delle somme di due quadrati', 'o teorema das somas de dois quadrados'),
 ('ch10', 'Side quest: the windmill', 'windmill', "Zagier's one-sentence proof", 'la demostración de una frase de Zagier', 'la dimostrazione in una frase di Zagier', 'a demonstração de uma frase de Zagier'),
]

CHAPTERS = {
 'ch0': ('The Entrance Exam', 'El Examen de Entrada', "L'Esame d'Ingresso", 'O Exame de Admissão'),
 'ch1': ('Mojadito, Home Port', 'Mojadito, Puerto de Origen', 'Mojadito, Porto di Casa', 'Mojadito, Porto de Origem'),
 'ch2': ('Ammonia Bay', 'Bahía Amoníaco', "Baia dell'Ammoniaca", 'Baía da Amônia'),
 'ch3': ("Euclid's Forge", 'La Forja de Euclides', 'La Forgia di Euclide', 'A Forja de Euclides'),
 'ch4': ('Diophantine Delta', 'El Delta Diofántico', 'Il Delta Diofanteo', 'O Delta Diofantino'),
 'ch5': ('Prime Peaks', 'Los Picos Primos', 'Le Vette Prime', 'Os Picos Primos'),
 'ch6': ('Clockwork Harbor', 'El Puerto del Reloj', "Il Porto dell'Orologio", 'O Porto do Relógio'),
 'ch7': ('The Calendar Isles', 'Las Islas del Calendario', 'Le Isole del Calendario', 'As Ilhas do Calendário'),
 'ch8': ("Fermat's Lighthouse", 'El Faro de Fermat', 'Il Faro di Fermat', 'O Farol de Fermat'),
 'ch9': ('Secret Tides', 'Mareas Secretas', 'Maree Segrete', 'Marés Secretas'),
 'ch10': ('Return to Earth', 'Regreso a la Tierra', 'Ritorno sulla Terra', 'Retorno à Terra'),
}
CHWORD = {'en': 'Chapter', 'es': 'Capítulo', 'it': 'Capitolo', 'pt': 'Capítulo'}

# Glossary page text: en -> (es, it, pt)
PAGE = {
 'Story names and standard names': ('Nombres de la historia y nombres estándar', 'Nomi della storia e nomi standard', 'Nomes da história e nomes padrão'),
 'Glossary': ('Glosario', 'Glossario', 'Glossário'),
 'The book gives many ideas a story name: crates, clocks, a lamp that comes home. Every story name has a standard name, the one you will meet in other courses and books. In the chapters, a small tag shows it the first time the idea appears; this page lists them all.':
   ('El libro les da a muchas ideas un nombre de la historia: cajas, relojes, una lámpara que vuelve a casa. Cada nombre de la historia tiene un nombre estándar, el que vas a encontrar en otros cursos y libros. En los capítulos, una etiqueta pequeña lo muestra la primera vez que aparece la idea; esta página los reúne todos.',
    "Il libro dà a molte idee un nome della storia: casse, orologi, una lampada che torna a casa. Ogni nome della storia ha un nome standard, quello che incontrerai in altri corsi e libri. Nei capitoli, una piccola etichetta lo mostra la prima volta che l'idea compare; questa pagina li raccoglie tutti.",
    'O livro dá a muitas ideias um nome da história: caixotes, relógios, uma lâmpada que volta para casa. Todo nome da história tem um nome padrão, aquele que você vai encontrar em outros cursos e livros. Nos capítulos, uma etiqueta pequena mostra esse nome na primeira vez que a ideia aparece; esta página reúne todos.'),
 'How to use it': ('Cómo usarlo', 'Come usarlo', 'Como usar'),
 'Use the story name to remember the idea, and the standard name to look it up, to talk with other mathematicians, and to write proofs. Each name in the left column opens the place in the chapter where the idea first appears.':
   ('Usa el nombre de la historia para recordar la idea, y el nombre estándar para buscarla, para hablar con otras personas que hacen matemáticas y para escribir demostraciones. Cada nombre de la columna izquierda abre el lugar del capítulo donde aparece la idea por primera vez.',
    "Usa il nome della storia per ricordare l'idea e il nome standard per cercarla, per parlare con altre persone che fanno matematica e per scrivere dimostrazioni. Ogni nome nella colonna di sinistra apre il punto del capitolo in cui l'idea compare per la prima volta.",
    'Use o nome da história para lembrar a ideia, e o nome padrão para procurá-la, para conversar com outras pessoas que fazem matemática e para escrever demonstrações. Cada nome da coluna da esquerda abre o lugar do capítulo onde a ideia aparece pela primeira vez.'),
 'In the book': ('En el libro', 'Nel libro', 'No livro'),
 'Standard name': ('Nombre estándar', 'Nome standard', 'Nome padrão'),
 'Back to the chapter': ('Volver al capítulo', 'Torna al capitolo', 'Voltar ao capítulo'),
 '← Contents': ('← Contenido', '← Indice', '← Sumário'),
 'Labs and rooms →': ('Laboratorios y salas →', 'Laboratori e sale →', 'Laboratórios e salas →'),
 'Modular Worlds · Glossary · draft · UCI Math CEO': ('Modular Worlds · Glosario · borrador · UCI Math CEO', 'Modular Worlds · Glossario · bozza · UCI Math CEO', 'Modular Worlds · Glossário · rascunho · UCI Math CEO'),
 'Glossary sections': ('Secciones del glosario', 'Sezioni del glossario', 'Seções do glossário'),
 'Contents': ('Contenido', 'Indice', 'Sumário'),
}

def tag_html(slug, name, lang='en'):
    return f'<a class="std" href="glossary.html#g-{slug}"><span class="std-k">{LABEL[lang]}</span> {name}</a>'

def find_anchor(src, anchor):
    pat = anchor if anchor.startswith('<') else '>' + anchor
    i = src.find(pat)
    if i < 0 or src.find(pat, i + 1) >= 0:
        raise SystemExit(f'anchor not found exactly once: {anchor!r}')
    return i, i + len(pat)

def heading_id(src, start):
    """Id of the heading or list item that holds the anchor; adds one if missing."""
    o = src.rfind('<', 0, start + 1)
    m = re.match(r'<(h[1-6]|li)\b([^>]*)>', src[o:])
    if not m:
        raise SystemExit('anchor is not at the start of a heading or list item')
    idm = re.search(r'\bid="([^"]+)"', m.group(2))
    return o, m, (idm.group(1) if idm else None)

def apply():
    rows = []
    for page in sorted({t[0] for t in TERMS}):
        p = ROOT / f'{page}.html'
        src = p.read_text(encoding='utf8')
        for t in [t for t in TERMS if t[0] == page]:
            _, anchor, slug, en = t[:4]
            s, e = find_anchor(src, anchor)
            o, m, hid = heading_id(src, s)
            if not hid:
                hid = f'std-{slug}'
                add = f' id="{hid}"'
                src = src[:o] + m.group(0)[:-1] + add + '>' + src[o + len(m.group(0)):]
                e += len(add)
            old = re.match(r' <a class="std" href="glossary\.html#g-[a-z0-9]+">.*?</a>', src[e:])
            src = src[:e] + ' ' + tag_html(slug, en) + src[e + (len(old.group(0)) if old else 0):]
            rows.append((page, slug, hid, anchor))
        p.write_text(src, encoding='utf8')
    write_glossary(rows)
    print(f'{len(rows)} tags in place; glossary.html written')

def story_name(anchor):
    if anchor.startswith('<') or '<b>' in anchor:
        return re.sub(r'<[^>]+>', '', anchor).split('Call a Book weight a ')[-1].strip()
    return anchor

def write_glossary(rows):
    secs, nav = [], []
    for i, ch in enumerate(sorted(CHAPTERS, key=lambda c: int(c[2:]))):
        n = ch[2:]
        nav.append(f'<a href="#{ch}">Ch {n}</a>')
        trs = ''.join(
            f'<tr id="g-{slug}"><td class="l"><a href="{page}.html#{hid}">{html.escape(story_name(anchor), quote=False)}</a></td>'
            f'<td class="l">{next(t for t in TERMS if t[2] == slug)[3]}</td></tr>\n'
            for page, slug, hid, anchor in rows if page == ch)
        secs.append(f'''<section class="band{' alt' if i % 2 else ''}" id="{ch}"><div class="wrap"><h2>{CHWORD['en']} {n} · {html.escape(CHAPTERS[ch][0], quote=False)}</h2><p class="small"><a href="{ch}.html">Back to the chapter</a></p>
<div class="gl-wrap"><table class="gl"><thead><tr><th class="l" scope="col">In the book</th><th class="l" scope="col">Standard name</th></tr></thead><tbody>
{trs}</tbody></table></div></div></section>''')
    old = (ROOT / 'glossary.html').read_text(encoding='utf8') if (ROOT / 'glossary.html').exists() else ''
    head = re.search(r'<link rel="stylesheet" href="book\.css[^"]*">', old)
    css = head.group(0) if head else '<link rel="stylesheet" href="book.css">'
    js = re.search(r'<script src="book\.js[^"]*"></script>', old)
    js = js.group(0) if js else '<script src="book.js"></script>'
    out = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Glossary</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,400;8..144,700;8..144,900&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet">
{css}
<style>
.gl-wrap{{overflow-x:auto}}
table.gl td{{white-space:normal;vertical-align:top}}
table.gl td:first-child{{width:48%}}
table.gl tr:target td{{background:var(--sea-soft)}}
</style>
</head>
<body>
<nav class="toc" aria-label="Glossary sections"><div class="wrap"><a class="brand" href="index.html">Modular Worlds</a>{''.join(nav)}<a href="index.html">Contents</a></div></nav>
<header class="band hero"><div class="wrap two">
<div><div class="kicker">Glossary</div><h1>Story names and standard names</h1>
<p class="lede">The book gives many ideas a story name: crates, clocks, a lamp that comes home. Every story name has a standard name, the one you will meet in other courses and books. In the chapters, a small tag shows it the first time the idea appears; this page lists them all.</p></div>
<aside class="box thm"><h3>How to use it</h3><p style="margin:0">Use the story name to remember the idea, and the standard name to look it up, to talk with other mathematicians, and to write proofs. Each name in the left column opens the place in the chapter where the idea first appears.</p></aside>
</div></header>
{chr(10).join(secs)}
<section class="band"><div class="wrap pager"><a href="index.html">← Contents</a><a href="rooms.html">Labs and rooms →</a></div></section>
<footer class="band"><div class="wrap">Modular Worlds · Glossary · draft · UCI Math CEO</div></footer>
{js}
</body>
</html>
'''
    (ROOT / 'glossary.html').write_text(out, encoding='utf8')

# ---------- catalogs ----------
STRIP_TAG = re.compile(r' ?<a class="std" href="glossary\.html#g-([a-z0-9]+)"><span class="std-k">standard name</span> .*?</a>')

def tr_tag(slug, lang):
    t = next(t for t in TERMS if t[2] == slug)
    return tag_html(slug, t[4 + LANGS.index(lang)], lang)

def plain(s):
    return re.sub(r'\s+', ' ', re.sub(r'<span class="path[^"]*">[^<]*</span>', '', s)).strip()

def fill():
    bylang = {}
    for lang in LANGS:
        total = 0
        for cat in sorted((ROOT / 'i18n' / lang).glob('*.json')):
            ents = json.loads(cat.read_text(encoding='utf8'))
            by_en = {}
            for e in ents:
                if e.get('tr'):
                    by_en.setdefault(e['en'], e['tr'])
                    # a segment that already had a tag: its untagged text and translation
                    by_en.setdefault(STRIP_TAG.sub('', e['en']), re.sub(r' ?<a class="std"[^>]*>.*?</a>', '', e['tr']))
            changed = 0
            for e in ents:
                if e.get('gone') or e.get('tr') is not None:
                    continue
                m = STRIP_TAG.search(e['en'])
                if m:   # a chapter segment that gained a tag
                    old = STRIP_TAG.sub('', e['en'])
                    otr = by_en.get(old)
                    if otr is None:
                        print(f'  {lang} {cat.name}: no old translation for {old[:60]!r}'); continue
                    tag = ' ' + tr_tag(m.group(1), lang)
                    j = otr.find(' <span class="path')
                    e['tr'] = otr[:j] + tag + otr[j:] if j >= 0 else otr + tag
                    changed += 1
            if cat.name == 'glossary.html.json':
                changed += fill_glossary(ents, lang)
            if changed:
                cat.write_text('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in ents) + '\n]\n', encoding='utf8')
            total += changed
        print(f'{lang}: {total} entries filled')

def heading_tr(lang, page, anchor):
    """The translation of a heading's story name, from the chapter catalog."""
    ents = json.loads((ROOT / 'i18n' / lang / f'{page}.html.json').read_text(encoding='utf8'))
    name = story_name(anchor)
    for e in ents:
        if e.get('tr') and plain(STRIP_TAG.sub('', e['en'])) == plain(html.escape(name, quote=False)):
            return plain(STRIP_TAG.sub('', re.sub(r' ?<a class="std"[^>]*>.*?</a>', '', e['tr'])))
    return None

BOOK_PRIME = {'es': 'primo del Libro', 'it': 'primo del Libro', 'pt': 'primo do Livro'}

def fill_glossary(ents, lang):
    k = LANGS.index(lang)
    n = 0
    for e in ents:
        if e.get('gone') or e.get('tr') is not None:
            continue
        en = e['en']
        tr = None
        if en in PAGE:
            tr = PAGE[en][k]
        elif en in [t[3] for t in TERMS]:
            tr = next(t for t in TERMS if t[3] == en)[4 + k]
        elif re.fullmatch(r'Ch \d+', en):
            tr = {'es': 'Cap. ', 'it': 'Cap. ', 'pt': 'Cap. '}[lang] + en[3:]
        elif re.fullmatch(r'Chapter \d+ · .*', en):
            num, title = en[8:].split(' · ', 1)
            ch = next(c for c, v in CHAPTERS.items() if html.escape(v[0], quote=False) == title)
            tr = f'{CHWORD[lang]} {num} · {html.escape(CHAPTERS[ch][1 + k], quote=False)}'
        else:
            m = re.fullmatch(r'<a href="(ch\d)\.html#[^"]+">(.*)</a>', en)
            if m:
                t = next(t for t in TERMS if t[0] == m.group(1) and html.escape(story_name(t[1]), quote=False) == m.group(2))
                name = BOOK_PRIME[lang] if t[2] == 'hilbertprime' else heading_tr(lang, t[0], t[1])
                if name:
                    tr = en[:en.index('>') + 1] + name + '</a>'
        if tr is None:
            print(f'  {lang} glossary: left for later: {en[:70]!r}')
        else:
            e['tr'] = tr; n += 1
    return n

if __name__ == '__main__':
    {'apply': apply, 'fill': fill}[sys.argv[1]]()
