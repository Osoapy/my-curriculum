import puppeteer from "puppeteer";

// Um único Chrome fica aberto e cada pedido de PDF usa uma aba nova.
let navegadorPromise = null;

function abrirNavegador() {
  if (!navegadorPromise) {
    navegadorPromise = puppeteer.launch({
      headless: true,
      executablePath: process.env.CHROME_PATH || undefined,
      // Em alguns containers o Chrome só abre sem sandbox: Defina PUPPETEER_NO_SANDBOX=1.
      args: process.env.PUPPETEER_NO_SANDBOX ? ["--no-sandbox", "--disable-setuid-sandbox"] : []
    }).then(navegador => {
      navegador.on("disconnected", () => { navegadorPromise = null; });
      return navegador;
    }).catch(erro => {
      navegadorPromise = null;
      throw erro;
    });
  }
  return navegadorPromise;
}

// Abre o próprio site do currículo com as opções injetadas e imprime em PDF,
// então o PDF é sempre igual ao que o site mostra ao exportar.
export async function gerarPdf(urlSite, opcoes) {
  const navegador = await abrirNavegador();
  const aba = await navegador.newPage();
  try {
    await aba.evaluateOnNewDocument(valores => { window.CURRICULO_OPCOES = valores; }, opcoes);
    await aba.goto(urlSite, { waitUntil: "networkidle0", timeout: 30_000 });
    await aba.waitForSelector("html[data-pronto='true']", { timeout: 10_000 });
    await aba.evaluate(() => document.fonts.ready);
    return await aba.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
  } finally {
    await aba.close();
  }
}

export async function fecharNavegador() {
  if (!navegadorPromise) return;
  const navegador = await navegadorPromise.catch(() => null);
  await navegador?.close();
}
