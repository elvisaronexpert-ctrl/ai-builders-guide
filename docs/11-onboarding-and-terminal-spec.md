# Onboarding And Terminal Spec

## 1. First-Run Onboarding

### Papel do onboarding

O onboarding não serve apenas para configurar conta. Ele serve para:

- criar contexto mínimo do projeto
- classificar risco e dados
- configurar a primeira trilha
- reduzir a ansiedade de "por onde eu comeco?"

### Etapa 1: Welcome

- explicar o valor do produto em uma frase
- mostrar que o objetivo e preparar antes de construir
- indicar duração estimada curta

### Etapa 2: Project Type

- opcoes:
  - SaaS / dashboard
  - marketplace
  - internal tool
  - AI agent / automation
  - API / service
  - outro
- impacto:
  - influencia templates, prompts e trilha inicial

### Etapa 3: Risk And Data Classification

- perguntas:
  - o projeto trata dados pessoais?
  - o projeto trata dados sensíveis?
  - há autenticação?
  - há pagamentos?
  - há área administrativa?
- impacto:
  - habilita gates e flags de risco

### Etapa 4: Stack And AI Usage

- perguntas:
  - stack principal
  - tipo de app
  - provider de IA previsto
  - uso de agentes ou automações
- impacto:
  - influencia prompts, technical spec e arquitetura

### Etapa 5: UI Foundation Decision

- opcoes:
  - custom design system
  - component library
  - hybrid / design materials
- obrigacoes:
  - registrar justificativa
  - registrar trade-off
  - registrar critério de revisão futura

### Etapa 6: Success Definition

- perguntas:
  - qual problema o projeto resolve?
  - o que precisa estar pronto antes do código?
  - o que definirá sucesso do primeiro milestone?

### Etapa 7: Review And Create

- resumo do projeto
- score inicial
- flags de risco iniciais
- criação do projeto
- criação automática do workspace do projeto
- estrutura inicial dos documentos preparada pela plataforma

### Pos-onboarding: Learning CTA

- o treinamento aparece como próximo passo recomendado, nunca como bloqueio
- a plataforma explica o beneficio em linguagem simples:
  aprender o mínimo para evitar retrabalho e usar melhor prompts, skills e agentes
- o usuário pode escolher:
  - iniciar treinamento
  - fazer depois
  - abrir documentação completa

## 2. Builder Terminal

### Papel do terminal

O Builder Terminal e o cockpit central do produto. Ele deve:

- mostrar progresso real
- reduzir ambiguidade da próxima acao
- tornar bloqueios visíveis
- concentrar ferramentas de assistência sem poluir a experiência

### Componentes principais

- project header
- readiness trail
- selected stage panel
- project status rail
- inventory / rewards / streak
- prompt suggestions
- learning CTA rail

### Comportamento desejado

- foco sempre em uma próxima etapa clara
- alternancia rápida entre visão geral e trabalho profundo
- bloqueios explicados com linguagem simples
- rewards sutis, sem dominar a experiência
- ownership claro de onde os documentos estão sendo salvos
- lembretes de aprendizado presentes, mas nunca intrusivos
- clareza sobre quando a plataforma cria a pasta e quando o usuário apenas preenche os documentos

## 2.1 Learning CTA Rail

### Objetivo

- incentivar início e conclusão do treinamento opcional
- reforçar o valor do planejamento antes da implementação
- converter sem interromper o trabalho principal

### Estados

- `not_started`
  CTA principal com promessa curta e botao `Iniciar treino`
- `in_progress`
  CTA de retomada com progresso e próxima aula
- `completed`
  CTA removido e substituido por badge ou certificado

### Regras

- um lembrete principal por sessão enquanto `not_started`
- retomada contextual se `in_progress` e abandono maior que 48 horas
- sem modal forcado recorrente
- sem takeover que interrompa o preenchimento de documentos

## 3. Readiness Trail

### Ordem base

1. Charter
2. Briefing
3. PRD
4. Product Spec
5. Technical Spec
6. Security
7. LGPD
8. UI Foundation Decision
9. Launch Readiness

### Regras de progressao

- etapas podem ter status `locked`, `in progress`, `completed`
- algumas etapas só desbloqueiam por dependência
- gates críticos exigem validacao real, não apenas clique
- artefatos aprovados passam a compor o pacote final do projeto

## 4. Scoring

### Readiness Score

O score deve refletir:

- cobertura das etapas
- resolucao de gates
- consistência minima dos artefatos

### Não deve refletir

- quantidade de texto
- número de cliques
- uso exagerado de prompts

## 5. Rewards

### Objetivo

Gamificacao deve apoiar, não infantilizar.

### Rewards sugeridos

- badge de milestone
- XP por etapa concluída
- streak por continuidade
- templates premium liberados por completude

### Limites

- sem excesso de celebração visual
- sem competir com clareza operacional






