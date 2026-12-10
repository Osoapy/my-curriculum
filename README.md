# Currículo — João Gabriel

Este repositório tem duas partes:

| Pasta | O que é | Onde roda |
| --- | --- | --- |
| `site/` | Site estático do currículo (layouts, PT/EN, adaptação à vaga, exportar PDF pelo navegador) | GitHub Pages, branch **`gh-pages`** |
| `api/` | API que devolve o currículo em PDF | Qualquer servidor Node ou Docker |

A `main` guarda o código. A branch `gh-pages` é gerada automaticamente a partir de `site/`: Não edite ela à mão.

## Site (gh-pages)

O workflow `.github/workflows/gh-pages.yml` publica `site/` na branch `gh-pages` a cada push na `main` que mude o site.

Configuração única no GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → `gh-pages` / `(root)`**.

Parâmetro de URL que o site aceita: `?layout=classico|moderno|lateral|minimalista`.

### O que aparece no currículo

O conteúdo fica em `site/dataBebel.js`. Cada experiência tem uma lista de `partes` (frases) e um `maxPartes`:

- `fixa: true`: A parte sempre aparece.
- `padrao: true`: A parte aparece quando não há vaga aplicada.
- As demais entram quando combinam com a vaga, até completar `maxPartes`.

Experiências e cursos com `opcional: true` só aparecem quando a vaga menciona um dos termos em `ativadores` (ids do dicionário em `site/vaga.js`).

Para ver tudo o que existe, aplique uma vaga com o nome `#61`: O currículo mostra todas as partes de todas as experiências, com os termos que ativam cada uma.

## API de PDF

A API abre o próprio site num Chrome headless (Puppeteer) e imprime em PDF, então o PDF é igual ao que o botão "Exportar para PDF" gera.

### `GET /pdf` ou `POST /pdf`

Sem parâmetros, devolve o PDF padrão (estilo clássico, em português). Todos os parâmetros são opcionais:

| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| `estilo` | `classico`, `moderno`, `lateral`, `minimalista` | `classico` |
| `vaga` | Texto da descrição da vaga (até 20 000 caracteres). Adapta as descrições e a ordem das habilidades, como o botão "Adaptar à vaga" do site. | sem vaga |
| `idioma` | `pt`, `en` | `pt` |

Os parâmetros podem ir na query string, num corpo JSON ou, só para a vaga, como texto puro no corpo. Para vagas longas, prefira `POST`.

```bash
# PDF padrão
curl -o curriculo.pdf http://localhost:3000/pdf

# Outro estilo
curl -o curriculo.pdf "http://localhost:3000/pdf?estilo=moderno"

# Adaptado a uma vaga (JSON)
curl -o curriculo.pdf -X POST http://localhost:3000/pdf \
  -H "Content-Type: application/json" \
  -d '{"estilo": "lateral", "vaga": "Vaga para dev Python com APIs REST e IA..."}'

# Adaptado a uma vaga (texto puro, lido de um arquivo)
curl -o curriculo.pdf -X POST "http://localhost:3000/pdf?estilo=minimalista" \
  -H "Content-Type: text/plain; charset=utf-8" --data-binary @vaga.txt
```

Respostas de erro vêm em JSON (`{"erro": "..."}`) com status 400 (parâmetro inválido), 413 (texto grande demais) ou 500.

Outras rotas: `GET /saude` (verificação de saúde) e `GET /` (o próprio site, usado pelo Chrome para montar o PDF).

### Rodando localmente

```bash
npm install
npx puppeteer browsers install chrome   # só se o Chrome não tiver sido baixado no install
npm start                                # http://localhost:3000
```

Variáveis de ambiente opcionais:

- `PORT`: Porta do servidor (padrão `3000`).
- `CHROME_PATH`: Usar um Chrome/Chromium já instalado em vez do baixado pelo Puppeteer.
- `PUPPETEER_NO_SANDBOX=1`: Abre o Chrome sem sandbox (necessário em alguns containers).
- `PDFS_SIMULTANEOS`: Quantos PDFs podem ser gerados ao mesmo tempo (padrão `2`).

### Docker

```bash
docker build -t curriculo-api .
docker run -p 3000:3000 curriculo-api
```

A imagem base é a oficial do Puppeteer. Ao atualizar o pacote `puppeteer`, atualize também a tag no `Dockerfile`. A imagem serve para hospedar em Render, Railway, Fly.io ou numa VPS.

## Estrutura

```
site/
  index.html     marcação das duas páginas A4
  dataBebel.js   todo o conteúdo do currículo, em PT e EN
  vaga.js        dicionário de termos e lógica de adaptação à vaga
  script.js      renderização, layouts, idioma e diálogo da vaga
  styles.css     estilos e layouts
  assets/        foto e ícone
api/
  server.js      servidor HTTP: Rotas, validação e arquivos do site
  pdf.js         geração do PDF com Puppeteer
```
