
window.onload = () => {
    if (checarLogin()) {
        document.getElementById("usuarioLogado").innerText = usuario.user;
        const botaoSair = document.getElementById("botaoSair");
        botaoSair.addEventListener("click", deslogar);
    }else{
        document.getElementById("usuarioLogado").innerText = "Faça login:";
        const botaoLogar = document.getElementById("botaoSair");
        botaoLogar.innerText = "Entrar";
        botaoLogar.classList.remove("btn-sair");
        botaoLogar.classList.add("btn-pokedex");
        botaoLogar.addEventListener("click", () => {
            location.href = "modulos/login/login.html";
        });
    }

    const linksPokedex = document.querySelectorAll('a[href*="pokedex-usuario"]');
    linksPokedex.forEach(link => {
        link.addEventListener("click", (evento) => {
            if (!checarLogin()) {
                evento.preventDefault();
                mostrarPopupLogin("Você precisa estar logado para acessar a sua Pokédex.");
            }
        });
    });
}

function checarLogin() {
    const usuarioSessao = sessionStorage.getItem("usuario");
    if (usuarioSessao) {
        usuario = JSON.parse(usuarioSessao)
        return true;
    } else {
        return false;
    }
}

function deslogar() {
    sessionStorage.clear();
    location.href = "index.html";
}

function mostrarPopupLogin(mensagem = "Você precisa estar logado para acessar este recurso.") {
    let popup = document.getElementById("popup-login");
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "popup-login";
        popup.className = "d-flex justify-content-center align-items-center";
        popup.style.position = "fixed";
        popup.style.top = "0";
        popup.style.left = "0";
        popup.style.width = "100vw";
        popup.style.height = "100vh";
        popup.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
        popup.style.zIndex = "9999";

        popup.innerHTML = `
            <div class="bg-dark text-white p-5 rounded-4 text-center shadow-lg" style="max-width: 450px; width: 90%; border: 1px solid #333;">
                <h3 class="mb-3 fw-bold" style="color: #E3350D;">Atenção!</h3>
                <p class="mb-4 fs-5">${mensagem}</p>
                <div class="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mt-4">
                    <button class="btn btn-pokedex text-white fw-bold px-4 py-2" style="font-size: 1rem;" onclick="document.getElementById('popup-login').remove()">Fechar</button>
                    <a href="modulos/login/login.html" class="btn btn-pokedex text-white fw-bold px-4 py-2 text-center text-decoration-none" style="font-size: 1rem;">Entrar / Cadastrar</a>
                </div>
            </div>
        `;
        document.body.appendChild(popup);
    }
}
