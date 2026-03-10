# 📚 Documentação GitHub


<br><br>

### 🌿 Branch

  | Comando | Sintaxe  | Para que serve |
  |-----------------------| ------------------------------------| ----------------------------------|
  |Listar Branches        | `git branch`                        | Mostra todas as branches locais   |
  |Criar Branch           | `git branch <nome-da-branch>`       | Cria uma nova branch              |
  |Trocar Branch          | `git checkout <nome-da-branch>`     | Alterna para outra branch         |
  |Criar e Trocar Branch  | `git checkout -b <nome-da-branch>`  | Cria e já muda para a nova branch |
  |Trocar Branch (modo novo) | `git switch <nome-da-branch>`    | Alternativa moderna ao  checkout  |
  |Criar Branch (modo novo) | `git switch -c <nome-da-branch>`  | Cria e troca de branch            |
  |Renomear Branch        | `git branch -m <novo-nome>`         | Renomeia a branch atual           |
  |Deletar Branch         | `git branch -d <nome-da-branch>`    | Remove uma branch local           |
  |Forçar Deleção         | `git branch -D <nome-da-branch>`    | Remove branch mesmo sem merge     |

<br>

### 🔄 Atualizar Repositório

  |Comando                | Sintaxe                        | Para que serve |
  |-----------------------| -------------------------------| -----------------------|
  |Baixar Atualizações    | `git pull`                     | Baixa e mescla alterações do repositório remoto |
  |Buscar Atualizações    | `git fetch`                    | Baixa alterações sem mesclar |
  |Enviar Alterações      | `git push`                     | Envia commits para o repositório remoto |
  |Definir Origem e Enviar| `git push -u origin <branch>`  | Envia branch e define rastreamento remoto |
 
---

<br><br><br><br><br>

### 🧹 Limpeza e Remoção de Arquivos

 | Comando                | Sintaxe                      | Para que serve|
 | -----------------------| -----------------------------| -----------------------|
 | Limpar Arquivos Não Rastreáveis | `git clean -fdx`             | Remove arquivos e pastas não rastreados |
 | Remover Arquivo do Versionamento | `git rm texto.txt`           | Remove arquivo do Git e do diretório |
 | Remover Apenas do Git  | `git rm --cached texto.txt`  | Remove do Git mas mantém arquivo local |

---

<br>

### 📜 Histórico e Inspeção

 | Comando                | Sintaxe                | Para que serve |
 | -----------------------| -----------------------| -----------------------|
 | Ver Histórico          | `git log`              | Mostra histórico de commits |
 | Histórico Resumido     | `git log --oneline`    | Mostra commits de forma compacta |
 | Ver Diferenças         | `git diff`             | Mostra alterações não commitadas |
 | Ver Diferença Preparada| `git diff --staged`    | Mostra alterações que serão commitadas |
 | Ver Autor do Arquivo   | `git blame <arquivo>`  | Mostra quem alterou cada linha |

<br>

---

### 📦 Controle de Versionamento Básico

  |Comando              | Sintaxe                     | Para que serve |
  |---------------------| ----------------------------| --------------------|
  |Iniciar Repositório  | `git init`                  | Cria um novo repositório Git |
  |Clonar Repositório   | `git clone <url>`           | Baixa um repositório remoto |
  |Ver Status           | `git status`                | Mostra estado dos arquivos |
  |Adicionar Arquivo    | `git add <arquivo>`         | Prepara arquivo para commit |
  |Adicionar Tudo       | `git add .`                 | Adiciona todos os arquivos modificados |
  |Criar Commit         | `git commit -m "mensagem"`  | Salva alterações no histórico |

<br><br><br><br><br>

### ⏪ Desfazer Alterações

  |Comando                | Sintaxe                      | Para que serve |
  |-----------------------| -----------------------------| -----------------------|
  |Desfazer Alteração Local  | `git checkout -- <arquivo>`  | Restaura arquivo antes do commit |
  |Remover do Stage       | `git reset <arquivo>`        | Remove arquivo da área de stage |
  |Voltar Commit Mantendo | `git reset --soft HEAD~1`    | Remove commit mas mantém alterações |
  |Voltar Commit Apagando | `git reset --hard HEAD~1`    | Remove commit e alterações |
  |Criar Commit Reverso   | `git revert <hash>`          | Desfaz commit sem apagar histórico |

<br>

---

### 🏷️ Tags

 | Comando                | Sintaxe                            | Para que serve            |
 | -----------------------| -----------------------------------| -----------------------   |
 | Criar Tag              | `git tag <nome>`                   | Marca um commit específico|
 | Criar Tag com Mensagem | `git tag -a <nome> -m "mensagem"`  | Cria tag anotada          |
 | Listar Tags            | `git tag`                          | Mostra todas as tags      |
 | Enviar Tags            | `git push origin --tags`           | Envia tags para o remoto  |

<br>

---

### 📡 Repositórios Remotos

 | Comando                | Sintaxe                            | Para que serve            |
 | -----------------------| -----------------------------------| -----------------------   |
 | Listar Remotos         | `git remote -v`                    | Mostra repositórios remotos|
 | Adicionar Remoto       | `git remote add origin <url>`      | Adiciona repositório remoto|
 | Alterar URL Remota     | `git remote set-url origin <url>`  | Atualiza URL do remoto    |
 | Remover Remoto         | `git remote remove origin`         | Remove repositório remoto |


