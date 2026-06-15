# Runbook

## 1. Visão operacional

- Serviço:
  AI Builders Guide
- Criticidade:
  media
- On-call:
  TBD

## 2. Dependências

- Banco:
  relacional
- Filas:
  opcional no MVP
- Provedores externos:
  autenticação, IA, observabilidade

## 3. Sinais de saude

- URLs/checks:
  health endpoint da API e carregamento da app
- Dashboards:
  onboarding funnel, generation latency, gate block rate
- Alertas:
  erros de autenticação, falha de geração, indisponibilidade de provider

## 4. Incidentes comuns

- Incidente 1:
  - Sintoma: prompts/geração falhando com frequência
  - Diagnóstico: verificar provider, latência, limites e payload
  - Mitigação: fallback manual, retry controlado, desabilitar feature experimental

- Incidente 2:
  - Sintoma: gates bloqueando incorretamente ou não bloqueando
  - Diagnóstico: verificar regras de validacao, schema da etapa e estado persistido
  - Mitigação: rollback da regra, correcao de validacao, reprocessamento de estado

## 5. Procedimentos

- Deploy:
  via pipeline versionado com validacao minima de smoke tests
- Rollback:
  reverter release e desativar feature flags problematicas
- Rotacao de segredo:
  executar no secret manager e validar integrações
- Recuperacao:
  restaurar serviço e validar fluxos principais de onboarding e etapa

## 6. Escalonamento

- Quando escalar:
  falha em autenticação, vazamento potencial de dados, indisponibilidade de geração em larga escala
- Para quem escalar:
  owner técnico, owner de segurança/privacy e suporte da infraestrutura/provedor






