// Cliente HTTP de Colegio Patria en Línea (habla con /api del servidor).
export interface Student {
  id: number;
  name: string;
  level: string;
  grade: string;
  createdAt: string;
}

export interface ResultRow {
  id: number;
  studentId: number;
  lessonKey: string;
  kind: string;
  score: number | null;
  completed: boolean;
  createdAt: string;
}

export interface SaleState {
  ok: boolean;
  saleMode: boolean;
  prices: { class: number; monthly: number; annual: number };
  whatsapp: string;
  clabe: string | null;
  stripeLinkClass: string | null;
  stripeLinkMonthly: string | null;
  stripeLinkAnnual: string | null;
  hasPin: boolean;
  isCreator?: boolean;
  students?: Student[];
  results?: ResultRow[];
  error?: string;
}

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const data = (await res.json()) as T & { ok?: boolean; error?: string };
  if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`);
  return data;
}

export const api = {
  state: (code?: string, pin?: string) => {
    const q = new URLSearchParams();
    if (code) q.set("code", code);
    if (pin) q.set("pin", pin);
    return req<SaleState>(`/api/state?${q.toString()}`);
  },
  createStudent: (name: string, level: string, grade: string) =>
    req<{ ok: true; student: Student }>("/api/students", { method: "POST", body: JSON.stringify({ name, level, grade }) }),
  updateStudent: (id: number, patch: Partial<Pick<Student, "name" | "level" | "grade">>) =>
    req<{ ok: true; student: Student }>(`/api/students/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  deleteStudent: (id: number) => req<{ ok: true }>(`/api/students/${id}`, { method: "DELETE" }),
  saveResult: (studentId: number, lessonKey: string, kind: string, score: number | null, completed: boolean) =>
    req<{ ok: true; result: ResultRow }>("/api/results", { method: "POST", body: JSON.stringify({ studentId, lessonKey, kind, score, completed }) }),
  clearResults: (studentId: number) =>
    req<{ ok: true }>("/api/results/clear", { method: "POST", body: JSON.stringify({ studentId }) }),
  askTeacher: (subject: string, question: string) =>
    req<{ ok: true; answer: string }>("/api/teacher/ask", { method: "POST", body: JSON.stringify({ subject, question }) }),
  reportPayment: (email: string, studentName: string, kind: "class" | "monthly", method: "spei" | "stripe") =>
    req<{ ok: true; folio: string; amount: number; concept: string; clabe: string | null; stripeLink: string | null; message: string }>(
      "/api/payments/report",
      { method: "POST", body: JSON.stringify({ email, studentName, kind, method }) },
    ),
  paymentStatus: (folio: string, email: string) =>
    req<{ ok: true; status: string; kind: string; amount: number; accessCode: string | null }>(
      `/api/payments/status?folio=${encodeURIComponent(folio)}&email=${encodeURIComponent(email)}`,
    ),
  paymentsByEmail: (email: string) =>
    req<{
      ok: true;
      payments: { folio: string; kind: string; amount: number; status: string; accessCode: string | null }[];
      codes: { code: string; kind: string; expiresAt: string | null; firstUsedAt: string | null }[];
    }>(`/api/payments/by-email?email=${encodeURIComponent(email)}`),
  checkAccess: (code: string, pin?: string) => {
    const q = new URLSearchParams({ code });
    if (pin) q.set("pin", pin);
    return req<{ ok: true; kind: string; access: boolean; expiresAt?: string | null; expired?: boolean; firstUse?: boolean }>(
      `/api/access/check?${q.toString()}`,
    );
  },
  creatorStats: (pin: string) =>
    req<{
      ok: true;
      students: number;
      paymentsTotal: number;
      paymentsConfirmed: number;
      paymentsPending: number;
      pendingPayments: { folio: string; email: string; studentName: string | null; kind: string; amount: number; method: string | null }[];
      unprocessedNotices: { amountMxn: number; senderName: string; concept: string; bankReference: string; trackingKey: string }[];
      saleMode: boolean;
      hasClabe: boolean;
      hasStripeLinks: boolean;
    }>(`/api/creator/stats?pin=${encodeURIComponent(pin)}`),
  decidePayment: (pin: string, folio: string, decision: "confirm" | "reject") =>
    req<{ ok: true; code?: string; status?: string }>("/api/payments/decide", { method: "POST", body: JSON.stringify({ pin, folio, decision }) }),
  saveSaleSettings: (body: Record<string, unknown>) =>
    req<{ ok: true; saleMode: boolean; hasClabe: boolean; hasStripeLinks: boolean }>("/api/creator/sale-settings", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  // --- Panel de profes y biblioteca virtual ---
  teacherLogin: (username: string, pin: string) =>
    req<{ ok: true; token: string; teacher: { id: number; username: string; name: string; subject: string } }>("/api/teachers/login", {
      method: "POST",
      body: JSON.stringify({ username, pin }),
    }),
  listTeachers: (pin: string) =>
    req<{ ok: true; teachers: { id: number; username: string; name: string; subject: string; createdAt: string }[] }>(
      `/api/creator/teachers?pin=${encodeURIComponent(pin)}`,
    ),
  createTeacher: (pin: string, username: string, name: string, subject: string, teacherPin: string) =>
    req<{ ok: true; teacher: { id: number; username: string; name: string; subject: string } }>("/api/creator/teachers", {
      method: "POST",
      body: JSON.stringify({ pin, username, name, subject, teacherPin }),
    }),
  deleteTeacher: (pin: string, id: number) =>
    req<{ ok: true }>(`/api/creator/teachers/${id}?pin=${encodeURIComponent(pin)}`, { method: "DELETE" }),
  listTasks: (code?: string, token?: string, subject?: string) => {
    const q = new URLSearchParams();
    if (code) q.set("code", code);
    if (token) q.set("token", token);
    if (subject) q.set("subject", subject);
    return req<{
      ok: true;
      folders: {
        folder: { id: number; subject: string; topic: string; name: string; parentId: number | null };
        files: { id: number; name: string; mime: string; sizeBytes: number; createdAt: string }[];
      }[];
    }>(`/api/tasks?${q.toString()}`);
  },
  createFolder: (token: string, name: string, subject: string, topic: string, parentId: number | null = null) =>
    req<{ ok: true; folder: { id: number; subject: string; topic: string; name: string; parentId: number | null } }>("/api/teachers/folders", {
      method: "POST",
      headers: { "x-teacher-token": token },
      body: JSON.stringify({ name, subject, topic, parentId }),
    }),
  renameFolder: (token: string, id: number, name: string) =>
    req<{ ok: true }>(`/api/teachers/folders/${id}/rename`, {
      method: "POST",
      headers: { "x-teacher-token": token },
      body: JSON.stringify({ name }),
    }),
  deleteFolder: (token: string, id: number) =>
    req<{ ok: true }>(`/api/teachers/folders/${id}`, { method: "DELETE", headers: { "x-teacher-token": token } }),
  uploadFile: (token: string, folderId: number, name: string, mime: string, contentBase64: string) =>
    req<{ ok: true; file: { id: number; name: string; mime: string; sizeBytes: number } }>("/api/teachers/files", {
      method: "POST",
      headers: { "x-teacher-token": token },
      body: JSON.stringify({ folderId, name, mime, contentBase64 }),
    }),
  renameFile: (token: string, id: number, name: string) =>
    req<{ ok: true }>(`/api/teachers/files/${id}/rename`, {
      method: "POST",
      headers: { "x-teacher-token": token },
      body: JSON.stringify({ name }),
    }),
  deleteFile: (token: string, id: number) =>
    req<{ ok: true }>(`/api/teachers/files/${id}`, { method: "DELETE", headers: { "x-teacher-token": token } }),
};
