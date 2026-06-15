# LGPD Assessment

## 1. Escopo

- Processo avaliado:
  onboarding, criação de projeto, armazenamento de artefatos e uso de assistência por IA
- Sistema avaliado:
  AI Builders Guide
- Responsavel:
  TBD

## 2. Dados pessoais tratados

- Tipos de dados:
  identificação de usuário, email/autenticação, contexto de projeto eventualmente associado a pessoas
- Dados sensíveis:
  não previstos por padrão, mas possiveis conforme conteúdo inserido pelo usuário
- Fonte dos dados:
  usuário autenticado e dados inseridos manualmente nos artefatos
- Titulares:
  usuários da plataforma e possiveis referencias pessoais em documentos de projeto

## 3. Finalidade e base legal

- Finalidade 1:
  permitir autenticação, uso da plataforma e persistência de projetos
- Base legal 1:
  execução de contrato ou procedimentos preliminares
- Finalidade 2:
  gerar e manter artefatos de preparo de projeto
- Base legal 2:
  execução de contrato e legitimo interesse, conforme implementação final

## 4. Ciclo de vida do dado

- Coleta:
  onboarding, cadastro, formularios e artefatos
- Processamento:
  validacao, score, gates e assistência por IA
- Compartilhamento:
  possível compartilhamento com provedores de IA e servicos de infraestrutura
- Armazenamento:
  banco de dados e storage controlado
- Retencao:
  precisa ser definida por categoria de dado e artefato
- Descarte:
  precisa contemplar exclusao e anonimização quando aplicavel

## 5. Medidas de protecao

- Controle de acesso:
  por conta, projeto e papel
- Criptografia:
  em trânsito e em repouso
- Mascaramento:
  aplicar onde houver dados sensíveis em logs e prompts
- Auditoria:
  trilha de acesso e mudança em artefatos relevantes

## 6. Direitos do titular

- Acesso:
  deve ser suportado
- Correcao:
  deve ser suportada
- Exclusao:
  deve ser suportada conforme limites legais e operacionais
- Portabilidade:
  avaliar no roadmap
- Revogacao de consentimento:
  quando a base legal aplicavel for consentimento

## 7. Transferencias e terceiros

- Operadores:
  provedores de auth, infraestrutura e IA
- Suboperadores:
  a mapear conforme stack final
- Transferencia internacional:
  possível, dependendo de provedores adotados

## 8. Riscos e lacunas

- Lacuna 1:
  ausência de politica de retencao definida no MVP
- Lacuna 2:
  necessidade de estratégia clara para dados enviados a modelos de IA

## 9. Decisão

- Aprovado:
  não
- Aprovado com ressalvas:
  sim, condicionado a definição de retencao, acessos e politica para providers
- Reprovado:
  não






