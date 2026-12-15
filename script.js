const ids = id => document.getElementById(id);
const containers = ["formacao", "links", "experiencia", "extra", "marcos-tecnicos", "hard-skills", "soft-skills"].map(ids);
// A API de PDF injeta window.CURRICULO_OPCOES = { estilo, idioma, vaga } antes
// de a página carregar. Essas opções valem só para aquela renderização e não
// mexem no que o visitante salvou no navegador.
const opcoesExternas = window.CURRICULO_OPCOES || {};
const idiomasPorApelido = { pt: "pt-BR", "pt-br": "pt-BR", en: "en-EU", "en-eu": "en-EU" };
let idioma = idiomasPorApelido[String(opcoesExternas.idioma || "").toLowerCase()]
  || localStorage.getItem("idioma-curriculo") || "pt-BR";
if (!curriculos[idioma]) idioma = "pt-BR";
const layoutsValidos = ["classico", "moderno", "lateral", "minimalista"];
const layoutInformado = new URLSearchParams(window.location.search).get("layout");
let layout = [opcoesExternas.estilo, layoutInformado, localStorage.getItem("layout-curriculo")]
  .find(opcao => layoutsValidos.includes(opcao)) || "classico";
const vagaExterna = typeof opcoesExternas.vaga === "string" && opcoesExternas.vaga.trim()
  ? { id: "externa", nome: sugerirNomeVaga(opcoesExternas.vaga), texto: opcoesExternas.vaga }
  : null;
let vagas = lerArmazenamento(chaveVagas, []);
if (!Array.isArray(vagas)) vagas = [];
let vagaAtivaId = lerArmazenamento(chaveVagaAtiva, null);
let vagaEmEdicaoId = null;
let nomeEditadoManualmente = false;
const vagaAtiva = () => vagaExterna || vagas.find(vaga => vaga.id === vagaAtivaId) || null;

// Use **texto** nos dados para renderizar apenas aquele trecho em negrito.
function textoFormatado(elemento, texto) {
  texto.split(/(\*\*.*?\*\*)/g).filter(Boolean).forEach(trecho => {
    if (trecho.startsWith("**") && trecho.endsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = trecho.slice(2, -2);
      elemento.append(strong);
    } else {
      elemento.append(trecho);
    }
  });
}

function textoComLink(elemento, item) {
  if (typeof item === "string") return textoFormatado(elemento, item);
  textoFormatado(elemento, item.texto);
  if (!item.link) return;
  const ancora = document.createElement("a");
  ancora.href = item.link.url;
  ancora.textContent = item.link.rotulo;
  ancora.target = "_blank";
  ancora.rel = "noopener noreferrer";
  elemento.append(ancora);
}

function itemLista(container, item, classe, marcador, sufixo = "") {
  const p = document.createElement("p");
  p.className = classe;
  p.append(marcador);
  textoComLink(p, item);
  p.append(sufixo);
  container.append(p);
}

// destacarCom: Usado nos cursos, onde o negrito vem só das tecnologias da vaga.
function itemExperiencia(container, item, titulo, termosDaVaga, destacarCom) {
  const p = document.createElement("p");
  p.className = "item";
  const strong = document.createElement("strong");
  strong.className = "item-titulo";
  strong.textContent = item[titulo];
  const quote = document.createElement("span");
  quote.className = "quote";
  quote.textContent = `${item.cargo ? `${item.cargo} - ` : ""}${item.periodo.replace("{mesAnterior}", mesAnterior())}`;
  p.append(strong, quote, document.createElement("br"));
  const descricao = item.partes
    ? montarDescricao(item, termosDaVaga || undefined)
    : destacarCom !== undefined ? destacarTecnologias(item.descricao, destacarCom) : item.descricao;
  textoFormatado(p, descricao);
  container.append(p);
}

// Modo "#61": Cada parte da descrição numa linha, com os termos que a ativam.
function itemCatalogo(container, item) {
  const textos = curriculos[idioma].vaga;
  const p = document.createElement("p");
  p.className = "item item-catalogo";
  const strong = document.createElement("strong");
  strong.className = "item-titulo";
  strong.textContent = item.empresa;
  const quote = document.createElement("span");
  quote.className = "quote";
  quote.textContent = `${item.cargo} - ${item.periodo.replace("{mesAnterior}", mesAnterior())} · ${(item.maxPartes || 2) === 1 ? textos.catalogoMaximoUm : textos.catalogoMaximo.replace("{n}", item.maxPartes || 2)}`;
  p.append(strong, quote);
  if (item.opcional) {
    const aviso = document.createElement("span");
    aviso.className = "catalogo-opcional";
    aviso.textContent = (item.padrao ? textos.catalogoOpcionalPadrao : textos.catalogoOpcional).replace("{termos}", rotulosDosTermos(termosQueAtivam(item), idioma).join(", "));
    p.append(aviso);
  }
  (item.partes || [{ texto: item.descricao }]).forEach(parte => {
    const linha = document.createElement("span");
    linha.className = "catalogo-parte";
    textoFormatado(linha, `• ${parte.texto}`);
    const rotulos = rotulosDaParte(parte, idioma);
    const meta = document.createElement("span");
    meta.className = "catalogo-meta";
    const condicao = parte.ativadores ? textos.catalogoSoCom.replace("{termos}", rotulosDosTermos(parte.ativadores, idioma).join(", ")) : "";
    meta.textContent = [parte.fixa ? textos.catalogoFixa : parte.padrao ? textos.catalogoPadrao : condicao, rotulos.join(", ") || textos.catalogoSemTermos]
      .filter(Boolean).join(" · ");
    linha.append(meta);
    p.append(linha);
  });
  container.append(p);
}


function calcularIdade(dataNascimento, hoje = new Date()) {
  const [ano, mes, dia] = dataNascimento.split("-").map(Number);
  const aniversarioAindaNaoChegou = hoje.getMonth() + 1 < mes
    || (hoje.getMonth() + 1 === mes && hoje.getDate() < dia);
  return hoje.getFullYear() - ano - Number(aniversarioAindaNaoChegou);
}

// Use {mesAnterior} no período para mostrar sempre o mês anterior ao atual (MM/AAAA).
function mesAnterior(hoje = new Date()) {
  const data = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1);
  return `${String(data.getMonth() + 1).padStart(2, "0")}/${data.getFullYear()}`;
}

function renderizarLayouts(configuracao) {
  document.body.dataset.layout = layout;
  ids("titulo-layout").textContent = configuracao.layoutTitulo;
  ids("opcoes-layout").replaceChildren(...layoutsValidos.map(opcao => {
    const botao = document.createElement("button");
    botao.type = "button";
    const miniatura = document.createElement("span");
    miniatura.className = `miniatura miniatura-${opcao}`;
    miniatura.setAttribute("aria-hidden", "true");
    botao.append(miniatura, configuracao.layouts[opcao]);
    botao.setAttribute("aria-pressed", String(opcao === layout));
    botao.addEventListener("click", () => {
      layout = opcao;
      localStorage.setItem("layout-curriculo", layout);
      renderizarLayouts(configuracao);
    });
    return botao;
  }));
}

function renderizar() {
  const configuracao = curriculos[idioma];
  const curriculo = configuracao.dados;
  document.documentElement.lang = idioma;
  document.title = configuracao.titulo;
  ids("nome").textContent = curriculo.nome;
  ids("info").innerHTML = curriculo.info.replace("{idade}", calcularIdade(curriculo.dataNascimento));
  ids("foto").src = curriculo.foto;
  ids("foto").alt = `Foto de ${curriculo.nome}`;
  document.querySelectorAll("[data-secao]").forEach(titulo => titulo.textContent = configuracao.secoes[titulo.dataset.secao]);
  ids("btn-menu").setAttribute("aria-label", configuracao.menu);
  ids("btn-menu").title = configuracao.menu;
  ids("btn-pdf-rotulo").textContent = configuracao.exportar;
  ids("btn-idioma-rotulo").textContent = configuracao.mudarIdioma;
  ids("btn-idioma-selo").textContent = configuracao.alternativo;
  aplicarTema();
  renderizarLayouts(configuracao);
  const vaga = vagaAtiva();
  const catalogo = ehCatalogo(vaga);
  const termos = vaga && !catalogo ? termosDoTexto(vaga.texto) : null;
  const visiveis = itens => catalogo ? itens : itens.filter(item => itemVisivel(item, termos));
  const relevantes = (itens, texto) => termos ? ordenarPorRelevancia(itens, termos, texto) : itens;
  ids("btn-vaga-rotulo").textContent = configuracao.vaga.botao;
  ids("btn-vaga-detalhe").textContent = vaga ? `${configuracao.vaga.ativa}${vaga.nome}` : "";
  ids("btn-vaga-detalhe").hidden = !vaga;
  ids("btn-vaga").title = vaga ? vaga.nome : "";
  ids("menu-indicador").hidden = !vaga;
  containers.forEach(container => container.replaceChildren());
  curriculo.formacao.forEach(item => itemLista(ids("formacao"), item, "item-menor", "• "));
  curriculo.links.forEach(item => itemLista(ids("links"), item, "item-menor-bullet", "• "));
  visiveis(curriculo.experiencia).forEach(item => catalogo
    ? itemCatalogo(ids("experiencia"), item)
    : itemExperiencia(ids("experiencia"), item, "empresa", termos));
  relevantes(visiveis(curriculo.extracurricular), item => `${item.titulo} ${item.descricao}`)
    .forEach(item => itemExperiencia(ids("extra"), item, "titulo", null, termos));
  relevantes(visiveis(curriculo.marcos), item => item.texto)
    .forEach(item => itemLista(ids("marcos-tecnicos"), item, "item-menor-bullet", "• ", "."));
  relevantes(curriculo.hardSkills, item => item)
    .forEach(item => itemLista(ids("hard-skills"), item, "item-menor-bullet", "• ", ";"));
  curriculo.softSkills.forEach(item => itemLista(ids("soft-skills"), item, "item-menor-bullet", "• ", ";"));
  document.querySelectorAll(".pagina section").forEach(secao => {
    const conteudo = secao.querySelector("div[id]");
    secao.hidden = conteudo ? !conteudo.children.length : false;
  });
}

// ===== Tema claro/escuro =====
// Sem escolha salva, segue o tema do sistema. O escuro só vale na tela: A
// impressão e o PDF são sempre claros (veja o fim do styles.css).
const preferenciaEscura = window.matchMedia("(prefers-color-scheme: dark)");

function temaSalvo() {
  try {
    const tema = localStorage.getItem("tema-curriculo");
    return tema === "escuro" || tema === "claro" ? tema : null;
  } catch {
    return null;
  }
}

function aplicarTema() {
  const tema = temaSalvo() || (preferenciaEscura.matches ? "escuro" : "claro");
  document.documentElement.dataset.tema = tema;
  const textos = curriculos[idioma];
  ids("btn-tema-rotulo").textContent = tema === "escuro" ? textos.temaClaro : textos.temaEscuro;
}

preferenciaEscura.addEventListener("change", aplicarTema);
ids("btn-tema").addEventListener("click", () => {
  const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  try { localStorage.setItem("tema-curriculo", novo); } catch { /* vale só até recarregar */ }
  aplicarTema();
});

// ===== Menu de ações =====
function alternarMenu(abrir = ids("menu-acoes").hidden) {
  ids("menu-acoes").hidden = !abrir;
  ids("btn-menu").setAttribute("aria-expanded", String(abrir));
  if (abrir) ids("menu-acoes").querySelector(".menu-item").focus({ preventScroll: true });
}

ids("btn-menu").addEventListener("click", () => alternarMenu());
ids("menu-acoes").addEventListener("click", evento => {
  if (evento.target.closest(".menu-item")) alternarMenu(false);
});
document.addEventListener("click", evento => {
  if (!ids("menu-acoes").hidden && !evento.target.closest(".acoes")) alternarMenu(false);
});
document.addEventListener("keydown", evento => {
  if (ids("menu-acoes").hidden) return;
  const itens = [...ids("menu-acoes").querySelectorAll(".menu-item")];
  const atual = itens.indexOf(document.activeElement);
  if (evento.key === "Escape") {
    alternarMenu(false);
    ids("btn-menu").focus();
  } else if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
    evento.preventDefault();
    const passo = evento.key === "ArrowDown" ? 1 : -1;
    itens[(atual + passo + itens.length) % itens.length].focus();
  }
});

ids("btn-idioma").addEventListener("click", () => {
  idioma = idioma === "pt-BR" ? "en-EU" : "pt-BR";
  localStorage.setItem("idioma-curriculo", idioma);
  renderizar();
});
// O navegador usa o título da página como nome do PDF salvo. Durante a
// impressão ele vira o mesmo nome que a API usa (ex.: curriculo-joao-gabriel-en-moderno).
function nomeDoPdf() {
  return ["curriculo-joao-gabriel", idioma === "en-EU" ? "en" : "", layout === "classico" ? "" : layout].filter(Boolean).join("-");
}
window.addEventListener("beforeprint", () => { document.title = nomeDoPdf(); });
window.addEventListener("afterprint", () => { document.title = curriculos[idioma].titulo; });
ids("btn-pdf").addEventListener("click", () => { window.scrollTo(0, 0); window.print(); });

// ===== Diálogo de adaptação à vaga =====
const dialogoVaga = ids("dialogo-vaga");
const textosVaga = () => curriculos[idioma].vaga;

function salvarVagas() {
  gravarArmazenamento(chaveVagas, vagas);
  gravarArmazenamento(chaveVagaAtiva, vagaAtivaId);
}

function renderizarTermosDigitados() {
  const termos = termosDoTexto(ids("vaga-texto").value);
  const indiceRotulo = idioma === "pt-BR" ? 0 : 1;
  const chips = termosVaga.filter(termo => termos.has(termo.id)).map(termo => {
    const chip = document.createElement("span");
    chip.className = "vaga-chip";
    chip.textContent = termo.rotulo[indiceRotulo];
    const contagem = document.createElement("small");
    contagem.textContent = `×${termos.get(termo.id)}`;
    chip.append(contagem);
    return chip;
  });
  if (!chips.length) {
    const vazio = document.createElement("span");
    vazio.className = "vaga-vazio";
    vazio.textContent = textosVaga().semTermos;
    chips.push(vazio);
  }
  ids("vaga-termos").replaceChildren(...chips);
}

function carregarNoFormulario(vaga) {
  vagaEmEdicaoId = vaga?.id || null;
  nomeEditadoManualmente = Boolean(vaga);
  ids("vaga-texto").value = vaga?.texto || "";
  ids("vaga-nome").value = vaga?.nome || "";
  renderizarDialogo();
}

function aplicarVaga(id) {
  vagaAtivaId = id;
  salvarVagas();
  dialogoVaga.close();
  renderizar();
}

function botaoPequeno(texto, classe, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = classe;
  botao.textContent = texto;
  botao.addEventListener("click", acao);
  return botao;
}

function renderizarDialogo() {
  const textos = textosVaga();
  ids("vaga-titulo").textContent = textos.titulo;
  ids("vaga-ajuda").textContent = textos.ajuda;
  ids("vaga-rotulo-texto").textContent = textos.texto;
  ids("vaga-rotulo-nome").textContent = textos.nome;
  ids("vaga-rotulo-termos").textContent = textos.termos;
  ids("vaga-rotulo-salvas").textContent = textos.salvas;
  ids("vaga-fechar").setAttribute("aria-label", textos.fechar);
  ids("vaga-padrao").textContent = textos.padrao;
  ids("vaga-padrao").disabled = !vagaAtiva();
  ids("vaga-nova").textContent = textos.nova;
  ids("vaga-nova").hidden = !vagaEmEdicaoId;
  ids("vaga-aplicar").textContent = vagaEmEdicaoId ? textos.atualizar : textos.aplicar;
  renderizarTermosDigitados();

  const itens = vagas.map(vaga => {
    const li = document.createElement("li");
    li.classList.toggle("em-edicao", vaga.id === vagaEmEdicaoId);
    const nome = document.createElement("span");
    nome.className = "vaga-item-nome";
    nome.textContent = vaga.nome;
    if (vaga.id === vagaAtivaId) {
      const selo = document.createElement("small");
      selo.className = "vaga-selo";
      selo.textContent = textos.emUso;
      nome.append(selo);
    }
    li.append(
      nome,
      botaoPequeno(textos.usar, "vaga-acao", () => aplicarVaga(vaga.id)),
      botaoPequeno(textos.editar, "vaga-acao", () => carregarNoFormulario(vaga)),
      botaoPequeno(textos.excluir, "vaga-acao vaga-excluir", () => {
        vagas = vagas.filter(outra => outra.id !== vaga.id);
        if (vagaAtivaId === vaga.id) vagaAtivaId = null;
        salvarVagas();
        if (vagaEmEdicaoId === vaga.id) carregarNoFormulario(null);
        else renderizarDialogo();
        renderizar();
      })
    );
    return li;
  });
  if (!itens.length) {
    const vazio = document.createElement("li");
    vazio.className = "vaga-vazio";
    vazio.textContent = textos.nenhuma;
    itens.push(vazio);
  }
  ids("vaga-lista").replaceChildren(...itens);
}

ids("btn-vaga").addEventListener("click", () => {
  carregarNoFormulario(vagaAtiva());
  dialogoVaga.showModal();
  ids("vaga-texto").focus();
});
ids("vaga-fechar").addEventListener("click", () => dialogoVaga.close());
dialogoVaga.addEventListener("click", evento => { if (evento.target === dialogoVaga) dialogoVaga.close(); });
ids("vaga-texto").addEventListener("input", () => {
  if (!nomeEditadoManualmente) ids("vaga-nome").value = sugerirNomeVaga(ids("vaga-texto").value);
  renderizarTermosDigitados();
});
ids("vaga-nome").addEventListener("input", () => { nomeEditadoManualmente = ids("vaga-nome").value.trim() !== ""; });
ids("vaga-nova").addEventListener("click", () => { carregarNoFormulario(null); ids("vaga-texto").focus(); });
ids("vaga-padrao").addEventListener("click", () => aplicarVaga(null));
ids("form-vaga").addEventListener("submit", evento => {
  evento.preventDefault();
  const texto = ids("vaga-texto").value.trim();
  const nome = ids("vaga-nome").value.trim() || sugerirNomeVaga(texto);
  if (!texto && nome !== NOME_CATALOGO) {
    ids("vaga-texto").focus();
    return;
  }
  const existente = vagas.find(vaga => vaga.id === vagaEmEdicaoId);
  if (existente) Object.assign(existente, { nome, texto });
  else vagas.push({ id: Date.now().toString(36), nome, texto });
  aplicarVaga(existente?.id || vagas[vagas.length - 1].id);
});

renderizar();
// Sinaliza para a API de PDF que o conteúdo já foi montado.
document.documentElement.dataset.pronto = "true";
