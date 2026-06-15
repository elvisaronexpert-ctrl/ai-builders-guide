# Execution Loops And Autonomy Patterns

## Objetivo

Explicar a estratégia de loops usada por builders mais experientes para economizar intervenção humana, reduzir releitura de contexto e aumentar a autonomia do agente com controle.

## 1. O que é um loop de execução

É um ciclo em que o agente:

1. entende o objetivo
2. executa uma tentativa
3. roda uma verificação
4. interpreta o resultado
5. ajusta a próxima tentativa
6. para quando existe um sinal claro de conclusão ou bloqueio real

## 2. Forma mais simples

```text
Objetivo -> Mudança -> Teste -> Ajuste -> Teste -> Ajuste -> Parada
```

## 3. Por que isso economiza tokens e intervenção humana

Sem loop, o humano vira o verificador manual:

- pede uma mudança
- revisa
- pede ajuste
- revisa de novo
- repete o contexto

Com loop, a verificação entra no próprio sistema de execução:

- o agente trabalha
- o agente checa
- o agente corrige
- o humano entra apenas no fim ou em decisão sensível

## 4. Componentes de um bom loop

### A. objetivo claro

O agente precisa saber:

- o que deve mudar
- o que não pode mudar
- como saber que terminou

### B. verificador legível pela máquina

Pode ser:

- teste automatizado
- build
- lint
- script de comparação
- screenshot review
- diff review por segundo agente

### C. critério de parada

Todo loop precisa parar por uma destas razões:

- verificação passou
- número máximo de tentativas foi atingido
- o delta parou de evoluir
- a próxima decisão exige julgamento humano

### D. trilha auditável

Registre:

- o que falhou
- o que foi alterado
- qual verificação foi rodada
- o que ainda falta

## 5. Tipos de loop recomendados

### Loop de implementação com teste

Use quando:

- o requisito já está claro
- há verificação automática disponível

Forma:

`implemente -> rode testes -> corrija -> repita`

### Loop de UX com screenshot

Use quando:

- o objetivo é aderência visual
- há referência de layout

Forma:

`implemente -> capture screenshot -> compare -> ajuste -> repita`

### Loop de manutenção

Use quando:

- há fila de comentários, CI ou pequenos incidentes
- o agente pode monitorar periodicamente

Forma:

`cheque estado -> trate pendências -> reavalie -> aguarde`

### Loop de revisão adversarial

Use quando:

- a mudança já parece pronta
- você quer uma segunda opinião fresca

Forma:

`implementar -> subagente revisa diff -> corrigir gaps -> revisar novamente`

## 6. Onde o humano ainda deve entrar

Mesmo com loops, vale pedir aprovação humana quando houver:

- mudança de escopo
- decisões de produto não resolvidas
- risco de segurança ou compliance
- custos relevantes
- operações irreversíveis

## 7. Como explicar essa estratégia na landing

Mensagem curta recomendada:

`Builders experientes não só pedem mudanças. Eles configuram ciclos de execução com verificação e critério de parada.`

Mensagens de apoio:

- `Menos microgerenciamento humano.`
- `Menos releitura de contexto.`
- `Mais autonomia com evidência.`

## 8. Prompt base recomendado

```text
Leia o contexto mínimo do projeto antes de editar.
Implemente a mudança.
Rode a verificação definida.
Se falhar, ajuste e tente novamente.
Pare quando:
- a verificação passar
- o delta parar de evoluir
- surgir um bloqueio real
- a próxima decisão exigir aprovação humana
Registre o que mudou, o que foi validado e o que restou.
```








