# Legends Pokedex

> Uma Pokédex web interativa para explorar Pokémon, consultar suas características e montar uma coleção pessoal.

<!-- Imagem sugerida: captura da página inicial (`public/index.html`) mostrando a busca e os cards de Pokémon. -->

## Status do Projeto

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952b3?logo=bootstrap&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js&logoColor=white)

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento de Interfaces Web da PUC Minas.

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Instalação e Execução](#instalação-e-execução)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Demonstração](#demonstração)
- [Dados e API](#dados-e-api)
- [Testes](#testes)
- [Limitações Conhecidas](#limitações-conhecidas)
- [Documentações e Referências](#documentações-e-referências)
- [Autor](#autor)
- [Licença](#licença)

## Sobre o Projeto

O Legends Pokedex é uma aplicação web que permite consultar informações de Pokémon de diferentes gerações em uma interface visual. O usuário pode pesquisar Pokémon, visualizar detalhes, filtrar por geração, analisar dados em gráficos e criar uma Pokédex pessoal com os Pokémon favoritos.

O projeto utiliza HTML, CSS e JavaScript no front-end e um arquivo JSON servido pelo `json-server` como banco de dados simulado. O armazenamento de sessão é feito no navegador para manter o usuário autenticado durante a navegação.

## Funcionalidades

- Consulta e exibição de Pokémon na página inicial.
- Busca de Pokémon por nome ou número.
- Filtro por geração, da 1 à 9, ou visualização de todas as gerações.
- Página de detalhes com imagem, tipos, habilidades, altura, peso, descrição e atributos.
- Cadastro e login de usuários.
- Controle de sessão usando `sessionStorage`.
- Favoritar e desfavoritar Pokémon.
- Pokédex pessoal com visualização dos favoritos.
- Modo de jogo para interagir com a coleção do usuário.
- Página de análise de dados com gráficos.
- Layout responsivo para desktop e dispositivos móveis.

## Tecnologias Utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript ES6+
- Bootstrap 5.3.3, carregado via CDN
- Chart.js, utilizado na página de análise de dados

### Back-end de apoio

- Node.js
- `json-server` 1.0.0-beta.15
- JSON como persistência local em `db/db.json`

### Recursos externos

- Imagens oficiais dos Pokémon carregadas a partir dos sprites da PokeAPI.
- Bootstrap e Chart.js carregados por CDN.

## Arquitetura

A aplicação segue uma arquitetura simples de aplicação web estática com uma API REST simulada:

```mermaid
flowchart LR
    Usuario[Usuário] --> Paginas[HTML / Bootstrap]
    Paginas --> Scripts[JavaScript do front-end]
    Scripts --> API[json-server\nlocalhost:3000]
    API --> Banco[db/db.json]
    Scripts --> Sessao[sessionStorage do navegador]
    Scripts --> Imagens[Sprites externos da PokeAPI]
```

- `public/` contém as páginas, estilos, scripts e imagens locais.
- `public/js/` concentra a lógica de interação e as chamadas HTTP.
- `db/db.json` contém os dados de Pokémon, gerações e usuários.
- `json-server` disponibiliza o JSON como uma API REST e serve os arquivos estáticos.
- `sessionStorage` mantém os dados do usuário logado no navegador.

## Instalação e Execução

### Pré-requisitos

- Node.js versão LTS instalado.
- npm instalado junto com o Node.js.
- Navegador atualizado.

### Instalação

No terminal, acesse a pasta raiz do projeto e instale as dependências:

```powershell
cd "c:\Users\lucas\Documents\PUC\Legends Pokedex"
npm.cmd install
```

> No PowerShell do Windows, `npm.cmd` evita o bloqueio de execução do arquivo `npm.ps1`. No Prompt de Comando (`cmd`), também é possível usar `npm install` normalmente.

### Inicialização

Inicie o servidor local:

```powershell
npm.cmd start
```

Acesse a aplicação em:

<http://localhost:3000>

O script `start` executa o seguinte serviço:

```text
json-server --watch db/db.json --port 3000 --static ./public
```

Para encerrar, volte ao terminal onde o servidor está executando e pressione `Ctrl+C`.

## Estrutura de Pastas

```text
.
├── db/
│   └── db.json                         # Dados da API simulada
├── public/
│   ├── index.html                      # Página inicial
│   ├── geracao.html                    # Listagem filtrada por geração
│   ├── pokemon-detalhes.html           # Detalhes de um Pokémon
│   ├── pokedex-usuario.html             # Pokédex pessoal
│   ├── pokedex-usuario-jogo.html        # Modo de jogo da Pokédex
│   ├── analise-dados.html               # Gráficos e análise dos dados
│   ├── assets/img/                      # Logo, ícones e imagens locais
│   ├── css/                             # Folhas de estilo
│   ├── js/                              # Scripts das páginas
│   └── modulos/
│       ├── login/                       # Tela e lógica de login
│       └── cadastro/                    # Tela e lógica de cadastro
├── package.json                         # Scripts e dependências
├── package-lock.json                    # Versões instaladas
└── README.md                            # Documentação do projeto
```

## Demonstração

As imagens abaixo devem ser substituídas por capturas reais do sistema. Os comentários indicam exatamente qual parte do projeto deve ser fotografada.

### Página inicial

<!-- Imagem sugerida: captura de `public/index.html`, incluindo o cabeçalho, campo de pesquisa, destaque e cards de Pokémon. -->

`[Inserir aqui a captura da página inicial - public/index.html]`

### Login e cadastro

<!-- Imagem sugerida: captura de `public/modulos/login/login.html` com o formulário de login. -->

`[Inserir aqui a captura da tela de login - public/modulos/login/login.html]`

<!-- Imagem sugerida: captura de `public/modulos/cadastro/cadastro.html` com o formulário de cadastro. -->

`[Inserir aqui a captura da tela de cadastro - public/modulos/cadastro/cadastro.html]`

### Gerações e detalhes

<!-- Imagem sugerida: captura de `public/geracao.html?id=1` mostrando o banner e a lista da primeira geração. -->

`[Inserir aqui a captura da lista de uma geração - public/geracao.html]`

<!-- Imagem sugerida: captura de `public/pokemon-detalhes.html?id=1` exibindo os dados completos do Bulbasaur. -->

`[Inserir aqui a captura da página de detalhes - public/pokemon-detalhes.html]`

### Pokédex pessoal e modo de jogo

<!-- Imagem sugerida: captura de `public/pokedex-usuario.html` com os Pokémon favoritados pelo usuário. -->

`[Inserir aqui a captura da Pokédex pessoal - public/pokedex-usuario.html]`

<!-- Imagem sugerida: captura de `public/pokedex-usuario-jogo.html` mostrando a interação do modo de jogo. -->

`[Inserir aqui a captura do modo de jogo - public/pokedex-usuario-jogo.html]`

### Análise de dados

<!-- Imagem sugerida: captura de `public/analise-dados.html` com os gráficos gerados pelo sistema. -->

`[Inserir aqui a captura da análise de dados - public/analise-dados.html]`

## Dados e API

O `json-server` transforma as coleções do arquivo `db/db.json` nos seguintes endpoints:

| Endpoint | Uso |
| :--- | :--- |
| `GET /pokemons` | Lista Pokémon e permite filtros no front-end |
| `GET /pokemons/:id` | Retorna os detalhes de um Pokémon |
| `GET /geracoes/:id` | Retorna os dados de uma geração |
| `GET /usuarios` | Consulta usuários para login e validação de cadastro |
| `POST /usuarios` | Cadastra um novo usuário |
| `PATCH /usuarios/:id` | Atualiza favoritos e dados da Pokédex |

Exemplo de consulta:

```powershell
Invoke-RestMethod http://localhost:3000/pokemons
```

## Testes

O projeto ainda não possui testes automatizados. O script presente no `package.json` é apenas um placeholder:

```powershell
npm.cmd test
```

A validação atual deve ser feita manualmente no navegador, verificando login, cadastro, pesquisa, filtros, detalhes, favoritos, modo de jogo e gráficos.

## Limitações Conhecidas

- O `json-server` é uma API simulada para desenvolvimento local, não um back-end de produção.
- As senhas são armazenadas no arquivo JSON sem criptografia.
- A sessão depende do `sessionStorage` do navegador e é encerrada quando os dados da sessão são removidos.
- Os sprites dos Pokémon dependem de acesso à internet para serem carregados.
- Não há autenticação segura, autorização no servidor ou banco de dados real.
- As imagens de demonstração precisam ser adicionadas manualmente ao README ou a uma pasta de documentação.

## Documentações e Referências

- [MDN Web Docs - HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [MDN Web Docs - CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)
- [Chart.js](https://www.chartjs.org/docs/latest/)
- [json-server](https://github.com/typicode/json-server)
- [PokeAPI Sprites](https://github.com/PokeAPI/sprites)

## Autor

| Nome | GitHub |
| :--- | :--- |
| Lukas Gomes | [LukasGom3s](https://github.com/LukasGom3s) |

## Licença

Este projeto foi desenvolvido para fins acadêmicos. Os dados e imagens de Pokémon utilizados pertencem aos seus respectivos detentores de direitos.
