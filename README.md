# rodrigors.dev

Portfólio de Rodrigo Rodrigues, desenvolvedor front-end. A V2 apresenta a abertura do site, os temas Dante e Vergil e a base técnica para projetos, experiência, competências e contato.

O site em uso continua em [rodrigors.dev](https://rodrigors.dev). Esta aplicação ainda não substitui esse endereço.

## Objetivo

Reunir o trabalho profissional em uma interface própria, com conteúdo separado da apresentação e leitura futura no Sanity. A marca `rodrigors.dev` é independente do nome profissional exibido na página.

## Estado atual

A branch `dev` contém a fundação, a abertura da Home e a lista de projetos. Experiência, competências e contato ainda não foram montados.

Disponível agora:

- Cabeçalho com marca, seletor de tema e atalhos.
- Navegação por capítulos, com menu compacto e régua a partir de 1280 px.
- [Hero 3D opcional](docs/hero-3d.md) com espadas, emblema SSS, pausa e fallback WebP. O clone limpo funciona sem os modelos.
- Abertura com título, marca, nome, descrição, vínculo atual, disponibilidade, ações, tecnologias e resumo.
- Rodapé mínimo com o nome profissional e o tema ativo.
- Temas Dante e Vergil, com preferência persistida quando o navegador permite.
- Página temporária `/dev/foundation` para conferir o sistema visual.
- Lista de projetos na Home, com amostras locais enquanto o Sanity não estiver configurado.

Planejado, ainda não entregue:

- Seções de experiência, competências e contato.
- Estudos de caso e rotas históricas dos projetos.
- Rodapé e página 404 definitivos.
- Integração completa com o Sanity e o Cloudinary.
- SEO de produção e animações das seções futuras.
- Publicação da V2 e migração do domínio.

## Tecnologias

- Next.js 16.5.2 com App Router
- React 19.3.1
- TypeScript 5.9.3
- styled-components 6.7.0
- Vitest e Playwright

Motion, Sanity SDK, Cloudinary e analytics não fazem parte das dependências atuais.

## Desenvolvimento

Requisitos: Node.js 24 e npm.

```bash
npm ci
copy .env.example .env.local
npm run dev
```

No macOS ou Linux, use `cp .env.example .env.local`.

A página de verificação fica em `http://localhost:3000/dev/foundation` quando `ENABLE_FOUNDATION_PAGE=true`.

| Comando             | Função                                  |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Servidor local                          |
| `npm run build`     | Build de produção                       |
| `npm run start`     | Serve o build                           |
| `npm run lint`      | ESLint                                  |
| `npm run typecheck` | Tipos                                   |
| `npm run format`    | Prettier                                |
| `npm run test`      | Vitest                                  |
| `npm run test:e2e`  | Playwright, depois do build             |
| `npm run check`     | Tipos, lint, formato e testes unitários |

Variáveis, fluxo de branches e CI estão em [docs/development.md](docs/development.md).

## Temas e acessibilidade

Dante é o tema inicial. A escolha fica em `localStorage` e é aplicada antes da primeira pintura. Sem JavaScript, a página permanece em Dante.

A interface usa landmarks, um conteúdo principal, salto por teclado, foco visível e respeito a `prefers-reduced-motion`. Esses cuidados não equivalem a uma declaração de conformidade integral com WCAG.

## Documentação

- [Arquitetura](docs/architecture.md)
- [Sistema visual](docs/design-system.md)
- [Desenvolvimento](docs/development.md)
- [Conteúdo e regras de exibição](docs/cms-architecture.md)
- [Ambientes, migração e recuperação](docs/migration.md)
- [Plano de implementação](docs/implementation-plan.md)
