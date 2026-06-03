let listaGlobalDePokemons = [];
async function fetchPokemons() {
    try {
        const resposta = await fetch('http://localhost:3000/pokemons');
        const pokemonsData = await resposta.json();
        console.log(pokemonsData);
        return pokemonsData;
    } catch (erro) {
        console.error("Falha ao exibir os dados:", erro);
    }
}

function createCard(pokemon) {
    let badgesTipos = ""
    pokemon.tipos.forEach(tipo => {
        let classe = tipo.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
        badgesTipos += `<span class="badge-tipo ${classe}">${tipo}</span>`;
    });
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
                        <button class="btn-icon-custom btn-favoritar">★</button>
                        <button class="btn-icon-custom btn-adicionar">+</button>
                    </div>
                </div>
            </div>
        `;
    return card;
}

function renderizarCarroselPopulares(pokemonData) {
    const carrosel = document.getElementById("carroselPopulares");
    carrosel.innerHTML = "";
    pokemonData.forEach(pokemon => {
        if (pokemon.destaque == true) {
            carrosel.innerHTML += `<div class="col">
                        <a href="pokemon-detalhes.html?id=${pokemon.id}" class="pokemon-link" style="text-decoration: none;">
                            <div
                                class="card-pokemon-destaque d-flex flex-column align-items-center justify-content-center p-4">
                                <img src=${pokemon.imagem} alt=${pokemon.nome}
                                    class="img-fluid pokemon-img-destaque mb-4">
                                <h4 class="text-white fw-medium m-0">${pokemon.nome}</h4>
                            </div>
                        </a>
                    </div>`
        }
    })
}
function renderizarCards(pokemonsData) {
    const container = document.getElementById('lista-pokemons');
    container.innerHTML = '';
    pokemonsData.forEach(pokemon => {
        container.innerHTML += createCard(pokemon);
    });

}

async function init() {
    listaGlobalDePokemons = await fetchPokemons();
    filtragem();
    renderizarCarroselPopulares(listaGlobalDePokemons);
}

document.addEventListener('DOMContentLoaded', init);
const filtro = document.getElementById("filtro-lista");
filtro.addEventListener('change', filtragem);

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
