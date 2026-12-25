# Plano de implementação

A página principal do Figma continua sendo a referência visual. A seção 07 descreve o conteúdo, a 08 os estados e a 09 as aberturas responsivas.

## Implementado

- Fundação com Next.js, TypeScript strict, styled-components com SSR, Vitest e Playwright.
- Tokens, temas Dante e Vergil, foco visível e movimento reduzido.
- Cabeçalho, navegação por capítulos, abertura da Home e rodapé mínimo.
- Conteúdo da abertura separado dos componentes, com contratos internos e amostras locais.
- Semântica da Home, salto para o conteúdo principal e sincronização dos seletores de tema.
- CI em pull requests e pushes para `dev` e `main`.

## Parcialmente implementado

- Home: a abertura e a lista de projetos existem; experiência, competências e contato ainda são âncoras vazias.
- Conteúdo: contratos e amostras existem; a leitura publicada de perfil e experiência ainda não substitui as amostras.
- Projetos: a seção da Home lê o catálogo e aplica destaque, arquivo, ordem e estados de falha. Estudos de caso, rotas históricas e mídia do Cloudinary ainda não estão ligados.
- SEO: metadata básica e bloqueio de indexação existem; sitemap, canonical definitivo e imagem de compartilhamento ainda não.
- Acessibilidade: teclado, foco e refluxo da abertura foram exercitados; a auditoria completa depende das seções seguintes.

## Pendente

- Otimização dos assets e conversão para WebP.
- Animações e microinterações.
- Experiência.
- Skills.
- Contato.
- Rodapé definitivo.
- Página 404 definitiva.
- Integração completa com o CMS.
- SEO definitivo.
- Integração e validação dos ambientes de deploy.
- Migração do domínio e redirecionamentos.
- Homologação final.

## Dependências externas

- Sanity, para o conteúdo publicado.
- Cloudinary, para a mídia dos projetos.
- Vercel, para preview e produção da V2.
- Domínio atual, que permanece no site Nuxt até a migração.

## Validação ainda aberta

- Comparação visual com o Figma nas seções futuras.
- Conteúdo longo, zoom e leitor de tela nas páginas completas.
- Metas de Lighthouse depois que a Home definitiva existir.
- Isolamento, rotas e rollback descritos em [migration.md](migration.md).
