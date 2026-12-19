# Desenvolvimento

Node.js 24 LTS. npm com `package-lock.json`.

```bash
npm ci
copy .env.example .env.local
npm run dev
```

A página de verificação fica em `http://localhost:3000/dev/foundation`. Ela só existe quando `ENABLE_FOUNDATION_PAGE=true`.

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
| `npm run test:watch`   | Vitest em modo observação               |
| `npm run test:e2e`     | Playwright. Exige o build anterior      |
| `npm run check`        | Tipos, lint, formato e testes unitários |

O build usado pelo Playwright precisa enxergar `ENABLE_FOUNDATION_PAGE=true`. O `webServer` sobe `next start` na porta 3100.

## Testes

Vitest cobre a resolução do tema, a preferência inválida, o seletor que grava `localStorage`, o contraste dos botões primários, a disponibilidade, os tokens de foco e a indexação por flag, ambiente e host. Playwright cobre o HTML inicial, a troca, o recarregamento, a navegação, o fallback, a página sem JavaScript com o CSS do SSR aplicado, o movimento reduzido nos componentes, o foco por teclado, o `noindex` deste deployment, as larguras 320, 390, 768, 1280, 1440, 1920 e 2560 nos dois temas e a largura da coluna em 1280, 1440, 1912, 1920, 2560 e 3440.

`npm run check` gera os tipos de rota com `next typegen` antes do `tsc`, então a checagem não depende de um `.next` deixado por um build anterior. A ordem da workflow é `npm ci`, `check`, `build` e `test:e2e`.

A workflow `.github/workflows/ci.yml` roda em pull requests e em pushes para `dev` e `main`. Ela executa `check`, `build` e Playwright. Não faz deploy.

## Versões instaladas

- next 16.5.2
- react 19.3.1
- react-dom 19.3.1
- styled-components 6.7.0
- typescript 5.9.3
- eslint 9.39.5
- eslint-config-next 16.5.2
- prettier 3.10.3
- vitest 5.1.2
- @testing-library/react 16.3.3
- @testing-library/jest-dom 8.0.0
- @playwright/test 1.66.0

Motion, Sanity, Cloudinary, Tailwind e Analytics não foram instalados. styled-components 7 continua em pré-lançamento e não foi usado.
