# Sistema de Cadastro de Gamers

Projeto educacional desenvolvido durante o Programa Trilhas para praticar fundamentos de JavaScript executado no terminal. A aplicação principal simula o cadastro de um jogador, solicitando seu nome e sua pontuação e exibindo uma mensagem de confirmação.

## Contexto e objetivo

O repositório reúne um exercício principal de entrada de dados e exercícios realizados ao longo das aulas. O objetivo é consolidar conceitos iniciais de programação com JavaScript e Node.js, sem a intenção de representar um sistema completo de gerenciamento de jogadores.

## Funcionalidades implementadas

- Solicita, pelo terminal, o nome de um jogador.
- Solicita a pontuação desse jogador.
- Converte a pontuação informada para número.
- Exibe uma mensagem de confirmação com o nome e a pontuação recebidos.

## Tecnologias

- JavaScript
- Node.js
- [prompt-sync](https://www.npmjs.com/package/prompt-sync) para leitura de dados no terminal
- Git e GitHub

## Estrutura de diretórios

```text
.
├── exercicios/
│   ├── codigo.html
│   ├── teste.js
│   ├── tomada-decisoes.js
│   └── variaveis.js
├── .gitignore
├── entrada-de-dados.js
├── package.json
├── package-lock.json
└── README.md
```

## Pré-requisitos

- Node.js instalado (inclui o npm).
- Terminal compatível com a execução de comandos Node.js.

## Como executar

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone https://github.com/wander3251/sistema-cadastro-gamers.git
   cd sistema-cadastro-gamers
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

   No PowerShell em ambientes que bloqueiam scripts do npm, execute `npm.cmd install`.

3. Execute a aplicação principal:

   ```bash
   node entrada-de-dados.js
   ```

4. Informe um nome e uma pontuação quando o terminal solicitar. Por exemplo:

   ```text
   Digite o nome do jogador: Ana
   Digite a pontuação deste jogador: 1200
   Sucesso! Jogador Ana cadastrado com 1200 pontos.
   ```

## Exercícios

- `exercicios/codigo.html`: exercício básico de estruturação de parágrafos em HTML.
- `exercicios/teste.js`: primeiro teste de saída de texto no console com `console.log`.
- `exercicios/variaveis.js`: prática de variáveis, constante, tipos básicos e atualização de valor.
- `exercicios/tomada-decisoes.js`: prática de entrada de dados e estrutura condicional para avaliar uma pontuação mínima de 1000 pontos.

## Conhecimentos praticados

- Declaração e atualização de variáveis e constantes.
- Tipos básicos de dados e conversão com `Number`.
- Saída no terminal com `console.log`.
- Entrada interativa de dados com `prompt-sync`.
- Operadores aritméticos e comparativos.
- Estruturas condicionais `if` e `else`.
- Organização inicial de arquivos HTML e JavaScript.
- Gerenciamento de dependências com npm e versionamento com Git.

## Limitações atuais

- Os dados existem somente durante a execução; não há persistência.
- Não há banco de dados, API, interface gráfica ou operações completas de CRUD.
- Não há validação detalhada para entradas vazias, texto no campo de pontuação ou faixas numéricas.
- O resultado é exibido exclusivamente no terminal.

## Autoria

Desenvolvido por [Wanderson Campos Soares](https://github.com/wander3251) durante o Programa Trilhas.
