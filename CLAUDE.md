# Currículo — instruções do projeto

## ⚠️ Sempre conferir se o currículo cabe em 2 folhas A4

Qualquer mudança de texto (frase nova, frase mais longa, nova parte, `maxPartes` maior, item novo em
cursos/marcos/skills) ou de estilo pode empurrar conteúdo para fora da página. Na impressão, cada
`.pagina` tem altura fixa de 297mm com `overflow: hidden` (em `site/styles.css`), então o excesso **não**
vira página nova: ele é **cortado** no rodapé da folha, sem aviso.

A página 1 já está no limite: em inglês no layout Clássico sobra 0px, e no Minimalista o conteúdo já entra
3px na margem de baixo.

Depois de mudar texto ou estilo, conferir:

- Os 4 layouts (`classico`, `moderno`, `lateral`, `minimalista`).
- Os 2 idiomas (`pt`, `en`).
- Sem vaga e com pelo menos uma vaga que ative muitas partes (ex.: suporte ao cliente, SQL, nuvem, Delphi,
  IA, Scrum, requisitos). Vagas ativam partes opcionais e mudam o tamanho do texto.
- **No Chrome e no Firefox.** O Firefox mede as fontes um pouco diferente e fica alguns pixels mais alto.

Como medir: com o servidor rodando (`node api/server.js`), abrir a página com Puppeteer, aplicar as regras de
`@media print` e, para cada `.pagina`, comparar o fim do último elemento com a borda de baixo menos o
`padding` (8mm). A folga tem que ser ≥ 0. A API (`/pdf`) tem que gerar exatamente 2 páginas.

Se não couber, encurte frases (de preferência as que terminam com uma linha quase vazia), reduza `maxPartes`
ou torne a parte condicional (`ativadores`), sem inventar nem tirar fatos.

## Outras regras

- Sempre letra maiúscula depois de ":" nos textos do currículo.
- Commits sem coautoria do Claude.
