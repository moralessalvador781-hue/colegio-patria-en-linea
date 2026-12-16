// Colegio Patria en Línea — capa de datos.
// Dos implementaciones del mismo contrato:
//   - PgStore: Postgres en Neon (producción en Render, DATABASE_URL).
//   - MemoryStore: en memoria, solo cuando no hay DATABASE_URL
//     (desarrollo y pruebas locales; se anuncia en el log al arrancar).
// Las rutas usan solo este contrato, así que el comportamiento es el
// mismo con o sin base de datos.
import pg from "pg";

export type Student = {
  id: number;
  name: string;
  level: string;
  grade: string;
  createdAt: string;
};

export type ResultRow = {
  id: number;
  studentId: number;
  lessonKey: string;
  kind: string; // lesson | practice | review | exam
  score: number | null;
  completed: boolean;
  createdAt: string;
};

export type Payment = {
  id: number;
  folio: string;
  email: string;
  studentName: string | null;
  kind: string; // class | monthly
  amount: number; // MXN enteros (240 clase / 249 mes / 1999 año)
  method: string | null; // spei | stripe
  status: string; // pending | confirmed | rejected
  accessCode: string | null;
  createdAt: string;
};

export type AccessCode = {
  id: number;
  code: string;
  email: string;
  kind: string; // class | monthly
  expiresAt: string | null;
  firstUsedAt: string | null;
  createdAt: string;
};

export type SaleSettings = {
  id: number;
  clabe: string | null;
  stripeLinkClass: string | null;
  stripeLinkMonthly: string | null;
  whatsapp: string | null;
  saleMode: boolean;
  creatorPinHash: string | null;
  updatedAt: string;
};

export type BankNotice = {
  id: number;
  messageId: string;
  amountMxn: number;
  concept: string;
  senderName: string;
  bankReference: string;
  trackingKey: string;
  movementId: string;
  processed: boolean;
  createdAt: string;
};

// Profesor real (panel de profes): entra con usuario y PIN, sube tareas.
export type TeacherAccount = {
  id: number;
  username: string;
  name: string;
  subject: string;
  createdAt: string;
};

// Carpeta de tareas (por materia y tema), como Drive.
export type TaskFolder = {
  id: number;
  teacherId: number;
  subject: string;
  topic: string;
  name: string;
  parentId: number | null;
  createdAt: string;
};

// Archivo de tarea subido por un profesor.
export type TaskFile = {
  id: number;
  folderId: number;
  teacherId: number;
  name: string;
  mime: string;
  sizeBytes: number;
  storagePath: string;
  createdAt: string;
};

export interface Store {
  readonly kind: "pg" | "memory";
  init(): Promise<void>;
  // Alumnos
  createStudent(name: string, level: string, grade: string): Promise<Student>;
  updateStudent(id: number, patch: Partial<Pick<Student, "name" | "level" | "grade">>): Promise<Student | null>;
  deleteStudent(id: number): Promise<boolean>;
  getStudent(id: number): Promise<Student | null>;
  listStudents(): Promise<Student[]>;
  // Resultados
  saveResult(studentId: number, lessonKey: string, kind: string, score: number | null, completed: boolean): Promise<ResultRow>;
  listResults(studentId: number): Promise<ResultRow[]>;
  clearResults(studentId: number): Promise<void>;
  // Pagos
  createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment>;
  getPaymentByFolio(folio: string): Promise<Payment | null>;
  listPaymentsByEmail(email: string): Promise<Payment[]>;
  listPayments(status?: string): Promise<Payment[]>;
  updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null>;
  // Códigos de acceso
  createAccessCode(code: string, email: string, kind: string, expiresAt: string | null): Promise<AccessCode>;
  getAccessCode(code: string): Promise<AccessCode | null>;
  markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void>;
  listAccessCodesByEmail(email: string): Promise<AccessCode[]>;
  // Configuración de venta
  getSaleSettings(): Promise<SaleSettings>;
  saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings>;
  // Avisos SPEI (para no procesar dos veces el mismo correo)
  getBankNotice(messageId: string): Promise<BankNotice | null>;
  saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice>;
  markBankNoticeProcessed(id: number): Promise<void>;
  listUnprocessedNotices(): Promise<BankNotice[]>;
  // Estadísticas del creador
  countStudents(): Promise<number>;
  countPayments(status?: string): Promise<number>;
  // Profesores reales (panel de profes)
  createTeacher(username: string, name: string, subject: string, pinHash: string): Promise<TeacherAccount>;
  getTeacherByUsername(username: string): Promise<(TeacherAccount & { pinHash: string }) | null>;
  getTeacherByToken(token: string): Promise<TeacherAccount | null>;
  setTeacherSession(id: number, token: string | null, expiresAt: string | null): Promise<void>;
  listTeachers(): Promise<TeacherAccount[]>;
  deleteTeacher(id: number): Promise<boolean>;
  // Carpetas y archivos de tareas (tipo Drive)
  createTaskFolder(teacherId: number, subject: string, topic: string, name: string, parentId: number | null): Promise<TaskFolder>;
  renameTaskFolder(id: number, teacherId: number, name: string): Promise<TaskFolder | null>;
  deleteTaskFolder(id: number, teacherId: number): Promise<boolean>;
  listTaskFolders(teacherId?: number): Promise<TaskFolder[]>;
  createTaskFile(folderId: number, teacherId: number, name: string, mime: string, sizeBytes: number, storagePath: string): Promise<TaskFile>;
  setTaskFilePath(id: number, storagePath: string): Promise<void>;
  renameTaskFile(id: number, teacherId: number, name: string): Promise<TaskFile | null>;
  deleteTaskFile(id: number, teacherId: number): Promise<TaskFile | null>;
  getTaskFile(id: number): Promise<TaskFile | null>;
  listTaskFiles(folderId: number): Promise<TaskFile[]>;
}

// ---------------- Implementación en memoria ----------------

function nowIso(): string {
  return new Date().toISOString();
}

class MemoryStore implements Store {
  readonly kind = "memory" as const;
  private students: Student[] = [];
  private results: ResultRow[] = [];
  private payments: Payment[] = [];
  private codes: AccessCode[] = [];
  private notices: BankNotice[] = [];
  private settings: SaleSettings = {
    id: 1,
    clabe: null,
    stripeLinkClass: null,
    stripeLinkMonthly: null,
    whatsapp: "9981838125",
    saleMode: false,
    creatorPinHash: null,
    updatedAt: nowIso(),
  };
  private seq = 1;

  async init(): Promise<void> {}
  private nextId(): number {
    return this.seq++;
  }

  async createStudent(name: string, level: string, grade: string): Promise<Student> {
    const s: Student = { id: this.nextId(), name, level, grade, createdAt: nowIso() };
    this.students.push(s);
    return s;
  }
  async updateStudent(id: number, patch: Partial<Pick<Student, "name" | "level" | "grade">>): Promise<Student | null> {
    const s = this.students.find((x) => x.id === id);
    if (!s) return null;
    Object.assign(s, patch);
    return s;
  }
  async deleteStudent(id: number): Promise<boolean> {
    const before = this.students.length;
    this.students = this.students.filter((x) => x.id !== id);
    this.results = this.results.filter((x) => x.studentId !== id);
    return this.students.length < before;
  }
  async getStudent(id: number): Promise<Student | null> {
    return this.students.find((x) => x.id === id) ?? null;
  }
  async listStudents(): Promise<Student[]> {
    return [...this.students];
  }

  async saveResult(studentId: number, lessonKey: string, kind: string, score: number | null, completed: boolean): Promise<ResultRow> {
    const r: ResultRow = { id: this.nextId(), studentId, lessonKey, kind, score, completed, createdAt: nowIso() };
    this.results.push(r);
    return r;
  }
  async listResults(studentId: number): Promise<ResultRow[]> {
    return this.results.filter((x) => x.studentId === studentId);
  }
  async clearResults(studentId: number): Promise<void> {
    this.results = this.results.filter((x) => x.studentId !== studentId);
  }

  async createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment> {
    const pay: Payment = { ...p, id: this.nextId(), status: "pending", accessCode: null, createdAt: nowIso() };
    this.payments.push(pay);
    return pay;
  }
  async getPaymentByFolio(folio: string): Promise<Payment | null> {
    return this.payments.find((x) => x.folio === folio) ?? null;
  }
  async listPaymentsByEmail(email: string): Promise<Payment[]> {
    return this.payments.filter((x) => x.email.toLowerCase() === email.toLowerCase());
  }
  async listPayments(status?: string): Promise<Payment[]> {
    return status ? this.payments.filter((x) => x.status === status) : [...this.payments];
  }
  async updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null> {
    const p = this.payments.find((x) => x.id === id);
    if (!p) return null;
    Object.assign(p, patch);
    return p;
  }

  async createAccessCode(code: string, email: string, kind: string, expiresAt: string | null): Promise<AccessCode> {
    const c: AccessCode = { id: this.nextId(), code, email, kind, expiresAt, firstUsedAt: null, createdAt: nowIso() };
    this.codes.push(c);
    return c;
  }
  async getAccessCode(code: string): Promise<AccessCode | null> {
    return this.codes.find((x) => x.code === code) ?? null;
  }
  async markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void> {
    const c = this.codes.find((x) => x.code === code);
    if (c) {
      c.firstUsedAt = firstUsedAt;
      if (expiresAt) c.expiresAt = expiresAt;
    }
  }
  async listAccessCodesByEmail(email: string): Promise<AccessCode[]> {
    return this.codes.filter((x) => x.email.toLowerCase() === email.toLowerCase());
  }

  async getSaleSettings(): Promise<SaleSettings> {
    return { ...this.settings };
  }
  async saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings> {
    Object.assign(this.settings, patch, { updatedAt: nowIso() });
    return { ...this.settings };
  }

  async getBankNotice(messageId: string): Promise<BankNotice | null> {
    return this.notices.find((x) => x.messageId === messageId) ?? null;
  }
  async saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice> {
    const row: BankNotice = { ...n, id: this.nextId(), processed: false, createdAt: nowIso() };
    this.notices.push(row);
    return row;
  }
  async markBankNoticeProcessed(id: number): Promise<void> {
    const n = this.notices.find((x) => x.id === id);
    if (n) n.processed = true;
  }
  async listUnprocessedNotices(): Promise<BankNotice[]> {
    return this.notices.filter((x) => !x.processed);
  }

  async countStudents(): Promise<number> {
    return this.students.length;
  }
  async countPayments(status?: string): Promise<number> {
    return status ? this.payments.filter((x) => x.status === status).length : this.payments.length;
  }

  // --- Profesores reales y tareas tipo Drive ---
  private teachers: (TeacherAccount & { pinHash: string; sessionToken: string | null; sessionExpiresAt: string | null })[] = [];
  private folders: TaskFolder[] = [];
  private files: TaskFile[] = [];

  async createTeacher(username: string, name: string, subject: string, pinHash: string): Promise<TeacherAccount> {
    if (this.teachers.some((x) => x.username === username)) throw new Error("Ese usuario ya existe.");
    const t = { id: this.nextId(), username, name, subject, pinHash, sessionToken: null as string | null, sessionExpiresAt: null as string | null, createdAt: nowIso() };
    this.teachers.push(t);
    const { pinHash: _p, sessionToken: _s, sessionExpiresAt: _e, ...pub } = t;
    return pub;
  }
  async getTeacherByUsername(username: string): Promise<(TeacherAccount & { pinHash: string }) | null> {
    const t = this.teachers.find((x) => x.username === username);
    if (!t) return null;
    const { sessionToken: _s, sessionExpiresAt: _e, ...rest } = t;
    return rest;
  }
  async getTeacherByToken(token: string): Promise<TeacherAccount | null> {
    const t = this.teachers.find((x) => x.sessionToken === token && x.sessionExpiresAt && new Date(x.sessionExpiresAt).getTime() > Date.now());
    if (!t) return null;
    const { pinHash: _p, sessionToken: _s, sessionExpiresAt: _e, ...pub } = t;
    return pub;
  }
  async setTeacherSession(id: number, token: string | null, expiresAt: string | null): Promise<void> {
    const t = this.teachers.find((x) => x.id === id);
    if (t) {
      t.sessionToken = token;
      t.sessionExpiresAt = expiresAt;
    }
  }
  async listTeachers(): Promise<TeacherAccount[]> {
    return this.teachers.map(({ pinHash: _p, sessionToken: _s, sessionExpiresAt: _e, ...pub }) => pub);
  }
  async deleteTeacher(id: number): Promise<boolean> {
    const before = this.teachers.length;
    this.teachers = this.teachers.filter((x) => x.id !== id);
    this.folders = this.folders.filter((x) => x.teacherId !== id);
    this.files = this.files.filter((x) => x.teacherId !== id);
    return this.teachers.length < before;
  }

  async createTaskFolder(teacherId: number, subject: string, topic: string, name: string, parentId: number | null): Promise<TaskFolder> {
    const f: TaskFolder = { id: this.nextId(), teacherId, subject, topic, name, parentId, createdAt: nowIso() };
    this.folders.push(f);
    return f;
  }
  async renameTaskFolder(id: number, teacherId: number, name: string): Promise<TaskFolder | null> {
    const f = this.folders.find((x) => x.id === id && x.teacherId === teacherId);
    if (!f) return null;
    f.name = name;
    return f;
  }
  async deleteTaskFolder(id: number, teacherId: number): Promise<boolean> {
    const f = this.folders.find((x) => x.id === id && x.teacherId === teacherId);
    if (!f) return false;
    const collect = (fid: number): number[] => {
      const kids = this.folders.filter((x) => x.parentId === fid).map((x) => x.id);
      return [fid, ...kids.flatMap(collect)];
    };
    const doomed = new Set(collect(id));
    this.folders = this.folders.filter((x) => !doomed.has(x.id));
    this.files = this.files.filter((x) => !doomed.has(x.folderId));
    return true;
  }
  async listTaskFolders(teacherId?: number): Promise<TaskFolder[]> {
    return teacherId === undefined ? [...this.folders] : this.folders.filter((x) => x.teacherId === teacherId);
  }
  async createTaskFile(folderId: number, teacherId: number, name: string, mime: string, sizeBytes: number, storagePath: string): Promise<TaskFile> {
    const f: TaskFile = { id: this.nextId(), folderId, teacherId, name, mime, sizeBytes, storagePath, createdAt: nowIso() };
    this.files.push(f);
    return f;
  }
  async setTaskFilePath(id: number, storagePath: string): Promise<void> {
    const f = this.files.find((x) => x.id === id);
    if (f) f.storagePath = storagePath;
  }
  async renameTaskFile(id: number, teacherId: number, name: string): Promise<TaskFile | null> {
    const f = this.files.find((x) => x.id === id && x.teacherId === teacherId);
    if (!f) return null;
    f.name = name;
    return f;
  }
  async deleteTaskFile(id: number, teacherId: number): Promise<TaskFile | null> {
    const idx = this.files.findIndex((x) => x.id === id && x.teacherId === teacherId);
    if (idx < 0) return null;
    const [f] = this.files.splice(idx, 1);
    return f;
  }
  async getTaskFile(id: number): Promise<TaskFile | null> {
    return this.files.find((x) => x.id === id) ?? null;
  }
  async listTaskFiles(folderId: number): Promise<TaskFile[]> {
    return this.files.filter((x) => x.folderId === folderId);
  }
}

// ---------------- Implementación Postgres ----------------

const iso = (v: unknown): string | null => (v instanceof Date ? v.toISOString() : (v as string | null));

class PgStore implements Store {
  readonly kind = "pg" as const;
  private pool: pg.Pool;

  constructor(connectionString: string) {
    this.pool = new pg.Pool({ connectionString, max: 5, ssl: { rejectUnauthorized: false } });
  }

  async init(): Promise<void> {
    // Las tablas las crea db/migrations/0001_init.sql + 0002 (npm run db:migrate).
    await this.pool.query("SELECT 1");
  }

  async createStudent(name: string, level: string, grade: string): Promise<Student> {
    const { rows } = await this.pool.query(
      "INSERT INTO students (name, level, grade) VALUES ($1,$2,$3) RETURNING id, name, level, grade, created_at",
      [name, level, grade],
    );
    const r = rows[0];
    return { id: r.id, name: r.name, level: r.level, grade: r.grade, createdAt: iso(r.created_at)! };
  }
  async updateStudent(id: number, patch: Partial<Pick<Student, "name" | "level" | "grade">>): Promise<Student | null> {
    const sets: string[] = [];
    const vals: unknown[] = [];
    (["name", "level", "grade"] as const).forEach((k) => {
      if (patch[k] !== undefined) {
        vals.push(patch[k]);
        sets.push(`${k} = $${vals.length}`);
      }
    });
    if (sets.length === 0) return this.getStudent(id);
    vals.push(id);
    const { rows } = await this.pool.query(
      `UPDATE students SET ${sets.join(", ")} WHERE id = $${vals.length} RETURNING id, name, level, grade, created_at`,
      vals,
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, name: r.name, level: r.level, grade: r.grade, createdAt: iso(r.created_at)! };
  }
  async deleteStudent(id: number): Promise<boolean> {
    const { rowCount } = await this.pool.query("DELETE FROM students WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }
  async getStudent(id: number): Promise<Student | null> {
    const { rows } = await this.pool.query("SELECT id, name, level, grade, created_at FROM students WHERE id = $1", [id]);
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, name: r.name, level: r.level, grade: r.grade, createdAt: iso(r.created_at)! };
  }
  async listStudents(): Promise<Student[]> {
    const { rows } = await this.pool.query("SELECT id, name, level, grade, created_at FROM students ORDER BY id");
    return rows.map((r) => ({ id: r.id, name: r.name, level: r.level, grade: r.grade, createdAt: iso(r.created_at)! }));
  }

  async saveResult(studentId: number, lessonKey: string, kind: string, score: number | null, completed: boolean): Promise<ResultRow> {
    const { rows } = await this.pool.query(
      "INSERT INTO results (student_id, lesson_key, kind, score, completed) VALUES ($1,$2,$3,$4,$5) RETURNING id, student_id, lesson_key, kind, score, completed, created_at",
      [studentId, lessonKey, kind, score, completed],
    );
    const r = rows[0];
    return { id: r.id, studentId: r.student_id, lessonKey: r.lesson_key, kind: r.kind, score: r.score, completed: r.completed, createdAt: iso(r.created_at)! };
  }
  async listResults(studentId: number): Promise<ResultRow[]> {
    const { rows } = await this.pool.query(
      "SELECT id, student_id, lesson_key, kind, score, completed, created_at FROM results WHERE student_id = $1 ORDER BY id",
      [studentId],
    );
    return rows.map((r) => ({ id: r.id, studentId: r.student_id, lessonKey: r.lesson_key, kind: r.kind, score: r.score, completed: r.completed, createdAt: iso(r.created_at)! }));
  }
  async clearResults(studentId: number): Promise<void> {
    await this.pool.query("DELETE FROM results WHERE student_id = $1", [studentId]);
  }

  async createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment> {
    const { rows } = await this.pool.query(
      "INSERT INTO payments (folio, email, student_name, kind, amount, method, status) VALUES ($1,$2,$3,$4,$5,$6,'pending') RETURNING id, folio, email, student_name, kind, amount, method, status, access_code, created_at",
      [p.folio, p.email, p.studentName, p.kind, p.amount, p.method],
    );
    const r = rows[0];
    return { id: r.id, folio: r.folio, email: r.email, studentName: r.student_name, kind: r.kind, amount: r.amount, method: r.method, status: r.status, accessCode: r.access_code, createdAt: iso(r.created_at)! };
  }
  async getPaymentByFolio(folio: string): Promise<Payment | null> {
    const { rows } = await this.pool.query(
      "SELECT id, folio, email, student_name, kind, amount, method, status, access_code, created_at FROM payments WHERE folio = $1",
      [folio],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, folio: r.folio, email: r.email, studentName: r.student_name, kind: r.kind, amount: r.amount, method: r.method, status: r.status, accessCode: r.access_code, createdAt: iso(r.created_at)! };
  }
  async listPaymentsByEmail(email: string): Promise<Payment[]> {
    const { rows } = await this.pool.query(
      "SELECT id, folio, email, student_name, kind, amount, method, status, access_code, created_at FROM payments WHERE lower(email) = lower($1) ORDER BY id DESC",
      [email],
    );
    return rows.map((r) => ({ id: r.id, folio: r.folio, email: r.email, studentName: r.student_name, kind: r.kind, amount: r.amount, method: r.method, status: r.status, accessCode: r.access_code, createdAt: iso(r.created_at)! }));
  }
  async listPayments(status?: string): Promise<Payment[]> {
    const { rows } = status
      ? await this.pool.query(
          "SELECT id, folio, email, student_name, kind, amount, method, status, access_code, created_at FROM payments WHERE status = $1 ORDER BY id DESC",
          [status],
        )
      : await this.pool.query(
          "SELECT id, folio, email, student_name, kind, amount, method, status, access_code, created_at FROM payments ORDER BY id DESC",
        );
    return rows.map((r) => ({ id: r.id, folio: r.folio, email: r.email, studentName: r.student_name, kind: r.kind, amount: r.amount, method: r.method, status: r.status, accessCode: r.access_code, createdAt: iso(r.created_at)! }));
  }
  async updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null> {
    const sets: string[] = [];
    const vals: unknown[] = [];
    if (patch.status !== undefined) { vals.push(patch.status); sets.push(`status = $${vals.length}`); }
    if (patch.accessCode !== undefined) { vals.push(patch.accessCode); sets.push(`access_code = $${vals.length}`); }
    if (patch.method !== undefined) { vals.push(patch.method); sets.push(`method = $${vals.length}`); }
    if (sets.length === 0) return null;
    vals.push(id);
    const { rows } = await this.pool.query(
      `UPDATE payments SET ${sets.join(", ")} WHERE id = $${vals.length} RETURNING id, folio, email, student_name, kind, amount, method, status, access_code, created_at`,
      vals,
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, folio: r.folio, email: r.email, studentName: r.student_name, kind: r.kind, amount: r.amount, method: r.method, status: r.status, accessCode: r.access_code, createdAt: iso(r.created_at)! };
  }

  async createAccessCode(code: string, email: string, kind: string, expiresAt: string | null): Promise<AccessCode> {
    const { rows } = await this.pool.query(
      "INSERT INTO access_codes (code, email, kind, expires_at) VALUES ($1,$2,$3,$4) RETURNING id, code, email, kind, expires_at, first_used_at, created_at",
      [code, email, kind, expiresAt],
    );
    const r = rows[0];
    return { id: r.id, code: r.code, email: r.email, kind: r.kind, expiresAt: iso(r.expires_at), firstUsedAt: iso(r.first_used_at), createdAt: iso(r.created_at)! };
  }
  async getAccessCode(code: string): Promise<AccessCode | null> {
    const { rows } = await this.pool.query(
      "SELECT id, code, email, kind, expires_at, first_used_at, created_at FROM access_codes WHERE code = $1",
      [code],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, code: r.code, email: r.email, kind: r.kind, expiresAt: iso(r.expires_at), firstUsedAt: iso(r.first_used_at), createdAt: iso(r.created_at)! };
  }
  async markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void> {
    await this.pool.query(
      "UPDATE access_codes SET first_used_at = COALESCE(first_used_at, $2), expires_at = COALESCE($3, expires_at) WHERE code = $1",
      [code, firstUsedAt, expiresAt],
    );
  }
  async listAccessCodesByEmail(email: string): Promise<AccessCode[]> {
    const { rows } = await this.pool.query(
      "SELECT id, code, email, kind, expires_at, first_used_at, created_at FROM access_codes WHERE lower(email) = lower($1) ORDER BY id DESC",
      [email],
    );
    return rows.map((r) => ({ id: r.id, code: r.code, email: r.email, kind: r.kind, expiresAt: iso(r.expires_at), firstUsedAt: iso(r.first_used_at), createdAt: iso(r.created_at)! }));
  }

  async getSaleSettings(): Promise<SaleSettings> {
    const { rows } = await this.pool.query(
      "SELECT id, clabe, stripe_link_class, stripe_link_monthly, whatsapp, sale_mode, creator_pin_hash, updated_at FROM sale_settings ORDER BY id LIMIT 1",
    );
    if (!rows[0]) {
      const ins = await this.pool.query(
        "INSERT INTO sale_settings (whatsapp, sale_mode) VALUES ('9981838125', false) RETURNING id, clabe, stripe_link_class, stripe_link_monthly, whatsapp, sale_mode, creator_pin_hash, updated_at",
      );
      const r = ins.rows[0];
      return { id: r.id, clabe: r.clabe, stripeLinkClass: r.stripe_link_class, stripeLinkMonthly: r.stripe_link_monthly, whatsapp: r.whatsapp, saleMode: r.sale_mode, creatorPinHash: r.creator_pin_hash, updatedAt: iso(r.updated_at)! };
    }
    const r = rows[0];
    return { id: r.id, clabe: r.clabe, stripeLinkClass: r.stripe_link_class, stripeLinkMonthly: r.stripe_link_monthly, whatsapp: r.whatsapp, saleMode: r.sale_mode, creatorPinHash: r.creator_pin_hash, updatedAt: iso(r.updated_at)! };
  }
  async saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings> {
    const cur = await this.getSaleSettings();
    const sets: string[] = [];
    const vals: unknown[] = [];
    const map: Record<string, string> = {
      clabe: "clabe",
      stripeLinkClass: "stripe_link_class",
      stripeLinkMonthly: "stripe_link_monthly",
      whatsapp: "whatsapp",
      saleMode: "sale_mode",
      creatorPinHash: "creator_pin_hash",
    };
    for (const [key, col] of Object.entries(map)) {
      const v = (patch as Record<string, unknown>)[key];
      if (v !== undefined) {
        vals.push(v);
        sets.push(`${col} = $${vals.length}`);
      }
    }
    if (sets.length > 0) {
      vals.push(cur.id);
      await this.pool.query(`UPDATE sale_settings SET ${sets.join(", ")}, updated_at = now() WHERE id = $${vals.length}`, vals);
    }
    return this.getSaleSettings();
  }

  async getBankNotice(messageId: string): Promise<BankNotice | null> {
    const { rows } = await this.pool.query(
      "SELECT id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at FROM bank_notifications WHERE message_id = $1",
      [messageId],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, messageId: r.message_id, amountMxn: r.amount_mxn, concept: r.concept, senderName: r.sender_name, bankReference: r.bank_reference, trackingKey: r.tracking_key, movementId: r.movement_id, processed: r.processed, createdAt: iso(r.created_at)! };
  }
  async saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice> {
    const { rows } = await this.pool.query(
      "INSERT INTO bank_notifications (message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at",
      [n.messageId, n.amountMxn, n.concept, n.senderName, n.bankReference, n.trackingKey, n.movementId],
    );
    const r = rows[0];
    return { id: r.id, messageId: r.message_id, amountMxn: r.amount_mxn, concept: r.concept, senderName: r.sender_name, bankReference: r.bank_reference, trackingKey: r.tracking_key, movementId: r.movement_id, processed: r.processed, createdAt: iso(r.created_at)! };
  }
  async markBankNoticeProcessed(id: number): Promise<void> {
    await this.pool.query("UPDATE bank_notifications SET processed = true WHERE id = $1", [id]);
  }
  async listUnprocessedNotices(): Promise<BankNotice[]> {
    const { rows } = await this.pool.query(
      "SELECT id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at FROM bank_notifications WHERE processed = false ORDER BY id",
    );
    return rows.map((r) => ({ id: r.id, messageId: r.message_id, amountMxn: r.amount_mxn, concept: r.concept, senderName: r.sender_name, bankReference: r.bank_reference, trackingKey: r.tracking_key, movementId: r.movement_id, processed: r.processed, createdAt: iso(r.created_at)! }));
  }

  async countStudents(): Promise<number> {
    const { rows } = await this.pool.query("SELECT COUNT(*)::int AS n FROM students");
    return rows[0].n;
  }
  async countPayments(status?: string): Promise<number> {
    const { rows } = status
      ? await this.pool.query("SELECT COUNT(*)::int AS n FROM payments WHERE status = $1", [status])
      : await this.pool.query("SELECT COUNT(*)::int AS n FROM payments");
    return rows[0].n;
  }

  // --- Profesores reales y tareas tipo Drive ---
  async createTeacher(username: string, name: string, subject: string, pinHash: string): Promise<TeacherAccount> {
    const { rows } = await this.pool.query(
      "INSERT INTO teachers (username, name, subject, pin_hash) VALUES ($1,$2,$3,$4) RETURNING id, username, name, subject, created_at",
      [username, name, subject, pinHash],
    );
    const r = rows[0];
    return { id: r.id, username: r.username, name: r.name, subject: r.subject, createdAt: iso(r.created_at)! };
  }
  async getTeacherByUsername(username: string): Promise<(TeacherAccount & { pinHash: string }) | null> {
    const { rows } = await this.pool.query(
      "SELECT id, username, name, subject, pin_hash, created_at FROM teachers WHERE username = $1",
      [username],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, username: r.username, name: r.name, subject: r.subject, pinHash: r.pin_hash, createdAt: iso(r.created_at)! };
  }
  async getTeacherByToken(token: string): Promise<TeacherAccount | null> {
    const { rows } = await this.pool.query(
      "SELECT id, username, name, subject, created_at FROM teachers WHERE session_token = $1 AND session_expires_at > now()",
      [token],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, username: r.username, name: r.name, subject: r.subject, createdAt: iso(r.created_at)! };
  }
  async setTeacherSession(id: number, token: string | null, expiresAt: string | null): Promise<void> {
    await this.pool.query("UPDATE teachers SET session_token = $2, session_expires_at = $3 WHERE id = $1", [id, token, expiresAt]);
  }
  async listTeachers(): Promise<TeacherAccount[]> {
    const { rows } = await this.pool.query("SELECT id, username, name, subject, created_at FROM teachers ORDER BY id");
    return rows.map((r) => ({ id: r.id, username: r.username, name: r.name, subject: r.subject, createdAt: iso(r.created_at)! }));
  }
  async deleteTeacher(id: number): Promise<boolean> {
    const { rowCount } = await this.pool.query("DELETE FROM teachers WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }

  async createTaskFolder(teacherId: number, subject: string, topic: string, name: string, parentId: number | null): Promise<TaskFolder> {
    const { rows } = await this.pool.query(
      "INSERT INTO task_folders (teacher_id, subject, topic, name, parent_id) VALUES ($1,$2,$3,$4,$5) RETURNING id, teacher_id, subject, topic, name, parent_id, created_at",
      [teacherId, subject, topic, name, parentId],
    );
    const r = rows[0];
    return { id: r.id, teacherId: r.teacher_id, subject: r.subject, topic: r.topic, name: r.name, parentId: r.parent_id, createdAt: iso(r.created_at)! };
  }
  async renameTaskFolder(id: number, teacherId: number, name: string): Promise<TaskFolder | null> {
    const { rows } = await this.pool.query(
      "UPDATE task_folders SET name = $3 WHERE id = $1 AND teacher_id = $2 RETURNING id, teacher_id, subject, topic, name, parent_id, created_at",
      [id, teacherId, name],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, teacherId: r.teacher_id, subject: r.subject, topic: r.topic, name: r.name, parentId: r.parent_id, createdAt: iso(r.created_at)! };
  }
  async deleteTaskFolder(id: number, teacherId: number): Promise<boolean> {
    const { rowCount } = await this.pool.query("DELETE FROM task_folders WHERE id = $1 AND teacher_id = $2", [id, teacherId]);
    return (rowCount ?? 0) > 0;
  }
  async listTaskFolders(teacherId?: number): Promise<TaskFolder[]> {
    const { rows } = teacherId === undefined
      ? await this.pool.query("SELECT id, teacher_id, subject, topic, name, parent_id, created_at FROM task_folders ORDER BY id")
      : await this.pool.query("SELECT id, teacher_id, subject, topic, name, parent_id, created_at FROM task_folders WHERE teacher_id = $1 ORDER BY id", [teacherId]);
    return rows.map((r) => ({ id: r.id, teacherId: r.teacher_id, subject: r.subject, topic: r.topic, name: r.name, parentId: r.parent_id, createdAt: iso(r.created_at)! }));
  }
  async createTaskFile(folderId: number, teacherId: number, name: string, mime: string, sizeBytes: number, storagePath: string): Promise<TaskFile> {
    const { rows } = await this.pool.query(
      "INSERT INTO task_files (folder_id, teacher_id, name, mime, size_bytes, storage_path) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, folder_id, teacher_id, name, mime, size_bytes, storage_path, created_at",
      [folderId, teacherId, name, mime, sizeBytes, storagePath],
    );
    const r = rows[0];
    return { id: r.id, folderId: r.folder_id, teacherId: r.teacher_id, name: r.name, mime: r.mime, sizeBytes: r.size_bytes, storagePath: r.storage_path, createdAt: iso(r.created_at)! };
  }
  async setTaskFilePath(id: number, storagePath: string): Promise<void> {
    await this.pool.query("UPDATE task_files SET storage_path = $2 WHERE id = $1", [id, storagePath]);
  }
  async renameTaskFile(id: number, teacherId: number, name: string): Promise<TaskFile | null> {
    const { rows } = await this.pool.query(
      "UPDATE task_files SET name = $3 WHERE id = $1 AND teacher_id = $2 RETURNING id, folder_id, teacher_id, name, mime, size_bytes, storage_path, created_at",
      [id, teacherId, name],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, folderId: r.folder_id, teacherId: r.teacher_id, name: r.name, mime: r.mime, sizeBytes: r.size_bytes, storagePath: r.storage_path, createdAt: iso(r.created_at)! };
  }
  async deleteTaskFile(id: number, teacherId: number): Promise<TaskFile | null> {
    const { rows } = await this.pool.query(
      "DELETE FROM task_files WHERE id = $1 AND teacher_id = $2 RETURNING id, folder_id, teacher_id, name, mime, size_bytes, storage_path, created_at",
      [id, teacherId],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, folderId: r.folder_id, teacherId: r.teacher_id, name: r.name, mime: r.mime, sizeBytes: r.size_bytes, storagePath: r.storage_path, createdAt: iso(r.created_at)! };
  }
  async getTaskFile(id: number): Promise<TaskFile | null> {
    const { rows } = await this.pool.query(
      "SELECT id, folder_id, teacher_id, name, mime, size_bytes, storage_path, created_at FROM task_files WHERE id = $1",
      [id],
    );
    if (!rows[0]) return null;
    const r = rows[0];
    return { id: r.id, folderId: r.folder_id, teacherId: r.teacher_id, name: r.name, mime: r.mime, sizeBytes: r.size_bytes, storagePath: r.storage_path, createdAt: iso(r.created_at)! };
  }
  async listTaskFiles(folderId: number): Promise<TaskFile[]> {
    const { rows } = await this.pool.query(
      "SELECT id, folder_id, teacher_id, name, mime, size_bytes, storage_path, created_at FROM task_files WHERE folder_id = $1 ORDER BY id",
      [folderId],
    );
    return rows.map((r) => ({ id: r.id, folderId: r.folder_id, teacherId: r.teacher_id, name: r.name, mime: r.mime, sizeBytes: r.size_bytes, storagePath: r.storage_path, createdAt: iso(r.created_at)! }));
  }
}

export function createStore(): Store {
  const url = process.env.DATABASE_URL;
  if (url) return new PgStore(url);
  console.warn("[store] Sin DATABASE_URL: usando memoria (solo desarrollo/pruebas, los datos no se guardan).");
  return new MemoryStore();
}
