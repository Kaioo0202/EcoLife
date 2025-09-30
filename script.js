// Seleciona o elemento HTML com a classe ".menu", que é o ícone do hambúrguer.
const menu = document.querySelector(".menu");
const navMenu = document.querySelector(".nav-menu");
// Adiciona um "ouvinte de evento" de clique ao ícone do menu.
// Sempre que o ícone for clicado, a função dentro dele será executada.

menu.addEventListener("click", () => {
    // A propriedade "classList.toggle" adiciona ou remove a classe "ativo".
  // Isso é o que muda o ícone do hambúrguer para um "X" e vice-versa no CSS.
  menu.classList.toggle("ativo");   // muda o ícone hamburguer ↔ X
  navMenu.classList.toggle("ativo"); // abre/fecha o menu
});
