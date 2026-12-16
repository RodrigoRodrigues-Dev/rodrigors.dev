# Sistema visual

Valores lidos no Figma `rhdMHy5sDdmU3Pt4Whm1us`, página `302:906`. Hexadecimais ficam só em `src/styles/tokens.css`. Os temas reutilizam essas primitivas por custom properties.

## Cores

Dante, resolvidas no frame `443:1611` e na seção 05:

| Uso no tema                  | Primitiva      | Valor     |
| ---------------------------- | -------------- | --------- |
| Página                       | ivory          | `#f3f0eb` |
| Superfície                   | black          | `#211f21` |
| Superfície elevada           | dark           | `#292629` |
| Texto na página              | ink            | `#282426` |
| Texto secundário na página   | text on light  | `#554f4d` |
| Texto inverso                | ivory          | `#f3f0eb` |
| Texto secundário no escuro   | text secondary | `#cac3c1` |
| Texto discreto               | silver         | `#d0c7c9` |
| Acento                       | red            | `#a73143` |
| Acento profundo              | deep           | `#792b38` |
| Foco sobre superfície clara  | deep           | `#792b38` |
| Foco sobre superfície escura | accent         | `#ea9eab` |
| Borda na página              | light line     | `#d9d1ca` |
| Borda forte                  | line           | `#50444a` |

Vergil, variáveis nomeadas na seção 05:

| Uso no tema                  | Valor     |
| ---------------------------- | --------- |
| Página                       | `#f1f1f1` |
| Superfície sutil             | `#e7e7e8` |
| Superfície                   | `#1f2021` |
| Superfície elevada           | `#2b2c30` |
| Texto na página              | `#1f2021` |
| Texto secundário na página   | `#62676d` |
| Texto inverso                | `#f1f1f1` |
| Texto secundário no escuro   | `#c6ccd2` |
| Texto discreto               | `#d0d2d5` |
| Acento                       | `#316ea7` |
| Acento profundo              | `#074666` |
| Foco sobre superfície clara  | `#074666` |
| Foco sobre superfície escura | `#b2caea` |
| Borda na página              | `#d0d2d5` |
| Borda forte                  | `#444a50` |

Os frames `448:9769` (Dante) e `448:9782` (Vergil) desenham o foco como borda de 2 px no acento claro. Esse acento fica em `--color-focus-on-dark`, porque sobre as superfícies escuras o contraste passa de 3:1 (`#ea9eab` 7,78:1 em `#211f21`; `#b2caea` 9,74:1 em `#1f2021`). Sobre a página clara os mesmos tons ficam em 1,85:1 e 1,48:1. O foco de superfície clara usa o tom profundo da própria paleta: Dante `#792b38` (8,34:1 em `#f3f0eb`) e Vergil `#074666` (8,95:1 em `#f1f1f1`).

O anel de teclado é `outline` de 2 px com deslocamento de 2 px. `:focus:not(:focus-visible)` tira o anel só do foco por ponteiro. Em `[data-surface="dark"]` a cor troca para `--color-focus-on-dark`. Com `prefers-reduced-motion: reduce`, a duração de transição de todos os elementos, inclusive componentes, vai a `0s`.

Não entraram como token global: o fim de gradiente `#302b30` do cabeçalho Dante, misturas com alfa dos botões e o hexadecimal solto `#d1d4d1` no indicador de disponibilidade. São medidas de componente, não da paleta nomeada.

## Tipografia

Famílias OFL, baixadas no build pelo `next/font`. Nenhum itálico foi encontrado nos nós revisados.

| Família            | Pesos         | Onde aparece               |
| ------------------ | ------------- | -------------------------- |
| Barlow             | 400, 500, 600 | Corpo, nome, cargo e marca |
| Barlow Condensed   | 800           | Títulos de seção e botões  |
| IBM Plex Mono      | 400           | Metadados e rótulos curtos |
| Cormorant Garamond | 500           | Números de capítulo        |

Barlow Medium (500) está no nome e no cargo da Home 1440 (`443:1633`, `443:1627`) e da abertura 320 (`460:249`, `460:243`). A apresentação usa Regular (400) em `443:1634` e `460:250`. SemiBold (600) aparece na marca e nos destaques. O frame de 1280 px (`460:129`) desenha o nome em SemiBold a 34 px; 1440 e 320 usam Medium. Os dois pesos ficam carregados.

Fallbacks: Arial, Arial Narrow, ui-monospace/Consolas e Georgia. O `next/font` ajusta a métrica do fallback.

## Espaço e estrutura

Tokens de espaço repetidos: 8, 12, 16, 24, 32, 40 e 72. Variáveis ímpares do Figma (`9`, `11`, `13`, `17`, `21`, `23`, `25`, `29`, `43`) continuam locais até o componente que as usa.

A seção 09, nó `460:57`, define as aberturas. Os frames `460:223` e `460:437` são as aberturas de 320 px, Dante e Vergil. Também existem as cópias `446:4224` e `446:4269`.

| Largura     | Composição                                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------------------------- |
| 320         | Margem de 16 px. Faixa de capítulos com 48 px. Cabeçalho seguinte com 112 px. Ações empilhadas.                |
| 390         | Margem de 24 px, no mesmo grupo “390 e 320 px” da seção 09.                                                    |
| 768         | A régua lateral sai. Entra a faixa superior.                                                                   |
| 1280 e 1440 | Régua de 120 px. Conteúdo interno limitado a 1176 px. Inset de 72 px na coluna de 1320 px. Cabeçalho de 88 px. |

Alvos de toque: 44 px, quando possível.

## Movimento

A seção 09 diz: “Tema em 180 a 240 ms. Com movimento reduzido, aplicar as mudanças sem transição.”

Os tokens são `--motion-duration-theme-min: 180ms` e `--motion-duration-theme-max: 240ms`. A transição aplicada usa o máximo, 240 ms, para permanecer dentro do intervalo sem inventar um terceiro valor. Não há curva no arquivo. A função é `linear`. Com movimento reduzido, a duração de qualquer transição, incluindo a dos componentes, é `0s`.
