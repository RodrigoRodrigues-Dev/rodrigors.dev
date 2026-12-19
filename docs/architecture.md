# Arquitetura da V2

A aplicação usa Next.js 16.5.2 com App Router, React 19.3.1 e TypeScript 5.9.3 em modo strict. O diretório `src/` concentra o código. O alias `@/` aponta para `src/`.

## Diretórios

| Caminho          | Responsabilidade                               |
| ---------------- | ---------------------------------------------- |
| `src/app`        | Rotas, layout e metadata                       |
| `src/components` | Interface. Estilos ficam ao lado do componente |
| `src/styles`     | Reset, tokens e custom properties              |
| `src/lib`        | Fontes, registry de estilos, tema e metadata   |
| `src/config`     | Leitura de ambiente, sem segredos              |
| `src/types`      | Contratos de domínio, independentes do Sanity  |
| `e2e`            | Playwright                                     |

A leitura do Sanity fica em `src/services/content`. Sem `SANITY_PROJECT_ID` e `SANITY_DATASET`, a Home usa amostras de perfil e experiência. Uma consulta publicada vazia não é substituída por essas amostras. Perfil e experiência ainda não existem no schema do Nuxt, então esses dois blocos continuam em amostra mesmo quando os projetos publicados puderem ser lidos. O cliente não grava no CMS.

## Coluna

A Home usa um quadro compartilhado (`ContentFrame`). Até 1279 px ele ocupa a faixa com os recuos da seção 09. A partir de 1280 px fica centralizado na área que sobra depois da régua de 120 px. Os ancoramentos são 1048, 1176, 1480 e 1680 px, nas larguras 1280, 1440, 1920 e 2560. O teto é 1680 px. Tipografia, botões e ilustrações do Hero têm curvas próprias; não seguem a mesma proporção da coluna. Os tokens estão em `src/styles/tokens.css`.

## Renderização

Server Components são o padrão. O registry de styled-components é o limite cliente que coleta o CSS durante o SSR; os filhos continuam no servidor. `compiler.styledComponents` está ativo. A biblioteca não entra em `serverExternalPackages`. As rotas usam o runtime Node.

Tokens, reset e tema estão em CSS estático importado pelo layout. Um componente estilizado na página `/dev/foundation` confirma que o registry escreve CSS no HTML.

O scaffold gerado nesta máquina trazia `cacheComponents` e `partialPrefetching`, ligados por preferência salva do `create-next-app`. A fundação não usa esse modo. O HTML da página não varia por visitante, então a geração estática permanece disponível.

## Tema

Dante é o padrão e o tema sem JavaScript.

A preferência fica em `localStorage`, na chave `theme`. O layout estático renderiza `<html data-theme="dante">`. Um script bloqueante, com texto fixo, lê a chave e só aceita `dante` ou `vergil`. Valor ausente ou inválido volta para Dante e é removido. O script roda antes da pintura do conteúdo. `suppressHydrationWarning` existe apenas no atributo `data-theme` de `<html>`: o documento estático não pode conhecer a preferência, e o script precisa ajustá-la antes da hidratação. Sem essa exceção, o React reverteria o atributo e o tema piscava depois da carga.

### Opções rejeitadas

- Cookie lido com `cookies()` no layout. O HTML já sai correto e não há erro de hidratação, mas o layout inteiro deixa de ser estático. Um script lendo o mesmo cookie seria redundante.
- Cookie e script juntos. Dois mecanismos para o mesmo dado.
- Cookie sem leitura no servidor e sem script. O HTML estático não muda.
- Somente `localStorage` depois da hidratação. A primeira pintura seria Dante para quem escolheu Vergil.

Sem JavaScript o conteúdo permanece no HTML, em Dante. A preferência salva só é aplicada quando o script executa. Essa é a troca aceita para manter o documento cacheável.

A troca visual dura 240 ms, o limite superior do intervalo de 180 a 240 ms indicado na seção 09 do Figma. Não há curva de easing no arquivo; a transição usa `linear`. Com `prefers-reduced-motion: reduce`, a duração de transição de todos os elementos vai a `0s`, como o texto da seção pede: aplicar a mudança sem transição. A regra não fica restrita ao `html`, para alcançar também as transições dos componentes.

## Conteúdo

`Profile`, `Experience`, `Education`, `Project`, `Technology`, `SkillCategory` e `ProjectCaseStudy` vivem em `src/types/content.ts`. Hero, resumo e histórico devem sair do mesmo `Experience`. Disponibilidade (`open`, `selective`, `closed` ou ausente) não depende do vínculo. Freelance pode existir sem empresa. URLs de demonstração e repositório são opcionais para não enviar destinos privados ao navegador. O schema atual do Nuxt ainda exige `vercelUrl` e `githubUrl`; o mapeamento futuro descarta o que não for público. `routeName` permanece opaco.

Não há validação em runtime nesta etapa. Ela entra com a leitura do CMS. Nenhum catálogo local substitui um item removido.

## SEO

Metadata API, `lang="pt-BR"` e `metadataBase` a partir de `SITE_URL`. Canonical da home em `/`. Open Graph básico.

A indexação só é permitida quando as quatro condições valem ao mesmo tempo: `ALLOW_INDEXING=true`, `VERCEL_ENV=production`, host igual à origem de `SITE_URL` e caminho fora de `/dev`. O HTML estático não enxerga o host da requisição. Por isso o metadata da página usa apenas o par flag + ambiente de produção, e `src/proxy.ts` acrescenta `X-Robots-Tag: noindex` quando o host não é o canônico ou o caminho é temporário. Um cabeçalho `noindex` prevalece sobre um meta `index`. As páginas continuam estáticas. `robots.ts` lê o host em tempo de requisição, então o arquivo também distingue o alias temporário sem tornar o restante do app dinâmico.

`/dev/foundation` envia `noindex` sempre. Em `VERCEL_ENV=production` a rota responde 404, mesmo que `ENABLE_FOUNDATION_PAGE` esteja ligado. Fora da produção definitiva, a página só existe com essa flag.

Não há sitemap nem redirecionamento. As rotas históricas continuam listadas em [migration.md](migration.md): `/`, `/AboutMe`, `/Projects/Nike`, `/Projects/CoinPulse`, `/Projects/Weather App` e `/Projects/Cooks Delight`.

## Limitações

- A Home definitiva, a navegação e o CMS não fazem parte desta etapa.
- O seletor de tema da fundação não é o controle visual aprovado.
- A preferência de tema não é aplicada sem JavaScript.
- O Next.js incorpora variáveis de ambiente no build do servidor quando o acesso é estático. O build de validação liga `ENABLE_FOUNDATION_PAGE`. O build de produção futuro deve desligar essa variável.
- Não há valores de `z-index` no Figma. Nenhum token de empilhamento foi criado.
- `eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2` e `eslint-plugin-react@7.37.5` são as últimas versões publicadas e declaram peer até o ESLint 9. O `eslint-config-next@16.5.2` aceita ESLint `>=9`. O projeto fixa o ESLint 9.39.5. O npm avisa que essa linha está depreciada em favor da 10, mas a 10 deixa esses três plugins com peer inválido. Não usamos `--force` nem `--legacy-peer-deps`.
