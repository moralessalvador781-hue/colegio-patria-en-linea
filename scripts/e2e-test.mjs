// Pruebas de punta a punta de Colegio Patria en Línea (servidor local, MemoryStore).
// Uso: npm run build && PORT=3001 node scripts/e2e-test.mjs
// PINs y datos SOLO DE PRUEBA, nunca reales. El servidor se levanta aparte:
//   PORT=3001 node server/dist/index.js   (sin DATABASE_URL -> MemoryStore)
// El script NO arranca el servidor; solo lo prueba. Salida 0 = todo pasó.
const BASE = process.env.E2E_BASE ?? "http://localhost:3001";
let pass = 0;
let fail = 0;
const ok = (name, cond, extra = "") => {
  if (cond) { pass++; console.log(`  ✓ ${name}`); }
  else { fail++; console.log(`  ✗ ${name} ${extra}`); }
};
const j = async (url, init) => {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { /* texto plano */ }
  return { res, data, text };
};
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");

const PIN = "1234"; // PIN de creador SOLO DE PRUEBA
const TEACHER_PIN = "4321";

console.log("== Salud ==");
{
  const { res, data } = await j(`${BASE}/health`);
  ok("GET /health 200 + ok", res.ok && data?.ok === true);
  const home = await j(`${BASE}/`);
  ok("GET / sirve el cliente compilado", home.res.ok && home.text.includes("Colegio Patria"));
}

console.log("== Creador y cuentas de profes ==");
{
  const { res, data } = await j(`${BASE}/api/creator/sale-settings`, { method: "POST", body: JSON.stringify({ pin: PIN }) });
  ok("Crear primer PIN del creador", res.ok && data?.ok === true, JSON.stringify(data));
  const bad = await j(`${BASE}/api/creator/stats?pin=0000`);
  ok("Stats con PIN malo -> 403", bad.res.status === 403);
  const stats = await j(`${BASE}/api/creator/stats?pin=${PIN}`);
  ok("Stats con PIN bueno", stats.res.ok && stats.data?.ok === true);

  const t = await j(`${BASE}/api/creator/teachers`, { method: "POST", body: JSON.stringify({ pin: PIN, username: "cesar.espanol", name: "Prof. César", subject: "espanol", teacherPin: TEACHER_PIN }) });
  ok("Crear cuenta de profe (creador)", t.res.status === 201 && t.data?.teacher?.username === "cesar.espanol", JSON.stringify(t.data));
  const dup = await j(`${BASE}/api/creator/teachers`, { method: "POST", body: JSON.stringify({ pin: PIN, username: "cesar.espanol", name: "Otro", subject: "espanol", teacherPin: "9999" }) });
  ok("Usuario de profe duplicado -> 400", dup.res.status === 400);
  const list = await j(`${BASE}/api/creator/teachers?pin=${PIN}`);
  ok("Listar profes", list.res.ok && list.data?.teachers?.length === 1);
}

console.log("== Login de profe y Drive de tareas ==");
let token = "";
let folderId = 0;
let fileId = 0;
{
  const bad = await j(`${BASE}/api/teachers/login`, { method: "POST", body: JSON.stringify({ username: "cesar.espanol", pin: "0000" }) });
  ok("Login de profe con PIN malo -> 403", bad.res.status === 403);
  const l = await j(`${BASE}/api/teachers/login`, { method: "POST", body: JSON.stringify({ username: "cesar.espanol", pin: TEACHER_PIN }) });
  ok("Login de profe correcto", l.res.ok && typeof l.data?.token === "string" && l.data?.teacher?.name === "Prof. César", JSON.stringify(l.data));
  token = l.data.token;

  const noAuth = await j(`${BASE}/api/teachers/folders`, { method: "POST", body: JSON.stringify({ name: "X", subject: "espanol", topic: "" }) });
  ok("Crear carpeta sin token -> 403", noAuth.res.status === 403);

  const f = await j(`${BASE}/api/teachers/folders`, { method: "POST", headers: { "x-teacher-token": token }, body: JSON.stringify({ name: "Tareas de verbos", subject: "espanol", topic: "Verbos" }) });
  ok("Crear carpeta", f.res.status === 201 && f.data?.folder?.name === "Tareas de verbos", JSON.stringify(f.data));
  folderId = f.data.folder.id;

  const rn = await j(`${BASE}/api/teachers/folders/${folderId}/rename`, { method: "POST", headers: { "x-teacher-token": token }, body: JSON.stringify({ name: "Tareas de verbos 2" }) });
  ok("Renombrar carpeta", rn.res.ok && rn.data?.folder?.name === "Tareas de verbos 2");

  const up = await j(`${BASE}/api/teachers/files`, { method: "POST", headers: { "x-teacher-token": token }, body: JSON.stringify({ folderId, name: "tarea1.txt", mime: "text/plain", contentBase64: b64("Hola tarea de prueba") }) });
  ok("Subir archivo (5 MB máx.)", up.res.status === 201 && up.data?.file?.name === "tarea1.txt", JSON.stringify(up.data));
  fileId = up.data.file.id;

  const big = await j(`${BASE}/api/teachers/files`, { method: "POST", headers: { "x-teacher-token": token }, body: JSON.stringify({ folderId, name: "grande.bin", mime: "application/octet-stream", contentBase64: b64("x".repeat(6 * 1024 * 1024)) }) });
  ok("Archivo de más de 5 MB -> 400", big.res.status === 400);

  const mine = await j(`${BASE}/api/tasks?token=${token}`);
  ok("El profe ve sus carpetas y archivos", mine.res.ok && mine.data?.folders?.length === 1 && mine.data.folders[0].files.length === 1);

  // Segundo profe: no ve las carpetas del primero.
  await j(`${BASE}/api/creator/teachers`, { method: "POST", body: JSON.stringify({ pin: PIN, username: "valen.mate", name: "Profa. Valen", subject: "matematicas", teacherPin: "5555" }) });
  const l2 = await j(`${BASE}/api/teachers/login`, { method: "POST", body: JSON.stringify({ username: "valen.mate", pin: "5555" }) });
  const other = await j(`${BASE}/api/tasks?token=${l2.data.token}`);
  ok("Otro profe no ve carpetas ajenas", other.res.ok && other.data?.folders?.length === 0);
  const steal = await j(`${BASE}/api/teachers/folders/${folderId}/rename`, { method: "POST", headers: { "x-teacher-token": l2.data.token }, body: JSON.stringify({ name: "Robada" }) });
  ok("Otro profe no puede renombrar carpeta ajena -> 404", steal.res.status === 404);
}

console.log("== Biblioteca con candado ==");
{
  const noAuth = await j(`${BASE}/api/tasks`);
  ok("Biblioteca sin pago ni token -> 403", noAuth.res.status === 403);
  const noFile = await j(`${BASE}/api/tasks/files/${fileId}/download`);
  ok("Descarga sin pago -> 403", noFile.res.status === 403);
}

console.log("== Pago, código y acceso ==");
let code = "";
{
  const rep = await j(`${BASE}/api/payments/report`, { method: "POST", body: JSON.stringify({ email: "alumno@prueba.mx", studentName: "Alumno Prueba", kind: "monthly", method: "spei" }) });
  ok("Reportar pago mensual", rep.res.status === 201 && rep.data?.amount === 849 && rep.data?.concept === "patria", JSON.stringify(rep.data));
  const folio = rep.data.folio;
  const st = await j(`${BASE}/api/payments/status?folio=${folio}&email=alumno@prueba.mx`);
  ok("Pago queda pendiente", st.res.ok && st.data?.status === "pending");
  const dec = await j(`${BASE}/api/payments/decide`, { method: "POST", body: JSON.stringify({ pin: PIN, folio, decision: "confirm" }) });
  ok("Creador confirma el pago y sale código", dec.res.ok && typeof dec.data?.code === "string" && dec.data.code.length === 6, JSON.stringify(dec.data));
  code = dec.data.code;
  const chk = await j(`${BASE}/api/access/check?code=${code}`);
  ok("Código da acceso mensual (primera entrada)", chk.res.ok && chk.data?.access === true && chk.data?.kind === "monthly" && chk.data?.firstUse === true, JSON.stringify(chk.data));
  const chk2 = await j(`${BASE}/api/access/check?code=${code}`);
  ok("Segunda entrada con el mismo código sigue activa", chk2.res.ok && chk2.data?.access === true);
  const badCode = await j(`${BASE}/api/access/check?code=999999`);
  ok("Código inventado -> 404", badCode.res.status === 404);
}

console.log("== Biblioteca con pago y descarga ==");
{
  const lib = await j(`${BASE}/api/tasks?code=${encodeURIComponent(code)}`);
  ok("Alumno con pago ve la biblioteca", lib.res.ok && lib.data?.folders?.length === 1);
  const dl = await j(`${BASE}/api/tasks/files/${fileId}/download?code=${encodeURIComponent(code)}`);
  ok("Alumno con pago descarga el archivo", dl.res.ok && dl.text === "Hola tarea de prueba", `status=${dl.res.status} text=${JSON.stringify(dl.text.slice(0, 40))}`);
}

console.log("== Alumnos y resultados ==");
{
  const s = await j(`${BASE}/api/students`, { method: "POST", body: JSON.stringify({ name: "Alumno Prueba", level: "primaria", grade: "3°" }) });
  ok("Crear alumno", s.res.status === 201 && s.data?.student?.id > 0);
  const r = await j(`${BASE}/api/results`, { method: "POST", body: JSON.stringify({ studentId: s.data.student.id, lessonKey: "f4-matematicas-1", kind: "lesson", score: 3, completed: true }) });
  ok("Guardar resultado de lección", r.res.status === 201);
  const st = await j(`${BASE}/api/state?code=${encodeURIComponent(code)}`);
  ok("State con acceso trae alumnos y resultados", st.res.ok && Array.isArray(st.data?.students) && Array.isArray(st.data?.results));
}

console.log("== Limpieza del profe ==");
{
  const rn = await j(`${BASE}/api/teachers/files/${fileId}/rename`, { method: "POST", headers: { "x-teacher-token": token }, body: JSON.stringify({ name: "tarea1-renombrada.txt" }) });
  ok("Renombrar archivo", rn.res.ok && rn.data?.file?.name === "tarea1-renombrada.txt");
  const del = await j(`${BASE}/api/teachers/files/${fileId}`, { method: "DELETE", headers: { "x-teacher-token": token } });
  ok("Eliminar archivo", del.res.ok);
  const gone = await j(`${BASE}/api/tasks/files/${fileId}/download?code=${encodeURIComponent(code)}`);
  ok("Archivo eliminado ya no descarga -> 404", gone.res.status === 404);
  const delF = await j(`${BASE}/api/teachers/folders/${folderId}`, { method: "DELETE", headers: { "x-teacher-token": token } });
  ok("Eliminar carpeta", delF.res.ok);
  const listT = await j(`${BASE}/api/creator/teachers?pin=${PIN}`);
  const valen = listT.data?.teachers?.find((t) => t.username === "valen.mate");
  ok("Se encuentra la cuenta de la segunda profe para eliminarla", Boolean(valen?.id));
  const delT = await j(`${BASE}/api/creator/teachers/${valen?.id}?pin=${PIN}`, { method: "DELETE" });
  ok("Creador elimina cuenta de profe", delT.res.ok);
}

console.log(`\nResultado: ${pass} pasaron, ${fail} fallaron.`);
process.exit(fail === 0 ? 0 : 1);
