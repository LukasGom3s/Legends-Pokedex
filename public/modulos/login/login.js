let usuario = null;
async function fetchUsuarios() {
    try {
        const resposta = await fetch('http://localhost:3000/usuarios');
        const usuarios = await resposta.json();
        console.log(usuarios);
        return usuarios;
    } catch (erro) {
        console.log("Falha ao exibir os dados:", erro);
    }
}

async function logarUsuario(login, senha) {
    let listaUsuarios = await fetchUsuarios();
    let usuarioObj = listaUsuarios.find(user => (login === user.user) && (senha === user.senha));
    console.log(usuarioObj);
    if (!usuarioObj) {
        return false;
    } else {
        sessionStorage.setItem("usuario", JSON.stringify(usuarioObj));
        return true;
    }
}

document.getElementById("formLogin").addEventListener("submit", async () => {
    event.preventDefault();
    const login = document.getElementById("inputUsuario").value;
    const senha = document.getElementById("inputSenha").value;
    const warn = document.getElementById("warnLogin");
    warn.innerHTML = "";
    const loginSucesso = await logarUsuario(login, senha);
    if (loginSucesso) {
        location.href = "../../index.html";
        warn.innerHTML = "<p>Login realizado com sucesso.<p>"
    } else {
        warn.innerHTML = "<p>Senha ou incorretos.<p>"
    }
})



