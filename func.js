const poeiraContainer = document.querySelector(".poeira-container");

function criarPoeira() {
  const poeira = document.createElement("div");
  poeira.classList.add("poeira");
  poeira.style.left = Math.random() * window.innerWidth + "px";
  poeira.style.animationDuration = (6 + Math.random() * 5) + "s";
  poeiraContainer.appendChild(poeira);

  setTimeout(() => poeira.remove(), 12000);
}

function criarVento() {
  const vento = document.createElement("div");
  vento.classList.add("vento");
  vento.style.top = Math.random() * window.innerHeight + "px";
  vento.style.animationDuration = (4 + Math.random() * 3) + "s";
  poeiraContainer.appendChild(vento);

  setTimeout(() => vento.remove(), 8000);
}

setInterval(criarPoeira, 2000);
setInterval(criarVento, 3000);
