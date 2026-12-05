const frases = [
  "Erro não é fracasso, é pista.",
  "Um pouco por dia vale mais que muito no domingo.",
  "Feito é melhor que perfeito."
];

const botao = document.getElementById("botao");
const frase = document.getElementById("frase");

botao.addEventListener("click", function () {
  const sorteio = Math.floor(Math.random() * frases.length);
  frase.textContent = frases[sorteio];
});
