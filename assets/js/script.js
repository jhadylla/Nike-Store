// =========================================================
// 1. CONFIGURAÇÕES E ESTADO GLOBAL
// =========================================================
const DESCONTO = 30;
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

let ofertaAtiva = false;
let carrinho = [];

try {
  ofertaAtiva = Number(localStorage.getItem("ofertaFim")) > Date.now();
  carrinho = JSON.parse(localStorage.getItem("oc-carrinho") || "[]");
} catch (e) {}

// =========================================================
// 2. DADOS DOS PRODUTOS
// =========================================================
const meias = [
  { id: 1, nome: "Meia Nike Cano Alto", subtitulo: "Treino / Casual", preco: 59.99, imagem: "../assets/img/produtos/meia-canu-alto.avif", alt: "Meia Nike cano alto branca", categoria: "treino" },
  { id: 2, nome: "Kit Meias Nike Brancas", subtitulo: "Pack com 3 pares", preco: 89.99, imagem: "../assets/img/produtos/meia-branca-kit.jpg", alt: "Kit de meias Nike brancas", categoria: "kit" },
  { id: 3, nome: "Meia Nike Longa Branca", subtitulo: "Esportiva", preco: 69.99, imagem: "../assets/img/produtos/meia-longa.avif", alt: "Meia Nike longa branca", categoria: "treino" },
  { id: 4, nome: "Meia Nike Preta Sapatilha", subtitulo: "Casual / Invisível", preco: 49.99, imagem: "../assets/img/produtos/meia-preta.avif", alt: "Meia Nike preta sapatilha", categoria: "casual" },
  { id: 5, nome: "Kit Meia Nike Preta (3 pares)", subtitulo: "Treino", preco: 99.99, imagem: "../assets/img/produtos/meia-preta2.avif", alt: "Kit de meias Nike pretas", categoria: "kit" },
  { id: 6, nome: "Meia Nike Preta Cano Alto", subtitulo: "Edição especial", preco: 79.99, imagem: "../assets/img/produtos/meia-preta-canu-alto.avif", alt: "Meia Nike preta cano alto", categoria: "casual" }
];

const roupas = [
  { id: 7, nome: "Kit Nike Treino", subtitulo: "Conjunto", preco: 249.99, imagem: "../assets/img/produtos/roupa-kit.avif", alt: "Kit de roupas Nike", categoria: "conjunto" },
  { id: 8, nome: "Blusa Nike Branca", subtitulo: "Casual", preco: 129.99, imagem: "../assets/img/produtos/blusa-branca.avif", alt: "Blusa Nike branca", categoria: "casual" },
  { id: 9, nome: "Blusa Nike Azul", subtitulo: "Casual", preco: 129.99, imagem: "../assets/img/produtos/blusa-azul.avif", alt: "Blusa Nike azul", categoria: "casual" },
  { id: 10, nome: "Blusa Nike Cinza", subtitulo: "Treino", preco: 139.99, imagem: "../assets/img/produtos/blusa-cinza.avif", alt: "Blusa Nike cinza", categoria: "treino" },
  { id: 11, nome: "Conjunto Nike Vinho", subtitulo: "Casual", preco: 299.99, imagem: "../assets/img/produtos/roupa-vinho.avif", alt: "Conjunto Nike vinho", categoria: "conjunto" },
  { id: 12, nome: "Shorts Nike", subtitulo: "Treino", preco: 119.99, imagem: "../assets/img/produtos/shot.avif", alt: "Shorts Nike", categoria: "treino" }
];

const sapatos = [
  { id: 13, nome: "Tênis Nike Air Max Excee Masculino", subtitulo: "Casual", preco: 459.99, imagem: "../assets/img/produtos/sapato-verde.avif", alt: "Tênis Nike Air Max Excee verde", categoria: "airmax" },
  { id: 14, nome: "Tênis Nike Gamma Force Feminino", subtitulo: "Casual", preco: 349.99, imagem: "../assets/img/produtos/sapato-branco.avif", alt: "Tênis Nike Gamma Force branco", categoria: "classicos" },
  { id: 15, nome: "Tênis Nike Air Max 90 Masculino", subtitulo: "Casual", preco: 579.99, imagem: "../assets/img/produtos/sapato-preto.avif", alt: "Tênis Nike Air Max 90 preto", categoria: "airmax" },
  { id: 16, nome: "Tênis Nike Air Force 1", subtitulo: "Casual / Edição especial", preco: 549.99, imagem: "../assets/img/produtos/sapato-laranja.avif", alt: "Tênis Nike Air Force 1 laranja", categoria: "classicos" },
  { id: 17, nome: "Nike Dunk Low Feminino", subtitulo: "Casual / Marrom", preco: 709.99, imagem: "../assets/img/produtos/Sapato-Marrom.webp", alt: "Tênis Nike Dunk Low marrom", categoria: "dunk" },
  { id: 18, nome: "Tênis Nike Dunk Low Branco e Cinza", subtitulo: "Casual", preco: 629.99, imagem: "../assets/img/produtos/shopping.webp", alt: "Tênis Nike Dunk Low branco e cinza", categoria: "dunk" }
];

// =========================================================
// 3. FUNÇÕES DE PREÇO E DESCONTO
// =========================================================
function getPrecoFinal(preco) {
  return ofertaAtiva ? preco * (1 - DESCONTO / 100) : preco;
}

function formatarPrecoHTML(precoOriginal) {
  if (ofertaAtiva) {
    const valorComDesconto = precoOriginal * (1 - DESCONTO / 100);
    return `
      <s class="text-secondary me-2">${moeda.format(precoOriginal)}</s>
      <strong style="color: var(--nike-dourado-escuro);">${moeda.format(valorComDesconto)}</strong>
      <span class="badge text-bg-warning ms-2">-${DESCONTO}%</span>
    `;
  }
  return moeda.format(precoOriginal);
}

// =========================================================
// 4. RENDERIZAÇÃO DOS CARDS
// =========================================================
function renderizarProdutos(lista, container) {
  if (!container) return;
  container.innerHTML = "";

  for (const item of lista) {
    const col = document.createElement("div");
    col.className = "col";

    const article = document.createElement("article");
    article.className = "card card-premium h-100";

    const imgBox = document.createElement("div");
    imgBox.className = "img-box p-3 text-center";
    const img = document.createElement("img");
    img.src = item.imagem;
    img.className = "img-fluid";
    img.alt = item.alt;
    img.loading = "lazy";
    imgBox.append(img);

    const cardBody = document.createElement("div");
    cardBody.className = "card-body px-3 pt-3 d-flex flex-column";

    const titulo = document.createElement("h2");
    titulo.className = "card-title h6 mb-1";
    titulo.textContent = item.nome;

    const sub = document.createElement("p");
    sub.className = "text-secondary small mb-2";
    sub.textContent = item.subtitulo;

    const preco = document.createElement("p");
    preco.className = "preco fw-bold mb-2 mt-auto";
    preco.innerHTML = formatarPrecoHTML(item.preco);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn btn-pedir w-100";
    botao.textContent = "Pedir";
    botao.addEventListener("click", () => {
      adicionarAoCarrinho(item.id);
      botao.textContent = "Adicionado!";
      botao.classList.add("adicionado");
      setTimeout(() => {
        botao.textContent = "Pedir";
        botao.classList.remove("adicionado");
      }, 1200);
    });

    cardBody.append(titulo, sub, preco, botao);
    article.append(imgBox, cardBody);
    col.append(article);
    container.append(col);
  }
}

function atualizarTudo() {
  const cMeias = document.getElementById("catalogo-meias");
  const cRoupas = document.getElementById("catalogo-roupas");
  const cSapatos = document.getElementById("catalogo-sapatos");
  
  if (cMeias) renderizarProdutos(meias, cMeias);
  if (cRoupas) renderizarProdutos(roupas, cRoupas);
  if (cSapatos) renderizarProdutos(sapatos, cSapatos);
}

// =========================================================
// 5. CARRINHO
// =========================================================
const btnCarrinho = document.getElementById("btnCarrinho");
const carrinhoPainel = document.getElementById("carrinhoPainel");
const carrinhoFundo = document.getElementById("carrinhoFundo");
const btnFecharCarrinho = document.getElementById("btnFecharCarrinho");
const itensCarrinho = document.getElementById("itensCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const valorTotal = document.getElementById("valorTotal");
const linhaEconomia = document.getElementById("linhaEconomia");
const valorEconomia = document.getElementById("valorEconomia");

function salvarCarrinho() {
  try { localStorage.setItem("oc-carrinho", JSON.stringify(carrinho)); } catch (e) {}
  renderizarCarrinho();
}

function abrirCarrinho(abrir) {
  if (!carrinhoPainel) return;
  carrinhoPainel.classList.toggle("aberto", abrir);
  carrinhoFundo.classList.toggle("visivel", abrir);
  carrinhoPainel.inert = !abrir;
  if (btnCarrinho) btnCarrinho.setAttribute("aria-expanded", String(abrir));
}

if (btnCarrinho) btnCarrinho.addEventListener("click", () => abrirCarrinho(!carrinhoPainel.classList.contains("aberto")));
if (btnFecharCarrinho) btnFecharCarrinho.addEventListener("click", () => abrirCarrinho(false));
if (carrinhoFundo) carrinhoFundo.addEventListener("click", () => abrirCarrinho(false));

function adicionarAoCarrinho(id) {
  const item = carrinho.find(i => i.id === id);
  if (item) {
    item.qtd += 1;
  } else {
    carrinho.push({ id, qtd: 1 });
  }
  salvarCarrinho();
}

function alterarQuantidade(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) carrinho = carrinho.filter(i => i.id !== id);
  salvarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter(i => i.id !== id);
  salvarCarrinho();
}

function renderizarCarrinho() {
  if (!itensCarrinho) return;
  itensCarrinho.innerHTML = "";
  let total = 0;
  let economia = 0;
  let quantidade = 0;

  const todosProdutos = [...meias, ...roupas, ...sapatos];

  for (const item of carrinho) {
    const produto = todosProdutos.find(p => p.id === item.id);
    if (!produto) continue;

    const unitario = getPrecoFinal(produto.preco);
    total += unitario * item.qtd;
    economia += (produto.preco - unitario) * item.qtd;
    quantidade += item.qtd;

    const linha = document.createElement("li");
    linha.className = "carrinho-item";

    const img = document.createElement("img");
    img.src = produto.imagem;
    img.className = "carrinho-img";
    img.alt = produto.alt;

    const info = document.createElement("div");
    info.className = "carrinho-info";
    
    const nome = document.createElement("p");
    nome.className = "carrinho-nome mb-1";
    nome.textContent = produto.nome;
    info.append(nome);

    const preco = document.createElement("p");
    preco.className = "mb-2 small";
    if (ofertaAtiva) {
      const s = document.createElement("s");
      s.className = "text-secondary me-2";
      s.textContent = moeda.format(produto.preco);
      preco.append(s);
    }
    const strong = document.createElement("span");
    strong.className = "fw-bold";
    strong.textContent = moeda.format(unitario);
    preco.append(strong);
    info.append(preco);

    const controles = document.createElement("div");
    controles.className = "carrinho-controles";

    const btnMenos = document.createElement("button");
    btnMenos.type = "button";
    btnMenos.className = "btn-qtd";
    btnMenos.textContent = "−";
    btnMenos.onclick = () => alterarQuantidade(produto.id, -1);

    const qtd = document.createElement("span");
    qtd.className = "carrinho-qtd";
    qtd.textContent = item.qtd;

    const btnMais = document.createElement("button");
    btnMais.type = "button";
    btnMais.className = "btn-qtd";
    btnMais.textContent = "+";
    btnMais.onclick = () => alterarQuantidade(produto.id, 1);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Remover";
    btnRemover.onclick = () => removerDoCarrinho(produto.id);

    controles.append(btnMenos, qtd, btnMais, btnRemover);
    info.append(controles);

    linha.append(img, info);
    itensCarrinho.append(linha);
  }

  if (quantidade === 0) {
    itensCarrinho.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';
  }

  if (contadorCarrinho) contadorCarrinho.textContent = quantidade;
  if (valorTotal) valorTotal.textContent = moeda.format(total);
  
  if (linhaEconomia && valorEconomia) {
    linhaEconomia.hidden = economia <= 0;
    valorEconomia.textContent = moeda.format(economia);
  }
}

// =========================================================
// 6. OFERTA RELÂMPAGO (Ativar e Desativar)
// =========================================================
const btnOferta = document.getElementById("ofertaBtn");
if (btnOferta) {
  btnOferta.addEventListener("click", (e) => {
    e.preventDefault();

    if (ofertaAtiva) {
      ofertaAtiva = false;
      try { localStorage.removeItem("ofertaFim"); } catch (err) {}
      
      btnOferta.textContent = "Aproveitar agora";
      btnOferta.classList.replace("btn-success", "btn-pedir");
    } else {
      ofertaAtiva = true;
      try { localStorage.setItem("ofertaFim", Date.now() + (15 * 60 * 1000)); } catch (err) {}
      
      btnOferta.textContent = "Remover desconto";
      btnOferta.classList.replace("btn-pedir", "btn-success");
    }
    
    const checkbox = document.getElementById("toggle-oferta");
    if (checkbox) checkbox.checked = false;
    
    atualizarTudo();
    renderizarCarrinho();
  });
}

// =========================================================
// 7. FORMULÁRIO DE PEDIDO
// =========================================================
const formPedido = document.getElementById("formPedido");
if (formPedido) {
  formPedido.addEventListener("submit", (e) => {
    e.preventDefault();
    const mensagem = document.getElementById("mensagemPedido");
    if (carrinho.length === 0) {
      mensagem.className = "alert alert-warning py-2 small";
      mensagem.textContent = "Adicione itens ao carrinho antes de finalizar.";
      return;
    }
    mensagem.className = "alert alert-success py-2 small";
    mensagem.textContent = "Compra finalizada com sucesso! (Simulação)";
    carrinho = [];
    salvarCarrinho();
    setTimeout(() => abrirCarrinho(false), 2000);
  });
}

// =========================================================
// 8. INICIALIZAÇÃO
// =========================================================
atualizarTudo();
renderizarCarrinho();

if (btnOferta && ofertaAtiva) {
  btnOferta.textContent = "Remover desconto";
  btnOferta.classList.replace("btn-pedir", "btn-success");
}