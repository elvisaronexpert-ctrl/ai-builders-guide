# AI Assist Layer

## Objetivo

Definir o que realmente vale a pena incluir no MVP como assistência por IA.

## Princípio central

A IA deve reduzir fricção e melhorar consistência. Ela não deve virar uma camada complexa demais antes de o fluxo central provar valor.

## 1. Prompt Library

### Vale a pena no MVP?

Sim. E o ativo de maior valor por menor complexidade.

### Por que vale a pena

- reduz pagina em branco
- aumenta qualidade media de entrada
- pode ser versionado
- ajuda tanto usuários quanto futuros agentes

### Categorias iniciais

- Briefing
- PRD
- Product Spec
- Technical Spec
- Security
- LGPD
- UI Foundation Decision

### Exemplo de prompt útil

- "Transforme este briefing inicial em um PRD com objetivos, escopo, requisitos funcionais, requisitos não funcionais e critérios de aceite."

## 2. Skills / Playbooks

### Vale a pena no MVP?

Sim, se forem simples, orientadas por etapa e com saida esperada bem definida.

### Recomendacao

Tratar skills como fluxos assistidos, não como automação obscura.

### Skills iniciais recomendadas

- Generate Briefing Draft
- Generate PRD Draft
- Review Technical Spec
- Run Security Checklist
- Run LGPD Checklist
- Decide UI Foundation

## 3. Agentes especializados

### Vale a pena no MVP?

Com moderacao.

### Risco de exagero

- complexidade de produto
- expectativa inflada
- manutenção de comportamento inconsistente

### Agentes iniciais recomendados

- Spec Builder:
  ajuda a transformar entradas em artefatos estruturados
- Product Architect:
  ajuda a alinhar escopo, arquitetura e trade-offs
- Security Reviewer:
  aponta lacunas de risco e controles minimos
- Privacy Reviewer:
  aponta lacunas de LGPD e uso de dados

### O que não entra agora

- swarm de agentes
- agentes autônomos multi-etapa
- automação total sem validacao humana

## 4. Como escolher entre prompt, skill ou agente

- Use `prompt` quando o usuário só precisa acelerar uma tarefa pontual.
- Use `skill` quando há uma sequencia de verificação previsível.
- Use `agent` quando a etapa exige sintese, crítica e recomendacao mais elaborada.

## 5. Requisitos de governança

- prompts versionados
- skills com entrada/saida clara
- agentes com papel delimitado
- logs de uso e resultado
- revisão humana para saídas críticas

## 6. Recomendacao final para o MVP

Entram:

- prompt library completa para etapas principais
- 5 a 6 skills/playbooks altamente focadas
- 3 a 4 agentes especializados

Não entram:

- biblioteca grande demais
- automações opacas
- execução em cadeia sem checkpoints






