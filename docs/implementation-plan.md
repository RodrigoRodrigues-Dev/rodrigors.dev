# Plano de implementação da V2

Usar a página principal do Figma, seções 01 a 09. A seção 07 descreve o conteúdo, a 08 os estados e a 09 as aberturas responsivas. A 404 é uma referência visual. A seção 1 está concluída na fundação. As etapas seguintes continuam abertas.

## 1. Fundação

- [x] Planejar a estrutura antes de instalar dependências. Verificar compatibilidade de Next.js App Router, TypeScript strict, styled-components com SSR, Motion, Vitest, Testing Library e Playwright.
- [x] Criar tokens de cor, espaçamento e tipografia. Conferir Barlow, Barlow Condensed, IBM Plex Mono e Cormorant Garamond e as licenças de fontes e assets antes de publicar.
- [x] Preparar configuração de ambiente de exemplo sem valores reais. Manter leitura do CMS no servidor. Gerar scripts reproduzíveis para build, lint, tipos, testes e execução local.
- [x] Preparar CI em pull requests para dev e main. Bloquear a promoção se tipos, lint, testes ou build falharem. Exercitar os testes de navegador em ambiente isolado.

## 2. Interface

Cabeçalho, navegação por capítulos, Hero e resumo profissional já estão na Home. A lista de projetos, a trajetória, as skills e o contato continuam abertos.

- [ ] Construir estrutura, Hero, régua, capítulos, projetos, trajetória, competências, contato e rodapé. Preservar o conteúdo essencial no HTML inicial.
- [ ] Dante no primeiro acesso. Persistir a escolha de Vergil e aplicá-la antes da primeira pintura. Validar recarregamento e transição entre estudos sem troca de cor indesejada.
- [ ] Preservar foco e posição ao retornar à lista. Confirmar âncoras com cabeçalho fixo, menu com teclado e Escape, indicador de capítulo e fundo em ambos os temas.
- [ ] Implementar estudos de caso e a 404 em etapa própria. Conferir carregamento, erro, contingência, lista vazia, conteúdo arquivado, ausência de mídia e falha de cópia.
- [ ] Manter rótulos traduzíveis e formatação de datas por localidade. Entregar em português brasileiro primeiro.

## 3. Conteúdo

- [ ] Aplicar [o contrato editorial](cms-architecture.md). Criar amostras para emprego ativo, atuação freelance, vínculos simultâneos e ausência de emprego, variando a disponibilidade de modo independente.
- [ ] Testar projeto completo, sem estudo, sem link, sem mídia, privado, arquivado, despublicado e com rota antiga. Verificar que ocultar um item não substitui o restante do catálogo pela cópia local.
- [ ] Validar atualização depois de publicar, expiração do cache, rejeição de webhook inválido e indisponibilidade de Sanity e Cloudinary separadamente.
- [ ] Conferir metadados por projeto, imagem de compartilhamento e descrição alternativa. Para casos sem metadados próprios, usar título e resumo publicados.

## 4. Validação

- [ ] Comparar capturas com o Figma nos dois temas em 320, 390, 768, 1280 e 1440 px. Exercitar também 360, 1024, 1366 e 1920 px. Validar sem overflow com títulos longos e zoom de 200%.
- [ ] Cobrir teclado, leitor de tela, foco, contraste, redução de movimento, fluxo sem JavaScript, imagens indisponíveis e sucesso ou bloqueio do clipboard. Usar WCAG 2.2 AA como alvo.
- [ ] Registrar mediana de três execuções Lighthouse com configuração equivalente. Metas de 95 por categoria, LCP até 2,5 s, CLS até 0,1 e INP até 200 ms. Avaliar métricas de campo no percentil 75 quando houver amostra suficiente. Distinguir medições de laboratório e de campo.
- [ ] Validar [isolamento, rotas e rollback](migration.md) antes de publicar.

## 5. Eventos propostos

Avaliar suporte do plano de analytics antes de integrar. Medir apenas interações reais em produção, sem contato pessoal, URLs privadas ou texto livre nos eventos. Validar privacidade antes da ativação.

| Evento                                    | Quando disparar                                          |
| ----------------------------------------- | -------------------------------------------------------- |
| resume_download                           | Clique no PDF, sem inferir download concluído            |
| project_open, case_study_open             | Acesso à aplicação ou ao estudo, identificando o projeto |
| github_click, linkedin_click, email_click | Acionamento do destino, sem inferir envio de mensagem    |
| email_copy                                | Somente após confirmação de cópia                        |
| theme_change                              | Troca explícita pelo visitante                           |
| project_video_play                        | Início de reprodução solicitado pelo visitante           |

Evitar contagem duplicada por hidratação ou navegação de retorno. Não interpretar cliques como contratações.
