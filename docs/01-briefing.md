# Briefing

## 1. Contexto

- Contexto do negócio:
  Existe uma lacuna entre ideação e implementação em projetos com IA. Ferramentas de coding assistido aceleram a execução, mas não garantem qualidade de contexto. O produto surge para preparar o terreno antes do código.
- Contexto operacional:
  O usuário-alvo quer uma forma repetível de estruturar qualquer projeto com clareza, auditabilidade e gates de qualidade.
- Contexto técnico atual:
  Já existe um framework documental com templates, schemas e padroes para briefing, PRD, specs, arquitetura, threat model e LGPD. A plataforma deve operacionalizar esse framework em formato interativo.

## 2. Problema e oportunidade

- Dor principal:
  Projetos com IA comecam com contexto fraco, levando a retrabalho, specs inconsistentes e falhas em segurança/compliance.
- Causas provaveis:
  - ausência de processo guiado
  - falta de padrão para documentos e decisões
  - excesso de confiança em prompts soltos
  - pouca disciplina entre produto, engenharia e compliance
- Oportunidade:
  Criar uma plataforma que torne a preparação de projeto tao simples e engajante quanto iniciar um novo build, mas com maior rigor e rastreabilidade.

## 3. Stakeholders

- Usuários finais: AI Builders, founders, PMs tecnicos, dev leads, equipes pequenas de produto/engenharia
- Operação interna: owner do framework, revisores tecnicos, eventualmente time de segurança/privacy
- Tecnologia: engenharia de produto, arquitetura, plataforma de IA
- Juridico/compliance: privacy/security review quando houver dados pessoais ou requisitos regulados

## 4. Premissas

- Premissas confirmadas:
  - usuários valorizam velocidade, mas sofrem com falta de preparo antes do código
  - prompts prontos e assistência guiada reduzem fricção
  - gamificacao leve pode aumentar completude sem infantilizar a experiência
- Premissas a validar:
  - até que ponto usuários querem usar agentes especializados versus prompts simples
  - qual profundidade de onboarding maximiza ativação sem gerar abandono
  - qual nível de gate e tolerado sem sensação de burocracia

## 5. Hipoteses

- H1: um onboarding guiado aumenta a qualidade do contexto inicial do projeto.
- H2: readiness trail com gates melhora a completude de briefing, PRD e specs antes da implementação.
- H3: assistência de IA baseada em playbooks gera mais consistência do que prompts livres.

## 6. Riscos iniciais

- Risco de negócio:
  o produto parecer burocrático demais para usuários que só querem "começar logo".
- Risco técnico:
  tentar automatizar demais cedo demais e criar um sistema complexo sem validar o fluxo central.
- Risco de segurança:
  prompts, artefatos e contexto podem carregar dados sensíveis se não houver classificação e mascaramento adequados.
- Risco regulatorio:
  armazenar informações de projeto e dados pessoais sem politicas claras de retencao e acesso.

## 7. Perguntas em aberto

- O readiness score será calculado por cobertura, consistência ou ambos?
- O produto armazenará somente documentos estruturados ou também histórico de chat/assistência?
- O MVP será single-user ou preparado desde cedo para múltiplos membros?

## 8. Saídas esperadas do discovery

- Decisões necessárias:
  - definição do MVP
  - definição dos gates obrigatórios
  - definição dos agentes/skills que realmente valem a pena
- Artefatos necessários:
  - PRD inicial
  - product spec
  - technical spec
  - architecture draft
  - threat model inicial
  - avaliação LGPD inicial
- Critico para seguir:
  - trilha principal aprovada
  - proposta de valor clara
  - critério de assistência por IA bem delimitado






