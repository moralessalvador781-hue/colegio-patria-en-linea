# Cliente — Colegio Patria en Línea (por construir)

React + Vite, mismo patrón que `ejercicio-nutricion-deploy/client`.

## Pantallas a construir

1. **Venta** (pública): escudo, precios ($849/mes, $189/clase), niveles, garantía,
   botón de inscripción por WhatsApp (998 183 8125) y por Stripe/CLABE.
2. **Recorrido de bienvenida**: tour guiado al entrar por primera vez (se puede saltar
   y volver a ver).
3. **Niveles**: primaria 1°–6°, secundaria 1°–3°, preparatoria semestres 1–6.
4. **Lecciones**: por grado y materia (5 materias), cada una con su video de clase en
   español incrustado y su botón de voz (el profe lee la lección en voz alta).
5. **Práctica y exámenes**: exámenes de preparación de 15 preguntas con tiempo;
   resultado guardado por alumno.
6. **Maestros virtuales**: un maestro por asignatura que responde dudas en español sencillo.
7. **Plan semanal y calendario**.
8. **Inscripciones / acceso**: entrar con código (clase 24 h / mensualidad con prueba
   24 h) o reportar pago y consultar el código con folio + correo.
9. **Panel del creador** (con PIN): alumnos, pagos por confirmar/rechazar, estadísticas,
   configuración de venta (CLABE, enlaces de Stripe, modo venta).

## Contenido

Las lecciones y los videos están en `../CONTENT-INVENTORY.md` (se rellena con la
inspección de la app original). Los videos son de YouTube (incrustados).
