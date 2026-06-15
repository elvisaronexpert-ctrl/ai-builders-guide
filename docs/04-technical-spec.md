# Technical Spec

## 1. Sumário técnico

- Objetivo técnico:
  construir uma aplicação web capaz de orquestrar onboarding, trilha de readiness, artefatos estruturados, gates e assistência por IA.
- Escopo técnico:
  landing page, app autenticado, dados de projeto, artefatos, prompts/skills, score e decision log.
- Fora de escopo:
  automações complexas com sistemas externos e arquitetura multi-tenant avançada no MVP.

## 2. Arquitetura da solucao

- Componentes:
  - frontend web
  - backend/API
  - serviço de orquestração de assistência de IA
  - banco de dados relacional
  - camada de autenticação/autorização
- Fronteiras:
  landing publica separada da área autenticada da aplicação
- Integrações:
  provedor de IA, autenticação e eventual armazenamento de artefatos

## 3. Contratos

- APIs:
  - projetos
  - etapas/readiness
  - artefatos
  - prompts/skills
  - score e decision log
- Eventos:
  onboarding_completed, project_created, stage_completed, artifact_saved, gate_blocked
- Schemas:
  manifest do projeto, artefatos estruturados e metadados de readiness
- Versionamento:
  versionar schemas e modelos de artefato desde o início

## 4. Modelo de dados

- Entidades:
  User, Project, Stage, Task, Artifact, PromptTemplate, SkillDefinition, DecisionLogEntry, RiskFlag
- Classificação dos dados:
  dados de conta, dados de projeto e eventualmente dados pessoais informados no contexto do projeto
- Retencao:
  definir politicas por tipo de artefato e histórico de interação

## 5. Segurança

- Autenticação:
  autenticação moderna com MFA recomendada para administração
- Autorização:
  acesso por usuário/projeto com princípio do menor privilégio
- Segredos:
  secrets manager fora do repositório
- Criptografia:
  TLS em trânsito e criptografia em repouso para dados sensíveis
- Logs e mascaramento:
  mascarar campos sensíveis e evitar registrar prompts/entradas que exponham dados desnecessários

## 6. Confiabilidade e escala

- Carga esperada:
  baixa a media no MVP, com possibilidade de crescimento gradual
- Gargalos provaveis:
  geração assistida, persistência de artefatos e cálculo de score/validacoes
- Cache:
  cache leve para templates, prompts e metadados de etapa
- Filas/assincronia:
  considerar processamento assíncrono para gerações mais pesadas
- Estratégia de falha:
  sempre permitir fallback manual quando a assistência de IA falhar

## 7. Observabilidade

- Logs:
  logs estruturados por fluxo e etapa
- Metricas:
  onboarding completion, stage progression, generation latency, gate block rate
- Traces:
  traces para fluxos críticos de criação de projeto e geração de artefato
- SLO/SLI:
  definir após MVP navegavel

## 8. Testes

- Unitários:
  regras de score, gates e validacoes
- Integração:
  projetos, etapas, artefatos e persistência
- Contrato:
  schemas dos artefatos e APIs principais
- E2E:
  landing -> onboarding -> projeto -> etapa -> artefato
- Segurança:
  autorização, controles de acesso e sanitização de dados

## 9. Migrações e rollout

- Mudanças em dados:
  usar migrações versionadas
- Backfill:
  aplicar apenas quando houver evolucao de schema/score
- Feature flags:
  para agentes, prompts avançados e gates experimentais
- Rollback:
  rollback de release e desativação seletiva de features sensíveis

## 10. Riscos tecnicos

- [TR-001] Tentar acoplar demais a um provider de IA especifico.
- [TR-002] Tornar a camada de gates rigida demais e prejudicar UX.






