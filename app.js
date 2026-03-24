let numeroSecreto = geraNumeroAleatorio();

// FUNÇÃO COM PARAMENTRO
function exibirtextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

exibirtextoNaTela("h1","Jogo do número Secreto");
exibirtextoNaTela("p","Escolha um número entre 1 e 10");

// FUNÇÃO SEM PARAMETRO
function verificarChute() {
    let chute = document.querySelector("input").value;
    console.log(chute == numeroSecreto);
};

// FUNÇÃO SEM PARAMETRO COM RETORNO
function geraNumeroAleatorio () {
   return parseInt(Math.random() * 10 + 1);
};