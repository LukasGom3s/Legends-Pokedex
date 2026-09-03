# Legends Pokedex

<p align="center">
    <img src="./public/assets/img/Logo.png" alt="Logo do Legends Pokedex" width="220">
</p>

> Uma Pokédex web interativa para explorar Pokémon, consultar suas características e montar uma coleção pessoal.

## Status do Projeto

![Status](https://img.shields.io/badge/status-conclu%C3%ADdo-brightgreen)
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
- [Limitações Conhecidas](#limitações-conhecidas)
- [Documentações e Referências](#documentações-e-referências)
- [Autor](#autor)
- [Licença](#licença)

## Sobre o Projeto

O Legends Pokedex é uma aplicação web que permite consultar informações de Pokémon de diferentes gerações em uma interface visual. O usuário pode pesquisar Pokémon, visualizar detalhes, filtrar por geração, analisar dados em gráficos e organizar uma Pokédex pessoal com favoritos e boxes personalizadas.

O projeto utiliza HTML, CSS e JavaScript no front-end e um arquivo JSON servido pelo `json-server` como banco de dados simulado. O armazenamento de sessão é feito no navegador para manter o usuário autenticado durante a navegação.

## Funcionalidades

- Consulta e exibição de Pokémon na página inicial.
- Busca de Pokémon por nome ou número.
- Filtro por geração, da 1 à 9, ou visualização de todas as gerações.
- Página de detalhes com imagem, tipos, habilidades, altura, peso, descrição e atributos.
- Cadastro e login de usuários.
- Controle de sessão usando `sessionStorage`.
- Favoritar e desfavoritar Pokémon.
- Pokédex pessoal com visualização dos Pokémon favoritos.
- Criação de boxes personalizadas com nome, cor e descrição.
- Edição e remoção de boxes criadas pelo usuário.
- Seleção de uma box para organizar e adicionar Pokémon.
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
cd caminho/para/legends-pokedex
npm install
```

### Inicialização

Inicie o servidor local:

```powershell
npm start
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
│   ├── pokedex-usuario-jogo.html        # Gerenciamento de boxes e organização da Pokédex
│   ├── analise-dados.html               # Gráficos e análise dos dados
│   ├── assets/img/                      # Logo, ícones e imagens locais
│   ├── css/                             # Folhas de estilo
│   ├── js/                              # Scripts das páginas
│   └── modulos/
│       ├── login/                       # Tela e lógica de login
│       └── cadastro/                    # Tela e lógica de cadastro
├── package.json                         # Scripts e dependências
├── package-lock.json                    # Versões instaladas
├── docs/imagens/                        # Capturas de tela da documentação
└── README.md                            # Documentação do projeto
```

## Demonstração

As capturas abaixo apresentam as principais telas e funcionalidades do sistema.

### Página inicial

<img src="./docs/imagens/CapturaPaginaInicial1.png" alt="Página inicial e apresentação" width="900">

<img src="./docs/imagens/CapturaPaginaInicial2.png" alt="Pokémon mais populares" width="900">

<img src="./docs/imagens/CapturaPaginaInicial3.png" alt="Lista de todos os Pokémon" width="900">

### Login e cadastro

<img src="./docs/imagens/CapturaPaginaLogin.png" alt="Tela de login" width="500">

<img src="./docs/imagens/CapturaPaginaCadastro.png" alt="Tela de cadastro" width="500">

### Gerações e detalhes

<img src="./docs/imagens/CapturaPaginaGeracao.png" alt="Lista de Pokémon por geração" width="900">

<img src="./docs/imagens/CapturaPaginaDadosPokemon.png" alt="Dados detalhados de um Pokémon" width="900">

### Pokédex pessoal e boxes personalizadas

<img src="./docs/imagens/CapturaPaginaBoxFavoritos.png" alt="Pokédex pessoal com Pokémon favoritos" width="900">

Na área de boxes, o usuário pode criar uma box informando seu nome, descrição e cor.

<img src="./docs/imagens/CapturaPaginaCriarBox.png" alt="Criação de uma nova box" width="500">

Também é possível selecionar uma box existente para alterar seus dados ou removê-la.

<img src="./docs/imagens/CapturaPaginaEditarBox.png" alt="Edição ou remoção de uma box" width="500">

Depois de criar as boxes, o usuário pode escolher uma delas ao adicionar um Pokémon à sua organização pessoal.

<img src="./docs/imagens/CapturaPaginaSelecionarBoxAdicionarPokemon.png" alt="Seleção de uma box para adicionar Pokémon" width="700">

### Análise de dados

<img src="./docs/imagens/CapturaPaginaAnaliseDeDados1.png" alt="Quantidade de Pokémon por tipo" width="900">

<img src="./docs/imagens/CapturaPaginaAnaliseDeDados2.png" alt="Status de um Pokémon" width="900">

## Limitações Conhecidas

- O `json-server` é uma API simulada para desenvolvimento local, não um back-end de produção.
- As senhas são armazenadas no arquivo JSON sem criptografia.
- A sessão depende do `sessionStorage` do navegador e é encerrada quando os dados da sessão são removidos.
- Os sprites dos Pokémon dependem de acesso à internet para serem carregados.
- Não há autenticação segura, autorização no servidor ou banco de dados real.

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
