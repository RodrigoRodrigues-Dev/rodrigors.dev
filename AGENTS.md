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
- Dante é o tema inicial. A preferência fica em `localStorage` (`theme`) e o script de `src/lib/theme-script.ts` a aplica antes da pintura. Não leia essa preferência com `cookies()` no layout.
- A rota `/dev/foundation` só existe com `ENABLE_FOUNDATION_PAGE=true` e não pode ser indexada.

## Autoria dos commits

- Preserve a identidade Git configurada pelo desenvolvedor e os créditos de colaboradores humanos.
- Não adicione agentes de IA como coautores nem inclua assinaturas automáticas de ferramentas, como `Co-authored-by` para agentes ou `Made-with: Cursor`.
- Antes do push, confira as mensagens completas de todos os novos commits com `git log --format=%B @{u}..HEAD`. Se a ferramenta tiver inserido um crédito automático de IA, corrija a mensagem local antes de enviar. Não reescreva histórico já publicado sem autorização explícita.
