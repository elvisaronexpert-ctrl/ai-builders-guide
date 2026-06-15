import { useEffect, useMemo, useState } from "react";
import { Flag } from "pixelarticons/react/Flag";
import { MapPin } from "pixelarticons/react/MapPin";
import { FileText } from "pixelarticons/react/FileText";
import { Box } from "pixelarticons/react/Box";
import { Sparkles } from "pixelarticons/react/Sparkles";
import { Trophy } from "pixelarticons/react/Trophy";
import { ChartBarBig } from "pixelarticons/react/ChartBarBig";
import { Settings2 } from "pixelarticons/react/Settings2";
import { Fire } from "pixelarticons/react/Fire";
import { Store } from "pixelarticons/react/Store";
import { DiamondGem } from "pixelarticons/react/DiamondGem";
import { Lock } from "pixelarticons/react/Lock";
import { Play } from "pixelarticons/react/Play";
import { ChevronRight } from "pixelarticons/react/ChevronRight";
import { Close } from "pixelarticons/react/Close";
import { InfoBox } from "pixelarticons/react/InfoBox";
import { MagicEdit } from "pixelarticons/react/MagicEdit";
import { Reload } from "pixelarticons/react/Reload";
import { CheckboxOn } from "pixelarticons/react/CheckboxOn";
import { Checkbox } from "pixelarticons/react/Checkbox";
import { Check } from "pixelarticons/react/Check";
import { Gift } from "pixelarticons/react/Gift";
import { ArrowRight } from "pixelarticons/react/ArrowRight";
import { WarningDiamond } from "pixelarticons/react/WarningDiamond";
import { User } from "pixelarticons/react/User";
import { Coffee } from "pixelarticons/react/Coffee";
import { Heart } from "pixelarticons/react/Heart";
import creatorAvatar from "./assets/creator-avatar.svg";
import { api } from "./api-client.js";

const STORAGE_KEY = "ai-builders-guide-app-v1";
const BUY_ME_A_COFFEE_URL = "";
const CERTIFICATE_FILE_PREFIX = "ai-builders-guide-certificate";
const PROJECT_PACKAGE_FILE_PREFIX = "ai-builders-guide-package";
const hasSupportLink = BUY_ME_A_COFFEE_URL.trim().length > 0;

function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function sanitizeFilePart(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "builder";
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function triggerDownload(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function buildCertificateSvg({ copy, lang, projectName, email, trackTitle, completedAt }) {
  const locale = lang === "pt" ? "pt-BR" : lang === "es" ? "es-ES" : "en-US";
  const completedLabel = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(completedAt);
  const completedOnLabel = lang === "pt" ? "Concluído em" : lang === "es" ? "Completado el" : "Completed on";
  const completionBody =
    lang === "pt"
      ? "Este builder concluiu o treinamento guiado de readiness e finalizou a trilha de aprendizado ativa."
      : lang === "es"
        ? "Este builder completo el entrenamiento guiado de readiness y termino la ruta activa de aprendizaje."
        : "This builder completed the guided readiness training and finished the active learning path.";
  const footerPrimary =
    lang === "pt"
      ? "Contexto legível. Handoffs melhores. Inícios mais seguros."
      : lang === "es"
        ? "Contexto legible. Handoffs mejores. Inicios mas seguros."
        : "Readable context. Better handoffs. Safer starts.";
  const footerSecondary =
    lang === "pt"
      ? "Gerado localmente a partir da demo publicada do AI Builders Guide."
      : lang === "es"
        ? "Generado localmente desde la demo publicada de AI Builders Guide."
        : "Generated locally from the deployed AI Builders Guide demo.";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1600" height="900" fill="#f5f3ee"/>
  <rect x="48" y="48" width="1504" height="804" fill="#fcfbf8" stroke="#090909" stroke-width="6"/>
  <rect x="84" y="84" width="1432" height="732" fill="none" stroke="#090909" stroke-width="2"/>
  <text x="112" y="162" fill="#090909" font-family="'Courier New', monospace" font-size="28" font-weight="700">AI BUILDERS GUIDE</text>
  <text x="112" y="222" fill="#090909" font-family="'Courier New', monospace" font-size="72" font-weight="700">${escapeXml(copy.academy.certificateTitle)}</text>
  <text x="112" y="292" fill="#090909" font-family="Arial, Helvetica, sans-serif" font-size="28">Project: ${escapeXml(projectName)}</text>
  <text x="112" y="336" fill="#090909" font-family="Arial, Helvetica, sans-serif" font-size="28">Track: ${escapeXml(trackTitle)}</text>
  <text x="112" y="380" fill="#090909" font-family="Arial, Helvetica, sans-serif" font-size="28">E-mail: ${escapeXml(email)}</text>
  <text x="112" y="454" fill="#090909" font-family="Arial, Helvetica, sans-serif" font-size="34">${escapeXml(completionBody)}</text>
  <text x="112" y="542" fill="#090909" font-family="'Courier New', monospace" font-size="24">${escapeXml(completedOnLabel)} ${escapeXml(completedLabel)}</text>
  <text x="112" y="728" fill="#090909" font-family="'Courier New', monospace" font-size="22">${escapeXml(footerPrimary)}</text>
  <text x="112" y="770" fill="#090909" font-family="'Courier New', monospace" font-size="22">${escapeXml(footerSecondary)}</text>
</svg>`;
}

function buildProjectPackage({ project, tasks, learning, lang }) {
  const locale = lang === "pt" ? "pt-BR" : lang === "es" ? "es-ES" : "en-US";
  const generatedAt = new Date();
  const completedTasks = tasks.filter((task) => task.done);
  const pendingTasks = tasks.filter((task) => !task.done);

  return {
    generatedAt: generatedAt.toISOString(),
    generatedLabel: new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(generatedAt),
    project,
    readiness: {
      completedTaskCount: completedTasks.length,
      totalTaskCount: tasks.length,
      completionPercent: Math.round((completedTasks.length / tasks.length) * 100),
      completedTasks: completedTasks.map((task) => task.id),
      pendingTasks: pendingTasks.map((task) => task.id),
    },
    learning: {
      status: learning.status,
      track: learning.track,
      passedModules: learning.passedModules,
      certificateEmail: learning.certificateEmail,
      certificateIssuedAt: learning.certificateIssuedAt || null,
    },
  };
}

const landingDeepContent = {
  en: {
    packageTag: "CONTEXT PACKAGE",
    packageTitle: "Your project becomes an operational package.",
    packageBody:
      "The framework does not treat context as one long prompt. It turns context into a stable folder structure that humans and agents can read in the right order.",
    packageTreeTitle: "PROJECT TREE",
    packageTreeLabel: "READABLE BY HUMANS + AGENTS",
    packageTree: [
      "project/",
      "  manifest.json",
      "  docs/",
      "    00-charter.md",
      "    01-briefing.md",
      "    02-prd.md",
      "    03-product-spec.md",
      "    04-technical-spec.md",
      "    06-threat-model.md",
      "    07-lgpd-assessment.md",
      "  standards/",
      "  templates/",
    ],
    packageCards: [
      ["manifest", "Registers scope, data sensitivity, stack, environments and AI direction."],
      ["docs", "Stores the reasoning trail: problem, scope, specs, risks, controls and decisions."],
      ["standards", "Keeps reusable rules so each new project does not restart from zero."],
      ["delivery folder", "Creates one final package that can be handed to implementation with less ambiguity."],
    ],
    contextTag: "ORDERED CONTEXT",
    contextTitle: "Good execution starts with ordered context.",
    contextBody: "Each artifact removes ambiguity before the model touches code.",
    contextSteps: [
      ["1. Frame the project", "Start with manifest, charter and briefing to understand goals, constraints and risk."],
      ["2. Lock the scope", "Use PRD and product spec to define what will and will not be built."],
      ["3. Lock the technical path", "Use technical spec, architecture and interfaces before changing core code."],
      ["4. Check risk before shipping", "Threat model, LGPD and runbooks close the hidden gaps that prompts miss."],
    ],
    quickOpsTag: "SHORT COMMANDS + MODES",
    quickOpsTitle: "Protect the context window, not only the keyboard.",
    quickOpsBody:
      "Experienced builders use commands and modes to keep the working set clean, focused and auditable.",
    quickOps: [
      ["Codex /compact", "Summarize long sessions before switching topics so the thread keeps only what still matters."],
      ["Codex /status", "Check token usage, approvals and writable roots before a longer autonomous pass."],
      ["Claude /clear", "Reset unrelated conversation before a new task so old turns do not crowd the window."],
      ["Claude /rewind", "Roll back a bad attempt before it contaminates the rest of the session or the edited code."],
      ["Claude /btw", "Ask a quick side question without adding that answer to the main conversation history."],
      ["Claude /loop", "Keep a verification task running with a stop condition instead of polling manually."],
      ["OpenCode <TAB>", "Switch between plan mode and build mode to refine scope before editing files."],
    ],
    toolsTag: "FRAMEWORK OPTIONS",
    toolsTitle: "Choose the tool by context control, not by hype.",
    toolsBody: "Different tools shine under different constraints of autonomy, memory and governance.",
    tools: [
      ["Codex", "Best when you want AGENTS.md, skills, subagents, approvals and a structured workspace model."],
      ["Claude Code", "Best when context hygiene, compaction, verification discipline and maintenance loops matter most."],
      ["Aider", "Best when you want fast terminal pair programming, repo mapping, git flow and automatic test loops."],
      ["OpenCode", "Best when you want a flexible open source agent with plan mode, custom rules and many providers."],
      ["OpenHands", "Best when you need broader orchestration, automations or many agents working at larger scale."],
    ],
    loopTag: "EXECUTION LOOPS",
    loopTitle: "Autonomy works better with verification loops.",
    loopBody:
      "The strongest builders do not ask for one blind pass. They configure execution, verification, adjustment and stop conditions.",
    loopSteps: [
      ["Objective", "State what must change, what cannot change and how success will be measured."],
      ["Execution", "Let the agent implement with the minimum context package needed for the task."],
      ["Verification", "Run tests, builds, scripts or screenshots that produce a clear pass or fail signal."],
      ["Stop or escalate", "Stop when checks pass, the delta stops moving or the next decision needs a human."],
    ],
    finalCtaTag: "START BUILDING",
    finalCtaTitle: "Create the first project root with strong context from day zero.",
    finalCtaBody:
      "Turn the framework into a real workspace, generate the initial structure and start the first project with clearer artifacts, rules and execution paths.",
    finalCtaButton: "Create first project root",
  },
  pt: {
    packageTag: "PACOTE DE CONTEXTO",
    packageTitle: "Seu projeto vira um pacote operacional.",
    packageBody:
      "O framework não trata contexto como um prompt gigante. Ele transforma contexto em uma estrutura estável de pastas e arquivos que humanos e agentes conseguem ler na ordem certa.",
    packageTreeTitle: "ÁRVORE DO PROJETO",
    packageTreeLabel: "LEGÍVEL PARA HUMANOS + AGENTES",
    packageTree: [
      "projeto/",
      "  manifest.json",
      "  docs/",
      "    00-charter.md",
      "    01-briefing.md",
      "    02-prd.md",
      "    03-product-spec.md",
      "    04-technical-spec.md",
      "    06-threat-model.md",
      "    07-lgpd-assessment.md",
      "  standards/",
      "  templates/",
    ],
    packageCards: [
      ["manifest", "Registra escopo, sensibilidade de dados, stack, ambientes e direção de IA."],
      ["docs", "Guarda a trilha de raciocínio: problema, escopo, specs, riscos, controles e decisões."],
      ["standards", "Mantém regras reutilizáveis para que cada novo projeto não recomece do zero."],
      ["pasta final", "Forma um pacote único de entrega que reduz ambiguidade na implementação."],
    ],
    contextTag: "CONTEXTO ORDENADO",
    contextTitle: "Boa execução começa com contexto na ordem certa.",
    contextBody: "Cada artefato remove ambiguidade antes de o modelo tocar código.",
    contextSteps: [
      ["1. Enquadre o projeto", "Comece por manifest, charter e briefing para entender objetivo, restrições e risco."],
      ["2. Feche o escopo", "Use PRD e product spec para definir o que entra, o que fica fora e o que precisa ser aceito."],
      ["3. Feche o caminho técnico", "Use technical spec, arquitetura e interfaces antes de mexer no código central."],
      ["4. Cheque risco antes da entrega", "Threat model, LGPD e runbooks fecham os vazios que prompts isolados costumam esconder."],
    ],
    quickOpsTag: "COMANDOS + MODOS ÚTEIS",
    quickOpsTitle: "Proteja a janela de contexto, não só o teclado.",
    quickOpsBody:
      "Builders experientes usam comandos e modos para manter o working set limpo, focado e auditável.",
    quickOps: [
      ["Codex /compact", "Resume sessões longas antes de trocar de assunto e preserva só o que ainda importa."],
      ["Codex /status", "Confere uso de tokens, aprovações e writable roots antes de uma execução mais autônoma."],
      ["Claude /clear", "Limpa conversa não relacionada antes de uma nova tarefa para evitar poluição de contexto."],
      ["Claude /rewind", "Volta uma tentativa ruim antes que ela contamine o restante da sessão ou do código."],
      ["Claude /btw", "Faz uma pergunta lateral rápida sem jogar essa resposta no histórico principal."],
      ["Claude /loop", "Mantém verificações recorrentes com critério de parada sem depender de acompanhamento manual."],
      ["OpenCode <TAB>", "Alterna entre plan mode e build mode para refinar escopo antes de editar arquivos."],
    ],
    toolsTag: "ALTERNATIVAS DE FRAMEWORK",
    toolsTitle: "Escolha a ferramenta pelo controle de contexto, não pelo hype.",
    toolsBody: "Cada stack brilha sob restrições diferentes de autonomia, memória e governança.",
    tools: [
      ["Codex", "Melhor quando você quer AGENTS.md, skills, subagentes, aprovações e workspace mais estruturado."],
      ["Claude Code", "Melhor quando higiene de contexto, compaction, verificação e loops de manutenção são prioridade."],
      ["Aider", "Melhor quando você quer pair programming rápido no terminal com repo map, git e testes automatizados."],
      ["OpenCode", "Melhor quando você quer um agente open source flexível com plan mode, regras customizadas e muitos providers."],
      ["OpenHands", "Melhor quando você precisa de orquestração maior, automações e múltiplos agentes em escala."],
    ],
    loopTag: "LOOPS DE EXECUÇÃO",
    loopTitle: "Autonomia funciona melhor com loops de verificação.",
    loopBody:
      "Os builders mais fortes não pedem uma passada cega. Eles configuram execução, verificação, ajuste e critério de parada.",
    loopSteps: [
      ["Objetivo", "Defina o que muda, o que não pode mudar e como o sucesso será medido."],
      ["Execução", "Deixe o agente implementar com o pacote mínimo de contexto necessário para a tarefa."],
      ["Verificação", "Rode testes, builds, scripts ou screenshots que gerem um sinal claro de passou ou falhou."],
      ["Parada ou escalonamento", "Pare quando os checks passarem, o delta parar de evoluir ou a próxima decisão exigir humano."],
    ],
    finalCtaTag: "COMECE A CONSTRUIR",
    finalCtaTitle: "Crie a primeira raiz de projeto com contexto forte desde o dia zero.",
    finalCtaBody:
      "Transforme o framework em um workspace real, gere a estrutura inicial e inicie o primeiro projeto com artefatos, regras e caminhos de execução mais claros.",
    finalCtaButton: "Criar primeira raiz de projeto",
  },
  es: {
    packageTag: "PAQUETE DE CONTEXTO",
    packageTitle: "Tu proyecto se convierte en un paquete operativo.",
    packageBody:
      "El framework no trata el contexto como un prompt gigante. Lo convierte en una estructura estable de carpetas y archivos que humanos y agentes pueden leer en el orden correcto.",
    packageTreeTitle: "ARBOL DEL PROYECTO",
    packageTreeLabel: "LEGIBLE PARA HUMANOS + AGENTES",
    packageTree: [
      "proyecto/",
      "  manifest.json",
      "  docs/",
      "    00-charter.md",
      "    01-briefing.md",
      "    02-prd.md",
      "    03-product-spec.md",
      "    04-technical-spec.md",
      "    06-threat-model.md",
      "    07-lgpd-assessment.md",
      "  standards/",
      "  templates/",
    ],
    packageCards: [
      ["manifest", "Registra alcance, sensibilidad de datos, stack, entornos y direccion de IA."],
      ["docs", "Guarda la ruta de razonamiento: problema, alcance, specs, riesgos, controles y decisiones."],
      ["standards", "Mantiene reglas reutilizables para que cada proyecto nuevo no empiece desde cero."],
      ["carpeta final", "Forma un paquete unico de entrega que reduce ambiguedad en la implementacion."],
    ],
    contextTag: "CONTEXTO ORDENADO",
    contextTitle: "La buena ejecucion empieza con contexto en el orden correcto.",
    contextBody: "Cada artefacto elimina ambiguedad antes de que el modelo toque codigo.",
    contextSteps: [
      ["1. Enmarca el proyecto", "Empieza con manifest, charter y briefing para entender objetivo, restricciones y riesgo."],
      ["2. Cierra el alcance", "Usa PRD y product spec para definir que entra, que queda fuera y que debe aceptarse."],
      ["3. Cierra la ruta tecnica", "Usa technical spec, arquitectura e interfaces antes de tocar el codigo central."],
      ["4. Revisa riesgo antes de entregar", "Threat model, LGPD y runbooks cierran vacios que los prompts aislados suelen dejar."],
    ],
    quickOpsTag: "COMANDOS + MODOS",
    quickOpsTitle: "Protege la ventana de contexto, no solo el teclado.",
    quickOpsBody:
      "Los builders con mas experiencia usan comandos y modos para mantener el working set limpio, enfocado y auditable.",
    quickOps: [
      ["Codex /compact", "Resume sesiones largas antes de cambiar de tema y conserva solo lo que sigue importando."],
      ["Codex /status", "Revisa tokens, aprobaciones y writable roots antes de una ejecucion mas autonoma."],
      ["Claude /clear", "Limpia conversaciones no relacionadas antes de una tarea nueva para evitar contaminacion de contexto."],
      ["Claude /rewind", "Revierte un intento malo antes de que contamine el resto de la sesion o del codigo."],
      ["Claude /btw", "Hace una pregunta lateral rapida sin meter esa respuesta en el historial principal."],
      ["Claude /loop", "Mantiene verificaciones recurrentes con condicion de parada sin seguimiento manual constante."],
      ["OpenCode <TAB>", "Alterna entre plan mode y build mode para afinar alcance antes de editar archivos."],
    ],
    toolsTag: "ALTERNATIVAS DE FRAMEWORK",
    toolsTitle: "Elige la herramienta por control de contexto, no por hype.",
    toolsBody: "Cada stack brilla bajo restricciones distintas de autonomia, memoria y gobernanza.",
    tools: [
      ["Codex", "Mejor cuando quieres AGENTS.md, skills, subagentes, aprobaciones y un workspace mas estructurado."],
      ["Claude Code", "Mejor cuando la higiene de contexto, la compaction, la verificacion y los loops son prioridad."],
      ["Aider", "Mejor cuando quieres pair programming rapido en terminal con repo map, git y pruebas automaticas."],
      ["OpenCode", "Mejor cuando quieres un agente open source flexible con plan mode, reglas customizadas y muchos providers."],
      ["OpenHands", "Mejor cuando necesitas orquestacion mayor, automatizaciones y varios agentes a escala."],
    ],
    loopTag: "LOOPS DE EJECUCION",
    loopTitle: "La autonomia funciona mejor con loops de verificacion.",
    loopBody:
      "Los builders mas fuertes no piden una sola pasada ciega. Configuran ejecucion, verificacion, ajuste y condicion de parada.",
    loopSteps: [
      ["Objetivo", "Define que cambia, que no puede cambiar y como se medira el exito."],
      ["Ejecucion", "Deja que el agente implemente con el paquete minimo de contexto necesario para la tarea."],
      ["Verificacion", "Ejecuta tests, builds, scripts o screenshots que produzcan una senal clara de pasa o falla."],
      ["Parada o escalacion", "Deten el ciclo cuando los checks pasan, el delta deja de avanzar o la siguiente decision requiere humano."],
    ],
    finalCtaTag: "EMPIEZA A CONSTRUIR",
    finalCtaTitle: "Crea la primera raiz del proyecto con contexto fuerte desde el dia cero.",
    finalCtaBody:
      "Convierte el framework en un workspace real, genera la estructura inicial y arranca el primer proyecto con artefactos, reglas y rutas de ejecucion mas claras.",
    finalCtaButton: "Crear primera raiz del proyecto",
  },
};

const translations = {
  en: {
    langShort: "EN",
    brand: "AI BUILDERS",
    header: {
      project: "PROJECT",
      dayStreak: "DAY STREAK",
      builder: "BUILDER",
      academy: "TRAINING",
    },
    footer: {
      tagline: "Project readiness, training and creator profile in one workspace.",
      home: "HOME",
      project: "PROJECT",
      training: "TRAINING",
      creator: "CREATOR",
      support: "SUPPORT",
    },
    auth: {
      title: "Secure your workspace before the build starts.",
      body:
        "Create an account or sign in to save onboarding, project state, tasks and training progress in the Cloudflare backend.",
      register: "Create account",
      login: "Sign in",
      name: "Your name",
      email: "E-mail",
      password: "Password",
      submitRegister: "Create workspace",
      submitLogin: "Open workspace",
      loading: "Connecting workspace...",
      logout: "LOG OUT",
      switchToRegister: "Need a new account?",
      switchToLogin: "Already have an account?",
      errorFallback: "We could not complete the authentication request.",
    },
    nav: {
      quest: "QUEST MAP",
      about: "ABOUT ME",
      documents: "DOCUMENTS",
      templates: "TEMPLATES",
      assist: "AI ASSIST",
      rewards: "REWARDS",
      activity: "ACTIVITY",
      settings: "SETTINGS",
    },
    trail: {
      stages: {
        briefing: { title: "BRIEFING", subtitle: "Define the problem and goals." },
        prd: { title: "PRD", subtitle: "Align on what we're building." },
        productSpec: { title: "PRODUCT SPEC", subtitle: "Detail features and user flows." },
        technicalSpec: { title: "TECHNICAL SPEC", subtitle: "Define architecture and technology." },
        security: { title: "SECURITY", subtitle: "Resolve security requirements." },
        lgpd: { title: "LGPD", subtitle: "Resolve privacy and compliance needs." },
        launchReadiness: { title: "LAUNCH READINESS", subtitle: "Check final release readiness." },
      },
      unlock: "COMPLETE ALL MILESTONES TO UNLOCK",
      badge: "LEGENDARY BUILDER BADGE",
    },
    landing: {
      eyebrow: "PROJECT READINESS FOR AI BUILDERS",
      title: "Prepare before you build.",
      subtitle:
        "Structure briefing, PRD, specs, security and LGPD before implementation starts. Learn only the minimum needed to follow the framework consciously.",
      start: "Start first project",
      seeTerminal: "See Builder Terminal",
      optionalTag: "OPTIONAL TRAINING",
      optionalTitle: "Fast, practical and not required.",
      optionalBody:
        "The platform can be used immediately. The learning path exists to help you explain each project decision with more confidence.",
      previewTitle: "QUEST MAP",
      previewRows: {
        briefing: "BRIEFING COMPLETE",
        prd: "PRD COMPLETE",
        technical: "TECHNICAL SPEC IN PROGRESS",
        security: "SECURITY LOCKED",
      },
      panels: {
        earlyTitle: "Most AI projects start too early.",
        earlyBody:
          "Teams jump from idea to implementation with incomplete context, weak specs and undocumented decisions. That creates rework, inconsistent architecture and avoidable risk.",
        guidedTitle: "A guided system for project readiness.",
        guidedBody:
          "AI Builders Guide turns preparation into a structured flow. You define the project, classify risk, build the right documents and leave with a stronger handoff package.",
        steps: [
          ["1. Onboard the project", "Capture type, stack, risk, data sensitivity and success criteria."],
          ["2. Follow the trail", "Move through briefing, PRD, specs, security, LGPD and launch readiness in order."],
          ["3. Use AI with discipline", "Apply prompts, skills and focused agents where they add real value, not noise."],
          ["4. Keep one final package", "The platform creates the workspace, stores every artifact and prepares the delivery folder."],
        ],
      },
      ...landingDeepContent.en,
    },
    onboarding: {
      eyebrow: "FIRST RUN ONBOARDING",
      title: "Let's prepare the ground.",
      body:
        "A few steps now create a stronger foundation before implementation starts. The platform creates the project folder and stores every document in it.",
      steps: ["Welcome", "Project Type", "Risk & Data", "Stack & AI", "UI Foundation", "Success Definition", "Review"],
      stepLabel: "STEP",
      projectName: "Project name",
      tip:
        "This experience follows the approved Builder Terminal direction. As soon as you create the project, the platform organizes the workspace and readiness trail.",
      projectType: "What are you building?",
      riskQuestions: [
        "Does this project handle personal data?",
        "Does it involve sensitive personal data?",
        "Will users authenticate into the product?",
        "Does the project include payments?",
        "Will there be an admin area?",
      ],
      stackQuestions: [
        "What product surface are you planning first?",
        "What stack do you expect to use first?",
        "Will AI be part of the product or only part of the build process?",
      ],
      uiTitle: "What is your UI foundation strategy?",
      uiReason: "Why is this the right choice for this project right now?",
      successQuestions: [
        "What problem should this project solve?",
        "What must be true before implementation starts?",
        "What would make the first milestone successful?",
      ],
      reviewLabels: {
        project: "Project",
        type: "Type",
        personalData: "Personal data",
        payments: "Payments",
        stack: "Stack",
        aiUsage: "AI usage",
        uiFoundation: "UI foundation",
      },
      reviewNote:
        "The platform creates the workspace for you, initializes the readiness trail and keeps every artifact in the same project folder from day one.",
      back: "Back",
      continue: "Continue",
      create: "Create project",
    },
    dashboard: {
      projectStatus: "PROJECT STATUS",
      complete: "COMPLETE",
      keepGoing: "Keep going, Builder.",
      milestones: "MILESTONES",
      inventory: "YOUR INVENTORY",
      dailyQuest: "DAILY QUEST",
      completeTask: "Complete any task",
      details: {
        title: "TECHNICAL SPEC",
        body: "Define architecture and technology decisions.",
        progress: "PROGRESS",
        tabs: { tasks: "TASKS", assist: "AI ASSIST", rewards: "REWARDS", details: "DETAILS" },
        assistTitle: "AI ASSIST",
        suggestedPrompts: "(SUGGESTED PROMPTS)",
        suggestedSkills: "SUGGESTED SKILLS",
        suggestedAgents: "SUGGESTED AGENTS",
        use: "USE",
        morePrompts: "MORE PROMPTS",
        dependencies: "DEPENDENCIES",
        continueQuest: "CONTINUE QUEST",
        detailsCopy:
          "This stage turns product intent into an executable technical plan. Every approved artifact is saved inside the project workspace so the final delivery leaves as one complete handoff folder.",
      },
    },
    workspace: {
      eyebrow: "STAGE WORKSPACE",
      title: "TECHNICAL SPEC",
      body:
        "This stage turns product intent into an executable technical plan. Clarify architecture, contracts, scale, observability and rollout before implementation begins.",
      dependencies: "Dependencies",
      prompts: "Suggested prompts",
      skills: "Suggested skills",
      agents: "Suggested agents",
      artifactEyebrow: "ARTIFACT PREVIEW",
      artifactTitle: "Technical Spec Draft",
      artifactNote: "This document is part of the project workspace generated by the platform.",
      backToDashboard: "Back to dashboard",
      summary: "Summary",
      summaryBody:
        "Build a web application that orchestrates onboarding, readiness trail, artifacts, gates and AI-assisted guidance without locking the product into a single provider.",
      architecture: "Architecture",
      architectureBody:
        "Frontend web app, backend API, AI orchestration service, relational database, authentication layer and a rules engine for gate evaluation.",
      observability: "Observability",
      observabilityBody:
        "Structured logs, stage progression metrics, artifact generation latency and gate block rate must be visible from the first release.",
      checklist: "Checklist",
      gateStatus: "Gate status",
      gateBody:
        "Technical Spec is available because Briefing, PRD and Product Spec are complete. The next hard gate requires Security and LGPD before launch readiness can unlock.",
      deliveryTitle: "Final delivery package",
      deliveryBody:
        "The platform owns the folder structure during the flow. At the end, the user receives one project package with briefing, PRD, specs, security, LGPD, decision log and supporting artifacts.",
      exportPackage: "Download project package",
      exportPackageHint: "Exports the current project state as a local JSON package you can reuse in the next build step.",
    },
    academy: {
      ctaLabel: "OPTIONAL TRAINING",
      ctaTitle: "Learn the minimum to follow the framework consciously.",
      ctaBody:
        "You can use the platform now. This fast path exists to help you justify each decision with more clarity.",
      ctaStart: "Start training",
      ctaLater: "Do this later",
      ctaResume: "Resume training",
      ctaDocs: "Open full docs",
      ctaComplete: "Training complete",
      ctaRecycle: "Recycle training",
      reminderNotStarted: "You can keep building. When you're ready, this training helps you explain each project decision better.",
      reminderInProgress: "You already started. Finish the remaining modules to unlock your certificate.",
      pageEyebrow: "BUILDER READINESS ACADEMY",
      pageTitle: "Learn only what you need.",
      pageBody:
        "This path is short, optional and practical. The goal is not theory. The goal is to help you make decisions with criteria and explain why each document exists.",
      principleTitle: "What this training does",
      quickFacts: ["15-20 min", "Optional", "Certificate"],
      principlePoints: [
        "teaches the minimum needed to follow the framework consciously",
        "shows the role of each document inside a real delivery flow",
        "helps you justify key project decisions with clarity",
      ],
      quizTag: "LEVEL QUIZ",
      quizTitle: "First, let's identify your starting point.",
      quizIntro: "Answer three quick questions. We use them to route you to the right learning path, not to block you.",
      quizQuestions: [
        "How do you usually start a software project?",
        "How comfortable are you with documents like briefing, PRD and technical spec?",
        "How often can you explain the reason behind your architecture and compliance decisions?",
      ],
      quizResults: {
        explorer: {
          title: "Explorer Track",
          body: "Best for beginners who need a clear explanation of how each document supports the build.",
        },
        operator: {
          title: "Operator Track",
          body: "Best for builders with some practical experience who need better workflow discipline.",
        },
        architect: {
          title: "Architect Track",
          body: "Best for experienced developers who need to adapt their mental model to AI-native execution.",
        },
      },
      modulesTitle: "Learning path",
      modulesBody: "Each module is short. Pass the checkpoint and move forward.",
      outcomeTitle: "Outcome",
      outcomeBody: "By the end, you should be able to explain what each document does and defend your main project decisions.",
      assessmentLabel: "CHECKPOINT",
      moduleSections: {
        concept: "Key concept",
        decision: "Decision lens",
        test: "Quick test. Answer the quiz and test your learning to advance in the path.",
        explanation: "Why this matters",
      },
      pass: "Correct answer",
      fail: "Wrong answer",
      retryTest: "Retake test",
      next: "Next step",
      finish: "Finish training",
      sendCertificate: "Download certificate",
      certificateTitle: "Certificate ready",
      certificateBody: "Download your completion certificate using the project e-mail below.",
      emailLabel: "Certificate e-mail",
      certificateSent: "Certificate downloaded",
      certificateHint: "A local SVG certificate is generated instantly, without requiring a backend mail flow.",
      certificateInvalidEmail: "Enter a valid e-mail before downloading the certificate.",
      fullDocsTitle: "Full documentation",
      fullDocsBody:
        "Deep documentation remains optional. Use it whenever you want to go deeper into the framework, terminology and artifact structure.",
      glossaryTitle: "Glossary",
      glossary: [
        ["Briefing", "Problem framing, goals, context and constraints."],
        ["PRD", "Product requirements, scope and success criteria."],
        ["Technical Spec", "Architecture, interfaces, operational decisions and rollout."],
        ["LGPD", "Privacy, lawful basis, data handling and user rights."],
      ],
      status: {
        notStarted: "NOT STARTED",
        inProgress: "IN PROGRESS",
        completed: "COMPLETED",
      },
    },
    about: {
      navTag: "CREATOR PROFILE",
      eyebrow: "ABOUT THE CREATOR",
      title: "Brand strategy, creative thinking and technology in the same build.",
      subtitle:
        "A profile page designed as a living character card inside the platform, mixing editorial biography, retro-game energy and a direct support CTA.",
      role: "Brand Designer and Creative Strategist",
      supportLabel: "SUPPORT THE WORK",
      supportTitle: "If this platform helps your journey, you can fuel the next builds.",
      supportBody:
        "Support keeps the experiments moving: new playbooks, sharper systems and more AI-native tools for creative and strategic work.",
      cta: "Buy Me a Coffee",
      sideQuest: "CURRENT SIDE QUEST",
      sideQuestBody: "Connecting creativity, strategy, AI and automation into systems that generate clarity and real business value.",
      stats: [
        ["Focus", "Branding, positioning and systems"],
        ["Toolkit", "Design, AI, automation and innovation"],
        ["Goal", "Help people and brands grow with clarity"],
      ],
      avatarAlt: "Illustration of Elvis Aron",
      bio: [
        "Elvis Aron is a Brand Designer and creative strategist, specialized in building brand identities that connect design, positioning and value generation for growing companies. His work goes beyond aesthetics, combining branding, business and communication to develop brands that are more relevant, consistent and competitive.",
        "Passionate about design, Elvis is also an enthusiast of innovation, technology and creative thinking. He believes creativity, when combined with strategy and new technologies, can transform businesses, drive results and create solutions with real impact.",
        "With a restless mindset and a strong orientation toward continuous evolution, he dedicates himself to the study and application of artificial intelligence, automation, creative project management and innovation methodologies, always searching for new ways to expand the creative and strategic potential of people, brands and organizations.",
        "His purpose is to help companies and professionals find clarity, differentiation and growth through the combination of creativity, strategy and technology.",
      ],
      frames: ["Observe", "Reflect", "Discover", "Approve"],
      supportHint: "Add your public support page here later if you want this profile to accept direct contributions.",
      tagline: "AI-native creative systems",
      loadout: "LOADOUT",
    },
    tasks: {
      architecture: "Define system architecture",
      stack: "Choose tech stack",
      dataModel: "Design data model",
      contracts: "Define API contracts",
      infra: "Plan infrastructure",
    },
    choices: {
      yes: "Yes",
      no: "No",
      unsure: "Not sure yet",
      plannedLater: "Planned later",
      projectTypes: {
        saas: "SaaS / dashboard",
        internal: "Internal tool",
        marketplace: "Marketplace",
        agent: "AI agent / automation",
        api: "API / backend service",
        other: "Other",
      },
      surfaces: {
        web: "Web app",
        service: "API / service",
        automation: "Automation",
        multi: "Multi-surface",
      },
      stacks: {
        next: "Next.js / React",
        node: "Node.js backend",
        python: "Python backend",
        mixed: "Mixed stack",
        undecided: "Not decided yet",
      },
      aiUsage: {
        feature: "Product feature",
        build: "Build process only",
        both: "Both",
      },
      uiFoundation: {
        custom: "Custom design system",
        library: "Component library",
        hybrid: "Hybrid / design materials",
        undecided: "Not decided yet",
      },
    },
  },
  pt: {
    langShort: "PT",
    brand: "AI BUILDERS",
    header: {
      project: "PROJETO",
      dayStreak: "DIAS",
      builder: "BUILDER",
      academy: "TREINAMENTO",
    },
    footer: {
      tagline: "Prontidão de projeto, treinamento e perfil do criador no mesmo workspace.",
      home: "INÍCIO",
      project: "PROJETO",
      training: "TREINAMENTO",
      creator: "CRIADOR",
      support: "APOIAR",
    },
    auth: {
      title: "Proteja seu workspace antes de iniciar a build.",
      body:
        "Crie sua conta ou faça login para salvar onboarding, estado do projeto, tarefas e progresso do treinamento no backend da Cloudflare.",
      register: "Criar conta",
      login: "Entrar",
      name: "Seu nome",
      email: "E-mail",
      password: "Senha",
      submitRegister: "Criar workspace",
      submitLogin: "Abrir workspace",
      loading: "Conectando workspace...",
      logout: "SAIR",
      switchToRegister: "Precisa de uma conta nova?",
      switchToLogin: "Já tem conta?",
      errorFallback: "Não foi possível concluir a autenticação agora.",
    },
    nav: {
      quest: "MAPA DE MISSÕES",
      about: "SOBRE MIM",
      documents: "DOCUMENTOS",
      templates: "TEMPLATES",
      assist: "AI ASSIST",
      rewards: "RECOMPENSAS",
      activity: "ATIVIDADE",
      settings: "CONFIGURAÇÕES",
    },
    trail: {
      stages: {
        briefing: { title: "BRIEFING", subtitle: "Defina o problema e os objetivos." },
        prd: { title: "PRD", subtitle: "Alinhe o que será construído." },
        productSpec: { title: "PRODUCT SPEC", subtitle: "Detalhe features e fluxos de usuário." },
        technicalSpec: { title: "TECHNICAL SPEC", subtitle: "Defina arquitetura e tecnologia." },
        security: { title: "SEGURANÇA", subtitle: "Resolva requisitos de segurança." },
        lgpd: { title: "LGPD", subtitle: "Resolva privacidade e compliance." },
        launchReadiness: { title: "LAUNCH READINESS", subtitle: "Cheque a prontidão final da release." },
      },
      unlock: "COMPLETE TODOS OS MARCOS PARA DESBLOQUEAR",
      badge: "BADGE BUILDER LENDÁRIO",
    },
    landing: {
      eyebrow: "PRONTIDÃO DE PROJETO PARA AI BUILDERS",
      title: "Prepare antes de construir.",
      subtitle:
        "Organize briefing, PRD, specs, segurança e LGPD antes da implementação. Aprenda só o mínimo necessário para seguir o framework com consciência.",
      start: "Iniciar primeiro projeto",
      seeTerminal: "Ver Builder Terminal",
      optionalTag: "TREINAMENTO GRATUITO",
      optionalTitle: "EVOLUA 10X MAIS RÁPIDO NA CONSTRUÇÃO DE PROJETOS.",
      optionalBody:
        "Uma trilha de aprendizado criada para te ajudar a diminuir a sua curva de adaptação às boas práticas de IA Build e a explicar cada decisão do projeto com mais segurança.",
      previewTitle: "MAPA DE MISSÕES",
      previewRows: {
        briefing: "BRIEFING CONCLUÍDO",
        prd: "PRD CONCLUÍDO",
        technical: "TECHNICAL SPEC EM PROGRESSO",
        security: "SEGURANÇA BLOQUEADA",
      },
      panels: {
        earlyTitle: "A maioria dos projetos com IA começa cedo demais.",
        earlyBody:
          "Times pulam da ideia para a implementação com contexto incompleto, specs frágeis e decisões soltas. Isso gera retrabalho, arquitetura inconsistente e risco evitável.",
        guidedTitle: "Um sistema guiado para prontidão de projeto.",
        guidedBody:
          "AI Builders Guide transforma preparação em fluxo estruturado. Você define o projeto, classifica risco, monta os documentos certos e sai com um pacote de entrega muito melhor.",
        steps: [
          ["1. Faça o onboarding do projeto", "Capture tipo, stack, risco, sensibilidade de dados e critérios de sucesso."],
          ["2. Siga a trilha", "Passe por briefing, PRD, specs, segurança, LGPD e launch readiness na ordem certa."],
          ["3. Use IA com disciplina", "Aplique prompts, skills e agentes focados só onde agregam valor real."],
          ["4. Mantenha um pacote final", "A plataforma cria o workspace, salva cada artefato e prepara a pasta de entrega."],
        ],
      },
      ...landingDeepContent.pt,
    },
    onboarding: {
      eyebrow: "ONBOARDING INICIAL",
      title: "Vamos preparar o terreno.",
      body:
        "Poucos passos agora criam uma base mais forte antes da implementação. A plataforma cria a pasta do projeto e salva todos os documentos nela.",
      steps: ["Boas-vindas", "Tipo de Projeto", "Risco e Dados", "Stack e IA", "Fundação de UI", "Definição de Sucesso", "Revisão"],
      stepLabel: "ETAPA",
      projectName: "Nome do projeto",
      tip:
        "Esta experiência segue a direção visual aprovada do Builder Terminal. Assim que o projeto for criado, a plataforma organiza o workspace e a trilha de prontidão.",
      projectType: "O que você está construindo?",
      riskQuestions: [
        "Este projeto trata dados pessoais?",
        "Ele envolve dados pessoais sensíveis?",
        "Os usuários vão se autenticar no produto?",
        "O projeto inclui pagamentos?",
        "Haverá área administrativa?",
      ],
      stackQuestions: [
        "Que superfície de produto você vai priorizar primeiro?",
        "Qual stack você espera usar primeiro?",
        "A IA fará parte do produto ou apenas do processo de build?",
      ],
      uiTitle: "Qual é sua estratégia de fundação de UI?",
      uiReason: "Por que essa é a escolha certa para este projeto agora?",
      successQuestions: [
        "Que problema este projeto precisa resolver?",
        "O que precisa estar definido antes da implementação?",
        "O que faria o primeiro milestone ser bem-sucedido?",
      ],
      reviewLabels: {
        project: "Projeto",
        type: "Tipo",
        personalData: "Dados pessoais",
        payments: "Pagamentos",
        stack: "Stack",
        aiUsage: "Uso de IA",
        uiFoundation: "Fundação de UI",
      },
      reviewNote:
        "A plataforma cria o workspace para você, inicializa a trilha de prontidão e mantém todos os artefatos na mesma pasta desde o primeiro dia.",
      back: "Voltar",
      continue: "Continuar",
      create: "Criar projeto",
    },
    dashboard: {
      projectStatus: "STATUS DO PROJETO",
      complete: "CONCLUÍDO",
      keepGoing: "Siga firme, Builder.",
      milestones: "MARCOS",
      inventory: "SEU INVENTÁRIO",
      dailyQuest: "MISSÃO DIÁRIA",
      completeTask: "Complete qualquer tarefa",
      details: {
        title: "TECHNICAL SPEC",
        body: "Defina arquitetura e decisões de tecnologia.",
        progress: "PROGRESSO",
        tabs: { tasks: "TAREFAS", assist: "AI ASSIST", rewards: "RECOMPENSAS", details: "DETALHES" },
        assistTitle: "AI ASSIST",
        suggestedPrompts: "(SUGGESTED PROMPTS)",
        suggestedSkills: "SUGGESTED SKILLS",
        suggestedAgents: "SUGGESTED AGENTS",
        use: "USAR",
        morePrompts: "MORE PROMPTS",
        dependencies: "DEPENDÊNCIAS",
        continueQuest: "CONTINUAR MISSÃO",
        detailsCopy:
          "Esta etapa transforma a intenção do produto em um plano técnico executável. Todo artefato aprovado é salvo no workspace para que a entrega final saia como uma pasta única.",
      },
    },
    workspace: {
      eyebrow: "WORKSPACE DA ETAPA",
      title: "TECHNICAL SPEC",
      body:
        "Esta etapa transforma a intenção do produto em um plano técnico executável. Esclareça arquitetura, contratos, escala, observabilidade e rollout antes da implementação.",
      dependencies: "Dependências",
      prompts: "Suggested prompts",
      skills: "Suggested skills",
      agents: "Suggested agents",
      artifactEyebrow: "PREVIEW DO ARTEFATO",
      artifactTitle: "Rascunho de Technical Spec",
      artifactNote: "Este documento faz parte do workspace do projeto gerado pela plataforma.",
      backToDashboard: "Voltar ao dashboard",
      summary: "Resumo",
      summaryBody:
        "Construir uma aplicação web que orquestre onboarding, trilha de prontidão, artefatos, gates e assistência por IA sem amarrar o produto a um único provider.",
      architecture: "Arquitetura",
      architectureBody:
        "Aplicação web frontend, backend API, serviço de orquestração de IA, banco relacional, camada de autenticação e uma engine de regras para avaliação de gates.",
      observability: "Observabilidade",
      observabilityBody:
        "Logs estruturados, métricas de progressão por etapa, latência de geração de artefatos e taxa de bloqueio por gates devem estar visíveis desde a primeira release.",
      checklist: "Checklist",
      gateStatus: "Status do gate",
      gateBody:
        "Technical Spec está disponível porque Briefing, PRD e Product Spec já estão completos. O próximo gate rígido exige Segurança e LGPD antes de liberar launch readiness.",
      deliveryTitle: "Pacote final de entrega",
      deliveryBody:
        "A plataforma é responsável pela estrutura de pastas durante o fluxo. No fim, o usuário recebe um pacote com briefing, PRD, specs, segurança, LGPD, decision log e artefatos de apoio.",
      exportPackage: "Baixar pacote do projeto",
      exportPackageHint: "Exporta o estado atual do projeto como um pacote JSON local para reaproveitar na próxima etapa da build.",
    },
    academy: {
      ctaLabel: "TREINAMENTO GRATUITO",
      ctaTitle: "EVOLUA 10X MAIS RÁPIDO NA CONSTRUÇÃO DE PROJETOS.",
      ctaBody:
        "Uma trilha de aprendizado criada para te ajudar a diminuir a sua curva de adaptação às boas práticas de IA Build e a explicar cada decisão do projeto com mais segurança.",
      ctaStart: "Iniciar treino",
      ctaLater: "Fazer depois",
      ctaResume: "Retomar treinamento",
      ctaDocs: "Abrir documentação completa",
      ctaComplete: "Treinamento concluído",
      ctaRecycle: "Reciclar treinamento",
      reminderNotStarted: "Você pode seguir usando a plataforma. Quando quiser, esta trilha te ajuda a explicar melhor cada decisão do projeto.",
      reminderInProgress: "Você já começou. Conclua os módulos restantes para liberar seu certificado.",
      pageEyebrow: "BUILDER READINESS ACADEMY",
      pageTitle: "Aprenda só o necessário.",
      pageBody:
        "Esta trilha é curta, opcional e prática. O objetivo não é teoria. O objetivo é te ajudar a decidir com critério e explicar por que cada documento existe.",
      principleTitle: "O que este treinamento entrega",
      quickFacts: ["15-20 min", "Opcional", "Com certificado"],
      principlePoints: [
        "ensina o mínimo necessário para seguir o framework com consciência",
        "mostra o papel de cada documento dentro do fluxo real de entrega",
        "te ajuda a justificar as principais decisões do projeto com clareza",
      ],
      quizTag: "QUIZ DE NÍVEL",
      quizTitle: "Primeiro, vamos identificar seu ponto de partida.",
      quizIntro: "Responda três perguntas rápidas. Isso serve para te direcionar, não para te bloquear.",
      quizQuestions: [
        "Como você costuma iniciar um projeto de software?",
        "Qual é seu conforto com documentos como briefing, PRD e technical spec?",
        "Com que frequência você consegue explicar o motivo das suas decisões de arquitetura e compliance?",
      ],
      quizResults: {
        explorer: {
          title: "Trilha Explorer",
          body: "Ideal para iniciantes que precisam entender como cada documento apoia a construção.",
        },
        operator: {
          title: "Trilha Operator",
          body: "Ideal para quem já construiu algo, mas precisa de mais disciplina no workflow.",
        },
        architect: {
          title: "Trilha Architect",
          body: "Ideal para devs experientes que precisam adaptar sua mentalidade para execução com IA.",
        },
      },
      modulesTitle: "Trilha de aprendizado",
      modulesBody: "Cada módulo é curto. Passe no checkpoint e siga adiante.",
      outcomeTitle: "Resultado",
      outcomeBody: "No final, você deve conseguir explicar o papel de cada documento e defender suas principais decisões.",
      assessmentLabel: "CHECKPOINT",
      moduleSections: {
        concept: "Conceito-chave",
        decision: "Lente de decisão",
        test: "Teste rápido. Responda o quiz e teste seu aprendizado para avançar na trilha.",
        explanation: "Por que isso importa",
      },
      pass: "Alternativa correta",
      fail: "Resposta errada",
      retryTest: "Refazer teste",
      next: "Próxima etapa",
      finish: "Finalizar treinamento",
      sendCertificate: "Baixar certificado",
      certificateTitle: "Certificado pronto",
      certificateBody: "Baixe seu certificado de conclusão usando o e-mail do projeto abaixo.",
      emailLabel: "E-mail do certificado",
      certificateSent: "Certificado baixado",
      certificateHint: "Um certificado local em SVG é gerado na hora, sem depender de fluxo de e-mail no backend.",
      certificateInvalidEmail: "Informe um e-mail válido antes de baixar o certificado.",
      fullDocsTitle: "Documentação completa",
      fullDocsBody:
        "A documentação aprofundada continua opcional. Use quando quiser aprofundar framework, glossário e estrutura dos artefatos.",
      glossaryTitle: "Glossário",
      glossary: [
        ["Briefing", "Enquadramento do problema, objetivos, contexto e restrições."],
        ["PRD", "Requisitos de produto, escopo e critérios de sucesso."],
        ["Technical Spec", "Arquitetura, interfaces, decisões operacionais e rollout."],
        ["LGPD", "Privacidade, base legal, tratamento de dados e direitos do usuário."],
      ],
      status: {
        notStarted: "NÃO INICIADO",
        inProgress: "EM PROGRESSO",
        completed: "CONCLUÍDO",
      },
    },
    about: {
      navTag: "PERFIL DO CRIADOR",
      eyebrow: "SOBRE O CRIADOR",
      title: "Estratégia de marca, pensamento criativo e tecnologia na mesma construção.",
      subtitle:
        "Uma página de perfil pensada como um card vivo dentro da plataforma, misturando biografia editorial, energia retrô e um CTA direto de apoio.",
      role: "Designer de Marcas e Estrategista Criativo",
      supportLabel: "APOIE O TRABALHO",
      supportTitle: "Se esta plataforma ajuda sua jornada, você pode abastecer as próximas construções.",
      supportBody:
        "O apoio mantém os experimentos em movimento: novos playbooks, sistemas mais afiados e mais ferramentas AI-native para trabalho criativo e estratégico.",
      cta: "Buy Me a Coffee",
      sideQuest: "MISSÃO ATUAL",
      sideQuestBody: "Conectar criatividade, estratégia, IA e automação em sistemas que geram clareza e valor real de negócio.",
      stats: [
        ["Foco", "Branding, posicionamento e sistemas"],
        ["Toolkit", "Design, IA, automação e inovação"],
        ["Objetivo", "Ajudar pessoas e marcas a crescer com clareza"],
      ],
      avatarAlt: "Ilustração de Elvis Aron",
      bio: [
        "Elvis Aron é Designer de Marcas e estrategista criativo, especializado na construção de identidades de marca que unem design, posicionamento e geração de valor para empresas em crescimento. Sua atuação vai além da estética, combinando branding, negócios e comunicação para desenvolver marcas mais relevantes, consistentes e competitivas.",
        "Apaixonado por design, Elvis também é um entusiasta da inovação, da tecnologia e do pensamento criativo. Acredita que a criatividade, quando aliada à estratégia e às novas tecnologias, tem o poder de transformar negócios, impulsionar resultados e criar soluções que geram impacto real.",
        "Com uma mentalidade inquieta e orientada à evolução contínua, dedica-se ao estudo e aplicação de inteligência artificial, automação, gestão de projetos criativos e metodologias de inovação, buscando constantemente novas formas de ampliar o potencial criativo e estratégico de pessoas, marcas e organizações.",
        "Seu propósito é ajudar empresas e profissionais a encontrarem clareza, diferenciação e crescimento por meio da combinação entre criatividade, estratégia e tecnologia.",
      ],
      frames: ["Observa", "Reflete", "Descobre", "Aprova"],
      supportHint: "Adicione aqui sua página pública de apoio mais tarde, se quiser receber contribuições diretas neste perfil.",
      tagline: "Sistemas criativos AI-native",
      loadout: "LOADOUT",
    },
    tasks: {
      architecture: "Definir arquitetura do sistema",
      stack: "Escolher stack técnica",
      dataModel: "Desenhar modelo de dados",
      contracts: "Definir contratos de API",
      infra: "Planejar infraestrutura",
    },
    choices: {
      yes: "Sim",
      no: "Não",
      unsure: "Ainda não sei",
      plannedLater: "Planejado para depois",
      projectTypes: {
        saas: "SaaS / dashboard",
        internal: "Ferramenta interna",
        marketplace: "Marketplace",
        agent: "Agente de IA / automação",
        api: "API / serviço backend",
        other: "Outro",
      },
      surfaces: {
        web: "Aplicação web",
        service: "API / serviço",
        automation: "Automação",
        multi: "Múltiplas superfícies",
      },
      stacks: {
        next: "Next.js / React",
        node: "Backend Node.js",
        python: "Backend Python",
        mixed: "Stack mista",
        undecided: "Ainda não definido",
      },
      aiUsage: {
        feature: "Feature do produto",
        build: "Só no processo de build",
        both: "Nos dois",
      },
      uiFoundation: {
        custom: "Design system próprio",
        library: "Biblioteca de componentes",
        hybrid: "Híbrido / design materials",
        undecided: "Ainda não decidido",
      },
    },
  },
  es: {
    langShort: "ES",
    brand: "AI BUILDERS",
    header: {
      project: "PROYECTO",
      dayStreak: "RACHA",
      builder: "BUILDER",
      academy: "ENTRENAMIENTO",
    },
    footer: {
      tagline: "Preparacion de proyecto, entrenamiento y perfil del creador en un mismo workspace.",
      home: "INICIO",
      project: "PROYECTO",
      training: "ENTRENAMIENTO",
      creator: "CREADOR",
      support: "APOYAR",
    },
    auth: {
      title: "Protege tu workspace antes de empezar la build.",
      body:
        "Crea tu cuenta o inicia sesion para guardar onboarding, estado del proyecto, tareas y progreso del entrenamiento en el backend de Cloudflare.",
      register: "Crear cuenta",
      login: "Entrar",
      name: "Tu nombre",
      email: "E-mail",
      password: "Contrasena",
      submitRegister: "Crear workspace",
      submitLogin: "Abrir workspace",
      loading: "Conectando workspace...",
      logout: "SALIR",
      switchToRegister: "Necesitas una cuenta nueva?",
      switchToLogin: "Ya tienes cuenta?",
      errorFallback: "No fue posible completar la autenticacion ahora.",
    },
    nav: {
      quest: "MAPA DE MISIONES",
      about: "SOBRE MI",
      documents: "DOCUMENTOS",
      templates: "TEMPLATES",
      assist: "AI ASSIST",
      rewards: "RECOMPENSAS",
      activity: "ACTIVIDAD",
      settings: "CONFIGURACION",
    },
    trail: {
      stages: {
        briefing: { title: "BRIEFING", subtitle: "Define el problema y los objetivos." },
        prd: { title: "PRD", subtitle: "Alinea lo que se va a construir." },
        productSpec: { title: "PRODUCT SPEC", subtitle: "Detalla features y flujos de usuario." },
        technicalSpec: { title: "TECHNICAL SPEC", subtitle: "Define arquitectura y tecnologia." },
        security: { title: "SEGURIDAD", subtitle: "Resuelve requisitos de seguridad." },
        lgpd: { title: "LGPD", subtitle: "Resuelve privacidad y compliance." },
        launchReadiness: { title: "LAUNCH READINESS", subtitle: "Verifica la preparacion final del release." },
      },
      unlock: "COMPLETA TODOS LOS HITOS PARA DESBLOQUEAR",
      badge: "BADGE BUILDER LEGENDARIO",
    },
    landing: {
      eyebrow: "PREPARACION DE PROYECTO PARA AI BUILDERS",
      title: "Prepara antes de construir.",
      subtitle:
        "Organiza briefing, PRD, specs, seguridad y LGPD antes de la implementacion. Aprende solo lo minimo necesario para seguir el framework con criterio.",
      start: "Iniciar primer proyecto",
      seeTerminal: "Ver Builder Terminal",
      optionalTag: "ENTRENAMIENTO OPCIONAL",
      optionalTitle: "Rapido, practico y no obligatorio.",
      optionalBody:
        "Puedes usar la plataforma ahora mismo. La ruta de aprendizaje existe para ayudarte a explicar cada decision del proyecto con mas claridad.",
      previewTitle: "MAPA DE MISIONES",
      previewRows: {
        briefing: "BRIEFING COMPLETO",
        prd: "PRD COMPLETO",
        technical: "TECHNICAL SPEC EN PROGRESO",
        security: "SEGURIDAD BLOQUEADA",
      },
      panels: {
        earlyTitle: "La mayoria de los proyectos con IA empiezan demasiado pronto.",
        earlyBody:
          "Los equipos saltan de la idea a la implementacion con contexto incompleto, specs debiles y decisiones sin registrar. Eso crea retrabajo y riesgo evitable.",
        guidedTitle: "Un sistema guiado para preparar el proyecto.",
        guidedBody:
          "AI Builders Guide convierte la preparacion en un flujo estructurado. Defines el proyecto, clasificas riesgo y sales con un paquete mucho mejor para implementar.",
        steps: [
          ["1. Haz el onboarding del proyecto", "Captura tipo, stack, riesgo, sensibilidad de datos y criterios de exito."],
          ["2. Sigue la ruta", "Avanza por briefing, PRD, specs, seguridad, LGPD y launch readiness en orden."],
          ["3. Usa IA con disciplina", "Aplica prompts, skills y agentes solo donde aportan valor real."],
          ["4. Conserva un paquete final", "La plataforma crea el workspace, guarda los artefactos y prepara la carpeta de entrega."],
        ],
      },
      ...landingDeepContent.es,
    },
    onboarding: {
      eyebrow: "ONBOARDING INICIAL",
      title: "Vamos a preparar el terreno.",
      body:
        "Pocos pasos ahora crean una base mas fuerte antes de la implementacion. La plataforma crea la carpeta del proyecto y guarda todos los documentos alli.",
      steps: ["Bienvenida", "Tipo de Proyecto", "Riesgo y Datos", "Stack e IA", "Base de UI", "Definicion de Exito", "Revision"],
      stepLabel: "PASO",
      projectName: "Nombre del proyecto",
      tip:
        "Esta experiencia sigue la direccion visual aprobada del Builder Terminal. En cuanto crees el proyecto, la plataforma organiza el workspace y la ruta de readiness.",
      projectType: "Que estas construyendo?",
      riskQuestions: [
        "Este proyecto maneja datos personales?",
        "Incluye datos personales sensibles?",
        "Los usuarios se autenticaran en el producto?",
        "El proyecto incluye pagos?",
        "Habra area administrativa?",
      ],
      stackQuestions: [
        "Que superficie de producto vas a priorizar primero?",
        "Que stack esperas usar primero?",
        "La IA sera parte del producto o solo del proceso de build?",
      ],
      uiTitle: "Cual es tu estrategia de base de UI?",
      uiReason: "Por que esta es la decision correcta para este proyecto ahora?",
      successQuestions: [
        "Que problema debe resolver este proyecto?",
        "Que debe quedar definido antes de implementar?",
        "Que haria exitoso el primer milestone?",
      ],
      reviewLabels: {
        project: "Proyecto",
        type: "Tipo",
        personalData: "Datos personales",
        payments: "Pagos",
        stack: "Stack",
        aiUsage: "Uso de IA",
        uiFoundation: "Base de UI",
      },
      reviewNote:
        "La plataforma crea el workspace para ti, inicializa la ruta de readiness y mantiene todos los artefactos en la misma carpeta desde el primer dia.",
      back: "Volver",
      continue: "Continuar",
      create: "Crear proyecto",
    },
    dashboard: {
      projectStatus: "ESTADO DEL PROYECTO",
      complete: "COMPLETO",
      keepGoing: "Sigue adelante, Builder.",
      milestones: "MARCOS",
      inventory: "TU INVENTARIO",
      dailyQuest: "MISION DIARIA",
      completeTask: "Completa cualquier tarea",
      details: {
        title: "TECHNICAL SPEC",
        body: "Define arquitectura y decisiones de tecnologia.",
        progress: "PROGRESO",
        tabs: { tasks: "TAREAS", assist: "AI ASSIST", rewards: "RECOMPENSAS", details: "DETALLES" },
        assistTitle: "AI ASSIST",
        suggestedPrompts: "(SUGGESTED PROMPTS)",
        suggestedSkills: "SUGGESTED SKILLS",
        suggestedAgents: "SUGGESTED AGENTS",
        use: "USAR",
        morePrompts: "MORE PROMPTS",
        dependencies: "DEPENDENCIAS",
        continueQuest: "CONTINUAR MISION",
        detailsCopy:
          "Esta etapa convierte la intencion del producto en un plan tecnico ejecutable. Cada artefacto aprobado se guarda en el workspace para que la entrega final salga como una sola carpeta.",
      },
    },
    workspace: {
      eyebrow: "WORKSPACE DE LA ETAPA",
      title: "TECHNICAL SPEC",
      body:
        "Esta etapa convierte la intencion del producto en un plan tecnico ejecutable. Aclara arquitectura, contratos, escala, observabilidad y rollout antes de implementar.",
      dependencies: "Dependencias",
      prompts: "Suggested prompts",
      skills: "Suggested skills",
      agents: "Suggested agents",
      artifactEyebrow: "VISTA DEL ARTEFACTO",
      artifactTitle: "Borrador de Technical Spec",
      artifactNote: "Este documento forma parte del workspace generado por la plataforma.",
      backToDashboard: "Volver al dashboard",
      summary: "Resumen",
      summaryBody:
        "Construir una aplicacion web que orqueste onboarding, ruta de readiness, artefactos, gates y asistencia con IA sin quedar atada a un solo proveedor.",
      architecture: "Arquitectura",
      architectureBody:
        "Aplicacion web frontend, backend API, servicio de orquestacion de IA, base relacional, capa de autenticacion y motor de reglas para evaluacion de gates.",
      observability: "Observabilidad",
      observabilityBody:
        "Logs estructurados, metricas de progresion por etapa, latencia de generacion y tasa de bloqueo por gates deben ser visibles desde la primera release.",
      checklist: "Checklist",
      gateStatus: "Estado del gate",
      gateBody:
        "Technical Spec esta disponible porque Briefing, PRD y Product Spec ya estan completos. El siguiente gate duro exige Seguridad y LGPD antes de liberar launch readiness.",
      deliveryTitle: "Paquete final de entrega",
      deliveryBody:
        "La plataforma controla la estructura de carpetas durante el flujo. Al final, el usuario recibe un paquete con briefing, PRD, specs, seguridad, LGPD, decision log y artefactos de apoyo.",
      exportPackage: "Descargar paquete del proyecto",
      exportPackageHint: "Exporta el estado actual del proyecto como un paquete JSON local para reutilizarlo en el siguiente paso de build.",
    },
    academy: {
      ctaLabel: "ENTRENAMIENTO OPCIONAL",
      ctaTitle: "Aprende lo minimo para seguir el framework con criterio.",
      ctaBody:
        "Puedes usar la plataforma ahora. Esta ruta rapida existe para ayudarte a justificar cada decision con mas claridad.",
      ctaStart: "Iniciar entrenamiento",
      ctaLater: "Hacer despues",
      ctaResume: "Retomar entrenamiento",
      ctaDocs: "Abrir documentacion completa",
      ctaComplete: "Entrenamiento completo",
      ctaRecycle: "Reciclar entrenamiento",
      reminderNotStarted: "Puedes seguir usando la plataforma. Cuando quieras, esta ruta te ayuda a explicar mejor cada decision del proyecto.",
      reminderInProgress: "Ya comenzaste. Termina los modulos que faltan para desbloquear tu certificado.",
      pageEyebrow: "BUILDER READINESS ACADEMY",
      pageTitle: "Aprende solo lo necesario.",
      pageBody:
        "Esta ruta es corta, opcional y practica. El objetivo no es teoria. El objetivo es ayudarte a decidir con criterio y explicar por que existe cada documento.",
      principleTitle: "Que hace este entrenamiento",
      quickFacts: ["15-20 min", "Opcional", "Con certificado"],
      principlePoints: [
        "ensena lo minimo necesario para seguir el framework con criterio",
        "muestra el papel de cada documento dentro del flujo real de entrega",
        "te ayuda a justificar las decisiones principales del proyecto con claridad",
      ],
      quizTag: "QUIZ DE NIVEL",
      quizTitle: "Primero, identifiquemos tu punto de partida.",
      quizIntro: "Responde tres preguntas rapidas. Esto sirve para orientarte, no para bloquearte.",
      quizQuestions: [
        "Como sueles iniciar un proyecto de software?",
        "Que tan comodo te sientes con documentos como briefing, PRD y technical spec?",
        "Con que frecuencia puedes explicar el motivo de tus decisiones de arquitectura y compliance?",
      ],
      quizResults: {
        explorer: {
          title: "Ruta Explorer",
          body: "Ideal para principiantes que necesitan entender como cada documento apoya la construccion.",
        },
        operator: {
          title: "Ruta Operator",
          body: "Ideal para quienes ya hicieron algo, pero necesitan mas disciplina de workflow.",
        },
        architect: {
          title: "Ruta Architect",
          body: "Ideal para devs experimentados que necesitan adaptar su mentalidad a la ejecucion con IA.",
        },
      },
      modulesTitle: "Ruta de aprendizaje",
      modulesBody: "Cada modulo es corto. Supera el checkpoint y sigue adelante.",
      outcomeTitle: "Resultado",
      outcomeBody: "Al final, deberias poder explicar el papel de cada documento y defender tus decisiones principales.",
      assessmentLabel: "CHECKPOINT",
      moduleSections: {
        concept: "Concepto clave",
        decision: "Lente de decision",
        test: "Prueba rapida. Responde el quiz y prueba tu aprendizaje para avanzar en la ruta.",
        explanation: "Por que importa",
      },
      pass: "Alternativa correcta",
      fail: "Respuesta incorrecta",
      retryTest: "Rehacer prueba",
      next: "Siguiente etapa",
      finish: "Finalizar entrenamiento",
      sendCertificate: "Descargar certificado",
      certificateTitle: "Certificado listo",
      certificateBody: "Descarga tu certificado de finalizacion usando el e-mail del proyecto de abajo.",
      emailLabel: "E-mail del certificado",
      certificateSent: "Certificado descargado",
      certificateHint: "Se genera al instante un certificado local en SVG, sin depender de un flujo de correo en el backend.",
      certificateInvalidEmail: "Ingresa un e-mail valido antes de descargar el certificado.",
      fullDocsTitle: "Documentacion completa",
      fullDocsBody:
        "La documentacion profunda sigue siendo opcional. Usala cuando quieras profundizar en framework, glosario y estructura de artefactos.",
      glossaryTitle: "Glosario",
      glossary: [
        ["Briefing", "Enmarcado del problema, objetivos, contexto y restricciones."],
        ["PRD", "Requisitos de producto, alcance y criterios de exito."],
        ["Technical Spec", "Arquitectura, interfaces, decisiones operativas y rollout."],
        ["LGPD", "Privacidad, base legal, tratamiento de datos y derechos del usuario."],
      ],
      status: {
        notStarted: "NO INICIADO",
        inProgress: "EN PROGRESO",
        completed: "COMPLETADO",
      },
    },
    about: {
      navTag: "PERFIL DEL CREADOR",
      eyebrow: "SOBRE EL CREADOR",
      title: "Estrategia de marca, pensamiento creativo y tecnologia en la misma construccion.",
      subtitle:
        "Una pagina de perfil pensada como una tarjeta viva dentro de la plataforma, mezclando biografia editorial, energia retro y un CTA directo de apoyo.",
      role: "Designer de Marcas y Estratega Creativo",
      supportLabel: "APOYA EL TRABAJO",
      supportTitle: "Si esta plataforma ayuda tu camino, puedes impulsar las proximas construcciones.",
      supportBody:
        "El apoyo mantiene los experimentos en movimiento: nuevos playbooks, sistemas mas precisos y mas herramientas AI-native para trabajo creativo y estrategico.",
      cta: "Buy Me a Coffee",
      sideQuest: "MISION ACTUAL",
      sideQuestBody: "Conectar creatividad, estrategia, IA y automatizacion en sistemas que generan claridad y valor real de negocio.",
      stats: [
        ["Foco", "Branding, posicionamiento y sistemas"],
        ["Toolkit", "Design, IA, automatizacion e innovacion"],
        ["Objetivo", "Ayudar a personas y marcas a crecer con claridad"],
      ],
      avatarAlt: "Ilustracion de Elvis Aron",
      bio: [
        "Elvis Aron es Designer de Marcas y estratega creativo, especializado en la construccion de identidades de marca que unen diseno, posicionamiento y generacion de valor para empresas en crecimiento. Su trabajo va mas alla de la estetica, combinando branding, negocios y comunicacion para desarrollar marcas mas relevantes, consistentes y competitivas.",
        "Apasionado por el diseno, Elvis tambien es un entusiasta de la innovacion, la tecnologia y el pensamiento creativo. Cree que la creatividad, cuando se une con estrategia y nuevas tecnologias, tiene el poder de transformar negocios, impulsar resultados y crear soluciones con impacto real.",
        "Con una mentalidad inquieta y orientada a la evolucion continua, se dedica al estudio y aplicacion de inteligencia artificial, automatizacion, gestion de proyectos creativos y metodologias de innovacion, buscando constantemente nuevas formas de ampliar el potencial creativo y estrategico de personas, marcas y organizaciones.",
        "Su proposito es ayudar a empresas y profesionales a encontrar claridad, diferenciacion y crecimiento por medio de la combinacion entre creatividad, estrategia y tecnologia.",
      ],
      frames: ["Observa", "Reflexiona", "Descubre", "Aprueba"],
      supportHint: "Agrega aqui tu pagina publica de apoyo mas adelante si quieres recibir contribuciones directas en este perfil.",
      tagline: "Sistemas creativos AI-native",
      loadout: "LOADOUT",
    },
    tasks: {
      architecture: "Definir arquitectura del sistema",
      stack: "Elegir stack tecnica",
      dataModel: "Disenar modelo de datos",
      contracts: "Definir contratos de API",
      infra: "Planificar infraestructura",
    },
    choices: {
      yes: "Si",
      no: "No",
      unsure: "Aun no lo se",
      plannedLater: "Planeado para despues",
      projectTypes: {
        saas: "SaaS / dashboard",
        internal: "Herramienta interna",
        marketplace: "Marketplace",
        agent: "Agente de IA / automatizacion",
        api: "API / servicio backend",
        other: "Otro",
      },
      surfaces: {
        web: "Aplicacion web",
        service: "API / servicio",
        automation: "Automatizacion",
        multi: "Multiples superficies",
      },
      stacks: {
        next: "Next.js / React",
        node: "Backend Node.js",
        python: "Backend Python",
        mixed: "Stack mixta",
        undecided: "Aun no definido",
      },
      aiUsage: {
        feature: "Feature del producto",
        build: "Solo proceso de build",
        both: "Ambos",
      },
      uiFoundation: {
        custom: "Design system propio",
        library: "Biblioteca de componentes",
        hybrid: "Hibrido / design materials",
        undecided: "Aun no decidido",
      },
    },
  },
};

const aiPromptCatalog = [
  "Suggest a scalable architecture for a payments platform.",
  "Generate API contracts for user management.",
  "Recommend best practices for caching and performance.",
];

const aiSkillCatalog = ["Generate Briefing Draft", "Generate PRD Draft", "Review Technical Spec"];
const aiAgentCatalog = ["Spec Builder", "Product Architect", "Security Reviewer"];

const projectTypeOptions = ["saas", "internal", "marketplace", "agent", "api", "other"];
const yesNoUnsureOptions = ["yes", "no", "unsure"];
const yesNoOptions = ["yes", "no"];
const paymentsOptions = ["yes", "no", "plannedLater"];
const surfaceOptions = ["web", "service", "automation", "multi"];
const stackOptions = ["next", "node", "python", "mixed", "undecided"];
const aiUsageOptions = ["feature", "build", "both"];
const uiFoundationOptions = ["custom", "library", "hybrid", "undecided"];

const navItems = [
  { key: "quest", icon: MapPin },
  { key: "documents", icon: FileText },
  { key: "templates", icon: Box },
  { key: "assist", icon: Sparkles },
  { key: "rewards", icon: Trophy },
  { key: "activity", icon: ChartBarBig },
  { key: "settings", icon: Settings2 },
];

const trailSeed = [
  { id: 1, key: "briefing", status: "completed", progress: 100 },
  { id: 2, key: "prd", status: "completed", progress: 100 },
  { id: 3, key: "productSpec", status: "completed", progress: 100 },
  { id: 4, key: "technicalSpec", status: "in-progress", progress: 60 },
  { id: 5, key: "security", status: "locked", progress: 0 },
  { id: 6, key: "lgpd", status: "locked", progress: 0 },
  { id: 7, key: "launchReadiness", status: "locked", progress: 0 },
];

const initialTasks = [
  { id: "architecture", reward: 120, done: true },
  { id: "stack", reward: 100, done: true },
  { id: "dataModel", reward: 120, done: true },
  { id: "contracts", reward: 120, done: false },
  { id: "infra", reward: 100, done: false },
];

const initialProject = {
  name: "Pixel Pay",
  type: "saas",
  personalData: "yes",
  sensitiveData: "no",
  authentication: "yes",
  payments: "yes",
  adminArea: "yes",
  surface: "web",
  stack: "next",
  aiUsage: "both",
  uiFoundation: "hybrid",
  uiReason: "We need speed for the first release, but we also want a path to a reusable interface foundation.",
  problem: "Give every AI Builder a guided system to prepare product, technical and compliance context before implementation starts.",
  implementationReady: "Briefing, PRD, Technical Spec, Security and LGPD need to be clear and reviewable before code begins.",
  milestone: "The first milestone is successful when a new user can create a project, complete onboarding and leave with a stronger implementation package.",
  email: "builder@pixelpay.dev",
};

const learningQuiz = [
  {
    id: "startingPoint",
    options: [
      { value: "manual", scores: { explorer: 2, operator: 1, architect: 0 } },
      { value: "mixed", scores: { explorer: 0, operator: 2, architect: 1 } },
      { value: "structured", scores: { explorer: 0, operator: 1, architect: 2 } },
    ],
  },
  {
    id: "documents",
    options: [
      { value: "low", scores: { explorer: 2, operator: 1, architect: 0 } },
      { value: "medium", scores: { explorer: 0, operator: 2, architect: 1 } },
      { value: "high", scores: { explorer: 0, operator: 1, architect: 2 } },
    ],
  },
  {
    id: "decisions",
    options: [
      { value: "rarely", scores: { explorer: 2, operator: 1, architect: 0 } },
      { value: "sometimes", scores: { explorer: 0, operator: 2, architect: 1 } },
      { value: "often", scores: { explorer: 0, operator: 1, architect: 2 } },
    ],
  },
];

const quizOptionLabels = {
  en: {
    startingPoint: {
      manual: "I usually start with ideas, notes and trial-and-error.",
      mixed: "I use some structure, but not the same workflow every time.",
      structured: "I usually start with scope, architecture and decision framing.",
    },
    documents: {
      low: "I know the names, but I do not use them confidently.",
      medium: "I use some of them, but not in a disciplined way.",
      high: "I am comfortable with them, but I want a better AI-native workflow.",
    },
    decisions: {
      rarely: "Rarely. I often know what I want, but not how to justify it.",
      sometimes: "Sometimes. I can explain some decisions, but not all of them.",
      often: "Often. I can usually defend the trade-offs I make.",
    },
  },
  pt: {
    startingPoint: {
      manual: "Normalmente eu começo com ideias, notas e tentativa e erro.",
      mixed: "Uso alguma estrutura, mas não o mesmo workflow sempre.",
      structured: "Costumo começar por escopo, arquitetura e enquadramento de decisões.",
    },
    documents: {
      low: "Conheço os nomes, mas não uso com segurança.",
      medium: "Uso alguns, mas sem muita disciplina.",
      high: "Tenho conforto com eles, mas quero um workflow mais nativo para IA.",
    },
    decisions: {
      rarely: "Raramente. Muitas vezes sei o que quero, mas não como justificar.",
      sometimes: "Às vezes. Consigo explicar algumas decisões, mas não todas.",
      often: "Com frequência. Normalmente consigo defender os trade-offs que faço.",
    },
  },
  es: {
    startingPoint: {
      manual: "Normalmente empiezo con ideas, notas y prueba y error.",
      mixed: "Uso algo de estructura, pero no el mismo workflow siempre.",
      structured: "Suelo empezar por alcance, arquitectura y marco de decisiones.",
    },
    documents: {
      low: "Conozco los nombres, pero no los uso con seguridad.",
      medium: "Uso algunos, pero sin mucha disciplina.",
      high: "Me siento comodo con ellos, pero quiero un workflow mas nativo para IA.",
    },
    decisions: {
      rarely: "Rara vez. A menudo se que quiero, pero no como justificarlo.",
      sometimes: "A veces. Puedo explicar algunas decisiones, pero no todas.",
      often: "Con frecuencia. Normalmente puedo defender mis trade-offs.",
    },
  },
};

const learningModules = {
  explorer: [
    {
      id: "foundations",
      xp: 80,
      title: { en: "Why planning exists", pt: "Por que o planejamento existe", es: "Por que existe la planificacion" },
      concept: {
        en: "Planning is not bureaucracy. It is the layer that turns ideas into decisions others can execute.",
        pt: "Planejamento não é burocracia. É a camada que transforma ideias em decisões que outras pessoas conseguem executar.",
        es: "La planificacion no es burocracia. Es la capa que convierte ideas en decisiones que otras personas pueden ejecutar.",
      },
      decision: {
        en: "If you cannot explain the problem, constraints and success criteria, the team will improvise them for you.",
        pt: "Se você não consegue explicar problema, restrições e critérios de sucesso, o time vai improvisar isso por você.",
        es: "Si no puedes explicar problema, restricciones y criterios de exito, el equipo lo improvisara por ti.",
      },
      explanation: {
        en: "This module teaches why the framework exists before showing any document.",
        pt: "Este módulo ensina por que o framework existe antes de mostrar qualquer documento.",
        es: "Este modulo ensena por que existe el framework antes de mostrar cualquier documento.",
      },
      question: {
        en: "What is the main goal of the planning phase?",
        pt: "Qual é o principal objetivo da fase de planejamento?",
        es: "Cual es el objetivo principal de la fase de planificacion?",
      },
      answers: [
        { key: "a", label: { en: "Write as much text as possible.", pt: "Escrever o máximo de texto possível.", es: "Escribir la mayor cantidad de texto posible." }, correct: false },
        { key: "b", label: { en: "Create shared clarity before implementation.", pt: "Criar clareza compartilhada antes da implementação.", es: "Crear claridad compartida antes de implementar." }, correct: true },
        { key: "c", label: { en: "Delay technical work.", pt: "Atrasar o trabalho técnico.", es: "Retrasar el trabajo tecnico." }, correct: false },
      ],
    },
    {
      id: "documents",
      xp: 100,
      title: { en: "What each document does", pt: "O que cada documento faz", es: "Que hace cada documento" },
      concept: {
        en: "Each document answers a different question: briefing explains why, PRD explains what, technical spec explains how.",
        pt: "Cada documento responde uma pergunta diferente: briefing explica o por que, PRD explica o que, technical spec explica como.",
        es: "Cada documento responde una pregunta distinta: briefing explica por que, PRD explica que, technical spec explica como.",
      },
      decision: {
        en: "Do not merge documents into one vague artifact. Keep decisions traceable.",
        pt: "Não junte tudo em um artefato vago. Mantenha as decisões rastreáveis.",
        es: "No mezcles todo en un artefacto vago. Mantén las decisiones trazables.",
      },
      explanation: {
        en: "The framework works because every document has a practical job inside delivery.",
        pt: "O framework funciona porque cada documento tem uma função prática dentro da entrega.",
        es: "El framework funciona porque cada documento tiene un trabajo practico dentro de la entrega.",
      },
      question: {
        en: "Which document should explain architecture and interfaces?",
        pt: "Qual documento deve explicar arquitetura e interfaces?",
        es: "Que documento debe explicar arquitectura e interfaces?",
      },
      answers: [
        { key: "a", label: { en: "Briefing", pt: "Briefing", es: "Briefing" }, correct: false },
        { key: "b", label: { en: "PRD", pt: "PRD", es: "PRD" }, correct: false },
        { key: "c", label: { en: "Technical Spec", pt: "Technical Spec", es: "Technical Spec" }, correct: true },
      ],
    },
    {
      id: "decisions",
      xp: 120,
      title: { en: "How to justify a decision", pt: "Como justificar uma decisão", es: "Como justificar una decision" },
      concept: {
        en: "A good decision can be explained by context, trade-off and impact.",
        pt: "Uma boa decisão pode ser explicada por contexto, trade-off e impacto.",
        es: "Una buena decision puede explicarse por contexto, trade-off e impacto.",
      },
      decision: {
        en: "If you choose a component library, explain why speed matters now and what flexibility you give up.",
        pt: "Se você escolhe uma biblioteca de componentes, explique por que velocidade importa agora e do que você abre mão.",
        es: "Si eliges una biblioteca de componentes, explica por que la velocidad importa ahora y que flexibilidad sacrificas.",
      },
      explanation: {
        en: "The platform is stronger when your choices can be audited later.",
        pt: "A plataforma fica mais forte quando suas escolhas podem ser auditadas depois.",
        es: "La plataforma es mas fuerte cuando tus elecciones pueden auditarse despues.",
      },
      question: {
        en: "What makes a decision auditable?",
        pt: "O que torna uma decisão auditável?",
        es: "Que hace auditable una decision?",
      },
      answers: [
        { key: "a", label: { en: "It is popular.", pt: "Ela é popular.", es: "Es popular." }, correct: false },
        { key: "b", label: { en: "It is documented with reasoning and trade-offs.", pt: "Ela é documentada com raciocínio e trade-offs.", es: "Esta documentada con razonamiento y trade-offs." }, correct: true },
        { key: "c", label: { en: "It is expensive.", pt: "Ela é cara.", es: "Es cara." }, correct: false },
      ],
    },
  ],
  operator: [
    {
      id: "workflow",
      xp: 90,
      title: { en: "Why a standard workflow matters", pt: "Por que um workflow padrão importa", es: "Por que importa un workflow estandar" },
      concept: {
        en: "Consistency matters because AI accelerates both good decisions and bad ones.",
        pt: "Consistência importa porque a IA acelera tanto boas quanto más decisões.",
        es: "La consistencia importa porque la IA acelera tanto las buenas como las malas decisiones.",
      },
      decision: {
        en: "A checklist is useful only when it maps to real delivery risk.",
        pt: "Checklist só é útil quando mapeia risco real de entrega.",
        es: "Un checklist solo sirve cuando refleja riesgo real de entrega.",
      },
      explanation: {
        en: "This module connects workflow discipline to project quality.",
        pt: "Este módulo conecta disciplina de workflow com qualidade de projeto.",
        es: "Este modulo conecta disciplina de workflow con calidad del proyecto.",
      },
      question: {
        en: "Why does the framework use stages and gates?",
        pt: "Por que o framework usa etapas e gates?",
        es: "Por que el framework usa etapas y gates?",
      },
      answers: [
        { key: "a", label: { en: "To slow teams down.", pt: "Para deixar o time mais lento.", es: "Para volver al equipo mas lento." }, correct: false },
        { key: "b", label: { en: "To make risks visible before implementation.", pt: "Para tornar riscos visíveis antes da implementação.", es: "Para volver visibles los riesgos antes de implementar." }, correct: true },
        { key: "c", label: { en: "To create more documents than necessary.", pt: "Para criar mais documentos do que o necessário.", es: "Para crear mas documentos de los necesarios." }, correct: false },
      ],
    },
    {
      id: "artifact-flow",
      xp: 110,
      title: { en: "How artifacts connect", pt: "Como os artefatos se conectam", es: "Como se conectan los artefactos" },
      concept: {
        en: "Every later artifact should inherit context from earlier ones instead of restarting from zero.",
        pt: "Cada artefato posterior deve herdar contexto dos anteriores em vez de recomeçar do zero.",
        es: "Cada artefacto posterior debe heredar contexto de los anteriores en lugar de recomenzar desde cero.",
      },
      decision: {
        en: "When a PRD changes, review the technical spec and risk layers too.",
        pt: "Quando o PRD muda, revise technical spec e camadas de risco também.",
        es: "Cuando el PRD cambia, revisa tambien technical spec y capas de riesgo.",
      },
      explanation: {
        en: "The framework creates traceability, not isolated files.",
        pt: "O framework cria rastreabilidade, não arquivos isolados.",
        es: "El framework crea trazabilidad, no archivos aislados.",
      },
      question: {
        en: "What should happen after a major scope change?",
        pt: "O que deve acontecer depois de uma grande mudança de escopo?",
        es: "Que deberia pasar despues de un gran cambio de alcance?",
      },
      answers: [
        { key: "a", label: { en: "Only the PRD needs an update.", pt: "Só o PRD precisa ser atualizado.", es: "Solo el PRD necesita actualizarse." }, correct: false },
        { key: "b", label: { en: "Connected artifacts should be reviewed.", pt: "Os artefatos conectados devem ser revisados.", es: "Los artefactos conectados deben revisarse." }, correct: true },
        { key: "c", label: { en: "Nothing, if the team already discussed it verbally.", pt: "Nada, se o time já falou sobre isso.", es: "Nada, si el equipo ya lo hablo verbalmente." }, correct: false },
      ],
    },
    {
      id: "governance",
      xp: 120,
      title: { en: "Using AI without losing governance", pt: "Usando IA sem perder governança", es: "Usar IA sin perder gobernanza" },
      concept: {
        en: "Prompts, skills and agents should accelerate execution, not replace accountability.",
        pt: "Prompts, skills e agentes devem acelerar a execução, não substituir responsabilização.",
        es: "Prompts, skills y agentes deben acelerar la ejecucion, no reemplazar la responsabilidad.",
      },
      decision: {
        en: "Keep operational prompts in English for token efficiency, but keep decision records in the user's language.",
        pt: "Mantenha prompts operacionais em inglês por eficiência de token, mas registre decisões na língua do usuário.",
        es: "Mantén los prompts operativos en ingles por eficiencia de tokens, pero registra las decisiones en el idioma del usuario.",
      },
      explanation: {
        en: "Governance means knowing what AI produced and what the team approved.",
        pt: "Governança significa saber o que a IA produziu e o que o time aprovou.",
        es: "Gobernanza significa saber que produjo la IA y que aprobo el equipo.",
      },
      question: {
        en: "What should remain human-readable and reviewable?",
        pt: "O que deve permanecer legível e revisável por humanos?",
        es: "Que debe permanecer legible y revisable por humanos?",
      },
      answers: [
        { key: "a", label: { en: "Decision records and project artifacts.", pt: "Registros de decisão e artefatos do projeto.", es: "Registros de decision y artefactos del proyecto." }, correct: true },
        { key: "b", label: { en: "Only raw prompts.", pt: "Só prompts brutos.", es: "Solo prompts sin contexto." }, correct: false },
        { key: "c", label: { en: "Nothing, if an agent generated it.", pt: "Nada, se um agente gerou.", es: "Nada, si lo genero un agente." }, correct: false },
      ],
    },
  ],
  architect: [
    {
      id: "mindset",
      xp: 90,
      title: { en: "From pre-AI to AI-native planning", pt: "De pré-IA para planejamento AI-native", es: "De pre-IA a planificacion AI-native" },
      concept: {
        en: "AI-native execution rewards teams that externalize decisions early and clearly.",
        pt: "Execução AI-native recompensa times que externalizam decisões cedo e com clareza.",
        es: "La ejecucion AI-native recompensa a los equipos que externalizan decisiones temprano y con claridad.",
      },
      decision: {
        en: "The faster implementation becomes, the more explicit your decision framing must be.",
        pt: "Quanto mais rápida a implementação, mais explícito deve ser o enquadramento das decisões.",
        es: "Cuanto mas rapida sea la implementacion, mas explicito debe ser el marco de decisiones.",
      },
      explanation: {
        en: "This module reframes planning as leverage, not overhead.",
        pt: "Este módulo reposiciona planejamento como alavanca, não como overhead.",
        es: "Este modulo replantea la planificacion como palanca, no como sobrecarga.",
      },
      question: {
        en: "What changes most in an AI-native workflow?",
        pt: "O que mais muda em um workflow AI-native?",
        es: "Que cambia mas en un workflow AI-native?",
      },
      answers: [
        { key: "a", label: { en: "Decision clarity becomes more important.", pt: "Clareza de decisão fica mais importante.", es: "La claridad de decision se vuelve mas importante." }, correct: true },
        { key: "b", label: { en: "Planning stops mattering.", pt: "Planejamento deixa de importar.", es: "La planificacion deja de importar." }, correct: false },
        { key: "c", label: { en: "Architecture can stay undocumented.", pt: "Arquitetura pode ficar sem documentação.", es: "La arquitectura puede quedar sin documentacion." }, correct: false },
      ],
    },
    {
      id: "risk",
      xp: 110,
      title: { en: "Operationalizing risk and compliance", pt: "Operacionalizando risco e compliance", es: "Operacionalizar riesgo y compliance" },
      concept: {
        en: "Security and privacy should be triggered by product traits, not by memory or goodwill.",
        pt: "Segurança e privacidade devem ser acionadas por características do produto, não por memória ou boa vontade.",
        es: "Seguridad y privacidad deben activarse por rasgos del producto, no por memoria o buena voluntad.",
      },
      decision: {
        en: "If a project includes auth, payments or personal data, gates must surface early.",
        pt: "Se o projeto inclui auth, pagamentos ou dados pessoais, os gates precisam aparecer cedo.",
        es: "Si el proyecto incluye auth, pagos o datos personales, los gates deben aparecer temprano.",
      },
      explanation: {
        en: "The framework uses explicit risk questions to prevent hidden exposure.",
        pt: "O framework usa perguntas explícitas de risco para evitar exposição escondida.",
        es: "El framework usa preguntas explicitas de riesgo para evitar exposicion oculta.",
      },
      question: {
        en: "What is the right moment to surface LGPD and security requirements?",
        pt: "Qual é o momento certo para expor requisitos de LGPD e segurança?",
        es: "Cual es el momento correcto para mostrar requisitos de LGPD y seguridad?",
      },
      answers: [
        { key: "a", label: { en: "Only before launch.", pt: "Só antes do lançamento.", es: "Solo antes del lanzamiento." }, correct: false },
        { key: "b", label: { en: "As soon as the product traits justify them.", pt: "Assim que as características do produto justificarem.", es: "En cuanto las caracteristicas del producto lo justifiquen." }, correct: true },
        { key: "c", label: { en: "Only if a stakeholder asks.", pt: "Só se alguém pedir.", es: "Solo si alguien lo pide." }, correct: false },
      ],
    },
    {
      id: "defensibility",
      xp: 130,
      title: { en: "Making decisions defensible", pt: "Tornando decisões defensáveis", es: "Volver defendibles las decisiones" },
      concept: {
        en: "A defensible decision records rationale, alternatives, trade-offs and review triggers.",
        pt: "Uma decisão defensável registra raciocínio, alternativas, trade-offs e gatilhos de revisão.",
        es: "Una decision defendible registra razonamiento, alternativas, trade-offs y disparadores de revision.",
      },
      decision: {
        en: "Document not only what you chose, but what would make you revisit the choice.",
        pt: "Documente não só o que você escolheu, mas o que faria você revisar a escolha.",
        es: "Documenta no solo lo que elegiste, sino que te haria revisar la eleccion.",
      },
      explanation: {
        en: "This creates auditability and stronger collaboration with humans and agents.",
        pt: "Isso cria auditabilidade e colaboração melhor com humanos e agentes.",
        es: "Esto crea auditabilidad y mejor colaboracion con humanos y agentes.",
      },
      question: {
        en: "Which element best strengthens a decision log?",
        pt: "Qual elemento mais fortalece um decision log?",
        es: "Que elemento fortalece mas un decision log?",
      },
      answers: [
        { key: "a", label: { en: "The date only.", pt: "Só a data.", es: "Solo la fecha." }, correct: false },
        { key: "b", label: { en: "Rationale, trade-offs and review trigger.", pt: "Raciocínio, trade-offs e gatilho de revisão.", es: "Razonamiento, trade-offs y disparador de revision." }, correct: true },
        { key: "c", label: { en: "A longer paragraph.", pt: "Um parágrafo maior.", es: "Un parrafo mas largo." }, correct: false },
      ],
    },
  ],
};

const initialLearning = {
  status: "not_started",
  quizAnswers: {},
  track: null,
  moduleIndex: 0,
  answerSelections: {},
  passedModules: [],
  docsOpened: false,
  reminderDismissed: false,
  certificateEmail: initialProject.email,
  certificateSent: false,
  certificateIssuedAt: "",
  certificateError: "",
};

function loadState() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return null;
    }
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

function ProgressBar({ value, total = 10, inverted = false, compact = false }) {
  const active = Math.max(0, Math.round((value / 100) * total));

  return (
    <div className={`progress-bar ${inverted ? "progress-bar-inverted" : ""} ${compact ? "progress-bar-compact" : ""}`}>
      {Array.from({ length: total }).map((_, index) => (
        <span key={index} className={index < active ? "progress-segment active" : "progress-segment"} />
      ))}
    </div>
  );
}

function translateChoice(copy, group, key) {
  if (!group) {
    return copy.choices[key] ?? key;
  }
  return copy.choices[group]?.[key] ?? key;
}

function LanguageSwitcher({ lang, onChange }) {
  return (
    <div className="language-switcher">
      <select className="language-select" value={lang} onChange={(event) => onChange(event.target.value)} aria-label="Select language">
        {Object.entries(translations).map(([key, value]) => (
          <option key={key} value={key}>
            {value.langShort}
          </option>
        ))}
      </select>
    </div>
  );
}

function PixelAvatar({ copy }) {
  return (
    <div className="pixel-avatar-shell">
      <div className="pixel-avatar-stage">
        <img className="creator-avatar-image" src={creatorAvatar} alt={copy.about.avatarAlt} />
      </div>
    </div>
  );
}

function AppHeader({
  copy,
  projectName,
  onBrandClick,
  onProjectClick,
  lang,
  onLanguageChange,
  academyStatus,
  onOpenAcademy,
  onOpenAbout,
  authUser,
  onLogout,
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`app-header ${isScrolled ? "scrolled" : ""}`}>
      <button className="brand-block ghost-button" onClick={onBrandClick}>
        <Flag width={40} height={40} />
        <span>{copy.brand}</span>
      </button>

      <button className="header-project ghost-button" onClick={onProjectClick}>
        <span className="header-label">
          {copy.header.project}: {projectName.toUpperCase()}
        </span>
        <MagicEdit width={18} height={18} />
      </button>

      <div className="header-metrics">
        <LanguageSwitcher lang={lang} onChange={onLanguageChange} />

        <button className={`metric-card academy-trigger ${academyStatus}`} onClick={onOpenAcademy}>
          <FileText width={24} height={24} />
          <div>
            <strong>{copy.header.academy}</strong>
            <span>{copy.academy.status[academyStatus === "not_started" ? "notStarted" : academyStatus === "completed" ? "completed" : "inProgress"]}</span>
          </div>
        </button>

        <div className="metric-card">
          <Fire width={26} height={26} />
          <div>
            <strong>12</strong>
            <span>{copy.header.dayStreak}</span>
          </div>
        </div>

        <div className="metric-card metric-progress">
          <span className="metric-progress-label">2880 / 4000 XP</span>
          <ProgressBar value={72} inverted />
        </div>

        <div className="metric-card">
          <Store width={28} height={28} />
          <div>
            <strong>LVL 7</strong>
            <span>{copy.header.builder}</span>
          </div>
        </div>

        <button className="metric-card creator-trigger" onClick={onOpenAbout}>
          <User width={24} height={24} />
          <strong>{copy.footer.creator}</strong>
        </button>

        {authUser && onLogout && (
          <button className="metric-card creator-trigger" onClick={onLogout}>
            <Close width={22} height={22} />
            <strong>{copy.auth.logout}</strong>
          </button>
        )}
      </div>
    </header>
  );
}

function AppFooter({ copy, onOpenLanding, onOpenDashboard, onOpenAcademy, onOpenAbout }) {
  return (
    <footer className="app-footer">
      <div className="footer-brand">
        <Flag width={28} height={28} />
        <div>
          <strong>{copy.brand}</strong>
          <span>{copy.footer.tagline}</span>
        </div>
      </div>

      <nav className="footer-actions" aria-label="Footer navigation">
        <button className="footer-link" onClick={onOpenLanding}>
          <Flag width={18} height={18} />
          <span>{copy.footer.home}</span>
        </button>
        <button className="footer-link" onClick={onOpenDashboard}>
          <MapPin width={18} height={18} />
          <span>{copy.footer.project}</span>
        </button>
        <button className="footer-link" onClick={onOpenAcademy}>
          <FileText width={18} height={18} />
          <span>{copy.footer.training}</span>
        </button>
        <button className="footer-link" onClick={onOpenAbout}>
          <User width={18} height={18} />
          <span>{copy.footer.creator}</span>
        </button>
        {hasSupportLink && (
          <a className="footer-link" href={BUY_ME_A_COFFEE_URL} target="_blank" rel="noreferrer">
            <Coffee width={18} height={18} />
            <span>{copy.footer.support}</span>
          </a>
        )}
      </nav>
    </footer>
  );
}

function LearningRail({ copy, learning, progress, onOpenAcademy, onDismissDocs }) {
  const title =
    learning.status === "completed"
      ? copy.academy.ctaComplete
      : learning.status === "in_progress"
        ? copy.academy.ctaResume
        : copy.academy.ctaTitle;

  const body =
    learning.status === "completed"
      ? copy.academy.certificateBody
      : learning.status === "in_progress"
        ? copy.academy.reminderInProgress
        : copy.academy.reminderNotStarted;

  return (
    <section className={`sidebar-section learning-rail ${learning.status}`}>
      <p className="section-label">{copy.academy.ctaLabel}</p>
      <strong className="learning-rail-title">{title}</strong>
      <p className="learning-rail-body">{body}</p>
      <div className="learning-rail-progress">
        <ProgressBar value={progress} compact />
        <span>{progress}%</span>
      </div>
      <div className="cta-row compact-cta-row">
        <button className="primary-button" onClick={onOpenAcademy}>
          {learning.status === "not_started" ? copy.academy.ctaStart : learning.status === "completed" ? copy.academy.ctaComplete : copy.academy.ctaResume}
        </button>
        {learning.status !== "completed" && (
          <button className="secondary-button" onClick={onDismissDocs}>
            {copy.academy.ctaDocs}
          </button>
        )}
      </div>
    </section>
  );
}

function LandingScreen({
  copy,
  lang,
  onLanguageChange,
  onStart,
  onSeePrototype,
  onOpenLanding,
  onOpenAcademy,
  onOpenAbout,
  academyStatus,
  authUser,
  onLogout,
}) {
  return (
    <div className="screen landing-screen">
      <AppHeader
        copy={copy}
        projectName="Pixel Pay"
        onBrandClick={onOpenLanding}
        onProjectClick={onSeePrototype}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={academyStatus}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-copy">
            <p className="eyebrow">{copy.landing.eyebrow}</p>
            <h1>{copy.landing.title}</h1>
            <p className="hero-copy">{copy.landing.subtitle}</p>
            <div className="cta-row">
              <button className="primary-button" onClick={onStart}>
                {copy.landing.start}
              </button>
              <button className="secondary-button" onClick={onSeePrototype}>
                {copy.landing.seeTerminal}
              </button>
            </div>
          </div>

          <div className="hero-preview">
            <div className="preview-frame">
              <div className="preview-header">
                <span>{copy.landing.previewTitle}</span>
                <ProgressBar value={60} compact />
              </div>
              <div className="preview-list">
                <div className="preview-row done">
                  <CheckboxOn width={20} height={20} />
                  <span>{copy.landing.previewRows.briefing}</span>
                </div>
                <div className="preview-row done">
                  <CheckboxOn width={20} height={20} />
                  <span>{copy.landing.previewRows.prd}</span>
                </div>
                <div className="preview-row active">
                  <Play width={20} height={20} />
                  <span>{copy.landing.previewRows.technical}</span>
                </div>
                <div className="preview-row locked">
                  <Lock width={20} height={20} />
                  <span>{copy.landing.previewRows.security}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-grid">
          <article className="marketing-panel">
            <p className="eyebrow">{copy.landing.optionalTag}</p>
            <h2>{copy.landing.optionalTitle}</h2>
            <p>{copy.landing.optionalBody}</p>
            <button className="secondary-button" onClick={onOpenAcademy}>
              {academyStatus === "completed" ? copy.academy.ctaComplete : copy.academy.ctaStart}
            </button>
          </article>

          <article className="marketing-panel">
            <h2>{copy.landing.panels.earlyTitle}</h2>
            <p>{copy.landing.panels.earlyBody}</p>
          </article>

          <article className="marketing-panel">
            <h2>{copy.landing.panels.guidedTitle}</h2>
            <p>{copy.landing.panels.guidedBody}</p>
          </article>

          {copy.landing.panels.steps.map(([title, body]) => (
            <article key={title} className="marketing-panel">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </section>

        <section className="landing-knowledge">
          <div className="landing-section-heading">
            <p className="eyebrow">{copy.landing.packageTag}</p>
            <h2>{copy.landing.packageTitle}</h2>
            <p>{copy.landing.packageBody}</p>
          </div>

          <div className="package-layout">
            <article className="knowledge-panel package-tree-panel">
              <div className="panel-head compact-head">
                <strong>{copy.landing.packageTreeTitle}</strong>
                <span className="section-label">{copy.landing.packageTreeLabel}</span>
              </div>
              <pre className="package-tree">{copy.landing.packageTree.join("\n")}</pre>
            </article>

            <div className="package-card-grid">
              {copy.landing.packageCards.map(([title, body]) => (
                <article key={title} className="insight-card">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-deep-grid">
          <article className="knowledge-panel">
            <p className="eyebrow">{copy.landing.contextTag}</p>
            <h2>{copy.landing.contextTitle}</h2>
            <p>{copy.landing.contextBody}</p>
            <div className="step-card-grid">
              {copy.landing.contextSteps.map(([title, body]) => (
                <div key={title} className="insight-card">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="knowledge-panel">
            <p className="eyebrow">{copy.landing.quickOpsTag}</p>
            <h2>{copy.landing.quickOpsTitle}</h2>
            <p>{copy.landing.quickOpsBody}</p>
            <div className="ops-list">
              {copy.landing.quickOps.map(([title, body]) => (
                <div key={title} className="ops-item">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="landing-deep-grid">
          <article className="knowledge-panel">
            <p className="eyebrow">{copy.landing.toolsTag}</p>
            <h2>{copy.landing.toolsTitle}</h2>
            <p>{copy.landing.toolsBody}</p>
            <div className="tool-card-grid">
              {copy.landing.tools.map(([title, body]) => (
                <div key={title} className="tool-card">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="knowledge-panel">
            <p className="eyebrow">{copy.landing.loopTag}</p>
            <h2>{copy.landing.loopTitle}</h2>
            <p>{copy.landing.loopBody}</p>
            <div className="loop-grid">
              {copy.landing.loopSteps.map(([title, body]) => (
                <div key={title} className="loop-card">
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="landing-final-cta">
          <div className="landing-section-heading final-cta-box">
            <p className="eyebrow">{copy.landing.finalCtaTag}</p>
            <h2>{copy.landing.finalCtaTitle}</h2>
            <p>{copy.landing.finalCtaBody}</p>
            <div className="cta-row">
              <button className="primary-button" onClick={onStart}>
                {copy.landing.finalCtaButton}
              </button>
            </div>
          </div>
        </section>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onOpenLanding}
        onOpenDashboard={onSeePrototype}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function AuthScreen({
  copy,
  lang,
  onLanguageChange,
  mode,
  onModeChange,
  onBackToLanding,
  onSubmit,
  authLoading,
  authError,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit({ mode, name, email, password });
  }

  return (
    <div className="screen onboarding-screen">
      <AppHeader
        copy={copy}
        projectName="AI Builders Guide"
        onBrandClick={onBackToLanding}
        onProjectClick={onBackToLanding}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus="not_started"
        onOpenAcademy={onBackToLanding}
        onOpenAbout={onBackToLanding}
      />

      <main className="onboarding-shell">
        <aside className="onboarding-steps">
          <p className="eyebrow">{copy.auth.register}</p>
          <h2>{copy.auth.title}</h2>
          <p>{copy.auth.body}</p>
          <div className="workspace-box">
            <strong>{mode === "register" ? copy.auth.register : copy.auth.login}</strong>
            <p>{authLoading ? copy.auth.loading : copy.auth.body}</p>
          </div>
        </aside>

        <section className="onboarding-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">{mode === "register" ? copy.auth.register : copy.auth.login}</p>
              <h3>{mode === "register" ? copy.auth.submitRegister : copy.auth.submitLogin}</h3>
            </div>
          </div>

          <form className="form-block" onSubmit={handleSubmit}>
            {mode === "register" && (
              <label>
                <span>{copy.auth.name}</span>
                <input value={name} onChange={(event) => setName(event.target.value)} disabled={authLoading} />
              </label>
            )}
            <label>
              <span>{copy.auth.email}</span>
              <input value={email} onChange={(event) => setEmail(event.target.value)} disabled={authLoading} />
            </label>
            <label>
              <span>{copy.auth.password}</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={authLoading}
              />
            </label>

            {authError && <p className="form-error">{authError}</p>}

            <div className="cta-row">
              <button className="primary-button" type="submit" disabled={authLoading}>
                {mode === "register" ? copy.auth.submitRegister : copy.auth.submitLogin}
              </button>
              <button
                className="secondary-button"
                type="button"
                disabled={authLoading}
                onClick={() => onModeChange(mode === "register" ? "login" : "register")}
              >
                {mode === "register" ? copy.auth.switchToLogin : copy.auth.switchToRegister}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

function OnboardingScreen({
  copy,
  lang,
  onLanguageChange,
  project,
  setProject,
  stepIndex,
  setStepIndex,
  onComplete,
  onBackToLanding,
  onOpenDashboard,
  academyStatus,
  onOpenAcademy,
  onOpenAbout,
  authUser,
  onLogout,
}) {
  const progress = ((stepIndex + 1) / copy.onboarding.steps.length) * 100;
  const isFinalStep = stepIndex === copy.onboarding.steps.length - 1;

  function updateField(field, value) {
    setProject((current) => ({ ...current, [field]: value }));
  }

  const reviewRows = [
    [copy.onboarding.reviewLabels.project, project.name],
    [copy.onboarding.reviewLabels.type, translateChoice(copy, "projectTypes", project.type)],
    [copy.onboarding.reviewLabels.personalData, copy.choices[project.personalData] ?? project.personalData],
    [copy.onboarding.reviewLabels.payments, project.payments === "plannedLater" ? copy.choices.plannedLater : copy.choices[project.payments]],
    [copy.onboarding.reviewLabels.stack, translateChoice(copy, "stacks", project.stack)],
    [copy.onboarding.reviewLabels.aiUsage, translateChoice(copy, "aiUsage", project.aiUsage)],
    [copy.onboarding.reviewLabels.uiFoundation, translateChoice(copy, "uiFoundation", project.uiFoundation)],
  ];

  return (
    <div className="screen onboarding-screen">
      <AppHeader
        copy={copy}
        projectName={project.name}
        onBrandClick={onBackToLanding}
        onProjectClick={onBackToLanding}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={academyStatus}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="onboarding-shell">
        <aside className="onboarding-steps">
          <p className="eyebrow">{copy.onboarding.eyebrow}</p>
          <h2>{copy.onboarding.title}</h2>
          <p>{copy.onboarding.body}</p>

          <div className="step-list">
            {copy.onboarding.steps.map((step, index) => (
              <div key={step} className={`step-item ${index === stepIndex ? "current" : ""} ${index < stepIndex ? "complete" : ""}`}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </aside>

        <section className="onboarding-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">
                {copy.onboarding.stepLabel} {stepIndex + 1}
              </p>
              <h3>{copy.onboarding.steps[stepIndex]}</h3>
            </div>
            <ProgressBar value={progress} />
          </div>

          {stepIndex === 0 && (
            <div className="form-block">
              <label>
                <span>{copy.onboarding.projectName}</span>
                <input value={project.name} onChange={(event) => updateField("name", event.target.value)} />
              </label>
              <label>
                <span>{copy.academy.emailLabel}</span>
                <input value={project.email} onChange={(event) => updateField("email", event.target.value)} />
              </label>
              <div className="tip-box">
                <InfoBox width={22} height={22} />
                <p>{copy.onboarding.tip}</p>
              </div>
            </div>
          )}

          {stepIndex === 1 && (
            <div className="form-block">
              <p className="field-label">{copy.onboarding.projectType}</p>
              <div className="option-grid">
                {projectTypeOptions.map((option) => (
                  <button key={option} className={`option-card ${project.type === option ? "selected" : ""}`} onClick={() => updateField("type", option)}>
                    {copy.choices.projectTypes[option]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stepIndex === 2 && (
            <div className="form-block">
              <div className="question-grid">
                {[
                  [copy.onboarding.riskQuestions[0], "personalData", yesNoUnsureOptions],
                  [copy.onboarding.riskQuestions[1], "sensitiveData", yesNoUnsureOptions],
                  [copy.onboarding.riskQuestions[2], "authentication", yesNoOptions],
                  [copy.onboarding.riskQuestions[3], "payments", paymentsOptions],
                  [copy.onboarding.riskQuestions[4], "adminArea", yesNoUnsureOptions],
                ].map(([label, field, options]) => (
                  <div key={field} className="question-card">
                    <strong>{label}</strong>
                    <div className="pill-row">
                      {options.map((option) => (
                        <button key={option} className={`pill-button ${project[field] === option ? "selected" : ""}`} onClick={() => updateField(field, option)}>
                          {option === "plannedLater" ? copy.choices.plannedLater : copy.choices[option]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {stepIndex === 3 && (
            <div className="form-block">
              <div className="question-card">
                <strong>{copy.onboarding.stackQuestions[0]}</strong>
                <div className="pill-row">
                  {surfaceOptions.map((option) => (
                    <button key={option} className={`pill-button ${project.surface === option ? "selected" : ""}`} onClick={() => updateField("surface", option)}>
                      {copy.choices.surfaces[option]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="question-card">
                <strong>{copy.onboarding.stackQuestions[1]}</strong>
                <div className="pill-row">
                  {stackOptions.map((option) => (
                    <button key={option} className={`pill-button ${project.stack === option ? "selected" : ""}`} onClick={() => updateField("stack", option)}>
                      {copy.choices.stacks[option]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="question-card">
                <strong>{copy.onboarding.stackQuestions[2]}</strong>
                <div className="pill-row">
                  {aiUsageOptions.map((option) => (
                    <button key={option} className={`pill-button ${project.aiUsage === option ? "selected" : ""}`} onClick={() => updateField("aiUsage", option)}>
                      {copy.choices.aiUsage[option]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {stepIndex === 4 && (
            <div className="form-block">
              <div className="question-card">
                <strong>{copy.onboarding.uiTitle}</strong>
                <div className="option-grid">
                  {uiFoundationOptions.map((option) => (
                    <button key={option} className={`option-card ${project.uiFoundation === option ? "selected" : ""}`} onClick={() => updateField("uiFoundation", option)}>
                      {copy.choices.uiFoundation[option]}
                    </button>
                  ))}
                </div>
              </div>
              <label>
                <span>{copy.onboarding.uiReason}</span>
                <textarea value={project.uiReason} onChange={(event) => updateField("uiReason", event.target.value)} />
              </label>
            </div>
          )}

          {stepIndex === 5 && (
            <div className="form-block">
              <label>
                <span>{copy.onboarding.successQuestions[0]}</span>
                <textarea value={project.problem} onChange={(event) => updateField("problem", event.target.value)} />
              </label>
              <label>
                <span>{copy.onboarding.successQuestions[1]}</span>
                <textarea value={project.implementationReady} onChange={(event) => updateField("implementationReady", event.target.value)} />
              </label>
              <label>
                <span>{copy.onboarding.successQuestions[2]}</span>
                <textarea value={project.milestone} onChange={(event) => updateField("milestone", event.target.value)} />
              </label>
            </div>
          )}

          {stepIndex === 6 && (
            <div className="review-grid">
              {reviewRows.map(([label, value]) => (
                <div key={label} className="review-card">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
              <div className="tip-box review-note">
                <WarningDiamond width={22} height={22} />
                <p>{copy.onboarding.reviewNote}</p>
              </div>
            </div>
          )}

          <div className="panel-actions">
            <button className="secondary-button" onClick={() => setStepIndex((current) => Math.max(0, current - 1))} disabled={stepIndex === 0}>
              {copy.onboarding.back}
            </button>
            {isFinalStep ? (
              <button className="primary-button" onClick={onComplete}>
                {copy.onboarding.create}
              </button>
            ) : (
              <button className="primary-button" onClick={() => setStepIndex((current) => current + 1)}>
                {copy.onboarding.continue}
              </button>
            )}
          </div>
        </section>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onBackToLanding}
        onOpenDashboard={onOpenDashboard}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function DashboardScreen({
  copy,
  lang,
  onLanguageChange,
  project,
  tasks,
  onToggleTask,
  selectedTab,
  setSelectedTab,
  onOpenDashboard,
  onOpenWorkspace,
  onOpenLanding,
  learning,
  learningProgress,
  onOpenAcademy,
  onOpenDocs,
  onOpenAbout,
  authUser,
  onLogout,
}) {
  const completion = useMemo(() => Math.round((tasks.filter((task) => task.done).length / tasks.length) * 100), [tasks]);
  const trail = useMemo(
    () =>
      trailSeed.map((stage) => {
        if (stage.id === 4) {
          return {
            ...stage,
            status: completion === 100 ? "completed" : "in-progress",
            progress: completion,
          };
        }

        if (stage.id === 5 && completion === 100) {
          return { ...stage, status: "in-progress" };
        }

        return stage;
      }),
    [completion],
  );
  const overallProgress = useMemo(
    () => Math.round(trail.reduce((sum, stage) => sum + stage.progress, 0) / trail.length),
    [trail],
  );
  const completedMilestones = useMemo(
    () => trail.filter((stage) => stage.status === "completed").length,
    [trail],
  );
  const tabKeys = ["tasks", "assist", "rewards", "details"];

  return (
    <div className="screen dashboard-screen">
      <AppHeader
        copy={copy}
        projectName={project.name}
        onBrandClick={onOpenLanding}
        onProjectClick={onOpenWorkspace}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={learning.status}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="dashboard-shell">
        <aside className="sidebar-panel">
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.key === "quest";
              return (
                <button key={item.key} className={`sidebar-link ${active ? "active" : ""}`}>
                  <Icon width={24} height={24} />
                  <span>{copy.nav[item.key]}</span>
                </button>
              );
            })}
          </nav>

          <section className="sidebar-section">
            <p className="section-label">{copy.dashboard.projectStatus}</p>
            <strong className="status-value">{overallProgress}%</strong>
            <span className="status-subcopy">{copy.dashboard.complete}</span>
            <ProgressBar value={overallProgress} />
            <p className="status-copy">{copy.dashboard.keepGoing}</p>
            <div className="status-milestones">
              <strong>{completedMilestones} / {trail.length}</strong>
              <span>{copy.dashboard.milestones}</span>
            </div>
          </section>

          <LearningRail copy={copy} learning={learning} progress={learningProgress} onOpenAcademy={onOpenAcademy} onDismissDocs={onOpenDocs} />

          <section className="sidebar-section">
            <p className="section-label">{copy.dashboard.inventory}</p>
            <div className="inventory-row">
              <Trophy width={22} height={22} />
              <span>XP</span>
              <strong>2,880</strong>
            </div>
            <div className="inventory-row">
              <DiamondGem width={22} height={22} />
              <span>GEMS</span>
              <strong>210</strong>
            </div>
            <div className="inventory-row">
              <Lock width={22} height={22} />
              <span>KEYS</span>
              <strong>3</strong>
            </div>
            <div className="inventory-row">
              <Store width={22} height={22} />
              <span>BADGES</span>
              <strong>{learning.status === "completed" ? "7" : "6"}</strong>
            </div>
          </section>

          <section className="sidebar-section daily-quest">
            <div className="daily-quest-head">
              <Gift width={24} height={24} />
              <strong>{copy.dashboard.dailyQuest}</strong>
            </div>
            <p>{copy.dashboard.completeTask}</p>
            <span>+50 XP</span>
            <ArrowRight width={22} height={22} />
          </section>
        </aside>

        <section className="trail-panel">
          <div className="trail-header">
            <div>
              <h1>{copy.landing.previewTitle}</h1>
              <p>{copy.landing.subtitle}</p>
            </div>

            <div className="legend">
              <span>
                <b className="legend-dot complete" /> COMPLETED
              </span>
              <span>
                <b className="legend-dot progress" /> IN PROGRESS
              </span>
              <span>
                <b className="legend-dot locked" /> LOCKED
              </span>
            </div>
          </div>

          <div className="trail-list">
            {trail.map((stage, index) => (
              <button key={stage.id} className={`trail-row ${stage.id === 4 ? "selected" : ""} ${stage.status}`} onClick={() => stage.id === 4 && onOpenWorkspace()}>
                <div className="trail-marker-column">
                  <div className={`trail-marker ${stage.status}`}>
                    {stage.status === "completed" ? <Check width={28} height={28} /> : stage.status === "in-progress" ? <Play width={28} height={28} /> : <Lock width={24} height={24} />}
                  </div>
                  {index < trail.length - 1 && <div className="trail-line" />}
                </div>

                <div className="trail-row-content">
                  <div className="trail-title-block">
                    <span className="trail-index">{stage.id}</span>
                    <div>
                      <strong>{copy.trail?.stages?.[stage.key]?.title ?? stage.key}</strong>
                      <p>{copy.trail?.stages?.[stage.key]?.subtitle ?? ""}</p>
                    </div>
                  </div>

                  <div className="trail-progress">
                    <ProgressBar value={stage.progress} compact />
                    <span>{stage.progress}%</span>
                    <ChevronRight width={22} height={22} />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <section className="badge-banner">
            <Store width={48} height={48} />
            <div>
              <span>{copy.trail?.unlock ?? "COMPLETE ALL MILESTONES TO UNLOCK"}</span>
              <strong>{copy.trail?.badge ?? "LEGENDARY BUILDER BADGE"}</strong>
            </div>
            <Trophy width={52} height={52} />
          </section>
        </section>

        <aside className="detail-panel">
          <div className="detail-head">
            <div className="detail-title">
              <div className="step-badge">4</div>
              <div>
                <h2>{copy.dashboard.details.title}</h2>
                <p>{copy.dashboard.details.body}</p>
              </div>
            </div>
            <button className="ghost-button icon-button">
              <Close width={24} height={24} />
            </button>
          </div>

          <div className="detail-progress-row">
            <span>{copy.dashboard.details.progress}</span>
            <ProgressBar value={completion} compact />
            <strong>{completion}%</strong>
          </div>

          {learning.status !== "completed" && (
            <section className="assist-box training-nudge">
              <div className="assist-head">
                <FileText width={18} height={18} />
                <strong>{copy.academy.ctaLabel}</strong>
              </div>
              <p>{learning.status === "in_progress" ? copy.academy.reminderInProgress : copy.academy.ctaBody}</p>
              <div className="cta-row compact-cta-row">
                <button className="primary-button" onClick={onOpenAcademy}>
                  {learning.status === "in_progress" ? copy.academy.ctaResume : copy.academy.ctaStart}
                </button>
                <button className="secondary-button" onClick={onOpenDocs}>
                  {copy.academy.ctaDocs}
                </button>
              </div>
            </section>
          )}

          <div className="detail-tabs">
            {tabKeys.map((tab) => (
              <button key={tab} className={selectedTab === tab ? "active" : ""} onClick={() => setSelectedTab(tab)}>
                {copy.dashboard.details.tabs[tab]}
              </button>
            ))}
          </div>

          {selectedTab === "tasks" && (
            <div className="task-list">
              {tasks.map((task) => (
                <button key={task.id} className={`task-row ${task.done ? "done" : ""}`} onClick={() => onToggleTask(task.id)}>
                  <span className="task-main">
                    {task.done ? <CheckboxOn width={22} height={22} /> : <Checkbox width={22} height={22} />}
                    <span>{copy.tasks[task.id]}</span>
                  </span>
                  <span className="task-reward">XP {task.reward}</span>
                </button>
              ))}
            </div>
          )}

          {selectedTab === "assist" && (
            <div className="assist-box">
              <div className="assist-head">
                <Sparkles width={18} height={18} />
                <strong>{copy.dashboard.details.assistTitle}</strong>
                <span>{copy.dashboard.details.suggestedPrompts}</span>
              </div>
              {aiPromptCatalog.map((prompt) => (
                <div key={prompt} className="prompt-row">
                  <span>{prompt}</span>
                  <button className="use-button">{copy.dashboard.details.use}</button>
                </div>
              ))}
              <div className="assist-subsection">
                <strong>{copy.dashboard.details.suggestedSkills}</strong>
                <div className="assist-chip-list">
                  {aiSkillCatalog.map((skill) => (
                    <div key={skill} className="assist-chip">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
              <div className="assist-subsection">
                <strong>{copy.dashboard.details.suggestedAgents}</strong>
                <div className="assist-chip-list">
                  {aiAgentCatalog.map((agent) => (
                    <div key={agent} className="assist-chip">
                      {agent}
                    </div>
                  ))}
                </div>
              </div>
              <button className="more-prompts ghost-button">
                {copy.dashboard.details.morePrompts} <ChevronRight width={18} height={18} />
              </button>
            </div>
          )}

          {selectedTab === "rewards" && (
            <div className="reward-grid">
              <div className="reward-item">
                <Trophy width={32} height={32} />
                <span>+400 XP</span>
              </div>
              <div className="reward-item">
                <DiamondGem width={32} height={32} />
                <span>+30 GEMS</span>
              </div>
              <div className="reward-item">
                <Lock width={32} height={32} />
                <span>+1 KEY</span>
              </div>
            </div>
          )}

          {selectedTab === "details" && (
            <div className="details-copy">
              <p>{copy.dashboard.details.detailsCopy}</p>
            </div>
          )}

          <div className="dependencies-box">
            <strong>{copy.dashboard.details.dependencies}</strong>
            <div className="dependency-row">
              {[1, 2, 3].map((item, index) => (
                <div key={item} className="dependency-node">
                  <div>{item}</div>
                  {index < 2 && <ArrowRight width={18} height={18} />}
                </div>
              ))}
            </div>
          </div>

          <button className="primary-button big-button" onClick={onOpenWorkspace}>
            {copy.dashboard.details.continueQuest}
          </button>
        </aside>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onOpenLanding}
        onOpenDashboard={onOpenDashboard}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function AboutScreen({
  copy,
  lang,
  onLanguageChange,
  project,
  learning,
  onBackToDashboard,
  onOpenLanding,
  onOpenAcademy,
  onOpenAbout,
  authUser,
  onLogout,
}) {
  return (
    <div className="screen about-screen">
      <AppHeader
        copy={copy}
        projectName={project.name}
        onBrandClick={onOpenLanding}
        onProjectClick={onBackToDashboard}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={learning.status}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="about-shell">
        <section className="about-hero-panel">
          <div className="about-hero-copy">
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h1>{copy.about.title}</h1>
            <p className="about-hero-body">{copy.about.subtitle}</p>
            <div className="about-role-row">
              <span className="about-role-pill">
                <Heart width={18} height={18} />
                {copy.about.role}
              </span>
              <span className="about-role-pill">
                <Sparkles width={18} height={18} />
                {copy.about.tagline}
              </span>
            </div>
          </div>

          <div className="about-avatar-column">
            <div className="about-avatar-card">
              <div className="about-card-head">
                <span>{copy.about.navTag}</span>
                <span>LVL 08</span>
              </div>
              <PixelAvatar copy={copy} />
            </div>
          </div>
        </section>

        <section className="about-content-grid">
          <article className="about-bio-panel">
            <div className="about-card-head">
              <span>{copy.nav.about}</span>
              <span>01</span>
            </div>
            <div className="about-bio-copy">
              {copy.about.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <aside className="about-side-panel">
            <div className="about-support-card">
              <div className="about-card-head">
                <span>{copy.about.supportLabel}</span>
                <span>02</span>
              </div>
              <h2>{copy.about.supportTitle}</h2>
              <p>{copy.about.supportBody}</p>
              {hasSupportLink ? (
                <a className="primary-button about-coffee-button" href={BUY_ME_A_COFFEE_URL} target="_blank" rel="noreferrer">
                  <Coffee width={20} height={20} />
                  <span>{copy.about.cta}</span>
                </a>
              ) : (
                <div className="support-placeholder">
                  <Coffee width={20} height={20} />
                  <span>{copy.about.cta}</span>
                </div>
              )}
              <p className="about-support-hint">{copy.about.supportHint}</p>
            </div>

            <div className="about-sidequest-card">
              <div className="about-card-head">
                <span>{copy.about.sideQuest}</span>
                <span>03</span>
              </div>
              <p>{copy.about.sideQuestBody}</p>
            </div>

            <div className="about-stats-card">
              <div className="about-card-head">
                <span>{copy.about.loadout}</span>
                <span>04</span>
              </div>
              <div className="about-stat-list">
                {copy.about.stats.map(([label, value]) => (
                  <div key={label} className="about-stat-row">
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
              <button className="secondary-button" onClick={onBackToDashboard}>
                {copy.workspace.backToDashboard}
              </button>
            </div>
          </aside>
        </section>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onOpenLanding}
        onOpenDashboard={onBackToDashboard}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function WorkspaceScreen({
  copy,
  lang,
  onLanguageChange,
  project,
  tasks,
  onToggleTask,
  onBackToDashboard,
  onOpenLanding,
  learning,
  learningProgress,
  onOpenAcademy,
  onOpenDocs,
  onOpenAbout,
  onExportPackage,
  authUser,
  onLogout,
}) {
  return (
    <div className="screen workspace-screen">
      <AppHeader
        copy={copy}
        projectName={project.name}
        onBrandClick={onOpenLanding}
        onProjectClick={onBackToDashboard}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={learning.status}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="workspace-shell">
        <aside className="workspace-column stage-summary">
          <p className="eyebrow">{copy.workspace.eyebrow}</p>
          <h1>{copy.workspace.title}</h1>
          <p>{copy.workspace.body}</p>

          <div className="workspace-box">
            <strong>{copy.workspace.dependencies}</strong>
            <div className="dependency-pill-row">
              <span>BRIEFING</span>
              <span>PRD</span>
              <span>PRODUCT SPEC</span>
            </div>
          </div>

          <div className="workspace-box">
            <strong>{copy.workspace.prompts}</strong>
            {aiPromptCatalog.map((prompt) => (
              <button key={prompt} className="workspace-prompt">
                <ChevronRight width={18} height={18} />
                <span>{prompt}</span>
              </button>
            ))}
          </div>

          <div className="workspace-box">
            <strong>{copy.workspace.skills}</strong>
            <div className="assist-chip-list">
              {aiSkillCatalog.map((skill) => (
                <div key={skill} className="assist-chip">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="workspace-box">
            <strong>{copy.workspace.agents}</strong>
            <div className="assist-chip-list">
              {aiAgentCatalog.map((agent) => (
                <div key={agent} className="assist-chip">
                  {agent}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className="workspace-column workspace-editor">
          <div className="editor-head">
            <div>
              <p className="eyebrow">{copy.workspace.artifactEyebrow}</p>
              <h2>{copy.workspace.artifactTitle}</h2>
              <p className="artifact-note">{copy.workspace.artifactNote}</p>
            </div>
            <button className="secondary-button" onClick={onBackToDashboard}>
              {copy.workspace.backToDashboard}
            </button>
          </div>

          <div className="editor-panels">
            <div className="editor-panel">
              <strong>{copy.workspace.summary}</strong>
              <p>{copy.workspace.summaryBody}</p>
            </div>
            <div className="editor-panel">
              <strong>{copy.workspace.architecture}</strong>
              <p>{copy.workspace.architectureBody}</p>
            </div>
            <div className="editor-panel">
              <strong>{copy.workspace.observability}</strong>
              <p>{copy.workspace.observabilityBody}</p>
            </div>
          </div>
        </section>

        <aside className="workspace-column workspace-tasks">
          {learning.status !== "completed" && (
            <div className="workspace-box workspace-learning-box">
              <strong>{copy.academy.ctaLabel}</strong>
              <p>{learning.status === "in_progress" ? copy.academy.reminderInProgress : copy.academy.ctaBody}</p>
              <div className="learning-rail-progress">
                <ProgressBar value={learningProgress} compact />
                <span>{learningProgress}%</span>
              </div>
              <div className="cta-row compact-cta-row">
                <button className="primary-button" onClick={onOpenAcademy}>
                  {learning.status === "in_progress" ? copy.academy.ctaResume : copy.academy.ctaStart}
                </button>
                <button className="secondary-button" onClick={onOpenDocs}>
                  {copy.academy.ctaDocs}
                </button>
              </div>
            </div>
          )}

          <div className="workspace-box">
            <strong>{copy.workspace.checklist}</strong>
            {tasks.map((task) => (
              <button key={task.id} className={`task-row ${task.done ? "done" : ""}`} onClick={() => onToggleTask(task.id)}>
                <span className="task-main">
                  {task.done ? <CheckboxOn width={22} height={22} /> : <Checkbox width={22} height={22} />}
                  <span>{copy.tasks[task.id]}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="workspace-box">
            <strong>{copy.workspace.gateStatus}</strong>
            <p>{copy.workspace.gateBody}</p>
          </div>

          <div className="workspace-box">
            <strong>{copy.workspace.deliveryTitle}</strong>
            <p>{copy.workspace.deliveryBody}</p>
            <p className="workspace-hint">{copy.workspace.exportPackageHint}</p>
            <button className="secondary-button" onClick={onExportPackage}>
              {copy.workspace.exportPackage}
            </button>
          </div>
        </aside>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onOpenLanding}
        onOpenDashboard={onBackToDashboard}
        onOpenAcademy={onOpenAcademy}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function AcademyScreen({
  copy,
  lang,
  onLanguageChange,
  project,
  learning,
  onBack,
  onBrandClick,
  onProjectClick,
  onSelectQuizAnswer,
  onStartLearning,
  onStartModuleFlow,
  onSelectModuleAnswer,
  onRetryModule,
  onAdvanceModule,
  onOpenDocs,
  onUpdateCertificateEmail,
  onSendCertificate,
  onRecycleTraining,
  onOpenAbout,
  authUser,
  onLogout,
}) {
  const quizComplete = learningQuiz.every((question) => learning.quizAnswers[question.id]);
  const modules = learning.track ? learningModules[learning.track] : [];
  const currentModule = modules[learning.moduleIndex] ?? null;
  const moduleAnswer = currentModule ? learning.answerSelections[currentModule.id] : null;
  const selectedModuleAnswer = currentModule?.answers.find((answer) => answer.key === moduleAnswer) ?? null;
  const moduleAnswered = Boolean(selectedModuleAnswer);
  const modulePassed = currentModule ? learning.passedModules.includes(currentModule.id) : false;
  const progress = learning.track ? Math.round((learning.passedModules.length / modules.length) * 100) : 0;
  const trackCopy = learning.track ? copy.academy.quizResults[learning.track] : null;

  return (
    <div className="screen academy-screen">
      <AppHeader
        copy={copy}
        projectName={project.name}
        onBrandClick={onBrandClick}
        onProjectClick={onProjectClick}
        lang={lang}
        onLanguageChange={onLanguageChange}
        academyStatus={learning.status}
        onOpenAcademy={onBack}
        onOpenAbout={onOpenAbout}
        authUser={authUser}
        onLogout={onLogout}
      />

      <main className="academy-shell">
        <aside className="academy-sidebar">
          <p className="eyebrow">{copy.academy.pageEyebrow}</p>
          <h1>{copy.academy.pageTitle}</h1>
          <p>{copy.academy.pageBody}</p>

          <div className="workspace-box">
            <strong>{copy.academy.principleTitle}</strong>
            <div className="academy-list">
              {copy.academy.principlePoints.map((point) => (
                <div key={point} className="academy-list-item">
                  <Check width={18} height={18} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="workspace-box">
            <strong>{copy.academy.fullDocsTitle}</strong>
            <p>{copy.academy.fullDocsBody}</p>
            <button className="secondary-button" onClick={onOpenDocs}>
              {copy.academy.ctaDocs}
            </button>
          </div>

          <div className="workspace-box">
            <strong>{copy.academy.glossaryTitle}</strong>
            <div className="glossary-list">
              {copy.academy.glossary.map(([term, body]) => (
                <div key={term} className="glossary-item">
                  <strong>{term}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className="academy-main">
          <div className="workspace-box academy-hero-box">
            <div>
              <p className="eyebrow">{copy.academy.quizTag}</p>
              <h2>{copy.academy.quizTitle}</h2>
              <p>{copy.academy.quizIntro}</p>
              <div className="academy-fact-row">
                {copy.academy.quickFacts.map((fact) => (
                  <span key={fact} className="academy-fact-pill">
                    {fact}
                  </span>
                ))}
              </div>
            </div>
            <div className="academy-actions">
              {learning.status === "not_started" && (
                <button className="primary-button" onClick={onStartLearning}>
                  {copy.academy.ctaStart}
                </button>
              )}
              {learning.status === "in_progress" && !learning.track && (
                <button className="primary-button" onClick={onStartLearning}>
                  {copy.academy.ctaResume}
                </button>
              )}
              {learning.status === "completed" && (
                <>
                  <div className="completion-pill">{copy.academy.ctaComplete}</div>
                  <button className="secondary-button" onClick={onRecycleTraining}>
                    {copy.academy.ctaRecycle}
                  </button>
                </>
              )}
            </div>
          </div>

          {learning.docsOpened && (
            <div className="workspace-box academy-docs-panel">
              <div className="academy-track-head">
                <FileText width={22} height={22} />
                <strong>{copy.academy.fullDocsTitle}</strong>
              </div>
              <p>{copy.academy.fullDocsBody}</p>
              <div className="academy-docs-grid">
                {Object.values(copy.trail.stages).map((stage) => (
                  <div key={stage.title} className="academy-docs-item">
                    <strong>{stage.title}</strong>
                    <p>{stage.subtitle}</p>
                  </div>
                ))}
              </div>
              <div className="academy-docs-glossary">
                <strong>{copy.academy.glossaryTitle}</strong>
                <div className="glossary-list">
                  {copy.academy.glossary.map(([term, body]) => (
                    <div key={term} className="glossary-item">
                      <strong>{term}</strong>
                      <p>{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(learning.status === "in_progress" || learning.status === "completed") && !learning.track && (
            <div className="academy-quiz-grid">
              {learningQuiz.map((question, index) => (
                <div key={question.id} className="question-card">
                  <strong>
                    {index + 1}. {copy.academy.quizQuestions[index]}
                  </strong>
                  <div className="option-grid single-column">
                    {question.options.map((option) => (
                      <button
                        key={option.value}
                        className={`option-card ${learning.quizAnswers[question.id] === option.value ? "selected" : ""}`}
                        onClick={() => onSelectQuizAnswer(question.id, option.value)}
                      >
                        {quizOptionLabels[lang][question.id][option.value]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {quizComplete && (
                <div className="panel-actions">
                  <button className="primary-button" onClick={onStartModuleFlow}>
                    {copy.academy.modulesTitle}
                  </button>
                </div>
              )}
            </div>
          )}

          {trackCopy && (
            <div className="workspace-box academy-track-box">
              <div className="academy-track-head">
                <Store width={20} height={20} />
                <strong>{trackCopy.title}</strong>
              </div>
              <p>{trackCopy.body}</p>
              <div className="learning-rail-progress">
                <ProgressBar value={progress} />
                <span>{progress}%</span>
              </div>
            </div>
          )}

          {currentModule && (
            <div className="academy-module">
              <div className="academy-module-head">
                <div>
                  <p className="eyebrow">
                    {copy.academy.modulesTitle} {learning.moduleIndex + 1} / {modules.length}
                  </p>
                  <h2>{currentModule.title[lang]}</h2>
                </div>
                <span className="task-reward">XP {currentModule.xp}</span>
              </div>

              <div className="editor-panels">
                <div className="editor-panel">
                  <strong>{copy.academy.moduleSections.concept}</strong>
                  <p>{currentModule.concept[lang]}</p>
                </div>
                <div className="editor-panel">
                  <strong>{copy.academy.moduleSections.decision}</strong>
                  <p>{currentModule.decision[lang]}</p>
                </div>
                <div className="editor-panel">
                  <strong>{copy.academy.moduleSections.explanation}</strong>
                  <p>{currentModule.explanation[lang]}</p>
                </div>
              </div>

              <div className="workspace-box">
                <strong>{copy.academy.moduleSections.test}</strong>
                <p>{currentModule.question[lang]}</p>
                <div className="option-grid single-column">
                  {currentModule.answers.map((answer, answerIndex) => {
                    const isCorrectAnswer = answer.correct;
                    const shouldExplainCorrect = moduleAnswered && isCorrectAnswer;

                    return (
                    <button
                      key={answer.key}
                      className={`option-card quiz-option-card ${moduleAnswer === answer.key ? "selected" : ""} ${moduleAnswered && isCorrectAnswer ? "correct" : ""} ${moduleAnswered && moduleAnswer === answer.key && !answer.correct ? "incorrect" : ""}`}
                      onClick={() => onSelectModuleAnswer(currentModule.id, answer.key)}
                      disabled={moduleAnswered}
                    >
                      <span className="quiz-option-main">
                        <span className="quiz-option-prefix">{String.fromCharCode(65 + answerIndex)}</span>
                        <span>{answer.label[lang]}</span>
                      </span>
                      {shouldExplainCorrect && (
                        <span className="answer-correct-note">
                          <InfoBox width={18} height={18} aria-hidden="true" />
                          <span>{currentModule.explanation[lang]}</span>
                        </span>
                      )}
                    </button>
                    );
                  })}
                </div>
                <div className="academy-checkpoint-footer">
                  <span className={moduleAnswered ? `checkpoint-result ${modulePassed ? "correct" : "incorrect"}` : "section-label"}>
                    {moduleAnswered ? (modulePassed ? copy.academy.pass : copy.academy.fail) : copy.academy.assessmentLabel}
                  </span>
                  {modulePassed && (
                    <button className="primary-button" onClick={onAdvanceModule}>
                      {learning.moduleIndex === modules.length - 1 ? copy.academy.finish : copy.academy.next}
                    </button>
                  )}
                  {moduleAnswered && !modulePassed && (
                    <button className="secondary-button retry-test-button" onClick={() => onRetryModule(currentModule.id)}>
                      <Reload width={18} height={18} />
                      <span>{copy.academy.retryTest}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {learning.status === "completed" && (
            <div className="workspace-box certificate-box">
              <div className="academy-track-head">
                <FileText width={22} height={22} />
                <strong>{copy.academy.certificateTitle}</strong>
              </div>
              <p>{copy.academy.certificateBody}</p>
              <p className="certificate-hint">{copy.academy.certificateHint}</p>
              <label>
                <span>{copy.academy.emailLabel}</span>
                <input value={learning.certificateEmail} onChange={(event) => onUpdateCertificateEmail(event.target.value)} />
              </label>
              {learning.certificateError && <p className="form-error">{learning.certificateError}</p>}
              <div className="panel-actions">
                <button className="primary-button" onClick={onSendCertificate}>
                  {copy.academy.sendCertificate}
                </button>
                {learning.certificateSent && <span className="pass-pill">{copy.academy.certificateSent}</span>}
              </div>
            </div>
          )}

          <div className="panel-actions">
            <button className="secondary-button" onClick={onBack}>
              {copy.workspace.backToDashboard}
            </button>
          </div>
        </section>
      </main>

      <AppFooter
        copy={copy}
        onOpenLanding={onBrandClick}
        onOpenDashboard={onBack}
        onOpenAcademy={onBack}
        onOpenAbout={onOpenAbout}
      />
    </div>
  );
}

function buildTrackFromQuiz(quizAnswers) {
  const score = { explorer: 0, operator: 0, architect: 0 };
  learningQuiz.forEach((question) => {
    const answer = question.options.find((option) => option.value === quizAnswers[question.id]);
    if (!answer) {
      return;
    }
    Object.entries(answer.scores).forEach(([track, points]) => {
      score[track] += points;
    });
  });

  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
}

export function App() {
  const persisted = loadState();
  const [lang, setLang] = useState(persisted?.lang ?? "en");
  const [screen, setScreen] = useState(persisted?.screen ?? "landing");
  const [project, setProject] = useState(persisted?.project ?? initialProject);
  const [onboardingStep, setOnboardingStep] = useState(persisted?.onboardingStep ?? 0);
  const [selectedTab, setSelectedTab] = useState(persisted?.selectedTab ?? "tasks");
  const [tasks, setTasks] = useState(persisted?.tasks ?? initialTasks);
  const [learning, setLearning] = useState(persisted?.learning ?? initialLearning);
  const [authUser, setAuthUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authMode, setAuthMode] = useState("register");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [hasProject, setHasProject] = useState(false);
  const [pendingScreen, setPendingScreen] = useState(null);

  const copy = translations[lang];
  const activeModules = learning.track ? learningModules[learning.track] : [];
  const learningProgress = learning.status === "completed" ? 100 : activeModules.length ? Math.round((learning.passedModules.length / activeModules.length) * 100) : 0;

  function applyRemoteState(appState, nextScreenOverride) {
    setAuthUser(appState.user);
    setHasProject(appState.hasProject);
    setProject(appState.project);
    setTasks(appState.tasks);
    setLearning({ ...appState.learning, certificateError: "" });
    setLang(appState.ui?.lang ?? "en");
    setOnboardingStep(appState.ui?.onboardingStep ?? 0);
    setSelectedTab(appState.ui?.selectedTab ?? "tasks");

    const fallbackScreen = appState.hasProject ? "dashboard" : "onboarding";
    const remoteScreen =
      appState.ui?.screen && appState.ui.screen !== "auth" ? appState.ui.screen : fallbackScreen;
    setScreen(nextScreenOverride ?? remoteScreen);
  }

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ lang, screen, project, onboardingStep, selectedTab, tasks, learning }),
    );
  }, [lang, screen, project, onboardingStep, selectedTab, tasks, learning]);

  useEffect(() => {
    setLearning((current) => ({
      ...current,
      certificateEmail: project.email || current.certificateEmail,
    }));
  }, [project.email]);

  useEffect(() => {
    let cancelled = false;

    async function bootstrapAuth() {
      try {
        const session = await api.getSession();
        if (cancelled) {
          return;
        }

        const appState = await api.getAppState();
        if (cancelled) {
          return;
        }

        applyRemoteState({ ...appState, user: session.user });
      } catch (error) {
        if (!cancelled && error?.status !== 401) {
          console.error(error);
          setAuthError(copy.auth.errorFallback);
        }
      } finally {
        if (!cancelled) {
          setAuthChecked(true);
        }
      }
    }

    bootstrapAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!authUser || !authChecked || screen === "auth" || (!hasProject && screen === "landing")) {
      return;
    }

    const timeoutId = window.setTimeout(async () => {
      try {
        const appState = await api.saveAppState({
          project,
          tasks,
          learning: { ...learning, certificateError: "" },
          ui: {
            lang,
            screen,
            onboardingStep,
            selectedTab,
          },
        });
        setHasProject(appState.hasProject);
      } catch (error) {
        console.error(error);
      }
    }, 450);

    return () => window.clearTimeout(timeoutId);
  }, [authUser, authChecked, hasProject, lang, learning, onboardingStep, project, screen, selectedTab, tasks]);

  function handleRequireAuth(nextScreen) {
    if (authUser) {
      setScreen(nextScreen);
      return;
    }

    setPendingScreen(nextScreen);
    setAuthMode(nextScreen === "dashboard" ? "login" : "register");
    setAuthError("");
    setScreen("auth");
  }

  async function handleAuthSubmit({ mode, name, email, password }) {
    setAuthLoading(true);
    setAuthError("");

    try {
      if (mode === "register") {
        await api.register({ name, email, password });
      } else {
        await api.login({ email, password });
      }

      const appState = await api.getAppState();
      const nextScreen = pendingScreen ?? (appState.hasProject ? "dashboard" : "onboarding");
      applyRemoteState(appState, nextScreen);
      setPendingScreen(null);
    } catch (error) {
      setAuthError(error?.message || copy.auth.errorFallback);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch (error) {
      console.error(error);
    }

    window.localStorage.removeItem(STORAGE_KEY);
    setAuthUser(null);
    setHasProject(false);
    setAuthLoading(false);
    setAuthError("");
    setPendingScreen(null);
    setProject(initialProject);
    setTasks(initialTasks);
    setLearning(initialLearning);
    setOnboardingStep(0);
    setSelectedTab("tasks");
    setLang("en");
    setScreen("landing");
  }

  function handleToggleTask(taskId) {
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task)));
  }

  function handleStartLearning() {
    setLearning((current) => ({
      ...current,
      status: current.status === "completed" ? "completed" : "in_progress",
      reminderDismissed: false,
      certificateError: "",
    }));
  }

  function handleSelectQuizAnswer(questionId, value) {
    setLearning((current) => ({
      ...current,
      status: "in_progress",
      quizAnswers: { ...current.quizAnswers, [questionId]: value },
      certificateError: "",
    }));
  }

  function handleStartModuleFlow() {
    setLearning((current) => ({
      ...current,
      track: buildTrackFromQuiz(current.quizAnswers),
      moduleIndex: 0,
      answerSelections: {},
      passedModules: [],
      certificateSent: false,
      certificateIssuedAt: "",
      certificateError: "",
    }));
  }

  function handleSelectModuleAnswer(moduleId, answerKey) {
    const module = activeModules.find((item) => item.id === moduleId);
    const isCorrect = module?.answers.find((answer) => answer.key === answerKey)?.correct ?? false;

    setLearning((current) => ({
      ...current,
      answerSelections: { ...current.answerSelections, [moduleId]: answerKey },
      passedModules: isCorrect && !current.passedModules.includes(moduleId) ? [...current.passedModules, moduleId] : current.passedModules.filter((id) => (id === moduleId ? isCorrect : true)),
    }));
  }

  function handleRetryModule(moduleId) {
    setLearning((current) => {
      const { [moduleId]: _removedAnswer, ...answerSelections } = current.answerSelections;

      return {
        ...current,
        answerSelections,
        passedModules: current.passedModules.filter((id) => id !== moduleId),
        certificateError: "",
      };
    });
  }

  function handleAdvanceModule() {
    setLearning((current) => {
      const modules = current.track ? learningModules[current.track] : [];
      const isLast = current.moduleIndex >= modules.length - 1;
      if (isLast) {
        return { ...current, status: "completed", moduleIndex: current.moduleIndex };
      }
      return { ...current, moduleIndex: current.moduleIndex + 1 };
    });
  }

  function handleOpenDocs() {
    setLearning((current) => ({ ...current, docsOpened: true, reminderDismissed: true }));
    setScreen("academy");
  }

  function handleUpdateCertificateEmail(value) {
    setLearning((current) => ({
      ...current,
      certificateEmail: value,
      certificateSent: false,
      certificateError: "",
    }));
  }

  function handleSendCertificate() {
    const email = learning.certificateEmail.trim();
    if (!isEmailValid(email)) {
      setLearning((current) => ({
        ...current,
        certificateSent: false,
        certificateError: copy.academy.certificateInvalidEmail,
      }));
      return;
    }

    const issuedAt = new Date();
    const trackTitle = learning.track ? copy.academy.quizResults[learning.track].title : copy.academy.modulesTitle;
    const certificate = buildCertificateSvg({
      copy,
      lang,
      projectName: project.name,
      email,
      trackTitle,
      completedAt: issuedAt,
    });

    triggerDownload(
      certificate,
      `${CERTIFICATE_FILE_PREFIX}-${sanitizeFilePart(project.name)}.svg`,
      "image/svg+xml;charset=utf-8",
    );

    setLearning((current) => ({
      ...current,
      certificateEmail: email,
      certificateSent: true,
      certificateIssuedAt: issuedAt.toISOString(),
      certificateError: "",
    }));
  }

  function handleExportPackage() {
    const projectPackage = buildProjectPackage({ project, tasks, learning, lang });
    triggerDownload(
      JSON.stringify(projectPackage, null, 2),
      `${PROJECT_PACKAGE_FILE_PREFIX}-${sanitizeFilePart(project.name)}.json`,
      "application/json;charset=utf-8",
    );
  }

  function handleRecycleTraining() {
    setLearning((current) => ({
      ...initialLearning,
      status: "in_progress",
      certificateEmail: project.email || current.certificateEmail,
    }));
  }

  if (screen === "auth") {
    return (
      <AuthScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        mode={authMode}
        onModeChange={setAuthMode}
        onBackToLanding={() => setScreen("landing")}
        onSubmit={handleAuthSubmit}
        authLoading={authLoading}
        authError={authError}
      />
    );
  }

  if (screen === "landing") {
    return (
      <LandingScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        onStart={() => handleRequireAuth("onboarding")}
        onSeePrototype={() => handleRequireAuth("dashboard")}
        onOpenLanding={() => setScreen("landing")}
        onOpenAcademy={() => handleRequireAuth("academy")}
        onOpenAbout={() => setScreen("about")}
        academyStatus={learning.status}
        authUser={authUser}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "onboarding") {
    return (
      <OnboardingScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        project={project}
        setProject={setProject}
        stepIndex={onboardingStep}
        setStepIndex={setOnboardingStep}
        onComplete={() => setScreen("dashboard")}
        onBackToLanding={() => setScreen("landing")}
        onOpenDashboard={() => setScreen("dashboard")}
        academyStatus={learning.status}
        onOpenAcademy={() => handleRequireAuth("academy")}
        onOpenAbout={() => setScreen("about")}
        authUser={authUser}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "workspace") {
    return (
      <WorkspaceScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        project={project}
        tasks={tasks}
        onToggleTask={handleToggleTask}
        onBackToDashboard={() => setScreen("dashboard")}
        onOpenLanding={() => setScreen("landing")}
        learning={learning}
        learningProgress={learningProgress}
        onOpenAcademy={() => handleRequireAuth("academy")}
        onOpenDocs={handleOpenDocs}
        onOpenAbout={() => setScreen("about")}
        onExportPackage={handleExportPackage}
        authUser={authUser}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "academy") {
    return (
      <AcademyScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        project={project}
        learning={learning}
        onBack={() => setScreen("dashboard")}
        onBrandClick={() => setScreen("landing")}
        onProjectClick={() => setScreen("dashboard")}
        onSelectQuizAnswer={handleSelectQuizAnswer}
        onStartLearning={handleStartLearning}
        onStartModuleFlow={handleStartModuleFlow}
        onSelectModuleAnswer={handleSelectModuleAnswer}
        onRetryModule={handleRetryModule}
        onAdvanceModule={handleAdvanceModule}
        onOpenDocs={handleOpenDocs}
        onUpdateCertificateEmail={handleUpdateCertificateEmail}
        onSendCertificate={handleSendCertificate}
        onRecycleTraining={handleRecycleTraining}
        onOpenAbout={() => setScreen("about")}
        authUser={authUser}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "about") {
    return (
      <AboutScreen
        copy={copy}
        lang={lang}
        onLanguageChange={setLang}
        project={project}
        learning={learning}
        onBackToDashboard={() => setScreen("dashboard")}
        onOpenLanding={() => setScreen("landing")}
        onOpenAcademy={() => handleRequireAuth("academy")}
        onOpenAbout={() => setScreen("about")}
        authUser={authUser}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <DashboardScreen
      copy={copy}
      lang={lang}
      onLanguageChange={setLang}
      project={project}
      tasks={tasks}
      onToggleTask={handleToggleTask}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onOpenDashboard={() => setScreen("dashboard")}
      onOpenWorkspace={() => setScreen("workspace")}
      onOpenLanding={() => setScreen("landing")}
      learning={learning}
      learningProgress={learningProgress}
      onOpenAcademy={() => handleRequireAuth("academy")}
      onOpenDocs={handleOpenDocs}
      onOpenAbout={() => setScreen("about")}
      authUser={authUser}
      onLogout={handleLogout}
    />
  );
}

