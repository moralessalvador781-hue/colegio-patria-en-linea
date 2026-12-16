// Colegio Patria en Línea — servidor Express.
// Reproduce las 17 acciones de la app original (slug instituto-nova-tech):
// alumnos, resultados, maestro virtual, pagos SPEI concepto «patria»
// y Stripe, códigos de acceso de 24 h, panel del creador y barrido
// automático de pagos por Gmail.
//
// Precios de lanzamiento (orden de Salvador, 2026-12-16):
// mensualidad $249 MXN/mes por niño, anual $1,999 MXN/año y clase
// suelta de una hora $240 MXN.
// El modo venta NO se activa solo: lo enciende el creador desde su
// panel con su PIN, su CLABE y sus enlaces de Stripe.
import express from "express";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Stripe from "stripe";
import { createStore, type Store } from "./store.js";
import { hashPin, newAccessCode, newFolio, verifyPin } from "./auth.js";
import { sendAccessCodeEmail } from "./mail.js";
import { pollSpeiNotices } from "./gmail.js";
import { askTeacher } from "./teacher.js";
import { registerTeacherRoutes } from "./teacherPanel.js";

export const CLASS_PRICE = 240;
export const MONTHLY_PRICE = 249;
export const ANNUAL_PRICE = 1999;
export const CLASS_MINUTES = 60;
export const CLASS_WINDOW_HOURS = 24;
export const MONTHLY_DAYS = 30;
export const ANNUAL_DAYS = 365;
export const WHATSAPP = "9981838125";

const app = express();
const store: Store = createStore();

// Enlaces de Stripe ya creados para la escuela (son públicos). Se usan si
// el panel del creador aún no guardó otros.
const DEFAULT_STRIPE_LINK_CLASS = "https://buy.stripe.com/28EeVcb9LfcL2Rd5z65Ne03";
const OLD_STRIPE_LINK_MONTHLY = "https://buy.stripe.com/00w28q91D9SrgI34v25Ne02"; // cobraba $849: retirado

// Configuración efectiva de venta: lo guardado en el panel manda. Si aún no
// se guardó nada, la CLABE sale del entorno del servidor (PAYMENT_CLABE),
// los enlaces de Stripe son los ya creados y el modo venta queda encendido
// para poder vender desde ya.
async function effectiveSaleSettings() {
  const s = await store.getSaleSettings();
  const neverConfigured = !s.clabe && !s.stripeLinkClass && !s.stripeLinkMonthly;
  return {
    ...s,
    clabe: s.clabe || process.env.PAYMENT_CLABE || null,
    stripeLinkClass: s.stripeLinkClass || DEFAULT_STRIPE_LINK_CLASS,
    // Sin enlace mensual por defecto: el anterior cobraba $849. Crear
    // enlaces nuevos en Stripe ($249/mes y $1,999/año); el mensual se
    // pega en el Panel del creador y el anual va en la variable de
    // entorno STRIPE_LINK_ANNUAL. Mientras tanto, venta por SPEI.
    stripeLinkMonthly:
      s.stripeLinkMonthly && s.stripeLinkMonthly !== OLD_STRIPE_LINK_MONTHLY ? s.stripeLinkMonthly : null,
    stripeLinkAnnual: process.env.STRIPE_LINK_ANNUAL || null,
    saleMode: s.saleMode || neverConfigured,
  };
}

type Handler = (req: express.Request, res: express.Response) => Promise<void>;
const wrap = (fn: Handler): express.RequestHandler => (req, res, next) => {
  fn(req, res).catch(next);
};

function bad(res: express.Response, status: number, message: string): void {
  res.status(status).json({ ok: false, error: message });
}

function isValidEmail(email: unknown): email is string {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function hoursFromNow(h: number): string {
  return new Date(Date.now() + h * 3600 * 1000).toISOString();
}
function daysFromNow(d: number): string {
  return new Date(Date.now() + d * 24 * 3600 * 1000).toISOString();
}

/** Confirma un pago pendiente: genera el código, lo manda por correo y lo guarda. */
async function confirmPayment(paymentId: number, method: string): Promise<{ code: string; email: string; kind: string } | null> {
  const payments = await store.listPayments("pending");
  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) return null;
  const code = newAccessCode();
  const expiresAt = null; // la ventana corre desde la primera entrada
  await store.createAccessCode(code, payment.email, payment.kind, expiresAt);
  await store.updatePayment(payment.id, { status: "confirmed", accessCode: code, method });
  await sendAccessCodeEmail(payment.email, code, payment.kind);
  return { code, email: payment.email, kind: payment.kind };
}

app.get("/health", (_req, res) => res.json({ ok: true, store: store.kind }));

// --- Webhook de Stripe (antes de express.json: necesita el cuerpo crudo) ---
const stripeSecret = process.env.STRIPE_SECRET_KEY ?? "";
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

app.post(
  "/api/webhooks/stripe",
  express.raw({ type: "application/json" }),
  wrap(async (req, res) => {
    if (!stripe || !stripeWebhookSecret) {
      bad(res, 503, "Webhook de Stripe no configurado.");
      return;
    }
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.body as Buffer, req.headers["stripe-signature"] as string, stripeWebhookSecret);
    } catch {
      bad(res, 400, "Firma de Stripe inválida.");
      return;
    }
    if (event.type === "checkout.session.completed" || event.type === "payment_intent.succeeded") {
      const obj = event.data.object as { amount_total?: number; amount?: number; customer_email?: string; customer_details?: { email?: string } };
      const cents = obj.amount_total ?? obj.amount ?? 0;
      const email = obj.customer_email ?? obj.customer_details?.email ?? "";
      const amountMxn = Math.round(cents / 100);
      const kind = amountMxn === CLASS_PRICE ? "class" : amountMxn === MONTHLY_PRICE ? "monthly" : amountMxn === ANNUAL_PRICE ? "annual" : null;
      if (kind && isValidEmail(email)) {
        const pending = (await store.listPaymentsByEmail(email)).filter(
          (p) => p.status === "pending" && p.kind === kind && p.amount === amountMxn,
        );
        if (pending.length === 1) {
          await confirmPayment(pending[0].id, "stripe");
          console.log(`[stripe] Pago confirmado por webhook: ${email} ${kind} $${amountMxn}`);
        }
      }
    }
    res.json({ ok: true });
  }),
);

app.use(express.json({ limit: "10mb" })); // 10 MB: los archivos (máx. 5 MB) llegan como base64 y los valida la ruta.

// Panel de profes y biblioteca virtual (tareas tipo Drive).
// (Después de express.json: estas rutas leen req.body.)
registerTeacherRoutes(app, store);

// --- Estado público y con acceso ---
// GET /api/state?code=... -> getstate
app.get(
  "/api/state",
  wrap(async (req, res) => {
    // Estado público de venta: otras páginas de Salvador (Nova Tech,
    // curso de IA) leen de aquí la CLABE para mostrarla sin fricción,
    // siempre la misma y sin copiarla a mano.
    res.setHeader("Access-Control-Allow-Origin", "*");
    const settings = await effectiveSaleSettings();
    const code = String(req.query.code ?? "");
    const pin = String(req.query.pin ?? "");
    const base = {
      ok: true,
      saleMode: settings.saleMode,
      prices: { class: CLASS_PRICE, monthly: MONTHLY_PRICE, annual: ANNUAL_PRICE },
      whatsapp: settings.whatsapp ?? WHATSAPP,
      clabe: settings.saleMode ? settings.clabe : null,
      stripeLinkClass: settings.saleMode ? settings.stripeLinkClass : null,
      stripeLinkMonthly: settings.saleMode ? settings.stripeLinkMonthly : null,
      stripeLinkAnnual: settings.saleMode ? settings.stripeLinkAnnual : null,
      hasPin: Boolean(settings.creatorPinHash),
    };
    const isCreator = pin.length > 0 && verifyPin(pin, settings.creatorPinHash);
    let withAccess = false;
    if (code.length > 0) {
      const found = await store.getAccessCode(code);
      withAccess = Boolean(found);
    }
    if (isCreator) withAccess = true;
    if (!withAccess) {
      res.json(base);
      return;
    }
    const students = await store.listStudents();
    const results = [];
    for (const s of students) results.push(...(await store.listResults(s.id)));
    res.json({ ...base, isCreator, students, results });
  }),
);

// --- Alumnos ---
// POST /api/students -> createstudent
app.post(
  "/api/students",
  wrap(async (req, res) => {
    const { name, level, grade } = req.body as { name?: unknown; level?: unknown; grade?: unknown };
    if (typeof name !== "string" || name.trim().length < 2) return bad(res, 400, "Falta el nombre del alumno.");
    if (typeof level !== "string" || !["primaria", "secundaria", "preparatoria"].includes(level)) {
      return bad(res, 400, "Nivel inválido (primaria, secundaria o preparatoria).");
    }
    if (typeof grade !== "string" || grade.trim().length === 0) return bad(res, 400, "Falta el grado.");
    const student = await store.createStudent(name.trim(), level, grade.trim());
    res.status(201).json({ ok: true, student });
  }),
);

// PATCH /api/students/:id -> updatestudent
app.patch(
  "/api/students/:id",
  wrap(async (req, res) => {
    const id = Number(req.params.id);
    const patch: Record<string, string> = {};
    for (const k of ["name", "level", "grade"] as const) {
      if (typeof req.body?.[k] === "string" && req.body[k].trim()) patch[k] = req.body[k].trim();
    }
    const student = await store.updateStudent(id, patch);
    if (!student) return bad(res, 404, "Alumno no encontrado.");
    res.json({ ok: true, student });
  }),
);

// DELETE /api/students/:id -> deletestudent
app.delete(
  "/api/students/:id",
  wrap(async (req, res) => {
    const okDel = await store.deleteStudent(Number(req.params.id));
    if (!okDel) return bad(res, 404, "Alumno no encontrado.");
    res.json({ ok: true });
  }),
);

// --- Resultados ---
// POST /api/results -> saveresult
app.post(
  "/api/results",
  wrap(async (req, res) => {
    const { studentId, lessonKey, kind, score, completed } = req.body as {
      studentId?: unknown;
      lessonKey?: unknown;
      kind?: unknown;
      score?: unknown;
      completed?: unknown;
    };
    if (typeof studentId !== "number" || !(await store.getStudent(studentId))) {
      return bad(res, 400, "Alumno inválido.");
    }
    if (typeof lessonKey !== "string" || !lessonKey) return bad(res, 400, "Falta la lección.");
    if (typeof kind !== "string" || !["lesson", "practice", "review", "exam"].includes(kind)) {
      return bad(res, 400, "Tipo de resultado inválido.");
    }
    const row = await store.saveResult(
      studentId,
      lessonKey,
      kind,
      typeof score === "number" ? score : null,
      completed === true,
    );
    res.status(201).json({ ok: true, result: row });
  }),
);

// POST /api/results/clear -> clearresults
app.post(
  "/api/results/clear",
  wrap(async (req, res) => {
    const { studentId } = req.body as { studentId?: unknown };
    if (typeof studentId !== "number" || !(await store.getStudent(studentId))) {
      return bad(res, 400, "Alumno inválido.");
    }
    await store.clearResults(studentId);
    res.json({ ok: true });
  }),
);

// --- Maestro virtual ---
// POST /api/teacher/ask -> askteacher
app.post(
  "/api/teacher/ask",
  wrap(async (req, res) => {
    const { subject, question } = req.body as { subject?: unknown; question?: unknown };
    if (typeof question !== "string" || question.trim().length < 2) {
      return bad(res, 400, "Escribe tu duda.");
    }
    const answer = askTeacher(typeof subject === "string" ? subject : "espanol", question.trim());
    res.json({ ok: true, answer });
  }),
);

// --- Pagos y acceso ---
// POST /api/payments/report -> reportpayment
app.post(
  "/api/payments/report",
  wrap(async (req, res) => {
    const { email, studentName, kind, method } = req.body as {
      email?: unknown;
      studentName?: unknown;
      kind?: unknown;
      method?: unknown;
    };
    if (!isValidEmail(email)) return bad(res, 400, "Correo inválido.");
    if (kind !== "class" && kind !== "monthly" && kind !== "annual") return bad(res, 400, "Tipo de pago inválido.");
    if (method !== "spei" && method !== "stripe") return bad(res, 400, "Método inválido.");
    const settings = await effectiveSaleSettings();
    const amount = kind === "class" ? CLASS_PRICE : kind === "annual" ? ANNUAL_PRICE : MONTHLY_PRICE;
    const folio = newFolio();
    const payment = await store.createPayment({
      folio,
      email: email.trim().toLowerCase(),
      studentName: typeof studentName === "string" ? studentName.trim() : null,
      kind,
      amount,
      method,
    });
    const stripeLink = kind === "class" ? settings.stripeLinkClass : kind === "annual" ? settings.stripeLinkAnnual : settings.stripeLinkMonthly;
    res.status(201).json({
      ok: true,
      folio: payment.folio,
      amount,
      concept: "patria",
      clabe: settings.clabe,
      stripeLink: method === "stripe" ? stripeLink : null,
      message:
        method === "spei"
          ? "Transfiere el monto exacto a la CLABE con el concepto «patria». En cuanto llegue el SPEI, te mandamos tu código por correo."
          : "Paga con tu tarjeta en el enlace de Stripe. En cuanto se confirme, te mandamos tu código por correo.",
    });
  }),
);

// GET /api/payments/status?folio&email -> checkpayment
app.get(
  "/api/payments/status",
  wrap(async (req, res) => {
    const folio = String(req.query.folio ?? "");
    const email = String(req.query.email ?? "");
    if (!folio || !isValidEmail(email)) return bad(res, 400, "Faltan folio y correo.");
    const payment = await store.getPaymentByFolio(folio);
    if (!payment || payment.email.toLowerCase() !== email.toLowerCase()) {
      return bad(res, 404, "No encontramos ese pago con ese correo.");
    }
    res.json({ ok: true, status: payment.status, kind: payment.kind, amount: payment.amount, accessCode: payment.accessCode });
  }),
);

// GET /api/payments/by-email?email -> paymentstatusbyemail
app.get(
  "/api/payments/by-email",
  wrap(async (req, res) => {
    const email = String(req.query.email ?? "");
    if (!isValidEmail(email)) return bad(res, 400, "Correo inválido.");
    const payments = await store.listPaymentsByEmail(email);
    const codes = await store.listAccessCodesByEmail(email);
    res.json({
      ok: true,
      payments: payments.map((p) => ({ folio: p.folio, kind: p.kind, amount: p.amount, status: p.status, accessCode: p.accessCode })),
      codes: codes.map((c) => ({ code: c.code, kind: c.kind, expiresAt: c.expiresAt, firstUsedAt: c.firstUsedAt })),
    });
  }),
);

// POST /api/payments/confirm -> confirmdetectedpayment (interno)
app.post(
  "/api/payments/confirm",
  wrap(async (req, res) => {
    const token = String(req.body?.token ?? "");
    const folio = String(req.body?.folio ?? "");
    if (!process.env.INTERNAL_ACTION_SECRET || token !== process.env.INTERNAL_ACTION_SECRET) {
      return bad(res, 403, "Sin autorización.");
    }
    const payment = await store.getPaymentByFolio(folio);
    if (!payment) return bad(res, 404, "Pago no encontrado.");
    if (payment.status === "confirmed") {
      res.json({ ok: true, already: true, accessCode: payment.accessCode });
      return;
    }
    const done = await confirmPayment(payment.id, payment.method ?? "spei");
    if (!done) return bad(res, 400, "No se pudo confirmar el pago.");
    res.json({ ok: true, code: done.code });
  }),
);

// POST /api/payments/decide -> decidepayment (creador con PIN)
app.post(
  "/api/payments/decide",
  wrap(async (req, res) => {
    const { pin, folio, decision } = req.body as { pin?: unknown; folio?: unknown; decision?: unknown };
    const settings = await store.getSaleSettings();
    if (typeof pin !== "string" || !verifyPin(pin, settings.creatorPinHash)) {
      return bad(res, 403, "PIN incorrecto.");
    }
    const payment = await store.getPaymentByFolio(String(folio ?? ""));
    if (!payment) return bad(res, 404, "Pago no encontrado.");
    if (decision === "reject") {
      await store.updatePayment(payment.id, { status: "rejected" });
      res.json({ ok: true, status: "rejected" });
      return;
    }
    if (decision !== "confirm") return bad(res, 400, "Decisión inválida.");
    if (payment.status === "confirmed") {
      res.json({ ok: true, already: true, accessCode: payment.accessCode });
      return;
    }
    const done = await confirmPayment(payment.id, payment.method ?? "spei");
    if (!done) return bad(res, 400, "No se pudo confirmar el pago.");
    res.json({ ok: true, code: done.code });
  }),
);

// GET /api/access/check?code=... -> checkaccess
app.get(
  "/api/access/check",
  wrap(async (req, res) => {
    const code = String(req.query.code ?? "");
    const pin = String(req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    if (pin.length > 0 && verifyPin(pin, settings.creatorPinHash)) {
      res.json({ ok: true, kind: "creator", access: true });
      return;
    }
    if (!code) return bad(res, 400, "Falta el código.");
    const found = await store.getAccessCode(code);
    if (!found) return bad(res, 404, "Código no válido.");
    const now = Date.now();
    if (!found.firstUsedAt) {
      // Primera entrada: arranca la ventana.
      const expiresAt = found.kind === "class" ? hoursFromNow(CLASS_WINDOW_HOURS) : daysFromNow(found.kind === "annual" ? ANNUAL_DAYS : MONTHLY_DAYS);
      await store.markCodeUsed(code, new Date().toISOString(), expiresAt);
      res.json({ ok: true, kind: found.kind, access: true, expiresAt, firstUse: true });
      return;
    }
    if (found.expiresAt && new Date(found.expiresAt).getTime() <= now) {
      res.json({ ok: true, kind: found.kind, access: false, expired: true, expiresAt: found.expiresAt });
      return;
    }
    res.json({ ok: true, kind: found.kind, access: true, expiresAt: found.expiresAt });
  }),
);

// --- Creador ---
// GET /api/creator/stats?pin=... -> creatorstats
app.get(
  "/api/creator/stats",
  wrap(async (req, res) => {
    const pin = String(req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    if (!verifyPin(pin, settings.creatorPinHash)) return bad(res, 403, "PIN incorrecto.");
    const pending = await store.listPayments("pending");
    const unprocessed = await store.listUnprocessedNotices();
    res.json({
      ok: true,
      students: await store.countStudents(),
      paymentsTotal: await store.countPayments(),
      paymentsConfirmed: await store.countPayments("confirmed"),
      paymentsPending: pending.length,
      pendingPayments: pending.map((p) => ({ folio: p.folio, email: p.email, studentName: p.studentName, kind: p.kind, amount: p.amount, method: p.method })),
      unprocessedNotices: unprocessed.map((n) => ({ amountMxn: n.amountMxn, senderName: n.senderName, concept: n.concept, bankReference: n.bankReference, trackingKey: n.trackingKey })),
      saleMode: settings.saleMode,
      hasClabe: Boolean(settings.clabe),
      hasStripeLinks: Boolean(settings.stripeLinkClass && settings.stripeLinkMonthly),
    });
  }),
);

// POST /api/creator/sale-settings -> savesalesettings
app.post(
  "/api/creator/sale-settings",
  wrap(async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const settings = await store.getSaleSettings();
    const pin = typeof body.pin === "string" ? body.pin : "";
    if (settings.creatorPinHash) {
      if (!verifyPin(pin, settings.creatorPinHash)) return bad(res, 403, "PIN incorrecto.");
    } else {
      // Primera vez: el PIN que manda se convierte en el PIN del creador.
      if (pin.length < 4) return bad(res, 400, "El PIN debe tener al menos 4 dígitos.");
      await store.saveSaleSettings({ creatorPinHash: hashPin(pin) });
    }
    const patch: Record<string, unknown> = {};
    for (const [key, field] of [
      ["clabe", "clabe"],
      ["stripeLinkClass", "stripeLinkClass"],
      ["stripeLinkMonthly", "stripeLinkMonthly"],
      ["whatsapp", "whatsapp"],
    ] as const) {
      if (typeof body[field] === "string") patch[key] = (body[field] as string).trim() || null;
    }
    if (typeof body.saleMode === "boolean") patch.saleMode = body.saleMode;
    // Cambio de PIN: se valida el PIN actual y se guarda el nuevo.
    if (typeof body.newPin === "string" && body.newPin.length >= 4) {
      patch.creatorPinHash = hashPin(body.newPin);
    }
    const saved = await store.saveSaleSettings(patch as never);
    res.json({
      ok: true,
      saleMode: saved.saleMode,
      hasClabe: Boolean(saved.clabe),
      hasStripeLinks: Boolean(saved.stripeLinkClass && saved.stripeLinkMonthly),
    });
  }),
);

// --- Revisión automática de pagos (cron) ---
// POST /api/cron/sweep -> sweeppayments
app.post(
  "/api/cron/sweep",
  wrap(async (req, res) => {
    const secret = String(req.body?.secret ?? req.headers["x-cron-secret"] ?? "");
    if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
      return bad(res, 403, "Sin autorización.");
    }
    const notices = await pollSpeiNotices(store);
    let activated = 0;
    // Reintentar también los avisos guardados sin procesar.
    const pending = [...notices];
    for (const n of await store.listUnprocessedNotices()) {
      if (!pending.some((x) => x.messageId === n.messageId)) {
        pending.push({ messageId: n.messageId, amountMxn: n.amountMxn, concept: n.concept, senderName: n.senderName, bankReference: n.bankReference, trackingKey: n.trackingKey, movementId: n.movementId });
      }
    }
    const sevenDaysAgo = Date.now() - 7 * 24 * 3600 * 1000;
    for (const notice of pending) {
      const kind = notice.amountMxn === CLASS_PRICE ? "class" : notice.amountMxn === MONTHLY_PRICE ? "monthly" : notice.amountMxn === ANNUAL_PRICE ? "annual" : null;
      if (!kind) continue;
      const candidates = (await store.listPayments("pending")).filter(
        (p) => p.kind === kind && p.amount === notice.amountMxn && new Date(p.createdAt).getTime() >= sevenDaysAgo,
      );
      if (candidates.length !== 1) continue; // 0 o varios: lo decide el creador
      const done = await confirmPayment(candidates[0].id, "spei");
      if (done) {
        activated++;
        const stored = await store.getBankNotice(notice.messageId);
        if (stored) await store.markBankNoticeProcessed(stored.id);
        console.log(`[sweep] SPEI activado: ${done.email} ${kind} $${notice.amountMxn} (${notice.senderName})`);
      }
    }
    res.json({ ok: true, noticesFound: notices.length, activated });
  }),
);

// --- Cliente compilado ---
const here = path.dirname(fileURLToPath(import.meta.url));
const candidates = [
  path.resolve(here, "../../client/dist"),
  path.resolve(here, "../../../../client/dist"),
];
const clientDist = candidates.find((c) => existsSync(path.join(c, "index.html")));
if (clientDist) {
  app.use(
    express.static(clientDist, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith("index.html")) {
          // La página principal nunca se guarda en caché: cada cambio
          // publicado se ve de inmediato en el teléfono.
          res.setHeader("Cache-Control", "no-cache");
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          // Archivos con huella en el nombre: caché larga y segura.
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    }),
  );
  app.get("*", (_req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (_req, res) =>
    res.send(
      "<h1>Colegio Patria en Línea</h1><p>El cliente aún no está compilado. Ejecuta <code>npm run build</code>.</p>",
    ),
  );
}

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[error]", err);
  res.status(500).json({ ok: false, error: "Error interno del servidor." });
});

const port = Number(process.env.PORT || 3000);
const storeReady = store.init();
export { app, storeReady };
if (process.env.NETLIFY_SERVER_ENTRY === "1") {
  // Netlify Server: la entrada netlify/server/index.mjs espera
  // storeReady y exporta la app sin listen(). El barrido SPEI se
  // dispara desde fuera contra /api/cron/sweep, igual que en Render.
  storeReady.catch((err) => console.error("[store] No se pudo iniciar la base de datos:", err));
} else {
  storeReady
    .then(() => {
      app.listen(port, () => console.log(`Colegio Patria en Línea en puerto ${port} (store: ${store.kind})`));
    })
    .catch((err) => {
      console.error("[store] No se pudo iniciar la base de datos:", err);
      process.exit(1);
    });
}
