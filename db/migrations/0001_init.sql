-- Colegio Patria en Línea — migración inicial (0001).
-- Equivalente SQL de db/schema.ts. Aplicar con: npm run db:migrate

CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  level TEXT NOT NULL,
  grade TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS results (
  id SERIAL PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson_key TEXT NOT NULL,
  kind TEXT NOT NULL,
  score INTEGER,
  completed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  folio TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  student_name TEXT,
  kind TEXT NOT NULL,
  amount INTEGER NOT NULL,
  method TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  access_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS access_codes (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  kind TEXT NOT NULL,
  expires_at TIMESTAMPTZ,
  first_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sale_settings (
  id SERIAL PRIMARY KEY,
  clabe TEXT,
  stripe_link_class TEXT,
  stripe_link_monthly TEXT,
  whatsapp TEXT,
  sale_mode BOOLEAN NOT NULL DEFAULT false,
  creator_pin_hash TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
