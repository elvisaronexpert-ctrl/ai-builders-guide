# Threat Model

## 1. Escopo analisado

- Sistema/feature:
  MVP da plataforma AI Builders Guide
- Ambiente:
  web application com área publica e autenticada
- Ativos críticos:
  contexto de projeto, artefatos gerados, dados de usuário, logs de decisão, configurações de provider

## 2. Superficies de ataque

- Interface publica:
  landing page e fluxos de acesso
- Painel administrativo:
  configurações internas e eventuais áreas de gestão
- APIs:
  projetos, artefatos, gates, prompts e score
- Integrações:
  provider de IA, auth provider, analytics
- Dados em repouso:
  banco de dados e possiveis anexos

## 3. Atores de ameaca

- Externo anonimo:
  tentativa de explorar APIs, auth ou exposição de dados
- Usuário autenticado malicioso:
  tentativa de acessar projetos indevidos ou burlar gates
- Insider:
  uso indevido de contexto, prompts ou artefatos
- Integração comprometida:
  provider externo vazando ou manipulando dados

## 4. Ameaças

- [THR-001] Exposição indevida de contexto sensível em prompts, logs ou artefatos.
- [THR-002] Escalada de privilégio entre projetos/usuários.
- [THR-003] Injeção de prompt ou instrucoes maliciosas em fluxos assistidos.
- [THR-004] Dependência excessiva do provider de IA sem controles de falha ou limite.
- [THR-005] Bypass de gates críticos por manipulacao de estado no cliente.

## 5. Controles

- [CTRL-001] Validacoes críticas e gates implementados no servidor, não apenas na UI.
- [CTRL-002] Controle de acesso por projeto e usuário com checagem centralizada.
- [CTRL-003] Mascaramento e minimizacao de dados enviados a modelos quando possível.
- [CTRL-004] Logging seguro com remocao de segredos e dados sensíveis.
- [CTRL-005] Rate limiting, monitoração e alertas para abuso ou falha.

## 6. Risco residual

- Alto:
  vazamento de contexto sensível para provider externo sem governance adequada
- Medio:
  inconsistências entre gates visíveis e validacoes reais
- Baixo:
  exploracao da landing page sem impacto material

## 7. Ações pendentes

- [ACT-001] Definir politica de redacao/mascaramento para prompts e artefatos.
- [ACT-002] Definir modelo inicial de roles e permissions.






