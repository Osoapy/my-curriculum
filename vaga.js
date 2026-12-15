// Adaptação do currículo a uma vaga.
//
// Tudo roda no navegador, sem IA nem servidor: O texto da vaga é comparado com
// o dicionário abaixo, e cada trecho do currículo ganha pontos pelos termos que
// tem em comum com a vaga. Para reconhecer uma tecnologia ou área nova, basta
// adicionar uma entrada aqui. Os sinônimos são escritos em minúsculas e sem
// acentos, em português e inglês. Termos com naoTecnico: true contam para a
// relevância, mas nunca ficam em negrito nos cursos (só tecnologias ficam).
const termosVaga = [
  { id: "python", rotulo: ["Python", "Python"], sinonimos: ["python"] },
  { id: "node", rotulo: ["Node.js", "Node.js"], sinonimos: ["node", "node.js", "nodejs"] },
  { id: "javascript", rotulo: ["JavaScript/TypeScript", "JavaScript/TypeScript"], sinonimos: ["javascript", "typescript", "js", "ts", "react", "react.js"] },
  { id: "flutter", rotulo: ["Flutter", "Flutter"], sinonimos: ["flutter", "dart", "flutterflow"] },
  { id: "mobile", rotulo: ["Mobile", "Mobile"], sinonimos: ["mobile", "android", "ios", "aplicativo", "aplicativos", "app", "apps"] },
  { id: "web", rotulo: ["Web/front-end", "Web/front-end"], sinonimos: ["web", "desenvolvimento web", "web development", "web design", "front-end", "frontend", "html", "css", "react"] },
  { id: "backend", rotulo: ["Back-end", "Back-end"], sinonimos: ["back-end", "backend", "server-side"] },
  { id: "ia", rotulo: ["IA", "AI"], sinonimos: ["ia", "ai", "inteligencia artificial", "artificial intelligence", "ia generativa", "generative ai", "machine learning", "aprendizado de maquina", "ml", "deep learning", "redes neurais", "neural networks", "neural", "llm", "llms", "rag", "agentes", "agents", "chatbot", "chatbots", "nlp", "pln", "processamento de linguagem natural", "natural language", "openai", "edge ai"] },
  { id: "dados", rotulo: ["Dados", "Data"], sinonimos: ["ciencia de dados", "data science", "analise de dados", "data analysis", "sql", "nosql", "banco de dados", "bancos de dados", "database", "databases", "big data", "grandes volumes de dados", "grande volume de dados", "large volumes of data", "large data volumes", "large datasets", "postgresql", "postgres", "mysql", "sql server", "oracle", "firebird", "etl"] },
  { id: "api", rotulo: ["APIs e integrações", "APIs and integrations"], sinonimos: ["api", "apis", "rest", "restful", "integracao", "integracoes", "integrar", "integro", "integrei", "integration", "integrations", "integrate", "integrated", "webhook", "webhooks"] },
  { id: "automacao", rotulo: ["Automação", "Automation"], sinonimos: ["automacao", "automacoes", "automatizar", "automation", "automations", "automate", "rpa"] },
  { id: "documentos", rotulo: ["Processamento de documentos", "Document processing"], sinonimos: ["processamento de documentos", "document processing", "processamento de arquivos", "file-processing", "file processing", "xml", "ocr"] },
  { id: "erp", rotulo: ["ERP/legado", "ERP/legacy"], sinonimos: ["erp", "legado", "legacy", "sistemas legados"] },
  { id: "pagamentos", naoTecnico: true, rotulo: ["Pagamentos", "Payments"], sinonimos: ["terminais pos", "pos terminals", "pagamento", "pagamentos", "payment", "payments", "apis de bancos", "bank apis", "bancario", "bancaria", "financeiro", "financial", "fintech"] },
  { id: "delphi", rotulo: ["Delphi", "Delphi"], sinonimos: ["delphi", "object pascal", "pascal"] },
  { id: "dotnet", rotulo: [".NET", ".NET"], sinonimos: ["vb.net", ".net", "dotnet", "c#", "visual basic"] },
  { id: "cloud", rotulo: ["Nuvem", "Cloud"], sinonimos: ["aws", "cloud", "nuvem", "azure", "gcp", "lambda", "s3", "api gateway", "iac", "terraform", "docker", "kubernetes"] },
  { id: "git", rotulo: ["Git", "Git"], sinonimos: ["git", "github", "gitlab"] },
  { id: "testes", rotulo: ["Testes", "Testing"], sinonimos: ["teste", "testes", "testar", "test", "tests", "testing", "qa", "tdd"] },
  { id: "arquitetura", rotulo: ["Arquitetura de software", "Software architecture"], sinonimos: ["arquitetura de software", "software architecture", "arquitetura", "architecture"] },
  { id: "seguranca", rotulo: ["Segurança", "Security"], sinonimos: ["seguranca", "security", "fraude", "fraudes", "fraud", "scammers", "golpes", "golpistas", "contrainteligencia", "counterintelligence"] },
  { id: "uiux", rotulo: ["UI/UX", "UI/UX"], sinonimos: ["ui", "ux", "ui/ux", "figma", "design", "interface", "interfaces", "usabilidade", "usability"] },
  { id: "grafico", naoTecnico: true, rotulo: ["Design gráfico", "Graphic design"], sinonimos: ["design grafico", "graphic design", "vetoriais", "vector", "illustrator", "photoshop", "corel", "artes", "artwork"] },
  { id: "producao", naoTecnico: true, rotulo: ["Produção gráfica", "Print production"], sinonimos: ["serigrafia", "silk", "silk screen", "screen-printing", "screen printing", "brindes", "personalizacao", "personalizados", "customisation", "customization", "producao grafica", "grafica", "impressao", "printing", "confeccao"] },
  { id: "atendimento", naoTecnico: true, rotulo: ["Atendimento ao cliente", "Customer service"], sinonimos: ["atendimento ao cliente", "atendimento a clientes", "atendimento ao publico", "atendi clientes", "customer service", "served customers"] },
  { id: "suporte", naoTecnico: true, rotulo: ["Suporte ao cliente", "Customer support"], sinonimos: ["suporte ao cliente", "suporte aos clientes", "suporte a clientes", "suporte tecnico", "suporte de nivel 3", "suporte nivel 3", "suporte n3", "suporte n2", "service desk", "help desk", "helpdesk", "sustentacao", "customer support", "technical support", "tech support", "level 3 support", "tier 3 support", "l3 support", "support tickets"] },
  { id: "prototipos", naoTecnico: true, rotulo: ["Protótipos/MVPs", "Prototypes/MVPs"], sinonimos: ["prototipo", "prototipos", "prototype", "prototypes", "mvp", "mvps", "novos produtos", "new products", "hackathon", "hackathons", "ideathon", "startup", "startups"] },
  { id: "agil", naoTecnico: true, rotulo: ["Métodos ágeis", "Agile"], sinonimos: ["scrum", "scrum master", "agil", "ageis", "agile", "kanban", "sprint", "sprints"] },
  { id: "lideranca", naoTecnico: true, rotulo: ["Liderança", "Leadership"], sinonimos: ["lideranca", "lider", "coordenacao", "coordenar", "coordinating", "gestao de equipes", "leadership", "recrutamento", "recruitment", "processos seletivos", "selection processes"] },
  { id: "requisitos", naoTecnico: true, rotulo: ["Requisitos/documentação", "Requirements/documentation"], sinonimos: ["requisitos", "requirements", "documentacao", "documentation", "documentar", "documented"] },
  { id: "negocios", naoTecnico: true, rotulo: ["Negócios/clientes", "Business/clients"], sinonimos: ["mercado", "prospeccao", "clientes", "comercial", "vendas", "negocios", "business", "sales", "market", "clients", "customers"] },
  { id: "pesquisa", naoTecnico: true, rotulo: ["Pesquisa/academia", "Research/academia"], sinonimos: ["pesquisa", "pesquisador", "research", "researcher", "academico", "academicos", "academic", "iniciacao cientifica", "cientifica"] },
  { id: "ensino", naoTecnico: true, rotulo: ["Ensino", "Teaching"], sinonimos: ["ensino", "docencia", "monitor", "monitoria", "teaching", "mentoria", "mentoring", "minicurso", "educacional", "educational"] },
  { id: "embarcados", rotulo: ["Sistemas embarcados/IoT", "Embedded/IoT"], sinonimos: ["sistemas embarcados", "embarcados", "embedded systems", "embedded", "iot", "edge ai", "eletronica", "electronics", "arduino", "hardware"] },
  { id: "blockchain", rotulo: ["Blockchain", "Blockchain"], sinonimos: ["blockchain", "hyperledger"] },
  { id: "lua", rotulo: ["Lua", "Lua"], sinonimos: ["lua"] },
  { id: "idiomas", naoTecnico: true, rotulo: ["Idiomas", "Languages"], sinonimos: ["ingles", "espanhol", "english", "spanish", "idiomas", "bilingue", "bilingual"] }
];

const escaparRegex = texto => texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Sinônimos mais longos primeiro, para "ui/ux" ganhar de "ui" e "edge ai" de "ai".
const padroesVaga = termosVaga.map(termo => ({
  termo,
  id: termo.id,
  regex: new RegExp(`(?<![a-z0-9.])(?:${[...termo.sinonimos].sort((a, b) => b.length - a.length).map(escaparRegex).join("|")})(?![a-z0-9])`, "g")
}));

function normalizarTexto(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\*\*/g, "");
}

// Retorna um Map termo -> quantas vezes ele aparece no texto.
function termosDoTexto(texto) {
  const normal = normalizarTexto(texto);
  const termos = new Map();
  padroesVaga.forEach(({ id, regex }) => {
    const ocorrencias = normal.match(regex)?.length || 0;
    if (ocorrencias) termos.set(id, ocorrencias);
  });
  return termos;
}

// Cada termo em comum vale quantas vezes a vaga o menciona (até 5), para que o
// que a vaga repete pese mais do que o que ela cita uma vez.
function pontuarTrecho(texto, termosDaVaga, tagsExtras = []) {
  const termos = new Set([...termosDoTexto(texto).keys(), ...tagsExtras]);
  let pontos = 0;
  termos.forEach(termo => { pontos += Math.min(termosDaVaga.get(termo) || 0, 5); });
  return pontos;
}

// As partes "fixa" sempre entram; o restante das vagas (até maxPartes) vai para
// as partes mais relevantes. Sem vaga (ou em empate), as partes "padrao" vêm
// primeiro. Partes com "ativadores" só podem entrar quando a vaga cita um
// desses termos. A ordem original das frases é mantida no texto.
function montarDescricao(item, termosDaVaga = new Map()) {
  const partes = item.partes.map((parte, indice) => ({
    ...parte, indice, pontos: pontuarTrecho(parte.texto, termosDaVaga, parte.tags)
  }));
  const maximo = item.maxPartes || 2;
  const escolhidas = partes.filter(parte => parte.fixa);
  partes.filter(parte => !parte.fixa && (!parte.ativadores || parte.ativadores.some(termo => termosDaVaga.has(termo))))
    .sort((a, b) => b.pontos - a.pontos || Number(Boolean(b.padrao)) - Number(Boolean(a.padrao)) || a.indice - b.indice)
    .forEach(parte => { if (escolhidas.length < maximo) escolhidas.push(parte); });
  return escolhidas.sort((a, b) => a.indice - b.indice).map(parte => parte.texto).join(" ");
}

// Põe em negrito só as tecnologias que a vaga pede; sem vaga, não há negrito.
// O texto é normalizado caractere a caractere para as posições baterem com o
// original (acentos e maiúsculas são preservados no resultado).
function destacarTecnologias(texto, termosDaVaga) {
  const limpo = texto.replace(/\*\*/g, "");
  if (!termosDaVaga?.size) return limpo;
  const normal = limpo.split("").map(caractere => {
    const simples = caractere.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    return simples.length === 1 ? simples : caractere;
  }).join("");
  const trechos = [];
  padroesVaga.forEach(({ termo, id, regex }) => {
    if (termo.naoTecnico || !termosDaVaga.has(id)) return;
    for (const achado of normal.matchAll(regex)) trechos.push([achado.index, achado.index + achado[0].length]);
  });
  trechos.sort((a, b) => a[0] - b[0]);
  const unidos = [];
  trechos.forEach(([inicio, fim]) => {
    const ultimo = unidos[unidos.length - 1];
    // Junta trechos sobrepostos ou separados só por espaço ("web design").
    if (ultimo && (inicio <= ultimo[1] || /^\s+$/.test(limpo.slice(ultimo[1], inicio)))) ultimo[1] = Math.max(ultimo[1], fim);
    else unidos.push([inicio, fim]);
  });
  let resultado = "";
  let posicao = 0;
  unidos.forEach(([inicio, fim]) => {
    resultado += `${limpo.slice(posicao, inicio)}**${limpo.slice(inicio, fim)}**`;
    posicao = fim;
  });
  return resultado + limpo.slice(posicao);
}

// Itens com "opcional: true" só aparecem quando a vaga menciona um dos termos
// em "ativadores" (ou, sem essa lista, algum termo do próprio texto do item).
// Com "padrao: true", também aparecem no currículo padrão, sem vaga.
function termosQueAtivam(item) {
  if (item.ativadores) return item.ativadores;
  const texto = item.partes ? item.partes.map(parte => parte.texto).join(" ") : `${item.titulo || ""} ${item.descricao || ""}`;
  return [...termosDoTexto(texto).keys()];
}

function itemVisivel(item, termosDaVaga) {
  if (!item.opcional) return true;
  if (!termosDaVaga?.size) return Boolean(item.padrao);
  return termosQueAtivam(item).some(termo => termosDaVaga.has(termo));
}

// Ordena uma lista do mais para o menos relevante, mantendo a ordem original
// entre itens empatados.
function ordenarPorRelevancia(itens, termosDaVaga, textoDoItem) {
  return itens
    .map((item, indice) => ({ item, indice, pontos: pontuarTrecho(textoDoItem(item), termosDaVaga) }))
    .sort((a, b) => b.pontos - a.pontos || a.indice - b.indice)
    .map(({ item }) => item);
}

// Nome de vaga especial: Em vez de adaptar, o currículo mostra todas as partes
// de todas as experiências, para ver o que existe e o que dá para acrescentar.
const NOME_CATALOGO = "#61";
const ehCatalogo = vaga => vaga?.nome.trim() === NOME_CATALOGO;

// Rótulos legíveis de uma lista de termos, na ordem do dicionário.
function rotulosDosTermos(ids, idioma) {
  const termos = new Set(ids);
  const indice = idioma === "pt-BR" ? 0 : 1;
  return termosVaga.filter(termo => termos.has(termo.id)).map(termo => termo.rotulo[indice]);
}

// Rótulos dos termos que fazem uma parte ser escolhida.
function rotulosDaParte(parte, idioma) {
  return rotulosDosTermos([...termosDoTexto(parte.texto).keys(), ...(parte.tags || [])], idioma);
}

// Sugere um nome curto, como "SoftExpert — Engenheiro(a) de Software Júnior".
function sugerirNomeVaga(texto) {
  const limpo = texto.replace(/\s+/g, " ").trim();
  const empresa = limpo.match(/([A-ZÀ-Ý][\wÀ-ÿ&.-]*(?: [A-ZÀ-Ý][\wÀ-ÿ&.-]*)*) (?:está|esta|is|are) (?:contratando|hiring)/)?.[1]
    ?.replace(/^(?:A|O|The) /, "").replace(/^(?:We|Nós)$/, "");
  const cargo = limpo.match(/(?:contratando|hiring)(?: (?:um|uma|an?))? (.+?)(?: (?:para|to|for) |[.,!:;•⠀]|$)/i)?.[1];
  const nome = [empresa, cargo].filter(Boolean).join(" — ") || limpo.split(/[.!\n]/)[0];
  return nome.length > 70 ? `${nome.slice(0, 67)}...` : nome;
}

// Vagas salvas ficam só neste navegador (localStorage).
const chaveVagas = "vagas-curriculo";
const chaveVagaAtiva = "vaga-ativa-curriculo";

function lerArmazenamento(chave, padrao) {
  try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; }
}

function gravarArmazenamento(chave, valor) {
  try {
    if (valor === null) localStorage.removeItem(chave);
    else localStorage.setItem(chave, JSON.stringify(valor));
  } catch { /* sem armazenamento: A vaga vale só até recarregar a página */ }
}
