# Prompt Catalog v1

## Objetivo

Definir os prompts prontos mais valiosos para o MVP.

## 1. Briefing

### Prompt: Generate Briefing Draft

Objetivo:
Transformar contexto bruto em um briefing inicial estruturado.

Prompt:
`Transforme as informações abaixo em um briefing estruturado com contexto, problema, stakeholders, premissas, hipoteses, riscos iniciais e perguntas em aberto. Preserve ambiguidades em vez de inventar fatos.`

## 2. PRD

### Prompt: Generate PRD Draft

Objetivo:
Converter briefing em PRD inicial.

Prompt:
`Com base no briefing abaixo, gere um PRD inicial com visão do produto, metas, escopo, perfis de usuário, jornadas, requisitos funcionais, requisitos não funcionais, riscos, critérios de aceite e rollout.`

### Prompt: Tighten Scope

Objetivo:
Reduzir escopo inflado.

Prompt:
`Analise este PRD e proponha um escopo de MVP mais enxuto, indicando o que deve entrar, o que pode esperar e quais trade-offs existem.`

## 3. Product Spec

### Prompt: Generate Product Spec

Objetivo:
Detalhar comportamento funcional.

Prompt:
`Transforme o PRD abaixo em uma product spec com fluxo principal, estados vazios, estados de erro, regras de negócio, telemetria e critérios de aceite.`

## 4. Technical Spec

### Prompt: Generate Technical Spec

Objetivo:
Criar uma primeira spec técnica coerente com o PRD.

Prompt:
`Com base neste PRD e product spec, gere uma technical spec com arquitetura da solucao, contratos, modelo de dados, segurança, observabilidade, testes, rollout e riscos tecnicos.`

### Prompt: Review Technical Gaps

Objetivo:
Encontrar lacunas relevantes.

Prompt:
`Revise está technical spec e aponte ambiguidades, riscos tecnicos, pontos sem contrato definido, problemas de escalabilidade e gaps de operação.`

## 5. Security

### Prompt: Run Security Checklist

Objetivo:
Fazer uma primeira leitura de risco.

Prompt:
`Analise este projeto e gere um checklist inicial de segurança cobrindo autenticação, autorização, secrets, dados sensíveis, logs, abuso, integrações externas e controles minimos.`

### Prompt: Build Threat Model Draft

Objetivo:
Gerar threat model inicial.

Prompt:
`Com base no contexto abaixo, monte um threat model inicial com ativos críticos, superficies de ataque, atores, ameaças, controles e ações pendentes.`

## 6. LGPD

### Prompt: Run LGPD Assessment Draft

Objetivo:
Gerar avaliação inicial de privacidade.

Prompt:
`Analise o contexto do projeto e gere um rascunho de avaliação LGPD com tipos de dados, finalidade, base legal, ciclo de vida do dado, terceiros, riscos e lacunas.`

## 7. UI Foundation Decision

### Prompt: Decide UI Foundation

Objetivo:
Ajudar a decidir entre design system proprio, component library ou abordagem hibrida.

Prompt:
`Considere o contexto do produto, urgência, horizonte de manutenção, consistência necessária e capacidade do time. Recomende entre custom design system, component library ou hybrid, explicando trade-offs e critério de revisão futura.`

## 8. Launch Readiness

### Prompt: Readiness Review

Objetivo:
Avaliar se o projeto está pronto para implementação.

Prompt:
`Com base nos artefatos abaixo, avalie o readiness do projeto para implementação. Aponte lacunas por produto, engenharia, segurança, LGPD e decisão de UI. Diferencie bloqueadores de melhorias opcionais.`

## Regras de qualidade

- prompts não devem inventar fatos não fornecidos
- prompts devem preservar incertezas
- prompts devem preferir estrutura clara a texto prolixo
- prompts devem sinalizar riscos e ambiguidades






