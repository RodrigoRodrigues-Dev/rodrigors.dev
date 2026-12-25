# Desenvolvimento

## Pré-requisitos

- Node.js 24, conforme `engines` em `package.json`
- npm com `package-lock.json`

## Instalação

```bash
npm ci
```

Copie `.env.example` para `.env.local`. No Windows:

```bash
copy .env.example .env.local
```

No macOS ou Linux, use `cp`.

## Ambiente local

```bash
npm run dev
```

A Home fica em `http://localhost:3000`. A página `/dev/foundation` só existe com `ENABLE_FOUNDATION_PAGE=true` e fora de `VERCEL_ENV=production`.

Para reproduzir o build de produção localmente:

```bash
npm run build
npm run start
```

O `next start` serve o resultado de `.next`. Um build antigo não reflete alteração posterior no código.

## Scripts

| Comando                | Função                                  |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Servidor local                          |
| `npm run build`        | Build de produção                       |
| `npm run start`        | Serve o build                           |
| `npm run lint`         | ESLint                                  |
| `npm run typecheck`    | `next typegen && tsc --noEmit`          |
| `npm run format`       | Prettier escreve                        |
| `npm run format:check` | Prettier confere                        |
| `npm run test`         | Vitest                                  |
| `npm run test:watch`   | Vitest em observação                    |
| `npm run test:e2e`     | Playwright. Exige o build anterior      |
| `npm run check`        | Tipos, lint, formato e testes unitários |

## Variáveis

| Variável                                                                         | Uso                                                                    |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `SITE_URL`                                                                       | Origem pública para canonical e Open Graph                             |
| `ALLOW_INDEXING`                                                                 | Libera indexação só junto com produção e host canônico                 |
| `ENABLE_FOUNDATION_PAGE`                                                         | Liga `/dev/foundation` fora da produção definitiva                     |
| `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_VERSION`, `SANITY_READ_TOKEN` | Leitura futura do CMS. Sem projeto e dataset, os projetos usam amostra |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`           | Reservadas. Ainda não há leitura de mídia                              |

Não grave valores reais no Git. Tokens de leitura ficam só no servidor.

## Testes

Vitest cobre tema, contraste, disponibilidade, conteúdo da abertura, leitura e seleção de projetos e indexação. Playwright cobre a Home, a seção de projetos, a fundação, os temas, o foco, o salto de conteúdo, a navegação por teclado e as aberturas responsivas.

Antes do Playwright local:

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

O `webServer` sobe `next start` na porta 3100 com `ENABLE_FOUNDATION_PAGE=true`.

Se um teste falhar:

1. Leia a expectativa e o valor recebido.
2. Reproduza com `npm run test` ou `npm run test:e2e`.
3. No Playwright, abra o relatório HTML e o trace da falha.
4. Confira se o build usado é o atual.
5. Não aumente tolerância nem remova a expectativa para fazer o teste passar.

No CI, uma falha do Playwright publica `playwright-report` e `test-results` como artefato `playwright-diagnostics`.

## GitHub Actions

A workflow `.github/workflows/ci.yml` roda em pull requests e em pushes para `dev` e `main`. A ordem é `npm ci`, `check`, `build`, instalação do Chromium com dependências e `test:e2e`. A workflow não faz deploy.

O CI usa Linux. A linha de tecnologias mobile depende do `letter-spacing` documentado no sistema visual, porque a métrica da fonte difere entre Windows e Linux.

## Branches

- `dev` integra e valida as mudanças.
- `main` permanece a referência de produção da V2.
- A promoção para `main` acontece depois de revisão.

Fluxo adotado:

1. Implementação
2. Validação local
3. Revisão
4. Commit em português
5. Push na `dev`
6. Validação do GitHub Actions

## Versões principais

- next 16.5.2
- react 19.3.1
- styled-components 6.7.0
- typescript 5.9.3
- vitest 5.1.2
- @playwright/test 1.66.0
