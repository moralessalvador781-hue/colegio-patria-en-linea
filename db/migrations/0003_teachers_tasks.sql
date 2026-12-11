-- Colegio Patria en Línea — migración 0003: panel de profes y tareas tipo Drive.
-- Cada profesor real entra con su usuario y su PIN, y sube tareas y
-- actividades para sus alumnos. Las tareas se guardan como archivos en
-- carpetas por materia y tema (como Drive): subir, crear carpeta,
-- renombrar y eliminar. La dirección general es 100% de Salvador: el
-- panel del creador es solo suyo y los profes solo ven sus propias tareas.

CREATE TABLE IF NOT EXISTS teachers (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  subject TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  session_token TEXT,
  session_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS task_folders (
  id SERIAL PRIMARY KEY,
  teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  parent_id INTEGER REFERENCES task_folders(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS task_files (
  id SERIAL PRIMARY KEY,
  folder_id INTEGER NOT NULL REFERENCES task_folders(id) ON DELETE CASCADE,
  teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mime TEXT NOT NULL DEFAULT 'application/octet-stream',
  size_bytes INTEGER NOT NULL DEFAULT 0,
  storage_path TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
