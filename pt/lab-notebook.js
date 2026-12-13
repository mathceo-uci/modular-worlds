/* Modular Worlds · Proof Lab notebook recipes.
   One recipe per theorem of Chapters 0–10 that the flask bench does not already produce, plus the proofs told in Semester side quests (ref "Side quest").
   Each step: [statement, reason, [[wrong statement, Kevin's feedback], ...]].
   English only (i18n:no-es-pairs): editions translate it through i18n catalogs.
   kevin: [question, right answer, [[wrong answer, feedback], ...]]: one inspection question after the last step.
   dist: the Distillate (the proof in plain words). Wrong reasons are drawn from the other steps of the same proof. */
window.MW_NB=[
/* ---------- Chapter 0 ---------- */
{id:"n0h",chn:0,ref:"Teorema 0.1′",title:"A regra do aperto de mãos",method:"Demonstração direta, por contagem dupla",
 stmt:"Numa molécula completa, o número total de mãos é par, então os átomos com um número ímpar de mãos vêm em quantidade par.",
 given:"Uma molécula completa: cada mão de cada átomo segura exatamente uma ligação",
 steps:[
  ["Cada ligação une exatamente duas mãos.","Definição de molécula completa: uma ligação é uma mão de um átomo segurando uma mão de outro",[["Cada átomo tem um número par de mãos.","Não é verdade: o H tem 1 mão e o N tem 3. A demonstração tem que funcionar com átomos de mãos ímpares também."],["Cada ligação une dois átomos do mesmo tipo.","As ligações da água unem O a H. Ligações podem unir átomos diferentes."]]],
  ["Total de mãos = 2 × (número de ligações).","Conte cada mão uma vez: cada mão está em exatamente uma ligação, e cada ligação tem duas mãos",[["Total de mãos = número de ligações.","Cada ligação usa duas mãos, então isso conta só metade delas."],["Total de mãos = 2 × (número de átomos).","Os átomos têm 1, 2, 3 ou 4 mãos, nem sempre 2."]]],
  ["Então o número total de mãos é par.","Definição de par: 2 vezes um inteiro",[["Então o número de átomos é par.","A água tem 3 átomos. A contagem é de mãos, não de átomos."],["Então todo átomo tem um número par de mãos.","Um total par pode vir de partes ímpares: 1 + 2 + 1 = 4."]]],
  ["Total = (mãos dos átomos de mãos pares) + (mãos dos átomos de mãos ímpares). A primeira parte é par, então a segunda também é.","Par + par = par e par + ímpar = ímpar (Teorema 0.1): se a segunda parte fosse ímpar, o total seria ímpar",[["A segunda parte é ímpar.","Aí o total seria par + ímpar = ímpar, mas a linha anterior diz que ele é par."],["As duas partes são ímpares.","A primeira parte é uma soma de números pares, então é par (Teorema 0.1)."]]],
  ["Uma soma de números ímpares só é par quando há uma quantidade par deles. Então os átomos de mãos ímpares vêm em quantidade par.","Agrupe os termos ímpares em pares: cada par é ímpar + ímpar = par, e um termo ímpar sobrando deixaria a soma ímpar (Teorema 0.1)",[["Então há exatamente dois átomos de mãos ímpares.","A amônia tem quatro: N e três H. Uma quantidade par, não exatamente dois."],["Então não há átomos de mãos ímpares.","A água tem dois átomos de H com uma mão cada."]]]],
 kevin:["Um nitrogênio e um hidrogênio têm 3 + 1 = 4 mãos, um total par. O teorema diz que essa molécula pode ser completada?","Não. Um total par é necessário, mas não basta: o teorema só exclui totais ímpares.",[["Sim: o total é par, então ela pode ser completada.","Essa é a recíproca. O teorema diz completa ⇒ par, não par ⇒ completa. N–H deixa o N com duas mãos livres e nada para segurar."]]],
 dist:"Cada ligação usa exatamente duas mãos, então as mãos sempre vêm em pares. Os átomos com um número par de mãos somam uma quantidade par, então os átomos de mãos ímpares também têm que somar uma quantidade par, e isso só acontece quando há uma quantidade par deles."},

{id:"n0s",chn:0,ref:"Teorema 0.2",title:"Quadrados pares",method:"Demonstração por contradição",
 stmt:"Se n² é par, então n é par.",given:"n é um inteiro e n² é par",
 steps:[
  ["Suponha que n² seja par e n seja ímpar.","Demonstração por contradição: suponha que a conclusão é falsa",[["Suponha que n² seja par e n seja par.","Essa é a própria conclusão. Supor isso não demonstra nada."],["Suponha que n² seja ímpar e n seja ímpar.","O fato dado é que n² é par. Mantenha o dado e negue só a conclusão."]]],
  ["Então n² = n × n é ímpar.","Ímpar × ímpar = ímpar (Teorema 0.1)",[["Então n² = n × n é par.","Ímpar × ímpar é ímpar: (2k + 1)(2k + 1) = 2(2k² + 2k) + 1."],["Então n² = 2n é par.","n² quer dizer n × n, não 2 × n."]]],
  ["Então n² é par e ímpar ao mesmo tempo, o que é impossível.","Todo inteiro deixa exatamente um resto, 0 ou 1, quando dividido por 2 (algoritmo da divisão)",[["Então n é par e ímpar ao mesmo tempo.","O conflito é sobre n², que é dado como par e acabou de se mostrar ímpar."],["Então n² não é um inteiro.","n² é um inteiro. O conflito é que ele seria par e ímpar ao mesmo tempo."]]],
  ["Então n é par.","A hipótese de que n é ímpar levou a uma contradição",[["Então n² é ímpar.","n² é par: isso foi dado. É a hipótese “n é ímpar” que tem que cair."],["Então n = 2.","A demonstração mostra que n é par, não qual número par ele é."]]]],
 kevin:["Em qual resultado anterior a demonstração se apoiou?","Ímpar × ímpar = ímpar, do Capítulo 0 (a receita Ímpar × ímpar deste laboratório).",[["Par × qualquer coisa = par.","Essa regra é sobre um fator par. Aqui os dois fatores são o n ímpar."],["Nenhum: a demonstração só usa definições.","A segunda linha precisa de ímpar × ímpar = ímpar."]]],
 dist:"Se n fosse ímpar, então n vezes n também seria ímpar. Mas n² é par, e nenhum número é as duas coisas. Então n tem que ser par."},

{id:"n0d",chn:0,ref:"Teorema 0.3",title:"A diagonal",method:"Demonstração por contradição",
 stmt:"Não existem números inteiros p, q com (p/q)² = 2: √2 não é uma fração.",given:"A afirmação a refutar: √2 = p/q",
 steps:[
  ["Suponha que √2 = p/q com p, q números inteiros, em forma irredutível (p e q não ambos pares).","Demonstração por contradição; toda fração pode ser reduzida à forma irredutível",[["Suponha que √2 = p/q com p, q números inteiros.","Sem “forma irredutível”, achar p e q ambos pares não é contradição nenhuma: 4/2 tem os dois pares (veja o Dossiê do Kevin)."],["Suponha que √2 seja um número inteiro.","Isso só exclui números inteiros. A afirmação é sobre toda fração p/q."]]],
  ["Então p² = 2q².","Eleve ao quadrado os dois lados de √2 = p/q e multiplique por q²",[["Então p = 2q.","Elevar ao quadrado dá p²/q² = 2, então p² = 2q², não p = 2q."],["Então p² = q² + 2.","p²/q² = 2 quer dizer p² = 2q²: multiplique, não some."]]],
  ["Então p² é par, e portanto p é par: p = 2m para algum inteiro m.","p² é 2 vezes um inteiro; depois o Teorema 0.2 (quadrados pares)",[["Então p é par, pelo Teorema 0.1.","O Teorema 0.1 vai de n para n². Voltar de p² para p é o Teorema 0.2."],["Então p = 2.","p par quer dizer p = 2m para algum inteiro m, não p = 2."]]],
  ["Então 4m² = 2q², logo q² = 2m², e q também é par.","Substitua p = 2m, divida por 2 e use o Teorema 0.2 de novo",[["Então q² = 4m², logo q = 2m.","2q² = 4m² dá q² = 2m², não 4m²."],["Então q é ímpar, porque p é par.","Nada diz que p e q têm paridades opostas. Calcule: q² = 2m²."]]],
  ["p e q são ambos pares, o que contradiz a forma irredutível. Então √2 não é uma fração.","A hipótese levou a uma contradição",[["Os dois são pares, então divida por 2 e comece de novo.","Isso continuaria para sempre, que é a ideia, mas a demonstração limpa para aqui: a forma irredutível já proíbe os dois pares."],["Então √2 = 2m/q.","Isso é só a hipótese de novo. O ponto é a contradição."]]]],
 kevin:["Onde exatamente a demonstração usou a “forma irredutível”?","Na última linha: “os dois pares” só é contradição porque supusemos a forma irredutível.",[["Na segunda linha, para elevar os dois lados ao quadrado.","Elevar ao quadrado funciona para qualquer fração. A forma irredutível importa no final."]]],
 dist:"Se √2 fosse uma fração em forma irredutível, elevar ao quadrado obrigaria o numerador a ser par, e depois o denominador também. Uma fração em forma irredutível não pode ter os dois pares, então √2 não é uma fração."},

{id:"n0o",chn:0,ref:"Teorema 0.6",title:"As portas abertas",method:"Demonstração direta, formando pares",
 stmt:"Um inteiro positivo tem um número ímpar de divisores se e somente se é um quadrado perfeito.",given:"n é um inteiro positivo; contamos seus divisores positivos",
 steps:[
  ["Para cada divisor d de n, n/d também é divisor de n.","n = d · (n/d), então n/d é um número inteiro que divide n",[["Para cada divisor d de n, d + 1 também é divisor.","3 divide 6, mas 4 não."],["Para cada divisor d de n, n − d também é divisor.","2 divide 10, mas 8 não."]]],
  ["Forme o par d com n/d. O pareamento é mútuo: o parceiro de n/d é d de novo.","n/(n/d) = d",[["Forme o par d com 2d.","2d não precisa dividir n: 3 divide 9, mas 6 não."],["Forme o par de cada divisor com o próximo divisor maior.","Aí o parceiro do parceiro não é d de novo, e o maior divisor fica sem parceiro."]]],
  ["Um divisor é seu próprio parceiro exatamente quando d = n/d, ou seja, quando d² = n.","Multiplique os dois lados de d = n/d por d",[["Nenhum divisor é nunca seu próprio parceiro.","Para n = 9, o divisor 3 tem parceiro 9/3 = 3."],["O divisor 1 é seu próprio parceiro.","O 1 forma par com n, que é diferente de 1, a não ser que n = 1."]]],
  ["Se n não é um quadrado perfeito, todo divisor tem um parceiro diferente, então os divisores vêm em pares e sua quantidade é par.","Nenhum divisor satisfaz d² = n",[["Se n não é um quadrado, o número de divisores é ímpar.","Todo divisor tem um parceiro diferente, então eles vêm de dois em dois: par."],["Se n não é um quadrado, ele tem exatamente 2 divisores.","12 não é um quadrado e tem 6 divisores. Par, mas não 2."]]],
  ["Se n = s², então s é seu próprio parceiro e todos os outros divisores formam pares, então o número de divisores é ímpar.","d = s é a única solução positiva de d² = n",[["Se n = s², então s e −s são ambos seus próprios parceiros.","Só contamos divisores positivos, e −s não é um deles."],["Se n = s², todo divisor é seu próprio parceiro.","Só o s é. 16 tem 1 e 16, 2 e 8, e o 4 sozinho."]]]],
 kevin:["Por que só um divisor pode ser seu próprio parceiro?","d² = n tem exatamente uma solução positiva, d = √n.",[["Porque quadrados têm exatamente três divisores.","16 tem 1, 2, 4, 8 e 16: cinco divisores. A quantidade não é fixa."]]],
 dist:"Os divisores vêm em parceiros, d e n dividido por d. O único divisor que pode ser seu próprio parceiro é a raiz quadrada, então a quantidade é ímpar exatamente quando n é um quadrado perfeito."},

{id:"n0t",chn:0,ref:"Teorema 0.7",title:"Quadrados em trios",method:"Demonstração por casos",
 stmt:"O quadrado de qualquer inteiro deixa 0 ou 1 quando agrupado em trios, nunca 2. Em particular, se 3 | n², então 3 | n.",given:"n é um inteiro",
 steps:[
  ["n = 3k, n = 3k + 1 ou n = 3k + 2 para algum inteiro k.","Algoritmo da divisão com b = 3: o resto é 0, 1 ou 2",[["n = 3k ou n = 3k + 1.","Isso deixa de fora 2, 5, 8, …: resto 2 também é possível."],["n = 3k + 1 ou n = 3k − 1.","Isso deixa de fora os múltiplos de 3."]]],
  ["Se n = 3k, então n² = 9k² = 3(3k²): sobra 0.","Álgebra; 3k² é um inteiro",[["Se n = 3k, então n² = 3k²: sobra 0.","(3k)² = 9k², não 3k². A sobra até coincide, mas a álgebra está errada."],["Se n = 3k, então n² deixa 1.","9k² é 3 vezes 3k²: não sobra nada."]]],
  ["Se n = 3k + 1, então n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1: sobra 1.","Expanda (3k + 1)²",[["Se n = 3k + 1, então n² = 9k² + 1.","(3k + 1)² também tem o termo do meio 6k."],["Se n = 3k + 1, então n² deixa 2.","9k² + 6k é múltiplo de 3, então a sobra é o 1."]]],
  ["Se n = 3k + 2, então n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1: sobra 1.","Expanda (3k + 2)², e 4 = 3 + 1",[["Se n = 3k + 2, então n² deixa 4.","4 é mais que 3: cabe mais um trio, e sobra 1."],["Se n = 3k + 2, então n² deixa 2.","Expanda: 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1."]]],
  ["Então todo quadrado deixa 0 ou 1, nunca 2. E se 3 | n², só o caso n = 3k é possível, então 3 | n.","Os três casos cobrem todos os inteiros",[["Então se 3 | n, então 3 | n².","Verdade, mas essa é a direção fácil. A afirmação é que 3 | n² obriga 3 | n."],["Então todo quadrado é múltiplo de 3.","4 = 2² deixa resto 1."]]]],
 kevin:["Por que basta conferir três casos?","Todo inteiro deixa exatamente um dos restos 0, 1, 2 quando dividido por 3.",[["Porque conferimos n = 1, 2, 3 e funcionou.","Três exemplos não demonstram nada. Os casos 3k, 3k + 1 e 3k + 2 cobrem, cada um, infinitos números."]]],
 dist:"Todo número é trios completos mais 0, 1 ou 2 a mais. Eleve cada tipo ao quadrado: trios completos continuam completos, e um ou dois a mais deixam, nos dois casos, exatamente um a mais. Então nenhum quadrado deixa dois, e um quadrado que é múltiplo de 3 veio de um múltiplo de 3."},

/* ---------- Chapter 1 ---------- */
{id:"n1d",chn:1,ref:"Teorema 1.1",title:"O algoritmo da divisão",method:"Boa ordenação, depois unicidade",
 stmt:"Para qualquer inteiro a e qualquer inteiro b > 0, existem inteiros únicos q e r com a = qb + r e 0 ≤ r < b.",given:"a é um inteiro e b > 0 é um inteiro",
 steps:[
  ["Seja S o conjunto dos números a − kb (k inteiro) que são ≥ 0. S não é vazio.","Tome k = −|a|: então a − kb = a + |a|b ≥ a + |a| ≥ 0, porque b ≥ 1",[["S não é vazio porque a ≥ 0.","a pode ser negativo, como −7. Precisamos de uma escolha de k que funcione para todo a."],["S não é vazio porque contém b.","b está em S só se b = a − kb para algum k, o que não precisa acontecer."]]],
  ["S tem um menor elemento r = a − qb, e r ≥ 0.","Princípio da boa ordenação: todo conjunto não vazio de inteiros não negativos tem um menor elemento",[["S tem um maior elemento.","S não tem maior elemento: deixe k cada vez mais negativo. A boa ordenação dá um menor."],["r = 0, já que 0 é o menor inteiro não negativo.","0 não precisa estar em S: para a = 7, b = 3, S = {1, 4, 7, …}."]]],
  ["Se r ≥ b, então r − b = a − (q + 1)b está em S e é menor que r. Então r < b.","Isso contradiria a escolha de r como o menor elemento de S",[["Se r ≥ b, então r + b está em S e é maior.","Elementos maiores não são problema. Um menor seria."],["r < b because r is a remainder.","É isso que estamos demonstrando. Afirmar isso é circular."]]],
  ["Então a = qb + r com 0 ≤ r < b. Isso demonstra a existência.","Reorganize r = a − qb",[["Então a = qb + r com 0 < r < b.","r pode ser 0: para a = 6 e b = 3, r = 0."],["Então a = qb + r com 0 ≤ r ≤ b.","A linha anterior mostrou r < b, estritamente."]]],
  ["Se também a = q′b + r′ com 0 ≤ r′ < b, então r − r′ = (q′ − q)b, logo b | r − r′, e |r − r′| < b.","Subtraia as duas equações; os dois restos estão entre 0, …, b − 1",[["Se também a = q′b + r′, então r = r′ porque os dois são restos.","Essa é a afirmação. Mostre: subtraia as duas equações."],["Então r − r′ = b.","|r − r′| é menor que b, então não pode ser b."]]],
  ["O único múltiplo de b estritamente entre −b e b é 0. Então r = r′, daí qb = q′b, logo q = q′. Isso demonstra a unicidade.","b ≠ 0, então b pode ser cancelado",[["Então r = r′, mas q e q′ podem ser diferentes.","qb + r = q′b + r dá qb = q′b, e b ≠ 0, então q = q′."],["Então r − r′ = 1.","1 não é múltiplo de b, a não ser que b = 1, e aí r = r′ = 0 de qualquer jeito."]]]],
 kevin:["Where does the proof use b > 0?","Para deixar S não vazio, para deixar r − b menor que r e para cancelar b no final.",[["Em lugar nenhum: funciona para b = 0 também.","Com b = 0 não existe r com 0 ≤ r < 0. O teorema precisa de b > 0."]]],
 dist:"Tire caixas de tamanho b de a até o que sobra ser o menor possível sem ficar negativo. Se fosse b ou mais, caberia mais uma caixa. Duas sobras diferentes difeririam por menos de uma caixa e, ao mesmo tempo, por um número inteiro de caixas, então são iguais."},

{id:"n1b",chn:1,ref:"Teorema 1.2",title:"O que o Livro contém",method:"Duas direções",
 stmt:"Um número W está no Livro da Água se e somente se W = 4m + 1 para algum inteiro m ≥ 2.",given:"A água pesa 2h + 5: dois hidrogênios de peso par h ≥ 2 e um oxigênio de peso 5",
 steps:[
  ["Se W está no Livro, então W = 2h + 5 com h = 2k para algum inteiro k ≥ 1.","A água é H₂O, e os pesos do hidrogênio são pares e no mínimo 2",[["W = h + 5 com h par.","A água tem dois hidrogênios: 2h + 5."],["W = 2h + 5 com h = 2k + 1.","Os pesos do hidrogênio são pares."]]],
  ["Então W = 4k + 5 = 4(k + 1) + 1, com m = k + 1 ≥ 2.","Álgebra: 4k + 5 = 4k + 4 + 1",[["Então W = 4k + 5: quatro vezes alguma coisa mais 5, não mais 1.","4k + 5 = 4(k + 1) + 1: passe um 4 para dentro das caixas."],["Então W = 4(k + 1) + 1 com m = k + 1 ≥ 1.","k ≥ 1 dá m ≥ 2, a cota mais precisa que o teorema afirma."]]],
  ["Reciprocamente, seja W = 4m + 1 com m ≥ 2, e tome h = 2(m − 1).","Resolva 2h + 5 = 4m + 1 para h",[["Reciprocamente, tome h = 2m.","Aí 2h + 5 = 4m + 5, não 4m + 1."],["Reciprocamente, todo W ímpar está no Livro.","7 = 4 · 1 + 3 é ímpar, e 2h + 5 = 7 dá h = 1, que não é par."]]],
  ["h = 2(m − 1) é par, h ≥ 2 porque m ≥ 2, e 2h + 5 = 4m − 4 + 5 = 4m + 1 = W. Então W está no Livro.","Confira a receita",[["h é par, então terminamos.","Também temos que conferir que h ≥ 2 e que ele realmente dá W."],["h = 2(m − 1) ≥ 0, o que está ótimo.","h = 0 seria um hidrogênio sem peso. m ≥ 2 dá h ≥ 2."]]]],
 kevin:["Por que o Livro começa em 9 e não em 5?","Porque h ≥ 2: a água mais leve pesa 2 · 2 + 5 = 9, então m ≥ 2.",[["Porque 5 é primo.","Ser primo não tem nada a ver: h = 0 não é permitido."]]],
 dist:"Dois hidrogênios de peso par somam um múltiplo de 4, e o oxigênio soma 5, que é 4 mais 1. Na volta, todo número que é um a mais que um múltiplo de 4, de 9 em diante, se divide num oxigênio e dois hidrogênios pares iguais."},

{id:"n1v",chn:1,ref:"Teorema 1.3",title:"Carta do Cofre V1",method:"Demonstração direta",
 stmt:"O produto de dois pesos do Livro é um peso do Livro.",given:"Dois pesos no Livro da Água",
 steps:[
  ["Sejam os pesos 4m + 1 e 4n + 1 com m, n ≥ 2.","Teorema 1.2",[["Sejam os dois pesos 4m + 1.","A mesma letra duas vezes só cobre um peso vezes ele mesmo, como 9 × 9."],["Sejam os pesos 4m e 4n.","Os pesos do Livro são um a mais que um múltiplo de 4."]]],
  ["(4m + 1)(4n + 1) = 16mn + 4m + 4n + 1 = 4(4mn + m + n) + 1.","Expanda o produto (propriedade distributiva)",[["(4m + 1)(4n + 1) = 16mn + 1.","Faltam os termos cruzados 4m e 4n."],["(4m + 1)(4n + 1) = 4mn + 1.","Expanda tudo: 16mn + 4m + 4n + 1."]]],
  ["4mn + m + n ≥ 16 + 2 + 2 ≥ 2.","m, n ≥ 2",[["4mn + m + n é um inteiro, e isso basta.","O Teorema 1.2 também precisa que ele seja no mínimo 2."],["4mn + m + n ≥ 2 porque é positivo.","Positivo só significa ≥ 1. Use m, n ≥ 2."]]],
  ["Então o produto está no Livro.","Teorema 1.2 com 4mn + m + n no lugar de m",[["Então o produto é múltiplo de 4.","Ele é um a mais que um múltiplo de 4."],["Então o produto é um primo do Livro.","9 × 13 = 117 está no Livro, mas é um produto de dois pesos do Livro."]]]],
 kevin:["Isso parece Ímpar × ímpar do Capítulo 0. O que mudou?","Caixas de 4 em vez de pares, e uma conferência de que o resultado é no mínimo 9.",[["Nada: um produto de números ímpares é ímpar, então está no Livro.","Ser ímpar não basta: 3 é ímpar, mas não está no Livro. O Livro precisa de sobra 1 em caixas de 4."]]],
 dist:"Cada peso é uma pilha de quatros mais um. Na multiplicação, toda parte que toca um quatro continua feita de quatros, e só os dois uns se encontram, dando um. Então o produto é uma pilha de quatros mais um, e grande o bastante para estar no Livro."},

/* ---------- Chapter 2 ---------- */
{id:"n2c",chn:2,ref:"Teorema 2.1",title:"Múltiplos comuns",method:"Algoritmo da divisão e minimalidade",
 stmt:"Todo múltiplo comum de a e b é múltiplo de mmc(a, b).",given:"a, b são inteiros positivos; L = mmc(a, b) é o seu menor múltiplo comum positivo",
 steps:[
  ["Seja M um múltiplo comum qualquer de a e b.","Preparação",[["Seja M = L.","Aí não há nada a demonstrar. M tem que ser um múltiplo comum qualquer."],["Seja M = ab.","ab é um múltiplo comum. A afirmação é sobre todos eles."]]],
  ["Divida: M = qL + r com 0 ≤ r < L.","Algoritmo da divisão (Teorema 1.1)",[["Divida: L = qM + r.","Queremos encaixar cópias de L em M, então divida M por L."],["M = qL, porque L divide todo múltiplo comum.","Essa é a própria afirmação: circular."]]],
  ["a e b dividem M e qL, então os dois dividem r = M − qL.","Um divisor comum de dois números divide a diferença deles (caixas se somam)",[["a e b dividem r porque r < L.","Ser pequeno não diz nada sobre divisibilidade."],["Só a divide r.","O mesmo argumento funciona para b."]]],
  ["Então r é um múltiplo comum de a e b com 0 ≤ r < L. Se r > 0, ele seria um múltiplo comum positivo menor que L.","L é o menor múltiplo comum positivo (definição de mmc)",[["Então r = L.","r < L, strictly."],["Então r é negativo.","O algoritmo da divisão dá r ≥ 0."]]],
  ["Então r = 0, e M = qL: L divide M.","Definição de divide",[["Então M = L.","M = qL, e q pode ser qualquer coisa: M = 3L está ótimo."],["Então L divide r, mas talvez não M.","Com r = 0, M = qL é múltiplo de L."]]]],
 kevin:["Por que usar L e não algum outro múltiplo comum?","Porque L é o menor positivo: é isso que torna impossível uma sobra positiva menor.",[["Porque L = ab.","mmc(4, 6) = 12, não 24."]]],
 dist:"Encaixe em M o máximo de cópias do mínimo múltiplo comum que der. A sobra é de novo um múltiplo comum, mas menor que o mínimo, então tem que ser nada."},

{id:"n2m",chn:2,ref:"Teorema 2.2",title:"Encontrou uma vez, encontra sempre",method:"Demonstração direta",
 stmt:"Se x está em dois Livros de passos d e e, então os pesos compartilhados de x em diante são exatamente x, x + L, x + 2L, …, onde L = mmc(d, e).",given:"x está no Livro de passo d e no Livro de passo e",
 steps:[
  ["Seja y ≥ x. Então y está no Livro-d exatamente quando d | y − x.","x está no Livro-d e y vem depois dele, então de x em diante o Livro-d é x, x + d, x + 2d, …",[["y está no Livro-d exatamente quando d | y.","O Livro não começa em 0. Meça a partir de x, um peso que já está nele."],["y está no Livro-d exatamente quando y − x = d.","y − x pode ser qualquer múltiplo de d: d, 2d, 3d, …"]]],
  ["Da mesma forma, y está no Livro-e exatamente quando e | y − x.","A mesma razão, para o Livro-e",[["y está no Livro-e exatamente quando d | y − x.","O Livro-e anda em passos de e."],["y está no Livro-e exatamente quando e | y.","Meça a partir de x, como antes."]]],
  ["Então y está nos dois Livros exatamente quando y − x é um múltiplo comum de d e e.","Definição de múltiplo comum",[["…exatamente quando y − x = de.","de é um múltiplo comum; há outros, e menores."],["…exatamente quando y − x = d + e.","Múltiplos comuns, não somas."]]],
  ["Isso acontece exatamente quando L | y − x, ou seja, quando y é x, x + L, x + 2L, …","Teorema 2.1 para uma direção; d | L e e | L para a outra",[["…exatamente quando y − x = L.","Todo múltiplo de L funciona: 2L, 3L, …"],["…exatamente quando de | y − x.","Para d = 4 e e = 6, 12 | y − x basta. 24 não é necessário."]]]],
 kevin:["A última linha é um “exatamente quando”. Qual direção o Teorema 2.1 dá, e de onde vem a outra?","Teorema 2.1: um múltiplo comum é múltiplo de L. Na outra direção: um múltiplo de L é múltiplo de d e de e, porque d | L e e | L.",[["O Teorema 2.1 dá as duas direções.","Ele só diz que todo múltiplo comum é múltiplo de L. A recíproca é caixas de caixas."]]],
 dist:"A partir de um peso compartilhado, cada Livro anda nos seus próprios passos, então um peso posterior é compartilhado exatamente quando a distância é um número inteiro de passos dos dois Livros. Essas distâncias são exatamente os múltiplos do mínimo múltiplo comum."},

{id:"n2n",chn:2,ref:"Teorema 2.3",title:"Um teste para o nunca",method:"Demonstração direta, depois contrapositiva",
 stmt:"Se os Livros de inícios s, t e passos d, e compartilham um peso, então mdc(d, e) divide s − t.",given:"Os Livros s, s + d, s + 2d, … e t, t + e, t + 2e, … compartilham um peso",
 steps:[
  ["s + id = t + je para alguns inteiros i, j.","Todo peso do primeiro Livro é s + id, todo peso do segundo é t + je",[["s + id = t + id.","Livros diferentes podem dar números diferentes de passos: use duas letras."],["s = t.","Compartilhar um peso não quer dizer compartilhar um início."]]],
  ["Então s − t = je − id.","Reorganize",[["Então s − t = (j − i)(e − d).","Reorganize com cuidado: s − t = je − id."],["Então s − t = id − je.","Confira o sinal: s − t = je − id."]]],
  ["Seja g = mdc(d, e). Então g | d e g | e.","Definição de mdc",[["Então g | s e g | t.","g é construído a partir dos passos d e e, não dos inícios."],["Então g = de.","mdc(4, 6) = 2, não 24."]]],
  ["Então g divide je − id = s − t.","Misturando caixas (Teorema 0.5)",[["Então g = s − t.","g divide s − t; não precisa ser igual. Dividir não é ser igual."],["Então s − t divide g.","Ao contrário: g divide s − t."]]],
  ["Contrapositiva: se mdc(d, e) não divide s − t, os Livros nunca se encontram.","“P implica Q” é equivalente a “não Q implica não P”",[["Recíproca: se mdc(d, e) divide s − t, os Livros se encontram.","Essa é a recíproca. Ela é verdadeira (Teorema 7.3), mas esta demonstração não a mostra."],["Se mdc(d, e) divide s − t, os Livros nunca se encontram.","Ao contrário. O teste detecta o “nunca” quando g não divide."]]]],
 kevin:["Por que os Livros 4n + 1 e 4n + 3 nunca se encontram?","mdc(4, 4) = 4 não divide 1 − 3 = −2.",[["Porque 1 e 3 são ambos ímpares.","Inícios ímpares podem se encontrar: 4n + 1 e 6n + 3 compartilham o 9."]]],
 dist:"Se dois Livros compartilham um peso, a diferença dos seus inícios é feita de passos dos dois Livros. Tudo o que divide os dois passos divide essa diferença. Então, se o mdc dos passos não divide a diferença dos inícios, os Livros nunca podem se encontrar."},

/* ---------- Chapter 3 ---------- */
{id:"n3f",chn:3,ref:"Lema 3.1",title:"O lema da forja, as duas metades",method:"Mesmos divisores, mesmo maior divisor",
 stmt:"Se a = qb + r, então mdc(a, b) = mdc(b, r).",given:"a, b, q, r são inteiros com a = qb + r",
 steps:[
  ["Seja d um divisor comum qualquer de a e b.","Preparação: compare os divisores comuns dos dois pares",[["Seja d = mdc(a, b).","Comece com um divisor comum qualquer; depois os maiores vão coincidir."],["Seja d um divisor qualquer de a.","d também precisa dividir b."]]],
  ["Então d divide a − qb = r.","Misturando caixas: d | a e d | b dão d | a · 1 + b · (−q)",[["Então d divide a + b = r.","r = a − qb."],["Então r divide d.","Ao contrário: d divide r."]]],
  ["Reciprocamente, seja d um divisor comum qualquer de b e r. Então d divide qb + r = a.","Misturando caixas de novo (a receita do lema da forja na bancada)",[["Reciprocamente, todo divisor de r divide a.","d também tem que dividir b: 3 divide r = 3, mas não a = 7 = 2 · 2 + 3."],["Reciprocamente, d divide a porque d ≤ a.","O tamanho não diz nada sobre divisibilidade."]]],
  ["Então os pares (a, b) e (b, r) têm exatamente os mesmos divisores comuns.","As duas linhas anteriores",[["Então a = r.","Mesmos divisores, não mesmos números."],["Então mdc(a, b) divide mdc(b, r), mas talvez não o contrário.","As duas direções foram mostradas."]]],
  ["Os mesmos divisores comuns têm o mesmo maior: mdc(a, b) = mdc(b, r).","Definição de mdc",[["Então mdc(a, b) = r.","mdc(b, r) não precisa ser r."],["Então mdc(a, b) = mdc(a, r).","Não foi isso que mostramos, e é falso: 10 = 2 · 3 + 4, mdc(10, 3) = 1, mas mdc(10, 4) = 2."]]]],
 kevin:["A demonstração precisa de 0 ≤ r < b?","Não. Ela funciona para quaisquer inteiros com a = qb + r. Euclides usa o resto pequeno só para fazer os números encolherem.",[["Sim, senão r não é um resto.","Os passos de divisibilidade nunca usam o tamanho de r."]]],
 dist:"Tudo o que divide a e b também divide o que sobra depois de tirar cópias de b de a, e tudo o que divide b e a sobra divide a de novo. Então os dois pares têm os mesmos divisores comuns e, portanto, o mesmo maior."},

{id:"n3b",chn:3,ref:"Teorema 3.2",title:"Identidade de Bézout",method:"Boa ordenação",
 stmt:"Para inteiros a, b não ambos 0, mdc(a, b) é o menor número positivo da forma ax + by. Em particular, ax + by = mdc(a, b) para alguns inteiros x, y.",given:"a, b são inteiros, não ambos 0",
 steps:[
  ["Seja S o conjunto dos números positivos da forma ax + by. S não é vazio.","a · a + b · b = a² + b² > 0, porque a, b não são ambos 0",[["S não é vazio porque contém mdc(a, b).","É isso que estamos demonstrando: circular."],["S não é vazio porque contém 1.","1 = ax + by só quando mdc(a, b) = 1."]]],
  ["Seja s = ax₀ + by₀ o menor elemento de S.","Princípio da boa ordenação",[["Seja s o maior elemento de S.","S não tem um maior elemento: multiplique x e y por 10."],["Seja s = a + b.","a + b está em S se for positivo, mas não precisa ser o menor."]]],
  ["Divida: a = qs + r com 0 ≤ r < s. Então r = a − q(ax₀ + by₀) = a(1 − qx₀) + b(−qy₀).","Algoritmo da divisão, depois substitua s = ax₀ + by₀",[["Divida: s = qa + r.","Queremos testar se s divide a, então divida a por s."],["r = a − qs, que não é da forma ax + by.","Substitua s = ax₀ + by₀: r = a(1 − qx₀) + b(−qy₀) é dessa forma."]]],
  ["r tem a forma ax + by e r < s, então r não é positivo: r = 0, e s | a. Da mesma forma, s | b.","s é o menor número positivo dessa forma",[["r < s, so r is negative.","O algoritmo da divisão dá r ≥ 0."],["Então s = a.","s divide a; não precisa ser igual a a."]]],
  ["s é um divisor comum de a e b, então s ≤ mdc(a, b).","mdc(a, b) é o máximo divisor comum",[["s é um divisor comum, então s = mdc(a, b).","Um divisor comum não precisa ser o maior. A próxima linha termina o serviço."],["Então s ≥ mdc(a, b).","Ser divisor comum dá a outra desigualdade."]]],
  ["mdc(a, b) divide a e b, então divide ax₀ + by₀ = s, logo mdc(a, b) ≤ s. Portanto s = mdc(a, b).","Misturando caixas; um múltiplo positivo de g é no mínimo g",[["mdc(a, b) ≤ s porque o mdc é o menor.","O mdc é o máximo divisor comum. Use misturando caixas: ele divide s."],["Então mdc(a, b) = 1.","Só quando a e b são coprimos."]]]],
 kevin:["Onde foi usado “a e b não ambos 0”?","Na primeira linha, para saber que S não é vazio.",[["No passo da divisão, para dividir por s.","s > 0 porque está em S. A hipótese foi necessária antes, para S não ser vazio."]]],
 dist:"Pegue a menor mistura positiva de a e b. Dividir a por ela deixa outra mistura que é ainda menor, então não sobra nada: ela divide a, e b também. Todo divisor comum divide qualquer mistura, então essa menor mistura é o máximo divisor comum."},

{id:"n3l",chn:3,ref:"Corolário 3.3",title:"A lenda dos ferreiros",method:"Duas direções",
 stmt:"Uma conta de peso t pode ser equilibrada com pesos a e b se e somente se mdc(a, b) | t.",given:"Pesos a e b, quantos forem necessários, em qualquer um dos pratos",
 steps:[
  ["Uma conta de peso t pode ser equilibrada exatamente quando t = ax + by para alguns inteiros x, y.","Pesos no prato da conta contam como negativos, pesos no outro prato como positivos",[["…exatamente quando t = ax + by com x, y ≥ 0.","Os pesos podem ir em qualquer prato, então x e y podem ser negativos."],["…exatamente quando a | t ou b | t.","3 · 5 − 2 · 7 = 1 equilibra 1 com pesos 5 e 7, e nenhum deles divide 1."]]],
  ["Se t = ax + by, então g = mdc(a, b) divide t.","Misturando caixas (g | a e g | b)",[["Se t = ax + by, então t = g.","Muitos números são misturas. Todos são múltiplos de g, não iguais a ele."],["Se t = ax + by, então t divide g.","Ao contrário."]]],
  ["Reciprocamente, Bézout dá g = ax₀ + by₀.","Teorema 3.2",[["Reciprocamente, g = a + b.","mdc(5, 7) = 1, não 12."],["Reciprocamente, g = ab.","O mdc divide a, então é no máximo a."]]],
  ["Se t = gk, então t = a(kx₀) + b(ky₀): a conta se equilibra.","Multiplique a receita de g por k",[["Se t = gk, então t = a(x₀ + k) + b(y₀ + k).","Multiplique, não some: t = a(kx₀) + b(ky₀)."],["Se t = gk, então t = a(kx₀) + by₀.","Os dois termos têm que ser multiplicados por k."]]]],
 kevin:["Com pesos 5 e 7, como você equilibra 4?","Multiplique 1 = 3 · 5 − 2 · 7 por 4: 4 = 12 · 5 − 8 · 7.",[["4 = 5 − 1, então use um 5 e tire um 1.","Não existe peso 1. Construa o 1 primeiro com 5 e 7."]]],
 dist:"Todo equilíbrio é uma mistura dos dois pesos, e todo divisor comum dos pesos divide qualquer mistura. Na volta, Bézout dá uma mistura igual ao mdc, e repetir essa receita vezes suficientes equilibra qualquer múltiplo do mdc."},

/* ---------- Chapter 4 ---------- */
{id:"n4s",chn:4,ref:"Teorema 4.2",title:"Todas as soluções",method:"Duas direções, com o lema de Euclides",
 stmt:"Seja d = mdc(a, b) e suponha que (x₀, y₀) resolve ax + by = c. Então as soluções são exatamente x = x₀ + (b/d)t, y = y₀ − (a/d)t, com t um inteiro qualquer.",given:"ax₀ + by₀ = c, d = mdc(a, b), a e b diferentes de 0",
 steps:[
  ["Para todo inteiro t, x = x₀ + (b/d)t, y = y₀ − (a/d)t é uma solução.","a(b/d)t − b(a/d)t = (ab/d)t − (ab/d)t = 0, então o total continua sendo c",[["Para todo t, x = x₀ + bt, y = y₀ + at é uma solução.","Aí o total muda 2abt. As mudanças têm que se cancelar, então o y desce."],["Para todo t, x = x₀ + t, y = y₀ − t é uma solução.","Aí o total muda (a − b)t, que não é 0, a não ser que a = b."]]],
  ["Reciprocamente, seja (x, y) uma solução qualquer. Subtraindo, a(x − x₀) = b(y₀ − y).","ax + by = c = ax₀ + by₀",[["Subtraindo, a(x − x₀) = b(y − y₀).","Move the b terms carefully: b(y₀ − y)."],["Então x = x₀ e y = y₀.","Há muitas soluções. O ponto é descrever todas."]]],
  ["Divida por d: (a/d)(x − x₀) = (b/d)(y₀ − y), onde a/d e b/d são inteiros com mdc 1.","d = mdc(a, b); dividir a e b pelo mdc deixa números coprimos",[["Divida por ab.","Queremos inteiros dos dois lados, então divida pelo mdc."],["a/d e b/d ainda compartilham o fator d.","Dividir pelo mdc tira todos os fatores comuns: mdc(a/d, b/d) = 1."]]],
  ["b/d divide (a/d)(x − x₀) e mdc(b/d, a/d) = 1, então b/d divide x − x₀: x − x₀ = (b/d)t para algum inteiro t.","Lema de Euclides (Lema 4.1)",[["b/d divide x − x₀ só porque divide o produto.","Sem mdc 1 isso falha: 6 divide 4 · 3, mas não 4. O lema de Euclides precisa de números coprimos."],["a/d divide x − x₀.","Veja qual número divide o produto: é b/d."]]],
  ["Substitua: (a/d)(b/d)t = (b/d)(y₀ − y), então y₀ − y = (a/d)t, ou seja, y = y₀ − (a/d)t.","Cancele b/d, que não é 0",[["Então y = y₀ + (a/d)t.","Sign: y₀ − y = (a/d)t gives y = y₀ − (a/d)t."],["Então y = y₀ − at.","Cancele b/d dos dois lados: sobra (a/d)t."]]]],
 kevin:["Por que dividir por d antes de usar o lema de Euclides?","O lema de Euclides precisa de números coprimos, e a/d e b/d são coprimos, enquanto a e b podem não ser.",[["Para deixar os números menores.","O tamanho não é o ponto. Sem coprimalidade, o lema de Euclides não se aplica."]]],
 dist:"Duas soluções quaisquer diferem por uma mudança que mantém o total igual. Cancele o fator comum, e as partes coprimas obrigam a mudança em x a ser um número inteiro de passos de b sobre d, o que fixa também a mudança em y."},

{id:"n4m",chn:4,ref:"Teorema 4.3",title:"O espelho",method:"Soluções padrão",
 stmt:"Para moedas coprimas a, b e N = ab − a − b: para todo inteiro t, exatamente um entre t e N − t é pagável.",given:"mdc(a, b) = 1; um pedágio t é pagável quando t = ax + by com x, y ≥ 0",
 steps:[
  ["Entre as soluções de ax + by = t, exatamente uma tem 0 ≤ x ≤ b − 1. Chame-a de solução padrão.","Existem soluções por Bézout, e pelo Teorema 4.2 com d = 1 os valores de x são x₀ + bt: exatamente um em cada sequência de b inteiros consecutivos",[["Exatamente uma solução tem x ≥ 0.","Infinitas têm x ≥ 0: x₀ + bt para t grande."],["Toda solução tem 0 ≤ x ≤ b − 1.","x anda em passos de b, então só um valor cai em 0, …, b − 1."]]],
  ["t é pagável exatamente quando sua solução padrão tem y ≥ 0.","Toda outra solução tem x < 0, ou x ≥ b com um y menor",[["t é pagável exatamente quando alguma solução tem x ≥ 0.","Também precisamos de y ≥ 0. Entre as soluções com x ≥ 0, a padrão é a que tem o maior y."],["t é pagável exatamente quando t ≥ 0.","Com moedas 5 e 7, o pedágio 1 não é pagável."]]],
  ["Se (x, y) é a solução padrão de t, então N − t = a(b − 1 − x) + b(−1 − y).","N − t = ab − a − b − ax − by; reagrupe",[["N − t = a(b − x) + b(a − y).","Expanda: ab − ax + ab − by = 2ab − t, não N − t."],["N − t = a(−x) + b(−y).","Isso é −t. N acrescenta ab − a − b = a(b − 1) + b(−1)."]]],
  ["0 ≤ b − 1 − x ≤ b − 1, então esta é a solução padrão de N − t.","0 ≤ x ≤ b − 1",[["b − 1 − x pode ser negativo.","x ≤ b − 1 dá b − 1 − x ≥ 0."],["É uma solução, mas talvez não a padrão.","Seu valor de x está em 0, …, b − 1, e só a solução padrão faz isso."]]],
  ["Então N − t é pagável exatamente quando −1 − y ≥ 0, ou seja, quando y < 0: exatamente quando t não é pagável.","Teste de pagabilidade para N − t e para t (segunda linha)",[["N − t é pagável exatamente quando y ≥ 0.","Its y-value is −1 − y, and −1 − y ≥ 0 means y ≤ −1."],["Os dois podem ser pagáveis quando y = −1/2.","y is an integer: either y ≥ 0 or y ≤ −1."]]]],
 kevin:["Onde foi usado mdc(a, b) = 1?","Na primeira linha: existem soluções, e x anda em passos de b, então exatamente um x cai em 0, …, b − 1.",[["Em lugar nenhum.","Com moedas 4 e 6, pedágios ímpares não têm solução nenhuma."]]],
 dist:"Todo pedágio tem um jeito padrão de ser escrito com poucas moedas a. O pedágio espelho N − t tem o jeito padrão espelhado, e seu número de moedas b é menos um menos o número original. Exatamente uma dessas duas contagens não é negativa, então exatamente um pedágio de cada par espelhado é pagável."},

{id:"n4t",chn:4,ref:"Corolário 4.4",title:"O teorema do pedágio de Sylvester",method:"Use o espelho",
 stmt:"Para moedas coprimas a, b, o maior pedágio impagável é N = ab − a − b, e exatamente (a − 1)(b − 1)/2 pedágios são impagáveis.",given:"mdc(a, b) = 1 e o espelho (Teorema 4.3)",
 steps:[
  ["Pedágios negativos nunca são pagáveis.","ax + by ≥ 0 whenever x, y ≥ 0",[["0 não é pagável.","0 = a · 0 + b · 0: não pague nada."],["Pedágios negativos são pagáveis com moedas negativas.","Paying means x, y ≥ 0."]]],
  ["Se t > N, então N − t < 0 é impagável, então t é pagável.","O espelho (Teorema 4.3)",[["Se t > N, então t é impagável.","O espelho diz o contrário: seu parceiro é negativo, portanto impagável, então t é pagável."],["Se t > N, então t é pagável porque é grande.","Só o tamanho não demonstra nada; o espelho demonstra."]]],
  ["N é impagável, porque seu espelho N − N = 0 é pagável.","O espelho (Teorema 4.3)",[["N é pagável, já que N = ab − a − b.","−a − b quer dizer moedas negativas. O espelho decide: 0 é pagável, então N não é."],["N + 1 é o maior pedágio impagável.","Todo pedágio acima de N é pagável."]]],
  ["Então todo pedágio impagável está em 0, 1, …, N, e N é o maior.","As três linhas anteriores",[["Então todo número até N é impagável.","0 é pagável, e a também. Os pedágios impagáveis estão espalhados."],["Então há N pedágios impagáveis.","Só metade de 0, …, N é impagável, como mostra a próxima linha."]]],
  ["O espelho forma pares de t com N − t dentro de 0, …, N. Cada par tem um pedágio pagável e um impagável, e nenhum pedágio é seu próprio espelho.","Teorema 4.3; N é ímpar para a, b coprimos, então t = N − t é impossível",[["Algum pedágio pode ser seu próprio espelho.","Isso precisa de N = 2t, mas N = ab − a − b é sempre ímpar quando a e b são coprimos."],["Cada par tem dois pedágios impagáveis.","O espelho diz que exatamente um de cada par é pagável."]]],
  ["Então exatamente (N + 1)/2 = (a − 1)(b − 1)/2 pedágios são impagáveis.","N + 1 números, metade deles; e ab − a − b + 1 = (a − 1)(b − 1)",[["Então exatamente N/2 são impagáveis.","Há N + 1 números de 0 a N."],["Então exatamente (a − 1)(b − 1) são impagáveis.","Essa é a quantidade de números de 0 a N; metade deles é impagável."]]]],
 kevin:["Confira a contagem para moedas 5 e 7.","N = 23, e (4 · 6)/2 = 12 pedágios são impagáveis.",[["N = 23, então 23 pedágios são impagáveis.","Só metade dos 24 números 0, …, 23 é impagável: 12."]]],
 dist:"Acima de N todo pedágio é pagável, porque seu espelho é negativo, e o próprio N não é, porque seu espelho é zero. O espelho divide os números de 0 a N em pares com exatamente um pedágio impagável cada, então metade deles é impagável."},

/* ---------- Chapter 5 ---------- */
{id:"n5p",chn:5,ref:"Lema 5.1",title:"Todo número tem um divisor primo",method:"Menor contraexemplo",
 stmt:"Todo inteiro n > 1 é divisível por algum primo.",given:"n > 1 é um inteiro",
 steps:[
  ["Seja D o conjunto dos divisores de n maiores que 1. D não é vazio.","n > 1 divide a si mesmo",[["D não é vazio porque contém 2.","2 divide n só quando n é par."],["D não é vazio porque contém 1.","D só contém divisores maiores que 1."]]],
  ["Seja q o menor elemento de D.","Princípio da boa ordenação",[["Seja q o maior elemento de D.","O maior é o próprio n, que pode ser composto."],["Seja q = 2.","2 não precisa dividir n."]]],
  ["Se q fosse composto, então q = ab com 1 < a < q.","Definição de composto",[["Se q fosse composto, então q = 1 · q.","Todo número é 1 · q. Composto quer dizer uma fatoração com as duas partes maiores que 1."],["Se q fosse composto, q seria par.","9 é composto e ímpar."]]],
  ["Então a | q e q | n, logo a | n: a está em D e é menor que q. Isso é impossível, então q é primo.","Caixas de caixas (Teorema 0.4); q é o menor elemento de D",[["Então a | n porque a < n.","Ser menor não quer dizer dividir. Use a | q e q | n."],["Então q é primo porque q < n.","Ser menor que n não é a razão; ser o menor de D é."]]]],
 kevin:["Por que escolher o menor divisor maior que 1?","Qualquer fator dele seria um divisor maior que 1 ainda menor, então ele não pode ter nenhum.",[["Porque números pequenos geralmente são primos.","“Geralmente” não é demonstração. Ser o menor proíbe um fator menor."]]],
 dist:"Olhe o menor divisor de n maior que 1. Se ele pudesse ser quebrado em fatores menores, esses fatores também dividiriam n e seriam ainda menores. Então ele não pode ser quebrado: é primo."},

{id:"n5e",chn:5,ref:"Teorema 5.2",title:"Os picos nunca acabam",method:"Construção",
 stmt:"Existem infinitos primos.",given:"Qualquer lista finita de primos p₁, …, pₖ",
 steps:[
  ["Seja N = p₁p₂⋯pₖ + 1.","Construção",[["Seja N = p₁p₂⋯pₖ, que tem que ser primo.","N = p₁⋯pₖ é divisível por todo pᵢ, então não é primo. O + 1 é o que ajuda."],["Seja N = p₁ + p₂ + ⋯ + pₖ + 1.","Uma soma não ajuda: precisamos que todo pᵢ divida a parte grande."]]],
  ["N > 1, então algum primo q divide N.","Lema 5.1",[["N é primo.","Nem sempre: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30.031 = 59 · 509."],["N não tem divisores primos.","Todo inteiro maior que 1 tem um (Lema 5.1)."]]],
  ["Se q fosse algum pᵢ, ele dividiria N e p₁⋯pₖ, então dividiria a diferença deles, 1.","Um divisor comum de dois números divide a diferença deles",[["Se q fosse algum pᵢ, então q = N.","q divide N; não precisa ser igual a ele."],["q não pode estar na lista porque q é maior que todo pᵢ.","Nada diz que q é maior. Mostre que ele não é nenhum deles."]]],
  ["Nenhum primo divide 1, então q é um primo que não está na lista. Nenhuma lista finita contém todos os primos.","Primos são maiores que 1",[["Então N é um primo novo.","N não precisa ser primo. Seu divisor primo q é que é novo."],["Então existem exatamente k + 1 primos.","Comece de novo a partir de qualquer lista maior: nenhuma lista está completa."]]]],
 kevin:["2 · 3 · 5 · 7 · 11 · 13 + 1 = 30.031 = 59 · 509. Isso quebra a demonstração?","Não. A demonstração nunca diz que N é primo, só que seus divisores primos (aqui 59 e 509) não estão na lista.",[["Sim: N deveria ser primo.","Essa é uma leitura errada comum. O primo novo é um divisor de N."]]],
 dist:"Multiplique todos os primos de uma lista e some um. Esse número tem um divisor primo, mas todo primo da lista deixa resto um, então o divisor é novo. Nenhuma lista pode conter todos os primos."},

{id:"n5s",chn:5,ref:"Proposição 5.3",title:"Por que o crivo pode parar cedo",method:"Demonstração direta",
 stmt:"Um número composto n tem um divisor primo p ≤ √n.",given:"n é composto",
 steps:[
  ["Escreva n = ab com 1 < a ≤ b.","n é composto; chame o fator menor de a",[["Escreva n = ab com 1 < a < b.","a = b é possível: 49 = 7 · 7."],["Escreva n = a².","A maioria dos compostos não é quadrado."]]],
  ["Então a² ≤ ab = n, logo a ≤ √n.","Multiplique a ≤ b por a > 0 e depois tire raízes quadradas",[["Então a ≤ n/2, logo a ≤ √n.","n/2 é maior que √n para n > 4. Use a² ≤ ab."],["Então b ≤ √n.","b é o fator maior: b ≥ √n."]]],
  ["a > 1 tem um divisor primo p, e p ≤ a ≤ √n.","Lema 5.1; um divisor positivo é no máximo o próprio número",[["O próprio a é primo.","a pode ser composto: 16 = 4 · 4. Tome um divisor primo de a."],["p ≤ √n porque p é primo.","Primos podem ser grandes. A razão é p ≤ a ≤ √n."]]],
  ["p | a e a | n, então p | n.","Caixas de caixas (Teorema 0.4)",[["p | n porque p ≤ n.","O tamanho não diz nada sobre dividir."],["n | p.","Ao contrário: p divide n."]]]],
 kevin:["Por que um crivo até 120 só precisa dos primos 2, 3, 5 e 7?","√120 < 11, so every composite up to 120 has a prime divisor of at most 7.",[["Porque 120 = 2 · 3 · 4 · 5.","A razão é √120 < 11, não uma fatoração de 120."]]],
 dist:"Se um número se divide em dois fatores, o menor é no máximo a sua raiz quadrada. Um divisor primo desse fator menor é ainda menor, e também divide o número original."},

{id:"n5l",chn:5,ref:"Lema 5.4",title:"O lema de Euclides para primos",method:"Casos, com o lema de Euclides",
 stmt:"Se um primo p divide ab, então p | a ou p | b. Mais em geral, se p divide um produto de vários números, ele divide um deles.",given:"p é primo e p | ab",
 steps:[
  ["Suponha que p ∤ a.","Para demonstrar “p | a ou p | b”, mostre que, se a primeira falha, a segunda vale",[["Suponha que p | a.","Aí não sobra nada a demonstrar. O caso interessante é p ∤ a."],["Suponha que p ∤ ab.","A hipótese é p | ab."]]],
  ["Então mdc(p, a) = 1.","Os divisores positivos de p são só 1 e p, e p ∤ a",[["Então mdc(p, a) = p.","Isso significaria p | a, que supusemos ser falso."],["Então mdc(p, a) = a.","Isso significaria a | p, verdade só para a = ±1 ou ±p."]]],
  ["Então p | b.","Lema de Euclides (Lema 4.1): p | ab e mdc(p, a) = 1",[["Então p = b.","Divide, não é igual."],["Então p | a, afinal.","Supusemos p ∤ a. O lema de Euclides cai em b."]]],
  ["Para vários fatores, use indução: p | a₁(a₂⋯aᵣ) dá p | a₁ ou p | a₂⋯aᵣ, e o segundo produto tem um fator a menos.","Indução no número de fatores",[["Para vários fatores, p divide todos eles.","Um basta: 2 divide 3 · 4 · 5, mas não 3."],["Para vários fatores, falha.","Vale: agrupe o produto como a₁ vezes o resto."]]]],
 kevin:["Por que o enunciado precisa que p seja primo?","A segunda linha usa que p não tem divisores além de 1 e p. Para 6: 6 divide 4 · 9 = 36, mas não divide nem 4 nem 9.",[["Não precisa: funciona para todo número.","Veja o caderno de casos de Kevin: 6 divide 4 · 9 = 36, mas nem 4 nem 9."]]],
 dist:"Se um primo não divide a, ele não tem fator em comum com a, porque seus únicos fatores são 1 e ele mesmo. Aí o lema de Euclides empurra o primo para b."},

{id:"n5f",chn:5,ref:"Teorema 5.5",title:"Teorema Fundamental da Aritmética",method:"Indução forte, depois menor contraexemplo",
 stmt:"Todo inteiro n > 1 é um produto de primos, e esse produto é único a menos da ordem dos fatores.",given:"n > 1 é um inteiro",
 steps:[
  ["Existência, por indução forte: se n é primo, é um produto de um primo só.","Um primo sozinho conta como produto de um primo",[["Se n é primo, n = 1 · n não é um produto de primos.","Um primo sozinho conta como produto de um primo. O 1 não é primo e nunca aparece."],["Todo n é primo.","Compostos existem: 6 = 2 · 3."]]],
  ["Senão, n = ab com 1 < a, b < n. Então a e b são produtos de primos, e n também é.","Hipótese de indução forte: todo número de 2 a n − 1 é um produto de primos",[["Senão, n = ab com 1 < a, b < n, e a e b são primos.","Não precisam ser: 24 = 4 · 6. Use a hipótese de indução."],["Senão, n = 1 · n, um produto de primos por indução.","n não é menor que n. Os fatores têm que ser estritamente menores."]]],
  ["Unicidade: suponha que algum número tenha duas fatorações em primos diferentes, e seja n o menor desses números: n = p₁⋯pᵣ = q₁⋯qₛ.","Boa ordenação: tome o menor contraexemplo",[["Suponha que 12 tenha duas fatorações.","Temos que excluir todo número, não testar um."],["Seja n = p₁⋯pᵣ = q₁⋯qₛ com todo pᵢ = qᵢ.","Isso supõe o que queremos demonstrar."]]],
  ["p₁ divide q₁⋯qₛ, então p₁ | qⱼ para algum j, e portanto p₁ = qⱼ.","Lema 5.4; o único divisor de um primo maior que 1 é ele mesmo",[["p₁ divide q₁⋯qₛ, então p₁ = q₁.","O Lema 5.4 diz que p₁ divide algum qⱼ, não necessariamente o primeiro."],["p₁ < qⱼ.","Eles são iguais: qⱼ é primo e p₁ > 1 o divide."]]],
  ["Cancele p₁ = qⱼ: n/p₁ é menor que n e ainda tem duas fatorações diferentes. Isso contradiz a escolha de n.","Tirar o mesmo primo de duas listas diferentes deixa duas listas diferentes",[["Cancele p₁: agora n/p₁ é primo.","Não precisa ser primo. O ponto é que ele é menor e tem duas fatorações."],["Cancele p₁ = qⱼ: então as duas fatorações eram iguais.","Ainda não: obtemos um contraexemplo menor, o que é impossível."]]]],
 kevin:["No Mercado de Hilbert, 693 = 9 · 77 = 21 · 33. Qual linha desta demonstração falha lá?","A linha que usa o Lema 5.4: no Mercado, 9 divide 21 · 33, mas não divide nem 21 nem 33.",[["A parte da existência.","A existência também funciona no Mercado. A unicidade quebra, porque o Lema 5.4 falha."]]],
 dist:"Quebre um número em fatores menores até sobrarem só primos. Para a unicidade, tome o menor número com duas fatorações: um primo de um lado tem que dividir, e portanto ser igual a, um primo do outro lado, e cancelá-lo dá um número assim menor, o que é impossível."},

{id:"n5d",chn:5,ref:"Corolário 5.6",title:"Divisores a partir dos primos",method:"Unicidade, depois contagem",
 stmt:"Se n = p₁^e₁ ⋯ pₖ^eₖ, os divisores positivos de n são os números p₁^f₁ ⋯ pₖ^fₖ com 0 ≤ fᵢ ≤ eᵢ. Então n tem τ(n) = (e₁ + 1)⋯(eₖ + 1) divisores.",given:"n = p₁^e₁ ⋯ pₖ^eₖ, com primos pᵢ diferentes",
 steps:[
  ["Se d | n, escreva n = dm com m um inteiro positivo.","Definição de divide",[["Se d | n, então d é um dos primos pᵢ.","6 divide 12 = 2² · 3, e 6 não é primo."],["Se d | n, escreva d = nm.","Ao contrário: n = dm."]]],
  ["Juntar as fatorações de d e m dá uma fatoração de n.","Multiplique os dois produtos de primos",[["A fatoração de d é a fatoração de n.","d é só uma parte de n; m fornece o resto."],["Então d e m usam os mesmos primos.","Não é necessário, e é falso: 12 = 4 · 3."]]],
  ["Então d usa só os primos p₁, …, pₖ, cada pᵢ no máximo eᵢ vezes: d = p₁^f₁ ⋯ pₖ^fₖ com 0 ≤ fᵢ ≤ eᵢ.","Unicidade da fatoração (Teorema 5.5)",[["Então d pode usar um primo que n não usa.","Aí n teria duas fatorações, uma com esse primo e outra sem: impossível pela unicidade."],["Então fᵢ = eᵢ para todo i.","fᵢ pode ser qualquer coisa de 0 a eᵢ: 2 divide 12 com expoente 1 < 2."]]],
  ["Reciprocamente, todo produto desses divide n: n = d · p₁^(e₁−f₁) ⋯ pₖ^(eₖ−fₖ).","Todos os expoentes eᵢ − fᵢ são ≥ 0",[["Reciprocamente, qualquer produto dos pᵢ divide n.","Os expoentes têm que ficar no máximo eᵢ: 2³ não divide 12."],["Reciprocamente, d divide n só se d é primo.","1, 4 e 6 dividem 12."]]],
  ["Cada fᵢ tem eᵢ + 1 escolhas, então τ(n) = (e₁ + 1)⋯(eₖ + 1).","Princípio da contagem; listas de expoentes diferentes dão números diferentes (unicidade)",[["Cada fᵢ tem eᵢ escolhas, então τ(n) = e₁⋯eₖ.","fᵢ = 0 também é uma escolha: 0, 1, …, eᵢ."],["τ(n) = e₁ + ⋯ + eₖ + 1.","As escolhas se multiplicam: 12 = 2² · 3 tem 3 · 2 = 6 divisores."]]]],
 kevin:["Por que duas listas de expoentes diferentes nunca dão o mesmo divisor?","Unicidade da fatoração (Teorema 5.5).",[["Porque os primos são ímpares.","2 é primo. A razão é a unicidade."]]],
 dist:"Um divisor e seu parceiro multiplicados dão n, então, pela unicidade, o divisor é construído com os próprios primos de n, nunca usando mais de cada um do que n tem. Cada expoente pode ser escolhido de forma independente, então as quantidades de escolhas se multiplicam."},

{id:"n5h",chn:5,ref:"Missão extra",title:"A volta das Cem Portas",method:"Conte os divisores com o Corolário 5.6",
 stmt:"τ(n) é ímpar exatamente quando n é um quadrado perfeito. Então, no Salão das Cem Portas, a porta n termina aberta exatamente quando n é um quadrado.",given:"n = p₁^e₁ ⋯ pₖ^eₖ (Teorema 5.5); a porta n começa fechada e é virada uma vez para cada divisor de n",
 steps:[
  ["τ(n) = (e₁ + 1)(e₂ + 1)⋯(eₖ + 1).","Divisores a partir dos primos (Corolário 5.6)",[["τ(n) = e₁ + e₂ + ⋯ + eₖ.","Isso conta os fatores primos com repetição: 12 = 2² · 3 dá 3, mas 12 tem 6 divisores."],["τ(n) = e₁e₂⋯eₖ.","Cada expoente de um divisor também pode ser 0, então são e + 1 escolhas, não e."]]],
  ["τ(n) é ímpar ⇔ todo fator eᵢ + 1 é ímpar.","Um produto é ímpar exatamente quando todos os fatores são ímpares (Teorema 0.1)",[["τ(n) é ímpar ⇔ algum fator eᵢ + 1 é ímpar.","Um único fator par deixa o produto inteiro par."],["τ(n) é ímpar ⇔ o número de primos k é ímpar.","O número de primos não importa: 4 = 2² tem 3 divisores."]]],
  ["⇔ todo expoente eᵢ é par.","e + 1 é ímpar exatamente quando e é par (vizinhos, Capítulo 0)",[["⇔ todo expoente eᵢ é ímpar.","Aí todo eᵢ + 1 seria par."],["⇔ todo expoente eᵢ é 2.","Outros expoentes pares também servem: 16 = 2⁴ tem 5 divisores."]]],
  ["⇔ n = (p₁^(e₁/2) ⋯ pₖ^(eₖ/2))² é um quadrado perfeito.","Elevar ao quadrado dobra cada expoente, e a fatoração é única (Teorema 5.5)",[["⇔ n é primo.","Um primo tem exatamente 2 divisores, um número par."],["⇔ n é par.","9 é ímpar e é um quadrado: τ(9) = 3."]]],
  ["A porta n é virada τ(n) vezes, então termina aberta ⇔ τ(n) é ímpar ⇔ n é um quadrado.","Um número ímpar de viradas muda a porta; um número par a deixa como estava",[["A porta n é virada n vezes.","O visitante d mexe na porta n só quando d divide n."],["A porta n termina aberta ⇔ τ(n) é par.","Um número par de viradas a deixa fechada de novo."]]]],
 kevin:["Quais das cem portas terminam abertas?","Os dez quadrados 1, 4, 9, …, 100.",[["Os primos.","Uma porta prima é virada duas vezes, por 1 e por ela mesma, e termina fechada."],["As portas ímpares.","A porta 3 é virada duas vezes e termina fechada, enquanto a porta 4 termina aberta."]]],
 dist:"Cada primo dá e + 1 escolhas de expoente; a contagem é ímpar só quando todos os expoentes são pares, que é exatamente a cara de um quadrado, então só as portas quadradas são viradas um número ímpar de vezes."},

{id:"n5k",chn:5,ref:"Teorema 5.7",title:"Os números perfeitos de Euclides",method:"Cálculo direto",
 stmt:"Se q = 2ᵏ⁺¹ − 1 é primo, então n = 2ᵏq é perfeito.",given:"k ≥ 1 e q = 2ᵏ⁺¹ − 1 é primo (então q é ímpar)",
 steps:[
  ["Os divisores de n = 2ᵏq são 2ⁱ e 2ⁱq para 0 ≤ i ≤ k.","Corolário 5.6, já que n = 2ᵏ · q¹ com q um primo ímpar",[["Os divisores de n são 2ⁱ para 0 ≤ i ≤ k.","q e seus múltiplos 2ⁱq também dividem n."],["Os divisores de n são 1, 2, q e n.","28 = 4 · 7 também tem os divisores 4 e 14."]]],
  ["A soma deles é (1 + 2 + ⋯ + 2ᵏ)(1 + q).","Expanda: cada 2ⁱ encontra 1 e q exatamente uma vez",[["A soma deles é (1 + 2 + ⋯ + 2ᵏ) + q.","Os divisores 2ⁱq somam q(1 + ⋯ + 2ᵏ), não q."],["A soma deles é 2ᵏ(1 + q).","Todas as potências 1, 2, …, 2ᵏ aparecem, não só 2ᵏ."]]],
  ["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹ − 1 = q, e 1 + q = 2ᵏ⁺¹.","Soma geométrica: se S = 1 + 2 + ⋯ + 2ᵏ, então 2S − S = 2ᵏ⁺¹ − 1",[["1 + 2 + ⋯ + 2ᵏ = 2ᵏ⁺¹.","Errou por um: 1 + 2 + 4 = 7 = 2³ − 1."],["1 + 2 + ⋯ + 2ᵏ = k(k + 1)/2.","Isso é 1 + 2 + 3 + ⋯ + k, não as potências de 2."]]],
  ["Então os divisores somam q · 2ᵏ⁺¹ = 2 · 2ᵏq = 2n, e sem o próprio n somam n.","Definição de perfeito: os divisores diferentes de n somam n",[["Então os divisores, incluindo n, somam n.","Incluindo n, a soma é 2n."],["Então n é primo.","n = 2ᵏq é par e maior que 2, então é composto."]]]],
 kevin:["Onde a demonstração usou que q é primo?","Na primeira linha: se q fosse composto, n teria mais divisores (Corolário 5.6).",[["Em lugar nenhum.","Teste k = 3: q = 15 não é primo, e 8 · 15 = 120 não é perfeito."]]],
 dist:"Quando q é primo, os divisores de 2ᵏq são as potências de 2 e essas potências vezes q. Somá-los dá (2ᵏ⁺¹ − 1) vezes 2ᵏ⁺¹, que é o dobro de n. Tire n, e sobra n."},

/* ---------- Chapter 6 ---------- */
{id:"n6c",chn:6,ref:"Teorema 6.1",title:"Mesma marca, mesma classe",method:"Duas direções",
 stmt:"a ≡ b (mod m) exatamente quando a e b deixam o mesmo resto na divisão por m. Então os inteiros se dividem em exatamente m classes.",given:"m > 0; a ≡ b (mod m) quer dizer m | a − b",
 steps:[
  ["Escreva a = qm + r e b = q′m + r′ com 0 ≤ r, r′ < m.","Algoritmo da divisão (Teorema 1.1)",[["Escreva a = qm e b = q′m.","Nem todo número é múltiplo de m. Os restos são o ponto."],["Escreva a = qm + r e b = qm + r.","As mesmas letras forçariam a = b."]]],
  ["Então a − b = (q − q′)m + (r − r′).","Subtraia",[["Então a − b = (q − q′)m.","Os restos só desaparecem quando são iguais."],["Então a − b = (q + q′)m + (r + r′).","Subtraia, não some."]]],
  ["Se r = r′, então a − b = (q − q′)m, logo m | a − b: a ≡ b.","Definição de congruência",[["Se r = r′, então a = b.","7 e 12 deixam ambos 2 mod 5, mas 7 ≠ 12."],["Se r = r′, então m | a + b.","A diferença, não a soma."]]],
  ["Reciprocamente, se m | a − b, então m | r − r′, e |r − r′| < m, logo r = r′.","r − r′ = (a − b) − (q − q′)m, e o único múltiplo de m estritamente entre −m e m é 0",[["Reciprocamente, se m | a − b, então r − r′ = m.","|r − r′| < m, então não pode ser m."],["Reciprocamente, se m | a − b, então a = b.","Congruente não quer dizer igual."]]],
  ["Então ≡ quer dizer “mesmo resto”, que se comporta como a igualdade. Todo inteiro tem exatamente um resto, então há exatamente m classes.","A igualdade de restos é reflexiva, simétrica e transitiva; os restos são únicos (Teorema 1.1)",[["Então há m − 1 classes.","Os restos são 0, 1, …, m − 1: são m."],["Então há infinitas classes.","Infinitos números, mas só m restos."]]]],
 kevin:["Onde a unicidade do resto é usada?","Na última linha: cada inteiro está em exatamente uma classe.",[["Na linha “se r = r′, então m | a − b”.","Essa linha só precisa que os restos existam."]]],
 dist:"Dois números na mesma marca do relógio de m diferem por voltas inteiras, e dois números que diferem por voltas inteiras deixam o mesmo resto. Então congruência é só “mesmo resto”, e existe exatamente um resto para cada marca."},

{id:"n6p",chn:6,ref:"Teorema 6.2",title:"Relógios subtraem e elevam a potências",method:"Reagrupamento, depois indução",
 stmt:"Se a ≡ b e c ≡ d (mod m), então a − c ≡ b − d, e aᵏ ≡ bᵏ (mod m) para todo k ≥ 1.",given:"m | a − b e m | c − d",
 steps:[
  ["(a − c) − (b − d) = (a − b) − (c − d), uma diferença de dois múltiplos de m, então a − c ≡ b − d.","Reagrupe; uma diferença de múltiplos de m é um múltiplo de m",[["(a − c) − (b − d) = (a − b) + (c − d).","Sinal: −c + d = −(c − d)."],["Não dá para fazer diferenças num relógio.","A subtração funciona como a adição: m divide a diferença reagrupada."]]],
  ["Potências: para k = 1, a¹ ≡ b¹ é o dado a ≡ b.","Caso base da indução",[["Para k = 0, a⁰ ≡ b⁰ é o dado a ≡ b.","Para k = 0 isso diz 1 ≡ 1. O dado a ≡ b é o caso k = 1."],["Para k = 2, a² ≡ b² porque funcionou para 2 ≡ 7 (mod 5).","Um exemplo não é um caso base. k = 1 é exatamente a hipótese."]]],
  ["Suponha que aᵏ⁻¹ ≡ bᵏ⁻¹. Multiplique por a ≡ b: aᵏ = aᵏ⁻¹ · a ≡ bᵏ⁻¹ · b = bᵏ.","Passo de indução: a regra do relógio para produtos com c = aᵏ⁻¹ e d = bᵏ⁻¹ (receita de bancada Relógios se multiplicam)",[["Suponha que aᵏ ≡ bᵏ. Então aᵏ ≡ bᵏ.","Isso é circular: suponha o caso k − 1 e depois demonstre o caso k."],["aᵏ ≡ bᵏ porque a ≡ b quer dizer a = b.","Congruente não é igual: 2 ≡ 7 (mod 5)."]]],
  ["Então aᵏ ≡ bᵏ (mod m) para todo k ≥ 1.","Indução",[["Então aᵏ ≡ aˡ sempre que k ≡ l (mod m).","Falso: 2² = 4, mas 2⁷ = 128 ≡ 3 (mod 5). Os expoentes vivem num outro relógio (Capítulo 8)."],["Então kᵃ ≡ kᵇ.","A regra mexe na base, nunca no expoente."]]]],
 kevin:["2 ≡ 7 (mod 5). Será que 2² ≡ 2⁷ (mod 5)?","Não: 4 contra 128 ≡ 3. As regras trocam bases, nunca expoentes.",[["Sim, pelas regras do relógio.","As regras do relógio trocam uma base por uma base congruente. Elas não dizem nada sobre expoentes."]]],
 dist:"A subtração é reagrupamento, igual à adição. Para potências, suba um degrau de cada vez: se as potências concordam no relógio, multiplicar as duas por números que concordam as mantém concordando."},

{id:"n6n",chn:6,ref:"Corolário 6.3",title:"A prova dos noves e dos onzes",method:"Regras do relógio",
 stmt:"Se n tem algarismos dₖ … d₁d₀, então n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9) e n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).",given:"n = dₖ … d₁d₀ na base 10",
 steps:[
  ["n = d₀ + d₁ · 10 + d₂ · 10² + ⋯ + dₖ · 10ᵏ.","Valor posicional",[["n = d₀ + d₁ + ⋯ + dₖ.","Essa é a soma dos algarismos, a coisa que queremos comparar com n."],["n = d₀ · d₁ ⋯ dₖ.","O valor posicional soma algarismos vezes potências de 10."]]],
  ["10 ≡ 1 (mod 9), então 10ⁱ ≡ 1ⁱ = 1 (mod 9).","9 | 10 − 1; a regra do relógio para potências",[["10 ≡ 0 (mod 9).","10 − 0 = 10 não é múltiplo de 9; 10 − 1 = 9 é."],["10ⁱ ≡ i (mod 9).","Potências de 1 são 1: 100 = 99 + 1."]]],
  ["Então n ≡ d₀ + d₁ + ⋯ + dₖ (mod 9).","Regras do relógio para somas e produtos",[["Então n = d₀ + d₁ + ⋯ + dₖ.","Congruentes mod 9, não iguais: 47 e 4 + 7 = 11 diferem por 36."],["Então 9 divide n.","Só quando a soma dos algarismos é múltiplo de 9."]]],
  ["10 ≡ −1 (mod 11), então 10ⁱ ≡ (−1)ⁱ, e n ≡ d₀ − d₁ + d₂ − ⋯ (mod 11).","11 | 10 − (−1); regras do relógio",[["10 ≡ 1 (mod 11), então n ≡ a soma dos algarismos.","10 − 1 = 9 não é múltiplo de 11. Use 10 ≡ −1."],["10ⁱ ≡ −1 para todo i.","(−1)ⁱ alterna: 100 = 99 + 1 ≡ +1."]]]],
 kevin:["A prova dos noves consegue pegar uma troca de dois algarismos?","Não: uma troca não muda a soma dos algarismos, então mod 9 ela é invisível.",[["Sim: o número muda, então o resto muda.","A soma dos algarismos, e com ela o resto mod 9, continua a mesma."]]],
 dist:"Dez é um a mais que nove, então toda potência de dez é um a mais que um múltiplo de nove, e cada algarismo conta como ele mesmo. Dez é um a menos que onze, então as potências de dez alternam entre mais um e menos um."},

{id:"n6q",chn:6,ref:"Proposição 6.4",title:"Quadrados no relógio",method:"Casos, depois vizinhos",
 stmt:"Todo quadrado é ≡ 0 ou 1 (mod 4). Todo quadrado ímpar é ≡ 1 (mod 8).",given:"n é um inteiro",
 steps:[
  ["n ≡ 0, 1, 2 ou 3 (mod 4).","Teorema 6.1: há quatro classes mod 4",[["n ≡ 1 ou 3 (mod 4).","Números pares são ≡ 0 ou 2."],["n ≡ 0 ou 1 (mod 4).","Essa é a afirmação para quadrados, não para todos os inteiros."]]],
  ["Seus quadrados são 0, 1, 4 ≡ 0 e 9 ≡ 1: todo quadrado é ≡ 0 ou 1 (mod 4).","Regras do relógio: n ≡ r dá n² ≡ r²",[["Seus quadrados são 0, 1, 4, 9, então um quadrado pode ser ≡ 2 ou 3.","Ponha-os no relógio: 4 ≡ 0 e 9 ≡ 1."],["2² ≡ 2 (mod 4).","4 ≡ 0 (mod 4)."]]],
  ["Para n = 2k + 1 ímpar, n² = 4k² + 4k + 1 = 4k(k + 1) + 1.","Expanda",[["n² = 4k² + 1.","Falta o termo do meio 4k."],["n² = 2k² + 1.","(2k)² = 4k²."]]],
  ["k(k + 1) é par, então 8 | 4k(k + 1), e n² ≡ 1 (mod 8).","Um de dois vizinhos é par (Capítulo 0); par × qualquer coisa = par",[["k(k + 1) é ímpar.","Um entre k e k + 1 é par, então o produto é par."],["4k(k + 1) é múltiplo de 8 porque 4 · 2 = 8.","Só porque k(k + 1) é par. Diga por que ele é."]]]],
 kevin:["Por que nenhum número ≡ 3 (mod 4) é soma de dois quadrados?","Quadrados são ≡ 0 ou 1, então dois deles somam 0, 1 ou 2.",[["Porque 3 é primo.","7 ≡ 3 também. A questão é que os quadrados só caem em 0 e 1."]]],
 dist:"Confira as quatro marcas do relógio de 4: seus quadrados só caem em 0 e 1. Um quadrado ímpar é quatro vezes um produto de dois vizinhos, mais um, e dois vizinhos sempre incluem um número par, então ele é um a mais que um múltiplo de oito."},

{id:"n6i",chn:6,ref:"Teorema 6.5",title:"Quem pode ser desfeito",method:"Duas direções, depois unicidade",
 stmt:"a tem inverso módulo m se e somente se mdc(a, m) = 1. O inverso é único no relógio.",given:"Um inverso de a mod m é um x com ax ≡ 1 (mod m)",
 steps:[
  ["Se mdc(a, m) = 1, Bézout dá ax + my = 1 para alguns inteiros x, y.","Teorema 3.2",[["Se mdc(a, m) = 1, então a · 1 ≡ 1.","a · 1 = a, que é ≡ 1 só quando a ≡ 1."],["Se mdc(a, m) = 1, então ax = 1 para algum inteiro x.","Só a = ±1 tem inverso inteiro. Precisamos de ax ≡ 1, não ax = 1."]]],
  ["Então ax − 1 = −my é múltiplo de m, logo ax ≡ 1 (mod m).","Definição de congruência",[["Então ax = 1.","ax = 1 − my, que é ≡ 1 mod m, não igual a 1."],["Então my ≡ 1.","my é múltiplo de m, então my ≡ 0."]]],
  ["Reciprocamente, se ax ≡ 1, então ax − 1 = mk para algum inteiro k.","Definição de congruência",[["Reciprocamente, se ax ≡ 1, então a = 1/x.","Não existem frações no relógio. Escreva ax − 1 = mk."],["Reciprocamente, se ax ≡ 1, então m | a.","ax ≡ 1 diz que m | ax − 1."]]],
  ["Todo divisor comum de a e m divide ax − mk = 1, então mdc(a, m) = 1.","Misturando caixas",[["Todo divisor comum de a e m divide ax, então é 1.","Ele divide ax e mk, então divide a diferença deles, 1."],["Então mdc(a, m) = x.","O mdc divide 1, então é 1."]]],
  ["Unicidade: se ax ≡ 1 e ax′ ≡ 1, então x′ ≡ (xa)x′ = x(ax′) ≡ x.","Multiplique por x, reagrupe, regras do relógio",[["Se ax ≡ ax′, cancele a.","Cancelar é justamente o que estamos construindo. Multiplique pelo inverso x em vez disso."],["Então x = x′ como inteiros.","Só no relógio: 3 e 10 são ambos inversos de 5 mod 7."]]]],
 kevin:["Por que o 2 não tem inverso no relógio de 4?","mdc(2, 4) = 2: 2x é sempre par, então 2x − 1 é ímpar e nunca é múltiplo de 4.",[["Porque 2 é primo.","2 é primo. O problema é mdc(2, 4) = 2."]]],
 dist:"Um número pode ser desfeito no relógio de m exatamente quando algum múltiplo dele é um a mais que um número de voltas completas, e isso é exatamente uma mistura de Bézout igual a 1. Dois números que desfazem concordam no relógio, porque cada um é igual a ele mesmo vezes a vezes o outro."},

{id:"n6x",chn:6,ref:"Corolário 6.6",title:"Cancelamento, consertado",method:"Use inversos",
 stmt:"(a) Se mdc(c, m) = 1 e ac ≡ bc (mod m), então a ≡ b (mod m). (b) Se p é primo, todo a ≢ 0 (mod p) tem inverso mod p.",given:"Teorema 6.5 e as regras do relógio",
 steps:[
  ["(a) mdc(c, m) = 1, então c tem um inverso c⁻¹ com cc⁻¹ ≡ 1 (mod m).","Teorema 6.5",[["(a) mdc(c, m) = 1, então c ≡ 1.","Coprimo não quer dizer ≡ 1: mdc(3, 7) = 1 e 3 ≢ 1."],["(a) Divida ac ≡ bc por c.","A divisão é exatamente o que pode falhar num relógio. Use um inverso."]]],
  ["Multiplique ac ≡ bc por c⁻¹: a ≡ a(cc⁻¹) = (ac)c⁻¹ ≡ (bc)c⁻¹ = b(cc⁻¹) ≡ b.","Regras do relógio (Teorema 6.2) e reagrupamento",[["Então a = b.","a ≡ b no relógio, não a = b."],["Então ac⁻¹ ≡ bc⁻¹.","Multiplique ac e bc por c⁻¹, para que os c se cancelem."]]],
  ["(b) Se p é primo e p ∤ a, então mdc(a, p) = 1.","Os divisores positivos de p são só 1 e p",[["(b) Se p é primo, mdc(a, p) = 1 para todo a.","Não para a = p ou a = 2p."],["(b) mdc(a, p) = a.","Só se a | p."]]],
  ["Então a tem inverso mod p.","Teorema 6.5",[["Então a ≡ 1 (mod p).","a tem um inverso; ele não precisa ser 1."],["Então a é primo.","a pode ser qualquer número não divisível por p."]]]],
 kevin:["2 · 1 ≡ 2 · 3 (mod 4). Por que não podemos cancelar o 2?","mdc(2, 4) = 2, então o 2 não tem inverso no relógio de 4, e de fato 1 ≢ 3.",[["Podemos: 1 ≡ 3 (mod 4).","4 não divide 3 − 1 = 2."]]],
 dist:"Quando c não tem nada em comum com m, ele pode ser desfeito no relógio de m, então multiplicar pelo número que o desfaz o cancela. Num relógio primo, toda marca diferente de zero não tem nada em comum com p, então todas podem ser desfeitas."},

{id:"n6g",chn:6,ref:"Teorema 6.7",title:"O teorema do portão",method:"Traduza para o Capítulo 4",
 stmt:"Seja g = mdc(a, m). Então ax ≡ b (mod m) tem solução se e somente se g | b, e nesse caso tem exatamente g soluções no relógio de m.",given:"a, b e m > 0 são inteiros",
 steps:[
  ["ax ≡ b (mod m) tem solução exatamente quando ax − my = b para alguns inteiros x, y.","Definição de congruência: m | ax − b",[["…exatamente quando ax = b.","Num relógio, ax só tem que cair em b: ax − b é múltiplo de m."],["…exatamente quando a | b.","3x ≡ 4 (mod 7) tem solução, embora 3 não divida 4."]]],
  ["Essa equação tem solução exatamente quando g | b.","A lenda dos ferreiros (Corolário 3.3) com pesos a e −m",[["…exatamente quando mdc(a, b) = 1.","O teste é sobre mdc(a, m) e b."],["…exatamente quando m | b.","3x ≡ 4 (mod 7) tem solução, e 7 não divide 4."]]],
  ["Se x₀ é uma solução, toda solução é x = x₀ + t · m/g para um inteiro t.","Todas as soluções (Teorema 4.2), com coeficientes a e −m",[["Toda solução é x = x₀ + tm.","Os passos são m/g, menores que m quando g > 1: 2x ≡ 0 (mod 4) tem x = 0 e x = 2."],["A solução é única.","Com g > 1 há g delas no relógio."]]],
  ["x₀ + t · m/g e x₀ + t′ · m/g são a mesma marca exatamente quando m | (t − t′) · m/g, ou seja, quando g | t − t′.","Divida m e (t − t′) · m/g por m/g",[["…exatamente quando t = t′.","t = 0 e t = g dão a mesma marca: diferem por m."],["…exatamente quando m | t − t′.","Dividir por m/g deixa g | t − t′."]]],
  ["Então t = 0, 1, …, g − 1 dão todas as marcas diferentes: exatamente g soluções.","Cada t cai na mesma marca que seu resto mod g",[["Então há exatamente m/g soluções.","As marcas se repetem a cada g valores de t: g soluções."],["Então há exatamente uma solução.","Só quando g = 1."]]]],
 kevin:["Quantas soluções 6x ≡ 4 (mod 10) tem, e quais são?","mdc(6, 10) = 2 divide 4: duas soluções, x ≡ 4 e x ≡ 9.",[["Nenhuma, já que 6 não tem inverso mod 10.","Sem inverso não dá para cancelar, mas o portão é g | b, e 2 | 4."]]],
 dist:"Resolver no relógio é resolver uma equação diofantina, então o mesmo teste do mdc abre o portão. As soluções andam de m sobre g em m sobre g, e depois de g passos voltam à mesma marca, então há exatamente g delas."},

{id:"n6b",chn:6,ref:"Teorema 6.8",title:"O ISBN-10 pega todo erro de digitação e toda troca",method:"O lema de Euclides para o primo 11",
 stmt:"Se um algarismo de um ISBN-10 válido é alterado, ou se dois algarismos diferentes são trocados de lugar, o resultado não é válido.",given:"Válido quer dizer que a soma ponderada (pesos de 1 a 10) é ≡ 0 (mod 11); os algarismos são 0–9 ou X = 10",
 steps:[
  ["Um erro de digitação troca d por d′ ≠ d numa posição de peso w, e muda a soma em w(d′ − d).","Só um termo da soma ponderada muda",[["Um erro de digitação muda a soma em d′ − d.","O algarismo é multiplicado pelo seu peso: w(d′ − d)."],["Um erro de digitação muda a soma em w + d′ − d.","Os pesos multiplicam: w · d vira w · d′."]]],
  ["1 ≤ w ≤ 10 e 1 ≤ |d′ − d| ≤ 10, então 11 não divide nenhum dos dois.","Os pesos vão de 1 a 10; os algarismos, de 0 a 10",[["11 pode dividir d′ − d.","Os algarismos vão de 0 a 10, então a diferença está entre −10 e 10 e não é 0."],["w pode ser 11.","Os pesos vão de 1 a 10."]]],
  ["11 é primo, então 11 ∤ w(d′ − d): a soma deixa de ser ≡ 0.","Lema de Euclides para primos (Lema 5.4)",[["11 ∤ w(d′ − d) porque o produto é menor que 11.","O produto pode chegar a 100. Use o Lema 5.4."],["11 pode dividir o produto mesmo sem dividir nenhum dos fatores.","Não para um primo: Lema 5.4."]]],
  ["Uma troca de algarismos d ≠ e em posições de pesos w ≠ v muda a soma em (we + vd) − (wd + ve) = (w − v)(e − d).","Fatore",[["Uma troca muda a soma em (w + v)(e − d).","Fatore com cuidado: we − wd + vd − ve = (w − v)(e − d)."],["Uma troca nunca muda a soma.","A prova dos nove não vê trocas; os pesos as tornam visíveis."]]],
  ["Os dois fatores estão entre −10 e 10 e não são 0, então 11 ∤ (w − v)(e − d): a soma sai do 0.","Lema 5.4 de novo",[["w − v pode ser 11.","Pesos de 1 a 10 diferem no máximo por 9."],["e − d pode ser 0.","Os algarismos trocados são diferentes."]]]],
 kevin:["Por que o ISBN usa 11, ao preço de um símbolo extra X?","11 é primo, então um produto de dois números diferentes de zero e menores que 11 nunca é múltiplo de 11. O X representa o valor de controle 10.",[["Porque 11 tem dois algarismos.","O que importa é ser primo: no relógio de 10, 2 · 5 ≡ 0."]]],
 dist:"Um erro de digitação ou uma troca muda a soma ponderada por um produto de dois números, cada um diferente de zero e menor que 11. Como 11 é primo, esse produto nunca é múltiplo de 11, então a soma não consegue mais cair em 0."},

{id:"n6u",chn:6,ref:"Teorema 6.9",title:"O que o código de barras deixa passar",method:"Unidades no relógio de 10",
 stmt:"O UPC pega todo erro de digitação num único algarismo. Ele pega uma troca de dois algarismos vizinhos d e e, a não ser que d − e = ±5.",given:"Os pesos do UPC alternam 3, 1, 3, 1, …; válido quer dizer que a soma ponderada é ≡ 0 (mod 10)",
 steps:[
  ["Um erro de digitação muda a soma em w(d′ − d), com w = 1 ou 3.","Só um termo muda, e os pesos são 1 e 3",[["Um erro de digitação muda a soma em 10(d′ − d).","Os pesos são 1 e 3."],["Um erro de digitação muda a soma em d′ + d.","Mudança = novo − velho = w(d′ − d)."]]],
  ["mdc(w, 10) = 1, então w(d′ − d) ≡ 0 obriga d′ ≡ d (mod 10).","Cancelamento, consertado (Corolário 6.6)",[["w(d′ − d) ≡ 0 obriga d′ ≡ d para qualquer peso w.","Com w = 2: 2 · 5 ≡ 0. Cancelar precisa de mdc(w, 10) = 1."],["3 é primo, então podemos cancelá-lo.","A razão é mdc(3, 10) = 1, não o fato de 3 ser primo."]]],
  ["Dois algarismos diferentes de 0 a 9 nunca são congruentes mod 10, então todo erro de digitação é pego.","Dois algarismos diferem no máximo por 9",[["Dois algarismos podem diferir por 10.","Os algarismos vão de 0 a 9."],["Todo erro de digitação muda a soma em 10.","Muda em w(d′ − d), que nunca é múltiplo de 10."]]],
  ["Uma troca de vizinhos muda a soma em (3 − 1)(e − d) = 2(e − d), ou em −2(e − d).","A mesma fatoração do ISBN, com pesos 3 e 1",[["Uma troca muda a soma em 4(e − d).","O fator é (3 − 1), não (3 + 1)."],["Uma troca muda a soma em 3(e − d).","Fatore: (w − v)(e − d) com w − v = ±2."]]],
  ["10 | 2(e − d) exatamente quando 5 | e − d. Para algarismos diferentes, isso quer dizer e − d = ±5.","Divida por 2; os algarismos diferem no máximo por 9",[["10 | 2(e − d) exatamente quando 10 | e − d.","O 2 fornece um fator de 10, então 5 | e − d basta."],["Então nenhuma troca passa despercebida.","Troque 0 e 5: a mudança é ±10 ≡ 0."]]]],
 kevin:["Dê uma troca de vizinhos que o código de barras deixa passar.","27 vira 72: os algarismos diferem por 5.",[["12 vira 21.","A mudança é ±2, que não é ≡ 0 mod 10: pega."]]],
 dist:"Um erro de digitação multiplica a mudança por 1 ou 3, que não têm nada em comum com 10, então a mudança nunca some. Uma troca de vizinhos multiplica a mudança por 2, que tem um fator em comum com 10, então algarismos que diferem por 5 passam batido."},

/* ---------- Chapter 7 ---------- */
{id:"n6l",chn:6,ref:"Missão extra",title:"Luhn pega todo erro de digitação",method:"Confira uma lista finita",
 stmt:"No teste de Luhn, mudar um dígito sempre muda o total módulo 10, então todo erro num só dígito é pego.",given:"Um número cujo total de Luhn é ≡ 0 (mod 10), e um dígito d digitado como d′ ≠ d. Lugares não dobrados somam d; lugares dobrados somam D(d) = 2d, menos 9 quando 2d ≥ 10",
 steps:[
  ["Só o lugar do erro muda o total: total novo − total velho = f(d′) − f(d), onde f(d) é d ou D(d), conforme o lugar.","Todos os outros dígitos e seus lugares continuam iguais",[["Todos os lugares mudam, porque o padrão de dobrar se desloca.","Quais lugares são dobrados depende da posição a partir da direita, e um erro de digitação não move nenhuma posição."],["O total muda em d′ − d em qualquer lugar.","Num lugar dobrado ele muda em D(d′) − D(d), não em d′ − d."]]],
  ["Num lugar não dobrado, a mudança é d′ − d: entre −9 e 9, e não é 0.","Dois dígitos diferentes de 0 a 9 diferem de 1 a 9",[["A mudança pode ser 10.","Os dígitos vão de 0 a 9, então diferem no máximo 9."],["A mudança é sempre par.","3 e 4 diferem em 1."]]],
  ["D leva 0, 1, …, 9 em 0, 2, 4, 6, 8, 1, 3, 5, 7, 9: dez dígitos diferentes.","Confira os dez casos: 2d para d ≤ 4 e 2d − 9 para d ≥ 5",[["D leva 5 em 10.","Um dígito dobrado que dá 10 ou mais soma seus dois algarismos: 10 → 1."],["D leva dois dígitos no mesmo valor, como dobrar no relógio de 10.","Só dobrar leva 0 e 5 os dois em 0 (2 não é unidade módulo 10), mas a regra de tirar 9 conserta isso: D(5) = 1."]]],
  ["Então, num lugar dobrado, D(d′) ≠ D(d), e a mudança D(d′) − D(d) fica entre −9 e 9, e não é 0.","D dá a cada dígito um dígito diferente (a linha anterior)",[["Num lugar dobrado, alguns erros escapam.","D acerta cada dígito exatamente uma vez, então um dígito diferente sempre dá um valor diferente."],["Num lugar dobrado a mudança é 2(d′ − d), múltiplo de 10 quando d′ − d = 5.","Isso é só dobrar; com a regra de tirar 9, D(5) − D(0) = 1."]]],
  ["Nos dois casos o total anda de 1 a 9 para cima ou para baixo, então deixa de ser ≡ 0 (mod 10): o erro é pego.","Nenhum número de 1 a 9 é múltiplo de 10",[["O total pode andar 10 e cair de novo em 0.","A mudança tem tamanho no máximo 9."],["Só os erros em lugares não dobrados são pegos.","As duas linhas anteriores cobrem os dois tipos de lugar."]]]],
 kevin:["O teste de Luhn pega toda troca de dois dígitos vizinhos?","Não: 09 ↔ 90 escapa, porque 0 + D(9) = 9 = 9 + D(0). Todas as outras trocas de vizinhos são pegas.",[["Sim, todas.","Trocar 0 e 9 mantém o total: 0 + D(9) = 9 + D(0) = 9."],["Nenhuma troca é pega.","1 + D(2) = 5 vira 2 + D(1) = 4 depois da troca."]]],
 dist:"Um erro muda um só termo; um dígito não dobrado o move de 1 a 9, e dobrar-e-somar dá dez valores diferentes, então um dígito dobrado também o move de 1 a 9: nunca um múltiplo de 10."},

{id:"n7c",chn:7,ref:"Teorema 7.2",title:"Teorema Chinês do Resto",method:"Construa com Bézout",
 stmt:"Se mdc(m, n) = 1, então para quaisquer a e b o sistema x ≡ a (mod m), x ≡ b (mod n) tem solução, e duas soluções quaisquer são congruentes mod mn.",given:"mdc(m, n) = 1",
 steps:[
  ["Bézout dá mu + nv = 1 para alguns inteiros u, v.","Teorema 3.2, já que mdc(m, n) = 1",[["mu + nv = mn.","Bézout produz o mdc, que é 1."],["m + n = 1.","Bézout precisa de coeficientes: 3 · 3 − 2 · 4 = 1."]]],
  ["nv = 1 − mu é ≡ 1 (mod m) e ≡ 0 (mod n). E mu é ≡ 0 (mod m) e ≡ 1 (mod n).","Leia mu + nv = 1 em cada relógio",[["nv ≡ 0 (mod m).","nv = 1 − mu, que é 1 a mais que um múltiplo de m."],["mu ≡ 1 (mod m).","mu é múltiplo de m, então mu ≡ 0 (mod m)."]]],
  ["x = a · nv + b · mu é ≡ a · 1 + b · 0 = a (mod m) e ≡ a · 0 + b · 1 = b (mod n).","Regras do relógio (Teorema 6.2)",[["x = a + b funciona.","Mod m isso dá a + b, não a."],["x = ab funciona.","Mod m isso dá ab, não a."]]],
  ["Se x e x′ resolvem o sistema, então m | x − x′ e n | x − x′, logo mn | x − x′.","Lema 7.1 (dois relógios concordam)",[["…logo x = x′.","Há muitas soluções: some mn. Elas concordam mod mn."],["…logo m + n | x − x′.","O Lema 7.1 dá mn."]]],
  ["Então exatamente uma solução está em 0, 1, …, mn − 1.","Cada classe mod mn tem exatamente um elemento em 0, …, mn − 1 (Teorema 6.1)",[["Então há exatamente mn soluções em 0, …, mn − 1.","Todas as soluções concordam mod mn: exatamente uma delas está ali."],["Então não há soluções acima de mn.","Some mn a uma solução e você obtém outra."]]]],
 kevin:["Onde mdc(m, n) = 1 importou?","Duas vezes: em Bézout (primeira linha) e no Lema 7.1 (quarta linha).",[["Só na última linha.","A última linha é só contagem. O fato de serem primos entre si foi usado em Bézout e no Lema 7.1."]]],
 dist:"Bézout constrói dois interruptores: um que marca 1 no primeiro relógio e 0 no segundo, e outro ao contrário. Misture-os com as marcas desejadas para obter uma solução. Duas soluções concordam nos dois relógios, então concordam no relógio grande."},

{id:"n7r",chn:7,ref:"Teorema 7.3",title:"Lendo dois relógios",method:"Duas direções, com Bézout",
 stmt:"Sejam g = mdc(m, n), L = mmc(m, n). O sistema x ≡ a (mod m), x ≡ b (mod n) tem solução se e somente se g | a − b, e nesse caso suas soluções são exatamente uma classe mod L.",given:"m, n > 0 e inteiros a, b",
 steps:[
  ["Se x resolve as duas, então g | x − a e g | x − b, logo g | (x − b) − (x − a) = a − b.","g divide m e n; um divisor comum de dois números divide a diferença deles",[["…logo g = a − b.","Divide, não é igual."],["…logo g | a + b.","A diferença: (x − b) − (x − a) = a − b."]]],
  ["Reciprocamente, suponha que a − b = gk, e Bézout dá mu + nv = g.","Teorema 3.2",[["Reciprocamente, Bézout dá mu + nv = 1.","Só quando g = 1. Em geral, Bézout produz g."],["Reciprocamente, suponha que a = b.","Só sabemos que g | a − b."]]],
  ["Ponha x = a − muk. Então x ≡ a (mod m).","muk é múltiplo de m",[["Ponha x = a + b.","Isso não é solução em geral."],["Ponha x = a − mu.","Multiplique por k: x = a − muk."]]],
  ["x − b = gk − muk = (g − mu)k = nvk, então x ≡ b (mod n).","a − b = gk e g − mu = nv",[["x − b = gk, então x ≡ b.","Não esqueça o −muk."],["x − b = muk.","x − b = (a − b) − muk = gk − muk."]]],
  ["Duas soluções diferem por um múltiplo comum de m e n, ou seja, por um múltiplo de L, e somar um múltiplo de L mantém uma solução como solução. Então as soluções são uma classe mod L.","Teorema 2.1 (múltiplos comuns)",[["Duas soluções diferem por um múltiplo de mn.","Só quando g = 1. Em geral, por um múltiplo de L = mmc(m, n)."],["A solução é única.","Única mod L, não como inteiro."]]]],
 kevin:["O sistema x ≡ 1 (mod 4), x ≡ 0 (mod 6) tem solução?","Não: mdc(4, 6) = 2 não divide 1 − 0.",[["Sim, pelo Teorema Chinês do Resto.","O Teorema Chinês do Resto precisa de módulos coprimos, e 4 e 6 compartilham o 2."]]],
 dist:"Todo divisor comum dos dois relógios divide a distância entre os alvos, então essa distância tem que ser múltiplo do mdc. Quando é, Bézout constrói uma solução, e as soluções se repetem exatamente a cada mínimo múltiplo comum."},

{id:"n7m",chn:7,ref:"Corolário 7.4",title:"Muitos relógios",method:"Indução",
 stmt:"Se m₁, …, mᵣ são coprimos dois a dois, o sistema x ≡ aᵢ (mod mᵢ), i = 1, …, r, tem exatamente uma solução mod m₁m₂⋯mᵣ.",given:"mdc(mᵢ, mⱼ) = 1 sempre que i ≠ j",
 steps:[
  ["Indução em r (para r = 1 não há nada a demonstrar). Suponha que as primeiras r − 1 congruências sejam equivalentes a uma única congruência x ≡ c (mod M), com M = m₁⋯mᵣ₋₁.","Hipótese de indução",[["Suponha o resultado para todo r.","Isso é circular: suponha r − 1 e depois demonstre r."],["Suponha M = m₁ + ⋯ + mᵣ₋₁.","O módulo combinado é o produto."]]],
  ["mdc(M, mᵣ) = 1: um primo que dividisse os dois dividiria algum mᵢ com i < r, e também mᵣ.","Lema 5.4, e os módulos são coprimos dois a dois",[["mdc(M, mᵣ) = 1 porque nenhum primo divide todos os m₁, …, mᵣ.","Isso não basta: teste 4, 6, 9."],["mdc(M, mᵣ) = mᵣ.","mᵣ é coprimo com cada mᵢ."]]],
  ["Aplique o Teorema 7.2 a x ≡ c (mod M) e x ≡ aᵣ (mod mᵣ): exatamente uma solução mod Mmᵣ = m₁⋯mᵣ.","Teorema Chinês do Resto",[["Aplique o Teorema 7.2 às r congruências de uma vez.","O Teorema 7.2 trata duas de cada vez; é por isso que usamos indução."],["Multiplique as soluções.","As soluções se combinam pelo Teorema Chinês do Resto, não multiplicando."]]]],
 kevin:["Por que “dois a dois” importa? Teste 4, 6, 9.","Nenhum primo divide os três, mas 4 e 6 compartilham o 2: x ≡ 1 (mod 4), x ≡ 0 (mod 6) não tem solução.",[["Não importa.","4, 6, 9 mostra que o sistema pode falhar."]]],
 dist:"Combine os relógios dois de cada vez. Relógios que não compartilham nenhum primo entre si também não compartilham nenhum com o produto dos outros, então o Teorema Chinês do Resto continua valendo até sobrar um relógio grande só."},

{id:"n7p",chn:7,ref:"Proposição 7.5",title:"Pares de posições",method:"Aplique o Teorema 7.3",
 stmt:"Uma posição t do Tzolk’in (0 a 259) e uma posição h do Haab’ (0 a 364) caem algum dia no mesmo dia se e somente se t ≡ h (mod 5).",given:"As duas contagens começam no dia 0",
 steps:[
  ["O dia x mostra o par (x mod 260, x mod 365).","As duas contagens começam no mesmo dia 0",[["Só o dia 0 mostra as duas posições.","Todo dia x mostra uma posição em cada mostrador."],["O dia x mostra x mod 18.980.","Essa é a Roda Calendárica combinada. Precisamos dos dois mostradores."]]],
  ["t e h caem no mesmo dia exatamente quando o sistema x ≡ t (mod 260), x ≡ h (mod 365) tem solução.","Reformule a pergunta",[["…exatamente quando t = h.","As posições podem ser diferentes: o dia 300 mostra (40, 300)."],["…exatamente quando 260 | h − t.","Use as duas congruências; o teste envolve o mdc."]]],
  ["mdc(260, 365) = 5.","260 = 2² · 5 · 13 e 365 = 5 · 73",[["mdc(260, 365) = 1.","Os dois terminam em 0 ou 5: 5 divide ambos."],["mdc(260, 365) = 65.","13 não divide 365 = 5 · 73."]]],
  ["Pelo Teorema 7.3, existe solução exatamente quando 5 | t − h, ou seja, t ≡ h (mod 5).","Lendo dois relógios",[["Pelo Teorema Chinês do Resto, sempre há solução.","Esse teorema precisa de mdc 1; aqui o mdc é 5."],["…exatamente quando 5 | t + h.","O teste é sobre a diferença."]]]],
 kevin:["Quantos dos 260 × 365 pares acontecem algum dia?","Um em cinco: 260 · 365 / 5 = 18.980 pares, a Roda Calendárica.",[["Todos os 94.900 pares.","Só os pares com t ≡ h (mod 5)."]]],
 dist:"Um dia mostra uma posição em cada mostrador, então um par de posições acontece exatamente quando duas condições de relógio podem valer ao mesmo tempo. Os dois mostradores compartilham o fator 5, então as posições têm que concordar no relógio de 5."},

{id:"n7k",chn:7,ref:"Missão extra",title:"Partindo um relógio",method:"Um a um, depois conte",
 stmt:"Se mdc(m, n) = 1, então x ↦ (x mod m, x mod n) associa um a um as marcas do relógio de mn aos pares de marcas, e somar ou multiplicar marcas é somar ou multiplicar os pares, um mostrador de cada vez.",given:"mdc(m, n) = 1; parte(x) = (x mod m, x mod n) para cada marca x = 0, 1, …, mn − 1",
 steps:[
  ["Há mn marcas e mn pares.","m escolhas no primeiro mostrador vezes n no segundo",[["Há mn marcas e m + n pares.","Os pares se multiplicam: cada uma das m primeiras marcas vai com cada uma das n segundas."],["Há mais marcas que pares.","As duas contagens dão mn."]]],
  ["Se parte(x) = parte(y), então m | x − y e n | x − y.","Mesma marca, mesma classe (Teorema 6.1), em cada mostrador",[["Se parte(x) = parte(y), então x = y direto.","Por enquanto só sabemos dos dois mostradores pequenos."],["Se parte(x) = parte(y), então m | x + y.","Mesma marca quer dizer que a diferença é múltiplo, não a soma."]]],
  ["Então mn | x − y, e como x e y são marcas de 0 a mn − 1, x = y.","Dois relógios concordam (Lema 7.1), e |x − y| < mn",[["Então mn | x − y só se m e n forem primos.","O Lema 7.1 só precisa de mdc(m, n) = 1."],["Então x − y = mn.","|x − y| < mn, então o único múltiplo de mn que ele pode ser é 0."]]],
  ["Marcas diferentes dão pares diferentes, e há tantos pares quanto marcas, então cada par é atingido exatamente uma vez.","Casa dos pombos: uma função um a um entre dois conjuntos finitos do mesmo tamanho não deixa nada de fora",[["Alguns pares são atingidos duas vezes.","A linha anterior mostra que duas marcas nunca dividem um par."],["Alguns pares nunca são atingidos.","mn marcas diferentes dão mn pares diferentes, e só existem mn pares."]]],
  ["parte(x + y) = parte(x) + parte(y) e parte(xy) = parte(x) · parte(y), um mostrador de cada vez.","Regras do relógio (Teorema 6.2), no relógio de m e no relógio de n",[["parte(xy) = parte(x) + parte(y).","Produtos vão em produtos: em cada mostrador, xy ≡ (x mod m)(y mod m)."],["Isso só funciona para a soma.","O Teorema 6.2 cobre os produtos também."]]]],
 kevin:["O que dá errado se você partir o relógio de 24 num relógio de 4 e num de 6?","mdc(4, 6) = 2: 0 e 12 dão os dois o par (0, 0), e um par como (0, 1) nunca é atingido.",[["Nada: 4 · 6 = 24.","As contagens batem, mas 0 e 12 dividem o par (0, 0), porque 12 é múltiplo de 4 e de 6."]]],
 dist:"Se duas marcas parecem iguais nos dois mostradores pequenos, ser coprimos obriga as duas a serem a mesma marca; assim as mn marcas preenchem os mn pares exatamente uma vez, e as regras do relógio funcionam em cada mostrador separadamente."},

{id:"n7s",chn:7,ref:"Proposição 7.6",title:"As soluções se multiplicam",method:"Divida o relógio",
 stmt:"Sejam mdc(m, n) = 1 e f(x) um polinômio com coeficientes inteiros. Se f(x) ≡ 0 tem s soluções no relógio de m e t no relógio de n, então tem exatamente st soluções no relógio de mn.",given:"mdc(m, n) = 1",
 steps:[
  ["mn | f(x) exatamente quando m | f(x) e n | f(x).","Lema 7.1 para uma direção, caixas de caixas para a outra",[["mn | f(x) exatamente quando m | f(x).","São necessários tanto m quanto n."],["mn | f(x) exatamente quando m + n | f(x).","O produto mn."]]],
  ["Se m | f(x) ou não depende só de x mod m.","Regras do relógio: x ≡ x′ (mod m) dá f(x) ≡ f(x′) (mod m)",[["Depende só de x mod mn.","Verdade, mas mais fraco: x mod m basta."],["Depende do número x inteiro.","As regras do relógio nos deixam trocar x pela sua marca."]]],
  ["Então x é solução mod mn exatamente quando seu par de marcas (x mod m, x mod n) é (uma solução mod m, uma solução mod n).","As duas linhas anteriores",[["…exatamente quando x mod m = x mod n.","As marcas podem ser diferentes; cada uma tem que ser solução no seu próprio relógio."],["…exatamente quando x é solução mod m.","Os dois relógios."]]],
  ["Há s · t pares assim, e cada par é exatamente uma marca do relógio de mn.","Teorema Chinês do Resto (Teorema 7.2)",[["Há s + t pares assim.","Os pares se multiplicam: s escolhas vezes t escolhas."],["Alguns pares não são marca nenhuma do relógio de mn.","Todo par é exatamente uma marca (Teorema 7.2)."]]]],
 kevin:["x² ≡ 1 tem 2 soluções mod 3 e 2 mod 5. Quantas mod 15?","2 · 2 = 4: são 1, 4, 11 e 14.",[["2: só 1 e 14.","4² = 16 ≡ 1 e 11² = 121 ≡ 1 (mod 15) também."]]],
 dist:"Um número resolve a equação no relógio grande exatamente quando a resolve em cada relógio pequeno, e só as marcas dele ali importam. O Teorema Chinês do Resto associa cada par de marcas pequenas a exatamente uma marca grande, então as contagens se multiplicam."},

{id:"n7f",chn:7,ref:"Corolário 7.7",title:"Quatro raízes quadradas de 1",method:"Conte com a Proposição 7.6",
 stmt:"Se p e q são primos ímpares diferentes, então x² ≡ 1 tem exatamente quatro soluções mod pq.",given:"p ≠ q primos ímpares",
 steps:[
  ["No relógio de p, x² ≡ 1 quer dizer p | (x − 1)(x + 1), então x ≡ 1 ou x ≡ −1.","Lema 5.4 (Capítulo 6, problema Navegador 3)",[["x² ≡ 1 quer dizer x ≡ 1.","x ≡ −1 também funciona: (−1)² = 1."],["x² ≡ 1 tem p soluções.","O Lema 5.4 deixa só duas."]]],
  ["1 ≢ −1 (mod p), porque p ∤ 2.","p é ímpar",[["1 ≡ −1 em todo relógio.","Só no relógio de 2."],["1 ≢ −1 just because p > 1.","Para p = 2 eles coincidem. A razão é que p é ímpar."]]],
  ["Então x² ≡ 1 tem exatamente duas soluções mod p, e da mesma forma exatamente duas mod q.","As duas linhas anteriores",[["…exatamente uma solução.","Duas: 1 e −1."],["…exatamente quatro soluções mod p.","O quatro vem de combinar dois relógios."]]],
  ["Pela Proposição 7.6, x² ≡ 1 tem 2 · 2 = 4 soluções mod pq: os pares (±1, ±1).","mdc(p, q) = 1 para primos diferentes",[["Tem 2 soluções mod pq: 1 e −1.","Os pares mistos (1, −1) e (−1, 1) dão mais duas."],["Tem 4 soluções porque pq tem quatro divisores.","A contagem vem de pares de soluções (Proposição 7.6)."]]]],
 kevin:["4² ≡ 1 (mod 15). O que essa raiz extra te dá?","15 divide (4 − 1)(4 + 1), mas nenhum dos fatores, então mdc(4 − 1, 15) = 3 é um fator de 15.",[["Nada: é coincidência.","Uma raiz quadrada estranha de 1 abre o módulo."]]],
 dist:"Em cada relógio primo, só 1 e menos 1 elevados ao quadrado dão 1, e eles são diferentes porque o primo é ímpar. Combinar as escolhas em dois relógios dá quatro marcas no relógio grande."},

/* ---------- Chapter 8 ---------- */
{id:"n8h",chn:8,ref:"Lema 8.1",title:"Toda lâmpada volta para casa",method:"Casa dos pombos",
 stmt:"Se mdc(a, m) = 1, existe um k ≥ 1 com aᵏ ≡ 1 (mod m).",given:"mdc(a, m) = 1",
 steps:[
  ["As potências a, a², …, aᵐ⁺¹ são m + 1 números num relógio com m marcas, então aⁱ ≡ aʲ para algum i < j.","Princípio da casa dos pombos",[["…então todas caem em marcas diferentes.","m + 1 números em m marcas: dois têm que dividir uma."],["…então aᵐ ≡ 1.","A casa dos pombos dá duas potências iguais, não isso."]]],
  ["a tem inverso mod m, e aⁱ também.","mdc(a, m) = 1 (Teorema 6.5)",[["a tem inverso porque a ≢ 0.","No relógio de 4, 2 ≢ 0 não tem inverso."],["a ≡ 1.","Não é necessário, e geralmente é falso."]]],
  ["Cancele aⁱ em aⁱ · 1 ≡ aⁱ · aʲ⁻ⁱ: aʲ⁻ⁱ ≡ 1, com k = j − i ≥ 1.","Cancelamento, consertado (Corolário 6.6)",[["Divida: aʲ/aⁱ = 1.","No relógio, cancele com um inverso. aʲ ≡ aⁱ não quer dizer igual."],["Subtraia: aʲ − aⁱ ≡ 0, então a ≡ 1.","Cancele aⁱ em vez disso."]]]],
 kevin:["Por que precisa de mdc(a, m) = 1? Teste a = 2, m = 4.","2, 4 ≡ 0, 0, 0, …: nenhuma potência é 1. Sem inverso, o passo de cancelar falha.",[["Não importa.","As potências de 2 mod 4 ficam presas no 0."]]],
 dist:"Acenda a lâmpada mais vezes do que o relógio tem marcas, e dois lampejos têm que cair na mesma marca. Como a pode ser desfeito, cancele os lampejos anteriores: a distância entre eles traz a lâmpada de volta para casa, no 1."},

{id:"n8o",chn:8,ref:"Teorema 8.2",title:"Em casa exatamente nos múltiplos da ordem",method:"Algoritmo da divisão e minimalidade",
 stmt:"Seja d = ordₘ(a). Então aᵏ ≡ 1 (mod m) se e somente se d | k. Mais em geral, aᵏ ≡ aˡ exatamente quando k ≡ l (mod d).",given:"mdc(a, m) = 1; d é o menor k ≥ 1 com aᵏ ≡ 1",
 steps:[
  ["Se k = dq, então aᵏ = (aᵈ)^q ≡ 1^q = 1.","Regra do relógio para potências (Teorema 6.2); receita de bancada Lâmpada em casa fica em casa",[["aᵏ = aᵈ · q ≡ q.","(aᵈ)^q é uma potência, não um produto com q."],["aᵏ ≡ 1 porque k é grande.","O tamanho não tem nada a ver."]]],
  ["Reciprocamente, suponha que aᵏ ≡ 1 e divida: k = dq + r com 0 ≤ r < d.","Algoritmo da divisão (Teorema 1.1)",[["Reciprocamente, k = d.","k pode ser 2d, 3d, …: divida."],["Reciprocamente, divida d por k.","Divida k por d."]]],
  ["1 ≡ aᵏ = (aᵈ)^q · aʳ ≡ aʳ.","Regras do relógio",[["1 ≡ aᵏ = aᵈ · aʳ.","aᵏ = (aᵈ)^q · aʳ, e (aᵈ)^q ≡ 1."],["aʳ ≡ 0.","aʳ é uma unidade; ele é ≡ 1."]]],
  ["aʳ ≡ 1 com 0 ≤ r < d, e d é o menor expoente positivo com essa propriedade, então r = 0: d | k.","Definição de ordem",[["Então r = 1.","a¹ ≡ 1 só se a ≡ 1."],["Então d = r.","r < d."]]],
  ["Para k ≥ l: aᵏ ≡ aˡ exatamente quando aᵏ⁻ˡ ≡ 1, exatamente quando d | k − l.","Cancele aˡ (uma unidade), depois use a primeira parte",[["aᵏ ≡ aˡ exatamente quando k = l.","Os expoentes vivem no relógio de d: 2³ ≡ 2⁰ (mod 7)."],["aᵏ ≡ aˡ exatamente quando m | k − l.","O relógio dos expoentes tem d marcas, não m."]]]],
 kevin:["ord₇(2) = 3. Será que 2²⁰²⁶ ≡ 1 (mod 7)?","Não: 2026 = 3 · 675 + 1, então 2²⁰²⁶ ≡ 2.",[["Sim, já que 2026 é par.","A ordem é 3, não 2."]]],
 dist:"Todo múltiplo da ordem traz a lâmpada para casa, porque casa elevada a qualquer potência é casa. Qualquer outro expoente deixa um resto menor que a ordem, e a lâmpada voltaria para casa antes, o que a ordem proíbe."},

{id:"n8f",chn:8,ref:"Teorema 8.3",title:"O pequeno teorema de Fermat",method:"Embaralhe as marcas",
 stmt:"Se p é primo e p ∤ a, então a^(p−1) ≡ 1 (mod p). Para todo inteiro a, aᵖ ≡ a (mod p).",given:"p é primo",
 steps:[
  ["Suponha que p ∤ a. Nenhum de a, 2a, …, (p − 1)a é ≡ 0 (mod p).","Lema 5.4: p não divide nem i nem a",[["Algum ia é ≡ 0.","Aí p dividiria i ou a."],["Eles são ≡ 1, 2, …, p − 1 nessa ordem.","A ordem varia: mod 7, 3 · 1 = 3, 3 · 2 = 6, 3 · 3 ≡ 2, …"]]],
  ["Dois deles nunca são congruentes: ia ≡ ja dá i ≡ j.","Cancele a (Corolário 6.6)",[["Dois deles podem ser congruentes.","Cancele a: aí i ≡ j."],["ia ≡ ja dá a ≡ 1.","Cancele a, não i."]]],
  ["Então a, 2a, …, (p − 1)a caem nas marcas 1, 2, …, p − 1 em alguma ordem.","p − 1 marcas diferentes de zero e distintas, entre p − 1",[["…eles caem em 0, …, p − 1.","Nenhum deles cai no 0."],["…eles caem em algumas das marcas.","p − 1 marcas diferentes entre p − 1: todas elas."]]],
  ["Multiplique cada lista: a^(p−1) · (p − 1)! ≡ (p − 1)! (mod p).","Regras do relógio; os mesmos fatores em outra ordem",[["a · (p − 1)! ≡ (p − 1)!.","Há p − 1 fatores a."],["a^(p−1) + (p − 1)! ≡ (p − 1)!.","Multiplique as listas, não some."]]],
  ["p ∤ (p − 1)!, então cancele: a^(p−1) ≡ 1.","Lema 5.4 e Corolário 6.6",[["Divida por (p − 1)! porque não é 0.","No relógio, cancelamos porque mdc((p − 1)!, p) = 1."],["(p − 1)! ≡ 0.","Nenhum dos seus fatores é múltiplo de p."]]],
  ["Multiplique por a: aᵖ ≡ a. Se p | a, os dois lados são ≡ 0, então aᵖ ≡ a para todo a.","Regras do relógio",[["aᵖ ≡ 1 para todo a.","Para a = p, aᵖ ≡ 0."],["aᵖ ≡ a só quando p ∤ a.","Quando p | a, os dois lados são 0, então vale também."]]]],
 kevin:["Onde a demonstração usa que p é primo?","No Lema 5.4 e no cancelamento. No relógio de 4, 3³ = 27 ≡ 3, não 1.",[["Só no nome.","Teste m = 4: 3³ ≢ 1."]]],
 dist:"Multiplicar toda marca diferente de zero por a só embaralha as marcas. Então o produto de todas é o mesmo antes e depois, exceto por p − 1 fatores a extras, que têm que multiplicar para dar 1."},

{id:"n8e",chn:8,ref:"Corolário 8.4",title:"O relógio dos expoentes",method:"Combine Fermat e a ordem",
 stmt:"Se p ∤ a, então ordₚ(a) divide p − 1, e aᵏ ≡ aʳ (mod p) sempre que k ≡ r (mod p − 1).",given:"p é primo e p ∤ a",
 steps:[
  ["a^(p−1) ≡ 1 (mod p).","Fermat (Teorema 8.3)",[["aᵖ ≡ 1.","aᵖ ≡ a."],["a^(p−1) ≡ 0.","p ∤ a."]]],
  ["Então ordₚ(a) divide p − 1.","Teorema 8.2",[["Então ordₚ(a) = p − 1.","Divide, não é igual: ord₇(2) = 3."],["Então p − 1 divide ordₚ(a).","Ao contrário."]]],
  ["Se k ≡ r (mod p − 1), então a ordem divide p − 1, que divide k − r, então aᵏ ≡ aʳ.","Caixas de caixas; Teorema 8.2",[["Se k ≡ r (mod p), então aᵏ ≡ aʳ.","Os expoentes vivem no relógio de p − 1."],["Se k = r + 1, então aᵏ ≡ aʳ.","Só quando a ≡ 1."]]]],
 kevin:["Calcule 2²⁰²⁶ mod 13.","2026 ≡ 10 (mod 12), então 2²⁰²⁶ ≡ 2¹⁰ = 1024 ≡ 10.",[["2026 ≡ 11 (mod 13), então 2²⁰²⁶ ≡ 2¹¹.","Os expoentes se reduzem mod p − 1 = 12, não mod 13."]]],
 dist:"Fermat manda toda lâmpada para casa depois de p − 1 lampejos, então a ordem dela divide p − 1. Expoentes que diferem por um múltiplo de p − 1 diferem por um múltiplo da ordem, então caem na mesma marca."},

{id:"n8m",chn:8,ref:"Proposição 8.5",title:"−1 só tem raiz quadrada no Livro",method:"Ordens",
 stmt:"Se p é um primo ímpar e x² ≡ −1 (mod p) tem solução, então p ≡ 1 (mod 4).",given:"p é um primo ímpar e x² ≡ −1 (mod p)",
 steps:[
  ["x⁴ = (x²)² ≡ (−1)² = 1, então ord(x) divide 4.","Regras do relógio; Teorema 8.2",[["x⁴ ≡ −1.","(−1)² = 1."],["ord(x) = 2.","x² ≡ −1, que não é 1 num relógio primo ímpar."]]],
  ["ord(x) não é 1 nem 2, já que x² ≡ −1 ≢ 1 (p ≠ 2).","Se ord(x) dividisse 2, então x² ≡ 1",[["ord(x) pode ser 2.","Aí x² ≡ 1, mas x² ≡ −1, e 1 ≢ −1 para p ímpar."],["ord(x) = 3.","3 não divide 4."]]],
  ["Então ord(x) = 4.","Os divisores de 4 são 1, 2 e 4",[["Então ord(x) = 8.","A ordem divide 4."],["Então ord(x) = p − 1.","Não necessariamente: ord(x) = 4."]]],
  ["4 | p − 1, então p ≡ 1 (mod 4).","Corolário 8.4: a ordem divide p − 1",[["p − 1 | 4.","Ao contrário: 4 divide p − 1."],["p = 5.","13 e 17 também funcionam."]]]],
 kevin:["Por que a demonstração precisa de p ímpar?","No relógio de 2, −1 ≡ 1, então x = 1 resolve x² ≡ −1 e sua ordem é 1, não 4.",[["Não precisa.","Mod 2, 1² ≡ −1."]]],
 dist:"Uma raiz quadrada de menos um volta para casa depois de exatamente quatro lampejos, nunca menos, porque menos um não é um num relógio ímpar. Toda ordem divide p − 1, então quatro divide p − 1."},

{id:"n8p",chn:8,ref:"Teorema 8.6",title:"Contando unidades",method:"Conte, depois divida o relógio",
 stmt:"(a) φ(pᵉ) = pᵉ − pᵉ⁻¹ para um primo p. (b) Se mdc(m, n) = 1, então φ(mn) = φ(m)φ(n).",given:"φ(m) conta as marcas 1, …, m que são unidades mod m (mdc 1 com m)",
 steps:[
  ["(a) mdc(x, pᵉ) > 1 exatamente quando p | x.","O único primo que divide pᵉ é p (Teorema 5.5)",[["mdc(x, pᵉ) > 1 exatamente quando pᵉ | x.","p | x basta: mdc(3, 9) = 3."],["mdc(x, pᵉ) > 1 exatamente quando x é primo.","6 e 4 compartilham o fator 2."]]],
  ["Entre 1, …, pᵉ há pᵉ/p = pᵉ⁻¹ múltiplos de p, então φ(pᵉ) = pᵉ − pᵉ⁻¹.","A cada p números, um é múltiplo de p",[["…então φ(pᵉ) = pᵉ − p.","Há pᵉ⁻¹ múltiplos de p, não p deles: φ(8) = 8 − 4 = 4."],["…então φ(pᵉ) = pᵉ − 1.","Só para e = 1."]]],
  ["(b) mdc(m, n) = 1, então cada marca x do relógio de mn é exatamente um par (x mod m, x mod n).","Teorema Chinês do Resto",[["Cada marca x é exatamente uma marca x mod m.","Pares de marcas: uma em cada relógio."],["Faltam alguns pares.","Todo par é usado exatamente uma vez (Teorema 7.2)."]]],
  ["mdc(x, mn) = 1 exatamente quando mdc(x, m) = 1 e mdc(x, n) = 1.","Um primo divide mn exatamente quando divide m ou n (Lema 5.4)",[["…exatamente quando mdc(x, m) = 1 ou mdc(x, n) = 1.","As duas são necessárias: x = 2 no relógio de 6."],["…sempre.","No relógio de 6, 3 não é unidade."]]],
  ["mdc(x, m) depende só de x mod m, então as unidades do relógio de mn são os pares (unidade mod m, unidade mod n): há φ(m)φ(n) delas.","Forge lemma: gcd(x, m) = gcd(x − qm, m); counting pairs",[["…há φ(m) + φ(n) delas.","Os pares se multiplicam."],["…então φ(mn) = mn − m − n.","Conte os pares: φ(m)φ(n)."]]]],
 kevin:["Por que não podemos usar (b) para obter φ(4) = φ(2)φ(2)?","mdc(2, 2) ≠ 1. De fato φ(4) = 2, mas φ(2)² = 1.",[["Podemos.","φ(4) = 2 e φ(2)² = 1."]]],
 dist:"Num relógio de potência de primo, as marcas que falham são exatamente os múltiplos de p, uma a cada p. Num relógio dividido, uma marca é unidade exatamente quando suas duas marcas pequenas são unidades, então as contagens se multiplicam."},

{id:"n8u",chn:8,ref:"Teorema 8.7",title:"O teorema de Euler",method:"Embaralhe as unidades",
 stmt:"Se mdc(a, m) = 1, então a^φ(m) ≡ 1 (mod m). Em particular, ordₘ(a) divide φ(m).",given:"mdc(a, m) = 1; u₁, …, u_φ são as unidades mod m",
 steps:[
  ["Cada auᵢ é uma unidade.","Seu inverso é uᵢ⁻¹a⁻¹, já que a é uma unidade",[["Cada auᵢ é ≡ uᵢ.","Multiplicar por a muda as marcas de lugar."],["auᵢ pode ser ≡ 0.","Um produto de unidades é uma unidade, nunca 0."]]],
  ["Os auᵢ são todos diferentes: auᵢ ≡ auⱼ dá uᵢ ≡ uⱼ.","Cancele a (Corolário 6.6)",[["Dois deles podem coincidir.","Cancele a."],["Eles vêm na mesma ordem dos uᵢ.","A ordem muda."]]],
  ["Então au₁, …, au_φ é a lista das unidades numa nova ordem.","φ unidades diferentes entre φ unidades",[["…é a lista de todas as marcas.","Só as unidades."],["…é metade das unidades.","Todas as φ."]]],
  ["Multiplique tudo: a^φ · U ≡ U, onde U = u₁⋯u_φ.","Regras do relógio; os mesmos fatores numa nova ordem",[["a · U ≡ U.","Há φ fatores a."],["a^φ + U ≡ U.","Multiplique, não some."]]],
  ["U é uma unidade, então cancele-a: a^φ(m) ≡ 1. Aí ordₘ(a) divide φ(m).","Corolário 6.6; Teorema 8.2",[["U ≡ 1, então a^φ ≡ 1.","U não precisa ser 1. Cancele-a em vez disso."],["Então ordₘ(a) = φ(m).","Divide, não é igual: ord₁₅(2) = 4 e φ(15) = 8."]]]],
 kevin:["Será que 2¹⁴ ≡ 1 (mod 15)?","Não: 2⁴ ≡ 1 e 14 = 4 · 3 + 2, então 2¹⁴ ≡ 4. φ(15) = 8 é o expoente certo, não 14.",[["Sim, por Fermat.","Fermat precisa de um módulo primo, e 15 não é primo."]]],
 dist:"Multiplicar toda unidade por a só embaralha as unidades. Comparando os produtos antes e depois, os φ(m) fatores a extras têm que multiplicar para dar 1."},

{id:"n8q",chn:8,ref:"Proposição 8.8",title:"Eleve ao quadrado e multiplique",method:"Expansão binária",
 stmt:"Se 2ᴸ ≤ k < 2ᴸ⁺¹, então aᵏ mod m pode ser calculado com no máximo 2L multiplicações de números menores que m.",given:"2ᴸ ≤ k < 2ᴸ⁺¹",
 steps:[
  ["Escreva k na base 2: k = 2^i₁ + ⋯ + 2^iₛ com L = i₁ > ⋯ > iₛ ≥ 0, então s ≤ L + 1.","Expansão binária; 2ᴸ ≤ k < 2ᴸ⁺¹",[["s = L.","s pode ser L + 1: 7 = 4 + 2 + 1 tem L = 2 e s = 3."],["Escreva k na base 10.","Elevar ao quadrado dobra os expoentes, então a base 2 é a base certa."]]],
  ["Calcular a², a⁴, …, a^(2ᴸ) leva L quadrados.","Cada um é o quadrado do anterior",[["…leva 2ᴸ multiplicações.","Cada quadrado é uma multiplicação: são L."],["…leva L² multiplicações.","Uma por passo: L."]]],
  ["aᵏ é o produto das s potências escolhidas: mais s − 1 ≤ L multiplicações.","aᵏ = a^(2^i₁) ⋯ a^(2^iₛ)",[["…mais s multiplicações.","s fatores precisam de s − 1 multiplicações."],["…mais L² multiplicações.","s − 1 ≤ L."]]],
  ["No total, no máximo 2L, e reduzir ao relógio de m depois de cada multiplicação não muda o resultado.","Regras do relógio (Teorema 6.2)",[["Reduzir ao relógio muda a resposta.","As regras do relógio dizem que não muda."],["No total, no máximo k.","Muito menos: cerca de 2 log₂ k."]]]],
 kevin:["Quantas multiplicações para a¹³ (13 = 8 + 4 + 1)?","3 quadrados (a², a⁴, a⁸) e mais 2: 5 ≤ 2 · 3.",[["12.","Esse é o jeito lento: a · a · ⋯ · a."]]],
 dist:"Eleve ao quadrado de novo e de novo para obter a elevado a cada potência de 2 até k, depois multiplique as que aparecem nos algarismos binários de k. As duas listas têm mais ou menos tantos itens quanto k tem algarismos binários."},

{id:"n8c",chn:8,ref:"Proposição 8.9",title:"Como o 561 mente",method:"Relógios primos, depois o Lema 7.1",
 stmt:"Seja n = p₁p₂⋯pᵣ um produto de primos diferentes com pᵢ − 1 | n − 1 para todo i. Então a^(n−1) ≡ 1 (mod n) para todo a coprimo com n.",given:"n = p₁⋯pᵣ, primos diferentes, pᵢ − 1 | n − 1; mdc(a, n) = 1",
 steps:[
  ["Fixe i. Como pᵢ ∤ a, a^(pᵢ−1) ≡ 1 (mod pᵢ).","mdc(a, n) = 1; Fermat (Teorema 8.3)",[["a^(n−1) ≡ 1 (mod pᵢ), direto por Fermat.","Fermat dá o expoente pᵢ − 1, não n − 1."],["pᵢ pode dividir a.","a é coprimo com n."]]],
  ["pᵢ − 1 | n − 1, então a^(n−1) ≡ 1 (mod pᵢ).","Teorema 8.2: a ordem divide pᵢ − 1, que divide n − 1",[["n − 1 | pᵢ − 1.","Ao contrário."],["a^(n−1) ≡ a (mod pᵢ).","Um expoente que é múltiplo de pᵢ − 1 dá 1."]]],
  ["Então todo pᵢ divide a^(n−1) − 1.","A linha anterior, para cada i",[["Só p₁ o divide.","O mesmo argumento funciona para todo i."],["Então n o divide, porque cada pᵢ divide.","Ainda não: isso precisa que os primos sejam coprimos dois a dois."]]],
  ["Os pᵢ são primos diferentes, portanto coprimos dois a dois, e o produto deles, n, divide a^(n−1) − 1.","Lema 7.1, usado r − 1 vezes",[["O produto o divide simplesmente porque cada fator divide.","Isso precisa de fatores coprimos: 4 | 12 e 6 | 12, mas 24 ∤ 12."],["Então a^(n−1) ≡ 0 (mod n).","≡ 1."]]]],
 kevin:["Confira 561 = 3 · 11 · 17.","2, 10 e 16 dividem 560, então todo a coprimo com 561 tem a⁵⁶⁰ ≡ 1 (mod 561).",[["561 é primo, porque passa no teste de Fermat.","Os números de Carmichael passam no teste de Fermat, mas são compostos."]]],
 dist:"Fermat manda a para casa em cada relógio primo depois de p − 1 lampejos, e n − 1 é múltiplo de todo p − 1. Então a elevado a n − 1 está em casa em todo relógio primo, e juntos os relógios primos formam o relógio de n."},

{id:"n8r",chn:8,ref:"Proposição 8.10",title:"O teste da raiz quadrada",method:"Olhe o primeiro 1",
 stmt:"Sejam p um primo ímpar, p − 1 = 2ˢd com d ímpar, e p ∤ a. Na lista aᵈ, a²ᵈ, a⁴ᵈ, …, a^(2ˢd) mod p, ou o primeiro item é 1, ou −1 aparece em algum lugar antes do primeiro 1.",given:"Cada item é o quadrado do anterior",
 steps:[
  ["O último item a^(2ˢd) = a^(p−1) é ≡ 1.","Fermat (Teorema 8.3)",[["O primeiro item é 1.","Não necessariamente."],["O último item é −1.","Fermat diz 1."]]],
  ["Suponha que o primeiro item não seja 1. Seja a^(2ʲd) o primeiro item ≡ 1; então j ≥ 1.","A lista contém um 1, e ele não é o primeiro item",[["Então nenhum item é 1.","O último é."],["Então j = 0.","j = 0 é o primeiro item, que não é 1."]]],
  ["O item anterior a ele, y = a^(2ʲ⁻¹d), tem y² ≡ 1 e y ≢ 1.","Cada item é o quadrado do anterior, e y vem antes do primeiro 1",[["y ≡ 1.","Aí o primeiro 1 viria antes."],["y² ≡ −1.","y² é o próximo item, que é 1."]]],
  ["Num relógio primo as únicas raízes quadradas de 1 são 1 e −1, então y ≡ −1.","Lema 5.4 (Capítulo 6, problema Navegador 3)",[["y pode ser qualquer número.","Num relógio primo, só ±1 elevados ao quadrado dão 1."],["y ≡ 0.","0² = 0, não 1."]]]],
 kevin:["Para 561 e a = 2, a lista é 263, 166, 67, 1. O que ela mostra?","67² ≡ 1, mas 67 ≢ ±1, então 561 não é primo; e mdc(67 − 1, 561) = 33 é um fator.",[["561 é primo, porque a lista termina em 1.","Para um primo, um −1 tem que vir logo antes do primeiro 1 (ou a lista começa em 1)."]]],
 dist:"A lista termina em 1 por Fermat. Se ela não começa em 1, o item logo antes do primeiro 1 é uma raiz quadrada de 1 que não é 1, e num relógio primo isso só pode ser menos um."},

{id:"n8n",chn:8,ref:"Missão extra",title:"Fermat por colares",method:"Conte as fileiras em grupos de p",
 stmt:"Se p é primo e a ≥ 1, então p divide aᵖ − a.",given:"p é primo; fileiras de p contas, cada conta de uma de a cores; girar uma fileira move cada conta um lugar",
 steps:[
  ["Há aᵖ fileiras, e exatamente a delas usam uma cor só.","Cada uma das p contas tem a escolhas, e as escolhas se multiplicam; uma fileira de uma cor só fica definida pela sua cor",[["Há pᵃ fileiras.","Cada uma das p contas escolhe uma de a cores: a · a ⋯ a = aᵖ."],["Há a · p fileiras.","As escolhas se multiplicam: a escolhas para cada uma das p contas dá aᵖ."]]],
  ["Suponha que dois giros diferentes de uma fileira não constante sejam iguais. Então girá-la k lugares, com 0 < k < p, dá a mesma fileira.","Se os giros de i e de j coincidem, girar j − i lugares traz a fileira de volta",[["Suponha que a fileira seja de uma cor só.","As a fileiras de uma cor só já foram contadas; olhamos para as outras."],["Suponha que girar p lugares dê a mesma fileira.","Toda fileira volta depois de p lugares; isso não é contradição nenhuma."]]],
  ["Então a conta j tem a cor das contas j + k, j + 2k, … (lugares no relógio de p), e esses saltos visitam todas as contas.","mdc(k, p) = 1 porque p é primo, então os múltiplos de k caem em todas as marcas do relógio de p (Teorema 6.5)",[["Esses saltos visitam só as contas k, 2k, … abaixo de p.","Os lugares dão a volta no relógio de p, e como mdc(k, p) = 1 eles chegam a todas as contas."],["Esses saltos visitam todas as contas, qualquer que seja o número de contas.","Não com 6 contas e k = 2: os saltos ficam nos lugares pares."]]],
  ["Então todas as contas têm a mesma cor, contra a escolha da fileira. Logo os p giros de uma fileira não constante são p fileiras diferentes.","Contradição: a fileira foi escolhida não constante",[["Então a fileira tem no máximo p − 1 giros diferentes.","A contradição mostra o contrário: os p giros são todos diferentes."],["Então toda fileira tem p giros diferentes.","As fileiras de uma cor só, não: elas têm um giro só."]]],
  ["As aᵖ − a fileiras não constantes se dividem em colares de exatamente p fileiras cada, então p | aᵖ − a.","Cada fileira está em exatamente um colar (seus próprios giros), e cada colar tem p fileiras",[["Então p | aᵖ.","As a fileiras de uma cor só não vêm em grupos de p: 2³ = 8 não é múltiplo de 3."],["Então aᵖ − a = p.","Pode haver muitos colares: 2⁵ − 2 = 30 = 6 · 5."]]]],
 kevin:["Com 6 contas e 2 cores, por que 6 não divide 2⁶ − 2 = 62?","6 não é primo: uma fileira como vermelho-azul-vermelho-azul-vermelho-azul volta depois de 2 giros, então alguns colares têm menos de 6 fileiras.",[["Divide sim: 62 é múltiplo de 6.","62 = 6 · 10 + 2 deixa resto 2."],["Porque a contagem de fileiras de uma cor só muda.","Continuam sendo exatamente 2 fileiras de uma cor só. O problema são os colares com menos de 6 fileiras."]]],
 dist:"Girar uma fileira de p contas dá p fileiras diferentes, a não ser que a fileira seja de uma cor só, então as outras aᵖ − a fileiras vêm em grupos de p."},

{id:"n8b",chn:8,ref:"Missão extra",title:"Fermat pelo binômio de Newton",method:"Indução em a",
 stmt:"Se p é primo, então aᵖ ≡ a (mod p) para todo inteiro a ≥ 0.",given:"p é primo; a é um inteiro, a ≥ 0",
 steps:[
  ["Para 0 < k < p, p divide C(p, k) = p!/(k!(p − k)!).","C(p, k) · k!(p − k)! = p!, e p divide p! mas não k!(p − k)!, cujos fatores estão todos abaixo de p (Lema 5.4)",[["p divide C(p, k) para todo k de 0 a p.","C(p, 0) = C(p, p) = 1."],["n divide C(n, k) para todo n, primo ou não.","C(4, 2) = 6 não é múltiplo de 4."]]],
  ["(a + 1)ᵖ = aᵖ + C(p, 1)aᵖ⁻¹ + ⋯ + C(p, p − 1)a + 1.","Binômio de Newton",[["(a + 1)ᵖ = aᵖ + 1.","Isso só vale no relógio de p; nos inteiros, os termos do meio estão lá."],["(a + 1)ᵖ = aᵖ + pa + 1.","São p − 1 termos do meio, não um."]]],
  ["Então (a + 1)ᵖ ≡ aᵖ + 1 (mod p).","Cada termo do meio é múltiplo de p (linha 1), e as regras do relógio (Teorema 6.2)",[["Então (a + 1)ᵖ ≡ a + 1 (mod p).","Isso precisa de aᵖ ≡ a, que ainda não sabemos para este a."],["Então (a + 1)ᵖ ≡ 1 (mod p).","O primeiro termo aᵖ sobrevive."]]],
  ["Base: 0ᵖ = 0. Passo: se aᵖ ≡ a, então (a + 1)ᵖ ≡ aᵖ + 1 ≡ a + 1.","A linha anterior, com a hipótese aᵖ ≡ a",[["Base: 1ᵖ = p.","1ᵖ = 1."],["Passo: se aᵖ ≡ a, então (a + 1)ᵖ ≡ a.","O + 1 fica: aᵖ + 1 ≡ a + 1."]]],
  ["Então aᵖ ≡ a (mod p) para todo a ≥ 0.","Indução: vale em 0 e passa de cada a para a + 1",[["Então aᵖ ≡ 1 (mod p) para todo a ≥ 0.","Essa forma precisa de p ∤ a: 0ᵖ = 0."],["Então só vale para os valores de a que testamos.","O passo leva de cada a para a + 1, então chega a todo a ≥ 0."]]]],
 kevin:["Onde a demonstração usa que p é primo?","Na linha 1: para 4, C(4, 2) = 6 não é múltiplo de 4, e de fato 2⁴ = 16 ≢ 2 (mod 4).",[["No binômio de Newton.","O binômio de Newton vale para qualquer expoente."],["Na indução.","A indução funciona com qualquer expoente; o passo só quebra porque os termos do meio sobrevivem."]]],
 dist:"Num relógio primo os termos do meio de (a + 1)ᵖ somem, então (a + 1)ᵖ ≡ aᵖ + 1, e somando 1 de cada vez aᵖ ≡ a vai de 0 até todo a."},

/* ---------- Chapter 9 ---------- */
{id:"n9t",chn:9,ref:"Lema 9.1",title:"Uma maré com um só primo",method:"Fermat, deixando os múltiplos de p à parte",
 stmt:"Seja p primo e ed ≡ 1 (mod p − 1), com e, d ≥ 1. Então m^(ed) ≡ m (mod p) para todo inteiro m.",given:"p é primo; ed ≡ 1 (mod p − 1)",
 steps:[
  ["Escreva ed = 1 + k(p − 1) com k ≥ 0.","Definição de congruência; ed ≥ 1",[["Escreva ed = p − 1.","ed é 1 a mais que um múltiplo de p − 1, não o próprio p − 1."],["Escreva ed = 1 + kp.","O módulo é p − 1, não p."]]],
  ["Se p | m, os dois lados são ≡ 0 (mod p).","Uma potência de um múltiplo de p é múltiplo de p (ed ≥ 1)",[["Se p | m, então m^(ed) ≡ 1.","m^(ed) é múltiplo de p: é ≡ 0."],["Se p | m, o lema falha.","Os dois lados são 0, então vale."]]],
  ["Se p ∤ m, então m^(p−1) ≡ 1 (mod p).","Pequeno teorema de Fermat (Teorema 8.3)",[["mᵖ ≡ 1.","Fermat dá m^(p−1) ≡ 1, e mᵖ ≡ m."],["m^(p−1) ≡ 1 para todo m.","Não quando p | m: esse caso foi resolvido primeiro."]]],
  ["Então m^(ed) = m · (m^(p−1))ᵏ ≡ m · 1ᵏ = m.","Regras do relógio (Teorema 6.2)",[["Então m^(ed) ≡ 1.","Sobra um fator m."],["Então m^(ed) ≡ k.","(m^(p−1))ᵏ é uma potência, ≡ 1."]]]],
 kevin:["O lema precisa de mdc(m, p) = 1?","Não: quando p | m os dois lados são 0. É por isso que o RSA funciona para toda mensagem.",[["Sim, Fermat precisa disso.","Fermat só é usado no caso p ∤ m."]]],
 dist:"Um expoente que é 1 a mais que um múltiplo de p − 1 fica um passo depois de uma volta completa do relógio de Fermat, então toda marca diferente de zero volta para casa; os múltiplos de p ficam no 0 e ali continuam."},

{id:"n9r",chn:9,ref:"Teorema 9.2",title:"O RSA funciona",method:"Um relógio primo de cada vez, depois cola",
 stmt:"Seja n = pq com p ≠ q primos e ed ≡ 1 (mod (p − 1)(q − 1)). Então (mᵉ)ᵈ ≡ m (mod n) para todo inteiro m.",given:"n = pq, p ≠ q primos; φ(n) = (p − 1)(q − 1) divide ed − 1",
 steps:[
  ["p − 1 divide φ(n), que divide ed − 1, então ed ≡ 1 (mod p − 1).","Caixas de caixas (a divisibilidade é transitiva)",[["ed ≡ 1 (mod p).","O relógio dos expoentes para p tem p − 1 marcas."],["φ(n) divide p − 1.","Ao contrário: p − 1 divide φ(n)."]]],
  ["Então p | m^(ed) − m.","Lema 9.1",[["Então p | m^(ed).","O Lema 9.1 dá m^(ed) ≡ m, não ≡ 0."],["Então n | m^(ed) − m.","Até aqui, só o relógio de p."]]],
  ["Do mesmo jeito, q | m^(ed) − m.","Lema 9.1 com q",[["q divide m.","Não precisa: o Lema 9.1 vale para todo m."],["q | m^(ed) − 1.","Não quando q | m."]]],
  ["mdc(p, q) = 1, então pq | m^(ed) − m.","Lema 7.1 (dois relógios concordam)",[["p e q dividem, então p + q também divide.","O Lema 7.1 dá o produto, e só para módulos coprimos."],["pq divide porque p e q dividem, para quaisquer p, q.","Precisa de mdc(p, q) = 1: é por isso que p ≠ q."]]]],
 kevin:["Por que não usar direto o teorema de Euler no relógio de n?","Euler precisa de mdc(m, n) = 1. Trabalhar um primo de cada vez também cobre m = p, q, 0, …",[["Euler cobre todo m.","Só as unidades: 3 não é unidade mod 33."]]],
 dist:"Em cada relógio primo, o expoente ed fica um passo depois de uma volta completa do relógio de Fermat, então toda mensagem volta. Dois primos diferentes são coprimos, então voltar nos dois relógios significa voltar no grande."},

{id:"n9k",chn:9,ref:"Proposição 9.3",title:"Fazendo uma chave",method:"Inverso no relógio de φ",
 stmt:"Se mdc(e, φ(n)) = 1, existe um d com 1 ≤ d < φ(n) e ed ≡ 1 (mod φ(n)); então m ↦ mᵉ embaralha o relógio de n.",given:"n = pq; mdc(e, φ(n)) = 1",
 steps:[
  ["e tem um inverso d módulo φ(n), calculado com Euclides de trás para frente.","Teorema 6.5 e Bézout (Teorema 3.2)",[["d = 1/e.","Num relógio, inversos se acham com Bézout, não dividindo."],["e tem inverso porque e é primo.","O que importa é mdc(e, φ) = 1: e = 9 funciona quando φ = 20."]]],
  ["Pegue o representante de d entre 1 e φ(n) − 1.","Cada classe tem uma marca no relógio; d ≢ 0 porque ed ≡ 1",[["d pode ser 0.","Aí ed ≡ 0, não 1."],["d tem que ser igual a e.","Só quando e² ≡ 1."]]],
  ["Pelo Teorema 9.2, (mᵉ)ᵈ ≡ m para todo m.","ed ≡ 1 (mod φ(n))",[["(mᵉ)ᵈ ≡ 1.","Ele devolve m, não 1."],["Só para m coprimo com n.","O Teorema 9.2 cobre todo m."]]],
  ["Se aᵉ ≡ bᵉ, eleve a d: a ≡ b. Então nenhuma marca cai junto com outra, e n marcas preenchem todos os n lugares.","Regras do relógio; princípio da casa dos pombos",[["Algumas marcas podem ficar de fora.","n marcas sem colisões em n lugares: nenhum fica vazio."],["Então mᵉ ≡ m.","A maré move as marcas; ela as embaralha."]]]],
 kevin:["No relógio de 33, ache d para e = 3.","φ(33) = 20, e 3 · 7 = 21 ≡ 1, então d = 7.",[["d = 11, já que 3 · 11 = 33.","O inverso vive no relógio de 20, não no de 33."]]],
 dist:"Quando e não tem nada em comum com φ(n), Bézout dá a ele um inverso d no relógio de φ. Elevar a d traz toda mensagem de volta, então elevar a e nunca pode mandar duas mensagens para o mesmo lugar."},

{id:"n9f",chn:9,ref:"Proposição 9.4",title:"φ(n) entrega os primos",method:"Soma e produto",
 stmt:"Se n = pq e φ(n) são conhecidos, então p e q são as raízes de x² − (n − φ(n) + 1)x + n = 0.",given:"n = pq; φ(n) = (p − 1)(q − 1)",
 steps:[
  ["φ(n) = (p − 1)(q − 1) = n − (p + q) + 1.","Expanda",[["φ(n) = n − pq + 1.","Expandindo dá −p − q, não −pq."],["φ(n) = n − 1.","Só se n for primo."]]],
  ["Então p + q = n − φ(n) + 1, e pq = n.","Reorganize",[["p − q = n − φ(n) + 1.","É a soma."],["p + q = φ(n) − n.","Confira os sinais: 61 + 53 = 3233 − 3120 + 1."]]],
  ["(x − p)(x − q) = x² − (p + q)x + pq = x² − (n − φ(n) + 1)x + n.","Expanda",[["(x − p)(x − q) = x² + (p + q)x + pq.","O sinal do meio é menos."],["(x − p)(x − q) = x² − pqx + p + q.","A soma e o produto estão trocados."]]]],
 kevin:["n = 391, φ = 352. Ache p e q.","p + q = 40, pq = 391: 17 e 23.",[["p + q = 352.","p + q = n − φ + 1 = 40."]]],
 dist:"φ(n) difere de n exatamente por p + q − 1, então conhecê-lo dá a soma dos primos. Com a soma e o produto, os primos são as duas raízes de uma equação do segundo grau."},

{id:"n9d",chn:9,ref:"Proposição 9.5",title:"Um segredo em comum",method:"Regras dos expoentes, depois o relógio",
 stmt:"(gᵇ)ᵃ ≡ (gᵃ)ᵇ ≡ g^(ab) (mod p), e Bᵃ mod p calcula isso a partir de B = gᵇ mod p.",given:"B ≡ gᵇ (mod p)",
 steps:[
  ["Como inteiros, (gᵇ)ᵃ = g^(ab) = (gᵃ)ᵇ.","Regras dos expoentes",[["(gᵇ)ᵃ = g^(a+b).","Potência de potência multiplica os expoentes."],["(gᵇ)ᵃ = gᵇ · gᵃ.","Isso seria g^(a+b)."]]],
  ["B ≡ gᵇ, então Bᵃ ≡ (gᵇ)ᵃ (mod p).","Regras do relógio para potências (Teorema 6.2)",[["Bᵃ ≡ gᵃ.","B representa gᵇ."],["Bᵃ ≡ B · a.","Potências, não produtos."]]],
  ["Então o Bᵃ da Ana e o Aᵇ do Diego são a mesma marca, g^(ab) mod p.","As duas primeiras linhas, e o mesmo para A",[["Eles são diferentes, a não ser que a = b.","g^(ab) é o mesmo, seja qual for a ordem."],["Eles só são iguais se p for primo.","A álgebra funciona em todo relógio; o primo é pela segurança."]]]],
 kevin:["p = 23, g = 5, a = 6, b = 15. Qual é a chave?","A = 8, B = 19, e 19⁶ ≡ 8¹⁵ ≡ 2 (mod 23).",[["8 · 19 mod 23.","Multiplicar os números gritados dá g^(a+b), não g^(ab)."]]],
 dist:"Elevar a a e depois a b é o mesmo que elevar a b e depois a a, e as regras do relógio deixam cada pessoa trabalhar com o número que a outra gritou."},

{id:"n9g",chn:9,ref:"Proposição 9.6",title:"Um mdc abre dois cadeados",method:"Divisores a partir dos primos",
 stmt:"Se n₁ = pq₁ e n₂ = pq₂ com p, q₁, q₂ três primos diferentes, então mdc(n₁, n₂) = p.",given:"p, q₁, q₂ primos diferentes",
 steps:[
  ["O mdc divide n₁, então é 1, p, q₁ ou pq₁.","Divisores a partir dos primos (Corolário 5.6)",[["O mdc é 1 porque os números são diferentes.","Números diferentes podem ter fatores em comum."],["O mdc pode ser qualquer número até n₁.","Só divisores de n₁."]]],
  ["p divide n₁ e n₂, então p divide o mdc.","Todo divisor comum divide o mdc",[["p só divide n₁.","n₂ = pq₂."],["q₁ divide os dois.","q₁ só divide n₁."]]],
  ["q₁ não divide n₂ = pq₂, já que os primos dele são só p e q₂.","Fatoração única (Teorema 5.5)",[["q₁ divide n₂ porque é primo.","Os primos de n₂ são só p e q₂."],["q₁ pode dividir q₂.","Primos diferentes nunca se dividem."]]],
  ["Então o mdc é um múltiplo de p que não é múltiplo de q₁: é p.","A lista da primeira linha",[["Então o mdc é pq₁.","q₁ não divide n₂."],["Então o mdc é 1.","p divide."]]]],
 kevin:["mdc(3233, 4331)?","61: 3233 = 61 · 53 e 4331 = 61 · 71.",[["1: os dois são produtos de dois primos.","Eles compartilham o primo 61."]]],
 dist:"Um primo compartilhado divide os dois cadeados, e nada maior consegue: o mdc só pode ser montado com os primos do primeiro cadeado, e o outro primo dele não está no segundo."},

{id:"n9s",chn:9,ref:"Proposição 9.7",title:"Conferindo um selo",method:"RSA ao contrário",
 stmt:"Com n, e, d como no Teorema 9.2 e s = mᵈ mod n, temos sᵉ ≡ m (mod n).",given:"ed ≡ 1 (mod φ(n)); s ≡ mᵈ",
 steps:[
  ["sᵉ ≡ (mᵈ)ᵉ (mod n).","Regras do relógio para potências (Teorema 6.2)",[["sᵉ ≡ mᵉ.","s representa mᵈ."],["sᵉ ≡ m · d · e.","Potências, não produtos."]]],
  ["(mᵈ)ᵉ = m^(de) = (mᵉ)ᵈ.","Exponent rules: de = ed",[["(mᵈ)ᵉ = m^(d+e).","Potência de potência multiplica os expoentes."],["(mᵈ)ᵉ precisa de um teorema diferente do de (mᵉ)ᵈ.","São o mesmo número."]]],
  ["(mᵉ)ᵈ ≡ m, então sᵉ ≡ m.","O RSA funciona (Teorema 9.2)",[["(mᵉ)ᵈ ≡ 1.","Ele devolve m."],["Só se mdc(m, n) = 1.","O Teorema 9.2 cobre todo m."]]]],
 kevin:["O cadeado (55, 3) sela 8 com s = 2. É autêntico?","2³ = 8: o selo confere.",[["Você precisa de d para conferir.","Conferir usa só o e público."]]],
 dist:"Trancar e destrancar são ambos potências, e potências comutam, então destrancar primeiro e trancar depois também traz a mensagem de volta. Só o dono consegue destrancar, mas qualquer um consegue trancar."},

{id:"n10a",chn:10,ref:"Lema 10.1",title:"Duas portas fazem uma porta",method:"Expanda e cancele",
 stmt:"Para quaisquer inteiros a, b, c, d: (a² + b²)(c² + d²) = (ac − bd)² + (ad + bc)².",given:"a, b, c, d são inteiros",
 steps:[
  ["(ac − bd)² = a²c² − 2abcd + b²d².","Quadrado de uma diferença",[["(ac − bd)² = a²c² − b²d².","Está faltando o termo do meio −2abcd."],["(ac − bd)² = a²c² + b²d².","Elevar uma diferença ao quadrado mantém um termo do meio."]]],
  ["(ad + bc)² = a²d² + 2abcd + b²c².","Quadrado de uma soma",[["(ad + bc)² = a²d² + b²c².","Está faltando o termo do meio +2abcd."],["(ad + bc)² = 2abcd.","Isso é só o termo do meio."]]],
  ["Somando, os ±2abcd se cancelam: a soma é a²c² + a²d² + b²c² + b²d².","Junte os termos semelhantes",[["Somando, a soma é a²c² + b²d².","Sobram quatro termos, não dois."],["Os termos do meio dobram e viram 4abcd.","Eles têm sinais opostos."]]],
  ["a²c² + a²d² + b²c² + b²d² = (a² + b²)(c² + d²).","Fatore (propriedade distributiva)",[["É igual a (a + b)²(c + d)².","Isso tem os termos cruzados 2ab e 2cd."],["É igual a a² + b² + c² + d².","O produto, não a soma."]]]],
 kevin:["Precisa que a, b, c, d sejam positivos?","Não: é uma identidade de polinômios, vale para todos os inteiros, e o sinal de b dá a segunda decomposição.",[["Sim, os quadrados de negativos são diferentes.","(−x)² = x²."]]],
 dist:"Multiplicar duas somas de dois quadrados mistura as partes de um jeito que os termos cruzados se cancelam: o produto é de novo uma soma de dois quadrados, e é por isso que produtos de portas são portas."},

{id:"n10w",chn:10,ref:"Teorema 10.2",title:"A dança dos pares",method:"Junte cada marca com o seu inverso",
 stmt:"Se p é primo, então (p − 1)! ≡ −1 (mod p).",given:"p é um primo ímpar (p = 2: 1! = 1 ≡ −1)",
 steps:[
  ["Cada um de 1, 2, …, p − 1 tem exatamente um inverso entre eles.","Quem pode ser desfeito (Teorema 6.5): mdc(x, p) = 1",[["Só as marcas ímpares têm inverso.","Toda marca não nula é coprima com o primo p."],["Cada marca é o seu próprio inverso.","Só quando x² ≡ 1."]]],
  ["x é o seu próprio inverso ⇔ p | (x − 1)(x + 1).","x² ≡ 1 significa p | x² − 1",[["x é o seu próprio inverso ⇔ p | x.","Aí x seria 0, e não uma marca de 1 a p − 1."],["x é o seu próprio inverso ⇔ x = 1.","x = p − 1 também funciona: (−1)² = 1."]]],
  ["Então x = 1 ou x = p − 1.","Lema de Euclides (Lema 5.4)",[["Então só x = 1.","p | x + 1 dá x = p − 1."],["Então existem quatro x assim.","Num relógio primo só existem dois (compare com o Corolário 7.7 para 15)."]]],
  ["As outras marcas se dividem em pares {x, x′} com xx′ ≡ 1.","Inversos são únicos e x′ ≠ x",[["O produto das outras marcas dá 0.","Módulo um primo, o produto de marcas não nulas nunca dá 0."],["Algumas marcas ficam sem par.","Toda marca tem inverso, e só 1 e p − 1 são o próprio inverso."]]],
  ["(p − 1)! ≡ 1 · (p − 1) · 1 ⋯ 1 ≡ −1 (mod p).","Regras do relógio (Teorema 6.2)",[["(p − 1)! ≡ 1.","A marca solitária p − 1 contribui com −1."],["(p − 1)! ≡ 0.","Nenhum fator é múltiplo de p."]]]],
 kevin:["Funciona para p = 9?","Não: 8! = 40320 ≡ 0 (mod 9), já que 3 · 6 = 18. Sem um primo, algumas marcas não têm inverso.",[["Sim, 8! ≡ −1 (mod 9).","8! é múltiplo de 9."]]],
 dist:"Num relógio primo, toda marca dança com o seu inverso, e só 1 e −1 dançam sozinhos; os pares dão 1, então o produto inteiro é −1."},

{id:"n10s",chn:10,ref:"Corolário 10.3",title:"A raiz quadrada de −1",method:"Dobre o produto de Wilson ao meio",
 stmt:"Seja p = 4k + 1 primo. Então x = (2k)! satisfaz x² ≡ −1 (mod p).",given:"p é primo, p = 4k + 1",
 steps:[
  ["Junte j com p − j para j = 1, …, 2k.","Esses pares cobrem de 1 a p − 1 exatamente uma vez",[["Junte j com j + 1.","Isso não dá um quadrado."],["Junte j com p + j.","p + j não é uma marca de 1 a p − 1."]]],
  ["p − j ≡ −j (mod p).","Definição de congruência",[["p − j ≡ j.","Só quando p | 2j, o que nunca acontece."],["p − j ≡ 1/j.","Isso é o inverso, usado no Wilson, não aqui."]]],
  ["(p − 1)! ≡ ∏ j(−j) = (−1)^(2k) ((2k)!)² = ((2k)!)².","Regras do relógio; 2k sinais de menos",[["(p − 1)! ≡ −((2k)!)².","2k é par, então os sinais se cancelam."],["(p − 1)! ≡ (2k)!.","Cada j aparece duas vezes: uma como j, outra como −j."]]],
  ["((2k)!)² ≡ −1 (mod p).","A dança dos pares (Teorema 10.2)",[["((2k)!)² ≡ 1.","Wilson dá −1."],["((2k)!)² ≡ 0.","Nenhum fator é múltiplo de p."]]]],
 kevin:["O que dá errado para p = 4k + 3?","São 2k + 1 pares, um número ímpar de sinais de menos: você obtém ((2k + 1)!)² ≡ 1, não −1.",[["Nada, funciona do mesmo jeito.","O número de sinais de menos é ímpar."]]],
 dist:"O produto de Wilson se dobra ao meio: cada j encontra −j e, com um número par de sinais de menos, o produto é o quadrado de (2k)!. Wilson diz que ele vale −1."},

{id:"n10b",chn:10,ref:"Lema 10.4",title:"A caixa dos pombos",method:"Mais pares do que marcas",
 stmt:"Seja p primo e p ∤ x. Existem u, v, não ambos 0, com |u|, |v| < √p e u ≡ xv (mod p).",given:"p primo, p ∤ x; m = ⌊√p⌋",
 steps:[
  ["m < √p < m + 1.","p é primo, então não é um quadrado",[["m = √p.","Um primo nunca é um quadrado perfeito."],["m + 1 < √p.","m é o piso de √p."]]],
  ["Existem (m + 1)² > p pares (s, t) com 0 ≤ s, t ≤ m.","m + 1 > √p",[["Existem m² pares.","Cada um de s, t tem m + 1 opções, de 0 a m."],["Existem exatamente p pares.","(m + 1)² é estritamente maior que p."]]],
  ["Dois pares diferentes dão a mesma marca s − xt (mod p).","Casa dos pombos: mais pares do que as p marcas",[["Cada par dá uma marca diferente.","Existem mais pares do que marcas."],["Dois pares dão o mesmo s.","As marcas de s − xt colidem, não o próprio s."]]],
  ["u = s − s′, v = t − t′ não são ambos 0 e |u|, |v| ≤ m.","Diferenças de números de 0 a m",[["|u| ≤ 2m.","s e s′ estão ambos em 0 … m, então a diferença é no máximo m."],["u e v são ambos não nulos.","Só um deles precisa ser; os pares diferem em algum lugar."]]],
  ["u − xv ≡ (s − xt) − (s′ − xt′) ≡ 0, então u ≡ xv.","Mesma marca, regras do relógio",[["u ≡ v.","O x fica: u ≡ xv."],["u − xv = 0 exatamente.","Só ≡ 0 (mod p)."]]]],
 kevin:["A demonstração diz quais são u e v?","Não: a casa dos pombos prova que eles existem. A página os encontra testando v = 1, 2, … um por um.",[["Sim, u = x e v = 1.","x costuma ser muito maior que √p."]]],
 dist:"Coloque mais de p pares nas p marcas do relógio e dois vão ter que dividir uma marca; a diferença deles é um par pequeno (u, v) com u ≡ xv."},

{id:"n10d",chn:10,ref:"Teorema 10.5",title:"A porta se abre",method:"Uma raiz quadrada de −1, depois a caixa",
 stmt:"Todo primo p ≡ 1 (mod 4) é soma de dois quadrados.",given:"p é primo, p ≡ 1 (mod 4)",
 steps:[
  ["Existe x com x² ≡ −1 (mod p), e p ∤ x.","A raiz quadrada de −1 (Corolário 10.3)",[["x² ≡ 1 (mod p).","Precisamos de −1, não de 1."],["Existe x com x ≡ −1.","O quadrado é que tem que ser −1."]]],
  ["Existem u, v, não ambos 0, com |u|, |v| < √p e u ≡ xv.","A caixa dos pombos (Lema 10.4)",[["u = v = 0 serve.","Eles não podem ser ambos 0."],["|u|, |v| < p/2.","A caixa dá o √p, que é bem menor."]]],
  ["u² ≡ x²v² ≡ −v², então p | u² + v².","Regras do relógio (Teorema 6.2)",[["u² ≡ v².","x² é −1, não 1."],["p | u + v.","Só se sabe que u² + v² é múltiplo de p."]]],
  ["0 < u² + v² < 2p.","Não ambos 0; cada quadrado é menor que p",[["0 ≤ u² + v² ≤ p.","Cada quadrado é menor que p, então a soma é menor que 2p."],["u² + v² < p.","Aí nenhum múltiplo de p caberia."]]],
  ["Então u² + v² = p.","O único múltiplo de p estritamente entre 0 e 2p",[["Então u² + v² = 2p.","2p não é estritamente menor que 2p."],["Então u² + v² = p².","p² está muito acima de 2p."]]]],
 kevin:["Onde a demonstração usa p ≡ 1 (mod 4)?","Só na primeira linha: para p ≡ 3 (mod 4) não existe raiz quadrada de −1 (Proposição 8.5).",[["Na caixa.","A caixa funciona para todo primo."]]],
 dist:"Uma raiz quadrada de −1 transforma u ≡ xv em p | u² + v², e a caixa mantém u e v tão pequenos que o múltiplo só pode ser o próprio p."},

{id:"n10u",chn:10,ref:"Proposição 10.6",title:"Uma divisão só",method:"Multiplique as duas divisões, depois o lema de Euclides",
 stmt:"Um primo p é soma de dois quadrados de inteiros positivos de no máximo um jeito, sem contar a ordem dos dois quadrados.",given:"p é primo e p = a² + b² = c² + d² com a, b, c, d ≥ 1",
 steps:[
  ["(ac + bd)(ad + bc) = cd(a² + b²) + ab(c² + d²) = p(ab + cd).","Expanda e reagrupe, depois use a² + b² = c² + d² = p",[["(ac + bd)(ad + bc) = p².","Expandindo dá a²cd + abc² + abd² + b²cd = p(ab + cd), que em geral não é p²."],["(ac + bd)(ad + bc) = (ac − bd)² + (ad + bc)².","Essa soma de quadrados é p² (Lema 10.1); o produto dos dois fatores é p(ab + cd)."]]],
  ["Então p divide ac + bd ou p divide ad + bc.","Lema de Euclides para primos (Lema 5.4)",[["Então p divide os dois fatores.","Um primo que divide um produto divide pelo menos um fator, nem sempre os dois."],["Então ac + bd = p.","Cedo demais: por enquanto só sabemos que p divide um dos dois fatores."]]],
  ["p² = (ac + bd)² + (ad − bc)² = (ad + bc)² + (ac − bd)², então ac + bd ≤ p e ad + bc ≤ p.","Duas portas fazem uma porta (Lema 10.1), com p² = (a² + b²)(c² + d²)",[["ac + bd ≤ p porque a, b, c, d < √p.","Isso só dá ac + bd < 2p; o Lema 10.1 dá a cota mais fina."],["ac + bd < p e ad + bc < p.","Um fator pode ser igual a p: é exatamente o que acontece a seguir."]]],
  ["Digamos p | ac + bd (o outro caso é igual trocando c e d). Então ac + bd = p, logo (ad − bc)² = 0 e ad = bc.","O único múltiplo positivo de p que é no máximo p é o próprio p, e então (ad − bc)² = p² − p²",[["Então ac + bd = 2p.","A linha anterior diz ac + bd ≤ p."],["Então ac + bd = 0.","a, b, c, d ≥ 1, então ac + bd é positivo."]]],
  ["mdc(a, b) = 1, então ad = bc dá a | c. Do mesmo jeito, mdc(c, d) = 1 dá c | a.","Um fator comum de a e b dividiria a² + b² = p sendo menor que p; depois o lema de Euclides (Lema 4.1)",[["mdc(a, b) = p.","a e b estão abaixo de √p, então p não divide nenhum dos dois."],["ad = bc dá a = b.","Só as razões coincidem: a/b = c/d."]]],
  ["Então a = c, depois b² = p − a² = d² e b = d: as duas divisões são a mesma.","Inteiros positivos que se dividem um ao outro são iguais",[["Então a = d e b = c.","Aqui a | c e c | a dão a = c. A ordem trocada vem do outro caso, p | ad + bc."],["Então a = c, mas b e d podem ser diferentes.","b² = p − a² = p − c² = d²."]]]],
 kevin:["Onde a demonstração usa que p é primo?","No lema de Euclides e em mdc(a, b) = 1. Para 65 = 1² + 8² = 4² + 7², os fatores são 60 e 39, e 65 não divide nenhum dos dois.",[["Em lugar nenhum: toda soma de dois quadrados se divide de um jeito só.","65 = 1² + 8² = 4² + 7² se divide de dois jeitos."],["Só em mdc(a, b) = 1.","A linha 2 também precisa: o lema de Euclides para primos."]]],
 dist:"Multiplique duas divisões de p e p divide uma das duas somas cruzadas; o Lema 10.1 mantém essa soma no máximo p, então ela é o próprio p, e isso obriga as duas divisões a serem a mesma."},

{id:"n10q",chn:10,ref:"Teorema 10.7",title:"Quais números são portas",method:"Se: cole portas. Só se: um primo ≡ 3 (mod 4) sai em pares",
 stmt:"Um inteiro positivo n é soma de dois quadrados se e só se todo primo q ≡ 3 (mod 4) aparece na fatoração de n com expoente par.",given:"n é um inteiro positivo, fatorado em primos (Teorema 5.5)",
 steps:[
  ["Se: escreva n = s²r, onde r é um produto de 2 e de primos ≡ 1 (mod 4).","Todo primo ≡ 3 (mod 4) tem expoente par, então cabe inteiro em s²",[["Se: escreva n = s² + r.","Precisamos de um produto, para o Lema 10.1 poder colar as peças."],["Se: o próprio n é um produto de primos ≡ 1 (mod 4).","n também pode conter 2 e quadrados de primos ≡ 3 (mod 4), como 9."]]],
  ["Cada fator primo de r é soma de dois quadrados: 2 = 1² + 1², e cada primo ≡ 1 (mod 4).","A porta se abre (Teorema 10.5)",[["Cada fator primo de r é um quadrado perfeito.","Um primo nunca é quadrado perfeito; 5 = 1² + 2² é soma de dois."],["Só os primos ≡ 1 (mod 4) se dividem; o 2 não.","2 = 1² + 1²."]]],
  ["Então r = a² + b² para certos inteiros a, b.","Duas portas fazem uma porta (Lema 10.1), uma vez para cada fator primo (e 1 = 1² + 0²)",[["Então r = a² + b² só se r for primo.","O Lema 10.1 cola quantas portas você quiser: 5 · 13 = 65 = 1² + 8²."],["Então r é um quadrado perfeito.","5 não é quadrado, mas é soma de dois."]]],
  ["Então n = s²(a² + b²) = (sa)² + (sb)².","Propriedade distributiva",[["Então n = (s + a)² + b².","s² multiplica os dois quadrados."],["Então n = s² + a² + b².","n = s²r é um produto, não uma soma."]]],
  ["Só se: seja n = a² + b² e q ≡ 3 (mod 4) um primo com q | n. Se q ∤ b, então, com b′ o inverso de b, (ab′)² ≡ −1 (mod q).","Quem pode ser desfeito (Teorema 6.5), depois multiplique a² ≡ −b² por b′²",[["Só se: q divide a ou b, porque q é primo.","O lema de Euclides fala de produtos, e a² + b² é uma soma."],["Se q ∤ b, então (ab′)² ≡ 1 (mod q).","a² ≡ −b², então o quadrado é −1."]]],
  ["Isso é impossível, então q | b, depois q | a, e q² | a² + b².","A raiz quadrada de −1 só existe em relógios primos ≡ 1 (mod 4) (Corolário 10.3), depois o Lema 5.4",[["Então q | b, e não sai mais nada.","q | b e q | a² + b² dão q | a², então q | a (Lema 5.4), e q² divide a soma."],["Isso é impossível, então q ∤ a² + b².","A contradição descarta q ∤ b, não a hipótese q | n."]]],
  ["(a/q)² + (b/q)² = n/q². Repita até q sumir: q sai de n em pares, então seu expoente é par.","Divida os dois lados por q²; cada rodada baixa em 2 o expoente de q",[["Então q aparece em n exatamente duas vezes.","Pode aparecer 4, 6, … vezes: 81 = 0² + 9²."],["Então q nunca divide n.","9 = 0² + 3² é soma de dois quadrados e 3 | 9."]]]],
 kevin:["90 = 2 · 3² · 5 é soma de dois quadrados?","Sim: o único primo ≡ 3 (mod 4) é 3, com expoente 2, e 90 = 3² + 9².",[["Não: 3 divide 90 e 3 não é soma de dois quadrados.","3 divide 90 com expoente 2, um expoente par: 90 = 3² + 9²."],["Não: 90 é par.","2 = 1² + 1², e 90 = 3² + 9²."]]],
 dist:"Portas se multiplicam, então o 2, os primos do Livro e os quadrados constroem todo n permitido; e um primo ≡ 3 (mod 4) só divide uma soma de dois quadrados dividindo os dois, então sai em pares."},

{id:"n10z",chn:10,ref:"Missão extra",title:"O moinho de vento",method:"Uma função que desfaz a si mesma, com um único trio fixo",
 stmt:"Todo primo p = 4k + 1 é soma de dois quadrados (a demonstração de uma frase de Zagier).",given:"p = 4k + 1 é primo; S é o conjunto dos trios de inteiros positivos (x, y, z) com x² + 4yz = p; a função moinho leva S em S, desfaz a si mesma e só fixa (1, 1, k)",
 steps:[
  ["S é finito e não vazio.","x² < p e 4yz < p limitam x, y e z; e 1 + 4 · 1 · k = p coloca (1, 1, k) em S",[["S é infinito.","x, y, z são positivos e x² + 4yz = p limita cada um deles."],["S é vazio.","(1, 1, k) está em S: 1 + 4k = p."]]],
  ["O moinho forma par de cada trio diferente de (1, 1, k) com um trio diferente.","Uma função que desfaz a si mesma leva t em t′ e t′ de volta em t, e t′ ≠ t quando t não é fixo",[["O moinho forma par de cada trio consigo mesmo.","Só um trio fixo é o próprio par, e só existe um."],["O moinho forma par de (1, 1, k) com (1, k, 1).","(1, 1, k) é fixo: não tem par."]]],
  ["Então S tem um número ímpar de elementos.","Pares mais um trio fixo: 2m + 1",[["Então S tem um número par de elementos.","O trio fixo sobra."],["Então S tem exatamente um elemento.","Só um trio é fixo; os outros vêm em pares."]]],
  ["A troca (x, y, z) ↦ (x, z, y) também leva S em S e desfaz a si mesma, então fixa um número ímpar de trios: pelo menos um.","Um conjunto ímpar não pode ser todo dividido em pares",[["A troca não fixa nenhum trio.","Aí S se dividiria em pares, e S é ímpar."],["A troca fixa exatamente o trio (1, 1, k).","Só quando k = 1. A troca fixa os trios com y = z."]]],
  ["Um trio fixado pela troca tem y = z, então p = x² + 4y² = x² + (2y)².","Fixed by the swap means (x, z, y) = (x, y, z)",[["Um trio fixo tem x = y, então p = x² + 4xz.","A troca mantém x e troca y com z."],["Então p = x² + 2y².","4y² = (2y)²."]]]],
 kevin:["Onde a demonstração usa que p = 4k + 1 é primo?","Nos fatos dados sobre o moinho: (1, 1, k) está em S porque p = 4k + 1, e é o único trio fixo porque um trio fixo tem p = x(x + 4z), o que obriga x = 1 quando p é primo.",[["Em lugar nenhum: o argumento funciona para qualquer número.","Para 21 = 4 · 5 + 1 o moinho fixa dois trios, (1, 1, 5) e (3, 3, 1), e 21 não é soma de dois quadrados."]]],
 dist:"Uma função que desfaz a si mesma com um único trio fixo mostra que o conjunto é ímpar; então a simples troca também tem que ter um trio fixo, e esse trio é a divisão."}
];
