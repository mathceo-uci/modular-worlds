/* Modular Worlds · Proof Lab notebook recipes.
   One recipe per theorem of Chapters 0–10 that the flask bench does not already produce, plus the proofs told in Semester side quests (ref "Side quest").
   Each step: [statement, reason, [[wrong statement, Kevin's feedback], ...]].
   English only (i18n:no-es-pairs): editions translate it through i18n catalogs.
   kevin: [question, right answer, [[wrong answer, feedback], ...]]: one inspection question after the last step.
   dist: the Distillate (the proof in plain words). Wrong reasons are drawn from the other steps of the same proof. */
window.MW_NB=[
/* ---------- Chapter 0 ---------- */
{id:"n0h",chn:0,ref:"Teorema 0.1′",title:"La regla del apretón de manos",method:"Demostración directa, por doble conteo",
 stmt:"En una molécula terminada, el número total de manos es par, así que los átomos con un número impar de manos vienen en cantidad par.",
 given:"Una molécula terminada: cada mano de cada átomo sostiene exactamente un enlace",
 steps:[
  ["Cada enlace une exactamente dos manos.","Definición de molécula terminada: un enlace es una mano de un átomo que toma una mano de otro",[["Cada átomo tiene un número par de manos.","No es cierto: H tiene 1 mano y N tiene 3. La demostración también tiene que funcionar con átomos de manos impares."],["Cada enlace une dos átomos del mismo tipo.","Los enlaces del agua unen O con H. Los enlaces pueden unir átomos distintos."]]],
  ["Total de manos = 2 × (número de enlaces).","Cuenta cada mano una vez: cada mano está en exactamente un enlace, y cada enlace tiene dos manos",[["Total de manos = número de enlaces.","Cada enlace usa dos manos, así que esto cuenta solo la mitad."],["Total de manos = 2 × (número de átomos).","Los átomos tienen 1, 2, 3 o 4 manos, no siempre 2."]]],
  ["Así que el número total de manos es par.","Definición de par: 2 por un entero",[["Así que el número de átomos es par.","El agua tiene 3 átomos. La cuenta es de manos, no de átomos."],["Así que cada átomo tiene un número par de manos.","Un total par puede venir de partes impares: 1 + 2 + 1 = 4."]]],
  ["Total = (manos de los átomos de manos pares) + (manos de los átomos de manos impares). La primera parte es par, así que la segunda también.","Par + par = par y par + impar = impar (Teorema 0.1): si la segunda parte fuera impar, el total sería impar",[["La segunda parte es impar.","Entonces el total sería par + impar = impar, pero la línea anterior dice que es par."],["Ambas partes son impares.","La primera parte es una suma de números pares, así que es par (Teorema 0.1)."]]],
  ["Una suma de números impares es par solo cuando hay una cantidad par de ellos. Así que los átomos de manos impares vienen en cantidad par.","Agrupa los términos impares de dos en dos: cada pareja es impar + impar = par, y un término impar sobrante haría impar la suma (Teorema 0.1)",[["Así que hay exactamente dos átomos de manos impares.","El amoníaco tiene cuatro: N y tres H. Una cantidad par, no exactamente dos."],["Así que no hay átomos de manos impares.","El agua tiene dos átomos de H con una mano cada uno."]]]],
 kevin:["Un nitrógeno y un hidrógeno tienen 3 + 1 = 4 manos, un total par. ¿Dice el teorema que esta molécula se puede terminar?","No. Un total par es necesario pero no suficiente: el teorema solo descarta los totales impares.",[["Sí: el total es par, así que se puede terminar.","Esa es la recíproca. El teorema dice terminada ⇒ par, no par ⇒ terminada. N–H deja a N con dos manos libres y nada que tomar."]]],
 dist:"Cada enlace usa exactamente dos manos, así que las manos siempre vienen en parejas. Los átomos con un número par de manos aportan una cantidad par, así que los átomos de manos impares también tienen que sumar una cantidad par, y eso solo pasa cuando hay una cantidad par de ellos."},

{id:"n0s",chn:0,ref:"Teorema 0.2",title:"Cuadrados pares",method:"Demostración por contradicción",
 stmt:"Si n² es par, entonces n es par.",given:"n es un entero y n² es par",
 steps:[
  ["Supongamos que n² es par y n es impar.","Demostración por contradicción: supón que la conclusión es falsa",[["Supongamos que n² es par y n es par.","Esa es la conclusión misma. Suponerla no demuestra nada."],["Supongamos que n² es impar y n es impar.","El dato es que n² es par. Conserva el dato y niega solo la conclusión."]]],
  ["Entonces n² = n × n es impar.","Impar × impar = impar (Teorema 0.1)",[["Entonces n² = n × n es par.","Impar × impar es impar: (2k + 1)(2k + 1) = 2(2k² + 2k) + 1."],["Entonces n² = 2n es par.","n² significa n × n, no 2 × n."]]],
  ["Así que n² es par e impar a la vez, lo cual es imposible.","Todo entero deja exactamente un residuo, 0 o 1, al dividirlo entre 2 (algoritmo de la división)",[["Así que n es par e impar a la vez.","El choque es sobre n², que es par por dato y que acabamos de ver que es impar."],["Así que n² no es un entero.","n² es un entero. El choque es que sería par e impar a la vez."]]],
  ["Así que n es par.","La suposición de que n es impar llevó a una contradicción",[["Así que n² es impar.","n² es par: eso era un dato. Lo que tiene que caer es la suposición “n es impar”."],["Así que n = 2.","La demostración muestra que n es par, no qué número par es."]]]],
 kevin:["¿En qué resultado anterior se apoyó la demostración?","Impar × impar = impar, del Capítulo 0 (la receta Impar × impar de este laboratorio).",[["Par × cualquiera = par.","Esa regla trata de un factor par. Aquí ambos factores son el impar n."],["En ninguno: la demostración solo usa definiciones.","La segunda línea necesita impar × impar = impar."]]],
 dist:"Si n fuera impar, entonces n por n también sería impar. Pero n² es par, y ningún número es ambas cosas. Así que n tiene que ser par."},

{id:"n0d",chn:0,ref:"Teorema 0.3",title:"La diagonal",method:"Demostración por contradicción",
 stmt:"No existen números enteros p, q con (p/q)² = 2: √2 no es una fracción.",given:"La afirmación por refutar: √2 = p/q",
 steps:[
  ["Supongamos que √2 = p/q con p, q números enteros, en su mínima expresión (p y q no son ambos pares).","Demostración por contradicción; toda fracción se puede reducir a su mínima expresión",[["Supongamos que √2 = p/q con p, q números enteros.","Sin “mínima expresión”, que p y q salgan ambos pares no es ninguna contradicción: en 4/2 ambos son pares (mira el expediente de Kevin)."],["Supongamos que √2 es un número entero.","Eso solo descarta los números enteros. La afirmación es sobre toda fracción p/q."]]],
  ["Entonces p² = 2q².","Eleva al cuadrado ambos lados de √2 = p/q y multiplica por q²",[["Entonces p = 2q.","Elevar al cuadrado da p²/q² = 2, así que p² = 2q², no p = 2q."],["Entonces p² = q² + 2.","p²/q² = 2 significa p² = 2q²: se multiplica, no se suma."]]],
  ["Así que p² es par, y entonces p es par: p = 2m para algún entero m.","p² es 2 por un entero; luego el Teorema 0.2 (cuadrados pares)",[["Así que p es par, por el Teorema 0.1.","El Teorema 0.1 va de n a n². Regresar de p² a p es el Teorema 0.2."],["Así que p = 2.","p par significa p = 2m para algún entero m, no p = 2."]]],
  ["Entonces 4m² = 2q², así que q² = 2m², y q también es par.","Sustituye p = 2m, divide entre 2 y luego usa otra vez el Teorema 0.2",[["Entonces q² = 4m², así que q = 2m.","2q² = 4m² da q² = 2m², no 4m²."],["Entonces q es impar, porque p es par.","Nada dice que p y q tengan paridad opuesta. Calcula: q² = 2m²."]]],
  ["Tanto p como q son pares, lo que contradice la mínima expresión. Así que √2 no es una fracción.","La suposición llevó a una contradicción",[["Ambos son pares, así que divide entre 2 y empieza otra vez.","Eso seguiría para siempre, que es la idea, pero la demostración limpia termina aquí: la mínima expresión ya prohíbe que ambos sean pares."],["Así que √2 = 2m/q.","Eso es solo la suposición otra vez. Lo importante es la contradicción."]]]],
 kevin:["¿Dónde exactamente usó la demostración la “mínima expresión”?","En la última línea: “ambos pares” es una contradicción solo porque supusimos la mínima expresión.",[["En la segunda línea, para elevar al cuadrado ambos lados.","Elevar al cuadrado funciona con cualquier fracción. La mínima expresión importa al final."]]],
 dist:"Si √2 fuera una fracción en su mínima expresión, elevar al cuadrado obligaría a que el numerador fuera par, y luego el denominador también. Una fracción en su mínima expresión no puede tener ambos pares, así que √2 no es una fracción."},

{id:"n0o",chn:0,ref:"Teorema 0.6",title:"Las puertas abiertas",method:"Demostración directa, por emparejamiento",
 stmt:"Un entero positivo tiene un número impar de divisores si y solo si es un cuadrado perfecto.",given:"n es un entero positivo; contamos sus divisores positivos",
 steps:[
  ["Para cada divisor d de n, n/d también es divisor de n.","n = d · (n/d), así que n/d es un número entero que divide a n",[["Para cada divisor d de n, d + 1 también es divisor.","3 divide a 6, pero 4 no."],["Para cada divisor d de n, n − d también es divisor.","2 divide a 10, pero 8 no."]]],
  ["Empareja d con n/d. El emparejamiento es mutuo: la pareja de n/d es otra vez d.","n/(n/d) = d",[["Empareja d con 2d.","2d no tiene por qué dividir a n: 3 divide a 9, pero 6 no."],["Empareja cada divisor con el siguiente divisor más grande.","Entonces la pareja de la pareja ya no es d, y el divisor más grande se queda sin pareja."]]],
  ["Un divisor es su propia pareja exactamente cuando d = n/d, es decir, cuando d² = n.","Multiplica ambos lados de d = n/d por d",[["Ningún divisor es nunca su propia pareja.","Para n = 9, el divisor 3 tiene pareja 9/3 = 3."],["El divisor 1 es su propia pareja.","1 se empareja con n, que es distinto de 1 salvo que n = 1."]]],
  ["Si n no es un cuadrado perfecto, cada divisor tiene una pareja distinta, así que los divisores vienen en parejas y su cantidad es par.","Ningún divisor cumple d² = n",[["Si n no es un cuadrado, la cantidad de divisores es impar.","Cada divisor tiene una pareja distinta, así que vienen de dos en dos: par."],["Si n no es un cuadrado, tiene exactamente 2 divisores.","12 no es un cuadrado y tiene 6 divisores. Par, pero no 2."]]],
  ["Si n = s², entonces s es su propia pareja y todos los demás divisores se emparejan, así que la cantidad de divisores es impar.","d = s es la única solución positiva de d² = n",[["Si n = s², entonces s y −s son ambos su propia pareja.","Solo contamos divisores positivos, y −s no es uno de ellos."],["Si n = s², cada divisor es su propia pareja.","Solo s lo es. 16 tiene 1 y 16, 2 y 8, y 4 solo."]]]],
 kevin:["¿Por qué solo un divisor puede ser su propia pareja?","d² = n tiene exactamente una solución positiva, d = √n.",[["Porque los cuadrados tienen exactamente tres divisores.","16 tiene 1, 2, 4, 8 y 16: cinco divisores. La cantidad no es fija."]]],
 dist:"Los divisores vienen en parejas, d y n entre d. El único divisor que puede ser su propia pareja es la raíz cuadrada, así que la cantidad es impar exactamente cuando n es un cuadrado perfecto."},

{id:"n0t",chn:0,ref:"Teorema 0.7",title:"Cuadrados en tríos",method:"Demostración por casos",
 stmt:"El cuadrado de cualquier entero deja 0 o 1 al empacarlo en tríos, nunca 2. En particular, si 3 | n², entonces 3 | n.",given:"n es un entero",
 steps:[
  ["n = 3k, n = 3k + 1 o n = 3k + 2 para algún entero k.","Algoritmo de la división con b = 3: el residuo es 0, 1 o 2",[["n = 3k o n = 3k + 1.","Eso deja fuera 2, 5, 8, …: el residuo 2 también es posible."],["n = 3k + 1 o n = 3k − 1.","Eso deja fuera los múltiplos de 3."]]],
  ["Si n = 3k, entonces n² = 9k² = 3(3k²): sobra 0.","Álgebra; 3k² es un entero",[["Si n = 3k, entonces n² = 3k²: sobra 0.","(3k)² = 9k², no 3k². Lo que sobra coincide de casualidad, pero el álgebra está mal."],["Si n = 3k, entonces n² deja 1.","9k² es 3 por 3k²: no sobra nada."]]],
  ["Si n = 3k + 1, entonces n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1: sobra 1.","Desarrolla (3k + 1)²",[["Si n = 3k + 1, entonces n² = 9k² + 1.","(3k + 1)² también tiene el término de en medio 6k."],["Si n = 3k + 1, entonces n² deja 2.","9k² + 6k es múltiplo de 3, así que lo que sobra es el 1."]]],
  ["Si n = 3k + 2, entonces n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1: sobra 1.","Desarrolla (3k + 2)², y 4 = 3 + 1",[["Si n = 3k + 2, entonces n² deja 4.","4 es más que 3: cabe un trío más, y sobra 1."],["Si n = 3k + 2, entonces n² deja 2.","Desarrolla: 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1."]]],
  ["Así que todo cuadrado deja 0 o 1, nunca 2. Y si 3 | n², solo es posible el caso n = 3k, así que 3 | n.","Los tres casos cubren todos los enteros",[["Así que si 3 | n, entonces 3 | n².","Es cierto, pero esa es la dirección fácil. La afirmación es que 3 | n² obliga a que 3 | n."],["Así que todo cuadrado es múltiplo de 3.","4 = 2² deja resto 1."]]]],
 kevin:["¿Por qué basta con revisar tres casos?","Todo entero deja exactamente uno de los residuos 0, 1, 2 al dividirlo entre 3.",[["Porque revisamos n = 1, 2, 3 y funcionó.","Tres ejemplos no demuestran nada. Los casos 3k, 3k + 1 y 3k + 2 cubren cada uno una infinidad de números."]]],
 dist:"Todo número es tríos completos más 0, 1 o 2 de más. Eleva al cuadrado cada tipo: los tríos completos siguen completos, y uno o dos de más dejan exactamente uno de más. Así que ningún cuadrado deja dos, y un cuadrado que es múltiplo de 3 viene de un múltiplo de 3."},

/* ---------- Chapter 1 ---------- */
{id:"n1d",chn:1,ref:"Teorema 1.1",title:"El algoritmo de la división",method:"Buen orden y luego unicidad",
 stmt:"Para todo entero a y todo entero b > 0, existen enteros únicos q y r con a = qb + r y 0 ≤ r < b.",given:"a es un entero y b > 0 es un entero",
 steps:[
  ["Sea S el conjunto de los números a − kb (k entero) que son ≥ 0. S no es vacío.","Toma k = −|a|: entonces a − kb = a + |a|b ≥ a + |a| ≥ 0, porque b ≥ 1",[["S no es vacío porque a ≥ 0.","a puede ser negativo, como −7. Necesitamos una elección de k que funcione para todo a."],["S no es vacío porque contiene a b.","b está en S solo si b = a − kb para algún k, y eso no tiene por qué pasar."]]],
  ["S tiene un elemento mínimo r = a − qb, y r ≥ 0.","Principio del buen orden: todo conjunto no vacío de enteros no negativos tiene un elemento mínimo",[["S tiene un elemento máximo.","S no tiene elemento máximo: haz k cada vez más negativo. El buen orden da uno mínimo."],["r = 0, porque 0 es el entero no negativo más pequeño.","0 no tiene por qué estar en S: para a = 7, b = 3, S = {1, 4, 7, …}."]]],
  ["Si r ≥ b, entonces r − b = a − (q + 1)b está en S y es menor que r. Así que r < b.","Eso contradiría que elegimos r como el elemento mínimo de S",[["Si r ≥ b, entonces r + b está en S y es mayor.","Los elementos mayores no son problema. Uno menor sí lo sería."],["r < b because r is a remainder.","Eso es lo que estamos demostrando. Afirmarlo es circular."]]],
  ["Así que a = qb + r con 0 ≤ r < b. Esto demuestra la existencia.","Despeja r = a − qb",[["Así que a = qb + r con 0 < r < b.","r puede ser 0: para a = 6 y b = 3, r = 0."],["Así que a = qb + r con 0 ≤ r ≤ b.","La línea anterior mostró r < b, estrictamente."]]],
  ["Si además a = q′b + r′ con 0 ≤ r′ < b, entonces r − r′ = (q′ − q)b, así que b | r − r′, y |r − r′| < b.","Resta las dos ecuaciones; ambos residuos están entre 0, …, b − 1",[["Si además a = q′b + r′, entonces r = r′ porque ambos son residuos.","Esa es la afirmación. Muéstrala: resta las dos ecuaciones."],["Entonces r − r′ = b.","|r − r′| es menor que b, así que no puede ser b."]]],
  ["El único múltiplo de b estrictamente entre −b y b es 0. Así que r = r′, luego qb = q′b, así que q = q′. Esto demuestra la unicidad.","b ≠ 0, así que b se puede cancelar",[["Así que r = r′, pero q y q′ pueden ser distintos.","qb + r = q′b + r da qb = q′b, y b ≠ 0, así que q = q′."],["Así que r − r′ = 1.","1 no es múltiplo de b salvo que b = 1, y en ese caso r = r′ = 0 de todos modos."]]]],
 kevin:["Where does the proof use b > 0?","Para que S no sea vacío, para que r − b sea menor que r y para cancelar b al final.",[["En ningún lado: también funciona para b = 0.","Con b = 0 no hay ningún r con 0 ≤ r < 0. El teorema necesita b > 0."]]],
 dist:"Quítale a a cajas de tamaño b hasta que lo que queda sea lo más pequeño posible sin volverse negativo. Si fuera b o más, cabría una caja más. Dos sobrantes distintos diferirían en menos de una caja y, a la vez, en un número entero de cajas, así que son iguales."},

{id:"n1b",chn:1,ref:"Teorema 1.2",title:"Lo que contiene el Libro",method:"Dos direcciones",
 stmt:"Un número W está en el Libro del Agua si y solo si W = 4m + 1 para algún entero m ≥ 2.",given:"El agua pesa 2h + 5: dos hidrógenos de peso par h ≥ 2 y un oxígeno de peso 5",
 steps:[
  ["Si W está en el Libro, entonces W = 2h + 5 con h = 2k para algún entero k ≥ 1.","El agua es H₂O, y los pesos del hidrógeno son pares y al menos 2",[["W = h + 5 con h par.","El agua tiene dos hidrógenos: 2h + 5."],["W = 2h + 5 con h = 2k + 1.","Los pesos del hidrógeno son pares."]]],
  ["Entonces W = 4k + 5 = 4(k + 1) + 1, con m = k + 1 ≥ 2.","Álgebra: 4k + 5 = 4k + 4 + 1",[["Entonces W = 4k + 5: cuatro por algo más 5, no más 1.","4k + 5 = 4(k + 1) + 1: mete un 4 en las cajas."],["Entonces W = 4(k + 1) + 1 con m = k + 1 ≥ 1.","k ≥ 1 da m ≥ 2, la cota más precisa que dice el teorema."]]],
  ["Recíprocamente, sea W = 4m + 1 con m ≥ 2, y toma h = 2(m − 1).","Despeja h de 2h + 5 = 4m + 1",[["Recíprocamente, toma h = 2m.","Entonces 2h + 5 = 4m + 5, no 4m + 1."],["Recíprocamente, todo W impar está en el Libro.","7 = 4 · 1 + 3 es impar, y 2h + 5 = 7 da h = 1, que no es par."]]],
  ["h = 2(m − 1) es par, h ≥ 2 porque m ≥ 2, y 2h + 5 = 4m − 4 + 5 = 4m + 1 = W. Así que W está en el Libro.","Comprueba la receta",[["h es par, así que terminamos.","También hay que comprobar que h ≥ 2 y que de verdad da W."],["h = 2(m − 1) ≥ 0, y eso basta.","h = 0 sería un hidrógeno sin peso. m ≥ 2 da h ≥ 2."]]]],
 kevin:["¿Por qué el Libro empieza en 9 y no en 5?","Porque h ≥ 2: el agua más ligera pesa 2 · 2 + 5 = 9, así que m ≥ 2.",[["Porque 5 es primo.","Que sea primo no tiene nada que ver: h = 0 no está permitido."]]],
 dist:"Dos hidrógenos de peso par suman un múltiplo de 4, y el oxígeno suma 5, que es 4 más 1. De regreso, cualquier número que sea uno más que un múltiplo de 4, de 9 en adelante, se separa en un oxígeno y dos hidrógenos pares iguales."},

{id:"n1v",chn:1,ref:"Teorema 1.3",title:"Carta de la Bóveda V1",method:"Demostración directa",
 stmt:"El producto de dos pesos del Libro es un peso del Libro.",given:"Dos pesos del Libro del Agua",
 steps:[
  ["Sean los pesos 4m + 1 y 4n + 1 con m, n ≥ 2.","Teorema 1.2",[["Sean ambos pesos 4m + 1.","La misma letra dos veces solo cubre un peso por sí mismo, como 9 × 9."],["Sean los pesos 4m y 4n.","Los pesos del Libro son uno más que un múltiplo de 4."]]],
  ["(4m + 1)(4n + 1) = 16mn + 4m + 4n + 1 = 4(4mn + m + n) + 1.","Desarrolla el producto (ley distributiva)",[["(4m + 1)(4n + 1) = 16mn + 1.","Faltan los términos cruzados 4m y 4n."],["(4m + 1)(4n + 1) = 4mn + 1.","Desarrolla todo: 16mn + 4m + 4n + 1."]]],
  ["4mn + m + n ≥ 16 + 2 + 2 ≥ 2.","m, n ≥ 2",[["4mn + m + n es un entero, y eso basta.","El Teorema 1.2 también necesita que sea al menos 2."],["4mn + m + n ≥ 2 porque es positivo.","Positivo solo significa ≥ 1. Usa m, n ≥ 2."]]],
  ["Así que el producto está en el Libro.","Teorema 1.2 con 4mn + m + n en lugar de m",[["Así que el producto es múltiplo de 4.","Es uno más que un múltiplo de 4."],["Así que el producto es un primo del Libro.","9 × 13 = 117 está en el Libro, pero es producto de dos pesos del Libro."]]]],
 kevin:["Esto se parece a Impar × impar del Capítulo 0. ¿Qué cambió?","Cajas de 4 en vez de parejas, y comprobar que el resultado sea al menos 9.",[["Nada: un producto de impares es impar, así que está en el Libro.","Ser impar no basta: 3 es impar pero no está en el Libro. El Libro necesita que sobre 1 en cajas de 4."]]],
 dist:"Cada peso es una pila de cuatros más uno. Al multiplicar, cada parte que toca un cuatro sigue hecha de cuatros, y solo se encuentran los dos unos, que dan uno. Así que el producto es una pila de cuatros más uno, y es lo bastante grande para estar en el Libro."},

/* ---------- Chapter 2 ---------- */
{id:"n2c",chn:2,ref:"Teorema 2.1",title:"Múltiplos comunes",method:"Algoritmo de la división y minimalidad",
 stmt:"Todo múltiplo común de a y b es múltiplo de mcm(a, b).",given:"a, b son enteros positivos; L = mcm(a, b) es su mínimo común múltiplo positivo",
 steps:[
  ["Sea M cualquier múltiplo común de a y b.","Planteamiento",[["Sea M = L.","Entonces no hay nada que demostrar. M tiene que ser cualquier múltiplo común."],["Sea M = ab.","ab es un múltiplo común. La afirmación es sobre todos."]]],
  ["Divide: M = qL + r con 0 ≤ r < L.","Algoritmo de la división (Teorema 1.1)",[["Divide: L = qM + r.","Queremos meter copias de L en M, así que divide M entre L."],["M = qL, porque L divide a todo múltiplo común.","Esa es la afirmación misma: circular."]]],
  ["a y b dividen a M y a qL, así que ambos dividen a r = M − qL.","Un divisor común de dos números divide a su diferencia (las cajas se suman)",[["a y b dividen a r porque r < L.","Ser pequeño no dice nada sobre la divisibilidad."],["Solo a divide a r.","El mismo argumento funciona para b."]]],
  ["Así que r es múltiplo común de a y b con 0 ≤ r < L. Si r > 0, sería un múltiplo común positivo menor que L.","L es el mínimo común múltiplo positivo (definición de mcm)",[["Así que r = L.","r < L, strictly."],["Así que r es negativo.","El algoritmo de la división da r ≥ 0."]]],
  ["Así que r = 0, y M = qL: L divide a M.","Definición de divide",[["Así que M = L.","M = qL, y q puede ser cualquier cosa: M = 3L está bien."],["Así que L divide a r pero quizá no a M.","Con r = 0, M = qL es múltiplo de L."]]]],
 kevin:["¿Por qué usar L y no otro múltiplo común?","Porque L es el menor positivo: eso es lo que hace imposible un sobrante positivo más pequeño.",[["Porque L = ab.","mcm(4, 6) = 12, no 24."]]],
 dist:"Mete en M tantas copias del mínimo común múltiplo como puedas. Lo que sobra vuelve a ser un múltiplo común, pero más pequeño que el mínimo, así que tiene que ser nada."},

{id:"n2m",chn:2,ref:"Teorema 2.2",title:"Una vez que coinciden, siempre coinciden",method:"Demostración directa",
 stmt:"Si x está en dos Libros de pasos d y e, entonces los pesos compartidos de x en adelante son exactamente x, x + L, x + 2L, …, donde L = mcm(d, e).",given:"x está en el Libro de paso d y en el Libro de paso e",
 steps:[
  ["Sea y ≥ x. Entonces y está en el Libro-d exactamente cuando d | y − x.","x está en el Libro-d e y viene después, así que de x en adelante el Libro-d es x, x + d, x + 2d, …",[["y está en el Libro-d exactamente cuando d | y.","El Libro no empieza en 0. Mide desde x, un peso que ya está en él."],["y está en el Libro-d exactamente cuando y − x = d.","y − x puede ser cualquier múltiplo de d: d, 2d, 3d, …"]]],
  ["Del mismo modo, y está en el Libro-e exactamente cuando e | y − x.","La misma razón, para el Libro-e",[["y está en el Libro-e exactamente cuando d | y − x.","El Libro-e avanza en pasos de e."],["y está en el Libro-e exactamente cuando e | y.","Mide desde x, como antes."]]],
  ["Así que y está en ambos Libros exactamente cuando y − x es múltiplo común de d y e.","Definición de múltiplo común",[["…exactamente cuando y − x = de.","de es un múltiplo común; hay otros, y más pequeños."],["…exactamente cuando y − x = d + e.","Múltiplos comunes, no sumas."]]],
  ["Eso pasa exactamente cuando L | y − x, es decir, cuando y es x, x + L, x + 2L, …","Teorema 2.1 para una dirección; d | L y e | L para la otra",[["…exactamente cuando y − x = L.","Todo múltiplo de L funciona: 2L, 3L, …"],["…exactamente cuando de | y − x.","Para d = 4 y e = 6, basta con 12 | y − x. No hace falta 24."]]]],
 kevin:["La última línea es un “exactamente cuando”. ¿Qué dirección da el Teorema 2.1, y de dónde sale la otra?","Teorema 2.1: un múltiplo común es múltiplo de L. La otra: un múltiplo de L es múltiplo de d y de e, porque d | L y e | L.",[["El Teorema 2.1 da ambas direcciones.","Solo dice que todo múltiplo común es múltiplo de L. La recíproca es Cajas de cajas."]]],
 dist:"Desde un peso compartido, cada Libro avanza con sus propios pasos, así que un peso posterior es compartido exactamente cuando la distancia es un número entero de pasos de ambos Libros. Esas distancias son exactamente los múltiplos del mínimo común múltiplo."},

{id:"n2n",chn:2,ref:"Teorema 2.3",title:"Una prueba para el nunca",method:"Demostración directa y luego contrapositiva",
 stmt:"Si los Libros con inicios s, t y pasos d, e comparten un peso, entonces mcd(d, e) divide a s − t.",given:"Los Libros s, s + d, s + 2d, … y t, t + e, t + 2e, … comparten un peso",
 steps:[
  ["s + id = t + je para algunos enteros i, j.","Cada peso del primer Libro es s + id, cada peso del segundo es t + je",[["s + id = t + id.","Libros distintos pueden dar cantidades distintas de pasos: usa dos letras."],["s = t.","Compartir un peso no significa compartir el inicio."]]],
  ["Así que s − t = je − id.","Reordena",[["Así que s − t = (j − i)(e − d).","Reordena con cuidado: s − t = je − id."],["Así que s − t = id − je.","Revisa el signo: s − t = je − id."]]],
  ["Sea g = mcd(d, e). Entonces g | d y g | e.","Definición de mcd",[["Entonces g | s y g | t.","g se construye con los pasos d y e, no con los inicios."],["Entonces g = de.","mcd(4, 6) = 2, no 24."]]],
  ["Así que g divide a je − id = s − t.","Mezclar cajas (Teorema 0.5)",[["Así que g = s − t.","g divide a s − t; no tiene por qué ser igual. Dividir no es ser igual."],["Así que s − t divide a g.","Al revés: g divide a s − t."]]],
  ["Contrapositiva: si mcd(d, e) no divide a s − t, los Libros nunca coinciden.","“P implica Q” equivale a “no Q implica no P”",[["Recíproca: si mcd(d, e) divide a s − t, los Libros coinciden.","Esa es la recíproca. Es cierta (Teorema 7.3), pero esta demostración no la muestra."],["Si mcd(d, e) divide a s − t, los Libros nunca coinciden.","Al revés. La prueba detecta el “nunca” cuando g no divide."]]]],
 kevin:["¿Por qué los Libros 4n + 1 y 4n + 3 nunca coinciden?","mcd(4, 4) = 4 no divide a 1 − 3 = −2.",[["Porque 1 y 3 son ambos impares.","Inicios impares sí pueden coincidir: 4n + 1 y 6n + 3 comparten el 9."]]],
 dist:"Si dos Libros comparten un peso, la diferencia de sus inicios está hecha de pasos de los dos Libros. Cualquier cosa que divida a ambos pasos divide esa diferencia. Así que si el mcd de los pasos no divide la diferencia de los inicios, los Libros nunca pueden coincidir."},

/* ---------- Chapter 3 ---------- */
{id:"n3f",chn:3,ref:"Lema 3.1",title:"El lema de la forja, ambas mitades",method:"Mismos divisores, mismo divisor máximo",
 stmt:"Si a = qb + r, entonces mcd(a, b) = mcd(b, r).",given:"a, b, q, r son enteros con a = qb + r",
 steps:[
  ["Sea d cualquier divisor común de a y b.","Planteamiento: compara los divisores comunes de los dos pares",[["Sea d = mcd(a, b).","Empieza con cualquier divisor común; después los máximos coincidirán."],["Sea d cualquier divisor de a.","d también debe dividir a b."]]],
  ["Entonces d divide a a − qb = r.","Mezclar cajas: d | a y d | b dan d | a · 1 + b · (−q)",[["Entonces d divide a a + b = r.","r = a − qb."],["Entonces r divide a d.","Al revés: d divide a r."]]],
  ["Recíprocamente, sea d cualquier divisor común de b y r. Entonces d divide a qb + r = a.","Mezclar cajas otra vez (la receta El lema de la forja, en la mesa)",[["Recíprocamente, todo divisor de r divide a a.","d también tiene que dividir a b: 3 divide a r = 3, pero no a a = 7 = 2 · 2 + 3."],["Recíprocamente, d divide a a porque d ≤ a.","El tamaño no dice nada sobre la divisibilidad."]]],
  ["Así que los pares (a, b) y (b, r) tienen exactamente los mismos divisores comunes.","Las dos líneas anteriores",[["Así que a = r.","Mismos divisores, no mismos números."],["Así que mcd(a, b) divide a mcd(b, r), pero quizá no al revés.","Se mostraron ambas direcciones."]]],
  ["Los mismos divisores comunes tienen el mismo máximo: mcd(a, b) = mcd(b, r).","Definición de mcd",[["Así que mcd(a, b) = r.","mcd(b, r) no tiene por qué ser r."],["Así que mcd(a, b) = mcd(a, r).","No es lo que mostramos, y es falso: 10 = 2 · 3 + 4, mcd(10, 3) = 1, pero mcd(10, 4) = 2."]]]],
 kevin:["¿La demostración necesita 0 ≤ r < b?","No. Funciona para cualesquiera enteros con a = qb + r. Euclides usa el residuo pequeño solo para que los números se achiquen.",[["Sí; si no, r no es un residuo.","Los pasos de divisibilidad nunca usan el tamaño de r."]]],
 dist:"Todo lo que divide a a y a b también divide lo que queda después de quitarle a a copias de b, y todo lo que divide a b y al sobrante vuelve a dividir a a. Así que ambos pares tienen los mismos divisores comunes, y por lo tanto el mismo máximo."},

{id:"n3b",chn:3,ref:"Teorema 3.2",title:"La identidad de Bézout",method:"Buen orden",
 stmt:"Para enteros a, b no ambos 0, mcd(a, b) es el número positivo más pequeño de la forma ax + by. En particular, ax + by = mcd(a, b) para algunos enteros x, y.",given:"a, b son enteros, no ambos 0",
 steps:[
  ["Sea S el conjunto de los números positivos de la forma ax + by. S no es vacío.","a · a + b · b = a² + b² > 0, porque a, b no son ambos 0",[["S no es vacío porque contiene a mcd(a, b).","Eso es lo que estamos demostrando: circular."],["S no es vacío porque contiene al 1.","1 = ax + by solo cuando mcd(a, b) = 1."]]],
  ["Sea s = ax₀ + by₀ el elemento mínimo de S.","Principio del buen orden",[["Sea s el elemento máximo de S.","S no tiene un elemento mayor: multiplica x e y por 10."],["Sea s = a + b.","a + b está en S si es positivo, pero no tiene por qué ser el mínimo."]]],
  ["Divide: a = qs + r con 0 ≤ r < s. Entonces r = a − q(ax₀ + by₀) = a(1 − qx₀) + b(−qy₀).","Algoritmo de la división, luego sustituye s = ax₀ + by₀",[["Divide: s = qa + r.","Queremos probar si s divide a a, así que divide a entre s."],["r = a − qs, que no es de la forma ax + by.","Sustituye s = ax₀ + by₀: r = a(1 − qx₀) + b(−qy₀) sí es de esa forma."]]],
  ["r tiene la forma ax + by y r < s, así que r no es positivo: r = 0, y s | a. Del mismo modo, s | b.","s es el número positivo más pequeño de esa forma",[["r < s, so r is negative.","El algoritmo de la división da r ≥ 0."],["Así que s = a.","s divide a a; no tiene por qué ser igual a a."]]],
  ["s es divisor común de a y b, así que s ≤ mcd(a, b).","mcd(a, b) es el máximo común divisor",[["s es divisor común, así que s = mcd(a, b).","Un divisor común no tiene por qué ser el máximo. La siguiente línea termina el trabajo."],["Así que s ≥ mcd(a, b).","Ser divisor común da la otra desigualdad."]]],
  ["mcd(a, b) divide a a y a b, así que divide a ax₀ + by₀ = s, así que mcd(a, b) ≤ s. Por lo tanto s = mcd(a, b).","Mezclar cajas; un múltiplo positivo de g es al menos g",[["mcd(a, b) ≤ s porque el mcd es el más pequeño.","El mcd es el máximo común divisor. Usa Mezclar cajas: divide a s."],["Así que mcd(a, b) = 1.","Solo cuando a y b son coprimos."]]]],
 kevin:["¿Dónde se usó “a y b no ambos 0”?","En la primera línea, para saber que S no es vacío.",[["En el paso de la división, para dividir entre s.","s > 0 porque está en S. La hipótesis se necesitó antes, para que S no fuera vacío."]]],
 dist:"Toma la mezcla positiva más pequeña de a y b. Dividir a entre ella deja otra mezcla todavía más pequeña, así que no sobra nada: divide a a, y también a b. Todo divisor común divide cualquier mezcla, así que esta mezcla mínima es el máximo común divisor."},

{id:"n3l",chn:3,ref:"Corolario 3.3",title:"La leyenda de los herreros",method:"Dos direcciones",
 stmt:"Una cuenta de peso t se puede equilibrar con pesas a y b si y solo si mcd(a, b) | t.",given:"Pesas a y b, tantas como haga falta, en cualquiera de los dos platillos",
 steps:[
  ["Una cuenta de peso t se puede equilibrar exactamente cuando t = ax + by para algunos enteros x, y.","Las pesas en el platillo de la cuenta cuentan como negativas, las del otro platillo como positivas",[["…exactamente cuando t = ax + by con x, y ≥ 0.","Las pesas pueden ir en cualquiera de los dos platillos, así que x e y pueden ser negativos."],["…exactamente cuando a | t o b | t.","3 · 5 − 2 · 7 = 1 equilibra 1 con pesas de 5 y 7, y ninguna divide a 1."]]],
  ["Si t = ax + by, entonces g = mcd(a, b) divide a t.","Mezclar cajas (g | a y g | b)",[["Si t = ax + by, entonces t = g.","Muchos números son mezclas. Todos son múltiplos de g, no iguales a g."],["Si t = ax + by, entonces t divide a g.","Al revés."]]],
  ["Recíprocamente, Bézout da g = ax₀ + by₀.","Teorema 3.2",[["Recíprocamente, g = a + b.","mcd(5, 7) = 1, no 12."],["Recíprocamente, g = ab.","El mcd divide a a, así que es a lo más a."]]],
  ["Si t = gk, entonces t = a(kx₀) + b(ky₀): la cuenta se equilibra.","Multiplica por k la receta de g",[["Si t = gk, entonces t = a(x₀ + k) + b(y₀ + k).","Se multiplica, no se suma: t = a(kx₀) + b(ky₀)."],["Si t = gk, entonces t = a(kx₀) + by₀.","Ambos términos se tienen que multiplicar por k."]]]],
 kevin:["Con pesas de 5 y 7, ¿cómo equilibras 4?","Multiplica 1 = 3 · 5 − 2 · 7 por 4: 4 = 12 · 5 − 8 · 7.",[["4 = 5 − 1, así que usa una de 5 y quita una de 1.","No hay pesa de 1. Primero construye el 1 con 5 y 7."]]],
 dist:"Todo equilibrio es una mezcla de las dos pesas, y cualquier divisor común de las pesas divide toda mezcla. De regreso, Bézout da una mezcla igual al mcd, y repetir esa receta suficientes veces equilibra cualquier múltiplo del mcd."},

/* ---------- Chapter 4 ---------- */
{id:"n4s",chn:4,ref:"Teorema 4.2",title:"Todas las soluciones",method:"Dos direcciones, con el lema de Euclides",
 stmt:"Sea d = mcd(a, b) y supongamos que (x₀, y₀) resuelve ax + by = c. Entonces las soluciones son exactamente x = x₀ + (b/d)t, y = y₀ − (a/d)t, con t cualquier entero.",given:"ax₀ + by₀ = c, d = mcd(a, b), a y b distintos de 0",
 steps:[
  ["Para todo entero t, x = x₀ + (b/d)t, y = y₀ − (a/d)t es una solución.","a(b/d)t − b(a/d)t = (ab/d)t − (ab/d)t = 0, así que el total sigue siendo c",[["Para todo t, x = x₀ + bt, y = y₀ + at es una solución.","Entonces el total cambia en 2abt. Los cambios se tienen que cancelar, así que y baja."],["Para todo t, x = x₀ + t, y = y₀ − t es una solución.","Entonces el total cambia en (a − b)t, que no es 0 salvo que a = b."]]],
  ["Recíprocamente, sea (x, y) cualquier solución. Restando, a(x − x₀) = b(y₀ − y).","ax + by = c = ax₀ + by₀",[["Restando, a(x − x₀) = b(y − y₀).","Move the b terms carefully: b(y₀ − y)."],["Entonces x = x₀ e y = y₀.","Hay muchas soluciones. Lo importante es describirlas todas."]]],
  ["Divide entre d: (a/d)(x − x₀) = (b/d)(y₀ − y), donde a/d y b/d son enteros con mcd 1.","d = mcd(a, b); dividir a y b entre su mcd deja números coprimos",[["Divide entre ab.","Queremos enteros en ambos lados, así que divide entre el mcd."],["a/d y b/d todavía comparten el factor d.","Dividir entre el mcd quita todos los factores comunes: mcd(a/d, b/d) = 1."]]],
  ["b/d divide a (a/d)(x − x₀) y mcd(b/d, a/d) = 1, así que b/d divide a x − x₀: x − x₀ = (b/d)t para algún entero t.","Lema de Euclides (Lema 4.1)",[["b/d divide a x − x₀ solo porque divide al producto.","Sin mcd 1 esto falla: 6 divide a 4 · 3, pero no a 4. El lema de Euclides necesita números coprimos."],["a/d divide a x − x₀.","Fíjate en qué número divide al producto: es b/d."]]],
  ["Sustituye: (a/d)(b/d)t = (b/d)(y₀ − y), así que y₀ − y = (a/d)t, es decir, y = y₀ − (a/d)t.","Cancela b/d, que no es 0",[["Así que y = y₀ + (a/d)t.","Sign: y₀ − y = (a/d)t gives y = y₀ − (a/d)t."],["Así que y = y₀ − at.","Cancela b/d en ambos lados: queda (a/d)t."]]]],
 kevin:["¿Por qué dividir entre d antes de usar el lema de Euclides?","El lema de Euclides necesita números coprimos, y a/d y b/d son coprimos, mientras que a y b tal vez no.",[["Para que los números sean más pequeños.","El tamaño no es lo importante. Sin coprimalidad, el lema de Euclides no se aplica."]]],
 dist:"Dos soluciones cualesquiera difieren en un cambio que mantiene el mismo total. Cancela el factor común, y las partes coprimas obligan a que el cambio en x sea un número entero de pasos de b entre d, lo que fija también el cambio en y."},

{id:"n4m",chn:4,ref:"Teorema 4.3",title:"El espejo",method:"Soluciones estándar",
 stmt:"Para monedas coprimas a, b y N = ab − a − b: para todo entero t, exactamente uno de t y N − t se puede pagar.",given:"mcd(a, b) = 1; un peaje t se puede pagar cuando t = ax + by con x, y ≥ 0",
 steps:[
  ["Entre las soluciones de ax + by = t, exactamente una tiene 0 ≤ x ≤ b − 1. Llámala la solución estándar.","Existen soluciones por Bézout, y por el Teorema 4.2 con d = 1 los valores de x son x₀ + bt: exactamente uno en cada tramo de b enteros consecutivos",[["Exactamente una solución tiene x ≥ 0.","Una infinidad tienen x ≥ 0: x₀ + bt para t grande."],["Toda solución tiene 0 ≤ x ≤ b − 1.","x avanza en pasos de b, así que solo un valor cae en 0, …, b − 1."]]],
  ["t se puede pagar exactamente cuando su solución estándar tiene y ≥ 0.","Cualquier otra solución tiene x < 0, o x ≥ b con un y más pequeño",[["t se puede pagar exactamente cuando alguna solución tiene x ≥ 0.","También necesitamos y ≥ 0. Entre las soluciones con x ≥ 0, la estándar es la que tiene el y más grande."],["t se puede pagar exactamente cuando t ≥ 0.","Con monedas de 5 y 7, el peaje 1 no se puede pagar."]]],
  ["Si (x, y) es la solución estándar de t, entonces N − t = a(b − 1 − x) + b(−1 − y).","N − t = ab − a − b − ax − by; reagrupa",[["N − t = a(b − x) + b(a − y).","Desarrolla: ab − ax + ab − by = 2ab − t, no N − t."],["N − t = a(−x) + b(−y).","Eso es −t. N suma ab − a − b = a(b − 1) + b(−1)."]]],
  ["0 ≤ b − 1 − x ≤ b − 1, así que esta es la solución estándar de N − t.","0 ≤ x ≤ b − 1",[["b − 1 − x podría ser negativo.","x ≤ b − 1 da b − 1 − x ≥ 0."],["Es una solución, pero quizá no la estándar.","Su valor de x está en 0, …, b − 1, y eso solo lo cumple la solución estándar."]]],
  ["Así que N − t se puede pagar exactamente cuando −1 − y ≥ 0, es decir, cuando y < 0: exactamente cuando t no se puede pagar.","Prueba de pago para N − t y para t (segunda línea)",[["N − t se puede pagar exactamente cuando y ≥ 0.","Its y-value is −1 − y, and −1 − y ≥ 0 means y ≤ −1."],["Ambos se pueden pagar cuando y = −1/2.","y is an integer: either y ≥ 0 or y ≤ −1."]]]],
 kevin:["¿Dónde se usó mcd(a, b) = 1?","En la primera línea: hay soluciones, y x avanza en pasos de b, así que exactamente un x cae en 0, …, b − 1.",[["En ningún lado.","Con monedas de 4 y 6, los peajes impares no tienen ninguna solución."]]],
 dist:"Todo peaje tiene una manera estándar de escribirse con solo unas pocas monedas a. El peaje espejo N − t tiene la manera estándar reflejada, y su número de monedas b es menos uno menos el número original. Exactamente uno de esos dos números no es negativo, así que exactamente un peaje de cada pareja espejo se puede pagar."},

{id:"n4t",chn:4,ref:"Corolario 4.4",title:"El teorema del peaje de Sylvester",method:"Usa el espejo",
 stmt:"Para monedas coprimas a, b, el mayor peaje que no se puede pagar es N = ab − a − b, y exactamente (a − 1)(b − 1)/2 peajes no se pueden pagar.",given:"mcd(a, b) = 1 y el espejo (Teorema 4.3)",
 steps:[
  ["Los peajes negativos nunca se pueden pagar.","ax + by ≥ 0 whenever x, y ≥ 0",[["0 no se puede pagar.","0 = a · 0 + b · 0: no pagas nada."],["Los peajes negativos se pueden pagar con monedas negativas.","Paying means x, y ≥ 0."]]],
  ["Si t > N, entonces N − t < 0 no se puede pagar, así que t sí se puede pagar.","El espejo (Teorema 4.3)",[["Si t > N, entonces t no se puede pagar.","El espejo dice lo contrario: su pareja es negativa, así que no se puede pagar, así que t sí."],["Si t > N, entonces t se puede pagar porque es grande.","El tamaño solo no demuestra nada; el espejo sí."]]],
  ["N no se puede pagar, porque su espejo N − N = 0 sí se puede pagar.","El espejo (Teorema 4.3)",[["N se puede pagar, porque N = ab − a − b.","−a − b significa monedas negativas. El espejo decide: 0 se puede pagar, así que N no."],["N + 1 es el mayor peaje que no se puede pagar.","Todo peaje mayor que N se puede pagar."]]],
  ["Así que todo peaje que no se puede pagar está en 0, 1, …, N, y N es el mayor.","Las tres líneas anteriores",[["Así que ningún número hasta N se puede pagar.","0 se puede pagar, y a también. Los peajes que no se pueden pagar están dispersos."],["Así que hay N peajes que no se pueden pagar.","Solo la mitad de 0, …, N no se pueden pagar, como muestra la línea siguiente."]]],
  ["El espejo empareja t con N − t dentro de 0, …, N. Cada pareja tiene un peaje que se puede pagar y uno que no, y ningún peaje es su propio espejo.","Teorema 4.3; N es impar para a, b coprimos, así que t = N − t es imposible",[["Algún peaje podría ser su propio espejo.","Eso necesita N = 2t, pero N = ab − a − b siempre es impar cuando a y b son coprimos."],["Cada pareja tiene dos peajes que no se pueden pagar.","El espejo dice que exactamente uno de cada pareja se puede pagar."]]],
  ["Así que exactamente (N + 1)/2 = (a − 1)(b − 1)/2 peajes no se pueden pagar.","N + 1 números, la mitad de ellos; y ab − a − b + 1 = (a − 1)(b − 1)",[["Así que exactamente N/2 no se pueden pagar.","Hay N + 1 números de 0 a N."],["Así que exactamente (a − 1)(b − 1) no se pueden pagar.","Esa es la cantidad de números de 0 a N; la mitad no se puede pagar."]]]],
 kevin:["Comprueba la cuenta con monedas de 5 y 7.","N = 23, y (4 · 6)/2 = 12 peajes no se pueden pagar.",[["N = 23, así que 23 peajes no se pueden pagar.","Solo la mitad de los 24 números 0, …, 23 no se pueden pagar: 12."]]],
 dist:"Por encima de N todo peaje se puede pagar, porque su espejo es negativo, y N mismo no, porque su espejo es cero. El espejo divide los números de 0 a N en parejas con exactamente un peaje impagable cada una, así que la mitad no se puede pagar."},

/* ---------- Chapter 5 ---------- */
{id:"n5p",chn:5,ref:"Lema 5.1",title:"Todo número tiene un divisor primo",method:"El contraejemplo más pequeño",
 stmt:"Todo entero n > 1 es divisible entre algún primo.",given:"n > 1 es un entero",
 steps:[
  ["Sea D el conjunto de los divisores de n mayores que 1. D no es vacío.","n > 1 se divide a sí mismo",[["D no es vacío porque contiene al 2.","2 divide a n solo cuando n es par."],["D no es vacío porque contiene al 1.","D solo contiene divisores mayores que 1."]]],
  ["Sea q el elemento mínimo de D.","Principio del buen orden",[["Sea q el elemento máximo de D.","El máximo es n mismo, que puede ser compuesto."],["Sea q = 2.","2 no tiene por qué dividir a n."]]],
  ["Si q fuera compuesto, entonces q = ab con 1 < a < q.","Definición de compuesto",[["Si q fuera compuesto, entonces q = 1 · q.","Todo número es 1 · q. Compuesto significa una factorización con ambas partes mayores que 1."],["Si q fuera compuesto, q sería par.","9 es compuesto e impar."]]],
  ["Entonces a | q y q | n, así que a | n: a está en D y es menor que q. Eso es imposible, así que q es primo.","Cajas de cajas (Teorema 0.4); q es el elemento mínimo de D",[["Entonces a | n porque a < n.","Ser menor no significa dividir. Usa a | q y q | n."],["Entonces q es primo porque q < n.","La razón no es ser menor que n; es ser el mínimo de D."]]]],
 kevin:["¿Por qué elegir el divisor más pequeño mayor que 1?","Cualquier factor suyo sería un divisor mayor que 1 todavía más pequeño, así que no puede tener ninguno.",[["Porque los números pequeños suelen ser primos.","“Suelen” no es una demostración. Ser el más pequeño prohíbe un factor más pequeño."]]],
 dist:"Mira el divisor más pequeño de n mayor que 1. Si se pudiera romper en factores más pequeños, esos factores también dividirían a n y serían todavía más pequeños. Así que no se puede romper: es primo."},

{id:"n5e",chn:5,ref:"Teorema 5.2",title:"Los picos nunca se acaban",method:"Construcción",
 stmt:"Hay una infinidad de primos.",given:"Cualquier lista finita de primos p₁, …, pₖ",
 steps:[
  ["Sea N = p₁p₂⋯pₖ + 1.","Construcción",[["Sea N = p₁p₂⋯pₖ, que tiene que ser primo.","N = p₁⋯pₖ es divisible entre cada pᵢ, así que no es primo. Lo que ayuda es el + 1."],["Sea N = p₁ + p₂ + ⋯ + pₖ + 1.","Una suma no ayuda: necesitamos que cada pᵢ divida la parte grande."]]],
  ["N > 1, así que algún primo q divide a N.","Lema 5.1",[["N es primo.","No siempre: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509."],["N no tiene divisores primos.","Todo entero mayor que 1 tiene uno (Lema 5.1)."]]],
  ["Si q fuera algún pᵢ, dividiría a N y a p₁⋯pₖ, así que dividiría su diferencia, 1.","Un divisor común de dos números divide a su diferencia",[["Si q fuera algún pᵢ, entonces q = N.","q divide a N; no tiene por qué ser igual."],["q no puede estar en la lista porque q es mayor que todos los pᵢ.","Nada dice que q sea mayor. Muestra que no es ninguno de ellos."]]],
  ["Ningún primo divide a 1, así que q es un primo que no está en la lista. Ninguna lista finita contiene todos los primos.","Los primos son mayores que 1",[["Así que N es un primo nuevo.","N no tiene por qué ser primo. Lo nuevo es su divisor primo q."],["Así que hay exactamente k + 1 primos.","Vuelve a empezar con cualquier lista más larga: ninguna lista está completa."]]]],
 kevin:["2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509. ¿Eso rompe la demostración?","No. La demostración nunca dice que N sea primo, solo que sus divisores primos (aquí 59 y 509) no están en la lista.",[["Sí: N debería ser primo.","Esa es una lectura equivocada común. El primo nuevo es un divisor de N."]]],
 dist:"Multiplica todos los primos de una lista y suma uno. Ese número tiene un divisor primo, pero cada primo de la lista deja residuo uno, así que el divisor es nuevo. Ninguna lista puede contener todos los primos."},

{id:"n5s",chn:5,ref:"Proposición 5.3",title:"Por qué la criba puede parar antes",method:"Demostración directa",
 stmt:"Un número compuesto n tiene un divisor primo p ≤ √n.",given:"n es compuesto",
 steps:[
  ["Escribe n = ab con 1 < a ≤ b.","n es compuesto; llama a al factor más pequeño",[["Escribe n = ab con 1 < a < b.","a = b es posible: 49 = 7 · 7."],["Escribe n = a².","La mayoría de los compuestos no son cuadrados."]]],
  ["Entonces a² ≤ ab = n, así que a ≤ √n.","Multiplica a ≤ b por a > 0 y luego saca raíces cuadradas",[["Entonces a ≤ n/2, así que a ≤ √n.","n/2 es mayor que √n para n > 4. Usa a² ≤ ab."],["Entonces b ≤ √n.","b es el factor más grande: b ≥ √n."]]],
  ["a > 1 tiene un divisor primo p, y p ≤ a ≤ √n.","Lema 5.1; un divisor positivo es a lo más el número",[["a mismo es primo.","a puede ser compuesto: 16 = 4 · 4. Toma un divisor primo de a."],["p ≤ √n porque p es primo.","Los primos pueden ser grandes. La razón es p ≤ a ≤ √n."]]],
  ["p | a y a | n, así que p | n.","Cajas de cajas (Teorema 0.4)",[["p | n porque p ≤ n.","El tamaño no dice nada sobre dividir."],["n | p.","Al revés: p divide a n."]]]],
 kevin:["¿Por qué una criba hasta 120 solo necesita los primos 2, 3, 5 y 7?","√120 < 11, so every composite up to 120 has a prime divisor of at most 7.",[["Porque 120 = 2 · 3 · 4 · 5.","La razón es que √120 < 11, no una factorización de 120."]]],
 dist:"Si un número se separa en dos factores, el más pequeño es a lo más su raíz cuadrada. Un divisor primo de ese factor más pequeño es todavía más pequeño, y también divide al número original."},

{id:"n5l",chn:5,ref:"Lema 5.4",title:"El lema de Euclides para primos",method:"Casos, con el lema de Euclides",
 stmt:"Si un primo p divide a ab, entonces p | a o p | b. Más en general, si p divide un producto de varios números, divide a uno de ellos.",given:"p es primo y p | ab",
 steps:[
  ["Supongamos que p ∤ a.","Para demostrar “p | a o p | b”, muestra que si lo primero falla, lo segundo se cumple",[["Supongamos que p | a.","Entonces no queda nada que demostrar. El caso interesante es p ∤ a."],["Supongamos que p ∤ ab.","La hipótesis es p | ab."]]],
  ["Entonces mcd(p, a) = 1.","Los divisores positivos de p son solo 1 y p, y p ∤ a",[["Entonces mcd(p, a) = p.","Eso significaría p | a, que supusimos falso."],["Entonces mcd(p, a) = a.","Eso significaría a | p, cierto solo para a = ±1 o ±p."]]],
  ["Así que p | b.","Lema de Euclides (Lema 4.1): p | ab y mcd(p, a) = 1",[["Así que p = b.","Divide, no es igual."],["Así que, después de todo, p | a.","Supusimos p ∤ a. El lema de Euclides cae sobre b."]]],
  ["Para varios factores, usa inducción: p | a₁(a₂⋯aᵣ) da p | a₁ o p | a₂⋯aᵣ, y el segundo producto tiene un factor menos.","Inducción sobre el número de factores",[["Para varios factores, p los divide a todos.","Basta con uno: 2 divide a 3 · 4 · 5, pero no a 3."],["Para varios factores, falla.","Se cumple: agrupa el producto como a₁ por el resto."]]]],
 kevin:["¿Por qué la afirmación necesita que p sea primo?","La segunda línea usa que p no tiene más divisores que 1 y p. Para 6: 6 divide a 4 · 9 = 36, pero no divide ni a 4 ni a 9.",[["No lo necesita: funciona para todo número.","Mira el cuaderno de casos de Kevin: 6 divide a 4 · 9 = 36, pero no a 4 ni a 9."]]],
 dist:"Si un primo no divide a a, no comparte ningún factor con a, porque sus únicos factores son 1 y él mismo. Entonces el lema de Euclides empuja al primo hacia b."},

{id:"n5f",chn:5,ref:"Teorema 5.5",title:"Teorema Fundamental de la Aritmética",method:"Inducción fuerte y luego el contraejemplo más pequeño",
 stmt:"Todo entero n > 1 es un producto de primos, y ese producto es único salvo por el orden de los factores.",given:"n > 1 es un entero",
 steps:[
  ["Existencia, por inducción fuerte: si n es primo, es un producto de un solo primo.","Un solo primo cuenta como producto de un primo",[["Si n es primo, n = 1 · n no es un producto de primos.","Un solo primo cuenta como producto de un primo. 1 no es primo y nunca aparece."],["Todo n es primo.","Existen compuestos: 6 = 2 · 3."]]],
  ["Si no, n = ab con 1 < a, b < n. Entonces a y b son productos de primos, así que n también.","Hipótesis de inducción fuerte: todo número de 2 a n − 1 es un producto de primos",[["Si no, n = ab con 1 < a, b < n, y a y b son primos.","No tienen por qué serlo: 24 = 4 · 6. Usa la hipótesis de inducción."],["Si no, n = 1 · n, un producto de primos por inducción.","n no es menor que n. Los factores tienen que ser estrictamente menores."]]],
  ["Unicidad: supongamos que algún número tiene dos factorizaciones en primos distintas, y sea n el más pequeño de esos números: n = p₁⋯pᵣ = q₁⋯qₛ.","Buen orden: toma el contraejemplo más pequeño",[["Supongamos que 12 tiene dos factorizaciones.","Hay que descartar todos los números, no probar uno."],["Sea n = p₁⋯pᵣ = q₁⋯qₛ con cada pᵢ = qᵢ.","Eso supone lo que queremos demostrar."]]],
  ["p₁ divide a q₁⋯qₛ, así que p₁ | qⱼ para algún j, y por lo tanto p₁ = qⱼ.","Lema 5.4; el único divisor mayor que 1 de un primo es él mismo",[["p₁ divide a q₁⋯qₛ, así que p₁ = q₁.","El Lema 5.4 dice que p₁ divide a algún qⱼ, no necesariamente al primero."],["p₁ < qⱼ.","Son iguales: qⱼ es primo y p₁ > 1 lo divide."]]],
  ["Cancela p₁ = qⱼ: n/p₁ es menor que n y todavía tiene dos factorizaciones distintas. Eso contradice la elección de n.","Quitar el mismo primo de dos listas distintas deja dos listas distintas",[["Cancela p₁: ahora n/p₁ es primo.","No tiene por qué ser primo. Lo importante es que es menor y tiene dos factorizaciones."],["Cancela p₁ = qⱼ: así que las dos factorizaciones eran iguales.","Todavía no: obtenemos un contraejemplo más pequeño, lo cual es imposible."]]]],
 kevin:["En el Mercado de Hilbert, 693 = 9 · 77 = 21 · 33. ¿Qué línea de esta demostración falla ahí?","La línea que usa el Lema 5.4: en el Mercado, 9 divide a 21 · 33 pero no divide ni a 21 ni a 33.",[["La parte de la existencia.","La existencia también funciona en el Mercado. Lo que se rompe es la unicidad, porque falla el Lema 5.4."]]],
 dist:"Rompe un número en factores más pequeños hasta que solo queden primos. Para la unicidad, toma el número más pequeño con dos factorizaciones: un primo de un lado tiene que dividir, y por lo tanto ser igual, a un primo del otro lado, y al cancelarlo queda un número así más pequeño, lo cual es imposible."},

{id:"n5d",chn:5,ref:"Corolario 5.6",title:"Divisores a partir de primos",method:"Unicidad y luego conteo",
 stmt:"Si n = p₁^e₁ ⋯ pₖ^eₖ, los divisores positivos de n son los números p₁^f₁ ⋯ pₖ^fₖ con 0 ≤ fᵢ ≤ eᵢ. Así que n tiene τ(n) = (e₁ + 1)⋯(eₖ + 1) divisores.",given:"n = p₁^e₁ ⋯ pₖ^eₖ, con primos pᵢ distintos",
 steps:[
  ["Si d | n, escribe n = dm con m un entero positivo.","Definición de divide",[["Si d | n, entonces d es uno de los primos pᵢ.","6 divide a 12 = 2² · 3, y 6 no es primo."],["Si d | n, escribe d = nm.","Al revés: n = dm."]]],
  ["Juntar las factorizaciones de d y de m da una factorización de n.","Multiplica los dos productos de primos",[["La factorización de d es la factorización de n.","d es solo una parte de n; m pone el resto."],["Así que d y m usan los mismos primos.","No hace falta, y es falso: 12 = 4 · 3."]]],
  ["Así que d usa solo los primos p₁, …, pₖ, cada pᵢ a lo más eᵢ veces: d = p₁^f₁ ⋯ pₖ^fₖ con 0 ≤ fᵢ ≤ eᵢ.","Unicidad de la factorización (Teorema 5.5)",[["Así que d puede usar un primo que n no usa.","Entonces n tendría dos factorizaciones, una con ese primo y otra sin él: imposible por la unicidad."],["Así que fᵢ = eᵢ para todo i.","fᵢ puede ser cualquier valor de 0 a eᵢ: 2 divide a 12 con exponente 1 < 2."]]],
  ["Recíprocamente, todo producto así divide a n: n = d · p₁^(e₁−f₁) ⋯ pₖ^(eₖ−fₖ).","Todos los exponentes eᵢ − fᵢ son ≥ 0",[["Recíprocamente, cualquier producto de los pᵢ divide a n.","Los exponentes tienen que ser a lo más eᵢ: 2³ no divide a 12."],["Recíprocamente, d divide a n solo si d es primo.","1, 4 y 6 dividen a 12."]]],
  ["Cada fᵢ tiene eᵢ + 1 opciones, así que τ(n) = (e₁ + 1)⋯(eₖ + 1).","Principio de conteo; listas de exponentes distintas dan números distintos (unicidad)",[["Cada fᵢ tiene eᵢ opciones, así que τ(n) = e₁⋯eₖ.","fᵢ = 0 también es una opción: 0, 1, …, eᵢ."],["τ(n) = e₁ + ⋯ + eₖ + 1.","Las opciones se multiplican: 12 = 2² · 3 tiene 3 · 2 = 6 divisores."]]]],
 kevin:["¿Por qué dos listas de exponentes distintas nunca dan el mismo divisor?","Unicidad de la factorización (Teorema 5.5).",[["Porque los primos son impares.","2 es primo. La razón es la unicidad."]]],
 dist:"Un divisor y su pareja multiplicados dan n, así que por la unicidad el divisor se construye con los primos de n, sin usar nunca más de cada uno que los que tiene n. Cada exponente se puede elegir por separado, así que las cantidades de opciones se multiplican."},

{id:"n5h",chn:5,ref:"Misión secundaria",title:"Regresan las Cien Puertas",method:"Cuenta divisores con el Corolario 5.6",
 stmt:"τ(n) es impar exactamente cuando n es un cuadrado perfecto. Así que en el Salón de las Cien Puertas, la puerta n termina abierta exactamente cuando n es un cuadrado.",given:"n = p₁^e₁ ⋯ pₖ^eₖ (Teorema 5.5); la puerta n empieza cerrada y se mueve una vez por cada divisor de n",
 steps:[
  ["τ(n) = (e₁ + 1)(e₂ + 1)⋯(eₖ + 1).","Divisores a partir de primos (Corolario 5.6)",[["τ(n) = e₁ + e₂ + ⋯ + eₖ.","Eso cuenta los factores primos con repeticiones: 12 = 2² · 3 da 3, pero 12 tiene 6 divisores."],["τ(n) = e₁e₂⋯eₖ.","Cada exponente de un divisor también puede ser 0, así que hay e + 1 opciones, no e."]]],
  ["τ(n) es impar ⇔ todo factor eᵢ + 1 es impar.","Un producto es impar exactamente cuando todos sus factores son impares (Teorema 0.1)",[["τ(n) es impar ⇔ algún factor eᵢ + 1 es impar.","Un solo factor par vuelve par todo el producto."],["τ(n) es impar ⇔ el número de primos k es impar.","El número de primos no importa: 4 = 2² tiene 3 divisores."]]],
  ["⇔ todo exponente eᵢ es par.","e + 1 es impar exactamente cuando e es par (vecinos, Capítulo 0)",[["⇔ todo exponente eᵢ es impar.","Entonces todo eᵢ + 1 sería par."],["⇔ todo exponente eᵢ es 2.","Otros exponentes pares también sirven: 16 = 2⁴ tiene 5 divisores."]]],
  ["⇔ n = (p₁^(e₁/2) ⋯ pₖ^(eₖ/2))² es un cuadrado perfecto.","Elevar al cuadrado duplica cada exponente, y la factorización es única (Teorema 5.5)",[["⇔ n es primo.","Un primo tiene exactamente 2 divisores, un número par."],["⇔ n es par.","9 es impar y es un cuadrado: τ(9) = 3."]]],
  ["La puerta n se mueve τ(n) veces, así que termina abierta ⇔ τ(n) es impar ⇔ n es un cuadrado.","Un número impar de movidas cambia la puerta; un número par la deja como estaba",[["La puerta n se mueve n veces.","El visitante d toca la puerta n solo cuando d divide a n."],["La puerta n termina abierta ⇔ τ(n) es par.","Un número par de movidas la deja cerrada otra vez."]]]],
 kevin:["¿Cuáles de las cien puertas terminan abiertas?","Los diez cuadrados 1, 4, 9, …, 100.",[["Los primos.","Una puerta prima se mueve dos veces, por 1 y por sí misma, y termina cerrada."],["Las puertas impares.","La puerta 3 se mueve dos veces y termina cerrada, mientras que la puerta 4 termina abierta."]]],
 dist:"Cada primo da e + 1 opciones de exponente; la cuenta es impar solo cuando todos los exponentes son pares, que es justo como se ve un cuadrado, así que solo las puertas cuadradas se mueven un número impar de veces."},

{id:"n5k",chn:5,ref:"Teorema 5.7",title:"Los números perfectos de Euclides",method:"Cálculo directo",
 stmt:"Si q = 2ᵏ⁺¹ − 1 es primo, entonces n = 2ᵏq es perfecto.",given:"k ≥ 1 y q = 2ᵏ⁺¹ − 1 es primo (así que q es impar)",
 steps:[
  ["Los divisores de n = 2ᵏq son 2ⁱ y 2ⁱq para 0 ≤ i ≤ k.","Corolario 5.6, ya que n = 2ᵏ · q¹ con q un primo impar",[["Los divisores de n son 2ⁱ para 0 ≤ i ≤ k.","q y sus múltiplos 2ⁱq también dividen a n."],["Los divisores de n son 1, 2, q y n.","28 = 4 · 7 también tiene los divisores 4 y 14."]]],
  ["Su suma es (1 + 2 + ⋯ + 2ᵏ)(1 + q).","Desarrolla: cada 2ⁱ se encuentra con 1 y con q exactamente una vez",[["Su suma es (1 + 2 + ⋯ + 2ᵏ) + q.","Los divisores 2ⁱq suman q(1 + ⋯ + 2ᵏ), no q."],["Su suma es 2ᵏ(1 + q).","Aparecen todas las potencias 1, 2, …, 2ᵏ, no solo 2ᵏ."]]],
  ["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹ − 1 = q, y 1 + q = 2ᵏ⁺¹.","Suma geométrica: si S = 1 + 2 + ⋯ + 2ᵏ, entonces 2S − S = 2ᵏ⁺¹ − 1",[["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹.","Te pasaste por uno: 1 + 2 + 4 = 7 = 2³ − 1."],["1 + 2 + ⋯ + 2ᵏ = k(k + 1)/2.","Eso es 1 + 2 + 3 + ⋯ + k, no las potencias de 2."]]],
  ["Así que los divisores suman q · 2ᵏ⁺¹ = 2 · 2ᵏq = 2n, y sin n mismo suman n.","Definición de perfecto: los divisores distintos de n suman n",[["Así que los divisores, incluido n, suman n.","Con n incluido, la suma es 2n."],["Así que n es primo.","n = 2ᵏq es par y mayor que 2, así que es compuesto."]]]],
 kevin:["¿Dónde usó la demostración que q es primo?","En la primera línea: si q fuera compuesto, n tendría más divisores (Corolario 5.6).",[["En ningún lado.","Prueba k = 3: q = 15 no es primo, y 8 · 15 = 120 no es perfecto."]]],
 dist:"Cuando q es primo, los divisores de 2ᵏq son las potencias de 2 y esas potencias por q. Sumarlos da (2ᵏ⁺¹ − 1) por 2ᵏ⁺¹, que es el doble de n. Quita n, y queda n."},

/* ---------- Chapter 6 ---------- */
{id:"n6c",chn:6,ref:"Teorema 6.1",title:"Misma marca, misma clase",method:"Dos direcciones",
 stmt:"a ≡ b (mod m) exactamente cuando a y b dejan el mismo residuo al dividirlos entre m. Así que los enteros se separan en exactamente m clases.",given:"m > 0; a ≡ b (mod m) significa m | a − b",
 steps:[
  ["Escribe a = qm + r y b = q′m + r′ con 0 ≤ r, r′ < m.","Algoritmo de la división (Teorema 1.1)",[["Escribe a = qm y b = q′m.","No todo número es múltiplo de m. Lo importante son los residuos."],["Escribe a = qm + r y b = qm + r.","Las mismas letras obligarían a que a = b."]]],
  ["Entonces a − b = (q − q′)m + (r − r′).","Resta",[["Entonces a − b = (q − q′)m.","Los residuos solo desaparecen cuando son iguales."],["Entonces a − b = (q + q′)m + (r + r′).","Se resta, no se suma."]]],
  ["Si r = r′, entonces a − b = (q − q′)m, así que m | a − b: a ≡ b.","Definición de congruencia",[["Si r = r′, entonces a = b.","7 y 12 dejan ambos 2 módulo 5, pero 7 ≠ 12."],["Si r = r′, entonces m | a + b.","La diferencia, no la suma."]]],
  ["Recíprocamente, si m | a − b, entonces m | r − r′, y |r − r′| < m, así que r = r′.","r − r′ = (a − b) − (q − q′)m, y el único múltiplo de m estrictamente entre −m y m es 0",[["Recíprocamente, si m | a − b, entonces r − r′ = m.","|r − r′| < m, así que no puede ser m."],["Recíprocamente, si m | a − b, entonces a = b.","Congruente no significa igual."]]],
  ["Así que ≡ significa “mismo residuo”, que se comporta como la igualdad. Todo entero tiene exactamente un residuo, así que hay exactamente m clases.","La igualdad de residuos es reflexiva, simétrica y transitiva; los residuos son únicos (Teorema 1.1)",[["Así que hay m − 1 clases.","Los residuos son 0, 1, …, m − 1: son m."],["Así que hay una infinidad de clases.","Infinitos números, pero solo m restos."]]]],
 kevin:["¿Dónde se usa la unicidad del residuo?","En la última línea: cada entero está en exactamente una clase.",[["En la línea “si r = r′, entonces m | a − b”.","Esa línea solo necesita que los residuos existan."]]],
 dist:"Dos números en la misma marca del reloj de m difieren en vueltas completas, y dos números que difieren en vueltas completas dejan el mismo residuo. Así que la congruencia es solo “mismo residuo”, y hay exactamente un residuo para cada marca."},

{id:"n6p",chn:6,ref:"Teorema 6.2",title:"Los relojes restan y elevan a potencias",method:"Reagrupar y luego inducción",
 stmt:"Si a ≡ b y c ≡ d (mod m), entonces a − c ≡ b − d, y aᵏ ≡ bᵏ (mod m) para todo k ≥ 1.",given:"m | a − b y m | c − d",
 steps:[
  ["(a − c) − (b − d) = (a − b) − (c − d), una diferencia de dos múltiplos de m, así que a − c ≡ b − d.","Reagrupa; una diferencia de múltiplos de m es múltiplo de m",[["(a − c) − (b − d) = (a − b) + (c − d).","Signo: −c + d = −(c − d)."],["Las restas no se pueden hacer en un reloj.","La resta funciona como la suma: m divide la diferencia reagrupada."]]],
  ["Potencias: para k = 1, a¹ ≡ b¹ es el dato a ≡ b.","Caso base de la inducción",[["Para k = 0, a⁰ ≡ b⁰ es el dato a ≡ b.","Para k = 0 dice 1 ≡ 1. El dato a ≡ b es el caso k = 1."],["Para k = 2, a² ≡ b² porque funcionó para 2 ≡ 7 (mod 5).","Un ejemplo no es un caso base. k = 1 es exactamente la hipótesis."]]],
  ["Supongamos que aᵏ⁻¹ ≡ bᵏ⁻¹. Multiplica por a ≡ b: aᵏ = aᵏ⁻¹ · a ≡ bᵏ⁻¹ · b = bᵏ.","Paso inductivo: la regla del reloj para productos con c = aᵏ⁻¹ y d = bᵏ⁻¹ (receta de mesa Los relojes multiplican)",[["Supongamos que aᵏ ≡ bᵏ. Entonces aᵏ ≡ bᵏ.","Eso es circular: supón el caso k − 1 y luego demuestra el caso k."],["aᵏ ≡ bᵏ porque a ≡ b significa a = b.","Congruente no es igual: 2 ≡ 7 (mod 5)."]]],
  ["Así que aᵏ ≡ bᵏ (mod m) para todo k ≥ 1.","Inducción",[["Así que aᵏ ≡ aˡ siempre que k ≡ l (mod m).","Falso: 2² = 4 pero 2⁷ = 128 ≡ 3 (mod 5). Los exponentes viven en otro reloj (Capítulo 8)."],["Así que kᵃ ≡ kᵇ.","La regla mueve la base, nunca el exponente."]]]],
 kevin:["2 ≡ 7 (mod 5). ¿Es 2² ≡ 2⁷ (mod 5)?","No: 4 contra 128 ≡ 3. Las reglas cambian bases, nunca exponentes.",[["Sí, por las reglas del reloj.","Las reglas del reloj cambian una base por una base congruente. No dicen nada de los exponentes."]]],
 dist:"Restar es reagrupar, igual que sumar. Para las potencias, sube un escalón a la vez: si las potencias coinciden en el reloj, multiplicar ambas por números que coinciden las mantiene coincidiendo."},

{id:"n6n",chn:6,ref:"Corolario 6.3",title:"La prueba del nueve y del once",method:"Reglas del reloj",
 stmt:"Si n tiene dígitos dₖ … d₁d₀, entonces n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9) y n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).",given:"n = dₖ … d₁d₀ en base 10",
 steps:[
  ["n = d₀ + d₁ · 10 + d₂ · 10² + ⋯ + dₖ · 10ᵏ.","Valor posicional",[["n = d₀ + d₁ + ⋯ + dₖ.","Esa es la suma de dígitos, lo que queremos comparar con n."],["n = d₀ · d₁ ⋯ dₖ.","El valor posicional suma dígitos por potencias de 10."]]],
  ["10 ≡ 1 (mod 9), así que 10ⁱ ≡ 1ⁱ = 1 (mod 9).","9 | 10 − 1; la regla del reloj para potencias",[["10 ≡ 0 (mod 9).","10 − 0 = 10 no es múltiplo de 9; 10 − 1 = 9 sí."],["10ⁱ ≡ i (mod 9).","Las potencias de 1 son 1: 100 = 99 + 1."]]],
  ["Así que n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9).","Reglas del reloj para sumas y productos",[["Así que n = d₀ + d₁ + ⋯ + dₖ.","Congruente módulo 9, no igual: 47 y 4 + 7 = 11 difieren en 36."],["Así que 9 divide a n.","Solo cuando la suma de dígitos es múltiplo de 9."]]],
  ["10 ≡ −1 (mod 11), así que 10ⁱ ≡ (−1)ⁱ, y n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).","11 | 10 − (−1); reglas del reloj",[["10 ≡ 1 (mod 11), así que n ≡ la suma de dígitos.","10 − 1 = 9 no es múltiplo de 11. Usa 10 ≡ −1."],["10ⁱ ≡ −1 para todo i.","(−1)ⁱ alterna: 100 = 99 + 1 ≡ +1."]]]],
 kevin:["¿La prueba del nueve puede detectar un intercambio de dos dígitos?","No: un intercambio no cambia la suma de dígitos, así que módulo 9 es invisible.",[["Sí: el número cambia, así que su residuo cambia.","La suma de dígitos, y con ella el residuo módulo 9, se queda igual."]]],
 dist:"Diez es uno más que nueve, así que toda potencia de diez es uno más que un múltiplo de nueve, y cada dígito cuenta como sí mismo. Diez es uno menos que once, así que las potencias de diez alternan entre más uno y menos uno."},

{id:"n6q",chn:6,ref:"Proposición 6.4",title:"Cuadrados en el reloj",method:"Casos y luego vecinos",
 stmt:"Todo cuadrado es ≡ 0 o 1 (mod 4). Todo cuadrado impar es ≡ 1 (mod 8).",given:"n es un entero",
 steps:[
  ["n ≡ 0, 1, 2 o 3 (mod 4).","Teorema 6.1: hay cuatro clases módulo 4",[["n ≡ 1 o 3 (mod 4).","Los números pares son ≡ 0 o 2."],["n ≡ 0 o 1 (mod 4).","Esa es la afirmación para los cuadrados, no para todos los enteros."]]],
  ["Sus cuadrados son 0, 1, 4 ≡ 0 y 9 ≡ 1: todo cuadrado es ≡ 0 o 1 (mod 4).","Reglas del reloj: n ≡ r da n² ≡ r²",[["Sus cuadrados son 0, 1, 4, 9, así que un cuadrado puede ser ≡ 2 o 3.","Ponlos en el reloj: 4 ≡ 0 y 9 ≡ 1."],["2² ≡ 2 (mod 4).","4 ≡ 0 (mod 4)."]]],
  ["Para n = 2k + 1 impar, n² = 4k² + 4k + 1 = 4k(k + 1) + 1.","Desarrolla",[["n² = 4k² + 1.","Falta el término de en medio 4k."],["n² = 2k² + 1.","(2k)² = 4k²."]]],
  ["k(k + 1) es par, así que 8 | 4k(k + 1), y n² ≡ 1 (mod 8).","Uno de dos vecinos es par (Capítulo 0); par × cualquiera = par",[["k(k + 1) es impar.","Uno de k y k + 1 es par, así que el producto es par."],["4k(k + 1) es múltiplo de 8 porque 4 · 2 = 8.","Solo porque k(k + 1) es par. Di por qué lo es."]]]],
 kevin:["¿Por qué ningún número ≡ 3 (mod 4) es suma de dos cuadrados?","Los cuadrados son ≡ 0 o 1, así que dos de ellos suman 0, 1 o 2.",[["Porque 3 es primo.","7 ≡ 3 también. Se trata de que los cuadrados solo caen en 0 y 1."]]],
 dist:"Revisa las cuatro marcas del reloj de 4: sus cuadrados solo caen en 0 y 1. Un cuadrado impar es cuatro veces un producto de dos vecinos, más uno, y entre dos vecinos siempre hay un número par, así que es uno más que un múltiplo de ocho."},

{id:"n6i",chn:6,ref:"Teorema 6.5",title:"Quién se puede deshacer",method:"Dos direcciones y luego unicidad",
 stmt:"a tiene inverso módulo m si y solo si mcd(a, m) = 1. El inverso es único en el reloj.",given:"Un inverso de a módulo m es un x con ax ≡ 1 (mod m)",
 steps:[
  ["Si mcd(a, m) = 1, Bézout da ax + my = 1 para algunos enteros x, y.","Teorema 3.2",[["Si mcd(a, m) = 1, entonces a · 1 ≡ 1.","a · 1 = a, que es ≡ 1 solo cuando a ≡ 1."],["Si mcd(a, m) = 1, entonces ax = 1 para algún entero x.","Solo a = ±1 tiene un inverso entero. Necesitamos ax ≡ 1, no ax = 1."]]],
  ["Entonces ax − 1 = −my es múltiplo de m, así que ax ≡ 1 (mod m).","Definición de congruencia",[["Entonces ax = 1.","ax = 1 − my, que es ≡ 1 módulo m, no igual a 1."],["Entonces my ≡ 1.","my es múltiplo de m, así que my ≡ 0."]]],
  ["Recíprocamente, si ax ≡ 1, entonces ax − 1 = mk para algún entero k.","Definición de congruencia",[["Recíprocamente, si ax ≡ 1, entonces a = 1/x.","En el reloj no hay fracciones. Escribe ax − 1 = mk."],["Recíprocamente, si ax ≡ 1, entonces m | a.","ax ≡ 1 dice que m | ax − 1."]]],
  ["Cualquier divisor común de a y m divide a ax − mk = 1, así que mcd(a, m) = 1.","Mezclar cajas",[["Cualquier divisor común de a y m divide a ax, así que es 1.","Divide a ax y a mk, así que divide su diferencia, 1."],["Así que mcd(a, m) = x.","El mcd divide a 1, así que es 1."]]],
  ["Unicidad: si ax ≡ 1 y ax′ ≡ 1, entonces x′ ≡ (xa)x′ = x(ax′) ≡ x.","Multiplica por x, reagrupa, reglas del reloj",[["Si ax ≡ ax′, cancela a.","Cancelar es justo lo que estamos construyendo. Mejor multiplica por el inverso x."],["Entonces x = x′ como enteros.","Solo en el reloj: 3 y 10 son ambos inversos de 5 módulo 7."]]]],
 kevin:["¿Por qué 2 no tiene inverso en el reloj de 4?","mcd(2, 4) = 2: 2x siempre es par, así que 2x − 1 es impar y nunca es múltiplo de 4.",[["Porque 2 es primo.","2 es primo. El problema es que mcd(2, 4) = 2."]]],
 dist:"Un número se puede deshacer en el reloj de m exactamente cuando algún múltiplo suyo es uno más que un número de vueltas completas, y eso es exactamente una mezcla de Bézout igual a 1. Dos números que deshacen coinciden en el reloj, porque cada uno es igual a sí mismo por a por el otro."},

{id:"n6x",chn:6,ref:"Corolario 6.6",title:"Cancelar, reparado",method:"Usa inversos",
 stmt:"(a) Si mcd(c, m) = 1 y ac ≡ bc (mod m), entonces a ≡ b (mod m). (b) Si p es primo, todo a ≢ 0 (mod p) tiene inverso módulo p.",given:"Teorema 6.5 y las reglas del reloj",
 steps:[
  ["(a) mcd(c, m) = 1, así que c tiene un inverso c⁻¹ con cc⁻¹ ≡ 1 (mod m).","Teorema 6.5",[["(a) mcd(c, m) = 1, así que c ≡ 1.","Coprimo no significa ≡ 1: mcd(3, 7) = 1 y 3 ≢ 1."],["(a) Divide ac ≡ bc entre c.","Dividir es justo lo que puede fallar en un reloj. Usa un inverso."]]],
  ["Multiplica ac ≡ bc por c⁻¹: a ≡ a(cc⁻¹) = (ac)c⁻¹ ≡ (bc)c⁻¹ = b(cc⁻¹) ≡ b.","Reglas del reloj (Teorema 6.2) y reagrupar",[["Entonces a = b.","a ≡ b en el reloj, no a = b."],["Entonces ac⁻¹ ≡ bc⁻¹.","Multiplica ac y bc por c⁻¹, para que las c se cancelen."]]],
  ["(b) Si p es primo y p ∤ a, entonces mcd(a, p) = 1.","Los divisores positivos de p son solo 1 y p",[["(b) Si p es primo, mcd(a, p) = 1 para todo a.","No para a = p ni para a = 2p."],["(b) mcd(a, p) = a.","Solo si a | p."]]],
  ["Así que a tiene inverso módulo p.","Teorema 6.5",[["Así que a ≡ 1 (mod p).","a tiene inverso; no tiene por qué ser 1."],["Así que a es primo.","a puede ser cualquier número no divisible entre p."]]]],
 kevin:["2 · 1 ≡ 2 · 3 (mod 4). ¿Por qué no podemos cancelar el 2?","mcd(2, 4) = 2, así que 2 no tiene inverso en el reloj de 4, y de hecho 1 ≢ 3.",[["Sí podemos: 1 ≡ 3 (mod 4).","4 no divide a 3 − 1 = 2."]]],
 dist:"Cuando c no comparte nada con m, se puede deshacer en el reloj de m, así que multiplicar por su número que deshace lo cancela. En un reloj primo, ninguna marca distinta de cero comparte nada con p, así que todas se pueden deshacer."},

{id:"n6g",chn:6,ref:"Teorema 6.7",title:"El teorema de la puerta",method:"Tradúcelo al Capítulo 4",
 stmt:"Sea g = mcd(a, m). Entonces ax ≡ b (mod m) tiene solución si y solo si g | b, y en ese caso tiene exactamente g soluciones en el reloj de m.",given:"a, b y m > 0 son enteros",
 steps:[
  ["ax ≡ b (mod m) tiene solución exactamente cuando ax − my = b para algunos enteros x, y.","Definición de congruencia: m | ax − b",[["…exactamente cuando ax = b.","En un reloj, ax solo tiene que caer en b: ax − b es múltiplo de m."],["…exactamente cuando a | b.","3x ≡ 4 (mod 7) tiene solución, aunque 3 no divide a 4."]]],
  ["Esa ecuación tiene solución exactamente cuando g | b.","La leyenda de los herreros (Corolario 3.3) con pesas a y −m",[["…exactamente cuando mcd(a, b) = 1.","La prueba es sobre mcd(a, m) y b."],["…exactamente cuando m | b.","3x ≡ 4 (mod 7) tiene solución, y 7 no divide a 4."]]],
  ["Si x₀ es una solución, toda solución es x = x₀ + t · m/g para un entero t.","Todas las soluciones (Teorema 4.2), con coeficientes a y −m",[["Toda solución es x = x₀ + tm.","Los pasos son m/g, más pequeños que m cuando g > 1: 2x ≡ 0 (mod 4) tiene x = 0 y x = 2."],["La solución es única.","Con g > 1 hay g de ellas en el reloj."]]],
  ["x₀ + t · m/g y x₀ + t′ · m/g son la misma marca exactamente cuando m | (t − t′) · m/g, es decir, cuando g | t − t′.","Divide tanto m como (t − t′) · m/g entre m/g",[["…exactamente cuando t = t′.","t = 0 y t = g dan la misma marca: difieren en m."],["…exactamente cuando m | t − t′.","Dividir entre m/g deja g | t − t′."]]],
  ["Así que t = 0, 1, …, g − 1 dan todas las marcas distintas: exactamente g soluciones.","Cada t cae en la misma marca que su residuo módulo g",[["Así que hay exactamente m/g soluciones.","Las marcas se repiten cada g valores de t: g soluciones."],["Así que hay exactamente una solución.","Solo cuando g = 1."]]]],
 kevin:["¿Cuántas soluciones tiene 6x ≡ 4 (mod 10), y cuáles son?","mcd(6, 10) = 2 divide a 4: dos soluciones, x ≡ 4 y x ≡ 9.",[["Ninguna, porque 6 no tiene inverso módulo 10.","Sin inverso no se puede cancelar, pero la puerta es g | b, y 2 | 4."]]],
 dist:"Resolver en el reloj es resolver una ecuación diofántica, así que la misma prueba del mcd abre la puerta. Las soluciones avanzan de m entre g en m entre g, y después de g pasos regresan a la misma marca, así que hay exactamente g de ellas."},

{id:"n6b",chn:6,ref:"Teorema 6.8",title:"El ISBN-10 detecta todo error de tecleo e intercambio",method:"El lema de Euclides para el primo 11",
 stmt:"Si se cambia un dígito de un ISBN-10 válido, o se intercambian dos dígitos distintos, el resultado no es válido.",given:"Válido significa que la suma ponderada (pesos de 1 a 10) es ≡ 0 (mod 11); los dígitos son 0–9 o X = 10",
 steps:[
  ["Un error de tecleo cambia d por d′ ≠ d en un lugar de peso w, y cambia la suma en w(d′ − d).","Solo cambia un término de la suma ponderada",[["Un error de tecleo cambia la suma en d′ − d.","El dígito se multiplica por su peso: w(d′ − d)."],["Un error de tecleo cambia la suma en w + d′ − d.","Los pesos multiplican: w · d se vuelve w · d′."]]],
  ["1 ≤ w ≤ 10 y 1 ≤ |d′ − d| ≤ 10, así que 11 no divide a ninguno.","Los pesos van de 1 a 10; los dígitos, de 0 a 10",[["11 podría dividir a d′ − d.","Los dígitos van de 0 a 10, así que la diferencia está entre −10 y 10 y no es 0."],["w podría ser 11.","Los pesos van de 1 a 10."]]],
  ["11 es primo, así que 11 ∤ w(d′ − d): la suma ya no es ≡ 0.","El lema de Euclides para primos (Lema 5.4)",[["11 ∤ w(d′ − d) porque el producto es menor que 11.","El producto puede llegar a 100. Usa el Lema 5.4."],["11 podría dividir al producto aunque no divida a ninguno de los factores.","No si es primo: Lema 5.4."]]],
  ["Un intercambio de dígitos d ≠ e en lugares de pesos w ≠ v cambia la suma en (we + vd) − (wd + ve) = (w − v)(e − d).","Factoriza",[["Un intercambio cambia la suma en (w + v)(e − d).","Factoriza con cuidado: we − wd + vd − ve = (w − v)(e − d)."],["Un intercambio nunca cambia la suma.","La prueba del nueve no ve los intercambios; los pesos los hacen visibles."]]],
  ["Ambos factores están entre −10 y 10 y no son 0, así que 11 ∤ (w − v)(e − d): la suma se sale del 0.","Otra vez el Lema 5.4",[["w − v podría ser 11.","Los pesos de 1 a 10 difieren a lo más en 9."],["e − d podría ser 0.","Los dígitos intercambiados son distintos."]]]],
 kevin:["¿Por qué el ISBN usa 11, al precio de un símbolo extra X?","11 es primo, así que un producto de dos números distintos de cero y menores que 11 nunca es múltiplo de 11. X representa el valor de control 10.",[["Porque 11 tiene dos dígitos.","Lo que importa es que sea primo: en el reloj de 10, 2 · 5 ≡ 0."]]],
 dist:"Un error de tecleo o un intercambio cambia la suma ponderada en un producto de dos números, cada uno distinto de cero y menor que 11. Como 11 es primo, ese producto nunca es múltiplo de 11, así que la suma ya no puede caer en 0."},

{id:"n6u",chn:6,ref:"Teorema 6.9",title:"Lo que se le escapa al código de barras",method:"Unidades en el reloj de 10",
 stmt:"El UPC detecta todo error de tecleo en un solo dígito. Detecta un intercambio de dos dígitos vecinos d y e salvo que d − e = ±5.",given:"Los pesos del UPC alternan 3, 1, 3, 1, …; válido significa que la suma ponderada es ≡ 0 (mod 10)",
 steps:[
  ["Un error de tecleo cambia la suma en w(d′ − d), con w = 1 o 3.","Solo cambia un término, y los pesos son 1 y 3",[["Un error de tecleo cambia la suma en 10(d′ − d).","Los pesos son 1 y 3."],["Un error de tecleo cambia la suma en d′ + d.","Cambio = nuevo − viejo = w(d′ − d)."]]],
  ["mcd(w, 10) = 1, así que w(d′ − d) ≡ 0 obliga a que d′ ≡ d (mod 10).","Cancelar, reparado (Corolario 6.6)",[["w(d′ − d) ≡ 0 obliga a que d′ ≡ d para cualquier peso w.","Con w = 2: 2 · 5 ≡ 0. Para cancelar hace falta mcd(w, 10) = 1."],["3 es primo, así que podemos cancelarlo.","La razón es que mcd(3, 10) = 1, no que 3 sea primo."]]],
  ["Dos dígitos distintos de 0 a 9 nunca son congruentes módulo 10, así que se detecta todo error de tecleo.","Dos dígitos difieren a lo más en 9",[["Dos dígitos podrían diferir en 10.","Los dígitos van de 0 a 9."],["Todo error de tecleo cambia la suma en 10.","La cambia en w(d′ − d), que nunca es múltiplo de 10."]]],
  ["Un intercambio de vecinos cambia la suma en (3 − 1)(e − d) = 2(e − d), o en −2(e − d).","La misma factorización que para el ISBN, con pesos 3 y 1",[["Un intercambio cambia la suma en 4(e − d).","El factor es (3 − 1), no (3 + 1)."],["Un intercambio cambia la suma en 3(e − d).","Factoriza: (w − v)(e − d) con w − v = ±2."]]],
  ["10 | 2(e − d) exactamente cuando 5 | e − d. Para dígitos distintos, eso significa e − d = ±5.","Divide entre 2; los dígitos difieren a lo más en 9",[["10 | 2(e − d) exactamente cuando 10 | e − d.","El 2 pone un factor de 10, así que basta con 5 | e − d."],["Así que nunca se escapa ningún intercambio.","Intercambia 0 y 5: el cambio es ±10 ≡ 0."]]]],
 kevin:["Da un intercambio de vecinos que se le escapa al código de barras.","27 se vuelve 72: los dígitos difieren en 5.",[["12 se vuelve 21.","El cambio es ±2, que no es ≡ 0 módulo 10: detectado."]]],
 dist:"Un error de tecleo multiplica el cambio por 1 o por 3, que no comparten nada con 10, así que el cambio nunca desaparece. Un intercambio de vecinos multiplica el cambio por 2, que comparte un factor con 10, así que se escapan los dígitos que difieren en 5."},

/* ---------- Chapter 7 ---------- */
{id:"n6l",chn:6,ref:"Misión secundaria",title:"Luhn atrapa todo error de tecleo",method:"Revisa una lista finita",
 stmt:"En la prueba de Luhn, cambiar un dígito siempre cambia el total módulo 10, así que se detecta todo error en un solo dígito.",given:"Un número cuyo total de Luhn es ≡ 0 (mod 10), y un dígito d tecleado como d′ ≠ d. Los lugares sin duplicar suman d; los duplicados suman D(d) = 2d, menos 9 cuando 2d ≥ 10",
 steps:[
  ["Solo cambia el lugar del error: total nuevo − total viejo = f(d′) − f(d), donde f(d) es d o D(d) según el lugar.","Todos los demás dígitos y sus lugares siguen iguales",[["Cambian todos los lugares, porque el patrón de duplicar se corre.","Qué lugares se duplican depende de su posición desde la derecha, y un error de tecleo no mueve ninguna posición."],["El total cambia en d′ − d en cualquier lugar.","En un lugar duplicado cambia en D(d′) − D(d), no en d′ − d."]]],
  ["En un lugar sin duplicar, el cambio es d′ − d: entre −9 y 9, y no es 0.","Dos dígitos distintos de 0 a 9 difieren en 1 a 9",[["El cambio puede ser 10.","Los dígitos van de 0 a 9, así que difieren a lo más en 9."],["El cambio siempre es par.","3 y 4 difieren en 1."]]],
  ["D manda 0, 1, …, 9 a 0, 2, 4, 6, 8, 1, 3, 5, 7, 9: diez dígitos distintos.","Revisa los diez casos: 2d para d ≤ 4 y 2d − 9 para d ≥ 5",[["D manda 5 a 10.","Un dígito duplicado de 10 o más suma sus dos cifras: 10 → 1."],["D manda dos dígitos al mismo valor, como duplicar en el reloj de 10.","Duplicar a secas manda 0 y 5 a 0 (2 no es unidad módulo 10), pero la regla de restar 9 lo arregla: D(5) = 1."]]],
  ["Así que en un lugar duplicado, D(d′) ≠ D(d), y el cambio D(d′) − D(d) está entre −9 y 9, y no es 0.","D le da a cada dígito un dígito distinto (la línea anterior)",[["En un lugar duplicado, algunos errores se escapan.","D toca cada dígito exactamente una vez, así que un dígito distinto siempre da un valor distinto."],["En un lugar duplicado el cambio es 2(d′ − d), múltiplo de 10 cuando d′ − d = 5.","Eso es duplicar a secas; con la regla de restar 9, D(5) − D(0) = 1."]]],
  ["En los dos casos el total se mueve de 1 a 9 hacia arriba o hacia abajo, así que ya no es ≡ 0 (mod 10): se detecta el error.","Ningún número de 1 a 9 es múltiplo de 10",[["El total puede moverse 10 y caer otra vez en 0.","El cambio mide a lo más 9."],["Solo se detectan los errores en lugares sin duplicar.","Las dos líneas anteriores cubren los dos tipos de lugar."]]]],
 kevin:["¿La prueba de Luhn detecta todo intercambio de dos dígitos vecinos?","No: 09 ↔ 90 se escapa, porque 0 + D(9) = 9 = 9 + D(0). Todos los demás intercambios de vecinos se detectan.",[["Sí, todos.","Intercambiar 0 y 9 deja igual el total: 0 + D(9) = 9 + D(0) = 9."],["Nunca se detecta ningún intercambio.","1 + D(2) = 5 se vuelve 2 + D(1) = 4 tras el intercambio."]]],
 dist:"Un error cambia un solo término; un dígito sin duplicar lo mueve de 1 a 9, y duplicar-y-sumar da diez valores distintos, así que un dígito duplicado también lo mueve de 1 a 9: nunca un múltiplo de 10."},

{id:"n7c",chn:7,ref:"Teorema 7.2",title:"Teorema Chino del Resto",method:"Constrúyelo con Bézout",
 stmt:"Si mcd(m, n) = 1, entonces para todos a y b el sistema x ≡ a (mod m), x ≡ b (mod n) tiene solución, y dos soluciones cualesquiera son congruentes módulo mn.",given:"mcd(m, n) = 1",
 steps:[
  ["Bézout da mu + nv = 1 para algunos enteros u, v.","Teorema 3.2, ya que mcd(m, n) = 1",[["mu + nv = mn.","Bézout produce el mcd, que es 1."],["m + n = 1.","Bézout necesita coeficientes: 3 · 3 − 2 · 4 = 1."]]],
  ["nv = 1 − mu es ≡ 1 (mod m) y ≡ 0 (mod n). Y mu es ≡ 0 (mod m) y ≡ 1 (mod n).","Lee mu + nv = 1 en cada reloj",[["nv ≡ 0 (mod m).","nv = 1 − mu, que es 1 más que un múltiplo de m."],["mu ≡ 1 (mod m).","mu es múltiplo de m, así que mu ≡ 0 (mod m)."]]],
  ["x = a · nv + b · mu es ≡ a · 1 + b · 0 = a (mod m) y ≡ a · 0 + b · 1 = b (mod n).","Reglas del reloj (Teorema 6.2)",[["x = a + b funciona.","Módulo m eso da a + b, no a."],["x = ab funciona.","Módulo m eso da ab, no a."]]],
  ["Si x y x′ resuelven ambos el sistema, entonces m | x − x′ y n | x − x′, así que mn | x − x′.","Lema 7.1 (dos relojes coinciden)",[["…así que x = x′.","Hay muchas soluciones: súmale mn. Coinciden módulo mn."],["…así que m + n | x − x′.","El Lema 7.1 da mn."]]],
  ["Así que exactamente una solución está en 0, 1, …, mn − 1.","Cada clase módulo mn tiene exactamente un elemento en 0, …, mn − 1 (Teorema 6.1)",[["Así que hay exactamente mn soluciones en 0, …, mn − 1.","Todas las soluciones coinciden módulo mn: exactamente una de ellas está ahí."],["Así que no hay soluciones por encima de mn.","Súmale mn a una solución y obtienes otra."]]]],
 kevin:["¿Dónde importó que mcd(m, n) = 1?","Dos veces: en Bézout (primera línea) y en el Lema 7.1 (cuarta línea).",[["Solo en la última línea.","La última línea es conteo. La coprimalidad se usó en Bézout y en el Lema 7.1."]]],
 dist:"Bézout construye dos interruptores: uno que marca 1 en el primer reloj y 0 en el segundo, y otro al revés. Mézclalos con las marcas que quieres y obtienes una solución. Dos soluciones coinciden en ambos relojes, así que coinciden en el reloj grande."},

{id:"n7r",chn:7,ref:"Teorema 7.3",title:"Leer dos relojes",method:"Dos direcciones, con Bézout",
 stmt:"Sean g = mcd(m, n), L = mcm(m, n). El sistema x ≡ a (mod m), x ≡ b (mod n) tiene solución si y solo si g | a − b, y en ese caso sus soluciones son exactamente una clase módulo L.",given:"m, n > 0 y enteros a, b",
 steps:[
  ["Si x resuelve ambas, entonces g | x − a y g | x − b, así que g | (x − b) − (x − a) = a − b.","g divide a m y a n; un divisor común de dos números divide a su diferencia",[["…así que g = a − b.","Divide, no es igual."],["…así que g | a + b.","La diferencia: (x − b) − (x − a) = a − b."]]],
  ["Recíprocamente, supongamos que a − b = gk, y Bézout da mu + nv = g.","Teorema 3.2",[["Recíprocamente, Bézout da mu + nv = 1.","Solo cuando g = 1. En general, Bézout produce g."],["Recíprocamente, supongamos que a = b.","Solo sabemos que g | a − b."]]],
  ["Pon x = a − muk. Entonces x ≡ a (mod m).","muk es múltiplo de m",[["Pon x = a + b.","Eso no es una solución en general."],["Pon x = a − mu.","Escala por k: x = a − muk."]]],
  ["x − b = gk − muk = (g − mu)k = nvk, así que x ≡ b (mod n).","a − b = gk y g − mu = nv",[["x − b = gk, así que x ≡ b.","No olvides el −muk."],["x − b = muk.","x − b = (a − b) − muk = gk − muk."]]],
  ["Dos soluciones difieren en un múltiplo común de m y n, o sea, en un múltiplo de L, y sumar un múltiplo de L mantiene una solución como solución. Así que las soluciones son una clase módulo L.","Teorema 2.1 (múltiplos comunes)",[["Dos soluciones difieren en un múltiplo de mn.","Solo cuando g = 1. En general, en un múltiplo de L = mcm(m, n)."],["La solución es única.","Única módulo L, no como entero."]]]],
 kevin:["¿Tiene solución x ≡ 1 (mod 4), x ≡ 0 (mod 6)?","No: mcd(4, 6) = 2 no divide a 1 − 0.",[["Sí, por el Teorema Chino del Resto.","El Teorema Chino del Resto necesita módulos coprimos, y 4 y 6 comparten el 2."]]],
 dist:"Cualquier divisor común de los dos relojes divide la distancia entre las metas, así que esa distancia tiene que ser múltiplo del mcd. Cuando lo es, Bézout construye una solución, y las soluciones se repiten exactamente cada mínimo común múltiplo."},

{id:"n7m",chn:7,ref:"Corolario 7.4",title:"Muchos relojes",method:"Inducción",
 stmt:"Si m₁, …, mᵣ son coprimos dos a dos, el sistema x ≡ aᵢ (mod mᵢ), i = 1, …, r, tiene exactamente una solución módulo m₁m₂⋯mᵣ.",given:"mcd(mᵢ, mⱼ) = 1 siempre que i ≠ j",
 steps:[
  ["Inducción sobre r (para r = 1 no hay nada que demostrar). Supón que las primeras r − 1 congruencias equivalen a una congruencia x ≡ c (mod M), con M = m₁⋯mᵣ₋₁.","Hipótesis de inducción",[["Supón el resultado para todo r.","Eso es circular: supón r − 1 y luego demuestra r."],["Supón M = m₁ + ⋯ + mᵣ₋₁.","El módulo combinado es el producto."]]],
  ["mcd(M, mᵣ) = 1: un primo que dividiera a ambos dividiría a algún mᵢ con i < r, y también a mᵣ.","Lema 5.4, y los módulos son coprimos dos a dos",[["mcd(M, mᵣ) = 1 porque ningún primo divide a todos m₁, …, mᵣ.","Eso no basta: prueba con 4, 6, 9."],["mcd(M, mᵣ) = mᵣ.","mᵣ es coprimo con cada mᵢ."]]],
  ["Aplica el Teorema 7.2 a x ≡ c (mod M) y x ≡ aᵣ (mod mᵣ): exactamente una solución módulo Mmᵣ = m₁⋯mᵣ.","Teorema Chino del Resto",[["Aplica el Teorema 7.2 a las r congruencias a la vez.","El Teorema 7.2 maneja dos a la vez; por eso usamos inducción."],["Multiplica las soluciones.","Las soluciones se combinan con el Teorema Chino del Resto, no multiplicándolas."]]]],
 kevin:["¿Por qué importa el “dos a dos”? Prueba con 4, 6, 9.","Ningún primo divide a los tres, pero 4 y 6 comparten el 2: x ≡ 1 (mod 4), x ≡ 0 (mod 6) no tiene solución.",[["No importa.","4, 6, 9 muestra que el sistema puede fallar."]]],
 dist:"Combina los relojes de dos en dos. Los relojes que no comparten ningún primo entre sí tampoco comparten ninguno con el producto de los demás, así que el Teorema Chino del Resto se sigue aplicando hasta que queda un solo reloj grande."},

{id:"n7p",chn:7,ref:"Proposición 7.5",title:"Parejas de posiciones",method:"Aplica el Teorema 7.3",
 stmt:"Una posición del Tzolk’in t (0 a 259) y una posición del Haab’ h (0 a 364) caen alguna vez el mismo día si y solo si t ≡ h (mod 5).",given:"Ambas cuentas empiezan en el día 0",
 steps:[
  ["El día x muestra la pareja (x mod 260, x mod 365).","Ambas cuentas empiezan el mismo día 0",[["Solo el día 0 muestra ambas posiciones.","Cada día x muestra una posición en cada carátula."],["El día x muestra x mod 18980.","Esa es la Rueda Calendárica combinada. Necesitamos las dos carátulas."]]],
  ["t y h caen el mismo día exactamente cuando el sistema x ≡ t (mod 260), x ≡ h (mod 365) tiene solución.","Replantea la pregunta",[["…exactamente cuando t = h.","Las posiciones pueden ser distintas: el día 300 muestra (40, 300)."],["…exactamente cuando 260 | h − t.","Usa ambas congruencias; la prueba involucra el mcd."]]],
  ["mcd(260, 365) = 5.","260 = 2² · 5 · 13 y 365 = 5 · 73",[["mcd(260, 365) = 1.","Ambos terminan en 0 o 5: 5 divide a ambos."],["mcd(260, 365) = 65.","13 no divide a 365 = 5 · 73."]]],
  ["Por el Teorema 7.3, hay solución exactamente cuando 5 | t − h, es decir, t ≡ h (mod 5).","Leer dos relojes",[["Por el Teorema Chino del Resto siempre hay solución.","Ese teorema necesita mcd 1; aquí el mcd es 5."],["…exactamente cuando 5 | t + h.","La prueba es sobre la diferencia."]]]],
 kevin:["¿Cuántas de las 260 × 365 parejas llegan a ocurrir?","Una de cada cinco: 260 · 365 / 5 = 18,980 parejas, la Rueda Calendárica.",[["Las 94,900 parejas.","Solo las parejas con t ≡ h (mod 5)."]]],
 dist:"Un día muestra una posición en cada carátula, así que una pareja de posiciones ocurre exactamente cuando dos condiciones de reloj se pueden cumplir a la vez. Las dos carátulas comparten el factor 5, así que las posiciones tienen que coincidir en el reloj de 5."},

{id:"n7k",chn:7,ref:"Misión secundaria",title:"Partir un reloj",method:"Uno a uno, luego contar",
 stmt:"Si mcd(m, n) = 1, entonces x ↦ (x mod m, x mod n) empareja uno a uno las marcas del reloj de mn con los pares de marcas, y sumar o multiplicar marcas es sumar o multiplicar los pares, una carátula a la vez.",given:"mcd(m, n) = 1; partir(x) = (x mod m, x mod n) para cada marca x = 0, 1, …, mn − 1",
 steps:[
  ["Hay mn marcas y mn pares.","m opciones en la primera carátula por n en la segunda",[["Hay mn marcas y m + n pares.","Los pares se multiplican: cada una de las m primeras marcas va con cada una de las n segundas."],["Hay más marcas que pares.","Las dos cuentas dan mn."]]],
  ["Si partir(x) = partir(y), entonces m | x − y y n | x − y.","Misma marca, misma clase (Teorema 6.1), en cada carátula",[["Si partir(x) = partir(y), entonces x = y de una vez.","Por ahora solo sabemos algo de las dos carátulas chicas."],["Si partir(x) = partir(y), entonces m | x + y.","Misma marca significa que la diferencia es múltiplo, no la suma."]]],
  ["Así que mn | x − y, y como x e y son marcas de 0 a mn − 1, x = y.","Dos relojes coinciden (Lema 7.1), y |x − y| < mn",[["Así que mn | x − y solo si m y n son primos.","El Lema 7.1 solo necesita mcd(m, n) = 1."],["Así que x − y = mn.","|x − y| < mn, así que el único múltiplo de mn que puede ser es 0."]]],
  ["Marcas distintas dan pares distintos, y hay tantos pares como marcas, así que cada par se alcanza exactamente una vez.","Palomar: una función uno a uno entre dos conjuntos finitos del mismo tamaño no deja nada sin tocar",[["Algunos pares se alcanzan dos veces.","La línea anterior muestra que dos marcas nunca comparten par."],["Algunos pares nunca se alcanzan.","mn marcas distintas dan mn pares distintos, y solo hay mn pares."]]],
  ["partir(x + y) = partir(x) + partir(y) y partir(xy) = partir(x) · partir(y), una carátula a la vez.","Reglas del reloj (Teorema 6.2), en el reloj de m y en el reloj de n",[["partir(xy) = partir(x) + partir(y).","Los productos van a productos: en cada carátula, xy ≡ (x mod m)(y mod m)."],["Esto solo funciona para la suma.","El Teorema 6.2 cubre también los productos."]]]],
 kevin:["¿Qué falla si partes el reloj de 24 en un reloj de 4 y uno de 6?","mcd(4, 6) = 2: 0 y 12 dan los dos el par (0, 0), y un par como (0, 1) nunca se alcanza.",[["Nada: 4 · 6 = 24.","Las cuentas coinciden, pero 0 y 12 comparten el par (0, 0), porque 12 es múltiplo de 4 y de 6."]]],
 dist:"Si dos marcas se ven iguales en las dos carátulas chicas, ser coprimos obliga a que sean la misma marca; así las mn marcas llenan los mn pares exactamente una vez, y las reglas del reloj funcionan en cada carátula por separado."},

{id:"n7s",chn:7,ref:"Proposición 7.6",title:"Las soluciones se multiplican",method:"Divide el reloj",
 stmt:"Sean mcd(m, n) = 1 y f(x) un polinomio con coeficientes enteros. Si f(x) ≡ 0 tiene s soluciones en el reloj de m y t en el reloj de n, tiene exactamente st soluciones en el reloj de mn.",given:"mcd(m, n) = 1",
 steps:[
  ["mn | f(x) exactamente cuando m | f(x) y n | f(x).","Lema 7.1 para una dirección, Cajas de cajas para la otra",[["mn | f(x) exactamente cuando m | f(x).","Hacen falta tanto m como n."],["mn | f(x) exactamente cuando m + n | f(x).","El producto mn."]]],
  ["Que m | f(x) depende solo de x mod m.","Reglas del reloj: x ≡ x′ (mod m) da f(x) ≡ f(x′) (mod m)",[["Depende solo de x mod mn.","Cierto pero más débil: basta con x mod m."],["Depende del número x completo.","Las reglas del reloj nos dejan reemplazar x por su marca."]]],
  ["Así que x es solución módulo mn exactamente cuando su pareja de marcas (x mod m, x mod n) es (una solución módulo m, una solución módulo n).","Las dos líneas anteriores",[["…exactamente cuando x mod m = x mod n.","Las marcas pueden ser distintas; cada una tiene que ser solución en su propio reloj."],["…exactamente cuando x es solución módulo m.","Ambos relojes."]]],
  ["Hay s · t parejas así, y cada pareja es exactamente una marca del reloj de mn.","Teorema Chino del Resto (Teorema 7.2)",[["Hay s + t parejas así.","Los pares se multiplican: s opciones por t opciones."],["Algunas parejas no son ninguna marca del reloj de mn.","Cada pareja es exactamente una marca (Teorema 7.2)."]]]],
 kevin:["x² ≡ 1 tiene 2 soluciones módulo 3 y 2 módulo 5. ¿Cuántas módulo 15?","2 · 2 = 4: son 1, 4, 11 y 14.",[["2: solo 1 y 14.","4² = 16 ≡ 1 y 11² = 121 ≡ 1 (mod 15) también."]]],
 dist:"Un número resuelve la ecuación en el reloj grande exactamente cuando la resuelve en cada reloj chico, y ahí solo importan sus marcas. El Teorema Chino del Resto empareja cada pareja de marcas chicas con exactamente una marca grande, así que las cantidades se multiplican."},

{id:"n7f",chn:7,ref:"Corolario 7.7",title:"Cuatro raíces cuadradas de 1",method:"Cuenta con la Proposición 7.6",
 stmt:"Si p y q son primos impares distintos, entonces x² ≡ 1 tiene exactamente cuatro soluciones módulo pq.",given:"p ≠ q primos impares",
 steps:[
  ["En el reloj de p, x² ≡ 1 significa p | (x − 1)(x + 1), así que x ≡ 1 o x ≡ −1.","Lema 5.4 (Capítulo 6, problema de Navegante 3)",[["x² ≡ 1 significa x ≡ 1.","x ≡ −1 también funciona: (−1)² = 1."],["x² ≡ 1 tiene p soluciones.","El Lema 5.4 deja solo dos."]]],
  ["1 ≢ −1 (mod p), porque p ∤ 2.","p es impar",[["1 ≡ −1 en todo reloj.","Solo en el reloj de 2."],["1 ≢ −1 just because p > 1.","Para p = 2 coinciden. La razón es que p es impar."]]],
  ["Así que x² ≡ 1 tiene exactamente dos soluciones módulo p, y del mismo modo exactamente dos módulo q.","Las dos líneas anteriores",[["…exactamente una solución.","Dos: 1 y −1."],["…exactamente cuatro soluciones módulo p.","El cuatro sale de combinar dos relojes."]]],
  ["Por la Proposición 7.6, x² ≡ 1 tiene 2 · 2 = 4 soluciones módulo pq: las parejas (±1, ±1).","mcd(p, q) = 1 para primos distintos",[["Tiene 2 soluciones módulo pq: 1 y −1.","Las parejas mixtas (1, −1) y (−1, 1) dan dos más."],["Tiene 4 soluciones porque pq tiene cuatro divisores.","La cantidad sale de las parejas de soluciones (Proposición 7.6)."]]]],
 kevin:["4² ≡ 1 (mod 15). ¿Qué te da esta raíz extra?","15 divide a (4 − 1)(4 + 1) pero a ninguno de los factores, así que mcd(4 − 1, 15) = 3 es un factor de 15.",[["Nada: es una coincidencia.","Una raíz cuadrada rara de 1 abre el módulo en dos."]]],
 dist:"En cada reloj primo solo 1 y menos 1 elevados al cuadrado dan 1, y son distintos porque el primo es impar. Emparejar las opciones en dos relojes da cuatro marcas en el reloj grande."},

/* ---------- Chapter 8 ---------- */
{id:"n8h",chn:8,ref:"Lema 8.1",title:"Toda lámpara vuelve a casa",method:"Palomar",
 stmt:"Si mcd(a, m) = 1, existe un k ≥ 1 con aᵏ ≡ 1 (mod m).",given:"mcd(a, m) = 1",
 steps:[
  ["Las potencias a, a², …, aᵐ⁺¹ son m + 1 números en un reloj con m marcas, así que aⁱ ≡ aʲ para algunos i < j.","Principio del palomar",[["…así que todas caen en marcas distintas.","m + 1 números en m marcas: dos tienen que compartir."],["…así que aᵐ ≡ 1.","El palomar da dos potencias iguales, no esto."]]],
  ["a tiene inverso módulo m, y aⁱ también.","mcd(a, m) = 1 (Teorema 6.5)",[["a tiene inverso porque a ≢ 0.","En el reloj de 4, 2 ≢ 0 no tiene inverso."],["a ≡ 1.","No hace falta, y casi siempre es falso."]]],
  ["Cancela aⁱ en aⁱ · 1 ≡ aⁱ · aʲ⁻ⁱ: aʲ⁻ⁱ ≡ 1, con k = j − i ≥ 1.","Cancelar, reparado (Corolario 6.6)",[["Divide: aʲ/aⁱ = 1.","En el reloj, se cancela con un inverso. aʲ ≡ aⁱ no significa igual."],["Resta: aʲ − aⁱ ≡ 0, así que a ≡ 1.","Mejor cancela aⁱ."]]]],
 kevin:["¿Por qué tiene que ser mcd(a, m) = 1? Prueba a = 2, m = 4.","2, 4 ≡ 0, 0, 0, …: ninguna potencia es 1. Sin inverso, el paso de cancelar falla.",[["No importa.","Las potencias de 2 módulo 4 se atoran en 0."]]],
 dist:"Enciende la lámpara más veces que las marcas del reloj, y dos destellos tienen que caer en la misma marca. Como a se puede deshacer, cancela los destellos anteriores: la distancia entre ellos lleva la lámpara de vuelta a casa, al 1."},

{id:"n8o",chn:8,ref:"Teorema 8.2",title:"En casa justo en los múltiplos del orden",method:"Algoritmo de la división y minimalidad",
 stmt:"Sea d = ordₘ(a). Entonces aᵏ ≡ 1 (mod m) si y solo si d | k. Más en general, aᵏ ≡ aˡ exactamente cuando k ≡ l (mod d).",given:"mcd(a, m) = 1; d es el menor k ≥ 1 con aᵏ ≡ 1",
 steps:[
  ["Si k = dq, entonces aᵏ = (aᵈ)^q ≡ 1^q = 1.","Regla del reloj para potencias (Teorema 6.2); receta de mesa Una lámpara en casa se queda en casa",[["aᵏ = aᵈ · q ≡ q.","(aᵈ)^q es una potencia, no un producto por q."],["aᵏ ≡ 1 porque k es grande.","El tamaño no tiene nada que ver."]]],
  ["Recíprocamente, supongamos que aᵏ ≡ 1, y divide: k = dq + r con 0 ≤ r < d.","Algoritmo de la división (Teorema 1.1)",[["Recíprocamente, k = d.","k puede ser 2d, 3d, …: divide."],["Recíprocamente, divide d entre k.","Divide k entre d."]]],
  ["1 ≡ aᵏ = (aᵈ)^q · aʳ ≡ aʳ.","Reglas del reloj",[["1 ≡ aᵏ = aᵈ · aʳ.","aᵏ = (aᵈ)^q · aʳ, y (aᵈ)^q ≡ 1."],["aʳ ≡ 0.","aʳ es una unidad; es ≡ 1."]]],
  ["aʳ ≡ 1 con 0 ≤ r < d, y d es el menor exponente positivo con esa propiedad, así que r = 0: d | k.","Definición de orden",[["Así que r = 1.","a¹ ≡ 1 solo si a ≡ 1."],["Así que d = r.","r < d."]]],
  ["Para k ≥ l: aᵏ ≡ aˡ exactamente cuando aᵏ⁻ˡ ≡ 1, exactamente cuando d | k − l.","Cancela aˡ (una unidad) y luego usa la primera parte",[["aᵏ ≡ aˡ exactamente cuando k = l.","Los exponentes viven en el reloj de d: 2³ ≡ 2⁰ (mod 7)."],["aᵏ ≡ aˡ exactamente cuando m | k − l.","El reloj de los exponentes tiene d marcas, no m."]]]],
 kevin:["ord₇(2) = 3. ¿Es 2²⁰²⁶ ≡ 1 (mod 7)?","No: 2026 = 3 · 675 + 1, así que 2²⁰²⁶ ≡ 2.",[["Sí, porque 2026 es par.","El orden es 3, no 2."]]],
 dist:"Todo múltiplo del orden lleva la lámpara a casa, porque casa elevada a cualquier potencia es casa. Cualquier otro exponente deja un residuo menor que el orden, y la lámpara volvería a casa antes, cosa que el orden prohíbe."},

{id:"n8f",chn:8,ref:"Teorema 8.3",title:"El pequeño teorema de Fermat",method:"Revuelve las marcas",
 stmt:"Si p es primo y p ∤ a, entonces a^(p−1) ≡ 1 (mod p). Para todo entero a, aᵖ ≡ a (mod p).",given:"p es primo",
 steps:[
  ["Supongamos que p ∤ a. Ninguno de a, 2a, …, (p − 1)a es ≡ 0 (mod p).","Lema 5.4: p no divide ni a i ni a a",[["Algún ia es ≡ 0.","Entonces p dividiría a i o a a."],["Son ≡ 1, 2, …, p − 1 en ese orden.","El orden cambia: módulo 7, 3 · 1 = 3, 3 · 2 = 6, 3 · 3 ≡ 2, …"]]],
  ["No hay dos congruentes: ia ≡ ja da i ≡ j.","Cancela a (Corolario 6.6)",[["Dos de ellos podrían ser congruentes.","Cancela a: entonces i ≡ j."],["ia ≡ ja da a ≡ 1.","Cancela a, no i."]]],
  ["Así que a, 2a, …, (p − 1)a caen en las marcas 1, 2, …, p − 1 en algún orden.","p − 1 marcas distintas de cero y distintas entre sí, de p − 1 posibles",[["…caen en 0, …, p − 1.","Ninguno cae en 0."],["…caen en algunas de las marcas.","p − 1 marcas distintas entre p − 1: todas."]]],
  ["Multiplica cada lista: a^(p−1) · (p − 1)! ≡ (p − 1)! (mod p).","Reglas del reloj; los mismos factores en otro orden",[["a · (p − 1)! ≡ (p − 1)!.","Hay p − 1 factores a."],["a^(p−1) + (p − 1)! ≡ (p − 1)!.","Multiplica las listas, no las sumes."]]],
  ["p ∤ (p − 1)!, así que cancélalo: a^(p−1) ≡ 1.","Lema 5.4 y Corolario 6.6",[["Divide entre (p − 1)! porque no es 0.","En el reloj cancelamos porque mcd((p − 1)!, p) = 1."],["(p − 1)! ≡ 0.","Ninguno de sus factores es múltiplo de p."]]],
  ["Multiplica por a: aᵖ ≡ a. Si p | a, ambos lados son ≡ 0, así que aᵖ ≡ a para todo a.","Reglas del reloj",[["aᵖ ≡ 1 para todo a.","Para a = p, aᵖ ≡ 0."],["aᵖ ≡ a solo cuando p ∤ a.","Cuando p | a, ambos lados son 0, así que también se cumple."]]]],
 kevin:["¿Dónde usa la demostración que p es primo?","En el Lema 5.4 y al cancelar. En el reloj de 4, 3³ = 27 ≡ 3, no 1.",[["Solo en el nombre.","Prueba m = 4: 3³ ≢ 1."]]],
 dist:"Multiplicar cada marca distinta de cero por a solo revuelve las marcas. Así que el producto de todas es el mismo antes y después, salvo por p − 1 factores a de más, que tienen que multiplicarse a 1."},

{id:"n8e",chn:8,ref:"Corolario 8.4",title:"El reloj de los exponentes",method:"Combina Fermat y el orden",
 stmt:"Si p ∤ a, entonces ordₚ(a) divide a p − 1, y aᵏ ≡ aʳ (mod p) siempre que k ≡ r (mod p − 1).",given:"p es primo y p ∤ a",
 steps:[
  ["a^(p−1) ≡ 1 (mod p).","Fermat (Teorema 8.3)",[["aᵖ ≡ 1.","aᵖ ≡ a."],["a^(p−1) ≡ 0.","p ∤ a."]]],
  ["Así que ordₚ(a) divide a p − 1.","Teorema 8.2",[["Así que ordₚ(a) = p − 1.","Divide, no es igual: ord₇(2) = 3."],["Así que p − 1 divide a ordₚ(a).","Al revés."]]],
  ["Si k ≡ r (mod p − 1), entonces el orden divide a p − 1, que divide a k − r, así que aᵏ ≡ aʳ.","Cajas de cajas; Teorema 8.2",[["Si k ≡ r (mod p), entonces aᵏ ≡ aʳ.","Los exponentes viven en el reloj de p − 1."],["Si k = r + 1, entonces aᵏ ≡ aʳ.","Solo cuando a ≡ 1."]]]],
 kevin:["Calcula 2²⁰²⁶ mod 13.","2026 ≡ 10 (mod 12), así que 2²⁰²⁶ ≡ 2¹⁰ = 1024 ≡ 10.",[["2026 ≡ 11 (mod 13), así que 2²⁰²⁶ ≡ 2¹¹.","Los exponentes se reducen módulo p − 1 = 12, no módulo 13."]]],
 dist:"Fermat manda toda lámpara a casa después de p − 1 destellos, así que su orden divide a p − 1. Los exponentes que difieren en un múltiplo de p − 1 difieren en un múltiplo del orden, así que caen en la misma marca."},

{id:"n8m",chn:8,ref:"Proposición 8.5",title:"−1 tiene raíz cuadrada solo en el Libro",method:"Órdenes",
 stmt:"Si p es un primo impar y x² ≡ −1 (mod p) tiene solución, entonces p ≡ 1 (mod 4).",given:"p es un primo impar y x² ≡ −1 (mod p)",
 steps:[
  ["x⁴ = (x²)² ≡ (−1)² = 1, así que ord(x) divide a 4.","Reglas del reloj; Teorema 8.2",[["x⁴ ≡ −1.","(−1)² = 1."],["ord(x) = 2.","x² ≡ −1, que no es 1 en un reloj primo impar."]]],
  ["ord(x) no es 1 ni 2, porque x² ≡ −1 ≢ 1 (p ≠ 2).","Si ord(x) dividiera a 2, entonces x² ≡ 1",[["ord(x) podría ser 2.","Entonces x² ≡ 1, pero x² ≡ −1, y 1 ≢ −1 para p impar."],["ord(x) = 3.","3 no divide a 4."]]],
  ["Así que ord(x) = 4.","Los divisores de 4 son 1, 2 y 4",[["Así que ord(x) = 8.","El orden divide a 4."],["Así que ord(x) = p − 1.","No necesariamente: ord(x) = 4."]]],
  ["4 | p − 1, así que p ≡ 1 (mod 4).","Corolario 8.4: el orden divide a p − 1",[["p − 1 | 4.","Al revés: 4 divide a p − 1."],["p = 5.","13 y 17 también funcionan."]]]],
 kevin:["¿Por qué la demostración necesita p impar?","En el reloj de 2, −1 ≡ 1, así que x = 1 resuelve x² ≡ −1 y su orden es 1, no 4.",[["No lo necesita.","Mod 2, 1² ≡ −1."]]],
 dist:"Una raíz cuadrada de menos uno vuelve a casa después de exactamente cuatro destellos, nunca menos, porque menos uno no es uno en un reloj impar. Todo orden divide a p − 1, así que cuatro divide a p − 1."},

{id:"n8p",chn:8,ref:"Teorema 8.6",title:"Contar unidades",method:"Cuenta y luego divide el reloj",
 stmt:"(a) φ(pᵉ) = pᵉ − pᵉ⁻¹ para un primo p. (b) Si mcd(m, n) = 1, entonces φ(mn) = φ(m)φ(n).",given:"φ(m) cuenta las marcas 1, …, m que son unidades módulo m (mcd 1 con m)",
 steps:[
  ["(a) mcd(x, pᵉ) > 1 exactamente cuando p | x.","El único primo que divide a pᵉ es p (Teorema 5.5)",[["mcd(x, pᵉ) > 1 exactamente cuando pᵉ | x.","Basta con p | x: mcd(3, 9) = 3."],["mcd(x, pᵉ) > 1 exactamente cuando x es primo.","6 y 4 comparten el factor 2."]]],
  ["Entre 1, …, pᵉ hay pᵉ/p = pᵉ⁻¹ múltiplos de p, así que φ(pᵉ) = pᵉ − pᵉ⁻¹.","Uno de cada p números es múltiplo de p",[["…así que φ(pᵉ) = pᵉ − p.","Hay pᵉ⁻¹ múltiplos de p, no p: φ(8) = 8 − 4 = 4."],["…así que φ(pᵉ) = pᵉ − 1.","Solo para e = 1."]]],
  ["(b) mcd(m, n) = 1, así que cada marca x del reloj de mn es exactamente una pareja (x mod m, x mod n).","Teorema Chino del Resto",[["Cada marca x es exactamente una marca x mod m.","Parejas de marcas: una en cada reloj."],["Faltan algunas parejas.","Cada pareja se usa exactamente una vez (Teorema 7.2)."]]],
  ["mcd(x, mn) = 1 exactamente cuando mcd(x, m) = 1 y mcd(x, n) = 1.","Un primo divide a mn exactamente cuando divide a m o a n (Lema 5.4)",[["…exactamente cuando mcd(x, m) = 1 o mcd(x, n) = 1.","Hacen falta ambos: x = 2 en el reloj de 6."],["…siempre.","En el reloj de 6, 3 no es una unidad."]]],
  ["mcd(x, m) depende solo de x mod m, así que las unidades del reloj de mn son las parejas (unidad módulo m, unidad módulo n): hay φ(m)φ(n).","Forge lemma: gcd(x, m) = gcd(x − qm, m); counting pairs",[["…hay φ(m) + φ(n).","Los pares se multiplican."],["…así que φ(mn) = mn − m − n.","Cuenta pares: φ(m)φ(n)."]]]],
 kevin:["¿Por qué no podemos usar (b) para obtener φ(4) = φ(2)φ(2)?","mcd(2, 2) ≠ 1. De hecho φ(4) = 2, pero φ(2)² = 1.",[["Sí podemos.","φ(4) = 2 y φ(2)² = 1."]]],
 dist:"En un reloj de potencia de primo, las marcas que fallan son exactamente los múltiplos de p, una de cada p. En un reloj dividido, una marca es unidad exactamente cuando sus dos marcas chicas son unidades, así que las cantidades se multiplican."},

{id:"n8u",chn:8,ref:"Teorema 8.7",title:"El teorema de Euler",method:"Revuelve las unidades",
 stmt:"Si mcd(a, m) = 1, entonces a^φ(m) ≡ 1 (mod m). En particular, ordₘ(a) divide a φ(m).",given:"mcd(a, m) = 1; u₁, …, u_φ son las unidades módulo m",
 steps:[
  ["Cada auᵢ es una unidad.","Su inverso es uᵢ⁻¹a⁻¹, porque a es una unidad",[["Cada auᵢ es ≡ uᵢ.","Multiplicar por a mueve las marcas."],["auᵢ podría ser ≡ 0.","Un producto de unidades es una unidad, nunca 0."]]],
  ["Los auᵢ son todos distintos: auᵢ ≡ auⱼ da uᵢ ≡ uⱼ.","Cancela a (Corolario 6.6)",[["Dos de ellos podrían coincidir.","Cancela a."],["Vienen en el mismo orden que los uᵢ.","El orden cambia."]]],
  ["Así que au₁, …, au_φ es la lista de unidades en otro orden.","φ unidades distintas entre φ unidades",[["…es la lista de todas las marcas.","Solo las unidades."],["…es la mitad de las unidades.","Son las φ."]]],
  ["Multiplica todo: a^φ · U ≡ U, donde U = u₁⋯u_φ.","Reglas del reloj; los mismos factores en otro orden",[["a · U ≡ U.","Hay φ factores a."],["a^φ + U ≡ U.","Se multiplica, no se suma."]]],
  ["U es una unidad, así que cancélala: a^φ(m) ≡ 1. Entonces ordₘ(a) divide a φ(m).","Corolario 6.6; Teorema 8.2",[["U ≡ 1, así que a^φ ≡ 1.","U no tiene por qué ser 1. Mejor cancélala."],["Así que ordₘ(a) = φ(m).","Divide, no es igual: ord₁₅(2) = 4 y φ(15) = 8."]]]],
 kevin:["¿Es 2¹⁴ ≡ 1 (mod 15)?","No: 2⁴ ≡ 1 y 14 = 4 · 3 + 2, así que 2¹⁴ ≡ 4. El exponente correcto es φ(15) = 8, no 14.",[["Sí, por Fermat.","Fermat necesita un módulo primo, y 15 no es primo."]]],
 dist:"Multiplicar cada unidad por a solo revuelve las unidades. Al comparar los productos antes y después, los φ(m) factores a de más tienen que multiplicarse a 1."},

{id:"n8q",chn:8,ref:"Proposición 8.8",title:"Eleva al cuadrado y multiplica",method:"Desarrollo binario",
 stmt:"Si 2ᴸ ≤ k < 2ᴸ⁺¹, entonces aᵏ mod m se puede calcular con a lo más 2L multiplicaciones de números menores que m.",given:"2ᴸ ≤ k < 2ᴸ⁺¹",
 steps:[
  ["Escribe k en base 2: k = 2^i₁ + ⋯ + 2^iₛ con L = i₁ > ⋯ > iₛ ≥ 0, así que s ≤ L + 1.","Desarrollo binario; 2ᴸ ≤ k < 2ᴸ⁺¹",[["s = L.","s puede ser L + 1: 7 = 4 + 2 + 1 tiene L = 2 y s = 3."],["Escribe k en base 10.","Elevar al cuadrado duplica los exponentes, así que la base correcta es 2."]]],
  ["Calcular a², a⁴, …, a^(2ᴸ) toma L elevaciones al cuadrado.","Cada una es el cuadrado de la anterior",[["…toma 2ᴸ multiplicaciones.","Cada cuadrado es una multiplicación: L en total."],["…toma L² multiplicaciones.","Una por paso: L."]]],
  ["aᵏ es el producto de las s potencias elegidas: s − 1 ≤ L multiplicaciones más.","aᵏ = a^(2^i₁) ⋯ a^(2^iₛ)",[["…s multiplicaciones más.","s factores necesitan s − 1 multiplicaciones."],["…L² multiplicaciones más.","s − 1 ≤ L."]]],
  ["En total, a lo más 2L, y caer en el reloj de m después de cada multiplicación no cambia el resultado.","Reglas del reloj (Teorema 6.2)",[["Caer en el reloj cambia la respuesta.","Las reglas del reloj dicen que no."],["En total, a lo más k.","Muchas menos: unas 2 log₂ k."]]]],
 kevin:["¿Cuántas multiplicaciones para a¹³ (13 = 8 + 4 + 1)?","3 elevaciones al cuadrado (a², a⁴, a⁸) y 2 más: 5 ≤ 2 · 3.",[["12.","Esa es la manera lenta: a · a · ⋯ · a."]]],
 dist:"Eleva al cuadrado una y otra vez para obtener a elevado a cada potencia de 2 hasta k, y luego multiplica las que aparecen en los dígitos binarios de k. Ambas listas tienen más o menos tantos elementos como dígitos binarios tiene k."},

{id:"n8c",chn:8,ref:"Proposición 8.9",title:"Cómo miente 561",method:"Relojes primos y luego el Lema 7.1",
 stmt:"Sea n = p₁p₂⋯pᵣ un producto de primos distintos con pᵢ − 1 | n − 1 para todo i. Entonces a^(n−1) ≡ 1 (mod n) para todo a coprimo con n.",given:"n = p₁⋯pᵣ, primos distintos, pᵢ − 1 | n − 1; mcd(a, n) = 1",
 steps:[
  ["Fija i. Como pᵢ ∤ a, a^(pᵢ−1) ≡ 1 (mod pᵢ).","mcd(a, n) = 1; Fermat (Teorema 8.3)",[["a^(n−1) ≡ 1 (mod pᵢ), directamente por Fermat.","Fermat da el exponente pᵢ − 1, no n − 1."],["pᵢ podría dividir a a.","a es coprimo con n."]]],
  ["pᵢ − 1 | n − 1, así que a^(n−1) ≡ 1 (mod pᵢ).","Teorema 8.2: el orden divide a pᵢ − 1, que divide a n − 1",[["n − 1 | pᵢ − 1.","Al revés."],["a^(n−1) ≡ a (mod pᵢ).","Un exponente que es múltiplo de pᵢ − 1 da 1."]]],
  ["Así que cada pᵢ divide a a^(n−1) − 1.","La línea anterior, para cada i",[["Solo p₁ lo divide.","El mismo argumento funciona para todo i."],["Así que n lo divide, porque cada pᵢ lo divide.","Todavía no: eso necesita que los primos sean coprimos dos a dos."]]],
  ["Los pᵢ son primos distintos, así que son coprimos dos a dos, y su producto n divide a a^(n−1) − 1.","Lema 7.1, usado r − 1 veces",[["El producto lo divide simplemente porque cada factor lo divide.","Eso necesita factores coprimos: 4 | 12 y 6 | 12, pero 24 ∤ 12."],["Así que a^(n−1) ≡ 0 (mod n).","≡ 1."]]]],
 kevin:["Comprueba 561 = 3 · 11 · 17.","2, 10 y 16 dividen a 560, así que todo a coprimo con 561 cumple a⁵⁶⁰ ≡ 1 (mod 561).",[["561 es primo, porque pasa la prueba de Fermat.","Los números de Carmichael pasan la prueba de Fermat pero son compuestos."]]],
 dist:"Fermat manda a a casa en cada reloj primo después de p − 1 destellos, y n − 1 es múltiplo de cada p − 1. Así que a elevado a n − 1 está en casa en cada reloj primo, y juntos los relojes primos forman el reloj de n."},

{id:"n8r",chn:8,ref:"Proposición 8.10",title:"La prueba de la raíz cuadrada",method:"Mira el primer 1",
 stmt:"Sea p un primo impar, p − 1 = 2ˢd con d impar, y p ∤ a. En la lista aᵈ, a²ᵈ, a⁴ᵈ, …, a^(2ˢd) mod p, o el primer elemento es 1, o aparece −1 en algún lugar antes del primer 1.",given:"Cada elemento es el cuadrado del anterior",
 steps:[
  ["El último elemento a^(2ˢd) = a^(p−1) es ≡ 1.","Fermat (Teorema 8.3)",[["El primer elemento es 1.","No necesariamente."],["El último elemento es −1.","Fermat dice 1."]]],
  ["Supongamos que el primer elemento no es 1. Sea a^(2ʲd) el primer elemento ≡ 1; entonces j ≥ 1.","La lista contiene un 1, y no es el primer elemento",[["Entonces ningún elemento es 1.","El último lo es."],["Entonces j = 0.","j = 0 es el primer elemento, que no es 1."]]],
  ["El elemento anterior, y = a^(2ʲ⁻¹d), cumple y² ≡ 1 e y ≢ 1.","Cada elemento es el cuadrado del anterior, e y viene antes del primer 1",[["y ≡ 1.","Entonces el primer 1 llegaría antes."],["y² ≡ −1.","y² es el elemento siguiente, que es 1."]]],
  ["En un reloj primo, las únicas raíces cuadradas de 1 son 1 y −1, así que y ≡ −1.","Lema 5.4 (Capítulo 6, problema de Navegante 3)",[["y podría ser cualquier número.","En un reloj primo, solo ±1 elevados al cuadrado dan 1."],["y ≡ 0.","0² = 0, no 1."]]]],
 kevin:["Para 561 y a = 2 la lista es 263, 166, 67, 1. ¿Qué muestra?","67² ≡ 1 pero 67 ≢ ±1, así que 561 no es primo; y mcd(67 − 1, 561) = 33 es un factor.",[["561 es primo, porque la lista termina en 1.","Para un primo, un −1 tiene que venir justo antes del primer 1 (o la lista empieza en 1)."]]],
 dist:"La lista termina en 1 por Fermat. Si no empieza en 1, el elemento justo antes del primer 1 es una raíz cuadrada de 1 que no es 1, y en un reloj primo eso solo puede ser menos uno."},

{id:"n8n",chn:8,ref:"Misión secundaria",title:"Fermat con collares",method:"Cuenta filas en grupos de p",
 stmt:"Si p es primo y a ≥ 1, entonces p divide a aᵖ − a.",given:"p es primo; filas de p cuentas, cada cuenta de uno de a colores; girar una fila mueve cada cuenta un lugar",
 steps:[
  ["Hay aᵖ filas, y exactamente a de ellas usan un solo color.","Cada una de las p cuentas tiene a opciones, y las opciones se multiplican; una fila de un solo color queda fija por su color",[["Hay pᵃ filas.","Cada una de las p cuentas elige uno de a colores: a · a ⋯ a = aᵖ."],["Hay a · p filas.","Las opciones se multiplican: a opciones para cada una de las p cuentas da aᵖ."]]],
  ["Supón que dos giros distintos de una fila no constante son iguales. Entonces girarla k lugares, con 0 < k < p, da la misma fila.","Si los giros de i y de j coinciden, girar j − i lugares devuelve la fila",[["Supón que la fila es de un solo color.","Las a filas de un solo color ya están contadas; miramos las demás."],["Supón que girar p lugares da la misma fila.","Toda fila regresa después de p lugares; eso no es ninguna contradicción."]]],
  ["Entonces la cuenta j tiene el color de las cuentas j + k, j + 2k, … (lugares en el reloj de p), y esos saltos visitan todas las cuentas.","mcd(k, p) = 1 porque p es primo, así que los múltiplos de k caen en todas las marcas del reloj de p (Teorema 6.5)",[["Esos saltos visitan solo las cuentas k, 2k, … menores que p.","Los lugares dan la vuelta al reloj de p, y como mcd(k, p) = 1, llegan a todas las cuentas."],["Esos saltos visitan todas las cuentas, sea cual sea el número de cuentas.","No con 6 cuentas y k = 2: los saltos se quedan en los lugares pares."]]],
  ["Así que todas las cuentas tienen el mismo color, contra la elección de la fila. Entonces los p giros de una fila no constante son p filas distintas.","Contradicción: la fila se eligió no constante",[["Así que la fila tiene a lo más p − 1 giros distintos.","La contradicción muestra lo contrario: los p giros son todos distintos."],["Así que toda fila tiene p giros distintos.","No las filas de un solo color: esas tienen uno solo."]]],
  ["Las aᵖ − a filas no constantes se reparten en collares de exactamente p filas cada uno, así que p | aᵖ − a.","Cada fila está en exactamente un collar (sus propios giros), y cada collar tiene p filas",[["Así que p | aᵖ.","Las a filas de un solo color no vienen en grupos de p: 2³ = 8 no es múltiplo de 3."],["Así que aᵖ − a = p.","Puede haber muchos collares: 2⁵ − 2 = 30 = 6 · 5."]]]],
 kevin:["Con 6 cuentas y 2 colores, ¿por qué 6 no divide a 2⁶ − 2 = 62?","6 no es primo: una fila como rojo-azul-rojo-azul-rojo-azul regresa después de 2 giros, así que algunos collares tienen menos de 6 filas.",[["Sí lo divide: 62 es múltiplo de 6.","62 = 6 · 10 + 2 deja residuo 2."],["Porque cambia la cuenta de filas de un solo color.","Siguen siendo exactamente 2 filas de un solo color. El problema son los collares con menos de 6 filas."]]],
 dist:"Girar una fila de p cuentas da p filas distintas, a menos que la fila sea de un solo color, así que las otras aᵖ − a filas vienen en grupos de p."},

{id:"n8b",chn:8,ref:"Misión secundaria",title:"Fermat con el teorema del binomio",method:"Inducción sobre a",
 stmt:"Si p es primo, entonces aᵖ ≡ a (mod p) para todo entero a ≥ 0.",given:"p es primo; a es un entero, a ≥ 0",
 steps:[
  ["Para 0 < k < p, p divide a C(p, k) = p!/(k!(p − k)!).","C(p, k) · k!(p − k)! = p!, y p divide a p! pero no a k!(p − k)!, cuyos factores son todos menores que p (Lema 5.4)",[["p divide a C(p, k) para todo k de 0 a p.","C(p, 0) = C(p, p) = 1."],["n divide a C(n, k) para todo n, primo o no.","C(4, 2) = 6 no es múltiplo de 4."]]],
  ["(a + 1)ᵖ = aᵖ + C(p, 1)aᵖ⁻¹ + ⋯ + C(p, p − 1)a + 1.","Teorema del binomio",[["(a + 1)ᵖ = aᵖ + 1.","Eso solo es cierto en el reloj de p; en los enteros, los términos del medio están ahí."],["(a + 1)ᵖ = aᵖ + pa + 1.","Hay p − 1 términos del medio, no uno."]]],
  ["Así que (a + 1)ᵖ ≡ aᵖ + 1 (mod p).","Cada término del medio es múltiplo de p (línea 1), y las reglas del reloj (Teorema 6.2)",[["Así que (a + 1)ᵖ ≡ a + 1 (mod p).","Eso necesita aᵖ ≡ a, que todavía no sabemos para esta a."],["Así que (a + 1)ᵖ ≡ 1 (mod p).","El primer término aᵖ sobrevive."]]],
  ["Base: 0ᵖ = 0. Paso: si aᵖ ≡ a, entonces (a + 1)ᵖ ≡ aᵖ + 1 ≡ a + 1.","La línea anterior, con la hipótesis aᵖ ≡ a",[["Base: 1ᵖ = p.","1ᵖ = 1."],["Paso: si aᵖ ≡ a, entonces (a + 1)ᵖ ≡ a.","El + 1 se queda: aᵖ + 1 ≡ a + 1."]]],
  ["Así que aᵖ ≡ a (mod p) para todo a ≥ 0.","Inducción: cierto en 0, y pasa de cada a a a + 1",[["Así que aᵖ ≡ 1 (mod p) para todo a ≥ 0.","Esa forma necesita p ∤ a: 0ᵖ = 0."],["Así que solo vale para los valores de a que probamos.","El paso lo lleva de cada a a a + 1, así que llega a todo a ≥ 0."]]]],
 kevin:["¿Dónde usa la demostración que p es primo?","En la línea 1: para 4, C(4, 2) = 6 no es múltiplo de 4, y de hecho 2⁴ = 16 ≢ 2 (mod 4).",[["En el teorema del binomio.","El teorema del binomio vale para cualquier exponente."],["En la inducción.","La inducción funciona con cualquier exponente; el paso falla solo porque sobreviven los términos del medio."]]],
 dist:"En un reloj primo los términos del medio de (a + 1)ᵖ desaparecen, así que (a + 1)ᵖ ≡ aᵖ + 1, y sumando 1 cada vez, aᵖ ≡ a viaja de 0 a todo a."},

/* ---------- Chapter 9 ---------- */
{id:"n9t",chn:9,ref:"Lema 9.1",title:"Una marea con un solo primo",method:"Fermat, con los múltiplos de p aparte",
 stmt:"Sea p primo y ed ≡ 1 (mod p − 1), con e, d ≥ 1. Entonces m^(ed) ≡ m (mod p) para todo entero m.",given:"p es primo; ed ≡ 1 (mod p − 1)",
 steps:[
  ["Escribe ed = 1 + k(p − 1) con k ≥ 0.","Definición de congruencia; ed ≥ 1",[["Escribe ed = p − 1.","ed es 1 más que un múltiplo de p − 1, no p − 1 mismo."],["Escribe ed = 1 + kp.","El módulo es p − 1, no p."]]],
  ["Si p | m, ambos lados son ≡ 0 (mod p).","Una potencia de un múltiplo de p es múltiplo de p (ed ≥ 1)",[["Si p | m, entonces m^(ed) ≡ 1.","m^(ed) es múltiplo de p: es ≡ 0."],["Si p | m, el lema falla.","Ambos lados son 0, así que se cumple."]]],
  ["Si p ∤ m, entonces m^(p−1) ≡ 1 (mod p).","Pequeño teorema de Fermat (Teorema 8.3)",[["mᵖ ≡ 1.","Fermat da m^(p−1) ≡ 1, y mᵖ ≡ m."],["m^(p−1) ≡ 1 para todo m.","No cuando p | m: ese caso se resolvió primero."]]],
  ["Así que m^(ed) = m · (m^(p−1))ᵏ ≡ m · 1ᵏ = m.","Reglas del reloj (Teorema 6.2)",[["Así que m^(ed) ≡ 1.","Sobra un factor m."],["Así que m^(ed) ≡ k.","(m^(p−1))ᵏ es una potencia, ≡ 1."]]]],
 kevin:["¿El lema necesita mcd(m, p) = 1?","No: cuando p | m ambos lados son 0. Por eso RSA funciona para todo mensaje.",[["Sí, Fermat lo necesita.","Fermat solo se usa en el caso p ∤ m."]]],
 dist:"Un exponente que es 1 más que un múltiplo de p − 1 va un paso más allá de una vuelta completa del reloj de Fermat, así que toda marca distinta de cero vuelve a casa; los múltiplos de p se quedan en 0 y ahí siguen."},

{id:"n9r",chn:9,ref:"Teorema 9.2",title:"RSA funciona",method:"Un reloj primo a la vez, luego se pega",
 stmt:"Sea n = pq con p ≠ q primos y ed ≡ 1 (mod (p − 1)(q − 1)). Entonces (mᵉ)ᵈ ≡ m (mod n) para todo entero m.",given:"n = pq, p ≠ q primos; φ(n) = (p − 1)(q − 1) divide a ed − 1",
 steps:[
  ["p − 1 divide a φ(n), que divide a ed − 1, así que ed ≡ 1 (mod p − 1).","Cajas de cajas (la divisibilidad es transitiva)",[["ed ≡ 1 (mod p).","El reloj de exponentes para p tiene p − 1 marcas."],["φ(n) divide a p − 1.","Al revés: p − 1 divide a φ(n)."]]],
  ["Así que p | m^(ed) − m.","Lema 9.1",[["Así que p | m^(ed).","El Lema 9.1 da m^(ed) ≡ m, no ≡ 0."],["Así que n | m^(ed) − m.","Hasta aquí, solo el reloj de p."]]],
  ["De la misma forma, q | m^(ed) − m.","Lema 9.1 con q",[["q divide a m.","No hace falta: el Lema 9.1 vale para todo m."],["q | m^(ed) − 1.","No cuando q | m."]]],
  ["mcd(p, q) = 1, así que pq | m^(ed) − m.","Lema 7.1 (dos relojes coinciden)",[["p y q lo dividen, así que p + q también.","El Lema 7.1 da el producto, y solo para módulos coprimos."],["pq lo divide porque p y q lo dividen, para cualesquiera p, q.","Necesita mcd(p, q) = 1: por eso p ≠ q."]]]],
 kevin:["¿Por qué no usar directamente el teorema de Euler en el reloj de n?","Euler necesita mcd(m, n) = 1. Trabajar un primo a la vez cubre también m = p, q, 0, …",[["Euler cubre todo m.","Solo las unidades: 3 no es unidad módulo 33."]]],
 dist:"En cada reloj primo el exponente ed va un paso más allá de una vuelta completa del reloj de Fermat, así que todo mensaje regresa. Dos primos distintos son coprimos, así que regresar en ambos relojes significa regresar en el grande."},

{id:"n9k",chn:9,ref:"Proposición 9.3",title:"Hacer una llave",method:"Inverso en el reloj de φ",
 stmt:"Si mcd(e, φ(n)) = 1, existe un d con 1 ≤ d < φ(n) y ed ≡ 1 (mod φ(n)); entonces m ↦ mᵉ revuelve el reloj de n.",given:"n = pq; mcd(e, φ(n)) = 1",
 steps:[
  ["e tiene un inverso d módulo φ(n), que se calcula con Euclides hacia atrás.","Teorema 6.5 y Bézout (Teorema 3.2)",[["d = 1/e.","En un reloj, los inversos se encuentran con Bézout, no dividiendo."],["e tiene inverso porque e es primo.","Lo que importa es mcd(e, φ) = 1: e = 9 funciona cuando φ = 20."]]],
  ["Toma el representante de d entre 1 y φ(n) − 1.","Cada clase tiene una marca en el reloj; d ≢ 0 porque ed ≡ 1",[["d puede ser 0.","Entonces ed ≡ 0, no 1."],["d tiene que ser igual a e.","Solo cuando e² ≡ 1."]]],
  ["Por el Teorema 9.2, (mᵉ)ᵈ ≡ m para todo m.","ed ≡ 1 (mod φ(n))",[["(mᵉ)ᵈ ≡ 1.","Devuelve m, no 1."],["Solo para m coprimo con n.","El Teorema 9.2 cubre todo m."]]],
  ["Si aᵉ ≡ bᵉ, eleva a la d: a ≡ b. Así que no hay dos marcas que caigan juntas, y n marcas llenan los n lugares.","Reglas del reloj; principio del palomar",[["Algunas marcas podrían quedar fuera.","n marcas sin choques en n lugares: no falta ninguna."],["Así que mᵉ ≡ m.","La marea mueve las marcas; las revuelve."]]]],
 kevin:["En el reloj de 33, encuentra d para e = 3.","φ(33) = 20, y 3 · 7 = 21 ≡ 1, así que d = 7.",[["d = 11, porque 3 · 11 = 33.","El inverso vive en el reloj de 20, no en el de 33."]]],
 dist:"Cuando e no comparte nada con φ(n), Bézout le da un inverso d en el reloj de φ. Elevar a la d regresa todo mensaje, así que elevar a la e nunca puede mandar dos mensajes al mismo lugar."},

{id:"n9f",chn:9,ref:"Proposición 9.4",title:"φ(n) delata a los primos",method:"Suma y producto",
 stmt:"Si se conocen n = pq y φ(n), entonces p y q son las raíces de x² − (n − φ(n) + 1)x + n = 0.",given:"n = pq; φ(n) = (p − 1)(q − 1)",
 steps:[
  ["φ(n) = (p − 1)(q − 1) = n − (p + q) + 1.","Desarrolla",[["φ(n) = n − pq + 1.","Al desarrollar sale −p − q, no −pq."],["φ(n) = n − 1.","Solo si n es primo."]]],
  ["Así que p + q = n − φ(n) + 1, y pq = n.","Reordena",[["p − q = n − φ(n) + 1.","Es la suma."],["p + q = φ(n) − n.","Revisa los signos: 61 + 53 = 3233 − 3120 + 1."]]],
  ["(x − p)(x − q) = x² − (p + q)x + pq = x² − (n − φ(n) + 1)x + n.","Desarrolla",[["(x − p)(x − q) = x² + (p + q)x + pq.","El signo del medio es menos."],["(x − p)(x − q) = x² − pqx + p + q.","La suma y el producto están intercambiados."]]]],
 kevin:["n = 391, φ = 352. Encuentra p y q.","p + q = 40, pq = 391: 17 y 23.",[["p + q = 352.","p + q = n − φ + 1 = 40."]]],
 dist:"φ(n) difiere de n exactamente en p + q − 1, así que conocerlo da la suma de los primos. Con su suma y su producto, los primos son las dos raíces de una cuadrática."},

{id:"n9d",chn:9,ref:"Proposición 9.5",title:"Un secreto en común",method:"Reglas de exponentes, luego el reloj",
 stmt:"(gᵇ)ᵃ ≡ (gᵃ)ᵇ ≡ g^(ab) (mod p), y Bᵃ mod p lo calcula a partir de B = gᵇ mod p.",given:"B ≡ gᵇ (mod p)",
 steps:[
  ["Como enteros, (gᵇ)ᵃ = g^(ab) = (gᵃ)ᵇ.","Reglas de exponentes",[["(gᵇ)ᵃ = g^(a+b).","Una potencia de una potencia multiplica los exponentes."],["(gᵇ)ᵃ = gᵇ · gᵃ.","Eso sería g^(a+b)."]]],
  ["B ≡ gᵇ, así que Bᵃ ≡ (gᵇ)ᵃ (mod p).","Reglas del reloj para potencias (Teorema 6.2)",[["Bᵃ ≡ gᵃ.","B representa a gᵇ."],["Bᵃ ≡ B · a.","Potencias, no productos."]]],
  ["Así que el Bᵃ de Ana y el Aᵇ de Diego son la misma marca, g^(ab) mod p.","Las dos primeras líneas, y lo mismo para A",[["Son distintos salvo que a = b.","g^(ab) es el mismo sin importar el orden."],["Son iguales solo si p es primo.","El álgebra funciona en cualquier reloj; el primo es por seguridad."]]]],
 kevin:["p = 23, g = 5, a = 6, b = 15. ¿Cuál es la llave?","A = 8, B = 19, y 19⁶ ≡ 8¹⁵ ≡ 2 (mod 23).",[["8 · 19 mod 23.","Multiplicar lo que se gritó da g^(a+b), no g^(ab)."]]],
 dist:"Elevar a la a y luego a la b es lo mismo que elevar a la b y luego a la a, y las reglas del reloj dejan que cada quien trabaje con el número que gritó el otro."},

{id:"n9g",chn:9,ref:"Proposición 9.6",title:"Un mcd abre dos candados",method:"Divisores a partir de primos",
 stmt:"Si n₁ = pq₁ y n₂ = pq₂ con p, q₁, q₂ tres primos distintos, entonces mcd(n₁, n₂) = p.",given:"p, q₁, q₂ primos distintos",
 steps:[
  ["El mcd divide a n₁, así que es 1, p, q₁ o pq₁.","Divisores a partir de primos (Corolario 5.6)",[["El mcd es 1 porque los números son distintos.","Números distintos pueden compartir factores."],["El mcd puede ser cualquier número hasta n₁.","Solo divisores de n₁."]]],
  ["p divide a n₁ y a n₂, así que p divide al mcd.","Todo divisor común divide al mcd",[["p solo divide a n₁.","n₂ = pq₂."],["q₁ divide a ambos.","q₁ solo divide a n₁."]]],
  ["q₁ no divide a n₂ = pq₂, porque sus primos son solo p y q₂.","Factorización única (Teorema 5.5)",[["q₁ divide a n₂ porque es primo.","Los primos de n₂ son solo p y q₂."],["q₁ podría dividir a q₂.","Primos distintos nunca se dividen entre sí."]]],
  ["Así que el mcd es un múltiplo de p que no es múltiplo de q₁: es p.","La lista de la primera línea",[["Así que el mcd es pq₁.","q₁ no divide a n₂."],["Así que el mcd es 1.","p lo divide."]]]],
 kevin:["¿mcd(3233, 4331)?","61: 3233 = 61 · 53 y 4331 = 61 · 71.",[["1: ambos son productos de dos primos.","Comparten el primo 61."]]],
 dist:"Un primo compartido divide a ambos candados, y nada más grande puede: el mcd solo puede armarse con los primos del primer candado, y su otro primo no está en el segundo."},

{id:"n9s",chn:9,ref:"Proposición 9.7",title:"Verificar un sello",method:"RSA al revés",
 stmt:"Con n, e, d como en el Teorema 9.2 y s = mᵈ mod n, se tiene sᵉ ≡ m (mod n).",given:"ed ≡ 1 (mod φ(n)); s ≡ mᵈ",
 steps:[
  ["sᵉ ≡ (mᵈ)ᵉ (mod n).","Reglas del reloj para potencias (Teorema 6.2)",[["sᵉ ≡ mᵉ.","s representa a mᵈ."],["sᵉ ≡ m · d · e.","Potencias, no productos."]]],
  ["(mᵈ)ᵉ = m^(de) = (mᵉ)ᵈ.","Exponent rules: de = ed",[["(mᵈ)ᵉ = m^(d+e).","Una potencia de una potencia multiplica los exponentes."],["(mᵈ)ᵉ necesita un teorema distinto del de (mᵉ)ᵈ.","Son el mismo número."]]],
  ["(mᵉ)ᵈ ≡ m, así que sᵉ ≡ m.","RSA funciona (Teorema 9.2)",[["(mᵉ)ᵈ ≡ 1.","Devuelve m."],["Solo si mcd(m, n) = 1.","El Teorema 9.2 cubre todo m."]]]],
 kevin:["El candado (55, 3) sella 8 con s = 2. ¿Es auténtico?","2³ = 8: el sello es válido.",[["Necesitas d para verificar.","Verificar usa solo la e pública."]]],
 dist:"Cerrar y abrir son ambos potencias, y las potencias conmutan, así que abrir primero y cerrar después también regresa el mensaje. Solo el dueño puede abrir, pero cualquiera puede cerrar."},

{id:"n10a",chn:10,ref:"Lema 10.1",title:"Dos puertas hacen una puerta",method:"Desarrolla y cancela",
 stmt:"Para todos los enteros a, b, c, d: (a² + b²)(c² + d²) = (ac − bd)² + (ad + bc)².",given:"a, b, c, d son enteros",
 steps:[
  ["(ac − bd)² = a²c² − 2abcd + b²d².","Cuadrado de una diferencia",[["(ac − bd)² = a²c² − b²d².","Falta el término del medio −2abcd."],["(ac − bd)² = a²c² + b²d².","Al elevar al cuadrado una diferencia queda un término del medio."]]],
  ["(ad + bc)² = a²d² + 2abcd + b²c².","Cuadrado de una suma",[["(ad + bc)² = a²d² + b²c².","Falta el término del medio +2abcd."],["(ad + bc)² = 2abcd.","Ese es solo el término del medio."]]],
  ["Al sumar, los ±2abcd se cancelan: la suma es a²c² + a²d² + b²c² + b²d².","Agrupa términos semejantes",[["Al sumar, la suma es a²c² + b²d².","Sobreviven cuatro términos, no dos."],["Los términos del medio se duplican a 4abcd.","Tienen signos opuestos."]]],
  ["a²c² + a²d² + b²c² + b²d² = (a² + b²)(c² + d²).","Factoriza (ley distributiva)",[["Es igual a (a + b)²(c + d)².","Eso tiene términos cruzados 2ab y 2cd."],["Es igual a a² + b² + c² + d².","El producto, no la suma."]]]],
 kevin:["¿Hace falta que a, b, c, d sean positivos?","No: es una identidad de polinomios, válida para todos los enteros, y el signo de b da la segunda descomposición.",[["Sí, los cuadrados de negativos son distintos.","(−x)² = x²."]]],
 dist:"Multiplicar dos sumas de dos cuadrados mezcla las partes de modo que los términos cruzados se cancelan: el producto vuelve a ser suma de dos cuadrados, y por eso los productos de puertas son puertas."},

{id:"n10w",chn:10,ref:"Teorema 10.2",title:"El baile de las parejas",method:"Empareja cada marca con su inverso",
 stmt:"Si p es primo, entonces (p − 1)! ≡ −1 (mod p).",given:"p es un primo impar (p = 2: 1! = 1 ≡ −1)",
 steps:[
  ["Cada uno de 1, 2, …, p − 1 tiene exactamente un inverso entre ellos.","Quién se puede deshacer (Teorema 6.5): mcd(x, p) = 1",[["Solo las marcas impares tienen inverso.","Toda marca distinta de cero es coprima con el primo p."],["Cada marca es su propio inverso.","Solo cuando x² ≡ 1."]]],
  ["x es su propio inverso ⇔ p | (x − 1)(x + 1).","x² ≡ 1 significa p | x² − 1",[["x es su propio inverso ⇔ p | x.","Entonces x sería 0, no una marca entre 1 y p − 1."],["x es su propio inverso ⇔ x = 1.","También funciona x = p − 1: (−1)² = 1."]]],
  ["Así que x = 1 o x = p − 1.","Lema de Euclides (Lema 5.4)",[["Así que solo x = 1.","p | x + 1 da x = p − 1."],["Así que hay cuatro x así.","En un reloj primo solo hay dos (compara con el Corolario 7.7 para 15)."]]],
  ["Las demás marcas se reparten en parejas {x, x′} con xx′ ≡ 1.","Los inversos son únicos y x′ ≠ x",[["El producto de las demás marcas es 0.","Dos marcas distintas de cero nunca multiplican 0 módulo un primo."],["Algunas marcas se quedan sin pareja.","Toda marca tiene inverso, y solo 1 y p − 1 son su propio inverso."]]],
  ["(p − 1)! ≡ 1 · (p − 1) · 1 ⋯ 1 ≡ −1 (mod p).","Reglas del reloj (Teorema 6.2)",[["(p − 1)! ≡ 1.","La marca solitaria p − 1 aporta −1."],["(p − 1)! ≡ 0.","Ningún factor es múltiplo de p."]]]],
 kevin:["¿Funciona para p = 9?","No: 8! = 40320 ≡ 0 (mod 9), porque 3 · 6 = 18. Sin un primo, algunas marcas no tienen inverso.",[["Sí, 8! ≡ −1 (mod 9).","8! es múltiplo de 9."]]],
 dist:"En un reloj primo cada marca baila con su inverso, y solo 1 y −1 bailan solos; las parejas dan 1, así que el producto entero es −1."},

{id:"n10s",chn:10,ref:"Corolario 10.3",title:"La raíz cuadrada de −1",method:"Dobla a la mitad el producto de Wilson",
 stmt:"Sea p = 4k + 1 primo. Entonces x = (2k)! cumple x² ≡ −1 (mod p).",given:"p es primo, p = 4k + 1",
 steps:[
  ["Empareja j con p − j para j = 1, …, 2k.","Así se cubre de 1 a p − 1 exactamente una vez",[["Empareja j con j + 1.","Eso no da un cuadrado."],["Empareja j con p + j.","p + j no es una marca entre 1 y p − 1."]]],
  ["p − j ≡ −j (mod p).","Definición de congruencia",[["p − j ≡ j.","Solo si p | 2j, y eso nunca pasa."],["p − j ≡ 1/j.","Ese es el inverso, que se usa en Wilson, no aquí."]]],
  ["(p − 1)! ≡ ∏ j(−j) = (−1)^(2k) ((2k)!)² = ((2k)!)².","Reglas del reloj; 2k signos menos",[["(p − 1)! ≡ −((2k)!)².","2k es par, así que los signos se cancelan."],["(p − 1)! ≡ (2k)!.","Cada j aparece dos veces: una como j y otra como −j."]]],
  ["((2k)!)² ≡ −1 (mod p).","El baile de las parejas (Teorema 10.2)",[["((2k)!)² ≡ 1.","Wilson da −1."],["((2k)!)² ≡ 0.","Ningún factor es múltiplo de p."]]]],
 kevin:["¿Qué falla para p = 4k + 3?","Hay 2k + 1 parejas, un número impar de signos menos: obtienes ((2k + 1)!)² ≡ 1, no −1.",[["Nada, funciona igual.","El número de signos menos es impar."]]],
 dist:"El producto de Wilson se dobla por la mitad: cada j se encuentra con −j, y con un número par de signos menos el producto es el cuadrado de (2k)!. Wilson dice que es −1."},

{id:"n10b",chn:10,ref:"Lema 10.4",title:"La caja del palomar",method:"Más pares que marcas",
 stmt:"Sea p primo y p ∤ x. Existen u, v, no ambos 0, con |u|, |v| < √p y u ≡ xv (mod p).",given:"p primo, p ∤ x; m = ⌊√p⌋",
 steps:[
  ["m < √p < m + 1.","p es primo, así que no es un cuadrado",[["m = √p.","Un primo nunca es un cuadrado perfecto."],["m + 1 < √p.","m es la parte entera de √p."]]],
  ["Hay (m + 1)² > p pares (s, t) con 0 ≤ s, t ≤ m.","m + 1 > √p",[["Hay m² pares.","Cada uno de s, t tiene m + 1 opciones, de 0 a m."],["Hay exactamente p pares.","(m + 1)² es estrictamente mayor que p."]]],
  ["Dos pares distintos dan la misma marca s − xt (mod p).","Palomar: más pares que las p marcas",[["Cada par da una marca distinta.","Hay más pares que marcas."],["Dos pares dan el mismo s.","Lo que choca son las marcas de s − xt, no s."]]],
  ["u = s − s′, v = t − t′ no son ambos 0 y |u|, |v| ≤ m.","Diferencias de números entre 0 y m",[["|u| ≤ 2m.","s y s′ están los dos en 0 … m, así que la diferencia es a lo sumo m."],["u y v son ambos distintos de cero.","Basta con que uno lo sea; los pares difieren en algún lado."]]],
  ["u − xv ≡ (s − xt) − (s′ − xt′) ≡ 0, así que u ≡ xv.","Misma marca, reglas del reloj",[["u ≡ v.","La x se queda: u ≡ xv."],["u − xv = 0 exactamente.","Solo ≡ 0 (mod p)."]]]],
 kevin:["¿La demostración te dice cuáles son u y v?","No: el palomar demuestra que existen. La página los encuentra probando v = 1, 2, … uno tras otro.",[["Sí, u = x y v = 1.","x suele ser mucho más grande que √p."]]],
 dist:"Mete más de p pares en las p marcas del reloj y dos tienen que compartir marca; su diferencia es un par pequeño (u, v) con u ≡ xv."},

{id:"n10d",chn:10,ref:"Teorema 10.5",title:"La puerta se abre",method:"Una raíz cuadrada de −1, luego la caja",
 stmt:"Todo primo p ≡ 1 (mod 4) es suma de dos cuadrados.",given:"p es primo, p ≡ 1 (mod 4)",
 steps:[
  ["Existe x con x² ≡ −1 (mod p), y p ∤ x.","La raíz cuadrada de −1 (Corolario 10.3)",[["x² ≡ 1 (mod p).","Necesitamos −1, no 1."],["Existe x con x ≡ −1.","El cuadrado tiene que ser −1."]]],
  ["Existen u, v, no ambos 0, con |u|, |v| < √p y u ≡ xv.","La caja del palomar (Lema 10.4)",[["u = v = 0 sirve.","No pueden ser ambos 0."],["|u|, |v| < p/2.","La caja da algo mucho más pequeño: √p."]]],
  ["u² ≡ x²v² ≡ −v², así que p | u² + v².","Reglas del reloj (Teorema 6.2)",[["u² ≡ v².","x² es −1, no 1."],["p | u + v.","Solo se sabe que u² + v² es múltiplo de p."]]],
  ["0 < u² + v² < 2p.","No ambos 0; cada cuadrado es menor que p",[["0 ≤ u² + v² ≤ p.","Cada cuadrado es menor que p, así que la suma es menor que 2p."],["u² + v² < p.","Entonces no cabría ningún múltiplo de p."]]],
  ["Así que u² + v² = p.","El único múltiplo de p estrictamente entre 0 y 2p",[["Así que u² + v² = 2p.","2p no es estrictamente menor que 2p."],["Así que u² + v² = p².","p² está muy por encima de 2p."]]]],
 kevin:["¿Dónde usa la demostración que p ≡ 1 (mod 4)?","Solo en la primera línea: para p ≡ 3 (mod 4) no hay raíz cuadrada de −1 (Proposición 8.5).",[["En la caja.","La caja funciona para todo primo."]]],
 dist:"Una raíz cuadrada de −1 convierte u ≡ xv en p | u² + v², y la caja mantiene u y v tan pequeños que el múltiplo solo puede ser el propio p."},

{id:"n10u",chn:10,ref:"Proposición 10.6",title:"Una sola descomposición",method:"Multiplica las dos descomposiciones, luego el lema de Euclides",
 stmt:"Un primo p es suma de dos cuadrados de enteros positivos de a lo más una manera, sin contar el orden de los dos cuadrados.",given:"p es primo y p = a² + b² = c² + d² con a, b, c, d ≥ 1",
 steps:[
  ["(ac + bd)(ad + bc) = cd(a² + b²) + ab(c² + d²) = p(ab + cd).","Desarrolla y reagrupa, luego usa a² + b² = c² + d² = p",[["(ac + bd)(ad + bc) = p².","Al desarrollar sale a²cd + abc² + abd² + b²cd = p(ab + cd), que en general no es p²."],["(ac + bd)(ad + bc) = (ac − bd)² + (ad + bc)².","Esa suma de cuadrados es p² (Lema 10.1); el producto de los dos factores es p(ab + cd)."]]],
  ["Así que p divide a ac + bd o p divide a ad + bc.","El lema de Euclides para primos (Lema 5.4)",[["Así que p divide a los dos factores.","Un primo que divide un producto divide al menos a un factor, no siempre a los dos."],["Así que ac + bd = p.","Todavía no: por ahora solo sabemos que p divide a uno de los dos factores."]]],
  ["p² = (ac + bd)² + (ad − bc)² = (ad + bc)² + (ac − bd)², así que ac + bd ≤ p y ad + bc ≤ p.","Dos puertas hacen una puerta (Lema 10.1), con p² = (a² + b²)(c² + d²)",[["ac + bd ≤ p porque a, b, c, d < √p.","Eso solo da ac + bd < 2p; el Lema 10.1 da la cota más fina."],["ac + bd < p y ad + bc < p.","Un factor puede ser igual a p: justo eso pasa a continuación."]]],
  ["Digamos p | ac + bd (el otro caso es igual intercambiando c y d). Entonces ac + bd = p, así que (ad − bc)² = 0 y ad = bc.","El único múltiplo positivo de p que es a lo más p es p, y entonces (ad − bc)² = p² − p²",[["Entonces ac + bd = 2p.","La línea anterior dice que ac + bd ≤ p."],["Entonces ac + bd = 0.","a, b, c, d ≥ 1, así que ac + bd es positivo."]]],
  ["mcd(a, b) = 1, así que ad = bc da a | c. Del mismo modo, mcd(c, d) = 1 da c | a.","Un factor común de a y b dividiría a a² + b² = p siendo menor que p; luego el lema de Euclides (Lema 4.1)",[["mcd(a, b) = p.","a y b son menores que √p, así que p no divide a ninguno."],["ad = bc da a = b.","Solo coinciden las razones: a/b = c/d."]]],
  ["Así que a = c, luego b² = p − a² = d² y b = d: las dos descomposiciones son la misma.","Enteros positivos que se dividen entre sí son iguales",[["Así que a = d y b = c.","Aquí a | c y c | a dan a = c. El orden intercambiado sale del otro caso, p | ad + bc."],["Así que a = c, pero b y d pueden ser distintos.","b² = p − a² = p − c² = d²."]]]],
 kevin:["¿Dónde usa la demostración que p es primo?","En el lema de Euclides y en mcd(a, b) = 1. Para 65 = 1² + 8² = 4² + 7², los factores son 60 y 39, y 65 no divide a ninguno.",[["En ningún lado: toda suma de dos cuadrados se descompone de una sola manera.","65 = 1² + 8² = 4² + 7² se descompone de dos maneras."],["Solo en mcd(a, b) = 1.","La línea 2 también lo necesita: el lema de Euclides para primos."]]],
 dist:"Multiplica dos descomposiciones de p y p divide a una de las dos sumas cruzadas; el Lema 10.1 mantiene esa suma en a lo más p, así que es el propio p, y eso obliga a que las dos descomposiciones sean la misma."},

{id:"n10q",chn:10,ref:"Teorema 10.7",title:"Qué números son puertas",method:"Si: pega puertas. Solo si: un primo ≡ 3 (mod 4) se va en parejas",
 stmt:"Un entero positivo n es suma de dos cuadrados si y solo si todo primo q ≡ 3 (mod 4) aparece en la factorización de n con exponente par.",given:"n es un entero positivo, factorizado en primos (Teorema 5.5)",
 steps:[
  ["Si: escribe n = s²r, donde r es un producto de 2 y de primos ≡ 1 (mod 4).","Todo primo ≡ 3 (mod 4) tiene exponente par, así que cabe entero en s²",[["Si: escribe n = s² + r.","Necesitamos un producto, para que el Lema 10.1 pueda pegar las piezas."],["Si: n mismo es un producto de primos ≡ 1 (mod 4).","n también puede contener 2 y cuadrados de primos ≡ 3 (mod 4), como 9."]]],
  ["Cada factor primo de r es suma de dos cuadrados: 2 = 1² + 1², y cada primo ≡ 1 (mod 4).","La puerta se abre (Teorema 10.5)",[["Cada factor primo de r es un cuadrado perfecto.","Un primo nunca es un cuadrado perfecto; 5 = 1² + 2² es suma de dos."],["Solo los primos ≡ 1 (mod 4) se descomponen; el 2 no.","2 = 1² + 1²."]]],
  ["Así que r = a² + b² para ciertos enteros a, b.","Dos puertas hacen una puerta (Lema 10.1), una vez por cada factor primo (y 1 = 1² + 0²)",[["Así que r = a² + b² solo si r es primo.","El Lema 10.1 pega cualquier número de puertas: 5 · 13 = 65 = 1² + 8²."],["Así que r es un cuadrado perfecto.","5 no es un cuadrado, pero sí es suma de dos."]]],
  ["Entonces n = s²(a² + b²) = (sa)² + (sb)².","Ley distributiva",[["Entonces n = (s + a)² + b².","s² multiplica a los dos cuadrados."],["Entonces n = s² + a² + b².","n = s²r es un producto, no una suma."]]],
  ["Solo si: sea n = a² + b² y q ≡ 3 (mod 4) un primo con q | n. Si q ∤ b, entonces con b′ el inverso de b, (ab′)² ≡ −1 (mod q).","Quién se puede deshacer (Teorema 6.5), luego multiplica a² ≡ −b² por b′²",[["Solo si: q divide a a o a b, porque q es primo.","El lema de Euclides habla de productos, y a² + b² es una suma."],["Si q ∤ b, entonces (ab′)² ≡ 1 (mod q).","a² ≡ −b², así que el cuadrado es −1."]]],
  ["Eso es imposible, así que q | b, luego q | a, y q² | a² + b².","La raíz cuadrada de −1 existe solo en relojes primos ≡ 1 (mod 4) (Corolario 10.3), luego el Lema 5.4",[["Así que q | b, y no sale nada más.","q | b y q | a² + b² dan q | a², así que q | a (Lema 5.4), y q² divide la suma."],["Eso es imposible, así que q ∤ a² + b².","La contradicción descarta q ∤ b, no la hipótesis q | n."]]],
  ["(a/q)² + (b/q)² = n/q². Repite hasta que q desaparezca: q sale de n en parejas, así que su exponente es par.","Divide ambos lados entre q²; cada ronda baja en 2 el exponente de q",[["Así que q aparece en n exactamente dos veces.","Puede aparecer 4, 6, … veces: 81 = 0² + 9²."],["Así que q nunca divide a n.","9 = 0² + 3² es suma de dos cuadrados y 3 | 9."]]]],
 kevin:["¿Es 90 = 2 · 3² · 5 suma de dos cuadrados?","Sí: el único primo ≡ 3 (mod 4) es 3, con exponente 2, y 90 = 3² + 9².",[["No: 3 divide a 90 y 3 no es suma de dos cuadrados.","3 divide a 90 con exponente 2, un exponente par: 90 = 3² + 9²."],["No: 90 es par.","2 = 1² + 1², y 90 = 3² + 9²."]]],
 dist:"Las puertas se multiplican, así que el 2, los primos del Libro y los cuadrados construyen todo n permitido; y un primo ≡ 3 (mod 4) solo puede dividir una suma de dos cuadrados dividiendo a los dos, así que sale en parejas."},

{id:"n10z",chn:10,ref:"Misión secundaria",title:"El molino",method:"Una función que se deshace a sí misma, con un solo trío fijo",
 stmt:"Todo primo p = 4k + 1 es suma de dos cuadrados (la demostración de una frase de Zagier).",given:"p = 4k + 1 es primo; S es el conjunto de tríos de enteros positivos (x, y, z) con x² + 4yz = p; la función molino manda S en sí mismo, se deshace a sí misma y solo deja fijo (1, 1, k)",
 steps:[
  ["S es finito y no es vacío.","x² < p y 4yz < p acotan x, y y z; y 1 + 4 · 1 · k = p pone (1, 1, k) en S",[["S es infinito.","x, y, z son positivos y x² + 4yz = p acota a cada uno."],["S es vacío.","(1, 1, k) está en S: 1 + 4k = p."]]],
  ["El molino empareja cada trío distinto de (1, 1, k) con un trío diferente.","Una función que se deshace a sí misma manda t a t′ y t′ de vuelta a t, y t′ ≠ t cuando t no es fijo",[["El molino empareja cada trío consigo mismo.","Solo un trío fijo es su propia pareja, y hay uno solo."],["El molino empareja (1, 1, k) con (1, k, 1).","(1, 1, k) es fijo: no tiene pareja."]]],
  ["Así que S tiene un número impar de elementos.","Parejas más un trío fijo: 2m + 1",[["Así que S tiene un número par de elementos.","El trío fijo sobra."],["Así que S tiene exactamente un elemento.","Solo un trío es fijo; los demás vienen en parejas."]]],
  ["El intercambio (x, y, z) ↦ (x, z, y) también manda S en sí mismo y se deshace a sí mismo, así que deja fijos un número impar de tríos: al menos uno.","Un conjunto impar no se puede repartir completo en parejas",[["El intercambio no deja fijo ningún trío.","Entonces S se repartiría en parejas, y S es impar."],["El intercambio deja fijo exactamente el trío (1, 1, k).","Solo cuando k = 1. El intercambio deja fijos los tríos con y = z."]]],
  ["Un trío fijo para el intercambio tiene y = z, así que p = x² + 4y² = x² + (2y)².","Fixed by the swap means (x, z, y) = (x, y, z)",[["Un trío fijo tiene x = y, así que p = x² + 4xz.","El intercambio deja x y cambia y por z."],["Así que p = x² + 2y².","4y² = (2y)²."]]]],
 kevin:["¿Dónde usa la demostración que p = 4k + 1 es primo?","En los datos sobre el molino: (1, 1, k) está en S porque p = 4k + 1, y es el único trío fijo porque un trío fijo cumple p = x(x + 4z), lo que obliga a x = 1 cuando p es primo.",[["En ningún lado: el argumento funciona para cualquier número.","Para 21 = 4 · 5 + 1 el molino deja fijos dos tríos, (1, 1, 5) y (3, 3, 1), y 21 no es suma de dos cuadrados."]]],
 dist:"Una función que se deshace a sí misma con un solo trío fijo muestra que el conjunto es impar; entonces el simple intercambio también debe tener un trío fijo, y ese trío es la descomposición."}
];
