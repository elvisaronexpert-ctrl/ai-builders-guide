# Learning Mode PRD

## 1. Visão

- Nome de trabalho:
  Builder Readiness Academy
- Papel no produto:
  módulo opcional de aprendizado rápido que acelera a maturidade do usuário sem bloquear o uso da plataforma.
- Problema resolvido:
  muitos usuários entram direto na implementação sem repertorio mínimo sobre briefing, PRD, product spec, technical spec, security e LGPD.

## 2. Princípio central

- O treinamento não é gate de entrada.
- O usuário pode criar projeto e usar a plataforma imediatamente.
- A plataforma, porem, mantém um CTA recorrente e inteligente até o usuário iniciar o treinamento.
- O aprofundamento completo fica disponível em documentação complementar, mas não é obrigatório.
- O objetivo do módulo é ensinar apenas o mínimo necessário para o usuário seguir o framework com consciência e explicar suas decisões com clareza.

## 3. Objetivos do módulo

- ensinar rapidamente por que planejamento importa antes do código
- nivelar usuários com perfis muito diferentes
- reduzir erros de escopo, arquitetura e compliance
- aumentar a qualidade dos artefatos gerados dentro da plataforma
- criar um incentivo de conclusão sem tornar a experiência pesada
- capacitar o usuário a justificar cada decisão principal do projeto

## 4. Perfis de usuário

- Track 1:
  dev experiente, mas com mentalidade pre-IA
- Track 2:
  usuário low-code com pouca disciplina formal de workflow
- Track 3:
  iniciante absoluto em IDEs, agentes e apps de desenvolvimento

## 5. Estratégia de experiência

### Entrada

- CTA visível no primeiro acesso após a criação do projeto
- notificação persistente no header e no dashboard
- lembretes recorrentes baseados em comportamento, não em spam

### Ativação

- quiz diagnóstico com duração de 2 a 4 minutos
- classificação automática da trilha ideal
- promessa clara:
  `Aprenda o mínimo para seguir o framework com clareza e justificar suas decisões.`

### Consumo

- micro-módulos curtos por etapa do framework
- foco no mínimo necessário para entender o papel de cada documento e o motivo de cada decisão
- teste curto no fim de cada módulo

### Conclusão

- certificado enviado por e-mail
- badge e XP dentro da plataforma
- desbloqueio de materiais extras opcionais

## 6. Estrutura do conteúdo

### Bloco 1: Foundations

- por que planejamento importa em projetos com IA
- diferenca entre construir rápido e construir com contexto
- visão geral do framework e da pasta final do projeto

### Bloco 2: Core Documents

- briefing
- PRD
- product spec
- technical spec
- security
- LGPD
- decision log

### Bloco 3: Execution Readiness

- como os documentos se conectam
- como a plataforma cria e organiza a pasta final
- como usar prompts, skills e agentes sem perder governança

## 7. Regras do módulo

- [LM-001] O treinamento e sempre opcional.
- [LM-002] O CTA permanece ativo até o usuário iniciar o treinamento.
- [LM-003] Se o usuário iniciar e não concluir, os lembretes passam a incentivar retomada.
- [LM-004] O usuário não precisa concluir o treinamento para criar ou tocar projetos.
- [LM-005] Cada módulo deve ser curto e escaneavel.
- [LM-006] Conteúdo aprofundado deve existir como leitura opcional.
- [LM-007] Certificado exige conclusão integral e nota minima agregada.
- [LM-008] O treinamento deve priorizar capacidade de explicação e tomada de decisão, não memorização teórica.

## 8. Duração alvo

- quiz inicial:
  2 a 4 minutos
- cada micro-módulo:
  3 a 5 minutos
- trilha total MVP:
  15 a 20 minutos

## 9. CTA e notificações

### Canais dentro do produto

- banner no dashboard
- card fixo na sidebar ou status rail
- badge no avatar ou header
- lembrete no encerramento de etapa

### Regras de frequência

- no primeiro dia: CTA principal após onboarding e no primeiro retorno ao dashboard
- dias seguintes: lembrete leve 1 vez por sessão enquanto não iniciado
- após início: lembrete contextual apenas se houver abandono por mais de 48 horas
- após conclusão: notificações encerradas

### Tom

- encorajador
- objetivo
- sem culpabilizar
- orientado a ganho concreto

## 10. Gamificacao

- XP por módulo
- badge por trilha completa
- barra de progresso de aprendizado
- mini-streak por continuidade
- certificado final

## 11. Crítica de escopo

- Vale a pena no MVP:
  quiz diagnóstico, trilhas curtas, testes simples, CTA recorrente e certificado por e-mail
- Não vale a pena no MVP:
  trilhas longas, videoaulas, social ranking, excesso de badges, automações educacionais complexas

## 12. Critérios de aceite

- [AC-LM-001] O usuário consegue ignorar o treinamento e ainda assim usar a plataforma normalmente.
- [AC-LM-002] O usuário entende em poucos segundos por que vale a pena fazer o treinamento.
- [AC-LM-003] O quiz diagnóstico direciona corretamente para uma das tres trilhas.
- [AC-LM-004] O tempo total do treinamento MVP permanece curto.
- [AC-LM-005] A documentação aprofundada existe como opcional de consulta.
- [AC-LM-006] O certificado e enviado por e-mail após a conclusão.
- [AC-LM-007] Ao concluir o treinamento, o usuário consegue explicar por que cada documento existe e defender as principais decisões do projeto.






