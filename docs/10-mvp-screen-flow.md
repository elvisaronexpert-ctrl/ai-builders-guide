# MVP Screen Flow

## Objetivo

Detalhar a experiência principal do MVP em telas, fluxos e estados para orientar prototipação e implementação.

## Mapa de telas

1. Landing Page
2. Sign In / Entry
3. First-Run Onboarding
4. Project Created Transition
5. Builder Terminal Dashboard
6. Stage Workspace
7. Prompt Library
8. Decision Log
9. Artifacts Library

## 1. Landing Page

### Objetivo

Explicar resumidamente o problema é conduzir o usuário ao primeiro projeto.

### Blocos

- Hero:
  - headline curta e forte
  - subheadline com o problema resolvido
  - CTA principal: iniciar primeiro projeto
- Problem framing:
  - por que projetos com IA falham quando o contexto nasce fraco
- How it works:
  - onboarding
  - readiness trail
  - assisted generation
  - gates
- Why it matters:
  - menos retrabalho
  - mais clareza
  - mais auditabilidade
- Final CTA

### Estados

- primeira visita
- retorno de usuário autenticado

## 2. Sign In / Entry

### Objetivo

Permitir entrada na área autenticada sem quebrar o fluxo de ativação.

### Regras

- se usuário não autenticado: entrar ou criar conta
- se usuário autenticado sem projeto: seguir para onboarding
- se usuário autenticado com projeto: ir ao dashboard

## 3. First-Run Onboarding

### Objetivo

Capturar o mínimo contexto necessário para gerar o primeiro projeto estruturado.

### Passos

1. Welcome / framing
2. Project type
3. Risk and data classification
4. Stack and AI usage
5. UI Foundation Decision
6. Success definition
7. Review and create

### Saida

- projeto criado
- readiness trail inicial gerada
- score base calculado
- riscos iniciais marcados
- workspace do projeto criado pela plataforma
- estrutura inicial de artefatos preparada pela plataforma

## 4. Project Created Transition

### Objetivo

Dar feedback de progresso e levar o usuário ao Builder Terminal.

### Elementos

- resumo do projeto criado
- readiness baseline
- próxima etapa recomendada
- CTA: enter Builder Terminal

## 5. Builder Terminal Dashboard

### Objetivo

Ser a home operacional do projeto.

### Regra de ownership

- a plataforma cria e organiza o workspace do projeto
- os documentos vivem dentro desse workspace durante todo o fluxo
- o usuário não precisa criar manualmente a pasta inicial

### Regioes

- Header:
  - projeto atual
  - streak
  - XP/progresso
  - nível do builder
- Sidebar:
  - quest map / dashboard
  - documents
  - templates
  - AI assist
  - rewards
  - activity
  - settings
- Main:
  - readiness trail
  - status do projeto
  - destaque da etapa atual
- Right panel:
  - detalhe da etapa selecionada
  - tasks
  - prompts sugeridos
  - rewards
  - dependências

### Estados

- projeto novo
- projeto em progresso
- projeto bloqueado por gate
- projeto quase pronto para implementação

## 6. Stage Workspace

### Objetivo

Permitir trabalhar profundamente cada etapa.

### Estrutura

- resumo da etapa
- checklist
- formulario guiado
- preview do artefato
- prompts prontos
- skills/agentes disponiveis
- validacoes e bloqueios
- decision notes

### Etapas iniciais do MVP

- Briefing
- PRD
- Technical Spec
- Security
- LGPD
- UI Foundation Decision

## 7. Prompt Library

### Objetivo

Dar aceleradores concretos sem exigir que o usuário comece do zero.

### Secoes

- discovery prompts
- product prompts
- technical prompts
- security prompts
- privacy prompts
- UI foundation prompts

## 8. Decision Log

### Objetivo

Registrar escolhas estruturais do projeto.

### Tipos de entrada

- escopo
- risco
- stack
- provider de IA
- UI foundation
- bloqueio removido

## 9. Artifacts Library

### Objetivo

Centralizar os artefatos gerados e editados.

### Conteudos

- charter
- briefing
- PRD
- product spec
- technical spec
- architecture
- threat model
- LGPD assessment

### Entrega final

- ao final do fluxo, a plataforma entrega um pacote consolidado do projeto
- esse pacote funciona como a pasta final com os documentos e artefatos aprovados

## Jornada principal resumida

1. Usuário entende a proposta na landing.
2. Entra na área autenticada.
3. Completa onboarding.
4. Cria o primeiro projeto.
5. Entra no Builder Terminal.
6. Avanca pela trilha de readiness.
7. Usa prompts e assistência por etapa.
8. Sai com artefatos e gates resolvidos para implementação.






