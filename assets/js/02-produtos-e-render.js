// =========================================================
// MEU CÓDIGO: DADOS E RENDERIZAÇÃO DE PRODUTOS
// =========================================================
// // = comentário ignorado pelo navegador | ========================================================= = separador visual.

if (typeof meias === "undefined") {
  // if = "se" | typeof meias = descobre o tipo/existência de "meias" | === "undefined" = é igual a "ainda não existe/não foi criado" | { = abre o bloco.
  var meias = [
    // var = cria uma variável | meias = nome da lista | = = recebe | [ = abre um ARRAY (uma lista ordenada com vários itens).
    { nome: "Meia Nike Cano Alto", subtitulo: "Treino / Casual", preco: "R$ 59,99", imagem: "../assets/img/produtos/meia-canu-alto.avif", alt: "Meia Nike cano alto branca", categoria: "treino" },
    // { ... } = um OBJETO (caixinha com pares de chave: valor, tipo ficha de um produto) | nome, subtitulo, preco, imagem, alt, categoria = propriedades/campos | , = separa os itens da lista.
    { nome: "Kit Meias Nike Brancas", subtitulo: "Pack com 3 pares", preco: "R$ 89,99", imagem: "../assets/img/produtos/meia-branca-kit.jpg", alt: "Kit de meias Nike brancas", categoria: "kit" },
    // segundo objeto do array "meias".
    { nome: "Meia Nike Longa Branca", subtitulo: "Esportiva", preco: "R$ 69,99", imagem: "../assets/img/produtos/meia-longa.avif", alt: "Meia Nike longa branca", categoria: "treino" },
    // terceiro objeto do array "meias".
    { nome: "Meia Nike Preta Sapatilha", subtitulo: "Casual / Invisível", preco: "R$ 49,99", imagem: "../assets/img/produtos/meia-preta.avif", alt: "Meia Nike preta sapatilha", categoria: "casual" },
    // quarto objeto do array "meias".
    { nome: "Kit Meia Nike Preta (3 pares)", subtitulo: "Treino", preco: "R$ 99,99", imagem: "../assets/img/produtos/meia-preta2.avif", alt: "Kit de meias Nike pretas", categoria: "kit" },
    // quinto objeto do array "meias".
    { nome: "Meia Nike Preta Cano Alto", subtitulo: "Edição especial", preco: "R$ 79,99", imagem: "../assets/img/produtos/meia-preta-canu-alto.avif", alt: "Meia Nike preta cano alto", categoria: "casual" }
    // sexto objeto do array "meias" (sem vírgula no fim é permitido).
  ];
  // ]; = fecha o array e termina a instrução com ponto e vírgula.
}
// } = fecha o "if" das meias.

if (typeof roupas === "undefined") {
  // confere se a variável "roupas" ainda não existe.
  var roupas = [
    // cria o array (lista) chamado "roupas".
    { nome: "Kit Nike Treino", subtitulo: "Conjunto", preco: "R$ 249,99", imagem: "../assets/img/produtos/roupa-kit.avif", alt: "Kit de roupas Nike", categoria: "conjunto" },
    // objeto 1 de roupas.
    { nome: "Blusa Nike Branca", subtitulo: "Casual", preco: "R$ 129,99", imagem: "../assets/img/produtos/blusa-branca.avif", alt: "Blusa Nike branca", categoria: "casual" },
    // objeto 2 de roupas.
    { nome: "Blusa Nike Azul", subtitulo: "Casual", preco: "R$ 129,99", imagem: "../assets/img/produtos/blusa-azul.avif", alt: "Blusa Nike azul", categoria: "casual" },
    // objeto 3 de roupas.
    { nome: "Blusa Nike Cinza", subtitulo: "Treino", preco: "R$ 139,99", imagem: "../assets/img/produtos/blusa-cinza.avif", alt: "Blusa Nike cinza", categoria: "treino" },
    // objeto 4 de roupas.
    { nome: "Conjunto Nike Vinho", subtitulo: "Casual", preco: "R$ 299,99", imagem: "../assets/img/produtos/roupa-vinho.avif", alt: "Conjunto Nike vinho", categoria: "conjunto" },
    // objeto 5 de roupas.
    { nome: "Shorts Nike", subtitulo: "Treino", preco: "R$ 119,99", imagem: "../assets/img/produtos/shot.avif", alt: "Shorts Nike", categoria: "treino" }
    // objeto 6 de roupas.
  ];
  // fecha o array "roupas".
}
// fecha o "if" das roupas.

if (typeof sapatos === "undefined") {
  // confere se a variável "sapatos" ainda não existe.
  var sapatos = [
    // cria o array (lista) chamado "sapatos".
    { nome: "Tênis Nike Air Max Excee Masculino", subtitulo: "Casual", preco: "R$ 459,99", imagem: "../assets/img/produtos/sapato-verde.avif", alt: "Tênis Nike Air Max Excee verde", categoria: "airmax" },
    // objeto 1 de sapatos.
    { nome: "Tênis Nike Gamma Force Feminino", subtitulo: "Casual", preco: "R$ 349,99", imagem: "../assets/img/produtos/sapato-branco.avif", alt: "Tênis Nike Gamma Force branco", categoria: "classicos" },
    // objeto 2 de sapatos.
    { nome: "Tênis Nike Air Max 90 Masculino", subtitulo: "Casual", preco: "R$ 579,99", imagem: "../assets/img/produtos/sapato-preto.avif", alt: "Tênis Nike Air Max 90 preto", categoria: "airmax" },
    // objeto 3 de sapatos.
    { nome: "Tênis Nike Air Force 1", subtitulo: "Casual / Edição especial", preco: "R$ 549,99", imagem: "../assets/img/produtos/sapato-laranja.avif", alt: "Tênis Nike Air Force 1 laranja", categoria: "classicos" },
    // objeto 4 de sapatos.
    { nome: "Nike Dunk Low Feminino", subtitulo: "Casual / Marrom", preco: "R$ 709,99", imagem: "../assets/img/produtos/Sapato-Marrom.webp", alt: "Tênis Nike Dunk Low marrom", categoria: "dunk" },
    // objeto 5 de sapatos.
    { nome: "Tênis Nike Dunk Low Branco e Cinza", subtitulo: "Casual", preco: "R$ 629,99", imagem: "../assets/img/produtos/shopping.webp", alt: "Tênis Nike Dunk Low branco e cinza", categoria: "dunk" }
    // objeto 6 de sapatos.
  ];
  // fecha o array "sapatos".
}
// fecha o "if" dos sapatos.

if (typeof renderizarProdutos === "undefined") {
  // if = "se" | typeof renderizarProdutos === "undefined" = se a função "renderizarProdutos" ainda não existe, cria ela aqui.
  function renderizarProdutos(lista, container) {
    // function = cria uma função | renderizarProdutos = nome da função | (lista, container) = recebe uma lista de produtos e o elemento onde vai colocar os cards.
    if (!container) return;
    // if = "se" | !container = se não achou o container na página | return; = para e sai da função na hora (evita erro).
    container.innerHTML = "";
    // container = local na tela | .innerHTML = o conteúdo HTML dentro dele | = "" = limpa tudo que tinha dentro antes de desenhar de novo.

    for (const item of lista) {
      // for = repetição | const item = caixinha para cada produto | of = "dentro de" | lista = o array percorrido | { = começa a repetição para cada item.
      const col = document.createElement("div");
      // const col = caixinha fixa | document.createElement("div") = cria uma nova tag <div> no HTML do zero.
      col.className = "col";
      // col.className = define as classes CSS dessa <div> | "col" = classe de coluna do Bootstrap.

      const article = document.createElement("article");
      // const article = caixinha fixa | document.createElement("article") = cria uma nova tag <article> (bloco semântico para o card).
      article.className = "card card-premium h-100";
      // define as classes visuais do card ("card", "card-premium" e "h-100" para ocupar 100% da altura).

      const imgBox = document.createElement("div");
      // cria uma <div> para envolver a imagem.
      imgBox.className = "img-box p-3 text-center";
      // img-box = classe do estilo | p-3 = espaçamento interno | text-center = centraliza o conteúdo.

      const img = document.createElement("img");
      // document.createElement("img") = cria uma tag de imagem <img>.
      img.src = item.imagem;
      // img.src = define o caminho/arquivo da imagem | item.imagem = pega o valor "imagem" daquele produto.
      img.className = "img-fluid";
      // img-fluid = classe do Bootstrap que faz a imagem se adaptar ao tamanho da tela sem estourar.
      img.alt = item.alt;
      // img.alt = texto alternativo da imagem (acessibilidade e caso a imagem não carregue) | item.alt = pega o "alt" do produto.
      img.loading = "lazy";
      // img.loading = "lazy" = carregamento preguiçoso (só carrega a imagem quando ela chega perto de aparecer na tela).
      imgBox.append(img);
      // imgBox.append(img) = coloca a <img> dentro da <div> imgBox.

      const cardBody = document.createElement("div");
      // cria uma <div> para o corpo do card (textos e botão).
      cardBody.className = "card-body px-3 pt-3 d-flex flex-column";
      // card-body = corpo do card | px-3 = padding nas laterais | pt-3 = padding em cima | d-flex flex-column = organiza os filhos em coluna vertical.

      const titulo = document.createElement("h2");
      // document.createElement("h2") = cria uma tag de título <h2>.
      titulo.className = "card-title h6 mb-1";
      // classes de estilo do título e margem inferior pequena (mb-1).
      titulo.textContent = item.nome;
      // titulo.textContent = coloca o texto dentro do <h2> de forma segura | item.nome = nome do produto.

      const sub = document.createElement("p");
      // document.createElement("p") = cria uma tag de parágrafo <p>.
      sub.className = "text-secondary small mb-2";
      // cor secundária, letra pequena (small) e margem embaixo (mb-2).
      sub.textContent = item.subtitulo;
      // coloca o subtítulo do produto dentro do <p>.

      const preco = document.createElement("p");
      // cria outro parágrafo <p> para o preço.
      preco.className = "preco fw-bold mb-2 mt-auto";
      // preco = classe customizada | fw-bold = negrito | mb-2 = margem embaixo | mt-auto = empurra o preço para baixo dentro da coluna flex.
      preco.textContent = item.preco;
      // coloca o preço do produto dentro do <p>.

      const botao = document.createElement("button");
      // document.createElement("button") = cria uma tag de botão <button>.
      botao.type = "button";
      // botao.type = "button" = diz que é um botão comum (não envia formulário sozinho).
      botao.className = "btn btn-pedir w-100";
      // btn = botão Bootstrap | btn-pedir = estilo próprio do botão | w-100 = largura de 100%.
      botao.textContent = "Pedir";
      // escreve a palavra "Pedir" dentro do botão.

      cardBody.append(titulo, sub, preco, botao);
      // cardBody.append(...) = coloca titulo, sub, preco e botao dentro de cardBody, nessa ordem.
      article.append(imgBox, cardBody);
      // article.append(...) = coloca imgBox e cardBody dentro de article.
      col.append(article);
      // col.append(article) = coloca article dentro da coluna col.
      container.append(col);
      // container.append(col) = coloca a coluna pronta dentro do elemento da página (ex: #catalogo-sapatos).
    }
    // fecha o laço for...of.
  }
  // fecha a função renderizarProdutos.
}
// fecha o "if" de renderizarProdutos.

const elMeias = document.getElementById("catalogo-meias");
// const elMeias = caixinha fixa | document.getElementById("catalogo-meias") = busca no HTML o elemento com id="catalogo-meias".
const elRoupas = document.getElementById("catalogo-roupas");
// busca no HTML o elemento com id="catalogo-roupas".
const elSapatos = document.getElementById("catalogo-sapatos");
// busca no HTML o elemento com id="catalogo-sapatos".

if (elMeias && elMeias.children.length === 0) renderizarProdutos(meias, elMeias);
// if = "se" | elMeias = existe esse elemento? | && = "E" | elMeias.children.length === 0 = ele ainda não tem filhos dentro (está vazio)? | se sim, desenha as meias nele.
if (elRoupas && elRoupas.children.length === 0) renderizarProdutos(roupas, elRoupas);
// se "catalogo-roupas" existe e está vazio, desenha as roupas nele.
if (elSapatos && elSapatos.children.length === 0) renderizarProdutos(sapatos, elSapatos);
// se "catalogo-sapatos" existe e está vazio, desenha os sapatos nele.