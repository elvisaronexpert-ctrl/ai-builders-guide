# Agent Operations And Token Optimization

## Objetivo

Organizar práticas para usar agentes de desenvolvimento com mais eficiência, melhor aproveitamento da janela de contexto e menos releitura desnecessária.

## 1. Princípio central

O problema raramente é apenas "falta de contexto".

Na prática, o problema costuma ser:

- contexto demais
- contexto na ordem errada
- contexto repetido
- contexto sem estrutura

No caso do Claude Code, a documentação oficial explica que cada turno reenvia o contexto completo da sessão para a API, mas o sistema usa prompt caching para reutilizar o prefixo já processado quando ele continua igual.

## 2. Regras práticas de economia de tokens

### Regra 1: estabilize instruções fora da conversa

Use arquivos persistentes para o que se repete:

- `AGENTS.md` no ecossistema Codex e ferramentas compatíveis
- `CLAUDE.md` e memória de projeto no ecossistema Claude Code
- docs do projeto para arquitetura, escopo e regras

Isso evita reexplicar as mesmas regras em toda sessão.

### Regra 2: entregue apenas o pacote necessário

Não anexe o repositório inteiro sem necessidade.

Passe:

- o objetivo
- os arquivos realmente relevantes
- o critério de verificação
- os documentos de contexto mínimo

### Regra 3: separe descoberta de implementação

Use uma fase curta de plano antes de editar.

Isso reduz:

- mudanças fora de escopo
- releitura de contexto para corrigir entendimento
- retrabalho logo nos primeiros turnos

### Regra 4: compacte ou limpe antes de mudar de assunto

Quando o tópico mudar, troque de contexto de forma consciente:

- compacte se o trabalho atual ainda será continuado
- limpe ou abra uma nova thread quando o trabalho novo for independente

### Regra 5: transforme decisão recorrente em arquivo, skill ou comando

Toda instrução repetida muitas vezes deve sair do prompt manual.

## 3. Atalhos e modos operacionais úteis

### Codex

- `/compact`
  - bom para resumir sessões longas antes de iniciar outra frente
- `/status`
  - bom para checar uso de contexto, permissões e limites antes de um trecho autônomo
- `/agent`
  - bom para inspecionar subagentes em execuções paralelas
- `/review`
  - bom para rodar uma segunda leitura do diff local

### Claude Code

- `/clear`
  - bom para limpar trabalho não relacionado
- `/rewind`
  - bom para descartar uma tentativa ruim antes que ela polua a sessão
- `/btw`
  - bom para perguntas laterais que não precisam entrar no histórico principal
- `/memory`
  - bom para conferir o que foi carregado como memória de projeto
- `/context`
  - bom para inspecionar ocupação da janela de contexto
- `/loop`
  - bom para repetir verificações, acompanhamento de CI e manutenção guiada

### OpenCode

- `Tab` para alternar entre plan mode e build mode
  - bom para lapidar escopo antes de editar
- `/init`
  - bom para gerar um `AGENTS.md` inicial do projeto

### Aider

- repositório mapeado e comandos in-chat
  - bom quando o foco é editar código com contexto amplo do repo
- linting e testing automatizados
  - bom para reduzir ciclo manual de correção

## 4.1 O que vale aproveitar dos hacks de video

Vale aproveitar:

- a preocupação com contexto acumulado
- o uso ativo de `/compact`
- o uso de `/clear` entre tarefas não relacionadas
- o uso de `/rewind` para remover uma tentativa ruim do fluxo principal
- o uso de `/btw` para perguntas rápidas fora do histórico principal

Vale evitar:

- números sem fonte verificável sobre queda de precisão
- termos não oficiais como se fossem diagnóstico técnico fechado
- afirmações absolutas sobre custo sem considerar prompt caching

## 5. Alternativas de frameworks e quando usar

### Codex

Melhor quando você quer:

- estrutura forte de skills e plugins
- instruções em `AGENTS.md`
- subagentes e workflows guiados
- governança por permissões e ferramentas

### Claude Code

Melhor quando você quer:

- grande cuidado com contexto e compaction
- memória de projeto bem explicitada
- loops de manutenção e verificação
- forte disciplina de verificação e revisão adversarial

### Aider

Melhor quando você quer:

- foco extremo em pair programming no terminal
- repo map para projetos grandes
- fluxo rápido com git, lint e testes
- operação enxuta e direta

### OpenCode

Melhor quando você quer:

- experiência open source multiprovedor
- plan mode e build mode simples
- extensibilidade ampla com regras, agentes e skills

### OpenHands

Melhor quando você quer:

- automações mais amplas
- múltiplos agentes em escala
- SDK composable
- operação cloud ou enterprise mais robusta

## 6. Quadro de decisão rápido

```text
Se o problema é contexto e governança no trabalho diário:
- Codex ou Claude Code

Se o problema é pair programming enxuto e rápido:
- Aider

Se o problema é flexibilidade open source multiprovedor:
- OpenCode

Se o problema é orquestração maior e automação em escala:
- OpenHands
```

## 7. Boas perguntas para o agente

Prefira prompts como:

- `Leia manifest, PRD e technical spec. Resuma o objetivo, as restrições e o critério de aceite antes de editar.`
- `Use apenas os arquivos mencionados e liste o que ainda está ambíguo.`
- `Implemente, rode a verificação e repita até passar ou encontrar um bloqueio real.`
- `Se a mudança tocar segurança, consulte threat model e LGPD antes de prosseguir.`

## 8. O que quase sempre desperdiça tokens

- pedir "analise tudo"
- anexar muitos arquivos sem objetivo claro
- mudar de assunto na mesma thread sem compactar
- repetir regras operacionais que deveriam estar em arquivo fixo
- pedir implementação sem critério de verificação








