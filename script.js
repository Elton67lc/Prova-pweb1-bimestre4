const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const assunto = document.getElementById("assunto");
const grupoQual = document.getElementById("grupoQual");
const qual = document.getElementById("qual");
const mensagem = document.getElementById("mensagem");
const telefone = document.getElementById("telefone");
const autorizo = document.getElementById("autorizo");
const sucesso = document.getElementById("sucesso");

function mostrarErro(campo, idErro, texto) {
    campo.classList.add("erro");
    document.getElementById(idErro).textContent = texto;
}

function limparErro(campo, idErro) {
    campo.classList.remove("erro");
    document.getElementById(idErro).textContent = "";
}

assunto.addEventListener("change", function recarregar
 () {
    if (assunto.value === "Outro") {
        grupoQual.classList.remove("escondido");
    } else {
        grupoQual.classList.add("escondido");
        qual.value = "";
        limparErro(qual, "erroQual");
    }
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let valido = true;
    sucesso.classList.add("escondido");

    limparErro(nome, "erroNome");
    if (nome.value.trim() === "") {
        mostrarErro(nome, "erroNome", "O campo Nome é obrigatório.");
        valido = false;
    } else if (nome.value.trim().length < 3) {
        mostrarErro(nome, "erroNome", "O Nome deve ter pelo menos 3 caracteres.");
        valido = false;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    limparErro(email, "erroEmail");
    if (email.value.trim() === "") {
        mostrarErro(email, "erroEmail", "O campo E-mail é obrigatório.");
        valido = false;
    } else if (!formatoEmail.test(email.value.trim())) {
        mostrarErro(email, "erroEmail", "E-mail inválido. Exemplo: nome@email.com");
        valido = false;
    }

    limparErro(assunto, "erroAssunto");
    if (assunto.value === "") {
        mostrarErro(assunto, "erroAssunto", "Escolha um Assunto.");
        valido = false;
    }

    limparErro(qual, "erroQual");
    if (assunto.value === "Outro" && qual.value.trim() === "") {
        mostrarErro(qual, "erroQual", "O campo Qual? é obrigatório.");
        valido = false;
    }

    const tamanho = mensagem.value.trim().length;
    limparErro(mensagem, "erroMensagem");
    if (tamanho < 10 || tamanho > 300) {
        mostrarErro(mensagem, "erroMensagem", "A Mensagem deve ter entre 10 e 300 caracteres.");
        valido = false;
    }

    const formatoTelefone = /^\(\d{2}\) \d{5}-\d{4}$/;
    limparErro(telefone, "erroTelefone");
    if (telefone.value.trim() !== "" && !formatoTelefone.test(telefone.value.trim())) {
        mostrarErro(telefone, "erroTelefone", "O Telefone deve estar no formato (99) 99999-9999.");
        valido = false;
    }

    limparErro(autorizo, "erroAutorizo");
    if (!autorizo.checked) {
        mostrarErro(autorizo, "erroAutorizo", "Marque a opção Autorizo contato.");
        valido = false;
    }

    if (valido) {
        sucesso.textContent = "Obrigado, " + nome.value.trim() + "! Sua mensagem foi enviada com sucesso.";
        sucesso.classList.remove("escondido");
        formulario.reset();
        grupoQual.classList.add("escondido");
    }
});
