# Architecture

## 1. Contexto

- Dominio:
  preparo e readiness de projetos AI-first
- Escopo arquitetural:
  produto web com área publica e privada, orientado por etapas e artefatos
- Servicos envolvidos:
  frontend, backend, autenticação, camada de IA, persistência e observabilidade

## 2. Diagrama logico

- Clientes:
  browser web
- Entradas:
  onboarding, formularios estruturados, prompts, confirmações de etapa
- Servicos:
  app frontend, API/orchestrator, validation/gate engine, AI assistance service
- Persistência:
  banco relacional e eventual storage de anexos
- Integrações:
  AI provider, auth provider, analytics/observability

## 3. Decisões estruturais

- Decisão 1:
  separar claramente área publica de marketing da app autenticada
- Decisão 2:
  modelar readiness como engine de etapas, tarefas, regras e bloqueios
- Decisão 3:
  tratar prompts e skills como ativos versionados e auditaveis

## 4. Limites e responsabilidades

- O que este sistema faz:
  organiza, avalia e assiste a preparação de um projeto antes da implementação
- O que não faz:
  não substitui completamente decisão humana, revisão técnica ou compliance formal

## 5. Operação

- Ambientes:
  dev, staging, production
- Deploy:
  web app + API com pipeline versionado
- Configuração:
  por ambiente e por provider
- Segredos:
  gerenciados fora do código

## 6. Resiliência

- Ponto unico de falha:
  dependência do provedor de IA deve ter mitigação e fallback
- Timeouts:
  definidos para requests de geração
- Retries:
  retry controlado em chamadas idempotentes
- Circuit breakers:
  recomendados na camada de IA se houver acoplamento forte

## 7. Custos e capacidade

- Drivers de custo:
  chamadas a IA, persistência de artefatos e processamento de validacoes
- Variaveis de escala:
  número de projetos, volume de gerações, tamanho de artefatos
- Alertas de anomalia:
  custo por projeto, falha por provider, latência anormal em gerações






