let listaGlobalDePokemons = [];
let contagemTipos = {
    "Dragão": 0, "Lutador": 0, "Fada": 0, "Fantasma": 0, "Voador": 0,
    "Terra": 0, "Psíquico": 0, "Normal": 0, "Inseto": 0, "Metal": 0,
    "Sombrio": 0, "Elétrico": 0, "Fogo": 0, "Gelo": 0, "Planta": 0,
    "Veneno": 0, "Água": 0, "Pedra": 0
};
const coresDosTipos = {
    "Psíquico": "#ED50A0",
    "Metal": "#8BB4B2",
    "Planta": "#7AC74C",
    "Veneno": "#A33EA1",
    "Fogo": "#EE8130",
    "Água": "#6390F0",
    "Elétrico": "#F7D02C",
    "Fada": "#D685AD",
    "Normal": "#A8A77A",
    "Fantasma": "#4b4b9f",
    "Pedra": "#B6A136",
    "Terra": "#E2BF65",
    "Dragão": "#6F35FC",
    "Sombrio": "#5a5465",
    "Inseto": "#A6B91A",
    "Voador": "#A98FF3",
    "Lutador": "#C22E28",
    "Gelo": "#96D9D6"
};

async function fetchPokemons() {
    try {
        const resposta = await fetch('http://localhost:3000/pokemons');
        const pokemonsData = await resposta.json();
        return pokemonsData;
    } catch (erro) {
        console.log("Falha ao exibir os dados:", erro);
    }
}

async function init() {
    listaGlobalDePokemons = await fetchPokemons();
    if (listaGlobalDePokemons) {
        listaGlobalDePokemons.forEach(pokemon => {
            pokemon.tipos.forEach(tipo => {
                contagemTipos[tipo] = contagemTipos[tipo] + 1;
            });
        });
        listaGlobalDePokemons.forEach((pokemon, index) => {
            const opcao = document.createElement('option');
            opcao.value = index;
            opcao.textContent = pokemon.nome;
            seletor.appendChild(opcao);
        });
        desenharGraficoTipos();
        desenharGraficoStatus(0);
    }
}

function desenharGraficoTipos() {
    const labelsGrafico = Object.keys(contagemTipos);
    const valoresGrafico = Object.values(contagemTipos);
    const coresDeFundo = labelsGrafico.map(tipo => coresDosTipos[tipo])

    const graficoTipos = document.getElementById("graficoTipos").getContext("2d");

    new Chart(graficoTipos, {
        type: 'bar',
        data: {
            labels: labelsGrafico,
            datasets: [{
                label: "Quantidade por Tipo",
                data: valoresGrafico,
                backgroundColor: coresDeFundo,
            },
            ]
        },
        options: {
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    labels: {
                        color: 'white',
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 18,
                            weight: '600'
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: 'white',
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 14
                        }
                    }
                },
                y: {
                    ticks: {
                        color: 'white',
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 16
                        }
                    }
                }
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', init);

let graficoStatusAtual;
const graficoStatus = document.getElementById('graficoStatus').getContext('2d');
const seletor = document.getElementById('seletorPokemon');

function desenharGraficoStatus(indice) {
    const pokemon = listaGlobalDePokemons[indice];

    if (graficoStatusAtual) {
        graficoStatusAtual.destroy();
    }

    graficoStatusAtual = new Chart(graficoStatus, {
        type: 'radar',
        data: {
            labels: ['HP', 'Ataque', 'Defesa', 'Atq. Especial', 'Def. Especial', 'Velocidade'],
            datasets: [{
                label: `Status de ${pokemon.nome}`,
                data: pokemon.stats,
                backgroundColor: '#C22E2880',
                borderColor: '#B71C1C',
                pointBackgroundColor: '#B71C1C',
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: 'white',
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 18,
                            weight: '600'
                        }
                    }
                }
            },
            scales: {
                r: {
                    ticks: {
                        color: 'white',
                        backdropColor: 'transparent',
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 16
                        }
                    },
                    pointLabels: {
                        color: 'white',
                        font: {
                            family: "'Poppins', sans-serif", 
                            size: 14,
                            weight: '400'
                        }
                    },
                    angleLines: { display: true },
                    suggestedMin: 0,
                    suggestedMax: 150
                }
            }
        }
    });
}

seletor.addEventListener('change', (evento) => {
    desenharGraficoStatus(evento.target.value);
});