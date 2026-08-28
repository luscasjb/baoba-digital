/* ==========================================================================
   Baobá Digital — scripts do site
   Funções: ano do rodapé, revelação ao rolar, botão voltar ao topo,
   contadores, filtro do acervo, busca, validação do formulário e tooltips.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  atualizarAnoRodape();
  ativarRevelacao();
  ativarBotaoTopo();
  ativarContadores();
  ativarFiltrosAcervo();
  ativarBuscaAcervo();
  ativarValidacaoFormulario();
  ativarModalFicha();
  ativarTooltips();
});

/* Escreve o ano corrente no rodapé de todas as páginas ------------------- */
function atualizarAnoRodape() {
  var alvo = document.querySelector("[data-ano]");
  if (alvo) {
    alvo.textContent = new Date().getFullYear();
  }
}

/* Revela os blocos com a classe .aparecer conforme a rolagem ------------- */
function ativarRevelacao() {
  var blocos = document.querySelectorAll(".aparecer");
  if (!blocos.length) return;

  if (!("IntersectionObserver" in window)) {
    blocos.forEach(function (bloco) {
      bloco.classList.add("visivel");
    });
    return;
  }

  var observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  blocos.forEach(function (bloco) {
    observador.observe(bloco);
  });
}

/* Botão flutuante que volta ao topo da página --------------------------- */
function ativarBotaoTopo() {
  var botao = document.querySelector(".btn-voltar-topo");
  if (!botao) return;

  window.addEventListener("scroll", function () {
    botao.classList.toggle("visivel", window.scrollY > 420);
  });

  botao.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Contagem animada dos números do acervo -------------------------------- */
function ativarContadores() {
  var numeros = document.querySelectorAll("[data-contador]");
  if (!numeros.length || !("IntersectionObserver" in window)) {
    numeros.forEach(function (n) {
      n.textContent = n.getAttribute("data-contador");
    });
    return;
  }

  var observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        contar(entrada.target);
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.5 }
  );

  numeros.forEach(function (n) {
    observador.observe(n);
  });

  function contar(elemento) {
    var destino = parseInt(elemento.getAttribute("data-contador"), 10);
    var duracao = 1400;
    var inicio = null;

    function passo(tempo) {
      if (!inicio) inicio = tempo;
      var progresso = Math.min((tempo - inicio) / duracao, 1);
      elemento.textContent = Math.floor(progresso * destino).toLocaleString(
        "pt-BR"
      );
      if (progresso < 1) {
        window.requestAnimationFrame(passo);
      } else {
        elemento.textContent = destino.toLocaleString("pt-BR");
      }
    }

    window.requestAnimationFrame(passo);
  }
}

/* Filtro por categoria na página do acervo ------------------------------ */
function ativarFiltrosAcervo() {
  var botoes = document.querySelectorAll(".btn-filtro");
  if (!botoes.length) return;

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoes.forEach(function (b) {
        b.classList.remove("ativo");
      });
      botao.classList.add("ativo");
      filtrarAcervo(botao.getAttribute("data-filtro"), lerTermoBusca());
    });
  });
}

/* Campo de busca por título ou código ----------------------------------- */
function ativarBuscaAcervo() {
  var campo = document.getElementById("campoBusca");
  if (!campo) return;

  campo.addEventListener("input", function () {
    var ativo = document.querySelector(".btn-filtro.ativo");
    var categoria = ativo ? ativo.getAttribute("data-filtro") : "todos";
    filtrarAcervo(categoria, campo.value);
  });

  var formulario = document.getElementById("formBusca");
  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
    });
  }
}

function lerTermoBusca() {
  var campo = document.getElementById("campoBusca");
  return campo ? campo.value : "";
}

function filtrarAcervo(categoria, termo) {
  var itens = document.querySelectorAll("[data-categoria]");
  var texto = (termo || "").trim().toLowerCase();
  var visiveis = 0;

  itens.forEach(function (item) {
    var mesmaCategoria =
      categoria === "todos" || item.getAttribute("data-categoria") === categoria;
    var conteudo = item.textContent.toLowerCase();
    var combina = texto === "" || conteudo.indexOf(texto) !== -1;

    if (mesmaCategoria && combina) {
      item.classList.remove("d-none");
      visiveis++;
    } else {
      item.classList.add("d-none");
    }
  });

  var aviso = document.getElementById("avisoSemResultado");
  if (aviso) {
    aviso.classList.toggle("d-none", visiveis > 0);
  }

  var contagem = document.getElementById("contagemResultados");
  if (contagem) {
    contagem.textContent = visiveis;
  }
}

/* Validação do formulário de doação digital ----------------------------- */
function ativarValidacaoFormulario() {
  var formularios = document.querySelectorAll(".precisa-validacao");
  if (!formularios.length) return;

  Array.prototype.forEach.call(formularios, function (formulario) {
    formulario.addEventListener(
      "submit",
      function (evento) {
        evento.preventDefault();
        evento.stopPropagation();

        if (!formulario.checkValidity()) {
          formulario.classList.add("was-validated");
          return;
        }

        formulario.classList.add("was-validated");
        mostrarConfirmacao();
        formulario.reset();
        formulario.classList.remove("was-validated");
      },
      false
    );
  });
}

function mostrarConfirmacao() {
  var elemento = document.getElementById("aviso-envio");
  if (!elemento || typeof bootstrap === "undefined") return;
  var aviso = bootstrap.Toast.getOrCreateInstance(elemento);
  aviso.show();
}

/* Preenche a janela da ficha com os dados do item clicado ---------------- */
function ativarModalFicha() {
  var modal = document.getElementById("fichaModal");
  if (!modal) return;

  modal.addEventListener("show.bs.modal", function (evento) {
    var botao = evento.relatedTarget;
    if (!botao) return;

    var campos = {
      fichaModalTitulo: botao.getAttribute("data-titulo"),
      fichaModalCodigo: botao.getAttribute("data-codigo"),
      fichaModalDescricao: botao.getAttribute("data-descricao"),
      fichaModalSuporte: botao.getAttribute("data-suporte"),
      fichaModalData: botao.getAttribute("data-data"),
      fichaModalLocal: botao.getAttribute("data-local"),
      fichaModalProcedencia: botao.getAttribute("data-procedencia"),
      fichaModalDireitos: botao.getAttribute("data-direitos")
    };

    Object.keys(campos).forEach(function (id) {
      var elemento = document.getElementById(id);
      if (elemento) {
        elemento.textContent = campos[id] || "—";
      }
    });

    var imagem = document.getElementById("fichaModalImagem");
    if (imagem) {
      imagem.src = botao.getAttribute("data-imagem");
      imagem.alt = "Ilustração que identifica o item " + campos.fichaModalCodigo;
    }
  });
}

/* Tooltips do Bootstrap ------------------------------------------------- */
function ativarTooltips() {
  if (typeof bootstrap === "undefined") return;
  var gatilhos = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  Array.prototype.forEach.call(gatilhos, function (gatilho) {
    new bootstrap.Tooltip(gatilho);
  });
}
