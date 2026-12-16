const prompt = require("prompt-sync") ();

let nome = prompt ("Nome do jogador: ");
let pontuacao = Number(prompt ("Pontuação: "));
let pontuacaoMinima = 1000;

console.groupCollapsed("Analisando perfil...");

if(pontuacao >= pontuacaoMinima) {
    console.log (" APROVADO!!!" + nome + " Tem nível para equipe principal.");
}else {
    let pontosFaltantes = pontuacaoMinima - pontuacao;
    console.log ("Reprovado: " + nome + " não atingiu a pontuação mínima. Faltaram " + pontosFaltantes + " pontos para aprovação.");
}

