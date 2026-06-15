# MVP Data Model

## Objetivo

Modelar as entidades centrais do MVP para suportar onboarding, readiness trail, artefatos, prompts e decision log.

## 1. User

### Campos principais

- id
- name
- email
- auth_provider
- created_at
- updated_at

## 2. Project

### Campos principais

- id
- owner_user_id
- name
- slug
- project_type
- description
- status
- data_sensitivity
- contains_personal_data
- contains_sensitive_personal_data
- has_authentication
- has_payments
- has_admin_area
- stack_summary
- ai_provider_strategy
- ui_foundation_choice
- ui_foundation_reason
- success_definition
- readiness_score
- created_at
- updated_at

## 3. Stage

### Campos principais

- id
- project_id
- stage_key
- title
- order_index
- status
- completion_percent
- gate_status
- unlocked_at
- completed_at

## 4. Task

### Campos principais

- id
- stage_id
- title
- description
- task_type
- required
- status
- xp_reward
- created_at
- completed_at

## 5. Artifact

### Campos principais

- id
- project_id
- artifact_type
- title
- version
- status
- content_markdown
- content_structured_json
- generated_with_ai
- last_editor_user_id
- created_at
- updated_at

## 6. PromptTemplate

### Campos principais

- id
- category
- title
- description
- prompt_body
- target_stage_key
- active
- version

## 7. SkillDefinition

### Campos principais

- id
- key
- title
- description
- target_stage_key
- input_contract
- output_contract
- active
- version

## 8. AgentDefinition

### Campos principais

- id
- key
- title
- role
- scope
- target_stage_key
- escalation_rules
- active
- version

## 9. DecisionLogEntry

### Campos principais

- id
- project_id
- decision_type
- title
- summary
- rationale
- impact_area
- created_by_user_id
- created_at

## 10. RiskFlag

### Campos principais

- id
- project_id
- risk_type
- severity
- title
- description
- source
- resolved
- resolved_at

## 11. GateRule

### Campos principais

- id
- key
- title
- description
- target_stage_key
- condition_type
- condition_payload
- blocking
- active

## 12. GateEvaluation

### Campos principais

- id
- project_id
- gate_rule_id
- status
- message
- evaluated_at

## Relacoes principais

- User 1:N Project
- Project 1:N Stage
- Stage 1:N Task
- Project 1:N Artifact
- Project 1:N DecisionLogEntry
- Project 1:N RiskFlag
- Project 1:N GateEvaluation

## Observações de modelagem

- `Stage` e `Task` devem ser configuraveis para permitir evolucao da trilha.
- `Artifact` deve suportar markdown e estrutura JSON quando fizer sentido.
- `GateRule` deve existir separada da avaliação para permitir engine de regras evolutiva.
- `PromptTemplate`, `SkillDefinition` e `AgentDefinition` devem ser versionados.






