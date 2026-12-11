// Colegio Patria en Línea — panel de profes y biblioteca virtual.
// Cada profesor real entra con su usuario y su PIN, y sube tareas,
// actividades y libros para sus alumnos. El apartado de tareas funciona
// como Drive dentro de la app: archivos en carpetas por materia y tema,
// con subir, crear carpeta, renombrar y eliminar. Los alumnos ven la
// biblioteca virtual (libros y tareas por materia) y descargan los archivos.
//
// La dirección general es 100% de Salvador: el panel del creador es solo
// suyo y con control total; los profes solo ven y tocan sus propias
// carpetas y archivos. Las cuentas de profesor las crea el creador con su PIN.
//
// Almacenamiento: los archivos se guardan en disco (UPLOAD_DIR, por
// defecto ./data/uploads, máx. 5 MB por archivo). En Render Free el disco
// es efímero: los archivos se pierden al redesplegar. Para que duren,
// hay que pasarlos a un almacenamiento persistente (Backblaze B2, como
// Ejercicio y Nutrición) — pendiente de configurar con el creador.
import express from "express";
import { createReadStream, existsSync, mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { hashPin, verifyPin } from "./auth.js";
import type { Store } from "./store.js";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

function uploadDir(): string {
  const dir = process.env.UPLOAD_DIR ?? path.resolve(process.cwd(), "data", "uploads");
  mkdirSync(dir, { recursive: true });
  return dir;
}

function safeName(name: string): string {
  return name.replace(/[^A-Za-z0-9._áéíóúÁÉÍÓÚñÑ -]/g, "_").slice(0, 120) || "archivo";
}

export function registerTeacherRoutes(app: express.Express, store: Store): void {
  const bad = (res: express.Response, status: number, message: string): void => {
    res.status(status).json({ ok: false, error: message });
  };
  type Handler = (req: express.Request, res: express.Response) => Promise<void>;
  const wrap = (fn: Handler): express.RequestHandler => (req, res, next) => {
    fn(req, res).catch(next);
  };

  const teacherFromReq = async (req: express.Request) => {
    const token = String(req.headers["x-teacher-token"] ?? req.query.token ?? "");
    if (!token) return null;
    return store.getTeacherByToken(token);
  };

  const creatorPinOk = async (req: express.Request): Promise<boolean> => {
    const pin = String(req.body?.pin ?? req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    return pin.length > 0 && verifyPin(pin, settings.creatorPinHash);
  };

  const studentAccessOk = async (req: express.Request): Promise<boolean> => {
    const code = String(req.query.code ?? req.body?.code ?? "");
    if (!code) return false;
    const found = await store.getAccessCode(code);
    if (!found) return false;
    if (found.expiresAt && new Date(found.expiresAt).getTime() <= Date.now()) return false;
    return true;
  };

  // --- Entrada del profesor ---
  // POST /api/teachers/login {username, pin} -> {token, teacher}
  app.post(
    "/api/teachers/login",
    wrap(async (req, res) => {
      const { username, pin } = req.body as { username?: unknown; pin?: unknown };
      if (typeof username !== "string" || typeof pin !== "string") return bad(res, 400, "Faltan usuario y PIN.");
      const teacher = await store.getTeacherByUsername(username.trim());
      if (!teacher || !verifyPin(pin, teacher.pinHash)) return bad(res, 403, "Usuario o PIN incorrectos.");
      const token = randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + 12 * 3600 * 1000).toISOString();
      await store.setTeacherSession(teacher.id, token, expiresAt);
      res.json({ ok: true, token, teacher: { id: teacher.id, username: teacher.username, name: teacher.name, subject: teacher.subject } });
    }),
  );

  // --- Cuentas de profesor (solo el creador) ---
  app.get(
    "/api/creator/teachers",
    wrap(async (req, res) => {
      if (!(await creatorPinOk(req))) return bad(res, 403, "PIN incorrecto.");
      res.json({ ok: true, teachers: await store.listTeachers() });
    }),
  );

  app.post(
    "/api/creator/teachers",
    wrap(async (req, res) => {
      if (!(await creatorPinOk(req))) return bad(res, 403, "PIN incorrecto.");
      const { username, name, subject, teacherPin } = req.body as { username?: unknown; name?: unknown; subject?: unknown; teacherPin?: unknown };
      if (typeof username !== "string" || username.trim().length < 3) return bad(res, 400, "El usuario debe tener al menos 3 letras.");
      if (typeof name !== "string" || name.trim().length < 2) return bad(res, 400, "Falta el nombre del profesor.");
      if (typeof subject !== "string" || !subject) return bad(res, 400, "Falta la materia.");
      if (typeof teacherPin !== "string" || teacherPin.length < 4) return bad(res, 400, "El PIN del profesor debe tener al menos 4 dígitos.");
      try {
        const teacher = await store.createTeacher(username.trim().toLowerCase(), name.trim(), subject, hashPin(teacherPin));
        res.status(201).json({ ok: true, teacher });
      } catch {
        return bad(res, 400, "Ese usuario ya existe.");
      }
    }),
  );

  app.delete(
    "/api/creator/teachers/:id",
    wrap(async (req, res) => {
      if (!(await creatorPinOk(req))) return bad(res, 403, "PIN incorrecto.");
      const okDel = await store.deleteTeacher(Number(req.params.id));
      if (!okDel) return bad(res, 404, "Profesor no encontrado.");
      res.json({ ok: true });
    }),
  );

  // --- Biblioteca virtual (alumnos con acceso) ---
  // GET /api/tasks?code=... -> carpetas y archivos por materia
  app.get(
    "/api/tasks",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher && !(await studentAccessOk(req)) && !(await creatorPinOk(req))) {
        return bad(res, 403, "Necesitas tu código de acceso.");
      }
      const subject = typeof req.query.subject === "string" ? req.query.subject : undefined;
      const folders = await store.listTaskFolders(teacher?.id);
      const out = [];
      for (const f of folders) {
        if (subject && f.subject !== subject) continue;
        const files = await store.listTaskFiles(f.id);
        out.push({
          folder: { id: f.id, subject: f.subject, topic: f.topic, name: f.name, parentId: f.parentId },
          files: files.map((x) => ({ id: x.id, name: x.name, mime: x.mime, sizeBytes: x.sizeBytes, createdAt: x.createdAt })),
        });
      }
      res.json({ ok: true, folders: out });
    }),
  );

  // GET /api/tasks/files/:id/download?code=... (o token de profe)
  app.get(
    "/api/tasks/files/:id/download",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher && !(await studentAccessOk(req)) && !(await creatorPinOk(req))) {
        return bad(res, 403, "Necesitas tu código de acceso.");
      }
      const file = await store.getTaskFile(Number(req.params.id));
      if (!file) return bad(res, 404, "Archivo no encontrado.");
      if (!existsSync(file.storagePath)) return bad(res, 404, "El archivo ya no está en el servidor.");
      res.setHeader("Content-Type", file.mime);
      res.setHeader("Content-Disposition", `attachment; filename="${encodeURIComponent(file.name)}"`);
      createReadStream(file.storagePath).pipe(res);
    }),
  );

  // --- Carpetas (solo el profe dueño) ---
  app.post(
    "/api/teachers/folders",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const { name, subject, topic, parentId } = req.body as { name?: unknown; subject?: unknown; topic?: unknown; parentId?: unknown };
      if (typeof name !== "string" || !name.trim()) return bad(res, 400, "Falta el nombre de la carpeta.");
      const subj = typeof subject === "string" && subject ? subject : teacher.subject;
      const folder = await store.createTaskFolder(
        teacher.id,
        subj,
        typeof topic === "string" ? topic.trim() : "",
        name.trim(),
        typeof parentId === "number" ? parentId : null,
      );
      res.status(201).json({ ok: true, folder });
    }),
  );

  app.post(
    "/api/teachers/folders/:id/rename",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const name = String(req.body?.name ?? "").trim();
      if (!name) return bad(res, 400, "Falta el nombre nuevo.");
      const folder = await store.renameTaskFolder(Number(req.params.id), teacher.id, name);
      if (!folder) return bad(res, 404, "Carpeta no encontrada.");
      res.json({ ok: true, folder });
    }),
  );

  app.delete(
    "/api/teachers/folders/:id",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const folder = (await store.listTaskFolders(teacher.id)).find((f) => f.id === Number(req.params.id));
      if (!folder) return bad(res, 404, "Carpeta no encontrada.");
      const files = await store.listTaskFiles(folder.id);
      const okDel = await store.deleteTaskFolder(folder.id, teacher.id);
      if (okDel) {
        for (const f of files) {
          try {
            if (existsSync(f.storagePath)) unlinkSync(f.storagePath);
          } catch {
            // el archivo ya no estaba; no pasa nada
          }
        }
      }
      res.json({ ok: true });
    }),
  );

  // --- Archivos (solo el profe dueño) ---
  app.post(
    "/api/teachers/files",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const { folderId, name, mime, contentBase64 } = req.body as {
        folderId?: unknown;
        name?: unknown;
        mime?: unknown;
        contentBase64?: unknown;
      };
      if (typeof folderId !== "number") return bad(res, 400, "Falta la carpeta.");
      if (typeof name !== "string" || !name.trim()) return bad(res, 400, "Falta el nombre del archivo.");
      if (typeof contentBase64 !== "string" || !contentBase64) return bad(res, 400, "Falta el contenido del archivo.");
      const folder = (await store.listTaskFolders(teacher.id)).find((f) => f.id === folderId);
      if (!folder) return bad(res, 404, "Carpeta no encontrada.");
      const buf = Buffer.from(contentBase64, "base64");
      if (buf.length === 0 || buf.length > MAX_FILE_BYTES) {
        return bad(res, 400, `El archivo debe pesar entre 1 byte y 5 MB.`);
      }
      const clean = safeName(name.trim());
      const file = await store.createTaskFile(folderId, teacher.id, clean, typeof mime === "string" ? mime : "application/octet-stream", buf.length, "");
      const storagePath = path.join(uploadDir(), `file-${file.id}`);
      writeFileSync(storagePath, buf);
      await store.setTaskFilePath(file.id, storagePath);
      res.status(201).json({ ok: true, file: { ...file, storagePath } });
    }),
  );

  app.post(
    "/api/teachers/files/:id/rename",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const name = String(req.body?.name ?? "").trim();
      if (!name) return bad(res, 400, "Falta el nombre nuevo.");
      const file = await store.renameTaskFile(Number(req.params.id), teacher.id, safeName(name));
      if (!file) return bad(res, 404, "Archivo no encontrado.");
      res.json({ ok: true, file });
    }),
  );

  app.delete(
    "/api/teachers/files/:id",
    wrap(async (req, res) => {
      const teacher = await teacherFromReq(req);
      if (!teacher) return bad(res, 403, "Entra con tu usuario de profesor.");
      const file = await store.deleteTaskFile(Number(req.params.id), teacher.id);
      if (!file) return bad(res, 404, "Archivo no encontrado.");
      try {
        if (existsSync(file.storagePath)) unlinkSync(file.storagePath);
      } catch {
        // ya no estaba
      }
      // También borrar el archivo por su ruta calculada, por si el
      // registro guardaba la ruta vacía (ver POST /api/teachers/files).
      try {
        const computed = path.join(uploadDir(), `file-${file.id}`);
        if (existsSync(computed)) unlinkSync(computed);
      } catch {
        // ya no estaba
      }
      res.json({ ok: true });
    }),
  );
}
