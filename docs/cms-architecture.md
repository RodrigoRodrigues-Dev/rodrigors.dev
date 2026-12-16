# Conteúdo e publicação

Contrato proposto para a V2. Conferir o schema de origem em `studio/schemaTypes/index.ts` no projeto Nuxt antes da implementação. Neste estágio não houve migração de documentos.

## Responsabilidades

| Fonte      | Responsabilidade                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------ |
| Sanity     | Dados editoriais, destinos, ordem, visibilidade, currículo e metadados                           |
| Cloudinary | Arquivos de imagem e vídeo dos projetos                                                          |
| Aplicação  | Composição, nome e domínio da marca, ícones, temas, capítulos, ano, formatação, regras e estados |

## Projetos

Preservar os campos atuais de `project` durante a coexistência com o Nuxt.

- Identificação e ordem — `id`, `title`, `routeName`, `sortOrder`, `year`, `category`, `description`. Não regenerar routeName a partir do título.
- `highlights[]` contém title e description. `technologies[]` contém objetos name e icon. Para adicionar referências reutilizáveis, criar um campo paralelo, migrar e comparar a saída antes de trocar a leitura.
- Manter imageUrl, imagePageUrl, logoUrl, imagePageWidth e imagePageHeight. Preservar vercelUrl e githubUrl enquanto forem obrigatórios no consumidor antigo. link é opcional.
- Acrescentar texto alternativo, vídeo opcional, SEO e estudo de caso com contexto, contribuição, decisões, telas e evidências. Derivar a existência do estudo dos dados completos. Não manter um booleano independente que possa divergir.

| Estado                 | Home                                                 | Link direto                                           |
| ---------------------- | ---------------------------------------------------- | ----------------------------------------------------- |
| Rascunho novo          | Oculto                                               | Apenas em prévia autenticada                          |
| Publicado e featured   | Até três, em ordem crescente de sortOrder, depois id | Público                                               |
| Publicado sem destaque | Oculto                                               | Público                                               |
| Publicado e archived   | Oculto mesmo com featured                            | Preservar conteúdo histórico                          |
| Remoção intencional    | Oculto                                               | Destino equivalente ou resposta de remoção confirmada |

Não usar despublicação como arquivamento. Editar um rascunho de projeto já publicado mantém a última publicação pública. Filtrar itens antes de limitar a três. Só listar URLs canônicas públicas e indexáveis no sitemap.

- Mostrar o estudo se completo. Sem estudo, oferecer a demonstração pública. Sem ambos, oferecer código público ou o resumo histórico.
- Exigir URL válida e permissão de exibição para mostrar cada link. Nunca enviar endereços privados ao cliente. Tratar flags novas ausentes durante a migração por revisão explícita de cada projeto.
- Vídeo indisponível → imagem → capa com título. Reservar a proporção da mídia para evitar deslocamento.
- Sem destaques, remover o capítulo e seu CTA, recalcular o índice e preservar os links diretos aos demais projetos.

## Perfil e carreira

Um único `profile` contém professionalTitle, description, biography, availability, resumeUrl e contact com email, github e linkedin. Omitir ações sem destino. Disponibilidade independe do emprego.

| availability                               | Exibição                          |
| ------------------------------------------ | --------------------------------- |
| open                                       | Aberto a novas oportunidades      |
| selective                                  | Aberto a propostas específicas    |
| closed, ausente ou sem confirmação recente | Ocultar indicador e fechar espaço |

`experience` reúne company, companyUrl, position, shortPosition, startDate, endDate, isPrimary, tipo de vínculo, highlights e tecnologias. Derivar Hero, resumo e histórico do mesmo documento. Não codificar a empresa no texto do perfil.

1. Usar a data civil de São Paulo. Não exibir experiências futuras. Validar fim maior ou igual ao início. Definir a data final como último dia ativo. Para precisão mensal, considerar o último dia do mês.
2. Com um vínculo ativo, usá-lo. Com vários, priorizar o único ativo marcado como principal. Se houver inconsistência, notificar no Studio e usar o início mais recente com desempate por identificador.
3. Sem vínculo ativo, ocultar a linha na Hero e exibir a última experiência com período encerrado. Sem histórico, remover o bloco e redistribuir o espaço. Permitir atuação freelance sem empresa ou cliente identificado.
4. Usar shortPosition quando disponível. Manter todo o histórico em ordem cronológica inversa. Reavaliar nas mudanças de data mesmo sem publicação.

`education` armazena curso, instituição, período e situação. `skillCategory` organiza competências com referências a tecnologias e projetos. Renderizar um nome legível se o ícone não existir.

## Atualização e falhas

- Ler somente publicações em produção. Separar cache por ambiente, idioma, tipo e identificador. Prever pt-BR como padrão e tradução opcional sem exigir inglês no lançamento.
- Após publicação, validar a assinatura do webhook no servidor. Invalidar páginas, metadados e sitemap afetados. Para alteração de rota, cobrir a antiga e a nova. Em falha do webhook, limitar a validade do cache por tempo.
- Distinguir lista vazia confirmada de falha de consulta. Não reativar itens retirados por comparar o catálogo inteiro com uma lista antiga.
- Conservar a última versão pública validada por registro com data e origem. Respeitar remoções confirmadas. Em contingência, ocultar empresa atual e disponibilidade sem confirmação recente. Nunca usar rascunhos, segredos ou dados de outro ambiente como contingência.
- Sem versão válida em indisponibilidade temporária, exibir recuperação e nova tentativa. Usar 503 quando a página depender integralmente do serviço. Uma indisponibilidade não comprova erro 404.
