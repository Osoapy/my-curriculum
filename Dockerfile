# Imagem oficial do Puppeteer: Já traz o Chrome e as bibliotecas de sistema.
# Mantenha a tag igual à versão do puppeteer no package-lock.json.
FROM ghcr.io/puppeteer/puppeteer:24.43.1

USER root
WORKDIR /home/pptruser/app
RUN chown pptruser:pptruser /home/pptruser/app
USER pptruser

COPY --chown=pptruser:pptruser package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=pptruser:pptruser api ./api
COPY --chown=pptruser:pptruser site ./site

ENV PORT=3000
EXPOSE 3000
CMD ["node", "api/server.js"]
