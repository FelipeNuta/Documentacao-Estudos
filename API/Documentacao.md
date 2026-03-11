
# 📘 Documentação JavaScript

<br>
------------------------------------------------------------------------

# 📑 Índice
- [Introdução API RestFul](#api-restful-padrão)
- [URL Para API RestFul](#api-restful-disponibilizando-url-endpoint)  
- [EndPoint](#2-tipos-de-sintaxe-api)
    - [EndPoint Função](#sintaxe-api-endpoint-função)
        - [Parametro Sintaxe](#como-passar-um-parametro-na-api)
        - [Mais De Um Parametros](#como-passar-mais-de-um-parametro)
    - [EndPoint Manipulação De Dados](#tipos-de-manipulação-de-dados)
        - [Sintaxe EndPoint Manipulação De Dados](#sintaxe-api-endpoint-manipulação-de-dados)
- [HTTP Methods](#verbos-http-http-methods)
    - [GET](#get)
    - [POST](#post)
    - [PUT](#put)
    - [PATCH](#patch)
    - [DELETE](#delete)
- [Json](#sintaxe-json)
- [Códigos De Status](#códigos-de-status)
    - [Retorno 100 a 199](#retorno-100-a-199)
    - [Retorno 200 a 299](#retorno-200-a-299)
    - [Retorno 300 a 399](#retorno-300-a-399)
    - [Retorno 400 a 499](#retorno-400-a-499)
    - [Retorno 500 a 599](#retorno-500-a-599)
- [Criando Uma API Usando Node.js](#criando-uma-api-usando-nodejs)
  - [1. NPM init -y](#1-npm-init--y)
  - [2. NPM install express](#2-npm-install-express---save)
- [Diretriz](#diretriz)
  - [Protocolo HTTP](#protocolo-http)
  - [Verbo HTTP GET](#verbo-http-get)
  - [Entendendo o "res"](#entendendo-o-res)
  - [Propriedade Query](#propriedade-query)
  - [Estrutura Da Propriedade Query](#estrutura-da-propriedade-query)
  - [Testando os Parametros Via Postman](#testando-os-parametros-via-postman)
  - [Response Mais De Uma Chave](#response-mais-de-uma-chave)
  - [Retornando Um Erro no Res (Tratamento De Erro)](#retornando-um-erro-no-res-tratamento-de-erro)

<div style="page-break-after: always;"></div>


# API RestFul Padrão
![API RestFul Padrão](img/apirestful.png)

# API RestFul Disponibilizando URL (EndPoint)
![API RestFul Disponibilizando URL](img/url_api.png)

---

# 2 Tipos De Sintaxe API
![Tipos De Sintaxe API](img/tipos_sintaxe_api.png)

# Sintaxe API EndPoint Função
![Sintaxe API](img/tipos_sintaxe_api2.png)

# Como Passar Um Parametro Na API
![Parametro API](img/parametro_api.png)

# Como Passar Mais De Um Parametro
![Mais De Um Parametro](img/mais_de_um_parametro.png)

## Exemplo
![Mais De Um Parametro](img/mais_de_um_parametro2.png)

---

# Tipos De Manipulação de Dados
![Tipos De Manipulação de Dados](img/tipos_manipulacao_dados.png)

# Sintaxe API EndPoint Manipulação de Dados
![Manipulação de Dados](img/Sintaxe.png)


---

#   Verbos HTTP (HTTP Methods)
![Verbos HTTP](img/verbo_http.png)

# GET
![GET](img/get.png)

# POST
![POST](img/post.png)

# PUT
![PUT](img/put.png)

**PUT** serve para substituir completamente um recurso.<br>
Se você não enviar um campo, ele pode ser apagado ou sobrescrito, dependendo da implementação.

**Exemplo**
```json
//Recurso atual no servidor:
{
  "id": 1,
  "nome": "Felipe",
  "email": "felipe@email.com",
  "idade": 30
}

//Requisição PUT:
PUT /usuarios/1

//Body:
{
  "nome": "Felipe Souza",
  "email": "felipe@email.com",
  "idade": 31
}

//Resultado no servidor:
{
  "id": 1,
  "nome": "Felipe Souza",
  "email": "felipe@email.com",
  "idade": 31
}
```

# PATCH
![PATCH](img/patch.png)

**PATCH** serve para alterar apenas alguns campos.<br>
Ele não substitui o objeto inteiro, só atualiza o que foi enviado.

**Exemplo**
```json
//Recurso atual no servidor:
{
  "id": 1,
  "nome": "Felipe",
  "email": "felipe@email.com",
  "idade": 30
}

//Requisição PATCH:
PATCH /usuarios/1

//Body:
{
  "idade": 31
}

//Resultado no servidor:
{
  "id": 1,
  "nome": "Felipe",
  "email": "felipe@email.com",
  "idade": 31
}
```

# DELETE
![DELETE](img/delete.png)

---

# Sintaxe Json
![Sintaxe Json](img/sintaxe_json2.png)

---

# Códigos De Status
![Codigos Status](img/codigo_status.png)

# Retorno 100 a 199
![Retorno 100 a 199](img/resposta100.png)

# Retorno 200 a 299
![Retorno 200 a 299](img/resposta200.png)

# Retorno 300 a 399
![Retorno 300 a 399](img/resposta300.png)

# Retorno 400 a 499
![Retorno 400 a 499](img/resposta400.png)

# Retorno 500 a 599
![Retorno 500 a 599](img/resposta500.png)

---

# Criando Uma API Usando Node.js

## 1. npm init -y
Esse comando inicializa um projeto Node.js automaticamente.<br>
Normalmente, quando você roda apenas:<br>

**1️⃣ npm init -y**<br>
Cria automaticamente o package.json, iniciando o projeto Node.<br>

```bash
npm init
```

## O NPM começa a fazer um interrogatório estilo formulário:

nome do projeto<br>
versão<br>
descrição<br>
arquivo principal<br>
licença<br>
etc.<br>

## Quando você usa:
```bash
npm init -y
```

O -y significa "yes para tudo".<br>
Ou seja, ele aceita todas as configurações padrão e cria o arquivo package.json automaticamente.<br>

**Esse arquivo é o coração do projeto Node. Ele guarda:** <br>
```json
{
  "name": "api-hello-world",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {}
}
```

Exemplo simplificado do que ele cria:<br>

```json
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "main": "index.js",
  "license": "ISC"
}
```

**Sem esse arquivo o NPM não consegue gerenciar dependências direito.**

---

## 2. npm install express --save
Depois você instalou o Express, que é o framework mais usado para criar APIs e servidores com Node.js.<br>

**2️⃣ npm install express --save**<br>
Instala o Express e registra ele como dependência do projeto.<br>

**Comando:**
```bash
npm install express --save
```
**O que ele faz:**

Baixa o Express do NPM Registry
Cria a pasta node_modules
Adiciona o Express no package.json

**Exemplo:**

```json
"dependencies": {
  "express": "^4.18.2"
}
```

## Sobre o --save
Antigamente era obrigatório usar --save para registrar a dependência no package.json.<br>
Hoje em dia o NPM já salva automaticamente, então bastaria:<br>

```bash
npm install express
```

**Mesmo resultado. O --save virou praticamente um fóssil histórico do Node.**

---

**OBS: Ao subir para GITHUB a API excluir a pasta do node_modules e ao baixar a API installar novamente "NPM INSTALL" para ele instalar novamente as dependencias baseada no arquivo package.json**

---

# Diretriz
![Diretriz](img/diretris.png)

## Protocolo HTTP
![Protocolo HTTP](img/protocolo-http.png)

## Verbo HTTP Get
![Verbo HTTP Get](img/verbos-http-api-hello-world.png)

## Entendendo o "res"
![Entendo o res](img/verbo-get-js.png)

## Propriedade Query

**Query** vai conter todos os parâmetros enviados pelo **front-end** e eles estarão no formato **JSON**

![Propriedade Query](img/propriedade_query.png)

## Estrutura Da Propriedade Query
![Estrutura Da Propriedade Query](img/estrutura-query.png)

É desse modo que podemos receber **parâmetros** através do **express**.

## Testando os Parametros Via Postman
![Testando os Parametros Via Postman](img/testando-parametros-via-postman.png)

## Response Mais De Uma Chave
![Response Mais De Uma Chave](img/response-mais-de-uma-chave.png)

## Retornando Um Erro no Res (Tratamento De Erro)
![Retornando Um Erro no Res (Tratamento De Erro)](img/retornando-erro-no-response.png)
