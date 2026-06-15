CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  project_type TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL,
  data_sensitivity TEXT NOT NULL,
  contains_personal_data INTEGER NOT NULL DEFAULT 0,
  contains_sensitive_personal_data INTEGER NOT NULL DEFAULT 0,
  has_authentication INTEGER NOT NULL DEFAULT 0,
  has_payments INTEGER NOT NULL DEFAULT 0,
  has_admin_area INTEGER NOT NULL DEFAULT 0,
  surface TEXT NOT NULL,
  stack_summary TEXT NOT NULL,
  ai_provider_strategy TEXT NOT NULL,
  ui_foundation_choice TEXT NOT NULL,
  ui_foundation_reason TEXT NOT NULL,
  success_definition TEXT NOT NULL,
  implementation_ready_definition TEXT NOT NULL,
  milestone_definition TEXT NOT NULL,
  readiness_score INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_projects_owner_user_id ON projects(owner_user_id);

CREATE TABLE IF NOT EXISTS stages (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  stage_key TEXT NOT NULL,
  title TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  status TEXT NOT NULL,
  completion_percent INTEGER NOT NULL DEFAULT 0,
  gate_status TEXT NOT NULL,
  unlocked_at TEXT,
  completed_at TEXT,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_stages_project_stage_key ON stages(project_id, stage_key);

CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  task_key TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  task_type TEXT NOT NULL,
  required INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  completed_at TEXT,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_tasks_project_task_key ON tasks(project_id, task_key);

CREATE TABLE IF NOT EXISTS learning_profiles (
  user_id TEXT PRIMARY KEY,
  status TEXT NOT NULL,
  track TEXT,
  module_index INTEGER NOT NULL DEFAULT 0,
  quiz_answers_json TEXT NOT NULL,
  answer_selections_json TEXT NOT NULL,
  passed_modules_json TEXT NOT NULL,
  docs_opened INTEGER NOT NULL DEFAULT 0,
  reminder_dismissed INTEGER NOT NULL DEFAULT 0,
  certificate_email TEXT NOT NULL,
  certificate_sent INTEGER NOT NULL DEFAULT 0,
  certificate_issued_at TEXT,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ui_preferences (
  user_id TEXT PRIMARY KEY,
  lang TEXT NOT NULL DEFAULT 'en',
  screen TEXT NOT NULL DEFAULT 'landing',
  onboarding_step INTEGER NOT NULL DEFAULT 0,
  selected_tab TEXT NOT NULL DEFAULT 'tasks',
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
