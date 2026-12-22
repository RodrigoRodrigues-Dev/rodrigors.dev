# Orientações para trabalhar no portfólio

Leia o README e a documentação da área que será alterada. Antes de editar, confira branch, estado do Git e alterações locais. Preserve mudanças de outras pessoas.

- Trabalhe a partir de dev e mantenha main como referência de produção. A aplicação anterior em Nuxt vive em outro repositório.
- Consulte o design aprovado no Figma na página principal. Preserve os temas Dante e Vergil. Use a seção 07 para conteúdo, a 08 para estados e a 09 para comportamento responsivo. Se o arquivo não estiver acessível, informe quais comparações ficaram pendentes.
- Mantenha conteúdo visível em pt-BR e identificadores de código em inglês. Prefira componentes de servidor para leitura e composição. Restrinja código de cliente aos limites interativos.
- Não duplique dados de carreira ou projetos entre seções. Preserve rotas históricas e valide alterações de schema nos dois consumidores antes de promover.
- Nunca registre credenciais, dados privados ou cópias dos datasets neste repositório. Não publique rascunhos em páginas ou caches públicos.
- Para mudanças visuais, compare capturas nos dois temas. Execute os comandos de validação aplicáveis ao estágio do projeto. Informe o que passou, o que falhou e o que não foi executado.
- A conexão à Vercel fica para o primeiro build. Alterar o domínio, o CMS de produção ou o site Nuxt exige uma tarefa explícita de migração.

## Convenções da aplicação

- Importe com o alias `@/`. Mantenha componentes de servidor como padrão e o cliente só no que reage a evento.
- Cores e medidas reutilizáveis vivem em `src/styles/tokens.css`. Não duplique o hexadecimal em TypeScript.
- Dante é o tema inicial. A preferência fica em `localStorage` (`theme`) e o script de `src/lib/theme/theme-script.ts` a aplica antes da pintura. Não leia essa preferência com `cookies()` no layout.
- A rota `/dev/foundation` só existe com `ENABLE_FOUNDATION_PAGE=true` e fora de `VERCEL_ENV=production`. Ela não pode ser indexada.
- O foco visível usa `--color-focus-on-light` ou `--color-focus-on-dark`. Não reutilize o acento claro sobre a página.
- Indexar exige `ALLOW_INDEXING=true`, `VERCEL_ENV=production` e o host de `SITE_URL`. O proxy cobre os outros hosts sem tornar as páginas dinâmicas.

## Autoria dos commits

- Preserve a identidade Git configurada pelo desenvolvedor e os créditos de colaboradores humanos.
- Não adicione agentes de IA como coautores nem inclua assinaturas automáticas de ferramentas, como `Co-authored-by` para agentes ou `Made-with: Cursor`.
- Antes do push, confira as mensagens completas de todos os novos commits com `git log --format=%B @{u}..HEAD`. Se a ferramenta tiver inserido um crédito automático de IA, corrija a mensagem local antes de enviar. Não reescreva histórico já publicado sem autorização explícita.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
