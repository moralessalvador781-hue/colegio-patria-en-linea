// Colegio Patria en Línea — esquema de base de datos (Drizzle ORM + Postgres/Neon).
// Refleja las 17 acciones de la app original.
import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

// Alumno inscrito: nombre, nivel (primaria/secundaria/preparatoria) y grado.
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  level: text("level").notNull(), // primaria | secundaria | preparatoria
  grade: text("grade").notNull(), // 1o-6o primaria, 1o-3o secundaria, 1o-6o semestre prepa
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Resultado guardado de una lección, práctica, repaso o examen de preparación.
export const results = pgTable("results", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").references(() => students.id).notNull(),
  lessonKey: text("lesson_key").notNull(), // p. ej. "secundaria-2-matematicas-fracciones"
  kind: text("kind").notNull(), // lesson | practice | review | exam
  score: integer("score"), // puntaje del examen (15 preguntas), null si es lección
  completed: boolean("completed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Pago reportado por un alumno: clase suelta $189 o mensualidad $849.
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  folio: text("folio").notNull().unique(),
  email: text("email").notNull(),
  studentName: text("student_name"),
  kind: text("kind").notNull(), // class | monthly
  amount: integer("amount").notNull(), // 18900 o 84900 centavos (o 189 / 849 MXN)
  method: text("method"), // spei | stripe
  status: text("status").notNull().default("pending"), // pending | confirmed | rejected
  accessCode: text("access_code"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Código de acceso: clase suelta (ventana 24 h) o mensualidad (prueba 24 h + vigencia).
export const accessCodes = pgTable("access_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  email: text("email").notNull(),
  kind: text("kind").notNull(), // class | monthly
  expiresAt: timestamp("expires_at"),
  firstUsedAt: timestamp("first_used_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Configuración de venta del creador (una sola fila). El PIN se guarda con hash,
// nunca en claro. La primera vez se crea el PIN.
export const saleSettings = pgTable("sale_settings", {
  id: serial("id").primaryKey(),
  clabe: text("clabe"),
  stripeLinkClass: text("stripe_link_class"), // enlace de pago $189
  stripeLinkMonthly: text("stripe_link_monthly"), // enlace de pago $849
  whatsapp: text("whatsapp"),
  saleMode: boolean("sale_mode").default(false).notNull(),
  creatorPinHash: text("creator_pin_hash"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
