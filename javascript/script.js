function enviarFormulario(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let idade = document.getElementById("idade").value;

    let sabor = document.getElementById("sabor");
    let saborSelecionado = sabor.options[sabor.selectedIndex].text;

    let doce = document.getElementById("doce").checked ? "Sim" : "Não";
    let mensagem = document.getElementById("mensagem").value;

    let retorno = "Olá, " + nome + ", confira os dados informados:";

    document.getElementById("resposta").innerText = retorno;
    document.getElementById("pNome").innerText = "Nome: " + nome;
    document.getElementById("pEmail").innerText = "Email: " + email;
    document.getElementById("pIdade").innerText = "Idade: " + idade;
    document.getElementById("pSabor").innerText = "Sabor favorito: " + saborSelecionado;
    document.getElementById("pDoce").innerText = "Gosta de pizza doce: " + doce;
    document.getElementById("pMensagem").innerText = "Mensagem: " + mensagem;
}
