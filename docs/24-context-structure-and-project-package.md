# Context Structure And Project Package

## Objetivo

Explicar de forma clara como o framework organiza pastas e arquivos para transformar "contexto solto" em um pacote operacional estável para humanos e agentes.

## 1. Princípio central

O projeto não deve depender de um prompt gigante e reescrito a cada sessão.

Ele deve depender de um pacote de contexto previsível:

- fácil de navegar
- fácil de atualizar
- auditável
- legível por humanos
- legível por agentes

## 2. Estrutura-base do framework

```text
project/
  manifest.json
  docs/
    00-charter.md
    01-briefing.md
    02-prd.md
    03-product-spec.md
    04-technical-spec.md
    05-architecture.md
    06-threat-model.md
    07-lgpd-assessment.md
    08-runbook.md
    09-adr-0001.md
  standards/
  templates/
```

## 3. Papel de cada bloco

### `manifest.json`

É o cartão de identidade operacional do projeto.

Deve concentrar:

- nome e status
- classificação de dados
- ambientes
- stack principal
- interfaces
- direção de providers de IA

### `docs/`

É a trilha principal de raciocínio e decisão.

Os documentos em `docs/` explicam:

- o problema
- o escopo
- o comportamento esperado
- o desenho técnico
- os riscos
- os controles
- a operação

### `standards/`

Guarda regras transversais do framework que podem ser reutilizadas em vários projetos.

### `templates/`

Guarda modelos replicáveis para acelerar novos projetos sem perder consistência.

## 4. Ordem recomendada de leitura para agentes

Nem todo arquivo deve entrar no contexto ao mesmo tempo.

Ordem recomendada:

1. `manifest.json`
2. `docs/01-briefing.md`
3. `docs/02-prd.md`
4. `docs/03-product-spec.md`
5. `docs/04-technical-spec.md`
6. `docs/06-threat-model.md`
7. `docs/07-lgpd-assessment.md`
8. código relevante para a tarefa

## 5. Pacotes mínimos por tipo de trabalho

### Explicar o projeto para um agente novo

- `manifest.json`
- `docs/01-briefing.md`
- `docs/02-prd.md`

### Implementar uma feature

- `manifest.json`
- `docs/02-prd.md`
- `docs/03-product-spec.md`
- `docs/04-technical-spec.md`
- arquivos de código afetados

### Revisar risco ou compliance

- `manifest.json`
- `docs/04-technical-spec.md`
- `docs/06-threat-model.md`
- `docs/07-lgpd-assessment.md`

### Revisar UX ou landing page

- `docs/10-mvp-screen-flow.md`
- `docs/14-visual-direction.md`
- `docs/19-landing-copy-v1.md`
- artefatos visuais relevantes

## 6. O que esta estrutura evita

- prompts enormes repetidos toda hora
- releitura desnecessária de contexto
- specs misturadas com opiniões temporárias
- implementação sem critério de aceite
- agente editando sem entender risco, escopo ou prioridade

## 7. Regra de ouro

Se uma informação for importante em mais de uma sessão, ela não deve viver apenas na conversa.

Ela deve viver em um arquivo do projeto.

## 8. Como explicar isso na landing

Mensagem curta recomendada:

`Seu projeto não é um prompt. Ele é um pacote operacional.`

Mensagens de apoio:

- `A plataforma organiza o contexto em pastas e artefatos estáveis.`
- `Cada documento reduz ambiguidade antes do agente tocar código.`
- `No final, você leva uma pasta final com tudo que sustenta a implementação.`








