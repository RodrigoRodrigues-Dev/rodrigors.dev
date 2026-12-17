# Ambientes, migração e recuperação

Este é um plano para o primeiro build. As instruções abaixo não indicam que a infraestrutura já está configurada.

| Contexto     | Origem             | Destino futuro                               | Dados                                        |
| ------------ | ------------------ | -------------------------------------------- | -------------------------------------------- |
| Local        | branch de trabalho | localhost                                    | Amostras ou dados de desenvolvimento         |
| DEV          | dev                | Preview da Vercel com URL de branch          | Dataset distinto ou amostras                 |
| V2 candidata | main               | Production da Vercel com endereço temporário | Somente leitura de conteúdo público validado |
| Site em uso  | Nuxt               | rodrigors.dev                                | Configuração atual até a migração            |

## Conexão da V2

Em 16 de dezembro de 2026 o CLI da Vercel, versão consultada 69.4.0, respondeu `Logged out` nesta máquina. Nenhum projeto foi criado e nenhum domínio foi associado. `rodrigors.dev` e `rodrigodev.pro` continuam no site Nuxt.

Quando houver login, o comando é `vercel link` num projeto novo, com `main` em Production e `dev` em Preview. As variáveis ficam só no painel:

| Ambiente    | ALLOW_INDEXING | ENABLE_FOUNDATION_PAGE | SITE_URL                                    |
| ----------- | -------------- | ---------------------- | ------------------------------------------- |
| Development | false          | true                   | http://localhost:3000                       |
| Preview     | false          | true                   | URL temporária da branch                    |
| Production  | false          | false                  | URL temporária de main, não o domínio atual |

Os endereços estáveis e o commit servido ainda não existem. Uma mudança em `dev` não foi publicada e não alterou `main`, o Nuxt nem o catálogo.

## Primeiro build

1. Executar instalação pelo lockfile, tipos, lint, testes e build local. Verificar SSR sem erros de hidratação.
2. Conectar o repositório V2 a um projeto próprio na Vercel. Definir main como Production e dev como Preview. Conferir o endereço estável de cada branch e o commit servido. Não associar os domínios atuais neste passo.
3. Separar variáveis de Development, Preview e Production. Usar credenciais de privilégio mínimo. Não copiar tokens de escrita para o front-end, logs, documentação nem variáveis públicas.
4. Conferir projeto, dataset, perspectiva publicada e escopo das mídias em cada ambiente. O nome staging sozinho não comprova isolamento. Enquanto não houver dataset isolado, usar amostras em DEV. Não editar o CMS atual em testes.
5. Proteger prévias e impedir indexação de hosts temporários, inclusive o de main. Não enviar métricas de teste ao ambiente real. Validar no primeiro build que uma mudança em dev não altera main, o Nuxt nem o catálogo público.
6. Só promover dev para main após comparação visual, testes de regressão e revisão da diferença entre as branches. Publicação no domínio definitivo é uma decisão separada.

## Inventário inicial de URLs

Referência extraída do gerador de sitemap e da cópia local do Nuxt. Comparar com o sitemap servido, links internos e páginas indexadas antes da troca. A lista não comprova o estado atual da produção.

| Caminho a testar          | Destino preferido                                                                      |
| ------------------------- | -------------------------------------------------------------------------------------- |
| /                         | Home da V2                                                                             |
| /AboutMe                  | Manter página ou redirecionar permanentemente para /#experiencia após validar a âncora |
| /Projects/Nike            | Preservar a URL mesmo com o título Nike Vibe Shop                                      |
| /Projects/CoinPulse       | Mesmo projeto                                                                          |
| /Projects/Weather%20App   | Página histórica acessível fora dos destaques                                          |
| /Projects/Cooks%20Delight | Mesmo projeto                                                                          |

- Preservar caixa, espaços codificados e parâmetros relevantes. Evitar dupla codificação. Se houver mudança, redirecionar em um passo com 301 ou 308 para destino equivalente. Não enviar páginas desconhecidas para a Home.
- Conferir rodrigodev.pro com e sem www, HTTP e HTTPS, inclusive rotas profundas. Verificar o destino final, ciclos e parâmetros antes de alterar regras.
- Verificar status HTTP, canonical absoluto, títulos, descrição, Open Graph, sitemap, robots, imagens e links de currículo. A 404 real deve responder 404. Em erro transitório, seguir o contrato de recuperação.
- Antes da troca, verificar o host final sem bloqueio de indexação e manter os demais bloqueados. Após a troca, revisar Search Console, sitemap, 404 e tráfego por rota.

## Backup e reversão

- Antes de mudar schemas, exportar o dataset com data e inventariar as mídias por identificador, versão e projeto. Armazenar originais e exportações fora deste repositório público, com acesso restrito.
- Programar cópias conforme a frequência das edições. Testar a restauração em ambiente descartável. Conferir contagem, rotas, mídia e amostras de conteúdo antes de considerar a cópia válida.
- Registrar o deployment Nuxt estável, os vínculos de domínio e a configuração anterior sem expor segredos. Manter a compatibilidade de leitura até concluir a validação.
- Se houver falha crítica de navegação, vazamento de rascunhos ou perda de rotas, interromper a promoção. Se a troca já ocorreu, restaurar a associação anterior ao Nuxt, verificar as rotas e investigar antes de tentar de novo. Não sobrescrever o CMS para reverter uma falha de interface.
