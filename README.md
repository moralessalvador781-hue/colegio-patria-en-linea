# Colegio Patria en Línea — despliegue propio (Render + Neon)

Reconstrucción fuera de Muse de la app `instituto-nova-tech`, para publicarla en una URL
pública con servidor y base de datos propios.

**Estado: RECONSTRUIDA Y PROBADA (2026-12-11).** Servidor y cliente completos:
62 lecciones con video y voz por materia, exámenes y práctica tipo examen, panel de
profes (tareas tipo Drive), biblioteca virtual con candado, laboratorio virtual 100%
interactivo, tour de bienvenida, venta con Stripe/SPEI y códigos de acceso, panel del
creador. Build y typecheck limpios; pruebas E2E **37/37** (`scripts/e2e-test.mjs`).
Base Neon `colegio-patria` creada con las 9 tablas (migraciones 0001–0003 aplicadas
por Data API HTTPS, ver `scripts/migrate-db-dataapi.ts`).

**Pendiente para publicar:** crear el repo en GitHub y desplegar en Render.
Bloqueos exactos en `~/workspace/publicar-escuelas/AVANCE.md`: el token de `gh` no
tiene permiso `createRepository` y no hay API key de Render guardada en el workspace.
El modo venta está apagado; solo el creador lo activa desde su panel.

## Stack (el mismo de Ejercicio y Nutrición)

- Node 20 + TypeScript, servidor Express (`server/src/index.ts`).
- Cliente React + Vite (`client/`): HomeView (textos exactos de venta), lecciones con
  video incrustado (dentro de la plataforma) y voz por materia, calendario semanal por
  grado, exámenes, práctica tipo examen, biblioteca con candado, laboratorio virtual,
  panel de profes, panel del creador, tour de bienvenida.
- Postgres en Neon con Drizzle ORM (`db/schema.ts`, migraciones en `db/migrations/`).
- Pagos: Stripe (enlaces) + transferencia SPEI a CLABE Spin con concepto «patria»,
  detección automática leyendo Gmail (OAuth solo lectura).
- Correo: Brevo. Despliegue: Render Blueprint plan Free, sin tarjeta.

## Comandos

- `npm run dev` — servidor en desarrollo.
- `npm run build` — construye cliente y servidor.
- `npm start` — arranca el servidor compilado.
- `npm run db:migrate` — aplica las migraciones a Neon (conexión directa, puerto 5432).
- `npm run db:migrate:dataapi` — aplica las migraciones por Data API HTTPS (usar este
  en la VM, donde el puerto 5432 está bloqueado).
- `npm run test:e2e` — pruebas de punta a punta contra un servidor local en MemoryStore
  (requiere `PORT=3001 node server/dist/index.js` corriendo; PINs solo de prueba).

## Despliegue

1. Subir este repo a GitHub.
2. En Render: New → Blueprint, elegir el repo. Plan Free.
3. Pegar los secretos en el dashboard de Render (ver `.env.example`; nunca en el repo).
4. Crear la base Neon y poner `DATABASE_URL` / `DATABASE_URL_UNPOOLED`.
5. UptimeRobot (gratis) pegando a `/health` cada 5 min para que el servicio no duerma
   y para correr la revisión de pagos (`/api/cron/sweep`).

## Precios y reglas (de la app original)

- Mensualidad: $249 MXN/mes por niño, toda la escuela (lanzamiento 2026-12-16).
- Anualidad: $1,999 MXN/año por niño.
- Clase suelta: $240 MXN, una hora, código con ventana de 24 h.
  (Subió de $189 a $240 por orden de Salvador 2026-12-11.)
- Concepto SPEI: «patria». Prueba gratis de 24 h en mensualidad.
- Creador: usuario `salvador`, gratis de por vida, con PIN.
- Escuela virtual por ahora: maestros virtuales por materia, lecciones con video y voz,
  exámenes de preparación de 15 preguntas. Sin clases en vivo todavía.
- Biblioteca virtual: solo se ve para el alumno con pago activo; sin pago se ve la
  opción en el menú, bloqueada con candado y aviso de pago.
- Laboratorio virtual: 4 experimentos 100% interactivos (péndulo, circuito, densidad,
  planta) donde el alumno manipula variables y ejecuta cada paso.
- Panel de profes: cada profesor ingresa con su usuario y PIN y sube tareas y actividades
  (carpetas y archivos tipo Drive, máx. 5 MB por archivo); las cuentas solo las crea el
  creador desde su panel.
