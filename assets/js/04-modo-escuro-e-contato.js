// =========================================================
// MEU CÓDIGO: MODO ESCURO (LOGO)
// =========================================================

const logoNike = document.getElementById("logo");

// Função que liga ou desliga a classe "modo-escuro" na tag <html>
function aplicarTema(escuro) {
  document.documentElement.classList.toggle("modo-escuro", escuro);
}

// Verifica se o usuário já escolheu um tema antes (salvo no navegador)
let temaSalvo = null;
try { 
  temaSalvo = localStorage.getItem("tema"); 
} catch (e) { /* ignora erros */ }

// Verifica se o sistema operacional do usuário prefere o modo escuro
const prefereEscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

// Define qual tema iniciar (o salvo, ou o do sistema, ou o claro)
const iniciarEscuro = temaSalvo === "escuro" || (!temaSalvo && prefereEscuro);
aplicarTema(iniciarEscuro);

// Evento de clique no Logo para alternar o tema
if (logoNike) {
  logoNike.addEventListener("click", (e) => {
    e.preventDefault(); // Impede de recarregar a página
    
    // Inverte o tema atual
    const escuro = !document.documentElement.classList.contains("modo-escuro");
    
    // Aplica o novo tema
    aplicarTema(escuro);
    
    // Salva a escolha do usuário no navegador para as próximas páginas
    try { 
      localStorage.setItem("tema", escuro ? "escuro" : "claro"); 
    } catch (e) { /* ignora erros */ }
  });
}

/* ---------- 2) Formulário de Contato com validação ---------- */
const formContato = document.getElementById("formContato");

if (formContato) {
  const campoNome = document.getElementById("nome");
  const campoEmail = document.getElementById("email");
  const campoMsg = document.getElementById("mensagem");
  const contador = document.getElementById("contador");
  const retorno = document.getElementById("retornoForm");

  function mostrarErro(campo, texto) {
    const aviso = document.getElementById("erro-" + campo.id);
    aviso.textContent = texto;
    campo.classList.toggle("is-invalid", texto !== "");
    return texto === "";
  }

  campoMsg.addEventListener("input", () => {
    contador.textContent = campoMsg.value.length + "/" + campoMsg.maxLength;
  });

  formContato.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const msg = campoMsg.value.trim();

    let nomeOk = true;
    if (nome === "") nomeOk = mostrarErro(campoNome, "Informe seu nome.");
    else if (nome.length < 3) nomeOk = mostrarErro(campoNome, "O nome precisa ter pelo menos 3 letras.");
    else mostrarErro(campoNome, "");

    let emailOk = true;
    if (email === "") emailOk = mostrarErro(campoEmail, "Informe seu e-mail.");
    else if (!email.includes("@") || !email.split("@")[1]?.includes(".")) emailOk = mostrarErro(campoEmail, "Digite um e-mail válido, como nome@email.com.");
    else mostrarErro(campoEmail, "");

    let msgOk = true;
    if (msg.length < 10) msgOk = mostrarErro(campoMsg, "A mensagem precisa ter pelo menos 10 caracteres.");
    else mostrarErro(campoMsg, "");

    retorno.className = "mt-3";
    retorno.textContent = "";

    if (nomeOk && emailOk && msgOk) {
      retorno.className = "mt-3 alert alert-success";
      retorno.textContent = "Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.";
      formContato.reset();
      contador.textContent = "0/" + campoMsg.maxLength;
    } else {
      retorno.className = "mt-3 alert alert-danger";
      retorno.textContent = "Corrija os campos destacados e tente novamente.";
    }
  });
}

