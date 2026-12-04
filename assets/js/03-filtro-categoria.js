// =========================================================
// MEU CÓDIGO: FILTRO POR CATEGORIA
// =========================================================
// // = lembrete para humanos (o navegador ignora) | ========================================================= = separador visual.

function ligarFiltroCategoria(idSelect, listaOriginal, idContainer) {
  // function = cria uma "receita" de código | ligarFiltroCategoria = nome dessa receita | (idSelect, listaOriginal, idContainer) = informações que ela recebe ao ser chamada | { = abre a receita.

  const select = document.getElementById(idSelect);
  // const select = caixinha fixa | document.getElementById(idSelect) = busca no HTML a caixinha de seleção (<select>) com esse id.

  const container = document.getElementById(idContainer);
  // const container = caixinha fixa | document.getElementById(idContainer) = busca no HTML o espaço onde os cards aparecem.

  if (!select || !container || typeof renderizarProdutos !== "function") {
    // if = "se" | ! = "não" | || = "OU" | !== "diferente de" | se faltar o select, OU faltar o container, OU renderizarProdutos não existir...
    return;
    // return = para tudo aqui e sai da receita (evita erro se essa parte não existir na página aberta).
  }

  select.addEventListener("change", () => {
    // select = caixinha de escolha | .addEventListener("change", ...) = vigia que roda toda vez que alguém troca a opção escolhida | () => { = abre o que vai acontecer na troca.

    const categoriaSelecionada = select.value;
    // const categoriaSelecionada = caixinha que guarda a opção escolhida agora | select.value = o valor (value) da opção selecionada.

    if (categoriaSelecionada === "todos") {
      // if = "se" | === = "é exatamente igual a" | "todos" = opção de mostrar todos os itens.
      renderizarProdutos(listaOriginal, container);
      // renderizarProdutos(...) = chama a função que desenha os cards na tela | listaOriginal = lista completa | container = local na tela.
      return;
      // return = encerra aqui porque já mostrou todos os produtos.
    }

    const itensFiltrados = listaOriginal.filter(
      // const itensFiltrados = guarda a lista nova só com o que combinou | listaOriginal.filter(...) = separa da lista original apenas os itens que passarem no teste.
      (produto) => produto.categoria === categoriaSelecionada
      // (produto) = cada produto olhado por vez | => = "onde" | produto.categoria === categoriaSelecionada = só fica quem tem a mesma categoria escolhida.
    );

    renderizarProdutos(itensFiltrados, container);
    // renderizarProdutos(itensFiltrados, container) = redesenha a tela mostrando só os produtos filtrados.
  });
  // }); = fecha o vigia de mudança ("change").
}
// } = fecha a função ligarFiltroCategoria.

document.addEventListener("DOMContentLoaded", () => {
  // document = página inteira | .addEventListener("DOMContentLoaded", ...) = espera todo o HTML carregar antes de rodar o que está dentro.

  if (typeof meias !== "undefined") {
    // if = "se" | typeof meias !== "undefined" = a lista "meias" existe nesta página?
    ligarFiltroCategoria("filtro-meias", meias, "catalogo-meias");
    // liga o filtro das meias usando o select "filtro-meias", a lista meias e o espaço "catalogo-meias".
  }

  if (typeof roupas !== "undefined") {
    // a lista "roupas" existe nesta página?
    ligarFiltroCategoria("filtro-roupas", roupas, "catalogo-roupas");
    // liga o filtro das roupas usando o select "filtro-roupas", a lista roupas e o espaço "catalogo-roupas".
  }

  if (typeof sapatos !== "undefined") {
    // a lista "sapatos" existe nesta página?
    ligarFiltroCategoria("filtro-sapatos", sapatos, "catalogo-sapatos");
    // liga o filtro dos sapatos usando o select "filtro-sapatos", a lista sapatos e o espaço "catalogo-sapatos".
  }
});
// }); = fecha o bloco que espera o HTML carregar.