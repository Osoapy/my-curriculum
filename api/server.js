import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { fecharNavegador, gerarPdf } from "./pdf.js";

const PORTA = Number(process.env.PORT) || 3000;
const PASTA_SITE = resolve(fileURLToPath(new URL("../site", import.meta.url)));
const ESTILOS = ["classico", "moderno", "lateral", "minimalista"];
const IDIOMAS = { pt: "pt-BR", "pt-br": "pt-BR", en: "en-EU", "en-eu": "en-EU" };
const LIMITE_CORPO = 64 * 1024;
const LIMITE_VAGA = 20_000;
const PDFS_SIMULTANEOS = Number(process.env.PDFS_SIMULTANEOS) || 2;

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8"
};

class ErroHttp extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}

function responderJson(res, status, corpo) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo));
}

function lerCorpo(req) {
  return new Promise((resolver, rejeitar) => {
    const partes = [];
    let tamanho = 0;
    req.on("data", parte => {
      tamanho += parte.length;
      if (tamanho > LIMITE_CORPO) {
        rejeitar(new ErroHttp(413, `O corpo da requisição passa de ${LIMITE_CORPO / 1024} KB.`));
        req.destroy();
        return;
      }
      partes.push(parte);
    });
    req.on("end", () => resolver(Buffer.concat(partes).toString("utf8")));
    req.on("error", rejeitar);
  });
}

// Aceita os parâmetros na query string (GET) ou no corpo (POST, JSON ou texto
// puro com a vaga). Todos são opcionais.
async function lerParametros(req, url) {
  const parametros = Object.fromEntries(url.searchParams);
  if (req.method === "POST") {
    const corpo = await lerCorpo(req);
    const tipo = req.headers["content-type"] || "";
    if (tipo.includes("application/json")) {
      try {
        Object.assign(parametros, JSON.parse(corpo || "{}"));
      } catch {
        throw new ErroHttp(400, "JSON inválido no corpo da requisição.");
      }
    } else if (corpo.trim()) {
      parametros.vaga = corpo;
    }
  }

  const estilo = parametros.estilo ? String(parametros.estilo).toLowerCase() : "classico";
  if (!ESTILOS.includes(estilo)) {
    throw new ErroHttp(400, `Estilo inválido. Use um destes: ${ESTILOS.join(", ")}.`);
  }
  const idioma = parametros.idioma ? IDIOMAS[String(parametros.idioma).toLowerCase()] : "pt-BR";
  if (!idioma) throw new ErroHttp(400, "Idioma inválido. Use pt ou en.");
  const vaga = parametros.vaga ? String(parametros.vaga) : "";
  if (vaga.length > LIMITE_VAGA) {
    throw new ErroHttp(413, `A descrição da vaga passa de ${LIMITE_VAGA} caracteres.`);
  }
  return { estilo, idioma, vaga };
}

// Limita quantos PDFs são gerados ao mesmo tempo para não esgotar a memória.
let emAndamento = 0;
const fila = [];
async function comVez(tarefa) {
  if (emAndamento >= PDFS_SIMULTANEOS) await new Promise(liberar => fila.push(liberar));
  emAndamento++;
  try {
    return await tarefa();
  } finally {
    emAndamento--;
    fila.shift()?.();
  }
}

async function responderPdf(req, res, url) {
  const opcoes = await lerParametros(req, url);
  const pdf = await comVez(() => gerarPdf(`http://127.0.0.1:${PORTA}/`, opcoes));
  const sufixo = [opcoes.idioma === "en-EU" ? "en" : "", opcoes.estilo === "classico" ? "" : opcoes.estilo]
    .filter(Boolean).join("-");
  res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Length": pdf.length,
    "Content-Disposition": `inline; filename="curriculo-joao-gabriel${sufixo ? `-${sufixo}` : ""}.pdf"`,
    "Cache-Control": "no-store"
  });
  res.end(pdf);
}

// Serve o site estático, que o Chrome abre para montar o PDF.
async function responderArquivo(res, caminhoUrl) {
  const relativo = normalize(decodeURIComponent(caminhoUrl)).replace(/^([/\\])+/, "");
  const arquivo = resolve(join(PASTA_SITE, relativo || "index.html"));
  if (arquivo !== PASTA_SITE && !arquivo.startsWith(PASTA_SITE + sep)) throw new ErroHttp(404, "Não encontrado.");
  let conteudo;
  try {
    conteudo = await readFile(arquivo);
  } catch {
    throw new ErroHttp(404, "Não encontrado.");
  }
  res.writeHead(200, { "Content-Type": TIPOS[extname(arquivo).toLowerCase()] || "application/octet-stream" });
  res.end(conteudo);
}

const servidor = createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
    } else if (url.pathname === "/pdf" || url.pathname === "/pdf/") {
      if (!["GET", "POST"].includes(req.method)) throw new ErroHttp(405, "Use GET ou POST.");
      await responderPdf(req, res, url);
    } else if (url.pathname === "/saude") {
      responderJson(res, 200, { ok: true });
    } else if (req.method === "GET" || req.method === "HEAD") {
      await responderArquivo(res, url.pathname);
    } else {
      throw new ErroHttp(405, "Método não permitido.");
    }
  } catch (erro) {
    const status = erro instanceof ErroHttp ? erro.status : 500;
    if (status === 500) console.error(erro);
    if (!res.headersSent) responderJson(res, status, { erro: status === 500 ? "Falha ao gerar o PDF." : erro.message });
    else res.end();
  }
});

servidor.listen(PORTA, () => {
  console.log(`Currículo em http://localhost:${PORTA}  |  PDF em http://localhost:${PORTA}/pdf`);
});

for (const sinal of ["SIGINT", "SIGTERM"]) {
  process.on(sinal, async () => {
    servidor.close();
    await fecharNavegador();
    process.exit(0);
  });
}
