// =========================================================
// MEU CÓDIGO: FILTRO POR CATEGORIA
// =========================================================
function ligarFiltroCategoria(idSelect, listaOriginal, idContainer) {
  const select = document.getElementById(idSelect);
  const container = document.getElementById(idContainer);

  if (!select || !container || typeof renderizarProdutos !== "function") {
    return;
  }

  select.addEventListener("change", () => {
    const categoriaSelecionada = select.value;

    if (categoriaSelecionada === "todos") {
      renderizarProdutos(listaOriginal, container);
      return;
    }

    const itensFiltrados = listaOriginal.filter(
      (produto) => produto.categoria === categoriaSelecionada
    );

    renderizarProdutos(itensFiltrados, container);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof meias !== "undefined") {
    ligarFiltroCategoria("filtro-meias", meias, "catalogo-meias");
  }

  if (typeof roupas !== "undefined") {
    ligarFiltroCategoria("filtro-roupas", roupas, "catalogo-roupas");
  }

  if (typeof sapatos !== "undefined") {
    ligarFiltroCategoria("filtro-sapatos", sapatos, "catalogo-sapatos");
  }
});