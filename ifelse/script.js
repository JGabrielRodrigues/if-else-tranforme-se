function verificarIdade() {
    var idade = document.getElementById("idade").value;
    if (idade >= 18) {
        alert("Você é maior de idade.");
    } else {
        alert("Você é menor de idade.");
    } 
}

function verificarParImpar() {
    var numero = document.getElementById("numero").value;
    if (numero % 2 == 0) {
        alert("O número é par");
    } else {
        alert("O número é ímpar");
    }
}

function verificarNota() {
    var nota = document.getElementById("nota").value;
    if (nota >= 5) {
        alert("Aprovado");
    } else {
        alert("Reprovado");
    }
}

function verificarSenha() {
    var senha = document.getElementById("senha").value;
    if (senha == "40028922") {
        alert("Senha correta");
    } else {
        alert("Senha incorreta");
    }
}