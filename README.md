# rodrigors.dev

Portfólio de Rodrigo Rodrigues, desenvolvedor front-end. A V2 reúne projetos web, experiência em aplicativos de vendas e estudos de decisões técnicas.

## Estado do projeto

Fundação técnica na branch `dev`. A Home definitiva, o CMS e a Vercel ainda não entram. O site atual em Nuxt segue em [rodrigors.dev](https://rodrigors.dev).

## Desenvolvimento

- Use `dev` para integrar e validar as mudanças. Abra uma pull request para `main` após a revisão.
- `main` será a origem da produção da V2. A conexão à Vercel e a geração das URLs ficam para o primeiro build.
- A troca do domínio exige uma etapa separada de migração e validação.
- Comandos, testes e variáveis de ambiente: [docs/development.md](docs/development.md).

## Arquitetura prevista

Next.js com App Router, TypeScript, styled-components e Motion. Conteúdo editável no Sanity e mídia no Cloudinary. A interface terá os temas Dante e Vergil, navegação por capítulos e versões responsivas.

## Documentação

- [Arquitetura](docs/architecture.md)
- [Sistema visual](docs/design-system.md)
- [Desenvolvimento](docs/development.md)
- [Conteúdo e regras de exibição](docs/cms-architecture.md)
- [Ambientes, migração e recuperação](docs/migration.md)
- [Plano de implementação e critérios de aceite](docs/implementation-plan.md)
