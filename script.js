// Mensagem motivacional aleatória
const mensagens = [
  "Você é capaz de mudar seus hábitos!",
  "Cada pequeno passo conta!",
  "Cuidar de si mesmo é o primeiro passo para o sucesso.",
  "Seja constante, não perfeito.",
  "Seu corpo e sua mente agradecem!"
];

window.addEventListener("load", () => {
  const msg = mensagens[Math.floor(Math.random() * mensagens.length)];
  alert(msg);
});
