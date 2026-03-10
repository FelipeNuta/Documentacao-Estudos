# 📘 Documentação HTML 

------------------------------------------------------------------------

# 🧱 Estrutura Base Obrigatória

Todo documento HTML válido **DEVE** seguir esta estrutura mínima:

``` html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Título da Página</title>

    <meta name="description" content="Descrição objetiva do conteúdo da página">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="index, follow">
</head>
<body>

</body>
</html>
```
# Hierarquia HTML

```text

html
 └── head
 └── body
       ├── header
       │     └── nav
       ├── main
       │     ├── section
       │     │     └── article
       ├── aside
       └── footer


```
------------------------------------------------------------------------

<br><br><br><br>

## OBS: Comentarios no HTML
![Comentarios HTML](img/Comentarios_HTML.png)

<br><br>

## Tag Span
![Tag <Span>](img/SPAN.png)

<br><br>

---

<br>

## TAG: Tag iframe
![Tag <iframe>](img/IFRAME.png)

---

<br>

## TAG: Atributo da TAG iframe ( Bordas )
![Tag <Iframe Borda>](img/Iframe_Borda.png)

---

<br><br><br><br><br>

Ponto de partida **(start)** <br>
Podemos definir um ponto de partida para a classificação dos itens, dessa forma a numeração começará a partir de um número especificado no atributo start.

## TAG: Start 
![Tag <Start lista>](img/Start_lista.png)

<br>

---

Através do atributo reversed informamos que o comportamento da nossa lista será de maneira **reversa**.

## TAG: reversed  
![Tag reversed](img/reversed.png)

---

<br><br><br>

## seletor de classe  
![seletor de classe](img/seletor_de_classe.png)


------------------------------------------------------------------------

<br><br><br><br><br><br>

# 📊 Tabela de Tags HTML


## ⭐ Tags Mais Utilizadas

  |Tag       |Sintaxe                    | Para que serve         |
  |--------- |---------------------------| -----------------------|
  |html      |`<html></html>`            | Elemento raiz          |
  |head      |`<head></head>`            | Metadados              |
  |body      |`<body></body>`            | Conteúdo visível       |
  |title     |`<title></title>`          | Título da aba          |
  |meta      |`<meta>`                   | Configurações e SEO    |
  |link      |`<link rel="stylesheet">`  | Importa CSS            |
  |script    |`<script></script>`        | Importa JavaScript     |
  |header    |`<header></header>`        | Cabeçalho              |
  |nav       |`<nav></nav>`              | Navegação              |
  |main      |`<main></main>`            | Conteúdo principal     |
  |section   |`<section></section>`      | Agrupamento temático   |
  |article   |`<article></article>`      | Conteúdo independente  |
  |footer    |`<footer></footer>`        | Rodapé                 |
  |h1 a h6   |`<h1>Título</h1>`           |Hierarquia de títulos  |
  |p         |`<p></p>`                  | Parágrafo              |
  |a         |`<a href=""></a>`          | Links                  |
  |img       |`<img src="" alt="">`      | Imagens                |
  |ul        |`<ul></ul>`                | Lista não ordenada     |
  |ol        |`<ol></ol>`                | Lista ordenada         |
  |li        |`<li></li>`                | Item de lista          |
  |div       |`<div></div>`              | Container genérico     |
  |span      |`<span></span>`            | Container inline       |

------------------------------------------------------------------------

## 🧾 Texto e Conteúdo

  |Tag          |Sintaxe                       |Função                         |
  |------------ |----------------------------- |-------------------------------|
  |strong       |`<strong></strong>`           |Importância semântica          |
  |em           |`<em></em>`                   |Ênfase                         |
  |mark         |`<mark></mark>`               |Destaque                       |
  |small        |`<small></small>`             |Texto secundário               |
  |br           |`<br>`                        |Quebra de linha                |
  |hr           |`<hr>`                        |Separador horizontal           |
  |blockquote   |`<blockquote></blockquote>`   |Citação                        |
  |code         |`<code></code>`               |Código inline                  |
  |pre          |`<pre></pre>`                 |Código preservando formatação  |

------------------------------------------------------------------------

## 🖼 Mídia

  |Tag       |Sintaxe                 |Função             |
  |--------- |----------------------- |-------------------|
  |img       |`<img src="" alt="">`   |Imagem             |
  |picture   |`<picture></picture>`   |Imagem responsiva  |
  |source    |`<source>`              |Fonte de mídia     |
  |video     |`<video></video>`       |Vídeo              |
  |audio     |`<audio></audio>`       |Áudio              |
  |iframe    |`<iframe></iframe>`     |Conteúdo externo   |


------------------------------------------------------------------------

## 📋 Listas

  |Tag   |Sintaxe   |Função              |
  |----- |--------- |--------------------|
  |ul    |`<ul>`    |Lista simples       |
  |ol    |`<ol>`    |Lista numerada ou seja lista Ordenada      |
  |li    |`<li>`    |Item                |
  |dl    |`<dl>`    |abertura e fechamento de uma lista |
  |dt    |`<dt>`    |abertura e fechamento de um termo  |
  |dd    |`<dd>`    |abertura e fechamento de uma descrição  |

------------------------------------------------------------------------

## 🧮 Tabelas

  |Tag     |Sintaxe     |Função            |
  |------- |----------- |------------------|
  |table   |`<table>`   |Estrutura tabela  |
  |thead   |`<thead>`   |Cabeçalho         |
  |tbody   |`<tbody>`   |Corpo             |
  |tfoot   |`<tfoot>`   |Rodapé            |
  |tr      |`<tr>`      |Linha             |
  |th      |`<th>`      |Cabeçalho coluna  |
  |td      |`<td>`      |Célula            |

------------------------------------------------------------------------

## 📝 Formulários

  |Tag        |Sintaxe                   |Função                   |
  |---------- |------------------------- |-------------------------|
  |form       |`<form></form>`           |Container do formulário  |
  |label      |`<label></label>`         |Rótulo acessível         |
  |input      |`<input>`                 |Campo entrada            |
  |textarea   |`<textarea></textarea>`   |Campo texto longo        |
  |select     |`<select></select>`       |Lista suspensa           |
  |option     |`<option></option>`       |Opção                    |
  |button     |`<button></button>`       |Botão                    |
  |fieldset   |`<fieldset></fieldset>`   |Agrupamento              |
  |legend     |`<legend></legend>`       |Título grupo             |

------------------------------------------------------------------------

