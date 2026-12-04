// =========================================================
// MEU CÓDIGO: MENU HAMBÚRGUER
// =========================================================
// // = comentário (o navegador ignora). ========================================================= = tracinhos para separar visualmente.

const btnMenu = document.querySelector(".navbar-toggler");
// const = cria caixinha fixa | btnMenu = nome da caixinha 
// | = = recebe | document = página inteira 
// | .querySelector = acha o 1º item 
// | (".navbar-toggler") = texto com ponto indicando classe CSS do botão do menu.

const menuNav = document.getElementById("menu");
// const = caixinha fixa | menuNav = nome para o menu | = = recebe | document.getElementById = acha o item pelo id | ("menu") = id="menu" no HTML (sem #).

if (btnMenu && menuNav) {
  // if = "se" | ( ... ) = condição | btnMenu = existe o botão?
  //  | && = "E" | menuNav = existe o menu? | { = abre o bloco se tudo for verdade.

  btnMenu.addEventListener("click", () => {
    // btnMenu = botão | .addEventListener = coloca um "vigia" de evento 
    // | "click" = clique | , = separa | () => = função curta "faz isso aqui" 
    // | { = começa o que roda no clique.

    menuNav.classList.toggle("show");
    // menuNav = menu | .classList = lista de classes CSS 
    // | .toggle = liga/desliga como interruptor 
    // | ("show") = classe que mostra/esconde o menu.

    const aberto = menuNav.classList.contains("show");
    // const aberto = caixinha fixa para guardar true ou false
    //| menuNav.classList.contains("show") = pergunta se o menu tem a classe "show" agora.

    btnMenu.setAttribute("aria-expanded", String(aberto));
    // btnMenu = botão | .setAttribute = coloca ou muda um atributo no HTML 
    // | "aria-expanded" = aviso de acessibilidade se está aberto 
    // | String(aberto) = vira texto "true" ou "false".
  });
  // }); = fecha o addEventListener e termina a instrução.
}
// } = fecha o bloco do if.