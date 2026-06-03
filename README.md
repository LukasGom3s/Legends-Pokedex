# Trabalho Prático - Semana 12

Nesta atividade, você vai migrar a estrutura de dados que estava dentro do arquivo JavaScript para um arquivo db.json e utilizar o JSON Server como um “backend” simples para o seu projeto. Para este ambiente local de desenvolvimento, utilizamos além do JSONServer, o Node.js. 

## Informações Gerais

- Nome: Lucas Gomes Esteves Da Silva
- Matricula: 927624

## Resumo da Estrutura do Db.json:
### Coleção "pokemons"
Catálogo completo dos Pokémon para exibição na interface (lista e detalhes)
Atributos: id, nome, numero, imagem, tipos, geracao, altura, peso, habilidades, descricaoCurta, descricao e destaque.
```javascript
{
  "id": 1,
  "nome": "Bulbasaur",
  "numero": "#001",
  "imagem": "https://url-da-imagem.png",
  "tipos": ["Planta","Veneno"],
  "geracao": "1",
  "altura": "0.7 m",
  "peso": "6.9 kg",
  "habilidades": ["Overgrow"],
  "descricaoCurta": "Um dócil Pokémon que carrega uma semente de planta em suas costas.",
  "descricao": "Há uma semente de planta em suas costas desde o dia em que o Pokémon nasceu. A semente cresce lentamente.",
  "destaque": false
}
```
### Coleção "usuários"
```javascript
{
  "nomeUsuario": "LukasGom3s",
  "senha": "geane1234",
  "pokemonsSalvos": [1, 2, 3, 4],
  "pokemonsFavoritos": [2, 3, 4, 5]
}
```
## Print da página principal (HOME)

![Print Página principal](/public/assets/img/PrintHome.png)

## Print da página de detalhes de uma Pokemon

![Print Página de Detalhes](/public/assets/img/PrintDetalhes.png)



