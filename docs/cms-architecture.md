# Conteúdo e publicação

Os contratos internos vivem em `src/types/content.ts`. Eles não dependem do formato do Sanity. A Home atual lê amostras locais. A seção de projetos já renderiza o catálogo visível; perfil e experiência continuam nas amostras.

## Responsabilidades

| Fonte                 | Responsabilidade                                                |
| --------------------- | --------------------------------------------------------------- |
| Amostras locais       | Perfil, experiências, tecnologias e destaques da abertura       |
| Sanity, no futuro     | Dados editoriais, destinos, ordem, visibilidade e currículo     |
| Cloudinary, no futuro | Imagens e vídeos dos projetos                                   |
| Aplicação             | Composição, marca, temas, capítulos, datas e regras de exibição |

## Contratos atuais

- `Profile`: `displayName`, `professionalTitle`, `description`, `compactDescription`, `regularDescription`, `biography`, `availability`, `resumeUrl` e `contact`.
- `Experience`: empresa, cargo, datas, vínculo, destaques e tecnologias.
- `OpeningTechnology`: `id`, `name` e `showInCompact`.
- `OpeningHighlight`: `id`, `label`, `title` e `detail`.
- `Project`, `Education`, `SkillCategory`, `Technology` e `ProjectCaseStudy` já estão tipados para as seções seguintes.

Conteúdo editorial: nome, cargo, empresa, disponibilidade, tecnologias, descrições, destaques, experiências e currículo.

Texto de interface: `Ver projetos`, `Entre em contato`, `Aparência`, `Início`, `Explorar` e os rótulos da navegação. Esses textos não precisam vir do CMS.

## Abertura

O nome profissional alimenta o Hero e o rodapé. A marca `rodrigors.dev` não faz parte do perfil.

As tecnologias da abertura saem de uma única lista ordenada. A variante compacta mostra só os itens com `showInCompact`. A variante regular mostra a lista inteira. Lista vazia não renderiza a linha. Um único item não recebe separador.

Os destaques da abertura são independentes da primeira coluna do resumo. Essa coluna continua ligada à experiência selecionada.

## Experiência

A data civil usa `America/Sao_Paulo`. Experiência com início futuro não aparece. Fim anterior ao início é inválido.

1. Com um vínculo ativo, a Home usa esse vínculo e mostra a linha de emprego.
2. Com vários ativos, prevalece o único marcado como principal. Se a marcação for inconsistente, vale o início mais recente e o desempate pelo identificador.
3. Sem vínculo ativo, a linha de emprego some e o resumo mostra a última experiência encerrada com o rótulo `Última experiência`.
4. Sem histórico, a coluna de experiência some.
5. Freelance pode existir sem empresa.

Enquanto o vínculo aprovado estiver ativo, o rótulo permanece `Em produção`.

A disponibilidade `open`, `selective`, `closed` ou ausente não depende do emprego. `closed` ou ausente oculta o indicador.

Campos opcionais ausentes não inventam substituto. `resumeUrl` nulo oculta o atalho de currículo. Empresa nula omite o nome da empresa e mantém o cargo.

## Projetos

O contrato de `project` preserva os campos atuais do Nuxt durante a coexistência. O mapeamento futuro descarta destino privado antes de chegar ao navegador. `routeName` permanece opaco.

A Home lista os destaques não arquivados, em `sortOrder`. Sem estudo de caso, a ação abre a aplicação quando há URL pública e some quando não há destino. O estudo de caso e a rota `/Projects/[routeName]` entram depois, sem alterar o schema atual.

Uma consulta publicada vazia não é substituída pela amostra. Sem `SANITY_PROJECT_ID` e `SANITY_DATASET`, `readProjects` devolve a amostra de desenvolvimento. Sem imagem, a linha omite a miniatura em vez de inventar uma captura.

## Atualização futura

A Home é prerenderizada com a data do build. Quando o CMS entrar, a página deve ser revalidada na publicação e na virada da data civil, sem tornar a Home dinâmica sem necessidade.

Pendências de validação futura:

- Conteúdo profissional longo em navegador real.
- Lista de tecnologias sem itens habilitados para a variante compacta.
- Nome profissional nos metadados.
- Currículo com URL real.

Schemas, documentos, Studio e Cloudinary não são alterados por esta aplicação neste estágio.
