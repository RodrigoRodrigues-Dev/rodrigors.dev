# Hero 3D e navegação

A V16.2 Fade definiu a composição visual do Hero e da navegação: crest 2D central na abertura, sequência de seis grupos de texto sincronizada ao golpe 3D (ou revelação aos 260 ms), luz ambiente constante com pulso no impacto, divisória antes de Projetos, trilho lateral com destaque deslizante e CTAs conforme o Figma. O núcleo 3D permanece o da V13.1 (fincada com fator 0,32, SSS V3, suspensão sem descartar canvas ou GLB ao sair da viewport). A Home continua estática. Com o 3D habilitado e elegível, a espada WebP deixa de ser a primeira pintura e permanece só como contingência. A entrada inicial no F5 usa o mesmo golpe da troca de tema: fincada de 850 ms ou corte de 282 ms. A partir de 1440 px, o emblema SSS V3 substitui o WebP `hero-emblem` depois da primeira apresentação da espada.

## Referência e manutenção

A V17.3 preserva o movimento aprovado e carrega a textura estática `air-noise.png` no HTML inicial. O canvas muda de dimensão para o voo. Não estique o buffer de repouso com uma transformação CSS. O CLS observado na versão de referência foi 0,030 em desktop e aproximadamente 0,062 no mobile. Esses números são medições locais, não limites universais.

Desde a V17.4, o cache de bytes em memória mantém uma transferência por modelo enquanto o módulo está ativo. A troca de tema cancela a apresentação anterior sem abortar o download compartilhado. Uma resposta inválida descartada pelo carregador só remove os próprios bytes. A próxima seleção pode buscar o modelo de novo.

O controlador do SSS recebe o estado da espada e compartilha seu ciclo de renderização. Em caso de falha, mantém o WebP e suspende novas tentativas até o evento `online`, restauração do contexto ou nova montagem. A espada continua independente.

## Configuração local

Mantenha os GLBs em um diretório privado fora do repositório. A variável de servidor `HERO_MODEL_DIR` deve apontar para o caminho absoluto desse diretório. Use o servidor em 127.0.0.1. A rota `/models/[file]` só aceita `devil-sword-dante-web.glb`, `yamato-polycrafted-web.glb` e `SSS-v2.glb`, exige que o piloto esteja habilitado e rejeita hosts diferentes de loopback ou a presença da variável VERCEL. A verificação de Host não oferece autenticação. Não exponha o servidor à rede nem por túneis.

- `NEXT_PUBLIC_ENABLE_HERO_3D=true` ativa o 3D a partir de 768 px.
- `NEXT_PUBLIC_HERO_3D_MOBILE=true` também mostra a espada abaixo das tecnologias em telas menores. Requer a opção anterior.
- As opções públicas são incorporadas durante a compilação. Reinicie o desenvolvimento ou refaça o build após alterá-las. Os padrões ficam desativados.

## Abertura

Com movimento permitido e rolagem no topo, outro script bloqueante define `data-opening`. O emblema 2D do tema (`crest-dante` / `crest-vergil`) fica centralizado por até 260 ms ou até a entrada do modelo, o que vier primeiro. `data-copy-visible` libera os textos se o GLB atrasar; com 3D, `window.startOpening` e `window.impact15` alinham a sequência ao progresso da fincada (850 ms) ou do corte (282 ms). Cabeçalho, trilho, divisória e rodapé não entram na sequência. Movimento reduzido e links profundos pulam o crest.

## Inicialização

Um script bloqueante no `head` marca `data-hero-3d="loading"` antes da primeira pintura quando o 3D está ligado, a viewport é elegível, o `IntersectionObserver` existe e o navegador oferece WebGL. O CSS reserva o espaço da espada e do emblema e mantém os WebPs transparentes. Textos e controles seguem visíveis. Sem JavaScript, o script não roda e o HTML entrega o WebP.

O Three.js entra sob demanda. Só o GLB do tema ativo é pedido. O canvas compartilhado aparece depois que geometria, materiais, luz e câmera estão prontos. A entrada no carregamento e a chegada na troca de tema usam o mesmo golpe e só então seguem o movimento ambiente. Movimento reduzido apresenta a pose estável, sem voo. Um carregamento lento permanece em `loading`; não há temporizador curto que trate a espera como falha.

Estados em `data-hero-3d`:

- `disabled`: viewport sem 3D.
- `loading`: Three.js ou GLB ainda em curso; região da espada transparente.
- `ready`: primeiro quadro válido, inclusive com movimento reduzido.
- `entering`: animação de entrada da malha.
- `active`: movimento ambiente.
- `transitioning`: troca de tema com a malha anterior visível até o próximo GLB.
- `suspended`: aba oculta, abertura fora da vista ou contexto WebGL perdido à espera de restauração.
- `error`: fallback definitivo para o WebP.

O WebP volta a aparecer se o 3D estiver desligado, a viewport não for elegível, o WebGL faltar, o GLB falhar de forma definitiva ou a renderização não puder continuar. Cancelar um pedido por troca de tema, saída de vista ou aba oculta não é erro permanente.

O SSS usa o mesmo renderer da espada e um canvas 2D decorativo no slot `[data-emblem]`. Com o 3D elegível, o WebP do emblema fica oculto desde o HTML inicial e o espaço permanece reservado. O primeiro quadro válido, no `onPaint`, permanece invisível. Em seguida o emblema entra em 650 ms: opacidade de 0 para 1, escala de 0,94 para 1, 8 px de baixo para a posição final e 8° extras que convergem para a inclinação aprovada, com `cubic-bezier(0.22, 1, 0.36, 1)`. O movimento ocioso e os reflexos seguem durante a entrada. A entrada não reinicia na atualização do canvas, na troca de tema nem no retorno à viewport. Movimento reduzido e pausa no carregamento apresentam a pose final sem essa entrada; a pausa no meio congela o progresso. O arquivo só é pedido quando o slot está visível e a primeira espada já foi apresentada. Abaixo de 1440 px não há download nem inicialização. O movimento ocioso entra no loop da espada, com relógio próprio em segundos que não reinicia na troca de tema. A pose oscila em torno da inclinação aprovada, sem giro completo. A atualização fica perto de 30 Hz, com buffer interno de 192 px. A pausa congela a pose atual. Movimento reduzido usa tempo zero. A troca de tema redesenha sem novo download. Falha definitiva do emblema devolve o WebP e não interrompe a espada. Atraso ou cancelamento não reativam o fallback. O canvas 2D recebe o filtro `drop-shadow(0 0 3px #fff4) drop-shadow(0 0 8px #ffeedd20)`. Só uma camada do emblema fica visível.

## Transição, pausa e descarte

Com o 3D ativo, a página anima a paleta, o brilho e o CTA. O rastro 2D da lâmina fica só no fallback. O Three.js move as malhas no canvas compartilhado. A espada atual continua visível enquanto o próximo GLB carrega. A saída conserva 22% da duração original da troca. No fim da saída o modelo de destino é montado e o golpe corre no próprio relógio: 850 ms na fincada da Dante, com impacto aos 45%, vibração amortecida e brasas, e 282 ms no corte C da Yamato. A elevação preparatória da fincada usa 32% da amplitude anterior, o bastante para a empunhadura ficar pelo menos 16 px abaixo do cabeçalho no desktop. A opacidade sobe de 0 a 1 nos primeiros 12% da Dante e 14% da Yamato. O golpe não avança no download, na compilação, na pausa nem na suspensão, e não termina junto com a paleta. O retorno ao movimento ocioso é contínuo. Durante o voo o canvas transparente amplia a área de desenho; em repouso voltam as medidas atuais. A abertura recorta esse canvas enquanto o voo estiver ativo, para a área extra não criar rolagem horizontal em 320, 390 e 768 px. A escala da espada permanece a mesma. Uma limitação de 40 ms por avanço evita pular etapas em GPUs lentas. Fora da viewport ou com a aba oculta, o RAF e leituras pendentes pausam, mas canvas, modelos em cache, pose e último quadro permanecem; ao voltar, um único quadro retoma sem nova entrada nem novo GLB. Só a desmontagem real descarta recursos. O controle de pausa fica no canto inferior direito. A interação por toque não captura a rolagem. O efeito é suspenso quando a aba ou a abertura sai de vista. Movimento reduzido pula o golpe e limpa os efeitos.

Se o contexto WebGL for perdido, o evento é cancelável, o estado passa a `suspended` e a restauração recria a cena no mesmo canvas, até três vezes. Sem restauração, o fallback permanece no WebP. Em desenvolvimento, cada mudança de estado registra a razão no console.

## Créditos e limites da prévia

- [Devil Sword Dante](https://sketchfab.com/3d-models/devil-sword-dante-28989e52033f49a6823d2252b3d515ca) de samzort59, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Texturas WebP reduzidas e acabamento ajustado na cena. Arquivo `devil-sword-dante-web.glb` com 4.488.412 bytes.
- [Yamato](https://polycrafted.artstation.com/projects/Ov23R6) de PolyCrafted, CGTrader Royalty Free No AI. Cabo e lâmina ajustados, bainha removida e mapas WebP reduzidos. Arquivo `yamato-polycrafted-web.glb` com 2.813.892 bytes.
- Emblema SSS V3 aprovado para a prévia local. O arquivo continua `SSS-v2.glb` com 17.204 bytes, fora do Git.

## Preview da Vercel

O projeto `rodrigors-next` está conectado ao repositório. A prévia 3D manual baseada em `29192eb` serviu os três arquivos estáticos em `/models` no lugar da rota local, sem adicioná-los ao Git. O build automático de `dev` não reproduz esse pacote. Com a rota atual, as flags sozinhas não disponibilizam os modelos na Vercel.

Antes de substituir o alias, registre a URL do deploy funcional para reversão. Mantenha a proteção de acesso, `ALLOW_INDEXING=false`, `ENABLE_FOUNDATION_PAGE=false` e `SITE_URL` correspondente ao Preview. Confirme os dois temas em um navegador com WebGL. Verifique o canvas e o estado `data-model-ready`, pois o WebP pode ocultar uma falha. Sem uma origem de modelos configurada, use o fallback com as flags desligadas para um Preview convencional.

Não versione os GLBs nem incorpore cópias no código. A distribuição em produção e os créditos ainda precisam de revisão. O projeto Nuxt continua independente.

## Verificação

Defina `ENABLE_FOUNDATION_PAGE=true`, `ALLOW_INDEXING=false` e `SITE_URL=http://127.0.0.1:3100` para os testes locais. Use as mesmas variáveis durante o build e o Playwright.

| Cenário          | NEXT_PUBLIC_ENABLE_HERO_3D | NEXT_PUBLIC_HERO_3D_MOBILE | HERO_MODEL_DIR                      |
| ---------------- | -------------------------- | -------------------------- | ----------------------------------- |
| Fallback         | false                      | false                      | vazio                               |
| Desktop e mobile | true                       | true                       | diretório absoluto com os três GLBs |

Execute npm run check, npm run build e npm run test:e2e. Confira os temas em 320, 390, 768, 1024, 1280, 1440 e 1920 px, inclusive com movimento reduzido. A inicialização precisa ser observada desde a primeira pintura, não só depois da pose estável. Desative as duas opções e recompile para voltar ao Hero original.
