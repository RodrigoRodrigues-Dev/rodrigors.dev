# Arquitetura

A aplicação usa Next.js 16.5.2 com App Router, React 19.3.1 e TypeScript 5.9.3 em modo strict. O código vive em `src/`. O alias `@/` aponta para esse diretório.

## Diretórios

| Caminho                     | Responsabilidade                                                           |
| --------------------------- | -------------------------------------------------------------------------- |
| `src/app`                   | Rotas, layout, metadata e composição das páginas                           |
| `src/components/brand`      | Wordmark e monograma                                                       |
| `src/components/layout`     | Estrutura compartilhada: skip link, cabeçalho, navegação, coluna e rodapé  |
| `src/components/sections`   | Seções da Home: Hero, divisória e Projetos                                 |
| `src/components/ui`         | Button e Availability                                                      |
| `src/components/theme`      | Seletor de tema                                                            |
| `src/components/foundation` | Página temporária do sistema visual                                        |
| `src/services/content`      | Leitura, amostras e regras de conteúdo                                     |
| `src/styles`                | Tokens, CSS global e condições responsivas                                 |
| `src/lib`                   | Fontes, registry de estilos, contraste, metadata, tema e script do Hero 3D |
| `src/config`                | Leitura de ambiente, sem segredos                                          |
| `src/assets`                | Imagens e ícones locais da interface                                       |
| `src/types`                 | Contratos internos, independentes do Sanity                                |
| `e2e`                       | Playwright                                                                 |

Cada componente ou família com mais de um arquivo fica numa pasta com o mesmo nome. `SiteFrame` e `SkipLink` seguem essa pasta mesmo com um único arquivo. O Hero separa a apresentação, em `Hero/`, o movimento de tema, em `Hero/motion/`, e o 3D, em `Hero/model/`. O tema compartilhado fica em `src/lib/theme/` e os scripts de inicialização, em `src/lib/hero/`. As imagens locais não ficam ao lado do componente.

## Renderização

Server Components são o padrão. Os limites de cliente atuais são:

- `StyledComponentsRegistry`, que coleta o CSS durante o SSR. Os filhos continuam no servidor.
- `ThemeSelector`, que reage à escolha do visitante.
- `HeroOpening`, que sincroniza o emblema inicial e os textos com a entrada da espada.
- `HeroModelArtwork`, que conecta o ciclo de vida do React à cena, às interações e à visibilidade. O controlador em `model/emblemController.ts` gerencia a entrada e o fallback do SSS usando o relógio e o renderizador compartilhados. O cache em `model/modelAssetCache.ts` compartilha os bytes entre solicitações.
- `HeroThemeMotion`, que observa as trocas explícitas na Home e controla os efeitos locais sem renderizar a cada quadro.
- `ChapterNav`, que observa rolagem, progresso e teclado.

`compiler.styledComponents` está ativo. Tokens, reset e tema ficam em CSS estático importado pelo layout. A Home e, quando habilitada, a rota `/dev/foundation` são prerenderizadas. O HTML não varia por visitante.

`loadHomeContent` usa `cache()` do React. O layout e a página compartilham a mesma leitura na mesma requisição. `loadProjects` também usa `cache()`: a página monta a seção e o layout decide se o capítulo Projetos permanece visível. Sem `SANITY_PROJECT_ID` e `SANITY_DATASET`, a leitura devolve a amostra de desenvolvimento. A Home lista só destaques não arquivados. Uma lista vazia confirmada, ou sem destaques, oculta a seção, o atalho do Hero e o capítulo. Uma falha de leitura mostra o estado de nova tentativa e não volta para a amostra.

## Conteúdo

Os componentes visuais recebem dados por propriedades. Eles não importam `samples.ts` nem documentos do Sanity.

A origem atual da abertura são as amostras em `src/services/content/samples.ts`. Os contratos estão em `src/types/content.ts`. Hero, resumo e a linha de emprego saem do mesmo `Experience`. O nome profissional alimenta o Hero e o rodapé.

## Tema

Dante é o padrão estático e o tema sem JavaScript.

1. O layout renderiza `<html data-theme="dante">`.
2. Um script bloqueante no `head` lê `localStorage` na chave `theme`. Só aceita `dante` ou `vergil`. Valor inválido volta para Dante.
3. O script aplica `data-theme` antes da pintura.
4. Um segundo script, no fim do `body`, sincroniza `aria-pressed` dos seletores com o tema já aplicado.
5. Na hidratação, `ThemeSelector` usa `useSyncExternalStore`. O snapshot do servidor é Dante, igual ao HTML estático. No cliente, o snapshot lê `data-theme`.
6. A escolha manual atualiza o documento, tenta gravar a preferência e notifica todos os seletores montados.

`data-theme` é o estado ativo da sessão. `localStorage` é só a persistência. Se a leitura ou a escrita falhar, a troca continua na sessão. Não há cookie nem outro armazenamento.

`suppressHydrationWarning` existe apenas no `data-theme` de `<html>`, porque o documento estático não conhece a preferência e o script precisa ajustá-la antes da hidratação.

Sem JavaScript, o conteúdo permanece no HTML em Dante.

O seletor indica o destino imediatamente. A Home anima a troca conforme o [sistema visual](design-system.md#movimento). Com `prefers-reduced-motion: reduce`, a troca é imediata e não cria camadas de animação.

### Opções rejeitadas

- Cookie lido com `cookies()` no layout. O HTML sairia correto, mas a página deixaria de ser estática.
- Aplicar a preferência só depois da hidratação. Quem escolheu Vergil veria Dante na primeira pintura.

## SEO

A Metadata API define `lang="pt-BR"`, canonical da Home e Open Graph básico. O nome nos metadados ainda não lê o contrato do perfil.

A indexação exige `ALLOW_INDEXING=true`, `VERCEL_ENV=production`, host igual a `SITE_URL` e caminho fora de `/dev`. `src/proxy.ts` envia `X-Robots-Tag: noindex` nos demais casos, sem tornar as páginas dinâmicas.

`/dev/foundation` envia `noindex` sempre. Em `VERCEL_ENV=production` a rota responde 404.

Não há sitemap nem redirecionamentos da V2. As rotas históricas estão em [migration.md](migration.md).

## Assets locais

Imagens raster da interface entram como WebP em `src/assets/images`. Ícones permanecem SVG em `src/assets/icons`. Os componentes importam esses arquivos com `@/assets`. Não há `index.ts` de reexportação.

Os favicons ficam em `public/favicon-dante.svg` e `public/favicon-vergil.svg`, com URL estável para o script do tema. Imagens de projeto hospedadas no Cloudinary não são copiadas para o repositório.

Novas imagens locais seguem a mesma regra: original como fonte, WebP quando o arquivo for raster, SVG quando for vetor, e dimensão de origem justificada pelo maior tamanho de exibição e pelo DPR necessário.

## Limites atuais

- Experiência completa, competências e contato ainda não estão na Home.
- Os estudos de caso e as rotas históricas `/Projects/...` ainda não foram montados. Sem estudo e sem URL pública, a linha do projeto não inventa um destino.
- O currículo permanece sem URL nas amostras.
- A leitura do CMS de perfil e experiência ainda não substitui as amostras.
- ESLint permanece na linha 9.39.5 porque os plugins usados declaram peer até essa versão.
