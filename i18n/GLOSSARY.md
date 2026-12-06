# Modular Worlds: translation glossary and style

Editions: **es** = Latin American Spanish, **it** = Italian, **pt** = Brazilian Portuguese.
The English pages in the repository root are the source. Translations live in
`i18n/<lang>/<file>.json`; `python3 tools/i18n.py build` writes `es/`, `it/`, `pt/`.

## Voice
- Undergraduate readers, playful and warm, short sentences, like the English. Never
  stiff or textbook-formal. Address the reader informally: **tú** (es, never vosotros),
  **tu** (it), **você** (pt-BR).
- Spanish is Latin American and neutral (Mexico/Central/South America): computadora,
  celular, boleto, carné, jugo, ustedes. Portuguese is Brazilian: tela, celular, time (team),
  ônibus.
- No speed or ability labels (never "fast learners", "slow", "smart"); keep the English's
  tone about mistakes ("a conjecture that breaks is part of the work").
- Keep every number, formula, variable and symbol exactly as in the English:
  `<i class="v">x</i>`, ≡, ·, ×, ⁻¹, subscripts, superscripts, (mod 12).
  Write congruences as **(mod 12)** in every language.
- Thousands: es keeps the English digits (18,980). it and pt use a period (18.980).
  Decimals: it and pt use a comma (2,5). Times like 2:00 PM: es/pt 14:00 is fine.
- Quotation marks: es «…» or “…” (keep what the English uses if unsure), it «…», pt “…”.
- Videos: episodes are voiced in English in every edition; ship's logs have English and
  Spanish narration. In es, the ship's log video is Spanish (the durations in the Spanish
  catalog are right). In it and pt, say the narration is in English with captions, e.g.
  it: "(69 s, letto da Mateo in inglese, sottotitoli sullo schermo)".
- Things that stay in Spanish in every edition (they are part of the world): **El Gran
  Pesado**, Mojadito, Gotitas, Parejitos, Amonitas, the creature nicknames in the court
  debates (Plic, Ploc, Chispa, Brasa, Espira, Concha, Tic, Tac, Mecha, ...), papel picado,
  luchador. People keep their names: Ana, Diego, Kevin, Lucía, Mateo, Sofía, Neto,
  Ernesto Peña, King/Rey/Re/Rei Mojul.
- Real people, books and places keep their usual name in that language (Euclides/Euclide,
  Diofanto, Fermat, Euler, Hilbert, Gauss, Sun Zi / Sunzi, the Dresden Codex = Códice de
  Dresde / Codice di Dresda / Códice de Dresden).

## Story world
| English | es | it | pt |
|---|---|---|---|
| Modular Worlds (book title) | Modular Worlds | Modular Worlds | Modular Worlds |
| the Modular Archipelago | el Archipiélago Modular | l'Arcipelago Modulare | o Arquipélago Modular |
| the (Infinite) Book of Water | el Libro (Infinito) del Agua | il Libro (Infinito) dell'Acqua | o Livro (Infinito) da Água |
| the Book of Ammonia | el Libro del Amoníaco | il Libro dell'Ammoniaca | o Livro da Amônia |
| Book weight / Book prime | peso del Libro / primo del Libro | peso del Libro / primo del Libro | peso do Livro / primo do Livro |
| the crew | la tripulación | l'equipaggio | a tripulação |
| prophecy / seal a prophecy | profecía / sellar | profezia / sigillare | profecia / selar |
| the (Prophecy) Vault | la Bóveda (de Profecías) | il Caveau (delle Profezie) | o Cofre (das Profecias) |
| Vault card V1 | carta de la Bóveda V1 | carta del Caveau V1 | carta do Cofre V1 |
| the Keepers (of Water, ...) | los Guardianes (del Agua) | i Custodi (dell'Acqua) | os Guardiões (da Água) |
| the Hilbert Market | el Mercado de Hilbert | il Mercato di Hilbert | o Mercado de Hilbert |
| Crew of '74 | Tripulación del 74 | Equipaggio del '74 | Tripulação de 74 |
| harbor master | capitán del puerto | capitano del porto | capitão do porto |
| ferryman | barquero | traghettatore | barqueiro |
| Hall of Doors | Salón de las Puertas | Sala delle Porte | Salão das Portas |
| chip (H pink, O red, N blue, C green) | ficha | gettone | ficha |
| weight (of a chip/molecule) | peso | peso | peso |

Chapters (titles):
| # | English | es | it | pt |
|---|---|---|---|---|
| 0 | The Entrance Exam | El Examen de Entrada | L'Esame d'Ingresso | O Exame de Admissão |
| 1 | Mojadito, Home Port | Mojadito, Puerto de Origen | Mojadito, Porto di Casa | Mojadito, Porto de Origem |
| 2 | Ammonia Bay | Bahía Amoníaco | Baia dell'Ammoniaca | Baía da Amônia |
| 3 | Euclid's Forge | La Forja de Euclides | La Forgia di Euclide | A Forja de Euclides |
| 4 | Diophantine Delta | El Delta Diofántico | Il Delta Diofanteo | O Delta Diofantino |
| 5 | Prime Peaks | Los Picos Primos | Le Vette Prime | Os Picos Primos |
| 6 | Clockwork Harbor | El Puerto del Reloj | Il Porto dell'Orologio | O Porto do Relógio |
| 7 | The Calendar Isles | Las Islas del Calendario | Le Isole del Calendario | As Ilhas do Calendário |
| 8 | Fermat's Lighthouse | El Faro de Fermat | Il Faro di Fermat | O Farol de Fermat |
| 9 | Secret Tides | Mareas Secretas | Maree Segrete | Marés Secretas |
| 10 | Return to Earth | Regreso a la Tierra | Ritorno sulla Terra | Retorno à Terra |

Field-guide creatures: Parejitos (pair-flies: moscas pareja / mosche coppia / moscas-par),
Gotitas (water sprites: duendes de agua / folletti d'acqua / duendes d'água),
Amonitas (ammonia snails: caracoles de amoníaco / lumache d'ammoniaca / caracóis de amônia),
Spark beetles = Escarabajos chispa / Scarabei scintilla / Besouros-faísca,
Change crabs = Cangrejos sin cambio / Granchi senza resto / Caranguejos sem troco,
Stone goats = Cabras de piedra / Capre di pietra / Cabras de pedra,
Clock crabs = Cangrejos reloj / Granchi orologio / Caranguejos-relógio,
Calendar cicadas = Cigarras del calendario / Cicale del calendario / Cigarras do calendário,
Lamp moths = Polillas del faro / Falene del faro / Mariposas do farol.

## Parts of the book
| English | es | it | pt |
|---|---|---|---|
| Chapter / Episode | Capítulo / Episodio | Capitolo / Episodio | Capítulo / Episódio |
| Landing | Desembarco | Approdo | Desembarque |
| Explore | Explora | Esplora | Explore |
| Prophecies (to seal) | Profecías (para sellar) | Profezie (da sigillare) | Profecias (para selar) |
| Theory | Teoría | Teoria | Teoria |
| What if? | ¿Y si…? | E se…? | E se…? |
| Arena | Arena | Arena | Arena |
| Culture | Cultura | Cultura | Cultura |
| Problems | Problemas | Problemi | Problemas |
| Code quest | Misión de código | Missione codice | Missão de código |
| Logbook (end-of-chapter summary) | Registro | Registro | Registro |
| Ship's log (the story entry) | Bitácora del barco | Diario di bordo | Diário de bordo |
| Field guide | Guía de campo | Guida sul campo | Guia de campo |
| Story problem | Problema de la historia | Problema della storia | Problema da história |
| Overheard on the island | Se oyó en la isla | Sentito sull'isola | Ouvido na ilha |
| Worked example(s) | Ejemplo(s) resuelto(s) | Esempio/i svolto/i | Exemplo(s) resolvido(s) |
| Check yourself | Ponte a prueba | Mettiti alla prova | Teste-se |
| Answer / Hint / Solution | Respuesta / Pista / Solución | Risposta / Suggerimento / Soluzione | Resposta / Dica / Solução |
| Puzzle break | Pausa de acertijos | Pausa rompicapo | Pausa para desafios |
| Deckhand / Navigator / Cartographer (problem tiers) | Grumete / Navegante / Cartógrafo | Mozzo / Navigatore / Cartografo | Grumete / Navegador / Cartógrafo |
| Core / Semester / Optional / Story (path labels) | Esencial / Semestre / Opcional / Historia | Essenziale / Semestre / Facoltativo / Storia | Essencial / Semestre / Opcional / História |
| Proof toolkit | Caja de herramientas de demostración | Cassetta degli attrezzi per dimostrare | Caixa de ferramentas de demonstração |
| Instructors | Docentes | Docenti | Docentes |
| Contents | Contenido | Indice | Sumário |
| Travel journal / companion / stamp | Diario de viaje / compañero / sello | Diario di viaggio / compagno / timbro | Diário de viagem / companheiro / carimbo |
| The Proof Lab (bench, notebook, recipe, lab report) | El Laboratorio de Pruebas (mesa, cuaderno, receta, informe) | Il Laboratorio delle Dimostrazioni (banco, quaderno, ricetta, relazione) | O Laboratório de Demonstrações (bancada, caderno, receita, relatório) |
| The Field Station | La Estación de Campo | La Stazione sul Campo | A Estação de Campo |
| The Practice Deck | El Mazo de Práctica | Il Mazzo di Esercizi | O Baralho de Prática |
| The Spinner Calculator / Remainder Wheel | La ruleta calculadora / la Rueda de residuos | La Calcolatrice a Ruota / la Ruota dei Resti | A Calculadora Roleta / a Roda dos Restos |
| The Artists' Studio | El Estudio de los Artistas | Lo Studio degli Artisti | O Ateliê dos Artistas |
| The Sound Room | La Sala de Sonido | La Sala del Suono | A Sala do Som |
| The Poets' Corner | El Rincón de los Poetas | L'Angolo dei Poeti | O Cantinho dos Poetas |
| The Workshop | El Taller | L'Officina | A Oficina |
| The Game Room | La Sala de Juegos | La Sala Giochi | A Sala de Jogos |
| Creature Court | Tribunal de las Criaturas | Tribunale delle Creature | Tribunal das Criaturas |
| The Observatory | El Observatorio | L'Osservatorio | O Observatório |
| The Cipher Room | La Sala de Cifrados | La Sala dei Cifrari | A Sala das Cifras |
| Moduku, Tower Mancala, Factor Fog, Progression Four | Moduku, Mancala de la Torre, Niebla de Factores, Progresión Cuatro | Moduku, Mancala della Torre, Nebbia dei Fattori, Progressione Quattro | Moduku, Mancala da Torre, Névoa dos Fatores, Progressão Quatro |

## Mathematics
| English | es | it | pt |
|---|---|---|---|
| theorem / lemma / corollary / proof | teorema / lema / corolario / demostración | teorema / lemma / corollario / dimostrazione | teorema / lema / corolário / demonstração |
| claim / conjecture / counterexample | afirmación / conjetura / contraejemplo | affermazione / congettura / controesempio | afirmação / conjectura / contraexemplo |
| integer / whole number | entero / número entero | intero / numero intero | inteiro / número inteiro |
| even / odd / parity | par / impar / paridad | pari / dispari / parità | par / ímpar / paridade |
| remainder (division) | residuo | resto | resto |
| divides, a ∣ b | divide a, a ∣ b | divide, a ∣ b | divide, a ∣ b |
| gcd / lcm | mcd / mcm | MCD / mcm | mdc / mmc |
| prime / composite | primo / compuesto | primo / composto | primo / composto |
| the 12-clock / clock arithmetic | el reloj de 12 / aritmética del reloj | l'orologio da 12 / aritmetica dell'orologio | o relógio de 12 / aritmética do relógio |
| congruent mod m | congruente módulo m | congruo modulo m | congruente módulo m |
| inverse / unit | inverso / unidad | inverso / unità | inverso / unidade |
| order / primitive root | orden / raíz primitiva | ordine / radice primitiva | ordem / raiz primitiva |
| division algorithm | algoritmo de la división | algoritmo della divisione | algoritmo da divisão |
| Euclidean algorithm | algoritmo de Euclides | algoritmo di Euclide | algoritmo de Euclides |
| Bézout's identity | identidad de Bézout | identità di Bézout | identidade de Bézout |
| Fundamental Theorem of Arithmetic | Teorema Fundamental de la Aritmética | Teorema fondamentale dell'aritmetica | Teorema Fundamental da Aritmética |
| Chinese Remainder Theorem | Teorema Chino del Resto | Teorema cinese del resto | Teorema Chinês do Resto |
| Fermat's little theorem | pequeño teorema de Fermat | piccolo teorema di Fermat | pequeno teorema de Fermat |
| Euler's phi function | función φ de Euler | funzione φ di Euler | função φ de Euler |
| Carmichael number / pseudoprime | número de Carmichael / pseudoprimo | numero di Carmichael / pseudoprimo | número de Carmichael / pseudoprimo |
| casting out nines | la prueba del nueve | la prova del nove | a prova dos noves |
| (strong) induction | inducción (fuerte) | induzione (forte) | indução (forte) |
| well-ordering principle | principio del buen orden | principio del buon ordinamento | princípio da boa ordenação |
| pigeonhole principle | principio del palomar | principio dei cassetti | princípio da casa dos pombos |
| Diophantine equation | ecuación diofántica | equazione diofantea | equação diofantina |
| perfect number / Mersenne prime | número perfecto / primo de Mersenne | numero perfetto / primo di Mersenne | número perfeito / primo de Mersenne |
| sieve of Eratosthenes | criba de Eratóstenes | crivello di Eratostene | crivo de Eratóstenes |
| muffin tin | molde de panquecitos | teglia per muffin | forma de cupcake |

## Added after the first pass
| English | es | it | pt |
|---|---|---|---|
| Make a still (button) | Hacer una imagen fija | Fai uno scatto | Fazer um still |
| Casebook (Creature Court) | Expediente | Fascicolo | Dossiê |
| flask / crate / loose atom | matraz / caja / átomo suelto | ampolla / cassa / atomo libero | frasco / caixa / átomo solto |
| trio (of numbers) | trío | terna | trio |
| Distillate (Proof Lab) | Destilado | Distillato | Destilado |
| Statement / Reason | Afirmación / Razón | Enunciato / Motivazione | Afirmação / Justificativa |
| toll / bead / pan (of a balance) | peaje / cuenta / platillo | pedaggio / perlina / piatto | pedágio / conta / prato |
| Calendar Round | Rueda Calendárica | Ruota calendariale | Roda Calendárica |
| beat / throw / ladder diagram (juggling) | tiempo / lanzamiento / diagrama de escalera | battuta / lancio / diagramma a scala | tempo / lançamento / diagrama em escada |
Keep Tzolk'in, Haab', siteswap, Moduku as they are. Inside formulas write the gcd/lcm abbreviation of the language too: mcd(4, 6), MCD(4, 6), mdc(4, 6).
