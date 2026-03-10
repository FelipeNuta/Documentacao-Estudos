# 📘 CSS — Documentação  

Esta documentação descreve CSS do ponto de vista de **qualidade, testabilidade, acessibilidade**.

---

# Estrutura Base de um CSS

```css
/* =====================================================
   1. RESET / NORMALIZAÇÃO
   Remove inconsistências entre navegadores
===================================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* =====================================================
   2. VARIÁVEIS (Design Tokens)
   Facilita manutenção e padronização visual
===================================================== */

:root {
    --cor-primaria: #2c3e50;
    --cor-secundaria: #3498db;
    --cor-texto: #333;
    --fonte-padrao: Arial, sans-serif;
    --espacamento-padrao: 16px;
}

/* =====================================================
   3. ESTILOS GLOBAIS
   Define comportamento padrão da aplicação
===================================================== */

body {
    font-family: var(--fonte-padrao);
    color: var(--cor-texto);
    line-height: 1.5;
    background-color: #f4f4f4;
}

img {
    max-width: 100%;
    display: block;
}

/* =====================================================
   4. TIPOGRAFIA
===================================================== */

h1, h2, h3 {
    margin-bottom: 12px;
}

p {
    margin-bottom: 10px;
}

/* =====================================================
   5. LAYOUT (Grid, Flex, Containers)
===================================================== */

.container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
}

.flex {
    display: flex;
}

/* =====================================================
   6. COMPONENTES
   Botões, cards, navbar, etc
===================================================== */

.botao {
    padding: 10px 20px;
    background-color: var(--cor-secundaria);
    color: white;
    border: none;
    cursor: pointer;
}

/* =====================================================
   7. UTILITÁRIOS
   Classes reutilizáveis e rápidas
===================================================== */

.text-center {
    text-align: center;
}

.hidden {
    display: none;
}

/* =====================================================
   8. ESTADOS
   Hover, focus, active, disabled
===================================================== */

.botao:hover {
    opacity: 0.8;
}

/* =====================================================
   9. RESPONSIVIDADE
   Media Queries sempre no final
===================================================== */

@media (max-width: 768px) {
    .container {
        width: 95%;
    }
}

```

<br><br><br><br><br><br>

--- 

## OBS: Link Entre HTML e CSS
![Link HTML e CSS](img/Link_HTML_e_CSS.png)

--- 

<br><br><br><br><br><br>

## OBS: Tag no HTML para escrever CSS
![TAG HTML CSS](img/TAG_HTML_CSS.png)

---

<br><br><br><br><br><br>

## OBS: Cores RGB
![Cores RGB](img/Cores_RGB.png)

---

<br><br><br><br><br><br>

## OBS: Cores em Hexadecimal
![Cores Hexadecimal](img/Cores_Hexadecimal.png)

---

<br>

# **Propriedade Margin**

Agora veremos propriedades mais específicas que também aplicam margem em elementos. No flow a seguir vamos conhecer as propriedades **margin-top, margin-bottom, margin-right e margin-left.** <br>
Tambem veremos formas mais resumidas de utilizar a propriedade margin. É importante conhecer essas formas porque são bastante usadas na estilização de páginas web:


## Propriedade Margin
![Margin](img/Margin.png)

<br>

---

## Propriedade: Bordas
![Bordas](img/Bordas.png)

---

<br>


Agora veremos como definir bordas utilizando uma propriedade que aplica as características de borda uma vez só.

## Propriedade Border 
![declarando_o_Border](img/declarando_o_Border.png)

<br>
<br>

---

<br>
<br>

## Propriedade: border-radius
![Arredondando bordas](img/Arredondando_bordas.png)

<br>
<br>
<br>

---

##          **Propriedade: Padding**
![Espacamento_interno_padding](img/Espacamento_interno_padding.png)

<br>
<br>
<br>

## Propriedade Padding / top/ bottom/ left/ right
![Espacamento_interno](img/Espacamento_interno.png)

---

## Seletor Class  
![classe CSS](img/classe_CSS.png)

---

## Elemendo dentro de outro 
![Elemendo dentro de outro](img/elemendo_dentro_de_outro.png)

---

## Propriedade: 
![](img/.png)

--------

# 🚨 Boas Práticas CSS

✔ Usar variáveis CSS <br>
✔ Criar componentes reutilizáveis <br>
✔ Separar responsabilidade visual <br>
✔ Padronizar nomenclatura (BEM ou similar) <br>
✔ Manter ordem lógica no arquivo <br>

----

## Organização do CSS

1. Reset / Normalize
2. Variáveis (Design Tokens)
3. Estilos Globais
4. Tipografia
5. Layout
6. Componentes
7. Utilitários
8. Estados
9. Responsividade


--------

# 📘 CSS — Propriedades Essenciais

Documentação técnica organizada no padrão que um **QA Senior Engineer** espera: clara, verificável e sem enfeite inútil.

## Tabela de Propriedades CSS

| Elemento / Propriedade | Sintaxe | Para que serve |
|------------------------|---------|----------------|
| color | `color: red;` | Define a cor do texto |
| font-size | `font-size: 16px;` | Define o tamanho da fonte |
| font-family | `font-family: Arial, sans-serif;` | Define o tipo da fonte |
| font-weight | `font-weight: bold;` | Deixa em negrito  |
| font-style | `font-style: italic;` | Define o estilo da fonte |
| text-align | `text-align: center;` | Alinha o texto no centro |
| text-decoration | `text-decoration: underline;` | Sublinha o texto |
| line-height | `line-height: 1.5;` | Controla o espaçamento entre linhas |
| margin | `margin: 10px;` | Aplica margem em todos os lados do elemento |
| margin-top| `margin-top: 10px;` | Margem superior do elemento |
| margin-bottom | `margin-bottom: 10px;` | Margem inferior do elemento |
| margin-left | `margin-left: 10px;` | Margem da esquerda do elemento |
| margin-right | `margin-right: 10px;` | Margem da direita do elemento |
| padding | `padding: 10px;` | Espaçamento interno do elemento |
| padding-top | `padding-top: 10px;` | Espaçamento interno na parte superior do elemento |
| padding-left | `padding-left: 10px;` | Espaçamento interno na parte esquerda do elemento |
| padding-right | `padding-right: 10px;` | Espaçamento interno na parte direita do elemento |
| padding-bottom | `padding-bottom: 10px;` | Espaçamento interno na parte inferior do elemento |
| width | `width: 200px;` | Define a largura |
| height | `height: 100px;` | Define a altura |
| border | `border: 1px solid black;` | Define borda |
| border-width | `border-width: 5px;` | Define a largura da borda |
| border-style | `border: solid;` | Define o estilo da borda / Obrigatorio para aparecer a borda |
| border-color | `border-color: red;` | Define a cor da borda |
| border-radius | `border-radius: 8px;` | Arredonda cantos |
| box-sizing | `box-sizing: border-box;` | Inclui padding e borda no cálculo do tamanho |
| display | `display: block;` | Define o tipo de renderização |
| position | `position: relative;` | Controla o posicionamento |
| top / left | `top: 10px; left: 5px;` | Desloca o elemento |
| z-index | `z-index: 10;` | Controla a ordem de sobreposição |
| background-color | `background-color: #fff;` | Define a cor de fundo |
| background-image | `background-image: url(img.png);` | Define imagem de fundo |
| background-size | `background-size: cover;` | Ajusta o tamanho do fundo |
| opacity | `opacity: 0.5;` | Define transparência |
| visibility | `visibility: hidden;` | Oculta o elemento sem remover do layout |
| overflow | `overflow: auto;` | Controla conteúdo excedente |
| cursor | `cursor: pointer;` | Define o cursor do mouse |
| transition | `transition: all 0.3s ease;` | Aplica animação suave |
| box-shadow | `box-shadow: 2px 2px 5px #000;` | Aplica sombra |
| float | `float: left;` | Flutuação do elemento |
| clear | `clear: both;` | Controla flutuação |
| display: flex | `display: flex;` | Ativa layout flex |
| justify-content | `justify-content: center;` | Alinhamento horizontal (flex) |
| align-items | `align-items: center;` | Alinhamento vertical (flex) |

---

