/* Modular Worlds · Proof Lab notebook recipes.
   One recipe per theorem of Chapters 0–10 that the flask bench does not already produce, plus the proofs told in Semester side quests (ref "Side quest").
   Each step: [statement, reason, [[wrong statement, Kevin's feedback], ...]].
   English only (i18n:no-es-pairs): editions translate it through i18n catalogs.
   kevin: [question, right answer, [[wrong answer, feedback], ...]]: one inspection question after the last step.
   dist: the Distillate (the proof in plain words). Wrong reasons are drawn from the other steps of the same proof. */
window.MW_NB=[
/* ---------- Chapter 0 ---------- */
{id:"n0h",chn:0,ref:"Teorema 0.1′",title:"La regola delle strette di mano",method:"Dimostrazione diretta, con un doppio conteggio",
 stmt:"In una molecola completa, il numero totale di mani è pari, quindi gli atomi con un numero dispari di mani sono in numero pari.",
 given:"Una molecola completa: ogni mano di ogni atomo tiene esattamente un legame",
 steps:[
  ["Ogni legame unisce esattamente due mani.","Definizione di molecola completa: un legame è una mano di un atomo che tiene una mano di un altro",[["Ogni atomo ha un numero pari di mani.","Non è vero: H ha 1 mano e N ne ha 3. La dimostrazione deve funzionare anche con gli atomi dal numero dispari di mani."],["Ogni legame unisce due atomi dello stesso tipo.","I legami dell’acqua uniscono O a H. I legami possono unire atomi diversi."]]],
  ["Mani totali = 2 × (numero di legami).","Conta ogni mano una volta: ogni mano sta in esattamente un legame, e ogni legame ha due mani",[["Mani totali = numero di legami.","Ogni legame usa due mani, quindi così ne conti solo la metà."],["Mani totali = 2 × (numero di atomi).","Gli atomi hanno 1, 2, 3 o 4 mani, non sempre 2."]]],
  ["Quindi il numero totale di mani è pari.","Definizione di pari: 2 per un intero",[["Quindi il numero di atomi è pari.","L’acqua ha 3 atomi. Il conteggio riguarda le mani, non gli atomi."],["Quindi ogni atomo ha un numero pari di mani.","Un totale pari può venire da parti dispari: 1 + 2 + 1 = 4."]]],
  ["Totale = (mani degli atomi con mani pari) + (mani degli atomi con mani dispari). La prima parte è pari, quindi anche la seconda è pari.","Pari + pari = pari e pari + dispari = dispari (Teorema 0.1): se la seconda parte fosse dispari, il totale sarebbe dispari",[["La seconda parte è dispari.","Allora il totale sarebbe pari + dispari = dispari, ma la riga prima dice che è pari."],["Entrambe le parti sono dispari.","La prima parte è una somma di numeri pari, quindi è pari (Teorema 0.1)."]]],
  ["Una somma di numeri dispari è pari solo quando sono in numero pari. Quindi gli atomi con mani dispari sono in numero pari.","Accoppia i termini dispari: ogni coppia è dispari + dispari = pari, e un termine dispari avanzato renderebbe dispari la somma (Teorema 0.1)",[["Quindi ci sono esattamente due atomi con mani dispari.","L’ammoniaca ne ha quattro: N e tre H. Un numero pari, non esattamente due."],["Quindi non ci sono atomi con mani dispari.","L’acqua ha due atomi H con una mano ciascuno."]]]],
 kevin:["Un azoto e un idrogeno hanno 3 + 1 = 4 mani, un totale pari. Il teorema dice che questa molecola si può completare?","No. Un totale pari è necessario ma non basta: il teorema esclude solo i totali dispari.",[["Sì: il totale è pari, quindi si può completare.","Questo è l’inverso. Il teorema dice completa ⇒ pari, non pari ⇒ completa. N–H lascia a N due mani libere e niente da tenere."]]],
 dist:"Ogni legame usa esattamente due mani, quindi le mani vanno sempre a coppie. Gli atomi con un numero pari di mani aggiungono una quantità pari, quindi anche gli atomi con mani dispari devono dare insieme una quantità pari, e questo succede solo quando sono in numero pari."},

{id:"n0s",chn:0,ref:"Teorema 0.2",title:"Quadrati pari",method:"Dimostrazione per assurdo",
 stmt:"Se n² è pari, allora n è pari.",given:"n è un intero e n² è pari",
 steps:[
  ["Supponiamo che n² sia pari e n sia dispari.","Dimostrazione per assurdo: supponi che la conclusione sia falsa",[["Supponiamo che n² sia pari e n sia pari.","Questa è la conclusione stessa. Supporla non dimostra niente."],["Supponiamo che n² sia dispari e n sia dispari.","Il dato è che n² è pari. Tieni il dato e nega solo la conclusione."]]],
  ["Allora n² = n × n è dispari.","Dispari × dispari = dispari (Teorema 0.1)",[["Allora n² = n × n è pari.","Dispari × dispari è dispari: (2k + 1)(2k + 1) = 2(2k² + 2k) + 1."],["Allora n² = 2n è pari.","n² vuol dire n × n, non 2 × n."]]],
  ["Quindi n² è sia pari sia dispari, il che è impossibile.","Ogni intero lascia esattamente un resto, 0 o 1, quando lo dividi per 2 (algoritmo della divisione)",[["Quindi n è sia pari sia dispari.","Lo scontro riguarda n², che è dato pari ed è appena risultato dispari."],["Quindi n² non è un intero.","n² è un intero. Lo scontro è che sarebbe sia pari sia dispari."]]],
  ["Quindi n è pari.","L’ipotesi che n sia dispari ha portato a una contraddizione",[["Quindi n² è dispari.","n² è pari: era un dato. È l’ipotesi «n è dispari» che deve cadere."],["Quindi n = 2.","La dimostrazione mostra che n è pari, non quale numero pari sia."]]]],
 kevin:["Su quale risultato precedente si è appoggiata la dimostrazione?","Dispari × dispari = dispari, dal Capitolo 0 (la ricetta Dispari × dispari in questo laboratorio).",[["Pari × qualsiasi = pari.","Quella regola parla di un fattore pari. Qui entrambi i fattori sono l’n dispari."],["Nessuno: la dimostrazione usa solo definizioni.","La seconda riga ha bisogno di dispari × dispari = dispari."]]],
 dist:"Se n fosse dispari, anche n per n sarebbe dispari. Ma n² è pari, e nessun numero è entrambe le cose. Quindi n dev’essere pari."},

{id:"n0d",chn:0,ref:"Teorema 0.3",title:"La diagonale",method:"Dimostrazione per assurdo",
 stmt:"Non esistono numeri interi p, q con (p/q)² = 2: √2 non è una frazione.",given:"L’affermazione da confutare: √2 = p/q",
 steps:[
  ["Supponiamo √2 = p/q con p, q numeri interi, ridotta ai minimi termini (p e q non entrambi pari).","Dimostrazione per assurdo; ogni frazione si può ridurre ai minimi termini",[["Supponiamo √2 = p/q con p, q numeri interi.","Senza «minimi termini», trovare p e q entrambi pari non è una contraddizione: 4/2 li ha entrambi pari (vedi il fascicolo di Kevin)."],["Supponiamo che √2 sia un numero intero.","Così escludi solo i numeri interi. L’affermazione riguarda ogni frazione p/q."]]],
  ["Allora p² = 2q².","Eleva al quadrato entrambi i membri di √2 = p/q e moltiplica per q²",[["Allora p = 2q.","Elevando al quadrato ottieni p²/q² = 2, quindi p² = 2q², non p = 2q."],["Allora p² = q² + 2.","p²/q² = 2 vuol dire p² = 2q²: moltiplica, non sommare."]]],
  ["Quindi p² è pari, e quindi p è pari: p = 2m per un certo intero m.","p² è 2 per un intero; poi il Teorema 0.2 (quadrati pari)",[["Quindi p è pari, per il Teorema 0.1.","Il Teorema 0.1 va da n a n². Tornare da p² a p è il Teorema 0.2."],["Quindi p = 2.","p pari vuol dire p = 2m per un certo intero m, non p = 2."]]],
  ["Allora 4m² = 2q², quindi q² = 2m², e anche q è pari.","Sostituisci p = 2m, dividi per 2, poi di nuovo il Teorema 0.2",[["Allora q² = 4m², quindi q = 2m.","2q² = 4m² dà q² = 2m², non 4m²."],["Allora q è dispari, perché p è pari.","Niente dice che p e q abbiano parità opposta. Calcola: q² = 2m²."]]],
  ["p e q sono entrambi pari, il che contraddice i minimi termini. Quindi √2 non è una frazione.","L’ipotesi ha portato a una contraddizione",[["Sono entrambi pari, quindi dividi per 2 e ricomincia.","Andrebbe avanti per sempre, ed è proprio l’idea, ma la dimostrazione pulita si ferma qui: i minimi termini vietano già che siano entrambi pari."],["Quindi √2 = 2m/q.","Questa è di nuovo solo l’ipotesi. Il punto è la contraddizione."]]]],
 kevin:["Dove esattamente la dimostrazione ha usato «minimi termini»?","Nell’ultima riga: «entrambi pari» è una contraddizione solo perché abbiamo supposto i minimi termini.",[["Nella seconda riga, per elevare al quadrato entrambi i membri.","Elevare al quadrato funziona con qualsiasi frazione. I minimi termini contano alla fine."]]],
 dist:"Se √2 fosse una frazione ridotta ai minimi termini, elevando al quadrato il numeratore dovrebbe essere pari, e poi anche il denominatore. Una frazione ai minimi termini non può averli entrambi pari, quindi √2 non è una frazione."},

{id:"n0o",chn:0,ref:"Teorema 0.6",title:"Le porte aperte",method:"Dimostrazione diretta, per accoppiamento",
 stmt:"Un intero positivo ha un numero dispari di divisori se e solo se è un quadrato perfetto.",given:"n è un intero positivo; contiamo i suoi divisori positivi",
 steps:[
  ["Per ogni divisore d di n, anche n/d è un divisore di n.","n = d · (n/d), quindi n/d è un numero intero che divide n",[["Per ogni divisore d di n, anche d + 1 è un divisore.","3 divide 6, ma 4 no."],["Per ogni divisore d di n, anche n − d è un divisore.","2 divide 10, ma 8 no."]]],
  ["Accoppia d con n/d. L’accoppiamento è reciproco: il compagno di n/d è di nuovo d.","n/(n/d) = d",[["Accoppia d con 2d.","2d non deve per forza dividere n: 3 divide 9, ma 6 no."],["Accoppia ogni divisore con il divisore successivo più grande.","Allora il compagno del compagno non è di nuovo d, e il divisore più grande resta senza compagno."]]],
  ["Un divisore è il compagno di sé stesso esattamente quando d = n/d, cioè quando d² = n.","Moltiplica entrambi i membri di d = n/d per d",[["Nessun divisore è mai il compagno di sé stesso.","Per n = 9, il divisore 3 ha come compagno 9/3 = 3."],["Il divisore 1 è il compagno di sé stesso.","1 è accoppiato con n, che è diverso da 1 a meno che n = 1."]]],
  ["Se n non è un quadrato perfetto, ogni divisore ha un compagno diverso da sé, quindi i divisori vanno a coppie e il loro numero è pari.","Nessun divisore soddisfa d² = n",[["Se n non è un quadrato, il numero di divisori è dispari.","Ogni divisore ha un compagno diverso da sé, quindi vanno a due a due: pari."],["Se n non è un quadrato, ha esattamente 2 divisori.","12 non è un quadrato e ha 6 divisori. Pari, ma non 2."]]],
  ["Se n = s², allora s è il compagno di sé stesso e ogni altro divisore va in coppia, quindi il numero di divisori è dispari.","d = s è l’unica soluzione positiva di d² = n",[["Se n = s², allora s e −s sono entrambi compagni di sé stessi.","Contiamo solo i divisori positivi, e −s non è uno di questi."],["Se n = s², ogni divisore è il compagno di sé stesso.","Solo s lo è. 16 ha 1 e 16, 2 e 8, e 4 da solo."]]]],
 kevin:["Perché un solo divisore può essere il compagno di sé stesso?","d² = n ha esattamente una soluzione positiva, d = √n.",[["Perché i quadrati hanno esattamente tre divisori.","16 ha 1, 2, 4, 8 e 16: cinque divisori. Il numero non è fisso."]]],
 dist:"I divisori vanno in coppie di compagni, d e n diviso d. L’unico divisore che può essere il compagno di sé stesso è la radice quadrata, quindi il numero è dispari esattamente quando n è un quadrato perfetto."},

{id:"n0t",chn:0,ref:"Teorema 0.7",title:"Quadrati in terne",method:"Dimostrazione per casi",
 stmt:"Il quadrato di qualsiasi intero lascia 0 o 1 quando lo metti in terne, mai 2. In particolare, se 3 | n², allora 3 | n.",given:"n è un intero",
 steps:[
  ["n = 3k, n = 3k + 1 oppure n = 3k + 2 per un certo intero k.","Algoritmo della divisione con b = 3: il resto è 0, 1 o 2",[["n = 3k oppure n = 3k + 1.","Così mancano 2, 5, 8, …: anche il resto 2 è possibile."],["n = 3k + 1 oppure n = 3k − 1.","Così mancano i multipli di 3."]]],
  ["Se n = 3k, allora n² = 9k² = 3(3k²): avanzo 0.","Algebra; 3k² è un intero",[["Se n = 3k, allora n² = 3k²: avanzo 0.","(3k)² = 9k², non 3k². L’avanzo per caso coincide, ma l’algebra è sbagliata."],["Se n = 3k, allora n² lascia 1.","9k² è 3 per 3k²: non avanza niente."]]],
  ["Se n = 3k + 1, allora n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1: avanzo 1.","Sviluppa (3k + 1)²",[["Se n = 3k + 1, allora n² = 9k² + 1.","(3k + 1)² ha anche il termine centrale 6k."],["Se n = 3k + 1, allora n² lascia 2.","9k² + 6k è un multiplo di 3, quindi l’avanzo è l’1."]]],
  ["Se n = 3k + 2, allora n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1: avanzo 1.","Sviluppa (3k + 2)², e 4 = 3 + 1",[["Se n = 3k + 2, allora n² lascia 4.","4 è più di 3: ci sta un’altra terna, e avanza 1."],["Se n = 3k + 2, allora n² lascia 2.","Sviluppa: 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1."]]],
  ["Quindi ogni quadrato lascia 0 o 1, mai 2. E se 3 | n², è possibile solo il caso n = 3k, quindi 3 | n.","I tre casi coprono ogni intero",[["Quindi se 3 | n, allora 3 | n².","Vero, ma è la direzione facile. L’affermazione è che 3 | n² obbliga 3 | n."],["Quindi ogni quadrato è un multiplo di 3.","4 = 2² lascia resto 1."]]]],
 kevin:["Perché basta controllare tre casi?","Ogni intero lascia esattamente uno dei resti 0, 1, 2 quando lo dividi per 3.",[["Perché abbiamo controllato n = 1, 2, 3 e ha funzionato.","Tre esempi non dimostrano niente. I casi 3k, 3k + 1 e 3k + 2 coprono ciascuno infiniti numeri."]]],
 dist:"Ogni numero è terne complete più 0, 1 o 2 in più. Eleva al quadrato ogni tipo: le terne complete restano complete, e uno o due in più lasciano entrambi esattamente uno in più. Quindi nessun quadrato lascia due, e un quadrato multiplo di 3 viene da un multiplo di 3."},

/* ---------- Chapter 1 ---------- */
{id:"n1d",chn:1,ref:"Teorema 1.1",title:"L’algoritmo della divisione",method:"Buon ordinamento, poi unicità",
 stmt:"Per ogni intero a e ogni intero b > 0, esistono e sono unici due interi q e r con a = qb + r e 0 ≤ r < b.",given:"a è un intero e b > 0 è un intero",
 steps:[
  ["Sia S l’insieme dei numeri a − kb (k intero) che sono ≥ 0. S non è vuoto.","Prendi k = −|a|: allora a − kb = a + |a|b ≥ a + |a| ≥ 0, perché b ≥ 1",[["S non è vuoto perché a ≥ 0.","a può essere negativo, come −7. Serve una scelta di k che funzioni per ogni a."],["S non è vuoto perché contiene b.","b sta in S solo se b = a − kb per un certo k, e non è detto che succeda."]]],
  ["S ha un elemento minimo r = a − qb, e r ≥ 0.","Principio del buon ordinamento: ogni insieme non vuoto di interi non negativi ha un elemento minimo",[["S ha un elemento massimo.","S non ha un elemento massimo: rendi k sempre più negativo. Il buon ordinamento dà un minimo."],["r = 0, perché 0 è il più piccolo intero non negativo.","Non è detto che 0 stia in S: per a = 7, b = 3, S = {1, 4, 7, …}."]]],
  ["Se r ≥ b, allora r − b = a − (q + 1)b sta in S ed è più piccolo di r. Quindi r < b.","Contraddirebbe la scelta di r come elemento minimo di S",[["Se r ≥ b, allora r + b sta in S ed è più grande.","Gli elementi più grandi non sono un problema. Uno più piccolo lo sarebbe."],["r < b because r is a remainder.","È proprio quello che stiamo dimostrando. Dirlo è circolare."]]],
  ["Quindi a = qb + r con 0 ≤ r < b. Questo dimostra l’esistenza.","Riordina r = a − qb",[["Quindi a = qb + r con 0 < r < b.","r può essere 0: per a = 6 e b = 3, r = 0."],["Quindi a = qb + r con 0 ≤ r ≤ b.","La riga prima ha mostrato r < b, in senso stretto."]]],
  ["Se anche a = q′b + r′ con 0 ≤ r′ < b, allora r − r′ = (q′ − q)b, quindi b | r − r′, e |r − r′| < b.","Sottrai le due equazioni; entrambi i resti stanno in 0, …, b − 1",[["Se anche a = q′b + r′, allora r = r′ perché sono entrambi resti.","Questa è l’affermazione. Mostrala: sottrai le due equazioni."],["Allora r − r′ = b.","|r − r′| è minore di b, quindi non può essere b."]]],
  ["L’unico multiplo di b strettamente tra −b e b è 0. Quindi r = r′, poi qb = q′b, quindi q = q′. Questo dimostra l’unicità.","b ≠ 0, quindi b si può semplificare",[["Quindi r = r′, ma q e q′ possono essere diversi.","qb + r = q′b + r dà qb = q′b, e b ≠ 0, quindi q = q′."],["Quindi r − r′ = 1.","1 non è un multiplo di b a meno che b = 1, e allora comunque r = r′ = 0."]]]],
 kevin:["Where does the proof use b > 0?","Per rendere S non vuoto, per rendere r − b più piccolo di r, e per semplificare b alla fine.",[["Da nessuna parte: funziona anche per b = 0.","Con b = 0 non c’è nessun r con 0 ≤ r < 0. Il teorema ha bisogno di b > 0."]]],
 dist:"Togli da a casse da b finché quello che resta è il più piccolo possibile senza diventare negativo. Se fosse b o più, ci starebbe un’altra cassa. Due avanzi diversi differirebbero di meno di una cassa, eppure di un numero intero di casse, quindi sono uguali."},

{id:"n1b",chn:1,ref:"Teorema 1.2",title:"Che cosa contiene il Libro",method:"Due direzioni",
 stmt:"Un numero W sta nel Libro dell’Acqua se e solo se W = 4m + 1 per un certo intero m ≥ 2.",given:"L’acqua pesa 2h + 5: due idrogeni di peso pari h ≥ 2 e un ossigeno di peso 5",
 steps:[
  ["Se W sta nel Libro, allora W = 2h + 5 con h = 2k per un certo intero k ≥ 1.","L’acqua è H₂O, e i pesi dell’idrogeno sono pari e almeno 2",[["W = h + 5 con h pari.","L’acqua ha due idrogeni: 2h + 5."],["W = 2h + 5 con h = 2k + 1.","I pesi dell’idrogeno sono pari."]]],
  ["Allora W = 4k + 5 = 4(k + 1) + 1, con m = k + 1 ≥ 2.","Algebra: 4k + 5 = 4k + 4 + 1",[["Allora W = 4k + 5: quattro per qualcosa più 5, non più 1.","4k + 5 = 4(k + 1) + 1: sposta un 4 dentro le casse."],["Allora W = 4(k + 1) + 1 con m = k + 1 ≥ 1.","k ≥ 1 dà m ≥ 2, il limite più preciso che il teorema enuncia."]]],
  ["Viceversa, sia W = 4m + 1 con m ≥ 2, e prendi h = 2(m − 1).","Risolvi 2h + 5 = 4m + 1 rispetto a h",[["Viceversa, prendi h = 2m.","Allora 2h + 5 = 4m + 5, non 4m + 1."],["Viceversa, ogni W dispari sta nel Libro.","7 = 4 · 1 + 3 è dispari, e 2h + 5 = 7 dà h = 1, che non è pari."]]],
  ["h = 2(m − 1) è pari, h ≥ 2 perché m ≥ 2, e 2h + 5 = 4m − 4 + 5 = 4m + 1 = W. Quindi W sta nel Libro.","Verifica la ricetta",[["h è pari, quindi abbiamo finito.","Dobbiamo anche verificare che h ≥ 2 e che dia davvero W."],["h = 2(m − 1) ≥ 0, e va bene.","h = 0 sarebbe un idrogeno senza peso. m ≥ 2 dà h ≥ 2."]]]],
 kevin:["Perché il Libro comincia da 9 e non da 5?","Perché h ≥ 2: l’acqua più leggera pesa 2 · 2 + 5 = 9, quindi m ≥ 2.",[["Perché 5 è primo.","Essere primo non c’entra: h = 0 non è permesso."]]],
 dist:"Due idrogeni di peso pari aggiungono un multiplo di 4, e l’ossigeno aggiunge 5, cioè 4 più 1. Al contrario, ogni numero che è uno in più di un multiplo di 4, da 9 in su, si divide in un ossigeno e due idrogeni pari uguali."},

{id:"n1v",chn:1,ref:"Teorema 1.3",title:"Carta del Caveau V1",method:"Dimostrazione diretta",
 stmt:"Il prodotto di due pesi del Libro è un peso del Libro.",given:"Due pesi nel Libro dell’Acqua",
 steps:[
  ["Siano i pesi 4m + 1 e 4n + 1 con m, n ≥ 2.","Teorema 1.2",[["Siano entrambi i pesi 4m + 1.","La stessa lettera due volte copre solo un peso per sé stesso, come 9 × 9."],["Siano i pesi 4m e 4n.","I pesi del Libro sono uno in più di un multiplo di 4."]]],
  ["(4m + 1)(4n + 1) = 16mn + 4m + 4n + 1 = 4(4mn + m + n) + 1.","Sviluppa il prodotto (proprietà distributiva)",[["(4m + 1)(4n + 1) = 16mn + 1.","Mancano i termini misti 4m e 4n."],["(4m + 1)(4n + 1) = 4mn + 1.","Sviluppa tutto: 16mn + 4m + 4n + 1."]]],
  ["4mn + m + n ≥ 16 + 2 + 2 ≥ 2.","m, n ≥ 2",[["4mn + m + n è un intero, e questo basta.","Il Teorema 1.2 vuole anche che sia almeno 2."],["4mn + m + n ≥ 2 perché è positivo.","Positivo significa solo ≥ 1. Usa m, n ≥ 2."]]],
  ["Quindi il prodotto sta nel Libro.","Teorema 1.2 con 4mn + m + n al posto di m",[["Quindi il prodotto è un multiplo di 4.","È uno in più di un multiplo di 4."],["Quindi il prodotto è un primo del Libro.","9 × 13 = 117 sta nel Libro, ma è un prodotto di due pesi del Libro."]]]],
 kevin:["Sembra Dispari × dispari del Capitolo 0. Che cosa è cambiato?","Casse da 4 invece di coppie, e un controllo che il risultato sia almeno 9.",[["Niente: un prodotto di numeri dispari è dispari, quindi sta nel Libro.","Dispari non basta: 3 è dispari ma non sta nel Libro. Il Libro vuole avanzo 1 in casse da 4."]]],
 dist:"Ogni peso è una pila di quattro più uno. Quando moltiplichi, ogni parte che tocca un quattro è ancora fatta di quattro, e si incontrano solo i due uno, che danno uno. Quindi il prodotto è una pila di quattro più uno, e abbastanza grande da stare nel Libro."},

/* ---------- Chapter 2 ---------- */
{id:"n2c",chn:2,ref:"Teorema 2.1",title:"Multipli comuni",method:"Algoritmo della divisione e minimalità",
 stmt:"Ogni multiplo comune di a e b è un multiplo di mcm(a, b).",given:"a, b sono interi positivi; L = mcm(a, b) è il loro minimo multiplo comune positivo",
 steps:[
  ["Sia M un multiplo comune qualsiasi di a e b.","Impostazione",[["Sia M = L.","Allora non c’è niente da dimostrare. M deve essere un multiplo comune qualsiasi."],["Sia M = ab.","ab è un multiplo comune. L’affermazione riguarda tutti."]]],
  ["Dividi: M = qL + r con 0 ≤ r < L.","Algoritmo della divisione (Teorema 1.1)",[["Dividi: L = qM + r.","Vogliamo far stare copie di L dentro M, quindi dividi M per L."],["M = qL, perché L divide ogni multiplo comune.","Questa è l’affermazione stessa: circolare."]]],
  ["a e b dividono entrambi M e qL, quindi dividono entrambi r = M − qL.","Un divisore comune di due numeri divide la loro differenza (le casse si sommano)",[["a e b dividono r perché r < L.","Essere piccolo non dice nulla sulla divisibilità."],["Solo a divide r.","Lo stesso ragionamento funziona per b."]]],
  ["Quindi r è un multiplo comune di a e b con 0 ≤ r < L. Se r > 0, sarebbe un multiplo comune positivo più piccolo di L.","L è il minimo multiplo comune positivo (definizione di mcm)",[["Quindi r = L.","r < L, strictly."],["Quindi r è negativo.","L’algoritmo della divisione dà r ≥ 0."]]],
  ["Quindi r = 0, e M = qL: L divide M.","Definizione di divide",[["Quindi M = L.","M = qL, e q può essere qualsiasi: M = 3L va benissimo."],["Quindi L divide r ma forse non M.","Con r = 0, M = qL è un multiplo di L."]]]],
 kevin:["Perché usare L e non un altro multiplo comune?","Perché L è il più piccolo positivo: è questo che rende impossibile un avanzo positivo più piccolo.",[["Perché L = ab.","mcm(4, 6) = 12, non 24."]]],
 dist:"Fai stare dentro M quante più copie possibile del minimo comune multiplo. L’avanzo è di nuovo un multiplo comune, ma più piccolo del minimo, quindi dev’essere nulla."},

{id:"n2m",chn:2,ref:"Teorema 2.2",title:"Incontrati una volta, incontrati per sempre",method:"Dimostrazione diretta",
 stmt:"Se x sta in due Libri di passo d ed e, allora i pesi in comune da x in poi sono esattamente x, x + L, x + 2L, …, dove L = mcm(d, e).",given:"x sta nel Libro di passo d e nel Libro di passo e",
 steps:[
  ["Sia y ≥ x. Allora y sta nel Libro-d esattamente quando d | y − x.","x sta nel Libro-d e y viene dopo, quindi da x in poi il Libro-d è x, x + d, x + 2d, …",[["y sta nel Libro-d esattamente quando d | y.","Il Libro non comincia da 0. Misura da x, un peso che ci sta già."],["y sta nel Libro-d esattamente quando y − x = d.","y − x può essere qualsiasi multiplo di d: d, 2d, 3d, …"]]],
  ["Allo stesso modo, y sta nel Libro-e esattamente quando e | y − x.","Lo stesso motivo, per il Libro-e",[["y sta nel Libro-e esattamente quando d | y − x.","Il Libro-e avanza a passi di e."],["y sta nel Libro-e esattamente quando e | y.","Misura a partire da x, come prima."]]],
  ["Quindi y sta in entrambi i Libri esattamente quando y − x è un multiplo comune di d ed e.","Definizione di multiplo comune",[["…esattamente quando y − x = de.","de è un multiplo comune; ce ne sono altri, anche più piccoli."],["…esattamente quando y − x = d + e.","Multipli comuni, non somme."]]],
  ["Questo succede esattamente quando L | y − x, cioè quando y è x, x + L, x + 2L, …","Teorema 2.1 per una direzione; d | L ed e | L per l’altra",[["…esattamente quando y − x = L.","Funziona ogni multiplo di L: 2L, 3L, …"],["…esattamente quando de | y − x.","Per d = 4 ed e = 6, basta 12 | y − x. Non serve 24."]]]],
 kevin:["L’ultima riga è un «esattamente quando». Quale direzione dà il Teorema 2.1, e da dove viene l’altra?","Teorema 2.1: un multiplo comune è un multiplo di L. Nell’altro verso: un multiplo di L è multiplo di d e di e, perché d | L ed e | L.",[["Il Teorema 2.1 dà entrambe le direzioni.","Dice solo che ogni multiplo comune è un multiplo di L. L’inverso è casse di casse."]]],
 dist:"Da un peso in comune, ogni Libro avanza con i suoi passi, quindi un peso successivo è in comune esattamente quando la distanza è un numero intero di passi di entrambi i Libri. Quelle distanze sono esattamente i multipli del minimo comune multiplo."},

{id:"n2n",chn:2,ref:"Teorema 2.3",title:"Un test per il «mai»",method:"Dimostrazione diretta, poi contronominale",
 stmt:"Se i Libri con inizi s, t e passi d, e hanno un peso in comune, allora MCD(d, e) divide s − t.",given:"I Libri s, s + d, s + 2d, … e t, t + e, t + 2e, … hanno un peso in comune",
 steps:[
  ["s + id = t + je per certi interi i, j.","Ogni peso del primo Libro è s + id, ogni peso del secondo è t + je",[["s + id = t + id.","Libri diversi possono fare numeri di passi diversi: usa due lettere."],["s = t.","Avere un peso in comune non vuol dire avere lo stesso inizio."]]],
  ["Quindi s − t = je − id.","Riordina",[["Quindi s − t = (j − i)(e − d).","Riordina con attenzione: s − t = je − id."],["Quindi s − t = id − je.","Controlla il segno: s − t = je − id."]]],
  ["Sia g = MCD(d, e). Allora g | d e g | e.","Definizione di MCD",[["Allora g | s e g | t.","g è costruito dai passi d ed e, non dagli inizi."],["Allora g = de.","MCD(4, 6) = 2, non 24."]]],
  ["Quindi g divide je − id = s − t.","Casse mescolate (Teorema 0.5)",[["Quindi g = s − t.","g divide s − t; non deve per forza essere uguale. Dividere non è essere uguale."],["Quindi s − t divide g.","Al contrario: g divide s − t."]]],
  ["Contronominale: se MCD(d, e) non divide s − t, i Libri non si incontrano mai.","«P implica Q» equivale a «non Q implica non P»",[["Inverso: se MCD(d, e) divide s − t, i Libri si incontrano.","Questo è l’inverso. È vero (Teorema 7.3), ma questa dimostrazione non lo mostra."],["Se MCD(d, e) divide s − t, i Libri non si incontrano mai.","Al contrario. Il test rileva il «mai» quando g non divide."]]]],
 kevin:["Perché i Libri 4n + 1 e 4n + 3 non si incontrano mai?","MCD(4, 4) = 4 non divide 1 − 3 = −2.",[["Perché 1 e 3 sono entrambi dispari.","Inizi dispari possono incontrarsi: 4n + 1 e 6n + 3 hanno in comune 9."]]],
 dist:"Se due Libri hanno un peso in comune, la differenza dei loro inizi è fatta di passi dei due Libri. Tutto ciò che divide entrambi i passi divide quella differenza. Quindi se l’MCD dei passi non divide la differenza degli inizi, i Libri non possono mai incontrarsi."},

/* ---------- Chapter 3 ---------- */
{id:"n3f",chn:3,ref:"Lemma 3.1",title:"Il lemma della forgia, tutte e due le metà",method:"Stessi divisori, stesso massimo divisore",
 stmt:"Se a = qb + r, allora MCD(a, b) = MCD(b, r).",given:"a, b, q, r sono interi con a = qb + r",
 steps:[
  ["Sia d un divisore comune qualsiasi di a e b.","Impostazione: confronta i divisori comuni delle due coppie",[["Sia d = MCD(a, b).","Comincia con un divisore comune qualsiasi; poi i massimi coincideranno."],["Sia d un divisore qualsiasi di a.","d deve dividere anche b."]]],
  ["Allora d divide a − qb = r.","Casse mescolate: d | a e d | b danno d | a · 1 + b · (−q)",[["Allora d divide a + b = r.","r = a − qb."],["Allora r divide d.","Al contrario: d divide r."]]],
  ["Viceversa, sia d un divisore comune qualsiasi di b e r. Allora d divide qb + r = a.","Di nuovo casse mescolate (la ricetta del lemma della forgia sul banco)",[["Viceversa, ogni divisore di r divide a.","d deve dividere anche b: 3 divide r = 3, ma non a = 7 = 2 · 2 + 3."],["Viceversa, d divide a perché d ≤ a.","La grandezza non dice nulla sulla divisibilità."]]],
  ["Quindi le coppie (a, b) e (b, r) hanno esattamente gli stessi divisori comuni.","Le due righe precedenti",[["Quindi a = r.","Stessi divisori, non stessi numeri."],["Quindi MCD(a, b) divide MCD(b, r), ma forse non viceversa.","Sono state mostrate entrambe le direzioni."]]],
  ["Gli stessi divisori comuni hanno lo stesso massimo: MCD(a, b) = MCD(b, r).","Definizione di MCD",[["Quindi MCD(a, b) = r.","MCD(b, r) non deve per forza essere r."],["Quindi MCD(a, b) = MCD(a, r).","Non è quello che abbiamo mostrato, ed è falso: 10 = 2 · 3 + 4, MCD(10, 3) = 1, ma MCD(10, 4) = 2."]]]],
 kevin:["La dimostrazione ha bisogno di 0 ≤ r < b?","No. Funziona per interi qualsiasi con a = qb + r. Euclide usa il resto piccolo solo per far rimpicciolire i numeri.",[["Sì, altrimenti r non è un resto.","I passaggi sulla divisibilità non usano mai la grandezza di r."]]],
 dist:"Tutto ciò che divide a e b divide anche quello che resta dopo aver tolto copie di b da a, e tutto ciò che divide b e l’avanzo divide di nuovo a. Quindi le due coppie hanno gli stessi divisori comuni, e quindi lo stesso massimo."},

{id:"n3b",chn:3,ref:"Teorema 3.2",title:"L’identità di Bézout",method:"Buon ordinamento",
 stmt:"Per interi a, b non entrambi 0, MCD(a, b) è il più piccolo numero positivo della forma ax + by. In particolare, ax + by = MCD(a, b) per certi interi x, y.",given:"a, b sono interi, non entrambi 0",
 steps:[
  ["Sia S l’insieme dei numeri positivi della forma ax + by. S non è vuoto.","a · a + b · b = a² + b² > 0, perché a, b non sono entrambi 0",[["S non è vuoto perché contiene MCD(a, b).","È proprio quello che stiamo dimostrando: circolare."],["S non è vuoto perché contiene 1.","1 = ax + by solo quando MCD(a, b) = 1."]]],
  ["Sia s = ax₀ + by₀ l’elemento minimo di S.","Principio del buon ordinamento",[["Sia s l’elemento massimo di S.","S non ha un elemento massimo: moltiplica x e y per 10."],["Sia s = a + b.","a + b sta in S se è positivo, ma non è detto che sia il minimo."]]],
  ["Dividi: a = qs + r con 0 ≤ r < s. Allora r = a − q(ax₀ + by₀) = a(1 − qx₀) + b(−qy₀).","Algoritmo della divisione, poi sostituisci s = ax₀ + by₀",[["Dividi: s = qa + r.","Vogliamo verificare se s divide a, quindi dividi a per s."],["r = a − qs, che non è della forma ax + by.","Sostituisci s = ax₀ + by₀: r = a(1 − qx₀) + b(−qy₀) è di quella forma."]]],
  ["r ha la forma ax + by e r < s, quindi r non è positivo: r = 0, e s | a. Allo stesso modo s | b.","s è il più piccolo numero positivo di quella forma",[["r < s, so r is negative.","L’algoritmo della divisione dà r ≥ 0."],["Quindi s = a.","s divide a; non deve per forza essere uguale ad a."]]],
  ["s è un divisore comune di a e b, quindi s ≤ MCD(a, b).","MCD(a, b) è il massimo comune divisore",[["s è un divisore comune, quindi s = MCD(a, b).","Un divisore comune non è per forza il massimo. La riga successiva finisce il lavoro."],["Quindi s ≥ MCD(a, b).","Essere un divisore comune dà l’altra disuguaglianza."]]],
  ["MCD(a, b) divide a e b, quindi divide ax₀ + by₀ = s, quindi MCD(a, b) ≤ s. Perciò s = MCD(a, b).","Casse mescolate; un multiplo positivo di g è almeno g",[["MCD(a, b) ≤ s perché l’MCD è il più piccolo.","L’MCD è il massimo comune divisore. Usa casse mescolate: divide s."],["Quindi MCD(a, b) = 1.","Solo quando a e b sono coprimi."]]]],
 kevin:["Dove è stato usato «a e b non entrambi 0»?","Nella prima riga, per sapere che S non è vuoto.",[["Nel passo della divisione, per dividere per s.","s > 0 perché sta in S. L’ipotesi serviva prima, per avere S non vuoto."]]],
 dist:"Prendi il più piccolo mix positivo di a e b. Dividendo a per esso resta un altro mix ancora più piccolo, quindi non resta niente: divide a, e anche b. Ogni divisore comune divide qualsiasi mix, quindi questo mix minimo è il massimo comune divisore."},

{id:"n3l",chn:3,ref:"Corollario 3.3",title:"La leggenda dei fabbri",method:"Due direzioni",
 stmt:"Una perlina di peso t si può bilanciare con pesi a e b se e solo se MCD(a, b) | t.",given:"Pesi a e b, quanti ne servono, su entrambi i piatti",
 steps:[
  ["Una perlina di peso t si può bilanciare esattamente quando t = ax + by per certi interi x, y.","I pesi sul piatto della perlina contano come negativi, quelli sull’altro piatto come positivi",[["…esattamente quando t = ax + by con x, y ≥ 0.","I pesi possono andare su entrambi i piatti, quindi x e y possono essere negativi."],["…esattamente quando a | t oppure b | t.","3 · 5 − 2 · 7 = 1 bilancia 1 con pesi 5 e 7, e nessuno dei due divide 1."]]],
  ["Se t = ax + by, allora g = MCD(a, b) divide t.","Casse mescolate (g | a e g | b)",[["Se t = ax + by, allora t = g.","Molti numeri sono mix. Sono tutti multipli di g, non uguali a g."],["Se t = ax + by, allora t divide g.","Al contrario."]]],
  ["Viceversa, Bézout dà g = ax₀ + by₀.","Teorema 3.2",[["Viceversa, g = a + b.","MCD(5, 7) = 1, non 12."],["Viceversa, g = ab.","L’MCD divide a, quindi è al massimo a."]]],
  ["Se t = gk, allora t = a(kx₀) + b(ky₀): la perlina è bilanciata.","Moltiplica per k la ricetta per g",[["Se t = gk, allora t = a(x₀ + k) + b(y₀ + k).","Moltiplica, non sommare: t = a(kx₀) + b(ky₀)."],["Se t = gk, allora t = a(kx₀) + by₀.","Entrambi i termini vanno moltiplicati per k."]]]],
 kevin:["Con pesi 5 e 7, come bilanci 4?","Moltiplica 1 = 3 · 5 − 2 · 7 per 4: 4 = 12 · 5 − 8 · 7.",[["4 = 5 − 1, quindi usa un 5 e togli un 1.","Non c’è nessun peso 1. Prima costruisci 1 con 5 e 7."]]],
 dist:"Ogni bilanciamento è un mix dei due pesi, e ogni divisore comune dei pesi divide ogni mix. Al contrario, Bézout dà un mix uguale all’MCD, e ripetere quella ricetta abbastanza volte bilancia qualsiasi multiplo dell’MCD."},

/* ---------- Chapter 4 ---------- */
{id:"n4s",chn:4,ref:"Teorema 4.2",title:"Tutte le soluzioni",method:"Due direzioni, con il lemma di Euclide",
 stmt:"Sia d = MCD(a, b) e supponiamo che (x₀, y₀) risolva ax + by = c. Allora le soluzioni sono esattamente x = x₀ + (b/d)t, y = y₀ − (a/d)t, con t intero qualsiasi.",given:"ax₀ + by₀ = c, d = MCD(a, b), a e b non nulli",
 steps:[
  ["Per ogni intero t, x = x₀ + (b/d)t, y = y₀ − (a/d)t è una soluzione.","a(b/d)t − b(a/d)t = (ab/d)t − (ab/d)t = 0, quindi il totale è ancora c",[["Per ogni t, x = x₀ + bt, y = y₀ + at è una soluzione.","Allora il totale cambia di 2abt. Le variazioni devono annullarsi, quindi y deve scendere."],["Per ogni t, x = x₀ + t, y = y₀ − t è una soluzione.","Allora il totale cambia di (a − b)t, che non è 0 a meno che a = b."]]],
  ["Viceversa, sia (x, y) una soluzione qualsiasi. Sottraendo, a(x − x₀) = b(y₀ − y).","ax + by = c = ax₀ + by₀",[["Sottraendo, a(x − x₀) = b(y − y₀).","Move the b terms carefully: b(y₀ − y)."],["Allora x = x₀ e y = y₀.","Le soluzioni sono tante. Il punto è descriverle tutte."]]],
  ["Dividi per d: (a/d)(x − x₀) = (b/d)(y₀ − y), dove a/d e b/d sono interi con MCD 1.","d = MCD(a, b); dividendo a e b per il loro MCD restano numeri coprimi",[["Dividi per ab.","Vogliamo interi da entrambe le parti, quindi dividi per l’MCD."],["a/d e b/d hanno ancora in comune il fattore d.","Dividere per l’MCD toglie ogni fattore comune: MCD(a/d, b/d) = 1."]]],
  ["b/d divide (a/d)(x − x₀) e MCD(b/d, a/d) = 1, quindi b/d divide x − x₀: x − x₀ = (b/d)t per un certo intero t.","Lemma di Euclide (Lemma 4.1)",[["b/d divide x − x₀ solo perché divide il prodotto.","Senza MCD 1 non funziona: 6 divide 4 · 3, ma non 4. Il lemma di Euclide vuole numeri coprimi."],["a/d divide x − x₀.","Guarda quale numero divide il prodotto: è b/d."]]],
  ["Sostituisci: (a/d)(b/d)t = (b/d)(y₀ − y), quindi y₀ − y = (a/d)t, cioè y = y₀ − (a/d)t.","Semplifica b/d, che non è 0",[["Quindi y = y₀ + (a/d)t.","Sign: y₀ − y = (a/d)t gives y = y₀ − (a/d)t."],["Quindi y = y₀ − at.","Semplifica b/d da entrambe le parti: resta (a/d)t."]]]],
 kevin:["Perché dividere per d prima di usare il lemma di Euclide?","Il lemma di Euclide vuole numeri coprimi, e a/d e b/d sono coprimi mentre a e b potrebbero non esserlo.",[["Per rendere i numeri più piccoli.","La grandezza non c’entra. Senza coprimalità, il lemma di Euclide non si applica."]]],
 dist:"Due soluzioni qualsiasi differiscono per una variazione che lascia il totale invariato. Togli il fattore comune, e le parti coprime obbligano la variazione di x a essere un numero intero di passi di b fratto d, il che fissa anche la variazione di y."},

{id:"n4m",chn:4,ref:"Teorema 4.3",title:"Lo specchio",method:"Soluzioni standard",
 stmt:"Per monete coprime a, b e N = ab − a − b: per ogni intero t, esattamente uno tra t e N − t è pagabile.",given:"MCD(a, b) = 1; un pedaggio t è pagabile quando t = ax + by con x, y ≥ 0",
 steps:[
  ["Tra le soluzioni di ax + by = t, esattamente una ha 0 ≤ x ≤ b − 1. Chiamala la soluzione standard.","Le soluzioni esistono per Bézout, e per il Teorema 4.2 con d = 1 i valori di x sono x₀ + bt: esattamente uno in ogni sequenza di b interi consecutivi",[["Esattamente una soluzione ha x ≥ 0.","Infinite hanno x ≥ 0: x₀ + bt per t grande."],["Ogni soluzione ha 0 ≤ x ≤ b − 1.","x si muove a passi di b, quindi un solo valore cade in 0, …, b − 1."]]],
  ["t è pagabile esattamente quando la sua soluzione standard ha y ≥ 0.","Ogni altra soluzione ha x < 0, oppure x ≥ b con una y più piccola",[["t è pagabile esattamente quando qualche soluzione ha x ≥ 0.","Serve anche y ≥ 0. Tra le soluzioni con x ≥ 0, quella standard ha la y più grande."],["t è pagabile esattamente quando t ≥ 0.","Con monete da 5 e 7, il pedaggio 1 non è pagabile."]]],
  ["Se (x, y) è la soluzione standard per t, allora N − t = a(b − 1 − x) + b(−1 − y).","N − t = ab − a − b − ax − by; raggruppa",[["N − t = a(b − x) + b(a − y).","Sviluppa: ab − ax + ab − by = 2ab − t, non N − t."],["N − t = a(−x) + b(−y).","Questo è −t. N aggiunge ab − a − b = a(b − 1) + b(−1)."]]],
  ["0 ≤ b − 1 − x ≤ b − 1, quindi questa è la soluzione standard per N − t.","0 ≤ x ≤ b − 1",[["b − 1 − x potrebbe essere negativo.","x ≤ b − 1 dà b − 1 − x ≥ 0."],["È una soluzione, ma forse non quella standard.","Il suo valore di x sta in 0, …, b − 1, e solo la soluzione standard ce l’ha lì."]]],
  ["Quindi N − t è pagabile esattamente quando −1 − y ≥ 0, cioè quando y < 0: esattamente quando t non è pagabile.","Test di pagabilità per N − t e per t (seconda riga)",[["N − t è pagabile esattamente quando y ≥ 0.","Its y-value is −1 − y, and −1 − y ≥ 0 means y ≤ −1."],["Possono essere pagabili entrambi quando y = −1/2.","y is an integer: either y ≥ 0 or y ≤ −1."]]]],
 kevin:["Dove è stato usato MCD(a, b) = 1?","Nella prima riga: le soluzioni esistono, e x si muove a passi di b, quindi esattamente una x cade in 0, …, b − 1.",[["Da nessuna parte.","Con monete da 4 e 6, i pedaggi dispari non hanno proprio soluzioni."]]],
 dist:"Ogni pedaggio ha un modo standard di scriverlo con poche monete da a. Il pedaggio specchio N − t ha il modo standard specchiato, e il suo numero di monete da b è meno uno meno il numero originale. Esattamente uno di questi due numeri non è negativo, quindi in ogni coppia specchio esattamente un pedaggio è pagabile."},

{id:"n4t",chn:4,ref:"Corollario 4.4",title:"Il teorema dei pedaggi di Sylvester",method:"Usa lo specchio",
 stmt:"Per monete coprime a, b, il più grande pedaggio non pagabile è N = ab − a − b, ed esattamente (a − 1)(b − 1)/2 pedaggi non sono pagabili.",given:"MCD(a, b) = 1 e lo specchio (Teorema 4.3)",
 steps:[
  ["I pedaggi negativi non sono mai pagabili.","ax + by ≥ 0 whenever x, y ≥ 0",[["0 non è pagabile.","0 = a · 0 + b · 0: non paghi niente."],["I pedaggi negativi si pagano con monete negative.","Paying means x, y ≥ 0."]]],
  ["Se t > N, allora N − t < 0 non è pagabile, quindi t è pagabile.","Lo specchio (Teorema 4.3)",[["Se t > N, allora t non è pagabile.","Lo specchio dice il contrario: il suo compagno è negativo, quindi non pagabile, quindi t è pagabile."],["Se t > N, allora t è pagabile perché è grande.","La grandezza da sola non dimostra niente; lo specchio sì."]]],
  ["N non è pagabile, perché il suo specchio N − N = 0 è pagabile.","Lo specchio (Teorema 4.3)",[["N è pagabile, perché N = ab − a − b.","−a − b vuol dire monete negative. Decide lo specchio: 0 è pagabile, quindi N no."],["N + 1 è il più grande pedaggio non pagabile.","Ogni pedaggio sopra N è pagabile."]]],
  ["Quindi ogni pedaggio non pagabile sta in 0, 1, …, N, e N è il più grande.","Le tre righe precedenti",[["Quindi ogni numero fino a N non è pagabile.","0 è pagabile, e lo è anche a. I pedaggi non pagabili sono sparsi."],["Quindi ci sono N pedaggi non pagabili.","Solo metà di 0, …, N non sono pagabili, come mostra la riga successiva."]]],
  ["Lo specchio accoppia t con N − t dentro 0, …, N. Ogni coppia ha un pedaggio pagabile e uno non pagabile, e nessun pedaggio è lo specchio di sé stesso.","Teorema 4.3; N è dispari per a, b coprimi, quindi t = N − t è impossibile",[["Qualche pedaggio potrebbe essere lo specchio di sé stesso.","Servirebbe N = 2t, ma N = ab − a − b è sempre dispari quando a e b sono coprimi."],["Ogni coppia ha due pedaggi non pagabili.","Lo specchio dice che in ogni coppia esattamente uno è pagabile."]]],
  ["Quindi esattamente (N + 1)/2 = (a − 1)(b − 1)/2 pedaggi non sono pagabili.","N + 1 numeri, la metà; e ab − a − b + 1 = (a − 1)(b − 1)",[["Quindi esattamente N/2 non sono pagabili.","Da 0 a N ci sono N + 1 numeri."],["Quindi esattamente (a − 1)(b − 1) non sono pagabili.","Questo è quanti numeri ci sono da 0 a N; la metà non sono pagabili."]]]],
 kevin:["Verifica il conto per monete da 5 e 7.","N = 23, e (4 · 6)/2 = 12 pedaggi non sono pagabili.",[["N = 23, quindi 23 pedaggi non sono pagabili.","Solo metà dei 24 numeri 0, …, 23 non sono pagabili: 12."]]],
 dist:"Sopra N ogni pedaggio è pagabile, perché il suo specchio è negativo, e N stesso non lo è, perché il suo specchio è zero. Lo specchio divide i numeri da 0 a N in coppie con esattamente un pedaggio non pagabile ciascuna, quindi la metà non sono pagabili."},

/* ---------- Chapter 5 ---------- */
{id:"n5p",chn:5,ref:"Lemma 5.1",title:"Ogni numero ha un divisore primo",method:"Il più piccolo controesempio",
 stmt:"Ogni intero n > 1 è divisibile per qualche primo.",given:"n > 1 è un intero",
 steps:[
  ["Sia D l’insieme dei divisori di n maggiori di 1. D non è vuoto.","n > 1 divide sé stesso",[["D non è vuoto perché contiene 2.","2 divide n solo quando n è pari."],["D non è vuoto perché contiene 1.","D contiene solo divisori maggiori di 1."]]],
  ["Sia q l’elemento minimo di D.","Principio del buon ordinamento",[["Sia q l’elemento massimo di D.","Il massimo è n stesso, che può essere composto."],["Sia q = 2.","Non è detto che 2 divida n."]]],
  ["Se q fosse composto, allora q = ab con 1 < a < q.","Definizione di composto",[["Se q fosse composto, allora q = 1 · q.","Ogni numero è 1 · q. Composto vuol dire una fattorizzazione con entrambe le parti maggiori di 1."],["Se q fosse composto, q sarebbe pari.","9 è composto e dispari."]]],
  ["Allora a | q e q | n, quindi a | n: a sta in D ed è più piccolo di q. È impossibile, quindi q è primo.","Casse di casse (Teorema 0.4); q è l’elemento minimo di D",[["Allora a | n perché a < n.","Più piccolo non vuol dire che divide. Usa a | q e q | n."],["Allora q è primo perché q < n.","Il motivo non è essere più piccolo di n; è essere il minimo in D."]]]],
 kevin:["Perché scegliere il più piccolo divisore maggiore di 1?","Ogni suo fattore sarebbe un divisore maggiore di 1 ancora più piccolo, quindi non può averne.",[["Perché i numeri piccoli di solito sono primi.","«Di solito» non è una dimostrazione. Essere il minimo vieta un fattore più piccolo."]]],
 dist:"Guarda il più piccolo divisore di n maggiore di 1. Se si potesse spezzare in fattori più piccoli, anche quei fattori dividerebbero n e sarebbero ancora più piccoli. Quindi non si può spezzare: è primo."},

{id:"n5e",chn:5,ref:"Teorema 5.2",title:"Le vette non finiscono mai",method:"Costruzione",
 stmt:"I numeri primi sono infiniti.",given:"Una lista finita qualsiasi di primi p₁, …, pₖ",
 steps:[
  ["Sia N = p₁p₂⋯pₖ + 1.","Costruzione",[["Sia N = p₁p₂⋯pₖ, che dev’essere primo.","N = p₁⋯pₖ è divisibile per ogni pᵢ, quindi non è primo. È il + 1 che aiuta."],["Sia N = p₁ + p₂ + ⋯ + pₖ + 1.","Una somma non aiuta: serve che ogni pᵢ divida la parte grande."]]],
  ["N > 1, quindi qualche primo q divide N.","Lemma 5.1",[["N è primo.","Non sempre: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30.031 = 59 · 509."],["N non ha divisori primi.","Ogni intero maggiore di 1 ne ha uno (Lemma 5.1)."]]],
  ["Se q fosse uno dei pᵢ, dividerebbe N e p₁⋯pₖ, quindi dividerebbe la loro differenza, 1.","Un divisore comune di due numeri divide la loro differenza",[["Se q fosse uno dei pᵢ, allora q = N.","q divide N; non deve per forza essere uguale."],["q non può stare nella lista perché q è maggiore di ogni pᵢ.","Niente dice che q sia maggiore. Mostra che non è nessuno di loro."]]],
  ["Nessun primo divide 1, quindi q è un primo che non sta nella lista. Nessuna lista finita contiene tutti i primi.","I primi sono maggiori di 1",[["Quindi N è un nuovo primo.","N non è per forza primo. Il suo divisore primo q è nuovo."],["Quindi ci sono esattamente k + 1 primi.","Ricomincia da qualsiasi lista più lunga: nessuna lista è completa."]]]],
 kevin:["2 · 3 · 5 · 7 · 11 · 13 + 1 = 30.031 = 59 · 509. Questo rompe la dimostrazione?","No. La dimostrazione non dice mai che N è primo, solo che i suoi divisori primi (qui 59 e 509) non sono nella lista.",[["Sì: N dovrebbe essere primo.","È un fraintendimento comune. Il nuovo primo è un divisore di N."]]],
 dist:"Moltiplica tutti i primi di una lista e aggiungi uno. Quel numero ha un divisore primo, ma ogni primo della lista lascia resto uno, quindi il divisore è nuovo. Nessuna lista può contenere tutti i primi."},

{id:"n5s",chn:5,ref:"Proposizione 5.3",title:"Perché il crivello può fermarsi presto",method:"Dimostrazione diretta",
 stmt:"Un numero composto n ha un divisore primo p ≤ √n.",given:"n è composto",
 steps:[
  ["Scrivi n = ab con 1 < a ≤ b.","n è composto; chiama a il fattore più piccolo",[["Scrivi n = ab con 1 < a < b.","a = b è possibile: 49 = 7 · 7."],["Scrivi n = a².","La maggior parte dei composti non sono quadrati."]]],
  ["Allora a² ≤ ab = n, quindi a ≤ √n.","Moltiplica a ≤ b per a > 0, poi prendi le radici quadrate",[["Allora a ≤ n/2, quindi a ≤ √n.","n/2 è maggiore di √n per n > 4. Usa a² ≤ ab."],["Allora b ≤ √n.","b è il fattore più grande: b ≥ √n."]]],
  ["a > 1 ha un divisore primo p, e p ≤ a ≤ √n.","Lemma 5.1; un divisore positivo è al massimo il numero stesso",[["a stesso è primo.","a può essere composto: 16 = 4 · 4. Prendi un divisore primo di a."],["p ≤ √n perché p è primo.","I primi possono essere grandi. Il motivo è p ≤ a ≤ √n."]]],
  ["p | a e a | n, quindi p | n.","Casse di casse (Teorema 0.4)",[["p | n perché p ≤ n.","La grandezza non dice nulla sul dividere."],["n | p.","Al contrario: p divide n."]]]],
 kevin:["Perché un crivello fino a 120 ha bisogno solo dei primi 2, 3, 5 e 7?","√120 < 11, so every composite up to 120 has a prime divisor of at most 7.",[["Perché 120 = 2 · 3 · 4 · 5.","Il motivo è √120 < 11, non una fattorizzazione di 120."]]],
 dist:"Se un numero si spezza in due fattori, il più piccolo è al massimo la sua radice quadrata. Un divisore primo di quel fattore più piccolo è ancora più piccolo, e divide anche il numero di partenza."},

{id:"n5l",chn:5,ref:"Lemma 5.4",title:"Il lemma di Euclide per i primi",method:"Casi, con il lemma di Euclide",
 stmt:"Se un primo p divide ab, allora p | a oppure p | b. Più in generale, se p divide un prodotto di più numeri, ne divide uno.",given:"p è primo e p | ab",
 steps:[
  ["Supponiamo p ∤ a.","Per dimostrare «p | a oppure p | b», mostra che se la prima non vale, vale la seconda",[["Supponiamo p | a.","Allora non resta niente da dimostrare. Il caso interessante è p ∤ a."],["Supponiamo p ∤ ab.","L’ipotesi è p | ab."]]],
  ["Allora MCD(p, a) = 1.","I divisori positivi di p sono solo 1 e p, e p ∤ a",[["Allora MCD(p, a) = p.","Vorrebbe dire p | a, che abbiamo supposto falso."],["Allora MCD(p, a) = a.","Vorrebbe dire a | p, vero solo per a = ±1 o ±p."]]],
  ["Quindi p | b.","Lemma di Euclide (Lemma 4.1): p | ab e MCD(p, a) = 1",[["Quindi p = b.","Divide, non è uguale."],["Quindi p | a, dopotutto.","Abbiamo supposto p ∤ a. Il lemma di Euclide atterra su b."]]],
  ["Per più fattori, usa l’induzione: p | a₁(a₂⋯aᵣ) dà p | a₁ oppure p | a₂⋯aᵣ, e il secondo prodotto ha un fattore in meno.","Induzione sul numero di fattori",[["Per più fattori, p li divide tutti.","Ne basta uno: 2 divide 3 · 4 · 5, ma non 3."],["Per più fattori, non funziona.","Funziona: raggruppa il prodotto come a₁ per il resto."]]]],
 kevin:["Perché l’enunciato ha bisogno che p sia primo?","La seconda riga usa che p non ha divisori oltre a 1 e p. Con 6: 6 divide 4 · 9 = 36, ma non divide né 4 né 9.",[["Non ne ha bisogno: funziona per ogni numero.","Vedi il quaderno dei casi di Kevin: 6 divide 4 · 9 = 36, ma né 4 né 9."]]],
 dist:"Se un primo non divide a, non ha fattori in comune con a, perché i suoi unici fattori sono 1 e sé stesso. Allora il lemma di Euclide spinge il primo su b."},

{id:"n5f",chn:5,ref:"Teorema 5.5",title:"Teorema fondamentale dell’aritmetica",method:"Induzione forte, poi il più piccolo controesempio",
 stmt:"Ogni intero n > 1 è un prodotto di primi, e questo prodotto è unico a meno dell’ordine dei fattori.",given:"n > 1 è un intero",
 steps:[
  ["Esistenza, per induzione forte: se n è primo, è un prodotto di un solo primo.","Un singolo primo conta come prodotto di un solo primo",[["Se n è primo, n = 1 · n non è un prodotto di primi.","Un singolo primo conta come prodotto di un solo primo. 1 non è primo e non compare mai."],["Ogni n è primo.","I numeri composti esistono: 6 = 2 · 3."]]],
  ["Altrimenti n = ab con 1 < a, b < n. Allora a e b sono prodotti di primi, quindi lo è anche n.","Ipotesi di induzione forte: ogni numero da 2 a n − 1 è un prodotto di primi",[["Altrimenti n = ab con 1 < a, b < n, e a e b sono primi.","Non è detto che lo siano: 24 = 4 · 6. Usa l’ipotesi di induzione."],["Altrimenti n = 1 · n, un prodotto di primi per induzione.","n non è più piccolo di n. I fattori devono essere strettamente più piccoli."]]],
  ["Unicità: supponiamo che qualche numero abbia due diverse fattorizzazioni in primi, e sia n il più piccolo di questi numeri: n = p₁⋯pᵣ = q₁⋯qₛ.","Buon ordinamento: prendi il più piccolo controesempio",[["Supponiamo che 12 abbia due fattorizzazioni.","Dobbiamo escludere ogni numero, non provarne uno."],["Sia n = p₁⋯pᵣ = q₁⋯qₛ con ogni pᵢ = qᵢ.","Questo presuppone quello che vogliamo dimostrare."]]],
  ["p₁ divide q₁⋯qₛ, quindi p₁ | qⱼ per un certo j, e quindi p₁ = qⱼ.","Lemma 5.4; l’unico divisore di un primo maggiore di 1 è il primo stesso",[["p₁ divide q₁⋯qₛ, quindi p₁ = q₁.","Il Lemma 5.4 dice che p₁ divide qualche qⱼ, non per forza il primo."],["p₁ < qⱼ.","Sono uguali: qⱼ è primo e p₁ > 1 lo divide."]]],
  ["Semplifica p₁ = qⱼ: n/p₁ è più piccolo di n e ha ancora due fattorizzazioni diverse. Questo contraddice la scelta di n.","Togliere lo stesso primo da due liste diverse lascia due liste diverse",[["Semplifica p₁: ora n/p₁ è primo.","Non è detto che sia primo. Il punto è che è più piccolo e ha due fattorizzazioni."],["Semplifica p₁ = qⱼ: quindi le due fattorizzazioni erano uguali.","Non ancora: otteniamo un controesempio più piccolo, il che è impossibile."]]]],
 kevin:["Nel Mercato di Hilbert, 693 = 9 · 77 = 21 · 33. Quale riga di questa dimostrazione lì non funziona?","La riga che usa il Lemma 5.4: nel Mercato, 9 divide 21 · 33 ma non divide né 21 né 33.",[["La parte dell’esistenza.","Anche nel Mercato l’esistenza funziona. È l’unicità a rompersi, perché il Lemma 5.4 non vale."]]],
 dist:"Spezza un numero in fattori più piccoli finché restano solo primi. Per l’unicità, prendi il più piccolo numero con due fattorizzazioni: un primo da una parte deve dividere, e quindi essere uguale a, un primo dall’altra parte, e semplificarlo dà un numero così più piccolo, il che è impossibile."},

{id:"n5d",chn:5,ref:"Corollario 5.6",title:"Divisori dai primi",method:"Unicità, poi conteggio",
 stmt:"Se n = p₁^e₁ ⋯ pₖ^eₖ, i divisori positivi di n sono i numeri p₁^f₁ ⋯ pₖ^fₖ con 0 ≤ fᵢ ≤ eᵢ. Quindi n ha τ(n) = (e₁ + 1)⋯(eₖ + 1) divisori.",given:"n = p₁^e₁ ⋯ pₖ^eₖ, con primi pᵢ diversi",
 steps:[
  ["Se d | n, scrivi n = dm con m intero positivo.","Definizione di divide",[["Se d | n, allora d è uno dei primi pᵢ.","6 divide 12 = 2² · 3, e 6 non è primo."],["Se d | n, scrivi d = nm.","Al contrario: n = dm."]]],
  ["Mettendo insieme le fattorizzazioni di d e di m si ottiene una fattorizzazione di n.","Moltiplica i due prodotti di primi",[["La fattorizzazione di d è la fattorizzazione di n.","d è solo una parte di n; m fornisce il resto."],["Quindi d e m usano gli stessi primi.","Non serve, ed è falso: 12 = 4 · 3."]]],
  ["Quindi d usa solo i primi p₁, …, pₖ, ogni pᵢ al massimo eᵢ volte: d = p₁^f₁ ⋯ pₖ^fₖ con 0 ≤ fᵢ ≤ eᵢ.","Unicità della fattorizzazione (Teorema 5.5)",[["Quindi d può usare un primo che n non usa.","Allora n avrebbe due fattorizzazioni, una con quel primo e una senza: impossibile per l’unicità."],["Quindi fᵢ = eᵢ per ogni i.","fᵢ può essere qualsiasi valore da 0 a eᵢ: 2 divide 12 con esponente 1 < 2."]]],
  ["Viceversa, ogni prodotto di questo tipo divide n: n = d · p₁^(e₁−f₁) ⋯ pₖ^(eₖ−fₖ).","Tutti gli esponenti eᵢ − fᵢ sono ≥ 0",[["Viceversa, ogni prodotto dei pᵢ divide n.","Gli esponenti devono restare al massimo eᵢ: 2³ non divide 12."],["Viceversa, d divide n solo se d è primo.","1, 4 e 6 dividono 12."]]],
  ["Ogni fᵢ ha eᵢ + 1 scelte, quindi τ(n) = (e₁ + 1)⋯(eₖ + 1).","Principio di moltiplicazione; liste di esponenti diverse danno numeri diversi (unicità)",[["Ogni fᵢ ha eᵢ scelte, quindi τ(n) = e₁⋯eₖ.","Anche fᵢ = 0 è una scelta: 0, 1, …, eᵢ."],["τ(n) = e₁ + ⋯ + eₖ + 1.","Le scelte si moltiplicano: 12 = 2² · 3 ha 3 · 2 = 6 divisori."]]]],
 kevin:["Perché due liste di esponenti diverse non possono mai dare lo stesso divisore?","Unicità della fattorizzazione (Teorema 5.5).",[["Perché i primi sono dispari.","2 è primo. Il motivo è l’unicità."]]],
 dist:"Un divisore e il suo compagno moltiplicati danno n, quindi per l’unicità il divisore è costruito con i primi di n, senza mai usarne uno più volte di quante lo usi n. Ogni esponente si sceglie per conto suo, quindi i numeri di scelte si moltiplicano."},

{id:"n5h",chn:5,ref:"Missione secondaria",title:"Tornano le Cento Porte",method:"Conta i divisori con il Corollario 5.6",
 stmt:"τ(n) è dispari esattamente quando n è un quadrato perfetto. Quindi nella Sala delle Cento Porte la porta n resta aperta esattamente quando n è un quadrato.",given:"n = p₁^e₁ ⋯ pₖ^eₖ (Teorema 5.5); la porta n parte chiusa e viene girata una volta per ogni divisore di n",
 steps:[
  ["τ(n) = (e₁ + 1)(e₂ + 1)⋯(eₖ + 1).","Divisori dai primi (Corollario 5.6)",[["τ(n) = e₁ + e₂ + ⋯ + eₖ.","Così conti i fattori primi con le ripetizioni: 12 = 2² · 3 dà 3, ma 12 ha 6 divisori."],["τ(n) = e₁e₂⋯eₖ.","Ogni esponente di un divisore può anche essere 0, quindi le scelte sono e + 1, non e."]]],
  ["τ(n) è dispari ⇔ ogni fattore eᵢ + 1 è dispari.","Un prodotto è dispari esattamente quando ogni fattore è dispari (Teorema 0.1)",[["τ(n) è dispari ⇔ qualche fattore eᵢ + 1 è dispari.","Basta un fattore pari per rendere pari tutto il prodotto."],["τ(n) è dispari ⇔ il numero di primi k è dispari.","Il numero di primi non conta: 4 = 2² ha 3 divisori."]]],
  ["⇔ ogni esponente eᵢ è pari.","e + 1 è dispari esattamente quando e è pari (vicini, Capitolo 0)",[["⇔ ogni esponente eᵢ è dispari.","Allora ogni eᵢ + 1 sarebbe pari."],["⇔ ogni esponente eᵢ è 2.","Vanno bene anche altri esponenti pari: 16 = 2⁴ ha 5 divisori."]]],
  ["⇔ n = (p₁^(e₁/2) ⋯ pₖ^(eₖ/2))² è un quadrato perfetto.","Elevare al quadrato raddoppia ogni esponente, e la fattorizzazione è unica (Teorema 5.5)",[["⇔ n è primo.","Un primo ha esattamente 2 divisori, un numero pari."],["⇔ n è pari.","9 è dispari ed è un quadrato: τ(9) = 3."]]],
  ["La porta n viene girata τ(n) volte, quindi resta aperta ⇔ τ(n) è dispari ⇔ n è un quadrato.","Un numero dispari di giri cambia la porta; un numero pari la riporta com’era",[["La porta n viene girata n volte.","Il visitatore d tocca la porta n solo quando d divide n."],["La porta n resta aperta ⇔ τ(n) è pari.","Un numero pari di giri la riporta chiusa."]]]],
 kevin:["Quali delle cento porte restano aperte?","I dieci quadrati 1, 4, 9, …, 100.",[["I primi.","Una porta prima viene girata due volte, da 1 e da sé stessa, e resta chiusa."],["Le porte dispari.","La porta 3 viene girata due volte e resta chiusa, mentre la porta 4 resta aperta."]]],
 dist:"Ogni primo dà e + 1 scelte di esponente; il conto è dispari solo quando tutti gli esponenti sono pari, che è proprio l’aspetto di un quadrato, quindi solo le porte quadrate vengono girate un numero dispari di volte."},

{id:"n5k",chn:5,ref:"Teorema 5.7",title:"I numeri perfetti di Euclide",method:"Calcolo diretto",
 stmt:"Se q = 2ᵏ⁺¹ − 1 è primo, allora n = 2ᵏq è perfetto.",given:"k ≥ 1 e q = 2ᵏ⁺¹ − 1 è primo (quindi q è dispari)",
 steps:[
  ["I divisori di n = 2ᵏq sono 2ⁱ e 2ⁱq per 0 ≤ i ≤ k.","Corollario 5.6, perché n = 2ᵏ · q¹ con q primo dispari",[["I divisori di n sono 2ⁱ per 0 ≤ i ≤ k.","Anche q e i suoi multipli 2ⁱq dividono n."],["I divisori di n sono 1, 2, q e n.","28 = 4 · 7 ha anche i divisori 4 e 14."]]],
  ["La loro somma è (1 + 2 + ⋯ + 2ᵏ)(1 + q).","Sviluppa: ogni 2ⁱ incontra 1 e q esattamente una volta",[["La loro somma è (1 + 2 + ⋯ + 2ᵏ) + q.","I divisori 2ⁱq sommati danno q(1 + ⋯ + 2ᵏ), non q."],["La loro somma è 2ᵏ(1 + q).","Compaiono tutte le potenze 1, 2, …, 2ᵏ, non solo 2ᵏ."]]],
  ["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹ − 1 = q, e 1 + q = 2ᵏ⁺¹.","Somma geometrica: se S = 1 + 2 + ⋯ + 2ᵏ, allora 2S − S = 2ᵏ⁺¹ − 1",[["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹.","Sbagliato di uno: 1 + 2 + 4 = 7 = 2³ − 1."],["1 + 2 + ⋯ + 2ᵏ = k(k + 1)/2.","Questo è 1 + 2 + 3 + ⋯ + k, non le potenze di 2."]]],
  ["Quindi i divisori sommati danno q · 2ᵏ⁺¹ = 2 · 2ᵏq = 2n, e senza n stesso danno n.","Definizione di perfetto: i divisori diversi da n sommati danno n",[["Quindi i divisori, n compreso, sommati danno n.","Con n compreso, la somma è 2n."],["Quindi n è primo.","n = 2ᵏq è pari e maggiore di 2, quindi è composto."]]]],
 kevin:["Dove ha usato la dimostrazione che q è primo?","Nella prima riga: se q fosse composto, n avrebbe più divisori (Corollario 5.6).",[["Da nessuna parte.","Prova k = 3: q = 15 non è primo, e 8 · 15 = 120 non è perfetto."]]],
 dist:"Quando q è primo, i divisori di 2ᵏq sono le potenze di 2 e quelle potenze per q. Sommandoli ottieni (2ᵏ⁺¹ − 1) per 2ᵏ⁺¹, cioè il doppio di n. Togli n, e resta n."},

/* ---------- Chapter 6 ---------- */
{id:"n6c",chn:6,ref:"Teorema 6.1",title:"Stessa tacca, stessa classe",method:"Due direzioni",
 stmt:"a ≡ b (mod m) esattamente quando a e b lasciano lo stesso resto nella divisione per m. Quindi gli interi si dividono in esattamente m classi.",given:"m > 0; a ≡ b (mod m) vuol dire m | a − b",
 steps:[
  ["Scrivi a = qm + r e b = q′m + r′ con 0 ≤ r, r′ < m.","Algoritmo della divisione (Teorema 1.1)",[["Scrivi a = qm e b = q′m.","Non tutti i numeri sono multipli di m. Il punto sono i resti."],["Scrivi a = qm + r e b = qm + r.","Le stesse lettere obbligherebbero a = b."]]],
  ["Allora a − b = (q − q′)m + (r − r′).","Sottrai",[["Allora a − b = (q − q′)m.","I resti spariscono solo quando sono uguali."],["Allora a − b = (q + q′)m + (r + r′).","Sottrai, non sommare."]]],
  ["Se r = r′, allora a − b = (q − q′)m, quindi m | a − b: a ≡ b.","Definizione di congruenza",[["Se r = r′, allora a = b.","7 e 12 lasciano entrambi 2 modulo 5, ma 7 ≠ 12."],["Se r = r′, allora m | a + b.","La differenza, non la somma."]]],
  ["Viceversa, se m | a − b, allora m | r − r′, e |r − r′| < m, quindi r = r′.","r − r′ = (a − b) − (q − q′)m, e l’unico multiplo di m strettamente tra −m e m è 0",[["Viceversa, se m | a − b, allora r − r′ = m.","|r − r′| < m, quindi non può essere m."],["Viceversa, se m | a − b, allora a = b.","Congruo non vuol dire uguale."]]],
  ["Quindi ≡ vuol dire «stesso resto», che si comporta come l’uguaglianza. Ogni intero ha esattamente un resto, quindi le classi sono esattamente m.","L’uguaglianza dei resti è riflessiva, simmetrica e transitiva; i resti sono unici (Teorema 1.1)",[["Quindi ci sono m − 1 classi.","I resti sono 0, 1, …, m − 1: sono m."],["Quindi ci sono infinite classi.","Infiniti numeri, ma solo m resti."]]]],
 kevin:["Dove si usa l’unicità del resto?","Nell’ultima riga: ogni intero sta in esattamente una classe.",[["Nella riga «se r = r′, allora m | a − b».","Quella riga ha bisogno solo che i resti esistano."]]],
 dist:"Due numeri sulla stessa tacca dell’orologio da m differiscono di giri interi, e due numeri che differiscono di giri interi lasciano lo stesso resto. Quindi la congruenza è semplicemente «stesso resto», e c’è esattamente un resto per ogni tacca."},

{id:"n6p",chn:6,ref:"Teorema 6.2",title:"Gli orologi sottraggono ed elevano a potenza",method:"Raggruppamento, poi induzione",
 stmt:"Se a ≡ b e c ≡ d (mod m), allora a − c ≡ b − d, e aᵏ ≡ bᵏ (mod m) per ogni k ≥ 1.",given:"m | a − b e m | c − d",
 steps:[
  ["(a − c) − (b − d) = (a − b) − (c − d), una differenza di due multipli di m, quindi a − c ≡ b − d.","Raggruppa; una differenza di multipli di m è un multiplo di m",[["(a − c) − (b − d) = (a − b) + (c − d).","Segno: −c + d = −(c − d)."],["Sull’orologio non si possono fare differenze.","La sottrazione funziona come l’addizione: m divide la differenza raggruppata."]]],
  ["Potenze: per k = 1, a¹ ≡ b¹ è il dato a ≡ b.","Caso base dell’induzione",[["Per k = 0, a⁰ ≡ b⁰ è il dato a ≡ b.","Per k = 0 dice 1 ≡ 1. Il dato a ≡ b è il caso k = 1."],["Per k = 2, a² ≡ b² perché ha funzionato per 2 ≡ 7 (mod 5).","Un esempio non è un caso base. k = 1 è esattamente l’ipotesi."]]],
  ["Supponiamo aᵏ⁻¹ ≡ bᵏ⁻¹. Moltiplica per a ≡ b: aᵏ = aᵏ⁻¹ · a ≡ bᵏ⁻¹ · b = bᵏ.","Passo induttivo: la regola dell’orologio per i prodotti con c = aᵏ⁻¹ e d = bᵏ⁻¹ (ricetta da banco Gli orologi moltiplicano)",[["Supponiamo aᵏ ≡ bᵏ. Allora aᵏ ≡ bᵏ.","È circolare: supponi il caso k − 1, poi dimostra il caso k."],["aᵏ ≡ bᵏ perché a ≡ b vuol dire a = b.","Congruo non è uguale: 2 ≡ 7 (mod 5)."]]],
  ["Quindi aᵏ ≡ bᵏ (mod m) per ogni k ≥ 1.","Induzione",[["Quindi aᵏ ≡ aˡ ogni volta che k ≡ l (mod m).","Falso: 2² = 4 ma 2⁷ = 128 ≡ 3 (mod 5). Gli esponenti vivono su un altro orologio (Capitolo 8)."],["Quindi kᵃ ≡ kᵇ.","La regola sposta la base, mai l’esponente."]]]],
 kevin:["2 ≡ 7 (mod 5). È vero che 2² ≡ 2⁷ (mod 5)?","No: 4 contro 128 ≡ 3. Le regole cambiano le basi, mai gli esponenti.",[["Sì, per le regole dell’orologio.","Le regole dell’orologio sostituiscono una base con una base congrua. Non dicono niente sugli esponenti."]]],
 dist:"La sottrazione è un raggruppamento, proprio come l’addizione. Per le potenze, sali un gradino alla volta: se le potenze coincidono sull’orologio, moltiplicarle entrambe per numeri che coincidono le lascia coincidenti."},

{id:"n6n",chn:6,ref:"Corollario 6.3",title:"La prova del nove e dell’undici",method:"Regole dell’orologio",
 stmt:"Se n ha cifre dₖ … d₁d₀, allora n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9) e n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).",given:"n = dₖ … d₁d₀ in base 10",
 steps:[
  ["n = d₀ + d₁ · 10 + d₂ · 10² + ⋯ + dₖ · 10ᵏ.","Valore posizionale",[["n = d₀ + d₁ + ⋯ + dₖ.","Questa è la somma delle cifre, proprio la cosa che vogliamo confrontare con n."],["n = d₀ · d₁ ⋯ dₖ.","Il valore posizionale somma le cifre per le potenze di 10."]]],
  ["10 ≡ 1 (mod 9), quindi 10ⁱ ≡ 1ⁱ = 1 (mod 9).","9 | 10 − 1; la regola dell’orologio per le potenze",[["10 ≡ 0 (mod 9).","10 − 0 = 10 non è un multiplo di 9; 10 − 1 = 9 sì."],["10ⁱ ≡ i (mod 9).","Le potenze di 1 sono 1: 100 = 99 + 1."]]],
  ["Quindi n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9).","Regole dell’orologio per somme e prodotti",[["Quindi n = d₀ + d₁ + ⋯ + dₖ.","Congrui modulo 9, non uguali: 47 e 4 + 7 = 11 differiscono di 36."],["Quindi 9 divide n.","Solo quando la somma delle cifre è un multiplo di 9."]]],
  ["10 ≡ −1 (mod 11), quindi 10ⁱ ≡ (−1)ⁱ, e n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).","11 | 10 − (−1); regole dell’orologio",[["10 ≡ 1 (mod 11), quindi n ≡ la somma delle cifre.","10 − 1 = 9 non è un multiplo di 11. Usa 10 ≡ −1."],["10ⁱ ≡ −1 per ogni i.","(−1)ⁱ si alterna: 100 = 99 + 1 ≡ +1."]]]],
 kevin:["La prova del nove può scoprire lo scambio di due cifre?","No: uno scambio non cambia la somma delle cifre, quindi modulo 9 è invisibile.",[["Sì: il numero cambia, quindi cambia il suo resto.","La somma delle cifre, e con essa il resto modulo 9, resta la stessa."]]],
 dist:"Dieci è uno più di nove, quindi ogni potenza di dieci è uno più di un multiplo di nove, e ogni cifra conta come sé stessa. Dieci è uno meno di undici, quindi le potenze di dieci alternano più uno e meno uno."},

{id:"n6q",chn:6,ref:"Proposizione 6.4",title:"Quadrati sull’orologio",method:"Casi, poi numeri vicini",
 stmt:"Ogni quadrato è ≡ 0 o 1 (mod 4). Ogni quadrato dispari è ≡ 1 (mod 8).",given:"n è un intero",
 steps:[
  ["n ≡ 0, 1, 2 o 3 (mod 4).","Teorema 6.1: modulo 4 ci sono quattro classi",[["n ≡ 1 o 3 (mod 4).","I numeri pari sono ≡ 0 o 2."],["n ≡ 0 o 1 (mod 4).","Questa è l’affermazione per i quadrati, non per tutti gli interi."]]],
  ["I loro quadrati sono 0, 1, 4 ≡ 0 e 9 ≡ 1: ogni quadrato è ≡ 0 o 1 (mod 4).","Regole dell’orologio: n ≡ r dà n² ≡ r²",[["I loro quadrati sono 0, 1, 4, 9, quindi un quadrato può essere ≡ 2 o 3.","Mettili sull’orologio: 4 ≡ 0 e 9 ≡ 1."],["2² ≡ 2 (mod 4).","4 ≡ 0 (mod 4)."]]],
  ["Per n = 2k + 1 dispari, n² = 4k² + 4k + 1 = 4k(k + 1) + 1.","Sviluppa",[["n² = 4k² + 1.","Manca il termine centrale 4k."],["n² = 2k² + 1.","(2k)² = 4k²."]]],
  ["k(k + 1) è pari, quindi 8 | 4k(k + 1), e n² ≡ 1 (mod 8).","Di due numeri vicini, uno è pari (Capitolo 0); pari × qualsiasi = pari",[["k(k + 1) è dispari.","Uno tra k e k + 1 è pari, quindi il prodotto è pari."],["4k(k + 1) è un multiplo di 8 perché 4 · 2 = 8.","Solo perché k(k + 1) è pari. Di’ perché lo è."]]]],
 kevin:["Perché nessun numero ≡ 3 (mod 4) è somma di due quadrati?","I quadrati sono ≡ 0 o 1, quindi due di loro sommati danno 0, 1 o 2.",[["Perché 3 è primo.","Anche 7 ≡ 3. Il punto è che i quadrati cadono solo su 0 e 1."]]],
 dist:"Controlla le quattro tacche dell’orologio da 4: i loro quadrati cadono solo su 0 e 1. Un quadrato dispari è quattro volte il prodotto di due numeri vicini, più uno, e tra due numeri vicini ce n’è sempre uno pari, quindi è uno più di un multiplo di otto."},

{id:"n6i",chn:6,ref:"Teorema 6.5",title:"Chi si può annullare",method:"Due direzioni, poi unicità",
 stmt:"a ha un inverso modulo m se e solo se MCD(a, m) = 1. L’inverso è unico sull’orologio.",given:"Un inverso di a modulo m è un x con ax ≡ 1 (mod m)",
 steps:[
  ["Se MCD(a, m) = 1, Bézout dà ax + my = 1 per certi interi x, y.","Teorema 3.2",[["Se MCD(a, m) = 1, allora a · 1 ≡ 1.","a · 1 = a, che è ≡ 1 solo quando a ≡ 1."],["Se MCD(a, m) = 1, allora ax = 1 per un certo intero x.","Solo a = ±1 ha un inverso intero. Serve ax ≡ 1, non ax = 1."]]],
  ["Allora ax − 1 = −my è un multiplo di m, quindi ax ≡ 1 (mod m).","Definizione di congruenza",[["Allora ax = 1.","ax = 1 − my, che è ≡ 1 modulo m, non uguale a 1."],["Allora my ≡ 1.","my è un multiplo di m, quindi my ≡ 0."]]],
  ["Viceversa, se ax ≡ 1, allora ax − 1 = mk per un certo intero k.","Definizione di congruenza",[["Viceversa, se ax ≡ 1, allora a = 1/x.","Sull’orologio non ci sono frazioni. Scrivi ax − 1 = mk."],["Viceversa, se ax ≡ 1, allora m | a.","ax ≡ 1 dice che m | ax − 1."]]],
  ["Ogni divisore comune di a e m divide ax − mk = 1, quindi MCD(a, m) = 1.","Casse mescolate",[["Ogni divisore comune di a e m divide ax, quindi è 1.","Divide ax e mk, quindi divide la loro differenza, 1."],["Quindi MCD(a, m) = x.","L’MCD divide 1, quindi è 1."]]],
  ["Unicità: se ax ≡ 1 e ax′ ≡ 1, allora x′ ≡ (xa)x′ = x(ax′) ≡ x.","Moltiplica per x, raggruppa, regole dell’orologio",[["Se ax ≡ ax′, semplifica a.","Semplificare è proprio quello che stiamo costruendo. Moltiplica invece per l’inverso x."],["Allora x = x′ come interi.","Solo sull’orologio: 3 e 10 sono entrambi inversi di 5 modulo 7."]]]],
 kevin:["Perché 2 non ha inverso sull’orologio da 4?","MCD(2, 4) = 2: 2x è sempre pari, quindi 2x − 1 è dispari e mai un multiplo di 4.",[["Perché 2 è primo.","2 è primo. Il problema è MCD(2, 4) = 2."]]],
 dist:"Un numero si può annullare sull’orologio da m esattamente quando un suo multiplo è uno più di un certo numero di giri completi, e questo è esattamente un mix di Bézout uguale a 1. Due numeri che lo annullano coincidono sull’orologio, perché ciascuno è uguale a sé stesso per a per l’altro."},

{id:"n6x",chn:6,ref:"Corollario 6.6",title:"Semplificare, riparato",method:"Usa gli inversi",
 stmt:"(a) Se MCD(c, m) = 1 e ac ≡ bc (mod m), allora a ≡ b (mod m). (b) Se p è primo, ogni a ≢ 0 (mod p) ha un inverso modulo p.",given:"Teorema 6.5 e le regole dell’orologio",
 steps:[
  ["(a) MCD(c, m) = 1, quindi c ha un inverso c⁻¹ con cc⁻¹ ≡ 1 (mod m).","Teorema 6.5",[["(a) MCD(c, m) = 1, quindi c ≡ 1.","Coprimo non vuol dire ≡ 1: MCD(3, 7) = 1 e 3 ≢ 1."],["(a) Dividi ac ≡ bc per c.","La divisione è proprio ciò che può fallire su un orologio. Usa un inverso."]]],
  ["Moltiplica ac ≡ bc per c⁻¹: a ≡ a(cc⁻¹) = (ac)c⁻¹ ≡ (bc)c⁻¹ = b(cc⁻¹) ≡ b.","Regole dell’orologio (Teorema 6.2) e raggruppamento",[["Allora a = b.","a ≡ b sull’orologio, non a = b."],["Allora ac⁻¹ ≡ bc⁻¹.","Moltiplica ac e bc per c⁻¹, così le c si semplificano."]]],
  ["(b) Se p è primo e p ∤ a, allora MCD(a, p) = 1.","I divisori positivi di p sono solo 1 e p",[["(b) Se p è primo, MCD(a, p) = 1 per ogni a.","Non per a = p o a = 2p."],["(b) MCD(a, p) = a.","Solo se a | p."]]],
  ["Quindi a ha un inverso modulo p.","Teorema 6.5",[["Quindi a ≡ 1 (mod p).","a ha un inverso; non è detto che sia 1."],["Quindi a è primo.","a può essere qualsiasi numero non divisibile per p."]]]],
 kevin:["2 · 1 ≡ 2 · 3 (mod 4). Perché non possiamo semplificare il 2?","MCD(2, 4) = 2, quindi 2 non ha inverso sull’orologio da 4, e infatti 1 ≢ 3.",[["Possiamo: 1 ≡ 3 (mod 4).","4 non divide 3 − 1 = 2."]]],
 dist:"Quando c non ha niente in comune con m, si può annullare sull’orologio da m, quindi moltiplicare per il numero che lo annulla lo semplifica. Su un orologio primo ogni tacca non nulla non ha niente in comune con p, quindi ognuna si può annullare."},

{id:"n6g",chn:6,ref:"Teorema 6.7",title:"Il teorema del cancello",method:"Traduci nel Capitolo 4",
 stmt:"Sia g = MCD(a, m). Allora ax ≡ b (mod m) ha una soluzione se e solo se g | b, e in quel caso ha esattamente g soluzioni sull’orologio da m.",given:"a, b e m > 0 sono interi",
 steps:[
  ["ax ≡ b (mod m) ha una soluzione esattamente quando ax − my = b per certi interi x, y.","Definizione di congruenza: m | ax − b",[["…esattamente quando ax = b.","Su un orologio ax deve solo cadere su b: ax − b è un multiplo di m."],["…esattamente quando a | b.","3x ≡ 4 (mod 7) ha una soluzione, anche se 3 non divide 4."]]],
  ["Quell’equazione è risolubile esattamente quando g | b.","La leggenda dei fabbri (Corollario 3.3) con pesi a e −m",[["…esattamente quando MCD(a, b) = 1.","Il test riguarda MCD(a, m) e b."],["…esattamente quando m | b.","3x ≡ 4 (mod 7) è risolubile, e 7 non divide 4."]]],
  ["Se x₀ è una soluzione, ogni soluzione è x = x₀ + t · m/g per un intero t.","Tutte le soluzioni (Teorema 4.2), con coefficienti a e −m",[["Ogni soluzione è x = x₀ + tm.","I passi sono m/g, più piccoli di m quando g > 1: 2x ≡ 0 (mod 4) ha x = 0 e x = 2."],["La soluzione è unica.","Con g > 1 sull’orologio ce ne sono g."]]],
  ["x₀ + t · m/g e x₀ + t′ · m/g sono la stessa tacca esattamente quando m | (t − t′) · m/g, cioè quando g | t − t′.","Dividi sia m sia (t − t′) · m/g per m/g",[["…esattamente quando t = t′.","t = 0 e t = g danno la stessa tacca: differiscono di m."],["…esattamente quando m | t − t′.","Dividere per m/g lascia g | t − t′."]]],
  ["Quindi t = 0, 1, …, g − 1 danno tutte le tacche diverse: esattamente g soluzioni.","Ogni t cade sulla stessa tacca del suo resto modulo g",[["Quindi ci sono esattamente m/g soluzioni.","Le tacche si ripetono ogni g valori di t: g soluzioni."],["Quindi c’è esattamente una soluzione.","Solo quando g = 1."]]]],
 kevin:["Quante soluzioni ha 6x ≡ 4 (mod 10), e quali sono?","MCD(6, 10) = 2 divide 4: due soluzioni, x ≡ 4 e x ≡ 9.",[["Nessuna, perché 6 non ha inverso modulo 10.","Niente inverso vuol dire niente semplificazione, ma il cancello è g | b, e 2 | 4."]]],
 dist:"Risolvere sull’orologio è risolvere un’equazione diofantea, quindi lo stesso test dell’MCD apre il cancello. Le soluzioni avanzano a passi di m fratto g, e dopo g passi tornano sulla stessa tacca, quindi sono esattamente g."},

{id:"n6b",chn:6,ref:"Teorema 6.8",title:"L’ISBN-10 scopre ogni refuso e ogni scambio",method:"Il lemma di Euclide per il primo 11",
 stmt:"Se in un ISBN-10 valido si cambia una cifra, o si scambiano due cifre diverse, il risultato non è valido.",given:"Valido vuol dire che la somma pesata (pesi da 1 a 10) è ≡ 0 (mod 11); le cifre sono 0–9 o X = 10",
 steps:[
  ["Un refuso cambia d in d′ ≠ d in una posizione di peso w, e cambia la somma di w(d′ − d).","Cambia un solo termine della somma pesata",[["Un refuso cambia la somma di d′ − d.","La cifra è moltiplicata per il suo peso: w(d′ − d)."],["Un refuso cambia la somma di w + d′ − d.","I pesi moltiplicano: w · d diventa w · d′."]]],
  ["1 ≤ w ≤ 10 e 1 ≤ |d′ − d| ≤ 10, quindi 11 non divide nessuno dei due.","I pesi vanno da 1 a 10; le cifre da 0 a 10",[["11 potrebbe dividere d′ − d.","Le cifre vanno da 0 a 10, quindi la differenza sta tra −10 e 10 e non è 0."],["w potrebbe essere 11.","I pesi vanno da 1 a 10."]]],
  ["11 è primo, quindi 11 ∤ w(d′ − d): la somma non è più ≡ 0.","Il lemma di Euclide per i primi (Lemma 5.4)",[["11 ∤ w(d′ − d) perché il prodotto è minore di 11.","Il prodotto può arrivare a 100. Usa il Lemma 5.4."],["11 potrebbe dividere il prodotto anche senza dividere nessuno dei due fattori.","Non per un primo: Lemma 5.4."]]],
  ["Uno scambio delle cifre d ≠ e in posizioni di peso w ≠ v cambia la somma di (we + vd) − (wd + ve) = (w − v)(e − d).","Raccogli",[["Uno scambio cambia la somma di (w + v)(e − d).","Fattorizza con attenzione: we − wd + vd − ve = (w − v)(e − d)."],["Uno scambio non cambia mai la somma.","La prova del nove non vede gli scambi; i pesi li rendono visibili."]]],
  ["Entrambi i fattori stanno tra −10 e 10 e non sono 0, quindi 11 ∤ (w − v)(e − d): la somma si sposta da 0.","Di nuovo il Lemma 5.4",[["w − v potrebbe essere 11.","Pesi da 1 a 10 differiscono al massimo di 9."],["e − d potrebbe essere 0.","Le cifre scambiate sono diverse."]]]],
 kevin:["Perché l’ISBN usa 11, al prezzo di un simbolo in più, la X?","11 è primo, quindi un prodotto di due numeri non nulli minori di 11 non è mai un multiplo di 11. X sta per il valore di controllo 10.",[["Perché 11 ha due cifre.","Quello che conta è essere primo: sull’orologio da 10, 2 · 5 ≡ 0."]]],
 dist:"Un refuso o uno scambio cambiano la somma pesata di un prodotto di due numeri, ciascuno non nullo e minore di 11. Siccome 11 è primo, un prodotto così non è mai un multiplo di 11, quindi la somma non può più cadere su 0."},

{id:"n6u",chn:6,ref:"Teorema 6.9",title:"Che cosa sfugge al codice a barre",method:"Unità sull’orologio da 10",
 stmt:"L’UPC scopre ogni refuso su una singola cifra. Scopre lo scambio di due cifre vicine d ed e a meno che d − e = ±5.",given:"I pesi dell’UPC si alternano 3, 1, 3, 1, …; valido vuol dire che la somma pesata è ≡ 0 (mod 10)",
 steps:[
  ["Un refuso cambia la somma di w(d′ − d), con w = 1 o 3.","Cambia un solo termine, e i pesi sono 1 e 3",[["Un refuso cambia la somma di 10(d′ − d).","I pesi sono 1 e 3."],["Un refuso cambia la somma di d′ + d.","Variazione = nuovo − vecchio = w(d′ − d)."]]],
  ["MCD(w, 10) = 1, quindi w(d′ − d) ≡ 0 obbliga d′ ≡ d (mod 10).","Semplificare, riparato (Corollario 6.6)",[["w(d′ − d) ≡ 0 obbliga d′ ≡ d per qualsiasi peso w.","Con w = 2: 2 · 5 ≡ 0. Per semplificare serve MCD(w, 10) = 1."],["3 è primo, quindi possiamo semplificarlo.","Il motivo è MCD(3, 10) = 1, non che 3 sia primo."]]],
  ["Due cifre diverse da 0 a 9 non sono mai congrue modulo 10, quindi ogni refuso viene scoperto.","Due cifre differiscono al massimo di 9",[["Due cifre potrebbero differire di 10.","Le cifre vanno da 0 a 9."],["Ogni refuso cambia la somma di 10.","La cambia di w(d′ − d), che non è mai un multiplo di 10."]]],
  ["Uno scambio di cifre vicine cambia la somma di (3 − 1)(e − d) = 2(e − d), oppure di −2(e − d).","La stessa scomposizione dell’ISBN, con pesi 3 e 1",[["Uno scambio cambia la somma di 4(e − d).","Il fattore è (3 − 1), non (3 + 1)."],["Uno scambio cambia la somma di 3(e − d).","Raccogli: (w − v)(e − d) con w − v = ±2."]]],
  ["10 | 2(e − d) esattamente quando 5 | e − d. Per cifre diverse, vuol dire e − d = ±5.","Dividi per 2; le cifre differiscono al massimo di 9",[["10 | 2(e − d) esattamente quando 10 | e − d.","Il 2 fornisce un fattore di 10, quindi basta 5 | e − d."],["Quindi nessuno scambio sfugge mai.","Scambia 0 e 5: la variazione è ±10 ≡ 0."]]]],
 kevin:["Trova uno scambio di cifre vicine che sfugge al codice a barre.","27 diventa 72: le cifre differiscono di 5.",[["12 diventa 21.","La variazione è ±2, che non è ≡ 0 modulo 10: scoperto."]]],
 dist:"Un refuso moltiplica la variazione per 1 o 3, che non hanno niente in comune con 10, quindi la variazione non sparisce mai. Uno scambio di cifre vicine moltiplica la variazione per 2, che ha un fattore in comune con 10, quindi le cifre che differiscono di 5 passano inosservate."},

/* ---------- Chapter 7 ---------- */
{id:"n6l",chn:6,ref:"Missione secondaria",title:"Luhn becca ogni errore di battitura",method:"Controlla una lista finita",
 stmt:"Nel controllo di Luhn, cambiare una cifra cambia sempre il totale modulo 10, quindi ogni errore su una sola cifra viene scoperto.",given:"Un numero il cui totale di Luhn è ≡ 0 (mod 10), e una cifra d battuta come d′ ≠ d. I posti non raddoppiati aggiungono d; quelli raddoppiati aggiungono D(d) = 2d, meno 9 quando 2d ≥ 10",
 steps:[
  ["Cambia solo il posto sbagliato: totale nuovo − totale vecchio = f(d′) − f(d), dove f(d) è d o D(d) a seconda del posto.","Tutte le altre cifre e i loro posti restano uguali",[["Cambiano tutti i posti, perché lo schema dei raddoppi slitta.","Quali posti si raddoppiano dipende dalla loro posizione da destra, e un errore di battitura non sposta nessuna posizione."],["Il totale cambia di d′ − d in ogni posto.","In un posto raddoppiato cambia di D(d′) − D(d), non di d′ − d."]]],
  ["In un posto non raddoppiato, il cambio è d′ − d: tra −9 e 9, e non 0.","Due cifre diverse da 0 a 9 differiscono da 1 a 9",[["Il cambio può essere 10.","Le cifre vanno da 0 a 9, quindi differiscono al più di 9."],["Il cambio è sempre pari.","3 e 4 differiscono di 1."]]],
  ["D manda 0, 1, …, 9 in 0, 2, 4, 6, 8, 1, 3, 5, 7, 9: dieci cifre diverse.","Controlla i dieci casi: 2d per d ≤ 4 e 2d − 9 per d ≥ 5",[["D manda 5 in 10.","Una cifra raddoppiata che fa 10 o più somma le sue due cifre: 10 → 1."],["D manda due cifre nello stesso valore, come raddoppiare sull’orologio da 10.","Il raddoppio semplice manda 0 e 5 entrambi in 0 (2 non è un’unità modulo 10), ma la regola del meno 9 lo aggiusta: D(5) = 1."]]],
  ["Quindi in un posto raddoppiato D(d′) ≠ D(d), e il cambio D(d′) − D(d) è tra −9 e 9, e non 0.","D dà a ogni cifra una cifra diversa (la riga prima)",[["In un posto raddoppiato alcuni errori sfuggono.","D colpisce ogni cifra esattamente una volta, quindi una cifra diversa dà sempre un valore diverso."],["In un posto raddoppiato il cambio è 2(d′ − d), multiplo di 10 quando d′ − d = 5.","Quello è il raddoppio semplice; con la regola del meno 9, D(5) − D(0) = 1."]]],
  ["In entrambi i casi il totale si sposta da 1 a 9 in su o in giù, quindi non è più ≡ 0 (mod 10): l’errore viene scoperto.","Nessun numero da 1 a 9 è multiplo di 10",[["Il totale può spostarsi di 10 e ricadere su 0.","Il cambio è al più 9 in valore assoluto."],["Vengono scoperti solo gli errori nei posti non raddoppiati.","Le due righe prima coprono entrambi i tipi di posto."]]]],
 kevin:["Il controllo di Luhn scopre ogni scambio di due cifre vicine?","No: 09 ↔ 90 sfugge, perché 0 + D(9) = 9 = 9 + D(0). Ogni altro scambio di vicine viene scoperto.",[["Sì, ogni scambio.","Scambiare 0 e 9 lascia il totale uguale: 0 + D(9) = 9 + D(0) = 9."],["Nessuno scambio viene mai scoperto.","1 + D(2) = 5 diventa 2 + D(1) = 4 dopo lo scambio."]]],
 dist:"Un errore cambia un solo termine; una cifra non raddoppiata lo sposta da 1 a 9, e raddoppia-e-somma dà dieci valori diversi, quindi anche una cifra raddoppiata lo sposta da 1 a 9: mai un multiplo di 10."},

{id:"n7c",chn:7,ref:"Teorema 7.2",title:"Teorema cinese del resto",method:"Costruiscilo con Bézout",
 stmt:"Se MCD(m, n) = 1, allora per ogni a e b il sistema x ≡ a (mod m), x ≡ b (mod n) ha una soluzione, e due soluzioni qualsiasi sono congrue modulo mn.",given:"MCD(m, n) = 1",
 steps:[
  ["Bézout dà mu + nv = 1 per certi interi u, v.","Teorema 3.2, perché MCD(m, n) = 1",[["mu + nv = mn.","Bézout produce il MCD, che è 1."],["m + n = 1.","Bézout ha bisogno di coefficienti: 3 · 3 − 2 · 4 = 1."]]],
  ["nv = 1 − mu è ≡ 1 (mod m) e ≡ 0 (mod n). E mu è ≡ 0 (mod m) e ≡ 1 (mod n).","Leggi mu + nv = 1 su ciascun orologio",[["nv ≡ 0 (mod m).","nv = 1 − mu, che è 1 più di un multiplo di m."],["mu ≡ 1 (mod m).","mu è un multiplo di m, quindi mu ≡ 0 (mod m)."]]],
  ["x = a · nv + b · mu è ≡ a · 1 + b · 0 = a (mod m) e ≡ a · 0 + b · 1 = b (mod n).","Regole dell’orologio (Teorema 6.2)",[["x = a + b funziona.","Modulo m dà a + b, non a."],["x = ab funziona.","Modulo m dà ab, non a."]]],
  ["Se x e x′ risolvono entrambi il sistema, allora m | x − x′ e n | x − x′, quindi mn | x − x′.","Lemma 7.1 (due orologi d’accordo)",[["…quindi x = x′.","Le soluzioni sono tante: aggiungi mn. Coincidono modulo mn."],["…quindi m + n | x − x′.","Il Lemma 7.1 dà mn."]]],
  ["Quindi in 0, 1, …, mn − 1 c’è esattamente una soluzione.","Ogni classe modulo mn ha esattamente un elemento in 0, …, mn − 1 (Teorema 6.1)",[["Quindi in 0, …, mn − 1 ci sono esattamente mn soluzioni.","Tutte le soluzioni coincidono modulo mn: lì ce n’è esattamente una."],["Quindi sopra mn non ci sono soluzioni.","Aggiungi mn a una soluzione e ne ottieni un’altra."]]]],
 kevin:["Dove ha contato MCD(m, n) = 1?","Due volte: in Bézout (prima riga) e nel Lemma 7.1 (quarta riga).",[["Solo nell’ultima riga.","L'ultima riga è un conteggio. La coprimalità è stata usata in Bézout e nel Lemma 7.1."]]],
 dist:"Bézout costruisce due interruttori: uno che segna 1 sul primo orologio e 0 sul secondo, e uno al contrario. Mescolali con le tacche volute e ottieni una soluzione. Due soluzioni coincidono su entrambi gli orologi, quindi coincidono sull’orologio grande."},

{id:"n7r",chn:7,ref:"Teorema 7.3",title:"Leggere due orologi",method:"Due direzioni, con Bézout",
 stmt:"Siano g = MCD(m, n), L = mcm(m, n). Il sistema x ≡ a (mod m), x ≡ b (mod n) ha una soluzione se e solo se g | a − b, e in quel caso le sue soluzioni sono esattamente una classe modulo L.",given:"m, n > 0 e interi a, b",
 steps:[
  ["Se x risolve entrambe, allora g | x − a e g | x − b, quindi g | (x − b) − (x − a) = a − b.","g divide m e n; un divisore comune di due numeri divide la loro differenza",[["…quindi g = a − b.","Divide, non è uguale."],["…quindi g | a + b.","La differenza: (x − b) − (x − a) = a − b."]]],
  ["Viceversa, supponiamo a − b = gk, e Bézout dà mu + nv = g.","Teorema 3.2",[["Viceversa, Bézout dà mu + nv = 1.","Solo quando g = 1. In generale Bézout produce g."],["Viceversa, supponiamo a = b.","Sappiamo solo che g | a − b."]]],
  ["Poni x = a − muk. Allora x ≡ a (mod m).","muk è un multiplo di m",[["Poni x = a + b.","In generale non è una soluzione."],["Poni x = a − mu.","Moltiplica per k: x = a − muk."]]],
  ["x − b = gk − muk = (g − mu)k = nvk, quindi x ≡ b (mod n).","a − b = gk e g − mu = nv",[["x − b = gk, quindi x ≡ b.","Non dimenticare il −muk."],["x − b = muk.","x − b = (a − b) − muk = gk − muk."]]],
  ["Due soluzioni differiscono di un multiplo comune di m e n, quindi di un multiplo di L, e aggiungere un multiplo di L trasforma una soluzione in un’altra soluzione. Quindi le soluzioni sono una classe modulo L.","Teorema 2.1 (multipli comuni)",[["Due soluzioni differiscono di un multiplo di mn.","Solo quando g = 1. In generale di un multiplo di L = mcm(m, n)."],["La soluzione è unica.","Unica modulo L, non come intero."]]]],
 kevin:["x ≡ 1 (mod 4), x ≡ 0 (mod 6) ha una soluzione?","No: MCD(4, 6) = 2 non divide 1 − 0.",[["Sì, per il Teorema cinese del resto.","Il Teorema cinese del resto vuole moduli coprimi, e 4 e 6 hanno in comune 2."]]],
 dist:"Ogni divisore comune dei due orologi divide la distanza tra gli obiettivi, quindi quella distanza dev’essere un multiplo dell’MCD. Quando lo è, Bézout costruisce una soluzione, e le soluzioni si ripetono esattamente ogni minimo comune multiplo."},

{id:"n7m",chn:7,ref:"Corollario 7.4",title:"Tanti orologi",method:"Induzione",
 stmt:"Se m₁, …, mᵣ sono coprimi a due a due, il sistema x ≡ aᵢ (mod mᵢ), i = 1, …, r, ha esattamente una soluzione modulo m₁m₂⋯mᵣ.",given:"MCD(mᵢ, mⱼ) = 1 ogni volta che i ≠ j",
 steps:[
  ["Induzione su r (per r = 1 non c’è niente da dimostrare). Supponiamo che le prime r − 1 congruenze equivalgano a un’unica congruenza x ≡ c (mod M), con M = m₁⋯mᵣ₋₁.","Ipotesi di induzione",[["Supponiamo il risultato per ogni r.","È circolare: supponi r − 1, poi dimostra r."],["Supponiamo M = m₁ + ⋯ + mᵣ₋₁.","Il modulo combinato è il prodotto."]]],
  ["MCD(M, mᵣ) = 1: un primo che li divide entrambi dividerebbe qualche mᵢ con i < r, e anche mᵣ.","Lemma 5.4, e i moduli sono coprimi a due a due",[["MCD(M, mᵣ) = 1 perché nessun primo divide tutti gli m₁, …, mᵣ.","Non basta: prova 4, 6, 9."],["MCD(M, mᵣ) = mᵣ.","mᵣ è coprimo con ogni mᵢ."]]],
  ["Applica il Teorema 7.2 a x ≡ c (mod M) e x ≡ aᵣ (mod mᵣ): esattamente una soluzione modulo Mmᵣ = m₁⋯mᵣ.","Teorema cinese del resto",[["Applica il Teorema 7.2 a tutte le r congruenze insieme.","Il Teorema 7.2 ne tratta due alla volta; per questo usiamo l’induzione."],["Moltiplica tra loro le soluzioni.","Le soluzioni si combinano con il Teorema cinese del resto, non moltiplicando."]]]],
 kevin:["Perché conta «a due a due»? Prova 4, 6, 9.","Nessun primo divide tutti e tre, eppure 4 e 6 hanno in comune 2: x ≡ 1 (mod 4), x ≡ 0 (mod 6) non ha soluzione.",[["Non conta.","4, 6, 9 mostra che il sistema può fallire."]]],
 dist:"Combina gli orologi due alla volta. Orologi che non hanno primi in comune tra loro non ne hanno nemmeno con il prodotto degli altri, quindi il Teorema cinese del resto continua ad applicarsi finché resta un solo orologio grande."},

{id:"n7p",chn:7,ref:"Proposizione 7.5",title:"Coppie di posizioni",method:"Applica il Teorema 7.3",
 stmt:"Una posizione t dello Tzolk’in (da 0 a 259) e una posizione h dell’Haab’ (da 0 a 364) cadono prima o poi nello stesso giorno se e solo se t ≡ h (mod 5).",given:"Entrambi i conteggi partono dal giorno 0",
 steps:[
  ["Il giorno x mostra la coppia (x mod 260, x mod 365).","Entrambi i conteggi partono dallo stesso giorno 0",[["Solo il giorno 0 mostra entrambe le posizioni.","Ogni giorno x mostra una posizione su ciascun quadrante."],["Il giorno x mostra x mod 18980.","Questa è la Ruota calendariale combinata. Servono i due quadranti."]]],
  ["t e h cadono nello stesso giorno esattamente quando il sistema x ≡ t (mod 260), x ≡ h (mod 365) ha una soluzione.","Riformula la domanda",[["…esattamente quando t = h.","Le posizioni possono essere diverse: il giorno 300 mostra (40, 300)."],["…esattamente quando 260 | h − t.","Usa entrambe le congruenze; il test coinvolge l’MCD."]]],
  ["MCD(260, 365) = 5.","260 = 2² · 5 · 13 e 365 = 5 · 73",[["MCD(260, 365) = 1.","Finiscono entrambi per 0 o 5: 5 li divide entrambi."],["MCD(260, 365) = 65.","13 non divide 365 = 5 · 73."]]],
  ["Per il Teorema 7.3, una soluzione esiste esattamente quando 5 | t − h, cioè t ≡ h (mod 5).","Leggere due orologi",[["Per il Teorema cinese del resto c’è sempre una soluzione.","Quel teorema vuole MCD 1; qui l’MCD è 5."],["…esattamente quando 5 | t + h.","Il test riguarda la differenza."]]]],
 kevin:["Quante delle 260 × 365 coppie capitano prima o poi?","Una su cinque: 260 · 365 / 5 = 18.980 coppie, la Ruota calendariale.",[["Tutte le 94.900 coppie.","Solo le coppie con t ≡ h (mod 5)."]]],
 dist:"Un giorno mostra una posizione su ciascun quadrante, quindi una coppia di posizioni capita esattamente quando due condizioni sugli orologi possono valere insieme. I due quadranti hanno in comune il fattore 5, quindi le posizioni devono coincidere sull’orologio da 5."},

{id:"n7k",chn:7,ref:"Missione secondaria",title:"Spezzare un orologio",method:"Uno a uno, poi conta",
 stmt:"Se MCD(m, n) = 1, allora x ↦ (x mod m, x mod n) accoppia uno a uno le tacche dell’orologio da mn con le coppie di tacche, e sommare o moltiplicare tacche è sommare o moltiplicare le coppie, un quadrante alla volta.",given:"MCD(m, n) = 1; spezza(x) = (x mod m, x mod n) per ogni tacca x = 0, 1, …, mn − 1",
 steps:[
  ["Ci sono mn tacche e mn coppie.","m scelte sul primo quadrante per n sul secondo",[["Ci sono mn tacche e m + n coppie.","Le coppie si moltiplicano: ognuna delle m prime tacche va con ognuna delle n seconde."],["Ci sono più tacche che coppie.","Entrambi i conti danno mn."]]],
  ["Se spezza(x) = spezza(y), allora m | x − y e n | x − y.","Stessa tacca, stessa classe (Teorema 6.1), su ogni quadrante",[["Se spezza(x) = spezza(y), allora x = y subito.","Per ora sappiamo qualcosa solo dei due quadranti piccoli."],["Se spezza(x) = spezza(y), allora m | x + y.","Stessa tacca vuol dire che la differenza è un multiplo, non la somma."]]],
  ["Quindi mn | x − y, e siccome x e y sono tacche da 0 a mn − 1, x = y.","Due orologi d’accordo (Lemma 7.1), e |x − y| < mn",[["Quindi mn | x − y solo se m e n sono primi.","Il Lemma 7.1 richiede solo MCD(m, n) = 1."],["Quindi x − y = mn.","|x − y| < mn, quindi l’unico multiplo di mn che può essere è 0."]]],
  ["Tacche diverse danno coppie diverse, e ci sono tante coppie quante tacche, quindi ogni coppia viene colpita esattamente una volta.","Cassetti: una mappa uno a uno tra due insiemi finiti della stessa grandezza non lascia niente fuori",[["Alcune coppie vengono colpite due volte.","La riga prima mostra che due tacche non condividono mai una coppia."],["Alcune coppie non vengono mai colpite.","mn tacche diverse danno mn coppie diverse, e le coppie sono solo mn."]]],
  ["spezza(x + y) = spezza(x) + spezza(y) e spezza(xy) = spezza(x) · spezza(y), un quadrante alla volta.","Regole dell’orologio (Teorema 6.2), sull’orologio da m e sull’orologio da n",[["spezza(xy) = spezza(x) + spezza(y).","I prodotti vanno in prodotti: su ogni quadrante, xy ≡ (x mod m)(y mod m)."],["Funziona solo per la somma.","Il Teorema 6.2 copre anche i prodotti."]]]],
 kevin:["Che cosa va storto se spezzi l’orologio da 24 in un orologio da 4 e uno da 6?","MCD(4, 6) = 2: 0 e 12 danno entrambi la coppia (0, 0), e una coppia come (0, 1) non viene mai colpita.",[["Niente: 4 · 6 = 24.","I conti tornano, ma 0 e 12 condividono la coppia (0, 0), perché 12 è multiplo sia di 4 sia di 6."]]],
 dist:"Se due tacche sembrano uguali su entrambi i quadranti piccoli, l’essere coprimi le costringe a essere la stessa tacca; così le mn tacche riempiono le mn coppie esattamente una volta, e le regole dell’orologio funzionano su ogni quadrante separatamente."},

{id:"n7s",chn:7,ref:"Proposizione 7.6",title:"Le soluzioni si moltiplicano",method:"Dividi l’orologio",
 stmt:"Sia MCD(m, n) = 1 e f(x) un polinomio a coefficienti interi. Se f(x) ≡ 0 ha s soluzioni sull’orologio da m e t sull’orologio da n, ha esattamente st soluzioni sull’orologio da mn.",given:"MCD(m, n) = 1",
 steps:[
  ["mn | f(x) esattamente quando m | f(x) e n | f(x).","Lemma 7.1 per una direzione, casse di casse per l’altra",[["mn | f(x) esattamente quando m | f(x).","Servono sia m sia n."],["mn | f(x) esattamente quando m + n | f(x).","Il prodotto mn."]]],
  ["Se m | f(x) dipende solo da x mod m.","Regole dell’orologio: x ≡ x′ (mod m) dà f(x) ≡ f(x′) (mod m)",[["Dipende solo da x mod mn.","Vero ma più debole: basta x mod m."],["Dipende dal numero x per intero.","Le regole dell’orologio ci permettono di sostituire x con la sua tacca."]]],
  ["Quindi x è una soluzione modulo mn esattamente quando la sua coppia di tacche (x mod m, x mod n) è (una soluzione modulo m, una soluzione modulo n).","Le due righe precedenti",[["…esattamente quando x mod m = x mod n.","Le tacche possono essere diverse; ciascuna dev’essere una soluzione sul proprio orologio."],["…esattamente quando x è una soluzione modulo m.","Entrambi gli orologi."]]],
  ["Ci sono s · t coppie così, e ogni coppia è esattamente una tacca dell’orologio da mn.","Teorema cinese del resto (Teorema 7.2)",[["Ci sono s + t coppie così.","Le coppie si moltiplicano: s scelte per t scelte."],["Alcune coppie non sono nessuna tacca dell’orologio da mn.","Ogni coppia è esattamente una tacca (Teorema 7.2)."]]]],
 kevin:["x² ≡ 1 ha 2 soluzioni modulo 3 e 2 modulo 5. Quante modulo 15?","2 · 2 = 4: sono 1, 4, 11 e 14.",[["2: solo 1 e 14.","Anche 4² = 16 ≡ 1 e 11² = 121 ≡ 1 (mod 15)."]]],
 dist:"Un numero risolve l’equazione sull’orologio grande esattamente quando la risolve su ciascun orologio piccolo, e lì contano solo le sue tacche. Il Teorema cinese del resto abbina ogni coppia di tacche piccole a esattamente una tacca grande, quindi i conteggi si moltiplicano."},

{id:"n7f",chn:7,ref:"Corollario 7.7",title:"Quattro radici quadrate di 1",method:"Conta con la Proposizione 7.6",
 stmt:"Se p e q sono primi dispari diversi, allora x² ≡ 1 ha esattamente quattro soluzioni modulo pq.",given:"p ≠ q primi dispari",
 steps:[
  ["Sull’orologio da p, x² ≡ 1 vuol dire p | (x − 1)(x + 1), quindi x ≡ 1 oppure x ≡ −1.","Lemma 5.4 (Capitolo 6, problema Navigatore 3)",[["x² ≡ 1 vuol dire x ≡ 1.","Anche x ≡ −1 funziona: (−1)² = 1."],["x² ≡ 1 ha p soluzioni.","Il Lemma 5.4 ne lascia solo due."]]],
  ["1 ≢ −1 (mod p), perché p ∤ 2.","p è dispari",[["1 ≡ −1 su ogni orologio.","Solo sull’orologio da 2."],["1 ≢ −1 just because p > 1.","Per p = 2 coincidono. Il motivo è che p è dispari."]]],
  ["Quindi x² ≡ 1 ha esattamente due soluzioni modulo p, e allo stesso modo esattamente due modulo q.","Le due righe precedenti",[["…esattamente una soluzione.","Due: 1 e −1."],["…esattamente quattro soluzioni modulo p.","Il quattro viene dal combinare due orologi."]]],
  ["Per la Proposizione 7.6, x² ≡ 1 ha 2 · 2 = 4 soluzioni modulo pq: le coppie (±1, ±1).","MCD(p, q) = 1 per primi diversi",[["Ha 2 soluzioni modulo pq: 1 e −1.","Le coppie miste (1, −1) e (−1, 1) ne danno altre due."],["Ha 4 soluzioni perché pq ha quattro divisori.","Il conteggio viene dalle coppie di soluzioni (Proposizione 7.6)."]]]],
 kevin:["4² ≡ 1 (mod 15). Che cosa ti dà questa radice in più?","15 divide (4 − 1)(4 + 1) ma nessuno dei due fattori, quindi MCD(4 − 1, 15) = 3 è un fattore di 15.",[["Niente: è una coincidenza.","Una strana radice quadrata di 1 spacca il modulo."]]],
 dist:"Su ogni orologio primo solo 1 e meno 1 hanno quadrato 1, e sono diversi perché il primo è dispari. Abbinando le scelte sui due orologi si ottengono quattro tacche sull’orologio grande."},

/* ---------- Chapter 8 ---------- */
{id:"n8h",chn:8,ref:"Lemma 8.1",title:"Ogni lampada torna a casa",method:"Principio dei cassetti",
 stmt:"Se MCD(a, m) = 1, esiste un k ≥ 1 con aᵏ ≡ 1 (mod m).",given:"MCD(a, m) = 1",
 steps:[
  ["Le potenze a, a², …, aᵐ⁺¹ sono m + 1 numeri su un orologio con m tacche, quindi aⁱ ≡ aʲ per certi i < j.","Principio dei cassetti",[["…quindi cadono tutte su tacche diverse.","m + 1 numeri su m tacche: due devono condividerne una."],["…quindi aᵐ ≡ 1.","Il principio dei cassetti dà due potenze uguali, non questo."]]],
  ["a ha un inverso modulo m, e anche aⁱ.","MCD(a, m) = 1 (Teorema 6.5)",[["a ha un inverso perché a ≢ 0.","Sull’orologio da 4, 2 ≢ 0 non ha inverso."],["a ≡ 1.","Non serve, e di solito è falso."]]],
  ["Semplifica aⁱ in aⁱ · 1 ≡ aⁱ · aʲ⁻ⁱ: aʲ⁻ⁱ ≡ 1, con k = j − i ≥ 1.","Semplificare, riparato (Corollario 6.6)",[["Dividi: aʲ/aⁱ = 1.","Sull’orologio si semplifica con un inverso. aʲ ≡ aⁱ non vuol dire uguali."],["Sottrai: aʲ − aⁱ ≡ 0, quindi a ≡ 1.","Semplifica invece aⁱ."]]]],
 kevin:["Perché deve essere MCD(a, m) = 1? Prova a = 2, m = 4.","2, 4 ≡ 0, 0, 0, …: nessuna potenza è 1. Senza inverso il passo di semplificazione non funziona.",[["Non conta.","Le potenze di 2 modulo 4 restano bloccate su 0."]]],
 dist:"Fai lampeggiare la lampada più volte di quante tacche abbia l’orologio, e due lampi devono cadere sulla stessa tacca. Siccome a si può annullare, semplifica i lampi precedenti: lo scarto tra i due riporta la lampada a casa, su 1."},

{id:"n8o",chn:8,ref:"Teorema 8.2",title:"A casa esattamente nei multipli dell’ordine",method:"Algoritmo della divisione e minimalità",
 stmt:"Sia d = ordₘ(a). Allora aᵏ ≡ 1 (mod m) se e solo se d | k. Più in generale, aᵏ ≡ aˡ esattamente quando k ≡ l (mod d).",given:"MCD(a, m) = 1; d è il più piccolo k ≥ 1 con aᵏ ≡ 1",
 steps:[
  ["Se k = dq, allora aᵏ = (aᵈ)^q ≡ 1^q = 1.","Regola dell’orologio per le potenze (Teorema 6.2); ricetta da banco Una lampada a casa resta a casa",[["aᵏ = aᵈ · q ≡ q.","(aᵈ)^q è una potenza, non un prodotto per q."],["aᵏ ≡ 1 perché k è grande.","La grandezza non c’entra."]]],
  ["Viceversa, supponiamo aᵏ ≡ 1, e dividi: k = dq + r con 0 ≤ r < d.","Algoritmo della divisione (Teorema 1.1)",[["Viceversa, k = d.","k può essere 2d, 3d, …: dividi."],["Viceversa, dividi d per k.","Dividi k per d."]]],
  ["1 ≡ aᵏ = (aᵈ)^q · aʳ ≡ aʳ.","Regole dell’orologio",[["1 ≡ aᵏ = aᵈ · aʳ.","aᵏ = (aᵈ)^q · aʳ, e (aᵈ)^q ≡ 1."],["aʳ ≡ 0.","aʳ è un’unità; è ≡ 1."]]],
  ["aʳ ≡ 1 con 0 ≤ r < d, e d è il più piccolo esponente positivo con questa proprietà, quindi r = 0: d | k.","Definizione di ordine",[["Quindi r = 1.","a¹ ≡ 1 solo se a ≡ 1."],["Quindi d = r.","r < d."]]],
  ["Per k ≥ l: aᵏ ≡ aˡ esattamente quando aᵏ⁻ˡ ≡ 1, esattamente quando d | k − l.","Semplifica aˡ (un’unità), poi la prima parte",[["aᵏ ≡ aˡ esattamente quando k = l.","Gli esponenti vivono sull’orologio da d: 2³ ≡ 2⁰ (mod 7)."],["aᵏ ≡ aˡ esattamente quando m | k − l.","L’orologio degli esponenti ha d tacche, non m."]]]],
 kevin:["ord₇(2) = 3. È vero che 2²⁰²⁶ ≡ 1 (mod 7)?","No: 2026 = 3 · 675 + 1, quindi 2²⁰²⁶ ≡ 2.",[["Sì, perché 2026 è pari.","L’ordine è 3, non 2."]]],
 dist:"Ogni multiplo dell’ordine riporta la lampada a casa, perché casa elevata a qualsiasi potenza resta casa. Ogni altro esponente lascia un resto più piccolo dell’ordine, e la lampada tornerebbe a casa prima, cosa che l’ordine vieta."},

{id:"n8f",chn:8,ref:"Teorema 8.3",title:"Il piccolo teorema di Fermat",method:"Mescola le tacche",
 stmt:"Se p è primo e p ∤ a, allora a^(p−1) ≡ 1 (mod p). Per ogni intero a, aᵖ ≡ a (mod p).",given:"p è primo",
 steps:[
  ["Supponiamo p ∤ a. Nessuno tra a, 2a, …, (p − 1)a è ≡ 0 (mod p).","Lemma 5.4: p non divide né i né a",[["Qualche ia è ≡ 0.","Allora p dividerebbe i oppure a."],["Sono ≡ 1, 2, …, p − 1 in quest’ordine.","L’ordine cambia: modulo 7, 3 · 1 = 3, 3 · 2 = 6, 3 · 3 ≡ 2, …"]]],
  ["Non ce ne sono due congrui: ia ≡ ja dà i ≡ j.","Semplifica a (Corollario 6.6)",[["Due di loro potrebbero essere congrui.","Semplifica a: allora i ≡ j."],["ia ≡ ja dà a ≡ 1.","Semplifica a, non i."]]],
  ["Quindi a, 2a, …, (p − 1)a cadono sulle tacche 1, 2, …, p − 1 in un certo ordine.","p − 1 tacche non nulle diverse, su p − 1",[["…cadono su 0, …, p − 1.","Nessuno di loro cade su 0."],["…cadono su alcune delle tacche.","p − 1 tacche diverse tra p − 1: tutte."]]],
  ["Moltiplica tra loro gli elementi di ciascuna lista: a^(p−1) · (p − 1)! ≡ (p − 1)! (mod p).","Regole dell’orologio; gli stessi fattori in un ordine diverso",[["a · (p − 1)! ≡ (p − 1)!.","Ci sono p − 1 fattori a."],["a^(p−1) + (p − 1)! ≡ (p − 1)!.","Moltiplica le liste, non sommarle."]]],
  ["p ∤ (p − 1)!, quindi semplificalo: a^(p−1) ≡ 1.","Lemma 5.4 e Corollario 6.6",[["Dividi per (p − 1)! perché non è 0.","Sull’orologio semplifichiamo perché MCD((p − 1)!, p) = 1."],["(p − 1)! ≡ 0.","Nessuno dei suoi fattori è un multiplo di p."]]],
  ["Moltiplica per a: aᵖ ≡ a. Se p | a, entrambi i membri sono ≡ 0, quindi aᵖ ≡ a per ogni a.","Regole dell’orologio",[["aᵖ ≡ 1 per ogni a.","Per a = p, aᵖ ≡ 0."],["aᵖ ≡ a solo quando p ∤ a.","Quando p | a, entrambi i membri sono 0, quindi vale anche allora."]]]],
 kevin:["Dove usa la dimostrazione che p è primo?","Nel Lemma 5.4 e nella semplificazione. Sull’orologio da 4, 3³ = 27 ≡ 3, non 1.",[["Solo nel nome.","Prova m = 4: 3³ ≢ 1."]]],
 dist:"Moltiplicare per a ogni tacca non nulla si limita a mescolare le tacche. Quindi il prodotto di tutte è lo stesso prima e dopo, tranne p − 1 fattori a in più, che moltiplicati devono dare 1."},

{id:"n8e",chn:8,ref:"Corollario 8.4",title:"L’orologio degli esponenti",method:"Combina Fermat e l’ordine",
 stmt:"Se p ∤ a, allora ordₚ(a) divide p − 1, e aᵏ ≡ aʳ (mod p) ogni volta che k ≡ r (mod p − 1).",given:"p è primo e p ∤ a",
 steps:[
  ["a^(p−1) ≡ 1 (mod p).","Fermat (Teorema 8.3)",[["aᵖ ≡ 1.","aᵖ ≡ a."],["a^(p−1) ≡ 0.","p ∤ a."]]],
  ["Quindi ordₚ(a) divide p − 1.","Teorema 8.2",[["Quindi ordₚ(a) = p − 1.","Divide, non è uguale: ord₇(2) = 3."],["Quindi p − 1 divide ordₚ(a).","Al contrario."]]],
  ["Se k ≡ r (mod p − 1), allora l’ordine divide p − 1, che divide k − r, quindi aᵏ ≡ aʳ.","Casse di casse; Teorema 8.2",[["Se k ≡ r (mod p), allora aᵏ ≡ aʳ.","Gli esponenti vivono sull’orologio da p − 1."],["Se k = r + 1, allora aᵏ ≡ aʳ.","Solo quando a ≡ 1."]]]],
 kevin:["Calcola 2²⁰²⁶ modulo 13.","2026 ≡ 10 (mod 12), quindi 2²⁰²⁶ ≡ 2¹⁰ = 1024 ≡ 10.",[["2026 ≡ 11 (mod 13), quindi 2²⁰²⁶ ≡ 2¹¹.","Gli esponenti si riducono modulo p − 1 = 12, non modulo 13."]]],
 dist:"Fermat riporta a casa ogni lampada dopo p − 1 lampi, quindi il suo ordine divide p − 1. Esponenti che differiscono di un multiplo di p − 1 differiscono di un multiplo dell’ordine, quindi cadono sulla stessa tacca."},

{id:"n8m",chn:8,ref:"Proposizione 8.5",title:"−1 ha una radice quadrata solo nel Libro",method:"Ordini",
 stmt:"Se p è un primo dispari e x² ≡ −1 (mod p) ha una soluzione, allora p ≡ 1 (mod 4).",given:"p è un primo dispari e x² ≡ −1 (mod p)",
 steps:[
  ["x⁴ = (x²)² ≡ (−1)² = 1, quindi ord(x) divide 4.","Regole dell’orologio; Teorema 8.2",[["x⁴ ≡ −1.","(−1)² = 1."],["ord(x) = 2.","x² ≡ −1, che non è 1 su un orologio primo dispari."]]],
  ["ord(x) non è 1 né 2, perché x² ≡ −1 ≢ 1 (p ≠ 2).","Se ord(x) dividesse 2, allora x² ≡ 1",[["ord(x) potrebbe essere 2.","Allora x² ≡ 1, ma x² ≡ −1, e 1 ≢ −1 per p dispari."],["ord(x) = 3.","3 non divide 4."]]],
  ["Quindi ord(x) = 4.","I divisori di 4 sono 1, 2 e 4",[["Quindi ord(x) = 8.","L’ordine divide 4."],["Quindi ord(x) = p − 1.","Non per forza: ord(x) = 4."]]],
  ["4 | p − 1, quindi p ≡ 1 (mod 4).","Corollario 8.4: l’ordine divide p − 1",[["p − 1 | 4.","Al contrario: 4 divide p − 1."],["p = 5.","Funzionano anche 13 e 17."]]]],
 kevin:["Perché la dimostrazione ha bisogno di p dispari?","Sull’orologio da 2 −1 ≡ 1, quindi x = 1 risolve x² ≡ −1 e il suo ordine è 1, non 4.",[["Non ne ha bisogno.","Mod 2, 1² ≡ −1."]]],
 dist:"Una radice quadrata di meno uno torna a casa dopo esattamente quattro lampi, mai meno, perché su un orologio dispari meno uno non è uno. Ogni ordine divide p − 1, quindi quattro divide p − 1."},

{id:"n8p",chn:8,ref:"Teorema 8.6",title:"Contare le unità",method:"Conta, poi dividi l’orologio",
 stmt:"(a) φ(pᵉ) = pᵉ − pᵉ⁻¹ per un primo p. (b) Se MCD(m, n) = 1, allora φ(mn) = φ(m)φ(n).",given:"φ(m) conta le tacche 1, …, m che sono unità modulo m (MCD 1 con m)",
 steps:[
  ["(a) MCD(x, pᵉ) > 1 esattamente quando p | x.","L’unico primo che divide pᵉ è p (Teorema 5.5)",[["MCD(x, pᵉ) > 1 esattamente quando pᵉ | x.","Basta p | x: MCD(3, 9) = 3."],["MCD(x, pᵉ) > 1 esattamente quando x è primo.","6 e 4 hanno in comune il fattore 2."]]],
  ["Tra 1, …, pᵉ ci sono pᵉ/p = pᵉ⁻¹ multipli di p, quindi φ(pᵉ) = pᵉ − pᵉ⁻¹.","Un numero ogni p è un multiplo di p",[["…quindi φ(pᵉ) = pᵉ − p.","I multipli di p sono pᵉ⁻¹, non p: φ(8) = 8 − 4 = 4."],["…quindi φ(pᵉ) = pᵉ − 1.","Solo per e = 1."]]],
  ["(b) MCD(m, n) = 1, quindi ogni tacca x dell’orologio da mn è esattamente una coppia (x mod m, x mod n).","Teorema cinese del resto",[["Ogni tacca x è esattamente una tacca x mod m.","Coppie di tacche: una su ciascun orologio."],["Mancano alcune coppie.","Ogni coppia è usata esattamente una volta (Teorema 7.2)."]]],
  ["MCD(x, mn) = 1 esattamente quando MCD(x, m) = 1 e MCD(x, n) = 1.","Un primo divide mn esattamente quando divide m oppure n (Lemma 5.4)",[["…esattamente quando MCD(x, m) = 1 oppure MCD(x, n) = 1.","Servono entrambi: x = 2 sull’orologio da 6."],["…sempre.","Sull’orologio da 6, 3 non è un’unità."]]],
  ["MCD(x, m) dipende solo da x mod m, quindi le unità dell’orologio da mn sono le coppie (unità modulo m, unità modulo n): sono φ(m)φ(n).","Forge lemma: gcd(x, m) = gcd(x − qm, m); counting pairs",[["…sono φ(m) + φ(n).","Le coppie si moltiplicano."],["…quindi φ(mn) = mn − m − n.","Conta le coppie: φ(m)φ(n)."]]]],
 kevin:["Perché non possiamo usare (b) per ottenere φ(4) = φ(2)φ(2)?","MCD(2, 2) ≠ 1. Infatti φ(4) = 2, ma φ(2)² = 1.",[["Possiamo.","φ(4) = 2 e φ(2)² = 1."]]],
 dist:"Su un orologio potenza di un primo, le tacche che non vanno sono esattamente i multipli di p, una ogni p. Su un orologio diviso, una tacca è un’unità esattamente quando lo sono entrambe le sue tacche piccole, quindi i conteggi si moltiplicano."},

{id:"n8u",chn:8,ref:"Teorema 8.7",title:"Il teorema di Euler",method:"Mescola le unità",
 stmt:"Se MCD(a, m) = 1, allora a^φ(m) ≡ 1 (mod m). In particolare ordₘ(a) divide φ(m).",given:"MCD(a, m) = 1; u₁, …, u_φ sono le unità modulo m",
 steps:[
  ["Ogni auᵢ è un’unità.","Il suo inverso è uᵢ⁻¹a⁻¹, perché a è un’unità",[["Ogni auᵢ è ≡ uᵢ.","Moltiplicare per a sposta le tacche."],["auᵢ potrebbe essere ≡ 0.","Un prodotto di unità è un’unità, mai 0."]]],
  ["Gli auᵢ sono tutti diversi: auᵢ ≡ auⱼ dà uᵢ ≡ uⱼ.","Semplifica a (Corollario 6.6)",[["Due di loro potrebbero coincidere.","Semplifica a."],["Vengono nello stesso ordine degli uᵢ.","L’ordine cambia."]]],
  ["Quindi au₁, …, au_φ è la lista delle unità in un nuovo ordine.","φ unità diverse tra φ unità",[["…è la lista di tutte le tacche.","Solo le unità."],["…è metà delle unità.","Tutte e φ."]]],
  ["Moltiplica tutto: a^φ · U ≡ U, dove U = u₁⋯u_φ.","Regole dell’orologio; gli stessi fattori in un nuovo ordine",[["a · U ≡ U.","Ci sono φ fattori a."],["a^φ + U ≡ U.","Moltiplica, non sommare."]]],
  ["U è un’unità, quindi semplificala: a^φ(m) ≡ 1. Allora ordₘ(a) divide φ(m).","Corollario 6.6; Teorema 8.2",[["U ≡ 1, quindi a^φ ≡ 1.","Non è detto che U sia 1. Semplificala invece."],["Quindi ordₘ(a) = φ(m).","Divide, non è uguale: ord₁₅(2) = 4 e φ(15) = 8."]]]],
 kevin:["È vero che 2¹⁴ ≡ 1 (mod 15)?","No: 2⁴ ≡ 1 e 14 = 4 · 3 + 2, quindi 2¹⁴ ≡ 4. L’esponente giusto è φ(15) = 8, non 14.",[["Sì, per Fermat.","Fermat vuole un modulo primo, e 15 non è primo."]]],
 dist:"Moltiplicare per a ogni unità si limita a mescolare le unità. Confrontando i prodotti prima e dopo, i φ(m) fattori a in più moltiplicati devono dare 1."},

{id:"n8q",chn:8,ref:"Proposizione 8.8",title:"Eleva al quadrato e moltiplica",method:"Sviluppo binario",
 stmt:"Se 2ᴸ ≤ k < 2ᴸ⁺¹, allora aᵏ mod m si può calcolare con al massimo 2L moltiplicazioni di numeri minori di m.",given:"2ᴸ ≤ k < 2ᴸ⁺¹",
 steps:[
  ["Scrivi k in base 2: k = 2^i₁ + ⋯ + 2^iₛ con L = i₁ > ⋯ > iₛ ≥ 0, quindi s ≤ L + 1.","Sviluppo binario; 2ᴸ ≤ k < 2ᴸ⁺¹",[["s = L.","s può essere L + 1: 7 = 4 + 2 + 1 ha L = 2 e s = 3."],["Scrivi k in base 10.","Elevare al quadrato raddoppia gli esponenti, quindi la base giusta è 2."]]],
  ["Calcolare a², a⁴, …, a^(2ᴸ) richiede L elevamenti al quadrato.","Ognuno è il quadrato del precedente",[["…richiede 2ᴸ moltiplicazioni.","Ogni quadrato è una moltiplicazione: sono L."],["…richiede L² moltiplicazioni.","Una per passo: L."]]],
  ["aᵏ è il prodotto delle s potenze scelte: altre s − 1 ≤ L moltiplicazioni.","aᵏ = a^(2^i₁) ⋯ a^(2^iₛ)",[["…altre s moltiplicazioni.","s fattori richiedono s − 1 moltiplicazioni."],["…altre L² moltiplicazioni.","s − 1 ≤ L."]]],
  ["In totale al massimo 2L, e riportarsi sull’orologio da m dopo ogni moltiplicazione non cambia il risultato.","Regole dell’orologio (Teorema 6.2)",[["Riportarsi sull’orologio cambia la risposta.","Le regole dell’orologio dicono di no."],["In totale al massimo k.","Molte meno: circa 2 log₂ k."]]]],
 kevin:["Quante moltiplicazioni per a¹³ (13 = 8 + 4 + 1)?","3 elevamenti al quadrato (a², a⁴, a⁸) e altre 2: 5 ≤ 2 · 3.",[["12.","Questo è il modo lento: a · a · ⋯ · a."]]],
 dist:"Eleva al quadrato più e più volte per avere a elevato a ogni potenza di 2 fino a k, poi moltiplica tra loro quelle che compaiono nelle cifre binarie di k. Entrambe le liste hanno circa tanti elementi quante sono le cifre binarie di k."},

{id:"n8c",chn:8,ref:"Proposizione 8.9",title:"Come mente 561",method:"Orologi primi, poi Lemma 7.1",
 stmt:"Sia n = p₁p₂⋯pᵣ un prodotto di primi diversi con pᵢ − 1 | n − 1 per ogni i. Allora a^(n−1) ≡ 1 (mod n) per ogni a coprimo con n.",given:"n = p₁⋯pᵣ, primi diversi, pᵢ − 1 | n − 1; MCD(a, n) = 1",
 steps:[
  ["Fissa i. Siccome pᵢ ∤ a, a^(pᵢ−1) ≡ 1 (mod pᵢ).","MCD(a, n) = 1; Fermat (Teorema 8.3)",[["a^(n−1) ≡ 1 (mod pᵢ), direttamente per Fermat.","Fermat dà l’esponente pᵢ − 1, non n − 1."],["pᵢ potrebbe dividere a.","a è coprimo con n."]]],
  ["pᵢ − 1 | n − 1, quindi a^(n−1) ≡ 1 (mod pᵢ).","Teorema 8.2: l’ordine divide pᵢ − 1, che divide n − 1",[["n − 1 | pᵢ − 1.","Al contrario."],["a^(n−1) ≡ a (mod pᵢ).","Un esponente multiplo di pᵢ − 1 dà 1."]]],
  ["Quindi ogni pᵢ divide a^(n−1) − 1.","La riga precedente, per ogni i",[["Solo p₁ lo divide.","Lo stesso ragionamento funziona per ogni i."],["Quindi n lo divide, perché lo divide ogni pᵢ.","Non ancora: serve che i primi siano coprimi a due a due."]]],
  ["I pᵢ sono primi diversi, quindi coprimi a due a due, e il loro prodotto n divide a^(n−1) − 1.","Lemma 7.1, usato r − 1 volte",[["Il prodotto lo divide semplicemente perché lo divide ogni fattore.","Servono fattori coprimi: 4 | 12 e 6 | 12, ma 24 ∤ 12."],["Quindi a^(n−1) ≡ 0 (mod n).","≡ 1."]]]],
 kevin:["Verifica 561 = 3 · 11 · 17.","2, 10 e 16 dividono tutti 560, quindi ogni a coprimo con 561 ha a⁵⁶⁰ ≡ 1 (mod 561).",[["561 è primo, perché supera il test di Fermat.","I numeri di Carmichael superano il test di Fermat ma sono composti."]]],
 dist:"Fermat riporta a a casa su ogni orologio primo dopo p − 1 lampi, e n − 1 è un multiplo di ogni p − 1. Quindi a elevato a n − 1 è a casa su ogni orologio primo, e insieme gli orologi primi formano l’orologio da n."},

{id:"n8r",chn:8,ref:"Proposizione 8.10",title:"La verifica delle radici quadrate",method:"Guarda il primo 1",
 stmt:"Sia p un primo dispari, p − 1 = 2ˢd con d dispari, e p ∤ a. Nella lista aᵈ, a²ᵈ, a⁴ᵈ, …, a^(2ˢd) modulo p, o il primo elemento è 1, oppure −1 compare da qualche parte prima del primo 1.",given:"Ogni elemento è il quadrato del precedente",
 steps:[
  ["L’ultimo elemento a^(2ˢd) = a^(p−1) è ≡ 1.","Fermat (Teorema 8.3)",[["Il primo elemento è 1.","Non per forza."],["L’ultimo elemento è −1.","Fermat dice 1."]]],
  ["Supponiamo che il primo elemento non sia 1. Sia a^(2ʲd) il primo elemento ≡ 1; allora j ≥ 1.","La lista contiene un 1, e non è il primo elemento",[["Allora nessun elemento è 1.","L’ultimo lo è."],["Allora j = 0.","j = 0 è il primo elemento, che non è 1."]]],
  ["L’elemento prima, y = a^(2ʲ⁻¹d), ha y² ≡ 1 e y ≢ 1.","Ogni elemento è il quadrato del precedente, e y viene prima del primo 1",[["y ≡ 1.","Allora il primo 1 arriverebbe prima."],["y² ≡ −1.","y² è l’elemento successivo, che è 1."]]],
  ["Su un orologio primo le uniche radici quadrate di 1 sono 1 e −1, quindi y ≡ −1.","Lemma 5.4 (Capitolo 6, problema Navigatore 3)",[["y potrebbe essere un numero qualsiasi.","Su un orologio primo solo ±1 hanno quadrato 1."],["y ≡ 0.","0² = 0, non 1."]]]],
 kevin:["Per 561 e a = 2 la lista è 263, 166, 67, 1. Che cosa mostra?","67² ≡ 1 ma 67 ≢ ±1, quindi 561 non è primo; e MCD(67 − 1, 561) = 33 è un fattore.",[["561 è primo, perché la lista finisce con 1.","Per un primo, un −1 deve venire subito prima del primo 1 (oppure la lista comincia da 1)."]]],
 dist:"La lista finisce con 1 per Fermat. Se non comincia da 1, l’elemento subito prima del primo 1 è una radice quadrata di 1 che non è 1, e su un orologio primo può essere solo meno uno."},

{id:"n8n",chn:8,ref:"Missione secondaria",title:"Fermat con le collane",method:"Conta le file a gruppi di p",
 stmt:"Se p è primo e a ≥ 1, allora p divide aᵖ − a.",given:"p è primo; file di p perline, ogni perlina di uno di a colori; girare una fila sposta ogni perlina di un posto",
 steps:[
  ["Ci sono aᵖ file, ed esattamente a di esse usano un solo colore.","Ognuna delle p perline ha a scelte, e le scelte si moltiplicano; una fila di un solo colore è fissata dal suo colore",[["Ci sono pᵃ file.","Ognuna delle p perline sceglie uno di a colori: a · a ⋯ a = aᵖ."],["Ci sono a · p file.","Le scelte si moltiplicano: a scelte per ognuna delle p perline dà aᵖ."]]],
  ["Supponi che due giri diversi di una fila non costante siano uguali. Allora girarla di k posti, con 0 < k < p, dà la stessa fila.","Se i giri di i e di j coincidono, girare di j − i posti riporta la fila",[["Supponi che la fila sia di un solo colore.","Le a file di un solo colore sono già contate; guardiamo le altre."],["Supponi che girare di p posti dia la stessa fila.","Ogni fila torna uguale dopo p posti; non è una contraddizione."]]],
  ["Allora la perlina j ha il colore delle perline j + k, j + 2k, … (posti sull’orologio da p), e questi salti visitano tutte le perline.","MCD(k, p) = 1 perché p è primo, quindi i multipli di k toccano ogni tacca dell’orologio da p (Teorema 6.5)",[["Questi salti visitano solo le perline k, 2k, … sotto p.","I posti fanno il giro dell’orologio da p, e siccome MCD(k, p) = 1 raggiungono ogni perlina."],["Questi salti visitano tutte le perline, qualunque sia il numero di perline.","Non con 6 perline e k = 2: i salti restano sui posti pari."]]],
  ["Quindi tutte le perline hanno lo stesso colore, contro la scelta della fila. Quindi i p giri di una fila non costante sono p file diverse.","Contraddizione: la fila era stata scelta non costante",[["Quindi la fila ha al più p − 1 giri diversi.","La contraddizione mostra il contrario: i p giri sono tutti diversi."],["Quindi ogni fila ha p giri diversi.","Non le file di un solo colore: ne hanno uno solo."]]],
  ["Le aᵖ − a file non costanti si dividono in collane di esattamente p file ciascuna, quindi p | aᵖ − a.","Ogni fila sta in esattamente una collana (i suoi giri), e ogni collana ha p file",[["Quindi p | aᵖ.","Le a file di un solo colore non vengono a gruppi di p: 2³ = 8 non è multiplo di 3."],["Quindi aᵖ − a = p.","Le collane possono essere tante: 2⁵ − 2 = 30 = 6 · 5."]]]],
 kevin:["Con 6 perline e 2 colori, perché 6 non divide 2⁶ − 2 = 62?","6 non è primo: una fila come rosso-blu-rosso-blu-rosso-blu torna uguale dopo 2 giri, quindi alcune collane hanno meno di 6 file.",[["Lo divide: 62 è multiplo di 6.","62 = 6 · 10 + 2 dà resto 2."],["Perché cambia il numero di file di un solo colore.","Le file di un solo colore sono sempre esattamente 2. Il problema sono le collane con meno di 6 file."]]],
 dist:"Girare una fila di p perline dà p file diverse, a meno che la fila sia di un solo colore, quindi le altre aᵖ − a file vengono a gruppi di p."},

{id:"n8b",chn:8,ref:"Missione secondaria",title:"Fermat con il teorema binomiale",method:"Induzione su a",
 stmt:"Se p è primo, allora aᵖ ≡ a (mod p) per ogni intero a ≥ 0.",given:"p è primo; a è un intero, a ≥ 0",
 steps:[
  ["Per 0 < k < p, p divide C(p, k) = p!/(k!(p − k)!).","C(p, k) · k!(p − k)! = p!, e p divide p! ma non k!(p − k)!, i cui fattori sono tutti sotto p (Lemma 5.4)",[["p divide C(p, k) per ogni k da 0 a p.","C(p, 0) = C(p, p) = 1."],["n divide C(n, k) per ogni n, primo o no.","C(4, 2) = 6 non è multiplo di 4."]]],
  ["(a + 1)ᵖ = aᵖ + C(p, 1)aᵖ⁻¹ + ⋯ + C(p, p − 1)a + 1.","Teorema binomiale",[["(a + 1)ᵖ = aᵖ + 1.","È vero solo sull’orologio da p; negli interi i termini di mezzo ci sono."],["(a + 1)ᵖ = aᵖ + pa + 1.","I termini di mezzo sono p − 1, non uno."]]],
  ["Quindi (a + 1)ᵖ ≡ aᵖ + 1 (mod p).","Ogni termine di mezzo è multiplo di p (riga 1), e le regole dell’orologio (Teorema 6.2)",[["Quindi (a + 1)ᵖ ≡ a + 1 (mod p).","Serve aᵖ ≡ a, che per questo a non sappiamo ancora."],["Quindi (a + 1)ᵖ ≡ 1 (mod p).","Il primo termine aᵖ sopravvive."]]],
  ["Base: 0ᵖ = 0. Passo: se aᵖ ≡ a, allora (a + 1)ᵖ ≡ aᵖ + 1 ≡ a + 1.","La riga prima, con l’ipotesi aᵖ ≡ a",[["Base: 1ᵖ = p.","1ᵖ = 1."],["Passo: se aᵖ ≡ a, allora (a + 1)ᵖ ≡ a.","Il + 1 resta: aᵖ + 1 ≡ a + 1."]]],
  ["Quindi aᵖ ≡ a (mod p) per ogni a ≥ 0.","Induzione: vero in 0, e passa da ogni a ad a + 1",[["Quindi aᵖ ≡ 1 (mod p) per ogni a ≥ 0.","Quella forma richiede p ∤ a: 0ᵖ = 0."],["Quindi vale solo per i valori di a che abbiamo provato.","Il passo lo porta da ogni a ad a + 1, quindi arriva a ogni a ≥ 0."]]]],
 kevin:["Dove usa la dimostrazione che p è primo?","Nella riga 1: per 4, C(4, 2) = 6 non è multiplo di 4, e infatti 2⁴ = 16 ≢ 2 (mod 4).",[["Nel teorema binomiale.","Il teorema binomiale vale per ogni esponente."],["Nell’induzione.","L’induzione funziona con qualsiasi esponente; il passo salta solo perché i termini di mezzo sopravvivono."]]],
 dist:"Su un orologio primo i termini di mezzo di (a + 1)ᵖ spariscono, quindi (a + 1)ᵖ ≡ aᵖ + 1, e aggiungendo 1 alla volta aᵖ ≡ a viaggia da 0 a ogni a."},

/* ---------- Chapter 9 ---------- */
{id:"n9t",chn:9,ref:"Lemma 9.1",title:"Una marea con un solo primo",method:"Fermat, tenendo da parte i multipli di p",
 stmt:"Sia p primo e ed ≡ 1 (mod p − 1), con e, d ≥ 1. Allora m^(ed) ≡ m (mod p) per ogni intero m.",given:"p è primo; ed ≡ 1 (mod p − 1)",
 steps:[
  ["Scrivi ed = 1 + k(p − 1) con k ≥ 0.","Definizione di congruenza; ed ≥ 1",[["Scrivi ed = p − 1.","ed è 1 più un multiplo di p − 1, non p − 1 stesso."],["Scrivi ed = 1 + kp.","Il modulo è p − 1, non p."]]],
  ["Se p | m, entrambi i lati sono ≡ 0 (mod p).","Una potenza di un multiplo di p è un multiplo di p (ed ≥ 1)",[["Se p | m, allora m^(ed) ≡ 1.","m^(ed) è un multiplo di p: è ≡ 0."],["Se p | m, il lemma non vale.","Entrambi i lati sono 0, quindi vale."]]],
  ["Se p ∤ m, allora m^(p−1) ≡ 1 (mod p).","Piccolo teorema di Fermat (Teorema 8.3)",[["mᵖ ≡ 1.","Fermat dà m^(p−1) ≡ 1, e mᵖ ≡ m."],["m^(p−1) ≡ 1 per ogni m.","Non quando p | m: quel caso l’abbiamo sistemato prima."]]],
  ["Quindi m^(ed) = m · (m^(p−1))ᵏ ≡ m · 1ᵏ = m.","Regole dell’orologio (Teorema 6.2)",[["Quindi m^(ed) ≡ 1.","C’è un fattore m in più."],["Quindi m^(ed) ≡ k.","(m^(p−1))ᵏ è una potenza, ≡ 1."]]]],
 kevin:["Il lemma ha bisogno di MCD(m, p) = 1?","No: quando p | m entrambi i lati sono 0. Per questo RSA funziona per ogni messaggio.",[["Sì, Fermat ne ha bisogno.","Fermat si usa solo nel caso p ∤ m."]]],
 dist:"Un esponente che è 1 più un multiplo di p − 1 è un passo oltre un giro completo dell’orologio di Fermat, quindi ogni tacca non nulla torna a casa; i multipli di p stanno su 0 e lì restano."},

{id:"n9r",chn:9,ref:"Teorema 9.2",title:"RSA funziona",method:"Un orologio primo alla volta, poi si incolla",
 stmt:"Sia n = pq con p ≠ q primi e ed ≡ 1 (mod (p − 1)(q − 1)). Allora (mᵉ)ᵈ ≡ m (mod n) per ogni intero m.",given:"n = pq, p ≠ q primi; φ(n) = (p − 1)(q − 1) divide ed − 1",
 steps:[
  ["p − 1 divide φ(n), che divide ed − 1, quindi ed ≡ 1 (mod p − 1).","Casse di casse (la divisibilità è transitiva)",[["ed ≡ 1 (mod p).","L’orologio degli esponenti per p ha p − 1 tacche."],["φ(n) divide p − 1.","Al contrario: p − 1 divide φ(n)."]]],
  ["Quindi p | m^(ed) − m.","Lemma 9.1",[["Quindi p | m^(ed).","Il Lemma 9.1 dà m^(ed) ≡ m, non ≡ 0."],["Quindi n | m^(ed) − m.","Finora solo l’orologio da p."]]],
  ["Allo stesso modo, q | m^(ed) − m.","Lemma 9.1 con q",[["q divide m.","Non serve: il Lemma 9.1 vale per ogni m."],["q | m^(ed) − 1.","Non quando q | m."]]],
  ["MCD(p, q) = 1, quindi pq | m^(ed) − m.","Lemma 7.1 (due orologi d’accordo)",[["p e q lo dividono entrambi, quindi lo divide p + q.","Il Lemma 7.1 dà il prodotto, e solo per moduli coprimi."],["pq lo divide perché lo dividono p e q, per qualsiasi p, q.","Serve MCD(p, q) = 1: ecco perché p ≠ q."]]]],
 kevin:["Perché non usare direttamente il teorema di Euler sull’orologio da n?","Euler ha bisogno di MCD(m, n) = 1. Lavorare un primo alla volta copre anche m = p, q, 0, …",[["Euler copre ogni m.","Solo le unità: 3 non è un’unità mod 33."]]],
 dist:"Su ogni orologio primo l’esponente ed è un passo oltre un giro completo dell’orologio di Fermat, quindi ogni messaggio torna indietro. Due primi diversi sono coprimi, quindi tornare su entrambi gli orologi vuol dire tornare su quello grande."},

{id:"n9k",chn:9,ref:"Proposizione 9.3",title:"Costruire una chiave",method:"Inverso sull’orologio da φ",
 stmt:"Se MCD(e, φ(n)) = 1, esiste un d con 1 ≤ d < φ(n) e ed ≡ 1 (mod φ(n)); allora m ↦ mᵉ mescola l’orologio da n.",given:"n = pq; MCD(e, φ(n)) = 1",
 steps:[
  ["e ha un inverso d modulo φ(n), che si calcola con Euclide all’indietro.","Teorema 6.5 e Bézout (Teorema 3.2)",[["d = 1/e.","Su un orologio gli inversi si trovano con Bézout, non dividendo."],["e ha un inverso perché e è primo.","Quello che conta è MCD(e, φ) = 1: e = 9 funziona quando φ = 20."]]],
  ["Prendi il rappresentante di d tra 1 e φ(n) − 1.","Ogni classe ha una tacca sull’orologio; d ≢ 0 perché ed ≡ 1",[["d può essere 0.","Allora ed ≡ 0, non 1."],["d deve essere uguale a e.","Solo quando e² ≡ 1."]]],
  ["Per il Teorema 9.2, (mᵉ)ᵈ ≡ m per ogni m.","ed ≡ 1 (mod φ(n))",[["(mᵉ)ᵈ ≡ 1.","Restituisce m, non 1."],["Solo per m coprimo con n.","Il Teorema 9.2 copre ogni m."]]],
  ["Se aᵉ ≡ bᵉ, eleva alla d: a ≡ b. Quindi nessuna coppia di tacche finisce nello stesso posto, e n tacche riempiono tutti gli n posti.","Regole dell’orologio; principio dei cassetti",[["Alcune tacche potrebbero restare scoperte.","n tacche senza scontri su n posti: non ne manca nessuno."],["Quindi mᵉ ≡ m.","La marea sposta le tacche; le mescola."]]]],
 kevin:["Sull’orologio da 33, trova d per e = 3.","φ(33) = 20, e 3 · 7 = 21 ≡ 1, quindi d = 7.",[["d = 11, perché 3 · 11 = 33.","L’inverso vive sull’orologio da 20, non su quello da 33."]]],
 dist:"Quando e non ha niente in comune con φ(n), Bézout gli dà un inverso d sull’orologio da φ. Elevare alla d riporta indietro ogni messaggio, quindi elevare alla e non può mai mandare due messaggi nello stesso posto."},

{id:"n9f",chn:9,ref:"Proposizione 9.4",title:"φ(n) tradisce i primi",method:"Somma e prodotto",
 stmt:"Se n = pq e φ(n) sono noti, allora p e q sono le radici di x² − (n − φ(n) + 1)x + n = 0.",given:"n = pq; φ(n) = (p − 1)(q − 1)",
 steps:[
  ["φ(n) = (p − 1)(q − 1) = n − (p + q) + 1.","Sviluppa",[["φ(n) = n − pq + 1.","Sviluppando viene −p − q, non −pq."],["φ(n) = n − 1.","Solo se n è primo."]]],
  ["Quindi p + q = n − φ(n) + 1, e pq = n.","Riordina",[["p − q = n − φ(n) + 1.","È la somma."],["p + q = φ(n) − n.","Controlla i segni: 61 + 53 = 3233 − 3120 + 1."]]],
  ["(x − p)(x − q) = x² − (p + q)x + pq = x² − (n − φ(n) + 1)x + n.","Sviluppa",[["(x − p)(x − q) = x² + (p + q)x + pq.","Il segno in mezzo è meno."],["(x − p)(x − q) = x² − pqx + p + q.","Somma e prodotto sono scambiati."]]]],
 kevin:["n = 391, φ = 352. Trova p e q.","p + q = 40, pq = 391: 17 e 23.",[["p + q = 352.","p + q = n − φ + 1 = 40."]]],
 dist:"φ(n) differisce da n esattamente di p + q − 1, quindi conoscerlo dà la somma dei primi. Con la loro somma e il loro prodotto, i primi sono le due radici di un’equazione di secondo grado."},

{id:"n9d",chn:9,ref:"Proposizione 9.5",title:"Un segreto in comune",method:"Regole degli esponenti, poi l’orologio",
 stmt:"(gᵇ)ᵃ ≡ (gᵃ)ᵇ ≡ g^(ab) (mod p), e Bᵃ mod p lo calcola a partire da B = gᵇ mod p.",given:"B ≡ gᵇ (mod p)",
 steps:[
  ["Come interi, (gᵇ)ᵃ = g^(ab) = (gᵃ)ᵇ.","Regole degli esponenti",[["(gᵇ)ᵃ = g^(a+b).","Una potenza di una potenza moltiplica gli esponenti."],["(gᵇ)ᵃ = gᵇ · gᵃ.","Quello sarebbe g^(a+b)."]]],
  ["B ≡ gᵇ, quindi Bᵃ ≡ (gᵇ)ᵃ (mod p).","Regole dell’orologio per le potenze (Teorema 6.2)",[["Bᵃ ≡ gᵃ.","B sta per gᵇ."],["Bᵃ ≡ B · a.","Potenze, non prodotti."]]],
  ["Quindi il Bᵃ di Ana e l’Aᵇ di Diego sono la stessa tacca, g^(ab) mod p.","Le prime due righe, e lo stesso per A",[["Sono diversi a meno che a = b.","g^(ab) è lo stesso in qualunque ordine."],["Sono uguali solo se p è primo.","L’algebra funziona su ogni orologio; il primo serve per la sicurezza."]]]],
 kevin:["p = 23, g = 5, a = 6, b = 15. Qual è la chiave?","A = 8, B = 19, e 19⁶ ≡ 8¹⁵ ≡ 2 (mod 23).",[["8 · 19 mod 23.","Moltiplicare i numeri gridati dà g^(a+b), non g^(ab)."]]],
 dist:"Elevare alla a e poi alla b è lo stesso che elevare alla b e poi alla a, e le regole dell’orologio permettono a ciascuno di lavorare con il numero gridato dall’altro."},

{id:"n9g",chn:9,ref:"Proposizione 9.6",title:"Un MCD apre due lucchetti",method:"Divisori dai primi",
 stmt:"Se n₁ = pq₁ e n₂ = pq₂ con p, q₁, q₂ tre primi diversi, allora MCD(n₁, n₂) = p.",given:"p, q₁, q₂ primi diversi",
 steps:[
  ["Il MCD divide n₁, quindi è 1, p, q₁ o pq₁.","Divisori dai primi (Corollario 5.6)",[["Il MCD è 1 perché i numeri sono diversi.","Numeri diversi possono avere fattori in comune."],["Il MCD può essere un numero qualsiasi fino a n₁.","Solo divisori di n₁."]]],
  ["p divide sia n₁ sia n₂, quindi p divide il MCD.","Ogni divisore comune divide il MCD",[["p divide solo n₁.","n₂ = pq₂."],["q₁ li divide entrambi.","q₁ divide solo n₁."]]],
  ["q₁ non divide n₂ = pq₂, perché i suoi primi sono solo p e q₂.","Fattorizzazione unica (Teorema 5.5)",[["q₁ divide n₂ perché è primo.","I primi di n₂ sono solo p e q₂."],["q₁ potrebbe dividere q₂.","Primi diversi non si dividono mai tra loro."]]],
  ["Quindi il MCD è un multiplo di p che non è multiplo di q₁: è p.","La lista nella prima riga",[["Quindi il MCD è pq₁.","q₁ non divide n₂."],["Quindi il MCD è 1.","p lo divide."]]]],
 kevin:["MCD(3233, 4331)?","61: 3233 = 61 · 53 e 4331 = 61 · 71.",[["1: sono entrambi prodotti di due primi.","Hanno in comune il primo 61."]]],
 dist:"Un primo in comune divide entrambi i lucchetti, e niente di più grande può farlo: il MCD si può costruire solo con i primi del primo lucchetto, e l’altro suo primo manca nel secondo."},

{id:"n9s",chn:9,ref:"Proposizione 9.7",title:"Controllare un sigillo",method:"RSA al contrario",
 stmt:"Con n, e, d come nel Teorema 9.2 e s = mᵈ mod n, si ha sᵉ ≡ m (mod n).",given:"ed ≡ 1 (mod φ(n)); s ≡ mᵈ",
 steps:[
  ["sᵉ ≡ (mᵈ)ᵉ (mod n).","Regole dell’orologio per le potenze (Teorema 6.2)",[["sᵉ ≡ mᵉ.","s sta per mᵈ."],["sᵉ ≡ m · d · e.","Potenze, non prodotti."]]],
  ["(mᵈ)ᵉ = m^(de) = (mᵉ)ᵈ.","Exponent rules: de = ed",[["(mᵈ)ᵉ = m^(d+e).","Una potenza di una potenza moltiplica gli esponenti."],["(mᵈ)ᵉ ha bisogno di un teorema diverso da quello di (mᵉ)ᵈ.","Sono lo stesso numero."]]],
  ["(mᵉ)ᵈ ≡ m, quindi sᵉ ≡ m.","RSA funziona (Teorema 9.2)",[["(mᵉ)ᵈ ≡ 1.","Restituisce m."],["Solo se MCD(m, n) = 1.","Il Teorema 9.2 copre ogni m."]]]],
 kevin:["Il lucchetto (55, 3) sigilla 8 con s = 2. È autentico?","2³ = 8: il sigillo è valido.",[["Ti serve d per controllare.","Il controllo usa solo la e pubblica."]]],
 dist:"Chiudere e aprire sono entrambe potenze, e le potenze commutano, quindi aprire prima e chiudere dopo riporta comunque il messaggio. Solo il proprietario può aprire, ma chiunque può chiudere."},

{id:"n10a",chn:10,ref:"Lemma 10.1",title:"Due porte fanno una porta",method:"Sviluppa e semplifica",
 stmt:"Per tutti gli interi a, b, c, d: (a² + b²)(c² + d²) = (ac − bd)² + (ad + bc)².",given:"a, b, c, d sono interi",
 steps:[
  ["(ac − bd)² = a²c² − 2abcd + b²d².","Quadrato di una differenza",[["(ac − bd)² = a²c² − b²d².","Manca il termine centrale −2abcd."],["(ac − bd)² = a²c² + b²d².","Il quadrato di una differenza conserva un termine centrale."]]],
  ["(ad + bc)² = a²d² + 2abcd + b²c².","Quadrato di una somma",[["(ad + bc)² = a²d² + b²c².","Manca il termine centrale +2abcd."],["(ad + bc)² = 2abcd.","Quello è solo il termine centrale."]]],
  ["Sommando, i ±2abcd si cancellano: la somma è a²c² + a²d² + b²c² + b²d².","Raccogli i termini simili",[["Sommando, la somma è a²c² + b²d².","Sopravvivono quattro termini, non due."],["I termini centrali raddoppiano e fanno 4abcd.","Hanno segni opposti."]]],
  ["a²c² + a²d² + b²c² + b²d² = (a² + b²)(c² + d²).","Raccogli (proprietà distributiva)",[["È uguale a (a + b)²(c + d)².","Lì ci sono i termini misti 2ab e 2cd."],["È uguale a a² + b² + c² + d².","Il prodotto, non la somma."]]]],
 kevin:["Servono a, b, c, d positivi?","No: è un’identità tra polinomi, vera per tutti gli interi, e il segno di b dà la seconda scomposizione.",[["Sì, i quadrati dei negativi sono diversi.","(−x)² = x²."]]],
 dist:"Moltiplicare due somme di due quadrati mescola i pezzi in modo che i termini misti si cancellino: il prodotto è di nuovo una somma di due quadrati, ed è per questo che i prodotti di porte sono porte."},

{id:"n10w",chn:10,ref:"Teorema 10.2",title:"La danza delle coppie",method:"Metti ogni tacca in coppia con il suo inverso",
 stmt:"Se p è primo, allora (p − 1)! ≡ −1 (mod p).",given:"p è un primo dispari (p = 2: 1! = 1 ≡ −1)",
 steps:[
  ["Ognuno tra 1, 2, …, p − 1 ha esattamente un inverso tra loro.","Chi si può annullare (Teorema 6.5): MCD(x, p) = 1",[["Solo le tacche dispari hanno un inverso.","Ogni tacca non nulla è coprima con il primo p."],["Ogni tacca è l’inverso di sé stessa.","Solo quando x² ≡ 1."]]],
  ["x è l’inverso di sé stesso ⇔ p | (x − 1)(x + 1).","x² ≡ 1 significa p | x² − 1",[["x è l’inverso di sé stesso ⇔ p | x.","Allora x sarebbe 0, non una tacca da 1 a p − 1."],["x è l’inverso di sé stesso ⇔ x = 1.","Funziona anche x = p − 1: (−1)² = 1."]]],
  ["Quindi x = 1 oppure x = p − 1.","Lemma di Euclide (Lemma 5.4)",[["Quindi solo x = 1.","p | x + 1 dà x = p − 1."],["Quindi ci sono quattro x così.","Su un orologio primo ce ne sono solo due (confronta il Corollario 7.7 per 15)."]]],
  ["Le altre tacche si dividono in coppie {x, x′} con xx′ ≡ 1.","Gli inversi sono unici e x′ ≠ x",[["Il prodotto delle altre tacche è 0.","Modulo un primo, nessun prodotto di tacche non nulle fa 0."],["Alcune tacche restano senza compagno.","Ogni tacca ha un inverso, e solo 1 e p − 1 sono inversi di sé stessi."]]],
  ["(p − 1)! ≡ 1 · (p − 1) · 1 ⋯ 1 ≡ −1 (mod p).","Regole dell’orologio (Teorema 6.2)",[["(p − 1)! ≡ 1.","La tacca solitaria p − 1 contribuisce con −1."],["(p − 1)! ≡ 0.","Nessun fattore è un multiplo di p."]]]],
 kevin:["Funziona per p = 9?","No: 8! = 40320 ≡ 0 (mod 9), perché 3 · 6 = 18. Senza un primo, alcune tacche non hanno inverso.",[["Sì, 8! ≡ −1 (mod 9).","8! è un multiplo di 9."]]],
 dist:"Su un orologio primo ogni tacca balla con il suo inverso, e solo 1 e −1 ballano da sole; le coppie danno 1, quindi il prodotto intero è −1."},

{id:"n10s",chn:10,ref:"Corollario 10.3",title:"La radice quadrata di −1",method:"Piega a metà il prodotto di Wilson",
 stmt:"Sia p = 4k + 1 primo. Allora x = (2k)! soddisfa x² ≡ −1 (mod p).",given:"p è primo, p = 4k + 1",
 steps:[
  ["Metti j in coppia con p − j per j = 1, …, 2k.","Queste coprono da 1 a p − 1 esattamente una volta",[["Metti j in coppia con j + 1.","Così non viene un quadrato."],["Metti j in coppia con p + j.","p + j non è una tacca da 1 a p − 1."]]],
  ["p − j ≡ −j (mod p).","Definizione di congruenza",[["p − j ≡ j.","Solo quando p | 2j, che non succede mai."],["p − j ≡ 1/j.","Quello è l’inverso, che si usa in Wilson, non qui."]]],
  ["(p − 1)! ≡ ∏ j(−j) = (−1)^(2k) ((2k)!)² = ((2k)!)².","Regole dell’orologio; 2k segni meno",[["(p − 1)! ≡ −((2k)!)².","2k è pari, quindi i segni si cancellano."],["(p − 1)! ≡ (2k)!.","Ogni j compare due volte: una come j, una come −j."]]],
  ["((2k)!)² ≡ −1 (mod p).","La danza delle coppie (Teorema 10.2)",[["((2k)!)² ≡ 1.","Wilson dà −1."],["((2k)!)² ≡ 0.","Nessun fattore è un multiplo di p."]]]],
 kevin:["Cosa va storto per p = 4k + 3?","Ci sono 2k + 1 coppie, un numero dispari di segni meno: ottieni ((2k + 1)!)² ≡ 1, non −1.",[["Niente, funziona allo stesso modo.","Il numero di segni meno è dispari."]]],
 dist:"Il prodotto di Wilson si piega a metà: ogni j incontra −j e, con un numero pari di segni meno, il prodotto è il quadrato di (2k)!. Wilson dice che vale −1."},

{id:"n10b",chn:10,ref:"Lemma 10.4",title:"La scatola dei piccioni",method:"Più coppie che tacche",
 stmt:"Sia p primo e p ∤ x. Esistono u, v, non entrambi 0, con |u|, |v| < √p e u ≡ xv (mod p).",given:"p primo, p ∤ x; m = ⌊√p⌋",
 steps:[
  ["m < √p < m + 1.","p è primo, quindi non è un quadrato",[["m = √p.","Un primo non è mai un quadrato perfetto."],["m + 1 < √p.","m è la parte intera di √p."]]],
  ["Ci sono (m + 1)² > p coppie (s, t) con 0 ≤ s, t ≤ m.","m + 1 > √p",[["Ci sono m² coppie.","Sia s sia t hanno m + 1 scelte, da 0 a m."],["Ci sono esattamente p coppie.","(m + 1)² è strettamente più grande di p."]]],
  ["Due coppie diverse danno la stessa tacca s − xt (mod p).","Principio dei cassetti: più coppie delle p tacche",[["Ogni coppia dà una tacca diversa.","Ci sono più coppie che tacche."],["Due coppie danno lo stesso s.","A scontrarsi sono le tacche di s − xt, non s."]]],
  ["u = s − s′, v = t − t′ non sono entrambi 0 e |u|, |v| ≤ m.","Differenze di numeri da 0 a m",[["|u| ≤ 2m.","s e s′ stanno entrambi in 0 … m, quindi la differenza è al massimo m."],["u e v sono entrambi diversi da zero.","Basta che lo sia uno dei due; le coppie differiscono da qualche parte."]]],
  ["u − xv ≡ (s − xt) − (s′ − xt′) ≡ 0, quindi u ≡ xv.","Stessa tacca, regole dell’orologio",[["u ≡ v.","La x resta: u ≡ xv."],["u − xv = 0 esattamente.","Solo ≡ 0 (mod p)."]]]],
 kevin:["La dimostrazione ti dice quali sono u e v?","No: il principio dei cassetti dimostra che esistono. La pagina li trova provando v = 1, 2, … uno dopo l’altro.",[["Sì, u = x e v = 1.","Di solito x è molto più grande di √p."]]],
 dist:"Metti più di p coppie nelle p tacche dell’orologio e due devono finire sulla stessa tacca; la loro differenza è una coppia piccola (u, v) con u ≡ xv."},

{id:"n10d",chn:10,ref:"Teorema 10.5",title:"La porta si apre",method:"Una radice quadrata di −1, poi la scatola",
 stmt:"Ogni primo p ≡ 1 (mod 4) è somma di due quadrati.",given:"p è primo, p ≡ 1 (mod 4)",
 steps:[
  ["Esiste x con x² ≡ −1 (mod p), e p ∤ x.","La radice quadrata di −1 (Corollario 10.3)",[["x² ≡ 1 (mod p).","Serve −1, non 1."],["Esiste x con x ≡ −1.","È il quadrato che deve essere −1."]]],
  ["Esistono u, v, non entrambi 0, con |u|, |v| < √p e u ≡ xv.","La scatola dei piccioni (Lemma 10.4)",[["u = v = 0 va bene.","Non devono essere entrambi 0."],["|u|, |v| < p/2.","La scatola dà il molto più piccolo √p."]]],
  ["u² ≡ x²v² ≡ −v², quindi p | u² + v².","Regole dell’orologio (Teorema 6.2)",[["u² ≡ v².","x² è −1, non 1."],["p | u + v.","Sappiamo solo che u² + v² è un multiplo di p."]]],
  ["0 < u² + v² < 2p.","Non entrambi 0; ogni quadrato è sotto p",[["0 ≤ u² + v² ≤ p.","Ogni quadrato è sotto p, quindi la somma è sotto 2p."],["u² + v² < p.","Allora non ci starebbe nessun multiplo di p."]]],
  ["Quindi u² + v² = p.","L’unico multiplo di p strettamente tra 0 e 2p",[["Quindi u² + v² = 2p.","2p non è strettamente sotto 2p."],["Quindi u² + v² = p².","p² è molto sopra 2p."]]]],
 kevin:["Dove usa p ≡ 1 (mod 4) la dimostrazione?","Solo nella prima riga: per p ≡ 3 (mod 4) non c’è nessuna radice quadrata di −1 (Proposizione 8.5).",[["Nella scatola.","La scatola funziona per ogni primo."]]],
 dist:"Una radice quadrata di −1 trasforma u ≡ xv in p | u² + v², e la scatola tiene u e v così piccoli che il multiplo può essere solo p stesso."},

{id:"n10u",chn:10,ref:"Proposizione 10.6",title:"Un solo modo di spezzarlo",method:"Moltiplica i due modi, poi il lemma di Euclide",
 stmt:"Un primo p è somma di due quadrati di interi positivi al più in un modo, a meno dell’ordine dei due quadrati.",given:"p è primo e p = a² + b² = c² + d² con a, b, c, d ≥ 1",
 steps:[
  ["(ac + bd)(ad + bc) = cd(a² + b²) + ab(c² + d²) = p(ab + cd).","Sviluppa e raggruppa, poi usa a² + b² = c² + d² = p",[["(ac + bd)(ad + bc) = p².","Sviluppando viene a²cd + abc² + abd² + b²cd = p(ab + cd), che in generale non è p²."],["(ac + bd)(ad + bc) = (ac − bd)² + (ad + bc)².","Quella somma di quadrati è p² (Lemma 10.1); il prodotto dei due fattori è p(ab + cd)."]]],
  ["Quindi p divide ac + bd oppure p divide ad + bc.","Il lemma di Euclide per i primi (Lemma 5.4)",[["Quindi p divide entrambi i fattori.","Un primo che divide un prodotto divide almeno un fattore, non sempre tutti e due."],["Quindi ac + bd = p.","Troppo presto: per ora sappiamo solo che p divide uno dei due fattori."]]],
  ["p² = (ac + bd)² + (ad − bc)² = (ad + bc)² + (ac − bd)², quindi ac + bd ≤ p e ad + bc ≤ p.","Due porte fanno una porta (Lemma 10.1), con p² = (a² + b²)(c² + d²)",[["ac + bd ≤ p perché a, b, c, d < √p.","Così ottieni solo ac + bd < 2p; il Lemma 10.1 dà la stima più fine."],["ac + bd < p e ad + bc < p.","Un fattore può essere uguale a p: è proprio quello che succede dopo."]]],
  ["Diciamo p | ac + bd (l’altro caso è uguale scambiando c e d). Allora ac + bd = p, quindi (ad − bc)² = 0 e ad = bc.","L’unico multiplo positivo di p che è al più p è p, e allora (ad − bc)² = p² − p²",[["Allora ac + bd = 2p.","La riga prima dice ac + bd ≤ p."],["Allora ac + bd = 0.","a, b, c, d ≥ 1, quindi ac + bd è positivo."]]],
  ["MCD(a, b) = 1, quindi ad = bc dà a | c. Allo stesso modo MCD(c, d) = 1 dà c | a.","Un fattore comune di a e b dividerebbe a² + b² = p pur essendo sotto p; poi il lemma di Euclide (Lemma 4.1)",[["MCD(a, b) = p.","a e b sono sotto √p, quindi p non divide nessuno dei due."],["ad = bc dà a = b.","Coincidono solo i rapporti: a/b = c/d."]]],
  ["Quindi a = c, poi b² = p − a² = d² e b = d: i due modi sono lo stesso.","Interi positivi che si dividono a vicenda sono uguali",[["Quindi a = d e b = c.","Qui a | c e c | a danno a = c. L’ordine scambiato viene dall’altro caso, p | ad + bc."],["Quindi a = c, ma b e d possono essere diversi.","b² = p − a² = p − c² = d²."]]]],
 kevin:["Dove usa la dimostrazione che p è primo?","Nel lemma di Euclide e in MCD(a, b) = 1. Per 65 = 1² + 8² = 4² + 7², i fattori sono 60 e 39, e 65 non divide nessuno dei due.",[["Da nessuna parte: ogni somma di due quadrati si spezza in un solo modo.","65 = 1² + 8² = 4² + 7² si spezza in due modi."],["Solo in MCD(a, b) = 1.","Ne ha bisogno anche la riga 2: il lemma di Euclide per i primi."]]],
 dist:"Moltiplica due modi di spezzare p e p divide una delle due somme incrociate; il Lemma 10.1 tiene quella somma al più p, quindi è proprio p, e questo costringe i due modi a coincidere."},

{id:"n10q",chn:10,ref:"Teorema 10.7",title:"Quali numeri sono porte",method:"Se: incolla porte. Solo se: un primo ≡ 3 (mod 4) se ne va a coppie",
 stmt:"Un intero positivo n è somma di due quadrati se e solo se ogni primo q ≡ 3 (mod 4) compare nella fattorizzazione di n con esponente pari.",given:"n è un intero positivo, fattorizzato in primi (Teorema 5.5)",
 steps:[
  ["Se: scrivi n = s²r, dove r è un prodotto di 2 e di primi ≡ 1 (mod 4).","Ogni primo ≡ 3 (mod 4) ha esponente pari, quindi entra tutto in s²",[["Se: scrivi n = s² + r.","Serve un prodotto, perché il Lemma 10.1 possa incollare i pezzi."],["Se: n stesso è un prodotto di primi ≡ 1 (mod 4).","n può contenere anche 2 e quadrati di primi ≡ 3 (mod 4), come 9."]]],
  ["Ogni fattore primo di r è somma di due quadrati: 2 = 1² + 1², e ogni primo ≡ 1 (mod 4).","La porta si apre (Teorema 10.5)",[["Ogni fattore primo di r è un quadrato perfetto.","Un primo non è mai un quadrato perfetto; 5 = 1² + 2² è somma di due."],["Si spezzano solo i primi ≡ 1 (mod 4); il 2 no.","2 = 1² + 1²."]]],
  ["Quindi r = a² + b² per certi interi a, b.","Due porte fanno una porta (Lemma 10.1), una volta per ogni fattore primo (e 1 = 1² + 0²)",[["Quindi r = a² + b² solo se r è primo.","Il Lemma 10.1 incolla quante porte vuoi: 5 · 13 = 65 = 1² + 8²."],["Quindi r è un quadrato perfetto.","5 non è un quadrato, ma è somma di due."]]],
  ["Allora n = s²(a² + b²) = (sa)² + (sb)².","Proprietà distributiva",[["Allora n = (s + a)² + b².","s² moltiplica entrambi i quadrati."],["Allora n = s² + a² + b².","n = s²r è un prodotto, non una somma."]]],
  ["Solo se: sia n = a² + b² e q ≡ 3 (mod 4) un primo con q | n. Se q ∤ b, allora, con b′ l’inverso di b, (ab′)² ≡ −1 (mod q).","Chi si può annullare (Teorema 6.5), poi moltiplica a² ≡ −b² per b′²",[["Solo se: q divide a o b, perché q è primo.","Il lemma di Euclide parla di prodotti, e a² + b² è una somma."],["Se q ∤ b, allora (ab′)² ≡ 1 (mod q).","a² ≡ −b², quindi il quadrato è −1."]]],
  ["È impossibile, quindi q | b, poi q | a, e q² | a² + b².","La radice quadrata di −1 esiste solo sugli orologi primi ≡ 1 (mod 4) (Corollario 10.3), poi il Lemma 5.4",[["Quindi q | b, e non segue altro.","q | b e q | a² + b² danno q | a², quindi q | a (Lemma 5.4), e q² divide la somma."],["È impossibile, quindi q ∤ a² + b².","La contraddizione esclude q ∤ b, non l’ipotesi q | n."]]],
  ["(a/q)² + (b/q)² = n/q². Ripeti finché q sparisce: q lascia n a coppie, quindi il suo esponente è pari.","Dividi entrambi i lati per q²; ogni giro abbassa di 2 l’esponente di q",[["Quindi q compare in n esattamente due volte.","Può comparire 4, 6, … volte: 81 = 0² + 9²."],["Quindi q non divide mai n.","9 = 0² + 3² è somma di due quadrati e 3 | 9."]]]],
 kevin:["90 = 2 · 3² · 5 è somma di due quadrati?","Sì: l’unico primo ≡ 3 (mod 4) è 3, con esponente 2, e 90 = 3² + 9².",[["No: 3 divide 90 e 3 non è somma di due quadrati.","3 divide 90 con esponente 2, un esponente pari: 90 = 3² + 9²."],["No: 90 è pari.","2 = 1² + 1², e 90 = 3² + 9²."]]],
 dist:"Le porte si moltiplicano, quindi il 2, i primi del Libro e i quadrati costruiscono ogni n ammesso; e un primo ≡ 3 (mod 4) può dividere una somma di due quadrati solo dividendoli entrambi, quindi se ne va a coppie."},

{id:"n10z",chn:10,ref:"Missione secondaria",title:"Il mulino a vento",method:"Una mappa che annulla sé stessa, con una sola terna fissa",
 stmt:"Ogni primo p = 4k + 1 è somma di due quadrati (la dimostrazione in una frase di Zagier).",given:"p = 4k + 1 è primo; S è l’insieme delle terne di interi positivi (x, y, z) con x² + 4yz = p; la mappa del mulino manda S in sé, annulla sé stessa e fissa solo (1, 1, k)",
 steps:[
  ["S è finito e non vuoto.","x² < p e 4yz < p limitano x, y e z; e 1 + 4 · 1 · k = p mette (1, 1, k) in S",[["S è infinito.","x, y, z sono positivi e x² + 4yz = p limita ciascuno di essi."],["S è vuoto.","(1, 1, k) sta in S: 1 + 4k = p."]]],
  ["Il mulino accoppia ogni terna diversa da (1, 1, k) con una terna diversa.","Una mappa che annulla sé stessa manda t in t′ e t′ di nuovo in t, e t′ ≠ t quando t non è fissa",[["Il mulino accoppia ogni terna con sé stessa.","Solo una terna fissa è la compagna di sé stessa, e ce n’è una sola."],["Il mulino accoppia (1, 1, k) con (1, k, 1).","(1, 1, k) è fissa: non ha compagna."]]],
  ["Quindi S ha un numero dispari di elementi.","Coppie più una terna fissa: 2m + 1",[["Quindi S ha un numero pari di elementi.","La terna fissa avanza."],["Quindi S ha esattamente un elemento.","Solo una terna è fissa; le altre vengono a coppie."]]],
  ["Lo scambio (x, y, z) ↦ (x, z, y) manda anche lui S in sé e annulla sé stesso, quindi fissa un numero dispari di terne: almeno una.","Un insieme dispari non si può dividere tutto in coppie",[["Lo scambio non fissa nessuna terna.","Allora S si dividerebbe in coppie, e S è dispari."],["Lo scambio fissa esattamente la terna (1, 1, k).","Solo quando k = 1. Lo scambio fissa le terne con y = z."]]],
  ["Una terna fissata dallo scambio ha y = z, quindi p = x² + 4y² = x² + (2y)².","Fixed by the swap means (x, z, y) = (x, y, z)",[["Una terna fissa ha x = y, quindi p = x² + 4xz.","Lo scambio tiene x e scambia y con z."],["Quindi p = x² + 2y².","4y² = (2y)²."]]]],
 kevin:["Dove usa la dimostrazione che p = 4k + 1 è primo?","Nei fatti dati sul mulino: (1, 1, k) sta in S perché p = 4k + 1, ed è l’unica terna fissa perché una terna fissa ha p = x(x + 4z), che costringe x = 1 quando p è primo.",[["Da nessuna parte: l’argomento funziona per ogni numero.","Per 21 = 4 · 5 + 1 il mulino fissa due terne, (1, 1, 5) e (3, 3, 1), e 21 non è somma di due quadrati."]]],
 dist:"Una mappa che annulla sé stessa con una sola terna fissa mostra che l’insieme è dispari; allora anche il semplice scambio deve avere una terna fissa, e quella terna è la scomposizione."}
];
