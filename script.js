const NUMERO = "5521972135478";
const zapUrl = (msg)=> `https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll(".zap-link").forEach(a => {
  a.href = zapUrl(a.dataset.msg ||"");
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
if (menu && menuBtn) {
  menuBtn.onclick = () => menu.classList.toggle("aberto");
  menu.querySelectorAll("a").forEach(a => a.onclick = () => menu.classList.remove("aberto"));
}
  const form = document.getElementById("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("nome").value.trim();
      const produto = document.getElementById("produto").value;
      const detalhes = document.getElementById("detalhes").value.trim();
      const msg = `Olá! Meu nome é ${nome}. Gostaria de um orçamento de: ${produto}.` + (detalhes ? ` Detalhes: ${detalhes}` : "");
      window.open(zapUrl(msg), "_blank");
    });
  }
;

/* Função para abrir a página de apresentação de um produto */
function abrirPagina(idDaPagina) {
  // 1. Esconde a vitrine de cards (#produtos)
  const vitrine = document.getElementById('produtos');
  if (vitrine) {
    vitrine.style.display = 'none';
  }

  // 2. Garante que qualquer outra página aberta seja escondida antes
  document.querySelectorAll('.pagina-apresentacao').forEach(secao => {
    secao.style.display = 'none';
  });

  // 3. Mostra apenas a página do card que foi clicado
  const paginaEscolhida = document.getElementById(idDaPagina);
  if (paginaEscolhida) {
    paginaEscolhida.style.display = 'block';
    paginaEscolhida.scrollIntoView({ behavior: 'smooth' });
  }
}

/* Função para voltar para a vitrine de produtos */
function voltarParaPagina() {
  // 1. Esconde todas as páginas de apresentação
  document.querySelectorAll('.pagina-apresentacao').forEach(secao => {
    secao.style.display = 'none';
  });

  // 2. Mostra a vitrine de cards novamente
  const vitrine = document.getElementById('produtos');
  if (vitrine) {
    vitrine.style.display = 'block';
    vitrine.scrollIntoView({ behavior: 'smooth' });
  }
}
