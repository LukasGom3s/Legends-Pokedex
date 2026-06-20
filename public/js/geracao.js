let listaGlobalDePokemons = [];
let usuario;
function checarLogin() {
    const usuarioSessao = sessionStorage.getItem("usuario");
    if (usuarioSessao) {
        usuario = JSON.parse(usuarioSessao)
        return true;
    } else {
        return false;
    }
}
async function fetchPokemons() {
    try {
        const resposta = await fetch('http://localhost:3000/pokemons');
        const pokemonsData = await resposta.json();
        console.log(pokemonsData);
        return pokemonsData;
    } catch (erro) {
        console.log("Falha ao exibir os dados:", erro);
    }
}

document.addEventListener('DOMContentLoaded', init);
async function init() {
    checarLogin();
    const parametros = new URLSearchParams(window.location.search);
    const geracao = parametros.get('id');
    listaGlobalDePokemons = await fetchPokemons();
    if (geracao != 0) {
        await introducao(geracao);
        listaGlobalDePokemons = listaGlobalDePokemons.filter(pokemon => pokemon.geracao == geracao)
    }
    console.log(listaGlobalDePokemons);
    filtragem();
}

async function introducao(geracao) {
    const introducao = document.getElementById("introducao");
    introducao.innerHTML = ""
    try {
        const resposta = await fetch(`http://localhost:3000/geracoes/${geracao}`);
        const dadosGeracao = await resposta.json();
        console.log(dadosGeracao);
        introducao.innerHTML = `<div class="banner-box p-4 d-flex flex-column flex-xl-row align-items-center gap-4">
                    <img src=${dadosGeracao.imagemCapa} alt="Banner Geração" class="banner-img">

                    <div class="banner-texto text-white pe-lg-4">
                        <h2 id="titulo-banner" class="fw-bold mb-4 titulo-banner">Geração ${dadosGeracao.id} - ${dadosGeracao.nome}</h2>
                        <p id="texto-banner" class="fs-5 mb-3 texto-banner">${dadosGeracao.descricao}</p>
                    </div>
                </div>`

    } catch (erro) {
        console.log("Falha ao exibir os dados:", erro);
    }
}

function renderizarCards(pokemonsData) {
    const container = document.getElementById('lista-pokemons');
    container.innerHTML = '';
    pokemonsData.forEach(pokemon => {
        container.innerHTML += createCard(pokemon);
    });
}

function createCard(pokemon) {
    let badgesTipos = ""
    pokemon.tipos.forEach(tipo => {
        let classe = tipo.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
        badgesTipos += `<span class="badge-tipo ${classe}">${tipo}</span>`;
    });
    const nomeLimpo = pokemon.nome.replace(/'/g, "\\'");
    const isFavorito = usuario && usuario.pokemonsFavoritos ? usuario.pokemonsFavoritos.some(favorito => Number(favorito) === Number(pokemon.id)) : false;
    const card = `
            <div class="col">
                <div class="card-pokemon-lista d-flex flex-column align-items-center">
                    <div class="d-flex justify-content-between w-100 mb-2">
                        <span class="text-white fw-bold fs-4">${pokemon.nome}</span>
                        <span class="text-white opacity-50 fw-medium fs-4">${pokemon.numero}</span>
                    </div>
                    <div class="d-flex align-items-center justify-content-center flex-grow-1 w-100 my-2">
                        <a href="pokemon-detalhes.html?id=${pokemon.id}" class="pokemon-link">
                            <img src="${pokemon.imagem}" alt="${pokemon.nome}" class="img-fluid pokemon-img-lista">
                        </a>
                    </div>
                    <div class="container-tipos">
                        ${badgesTipos}
                    </div>
                    <p class="descricao-card">${pokemon.descricaoCurta}</p>
                    <div class="d-flex justify-content-around w-100 mt-1">
                        <button id="p${pokemon.id}" class="btn-icon-custom ${isFavorito ? "btn-desfavoritar" : "btn-favoritar"}" onclick="atualizarFavorito(${pokemon.id});">★</button>
                        <button class="btn-icon-custom btn-adicionar" onclick="mostrarPopupAdicionar(${pokemon.id},'${nomeLimpo}')">+</button>
                    </div>
                </div>
            </div>
        `;
    return card;
}

const filtro = document.getElementById("filtro-lista");
filtro.addEventListener("change", filtragem);

async function filtragem() {
    let listaOrdenadaDePokemons = listaGlobalDePokemons;
    if (filtro.value == "menor") {
        listaOrdenadaDePokemons.sort((a, b) => a.id - b.id);
    } else if (filtro.value == "maior") {
        listaOrdenadaDePokemons.sort((a, b) => b.id - a.id);
    } else if (filtro.value == "az") {
        listaOrdenadaDePokemons.sort((a, b) => a.nome.localeCompare(b.nome));
    } else {
        listaOrdenadaDePokemons.sort((a, b) => a.id - b.id);
    }
    renderizarCards(listaOrdenadaDePokemons);
    aviso.classList.remove("d-flex");
    aviso.classList.add("d-none");
}

const campoPesquisa = document.getElementById("pesquisa");
const campoPesquisaMobile = document.getElementById("pesquisaMobile");
const btnPesquisa = document.getElementById("botaoPesquisar");
const btnPesquisaMobile = document.getElementById("botaoPesquisarMobile");
const aviso = document.getElementById("banner-avisos");
btnPesquisa.addEventListener("click", pesquisa);
btnPesquisaMobile.addEventListener("click", pesquisaMobile);
campoPesquisa.addEventListener("keypress", (event) => { /*Para quando a pessoa usar o Enter*/
    if (event.key === "Enter") {
        pesquisa();
    }
});
campoPesquisaMobile.addEventListener("keypress", (event) => { /*Para quando a pessoa usar o Enter*/
    if (event.key === "Enter") {
        pesquisaMobile();
    }
});
function pesquisa() {
    event.preventDefault(); /*Não deixa a página recarregar e trocar a url */
    /*Desce a tela até o resultado da pesquisa */
    const areaResultados = document.getElementById("lista-pokemons");
    areaResultados.scrollIntoView({ behavior: "smooth" });/*Desce a tela até o resultado da pesquisa */
    let textoPesquisa = campoPesquisa.value.toLowerCase();
    let listaPokemons = listaGlobalDePokemons.filter(pokemon => pokemon.nome.toLowerCase().includes(textoPesquisa));
    if (listaPokemons.length == 0) {
        aviso.innerText = "Nenhum Pokemon encontrado!"
        aviso.classList.remove("d-none");
        aviso.classList.add("d-flex");
    } else {
        aviso.classList.remove("d-flex");
        aviso.classList.add("d-none");
    }
    renderizarCards(listaPokemons);
}
function pesquisaMobile() {
    event.preventDefault(); /*Não deixa a página recarregar e trocar a url */
    const areaResultados = document.getElementById("lista-pokemons");
    areaResultados.scrollIntoView({ behavior: "smooth" });/*Desce a tela até o resultado da pesquisa */
    let textoPesquisa = campoPesquisaMobile.value.toLowerCase();
    let listaPokemons = listaGlobalDePokemons.filter(pokemon => pokemon.nome.toLowerCase().includes(textoPesquisa));
    if (listaPokemons.length == 0) {
        aviso.innerText = "Nenhum Pokemon encontrado!"
        aviso.classList.remove("d-none");
        aviso.classList.add("d-flex");
    } else {
        aviso.classList.remove("d-flex");
        aviso.classList.add("d-none");
    }
    renderizarCards(listaPokemons);
}

async function atualizarFavorito(id) {
    if (!usuario) {
        mostrarPopupLogin("Você precisa estar logado para favoritar um Pokémon.");
        return;
    }
    const btnFavorito = document.getElementById(`p${id}`);
    if (usuario.pokemonsFavoritos.includes(id)) {
        const indice = usuario.pokemonsFavoritos.indexOf(id);
        usuario.pokemonsFavoritos.splice(indice, 1);
        btnFavorito.classList.remove("btn-desfavoritar");
        btnFavorito.classList.add("btn-favoritar");
    } else {
        usuario.pokemonsFavoritos.push(id);
        btnFavorito.classList.add("btn-desfavoritar");
        btnFavorito.classList.remove("btn-favoritar");
    }
    sessionStorage.setItem("usuario", JSON.stringify(usuario));

    try {
        await fetch(`http://localhost:3000/usuarios/${usuario.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ pokemonsFavoritos: usuario.pokemonsFavoritos })
        });
    } catch (erro) {
        console.error('Erro ao atualizar favorito no servidor:', erro);
    }
};

function mostrarPopupAdicionar(idPokemon, nomePokemon) {
    if (document.getElementById("popup-add-box")) {
        document.getElementById("popup-add-box").remove();
    }

    let optionsBoxes = '<option value="" disabled selected>Escolha uma box...</option>';
    usuario.boxesJogos.forEach(box => {
        optionsBoxes += `<option value="${box.id}">${box.nome}</option>`;
    });

    const popup = document.createElement("div");
    popup.id = "popup-add-box";
    popup.className = "d-flex justify-content-center align-items-center";
    popup.style.position = "fixed";
    popup.style.top = "0";
    popup.style.left = "0";
    popup.style.width = "100vw";
    popup.style.height = "100vh";
    popup.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
    popup.style.zIndex = "9999";
    popup.style.padding = "1rem";

    popup.innerHTML = `
        <div class="bg-dark text-white p-5 rounded-4 text-center shadow-lg" style="max-width: 450px; width: 90%; border: 1px solid #333;">
            <p class="mb-4 fs-5 fw-bold">Adicionar ${nomePokemon} a uma Box</p>
            <div class="mb-3 text-start">
                <label class="form-label text-white opacity-75">Selecione a Box:</label>
                <select class="form-select shadow-none" id="select-box-add">
                    ${optionsBoxes}
                </select>
                <div id="msg-erro-add" class="text-danger mt-2 d-none fw-medium" style="font-size: 0.9rem;"></div>
                <div id="msg-sucesso-add" class="text-success mt-2 d-none fw-medium" style="font-size: 0.9rem;"></div>
            </div>
            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3 mt-4">
                <button type="button" class="btn btn-selecionar-box fw-bold px-4 py-2" onclick="document.getElementById('popup-add-box').remove()">Cancelar</button>
                <button type="button" class="btn btn-crud-box fw-bold px-4 py-2" style="background-color: #b71c1c;" onclick="salvarPokemonNaBox(${idPokemon})">Adicionar</button>
            </div>
        </div>
    `;

    document.body.appendChild(popup);
    document.getElementById("select-box-add").addEventListener("change", () => {
        document.getElementById("msg-erro-add").classList.add("d-none");
        document.getElementById("msg-sucesso-add").classList.add("d-none");
    });
}

async function salvarPokemonNaBox(idPokemon) {
    const selectBox = document.getElementById("select-box-add");
    const idBoxSelecionada = selectBox.value;
    const msgErro = document.getElementById("msg-erro-add");
    const msgSucesso = document.getElementById("msg-sucesso-add");

    if (!idBoxSelecionada) {
        msgErro.innerText = "Por favor, selecione uma box primeiro.";
        msgErro.classList.remove("d-none");
        return;
    }
    const indexBox = usuario.boxesJogos.findIndex(b => b.id === idBoxSelecionada);
    if (indexBox === -1) return;

    let box = usuario.boxesJogos[indexBox];
    
    if (!box.pokemons) {
        box.pokemons = box.pokemonsCapturados ? box.pokemonsCapturados : [];
    }

    const jaExiste = box.pokemons.some(pId => Number(pId) === Number(idPokemon));

    if (jaExiste) {
        msgSucesso.classList.add("d-none");
        msgErro.innerText = "Atenção: Este Pokémon já está nessa Box!";
        msgErro.classList.remove("d-none");
        return;
    }
    box.pokemons.push(Number(idPokemon));
    sessionStorage.setItem("usuario", JSON.stringify(usuario));
    try {
        await fetch(`http://localhost:3000/usuarios/${usuario.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ boxesJogos: usuario.boxesJogos })
        });
        const popup = document.getElementById("popup-add-box");
        if (popup) popup.remove();


    } catch (erro) {
        console.error('Erro ao adicionar pokemon na box:', erro);
        msgSucesso.classList.add("d-none");
        msgErro.innerText = "Erro ao conectar com o banco de dados.";
        msgErro.classList.remove("d-none");
    }
}