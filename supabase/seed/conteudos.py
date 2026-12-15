# Conteúdos iniciais (gerados por IA, revistos) — Português e Matemática, 1.º ao 12.º ano
# Formato: (disciplina, ano, dominio, titulo, resumo | None, [ (enunciado, [opções], índice_correto, explicação) ])
T = []
def t(d, a, dom, tit, res=None, ex=None): T.append((d, a, dom, tit, res, ex or []))

# ---------------- MATEMÁTICA ----------------
t('matematica',1,'Números','Contar e comparar números até 100',
"""## Contar e comparar números até 100

Os números ajudam-nos a **contar** e a **comparar** quantidades.

- Contamos de 1 em 1: 1, 2, 3, 4, 5...
- Também podemos contar de 10 em 10: 10, 20, 30, 40...
- Um número com dois algarismos tem **dezenas** e **unidades**. No número **34** há 3 dezenas e 4 unidades.

### Comparar
- **>** quer dizer *maior do que*: 8 > 5
- **<** quer dizer *menor do que*: 3 < 7
- **=** quer dizer *igual a*: 6 = 6

**Dica:** para comparar dois números, olha primeiro para as dezenas. Se forem iguais, compara as unidades.""",
[("Qual é o número que vem a seguir ao 29?",["28","30","39","20"],1,"Depois do 29 vem o 30: acabam-se as unidades e passamos a uma nova dezena."),
 ("Quantas dezenas tem o número 47?",["7","4","47","11"],1,"No 47, o algarismo 4 está na posição das dezenas."),
 ("Qual é o sinal correto? 52 ___ 25",[">","<","="],0,"52 tem 5 dezenas e 25 só tem 2 dezenas, por isso 52 é maior."),
 ("Contando de 10 em 10, que número falta? 10, 20, __, 40",["25","30","35","50"],1,"De 10 em 10: 10, 20, 30, 40.")])
t('matematica',1,'Números','Adição e subtração até 20')
t('matematica',1,'Geometria e Medida','Figuras geométricas')
t('matematica',1,'Dados','Tabelas e pictogramas')

t('matematica',2,'Números','Tabuadas do 2, 5 e 10',
"""## Tabuadas do 2, 5 e 10

A **multiplicação** é uma forma rápida de somar parcelas iguais.

- 3 × 2 = 2 + 2 + 2 = **6**

### Tabuada do 2
Os resultados são sempre números **pares**: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.

### Tabuada do 5
Os resultados terminam sempre em **0 ou 5**: 5, 10, 15, 20, 25...

### Tabuada do 10
Basta acrescentar um **0** ao número: 7 × 10 = **70**.

**Dica:** a ordem não altera o resultado: 4 × 5 = 5 × 4 = 20.""",
[("Quanto é 6 × 2?",["8","10","12","14"],2,"6 × 2 = 6 + 6 = 12."),
 ("Quanto é 5 × 5?",["10","20","25","30"],2,"5 + 5 + 5 + 5 + 5 = 25."),
 ("Quanto é 9 × 10?",["19","90","99","900"],1,"Multiplicar por 10 é acrescentar um zero: 90."),
 ("Qual destes números NÃO aparece na tabuada do 5?",["15","35","42","50"],2,"Os resultados da tabuada do 5 terminam em 0 ou 5; 42 termina em 2.")])
t('matematica',2,'Números','Números até 1000')
t('matematica',2,'Geometria e Medida','Medir comprimentos')
t('matematica',2,'Geometria e Medida','Dinheiro: euros e cêntimos')

t('matematica',3,'Números','Frações simples',
"""## Frações simples

Uma **fração** representa partes iguais de um todo.

- Numa pizza dividida em **4 partes iguais**, cada parte é **1/4** (um quarto).
- O número de baixo (**denominador**) diz em quantas partes se dividiu o todo.
- O número de cima (**numerador**) diz quantas partes consideramos.

### Frações que deves conhecer
- 1/2 — metade
- 1/3 — um terço
- 1/4 — um quarto
- 1/10 — uma décima

**Exemplo:** se comeres 3 fatias de uma pizza cortada em 8, comeste **3/8** da pizza.""",
[("Numa fração, como se chama o número de baixo?",["Numerador","Denominador","Divisor","Quociente"],1,"O denominador indica em quantas partes iguais o todo foi dividido."),
 ("Qual fração representa metade?",["1/3","1/4","1/2","2/3"],2,"Metade é uma de duas partes iguais: 1/2."),
 ("Um bolo foi cortado em 6 fatias iguais. Comeram-se 2. Que fração foi comida?",["2/6","6/2","2/8","4/6"],0,"Comeram-se 2 de 6 partes: 2/6."),
 ("Qual é maior: 1/2 ou 1/4?",["1/4","1/2","São iguais"],1,"Dividir em 2 dá partes maiores do que dividir em 4.")])
t('matematica',3,'Números','Multiplicação e divisão')
t('matematica',3,'Geometria e Medida','Perímetro')
t('matematica',3,'Álgebra','Sequências e regularidades')

t('matematica',4,'Números','Números decimais',
"""## Números decimais

Os números decimais servem para representar quantidades **entre números inteiros**.

- Usamos a **vírgula** para separar a parte inteira da parte decimal: **3,25**
- Depois da vírgula: **décimas**, **centésimas**, **milésimas**.
  - 0,1 = uma décima = 1/10
  - 0,01 = uma centésima = 1/100

### Comparar decimais
Compara primeiro a parte inteira; se for igual, compara as décimas, depois as centésimas.
- 2,7 > 2,65 porque 7 décimas > 6 décimas.

### Somar decimais
Alinha as **vírgulas** umas por baixo das outras: 1,5 + 2,25 = **3,75**.""",
[("Em 4,38, qual é o algarismo das décimas?",["4","3","8","38"],1,"O primeiro algarismo depois da vírgula é o das décimas: 3."),
 ("Qual é o maior número?",["0,9","0,45","0,099","0,5"],0,"0,9 tem 9 décimas, mais do que os outros."),
 ("Quanto é 2,5 + 1,25?",["3,30","3,75","3,5","4,75"],1,"Alinhando as vírgulas: 2,50 + 1,25 = 3,75."),
 ("0,01 corresponde a:",["Uma décima","Uma centésima","Uma milésima","Uma unidade"],1,"0,01 = 1/100, uma centésima.")])
t('matematica',4,'Números','Divisão inteira')
t('matematica',4,'Geometria e Medida','Área')
t('matematica',4,'Dados','Gráficos de barras')

t('matematica',5,'Números','Números primos e decomposição',
"""## Números primos e decomposição em fatores primos

Um **número primo** é um número natural maior do que 1 que só tem **dois divisores**: o 1 e ele próprio.

- Primos até 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.
- O **2** é o único número primo par.
- O 1 **não** é primo.

### Decomposição em fatores primos
Todo o número natural maior do que 1 pode escrever-se como produto de números primos.

- 12 = 2 × 2 × 3 = 2² × 3
- 30 = 2 × 3 × 5

**Método:** divide sucessivamente pelo menor primo possível até chegares a 1.""",
[("Qual destes números é primo?",["9","15","17","21"],2,"17 só é divisível por 1 e por 17."),
 ("Qual é a decomposição em fatores primos de 18?",["2 × 9","2 × 3²","3 × 6","2² × 3"],1,"18 = 2 × 3 × 3 = 2 × 3²."),
 ("O número 1 é primo?",["Sim","Não"],1,"Um primo tem exatamente dois divisores; o 1 só tem um."),
 ("Quantos números primos há entre 1 e 10?",["3","4","5","6"],1,"São 2, 3, 5 e 7.")])
t('matematica',5,'Números','Frações equivalentes e operações')
t('matematica',5,'Geometria e Medida','Ângulos e triângulos')
t('matematica',5,'Álgebra','Expressões numéricas')

t('matematica',6,'Números','Potências de base e expoente natural',
"""## Potências

Uma **potência** é uma forma abreviada de escrever uma multiplicação de fatores iguais.

- 2⁴ = 2 × 2 × 2 × 2 = **16**
- No exemplo, **2** é a *base* e **4** é o *expoente*.

### Regras importantes
- a¹ = a
- a⁰ = 1 (com a ≠ 0)
- Produto com a mesma base: aᵐ × aⁿ = aᵐ⁺ⁿ
- Quociente com a mesma base: aᵐ : aⁿ = aᵐ⁻ⁿ
- Potência de potência: (aᵐ)ⁿ = aᵐˣⁿ

### Quadrados e cubos
- 5² lê-se “cinco ao quadrado” = 25
- 3³ lê-se “três ao cubo” = 27""",
[("Quanto é 3⁴?",["12","27","81","64"],2,"3 × 3 × 3 × 3 = 81."),
 ("Simplifica 2³ × 2⁵.",["2⁸","2¹⁵","4⁸","2²"],0,"Mesma base: somam-se os expoentes, 3 + 5 = 8."),
 ("Quanto é 7⁰?",["0","1","7","70"],1,"Qualquer número diferente de zero elevado a 0 é 1."),
 ("Qual é o valor de 10³?",["30","100","1000","10000"],2,"10 × 10 × 10 = 1000.")])
t('matematica',6,'Números','Números racionais')
t('matematica',6,'Geometria e Medida','Volume de prismas e cilindros')
t('matematica',6,'Álgebra','Proporcionalidade direta')

t('matematica',7,'Álgebra','Equações do 1.º grau',
"""## Equações do 1.º grau

Uma **equação** é uma igualdade com pelo menos uma incógnita (por exemplo, *x*).

Resolver uma equação é encontrar o valor de *x* que torna a igualdade verdadeira.

### Regras para resolver
1. **Desembaraçar de parênteses** (propriedade distributiva).
2. Passar os termos com *x* para um membro e os números para o outro, **trocando o sinal**.
3. **Reduzir** os termos semelhantes.
4. **Dividir** ambos os membros pelo coeficiente de *x*.

### Exemplo
3x + 5 = 20
3x = 20 − 5
3x = 15
x = 5

**Verificação:** 3 × 5 + 5 = 20 ✔""",
[("Qual é a solução de x + 7 = 12?",["x = 19","x = 5","x = −5","x = 7"],1,"x = 12 − 7 = 5."),
 ("Qual é a solução de 4x = 28?",["x = 7","x = 24","x = 32","x = 112"],0,"Dividindo ambos os membros por 4: x = 7."),
 ("Resolve 2x − 3 = 9.",["x = 3","x = 6","x = 12","x = 4,5"],1,"2x = 12, logo x = 6."),
 ("Resolve 2(x + 1) = 10.",["x = 4","x = 5","x = 9","x = 3"],0,"2x + 2 = 10, 2x = 8, x = 4.")])
t('matematica',7,'Números','Números inteiros')
t('matematica',7,'Geometria e Medida','Semelhança de figuras')
t('matematica',7,'Álgebra','Funções e proporcionalidade direta')

t('matematica',8,'Geometria e Medida','Teorema de Pitágoras',
"""## Teorema de Pitágoras

Num **triângulo retângulo**, o lado oposto ao ângulo reto chama-se **hipotenusa** e os outros dois lados chamam-se **catetos**.

> O quadrado da hipotenusa é igual à soma dos quadrados dos catetos.

**h² = c₁² + c₂²**

### Exemplo
Catetos de 3 cm e 4 cm:
h² = 3² + 4² = 9 + 16 = 25 → h = 5 cm

### Recíproco
Se num triângulo se verificar h² = c₁² + c₂², então o triângulo é **retângulo**.

**Ternos pitagóricos** úteis: (3, 4, 5), (5, 12, 13), (6, 8, 10).""",
[("Num triângulo retângulo, os catetos medem 6 cm e 8 cm. Quanto mede a hipotenusa?",["10 cm","14 cm","12 cm","48 cm"],0,"h² = 36 + 64 = 100, logo h = 10 cm."),
 ("Como se chama o maior lado de um triângulo retângulo?",["Cateto","Hipotenusa","Altura","Mediana"],1,"A hipotenusa é o lado oposto ao ângulo reto e é o maior lado."),
 ("Um triângulo tem lados 5, 12 e 13. É retângulo?",["Sim","Não"],0,"5² + 12² = 25 + 144 = 169 = 13²."),
 ("Hipotenusa 13 cm e um cateto 5 cm. Quanto mede o outro cateto?",["8 cm","12 cm","18 cm","√194 cm"],1,"c² = 169 − 25 = 144, c = 12 cm.")])
t('matematica',8,'Álgebra','Monómios e polinómios')
t('matematica',8,'Álgebra','Sistemas de equações')
t('matematica',8,'Dados','Medidas de dispersão e diagramas de extremos e quartis')

t('matematica',9,'Álgebra','Equações do 2.º grau',
"""## Equações do 2.º grau

Uma equação do 2.º grau escreve-se na forma canónica **ax² + bx + c = 0**, com a ≠ 0.

### Fórmula resolvente
x = (−b ± √(b² − 4ac)) / (2a)

O valor **Δ = b² − 4ac** chama-se **binómio discriminante**:
- Δ > 0 → duas soluções distintas
- Δ = 0 → uma solução (dupla)
- Δ < 0 → nenhuma solução real

### Casos incompletos
- x² − 9 = 0 → x = 3 ou x = −3
- x² − 5x = 0 → x(x − 5) = 0 → x = 0 ou x = 5 (lei do anulamento do produto)""",
[("Quais são as soluções de x² − 16 = 0?",["x = 4","x = −4 ou x = 4","x = 16","x = 8"],1,"x² = 16, logo x = 4 ou x = −4."),
 ("Em x² − 6x + 9 = 0, quanto vale o discriminante?",["0","36","−36","72"],0,"Δ = 36 − 4 × 1 × 9 = 0."),
 ("Quais são as soluções de x(x − 3) = 0?",["x = 3","x = 0 ou x = 3","x = −3","x = 0 ou x = −3"],1,"Lei do anulamento do produto: x = 0 ou x − 3 = 0."),
 ("Se Δ < 0, a equação tem:",["Duas soluções","Uma solução","Nenhuma solução real"],2,"Não existe raiz quadrada real de um número negativo.")])
t('matematica',9,'Álgebra','Funções afins e de proporcionalidade inversa')
t('matematica',9,'Geometria e Medida','Trigonometria no triângulo retângulo')
t('matematica',9,'Dados','Probabilidades')

t('matematica',10,'Funções','Generalidades sobre funções',
"""## Generalidades sobre funções reais de variável real

Uma **função** f associa a cada elemento x do **domínio** um único elemento f(x) do **conjunto de chegada**.

- **Domínio (D)**: conjunto dos valores que x pode tomar.
- **Contradomínio (D')**: conjunto das imagens f(x).
- **Zeros**: valores de x tais que f(x) = 0.

### Monotonia
- **Crescente** num intervalo: se x₁ < x₂ então f(x₁) < f(x₂).
- **Decrescente**: se x₁ < x₂ então f(x₁) > f(x₂).

### Paridade
- **Par**: f(−x) = f(x) (gráfico simétrico em relação ao eixo Oy). Ex.: f(x) = x²
- **Ímpar**: f(−x) = −f(x) (simétrico em relação à origem). Ex.: f(x) = x³""",
[("Quais são os zeros de f(x) = x² − 4?",["2","−2 e 2","4","0"],1,"x² − 4 = 0 ⇔ x = 2 ou x = −2."),
 ("A função f(x) = x³ é:",["Par","Ímpar","Nem par nem ímpar"],1,"(−x)³ = −x³, logo f(−x) = −f(x)."),
 ("Qual é o domínio de f(x) = √(x − 1)?",["ℝ","[1, +∞[","]1, +∞[","[0, +∞["],1,"É preciso x − 1 ≥ 0, ou seja, x ≥ 1."),
 ("Se f(x) = 2x + 3, quanto é f(4)?",["8","11","9","14"],1,"2 × 4 + 3 = 11.")])
t('matematica',10,'Geometria','Geometria analítica no plano')
t('matematica',10,'Geometria','Vetores no plano')
t('matematica',10,'Estatística','Estatística: média e desvio padrão')

t('matematica',11,'Trigonometria','Trigonometria e funções trigonométricas',
"""## Trigonometria

No **círculo trigonométrico** (raio 1), a cada ângulo α associa-se um ponto P(cos α, sen α).

### Fórmula fundamental
**sen²α + cos²α = 1**

### Valores notáveis
| α | 0 | π/6 | π/4 | π/3 | π/2 |
|---|---|---|---|---|---|
| sen | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |

### Radianos
π rad = 180°, logo 1 rad ≈ 57,3°.

### Tangente
tg α = sen α / cos α (definida quando cos α ≠ 0).""",
[("Quanto é sen(π/6)?",["1/2","√3/2","√2/2","1"],0,"Valor notável: sen 30° = 1/2."),
 ("Quantos graus correspondem a π/3 rad?",["30°","45°","60°","90°"],2,"180° / 3 = 60°."),
 ("Se sen α = 0,6 e α está no 1.º quadrante, quanto é cos α?",["0,4","0,8","0,64","0,36"],1,"cos²α = 1 − 0,36 = 0,64, logo cos α = 0,8."),
 ("Quanto é tg(π/4)?",["0","1","√3","Não está definida"],1,"sen(π/4) = cos(π/4), logo tg = 1.")])
t('matematica',11,'Geometria','Produto escalar')
t('matematica',11,'Sucessões','Sucessões e progressões')
t('matematica',11,'Funções','Limites e derivadas')

t('matematica',12,'Probabilidades','Probabilidades e combinatória',
"""## Probabilidades e combinatória

### Regra de Laplace
Num espaço de resultados **equiprováveis**:
**P(A) = n.º de casos favoráveis / n.º de casos possíveis**

### Arranjos, permutações e combinações
- **Permutações** de n elementos: n! = n × (n−1) × ... × 1
- **Arranjos sem repetição** (a ordem importa): ⁿAₚ = n! / (n−p)!
- **Combinações** (a ordem não importa): ⁿCₚ = n! / (p!(n−p)!)
- **Arranjos com repetição**: nᵖ

### Propriedades
- P(Ā) = 1 − P(A)
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
- Probabilidade condicionada: P(A|B) = P(A ∩ B) / P(B)""",
[("Quanto é 5!?",["25","60","120","720"],2,"5 × 4 × 3 × 2 × 1 = 120."),
 ("De quantas formas se escolhem 2 alunos de um grupo de 5 (a ordem não importa)?",["10","20","25","60"],0,"⁵C₂ = 5!/(2!·3!) = 10."),
 ("Lança-se um dado equilibrado. Qual a probabilidade de sair número par?",["1/6","1/3","1/2","2/3"],2,"Casos favoráveis: 2, 4, 6 → 3/6 = 1/2."),
 ("Se P(A) = 0,3, quanto é P(Ā)?",["0,3","0,7","1,3","0"],1,"P(Ā) = 1 − 0,3 = 0,7.")])
t('matematica',12,'Funções','Funções exponenciais e logarítmicas')
t('matematica',12,'Funções','Cálculo diferencial')
t('matematica',12,'Números Complexos','Números complexos')

# ---------------- PORTUGUÊS ----------------
t('portugues',1,'Leitura e Escrita','Vogais e consoantes',
"""## Vogais e consoantes

O nosso **alfabeto** tem **26 letras**.

### As vogais
São 5: **a, e, i, o, u**.

### As consoantes
São todas as outras letras: b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, y, z.

### Letras maiúsculas e minúsculas
- Escrevemos com **maiúscula** no início das frases e nos nomes de pessoas e terras: *Ana*, *Lisboa*.
- Nas outras palavras usamos **minúsculas**.

**Dica:** quase todas as sílabas têm pelo menos uma vogal: **ca**-**sa**, **bo**-**la**.""",
[("Qual destas letras é uma vogal?",["b","e","t","m"],1,"As vogais são a, e, i, o, u."),
 ("Quantas vogais tem o alfabeto?",["3","5","7","26"],1,"São cinco: a, e, i, o, u."),
 ("Qual palavra deve começar por letra maiúscula?",["mesa","porto","gato","bola"],1,"Porto é o nome de uma cidade, por isso escreve-se Porto."),
 ("Quantas sílabas tem a palavra «sapato»?",["2","3","4","6"],1,"sa-pa-to: três sílabas.")])
t('portugues',1,'Leitura e Escrita','Sílabas e divisão silábica')
t('portugues',1,'Educação Literária','Ouvir e compreender histórias')
t('portugues',1,'Gramática','Nomes próprios e comuns')

t('portugues',2,'Gramática','Nomes, adjetivos e verbos',
"""## Nomes, adjetivos e verbos

### Nome
Palavra que designa **pessoas, animais, coisas ou lugares**.
- *menina*, *cão*, *livro*, *escola*

### Adjetivo
Palavra que indica uma **característica** do nome.
- O cão **pequeno**. A flor **amarela**.

### Verbo
Palavra que indica uma **ação** ou um **estado**.
- O João **corre**. A Maria **está** feliz.

**Exemplo completo:** *O gato **preto** **dorme** no sofá.*
- gato → nome
- preto → adjetivo
- dorme → verbo""",
[("Na frase «A bola azul rolou», qual é o verbo?",["bola","azul","rolou","A"],2,"Rolou indica a ação."),
 ("Qual destas palavras é um adjetivo?",["mesa","bonito","saltar","Pedro"],1,"Bonito indica uma característica."),
 ("Qual destas palavras é um nome?",["correr","alto","janela","muito"],2,"Janela designa uma coisa."),
 ("Na frase «O menino feliz brinca», qual é o adjetivo?",["menino","feliz","brinca","O"],1,"Feliz caracteriza o menino.")])
t('portugues',2,'Gramática','Singular e plural; masculino e feminino')
t('portugues',2,'Leitura e Escrita','Sinais de pontuação')
t('portugues',2,'Educação Literária','Poemas e rimas')

t('portugues',3,'Gramática','Tempos verbais: presente, pretérito e futuro',
"""## Tempos verbais

Os verbos mudam de forma conforme o **momento** em que a ação acontece.

### Presente
A ação acontece **agora**.
- Eu **leio** um livro.

### Pretérito perfeito
A ação **já aconteceu**.
- Ontem eu **li** um livro.

### Futuro
A ação **vai acontecer**.
- Amanhã eu **lerei** um livro. (ou *vou ler*)

**Palavras que ajudam:** *hoje, agora* (presente); *ontem, no ano passado* (pretérito); *amanhã, depois* (futuro).""",
[("Em que tempo está o verbo: «Ontem nós cantámos»?",["Presente","Pretérito perfeito","Futuro"],1,"«Ontem» indica que a ação já aconteceu."),
 ("Qual frase está no futuro?",["Eu como a sopa.","Eu comi a sopa.","Eu comerei a sopa."],2,"Comerei indica uma ação que vai acontecer."),
 ("Completa: «Agora a Rita ___ (escrever) uma carta.»",["escreveu","escreve","escreverá"],1,"«Agora» pede o presente: escreve."),
 ("Qual é o pretérito perfeito de «eu vou»?",["eu fui","eu irei","eu ia"],0,"Ir no pretérito perfeito: eu fui.")])
t('portugues',3,'Leitura e Escrita','O texto narrativo')
t('portugues',3,'Gramática','Frase declarativa, interrogativa e exclamativa')
t('portugues',3,'Escrita','Escrever um convite e uma carta')

t('portugues',4,'Gramática','Classes de palavras: determinantes e pronomes',
"""## Determinantes e pronomes

### Determinantes
Acompanham o nome e aparecem **antes** dele.
- **Artigos definidos:** o, a, os, as → *o livro*
- **Artigos indefinidos:** um, uma, uns, umas → *uma casa*
- **Possessivos:** meu, teu, seu, nosso... → *o meu lápis*
- **Demonstrativos:** este, esse, aquele... → *esta mesa*

### Pronomes
**Substituem** o nome para evitar repetições.
- **Pessoais:** eu, tu, ele, ela, nós, vós, eles, elas
- *A Joana chegou. **Ela** trouxe bolo.*

**Atenção:** *este* é determinante em «este livro», mas pronome em «Quero **este**.»""",
[("Na expressão «uma bicicleta», «uma» é:",["Artigo definido","Artigo indefinido","Pronome pessoal","Adjetivo"],1,"Um, uma, uns, umas são artigos indefinidos."),
 ("Qual palavra é um pronome pessoal?",["o","nós","meu","este"],1,"Nós é um pronome pessoal."),
 ("Em «O Rui perdeu o seu boné», «seu» é um determinante:",["Demonstrativo","Possessivo","Indefinido","Interrogativo"],1,"Seu indica posse."),
 ("Substitui o nome: «Os meninos jogam» → «___ jogam».",["Ele","Eles","Nós","Elas"],1,"Os meninos (masculino plural) → eles.")])
t('portugues',4,'Leitura e Escrita','Texto informativo e resumo')
t('portugues',4,'Gramática','Sujeito e predicado')
t('portugues',4,'Educação Literária','Lendas e contos tradicionais')

t('portugues',5,'Gramática','Funções sintáticas: sujeito, predicado e complementos',
"""## Funções sintáticas

### Sujeito
Indica **quem pratica a ação** ou de quem se fala. Pergunta: *Quem?* / *O quê?* + verbo
- **A Sofia** leu o livro.

### Predicado
É o que se diz do sujeito; tem sempre um **verbo**.
- A Sofia **leu o livro**.

### Complemento direto
Completa o verbo sem preposição. Pode substituir-se por *o, a, os, as*.
- A Sofia leu **o livro**. → A Sofia leu-**o**.

### Complemento indireto
Indica a quem se destina a ação; substitui-se por *lhe, lhes*.
- Ofereci flores **à mãe**. → Ofereci-**lhe** flores.""",
[("Em «O Tiago comeu a maçã», qual é o sujeito?",["comeu","a maçã","O Tiago"],2,"Quem comeu? O Tiago."),
 ("Em «O Tiago comeu a maçã», qual é o complemento direto?",["O Tiago","a maçã","comeu a maçã"],1,"Comeu o quê? A maçã → comeu-a."),
 ("Em «Escrevi uma carta ao avô», «ao avô» é:",["Sujeito","Complemento direto","Complemento indireto"],2,"Substitui-se por «lhe»: escrevi-lhe uma carta."),
 ("O predicado contém sempre:",["Um nome","Um verbo","Um adjetivo"],1,"O núcleo do predicado é o verbo.")])
t('portugues',5,'Leitura e Escrita','Texto narrativo: categorias da narrativa')
t('portugues',5,'Educação Literária','Texto poético: verso, estrofe e rima')
t('portugues',5,'Gramática','Modos verbais: indicativo e imperativo')

t('portugues',6,'Gramática','Coordenação de orações',
"""## Coordenação de orações

Uma **frase complexa** tem mais do que uma oração (mais do que um verbo).

Na **coordenação**, as orações são **independentes** e ligam-se por conjunções coordenativas.

| Tipo | Conjunções | Exemplo |
|---|---|---|
| Copulativa | e, nem | Estudei **e** passei. |
| Adversativa | mas, porém, contudo | Estudei, **mas** não passei. |
| Disjuntiva | ou... ou | **Ou** estudas **ou** brincas. |
| Conclusiva | logo, portanto, por isso | Estudei, **logo** passei. |
| Explicativa | pois, porque (após vírgula) | Leva o casaco, **pois** está frio. |""",
[("Em «Corri muito, mas perdi o autocarro», a oração coordenada é:",["Copulativa","Adversativa","Conclusiva","Disjuntiva"],1,"«Mas» exprime oposição."),
 ("Qual conjunção introduz uma oração conclusiva?",["e","ou","portanto","mas"],2,"Portanto exprime conclusão."),
 ("Em «Ou vens ou ficas», as orações são:",["Disjuntivas","Copulativas","Explicativas"],0,"Ou... ou exprime alternativa."),
 ("Quantas orações há em «Li o livro e fiz o resumo»?",["1","2","3"],1,"Há dois verbos (li, fiz), logo duas orações.")])
t('portugues',6,'Leitura e Escrita','Texto de opinião')
t('portugues',6,'Educação Literária','Texto dramático')
t('portugues',6,'Gramática','Recursos expressivos: comparação e personificação')

t('portugues',7,'Gramática','Subordinação: orações adverbiais',
"""## Orações subordinadas adverbiais

Na **subordinação**, uma oração (subordinada) **depende** de outra (subordinante).

| Tipo | Conjunções | Exemplo |
|---|---|---|
| Causal | porque, como, visto que | Faltei **porque** estava doente. |
| Temporal | quando, enquanto, logo que | **Quando** chegares, liga-me. |
| Final | para que, a fim de que | Estudo **para que** possa passar. |
| Condicional | se, caso | **Se** chover, fico em casa. |
| Concessiva | embora, ainda que | **Embora** chovesse, saí. |
| Consecutiva | tão... que | Estava **tão** cansado **que** adormeci. |
| Comparativa | como, mais... do que | Ele corre **mais do que** eu. |""",
[("Em «Se estudares, terás boa nota», a oração subordinada é:",["Causal","Condicional","Final","Temporal"],1,"«Se» introduz uma condição."),
 ("Em «Embora estivesse frio, fomos à praia», a subordinada é:",["Concessiva","Causal","Consecutiva"],0,"«Embora» introduz uma concessão."),
 ("Qual conjunção introduz uma oração final?",["porque","para que","quando","se"],1,"Para que exprime finalidade."),
 ("Em «Falou tão alto que todos ouviram», a subordinada é:",["Comparativa","Consecutiva","Temporal"],1,"Tão... que exprime consequência.")])
t('portugues',7,'Leitura e Escrita','Texto expositivo')
t('portugues',7,'Educação Literária','Lendas e mitos')
t('portugues',7,'Gramática','Formação de palavras: derivação e composição')

t('portugues',8,'Gramática','Orações subordinadas substantivas e adjetivas',
"""## Subordinadas substantivas e adjetivas relativas

### Substantivas completivas
Desempenham a função de **complemento** do verbo; introduzidas por *que* ou *se*.
- Disse **que vinha amanhã**. (= disse *isso*)

### Substantivas relativas
Sem antecedente; introduzidas por *quem, o que*.
- **Quem espera** sempre alcança.

### Adjetivas relativas
Referem-se a um **antecedente** (nome) e são introduzidas por pronomes relativos: *que, quem, o qual, onde, cujo*.
- **Restritivas** (sem vírgulas): restringem o sentido. *Os alunos **que estudaram** passaram.*
- **Explicativas** (entre vírgulas): acrescentam informação. *O Rui, **que é meu primo**, chegou.*""",
[("Em «Sei que tens razão», a oração «que tens razão» é:",["Adjetiva relativa","Substantiva completiva","Adverbial causal"],1,"Completa o verbo saber: sei isso."),
 ("Em «O livro que me emprestaste é ótimo», a subordinada é:",["Adjetiva relativa restritiva","Adjetiva relativa explicativa","Substantiva completiva"],0,"Refere-se a «livro» e não está entre vírgulas."),
 ("Em «Lisboa, que é a capital, fica junto ao Tejo», a subordinada é:",["Restritiva","Explicativa","Completiva"],1,"Está entre vírgulas e acrescenta informação."),
 ("Qual destas palavras é um pronome relativo?",["cujo","porque","embora","se"],0,"Cujo é um pronome relativo.")])
t('portugues',8,'Educação Literária','Auto da Barca do Inferno (contexto e personagens)')
t('portugues',8,'Leitura e Escrita','Texto argumentativo')
t('portugues',8,'Gramática','Discurso direto e indireto')

t('portugues',9,'Educação Literária','Os Lusíadas: estrutura e planos',
"""## Os Lusíadas, de Luís de Camões

Epopeia publicada em **1572** que celebra os feitos do povo português, tendo como ação central a **viagem de Vasco da Gama à Índia** (1497-1498).

### Estrutura externa
- **10 cantos**, **1102 estâncias** (oitavas)
- Versos **decassilábicos**; esquema rimático **abababcc** (oitava rima)

### Estrutura interna
1. **Proposição** (I, 1-3) — o que se vai cantar
2. **Invocação** (I, 4-5) — às Tágides, ninfas do Tejo
3. **Dedicatória** (I, 6-18) — a D. Sebastião
4. **Narração** (a partir de I, 19)

### Planos
- **Viagem** — a armada de Vasco da Gama
- **História de Portugal** — narrada por Vasco da Gama e Paulo da Gama
- **Mitologia** — deuses do Olimpo (Vénus ajuda, Baco opõe-se)
- **Reflexões do Poeta** — considerações de Camões""",
[("Quantos cantos tem Os Lusíadas?",["8","10","12","1102"],1,"A obra tem 10 cantos."),
 ("A quem é feita a Dedicatória?",["D. Manuel I","D. Sebastião","Vasco da Gama","Às Tágides"],1,"Camões dedica o poema ao rei D. Sebastião."),
 ("Que divindade se opõe aos portugueses?",["Vénus","Júpiter","Baco","Marte"],2,"Baco teme ser esquecido no Oriente e opõe-se à viagem."),
 ("Qual é o esquema rimático das estâncias?",["abab","abababcc","aabbccdd","abbaabba"],1,"É a oitava rima: abababcc.")])
t('portugues',9,'Gramática','Funções sintáticas: modificador e predicativo do sujeito')
t('portugues',9,'Leitura e Escrita','Crítica e apreciação crítica')
t('portugues',9,'Educação Literária','Auto da Barca do Inferno: crítica social')

t('portugues',10,'Educação Literária','Lírica camoniana',
"""## Lírica camoniana

Camões escreveu poesia em **duas medidas**:

### Medida velha (tradição peninsular)
- Redondilhas (versos de 5 ou 7 sílabas)
- Formas: **mote e voltas**, cantigas, vilancetes
- Temas leves, jogo de palavras, influência da poesia palaciana

### Medida nova (influência renascentista italiana)
- **Soneto** (14 versos decassilábicos: 2 quadras + 2 tercetos)
- Influência de Petrarca

### Temas principais
- **Amor** — contraditório, espiritual (neoplatónico) e sensual
- **Representação da mulher** — Laura (ideal) vs. figura sensual
- **Mudança** e **desconcerto do mundo**
- **Reflexão autobiográfica**

*«Amor é fogo que arde sem se ver»* — exemplo de soneto sobre a natureza contraditória do amor.""",
[("Quantos versos tem um soneto?",["10","12","14","16"],2,"Duas quadras e dois tercetos: 14 versos."),
 ("A redondilha pertence à:",["Medida nova","Medida velha"],1,"É própria da tradição peninsular."),
 ("O soneto chega a Portugal por influência de:",["Gil Vicente","Petrarca","Homero","D. Dinis"],1,"Petrarca é o grande modelo do soneto renascentista."),
 ("«Amor é fogo que arde sem se ver» explora sobretudo:",["A natureza contraditória do amor","A viagem marítima","A crítica social"],0,"O soneto constrói-se através de antíteses e paradoxos.")])
t('portugues',10,'Educação Literária','Farsa de Inês Pereira')
t('portugues',10,'Gramática','Valor aspetual e modal')
t('portugues',10,'Escrita','Exposição sobre um tema')

t('portugues',11,'Educação Literária','Os Maias, de Eça de Queirós',
"""## Os Maias (1888), de Eça de Queirós

Subtítulo: ***Episódios da Vida Romântica***.

### Dois planos
- **Intriga principal**: a história de amor incestuoso entre **Carlos da Maia** e **Maria Eduarda**, irmãos sem o saberem.
- **Crónica de costumes**: retrato crítico da sociedade lisboeta da segunda metade do século XIX.

### Episódios da crónica de costumes
- Jantar no Hotel Central
- Corridas no Hipódromo
- Jantar dos Gouvarinhos
- Episódio do jornal *A Tarde*
- Sarau no Teatro da Trindade
- Passeio final de Carlos e Ega

### Personagens
- **Afonso da Maia** — avô, valores tradicionais, integridade
- **João da Ega** — amigo de Carlos, irreverente
- **Dâmaso Salcede** — novo-rico, ridículo

**Estilo**: ironia, adjetivação expressiva, discurso indireto livre.""",
[("Qual é o subtítulo de Os Maias?",["Cenas da Vida Portuguesa","Episódios da Vida Romântica","Memórias de uma família"],1,"O subtítulo é «Episódios da Vida Romântica»."),
 ("Qual é a relação entre Carlos e Maria Eduarda?",["Primos","Irmãos","Amigos de infância"],1,"Descobrem mais tarde que são irmãos."),
 ("Qual episódio pertence à crónica de costumes?",["Corridas no Hipódromo","A morte de Pedro da Maia","A educação de Carlos"],0,"As corridas retratam a sociedade lisboeta."),
 ("Quem representa os valores tradicionais e a integridade?",["Dâmaso","Ega","Afonso da Maia"],2,"Afonso da Maia é o patriarca íntegro.")])
t('portugues',11,'Educação Literária','Frei Luís de Sousa, de Almeida Garrett')
t('portugues',11,'Educação Literária','Sermão de Santo António aos Peixes')
t('portugues',11,'Gramática','Coesão textual e deíticos')

t('portugues',12,'Educação Literária','Fernando Pessoa e os heterónimos',
"""## Fernando Pessoa e os heterónimos

Pessoa criou vários **heterónimos**: autores fictícios com biografia, estilo e visão do mundo próprios.

### Fernando Pessoa ortónimo
- Dor de pensar, fingimento artístico («O poeta é um fingidor»)
- Nostalgia da infância, oposição sentir/pensar
- *Mensagem* (1934): obra de cariz nacionalista e sebastianista

### Alberto Caeiro — o «Mestre»
- Poeta das **sensações**, sobretudo visuais
- Recusa do pensamento metafísico: «pensar é estar doente dos olhos»
- Verso livre, linguagem simples

### Ricardo Reis
- **Neoclássico**: epicurismo e estoicismo (*carpe diem*)
- Odes com linguagem latinizante, aceitação serena da morte

### Álvaro de Campos
- Três fases: **decadentista**, **futurista/sensacionista** («Ode Triunfal») e **intimista** (abulia, cansaço)""",
[("Que heterónimo é considerado o «Mestre»?",["Ricardo Reis","Alberto Caeiro","Álvaro de Campos"],1,"Caeiro é o mestre dos outros heterónimos e do próprio Pessoa."),
 ("Ricardo Reis associa-se a:",["Futurismo","Epicurismo e estoicismo","Sensacionismo visual"],1,"Reis segue a filosofia clássica: carpe diem e aceitação do destino."),
 ("A «Ode Triunfal» é de:",["Álvaro de Campos","Alberto Caeiro","Pessoa ortónimo"],0,"Pertence à fase futurista/sensacionista de Campos."),
 ("Mensagem foi publicada em:",["1914","1934","1888","1572"],1,"Foi a única obra em livro publicada em vida, em 1934.")])
t('portugues',12,'Educação Literária','Memorial do Convento, de José Saramago')
t('portugues',12,'Educação Literária','Contos de Manuel da Fonseca e Sophia')
t('portugues',12,'Escrita','Texto de opinião e argumentação')
