# 📘 Documentação JavaScript

<br>
------------------------------------------------------------------------

# 📑 Índice 
-   [1. Introdução](#1-introdução)
-   [2. Tipos e Variáveis](#2-tipos-e-variáveis)
    -   [Tipo de variavel 1](#tipo-de-variavel-1)
    -   [Declaração de Variáveis](#declaração-de-variáveis)
    -   [Tipo de variavel de Classe](#tipo-de-variavel-de-classe)
    -   [Tipos Primitivos](#tipos-primitivos)
    -   [Tipos de Funções Nativas](#tipos-de-funções-nativas)
    -   [Variavel Tipo Number](#variavel-tipo-number)
    -   [Variavel Tipo String](#variavel-tipo-string)
    -   [Variavel Tipo Boolean](#variavel-tipo-boolean)
-   [3. Operadores](#3-operadores)
    -   [Operadores Aritméticos](#operadores-aritméticos)
    -   [Operadores de Comparação](#operadores-de-comparação)
    -   [Operadores Lógicos](#operadores-lógicos)
-   [4. Estruturas Condicionais](#4-estruturas-condicionais)
    -   [If Ternario](#if-ternario)
    -   [If Ternario Multiplas Condicoes](#if-ternario-multiplas-condicoes)
    -   [If Curto Circuito](#if-curto-circuito)
    -   [if / else](#if--else)
    -   [Switch](#switch)
-   [5. Estruturas de Repetição](#5-estruturas-de-repetição)
    -   [Laços de Repetição](#laços-de-repetição)
    -   [Interrompendo o loop](#interrompendo-o-loop)
    -   [Usando o continue no Loop](#usando-o-continue-no-loop)
    -   [Diferença Entre Break Continue](#diferença-entre-break-continue)
    -   [Do.... While](#do-while)
    -   [Diferença Do ... While e While](#diferença-do--while-e-while)
    -   [For](#for)
    -   [For...In  Loop](#forin)
    -   [For...of  Loop](#forof)
    -   [While](#while)
    -   [forEach](#foreach)
        <div style="page-break-after: always;"></div>
-   [6. Arrays](#6-arrays)
    -   [Declarando o Array](#declarando-o-array)
    -   [Acessando o Valor Especifico em um Array](#acessando-o-valor-especifico-em-um-array)
    -   [Contando os elementos de um Array](#contando-os-elementos-de-um-array)
    -   [Métodos de Array](#métodos-de-array)
    -   [Funções nativas de Array](#funções-nativas-de-array)
    -   [Métodos de Array em JavaScript](#métodos-de-array-em-javascript-exemplos) 
      -   [PUSH](#push)
      -   [SPLICE](#splice)
      -   [POP](#pop)
      -   [SHIFT](#shift)
      -   [FOREACH](#metodo-foreach)
      -   [MAP](#map)
      -   [FILTER](#filter)
      -   [REDUCE](#reduce)
      -   [SORT](#sort)
      -   [FIND](#find)
      -   [INCLUDES](#includes)
      -   [SOME](#some)
-   [7. Objetos](#7-objetos)
    -   [Exemplo Objeto Literal](#exemplo-objeto-literal)
    -   [Acessando Dados Do Objeto Literal](#acessando-dados-do-objeto-literal)
    -   [Propriedades Do Objeto Literal](#propriedades-do-objeto-literal)
    -   [Colecao De Objetos](#colecao-de-objetos)
    -   [Colecao Objetos Sintexe](#colecao-objetos-sintexe)
-   [8. Funções](#8-funções)
    -   [Função Tradicional](#função-tradicional)
    -   [Função Sem Parametro](#função-sem-parametro) 
    -   [Arrow Function](#arrow-function) 
    -   [Funções Nativas do JavaScript](#📚-funções-nativas-do-javascript)   
-   [9. Manipulação de String](#9-manipulação-de-string)
    -   [Diferença entre " ", ' ' e `` ` ` ``](#diferença-entre-aspas-duplas-aspas-simples-e-crase)
    -   [Comandos de Manipulação](#comandos-de-manipulação)
-   [10. Objeto Math](#10-objeto-math)
-   [11. Datas](#11-datas)
    -   [Getters De Conversão de Data](#getters-de-conversão-de-data)
    -   [Setters](#setters)
    -   [Setters UTC](#setters-utc)
-   [12. DOM](#12-dom)
    -   [Seleção de Elementos](#seleção-de-elementos)
    -   [Eventos](#eventos)
    -   [Promises](#promises)
-   [13. Promises e Async/Await](#13-promises-e-asyncawait)
    <div style="page-break-after: always;"></div>
-   [14. Readline-Sync](#14-readline-sync)
    -   [Readline](#readline)
    -   [Utilizando a Readline Sync](#utilizando-a-readline-sync)
    -   [Import Plugin](#import-plugin)
-   [15. Tratamento de Erros](#15-tratamento-de-erros)
-   [16. JSON](#16-json)
-   [17. Modulos Import / Export](#17-modulos-import--export)
    -   [Require](#require)
-   [18. Arquitetura da Aplicação](#18-arquitetura-da-aplicação)
-   [19. Aplicação em Camadas](#19-aplicação-em-camadas)
-   [20. Boas Práticas](#20-boas-práticas)

<br>

------------------------------------------------------------------------
<br>

# 1. Introdução


JavaScript é uma linguagem de programação interpretada, orientada a
objetos e baseada em protótipos. É amplamente utilizada para
desenvolvimento web, tanto no front-end quanto no back-end.

Características principais:

-   Linguagem dinâmica\
-   Tipagem fraca\
-   Baseada em eventos\
-   Execução no navegador e no servidor (Node.js)

------------------------------------------------------------------------
<br>
<br>

# 2. Tipos e Variáveis

## Diferença entre var, let e const

### 🔹 **var**
- Escopo de **função**
- Pode **redeclarar**
- Pode **reatribuir**
- Sofre **hoisting** (vira `undefined`)
- Mais propenso a bugs

👉 Evite em código moderno.

<div style="page-break-after: always;"></div>

### 🔹 **let**
- Escopo de **bloco**
- Não pode **redeclarar**
- Pode **reatribuir**
- Possui hoisting com proteção (erro antes da declaração)

👉 Use quando o valor **precisa mudar**.

---

### 🔹 **const**
- Escopo de **bloco**
- Não pode **redeclarar**
- Não pode **reatribuir**
- Em objetos/arrays pode alterar o conteúdo, mas não a referência

👉 Use por padrão. Mais seguro e previsível.

---

## 📌 Regra prática
- Comece sempre com `const`
- Se precisar mudar o valor → use `let`
- Evite `var`

## Tipo de variavel 1

![Tipo de variavel 1](img/tipo_de_variavel_1.png)

<div style="page-break-after: always;"></div>

## Tipo de variavel 2

![Tipo de variavel 2](img/tipo_de_variavel_2.png)

<br>
<br>
<br>
<br>

## Tipo de variavel de Classe

![Variavel Classe](img/variavel-classe.png)

<div style="page-break-after: always;"></div>

## Tipos

![Tipos](img/tipos.png)

<br>
---
<br>

## Tipos de Funções Nativas

### **Tipos Primitivos**

  |Tipo  |      Exemplo     |   Descrição|
  |-----------| --------------| -------------------------------
  |String    |  "JavaScript"  | Texto|
  |Number    |  10            | Número inteiro ou decimal|
  |Boolean   |  true / false  | Valor lógico|
  |Undefined |  let x;       |  Variável não definida|
  |Null       | null          | Ausência intencional de valor|
  |Symbol     | Symbol("id")  | Identificador único|
  |BigInt     | 10n           | Números grandes|


![Tipos funcoes nativos](img/tipos_funcoes_nativos.png)

<br>

## Variavel Tipo Number

![Variavel Number](img/variavel_number.png)

<br>

## Variavel Tipo String

![Variavel String](img/variavel_string.png)

<div style="page-break-after: always;"></div>

## Variavel Tipo Boolean

![Variavel Boolean](img/variavel_boolean.png)

<br>

### **Exemplo Tipo De Variavel**

![Exemplo Tipo De Variavel](img/exemplo_tipo_de_variavel.png)

<br>
------------------------------------------------------------------------
<br>

## Declaração de Variáveis

  |Comando |  Sintaxe             |  O que faz? |
  |---------| ---------------------| -------------------------|
  |var      | var nome = "Felipe" |  Escopo global ou função|
  |let       |let idade = 25      |  Escopo de bloco|
  |const   |  const PI = 3.14     |  Valor constante|

<div style="page-break-after: always;"></div>

<br>

# 3. Operadores

<br>

## Operadores Aritméticos

 | Comando |  Sintaxe |             O que faz?|
 | ---------| --------------------| ----------------------------|
  |+     |   var soma = a + b   |  Soma valores|
 | -    |    var sub = a - b    |  Subtrai valores|
 | *     |   var mult = a * b  |  Multiplica valores|
 | /      |   var div = a / b    |  Divide valores|
 | \%     |   var resto = a % b  |  Retorna o resto da divisão|
  |++     |   contador++         |  Incrementa 1|
 | --     |   contador--         |  Decrementa 1|
 | **    |  var pot = 2 ** 3  | Potência|

<br>

---

<br>

## Operadores de Comparação

 | Comando |  Sintaxe   |     O que faz?|
 | --------- |-------------- |--------------------------|
 | ==     |   idade == 18  |  Compara apenas valor|
  |===    |   idade === 18 |  Compara valor e tipo|
  |!=     |   idade != 18   | Diferente (valor)|
  |!==     |  idade !== 18  | Diferente (valor e tipo)|
  |>      |  idade > 18  |  Maior que|
  |<      |  idade < 18  |  Menor que|
  |>=     |  idade >= 18 |  Maior ou igual|
 | <=     |  idade <= 18 |  Menor ou igual|

<div style="page-break-after: always;"></div>

## Operadores Lógicos

  |Comando |  Sintaxe              |           O que faz?|
  |---------| -------------------------------| ------------|
  |&&       | idade \>= 18 && ativo == true  | E lógico|
  |Pipe     | idade \>= 18 PIPE vip == true|   OU lógico|
 | !        | !ativo                         | Negação|

<br>

**PIPE**

``` javascript
PIPE = ||
```

<br>
------------------------------------------------------------------------
<br>

# 4. Estruturas Condicionais

<br>

## If Ternario

![If Ternario](img/if_ternario.png)

<div style="page-break-after: always;"></div>

## If Ternario Multiplas Condicoes

![If Ternario MultiplasCondicoes](img/if_ternario_multiplas_condicoes.png)

<br>

## If Curto Circuito

![If Curto Circuito](img/if_curto_circuito.png)

| Comando | Sintaxe                 | O que faz?                   |
| ------- | ----------------------- | ---------------------------- |
| if      | if (idade >= 18) {}     | Executa se for verdadeiro    |
| else    | else {}                 | Executa se for falso         |
| else if | else if (idade > 60) {} | Condição adicional           |
| switch  | switch(opcao) {}        | Estrutura de múltiplos casos |

<br>

## if / else

<br>

``` javascript
if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}
```

<br>

---

<br>

## Switch

``` javascript
var produto = "Smartphone";

switch(produto)
{
    case "Smartphone":
    case "Celular":
    case "Telefone":
        console.log("Produto: Smartphone");
        break;
    case "TV":
        console.log("Produto: TV");
        break;
    default:
        console.log("Produto inválido");
        break;
}
```

<br>

---

<div style="page-break-after: always;"></div>

# 5. Estruturas de Repetição 

### **Laços de Repetição**

| Comando  | Sintaxe                         | O que faz?                 |
| -------- | ------------------------------- | -------------------------- |
| for      | ``` for (let i = 0; i < 10; i++) {} ``` | *Loop com contador*         |
| for ... in | ``` for (let i = 0; i < 10; i++) {} ``` | *Loop que permite percorrer todas as propriedades do objeto*         |
| for ... of | ``` for (let i = 0; i < 10; i++) {} ``` | *permite iterar coleções, onde podemos manipular os valores iterados no loop*         |
| while    | ``` while (condicao) {}   ```          | *Loop enquanto verdadeiro*   |
| do while | ``` do {} while (condicao)  ```        | *Executa pelo menos uma vez. OBS: sempre adicionar um contador para ele parar em algum momento* |
| forEach  | ``` array.forEach(item => {}) ```      | *Percorre array**            |
| break    | ``` break; ```      | *loop atual é interrompido e sai do bloco de loop*         |
| continue    | ``` continue;```       | *loop atual é interrompido e passa para a proxima interação  dentro do bloco do loop*      |

## Interrompendo o loop
![Break loop](img/break_loop.png)

## Usando o continue no Loop
![Usando o continue no Loop](img/continue_loop.png)

<br>

## Diferença Entre Break Continue
![Diferenca Entre Break Continue](img/diferenca_break_continue.png)

<div style="page-break-after: always;"></div>

<br><br><br>

## Do.... While
![Do While](img/do_while.png)

<br><br>

## Exemplo Do.... While 

``` javascript
let contador = 0;

do {

    console.log(contador);
    contador++;

} while ( contador < 5 );

```

<div style="page-break-after: always;"></div>

## Diferença Do ... While e While
![Diferença Do ... While e While](img/diferenca_do_while_e_while.png)

<br>

## For
![For Loop](img/for_loop.png)

<div style="page-break-after: always;"></div>

<br>

## Exemplo For

``` javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

<br><br>

## For...In
![For in Loop](img/for_in_loop.png)

<br><br>

## Exemplo For ... In

```javascript
let aluno = { nome: "Marcos", email: "marcos@email.com", idade: 25 };

for ( let dados in aluno ) {
    console.log(aluno[dados]);
}
```

<div style="page-break-after: always;"></div>

## For...of
![For of Loop](img/for_of_loop.png)

<br>

## Exemplo For ... of
```javascript
let produtos_array = [
    { id: 1, nome: "mouse", preco: 50 },
    { id: 2, nome: "teclado", preco: 90 },
    { id: 3, nome: "monitor", preco: 350 },
    { id: 4, nome: "nobreak", preco: 600 },
];

let percentual_desconto = 10;

for ( let produto of produtos_array ) {

    let nome = produto.nome;
    let preco = produto.preco;

    let valor_desconto = (preco * percentual_desconto) / 100;
    let novo_preco = preco - valor_desconto;

    console.log("Novo valor do produto " + nome + ": R$" + novo_preco + ",00");

}
```

<div style="page-break-after: always;"></div>

## While

``` javascript
while (contador < 5) {
  contador++;
}
```

<br><br>

## forEach

``` javascript
array.forEach(item => {
  console.log(item);
});
```

<br>
------------------------------------------------------------------------
<br>

# 6. Arrays

## Declarando o Array

![Declarando Um Array](img/declarando_array.png)

<div style="page-break-after: always;"></div>

### Acessando o Valor Especifico em um Array

![Acessando Valor EspecificoArray](img/acessando_valor_especifico_array.png)

<br>

## Contando os elementos de um Array

![Contando os elementos de um Array](img/contando_elemento_do_array.png)

<br>

### Métodos de Array

| Comando     | Sintaxe                         | O que faz?                  |
| ----------- | ------------------------------- | --------------------------- |
| .length     | array.length                    | Retorna tamanho             |
| .push()     | array.push("novo")              | Adiciona no final           |
| .pop()      | array.pop()                     | Remove último               |
| .shift()    | array.shift()                   | Remove primeiro             |
| .unshift()  | array.unshift("novo")           | Adiciona no início          |
| .map()      | array.map(item => item * 2)     | Cria novo array             |
| .filter()   | array.filter(item => item > 10) | Filtra valores              |
| .find()     | array.find(item => item === 10) | Retorna primeiro encontrado |
| .includes() | array.includes("JS")            | Verifica se existe          |

## Funções nativas de Array

| Método   | Sintaxe     | Descrição           | Exemplos |
| -------- | ------------------ | ----------------------------- |--------------------------|
| push     | `array.push(elemento1, elemento2, ...)`                     | Adiciona um ou mais elementos ao final do array e retorna o novo tamanho.        | -[PUSH](#push) |                 
| splice   | `array.splice(posicao_inicial, quantos_elementos_ira_remover)` / `array.splice(posicao_inicial, quantos_elementos_ira_remover, altera_o_valor)`      | Remove, substitui ou adiciona elementos em uma posição específica do array.      | -[SPLICE](#splice) |                
| pop      | `array.pop()`                                               | Remove o último elemento do array e o retorna.                                   | -[POP](#pop) |                
| shift    | `array.shift()`                                             | Remove o primeiro elemento do array e o retorna.                                 | -[SHIFT](#shift) |                
| forEach  | `array.forEach((item, index, array) => { ... })`            | Executa uma função para cada elemento do array. Não retorna novo array.          | -[FOREACH](#foreach-1) |               
| map      | `array.map((item, index, array) => { ... })`                | Cria e retorna um novo array com o resultado da função aplicada a cada elemento. | -[MAP](#map) |                
| filter   | `array.filter((item, index, array) => { ... })`             | Retorna um novo array com os elementos que atendem a uma condição.               | -[FILTER](#filter) |                
| reduce   | `array.reduce((acumulador, item) => { ... }, valorInicial)` | Reduz o array a um único valor com base em uma função acumuladora.               | -[REDUCE](#reduce) |                
| sort     | `array.sort((a, b) => { ... })`                             | Ordena os elementos do array. Sem função de comparação, ordena como string.      | -[SORT](#sort) |               
| find     | `array.find((item) => { ... })`                             | Retorna o primeiro elemento que satisfaz a condição.                             | -[FIND](#find) |                
| includes | `array.includes(valor)`                                     | Verifica se o array contém determinado valor. Retorna true ou false.             | -[INCLUDES](#includes) |
| some     | `array.some((item) => { ... })`                             | Retorna true se pelo menos um elemento atender à condição.                       | -   [Soma](#some) |

<br><br>

---

## Métodos de Array em JavaScript Exemplos

<br><br>

### PUSH
```javascript
const numerosPush = [1, 2, 3];

numerosPush.push(4);
numerosPush.push(5, 6);

console.log(numerosPush); 
// [1, 2, 3, 4, 5, 6]
```

<br><br>

### SPLICE
```javascript
const frutas = ["Maçã", "Banana", "Uva", "Laranja"];

frutas.splice(1, 1);
console.log(frutas); 
// ["Maçã", "Uva", "Laranja"]

frutas.splice(1, 0, "Morango");
console.log(frutas); 
// ["Maçã", "Morango", "Uva", "Laranja"]
```

<div style="page-break-after: always;"></div>

### POP
```javascript
const cores = ["Azul", "Verde", "Vermelho"];

const ultimaCor = cores.pop();

console.log(ultimaCor); 
// "Vermelho"

console.log(cores); 
// ["Azul", "Verde"]
```

<br><br>

### SHIFT
```javascript
const tarefas = ["Estudar", "Treinar", "Ler"];

const primeiraTarefa = tarefas.shift();

console.log(primeiraTarefa); 
// "Estudar"

console.log(tarefas); 
// ["Treinar", "Ler"]
```

<br><br>

### Metodo FOREACH 
```javascript
const nomes = ["Ana", "Carlos", "João"];

nomes.forEach((nome, index) => {
  console.log(index + " - " + nome);
});
```

<div style="page-break-after: always;"></div>

### MAP
```javascript
const numerosMap = [1, 2, 3, 4];

const dobrados = numerosMap.map((numero) => {
  return numero * 2;
});

console.log(dobrados); 
// [2, 4, 6, 8]
```

![Exemplo map](img/exemplo_map.png)

<br><br>

### FILTER
```javascript
const numerosFilter = [10, 15, 20, 25, 30];

const maioresQue20 = numerosFilter.filter((numero) => {
  return numero > 20;
});

console.log(maioresQue20); 
// [25, 30]
```

<div style="page-break-after: always;"></div>

### REDUCE
```javascript
const numerosReduce = [1, 2, 3, 4];

const soma = numerosReduce.reduce((acumulador, numero) => {
  return acumulador + numero;
}, 0);

console.log(soma); 
// 10
```

<br><br>

### SORT
```javascript
const numerosSort = [10, 5, 40, 25];

numerosSort.sort((a, b) => {
  return a - b;
});

console.log(numerosSort); 
// [5, 10, 25, 40]
```

<br><br>

### FIND
```javascript
const usuarios = [
  { nome: "Ana", idade: 18 },
  { nome: "Carlos", idade: 25 },
  { nome: "João", idade: 30 }
];

const usuarioEncontrado = usuarios.find((usuario) => {
  return usuario.idade > 20;
});

console.log(usuarioEncontrado);
// { nome: "Carlos", idade: 25 }
```

<div style="page-break-after: always;"></div>

<br><br><br>

### INCLUDES
```javascript
const linguagens = ["Java", "JavaScript", "Python"];

const existe = linguagens.includes("JavaScript");

console.log(existe); 
// true
```

<br><br><br>

### SOME
```javascript
const idades = [12, 15, 22, 17];

const temMaiorDeIdade = idades.some((idade) => {
  return idade >= 18;
});

console.log(temMaiorDeIdade); 
// true
```

<div style="page-break-after: always;"></div>

# 7. Objetos

## Exemplo Objeto Literal

![Exemplo Objeto Literal](img/exemplo_objeto_literal.png)

<br>

## Acessando Dados Do Objeto Literal

![Acessando Dados Do Objeto Literal](img/acessando_objeto_literal.png)

<div style="page-break-after: always;"></div>

## Propriedades Do Objeto Literal

![Propriedades Do Objeto Literal](img/propriedades_objeto_literal.png)

<br>

## Colecao De Objetos

![Colecao De Objetos](img/colecao_objetos.png)

<div style="page-break-after: always;"></div>

## Colecao Objetos Sintexe

![Colecao Objetos Sintaxe](img/colecao_objetos_sintexe.png)

<br><br>

---

<br><br>

# 8. Funções

<br><br><br>

## Função Tradicional

``` javascript
function media_aluno(a, b) {
  
  let medias = (a + b) / 2;

  return medias;
}

let media = media_aluno( 7, 5 );

console.log(media);

```

<div style="page-break-after: always;"></div>

<br><br><br><br>

## Função Sem Parametro

``` javascript
function retornar_versao () {
  return 1.1;
}

let versao = retornar_versao();

console.log(versao);
```

<br><br><br><br>

## Arrow Function

![Arrow Function](img/arrow_function.png)

<div style="page-break-after: always;"></div>

### Exemplo de Arrow Function
``` javascript
const retorna_media = (nota_1, nota_2) => {

    let media = (nota_1 + nota_2) / 2;
    return media;

}

let media_aluno = retorna_media(9, 8);
console.log("A média do aluno é: " + media_aluno);

//-----------------------------ou-----------------------------

const retorna_media = (nota_1, nota_2) => (nota_1 + nota_2) / 2;

let media_aluno = retorna_media(9, 8);
console.log("A média do aluno é: " + media_aluno);
```

<br>

## 📚 **Funções Nativas do JavaScript**

| Comando       | Sintaxe                             | O que faz?                                 |
| ------------- | ----------------------------------- | ------------------------------------------ |
| parseInt      | `let n = parseInt("10")`            | Converte string para número inteiro        |
| parseFloat    | `let n = parseFloat("10.5")`        | Converte string para número decimal        |
| isNaN         | `isNaN(valor)`                      | Verifica se o valor NÃO é um número        |
| isFinite      | `isFinite(valor)`                   | Verifica se é um número finito             |
| Number        | `let n = Number("10")`              | Converte valor para número                 |
| String        | `let s = String(123)`               | Converte valor para string                 |
| Boolean       | `let b = Boolean(1)`                | Converte valor para boolean                |
| eval          | `eval("2 + 2")`                     | Executa código JavaScript em formato texto |
| encodeURI     | `encodeURI("https://site.com/a b")` | Codifica URL inteira                       |
| decodeURI     | `decodeURI(url)`                    | Decodifica URL inteira                     |
| setTimeout    | `setTimeout(funcao, 2000)`          | Executa função após tempo determinado      |
| setInterval   | `setInterval(funcao, 1000)`         | Executa função repetidamente               |
| clearTimeout  | `clearTimeout(id)`                  | Cancela um setTimeout                      |
| clearInterval | `clearInterval(id)`                 | Cancela um setInterval                     |

------------------------------------------------------------------------
<br>

# 9. Manipulação de String

<br>

## **Diferença entre Aspas Duplas, Aspas Simples e Crase**

### **1. Aspas Duplas " "**
```javascript
let nome = "Felipe";
```

  - Criam uma string normal
  - Não permitem interpolação
  -  Não permitem múltiplas linhas sem \n
  - Precisam de escape para " dentro da string

---

<br>

### **2. Aspas Simples ' '**
```javascript
let nome = 'Felipe';
```

  - Também criam string normal
  - Mesmo comportamento das aspas duplas
  - Não permitem interpolação
  - Precisam de escape para ' dentro da string
  - 📌 Diferença entre " " e ' ' é apenas padrão de código.

---

<br>

### **3. Template String  `` ` ` ``**
```javascript
let nome = "Felipe";
let frase = `Olá, ${nome}`;
```
  - Permite concatenar com ${}, não usa o + para concatenar
  - Permite expressões
  - Permite múltiplas linhas
  - Não precisa de \n para quebrar linha

---

<div style="page-break-after: always;"></div>

## **Comandos de Manipulação:** 
| Comando        | Sintaxe                           | O que faz?              |
| -------------- | --------------------------------- | ----------------------- |
| .length        | texto.length                      | Tamanho da string       |
| .toUpperCase() | texto.toUpperCase()               | Converte para maiúsculo |
| .toLowerCase() | texto.toLowerCase()               | Converte para minúsculo |
| .trim()        | texto.trim()                      | Remove espaços          |
| .includes()    | texto.includes("JS")              | Verifica se contém      |
| .replace()     | texto.replace("JS", "JavaScript") | Substitui texto         |
| .padStart()    | texto.padStart()          |  Adiciona na String algo no começo dela     |
| .padEnd()      | texto.padEnd()         |  Adiciona na String algo no final dela       |
| .substring()   | texto.substring(posicao_inicial, posicao_final)            |       |
| .indexOf()     | texto.indexOf()              |  Procura algo dentro da string e retorna a posiçao    |
| .split()       | texto.split()  |  Metodo que quebra a string em diversas partes     |

<br><br>

## Split
![Split Sintaxe](img/split_sintaxe.png)

<div style="page-break-after: always;"></div>

## Exemplo
![Exemplo split](img/split.png)

<br>

---

## Metodo indexOf
![IndexOf Sintaxe](img/indexof_sintaxe.png)

## Exemplo
![Exemplo IndexOf](img/indexof_exemplo.png)

---

## Metodo Substring
![Substring metodo Sintaxe](img/substring_metodo_sintaxe.png)

<br><br><br>

## Exemplo
![Substring Metodo](img/substring_metodo.png)

<div style="page-break-after: always;"></div>

## Acessando Caracteres Da String
![Acessando Caracteres Da String](img/acessando_caracteres_string.png)

<br><br>

## PadStar
![Sintaxe PadStar](img/padstar_string_nativo_sintaxe.png)

<div style="page-break-after: always;"></div>

## Exemplo
![Exemplo de PadStart](img/padstar_string_nativo.png)

<br>

---

<br><br>

## PadEnd
![Sintaxe PadEnd](img/padEnd_string_nativo_sintaxe.png)

<div style="page-break-after: always;"></div>

## Exemplo
![Exemplo de PadEnd](img/padEnd_string_nativo.png)

<br>

---

<br><br>

## Replace
![Sintaxe Replace](img/replace_sintaxe.png)

<div style="page-break-after: always;"></div>

## Exemplo
![Exemplo de Replace](img/replace_exemplo.png)

<br>
------------------------------------------------------------------------
<br>

# **10. Objeto Math**

| Comando       | Sintaxe                | O que faz?                                                   |
| ------------- | ---------------------- | ------------------------------------------------------------ |
| Math.random() | `Math.random()`        | Gera um número aleatório entre 0 (inclusivo) e 1 (exclusivo) |
| Math.floor()  | `Math.floor(4.7)`      | Arredonda para baixo (resultado: 4)                          |
| Math.ceil()   | `Math.ceil(4.2)`       | Arredonda para cima (resultado: 5)                           |
| Math.round()  | `Math.round(4.5)`      | Arredonda para o inteiro mais próximo                        |
| Math.max()    | `Math.max(10, 20, 30)` | Retorna o maior valor                                        |
| Math.min()    | `Math.min(10, 20, 30)` | Retorna o menor valor                                        |
| Math.pow()    | `Math.pow(2, 3)`       | Retorna potência (2³ = 8)                                    |
| Math.sqrt()   | `Math.sqrt(16)`        | Retorna a raiz quadrada (4)                                  |
| Math.abs()    | `Math.abs(-10)`        | Retorna o valor absoluto (10)                                |
| Math.trunc()  | `Math.trunc(4.9)`      | Remove a parte decimal sem arredondar (4)                    |
| Math.PI       | `Math.PI`              | Retorna o valor de PI (3.141592...)                          |

------------------------------------------------------------------------

<div style="page-break-after: always;"></div>

# 11. Datas

<br>

## **Getters De Conversão de Data**

| Método           | Sintaxe                  | Descrição                                    |
| ---------------- | ------------------------ | -------------------------------------------- |
| new Date         | `let data = new Date()`  | Cria um objeto com a data e hora atual       |
| .getFullYear     | `data.getFullYear()`     | Retorna o ano com 4 dígitos                  |
| .getMonth        | `data.getMonth()`        | Retorna o mês (0 a 11)                       |
| .getDate         | `data.getDate()`         | Retorna o dia do mês (1 a 31)                |
| .getHours        | `data.getHours()`        | Retorna a hora (0 a 23)                      |
| .getMinutes      | `data.getMinutes()`      | Retorna os minutos (0 a 59)                  |
| .getSeconds      | `data.getSeconds()`      | Retorna os segundos (0 a 59)                 |
| .getMilliseconds | `data.getMilliseconds()` | Retorna os milissegundos (0 a 999)           |
| .getDay          | `data.getDay()`          | Retorna o dia da semana (0 a 6, domingo = 0) |
| .toDateString    | `.toDateString()`        | Retorna apenas a Data em string              |
| .toTimeString    | `.toTimeString()`        | Retorna apenas a hora em string              |
| .toString        | `.toString()`            | Retorna apenas a Data/hora em string         |
| .toISOString()   | `.toISOString()`         | Retorna uma string com o formato universal (ISO 8601) |
| .toLocalString   | `.toLocalString()`       | Retorna uma string com apenas data e hora    |
| .toLocaleDateString   | `.toLocaleDateString()`  | Retorna uma string com apenas com data  |
| .toLocaleTimeString   | `.toLocalString()`       | Retorna uma string com hora apenas  |

<br><br>

### **new Date / getDay**

![Datas](img/datas.png)

<div style="page-break-after: always;"></div>

#### Exemplo de datas com parametros

```javascript
// Sem parâmetro: Data atual
const hoje= new Date();

// Com parâmetro: String com a data
const exemplo1 = new Date(  "2020-02-28"  );
const exemplo2 = new Date(  "2020-02-27 10:35:00"  );
```

---

<br><br>

### **Personalizando Data / Hora**

<br><br>

#### toLocaleDateString
![tolocaledatestring](img/tolocaledatestring.png)

<div style="page-break-after: always;"></div>

#### toLocalString
![toLocalString](img/tolocalestring.png)

<br><br>

#### toLocaleTimeString
![toLocaleTimeString](img/tolocaletimestring.png)

<div style="page-break-after: always;"></div>

<br>

### **Propriedades**
![Propriedades](img/propriedades_localestring_localedatestring.png)

<br><br>

![toLocalString](img/propriedades_localestring_localedatestring_2.png)

<br>

![toLocalString](img/propriedades_localestring_localedatestring_3.png)

<br>

![toLocalString](img/propriedades_localestring_localedatestring_4.png)

---

<br>

## Setters

| Método           | Sintaxe                     | Descrição                         |
| ---------------- | --------------------------- | --------------------------------- |
| .setFullYear     | `data.setFullYear(2026)`    | Define o ano da data              |
| .setMonth        | `data.setMonth(0)`          | Define o mês (0 a 11)             |
| .setDate         | `data.setDate(15)`          | Define o dia do mês               |
| .setHours        | `data.setHours(14)`         | Define a hora (0 a 23)            |
| .setMinutes      | `data.setMinutes(30)`       | Define os minutos (0 a 59)        |
| .setSeconds      | `data.setSeconds(45)`       | Define os segundos (0 a 59)       |
| .setMilliseconds | `data.setMilliseconds(500)` | Define os milissegundos (0 a 999) |

<div style="page-break-after: always;"></div>

## Setters UTC 

UTC não considera o fuso horário local da máquina. Se você mistura setHours() com setUTCHours() no mesmo projeto, você está basicamente pedindo para sofrer.

| Método              | Sintaxe                            | Descrição                                       |
| ------------------- | ---------------------------------- | ----------------------------------------------- |
| .setUTCFullYear     | `dataAtual.setUTCFullYear(1998)`   | Define o ano usando o padrão UTC                |
| .setUTCMonth        | `dataAtual.setUTCMonth(5)`         | Define o mês (0 a 11) no padrão UTC             |
| .setUTCDate         | `dataAtual.setUTCDate(20)`         | Define o dia do mês no padrão UTC               |
| .setUTCHours        | `dataAtual.setUTCHours(11)`        | Define a hora (0 a 23) no padrão UTC            |
| .setUTCMinutes      | `dataAtual.setUTCMinutes(0)`       | Define os minutos (0 a 59) no padrão UTC        |
| .setUTCSeconds      | `dataAtual.setUTCSeconds(59)`      | Define os segundos (0 a 59) no padrão UTC       |
| .setUTCMilliseconds | `dataAtual.setUTCMilliseconds(15)` | Define os milissegundos (0 a 999) no padrão UTC |



------------------------------------------------------------------------

<br><br>

# 12. DOM

## Seleção de Elementos

| Método           | Exemplo                           | Descrição          |
| ---------------- | --------------------------------- | ------------------ |
| getElementById   | document.getElementById("id")     | Seleciona por ID   |
| querySelector    | document.querySelector(".classe") | Primeiro elemento  |
| querySelectorAll | document.querySelectorAll("p")    | Lista de elementos |

<br><br>

## Eventos

```javascript
botao.addEventListener("click", function() {
  alert("Clicado!");
});
```

<div style="page-break-after: always;"></div>

## Promises

```javascript
const promessa = new Promise((resolve, reject) => {
  resolve("Sucesso");
});
```

------------------------------------------------------------------------

<br><br>

# 13. Promises e Async/Await

```javascript
async function buscarDados() {
  const resposta = await fetch("https://api.com");
  const dados = await resposta.json();
  console.log(dados);
}
```

<br>

---

<br><br><br>

# 14. Readline-Sync

<br>

### Exemplo Basico

```javascript
const readline = require("readline-sync");

let nome = readline.question("Digite seu nome: ");
console.log("Olá, " + nome);
```

<div style="page-break-after: always;"></div>

## Readline

| Comando             | Sintaxe                                               | O que faz?                            |
| ------------------- | ----------------------------------------------------- | ------------------------------------- |
| require             | `const readline = require("readline-sync")`           | Importa o módulo para usar no Node.js |
| question            | `let nome = readline.question("Nome: ")`              | Lê texto digitado pelo usuário        |
| questionInt         | `let idade = readline.questionInt("Idade: ")`         | Lê número inteiro                     |
| questionFloat       | `let altura = readline.questionFloat("Altura: ")`     | Lê número decimal                     |
| questionEMail       | `let email = readline.questionEMail("Email: ")`       | Valida e lê um e-mail                 |
| questionNewPassword | `let senha = readline.questionNewPassword("Senha: ")` | Lê senha ocultando caracteres         |
| keyIn               | `readline.keyIn("Continuar?")`                        | Aguarda pressionar uma tecla          |
| keyInYN             | `let resp = readline.keyInYN("Deseja continuar?")`    | Retorna true ou false para Sim/Não    |
| prompt              | `readline.prompt()`                                   | Mostra o prompt padrão do terminal    |

---

<br>

### **Utilizando a Readline Sync**
![Readline Sync](img/readline-sync.png)

### **Import Plugin**
![Import Plugin](img/import_plugin.png)

<br>

---

<br>

# 15. Tratamento de Erros

``` javascript
try {
  codigo();
} catch (erro) {
  console.log(erro);
} finally {
  console.log("Finalizado");
}
```

<br>

---

<br>

# 16. JSON

``` javascript
JSON.stringify(objeto);
JSON.parse(stringJSON);
```
<div style="page-break-after: always;"></div>

# 17. Modulos Import / Export 

<br>

O arquivo **package.json** deve ser criado na raiz do seu projeto. O Código "Type": "module" deve ser inserido nele para podermos usar import e export na nossa aplicação com o node.js

<br><br>

![Package Json Config](img/package_json.png)

<br><br>

```javascript
{
 "type": "module"
}
```

![Package Json](img/package_json_config.png)

![Modulos Import e Export](img/modulos_import_export.png)

<br>

```javascript
import colecao_signos from './dados/dados.js';
```

![Modulos Import e Export](img/import_export.png)

![Modulos Import e Export](img/import_export_2.png)

<br>

```javascript
export default colecao_signos;
```

![Exportando mais de uma função](img/export_mais_de_uma_funcao.png)

<br>

```javascript
export { recurso_1, recurso_2 }
```

<br>

![Importando mais de uma função](img/import_mais_de_uma_funcao.png)

```javascript
import { recurso_1, recurso_2 } from modulo
```

<div style="page-break-after: always;"></div>

## **Require**

**Package.json** não é necessario quando usamos o require na aplicação.
Require é utilizado mais em aplicações **Legado**, o import e export é o comando mais atual.

![Require](img/require.png)

<br>

### Export com require

```javascript
module.exports = {
    colecao_signos
}
```
<br><br>

### Import com Require

```javascript
const dados = require('./data/dados.js');
```

<div style="page-break-after: always;"></div>

<br><br>

# 18. Arquitetura da Aplicação

<br>

![Arquitetura Estrutura](img/arquitetura_estrutura.png)

Cada arquivo da aplicação terá uma função conforme vemos a seguir:

-   dados.js: **Contém os dados dos signos**.
-   funcoes.js: **Contém as funções da aplicação**.
-   main.js: **Arquivo principal do projeto**.
-   package.json: **Arquivo de configurações do projeto**.



<br>

---

<br><br><br>

# 19. Aplicação em Camadas

<br>

Aplicação em camada no JavaScript é basicamente parar de jogar tudo no mesmo arquivo como se fosse feira livre de sábado.

É dividir o sistema em **responsabilidades bem separadas**, cada parte cuidando do que realmente importa pra ela. Organização. Clareza. Facilidade na Manutenção.

![Exemplo de Aplicação em Camadas](img/aplicacao_em_camadas.png)

<br>

![Exemplo de Aplicação em Camadas](img/aplicacao_em_camadas_2.png)

<br>

---

<br>


# 20. Boas Práticas

-   Usar const por padrão\
-   Evitar var\
-   Utilizar === ao invés de ==\
-   Nomear variáveis de forma clara\
-   Separar responsabilidades\
-   Manter código legível

