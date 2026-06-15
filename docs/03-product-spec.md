# Product Spec

## 1. Escopo da entrega

- Feature/módulo:
  MVP da plataforma AI Builders Guide
- Relação com requisitos do PRD:
  REQ-001 a REQ-016
- Usuários impactados:
  AI Builders em primeiro acesso e em configuração de projeto

## 2. Comportamento esperado

- Fluxo principal:
  landing -> CTA -> onboarding -> criação do projeto -> Builder Terminal -> seleção de etapa -> checklist + AI assist + geração assistida -> progresso na trilha
- Fluxo paralelo opcional:
  dashboard -> CTA de aprendizado -> quiz diagnóstico -> trilha curta personalizada -> testes -> certificado por e-mail
- Estados vazios:
  quando não houver projeto, o sistema convida o usuário a iniciar onboarding ou criar o primeiro projeto.
- Estados de erro:
  falhas de geração assistida devem exibir fallback claro com opção de tentar novamente ou preencher manualmente.
- Estados de permissao negada:
  acessos a projetos, artefatos ou paineis de risco devem respeitar autorização e exibir mensagem objetiva.

## 3. Regras de negócio

- [BR-001] Nenhum projeto avanca para Technical Spec sem PRD minimamente preenchido.
- [BR-002] Projetos com dados pessoais devem passar por LGPD assessment antes de readiness avançada.
- [BR-003] Projetos com autenticação, pagamentos, admin ou dados confidenciais devem exigir etapa de Security.
- [BR-004] A decisão de UI Foundation e obrigatória antes de orientar implementação front-end.
- [BR-005] O readiness score não deve premiar volume de texto, e sim cobertura minima e completude por etapa.
- [BR-006] O treinamento não pode impedir criação de projeto, abertura de etapa ou geração de artefatos.
- [BR-007] O CTA de aprendizado deve permanecer visível até o usuário iniciar o treinamento.
- [BR-008] A recorrência de lembretes deve diminuir após o início do treinamento e cessar na conclusão.
- [BR-009] A leitura da documentação aprofundada nunca e pre-requisito para avancar na trilha de aprendizado.
- [BR-010] Prompts, skills e agentes permanecem em ingles mesmo com UI localizada.

## 4. UX e conteúdo

- Copys críticas:
  devem reforçar clareza, progresso e confiança, evitando tom burocrático.
- Copys do módulo de aprendizado:
  devem vender ganho pratico imediato, não teoria.
- Validacoes de formulario:
  campos essenciais do onboarding e das etapas devem sinalizar obrigatoriedade e contexto.
- Acessibilidade:
  contraste alto, navegação por teclado, labels claros e estrutura sem depender de efeitos visuais.

## 5. Telemetria

- Eventos:
  onboarding_started, onboarding_completed, project_created, stage_opened, artifact_generated, gate_blocked, prompt_used
- Eventos do módulo:
  learning_cta_viewed, learning_cta_clicked, learning_quiz_started, learning_quiz_completed, learning_module_started, learning_module_completed, learning_test_passed, learning_test_failed, learning_certificate_sent
- Metricas:
  taxa de conclusão por etapa, tempo por etapa, ativação de first project, uso de assistência de IA
- Metricas do módulo:
  taxa de clique no CTA, taxa de início do treinamento, taxa de conclusão, tempo medio para conclusão, queda de abandono após lembretes
- Alertas:
  falhas repetidas de geração, abandono excessivo em onboarding, alta incidencia de bloqueio em gates
- Alertas do módulo:
  CTA com baixa conversão, quiz com evasao alta, módulo com reprovacao sistêmica, falha no envio de certificado

## 6. Critérios de aceite

- [AC-001] Landing explica problema e proposta em poucos blocos claros.
- [AC-002] Onboarding cria trilha de readiness inicial corretamente.
- [AC-003] Builder Terminal mostra status, etapa atual e bloqueios.
- [AC-004] Cada etapa oferece checklist e assistência contextual.
- [AC-005] Riscos e gates aparecem de forma clara sem quebrar o fluxo.
- [AC-006] O CTA do treinamento é visível, compreensível e não bloqueia o trabalho principal.

## 7. Casos extremos

- Edge case 1:
  usuário tenta pular diretamente para implementação sem preencher artefatos anteriores.
- Edge case 2:
  usuário marca projeto como sem dados pessoais e depois adiciona escopo que exige LGPD.
- Edge case 3:
  usuário ignora o treinamento por várias sessões e deve continuar vendo lembretes sem degradação da experiência.






