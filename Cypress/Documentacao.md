# Guia de Instalação e Uso do Cypress

##  Pré-requisitos

Antes de instalar o Cypress, é necessário ter:

* Node.js (versão 16 ou superior)
* npm (gerenciador de pacotes, já incluso no Node)
* Git (opcional, mas recomendado)

### Verificar instalação:

```bash
node -v
npm -v
```

---

##  Instalação do Cypress

### 1. Criar um projeto

```bash
mkdir meu-projeto-cypress
cd meu-projeto-cypress
npm init -y
```

---

### 2. Instalar o Cypress

```bash
npm install cypress --save-dev
```

---

### 3. Abrir o Cypress pela primeira vez

```bash
npx cypress open
```

Na primeira execução:

* Escolher **E2E Testing**
* Selecionar navegador
* Criar estrutura inicial de testes

---

##  Estrutura de Pastas

Após inicialização:

```
cypress/
  e2e/
  fixtures/
  support/
cypress.config.js
```

---

##  Criando o Primeiro Teste

Crie um arquivo:

```
cypress/e2e/exemplo.cy.js
```

Exemplo:

```javascript
describe('Teste básico', () => {
  it('Deve acessar o site', () => {
    cy.visit('https://automationexercise.com')
    cy.contains('Home').should('be.visible')
  })
})
```

---

##  Executando os Testes

### Modo interativo:

```bash
npx cypress open
```

### Modo headless:

```bash
npx cypress run
```

<div style="page-break-after: always;"></div>

---

##  Tabela de Comandos do Cypress

| Comando          | Descrição                       | Exemplo de Uso                             |
| ---------------- | ------------------------------- | ------------------------------------------ |
| `cy.visit()`     | Acessa uma URL                  | `cy.visit('https://site.com')`             |
| `cy.get()`       | Seleciona elemento pelo seletor | `cy.get('.btn-login')`                     |
| `cy.contains()`  | Busca elemento por texto        | `cy.contains('Login')`                     |
| `cy.click()`     | Clica em um elemento            | `cy.get('button').click()`                 |
| `cy.type()`      | Digita em um campo              | `cy.get('#email').type('teste@email.com')` |
| `cy.should()`    | Faz uma validação/assertion     | `cy.get('.msg').should('be.visible')`      |
| `cy.wait()`      | Aguarda tempo ou request        | `cy.wait(2000)`                            |
| `cy.intercept()` | Intercepta chamadas HTTP        | `cy.intercept('GET', '/api/users')`        |
| `cy.fixture()`   | Carrega dados mockados          | `cy.fixture('user.json')`                  |
| `cy.request()`   | Faz requisição HTTP             | `cy.request('GET', '/api')`                |
| `cy.url()`       | Obtém URL atual                 | `cy.url().should('include', 'home')`       |
| `cy.reload()`    | Recarrega a página              | `cy.reload()`                              |
| `cy.go()`        | Navega no histórico             | `cy.go('back')`                            |

---

##  Boas Práticas

* Evitar uso excessivo de `cy.wait()`
* Preferir `cy.intercept()` para controle de requisições
* Utilizar seletores estáveis (`data-testid`)
* Manter testes independentes
* Nomear testes com foco em comportamento

---

##  Evolução Recomendada

* Integração com CI/CD (GitHub Actions, GitLab CI)
* Uso de Custom Commands
* Organização por Page Objects (com cautela)
* Testes baseados em dados (fixtures e APIs)

---

## ✅ Conclusão

Com essa configuração, o ambiente Cypress estará pronto para execução de testes E2E de forma estruturada e escalável.
