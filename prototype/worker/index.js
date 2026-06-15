const SESSION_COOKIE = "abg_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 14;
const PASSWORD_ITERATIONS = 100000;

const STAGE_DEFINITIONS = [
  { key: "briefing", title: "Briefing", order: 1 },
  { key: "prd", title: "PRD", order: 2 },
  { key: "productSpec", title: "Product Spec", order: 3 },
  { key: "technicalSpec", title: "Technical Spec", order: 4 },
  { key: "security", title: "Security", order: 5 },
  { key: "lgpd", title: "LGPD", order: 6 },
  { key: "launchReadiness", title: "Launch Readiness", order: 7 },
];

const DEFAULT_PROJECT = {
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
  uiReason:
    "We need speed for the first release, but we also want a path to a reusable interface foundation.",
  problem:
    "Give every AI Builder a guided system to prepare product, technical and compliance context before implementation starts.",
  implementationReady:
    "Briefing, PRD, Technical Spec, Security and LGPD need to be clear and reviewable before code begins.",
  milestone:
    "The first milestone is successful when a new user can create a project, complete onboarding and leave with a stronger implementation package.",
  email: "builder@pixelpay.dev",
};

const DEFAULT_TASKS = [
  { id: "architecture", reward: 120, done: true, title: "Define system architecture" },
  { id: "stack", reward: 100, done: true, title: "Choose tech stack" },
  { id: "dataModel", reward: 120, done: true, title: "Design data model" },
  { id: "contracts", reward: 120, done: false, title: "Define API contracts" },
  { id: "infra", reward: 100, done: false, title: "Plan infrastructure" },
];

const DEFAULT_LEARNING = {
  status: "not_started",
  quizAnswers: {},
  track: null,
  moduleIndex: 0,
  answerSelections: {},
  passedModules: [],
  docsOpened: false,
  reminderDismissed: false,
  certificateSent: false,
  certificateIssuedAt: "",
  certificateError: "",
};

function normalizeTasks(tasks = DEFAULT_TASKS) {
  const taskMap = new Map(
    tasks
      .filter((task) => task?.id)
      .map((task) => [task.id, task]),
  );

  return DEFAULT_TASKS.map((defaultTask) => {
    const override = taskMap.get(defaultTask.id);
    return {
      id: defaultTask.id,
      title: override?.title || defaultTask.title,
      reward: Number.isFinite(override?.reward) ? override.reward : defaultTask.reward,
      done: typeof override?.done === "boolean" ? override.done : defaultTask.done,
    };
  });
}

function json(data, init = {}) {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(data), { ...init, headers });
}

function errorResponse(message, status = 400) {
  return json({ error: message }, { status });
}

async function parseJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function parseCookies(request) {
  const cookie = request.headers.get("cookie") || "";
  return Object.fromEntries(
    cookie
      .split(";")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => {
        const index = item.indexOf("=");
        if (index === -1) {
          return [item, ""];
        }
        return [item.slice(0, index), decodeURIComponent(item.slice(index + 1))];
      }),
  );
}

function createSessionCookie(token, requestUrl, maxAgeSeconds = SESSION_DURATION_MS / 1000) {
  const url = new URL(requestUrl);
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ];

  if (url.protocol === "https:") {
    parts.push("Secure");
  }

  return parts.join("; ");
}

function createClearSessionCookie(requestUrl) {
  return createSessionCookie("", requestUrl, 0);
}

function normalizeEmail(value) {
  return value.trim().toLowerCase();
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";
}

function toBoolString(value, fallback = "no") {
  return value === "yes" || value === "no" || value === "unsure" || value === "plannedLater"
    ? value
    : fallback;
}

function createDefaultProject(email = DEFAULT_PROJECT.email) {
  return { ...DEFAULT_PROJECT, email };
}

function createDefaultLearning(email = DEFAULT_PROJECT.email) {
  return {
    ...DEFAULT_LEARNING,
    certificateEmail: email,
  };
}

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

async function hashPassword(password, saltHex) {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      iterations: PASSWORD_ITERATIONS,
      salt: hexToBytes(saltHex),
    },
    keyMaterial,
    256,
  );
  return bytesToHex(new Uint8Array(bits));
}

async function createPasswordRecord(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHex = bytesToHex(salt);
  const hashHex = await hashPassword(password, saltHex);
  return { saltHex, hashHex };
}

async function verifyPassword(password, saltHex, expectedHash) {
  const actualHash = await hashPassword(password, saltHex);
  return crypto.timingSafeEqual
    ? crypto.timingSafeEqual(new TextEncoder().encode(actualHash), new TextEncoder().encode(expectedHash))
    : actualHash === expectedHash;
}

function createSessionToken() {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(32)));
}

function computeReadinessScore(tasks) {
  if (!tasks.length) {
    return 0;
  }

  return Math.round((tasks.filter((task) => task.done).length / tasks.length) * 100);
}

async function ensureUserState(env, userId, email) {
  const existingLearning = await env.DB
    .prepare("SELECT user_id FROM learning_profiles WHERE user_id = ?")
    .bind(userId)
    .first();
  if (!existingLearning) {
    const learning = createDefaultLearning(email);
    await env.DB.prepare(
      `INSERT INTO learning_profiles (
        user_id, status, quiz_answers_json, answer_selections_json, passed_modules_json, docs_opened,
        reminder_dismissed, certificate_email, certificate_sent, certificate_issued_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        userId,
        learning.status,
        JSON.stringify(learning.quizAnswers),
        JSON.stringify(learning.answerSelections),
        JSON.stringify(learning.passedModules),
        0,
        0,
        learning.certificateEmail,
        0,
        "",
        new Date().toISOString(),
      )
      .run();
  }

  const existingUi = await env.DB
    .prepare("SELECT user_id FROM ui_preferences WHERE user_id = ?")
    .bind(userId)
    .first();
  if (!existingUi) {
    await env.DB.prepare(
      `INSERT INTO ui_preferences (user_id, lang, screen, onboarding_step, selected_tab, updated_at)
       VALUES (?, 'en', 'landing', 0, 'tasks', ?)`
    )
      .bind(userId, new Date().toISOString())
      .run();
  }
}

async function createSession(env, userId, requestUrl) {
  const token = createSessionToken();
  const tokenHash = await sha256Hex(token);
  const now = Date.now();
  const expiresAt = new Date(now + SESSION_DURATION_MS).toISOString();
  await env.DB.prepare(
    "INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)"
  )
    .bind(crypto.randomUUID(), userId, tokenHash, expiresAt, new Date(now).toISOString())
    .run();

  return createSessionCookie(token, requestUrl);
}

async function getAuthenticatedUser(request, env) {
  const cookies = parseCookies(request);
  const token = cookies[SESSION_COOKIE];
  if (!token) {
    return null;
  }

  const tokenHash = await sha256Hex(token);
  const session = await env.DB.prepare(
    `SELECT sessions.id, sessions.user_id, users.name, users.email
     FROM sessions
     INNER JOIN users ON users.id = sessions.user_id
     WHERE sessions.token_hash = ? AND sessions.expires_at > ?`
  )
    .bind(tokenHash, new Date().toISOString())
    .first();

  if (!session) {
    return null;
  }

  return {
    sessionId: session.id,
    user: {
      id: session.user_id,
      name: session.name,
      email: session.email,
    },
  };
}

async function bootstrapProjectState(env, userId, projectInput, tasksInput = DEFAULT_TASKS) {
  const now = new Date().toISOString();
  const projectId = crypto.randomUUID();
  const project = createDefaultProject(projectInput?.email);
  const mergedProject = { ...project, ...projectInput };
  const tasks = normalizeTasks(tasksInput);
  const readinessScore = computeReadinessScore(tasks);

  await env.DB.prepare(
    `INSERT INTO projects (
      id, owner_user_id, name, slug, project_type, description, status, data_sensitivity,
      contains_personal_data, contains_sensitive_personal_data, has_authentication, has_payments,
      has_admin_area, surface, stack_summary, ai_provider_strategy, ui_foundation_choice,
      ui_foundation_reason, success_definition, implementation_ready_definition, milestone_definition,
      readiness_score, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      projectId,
      userId,
      mergedProject.name,
      slugify(mergedProject.name),
      mergedProject.type,
      mergedProject.problem,
      "active",
      mergedProject.personalData === "yes" || mergedProject.sensitiveData === "yes" ? "confidential" : "internal",
      mergedProject.personalData === "yes" ? 1 : 0,
      mergedProject.sensitiveData === "yes" ? 1 : 0,
      mergedProject.authentication === "yes" ? 1 : 0,
      mergedProject.payments === "yes" ? 1 : 0,
      mergedProject.adminArea === "yes" ? 1 : 0,
      mergedProject.surface,
      mergedProject.stack,
      mergedProject.aiUsage,
      mergedProject.uiFoundation,
      mergedProject.uiReason,
      mergedProject.problem,
      mergedProject.implementationReady,
      mergedProject.milestone,
      readinessScore,
      now,
      now,
    )
    .run();

  const stageStatements = STAGE_DEFINITIONS.map((stage) => {
    let status = "locked";
    let progress = 0;
    let gateStatus = "pending";
    let unlockedAt = null;
    let completedAt = null;

    if (stage.key === "briefing" || stage.key === "prd" || stage.key === "productSpec") {
      status = "completed";
      progress = 100;
      gateStatus = "passed";
      unlockedAt = now;
      completedAt = now;
    } else if (stage.key === "technicalSpec") {
      status = readinessScore === 100 ? "completed" : "in-progress";
      progress = readinessScore;
      gateStatus = readinessScore === 100 ? "passed" : "open";
      unlockedAt = now;
      completedAt = readinessScore === 100 ? now : null;
    } else if (stage.key === "security" && readinessScore === 100) {
      status = "in-progress";
      gateStatus = "open";
      unlockedAt = now;
    }

    return env.DB.prepare(
      `INSERT INTO stages (
        id, project_id, stage_key, title, order_index, status, completion_percent,
        gate_status, unlocked_at, completed_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      crypto.randomUUID(),
      projectId,
      stage.key,
      stage.title,
      stage.order,
      status,
      progress,
      gateStatus,
      unlockedAt,
      completedAt,
    );
  });

  const taskStatements = tasks.map((task) =>
    env.DB.prepare(
      `INSERT INTO tasks (
        id, project_id, task_key, title, description, task_type, required,
        status, xp_reward, created_at, completed_at
      ) VALUES (?, ?, ?, ?, ?, 'checklist', 1, ?, ?, ?, ?)`
    ).bind(
      crypto.randomUUID(),
      projectId,
      task.id,
      task.title,
      task.title,
      task.done ? "completed" : "pending",
      task.reward,
      now,
      task.done ? now : null,
    )
  );

  await env.DB.batch([...stageStatements, ...taskStatements]);

  return projectId;
}

async function getProjectRecord(env, userId) {
  return env.DB.prepare(
    `SELECT *
     FROM projects
     WHERE owner_user_id = ?
     ORDER BY created_at DESC
     LIMIT 1`
  )
    .bind(userId)
    .first();
}

function projectFromRecord(record) {
  if (!record) {
    return createDefaultProject();
  }

  return {
    name: record.name,
    type: record.project_type,
    personalData: record.contains_personal_data ? "yes" : "no",
    sensitiveData: record.contains_sensitive_personal_data ? "yes" : "no",
    authentication: record.has_authentication ? "yes" : "no",
    payments: record.has_payments ? "yes" : "no",
    adminArea: record.has_admin_area ? "yes" : "no",
    surface: record.surface || "web",
    stack: record.stack_summary || "next",
    aiUsage: record.ai_provider_strategy || "both",
    uiFoundation: record.ui_foundation_choice || "hybrid",
    uiReason: record.ui_foundation_reason || "",
    problem: record.description || "",
    implementationReady: record.implementation_ready_definition || "",
    milestone: record.milestone_definition || "",
    email: "",
  };
}

async function getTasks(env, projectId) {
  if (!projectId) {
    return normalizeTasks(DEFAULT_TASKS);
  }

  const records = await env.DB.prepare(
    `SELECT task_key, xp_reward, status
     FROM tasks
     WHERE project_id = ?
     ORDER BY created_at ASC`
  )
    .bind(projectId)
    .all();

  if (!records.results.length) {
    return DEFAULT_TASKS;
  }

  return normalizeTasks(
    records.results.map((task) => ({
      id: task.task_key,
      reward: task.xp_reward,
      done: task.status === "completed",
    })),
  );
}

async function getStages(env, projectId, readinessScore) {
  if (!projectId) {
    return STAGE_DEFINITIONS.map((stage) => {
      if (stage.key === "briefing" || stage.key === "prd" || stage.key === "productSpec") {
        return { id: stage.order, key: stage.key, status: "completed", progress: 100 };
      }
      if (stage.key === "technicalSpec") {
        return { id: stage.order, key: stage.key, status: "in-progress", progress: readinessScore };
      }
      return { id: stage.order, key: stage.key, status: "locked", progress: 0 };
    });
  }

  const records = await env.DB.prepare(
    `SELECT stage_key, order_index, status, completion_percent
     FROM stages
     WHERE project_id = ?
     ORDER BY order_index ASC`
  )
    .bind(projectId)
    .all();

  return records.results.map((stage) => ({
    id: stage.order_index,
    key: stage.stage_key,
    status: stage.status,
    progress: stage.completion_percent,
  }));
}

async function getLearning(env, userId, email) {
  const record = await env.DB.prepare(
    `SELECT status, track, module_index, quiz_answers_json, answer_selections_json, passed_modules_json,
            docs_opened, reminder_dismissed, certificate_email, certificate_sent, certificate_issued_at
     FROM learning_profiles
     WHERE user_id = ?`
  )
    .bind(userId)
    .first();

  if (!record) {
    return createDefaultLearning(email);
  }

  return {
    status: record.status,
    quizAnswers: JSON.parse(record.quiz_answers_json || "{}"),
    track: record.track || null,
    moduleIndex: record.module_index || 0,
    answerSelections: JSON.parse(record.answer_selections_json || "{}"),
    passedModules: JSON.parse(record.passed_modules_json || "[]"),
    docsOpened: Boolean(record.docs_opened),
    reminderDismissed: Boolean(record.reminder_dismissed),
    certificateEmail: record.certificate_email || email,
    certificateSent: Boolean(record.certificate_sent),
    certificateIssuedAt: record.certificate_issued_at || "",
    certificateError: "",
  };
}

async function getUiPreferences(env, userId) {
  const record = await env.DB.prepare(
    `SELECT lang, screen, onboarding_step, selected_tab
     FROM ui_preferences
     WHERE user_id = ?`
  )
    .bind(userId)
    .first();

  return {
    lang: record?.lang || "en",
    screen: record?.screen || "landing",
    onboardingStep: record?.onboarding_step || 0,
    selectedTab: record?.selected_tab || "tasks",
  };
}

async function buildAppState(env, user) {
  await ensureUserState(env, user.id, user.email);

  const projectRecord = await getProjectRecord(env, user.id);
  const projectId = projectRecord?.id || null;
  const tasks = await getTasks(env, projectId);
  const readinessScore = computeReadinessScore(tasks);
  const learning = await getLearning(env, user.id, user.email);
  const ui = await getUiPreferences(env, user.id);

  const project = projectRecord
    ? { ...projectFromRecord(projectRecord), email: learning.certificateEmail || user.email }
    : createDefaultProject(user.email);

  const stages = await getStages(env, projectId, readinessScore);

  return {
    user,
    hasProject: Boolean(projectRecord),
    project,
    tasks,
    learning,
    ui,
    stages,
  };
}

async function upsertProject(env, userId, project, tasks) {
  const now = new Date().toISOString();
  const existing = await getProjectRecord(env, userId);
  const normalizedTasks = normalizeTasks(tasks);
  const readinessScore = computeReadinessScore(normalizedTasks);
  const mergedProject = { ...createDefaultProject(project.email), ...project };

  if (!existing) {
    return bootstrapProjectState(env, userId, mergedProject, normalizedTasks);
  }

  await env.DB.prepare(
    `UPDATE projects
     SET name = ?, slug = ?, project_type = ?, description = ?, data_sensitivity = ?,
         contains_personal_data = ?, contains_sensitive_personal_data = ?, has_authentication = ?,
         has_payments = ?, has_admin_area = ?, surface = ?, stack_summary = ?, ai_provider_strategy = ?,
         ui_foundation_choice = ?, ui_foundation_reason = ?, success_definition = ?,
         implementation_ready_definition = ?, milestone_definition = ?, readiness_score = ?, updated_at = ?
     WHERE id = ?`
  )
    .bind(
      mergedProject.name,
      slugify(mergedProject.name),
      mergedProject.type,
      mergedProject.problem,
      mergedProject.personalData === "yes" || mergedProject.sensitiveData === "yes" ? "confidential" : "internal",
      mergedProject.personalData === "yes" ? 1 : 0,
      mergedProject.sensitiveData === "yes" ? 1 : 0,
      mergedProject.authentication === "yes" ? 1 : 0,
      mergedProject.payments === "yes" ? 1 : 0,
      mergedProject.adminArea === "yes" ? 1 : 0,
      mergedProject.surface,
      mergedProject.stack,
      mergedProject.aiUsage,
      mergedProject.uiFoundation,
      mergedProject.uiReason,
      mergedProject.problem,
      mergedProject.implementationReady,
      mergedProject.milestone,
      readinessScore,
      now,
      existing.id,
    )
    .run();

  const taskStatements = normalizedTasks.map((task) =>
    env.DB.prepare(
      `UPDATE tasks
       SET status = ?, xp_reward = ?, completed_at = ?
       WHERE project_id = ? AND task_key = ?`
    ).bind(task.done ? "completed" : "pending", task.reward, task.done ? now : null, existing.id, task.id)
  );

  const stageStatements = STAGE_DEFINITIONS.map((stage) => {
    let status = "locked";
    let progress = 0;
    let gateStatus = "pending";
    let completedAt = null;
    let unlockedAt = null;

    if (stage.key === "briefing" || stage.key === "prd" || stage.key === "productSpec") {
      status = "completed";
      progress = 100;
      gateStatus = "passed";
      unlockedAt = now;
      completedAt = now;
    } else if (stage.key === "technicalSpec") {
      status = readinessScore === 100 ? "completed" : "in-progress";
      progress = readinessScore;
      gateStatus = readinessScore === 100 ? "passed" : "open";
      unlockedAt = now;
      completedAt = readinessScore === 100 ? now : null;
    } else if (stage.key === "security" && readinessScore === 100) {
      status = "in-progress";
      gateStatus = "open";
      unlockedAt = now;
    }

    return env.DB.prepare(
      `UPDATE stages
       SET status = ?, completion_percent = ?, gate_status = ?, unlocked_at = ?, completed_at = ?
       WHERE project_id = ? AND stage_key = ?`
    ).bind(status, progress, gateStatus, unlockedAt, completedAt, existing.id, stage.key);
  });

  await env.DB.batch([...taskStatements, ...stageStatements]);

  return existing.id;
}

async function upsertLearning(env, userId, learning) {
  const now = new Date().toISOString();
  await env.DB.prepare(
    `UPDATE learning_profiles
     SET status = ?, track = ?, module_index = ?, quiz_answers_json = ?, answer_selections_json = ?,
         passed_modules_json = ?, docs_opened = ?, reminder_dismissed = ?, certificate_email = ?,
         certificate_sent = ?, certificate_issued_at = ?, updated_at = ?
     WHERE user_id = ?`
  )
    .bind(
      learning.status,
      learning.track,
      learning.moduleIndex,
      JSON.stringify(learning.quizAnswers || {}),
      JSON.stringify(learning.answerSelections || {}),
      JSON.stringify(learning.passedModules || []),
      learning.docsOpened ? 1 : 0,
      learning.reminderDismissed ? 1 : 0,
      learning.certificateEmail,
      learning.certificateSent ? 1 : 0,
      learning.certificateIssuedAt || "",
      now,
      userId,
    )
    .run();
}

async function upsertUiPreferences(env, userId, ui) {
  const now = new Date().toISOString();
  await env.DB.prepare(
    `UPDATE ui_preferences
     SET lang = ?, screen = ?, onboarding_step = ?, selected_tab = ?, updated_at = ?
     WHERE user_id = ?`
  )
    .bind(ui.lang || "en", ui.screen || "landing", ui.onboardingStep || 0, ui.selectedTab || "tasks", now, userId)
    .run();
}

async function handleRegister(request, env) {
  const body = await parseJson(request);
  if (!body) {
    return errorResponse("Invalid JSON body.");
  }

  const name = body.name?.trim();
  const email = normalizeEmail(body.email || "");
  const password = body.password || "";

  if (!name || !email || password.length < 8) {
    return errorResponse("Name, valid email, and password with at least 8 characters are required.");
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (existing) {
    return errorResponse("An account with this e-mail already exists.", 409);
  }

  const { saltHex, hashHex } = await createPasswordRecord(password);
  const userId = crypto.randomUUID();
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO users (id, name, email, password_hash, password_salt, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(userId, name, email, hashHex, saltHex, now, now)
    .run();

  await ensureUserState(env, userId, email);

  const sessionCookie = await createSession(env, userId, request.url);
  const response = json({
    user: { id: userId, name, email },
  });
  response.headers.append("Set-Cookie", sessionCookie);
  return response;
}

async function handleLogin(request, env) {
  const body = await parseJson(request);
  if (!body) {
    return errorResponse("Invalid JSON body.");
  }

  const email = normalizeEmail(body.email || "");
  const password = body.password || "";

  if (!email || !password) {
    return errorResponse("E-mail and password are required.");
  }

  const user = await env.DB.prepare(
    "SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?"
  )
    .bind(email)
    .first();

  if (!user) {
    return errorResponse("Invalid credentials.", 401);
  }

  const passwordOk = await verifyPassword(password, user.password_salt, user.password_hash);
  if (!passwordOk) {
    return errorResponse("Invalid credentials.", 401);
  }

  await ensureUserState(env, user.id, user.email);

  const sessionCookie = await createSession(env, user.id, request.url);
  const response = json({
    user: { id: user.id, name: user.name, email: user.email },
  });
  response.headers.append("Set-Cookie", sessionCookie);
  return response;
}

async function handleLogout(request, env) {
  const auth = await getAuthenticatedUser(request, env);
  const response = json({ ok: true });
  response.headers.append("Set-Cookie", createClearSessionCookie(request.url));

  if (auth) {
    await env.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(auth.sessionId).run();
  }

  return response;
}

async function handleGetSession(request, env) {
  const auth = await getAuthenticatedUser(request, env);
  if (!auth) {
    return errorResponse("Unauthorized.", 401);
  }

  return json({ user: auth.user });
}

async function handleGetAppState(request, env) {
  const auth = await getAuthenticatedUser(request, env);
  if (!auth) {
    return errorResponse("Unauthorized.", 401);
  }

  return json(await buildAppState(env, auth.user));
}

async function handlePutAppState(request, env) {
  const auth = await getAuthenticatedUser(request, env);
  if (!auth) {
    return errorResponse("Unauthorized.", 401);
  }

  const body = await parseJson(request);
  if (!body) {
    return errorResponse("Invalid JSON body.");
  }

  await ensureUserState(env, auth.user.id, auth.user.email);

  const tasks = Array.isArray(body.tasks) && body.tasks.length ? normalizeTasks(body.tasks) : normalizeTasks(DEFAULT_TASKS);
  const project = body.project ? { ...createDefaultProject(auth.user.email), ...body.project } : createDefaultProject(auth.user.email);
  project.email = project.email || auth.user.email;

  await upsertProject(env, auth.user.id, project, tasks);

  if (body.learning) {
    await upsertLearning(env, auth.user.id, {
      ...createDefaultLearning(project.email),
      ...body.learning,
      certificateEmail: body.learning.certificateEmail || project.email || auth.user.email,
    });
  }

  if (body.ui) {
    await upsertUiPreferences(env, auth.user.id, body.ui);
  }

  return json(await buildAppState(env, auth.user));
}

async function handleRequest(request, env) {
  const url = new URL(request.url);

  if (url.pathname === "/api/health") {
    return json({ ok: true, runtime: "cloudflare-workers" });
  }

  if (request.method === "POST" && url.pathname === "/api/auth/register") {
    return handleRegister(request, env);
  }

  if (request.method === "POST" && url.pathname === "/api/auth/login") {
    return handleLogin(request, env);
  }

  if (request.method === "POST" && url.pathname === "/api/auth/logout") {
    return handleLogout(request, env);
  }

  if (request.method === "GET" && url.pathname === "/api/auth/session") {
    return handleGetSession(request, env);
  }

  if (request.method === "GET" && url.pathname === "/api/app-state") {
    return handleGetAppState(request, env);
  }

  if (request.method === "PUT" && url.pathname === "/api/app-state") {
    return handlePutAppState(request, env);
  }

  if (url.pathname.startsWith("/api/")) {
    return errorResponse("Not found.", 404);
  }

  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request, env) {
    try {
      return await handleRequest(request, env);
    } catch (error) {
      console.error(error);
      return errorResponse("Internal server error.", 500);
    }
  },
};
