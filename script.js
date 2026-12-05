function curtir(botao) {
  const contador = botao.querySelector("span");
  let valorAtual = parseInt(contador.textContent);
  contador.textContent = valorAtual + 1;
}

function alternarModoEscuro() {
  const corpo = document.body;
  const botao = document.getElementById("btnModoEscuro");

  corpo.classList.toggle("dark-mode");

  if (corpo.classList.contains("dark-mode")) {
    botao.textContent = "☀️ Modo Claro";
  } else {
    botao.textContent = "🌙 Modo Escuro";
  }
}