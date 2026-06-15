# PRD

## 1. Visão do produto

- Objetivo do produto:
  Ajudar qualquer AI Builder a preparar um projeto com clareza, consistência e governança antes da implementação.
- Problema resolvido:
  reduzir início caotico de projetos com IA e elevar a qualidade do contexto antes do código.
- Usuários principais:
  AI Builders, PMs tecnicos, founders builders, tech leads e equipes pequenas de produto.
- Proposta de valor:
  transformar um processo normalmente difuso em uma jornada guiada, auditável, assistida por IA e orientada por readiness.

## 2. Metas

- Meta principal:
  permitir que um usuário saia do primeiro acesso com um projeto estruturado e pronto para iniciar implementação com contexto forte.
- Metricas de sucesso:
  - percentual de usuários que completam onboarding e criam o primeiro projeto
  - percentual de projetos que chegam até PRD e Technical Spec
  - tempo medio para gerar primeiro conjunto de artefatos
  - taxa de uso de prompts, skills e agentes por etapa
  - taxa de início e conclusão do treinamento opcional
- Metricas de guarda:
  - abandono no onboarding
  - avance indevido sem gates obrigatórios
  - volume de artefatos inconsistentes ou incompletos
  - fadiga causada por CTA e notificações recorrentes

## 3. Escopo

### In scope

- [REQ-001] Landing page explicando o problema, a proposta e o fluxo do produto.
- [REQ-002] Onboarding de primeiro acesso para captar contexto inicial do projeto.
- [REQ-003] Builder Terminal como área principal autenticada.
- [REQ-004] Readiness trail com etapas sequenciais e gates de progresso.
- [REQ-005] Geração assistida de artefatos para Briefing, PRD e Technical Spec no MVP.
- [REQ-006] Gate obrigatório para Security, LGPD e UI Foundation Decision.
- [REQ-007] Biblioteca de prompts prontos por etapa.
- [REQ-008] Conjunto enxuto de skills e agentes especializados.
- [REQ-009] Decision log e readiness score.
- [REQ-010] Módulo opcional de aprendizado rápido com quiz de nivelamento.
- [REQ-011] CTA recorrente e notificações de incentivo para iniciar e concluir o treinamento.
- [REQ-012] Biblioteca opcional de aprofundamento documental por etapa.
- [REQ-013] Certificado de conclusão enviado por e-mail.

### Out of scope

- [OOS-001] Marketplace amplo de agentes
- [OOS-002] Colaboração multiusuario avançada
- [OOS-003] Integrações complexas com ferramentas corporativas
- [OOS-004] Automações amplas entre etapas
- [OOS-005] Tornar o treinamento obrigatório antes do uso da plataforma

## 4. Perfis de usuário

- Persona 1:
  Solo AI Builder que quer sair do caos e iniciar projetos com mais disciplina.
- Persona 2:
  PM técnico ou founder que precisa alinhar produto, engenharia e risco antes de construir.
- Persona 3:
  Tech lead que quer receber um pacote de contexto melhor para executar com IA ou time humano.

## 5. Jornadas

- Jornada principal:
  chegar pela landing, entender o produto, iniciar onboarding, configurar o primeiro projeto, percorrer a trilha de readiness e gerar os primeiros artefatos.
- Jornadas secundarias:
  - revisar artefatos e decisões
  - usar prompts prontos para acelerar etapas
  - consultar riscos e bloqueios
  - iniciar treinamento opcional a partir de CTA recorrente
  - concluir micro-módulos e receber certificado

## 6. Requisitos funcionais

- [REQ-001] O sistema deve apresentar uma landing page resumindo problema, proposta de valor e CTA principal.
- [REQ-002] O sistema deve conduzir o primeiro acesso por um onboarding guiado.
- [REQ-003] O onboarding deve coletar tipo de projeto, criticidade, sensibilidade de dados, stack, objetivo principal e decisão inicial de base visual.
- [REQ-004] O sistema deve criar uma trilha de readiness para o projeto.
- [REQ-005] O sistema deve exibir o progresso por etapa em uma interface estilo Builder Terminal.
- [REQ-006] O sistema deve permitir checklist e conclusão de tarefas por etapa.
- [REQ-007] O sistema deve oferecer prompts prontos e assistência guiada por etapa.
- [REQ-008] O sistema deve gerar ou ajudar a gerar briefing, PRD e technical spec.
- [REQ-009] O sistema deve exigir Security e LGPD quando aplicavel antes do avancar.
- [REQ-010] O sistema deve exigir uma UI Foundation Decision antes de etapas de implementação front-end.
- [REQ-011] O sistema deve registrar decisões relevantes em log auditável.
- [REQ-012] O sistema deve oferecer um treinamento opcional e rápido sobre planejamento antes da implementação.
- [REQ-013] O sistema deve aplicar um quiz inicial para classificar o usuário em uma trilha de aprendizado adequada.
- [REQ-014] O sistema deve enviar lembretes recorrentes e contextualizados enquanto o treinamento não for iniciado ou concluído.
- [REQ-015] O sistema deve permitir acesso livre a documentação aprofundada sem tornar sua leitura obrigatória.
- [REQ-016] O sistema deve emitir certificado por e-mail quando o treinamento for concluído.
- [REQ-017] O treinamento deve ensinar apenas o mínimo necessário para o usuário seguir o framework com consciência e explicar suas decisões de projeto.

## 7. Requisitos não funcionais

- [NFR-001] Disponibilidade: arquitetura compatível com operação web moderna e crescimento gradual.
- [NFR-002] Performance: experiência responsiva em landing, onboarding e dashboard principal.
- [NFR-003] Segurança: controles de autenticação, autorização, logs e protecao de dados desde o MVP.
- [NFR-004] Auditabilidade: trilha clara de artefatos, gates, decisões e status.
- [NFR-005] Privacidade: classificação de dados, retencao e LGPD tratados desde o desenho.
- [NFR-006] Baixo atrito: o treinamento opcional deve ser rápido e nunca bloquear a experiência principal.

## 8. Dependências

- Dependências internas:
  framework documental criado neste repositorio
- Dependências externas:
  provedor de IA, autenticação, banco de dados, provedor de e-mail e eventual armazenamento de artefatos

## 9. Riscos e trade-offs

- Risco 1:
  adicionar agentes demais no início e aumentar complexidade sem validar o core.
- Trade-off 1:
  priorizar prompts e skills simples no MVP em vez de uma arquitetura pesada de automação.
- Risco 2:
  o treinamento opcional ser ignorado por parecer burocrático.
- Trade-off 2:
  manter o percurso extremamente curto e apoiar a ativação com CTA recorrente em vez de gate obrigatório.

## 10. Critérios de aceite

- [AC-001] Um usuário novo consegue entender a proposta do produto pela landing page.
- [AC-002] Um usuário novo consegue concluir onboarding e criar o primeiro projeto.
- [AC-003] O sistema gera a trilha de readiness do projeto.
- [AC-004] O usuário consegue preencher ou gerar Briefing, PRD e Technical Spec.
- [AC-005] O sistema bloqueia o avancar quando gates críticos não forem atendidos.
- [AC-006] O usuário consegue consultar score, riscos e log de decisões.
- [AC-007] O usuário pode usar a plataforma sem fazer o treinamento, mas recebe convites claros e persistentes para faze-lo.
- [AC-008] O treinamento pode ser concluído em tempo curto e direciona para materiais mais profundos apenas se o usuário quiser.
- [AC-009] O treinamento melhora a capacidade do usuário de justificar o uso de cada documento e as principais decisões do projeto.

## 11. Rollout

- Estratégia de entrega:
  MVP web com foco em um unico fluxo forte antes de expansoes.
- Validacoes antes de produção:
  revisar gates, fluxos de onboarding, aprendizagem opcional, notificações recorrentes e qualidade de artefatos gerados.
- Plano de reversao:
  rollback por release e feature flags para recursos de IA, notificações e gates sensíveis quando necessário.






