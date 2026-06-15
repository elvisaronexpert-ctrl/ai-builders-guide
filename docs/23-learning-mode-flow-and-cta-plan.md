# Learning Mode Flow And CTA Plan

## 1. Decisão de produto

- O treinamento será uma camada opcional de enablement.
- Ele não entra como gate operacional.
- O papel dele e aumentar maturidade, reduzir retrabalho e melhorar a qualidade dos artefatos.

## 2. Fluxo proposto

1. Usuário conclui onboarding e cria o projeto.
2. Dashboard apresenta CTA de aprendizado como próximo passo recomendado.
3. Usuário pode iniciar agora ou adiar.
4. Se adiar, a plataforma mantém lembretes recorrentes e leves.
5. Ao iniciar, o usuário responde o quiz de nivelamento.
6. O sistema direciona para uma trilha curta.
7. Cada etapa da trilha tem aula curta mais teste.
8. Ao concluir tudo, o sistema envia certificado por e-mail e encerra os lembretes.

## 3. Estratégia de CTA

### Mensagem principal

- `Aprenda o mínimo para seguir o framework com clareza e justificar suas decisões.`

### Mensagens secundarias

- `Treinamento rápido, opcional e pratico.`
- `Leva poucos minutos e te ajuda a explicar cada decisão do projeto.`
- `Prefere se aprofundar depois? A documentação completa fica disponível.`

### Posicionamentos

- banner no topo do dashboard
- card persistente na rail lateral
- callout no estado vazio da biblioteca de documentos
- lembrete ao fechar primeira etapa sem treinamento iniciado

## 4. Estratégia de notificação

### Objetivo

- transformar resistência em curiosidade
- lembrar sem gerar fadiga

### Logica

- se `not_started`:
  mostrar CTA principal 1 vez por sessão
- se `dismissed`:
  voltar com nova copy em sessão futura
- se `in_progress`:
  mostrar retomada apenas após 48 horas sem atividade
- se `completed`:
  desligar todos os lembretes

### Exemplos de copy

- `Seu projeto já pode avancar. Quer 15 minutos para seguir o framework com mais consciência?`
- `Você ainda não iniciou o treinamento rápido. Ele foi feito para te ajudar a justificar melhor cada decisão.`
- `Falta pouco para concluir sua trilha e liberar seu certificado.`

## 5. Estratégia pedagogica

### Formato

- microlearning
- linguagem direta
- foco em aplicação prática
- comparações simples entre documentos
- objetivo de aprendizagem:
  fazer o usuário entender o suficiente para decidir com critério e explicar o por que de cada escolha

### Regra de tempo

- módulo deve ensinar um conceito útil em menos de 5 minutos
- nada de conteúdo longo na interface principal
- aprofundamento vive em documentação de apoio

## 6. Escopo MVP recomendado

- quiz inicial
- 3 trilhas adaptativas
- 1 aula curta por documento essencial
- 1 teste curto por módulo
- barra de progresso
- CTA recorrente
- certificado por e-mail

## 7. Escopo que eu evitaria agora

- ranking social
- missoes diarias complexas
- trilhas muito longas
- desbloqueios artificiais demais
- conteúdo em video como dependência principal

## 8. Riscos

- risco:
  excesso de notificação gerar rejeição
- mitigação:
  limitar frequência por sessão e mudar o tom para orientação, não pressão

- risco:
  treinamento parecer burocrático
- mitigação:
  promessa de tempo curto e valor pratico imediato

- risco:
  trilhas diferentes virarem manutenção pesada
- mitigação:
  reutilizar um núcleo comum e adaptar profundidade, não recriar tudo do zero

## 9. Recomendacao final

- Sim, vale implementar.
- Mas vale como um módulo opcional de aceleração de maturidade, não como gate de produto.
- O diferencial aqui não é ensinar teoria demais; é ensinar o mínimo certo, no momento certo, com incentivo recorrente e baixo atrito.






