# Sistema visual

Valores lidos no Figma `rhdMHy5sDdmU3Pt4Whm1us`, página `302:906`. Hexadecimais de paleta ficam em `src/styles/tokens.css`. Os temas reutilizam essas primitivas por custom properties.

## Arquivos

| Arquivo                 | Papel                                                                     |
| ----------------------- | ------------------------------------------------------------------------- |
| `src/styles/tokens.css` | Primitivas, tokens semânticos, espaço, estrutura, tipo fluido e movimento |
| `src/styles/global.css` | Reset, foco, seleção e movimento reduzido                                 |
| `src/styles/media.ts`   | As 16 condições de viewport usadas pelos styled-components                |
| `PageFrame`             | `Grid`, `Stage` e o contexto `container-name: stage`                      |
| `ContentFrame`          | Recuos e largura da coluna                                                |
| `Hero.styles.ts`        | Estrutura, tipografia, ações, tecnologias e resumo da abertura            |
| `HeroArtwork.styles.ts` | Espadas e emblema                                                         |

`global.css` mantém as mesmas larguras em media queries estáticas. `media.ts` usa `min-width` e, quando a regra vale só abaixo de um ponto, `(width < Npx)`. Essa forma fecha a faixa fracionária que `max-width: N-1` deixava aberta.

## Cores

Dante, frame `443:1611` e seção 05:

| Uso no tema                  | Token                            | Valor     |
| ---------------------------- | -------------------------------- | --------- |
| Página                       | `--color-background`             | `#f3f0eb` |
| Superfície                   | `--color-surface`                | `#211f21` |
| Superfície elevada           | `--color-surface-raised`         | `#292629` |
| Texto na página              | `--color-text-primary`           | `#282426` |
| Texto secundário na página   | `--color-text-secondary`         | `#554f4d` |
| Texto inverso                | `--color-text-inverse`           | `#f3f0eb` |
| Texto secundário no escuro   | `--color-text-inverse-secondary` | `#cac3c1` |
| Acento                       | `--color-accent`                 | `#a73143` |
| Foco sobre superfície clara  | `--color-focus-on-light`         | `#792b38` |
| Foco sobre superfície escura | `--color-focus-on-dark`          | `#ea9eab` |

Vergil, seção 05:

| Uso no tema                  | Valor     |
| ---------------------------- | --------- |
| Página                       | `#f1f1f1` |
| Superfície                   | `#1f2021` |
| Superfície elevada           | `#2b2c30` |
| Texto na página              | `#1f2021` |
| Texto secundário na página   | `#62676d` |
| Texto inverso                | `#f1f1f1` |
| Texto secundário no escuro   | `#c6ccd2` |
| Acento                       | `#316ea7` |
| Foco sobre superfície clara  | `#074666` |
| Foco sobre superfície escura | `#b2caea` |

O degradê da abertura e do cabeçalho é `--gradient-opening`:

- Dante: `linear-gradient(90deg, #211f21, #302b30)`
- Vergil: `linear-gradient(90deg, #1f2021, #2b2c30)`

`#302b30` é `--palette-dante-gradient-end`. No Vergil o fim do degradê reutiliza a superfície elevada.

Continuam locais: hover e active dos botões, `#d1d4d1` da disponibilidade e os fins de degradê da barra, `#41131a` e `#132b41`.

## Contraste

Valores calculados com os tokens atuais:

| Par                                            | Razão  |
| ---------------------------------------------- | ------ |
| Foco Dante claro `#792b38` em `#f3f0eb`        | 8,34:1 |
| Foco Vergil claro `#074666` em `#f1f1f1`       | 8,95:1 |
| Foco Dante escuro `#ea9eab` em `#211f21`       | 7,78:1 |
| Foco Vergil escuro `#b2caea` em `#1f2021`      | 9,74:1 |
| Texto inverso Dante `#f3f0eb` em `#a73143`     | 5,84:1 |
| Texto inverso Vergil `#f1f1f1` em `#316ea7`    | 4,74:1 |
| Texto secundário Dante `#cac3c1` em `#a73143`  | 3,82:1 |
| Texto secundário Vergil `#c6ccd2` em `#316ea7` | 3,31:1 |

O seletor selecionado usa texto inverso, porque o texto secundário sobre o acento fica abaixo de 4,5:1. O anel de teclado é `outline` de 2 px com deslocamento de 2 px. Em `[data-surface="dark"]` a cor troca para `--color-focus-on-dark`.

## Tipografia

| Família            | Pesos         | Onde aparece                                      |
| ------------------ | ------------- | ------------------------------------------------- |
| Barlow             | 400, 500, 600 | Corpo, nome, cargo e marca                        |
| Barlow Condensed   | 600, 800      | Navegação e botões                                |
| IBM Plex Mono      | 400           | Metadados e tecnologias                           |
| Cormorant Garamond | 500           | Título da fundação e índices da seção de projetos |

A linha de tecnologias mobile usa IBM Plex Mono 13 px e `letter-spacing: -0.01em`. Sem esse ajuste, a linha completa mede cerca de 344 px no Chromium do Linux e 335 px no Windows, e quebra em 390 px só no Linux.

A marca, o título, o nome, o texto e a altura dos botões do Hero têm âncoras próprias a partir de 1440 px. A marca calcula o tamanho no próprio Wordmark. Título, nome, texto e botões leem variáveis declaradas no Hero.

## Estrutura

`Stage` define `container-type: inline-size` e `container-name: stage` a partir de 768 px. As unidades `cqw` usam a largura desse palco. A partir de 1280 px a régua ocupa 120 px, então a conta desconta essa faixa. `100vw` só entra no reflow da marca abaixo de 320 px, onde o palco ainda não é container.

| Largura      | Composição                                                                 |
| ------------ | -------------------------------------------------------------------------- |
| 320          | Margem de 16 px. Ações empilhadas.                                         |
| 390          | Margem de 24 px. Ações lado a lado. Tecnologias com a lista regular.       |
| 768          | Margem fluida a partir de 40 px. Resumo em duas colunas. Espadas visíveis. |
| 1024         | Margem fluida a partir de 48 px. Resumo ainda em duas colunas.             |
| 1194         | Resumo em quatro colunas.                                                  |
| 1280         | Régua de 120 px. Coluna de 1048 px.                                        |
| 1440         | Coluna de 1176 px. Cabeçalho de 88 px. Emblema visível.                    |
| 1920         | Coluna de 1480 px. Cabeçalho de 96 px.                                     |
| 2560 e acima | Coluna limitada a 1680 px.                                                 |

Entre 1280 e 2560 a coluna cresce com a área ao lado da régua, não com `100vw`.

As 16 condições de `media.ts` são: abaixo de 320, a partir de 360, abaixo de 390, a partir de 390, a partir de 430, de 431 até antes de 768, abaixo de 768, de 390 até antes de 768, a partir de 768, de 768 até antes de 1280, a partir de 1024, a partir de 1194, abaixo de 1280, a partir de 1280, a partir de 1440 e a partir de 1920.

## Camadas

| Token              | Valor | Uso             |
| ------------------ | ----- | --------------- |
| `--z-header`       | 4     | Cabeçalho       |
| `--z-rail`         | 5     | Régua           |
| `--z-chapter-menu` | 6     | Menu compacto   |
| `--z-skip-link`    | 8     | Atalho de salto |

Espadas e emblema usam `z-index: 1` local, acima do fundo da abertura.

## Movimento

A escolha é imediata. As transições simples de cor continuam lineares em 240 ms. Só a troca explícita na Home dispara a sequência do Hero: corte diagonal para Vergil (600 ms) e arco radial para Dante (760 ms). Abaixo de 768 px, o eixo principal passa para a barra da marca e os tempos caem para 500 e 620 ms, respectivamente. No desktop o eixo da espada permanece, com bloom na `/` sem o traço de varredura. O emblema recebe luz secundária quando visível, a partir de 1440 px.

`HeroThemeMotion` usa Web Animations nos contêineres das espadas e na revelação da paleta. `motionGeometry` mede a arte uma vez por troca e `themeLight` desenha luz e partículas em um canvas local com tokens `--fx-*`. Se a imagem não estiver pronta ao fim da saída (22%), a luz se dissipa sem repetir a entrada quando a imagem chegar.

Outra escolha interrompe a anterior. Redimensionar ou ativar movimento reduzido encerra a sequência. Com movimento reduzido, não há animação. A carga inicial e a restauração do tema também não disparam o efeito.

## Componentes na Home

Button, ThemeSelector, Wordmark e Availability já aparecem na Home. A página `/dev/foundation` continua sendo a vitrine do sistema visual.

O botão primário do Hero usa a variante `soft` no contato. Hover e active do primário permanecem no componente.

## Assets

Os recursos visuais locais ficam em `src/assets/` e entram nos componentes por import estático com o alias `@/assets`.

- `src/assets/images/hero/`: emblema da abertura e as duas espadas, em WebP lossless, na resolução original.
- `src/assets/images/themes/`: emblemas do seletor, em WebP lossless, reduzidos para caber em 84 px. Essa origem cobre 28 px em DPR 3.
- `src/assets/icons/`: monograma, indicador, marca de emprego, ponta da régua e os SVGs preservados de identidade.
- Favicons em `public/favicon-dante.svg` e `public/favicon-vergil.svg`. O Dante é o padrão. O script do tema cria/troca o `link rel="icon"` (sem `metadata.icons`, que reinseria o Dante na hidratação). O seletor observa o `head` e mantém um único ícone.
- `src/assets/icons/header-slash.svg` guarda a exportação Dante da barra. O cabeçalho desenha a mesma forma em SVG inline, com as cores do tema.
- `src/assets/icons/close.svg` guarda a exportação clara do ícone de fechar. O menu desenha o mesmo traço em SVG inline, com `currentColor`.

Raster da interface usa WebP. Vetor permanece SVG. Imagens de projeto continuam no Cloudinary e não entram nesta pasta.

O seletor baixa os dois emblemas, porque ambos ficam visíveis. As espadas continuam no HTML estático e o CSS esconde a do tema inativo. No Chromium medido, a espada oculta não foi transferida na carga inicial. O emblema da abertura permanece em 80 × 80 px: não há origem maior disponível.
