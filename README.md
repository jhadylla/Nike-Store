# 👟 Nike Store

Site de vendas de tênis, meias e roupas da Nike, desenvolvido como projeto da **N2 – Responsividade e Frameworks** (IFMA). O projeto evolui o trabalho da N1 com foco em layout responsivo, design system próprio (Paleta Editorial: Preto, Creme e Dourado) e interatividade com JavaScript.

## 🔗 Links

* **Repositório:** [https://github.com/jhadylla/Nike-Store](https://github.com/jhadylla/Nike-Store)

## 🛠️ Tecnologias

* **HTML5 Semântico:** Estrutura com `<header>`, `<main>`, `<section>`, `<article>` e `<footer>`.
* **CSS3 Avançado:** Variáveis (Design System), Flexbox, Grid (via Bootstrap), animações (`@keyframes`) e transições.
* **Bootstrap 5.3 (CDN):** Framework base para grid, navbar, modais e utilitários.
* **JavaScript (Vanilla):** Manipulação de DOM, Arrays/Objetos, eventos (`addEventListener`), persistência de dados (`localStorage`) e validação de formulário.
* **Google Fonts:** Tipografia editorial (`Limelight` para títulos e `Libre Caslon Condensed` para texto).

## 📱 Responsividade

O layout foi construído com a abordagem *Mobile First* (via Bootstrap) e testado para se adaptar a três larguras principais:

| Dispositivo | Largura | Comportamento |
| :--- | :--- | :--- |
| **Celular** | até 576px | Cards em 1 coluna, menu hambúrguer (itens alinhados à esquerda), hero adaptado e gaveta de carrinho ocupando 100% da tela. |
| **Tablet** | ~768px | Cards em 2 colunas, menu expandido, hero com texto alinhado à esquerda. |
| **Desktop** | 1200px+ | Cards em 3 colunas, layout full-screen no Hero, carrossel lateral e carrinho lateral fixo (420px). |

* **Sem rolagem horizontal** em nenhuma largura (`overflow-x: clip`).
* **Imagens responsivas** (`img-fluid`) e com `loading="lazy"`.
* **Menu Sticky** com compensação de âncora (`scroll-padding-top`).

## ✨ Funcionalidades e Design System

* **Carrinho de Compras Funcional:** Sistema completo com adição de itens, alteração de quantidade, remoção e cálculo de total em tempo real.
* **Persistência de Dados:** O carrinho e a oferta relâmpago são salvos no `localStorage`. Se o usuário recarregar a página ou mudar de categoria, os itens não são perdidos.
* **Filtro de Produtos Dinâmico:** Os cards de produtos são gerados via JavaScript e podem ser filtrados por categoria (ex: Air Max, Dunk, Treino, Casual) sem recarregar a página.
* **Carrossel CSS Puro:** Animação infinita no Hero usando `@keyframes` e `transform: translateX`, sem JavaScript.
* **Micro-interações:** Hover nos cards (elevação e zoom na imagem), botões com efeito *pulse*, botão "Adicionado" em verde e transições suaves de cores.
* **Oferta Relâmpago (Híbrida):** Widget flutuante no canto da tela que abre via CSS (`:checked`), mas aplica e remove descontos reais nos preços via JavaScript.
* **Acessibilidade:** Respeito à preferência de movimento reduzido (`prefers-reduced-motion`), `alt` descritivo em todas as imagens, `aria-label` nos botões e contraste de cores validado (WCAG).
* **Paleta:** Preto (`#0a0a0a`), Creme (`#f4f1ea`) e Dourado (`#d4af37`).

## 📁 Estrutura do projeto

```text
Nike-Store/
├── index.html              # Página principal (Hero + Categorias + Oferta + Carrinho)
├── assets/                 # Recursos do projeto
│   ├── css/
│   │   └── style.css       # Design System, animações, overrides do Bootstrap e estilos do carrinho
│   ├── img/
│   │   └── produtos/       # Imagens dos produtos (.avif, .webp, .png)
│   └── js/
│       └── script.js       # Lógica do carrinho, filtros, oferta e validação
├── pages/                  # Páginas internas do site
│   ├── sapatos.html        # Catálogo de tênis
│   ├── meia.html           # Catálogo de meias
│   └── roupa.html          # Catálogo de roupas
└── README.md