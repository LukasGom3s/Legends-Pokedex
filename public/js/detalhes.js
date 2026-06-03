async function renderizarDetalhes() {
    const parametros = new URLSearchParams(window.location.search);
    const idPokemon = parametros.get('id');

    try {
        const resposta = await fetch(`http://localhost:3000/pokemons/${idPokemon}`);

        if (!resposta.ok) {
            throw new Error('Pokémon não encontrado no banco de dados!');
        }

        const pokemonEncontrado = await resposta.json();

        document.getElementById('nome-pokemon').innerText = pokemonEncontrado.nome;
        document.getElementById('numero-pokemon').innerText = pokemonEncontrado.numero;
        document.getElementById('img-pokemon').src = pokemonEncontrado.imagem;
        document.getElementById('descricao-pokemon').innerText = pokemonEncontrado.descricao;
        document.getElementById('altura-pokemon').innerText = pokemonEncontrado.altura;
        document.getElementById('peso-pokemon').innerText = pokemonEncontrado.peso;
        document.getElementById('habilidade-pokemon').innerText = pokemonEncontrado.habilidades.join(', ');

        const containerTipos = document.getElementById('tipos-pokemon-detalhes');
        let badgesTipos = ""
        pokemonEncontrado.tipos.forEach(tipo => {
            let classe = tipo.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
            badgesTipos += `<span class="badge-tipo ${classe}">${tipo}</span>`;
        });
        containerTipos.innerHTML = badgesTipos;

    } catch (erro) {
        console.log(erro);
        alert('Pokémon não encontrado!');
    }
}

document.addEventListener('DOMContentLoaded', renderizarDetalhes())
