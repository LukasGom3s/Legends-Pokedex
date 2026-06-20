document.addEventListener('DOMContentLoaded', () => {
    const formCadastro = document.getElementById('form-cadastro');

    function mostrarPopup(titulo, mensagem, urlRedirecionamento = null) {
        let popup = document.getElementById("popup-cadastro");
        if (popup) popup.remove(); // Remove se já existir

        popup = document.createElement("div");
        popup.id = "popup-cadastro";
        popup.className = "d-flex justify-content-center align-items-center";
        popup.style.position = "fixed";
        popup.style.top = "0";
        popup.style.left = "0";
        popup.style.width = "100vw";
        popup.style.height = "100vh";
        popup.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
        popup.style.zIndex = "9999";

        let botaoAcao = urlRedirecionamento 
            ? `<button class="btn text-white fw-bold px-4 py-2" style="background-color: #E3350D; border: 2px solid #E3350D; border-radius: 8px; font-size: 1rem;" onclick="window.location.href='${urlRedirecionamento}'">Ir para a Página Inicial</button>`
            : `<button class="btn btn-outline-danger fw-bold px-4 py-2" style="border-width: 2px; border-radius: 8px; font-size: 1rem;" onclick="document.getElementById('popup-cadastro').remove()">Fechar</button>`;

        popup.innerHTML = `
            <div class="bg-dark text-white p-5 rounded-4 text-center shadow-lg" style="max-width: 450px; width: 90%; border: 1px solid #333;">
                <h3 class="mb-3 fw-bold" style="color: #E3350D;">${titulo}</h3>
                <p class="mb-4 fs-5">${mensagem}</p>
                <div class="d-flex justify-content-center mt-4">
                    ${botaoAcao}
                </div>
            </div>
        `;
        document.body.appendChild(popup);
    }

    formCadastro.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        const usuarioInput = document.getElementById('usuario').value.trim();
        const emailInput = document.getElementById('email').value.trim();
        const senhaInput = document.getElementById('senha').value.trim();

        try {
            const respostaBusca = await fetch('http://localhost:3000/usuarios');
            const usuarios = await respostaBusca.json();

            const usuarioExistente = usuarios.find(
                u => u.user.toLowerCase() === usuarioInput.toLowerCase() || u.email.toLowerCase() === emailInput.toLowerCase()
            );

            if (usuarioExistente) {
                mostrarPopup('Atenção!', 'Usuário ou e-mail já cadastrado! Escolha outro ou faça login.');
                return;
            }

            const novoUsuario = {
                user: usuarioInput,
                senha: senhaInput,
                email: emailInput,
                pokemonsFavoritos: [], // Adiciona o array de favoritos vazio por padrão
                boxesJogos: []         // Adiciona o array de boxes vazio por padrão
            };

            const respostaCadastro = await fetch('http://localhost:3000/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(novoUsuario)
            });

            if (respostaCadastro.ok) {
                mostrarPopup('Sucesso!', 'Cadastro realizado com sucesso! Você já pode fazer o seu login e iniciar sua jornada.', '../../index.html');
            }
        } catch (erro) {
            console.error('Erro ao cadastrar:', erro);
            mostrarPopup('Erro!', 'Ocorreu um erro ao conectar com o servidor. Tente novamente.');
        }
    });
});